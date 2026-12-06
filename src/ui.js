/** Page controller: transactional file import, accessible controls and disposable in-memory sessions. */
(function () {
    'use strict';
    const {parseDocument,Session,CardReview} = globalThis.FlashcardsCore;
    const {renderContent} = globalThis.FlashcardsTheoryRenderer;
    const {renderDiagram} = globalThis.FlashcardsVectorRenderer;
    const $ = id => document.getElementById(id);
    const messages = globalThis.FlashcardsMessages;
    const m = messages.descriptor;
    let language = messages.initialLanguage(globalThis.navigator?.languages || [globalThis.navigator?.language]);
    const textBindings = new WeakMap();
    const outcomes = {correct:m('correct'),wrong:m('wrong'),unknown:m('unknown')};
    let deck = null, session = null, importVersion = 0, cancelConfirmation = null, sourceName = '';
    let testGroup = null, testLanguage = null;
    let audioContext = null;
    let instructionUrl = null;
    const debugParam = new URLSearchParams(location.search).get('debug');
    const debug = debugParam === '1';
    const check = new URLSearchParams(location.search).get('check') === '1';
    const catalog = globalThis.FlashcardsCatalog;
    const modalTriggers = new WeakMap();
    let catalogCollator = new Intl.Collator(messages.htmlLanguage(language),{numeric:true,sensitivity:'base'});
    let catalogSort = {key:'subject',direction:1}, pendingCatalogItem = null;

    /** Update a safe text property or attribute, retaining only weak references for later localization.
     * @param {HTMLElement} node - Existing owned text/attribute target; input nodes are never replaced.
     * @param {string|object} value - Literal author text or language-independent message descriptor.
     * @param {string} attribute - textContent, title or aria-label.
     */
    function write(node,value,attribute='textContent') {
        const bindings=textBindings.get(node) || {};
        if(value?.code) {bindings[attribute]=value;node.dataset.message='1';}
        else delete bindings[attribute];
        textBindings.set(node,bindings);
        const text=value?.code ? messages.translate(value.code,value.params,language) : String(value??'');
        if(attribute==='textContent') {node.textContent=text;if(value?.code)node.lang=messages.htmlLanguage(language);}
        else if(attribute==='title')node.title=text;else node.setAttribute(attribute,text);
    }

    /** Localize existing nodes only, preserving focus, all scrolling, controls, dialogs and Session.
     * @param {string} value - Supported interface language; independent of the test language.
     */
    function setLanguage(value) {
        if(!messages.languages.includes(value))return;
        const scrollPositions=[...document.querySelectorAll('*')].filter(node=>node.scrollTop || node.scrollLeft).map(node=>[node,node.scrollTop,node.scrollLeft]);
        const pageX=globalThis.scrollX||0,pageY=globalThis.scrollY||0;
        language=value;document.documentElement.lang=messages.htmlLanguage(value);
        catalogCollator=new Intl.Collator(messages.htmlLanguage(value),{numeric:true,sensitivity:'base'});
        for(const node of document.querySelectorAll('[data-i18n]')) node.textContent=messages.translate(node.dataset.i18n,JSON.parse(node.dataset.i18nParams||'[]'),language);
        for(const attribute of ['aria-label','title']) for(const node of document.querySelectorAll('[data-i18n-'+attribute+']')) {
            const key=attribute==='aria-label'?'i18nAriaLabel':'i18nTitle';
            node.setAttribute(attribute,messages.translate(node.dataset[key],JSON.parse(node.dataset.i18nParams||'[]'),language));
        }
        for(const node of document.querySelectorAll('[data-message]')) for(const [attribute,message] of Object.entries(textBindings.get(node)||{})) write(node,message,attribute);
        for(const control of document.querySelectorAll('[data-ui-language]'))control.value=language;
        for(const id of ['filter-subject','filter-topic','filter-level']) if($(id).options.length) write($(id).options[0],m('all'));
        if(deck && !$('setup').hidden)updateSettings();
        for(const [node,top,left]of scrollPositions){node.scrollTop=top;node.scrollLeft=left;}
        if(globalThis.scrollTo)globalThis.scrollTo(pageX,pageY);
    }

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
        write($('footer-test'),sourceName ? m('source',[sourceName]) : '');
        write($('footer-card'),card ? m('cardId',[card.id]) : '');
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
        const result = document.createElement(tag); write(result,text); result.className = className; return result;
    }

    /** Render a field with only its own validated illustrations; other materials stay undisclosed.
     * @param {HTMLElement} container - Owned field container, replaced in place.
     * @param {object} card - Validated card, with stable illustration targets.
     * @param {string} target - question, option:id, hint, theory, explanation or error:id.
     * @param {string} text - v6 prose, literal Markdown code and supported formulas.
     */
    function renderPart(container,card,target,text) {
        container.lang=messages.htmlLanguage(testLanguage);
        renderContent(container,text);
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
        renderIdentity(screen==='test' ? session.current.card : null);
        fitPractice();
        if (heading) $(heading).focus({preventScroll:screen==='test'});
    }


    /** Apply a theme on existing DOM; selection, dialogs and session remain intact.
     * @param {string} value - clarity or night-ops.
     */
    function setTheme(value) {
        document.documentElement.dataset.theme = value === 'night-ops' ? value : 'clarity';
        const action=value==='night-ops' ? m('lightTheme') : m('darkTheme');
        write($('theme'),action,'aria-label'); write($('theme'),action,'title');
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
        indicator.replaceChildren(glyph,element('span',outcome==='unknown' ? m('unknownAnswer') : outcomes[outcome],'sr-only'));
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
        write($('confirm-title'),title); write($('confirm-message'),message);
        return new Promise(resolve=>{
            /** Settle once and release per-request handlers before resolving.
             * @param {boolean} accepted - Explicit acceptance result.
             */
            function finish(accepted) {
                $('confirm-ok').removeEventListener('click',accept);
                $('confirm-cancel').removeEventListener('click',cancel);
                $('confirm-close').removeEventListener('click',cancel);
                dialog.removeEventListener('cancel',escape);
                cancelConfirmation=null; closeModal('confirm-dialog'); resolve(accepted);
            }
            const accept=()=>finish(true), cancel=()=>finish(false);
            const escape=event=>{event.preventDefault(); finish(false);};
            cancelConfirmation=cancel;
            $('confirm-ok').addEventListener('click',accept);
            $('confirm-cancel').addEventListener('click',cancel);
            $('confirm-close').addEventListener('click',cancel);
            dialog.addEventListener('cancel',escape);
            openModal('confirm-dialog',$('confirm-cancel'));
        });
    }

    /** Validate then replace, only if this is still the latest import request.
     * @param {Promise<string>} source - Pending strict UTF-8 read or supplied text.
     * @param {string} name - Source filename (basename), or descriptive label for paste.
     * @param {boolean} fromPaste - Keep paste errors in its modal; close it before confirmation.
     * @param {object|null} group - Validated logical catalog test, or null for a standalone import.
     * @param {string|null} variantLanguage - Known catalog language; manual files use only a known suffix.
     * @returns {Promise<boolean>} Whether a deck was applied.
     */
    async function importDeck(source,name,fromPaste=false,group=null,variantLanguage=null) {
        const version=++importVersion;
        if (cancelConfirmation) cancelConfirmation();
        $('import-error').hidden=true; $('paste-error').hidden=true;
        write($('import-status'),m('checking'));
        try {
            const text=await source;
            if(version!==importVersion) return false;
            const candidate=parseDocument(text);
            const candidateName=fromPaste ? contentId(text) : name.split(/[\\/]/).at(-1);
            if(fromPaste && $('paste-dialog').open) closeModal('paste-dialog');
            if(session && !session.done) {
                const accepted=await confirmAction(m('replaceTitle'),m('replaceMessage'));
                if(version!==importVersion) return false;
                if(!accepted) { write($('import-status'),m('cancelled')); return false; }
            }
            deck=candidate; session=null; sourceName=candidateName; testGroup=group;
            testLanguage=variantLanguage || (!fromPaste && typeof name==='string' ? /-(en|ua|ru)\.(?:md|markdown)$/i.exec(name)?.[1]?.toLowerCase() : null) || null;
            write($('import-status'),m('loaded',[name,deck.cards.length,deck.topics.length]));
            $('catalog').open=false;
            setup(); return true;
        } catch(error) {
            if(version!==importVersion) return false;
            const target=fromPaste && $('paste-dialog').open ? $('paste-error') : $('import-error');
            write(target,m('loadError',[messages.fromError(error)]));
            target.hidden=false; target.focus();
            write($('import-status'),m('retry'));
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
        if(directory) source=Promise.reject(messages.error('error.directory'));
        else if(files.length!==1) source=Promise.reject(messages.error('error.oneFile'));
        else if(!/\.(md|markdown)$/i.test(file.name)) source=Promise.reject(messages.error('error.extension'));
        else if(file.size>2*1024*1024) source=Promise.reject(messages.error('error.fileSize'));
        else source=file.arrayBuffer().then(buffer=>{try{return new TextDecoder('utf-8',{fatal:true}).decode(buffer);}catch{throw messages.error('error.utf8');}});
        void importDeck(source,file?.name || m('file'));
    }

    /** Fill a native filter while preserving its value when still available.
     * @param {string} id - Select ID.
     * @param {Array<string>} values - Filter vocabulary.
     */
    function fillFilter(id,values) {
        const select=$(id), value=select.value;
        select.replaceChildren(new Option(messages.translate('all',[],language),''),...[...new Set(values)].map(item=>new Option(item,item)));
        select.value=[...select.options].some(item=>item.value===value) ? value : '';
    }

    /** Import a catalog row once while its request is pending; newer different requests can supersede it.
     * @param {object} item - Embedded catalog record.
     * @returns {Promise<void>} Settles after application or cancellation.
     */
    async function selectCatalogItem(item) {
        if(pendingCatalogItem===item) return;
        pendingCatalogItem=item;
        const selectedLanguage=item.variants ? (item.variants[language] ? language : item.baseLanguage) : null;
        const variant=item.variants?.[selectedLanguage] || item;
        try { await importDeck(Promise.resolve(variant.source),variant.filename,false,item.variants?item:null,selectedLanguage); }
        finally { if(pendingCatalogItem===item) pendingCatalogItem=null; }
    }

    /** Derive filter associations, then stably sort rows without changing the active deck. */
    function renderCatalog() {
        const subject=$('filter-subject').value;
        const topics=subject ? catalog.filter(item=>item.metadata.subject===subject).map(item=>item.metadata.topic) : catalog.map(item=>item.metadata.topic);
        fillFilter('filter-topic',topics);
        const matches=catalog.filter(item=>(!subject || item.metadata.subject===subject) && (!$('filter-topic').value || item.metadata.topic===$('filter-topic').value) && (!$('filter-level').value || item.metadata.education_level===$('filter-level').value));
        if(catalogSort) matches.sort((a,b)=>{
            const {key,direction}=catalogSort;
            const result=key==='count' ? a.count-b.count : key==='topicCount' ? a.topicCount-b.topicCount : /^level-[1-5]$/.test(key) ? a.levels[Number(key.at(-1))-1]-b.levels[Number(key.at(-1))-1] : key==='languages' ? catalogCollator.compare((a.languages||[]).join(','),(b.languages||[]).join(',')) : catalogCollator.compare(a.metadata[key],b.metadata[key]);
            return result*direction || catalog.indexOf(a)-catalog.indexOf(b);
        });
        write($('catalog-count'),m('sets',[matches.length]));
        for(const button of document.querySelectorAll('[data-catalog-sort]')) {
            const active=catalogSort?.key===button.dataset.catalogSort;
            button.parentElement.setAttribute('aria-sort',active ? (catalogSort.direction===1?'ascending':'descending') : 'none');
            write(button.querySelector('.sort-direction'),active ? (catalogSort.direction===1?' ↑':' ↓') : ' ↕');
        }
        $('catalog-list').replaceChildren();
        if(!matches.length) {
            const row=element('tr'),cell=element('td',m('noMatches'),'muted');
            cell.colSpan=11; row.append(cell); $('catalog-list').append(row);
        }
        for(const item of matches) {
            const row=element('tr','','catalog-entry'); row.tabIndex=0;
            row.setAttribute('aria-label',item.metadata.title);
            row.lang=messages.htmlLanguage(item.baseLanguage);
            for(const value of [item.metadata.subject,item.metadata.topic,item.metadata.education_level,(item.languages||[]).join(', '),item.topicCount,item.count,...item.levels]) {
                const cell=element('td',typeof value==='number'?m('number',[value]):value);
                if(typeof value==='string')cell.lang=messages.htmlLanguage(item.baseLanguage);row.append(cell);
            }
            row.addEventListener('click',event=>{if(event.detail<2) void selectCatalogItem(item);});
            row.addEventListener('keydown',event=>{
                if(event.key==='Enter' || event.key===' ') {event.preventDefault(); if(!event.repeat) void selectCatalogItem(item);}
            });
            $('catalog-list').append(row);
        }
        fitPractice();
    }
    /** Populate settings; switching test versions preserves settings and topic IDs.
     * @param {boolean} preserve - Retain checked topics, per-topic count, order and current focus.
     */
    function setup(preserve=false) {
        const selected=preserve ? selectedTopics() : deck.topics.map(topic=>topic.id);
        write($('deck-title'),deck.title); write($('deck-count'),m('cardCount',[deck.cards.length]));
        $('deck-title').lang=messages.htmlLanguage(testLanguage);
        $('topics').replaceChildren();
        for (const topic of deck.topics) {
            const label = element('label','','topic');
            const input = element('input'); input.type = 'checkbox'; input.name = 'topic'; input.value = topic.id; input.checked = selected.includes(topic.id);
            const title=element('span',topic.title);title.lang=messages.htmlLanguage(testLanguage);
            label.append(input,title,element('small',m('pieces',[topic.count]))); $('topics').append(label);
        }
        if(!preserve) {$('length').value=5;$('order').value='sequential';}
        if(!preserve)renderTestLanguages();
        updateSettings(); if(!preserve)show('setup','deck-title');else renderIdentity();
    }

    /** Offer only loaded variants; no sibling lookup or language guessing for an unknown file. */
    function renderTestLanguages() {
        const container=$('test-language-options');container.replaceChildren();
        const available=testGroup?.languages || (testLanguage?[testLanguage]:[]);
        if(!available.length)container.append(element('span',m('unknownLanguage'),'muted'));
        for(const code of available) {
            const label=element('label'),input=element('input');input.type='radio';input.name='test-language';input.value=code;input.checked=code===testLanguage;
            label.append(input,element('span',code));container.append(label);
            input.addEventListener('change',()=>{
                if(!input.checked || !testGroup || session)return;
                const variant=testGroup.variants[code],candidate=parseDocument(variant.source);
                deck=candidate;testLanguage=code;sourceName=variant.filename;setup(true);
                write($('import-status'),m('loaded',[variant.filename,deck.cards.length,deck.topics.length]));
            });
        }
    }

    /** Return selected stable topic IDs from native checkboxes.
     * @returns {Array<string>} Selected IDs in deck order.
     */
    function selectedTopics() { return [...document.querySelectorAll('input[name=topic]:checked')].map(input=>input.value); }

    /** Recompute availability and actionable validation after any settings edit. */
    function updateSettings() {
        if (!deck) return;
        const ids = selectedTopics();
        const length = $('length').valueAsNumber;
        const selected=deck.topics.filter(topic=>ids.includes(topic.id));
        const valid = ids.length > 0 && (check || Number.isSafeInteger(length) && length >= 1);
        const total=valid?selected.reduce((sum,topic)=>sum+Math.min(length,topic.count),0):0;
        write($('length-hint'),m('quotaHelp',[total]));
        write($('length'),m('quotaHelp',[total]),'title');
        $('review-help').hidden=!check;
        write($('topic-help'),m(check?'reviewTopicHelp':'topicHelp'));
        $('practice-settings').hidden=check;
        $('practice-quota').hidden=check;
        $('practice-order').hidden=check;
        $('adaptation-help').hidden=check;
        write($('start'),m(check?'cardReview':'start'));
        $('start').disabled = !valid;
        const limited=selected.filter(topic=>topic.count<length);
        const warning = !ids.length ? m('selectTopic') : !valid ? m('invalidQuota') : !check && limited.length ? m('limited',[limited.map(topic=>topic.title+': '+new Intl.NumberFormat(messages.htmlLanguage(language)).format(topic.count)).join('; ')]) : '';
        write($('settings-warning'),warning); $('settings-warning').hidden = !warning;
    }


    /** Render one question, with answer hints only under the explicit debug policy. */
    function renderQuestion() {
        const {card,options}=session.current;
        const reviewing=session.mode==='review';
        const position=reviewing?session.index:session.records.length;
        write($('theory-title'),m('theory')); $('theory-body').classList.remove('theory-article');
        for(const id of ['hint-body','theory-body','explanation-question','explanation-body']) $(id).replaceChildren();
        $('answer-scroll').scrollTop=0; $('question-text').scrollTop=0;
        write($('test-mode'),m(reviewing?'cardReview':session.mode==='learning'?'learning':'diagnostic'));
        write($('finish'),m(reviewing?'exitReview':'finish'));
        write($('position'),m(reviewing?'reviewPosition':'position',[position+1,session.length]));
        $('progress').max=session.length; $('progress').value=reviewing?position+1:position;
        write($('progress'),m(reviewing?'reviewProgress':'answeredProgress'),'aria-label');
        write($('question-topic'),deck.topics.find(topic=>topic.id===card.topicId).title);
        $('question-topic').lang=messages.htmlLanguage(testLanguage);
        $('question-level').hidden=session.mode==='diagnostic';
        write($('question-level'),session.mode!=='diagnostic' ? card.level+'/5' : '');
        write($('question-heading'),m('questionNumber',[position+1]));
        renderPart($('question-text'),card,'question',card.question);
        $('options').replaceChildren(); $('answers').disabled=reviewing;
        for(const option of options) {
            const label=element('label','','option');
            if((debug || reviewing) && option.id===card.answer) label.classList.add('debug-correct');
            const input=element('input'); input.type='radio'; input.name='answer'; input.value=option.id;
            const content=element('span','','rich'); renderPart(content,card,'option:'+option.id,option.text);
            label.append(input,content); $('options').append(label);
        }
        write($('submit-answer'),m('answer')); $('submit-answer').disabled=true; $('unknown').disabled=false;
        $('explain').disabled=true; write($('explain'),session.mode==='diagnostic' ? m('diagnosticExplain') : m('firstAnswer'),'title');
        $('hint').disabled=session.mode==='diagnostic' || !card.hint;
        write($('hint'),session.mode==='diagnostic' ? m('diagnosticHint') : card.hint ? '' : m('noHint'),'title');
        $('theory').disabled=true;
        write($('theory'),!hasTheory(card) ? m('noTheory') : session.mode==='diagnostic' ? m('diagnosticTheory') : m('firstAnswer'),'title');
        $('answer-indicator').hidden=true; $('answer-indicator').replaceChildren();
        write($('answer-status'),'');
        $('feedback').hidden=true;
        $('submit-answer').hidden=reviewing; $('unknown').hidden=reviewing;
        $('previous-card').hidden=!reviewing; $('next-card').hidden=!reviewing;
        if(reviewing) {
            $('previous-card').disabled=session.index===0; $('next-card').disabled=session.index===session.length-1;
            for(const id of ['hint','theory','explain']) {$(id).disabled=false;write($(id),'','title');}
        } else if(session.mode==='learning' && !card.hint) write($('hint'),'','title');
        show('test','question-heading');
    }

    /** Open only the separately authored hint; pre-answer learning use marks assistance.
     * @param {object} card - Current or reviewed card with a nonempty hint.
     */
    function hint(card) {
        if(!card) return;
        if(!card.hint && session?.mode!=='review')return;
        if(session && session.mode!=='review' && !session.done && session.current?.card===card) session.markHintUsed();
        if(card.hint)renderPart($('hint-body'),card,'hint',card.hint);
        else write($('hint-body'),m('noHint'));
        openModal('hint-dialog',$('hint-close'));
    }

    /** Open separately authored theory after an attempt or from results; Session stays unchanged.
     * @param {object} card - Answered/reviewed card with a nonempty theory.
     */
    function theory(card) {
        if(!hasTheory(card)) {
            if(session?.mode==='review') {write($('theory-title'),m('theory'));write($('theory-body'),m('noTheory'));openModal('theory-dialog',$('theory-close'));}
            return;
        }
        const body=$('theory-body'), title=$('theory-title'), dialog=$('theory-dialog');
        body.classList.remove('theory-article');
        if (!card.theoryRefs?.length) {
            write(title,m('theory'));renderPart(body,card,'theory',card.theory);
        } else {
            const articles=card.theoryRefs.map(id=>deck.theoryLibrary.find(article=>article.id===id));
            /** Display the author's ordered list without touching Session. */
            function list() {
                write(title,m('theory'));body.replaceChildren();body.classList.remove('theory-article');
                const intro=element('p',m('materials')), links=element('ol','','theory-links');
                articles.forEach(article=>{
                    const li=element('li'), button=element('button',article.title,'secondary');button.type='button';
                    button.addEventListener('click',()=>{showArticle(article,button);});li.append(button);links.append(li);
                });
                body.append(intro,links);body.scrollTop=0;
            }
            /** Render a validated article, with a return route when several are linked.
             * @param {object} article - Library entry already checked during import.
             * @param {HTMLElement|null} origin - List button to restore after going back.
             */
            function showArticle(article,origin) {
                write(title,article.title);
                title.lang=messages.htmlLanguage(testLanguage);body.lang=messages.htmlLanguage(testLanguage);
                globalThis.FlashcardsTheoryRenderer.renderArticle(body,article);
                if (articles.length>1) {
                    const back=element('button',m('materialBack'),'secondary');back.type='button';
                    back.addEventListener('click',()=>{list();const index=articles.indexOf(article);body.querySelectorAll('button')[index].focus();});body.prepend(back);
                }
                body.scrollTop=0;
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
        if(!session || session.done || session.mode==='review' || session.current.answered) return;
        const record=session.answer(choice);
        $('answers').disabled=true; $('unknown').disabled=true;
        $('submit-answer').disabled=false; write($('submit-answer'),m('next'));
        $('explain').disabled=session.mode!=='learning';
        write($('explain'),session.mode==='diagnostic' ? m('diagnosticExplain') : '','title');
        $('theory').disabled=session.mode!=='learning' || !hasTheory(record.card);
        write($('theory'),!hasTheory(record.card) ? m('noTheory') : session.mode==='diagnostic' ? m('diagnosticTheory') : '','title');
        if(session.mode==='learning' && record.outcome==='correct') {
            $('hint').disabled=true;
            write($('hint'),m('correctHint'),'title');
        }
        $('progress').value=session.records.length;
        if(session.mode==='diagnostic') {
            $('feedback').hidden=false;
            write($('answer-status'),m('accepted'));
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
        const authorTitle=element('strong',item.title);authorTitle.lang=messages.htmlLanguage(testLanguage);
        title.append(authorTitle,element('span',item.total ? m('metric',[item.correct,item.total]) : m('untested'))); box.append(title);
        box.append(element('small',m('averageScoreValue',[m('scoreNumber',[item.averageScore])])));
        if (item.total) {
            const bar = element('div','','bar'); bar.setAttribute('aria-hidden','true');
            const fill = element('div','','bar-fill'); fill.style.width = `${100*item.correct/item.total}%`; bar.append(fill); box.append(bar);
            box.append(element('small',m('metricErrors',[item.wrong,item.unknown])));
        }
        return box;
    }

    /** Build end-of-session analysis entirely from committed records; untested topics remain visible. */
    function renderResults() {
        const summary = session.summary();
        const resultTitle=element('span',deck.title);resultTitle.lang=messages.htmlLanguage(testLanguage);
        $('results-count').replaceChildren(resultTitle,element('span',m('resultSummary',[m('resultCount',['',summary.total,summary.planned,m(summary.total<summary.planned?'finishedEarly':'finished')]),m('independenceCount',[summary.independent.total,summary.independent.correct,summary.independent.wrong,summary.independent.unknown,summary.assisted.total,summary.assisted.correct,summary.assisted.wrong,summary.assisted.unknown])])));
        $('score').replaceChildren();
        const average=element('div','','score-item');average.append(element('strong',m('scoreNumber',[summary.averageScore])),element('span',m('averageScore')));$('score').append(average);
        for (const [value,label] of [[summary.correct,m('correct')],[summary.wrong,m('errors')],[summary.unknown,m('unknown')]]) {
            const card = element('div','','score-item'); card.append(element('strong',m('number',[value])),element('span',label)); $('score').append(card);
        }
        $('topic-results').replaceChildren(...summary.topics.map(metric));
        $('level-results').replaceChildren(...summary.levels.filter(item=>item.total>0).map(item=>metric({...item,title:String(item.level)})));
        $('recommendations').replaceChildren();
        for (const item of summary.topics) {
            const independent = item.independent;
            const text = !independent.total ? m('recommendUntested',['']) : independent.wrong + independent.unknown ? m('recommendErrors',['',independent.wrong+independent.unknown]) : m('recommendCorrect',['',independent.correct,independent.total]);
            const entry=element('li'),title=element('span',item.title);title.lang=messages.htmlLanguage(testLanguage);
            entry.append(title,element('span',text));$('recommendations').append(entry);
        }
        $('review').replaceChildren();
        if (!session.records.length) $('review').append(element('p',m('noAnswers')));
        session.records.forEach((record,index)=>{
            const details = element('details','','review-item');
            const topic = deck.topics.find(item=>item.id===record.card.topicId);
            const heading=element('summary'),topicTitle=element('span',topic.title);topicTitle.lang=messages.htmlLanguage(testLanguage);
            heading.append(element('span',m('reviewNumber',[index+1])),topicTitle,element('span',m('reviewTail',[record.card.level,outcomes[record.outcome],m(record.independent?'independent':'assisted')])));details.append(heading);
            const question = element('div','','rich question-text'); renderPart(question,record.card,'question',record.card.question); details.append(question);
            const selected = element('p','','rich');
            if (record.choice === null) write(selected,m('yourUnknown'));
            else { selected.append(element('span',m('yourAnswer'))); const value=element('span'); renderPart(value,record.card,'option:'+record.choice,record.card.options.find(item=>item.id===record.choice).text); selected.append(value); }
            details.append(selected);
            const button=element('button',m('explain'),'secondary'); button.type='button'; button.setAttribute('aria-haspopup','dialog');
            button.addEventListener('click',()=>explain(record));
            const hintButton=element('button',m('hint'),'secondary'); hintButton.type='button'; hintButton.setAttribute('aria-haspopup','dialog');
            hintButton.disabled=!record.card.hint;
            hintButton.addEventListener('click',()=>hint(record.card));
            const theoryButton=element('button',m('theory'),'secondary'); theoryButton.type='button'; theoryButton.setAttribute('aria-haspopup','dialog');
            theoryButton.disabled=!hasTheory(record.card);
            write(theoryButton,hasTheory(record.card) ? '' : m('noTheory'),'title');
            theoryButton.addEventListener('click',()=>theory(record.card));
            const actions=element('div','','actions'); actions.append(hintButton,theoryButton,button); details.append(actions);
            if(!record.card.hint) details.append(element('p',m('noHint'),'muted'));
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
    fillFilter('filter-subject',catalog.map(item=>item.metadata.subject));
    fillFilter('filter-level',catalog.map(item=>item.metadata.education_level));
    for(const id of ['filter-subject','filter-topic','filter-level']) $(id).addEventListener('change',renderCatalog);
    for(const button of document.querySelectorAll('[data-catalog-sort]')) button.addEventListener('click',()=>{
        const key=button.dataset.catalogSort;
        catalogSort={key,direction:catalogSort?.key===key ? -catalogSort.direction : 1};
        renderCatalog();
    });
    $('filter-reset').addEventListener('click',()=>{for(const id of ['filter-subject','filter-topic','filter-level']) $(id).value=''; renderCatalog();});
    renderCatalog();
    $('file-open').addEventListener('click',()=>$('file').click());
    // Reuse at most one URL while this page is visible; pagehide releases it, including bfcache.
    $('author-instruction').addEventListener('click',()=>{
        instructionUrl=instructionUrl || URL.createObjectURL(new Blob([globalThis.FlashcardsInstruction],{type:'text/markdown;charset=utf-8'}));
        $('author-instruction').href=instructionUrl;
    });
    $('file').addEventListener('change',()=>{if($('file').files.length) importFiles($('file').files); $('file').value='';});
    $('paste-open').addEventListener('click',()=>{ $('paste-error').hidden=true; openModal('paste-dialog',$('paste')); });
    $('paste-cancel').addEventListener('click',()=>closeModal('paste-dialog'));
    $('paste-close').addEventListener('click',()=>closeModal('paste-dialog'));
    $('paste-form').addEventListener('submit',event=>{event.preventDefault(); void importDeck(Promise.resolve($('paste').value),m('pastedText'),true);});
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
        session=check ? new CardReview(deck,selectedTopics()) : new Session(deck,{topicIds:selectedTopics(),perTopic:$('length').valueAsNumber,order:$('order').value,mode:document.querySelector('input[name=mode]:checked').value}); renderQuestion();
    });
    $('answer-form').addEventListener('change',()=>{if(session && session.mode!=='review' && !session.current.answered) $('submit-answer').disabled=!document.querySelector('input[name=answer]:checked');});
    $('answer-form').addEventListener('submit',event=>{
        event.preventDefault(); if(!session || session.done || session.mode==='review') return;
        if(session.current.answered) {session.next(); if(session.done) renderResults(); else renderQuestion();}
        else {const input=document.querySelector('input[name=answer]:checked'); if(input) submit(input.value);}
    });
    $('unknown').addEventListener('click',()=>submit(null));
    for(const [id,direction]of [['previous-card',-1],['next-card',1]])$(id).addEventListener('click',()=>{if(session?.mode==='review' && session.move(direction))renderQuestion();});
    $('hint').addEventListener('click',()=>{if(session && !session.done && (session.mode==='review' || session.mode==='learning' && (!session.current.answered || session.records.at(-1)?.outcome!=='correct'))) hint(session.current.card);});
    $('explain').addEventListener('click',()=>{if(session?.mode==='review')explain({card:session.current.card});else if(session?.current?.answered && session.mode==='learning') explain(session.records.at(-1));});
    $('theory').addEventListener('click',()=>{if(session?.mode==='review' || session?.current?.answered && session.mode==='learning') theory(session.current.card);});
    $('finish').addEventListener('click',async()=>{
        const active=session;
        if(active?.mode==='review') {session=null;setup(true);show('setup','deck-title');return;}
        const accepted=await confirmAction(m('finishTitle'),m('finishMessage'));
        if(accepted && session===active && session && !session.done) {session.finish(); renderResults();}
    });
    $('back').addEventListener('click',()=>{session=null; setup();});
    window.addEventListener('beforeunload',event=>{if(session && !session.done && session.mode!=='review') {event.preventDefault(); event.returnValue='';}});
    window.addEventListener('pagehide',()=>{const context=audioContext; audioContext=null; if(context) void context.close().catch(()=>{});if(instructionUrl){URL.revokeObjectURL(instructionUrl);instructionUrl=null;$('author-instruction').href='#';}});
    for(const control of document.querySelectorAll('[data-ui-language]'))control.addEventListener('change',()=>setLanguage(control.value));
    setLanguage(language);
})();
