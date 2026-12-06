/** Strict v6–v2 card/library import and adaptive sessions; no DOM, persistence or network. */
(function (root) {
    'use strict';
    const math = typeof module !== 'undefined' && module.exports ? require('./math.js') : root.FlashcardsMath;
    const vector = typeof module !== 'undefined' && module.exports ? require('./vector.js') : root.FlashcardsVector;
    const theoryParser = typeof module !== 'undefined' && module.exports ? require('./theory.js') : root.FlashcardsTheory;
    const ID = '[a-z][a-z0-9-]{0,63}';
    const topicPattern = new RegExp('^# (' + ID + ') \\| (.+)$');
    const cardPattern = new RegExp('^## (' + ID + ') \\| ([1-5])$');
    const optionPattern = new RegExp('^(' + ID + ') \\| (.+)$');

    /** Parse an entire v6 or strict legacy v5/v4/v3/v2 document before caller state changes.
     * @param {string} source - UTF-8-decoded text, at most 2 MiB encoded.
     * @returns {{title:string,metadata:object,topics:Array<object>,cards:Array<object>,theoryLibrary:Array<object>}} Validated deck. V6 cards have theoryRefs and null theory; library entries contain validated blocks/illustrations. Legacy retains literal theory, empty refs/library; V2/v3 have no theory/illustrations. Skill exists in v6/v5 only.
     * @throws {Error} With a line/card location for malformed metadata, structure or formulas, including unsupported v1.
     */
    function parseDocument(source) {
        if (typeof source !== 'string' || new TextEncoder().encode(source).length > 2 * 1024 * 1024) throw new Error('Документ должен быть текстом размером до 2 MiB.');
        const lines = source.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').split('\n');
        let pos = 0;
        const deck = {title:'',metadata:{},topics:[],cards:[],theoryLibrary:[]};
        const topicIds = new Set(), cardIds = new Set(), skills = new Map();
        const fail = message => { throw new Error('Строка ' + Math.min(pos + 1, lines.length) + ': ' + message); };
        const skip = () => { while (pos < lines.length && !lines[pos].trim()) pos++; };
        const take = expected => { skip(); if (lines[pos] !== expected) fail('ожидается «' + expected + '».'); pos++; };
        /** Read a nonempty multiline field and reject misplaced structural lines.
         * @param {string} marker - Opening H3 field.
         * @param {string} until - Required next H3 field.
         * @returns {string} Trimmed content of at most 12000 characters.
         */
        function block(marker, until) {
            take(marker);
            const start = pos;
            while (pos < lines.length && lines[pos] !== until) {
                const line = lines[pos].trim();
                const reserved = isV5
                    ? /^(?:Skill:|Question:|Options:|Answer:|Hint:|Theory:|Explanation:|Errors:|Figures:|Format:|---)/.test(line)
                    : /^(?:Вопрос:|Варианты:|Объяснение:|Ошибки:|Ответ:.*|Формат:.*|---)$/.test(line) || (hasHint && /^Подсказка:/.test(line)) || (isV4 && /^(?:Теория:|Иллюстрации:)/.test(line));
                if (/^#{1,6}(?:\s|$)/.test(line) || reserved || new RegExp('^(?:- )?' + ID + ' \\| ').test(line)) {
                    fail('зарезервированная структурная строка внутри ' + marker + '. Ожидается «' + until + '».');
                }
                pos++;
            }
            const value = lines.slice(start,pos).join('\n').trim();
            if (!value || value.length > 12000) fail(marker + ': нужен непустой текст до 12000 символов.');
            return value;
        }
        /** Read unique one-line option/error records, allowing blank separators.
         * @param {number} max - Maximum allowed entries.
         * @returns {Array<{id:string,text:string}>} Valid entries before the next heading.
         */
        function entries(max) {
            const result = [], ids = new Set();
            skip();
            while (pos < lines.length && !lines[pos].startsWith('#')) {
                const match = optionPattern.exec(lines[pos]);
                if (!match) fail('ожидается «id | Текст» без маркера списка.');
                if (ids.has(match[1])) fail('повтор ID варианта ' + match[1] + '.');
                if (!match[2].trim() || match[2].length > 2000) fail('текст варианта/ошибки должен содержать 1–2000 символов.');
                result.push({id:match[1],text:match[2].trim()}); ids.add(match[1]); pos++; skip();
                if (result.length > max) fail('слишком много записей (максимум ' + max + ').');
            }
            return result;
        }
        skip();
        if (lines.slice(pos,pos+5).some(line=>line==='Формат: adaptive-cards-v1')) fail('старая версия adaptive-cards-v1 не поддерживается. Преобразуйте набор в adaptive-cards-v3 по инструкции.');
        take('---');
        const allowed = new Set(['title','format','subject','topic','education_level']);
        while (pos < lines.length && lines[pos] !== '---') {
            const match = /^([a-z_]+): (.+)$/.exec(lines[pos]);
            if (!match || !allowed.has(match[1])) fail('неизвестное поле или неверная строка метазаголовка.');
            const key = match[1], raw = match[2].trim();
            if (Object.hasOwn(deck.metadata,key)) fail('повтор метаполя ' + key + '.');
            let value;
            if (raw.startsWith('"')) {
                try { value = JSON.parse(raw); } catch { fail('неверная строка в двойных кавычках.'); }
            } else if (raw.startsWith("'")) {
                if (!/^'(?:[^']|'')*'$/.test(raw)) fail('неверная строка в одинарных кавычках.');
                value = raw.slice(1,-1).replaceAll("''", "'");
            } else {
                if (/^[\[\]{}&*!|>@%#?,\-:]/.test(raw) || /:\s|\s#|[\[\]{}]/.test(raw)) fail('ожидается простая строка или строка в кавычках, без YAML-конструкций.');
                value = raw;
            }
            if (typeof value !== 'string' || !value.trim() || value.length > 200 || /[\u0000-\u001f\u007f]/.test(value)) fail('метаполе должно содержать 1–200 символов в одной строке.');
            deck.metadata[key] = value.trim(); pos++;
        }
        take('---');
        if (!deck.metadata.title || !deck.metadata.format) fail('нужны метаполя title и format.');
        if (!['adaptive-cards-v2','adaptive-cards-v3','adaptive-cards-v4','adaptive-cards-v5','adaptive-cards-v6'].includes(deck.metadata.format)) fail('версия ' + deck.metadata.format + ' не поддерживается; нужен adaptive-cards-v6, adaptive-cards-v5, adaptive-cards-v4, adaptive-cards-v3 или adaptive-cards-v2. Для v1 требуется преобразование.');
        const isV6 = deck.metadata.format === 'adaptive-cards-v6';
        const isV5 = deck.metadata.format === 'adaptive-cards-v5' || isV6;
        const isV4 = deck.metadata.format === 'adaptive-cards-v4';
        const hasFigures = isV4 || isV5;
        if (isV5 && [...allowed].some(key=>!deck.metadata[key])) fail('для v5 нужны title, format, subject, topic и education_level.');
        const field = name => '### ' + (isV5 ? name : {Question:'Вопрос',Options:'Варианты',Answer:'Ответ',Hint:'Подсказка',Theory:'Теория',Explanation:'Объяснение',Errors:'Ошибки',Figures:'Иллюстрации'}[name]);
        const hasHint = deck.metadata.format !== 'adaptive-cards-v2';
        const maxLevel = hasHint ? 5 : 3;
        deck.title = deck.metadata.title; skip();
        let topic = null;
        while (pos < lines.length) {
            if (isV6 && lines[pos]==='# Theory Library') break;
            const topicMatch = topicPattern.exec(lines[pos]);
            if (topicMatch) {
                if (topic && !topic.count) fail('в теме ' + topic.id + ' нет карточек.');
                if (topicIds.has(topicMatch[1])) fail('повтор ID темы.');
                if (!topicMatch[2].trim() || topicMatch[2].length > 200) fail('название темы должно содержать 1–200 символов.');
                topic = {id:topicMatch[1],title:topicMatch[2].trim(),count:0};
                deck.topics.push(topic); topicIds.add(topic.id); pos++; skip();
                if (deck.topics.length > 100) fail('больше 100 тем.');
                continue;
            }
            const cardMatch = cardPattern.exec(lines[pos]);
            if (!topic || !cardMatch) fail('ожидается тема «# id | Название» или карточка «## id | N», N от 1 до ' + maxLevel + '.');
            const id = cardMatch[1], level = Number(cardMatch[2]);
            if (level > maxLevel) fail('уровень карточки для ' + deck.metadata.format + ' должен быть от 1 до ' + maxLevel + '.');
            if (cardIds.has(id)) fail('повтор ID карточки ' + id + '.');
            pos++;
            let skill = null;
            if (isV5) {
                take(field('Skill')); skip();
                const match = optionPattern.exec(lines[pos] || '');
                if (!match || !match[2].trim() || match[2].length > 200) fail('Skill: нужна одна строка «id | утверждение» длиной 1–200 символов.');
                skill = {id:match[1],statement:match[2].trim()};
                if (skills.has(skill.id) && skills.get(skill.id) !== skill.statement) fail('Skill ' + skill.id + ': утверждение должно совпадать во всём наборе.');
                skills.set(skill.id,skill.statement); pos++;
            }
            const question = block(field('Question'),field('Options')); take(field('Options'));
            const options = entries(6);
            if (options.length < 2 || new Set(options.map(item=>item.text)).size !== options.length) fail('карточка ' + id + ': нужны 2–6 различных вариантов.');
            take(field('Answer')); skip();
            const answer = lines[pos];
            if (!new RegExp('^' + ID + '$').test(answer || '') || !options.some(item=>item.id===answer)) fail('карточка ' + id + ': ответ должен ссылаться на существующий ID.');
            pos++;
            const rawHint = hasHint ? block(field('Hint'),hasFigures?field('Theory'):field('Explanation')) : null;
            const hint = hasFigures && rawHint === '—' ? null : rawHint;
            const rawTheory = hasFigures ? block(field('Theory'),field('Explanation')) : null;
            const theory = isV6 ? null : rawTheory;
            const theoryRefs = isV6 ? rawTheory.split(', ') : [];
            if (isV6 && (theoryRefs.length>8 || new Set(theoryRefs).size!==theoryRefs.length || theoryRefs.some(ref=>!new RegExp('^'+ID+'$').test(ref)))) fail('карточка '+id+': Theory требует 1–8 уникальных ID через «, ».');
            const explanation = block(field('Explanation'),field('Errors')); take(field('Errors'));
            const errors = entries(5);
            const wrongIds = options.filter(item=>item.id!==answer).map(item=>item.id);
            if (errors.length !== wrongIds.length || errors.some(item=>!wrongIds.includes(item.id))) fail('карточка ' + id + ': нужно пояснение каждого неверного варианта и только его.');
            let illustrations = [];
            if (hasFigures) {
                take(field('Figures'));
                const start = pos;
                while (pos < lines.length && !lines[pos].startsWith('#')) pos++;
                try {
                    illustrations = vector.parseIllustrations(lines.slice(start,pos).join('\n').trim(),{optionIds:options.map(item=>item.id),wrongIds,hasHint:hint!==null,format:deck.metadata.format});
                } catch (error) { fail('карточка ' + id + ': ' + error.message); }
            }
            try {
                [question,...(hint === null ? [] : [hint]),...(theory === null ? [] : [theory]),explanation,...options.map(item=>item.text),...errors.map(item=>item.text)].forEach(text=>math.splitContent(text,deck.metadata.format));
            } catch (error) { fail('карточка ' + id + ': ' + error.message); }
            deck.cards.push({id,topicId:topic.id,level,skill,question,options,answer,hint,theory,theoryRefs,explanation,errors,illustrations});
            topic.count++; cardIds.add(id); skip();
            if (deck.cards.length > 2000) fail('больше 2000 карточек.');
        }
        if (!deck.cards.length) fail('документ не содержит карточек.');
        if (!topic.count) fail('в теме ' + topic.id + ' нет карточек.');
        if (isV6) {
            take('# Theory Library'); skip();
            const articleIds=new Set();
            while (pos<lines.length) {
                const match=new RegExp('^## ('+ID+') \\| (.+)$').exec(lines[pos]);
                if (!match || !match[2].trim() || match[2].length>200) fail('ожидается статья «## article-id | Название» до 200 символов.');
                const id=match[1], title=match[2].trim();
                if (articleIds.has(id)) fail('повтор ID статьи '+id+'.');
                articleIds.add(id);pos++;
                take('### Body');
                const start=pos, end=theoryParser.bodyEnd(lines,start);
                const body=lines.slice(start,end).join('\n').trim();pos=end;
                if (pos===lines.length) fail('статья '+id+': отсутствует незакрытый кодом/формулой ### Figures.');
                take('### Figures');const figuresStart=pos;
                while (pos<lines.length && !lines[pos].startsWith('#')) pos++;
                try {
                    const illustrations=vector.parseIllustrations(lines.slice(figuresStart,pos).join('\n').trim(),{article:true,format:deck.metadata.format,optionIds:[],wrongIds:[],hasHint:false});
                    const blocks=theoryParser.parseBody(body,illustrations.map(item=>item.id));
                    deck.theoryLibrary.push({id,title,body,blocks,illustrations});
                } catch(error) {fail('статья '+id+' (Body от строки '+(start+1)+'): '+error.message);}
                if(deck.theoryLibrary.length>200) fail('больше 200 статей.');
                skip();
            }
            if (!deck.theoryLibrary.length) fail('Theory Library требует хотя бы одну статью.');
            for (const card of deck.cards) for (const ref of card.theoryRefs) {
                if (!articleIds.has(ref)) fail('карточка '+card.id+': неизвестная статья '+ref+'.');
            }
        }
        return deck;
    }

    /** Fisher–Yates shuffle; preserves item identity and does not mutate input.
     * @param {Array} items - Items to shuffle.
     * @param {Function} random - RNG yielding values in [0,1).
     * @returns {Array} Shuffled copy.
     */
    function shuffle(items, random = Math.random) {
        const result = [...items];
        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(random() * (i + 1));
            [result[i],result[j]] = [result[j],result[i]];
        }
        return result;
    }

    /** In-memory session. Draw, commit once, then advance; topic adaptation never leaks across topics. */
    class Session {
        /** Construct and draw the first question.
         * @param {object} deck - Validated parseDocument result; caller must not mutate it.
         * @param {object} settings - topicIds, positive integer perTopic (default 5),
         * sequential/random order and learning/diagnostic mode. Legacy length is a total cap.
         * @param {Function} random - Injectable random source for reproducible checks.
         * @throws {Error} When settings have no valid finite test.
         */
        constructor(deck, settings, random = Math.random) {
            const ids = new Set(settings.topicIds);
            this.topics = deck.topics.filter(topic => ids.has(topic.id));
            this.pool = deck.cards.filter(card => ids.has(card.topicId));
            const perTopic = settings.perTopic ?? (settings.length === undefined ? 5 : null);
            const order = settings.order ?? 'sequential';
            if (!this.topics.length || ids.size !== this.topics.length || !['learning','diagnostic'].includes(settings.mode) || !['sequential','random'].includes(order) || (perTopic !== null && (!Number.isSafeInteger(perTopic) || perTopic < 1)) || (settings.length !== undefined && (settings.perTopic !== undefined || !Number.isInteger(settings.length) || settings.length < 1 || settings.length > this.pool.length))) throw new Error('Проверьте подтемы, режим и длину теста.');
            this.quotas = Object.fromEntries(this.topics.map(topic => [topic.id,perTopic === null ? 0 : Math.min(perTopic,this.pool.filter(card => card.topicId === topic.id).length)]));
            // Legacy total-length callers retain balanced final quotas; new callers specify perTopic.
            if (perTopic === null) {
                let allocated = 0;
                while (allocated < settings.length) for (const topic of this.topics) {
                    if (allocated < settings.length && this.quotas[topic.id] < this.pool.filter(card => card.topicId === topic.id).length) { this.quotas[topic.id]++; allocated++; }
                }
            }
            const positions = this.topics.flatMap(topic => Array(this.quotas[topic.id]).fill(topic.id));
            this.schedule = order === 'random' ? shuffle(positions,random) : positions;
            this.length = positions.length; this.mode = settings.mode; this.order = order; this.random = random;
            this.states = Object.fromEntries(this.topics.map(topic => [topic.id,{level:1,streak:0,asked:0}]));
            this.seen = new Set(); this.records = []; this.current = null; this.done = false;
            this.draw();
        }

        /** Draw the next quota position, then nearest available level (lower on ties).
         * Only private session state changes; no repeated card may be drawn.
         */
        draw() {
            const remaining = this.pool.filter(card => !this.seen.has(card.id));
            if (!remaining.length || this.records.length >= this.length) { this.done = true; this.current = null; return; }
            const topic = this.topics.find(item => item.id === this.schedule[this.records.length]);
            const target = this.states[topic.id].level;
            const candidates = remaining.filter(card => card.topicId === topic.id);
            const levels = [...new Set(candidates.map(card => card.level))].sort((a,b) => Math.abs(a-target)-Math.abs(b-target) || a-b);
            const card = shuffle(candidates.filter(item => item.level === levels[0]),this.random)[0];
            this.current = {card,options:shuffle(card.options,this.random),answered:false,target,hintUsed:false};
            this.seen.add(card.id); this.states[topic.id].asked++;
        }

        /** Mark a pre-answer learning hint without changing score, target or streak.
         * After an answer or in results this is a no-op, preserving recorded independence.
         * @returns {boolean} Whether the current unanswered card is assisted.
         */
        markHintUsed() {
            if (this.mode !== 'learning' || this.done || !this.current || this.current.answered || !this.current.card.hint) return false;
            this.current.hintUsed = true;
            return true;
        }

        /** Commit an answer exactly once; only independent answers adapt the current topic.
         * @param {string|null} choice - Stable option ID, or null for “don't know”.
         * @returns {object} Answer record with card, outcome, before/after targets and hintUsed/independent flags; assisted answers preserve level and streak.
         * @throws {Error} On duplicate commit, invalid choice or completed session.
         */
        answer(choice) {
            if (this.done || !this.current || this.current.answered) throw new Error('Этот вопрос уже завершён.');
            const {card} = this.current;
            if (choice !== null && !card.options.some(option => option.id === choice)) throw new Error('Неизвестный вариант ответа.');
            const state = this.states[card.topicId], before = state.level;
            const outcome = choice === null ? 'unknown' : choice === card.answer ? 'correct' : 'wrong';
            const hintUsed = this.current.hintUsed, independent = !hintUsed;
            if (independent && outcome === 'correct') {
                state.level = Math.min(5,state.level + 1); state.streak = 0;
            } else if (independent) { state.level = Math.max(1,state.level - 1); state.streak = 0; }
            const record = {card,choice,outcome,before,after:state.level,hintUsed,independent};
            this.records.push(record); this.current.answered = true;
            return record;
        }

        /** Advance after an answer; last answer transitions to results.
         * @throws {Error} If the current question remains unanswered.
         */
        next() {
            if (this.done) return;
            if (!this.current.answered) throw new Error('Сначала ответьте или выберите «Не знаю».');
            this.draw();
        }

        /** Finish early; an unanswered current card contributes no result. */
        finish() { this.done = true; this.current = null; }

        /** Aggregate actual answers, including selected but untested topics.
         * @returns {object} Total outcome counts and separate independent/assisted count objects, also on each topic/actual-level group 1–5 including zeros; no inferred mastery scores.
         */
        summary() {
            const counts = records => ({total:records.length,correct:records.filter(r=>r.outcome==='correct').length,wrong:records.filter(r=>r.outcome==='wrong').length,unknown:records.filter(r=>r.outcome==='unknown').length});
            const statistics = records => ({...counts(records),independent:counts(records.filter(record=>record.independent)),assisted:counts(records.filter(record=>!record.independent))});
            return {...statistics(this.records),planned:this.length,
                topics:this.topics.map(topic=>({...topic,...statistics(this.records.filter(r=>r.card.topicId===topic.id))})),
                levels:[1,2,3,4,5].map(level=>({level,...statistics(this.records.filter(r=>r.card.level===level))}))};
        }
    }
    const api = Object.freeze({parseDocument,shuffle,Session});
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
    else root.FlashcardsCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
