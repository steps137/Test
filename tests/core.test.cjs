/** Requirement-derived parser, formula and adaptation checks; these do not certify browser rendering. */
'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const core=require('../src/core.js');
const math=require('../src/math.js');
const root=path.resolve(__dirname,'..');
const example=fs.readFileSync(path.join(root,'app/tests/geometry-ru.md'),'utf8');
const deck=core.parseDocument(example);
const mini=require('./fixture-v6.cjs').practice();
const v3=mini;

/** Reproducible RNG for multiple routing samples.
 * @param {number} seed - Integer seed.
 * @returns {Function} RNG yielding numbers in [0,1).
 */
function random(seed){return()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};}
/** Construct a session with optional selected topics.
 * @param {object} settings - Overrides.
 * @param {number} seed - RNG seed.
 * @returns {object} New session.
 */
function session(settings={},seed=1){return new core.Session(deck,{topicIds:['triangles'],length:12,mode:'learning',...settings},random(seed));}

test('geometry retains 36 distinct source tasks across its three topics',()=>{
 assert.equal(deck.cards.length,36);assert.equal(deck.topics.length,3);
 assert.equal(new Set(deck.cards.map(card=>card.id)).size,36);
 for(const card of deck.cards)assert.ok(card.level>=1 && card.level<=5);
});
test('v6 BOM/CRLF and complete metadata are retained',()=>{
 assert.equal(core.parseDocument('\uFEFF\n'+mini.replaceAll('\n','\r\n')).cards.length,2);
 for(const key of ['title','format','subject','topic','education_level'])assert.throws(()=>core.parseDocument(mini.replace(new RegExp('^'+key+':.*\\n','m'),'')));
});
function malformed(before,after){assert.ok(mini.includes(before),before);return mini.replace(before,()=>after);}
test('unsupported versions reject before malformed body parsing and preserve a prior deck',()=>{
 const prior=core.parseDocument(mini),snapshot=JSON.stringify(prior);
 for(const version of [1,2,3,4,5,7,99])assert.throws(()=>core.parseDocument(mini.replace('adaptive-cards-v6','adaptive-cards-v'+version)),/только adaptive-cards-v6/);
 assert.equal(JSON.stringify(prior),snapshot);
});
test('untrusted HTML stays literal parser data',()=>{
 const payload='<img src=x onerror=alert(1)><script>alert(2)</script>';
 const d=core.parseDocument(malformed('Найдите третий угол.',payload));
 assert.ok(d.cards[0].question.includes(payload)); assert.equal(math.splitContent(payload)[0].text,payload);
});
test('encoded size and text/option/formula limits are enforced',()=>{
 assert.throws(()=>core.parseDocument('я'.repeat(1024*1024+1)),/2 MiB/);
 assert.throws(()=>core.parseDocument(malformed('a | $70^\\circ$','a | '+'x'.repeat(2001))),/2000/);
 assert.throws(()=>core.parseDocument(malformed('### Question\n','### Question\n'+'x'.repeat(12001))),/12000/);
 assert.throws(()=>core.parseDocument(malformed('title: "Геометрия — мини-пример"','title: "'+'x'.repeat(201)+'"')),/200/);
 assert.throws(()=>math.parseFormula('x'.repeat(1001)),/1000/);
});
test('supported formulas produce fraction/root/scripts and mixed text spans',()=>{
 const parsed=math.parseFormula('S=\\frac{a_1h}{2}+\\sqrt{x^2+y^2}+\\pi');
 const json=JSON.stringify(parsed);for(const tag of ['mfrac','msqrt','msub','msup'])assert.ok(json.includes(tag));
 assert.equal(math.parseFormula('x_1^2').children[0].tag,'msubsup');
 assert.equal(math.splitContent('Площадь $a^2$. $$S=\\pi r^2$$').filter(p=>p.tree).length,2);
});
test('unsupported/malformed formulas are rejected before import succeeds',()=>{
 for(const source of ['','x^','x^{','x^2^3','x_1_2','\\unknown{x}','\\frac{x}','\\sqrt{}','{x','x}','\\text{{bad}}','{'.repeat(22)+'x'+'}'.repeat(22)]) assert.throws(()=>math.parseFormula(source),undefined,source);
 for(const source of ['текст $x','$$x$','$x$$','$$$x$$$'])assert.throws(()=>math.splitContent(source),undefined,source);
 assert.throws(()=>core.parseDocument(malformed('$70^\\circ$','$\\unsupported{x}$')),/карточка triangle-angles/);
});
test('settings reject invalid topic IDs, mode and non-integer/out-of-range lengths',()=>{
 for(const settings of [{length:0},{length:13},{length:1.2},{topicIds:[]},{topicIds:['unknown']},{mode:'other'}])assert.throws(()=>session(settings));
});
test('each independent success promotes; an error and unknown demote',()=>{
 // Controlled availability isolates adaptation from authored difficulty revisions.
 const controlled={...deck,cards:deck.cards.map(card=>({...card,level:card.topicId==='triangles'?3:card.level}))};
 const s=new core.Session(controlled,{topicIds:['triangles'],length:12,mode:'learning'},random(1));assert.equal(s.current.card.level,3);
 s.answer(s.current.card.answer);assert.equal(s.states.triangles.level,2);s.next();
 s.answer(s.current.card.answer);assert.equal(s.states.triangles.level,3);s.next();assert.equal(s.current.card.level,3);
 s.answer(s.current.card.options.find(o=>o.id!==s.current.card.answer).id);assert.equal(s.states.triangles.level,2);assert.equal(s.states.triangles.streak,0);s.next();
 s.answer(null);assert.equal(s.states.triangles.level,1);assert.equal(s.summary().unknown,1);
});
test('topic knowledge/streaks remain independent under mixed answers',()=>{
 const s=session({topicIds:deck.topics.map(t=>t.id),length:12});
 while(!s.done){const c=s.current.card;s.answer(c.topicId==='triangles'?c.answer:null);s.next();}
 assert.equal(s.states.triangles.level,5);assert.equal(s.states.areas.level,1);assert.equal(s.states.circles.level,1);
 assert.equal(s.summary().topics.find(t=>t.id==='triangles').correct,4);
});

