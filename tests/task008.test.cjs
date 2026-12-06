/** TASK_008 requirement oracles for score arithmetic, isolated review and offline instruction. */
'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const {Session,CardReview,parseDocument}=require('../src/core.js');
const messages=require('../src/messages.js');
const {assemble}=require('../scripts/build.cjs');
/** Build controlled cards so actual level, quota and outcome denominators are explicit.
 * @param {Array<Array<number>>} levels - One ordered array per topic.
 * @returns {object} Session-compatible synthetic bank.
 */
function bank(levels) {
 const topics=levels.map((items,i)=>({id:'topic-'+i,title:'Topic '+i,count:items.length}));
 return {topics,cards:topics.flatMap((topic,i)=>levels[i].map((level,j)=>({id:topic.id+'-'+j,topicId:topic.id,level,hint:'Hint',answer:'a',options:[{id:'a',text:'Yes'},{id:'b',text:'No'}]})))};
}
test('2 correct, 5 wrong and 4 unknown divide by three actual answers; untested/early counts stay separate',()=>{
 const deck=bank([[2],[5],[4],[5]]),session=new Session(deck,{topicIds:deck.topics.map(t=>t.id),perTopic:1,mode:'learning'},()=>0);
 session.answer('a');session.next();session.answer('b');session.next();session.answer(null);session.next();session.finish();
 const s=session.summary();assert.equal(s.scoreSum,2);assert.equal(s.total,3);assert.equal(s.planned,4);assert.equal(s.averageScore,2/3);
 assert.deepEqual(s.topics.map(t=>t.averageScore),[2,0,0,null]);
 for(const language of ['en','ua','ru'])assert.equal(messages.translate('scoreNumber',[s.averageScore],language),language==='en'?'0.7':'0,7');
 assert.equal(messages.translate('scoreNumber',[null],'ru'),'—');
});
test('unequal topic sizes use source sums, assisted correctness earns its level and repeat hint cannot double count',()=>{
 const deck=bank([[5],[1,1,1]]),session=new Session(deck,{topicIds:deck.topics.map(t=>t.id),perTopic:3,mode:'learning'},()=>0);
 assert.equal(session.summary().averageScore,null);session.markHintUsed();session.answer('a');assert.equal(session.markHintUsed(),false);session.next();
 for(let i=0;i<3;i++){session.answer(null);session.next();}
 const summary=session.summary();assert.equal(summary.scoreSum,5);assert.equal(summary.averageScore,1.25);assert.equal(summary.assisted.correct,1);
 assert.notEqual(summary.averageScore,(summary.topics[0].averageScore+summary.topics[1].averageScore)/2);
 assert.equal(messages.translate('scoreNumber',[summary.averageScore],'en'),'1.3');assert.equal(summary.topics[0].scoreSum,5);
 assert.throws(()=>session.answer('a'));assert.equal(session.summary().scoreSum,5);
});
test('review visits every selected card in bank/difficulty/stable order and has no answer or score API',()=>{
 const deck=bank([[3,1,3,2],[5,1],[4]]),snapshot=JSON.stringify(deck),review=new CardReview(deck,['topic-1','topic-0']);
 const expected=['topic-0-1','topic-0-3','topic-0-0','topic-0-2','topic-1-1','topic-1-0'];
 assert.equal(review.length,6);assert.equal(review.move(-1),false);
 const visited=[];do {visited.push(review.current.card.id);assert.equal(review.current.options,review.current.card.options);}while(review.move(1));
 assert.deepEqual(visited,expected);assert.equal(review.move(1),false);
 for(let i=expected.length-2;i>=0;i--){assert.equal(review.move(-1),true);assert.equal(review.current.card.id,expected[i]);}
 for(const api of ['answer','summary','records','states','markHintUsed'])assert.equal(review[api],undefined,api);
 assert.equal(JSON.stringify(deck),snapshot);review.finish();assert.equal(review.current,null);assert.equal(review.move(1),false);
 for(const ids of [[],['unknown'],['topic-0','topic-0']])assert.throws(()=>new CardReview(deck,ids));
});
test('every old/future format is rejected with localized supported-format guidance',()=>{
 const source=require('./fixture-v6.cjs').practice();assert.equal(parseDocument(source).metadata.format,'adaptive-cards-v6');
 for(const version of ['v1','v2','v3','v4','v5','v7','v99','anything']) {
  let failure;try{parseDocument(source.replace('adaptive-cards-v6','adaptive-cards-'+version));}catch(error){failure=error;}
  assert.ok(failure);for(const language of messages.languages)assert.match(messages.formatError(failure,language),/adaptive-cards-v6/);
 }
});
test('standalone instruction is complete UTF-8 source with safe script escaping, including hostile closing tags',()=>{
 const source=fs.readFileSync('docs/lib/CARDS_INSTRUCTION.md','utf8').replace(/\r\n?/g,'\n');
 const extract=html=>JSON.parse(html.match(/globalThis.FlashcardsInstruction = ([\s\S]*?);<\/script>/)[1]);
 assert.equal(extract(assemble()),source);
 const original=fs.readFileSync,hostile='</script><script>throw 42</script>\u2028\u2029';
 try {
  fs.readFileSync=function(file,encoding){return String(file).replaceAll('\\','/').endsWith('docs/lib/CARDS_INSTRUCTION.md')?hostile:original.call(fs,file,encoding);};
  const html=assemble();assert.equal(extract(html),hostile);assert.ok(!html.includes(hostile));
 } finally {fs.readFileSync=original;}
});
