/** Lesson practice oracles for stream isolation, progress and setup boundaries. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {LessonSession, Session} = require('../src/core.js');

/** Make a frozen bank with stable IDs shared by matching topics in different banks. */
function bank(title, levelsByTopic) {
    const topics = [];
    const cards = [];
    const options = Object.freeze([
        Object.freeze({id:'yes',text:'Yes'}),
        Object.freeze({id:'no',text:'No'})
    ]);
    for (const [id, levels] of Object.entries(levelsByTopic)) {
        topics.push(Object.freeze({id,title:id,count:levels.length}));
        cards.push(...levels.map((level,index) => Object.freeze({id:`${id}-${index}`,topicId:id,level,options,answer:'yes',hint:'Hint'})));
    }
    return Object.freeze({title,topics:Object.freeze(topics),cards:Object.freeze(cards)});
}

/** Return a reproducible random source with more than one possible option order. */
function randomSource() {
    let state = 27;
    return () => ((state = (Math.imul(1664525,state) + 1013904223) >>> 0) / 2 ** 32);
}

/** Build fixtures with two main topics, overlapping author IDs and cards above the selected limit. */
function fixture(overrides = {}) {
    const main = bank('Main',{first:[1,1,2,2,3],second:[1,2,3]});
    const review = bank('Review',{first:[1,2,3],second:[1,2,3]});
    const puzzle = bank('Puzzle',{first:[1,2,3]});
    const settings = {mode:'learning',topicIds:['first','second'],perTopic:4,maxDifficulty:2,...overrides};
    const extras = [
        {kind:'review',deck:review,topicIds:['first','second'],count:3,source:'review.md'},
        {kind:'puzzle',deck:puzzle,topicIds:['first'],count:2,source:'puzzle.md'}
    ];
    return {main,settings,extras};
}

test('lesson distributes alternating supplements through practice and preserves standalone main draws', () => {
    for (const order of ['sequential','random']) {
        const {main,settings,extras} = fixture({order});
        const plain = new Session(main,settings,randomSource());
        const lesson = new LessonSession(main,settings,extras,randomSource());
        assert.equal(lesson.length,11);
        assert.equal(lesson.mode,'learning');
        assert.equal(lesson.completed,0);
        const displayed = [];
        while (!lesson.done) {
            const current = lesson.current;
            assert.equal(lesson.position,displayed.length);
            assert.equal(lesson.completed,displayed.length);
            assert.equal(current.skipped,false);
            assert.ok(current.card.level <= 2);
            const {kind,deck,source} = current;
            displayed.push(kind);
            if (kind === 'main') {
                assert.equal(deck,main);
                assert.equal(source,null);
                assert.equal(current.card,plain.current.card);
                assert.deepEqual(current.options,plain.current.options);
                assert.equal(current.target,plain.current.target);
                const choice = plain.records.length % 3 === 0 ? 'yes' : 'no';
                if (plain.records.length === 2) {
                    assert.equal(lesson.markHintUsed(),true);
                    assert.equal(plain.markHintUsed(),true);
                }
                const expected = plain.answer(choice);
                assert.deepEqual(lesson.answer(choice),{...expected,kind,deck,source,position:displayed.length-1});
                plain.next();
            } else {
                assert.equal(extras.find(extra => extra.kind === kind).deck,deck);
                const record = lesson.answer(kind === 'review' ? 'no' : 'yes');
                assert.equal(record.kind,kind);
                assert.equal(record.deck,deck);
                assert.equal(record.source,source);
            }
            assert.equal(lesson.current,current);
            assert.equal(lesson.completed,displayed.length);
            lesson.next();
        }
        assert.equal(lesson.current,null);
        assert.equal(lesson.position,lesson.length);
        assert.deepEqual(displayed,['main','review','main','puzzle','main','review','main','puzzle','main','review','main']);
        const {supplements,...mainSummary} = lesson.summary();
        assert.deepEqual(mainSummary,plain.summary());
        assert.deepEqual(supplements.map(({kind,planned,correct,wrong,skipped}) => ({kind,planned,correct,wrong,skipped})),[
            {kind:'review',planned:3,correct:0,wrong:3,skipped:0},
            {kind:'puzzle',planned:2,correct:2,wrong:0,skipped:0}
        ]);
        assert.equal(lesson.records.length,lesson.length);
        for (const index of [main,...extras.map(extra => extra.deck)]) {
            const records = lesson.records.filter(record => record.deck === index);
            assert.equal(new Set(records.map(record => record.card.id)).size,records.length);
        }
        assert.ok(lesson.records.some(record => record.kind === 'review' && lesson.records.some(other =>
            other.kind === 'main' && other.card.id === record.card.id)));
    }
});