test('adaptation clamps after each answer and summary keeps five zero groups',()=>{
 const full={...deck,cards:Array.from({length:16},(_,i)=>({...deck.cards[0],id:'clamp-'+i,level:1+i%5})),topics:[{id:'triangles',title:'Треугольники',count:16}]};
 const s=new core.Session(full,{topicIds:['triangles'],length:16,mode:'learning'},random(1));
 const initial=s.summary();assert.deepEqual(initial.levels.map(group=>group.level),[1,2,3,4,5]);
 assert.ok(initial.levels.every(group=>group.total===0&&group.correct===0&&group.wrong===0&&group.unknown===0));
 for(let index=0;index<10;index++) {
  const record=s.answer(s.current.card.answer);
  assert.equal(record.before,1+Math.min(4,index));
  assert.equal(record.after,1+Math.min(4,index+1));
  assert.equal(s.states.triangles.streak,0);s.next();
 }
 for(const expected of [4,3,2,1,1,1]) {
  const record=s.answer(null);assert.equal(record.after,expected);assert.equal(s.states.triangles.streak,0);s.next();
 }
 assert.equal(s.summary().total,16);assert.equal(s.summary().correct,10);
});

test('five-level pool actually selects levels 4 and 5 and counts actual card levels',()=>{
 const base=core.parseDocument(v3).cards[0];
 const full={title:'Five levels',topics:[{id:'all',title:'All',count:10}],cards:[]};
 for(const level of [1,2,3,4,5])for(let copy=0;copy<2;copy++)full.cards.push({...base,id:'card-'+level+'-'+copy,topicId:'all',level});
 const s=new core.Session(full,{topicIds:['all'],length:10,mode:'learning'},random(1));
 while(!s.done){s.answer(s.current.card.answer);s.next();}
 assert.deepEqual(s.records.map(record=>record.card.level),[1,2,3,4,5,5,4,3,2,1]);
 assert.deepEqual(s.summary().levels.map(group=>[group.level,group.total,group.correct]),[[1,2,2],[2,2,2],[3,2,2],[4,2,2],[5,2,2]]);
});

