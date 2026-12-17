/** Strict v6 import, adaptive practice and lessons, and isolated card review; no DOM, persistence or network. */
(function (root) {
    'use strict';
    const messages = typeof module !== 'undefined' && module.exports ? require('./messages.js') : root.FlashcardsMessages;
    const vector = typeof module !== 'undefined' && module.exports ? require('./vector.js') : root.FlashcardsVector;
    const theoryParser = typeof module !== 'undefined' && module.exports ? require('./theory.js') : root.FlashcardsTheory;
    const ID = '[a-z][a-z0-9-]{0,63}';
    const topicPattern = new RegExp('^# (' + ID + ') \\| (.+)$');
    const cardPattern = new RegExp('^## (' + ID + ') \\| ([1-5])$');
    const optionPattern = new RegExp('^(' + ID + ') \\| (.+)$');

    /** Parse an entire v6 document before caller state changes.
     * @param {string} source - UTF-8-decoded text, at most 2 MiB encoded.
     * @returns {{title:string,metadata:object,topics:Array<object>,cards:Array<object>,theoryLibrary:Array<object>}} Validated v6 deck with Skill, theoryRefs and article blocks/illustrations.
     * @throws {Error} With a line/card location for malformed data or any unsupported version.
     */
    function parseDocument(source) {
        if (typeof source !== 'string' || new TextEncoder().encode(source).length > 2 * 1024 * 1024) throw messages.error("error.core_01",[]);
        const lines = source.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').split('\n');
        let pos = 0;
        const deck = {title:'',metadata:{},topics:[],cards:[],theoryLibrary:[]};
        const topicIds = new Set(), cardIds = new Set(), skills = new Map();
        const fail = message => { throw messages.error('error.lineLocation',[Math.min(pos + 1, lines.length),message]); };
        const skip = () => { while (pos < lines.length && !lines[pos].trim()) pos++; };
        const take = expected => { skip(); if (lines[pos] !== expected) fail(messages.descriptor("error.core_02",[expected])); pos++; };
        /** Read a nonempty multiline field and reject misplaced structural lines.
         * @param {string} marker - Opening H3 field.
         * @param {string} until - Required next H3 field.
         * @returns {string} Trimmed content of at most 12000 characters.
         */
        function block(marker, until) {
            take(marker);
            const start = pos;
            let fence=null;
            while (pos < lines.length) {
                if(fence){if(lines[pos].trimEnd()===fence)fence=null;pos++;continue;}
                if(lines[pos]===until)break;
                const opening=theoryParser.codeFence(lines[pos]);
                if(opening){fence=opening.marker;pos++;continue;}
                const line = lines[pos].trim();
                const reserved = /^(?:Skill:|Question:|Options:|Answer:|Hint:|Theory:|Explanation:|Errors:|Figures:|Format:|---)/.test(line);
                if (/^#{1,6}(?:\s|$)/.test(line) || reserved || new RegExp('^(?:- )?' + ID + ' \\| ').test(line)) {
                    fail(messages.descriptor("error.core_03",[marker,until]));
                }
                pos++;
            }
            const value = lines.slice(start,pos).join('\n').trim();
            if (!value || value.length > 12000) fail(messages.descriptor('error.block',[marker]));
            return value;
        }
        /** Read unique option/error records with multiline code-aware continuations.
         * @param {number} max - Maximum allowed entries.
         * @returns {Array<{id:string,text:string}>} Valid entries before the next heading.
         */
        function entries(max) {
            const result = [], ids = new Set();
            skip();
            while (pos < lines.length && !lines[pos].startsWith('#')) {
                const recordPattern=new RegExp('^(' + ID + ') \\|(?: (.*))?$');
                const match = recordPattern.exec(lines[pos]);
                if (!match) fail(messages.descriptor("error.core_04",[]));
                if (ids.has(match[1])) fail(messages.descriptor("error.core_05",[match[1]]));
                const content=[match[2]||''];pos++;
                let fence=null;
                while(pos<lines.length) {
                    const line=lines[pos];
                    if(fence){content.push(line);if(line.trimEnd()===fence)fence=null;pos++;continue;}
                    if(line.startsWith('#') || recordPattern.test(line))break;
                    const opening=theoryParser.codeFence(line);
                    if(opening)fence=opening.marker;
                    else if(/^(?:#{1,6}(?:\s|$)|---|(?:Skill|Question|Options|Answer|Hint|Theory|Explanation|Errors|Figures|Format):)/.test(line.trim()) || new RegExp('^(?:- )?' + ID + ' \\| ').test(line.trim()))fail(messages.descriptor('error.core_04',[]));
                    content.push(line);pos++;
                }
                const text=content.join('\n').trim();
                if (!text || text.length > 2000) fail(messages.descriptor("error.core_06",[]));
                result.push({id:match[1],text}); ids.add(match[1]); skip();
                if (result.length > max) fail(messages.descriptor("error.core_07",[max]));
            }
            return result;
        }
        skip();
        if (lines.slice(pos,pos+5).some(line=>line==='Формат: adaptive-cards-v1')) fail(messages.descriptor("error.core_08",[]));
        take('---');
        const allowed = new Set(['title','format','subject','topic','education_level']);
        while (pos < lines.length && lines[pos] !== '---') {
            const match = /^([a-z_]+): (.+)$/.exec(lines[pos]);
            if (!match || !allowed.has(match[1])) fail(messages.descriptor("error.core_09",[]));
            const key = match[1], raw = match[2].trim();
            if (Object.hasOwn(deck.metadata,key)) fail(messages.descriptor("error.core_10",[key]));
            let value;
            if (raw.startsWith('"')) {
                try { value = JSON.parse(raw); } catch { fail(messages.descriptor("error.core_11",[])); }
            } else if (raw.startsWith("'")) {
                if (!/^'(?:[^']|'')*'$/.test(raw)) fail(messages.descriptor("error.core_12",[]));
                value = raw.slice(1,-1).replaceAll("''", "'");
            } else {
                if (/^[\[\]{}&*!|>@%#?,\-:]/.test(raw) || /:\s|\s#|[\[\]{}]/.test(raw)) fail(messages.descriptor("error.core_13",[]));
                value = raw;
            }
            if (typeof value !== 'string' || !value.trim() || value.length > 200 || /[\u0000-\u001f\u007f]/.test(value)) fail(messages.descriptor("error.core_14",[]));
            deck.metadata[key] = value.trim(); pos++;
        }
        take('---');
        if (!deck.metadata.title || !deck.metadata.format) fail(messages.descriptor("error.core_15",[]));
        if (deck.metadata.format !== 'adaptive-cards-v6') fail(messages.descriptor("error.core_16",[deck.metadata.format]));
        if ([...allowed].some(key=>!deck.metadata[key])) fail(messages.descriptor("error.core_17",[]));
        const field = name => '### ' + name;
        const maxLevel = 5;
        deck.title = deck.metadata.title; skip();
        let topic = null;
        while (pos < lines.length) {
            if (lines[pos]==='# Theory Library') break;
            const topicMatch = topicPattern.exec(lines[pos]);
            if (topicMatch) {
                if (topic && !topic.count) fail(messages.descriptor("error.core_18",[topic.id]));
                if (topicIds.has(topicMatch[1])) fail(messages.descriptor("error.core_19",[]));
                if (!topicMatch[2].trim() || topicMatch[2].length > 200) fail(messages.descriptor("error.core_20",[]));
                topic = {id:topicMatch[1],title:topicMatch[2].trim(),count:0};
                deck.topics.push(topic); topicIds.add(topic.id); pos++; skip();
                if (deck.topics.length > 100) fail(messages.descriptor("error.core_21",[]));
                continue;
            }
            const cardMatch = cardPattern.exec(lines[pos]);
            if (!topic || !cardMatch) fail(messages.descriptor("error.core_22",[maxLevel]));
            const id = cardMatch[1], level = Number(cardMatch[2]);
            if (level > maxLevel) fail(messages.descriptor("error.core_23",[deck.metadata.format,maxLevel]));
            if (cardIds.has(id)) fail(messages.descriptor("error.core_24",[id]));
            pos++;
            let skill = null;
            {
                take(field('Skill')); skip();
                const match = optionPattern.exec(lines[pos] || '');
                if (!match || !match[2].trim() || match[2].length > 200) fail(messages.descriptor("error.core_25",[]));
                skill = {id:match[1],statement:match[2].trim()};
                if (skills.has(skill.id) && skills.get(skill.id) !== skill.statement) fail(messages.descriptor("error.core_26",[skill.id]));
                skills.set(skill.id,skill.statement); pos++;
            }
            const question = block(field('Question'),field('Options')); take(field('Options'));
            const options = entries(6);
            if (options.length < 2 || new Set(options.map(item=>item.text)).size !== options.length) fail(messages.descriptor("error.core_27",[id]));
            take(field('Answer')); skip();
            const answer = lines[pos];
            if (!new RegExp('^' + ID + '$').test(answer || '') || !options.some(item=>item.id===answer)) fail(messages.descriptor("error.core_28",[id]));
            pos++;
            const rawHint = block(field('Hint'),field('Theory'));
            const hint = rawHint === '—' ? null : rawHint;
            const rawTheory = block(field('Theory'),field('Explanation'));
            const theory = null;
            const theoryRefs = rawTheory.split(', ');
            if (theoryRefs.length>8 || new Set(theoryRefs).size!==theoryRefs.length || theoryRefs.some(ref=>!new RegExp('^'+ID+'$').test(ref))) fail(messages.descriptor("error.core_29",[id]));
            const explanation = block(field('Explanation'),field('Errors')); take(field('Errors'));
            const errors = entries(5);
            const wrongIds = options.filter(item=>item.id!==answer).map(item=>item.id);
            if (errors.length !== wrongIds.length || errors.some(item=>!wrongIds.includes(item.id))) fail(messages.descriptor("error.core_30",[id]));
            let illustrations = [];
            {
                take(field('Figures'));
                const start = pos;
                while (pos < lines.length && !lines[pos].startsWith('#')) pos++;
                try {
                    illustrations = vector.parseIllustrations(lines.slice(start,pos).join('\n').trim(),{optionIds:options.map(item=>item.id),wrongIds,hasHint:hint!==null,format:deck.metadata.format});
                } catch (error) { fail(messages.descriptor("error.core_31",[id,error])); }
            }
            try {
                [question,...(hint === null ? [] : [hint]),explanation,...options.map(item=>item.text),...errors.map(item=>item.text)].forEach(text=>theoryParser.parseContent(text));
            } catch (error) { fail(messages.descriptor("error.core_32",[id,error])); }
            deck.cards.push({id,topicId:topic.id,level,skill,question,options,answer,hint,theory,theoryRefs,explanation,errors,illustrations});
            topic.count++; cardIds.add(id); skip();
            if (deck.cards.length > 2000) fail(messages.descriptor("error.core_33",[]));
        }
        if (!deck.cards.length) fail(messages.descriptor("error.core_34",[]));
        if (!topic.count) fail(messages.descriptor("error.core_35",[topic.id]));
        {
            take('# Theory Library'); skip();
            const articleIds=new Set();
            while (pos<lines.length) {
                const match=new RegExp('^## ('+ID+') \\| (.+)$').exec(lines[pos]);
                if (!match || !match[2].trim() || match[2].length>200) fail(messages.descriptor("error.core_36",[]));
                const id=match[1], title=match[2].trim();
                if (articleIds.has(id)) fail(messages.descriptor("error.core_37",[id]));
                articleIds.add(id);pos++;
                take('### Body');
                const start=pos, end=theoryParser.bodyEnd(lines,start);
                const body=lines.slice(start,end).join('\n').trim();pos=end;
                if (pos===lines.length) fail(messages.descriptor("error.core_38",[id]));
                take('### Figures');const figuresStart=pos;
                while (pos<lines.length && !lines[pos].startsWith('#')) pos++;
                try {
                    const illustrations=vector.parseIllustrations(lines.slice(figuresStart,pos).join('\n').trim(),{article:true,format:deck.metadata.format,optionIds:[],wrongIds:[],hasHint:false});
                    const blocks=theoryParser.parseBody(body,illustrations.map(item=>item.id));
                    deck.theoryLibrary.push({id,title,body,blocks,illustrations});
                } catch(error) {fail(messages.descriptor("error.core_39",[id,(start+1),error]));}
                if(deck.theoryLibrary.length>200) fail(messages.descriptor("error.core_40",[]));
                skip();
            }
            if (!deck.theoryLibrary.length) fail(messages.descriptor("error.core_41",[]));
            for (const card of deck.cards) for (const ref of card.theoryRefs) {
                if (!articleIds.has(ref)) fail(messages.descriptor("error.core_42",[card.id,ref]));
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
         * @param {object} settings - topicIds, positive integer perTopic (default 5), maxDifficulty
         * (integer 1–5, default 5), sequential/random order and learning/diagnostic mode.
         * The difficulty limit applies to both the available cards and each topic's target.
         * Legacy length is a total cap within the available pool.
         * @param {Function} random - Injectable random source for reproducible checks.
         * @throws {Error} When settings have no valid finite test.
         */
        constructor(deck, settings, random = Math.random) {
            const ids = new Set(settings.topicIds);
            const maxDifficulty = settings.maxDifficulty === undefined ? 5 : settings.maxDifficulty;
            if (!Number.isInteger(maxDifficulty) || maxDifficulty < 1 || maxDifficulty > 5) throw messages.error('error.core_43',[]);
            this.topics = deck.topics.filter(topic => ids.has(topic.id));
            this.pool = deck.cards.filter(card => ids.has(card.topicId) && card.level <= maxDifficulty);
            this.maxDifficulty = maxDifficulty;
            const perTopic = settings.perTopic === undefined ? (settings.length === undefined ? 5 : null) : settings.perTopic;
            const order = settings.order ?? 'sequential';
            if (!this.topics.length || ids.size !== this.topics.length || !this.pool.length || !['learning','diagnostic'].includes(settings.mode) || !['sequential','random'].includes(order) || (settings.perTopic === null) || (perTopic !== null && (!Number.isSafeInteger(perTopic) || perTopic < 1)) || (settings.length !== undefined && (settings.perTopic !== undefined || !Number.isInteger(settings.length) || settings.length < 1 || settings.length > this.pool.length))) throw messages.error("error.core_43",[]);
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
            // A displayed puzzle can consume its position without contributing an answer record.
            const position = this.seen.size;
            if (!remaining.length || position >= this.length) { this.done = true; this.current = null; return; }
            const topic = this.topics.find(item => item.id === this.schedule[position]);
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
            if (this.done || !this.current || this.current.answered) throw messages.error("error.core_44",[]);
            const {card} = this.current;
            if (choice !== null && !card.options.some(option => option.id === choice)) throw messages.error("error.core_45",[]);
            const state = this.states[card.topicId], before = state.level;
            const outcome = choice === null ? 'unknown' : choice === card.answer ? 'correct' : 'wrong';
            const hintUsed = this.current.hintUsed, independent = !hintUsed;
            if (independent && outcome === 'correct') {
                state.level = Math.min(this.maxDifficulty,state.level + 1); state.streak = 0;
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
            if (!this.current.answered) throw messages.error("error.core_46",[]);
            this.draw();
        }

        /** Finish early; an unanswered current card contributes no result. */
        finish() { this.done = true; this.current = null; }

        /** Aggregate actual answers, including selected but untested topics.
         * @returns {object} Total outcome counts and separate independent/assisted count objects, also on each topic/actual-level group 1–5 including zeros; no inferred mastery scores.
         */
        summary() {
            const counts = records => ({total:records.length,correct:records.filter(r=>r.outcome==='correct').length,wrong:records.filter(r=>r.outcome==='wrong').length,unknown:records.filter(r=>r.outcome==='unknown').length});
            const statistics = records => {
                const scoreSum = records.reduce((sum,record)=>sum+(record.outcome==='correct'?record.card.level:0),0);
                return {...counts(records),scoreSum,averageScore:records.length?scoreSum/records.length:null,independent:counts(records.filter(record=>record.independent)),assisted:counts(records.filter(record=>!record.independent))};
            };
            return {...statistics(this.records),planned:this.length,
                topics:this.topics.map(topic=>({...topic,...statistics(this.records.filter(r=>r.card.topicId===topic.id))})),
                levels:[1,2,3,4,5].map(level=>({level,...statistics(this.records.filter(r=>r.card.level===level))}))};
        }
    }

    /** A learning run composed of independent main, review and puzzle practice streams. */
    class LessonSession {
        #main;
        #supplements;
        #schedule;
        #position = 0;
        #completed = 0;
        #done = false;

        /** Create the run and show the first main question.
         * @param {object} mainDeck - Validated deck; all decks remain read-only to the run.
         * @param {object} settings - Session options with learning mode and unique selected topic IDs.
         * @param {Array<object>} supplements - At most one entry per review/puzzle kind and distinct source names.
         * Each entry has kind, validated deck, unique topicIds, positive total count within the shared difficulty limit and source label.
         * @param {Function} random - Source returning values in [0,1); supplemental draws use a separate stream.
         * @throws {Error} When the run settings or supplement selections are invalid.
         */
        constructor(mainDeck, settings, supplements = [], random = Math.random) {
            if (settings?.mode !== 'learning' || !Array.isArray(settings.topicIds) ||
                new Set(settings.topicIds).size !== settings.topicIds.length || !Array.isArray(supplements) ||
                !Array.isArray(mainDeck?.topics) || !Array.isArray(mainDeck?.cards) ||
                typeof random !== 'function') throw messages.error('error.core_43',[]);
            const kinds = new Set();
            const sources = new Set();
            for (const supplement of supplements) {
                const {kind, deck, topicIds, count, source} = supplement ?? {};
                if (!['review','puzzle'].includes(kind) || kinds.has(kind) ||
                    typeof source !== 'string' || !source.trim() || sources.has(source) ||
                    !Array.isArray(deck?.topics) || !Array.isArray(deck?.cards) || !Array.isArray(topicIds) ||
                    new Set(topicIds).size !== topicIds.length || !Number.isSafeInteger(count) || count < 1) {
                    throw messages.error('error.core_43',[]);
                }
                kinds.add(kind);
                sources.add(source);
            }

            // Seed a separate reproducible generator with the first main sample, preserving the main draw sequence.
            let supplementSeed;
            const mainRandom = () => {
                const sample = random();
                supplementSeed ??= Math.floor(sample * 2 ** 32);
                return sample;
            };
            const supplementRandom = () => {
                supplementSeed = (Math.imul(supplementSeed,1664525) + 1013904223) >>> 0;
                return supplementSeed / 2 ** 32;
            };
            const main = new Session(mainDeck,settings,mainRandom);
            this.#main = {kind:'main',deck:mainDeck,source:null,session:main};
            this.#supplements = supplements.map(({kind,deck,topicIds,count,source}) => ({
                kind,deck,source,skipped:0,
                session:new Session(deck,{mode:main.mode,order:main.order,maxDifficulty:main.maxDifficulty,topicIds,length:count},supplementRandom)
            }));
            this.#schedule = this.#buildSchedule();
            this.length = this.#schedule.length;
            this.mode = main.mode;
            this.records = [];
            this.#labelCurrent();
        }

        /** Alternate available supplements and distribute them across gaps after main positions.
         * @returns {Array<object>} Stream at each planned position; that stream draws its own cards.
         */
        #buildSchedule() {
            const extraStreams = [];
            const longest = Math.max(0,...this.#supplements.map(stream => stream.session.length));
            for (let index = 0; index < longest; index++) {
                for (const stream of this.#supplements) {
                    if (index < stream.session.length) extraStreams.push(stream);
                }
            }
            const mainLength = this.#main.session.length;
            const schedule = [];
            let extra = 0;
            for (let main = 1; main <= mainLength; main++) {
                schedule.push(this.#main);
                while (extra < extraStreams.length &&
                    Math.max(1,Math.round((extra + 1) * mainLength / (extraStreams.length + 1))) === main) {
                    schedule.push(extraStreams[extra++]);
                }
            }
            return schedule;
        }

        /** Attach lesson context to the displayed question while preserving its identity through feedback. */
        #labelCurrent() {
            const stream = this.#schedule[this.#position];
            if (!stream) return;
            const {kind,deck,source,session} = stream;
            Object.assign(session.current,{kind,deck,source,skipped:false});
        }

        /** @returns {object|null} Current Session question with kind, deck, source and skip status. */
        get current() { return this.done ? null : this.#schedule[this.#position].session.current; }

        /** @returns {boolean} Whether the run has ended. */
        get done() { return this.#done; }

        /** @returns {number} Zero-based displayed position; length after ordinary completion. */
        get position() { return this.#position; }

        /** @returns {number} Number of answered or explicitly skipped positions. */
        get completed() { return this.#completed; }

        /** @returns {boolean} Whether the current unanswered question is assisted. */
        markHintUsed() {
            return !this.done && this.#schedule[this.#position].session.markHintUsed();
        }

        /** Commit one answer to the current stream and record it in lesson order.
         * @param {string|null} choice - Option ID, or null for “don't know”.
         * @returns {object} Session answer record with kind, deck, source and zero-based lesson position.
         * @throws {Error} When no answer is available or the choice is invalid.
         */
        answer(choice) {
            if (this.done) throw messages.error('error.core_44',[]);
            const {kind,deck,source,session} = this.#schedule[this.#position];
            const record = {...session.answer(choice),kind,deck,source,position:this.#position};
            this.records.push(record);
            this.#completed++;
            return record;
        }

        /** Keep a skipped puzzle displayed for feedback until next(); no answer or adaptation is recorded.
         * @returns {boolean} Whether an unanswered puzzle was skipped.
         */
        skipPuzzle() {
            const current = this.current;
            if (current?.kind !== 'puzzle' || current.answered) return false;
            current.answered = true;
            current.skipped = true;
            this.#schedule[this.#position].skipped++;
            this.#completed++;
            return true;
        }

        /** Advance after an answer or explicit puzzle skip.
         * @throws {Error} If the current question is still awaiting an answer.
         */
        next() {
            if (this.done) return;
            this.#schedule[this.#position].session.next();
            this.#position++;
            this.#done = this.#position === this.length;
            this.#labelCurrent();
        }

        /** End the run, preserving completed answers and explicit skips. */
        finish() {
            this.#done = true;
            this.#main.session.finish();
            for (const {session} of this.#supplements) session.finish();
        }

        /** @returns {object} Main-only Session stats plus separate supplement stats and skip counts. */
        summary() {
            const supplements = this.#supplements.map(({kind,session,skipped}) => ({kind,...session.summary(),skipped}));
            return {...this.#main.session.summary(),supplements};
        }
    }

    /** Read-only traversal, deliberately without answer, adaptation, score or result APIs. */
    class CardReview {
        /** Include all selected topics in bank order, then stable ascending difficulty.
         * @param {object} deck - Validated deck, never mutated.
         * @param {Array<string>} topicIds - Nonempty set of known topic IDs; quota/order do not apply.
         * @throws {Error} For empty, duplicate or unknown topic IDs.
         */
        constructor(deck,topicIds) {
            const ids = new Set(topicIds);
            if (!ids.size || ids.size!==topicIds.length || [...ids].some(id=>!deck.topics.some(topic=>topic.id===id))) throw messages.error('error.core_43',[]);
            this.cards = deck.topics.filter(topic=>ids.has(topic.id)).flatMap(topic=>deck.cards.filter(card=>card.topicId===topic.id).sort((a,b)=>a.level-b.level));
            this.length = this.cards.length; this.index = 0; this.mode = 'review'; this.done = false;
            if (!this.length) throw messages.error('error.core_43',[]);
        }
        /** @returns {object|null} Current card with original option order; no answer record is created. */
        get current() { return this.done ? null : {card:this.cards[this.index],options:this.cards[this.index].options}; }
        /** Move one position; boundaries are stable and never wrap.
         * @param {number} direction - Exactly -1 or 1.
         * @returns {boolean} Whether the visible card changed.
         */
        move(direction) {
            const target = this.index + direction;
            if (this.done || ![-1,1].includes(direction) || target<0 || target>=this.length) return false;
            this.index = target; return true;
        }
        /** End review without creating test results. */
        finish() { this.done = true; }
    }
    const api = Object.freeze({parseDocument,shuffle,Session,LessonSession,CardReview});
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
    else root.FlashcardsCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
