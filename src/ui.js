/** Page controller: transactional file import, accessible controls and disposable in-memory sessions. */
(function () {
    'use strict';
    const {parseDocument,Session} = globalThis.FlashcardsCore;
    const {renderContent} = globalThis.FlashcardsMath;
    const {renderDiagram} = globalThis.FlashcardsVectorRenderer;
    const $ = id => document.getElementById(id);
    const outcomes = {correct:'Верно',wrong:'Неверно',unknown:'Не знаю'};
    let deck = null, session = null, importVersion = 0, cancelConfirmation = null, sourceName = '';
    let audioContext = null;
    const debugParam = new URLSearchParams(location.search).get('debug');
    const debug = debugParam === '1';
    const catalog = globalThis.FlashcardsCatalog;
    const modalTriggers = new WeakMap();
    const catalogCollator = new Intl.Collator('ru',{numeric:true,sensitivity:'base'});
    let catalogSort = null, pendingCatalogItem = null;

    /** Identify pasted content consistently, including from file:// without Web Crypto.
     * Not a security digest: FNV-1a 64 over UTF-8 after BOM/line-ending normalization.
     * @param {string} text - Complete validated source.
     * @returns {string} Reproducible content ID with byte length.
     */
    function contentId(text) {
        const bytes=new TextEncoder().encode(text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n'));
        let hash=0xcbf29ce484222325n;
        for(const byte of bytes) hash=BigInt.asUintN(64,(hash ^ BigInt(byte))*0x100000001b3n);
        return 'text-'+hash.toString(16).padStart(16,'0')+'-'+bytes.length;
    }

    /** Keep source identity and the displayed author's card ID selectable and separate from position.
     * @param {object|null} card - Visible practice card, or null outside practice.
     */
    function renderIdentity(card=null) {
        $('footer-test').textContent=sourceName ? 'Тест: '+sourceName : '';
        $('footer-card').textContent=card ? 'ID карточки: '+card.id : '';
    }

    /** Keep practice height stable between cards, capped at 780 CSS px.
     * Reserve 48 px around the frame; preceding page sections remain accessible by scrolling.
     * Short windows also scroll the page rather than shrink the frame below 460 px.
     */
    function fitPractice() {
        const frame=$('test');
        if(frame.hidden || !globalThis.innerHeight) return;
        const maxHeight=780, minHeight=460, viewportGap=48;
        frame.style.height=Math.min(maxHeight,Math.max(minHeight,innerHeight-viewportGap))+'px';
    }

    /** On narrow windows, put question and options in one scroll area above the same action footer.
     * Existing nodes are moved, preserving controls, selection and their listeners.
     */
    function arrangePractice() {
        if(!globalThis.matchMedia) return;
        const question=$('question-panel');
        const destination=$(matchMedia('(max-width: 1079px)').matches ? 'answer-scroll' : 'question-grid');
        if(question.parentElement!==destination) {
            const focused=document.activeElement, restoreFocus=question.contains(focused);
            destination.prepend(question);
            if(restoreFocus) focused.focus({preventScroll:true});
        }
        fitPractice();
    }


    /** Create a plain text node container; never interpret imported markup.
     * @param {string} tag - Native element name.
     * @param {string} text - Text content.
     * @param {string} className - Optional CSS classes.
     * @returns {HTMLElement} New element.
     */
    function element(tag,text = '',className = '') {
        const result = document.createElement(tag); result.textContent = text; result.className = className; return result;
    }

    /** Render a field with only its own validated illustrations; other materials stay undisclosed.
     * @param {HTMLElement} container - Owned field container, replaced in place.
     * @param {object} card - Validated card, with stable illustration targets.
     * @param {string} target - question, option:id, hint, theory, explanation or error:id.
     * @param {string} text - Literal text and supported formulas.
     */
    function renderPart(container,card,target,text) {
        renderContent(container,text,deck.metadata.format);
        for(const diagram of card.illustrations || []) {
            if(diagram.target===target) renderDiagram(container,diagram);
        }
    }

    /** Switch the primary screen and focus its heading without scrolling during practice.
     * @param {string} screen - empty/setup/test/results.
     * @param {string} heading - Optional focus destination ID.
     */
    function show(screen,heading) {
        for (const id of ['empty','setup','test','results']) $(id).hidden = id !== screen;
        document.querySelector('.intro').hidden = ['test','results'].includes(screen);
        renderIdentity(screen==='test' ? session.current.card : null);
        fitPractice();
        if (heading) $(heading).focus({preventScroll:screen==='test'});
    }


    /** Apply a theme on existing DOM; selection, dialogs and session remain intact.
     * @param {string} value - clarity or night-ops.
     */
    function setTheme(value) {
        document.documentElement.dataset.theme = value === 'night-ops' ? value : 'clarity';
        const action=value==='night-ops' ? 'Включить светлую тему' : 'Включить тёмную тему';
        $('theme').setAttribute('aria-label',action); $('theme').title=action;
    }

    /** Play one short local tone sequence for a committed learning answer.
     * Audio failure is deliberately non-fatal; no audio is requested for diagnostic/unknown.
     * The page owns one lazily created context and closes it on pagehide.
     * @param {string} outcome - correct or wrong.
     * @returns {Promise<void>} Settles even when audio is unavailable or denied.
     */
    async function playAnswerSound(outcome) {
        try {
            const Context=globalThis.AudioContext || globalThis.webkitAudioContext;
            if(!Context || !['correct','wrong'].includes(outcome)) return;
            audioContext=audioContext || new Context();
            const context=audioContext;
            if(context.state==='suspended') await context.resume();
            if(context.state!=='running') return;
            const tones=outcome==='correct' ? [660,880] : [220,165];
            const start=context.currentTime;
            tones.forEach((frequency,index)=>{
                const oscillator=context.createOscillator(), gain=context.createGain();
                const when=start+index*0.09;
                oscillator.type='sine'; oscillator.frequency.value=frequency;
                gain.gain.setValueAtTime(0,when);
                gain.gain.linearRampToValueAtTime(0.12,when+0.008);
                gain.gain.exponentialRampToValueAtTime(0.001,when+0.075);
                oscillator.connect(gain); gain.connect(context.destination);
                oscillator.onended=()=>{oscillator.disconnect(); gain.disconnect();};
                oscillator.start(when); oscillator.stop(when+0.08);
            });
        } catch { /* Visual feedback and session progress do not depend on audio. */ }
    }

    /** Show and focus learning feedback without scrolling; no key enters diagnostic DOM.
     * @param {string} outcome - Committed correct/wrong/unknown result.
     */
    function showAnswerIndicator(outcome) {
        const indicator=$('answer-indicator');
        const glyph=element('span',{correct:'✓',wrong:'✕',unknown:'?'}[outcome]);
        glyph.setAttribute('aria-hidden','true');
        indicator.className='answer-indicator '+outcome;
        indicator.replaceChildren(glyph,element('span',outcome==='unknown' ? 'Ответ: не знаю' : outcomes[outcome],'sr-only'));
        indicator.hidden=false; indicator.focus({preventScroll:true});
    }

    /** Open a single native modal and remember its initiating control.
     * @param {string} id - Dialog ID.
     * @param {HTMLElement} focus - Initial focus target.
     */
    function openModal(id,focus) {
        const dialog=$(id);
        if (dialog.open || document.querySelector('dialog[open]')) return;
        modalTriggers.set(dialog,document.activeElement);
        dialog.showModal(); focus.focus();
    }

    /** Return focus once, before a caller's subsequent screen transition.
     * @param {HTMLDialogElement} dialog - Closed modal whose initiator is remembered.
     */
    function restoreModalFocus(dialog) {
        const previous=modalTriggers.get(dialog);
        modalTriggers.delete(dialog);
        if(previous?.isConnected && !previous.closest('[hidden]')) previous.focus();
    }

    /** Close synchronously so the later native close event cannot steal screen focus.
     * @param {string} id - Open dialog ID.
     */
    function closeModal(id) {
        const dialog=$(id); dialog.close(); restoreModalFocus(dialog);
    }

    /** Ask for explicit confirmation; a newer import can resolve this as cancelled.
     * @param {string} title - Accessible heading.
     * @param {string} message - Consequence of acceptance.
     * @returns {Promise<boolean>} True only for explicit acceptance.
     */
    function confirmAction(title,message) {
        const dialog=$('confirm-dialog');
        if (document.querySelector('dialog[open]')) return Promise.resolve(false);
        $('confirm-title').textContent=title; $('confirm-message').textContent=message;
        return new Promise(resolve=>{
            /** Settle once and release per-request handlers before resolving.
             * @param {boolean} accepted - Explicit acceptance result.
             */
            function finish(accepted) {
                $('confirm-ok').removeEventListener('click',accept);
                $('confirm-cancel').removeEventListener('click',cancel);
                dialog.removeEventListener('cancel',escape);
                cancelConfirmation=null; closeModal('confirm-dialog'); resolve(accepted);
            }
            const accept=()=>finish(true), cancel=()=>finish(false);
            const escape=event=>{event.preventDefault(); finish(false);};
            cancelConfirmation=cancel;
            $('confirm-ok').addEventListener('click',accept);
            $('confirm-cancel').addEventListener('click',cancel);
            dialog.addEventListener('cancel',escape);
            openModal('confirm-dialog',$('confirm-cancel'));
        });
    }

    /** Validate then replace, only if this is still the latest import request.
     * @param {Promise<string>} source - Pending strict UTF-8 read or supplied text.
     * @param {string} name - Source filename (basename), or descriptive label for paste.
     * @param {boolean} fromPaste - Keep paste errors in its modal; close it before confirmation.
     * @returns {Promise<boolean>} Whether a deck was applied.
     */
    async function importDeck(source,name,fromPaste=false) {
        const version=++importVersion;
        if (cancelConfirmation) cancelConfirmation();
        $('import-error').hidden=true; $('paste-error').hidden=true;
        $('import-status').textContent='Проверяем набор…';
        try {
            const text=await source;
            if(version!==importVersion) return false;
            const candidate=parseDocument(text);
            const candidateName=fromPaste ? contentId(text) : name.split(/[\\/]/).at(-1);
            if(fromPaste && $('paste-dialog').open) closeModal('paste-dialog');
            if(session && !session.done) {
                const accepted=await confirmAction('Загрузить новый набор?','Текущее прохождение и его ответы будут потеряны. Результаты не сохраняются.');
                if(version!==importVersion) return false;
                if(!accepted) { $('import-status').textContent='Загрузка отменена. Текущее прохождение сохранено в памяти.'; return false; }
            }
            deck=candidate; session=null; sourceName=candidateName;
            $('import-status').textContent='Загружен '+name+'. '+deck.cards.length+' карточек; подтем: '+deck.topics.length+'.';
            $('catalog').open=false;
            setup(); return true;
        } catch(error) {
            if(version!==importVersion) return false;
            const target=fromPaste && $('paste-dialog').open ? $('paste-error') : $('import-error');
            target.textContent='Не удалось загрузить набор. '+error.message;
            target.hidden=false; target.focus();
            $('import-status').textContent='Исправьте набор и загрузите снова. Текущий набор и ответы не изменены.';
            fitPractice();
            return false;
        }
    }

    /** Share file validation, decoding and transactional application for chooser/drop.
     * @param {FileList|Array<File>} files - Exactly one Markdown file.
     * @param {boolean} directory - A dropped item was identified as a directory.
     */
    function importFiles(files,directory=false) {
        let source;
        const file=files[0];
        if(directory) source=Promise.reject(new Error('Папку загрузить нельзя. Выберите один Markdown-файл.'));
        else if(files.length!==1) source=Promise.reject(new Error('Нужен ровно один Markdown-файл.'));
        else if(!/\.(md|markdown)$/i.test(file.name)) source=Promise.reject(new Error('Выберите файл .md или .markdown.'));
        else if(file.size>2*1024*1024) source=Promise.reject(new Error('Файл больше 2 MiB.'));
        else source=file.arrayBuffer().then(buffer=>new TextDecoder('utf-8',{fatal:true}).decode(buffer));
        void importDeck(source,file?.name || 'файл');
    }

    /** Fill a native filter while preserving its value when still available.
     * @param {string} id - Select ID.
     * @param {Array<string>} values - Filter vocabulary.
     */
    function fillFilter(id,values) {
        const select=$(id), value=select.value;
        select.replaceChildren(new Option('Все',''),...[...new Set(values)].map(item=>new Option(item,item)));
        select.value=[...select.options].some(item=>item.value===value) ? value : '';
    }

    /** Import a catalog row once while its request is pending; newer different requests can supersede it.
     * @param {object} item - Embedded catalog record.
     * @returns {Promise<void>} Settles after application or cancellation.
     */
    async function selectCatalogItem(item) {
        if(pendingCatalogItem===item) return;
        pendingCatalogItem=item;
        try { await importDeck(Promise.resolve(item.source),item.filename); }
        finally { if(pendingCatalogItem===item) pendingCatalogItem=null; }
    }

    /** Derive filter associations, then stably sort rows without changing the active deck. */
    function renderCatalog() {
        const subject=$('filter-subject').value;
        const topics=subject ? catalog.filter(item=>item.metadata.subject===subject).map(item=>item.metadata.topic) : ['Геометрия','Алгебра','Арифметика',...catalog.map(item=>item.metadata.topic)];
        fillFilter('filter-topic',topics);
        const matches=catalog.filter(item=>(!subject || item.metadata.subject===subject) && (!$('filter-topic').value || item.metadata.topic===$('filter-topic').value) && (!$('filter-level').value || item.metadata.education_level===$('filter-level').value));
        if(catalogSort) matches.sort((a,b)=>{
            const {key,direction}=catalogSort;
            const result=key==='count' ? a.count-b.count : /^level-[1-5]$/.test(key) ? a.levels[Number(key.at(-1))-1]-b.levels[Number(key.at(-1))-1] : catalogCollator.compare(a.metadata[key],b.metadata[key]);
            return result*direction || catalog.indexOf(a)-catalog.indexOf(b);
        });
        $('catalog-count').textContent='Наборов: '+matches.length;
        for(const button of document.querySelectorAll('[data-catalog-sort]')) {
            const active=catalogSort?.key===button.dataset.catalogSort;
            button.parentElement.setAttribute('aria-sort',active ? (catalogSort.direction===1?'ascending':'descending') : 'none');
            button.querySelector('.sort-direction').textContent=active ? (catalogSort.direction===1?' ↑':' ↓') : ' ↕';
        }
        $('catalog-list').replaceChildren();
        if(!matches.length) {
            const row=element('tr'),cell=element('td','Наборов по выбранным фильтрам нет. Измените фильтры или нажмите «Сбросить».','muted');
            cell.colSpan=9; row.append(cell); $('catalog-list').append(row);
        }
        for(const item of matches) {
            const row=element('tr','','catalog-entry'); row.tabIndex=0;
            row.setAttribute('aria-label','Выбрать тест: '+item.metadata.title);
            for(const value of [item.metadata.subject,item.metadata.topic,item.metadata.education_level,item.count,...item.levels]) row.append(element('td',String(value)));
            row.addEventListener('click',event=>{if(event.detail<2) void selectCatalogItem(item);});
            row.addEventListener('keydown',event=>{
                if(event.key==='Enter' || event.key===' ') {event.preventDefault(); if(!event.repeat) void selectCatalogItem(item);}
            });
            $('catalog-list').append(row);
        }
        fitPractice();
    }
    /** Populate settings for the current deck; resets selection and requested length. */
    function setup() {
        $('deck-title').textContent = deck.title; $('deck-count').textContent = `${deck.cards.length} карточек`;
        $('topics').replaceChildren();
        for (const topic of deck.topics) {
            const label = element('label','','topic');
            const input = element('input'); input.type = 'checkbox'; input.name = 'topic'; input.value = topic.id; input.checked = true;
            label.append(input,element('span',topic.title),element('small',`${topic.count} шт.`)); $('topics').append(label);
        }
        $('length').value = Math.min(12,deck.cards.length);
        updateSettings(); show('setup','deck-title');
    }

    /** Return selected stable topic IDs from native checkboxes.
     * @returns {Array<string>} Selected IDs in deck order.
     */
    function selectedTopics() { return [...document.querySelectorAll('input[name=topic]:checked')].map(input=>input.value); }

    /** Recompute availability and actionable validation after any settings edit. */
    function updateSettings() {
        if (!deck) return;
        const ids = selectedTopics();
        const count = deck.cards.filter(card=>ids.includes(card.topicId)).length;
        const length = $('length').valueAsNumber;
        $('length').max = count;
        $('length-hint').textContent = `Доступно: ${count}. Введите целое число от 1 до ${count || 1}.`;
        const valid = ids.length > 0 && Number.isInteger(length) && length >= 1 && length <= count;
        $('start').disabled = !valid;
        const warning = !ids.length ? 'Выберите хотя бы одну подтему.' : !valid ? `Для выбранных подтем доступны ${count} карточек. Измените длину теста.` : length < ids.length ? `Вопросов меньше, чем подтем. Будет проверено случайное подмножество (${length} из ${ids.length}); остальные отметим в итогах.` : '';
        $('settings-warning').textContent = warning; $('settings-warning').hidden = !warning;
    }


    /** Render one question, with answer hints only under the explicit debug policy. */
    function renderQuestion() {
        const {card,options}=session.current;
        $('theory-title').textContent='Теория'; $('theory-body').classList.remove('theory-article');
        for(const id of ['hint-body','theory-body','explanation-question','explanation-body']) $(id).replaceChildren();
        $('answer-scroll').scrollTop=0; $('question-text').scrollTop=0;
        $('test-mode').textContent=session.mode==='learning' ? 'ОБУЧЕНИЕ' : 'ДИАГНОСТИКА';
        $('position').textContent='Вопрос '+(session.records.length+1)+' из '+session.length;
        $('progress').max=session.length; $('progress').value=session.records.length;
        $('question-topic').textContent=deck.topics.find(topic=>topic.id===card.topicId).title;
        $('question-level').hidden=session.mode==='diagnostic';
        $('question-level').textContent=session.mode==='learning' ? card.level+'/5' : '';
        $('question-heading').textContent='Вопрос '+(session.records.length+1);
        renderPart($('question-text'),card,'question',card.question);
        $('options').replaceChildren(); $('answers').disabled=false;
        for(const option of options) {
            const label=element('label','','option');
            if(debug && option.id===card.answer) label.classList.add('debug-correct');
            const input=element('input'); input.type='radio'; input.name='answer'; input.value=option.id;
            const content=element('span','','rich'); renderPart(content,card,'option:'+option.id,option.text);
            label.append(input,content); $('options').append(label);
        }
        $('submit-answer').textContent='Ответить'; $('submit-answer').disabled=true; $('unknown').disabled=false;
        $('explain').disabled=true; $('explain').title=session.mode==='diagnostic' ? 'Объяснения доступны в итогах диагностики.' : 'Сначала ответьте или нажмите «Не знаю».';
        $('hint').disabled=session.mode==='diagnostic' || !card.hint;
        $('hint').title=session.mode==='diagnostic' ? 'Подсказки доступны в итогах диагностики.' : card.hint ? '' : 'Для этой карточки авторская подсказка не предусмотрена.';
        $('hint-unavailable').hidden=session.mode!=='learning' || Boolean(card.hint);
        $('hint').setAttribute('aria-describedby','hint-unavailable');
        $('theory').disabled=true;
        $('theory').title=!hasTheory(card) ? 'В этом наборе нет отдельной теории.' : session.mode==='diagnostic' ? 'Теория доступна в итогах диагностики.' : 'Сначала ответьте или нажмите «Не знаю».';
        $('answer-indicator').hidden=true; $('answer-indicator').replaceChildren();
        $('answer-status').textContent='';
        $('feedback').hidden=true;
        show('test','question-heading');
    }

    /** Open only the separately authored hint; pre-answer learning use marks assistance.
     * @param {object} card - Current or reviewed card with a nonempty hint.
     */
    function hint(card) {
        if(!card?.hint) return;
        if(session && !session.done && session.current?.card===card) session.markHintUsed();
        renderPart($('hint-body'),card,'hint',card.hint);
        openModal('hint-dialog',$('hint-close'));
    }

    /** Open separately authored theory after an attempt or from results; Session stays unchanged.
     * @param {object} card - Answered/reviewed card with a nonempty theory.
     */
    function theory(card) {
        if(!hasTheory(card)) return;
        const body=$('theory-body'), title=$('theory-title'), dialog=$('theory-dialog');
        body.classList.remove('theory-article');
        if (!card.theoryRefs?.length) {
            title.textContent='Теория';renderPart(body,card,'theory',card.theory);
        } else {
            const articles=card.theoryRefs.map(id=>deck.theoryLibrary.find(article=>article.id===id));
            /** Display the author's ordered list without touching Session. */
            function list() {
                title.textContent='Теория';body.replaceChildren();body.classList.remove('theory-article');
                const intro=element('p','Выберите материал для повторения.'), links=element('ol','','theory-links');
                articles.forEach(article=>{
                    const li=element('li'), button=element('button',article.title,'secondary');button.type='button';
                    button.addEventListener('click',()=>{showArticle(article,button);});li.append(button);links.append(li);
                });
                body.append(intro,links);dialog.scrollTop=0;
            }
            /** Render a validated article, with a return route when several are linked.
             * @param {object} article - Library entry already checked during import.
             * @param {HTMLElement|null} origin - List button to restore after going back.
             */
            function showArticle(article,origin) {
                title.textContent=article.title;
                globalThis.FlashcardsTheoryRenderer.renderArticle(body,article);
                if (articles.length>1) {
                    const back=element('button','К списку материалов','secondary');back.type='button';
                    back.addEventListener('click',()=>{list();const index=articles.indexOf(article);body.querySelectorAll('button')[index].focus();});body.prepend(back);
                }
                dialog.scrollTop=0;
                if (origin) {title.tabIndex=-1;title.focus({preventScroll:true});}
            }
            if(articles.length===1) showArticle(articles[0],null);else list();
        }
        openModal('theory-dialog',$('theory-close'));
    }

    /** Whether a validated card offers legacy theory or v6 references.
     * @param {object} card - Card in the current deck.
     * @returns {boolean} Availability, without revealing any article metadata.
     */
    function hasTheory(card) {return Boolean(card && (card.theory || card.theoryRefs?.length));}

    /** Open the shared explanation presentation; the final paragraph is the solution/answer.
     * @param {object} record - Committed answer record, or a record reviewed in results.
     */
    function explain(record) {
        if(!record) return;
        renderPart($('explanation-question'),record.card,'question',record.card.question);
        const body=$('explanation-body'); body.replaceChildren();
        if(record.outcome==='wrong') {
            const mistake=element('div','','distractor');
            const text=element('div','','rich'); renderPart(text,record.card,'error:'+record.choice,record.card.errors.find(item=>item.id===record.choice).text);
            mistake.append(text); body.append(mistake);
        }
        const solution=element('div','','rich solution-text'); renderPart(solution,record.card,'explanation',record.card.explanation); body.append(solution);
        openModal('explanation-dialog',$('explanation-close'));
    }

    /** Commit once; the same primary button subsequently advances without another answer.
     * @param {string|null} choice - Stable option ID or explicit unknown.
     */
    function submit(choice) {
        if(!session || session.done || session.current.answered) return;
        const record=session.answer(choice);
        $('answers').disabled=true; $('unknown').disabled=true;
        $('submit-answer').disabled=false; $('submit-answer').textContent='Дальше';
        $('explain').disabled=session.mode!=='learning';
        $('explain').title=session.mode==='diagnostic' ? 'Объяснения доступны в итогах диагностики.' : '';
        $('theory').disabled=session.mode!=='learning' || !hasTheory(record.card);
        $('theory').title=!hasTheory(record.card) ? 'В этом наборе нет отдельной теории.' : session.mode==='diagnostic' ? 'Теория доступна в итогах диагностики.' : '';
        if(session.mode==='learning' && record.outcome==='correct') {
            $('hint').disabled=true;
            $('hint').title='После правильного ответа подсказка недоступна.';
        }
        $('progress').value=session.records.length;
        if(session.mode==='diagnostic') {
            $('feedback').hidden=false;
            $('answer-status').textContent='Ответ принят. Разбор будет доступен после завершения.';
            $('answer-status').focus({preventScroll:true});
        } else {
            showAnswerIndicator(record.outcome);
            if(record.outcome!=='unknown') void playAnswerSound(record.outcome);
        }
    }
    /** Create a topic metric with counts as a textual equivalent to its bar.
     * @param {object} item - Aggregated count group.
     * @returns {HTMLElement} Metric container.
     */
    function metric(item) {
        const box = element('div','','metric');
        const title = element('div','','metric-title');
        title.append(element('strong',item.title),element('span',item.total ? `${item.correct} из ${item.total} верно` : 'Не проверено')); box.append(title);
        if (item.total) {
            const bar = element('div','','bar'); bar.setAttribute('aria-hidden','true');
            const fill = element('div','','bar-fill'); fill.style.width = `${100*item.correct/item.total}%`; bar.append(fill); box.append(bar);
            box.append(element('small',`Ошибки: ${item.wrong} · Не знаю: ${item.unknown}`));
        }
        return box;
    }

    /** Build end-of-session analysis entirely from committed records; untested topics remain visible. */
    function renderResults() {
        const summary = session.summary();
        $('results-count').textContent = `${deck.title}. Отвечено ${summary.total} из ${summary.planned} запланированных вопросов. ${summary.total < summary.planned ? 'Тест завершён досрочно.' : 'Тест завершён.'}`;
        $('results-count').textContent += ` Самостоятельно: ${summary.independent.total} (верно ${summary.independent.correct}, ошибки ${summary.independent.wrong}, «Не знаю» ${summary.independent.unknown}). С подсказкой: ${summary.assisted.total} (верно ${summary.assisted.correct}, ошибки ${summary.assisted.wrong}, «Не знаю» ${summary.assisted.unknown}).`;
        $('score').replaceChildren();
        for (const [value,label] of [[summary.correct,'Верно'],[summary.wrong,'Ошибки'],[summary.unknown,'Не знаю']]) {
            const card = element('div','','score-item'); card.append(element('strong',String(value)),element('span',label)); $('score').append(card);
        }
        $('topic-results').replaceChildren(...summary.topics.map(metric));
        $('level-results').replaceChildren(...summary.levels.filter(item=>item.total>0).map(item=>metric({...item,title:String(item.level)})));
        $('recommendations').replaceChildren();
        for (const item of summary.topics) {
            const independent = item.independent;
            const text = !independent.total ? `${item.title}: самостоятельно не проверено. Выделите вопросы для этой подтемы в новом тесте.` : independent.wrong + independent.unknown ? `${item.title}: повторите решения ${independent.wrong + independent.unknown} самостоятельных вопросов с ошибками или «Не знаю», затем потренируйтесь на новых карточках.` : `${item.title}: самостоятельно в этой выборке ${independent.correct} из ${independent.total} верно. Для более широкого охвата попробуйте новые вопросы.`;
            $('recommendations').append(element('li',text));
        }
        $('review').replaceChildren();
        if (!session.records.length) $('review').append(element('p','Ответов пока нет. Незавершённый вопрос не включён в результаты.'));
        session.records.forEach((record,index)=>{
            const details = element('details','','review-item');
            const topic = deck.topics.find(item=>item.id===record.card.topicId);
            details.append(element('summary',`${index+1}. ${topic.title} · ${record.card.level}/5 · ${outcomes[record.outcome]} · ${record.independent ? 'Самостоятельно' : 'С подсказкой'}`));
            const question = element('div','','rich question-text'); renderPart(question,record.card,'question',record.card.question); details.append(question);
            const selected = element('p','','rich');
            if (record.choice === null) selected.textContent='Ваш ответ: «Не знаю».';
            else { selected.append(document.createTextNode('Ваш ответ: ')); const value=element('span'); renderPart(value,record.card,'option:'+record.choice,record.card.options.find(item=>item.id===record.choice).text); selected.append(value); }
            details.append(selected);
            const button=element('button','Объясни','secondary'); button.type='button'; button.setAttribute('aria-haspopup','dialog');
            button.addEventListener('click',()=>explain(record));
            const hintButton=element('button','Подсказка','secondary'); hintButton.type='button'; hintButton.setAttribute('aria-haspopup','dialog');
            hintButton.disabled=!record.card.hint;
            hintButton.addEventListener('click',()=>hint(record.card));
            const theoryButton=element('button','Теория','secondary'); theoryButton.type='button'; theoryButton.setAttribute('aria-haspopup','dialog');
            theoryButton.disabled=!hasTheory(record.card);
            theoryButton.title=hasTheory(record.card) ? '' : 'В этом наборе нет отдельной теории.';
            theoryButton.addEventListener('click',()=>theory(record.card));
            const actions=element('div','','actions'); actions.append(hintButton,theoryButton,button); details.append(actions);
            if(!record.card.hint) details.append(element('p','Для этой карточки авторская подсказка не предусмотрена.','muted'));
            $('review').append(details);
        });
        show('results','results-title');
    }


    for(const dialog of document.querySelectorAll('dialog')) {
        dialog.addEventListener('close',()=>restoreModalFocus(dialog));
    }
    $('theme').addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='clarity' ? 'night-ops' : 'clarity'));
    setTheme('clarity');
    arrangePractice();
    window.addEventListener('resize',arrangePractice);
    $('catalog').addEventListener('toggle',fitPractice);
    fillFilter('filter-subject',['Математика','Физика','Компьютер',...catalog.map(item=>item.metadata.subject)]);
    fillFilter('filter-level',['Начальная школа','Средняя школа','Старшая школа','Высшая школа','Эксперт',...catalog.map(item=>item.metadata.education_level)]);
    for(const id of ['filter-subject','filter-topic','filter-level']) $(id).addEventListener('change',renderCatalog);
    for(const button of document.querySelectorAll('[data-catalog-sort]')) button.addEventListener('click',()=>{
        const key=button.dataset.catalogSort;
        catalogSort={key,direction:catalogSort?.key===key ? -catalogSort.direction : 1};
        renderCatalog();
    });
    $('filter-reset').addEventListener('click',()=>{for(const id of ['filter-subject','filter-topic','filter-level']) $(id).value=''; renderCatalog();});
    renderCatalog();
    $('file-open').addEventListener('click',()=>$('file').click());
    $('file').addEventListener('change',()=>{if($('file').files.length) importFiles($('file').files); $('file').value='';});
    $('paste-open').addEventListener('click',()=>{ $('paste-error').hidden=true; openModal('paste-dialog',$('paste')); });
    $('paste-cancel').addEventListener('click',()=>closeModal('paste-dialog'));
    $('paste-form').addEventListener('submit',event=>{event.preventDefault(); void importDeck(Promise.resolve($('paste').value),'текст из поля',true);});
    $('explanation-close').addEventListener('click',()=>closeModal('explanation-dialog'));
    $('hint-close').addEventListener('click',()=>closeModal('hint-dialog'));
    $('theory-close').addEventListener('click',()=>closeModal('theory-dialog'));

    const zone=$('drop-zone');
    const isFileDrag=event=>[...(event.dataTransfer?.types || [])].includes('Files');
    const resetDrag=()=>zone.classList.remove('drag-active');
    zone.addEventListener('dragover',event=>{if(isFileDrag(event)) {event.preventDefault(); event.dataTransfer.dropEffect='copy'; zone.classList.add('drag-active');}});
    zone.addEventListener('dragleave',event=>{if(!zone.contains(event.relatedTarget)) resetDrag();});
    zone.addEventListener('drop',event=>{
        event.preventDefault(); resetDrag();
        const data=event.dataTransfer;
        const directory=[...(data?.items || [])].some(item=>item.webkitGetAsEntry?.()?.isDirectory);
        importFiles(data?.files || [],directory);
    });
    document.addEventListener('dragover',event=>{if(isFileDrag(event)) event.preventDefault();});
    document.addEventListener('drop',event=>{event.preventDefault(); resetDrag();});
    document.addEventListener('dragend',resetDrag); window.addEventListener('blur',resetDrag);
    $('settings').addEventListener('input',updateSettings);
    $('settings').addEventListener('change',updateSettings);
    $('settings').addEventListener('submit',event=>{
        event.preventDefault(); updateSettings(); if($('start').disabled) return;
        session=new Session(deck,{topicIds:selectedTopics(),length:$('length').valueAsNumber,mode:document.querySelector('input[name=mode]:checked').value}); renderQuestion();
    });
    $('answer-form').addEventListener('change',()=>{if(session && !session.current.answered) $('submit-answer').disabled=!document.querySelector('input[name=answer]:checked');});
    $('answer-form').addEventListener('submit',event=>{
        event.preventDefault(); if(!session || session.done) return;
        if(session.current.answered) {session.next(); if(session.done) renderResults(); else renderQuestion();}
        else {const input=document.querySelector('input[name=answer]:checked'); if(input) submit(input.value);}
    });
    $('unknown').addEventListener('click',()=>submit(null));
    $('hint').addEventListener('click',()=>{if(session && !session.done && session.mode==='learning' && (!session.current.answered || session.records.at(-1)?.outcome!=='correct')) hint(session.current.card);});
    $('explain').addEventListener('click',()=>{if(session?.current?.answered && session.mode==='learning') explain(session.records.at(-1));});
    $('theory').addEventListener('click',()=>{if(session?.current?.answered && session.mode==='learning') theory(session.current.card);});
    $('finish').addEventListener('click',async()=>{
        const active=session;
        const accepted=await confirmAction('Завершить прохождение?','В итог войдут только уже отвеченные вопросы. Незавершённый вопрос не учитывается.');
        if(accepted && session===active && session && !session.done) {session.finish(); renderResults();}
    });
    $('back').addEventListener('click',()=>{session=null; setup();});
    window.addEventListener('beforeunload',event=>{if(session && !session.done) {event.preventDefault(); event.returnValue='';}});
    window.addEventListener('pagehide',()=>{const context=audioContext; audioContext=null; if(context) void context.close().catch(()=>{});});
})();