test('answering a different topic preserves the independent target',()=>{
 const s=session({topicIds:['triangles','areas'],length:4,order:'random'});
 const first=s.current.card.topicId,other=first==='triangles'?'areas':'triangles';
 s.answer(s.current.card.answer);s.next();
 while(!s.done){const card=s.current.card;s.answer(card.topicId===first?card.answer:null);s.next();}
 assert.deepEqual([s.states[first].level,s.states[first].streak],[3,0]);
 assert.deepEqual([s.states[other].level,s.states[other].streak],[1,0]);
});
test('no repeats, balanced coverage and exact length over 50 RNG seeds',()=>{
 for(let seed=0;seed<50;seed++){
  const s=session({topicIds:deck.topics.map(t=>t.id),length:36},seed);
  while(!s.done){s.answer(s.current.card.answer);s.next();}
  assert.equal(s.records.length,36);assert.equal(new Set(s.records.map(r=>r.card.id)).size,36);
  assert.equal(s.summary().correct,36);
  assert.deepEqual(s.records.map(r=>r.card.topicId),deck.topics.flatMap(t=>Array(t.count).fill(t.id)));
 }
});
test('fallback chooses nearest, simpler on tie; exhausted topics redistribute',()=>{
 const sparse={title:'sparse',topics:[{id:'a',title:'A',count:2},{id:'b',title:'B',count:1}],cards:[{...deck.cards[0],id:'a-low',topicId:'a',level:2},{...deck.cards[1],id:'a-high',topicId:'a',level:4},{...deck.cards[2],id:'b-only',topicId:'b',level:1}]};
 const s=new core.Session(sparse,{topicIds:['a'],length:2,mode:'learning'},random(2));assert.equal(s.current.card.level,2);s.answer(null);s.next();assert.equal(s.current.card.level,4);s.answer(null);s.next();assert.equal(s.records.length,2);
 const ramp={...sparse,topics:[{id:'a',title:'A',count:6}],cards:[...Array.from({length:4},(_,i)=>({...deck.cards[0],id:'ramp-'+i,topicId:'a',level:i<2?1:2})),...sparse.cards.slice(0,2)]};
 const tie=new core.Session(ramp,{topicIds:['a'],length:6,mode:'learning'},random(2));
 tie.answer(tie.current.card.answer);tie.next();tie.answer(tie.current.card.answer);tie.next();
 assert.equal(tie.current.target,3);assert.equal(tie.current.card.level,2,'equidistant fallback prefers simpler');
 const all=new core.Session(sparse,{topicIds:['a','b'],length:3,mode:'learning'},random(2));while(!all.done){all.answer(null);all.next();}assert.equal(all.records.length,3);
});
test('short test preserves explicitly untested selected topics',()=>{
 const s=session({topicIds:deck.topics.map(t=>t.id),length:1});s.answer(null);s.next();assert.equal(s.summary().topics.filter(t=>t.total===0).length,2);
});
test('ID checks, double commit and advance-before-answer preserve records',()=>{
 const s=session();assert.throws(()=>s.next());assert.throws(()=>s.answer('missing'));assert.equal(s.records.length,0);s.answer(s.current.card.answer);assert.throws(()=>s.answer(null));assert.equal(s.records.length,1);
});
test('shuffling preserves keys/explanations across 50 randomized option orders',()=>{
 const original=deck.cards[0].options.map(o=>o.id);const orders=new Set();
 for(let seed=0;seed<50;seed++){
  const s=session({},seed),c=s.current.card;orders.add(s.current.options.map(o=>o.id).join(''));assert.deepEqual([...s.current.options.map(o=>o.id)].sort(),[...c.options.map(o=>o.id)].sort());
  const wrong=s.current.options.find(o=>o.id!==c.answer);const rec=s.answer(wrong.id);assert.equal(rec.outcome,'wrong');assert.ok(rec.card.errors.find(e=>e.id===rec.choice));
 }
 assert.ok(orders.size>1);assert.deepEqual(deck.cards[0].options.map(o=>o.id),original);
});
test('early finish and new independent session do not count pending or previous cards',()=>{
 const s=session();s.finish();assert.equal(s.summary().total,0);assert.throws(()=>s.answer(null));const next=session();assert.equal(next.summary().total,0);assert.equal(next.states.triangles.level,1);
});
test('analytics reconcile outcomes, actual levels and topic denominators',()=>{
 const s=session({topicIds:deck.topics.map(t=>t.id),length:12});let i=0;
 while(!s.done){const c=s.current.card;s.answer(i%3===0?c.answer:i%3===1?null:c.options.find(o=>o.id!==c.answer).id);i++;s.next();}
 const a=s.summary();assert.deepEqual([a.total,a.correct,a.wrong,a.unknown],[12,4,4,4]);
 for(const groups of [a.topics,a.levels])for(const key of ['total','correct','wrong','unknown'])assert.equal(groups.reduce((n,g)=>n+g[key],0),a[key]);
});

