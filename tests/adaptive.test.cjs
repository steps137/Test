/** TASK_006 oracles: per-topic quotas, free ordering and single-answer adaptation. */
'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {Session}=require('../src/core.js');
const base={options:[{id:'yes',text:'Yes'},{id:'no',text:'No'}],answer:'yes',hint:'Hint'};
function bank(counts=[5,5,5]) {
 const topics=counts.map((count,i)=>({id:'topic-'+i,title:'Topic '+i,count}));
 return {topics,cards:topics.flatMap(topic=>Array.from({length:topic.count},(_,i)=>({...base,id:topic.id+'-'+i,topicId:topic.id,level:i%5+1})))};
}
function run(deck,settings={},random=()=>.37) {return new Session(deck,{topicIds:deck.topics.map(t=>t.id),mode:'learning',...settings},random);}
function finish(session) {while(!session.done){session.answer('yes');session.next();}return session;}
test('five successes select 1→2→3→4→5 in learning and diagnostic',()=>{
 for(const mode of ['learning','diagnostic']) {
  const session=finish(run(bank([5]),{mode}));
  assert.deepEqual(session.records.map(r=>r.card.level),[1,2,3,4,5]);
  assert.deepEqual(session.records.map(r=>r.after),[2,3,4,5,5]);
 }
});
test('three default quotas yield 15 unique answers in bank order',()=>{
 const deck=bank(),session=finish(run(deck,{topicIds:[...deck.topics].reverse().map(t=>t.id)}));
 assert.equal(session.length,15);assert.equal(new Set(session.records.map(r=>r.card.id)).size,15);
 assert.deepEqual(session.records.map(r=>r.card.topicId),deck.topics.flatMap(t=>Array(5).fill(t.id)));
});
test('random positions preserve exact quotas across seeds and allow adjacent equal topics',()=>{
 let adjacent=false;
 for(let seed=1;seed<=30;seed++) {
  let state=seed;const random=()=>((state=(1664525*state+1013904223)>>>0)/4294967296);
  const session=finish(run(bank(),{order:'random'},random));
  assert.deepEqual(session.summary().topics.map(t=>t.total),[5,5,5]);
  assert.equal(new Set(session.records.map(r=>r.card.id)).size,15);
  adjacent ||= session.records.some((r,i)=>i>0&&session.records[i-1].card.topicId===r.card.topicId);
 }
 assert.ok(adjacent);
});
test('short-topic deficit is never filled by another topic; invalid quotas rejected',()=>{
 const session=finish(run(bank([2,9,1]),{perTopic:5}));
 assert.equal(session.length,8);assert.deepEqual(session.summary().topics.map(t=>t.total),[2,5,1]);
 for(const perTopic of [null,0,-1,1.5,NaN,Infinity,Number.MAX_SAFE_INTEGER+1])assert.throws(()=>run(bank(),{perTopic}));
 assert.throws(()=>run(bank(),{order:'round-robin'}));
});
test('help freezes target for every outcome, later help preserves record, early finish excludes pending',()=>{
 for(const choice of ['yes','no',null]) {
  const session=run(bank([5]));session.answer('yes');session.next();
  session.markHintUsed();const record=session.answer(choice);assert.equal(record.before,2);assert.equal(record.after,2);
  assert.equal(session.markHintUsed(),false);assert.equal(record.independent,false);
  session.next();session.finish();assert.equal(session.summary().total,2);assert.equal(session.summary().assisted.total,1);
 }
});