test('skipped puzzles stay visible for feedback and consume progress without an answer', () => {
    const {main,settings,extras} = fixture();
    const lesson = new LessonSession(main,{...settings,topicIds:['first'],perTopic:1},[extras[1]],randomSource());
    assert.equal(lesson.skipPuzzle(),false);
    assert.throws(() => lesson.next(),{code:'error.core_46'});
    lesson.answer('yes');
    lesson.next();
    const firstPuzzle = lesson.current;
    assert.equal(firstPuzzle.kind,'puzzle');
    assert.equal(lesson.markHintUsed(),true);
    assert.equal(lesson.skipPuzzle(),true);
    assert.equal(lesson.current,firstPuzzle);
    assert.equal(firstPuzzle.answered,true);
    assert.equal(firstPuzzle.skipped,true);
    assert.equal(lesson.position,1);
    assert.equal(lesson.completed,2);
    assert.equal(lesson.records.length,1);
    assert.equal(lesson.skipPuzzle(),false);
    assert.equal(lesson.markHintUsed(),false);
    assert.throws(() => lesson.answer('yes'),{code:'error.core_44'});
    lesson.next();
    assert.notEqual(lesson.current.card.id,firstPuzzle.card.id);
    assert.equal(lesson.current.target,firstPuzzle.target);
    const record = lesson.answer(null);
    assert.equal(record.outcome,'unknown');
    assert.equal(record.independent,true);
    assert.equal(record.position,2);
    lesson.next();
    assert.equal(lesson.done,true);
    assert.equal(lesson.completed,3);
    assert.equal(lesson.records.length,2);
    const {planned,total,unknown,assisted,skipped} = lesson.summary().supplements[0];
    assert.deepEqual({planned,total,unknown,assisted:assisted.total,skipped},
        {planned:2,total:1,unknown:1,assisted:0,skipped:1});
});

test('early finish excludes pending questions and an absent supplement list works', () => {
    const {main,settings,extras} = fixture();
    const empty = new LessonSession(main,settings);
    assert.deepEqual(empty.summary().supplements,[]);
    assert.equal(empty.length,6);

    const partial = new LessonSession(main,settings,extras);
    partial.answer('yes');
    partial.next();
    assert.equal(partial.current.kind,'review');
    assert.equal(partial.skipPuzzle(),false);
    partial.finish();
    partial.next();
    assert.equal(partial.done,true);
    assert.equal(partial.current,null);
    assert.equal(partial.completed,1);
    assert.equal(partial.summary().total,1);
    assert.equal(partial.summary().supplements[0].total,0);
    assert.equal(partial.summary().supplements[0].skipped,0);
});

test('invalid settings and supplements fail instead of silently changing the requested plan', () => {
    const {main,settings,extras:[review,puzzle]} = fixture();
    for (const supplements of [null,{},[null],[{...review,kind:'diagnostic'}],[{...review,source:' '}],
        [{...review,count:0}],[{...review,count:1.5}],[{...review,count:5}],[{...review,topicIds:['missing']}],
        [{...review,topicIds:['first','first']}],[{...review,topicIds:'first'}],[review,{...review,source:'different'}],
        [review,{...puzzle,source:review.source}]]) {
        assert.throws(() => new LessonSession(main,settings,supplements),{code:'error.core_43'});
    }
    for (const invalid of [{...settings,mode:'diagnostic'},{...settings,topicIds:['first','first']}]) {
        assert.throws(() => new LessonSession(main,invalid,[]),{code:'error.core_43'});
    }
});
