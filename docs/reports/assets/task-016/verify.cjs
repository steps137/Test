/** Bounded after/before audit of the edited bank, numerical example and standalone build. */
'use strict';
const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {parseDocument}=require('../../../../src/core.js'),{assemble}=require('../../../../scripts/build.cjs');
const base='d5e0a237df75e89ba19e4d833b06ad6c8a542e6e',file='app/tests/llm-agents-ru.md';
const gitFile=p=>cp.execFileSync('git',['show',base+':'+p],{encoding:'utf8',maxBuffer:6000000});
const before=parseDocument(gitFile(file)),source=fs.readFileSync(file,'utf8'),after=parseDocument(source);
const digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const originalNewIds=JSON.parse(fs.readFileSync('docs/reports/assets/task-015/bank-audit.json','utf8')).changes.added;
/** Preserve all card identities, answer keys, levels, skills, topic membership and article reference order. */
function structure(deck){return{metadata:deck.metadata,topics:deck.topics,cards:deck.cards.map(c=>({id:c.id,topicId:c.topicId,level:c.level,answer:c.answer,skill:c.skill,refs:c.theoryRefs,figures:c.illustrations})),articles:deck.theoryLibrary.map(a=>({id:a.id,title:a.title}))};}
assert.deepEqual(structure(after),structure(before));
for(const article of after.theoryLibrary){const old=before.theoryLibrary.find(a=>a.id===article.id);const expected=old.illustrations.map(f=>({...f,...(article.id==='kv-cache'&&f.id==='window-spread'?{description:'Окно содержит W позиций, включая текущую; R=W−1 — число предыдущих позиций. За слой влияние правки может пройти вправо на R, после трёх слоёв — на 3R.'}:{}),shapes:f.shapes.map(s=>article.id==='kv-cache'&&f.id==='window-spread'&&s.type==='label'&&['W','2W','3W'].includes(s.text)?{...s,text:s.text.replace('W','R')}:s)}));assert.deepEqual(article.illustrations,expected,article.id+' geometry');}
/** Accuracy of choosing the longest/shortest string, breaking equal lengths uniformly; not a learner study. */
function lengthAudit(deck){let longest=0,shortest=0,maxWins=0,minWins=0;for(const c of deck.cards.filter(c=>originalNewIds.includes(c.id))){const lengths=c.options.map(o=>o.text.length),key=c.options.find(o=>o.id===c.answer).text.length,max=Math.max(...lengths),min=Math.min(...lengths);if(key===max){const n=lengths.filter(x=>x===max).length;maxWins+=1/n;if(n===1)longest++;}if(key===min){const n=lengths.filter(x=>x===min).length;minWins+=1/n;if(n===1)shortest++;}}return{cards:originalNewIds.length,correctStrictlyLongest:longest,correctStrictlyShortest:shortest,chooseLongestWithRandomTie:maxWins/originalNewIds.length,chooseShortestWithRandomTie:minWins/originalNewIds.length};}
// Independent dynamic-programming calculation rather than the earlier factorial enumeration.
let distribution=new Map([['0,0',1]]);
for(let trial=0;trial<25;trial++){const next=new Map();for(const [key,p]of distribution){const[a,b]=key.split(',').map(Number);for(const[aa,bb,q]of [[a+1,b,.4],[a,b+1,.35],[a,b,.25]]){const k=aa+','+bb;next.set(k,(next.get(k)||0)+p*q);}}distribution=next;}
let vote=0,total=0,strict=0,tie=0;
for(const [key,p]of distribution){const[a,b]=key.split(',').map(Number),c=25-a-b,m=Math.max(a,b,c);total+=p;if(a===m){const n=[a,b,c].filter(x=>x===m).length;vote+=p/n;if(n===1)strict+=p;else tie+=p;}}
assert.ok(Math.abs(total-1)<1e-12);assert.ok(vote>.4&&.4>.3&&.3>0);assert.ok(Math.abs(vote-.5629535401597353)<1e-12);
const html=fs.readFileSync('app/flashcards.html','utf8');assert.equal(html,assemble());
const extract=h=>JSON.parse(/globalThis\.FlashcardsCatalog\s*=\s*(\[.*\]);/.exec(h)[1]);
const catalog=extract(html),oldCatalog=extract(gitFile('app/flashcards.html'));
assert.equal(catalog.find(x=>x.id==='llm-agents').variants.ru.source,source.replace(/\r\n?/g,'\n'));
assert.deepEqual(catalog.filter(x=>x.id!=='llm-agents'),oldCatalog.filter(x=>x.id!=='llm-agents'));
const evidence={base,source:{bytes:Buffer.byteLength(source),sha256:digest(fs.readFileSync(file))},html:{bytes:Buffer.byteLength(html),sha256:digest(html),reproducible:true,sourceMatches:true,otherBanksUnchanged:true},cards:after.cards.length,topics:after.topics.length,articles:after.theoryLibrary.length,immutableStructureAndKeys:true,figureGeometryUnchanged:true,changedCards:after.cards.filter(c=>JSON.stringify(c)!==JSON.stringify(before.cards.find(o=>o.id===c.id))).map(c=>c.id),changedArticles:after.theoryLibrary.filter(a=>JSON.stringify(a)!==JSON.stringify(before.theoryLibrary.find(o=>o.id===a.id))).map(a=>a.id),lengthAudit:{before:lengthAudit(before),after:lengthAudit(after)},selfConsistency:{method:'dynamic programming over 25 independent categorical draws',probabilities:[.4,.35,.25],tieRule:'uniform among leaders',strategies:{a:0,b:.4,c:.3,d:vote},strictWin:strict,tieWith42:tie,totalProbability:total},cacheCost:{coldA:100*(20000*1.25+500),coldB:20000*1.25+500+99*(20000*.1+500)},window:{W:512,R:511,layers:3,editedPosition:1000,rightEdge:1000+3*(512-1)}};
fs.mkdirSync('docs/reports/assets/task-016',{recursive:true});fs.writeFileSync('docs/reports/assets/task-016/verification.json',JSON.stringify(evidence,null,2)+'\n');
console.log(JSON.stringify({...evidence,changedCards:evidence.changedCards.length,changedArticles:evidence.changedArticles.length},null,2));