test('distributable is reproducible and embeds catalog metadata from validated source headers',()=>{
 const html=require('../scripts/build.cjs').assemble();
 assert.equal(fs.readFileSync(path.join(root,'app/flashcards.html'),'utf8').replace(/\r\n?/g,'\n'),html);
 // KaTeX has an internal parser method named fetch(); resource tags and CSP establish offline packaging.
 assert.ok(!/<script[^>]+src=|<link[^>]+href=["'](?!data:)/.test(html));
 assert.match(html,/default-src 'none'/);
 const raw=html.match(/globalThis.FlashcardsCatalog = ([\s\S]*?);<\/script>/)[1];
 const catalog=JSON.parse(raw); const config=JSON.parse(fs.readFileSync(path.join(root,'config/catalog.json'),'utf8'));
 assert.equal(catalog.length,JSON.parse(fs.readFileSync(path.join(root,'config/catalog.json'),'utf8')).length);
 for(let i=0;i<catalog.length;i++) {
  const variant=catalog[i].variants[catalog[i].baseLanguage];
  assert.equal(variant.source,fs.readFileSync(path.join(root,'app/tests',variant.filename),'utf8').replace(/\r\n?/g,'\n'));
  const parsed=core.parseDocument(variant.source); assert.deepEqual(catalog[i].metadata,parsed.metadata); assert.equal(catalog[i].count,parsed.cards.length);
  assert.equal(variant.filename,path.basename(config[i].files.find(file=>file.endsWith('-'+config[i].baseLanguage+'.md'))));
  assert.deepEqual(catalog[i].levels,[1,2,3,4,5].map(level=>parsed.cards.filter(card=>card.level===level).length));
  assert.equal(catalog[i].levels.reduce((a,b)=>a+b,0),catalog[i].count);
  for(const key of ['subject','topic','education_level'])assert.ok(catalog[i].metadata[key]);
 }
 assert.ok(!raw.includes('<'));assert.ok(!raw.includes('>'));
});

test('assembly stays identical when Windows checkout supplies CRLF text files',()=>{
 const {assemble}=require('../scripts/build.cjs'), expected=assemble(), originalRead=fs.readFileSync;
 try {
  fs.readFileSync=function(file,encoding){
   const value=originalRead.call(fs,file,encoding);
   return encoding==='utf8' && typeof value==='string' ? value.replace(/\r?\n/g,'\r\n') : value;
  };
  assert.equal(assemble(),expected);
 } finally {fs.readFileSync=originalRead;}
});
