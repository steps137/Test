/** Page controller: transactional file import, accessible controls and disposable in-memory sessions. */
(function () {
    'use strict';
    const {parseDocument,Session,LessonSession,CardReview} = globalThis.FlashcardsCore;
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
    let authoringZipUrl = null;
    const queryOptions = new Map([
        ['check', {values:['', '0', '1'], description:'queryCheck'}],
        ['debug', {values:['0', '1'], description:'queryDebug'}],
    ]);
    const {enabled, invalid:invalidParameters} = readQuery(location.search);
    const debug = enabled.has('debug'), check = enabled.has('check');
    const testFilename = new RegExp('^(.+)-(' + messages.contentLanguages.join('|') + ')\\.(?:md|markdown)$', 'i');
    const catalog = globalThis.FlashcardsCatalog;
    const puzzleBankId = 'ingenuity';
    const lessonDecks = new WeakMap();
    let lessonPlan = [], lessonReviewSource = null;
    const lectureTopics = new Map(catalog.map(item => [item, new Set(
        Object.values(globalThis.FlashcardsLectures?.[item.id] ?? {}).flatMap(lecture => lecture.chapters.map(chapter => chapter.id))
    ).size]));
    const modalTriggers = new WeakMap();
    let catalogCollator = new Intl.Collator(messages.htmlLanguage(language),{numeric:true,sensitivity:'base'});
    const defaultCatalogSort = {keys:['subject','topic','education_level'],direction:1};
    let catalogSort = defaultCatalogSort, pendingCatalogItem = null;
    let activeScreen = null, lectureReturn = null, lecturePlayer = null;
    let importedLecture = null, importedLectureName = '', lecturePosition = null;

    /** Apply recognised flags once each and keep invalid entries for a literal diagnostic.
     * @param {string} search - Browser query string, including an optional initial question mark.
     * @returns {{enabled:Set<string>, invalid:string[]}} Enabled flags and ignored entries.
     */
    function readQuery(search) {
        const parameters = new URLSearchParams(search), enabled = new Set(), invalid = [];
        for (const key of new Set(parameters.keys())) {
            const values = parameters.getAll(key), option = queryOptions.get(key);
            if (!option || values.length !== 1 || !option.values.includes(values[0])) {
                for (const value of values) invalid.push(value === '' ? key : key + '=' + value);
            } else if (values[0] !== '0') enabled.add(key);
        }
        return {enabled, invalid};
    }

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

    /** Keep the source and current author's IDs selectable in the page footer.
     * @param {object|null} card - Visible practice card, or null outside practice.
     */
    function renderIdentity(card=null) {
        const lecture=activeScreen==='lecture' ? lectureReturn : null;
        const source=lecture
            ? m(lecture.test ? 'source' : 'lectureSource',[lecture.source])
            : sourceName ? m('source',[card && session.current?.source || sourceName]) : '';
        const position=lecture ? lecturePosition : null;
        write($('footer-test'),source);
        write($('footer-card'),card ? m('cardId',[card.id]) : '');
        write($('footer-lecture'),position
            ? position.chapterId ? m('lectureChapterId',[position.chapterId])
                : m('lecturePosition',[position.slideId,position.blockId])
            : '');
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
     * @param {string|null} screen - setup/lecture/test/results, or null for the initial catalog.
     * @param {string} heading - Optional focus destination ID.
     */
    function show(screen,heading) {
        if(activeScreen==='lecture' && screen!=='lecture') {
            lecturePlayer.close();
            lectureReturn=null;
        }
        activeScreen=screen;
        for (const id of ['setup','lecture','test','results']) $(id).hidden = id !== screen;
        if(screen==='lecture' && lectureReturn.settings) $('setup').hidden=false;
        renderImportedLectureAction();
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

    /** Mark the committed choice and correct option, then announce the outcome in the answers panel.
     * @param {object} record - Committed answer with the card key, selected option and outcome.
     */
    function showAnswerFeedback(record) {
        for(const label of $('options').children) {
            const id=label.children[0].value;
            const result=id===record.card.answer ? 'correct' : id===record.choice ? 'wrong' : null;
            if(!result) continue;
            label.dataset.result=result;
            if(id===record.choice) label.dataset.highlight='1';
            label.append(element('span',m(result==='correct'?'correctOption':'wrongOption'),'sr-only'));
        }
        const status=$('answer-status');
        write(status,record.outcome==='unknown' ? m('unknownAnswer') : outcomes[record.outcome]);
        status.focus({preventScroll:true});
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

    /** Validate and update the appropriate slot, only if this is still the latest import request.
     * @param {Promise<string>} source - Pending strict UTF-8 read or text from the catalog.
     * @param {string} name - Source filename (basename).
     * @param {object|null} group - Validated logical catalog test, or null for a standalone import.
     * @param {string|null} variantLanguage - Known catalog language; manual files use only a known suffix.
     * @returns {Promise<boolean>} Whether the test or lecture was opened.
     */
    async function importMaterial(source,name,group=null,variantLanguage=null) {
        const version=++importVersion;
        let lectureSource=false;
        if (cancelConfirmation) cancelConfirmation();
        $('import-error').hidden=true;
        write($('import-status'),m('checking'));
        try {
            const text=await source;
            if(version!==importVersion) return false;
            const candidateName=name.split(/[\\/]/).at(-1);
            lectureSource=!group && globalThis.FlashcardsLecture.isLectureSource(text);
            if(lectureSource) {
                const lecture=globalThis.FlashcardsLecture.parseLecture(text);
                write($('import-status'),m('lectureLoaded',[candidateName]));
                $('catalog').open=false;
                setImportedLecture(lecture,candidateName);
                return true;
            }
            const candidate=parseDocument(text);
            if(session && !session.done) {
                const accepted=await confirmAction(m('replaceTitle'),m('replaceMessage'));
                if(version!==importVersion) return false;
                if(!accepted) { write($('import-status'),m('cancelled')); return false; }
            }
            deck=candidate; session=null; sourceName=candidateName; testGroup=group;
            testLanguage=variantLanguage || testFilename.exec(candidateName)?.[2].toLowerCase() || null;
            write($('import-status'),m('loaded',[name,deck.cards.length,deck.topics.length]));
            $('catalog').open=false;
            setup(); return true;
        } catch(error) {
            if(version!==importVersion) return false;
            const target=$('import-error');
            const line=lectureSource && /^Lecture line (\d+):/.exec(error.message)?.[1];
            const lectureDetail = error.unknownElement && line
                ? m('lectureUnknownElement',[Number(line), error.unknownElement])
                : line ? m('lectureCheckLine',[Number(line)]) : '';
            write(target,lectureSource ? m('lectureLoadError',[lectureDetail]) : m('loadError',[messages.fromError(error)]));
            target.hidden=false; target.focus();
            write($('import-status'),m(lectureSource ? 'lectureFileRetry' : 'retry'));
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
        void importMaterial(source,file?.name || '');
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
        try { await importMaterial(Promise.resolve(variant.source),variant.filename,item.variants?item:null,selectedLanguage); }
        finally { if(pendingCatalogItem===item) pendingCatalogItem=null; }
    }

    /** Derive filter associations, then stably sort rows without changing the active deck. */
    function renderCatalog() {
        const showInformation=$('catalog-info').checked;
        const subject=$('filter-subject').value;
        const topics=subject ? catalog.filter(item=>item.metadata.subject===subject).map(item=>item.metadata.topic) : catalog.map(item=>item.metadata.topic);
        fillFilter('filter-topic',topics);
        const matches=catalog.filter(item=>(!subject || item.metadata.subject===subject) && (!$('filter-topic').value || item.metadata.topic===$('filter-topic').value) && (!$('filter-level').value || item.metadata.education_level===$('filter-level').value));
        const {keys,direction}=catalogSort;
        matches.sort((a,b)=>{
            for(const key of keys) {
                const result=key==='lectureTopicCount' ? lectureTopics.get(a)-lectureTopics.get(b)
                    : key==='count' || key==='topicCount' ? a[key]-b[key]
                    : /^level-[1-5]$/.test(key) ? a.levels[Number(key.at(-1))-1]-b.levels[Number(key.at(-1))-1]
                    : key==='languages' ? catalogCollator.compare((a.languages||[]).join(','),(b.languages||[]).join(','))
                    : catalogCollator.compare(a.metadata[key],b.metadata[key]);
                if(result) return result*direction;
            }
            return catalog.indexOf(a)-catalog.indexOf(b);
        });
        write($('catalog-count'),m('sets',[matches.length]));
        for(const button of document.querySelectorAll('[data-catalog-sort]')) {
            const key=button.dataset.catalogSort;
            const active=keys[0]===key;
            button.parentElement.hidden=!showInformation && key.startsWith('level-');
            button.parentElement.setAttribute('aria-sort',active ? (direction===1?'ascending':'descending') : 'none');
            write(button.querySelector('.sort-direction'),active ? (direction===1?' ↑':' ↓') : ' ↕');
        }
        $('catalog-list').replaceChildren();
        if(!matches.length) {
            const row=element('tr'),cell=element('td',m('noMatches'),'muted');
            cell.colSpan=showInformation ? 12 : 7; row.append(cell); $('catalog-list').append(row);
        }
        for(const item of matches) {
            const row=element('tr','','catalog-entry'); row.tabIndex=0;
            row.setAttribute('aria-label',item.metadata.title);
            row.lang=messages.htmlLanguage(item.baseLanguage);
            const values=[item.metadata.subject,item.metadata.topic,item.metadata.education_level,(item.languages||[]).join(', '),lectureTopics.get(item),item.topicCount,item.count];
            if(showInformation) values.push(...item.levels);
            for(const value of values) {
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
     * @param {boolean} preserve - Retain checked topics, count, difficulty limit, order and focus.
     */
    function setup(preserve=false) {
        const selected=preserve ? selectedTopics() : deck.topics.map(topic=>topic.id);
        write($('deck-title'),deck.title); write($('deck-count'),m('cardCount',[deck.cards.length]));
        $('deck-title').lang=messages.htmlLanguage(testLanguage);
        const {subject,topic,education_level}=deck.metadata;
        const metadata=m('testMetadata',[subject,topic,education_level]);
        write($('setup-test-meta'),metadata); write($('practice-test-meta'),metadata);
        $('topics').replaceChildren();
        for (const topic of deck.topics) {
            const label = element('label','','topic');
            const input = element('input'); input.type = 'checkbox'; input.name = 'topic'; input.value = topic.id; input.checked = selected.includes(topic.id);
            const title=element('span',topic.title);title.lang=messages.htmlLanguage(testLanguage);
            label.append(input,title,element('small',m('pieces',[topic.count]))); $('topics').append(label);
        }
        if(!preserve) {
            $('length').value=5; $('max-difficulty').value='5'; $('order').value='sequential';
            $('lesson-setup').hidden=true; $('lesson-lecture').checked=false;
            $('lesson-review-bank').value=''; $('lesson-review-topic').value='';
            $('lesson-review-count').value='1'; $('lesson-puzzle-count').value='0';
        }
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
                if(activeScreen==='lecture') show('setup');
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

    /** Match an imported lecture to the active bank and verify chapter IDs against its topics.
     * @returns {object|null} Matching imported lecture for practice, when available.
     */
    function pairedImportedLecture() {
        if(!deck || !importedLecture) return null;
        const bankId=testGroup?.id || testFilename.exec(sourceName)?.[1];
        return globalThis.FlashcardsLecture.matchesBank(importedLecture,bankId,testLanguage,deck.topics) ? importedLecture : null;
    }

    /** Select lecture chapters in bank topic order.
     * @param {object|null} lecture - Available lecture for the active bank.
     * @param {Array<object>} selected - Selected bank topics in their original order.
     * @returns {object|null} Player input, or null if no chapter matches the selected topics.
     */
    function lectureSelection(lecture,selected) {
        if(!lecture) return null;
        const byId=new Map(lecture.chapters.map(chapter=>[chapter.id,chapter]));
        const chapters=selected.map(topic=>byId.get(topic.id)).filter(Boolean);
        return chapters.length ? {...lecture,chapters} : null;
    }

    /** @returns {string|null} Base route, including when a lecture temporarily covers that route. */
    function lectureHostScreen() { return lectureReturn ? lectureReturn.screen : activeScreen; }

    /** Keep the standalone reopen action available when settings do not offer the imported lecture. */
    function renderImportedLectureAction() {
        const paired=activeScreen==='setup' && pairedImportedLecture();
        const ids=paired ? selectedTopics() : [];
        const matchedInSettings=paired && paired.chapters.some(chapter=>ids.includes(chapter.id));
        $('imported-lecture').hidden=!importedLecture || activeScreen==='lecture' || Boolean(matchedInSettings);
    }

    /** Prefer imported chapters when selected, with the embedded catalog lecture as fallback.
     * @param {Array<object>} selected - Selected topics in their original order.
     * @returns {object|null} Settings player input or null when no chapter matches the selection.
     */
    function settingsLectureSelection(selected) {
        return lectureSelection(pairedImportedLecture(),selected) ||
            lectureSelection(globalThis.FlashcardsLectures?.[testGroup?.id]?.[testLanguage],selected);
    }

    /** Store a parsed lecture independently of the current deck and display it immediately.
     * @param {object} lecture - Validated imported or preloaded lecture for the independent slot.
     * @param {string} [name] - Original Markdown basename, when opened from a file.
     */
    function setImportedLecture(lecture,name=`${lecture.bankId}-${lecture.language}.md`) {
        importedLecture=lecture;
        importedLectureName=name;
        write($('imported-lecture-open'),m('reopenLectureNamed',[lecture.title]),'aria-label');
        $('imported-lecture-open').title=lecture.title;
        if(deck) updateSettings();
        openImportedLecture('file-open');
    }

    /** Open the stored lecture with a practice route only when returning to matching settings.
     * @param {string} focus - Control to refocus after standalone viewing.
     */
    function openImportedLecture(focus) {
        if(!importedLecture) return;
        const paired=pairedImportedLecture();
        if(lectureHostScreen()==='setup' && paired) {
            const ids=selectedTopics();
            const selection=lectureSelection(paired,deck.topics.filter(topic=>ids.includes(topic.id)));
            if(selection) {
                showLecture(selection,{preview:false,canPractice:!$('start').disabled},'lecture-open');
                return;
            }
        }
        showLecture(importedLecture,{preview:true,canPractice:false},focus);
    }

    /**
     * Open the shared player without changing imported practice data or the previous route.
     * @param {object} lecture - Parsed lecture with its display chapters.
     * @param {object} options - Preview flag and practice availability.
     * @param {string} focus - Control to refocus after leaving the lecture.
     */
    function showLecture(lecture,options,focus) {
        lecturePlayer ??= new globalThis.FlashcardsLecturePlayer.LecturePlayer($('lecture'), {
            write, message:m, htmlLanguage:messages.htmlLanguage, back:leaveLecture,
            practice:()=>$('settings').requestSubmit($('start')),
            position:position=>{
                lecturePosition=position;
                if(activeScreen==='lecture') renderIdentity();
            }
        });
        const settings=!options.preview;
        const test=settings || lecture===pairedImportedLecture();
        lectureReturn={screen:lectureHostScreen(),focus,settings,test,source:test ? sourceName : importedLectureName};
        lecturePlayer.open(lecture,options);
        for(const attribute of ['title','aria-label']) write($('lecture-practice'),m(check?'cardReview':$('lesson-setup').hidden?'start':'lessonPractice'),attribute);
        if(lecture===globalThis.FlashcardsStandaloneLecture) $('lecture-preview-label').hidden=true;
        show('lecture','lecture-heading');
        $('lecture').scrollIntoView({block:'start'});
    }

    /** Stop playback and restore the previous screen and its originating action. */
    function leaveLecture() {
        if(!lectureReturn) return;
        show(lectureReturn.screen,lectureReturn.focus);
        if(activeScreen==='setup') updateSettings();
    }

    /** Update source choices without replacing the select or disturbing an unchanged choice.
     * @param {HTMLSelectElement} control - Owned source control.
     * @param {Array<object>} choices - Stable IDs and display names.
     * @param {string} placeholder - Message for the empty/default choice.
     */
    function lessonChoices(control,choices,placeholder) {
        const options=[...control.options];
        if(options.length===choices.length+1 && choices.every((choice,index)=>options[index+1].value===choice.id && options[index+1].textContent===choice.title)) return;
        const previous=control.value;
        const empty=element('option',m(placeholder)); empty.value='';
        control.replaceChildren(empty,...choices.map(choice=>{
            const option=element('option',choice.title); option.value=choice.id;
            return option;
        }));
        if(choices.some(choice=>choice.id===previous)) control.value=previous;
    }

    /** Read the current composition from matching catalog variants and count eligible cards.
     * @param {number} mainCount - Final number of main questions after its existing caps.
     * @param {number} maxDifficulty - Upper difficulty bound for every lesson source.
     * @param {object|null} lecture - Selected chapters, if available.
     * @returns {boolean} Whether composition fields permit starting the lesson.
     */
    function updateLesson(mainCount,maxDifficulty,lecture) {
        const builder=$('lesson-setup'),toggle=$('lesson-toggle');
        toggle.hidden=check;
        toggle.setAttribute('aria-expanded',String(!builder.hidden));
        write(toggle,m(builder.hidden?'lessonBuild':'lessonCollapse'));
        lessonPlan=[];
        if(builder.hidden || check) return true;

        const ownId=testGroup?.id || testFilename.exec(sourceName)?.[1]?.toLowerCase();
        const peers=catalog.filter(item=>item.id!==ownId && item.metadata.education_level===deck.metadata.education_level && item.variants[testLanguage]);
        const reviewBanks=peers.filter(item=>item.id!==puzzleBankId);
        const reviewBank=$('lesson-review-bank'),reviewTopic=$('lesson-review-topic');
        lessonChoices(reviewBank,reviewBanks.map(item=>({id:item.id,title:item.variants[testLanguage].metadata.title})),reviewBanks.length?'lessonNoReview':'lessonUnavailable');
        reviewBank.disabled=!reviewBanks.length;
        const reviewVariant=reviewBanks.find(item=>item.id===reviewBank.value)?.variants[testLanguage] || null;
        if(reviewVariant!==lessonReviewSource) {
            reviewTopic.value='';
            lessonReviewSource=reviewVariant;
        }
        const puzzleVariant=peers.find(item=>item.id===puzzleBankId)?.variants[testLanguage];
        let valid=true;
        const counts={review:0,puzzle:0};
        for(const [kind,variant,min] of [['review',reviewVariant,1],['puzzle',puzzleVariant,0]]) {
            const input=$(`lesson-${kind}-count`), limit=$(`lesson-${kind}-limit`);
            $(`lesson-${kind}-count-field`).hidden=!variant;
            input.disabled=!variant;
            input.removeAttribute('aria-invalid');
            limit.hidden=true;
            if(kind==='review') $('lesson-review-topic-field').hidden=!variant;
            if(!variant) {
                if(kind==='puzzle') {write(limit,m('lessonUnavailable'));limit.hidden=false;}
                continue;
            }
            if(!lessonDecks.has(variant)) lessonDecks.set(variant,parseDocument(variant.source));
            const extraDeck=lessonDecks.get(variant);
            if(kind==='review') lessonChoices(reviewTopic,extraDeck.topics,'lessonAllSubtopics');
            const selected=kind==='review' && reviewTopic.value;
            const topicIds=selected ? [selected] : extraDeck.topics.map(topic=>topic.id);
            const available=extraDeck.cards.filter(card=>topicIds.includes(card.topicId) && card.level<=maxDifficulty).length;
            const requested=input.valueAsNumber;
            const validCount=Number.isSafeInteger(requested) && requested>=min;
            if(!validCount || requested>available) {
                if(!validCount) {valid=false;input.setAttribute('aria-invalid','true');}
                write(limit,m(validCount?'lessonAvailable':'lessonCountError',[validCount?available:min]));
                limit.hidden=false;
            }
            const count=validCount ? Math.min(requested,available) : 0;
            counts[kind]=count;
            if(count) lessonPlan.push({kind,deck:extraDeck,topicIds,count,source:variant.filename});
        }
        $('lesson-lecture-field').hidden=!lecture;
        $('lesson-lecture').disabled=!lecture;
        write($('lesson-total'),m('lessonTotal',[mainCount+counts.review+counts.puzzle,mainCount,counts.review,counts.puzzle]));
        return valid;
    }

    /** Recompute availability and actionable validation after any settings edit. */
    function updateSettings() {
        if (!deck) return;
        const ids = selectedTopics();
        const length = $('length').valueAsNumber;
        const maxDifficulty = check ? 5 : Number($('max-difficulty').value);
        const validDifficulty = Number.isInteger(maxDifficulty) && maxDifficulty >= 1 && maxDifficulty <= 5;
        const validQuota = check || Number.isSafeInteger(length) && length >= 1;
        const available = new Map(deck.topics.map(topic=>[topic.id,0]));
        for (const card of deck.cards) {
            if (card.level <= maxDifficulty) available.set(card.topicId,available.get(card.topicId)+1);
        }
        for (const label of $('topics').children) {
            const [input,,count]=label.children;
            write(count,m('pieces',[available.get(input.value)]));
        }
        const selected=deck.topics.filter(topic=>ids.includes(topic.id));
        const total=validQuota && validDifficulty ? selected.reduce((sum,topic)=>{
            const count=available.get(topic.id);
            return sum+(check ? count : Math.min(length,count));
        },0) : 0;
        const lecture=settingsLectureSelection(selected);
        const lesson=!check && !$('lesson-setup').hidden;
        const valid=updateLesson(total,maxDifficulty,lecture) && total>0;
        write($('length-hint'),m('quotaHelp',[total]));
        write($('length'),m('quotaHelp',[total]),'title');
        $('review-help').hidden=!check;
        $('topic-help').hidden=!check;
        $('practice-quota').hidden=check;
        $('practice-difficulty').hidden=check;
        $('practice-order').hidden=check;
        $('quota-down').disabled=length<=1;
        $('adaptation-help').hidden=check;
        write($('start-label'),m(check?'cardReview':lesson?(activeScreen==='lecture'?'lessonPractice':'lessonStart'):'start'));
        $('start').disabled = !valid;
        if(activeScreen==='lecture' && lectureReturn.settings) $('lecture-practice').disabled=!valid;
        $('lecture-open').hidden=lesson || !lecture;
        renderImportedLectureAction();
        let warning='';
        if (!ids.length) warning=m('selectTopic');
        else if (!validDifficulty) warning=m('invalidMaxDifficulty');
        else if (!validQuota) warning=m('invalidQuota');
        else if (!valid) warning=m('noCardsWithinDifficulty',[maxDifficulty]);
        else if (!check) {
            const limited=selected.filter(topic=>available.get(topic.id)<length);
            if (limited.length) {
                const format=new Intl.NumberFormat(messages.htmlLanguage(language));
                warning=m('limited',[limited.map(topic=>topic.title+': '+format.format(available.get(topic.id))).join('; ')]);
            }
        }
        write($('settings-warning'),warning); $('settings-warning').hidden = !warning;
    }


    /** Render one question, with answer hints only under the explicit debug policy. */
    function renderQuestion() {
        const {card,options,kind,deck:cardDeck=deck}=session.current;
        const reviewing=session.mode==='review';
        const lesson=session instanceof LessonSession;
        const position=reviewing?session.index:lesson?session.position:session.records.length;
        const extra=kind==='review' || kind==='puzzle';
        write($('theory-title'),m('theory')); $('theory-body').classList.remove('theory-article');
        for(const id of ['hint-body','theory-body','explanation-body']) $(id).replaceChildren();
        $('answer-scroll').scrollTop=0; $('question-text').scrollTop=0;
        write($('test-mode'),m(reviewing?'cardReview':lesson?'lesson':'learning'));
        const {subject,topic,education_level}=cardDeck.metadata;
        write($('practice-test-meta'),m('testMetadata',[subject,topic,education_level]));
        write($('finish'),m(reviewing?'exitReview':'finish'));
        write($('position'),m(reviewing?'reviewPosition':'position',[position+1,session.length]));
        $('progress').max=session.length; $('progress').value=reviewing?position+1:position;
        write($('progress'),m(reviewing?'reviewProgress':'answeredProgress'),'aria-label');
        $('lesson-question-kind').hidden=!extra;
        if(extra) write($('lesson-question-kind'),m(lessonKind(kind)));
        write($('question-topic'),cardDeck.topics.find(topic=>topic.id===card.topicId).title);
        $('question-topic').lang=messages.htmlLanguage(testLanguage);
        write($('question-level'),card.level+'/5');
        write($('question-heading'),m('questionNumber',[position+1]));
        renderPart($('question-text'),card,'question',card.question);
        $('options').replaceChildren(); $('answers').disabled=reviewing;
        for(const option of options) {
            const label=element('label','','option');
            if((debug || reviewing) && option.id===card.answer) label.classList.add('debug-correct');
            const input=element('input'); input.type='radio'; input.name='answer'; input.value=option.id;
            const marker=element('span','','option-mark'); marker.setAttribute('aria-hidden','true');
            const content=element('span','','rich'); renderPart(content,card,'option:'+option.id,option.text);
            label.append(input,marker,content); $('options').append(label);
        }
        $('next-question').hidden=true; $('next-question').disabled=true;
        $('unknown').disabled=false; $('unknown').hidden=reviewing || kind==='puzzle';
        $('lesson-skip').hidden=kind!=='puzzle';
        $('hint').disabled=!card.hint; write($('hint'),'','title');
        for(const id of ['theory','explain']) {$(id).hidden=!reviewing; $(id).disabled=!reviewing; write($(id),'','title');}
        write($('answer-status'),'');
        $('previous-card').hidden=!reviewing; $('next-card').hidden=!reviewing;
        if(reviewing) {
            $('previous-card').disabled=session.index===0; $('next-card').disabled=session.index===session.length-1;
            $('hint').disabled=false;
        }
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
     * @param {object} cardDeck - Source deck holding this card's local theory library.
     */
    function theory(card,cardDeck=session?.current?.deck || deck) {
        if(!hasTheory(card)) {
            if(session?.mode==='review') {write($('theory-title'),m('theory'));write($('theory-body'),m('noTheory'));openModal('theory-dialog',$('theory-close'));}
            return;
        }
        const body=$('theory-body'), title=$('theory-title'), dialog=$('theory-dialog');
        body.classList.remove('theory-article');
        if (!card.theoryRefs?.length) {
            write(title,m('theory'));renderPart(body,card,'theory',card.theory);
        } else {
            const articles=card.theoryRefs.map(id=>cardDeck.theoryLibrary.find(article=>article.id===id));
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
        const body=$('explanation-body'); body.replaceChildren();
        if(record.outcome==='wrong') {
            const mistake=element('div','','distractor');
            const text=element('div','','rich'); renderPart(text,record.card,'error:'+record.choice,record.card.errors.find(item=>item.id===record.choice).text);
            mistake.append(text); body.append(mistake);
        }
        const solution=element('div','','rich solution-text'); renderPart(solution,record.card,'explanation',record.card.explanation); body.append(solution);
        openModal('explanation-dialog',$('explanation-close'));
    }

    /** Commit once and open the next-question controls while keeping the current card visible.
     * @param {string|null} choice - Stable option ID or explicit unknown.
     */
    function submit(choice) {
        if(!session || session.done || session.mode==='review' || session.current.answered) return;
        const record=session.answer(choice);
        showAnswerActions(record.card);
        if(record.outcome==='correct') {
            $('hint').disabled=true;
            write($('hint'),m('correctHint'),'title');
        }
        showAnswerFeedback(record);
        if(record.outcome!=='unknown') void playAnswerSound(record.outcome);
    }

    /** Expose feedback actions for a committed answer or a skipped optional puzzle.
     * @param {object} card - Current card whose answer phase has ended.
     */
    function showAnswerActions(card) {
        $('answers').disabled=true; $('unknown').disabled=true; $('lesson-skip').hidden=true;
        for(const id of ['theory','explain','next-question']) $(id).hidden=false;
        $('next-question').disabled=false; $('explain').disabled=false;
        $('theory').disabled=!hasTheory(card);
        write($('theory'),hasTheory(card) ? '' : m('noTheory'),'title');
        $('progress').value=session.completed ?? session.records.length;
    }

    /** Move focus between unanswered options without activating their native radio selection.
     * @param {KeyboardEvent} event - Keyboard event from an answer radio or its container.
     */
    function navigateAnswers(event) {
        const input=event.target;
        if(input.name!=='answer' || $('answers').disabled) return;
        if(event.key==='Enter') {
            event.preventDefault();
            if(!event.repeat) input.click();
            return;
        }
        const direction={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[event.key];
        if(!direction) return;
        event.preventDefault();
        const options=[...$('options').children].map(label=>label.children[0]);
        options[(options.indexOf(input)+direction+options.length)%options.length].focus();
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
        if (item.total) {
            const bar = element('div','','bar'); bar.setAttribute('aria-hidden','true');
            const fill = element('div','','bar-fill'); fill.style.width = `${100*item.correct/item.total}%`; bar.append(fill); box.append(bar);
            box.append(element('small',m('metricDetails',[m('metricErrors',[item.wrong,item.unknown]),m('averageScoreValue',[m('scoreNumber',[item.averageScore])])])));
        } else {
            box.append(element('small',m('averageScoreValue',[m('scoreNumber',[item.averageScore])])));
        }
        return box;
    }

    const lessonKind=kind=>kind==='review'?'lessonReview':'lessonPuzzle';

    /** Build end-of-session analysis entirely from committed records; untested topics remain visible. */
    function renderResults() {
        const summary = session.summary();
        const lesson=session instanceof LessonSession;
        const resultTitle=element('span',deck.title);resultTitle.lang=messages.htmlLanguage(testLanguage);
        const mainProgress=m('resultCount',['',summary.total,summary.planned,m(summary.total<summary.planned?'finishedEarly':'finished')]);
        const independence=m('independenceCount',[summary.independent.total,summary.independent.correct,summary.independent.wrong,summary.independent.unknown,summary.assisted.total,summary.assisted.correct,summary.assisted.wrong,summary.assisted.unknown]);
        $('results-count').replaceChildren(resultTitle);
        $('results-count').className=lesson?'lesson-result-overview':'';
        if(lesson) $('results-count').append(element('span',m('lessonExercisesDone',[session.completed,session.length])),element('span',m('lessonMainResult',[summary.total ? m('metric',[summary.correct,summary.total]) : m('untested')])));
        $('results-count').append(element('span',lesson?independence:m('resultSummary',[mainProgress,independence])));
        $('score').replaceChildren();
        const average=element('div','','score-item');average.append(element('strong',m('scoreNumber',[summary.averageScore])),element('span',m('averageScore')));$('score').append(average);
        for (const [value,label] of [[summary.correct,m('correct')],[summary.wrong,m('errors')],[summary.unknown,m('unknown')]]) {
            const card = element('div','','score-item'); card.append(element('strong',m('number',[value])),element('span',label)); $('score').append(card);
        }
        $('lesson-results').hidden=!summary.supplements?.length;
        $('lesson-results-groups').replaceChildren();
        for(const item of summary.supplements || []) {
            const result=item.total ? m('metric',[item.correct,item.total]) : m('untested');
            $('lesson-results-groups').append(element('p',m('lessonExtraResult',[m(lessonKind(item.kind)),result,item.planned])));
            if(item.skipped) $('lesson-results-groups').append(element('p',m('lessonSkipped',[item.skipped]),'muted'));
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
            const cardDeck=record.deck || deck;
            const topic = cardDeck.topics.find(item=>item.id===record.card.topicId);
            const heading=element('summary'),topicTitle=element('span',topic.title);topicTitle.lang=messages.htmlLanguage(testLanguage);
            heading.append(element('span',m('reviewNumber',[(record.position ?? index)+1])));
            if(record.kind && record.kind!=='main') heading.append(element('span',m(lessonKind(record.kind)),'eyebrow lesson-review-kind'));
            heading.append(topicTitle,element('span',m('reviewTail',[record.card.level,outcomes[record.outcome],m(record.independent?'independent':'assisted')])));details.append(heading);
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
            theoryButton.addEventListener('click',()=>theory(record.card,cardDeck));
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
    $('catalog-info').addEventListener('change',()=>{
        if(!$('catalog-info').checked && catalogSort.keys[0].startsWith('level-')) catalogSort=defaultCatalogSort;
        renderCatalog();
    });
    $('catalog-filters').addEventListener('change',()=>{
        $('catalog-filter-fields').hidden=!$('catalog-filters').checked;
        fitPractice();
    });
    fillFilter('filter-subject',catalog.map(item=>item.metadata.subject));
    fillFilter('filter-level',catalog.map(item=>item.metadata.education_level));
    for(const id of ['filter-subject','filter-topic','filter-level']) $(id).addEventListener('change',renderCatalog);
    for(const button of document.querySelectorAll('[data-catalog-sort]')) button.addEventListener('click',()=>{
        const key=button.dataset.catalogSort;
        catalogSort={keys:[key],direction:catalogSort.keys[0]===key ? -catalogSort.direction : 1};
        renderCatalog();
    });
    $('filter-reset').addEventListener('click',()=>{for(const id of ['filter-subject','filter-topic','filter-level']) $(id).value=''; renderCatalog();});
    renderCatalog();
    $('catalog').hidden=!catalog.length;
    $('file-open').addEventListener('click',()=>$('file').click());
    // Reuse at most one URL while this page is visible; pagehide releases it, including bfcache.
    const authorSkillLink=$('author-skill');
    const authoringZip=globalThis.FlashcardsAuthoringZip;
    $('author-download').hidden=!authoringZip;
    if(authoringZip) authorSkillLink.addEventListener('click',()=>{
        if(!authoringZipUrl) {
            const bytes=Uint8Array.from(atob(authoringZip),character=>character.charCodeAt(0));
            authoringZipUrl=URL.createObjectURL(new Blob([bytes],{type:'application/zip'}));
        }
        authorSkillLink.href=authoringZipUrl;
    });
    $('file').addEventListener('change',()=>{if($('file').files.length) importFiles($('file').files); $('file').value='';});
    $('help-open').addEventListener('click',()=>openModal('help-dialog',$('help-close')));
    $('help-close').addEventListener('click',()=>closeModal('help-dialog'));
    $('query-close').addEventListener('click',()=>closeModal('query-dialog'));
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
    $('imported-lecture-open').addEventListener('click',()=>openImportedLecture('imported-lecture-open'));
    $('lecture-open').addEventListener('click',()=>{
        if(!deck) return;
        const ids=selectedTopics();
        const selection=settingsLectureSelection(deck.topics.filter(topic=>ids.includes(topic.id)));
        if(selection) showLecture(selection,{preview:false,canPractice:!$('start').disabled},'lecture-open');
    });
    $('lesson-toggle').addEventListener('click',()=>{
        const builder=$('lesson-setup');
        builder.hidden=!builder.hidden;
        if(builder.hidden && activeScreen==='lecture') show('setup','lesson-toggle');
        updateSettings();
        if(!builder.hidden) $('lesson-heading').focus();
    });
    for(const [id,step] of [['quota-up','stepUp'],['quota-down','stepDown']]) $(id).addEventListener('click',()=>{
        $('length')[step](); updateSettings();
    });
    $('settings').addEventListener('submit',event=>{
        event.preventDefault(); updateSettings(); if($('start').disabled) return;
        const settings={topicIds:selectedTopics(),perTopic:$('length').valueAsNumber,maxDifficulty:Number($('max-difficulty').value),order:$('order').value,mode:'learning'};
        const lesson=!$('lesson-setup').hidden;
        if(lesson && activeScreen!=='lecture' && !$('lesson-lecture').disabled && $('lesson-lecture').checked) {
            const lecture=settingsLectureSelection(deck.topics.filter(topic=>settings.topicIds.includes(topic.id)));
            showLecture(lecture,{preview:false,canPractice:true},'start');
            updateSettings();
            return;
        }
        session=check ? new CardReview(deck,settings.topicIds) : lesson ? new LessonSession(deck,settings,lessonPlan) : new Session(deck,settings);
        renderQuestion();
        $('test').scrollIntoView({block:'start'});
    });
    $('options').addEventListener('keydown',navigateAnswers);
    $('options').addEventListener('change',event=>{
        const input=event.target;
        if(input.name==='answer' && input.checked) submit(input.value);
    });
    $('next-question').addEventListener('click',()=>{
        if(!session?.current?.answered || session.done) return;
        session.next(); if(session.done) renderResults(); else renderQuestion();
    });
    $('unknown').addEventListener('click',()=>submit(null));
    $('lesson-skip').addEventListener('click',()=>{
        if(!(session instanceof LessonSession) || session.current?.kind!=='puzzle' || session.current.answered) return;
        session.skipPuzzle();
        showAnswerActions(session.current.card);
        $('hint').disabled=true;
        $('explain').focus();
    });
    for(const [id,direction]of [['previous-card',-1],['next-card',1]])$(id).addEventListener('click',()=>{if(session?.mode==='review' && session.move(direction))renderQuestion();});
    $('hint').addEventListener('click',()=>{if(session && !session.done && (session.mode==='review' || session.mode==='learning' && (!session.current.answered || session.records.at(-1)?.outcome!=='correct'))) hint(session.current.card);});
    $('explain').addEventListener('click',()=>{if(session?.mode==='review' || session?.current?.skipped)explain({card:session.current.card});else if(session?.current?.answered && session.mode==='learning') explain(session.records.at(-1));});
    $('theory').addEventListener('click',()=>{if(session?.mode==='review' || session?.current?.answered && session.mode==='learning') theory(session.current.card);});
    $('finish').addEventListener('click',async()=>{
        const active=session;
        if(active?.mode==='review') {session=null;setup(true);show('setup','deck-title');return;}
        const accepted=await confirmAction(m('finishTitle'),m('finishMessage'));
        if(accepted && session===active && session && !session.done) {session.finish(); renderResults();}
    });
    $('back').addEventListener('click',()=>{
        const lesson=session instanceof LessonSession;
        session=null; setup(lesson);
        if(lesson) {show('setup','lesson-heading');updateSettings();}
    });
    window.addEventListener('beforeunload',event=>{if(session && !session.done && session.mode!=='review') {event.preventDefault(); event.returnValue='';}});
    window.addEventListener('pagehide',()=>{
        leaveLecture();
        const context=audioContext; audioContext=null; if(context) void context.close().catch(()=>{});
        if(authoringZipUrl) {
            URL.revokeObjectURL(authoringZipUrl);
            authoringZipUrl=null;
            authorSkillLink.href='#';
        }
    });
    for(const control of document.querySelectorAll('[data-ui-language]'))control.addEventListener('change',()=>setLanguage(control.value));
    setLanguage(language);
    if(globalThis.FlashcardsStandaloneLecture) setImportedLecture(globalThis.FlashcardsStandaloneLecture);
    if(invalidParameters.length) {
        $('query-invalid').append(...invalidParameters.map(value=>{
            const item=element('li');item.append(element('code',value));return item;
        }));
        $('query-valid').append(...[...queryOptions.values()].map(option=>element('li',m(option.description))));
        openModal('query-dialog',$('query-close'));
    }
})();
