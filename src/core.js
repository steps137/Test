/** Strict v4/v3/v2 card import and adaptive sessions; no DOM, persistence or network. */
(function (root) {
    'use strict';
    const math = typeof module !== 'undefined' && module.exports ? require('./math.js') : root.FlashcardsMath;
    const vector = typeof module !== 'undefined' && module.exports ? require('./vector.js') : root.FlashcardsVector;
    const ID = '[a-z][a-z0-9-]{0,63}';
    const topicPattern = new RegExp('^# (' + ID + ') \\| (.+)$');
    const cardPattern = new RegExp('^## (' + ID + ') \\| ([1-5])$');
    const optionPattern = new RegExp('^(' + ID + ') \\| (.+)$');

    /** Parse an entire v4 or strict legacy v3/v2 document before caller state changes.
     * @param {string} source - UTF-8-decoded text, at most 2 MiB encoded.
     * @returns {{title:string,metadata:object,topics:Array<object>,cards:Array<object>}} Validated deck; theory is null and illustrations empty in legacy versions.
     * @throws {Error} With a line/card location for malformed metadata, structure or formulas, including unsupported v1.
     */
    function parseDocument(source) {
        if (typeof source !== 'string' || new TextEncoder().encode(source).length > 2 * 1024 * 1024) throw new Error('Документ должен быть текстом размером до 2 MiB.');
        const lines = source.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').split('\n');
        let pos = 0;
        const deck = {title:'',metadata:{},topics:[],cards:[]};
        const topicIds = new Set(), cardIds = new Set();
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
                if (/^#{1,6}(?:\s|$)/.test(line) || /^(?:Вопрос:|Варианты:|Объяснение:|Ошибки:|Ответ:.*|Формат:.*|---)$/.test(line) || (hasHint && /^Подсказка:/.test(line)) || (isV4 && /^(?:Теория:|Иллюстрации:)/.test(line)) || new RegExp('^(?:- )?' + ID + ' \\| ').test(line)) {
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
        if (!['adaptive-cards-v2','adaptive-cards-v3','adaptive-cards-v4'].includes(deck.metadata.format)) fail('версия ' + deck.metadata.format + ' не поддерживается; нужен adaptive-cards-v4, adaptive-cards-v3 или adaptive-cards-v2. Для v1 требуется преобразование.');
        const isV4 = deck.metadata.format === 'adaptive-cards-v4';
        const hasHint = deck.metadata.format !== 'adaptive-cards-v2';
        const maxLevel = hasHint ? 5 : 3;
        deck.title = deck.metadata.title; skip();
        let topic = null;
        while (pos < lines.length) {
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
            const question = block('### Вопрос','### Варианты'); take('### Варианты');
            const options = entries(6);
            if (options.length < 2 || new Set(options.map(item=>item.text)).size !== options.length) fail('карточка ' + id + ': нужны 2–6 различных вариантов.');
            take('### Ответ'); skip();
            const answer = lines[pos];
            if (!new RegExp('^' + ID + '$').test(answer || '') || !options.some(item=>item.id===answer)) fail('карточка ' + id + ': ответ должен ссылаться на существующий ID.');
            pos++;
            const rawHint = hasHint ? block('### Подсказка',isV4?'### Теория':'### Объяснение') : null;
            const hint = isV4 && rawHint === '—' ? null : rawHint;
            const theory = isV4 ? block('### Теория','### Объяснение') : null;
            const explanation = block('### Объяснение','### Ошибки'); take('### Ошибки');
            const errors = entries(5);
            const wrongIds = options.filter(item=>item.id!==answer).map(item=>item.id);
            if (errors.length !== wrongIds.length || errors.some(item=>!wrongIds.includes(item.id))) fail('карточка ' + id + ': нужно пояснение каждого неверного варианта и только его.');
            let illustrations = [];
            if (isV4) {
                take('### Иллюстрации');
                const start = pos;
                while (pos < lines.length && !lines[pos].startsWith('#')) pos++;
                try {
                    illustrations = vector.parseIllustrations(lines.slice(start,pos).join('\n').trim(),{optionIds:options.map(item=>item.id),wrongIds,hasHint:hint!==null});
                } catch (error) { fail('карточка ' + id + ': ' + error.message); }
            }
            try {
                [question,...(hint === null ? [] : [hint]),...(theory === null ? [] : [theory]),explanation,...options.map(item=>item.text),...errors.map(item=>item.text)].forEach(text=>math.splitContent(text));
            } catch (error) { fail('карточка ' + id + ': ' + error.message); }
            deck.cards.push({id,topicId:topic.id,level,question,options,answer,hint,theory,explanation,errors,illustrations});
            topic.count++; cardIds.add(id); skip();
            if (deck.cards.length > 2000) fail('больше 2000 карточек.');
        }
        if (!deck.cards.length) fail('документ не содержит карточек.');
        if (!topic.count) fail('в теме ' + topic.id + ' нет карточек.');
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
         * @param {object} settings - topicIds, integer length and learning/diagnostic mode.
         * @param {Function} random - Injectable random source for reproducible checks.
         * @throws {Error} When settings have no valid finite test.
         */
        constructor(deck, settings, random = Math.random) {
            const ids = new Set(settings.topicIds);
            this.topics = deck.topics.filter(topic => ids.has(topic.id));
            this.pool = deck.cards.filter(card => ids.has(card.topicId));
            if (!this.topics.length || ids.size !== this.topics.length || !Number.isInteger(settings.length) || settings.length < 1 || settings.length > this.pool.length || !['learning','diagnostic'].includes(settings.mode)) throw new Error('Проверьте подтемы, режим и длину теста.');
            this.length = settings.length; this.mode = settings.mode; this.random = random;
            this.states = Object.fromEntries(this.topics.map(topic => [topic.id,{level:1,streak:0,asked:0}]));
            this.seen = new Set(); this.records = []; this.current = null; this.done = false;
            this.draw();
        }

        /** Draw the least-covered available topic, then nearest level (lower on ties).
         * Only private session state changes; no repeated card may be drawn.
         */
        draw() {
            const remaining = this.pool.filter(card => !this.seen.has(card.id));
            if (!remaining.length || this.records.length >= this.length) { this.done = true; this.current = null; return; }
            const available = this.topics.filter(topic => remaining.some(card => card.topicId === topic.id));
            const minAsked = Math.min(...available.map(topic => this.states[topic.id].asked));
            const topic = shuffle(available.filter(item => this.states[item.id].asked === minAsked),this.random)[0];
            const target = this.states[topic.id].level;
            const candidates = remaining.filter(card => card.topicId === topic.id);
            const levels = [...new Set(candidates.map(card => card.level))].sort((a,b) => Math.abs(a-target)-Math.abs(b-target) || a-b);
            const card = shuffle(candidates.filter(item => item.level === levels[0]),this.random)[0];
            this.current = {card,options:shuffle(card.options,this.random),answered:false,target};
            this.seen.add(card.id); this.states[topic.id].asked++;
        }

        /** Commit an answer exactly once and adapt the current topic.
         * @param {string|null} choice - Stable option ID, or null for “don't know”.
         * @returns {object} Answer record with actual card, outcome and before/after targets.
         * @throws {Error} On duplicate commit, invalid choice or completed session.
         */
        answer(choice) {
            if (this.done || !this.current || this.current.answered) throw new Error('Этот вопрос уже завершён.');
            const {card} = this.current;
            if (choice !== null && !card.options.some(option => option.id === choice)) throw new Error('Неизвестный вариант ответа.');
            const state = this.states[card.topicId], before = state.level;
            const outcome = choice === null ? 'unknown' : choice === card.answer ? 'correct' : 'wrong';
            if (outcome === 'correct') {
                state.streak++;
                if (state.streak === 2) { state.level = Math.min(5,state.level + 1); state.streak = 0; }
            } else { state.level = Math.max(1,state.level - 1); state.streak = 0; }
            const record = {card,choice,outcome,before,after:state.level};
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
         * @returns {object} Counts and topic/actual-level groups 1–5, including zeros; no inferred mastery scores.
         */
        summary() {
            const counts = records => ({total:records.length,correct:records.filter(r=>r.outcome==='correct').length,wrong:records.filter(r=>r.outcome==='wrong').length,unknown:records.filter(r=>r.outcome==='unknown').length});
            return {...counts(this.records),planned:this.length,
                topics:this.topics.map(topic=>({...topic,...counts(this.records.filter(r=>r.card.topicId===topic.id))})),
                levels:[1,2,3,4,5].map(level=>({level,...counts(this.records.filter(r=>r.card.level===level))}))};
        }
    }
    const api = Object.freeze({parseDocument,shuffle,Session});
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
    else root.FlashcardsCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
