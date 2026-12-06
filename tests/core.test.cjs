/** Requirement-derived parser, formula and adaptation checks; these do not certify browser rendering. */
'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const core=require('../src/core.js');
const math=require('../src/math.js');
const root=path.resolve(__dirname,'..');
const example=fs.readFileSync(path.join(root,'examples/geometry.md'),'utf8');
const deck=core.parseDocument(example);
const instructionMini=fs.readFileSync(path.join(root,'tests/fixtures/legacy-v3.md'),'utf8').replace(/\r\n?/g,'\n');
// Keep legacy fixtures strict v2 even when the reader-facing instruction moves to v3.
const mini=instructionMini.replace('adaptive-cards-v3','adaptive-cards-v2').replace(/### Подсказка\n[\s\S]*?(?=### Объяснение)/g,'');
const hint='Вспомните правило.\nСопоставьте известные величины с $x^2$.';
const v3=mini.replace('adaptive-cards-v2','adaptive-cards-v3').replaceAll('### Объяснение','### Подсказка\n'+hint+'\n### Объяснение');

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
test('legacy instruction fixture remains an importable complete file',()=>{const legacy=core.parseDocument(instructionMini);assert.equal(legacy.cards.length,2);assert.ok(legacy.cards.every(card=>card.skill===null));assert.ok(core.parseDocument(mini).cards.every(card=>card.skill===null));});

test('BOM, CRLF and blank separators remain compatible',()=>{assert.equal(core.parseDocument('\uFEFF\n'+mini.replaceAll('\n','\r\n')).cards.length,2);});

/** Ensure every negative fixture really differs from the valid document.
 * @param {string} before - Exact valid fragment.
 * @param {string} after - Invalid replacement.
 * @returns {string} Mutated minimal deck.
 */
function malformed(before,after){assert.ok(mini.includes(before),before);return mini.replace(before,after);}

test('v2 metadata is retained; custom imports may omit catalog metadata',()=>{
 assert.equal(deck.metadata.subject,'Математика'); assert.equal(deck.metadata.topic,'Геометрия');
 const custom=mini.replace(/^subject:.*\n|^topic:.*\n|^education_level:.*\n/gm,'');
 assert.equal(core.parseDocument(custom).metadata.format,'adaptive-cards-v2');
 assert.equal(core.parseDocument(custom).metadata.subject,undefined);
 assert.equal(core.parseDocument(mini.replace('title: "Геометрия — мини-пример"',"title: 'Учитель''s набор'")).title,"Учитель's набор");
});

test('v3 accepts every level 1–5 with a separate multiline hint; v2 keeps null hints',()=>{
 for(const level of [1,2,3,4,5]) {
  const parsed=core.parseDocument(v3.replace('## triangle-angles | 1','## triangle-angles | '+level));
  assert.equal(parsed.cards[0].level,level);assert.equal(parsed.cards[0].hint,hint);
  assert.notEqual(parsed.cards[0].hint,parsed.cards[0].explanation);
 }
 assert.ok(core.parseDocument(mini).cards.every(card=>card.hint===null));
 for(const level of [4,5])assert.throws(()=>core.parseDocument(mini.replace('## triangle-area | 2','## triangle-area | '+level)));
 assert.throws(()=>core.parseDocument(v3.replace('adaptive-cards-v3','adaptive-cards-v2')));
});

test('v3 rejects missing, blank, duplicate, malformed and misordered hints and out-of-range levels',()=>{
 const hintField='### Подсказка\n'+hint+'\n';
 const bad=[v3.replace(hintField,''),v3.replace(hint,'  \n  '),v3.replace(hintField,hintField+hintField),
  v3.replace('### Подсказка','Подсказка:'),v3.replace('### Подсказка','### Подсказка:'),
  v3.replace('### Ответ\na\n'+hintField,hintField+'### Ответ\na\n'),
  v3.replace('### Объяснение','### Вопрос'),v3.replace(hint,'x'.repeat(12001))];
 for(const level of [0,6,-1,1.5])bad.push(v3.replace('## triangle-area | 2','## triangle-area | '+level));
 for(const source of bad){assert.notEqual(source,v3);assert.throws(()=>core.parseDocument(source),/Строка/);}
});

test('v3 hints share reserved-line and formula validation without interpreting raw HTML',()=>{
 for(const inserted of ['Ответ: a','Подсказка: текст','### Ответ','#### title','# rogue','a | stray','- a | stray','---']) {
  assert.throws(()=>core.parseDocument(v3.replace(hint,inserted+'\n'+hint)),undefined,inserted);
 }
 for(const formula of ['$\\unsupported{x}$','текст $x','$$x$','$x^$']) {
  assert.throws(()=>core.parseDocument(v3.replace(hint,()=>formula)),/карточка triangle-angles/,formula);
 }
 const payload='<img src=x onerror=alert(1)><script>alert(2)</script>';
 const parsed=core.parseDocument(v3.replace(hint,payload));
 assert.equal(parsed.cards[0].hint,payload);assert.equal(math.splitContent(parsed.cards[0].hint)[0].text,payload);
 assert.equal(core.parseDocument(v3.replace(hint,'x'.repeat(12000))).cards[0].hint.length,12000);
});

test('legacy v2 permits literal hint-colon prose while v3 rejects malformed hint fields',()=>{
 const prose='Подсказка: вспомните правило.';
 for(const field of ['### Вопрос','### Объяснение']) {
  const legacy=core.parseDocument(mini.replace(field+'\n',field+'\n'+prose+'\n'));
  const property=field==='### Вопрос'?'question':'explanation';
  assert.ok(legacy.cards[0][property].startsWith(prose+'\n'));
  assert.equal(legacy.cards[0].hint,null);
  assert.throws(()=>core.parseDocument(v3.replace(field+'\n',field+'\n'+prose+'\n')),/зарезервированная структурная строка/);
 }
 assert.throws(()=>core.parseDocument(mini.replace('### Объяснение','### Подсказка\n'+prose+'\n### Объяснение')));
});

test('a malformed later v3 card rejects the whole document without touching a prior parsed deck',()=>{
 const prior=core.parseDocument(v3),snapshot=JSON.stringify(prior);
 const lastHint=v3.lastIndexOf('### Подсказка');
 assert.throws(()=>core.parseDocument(v3.slice(0,lastHint)+v3.slice(lastHint).replace('### Подсказка','### Неизвестное')));
 assert.equal(JSON.stringify(prior),snapshot);
});
test('empty, old/unknown versions, missing/duplicate/unknown metadata and YAML constructs fail',()=>{
 const header='format: adaptive-cards-v2';
 const bad=['','# Старый\nФормат: adaptive-cards-v1\n',malformed(header,'format: adaptive-cards-v4'),
  malformed(header,''),malformed(header,header+'\n'+header),malformed(header,header+'\nunknown: value'),
  malformed(header,header+'\nsubject: x'),malformed('title: "Геометрия — мини-пример"','title: ""'),
  malformed('title: "Геометрия — мини-пример"','title: [one, two]'),malformed('title: "Геометрия — мини-пример"','title: &anchor text'),
  malformed('title: "Геометрия — мини-пример"','title: "x" # comment'),malformed('title: "Геометрия — мини-пример"','title: |\n  multiline'),
  malformed('title: "Геометрия — мини-пример"','title: "line\\nnext"'),malformed(header,'format: adaptive-cards-v1')];
 for(const source of bad)assert.throws(()=>core.parseDocument(source),/Строка/);
});
test('missing/duplicate/reordered fields, invalid IDs/headings and mixed v1/v2 fail',()=>{
 const pairs=[['## triangle-area | 2','## triangle-area | 4'],['# areas |','# triangles |'],
  ['## triangle-area | 2','## triangle-angles | 2'],['b | $110','a | $110'],['### Ответ\na','### Ответ\nnonexistent'],
  ['### Вопрос','Вопрос:'],['### Ответ\na','Ответ: a'],['a | $70','- a | $70'],
  ['### Варианты','### Вопрос\n### Варианты'],['### Ответ\na','### Ответ\na\nb'],['# triangles |','## triangles |']];
 for(const [before,after] of pairs)assert.throws(()=>core.parseDocument(malformed(before,after)));
 assert.throws(()=>core.parseDocument(mini+'\nextra'));
});
test('reserved structural lines inside content remain rejected',()=>{
 for(const field of ['### Вопрос','### Объяснение']) {
  for(const inserted of ['Ответ: a','Вопрос:','Варианты:','Объяснение:','Ошибки:','Формат: adaptive-cards-v1','### Ответ','### Вопрос','#### hidden-title','# rogue','a | stray','- a | stray','---']) {
   assert.throws(()=>core.parseDocument(malformed(field+'\n',field+'\n'+inserted+'\n')),undefined,field+' must reject '+inserted);
  }
 }
});
test('every wrong ID, distinct options and nonempty content are mandatory',()=>{
 const pairs=[['d | Вычтен только угол 60°, но нужно вычесть оба известных угла.',''],['b | $110^\\circ$','b | $70^\\circ$'],
  ['Два угла треугольника равны $50^\\circ$ и $60^\\circ$. Найдите третий угол.',''],['### Ошибки','### Ошибки\na | wrong extra']];
 for(const [before,after]of pairs)assert.throws(()=>core.parseDocument(malformed(before,after)));
});
test('untrusted HTML stays literal parser data',()=>{
 const payload='<img src=x onerror=alert(1)><script>alert(2)</script>';
 const d=core.parseDocument(malformed('Найдите третий угол.',payload));
 assert.ok(d.cards[0].question.includes(payload)); assert.equal(math.splitContent(payload)[0].text,payload);
});
test('encoded size and text/option/formula limits are enforced',()=>{
 assert.throws(()=>core.parseDocument('я'.repeat(1024*1024+1)),/2 MiB/);
 assert.throws(()=>core.parseDocument(malformed('a | $70^\\circ$','a | '+'x'.repeat(2001))),/2000/);
 assert.throws(()=>core.parseDocument(malformed('### Вопрос\n','### Вопрос\n'+'x'.repeat(12001))),/12000/);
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
test('two consecutive successes promote; an error and unknown demote and reset streak',()=>{
 // Controlled availability isolates adaptation from authored difficulty revisions.
 const controlled={...deck,cards:deck.cards.map(card=>({...card,level:card.topicId==='triangles'?3:card.level}))};
 const s=new core.Session(controlled,{topicIds:['triangles'],length:12,mode:'learning'},random(1));assert.equal(s.current.card.level,3);
 s.answer(s.current.card.answer);assert.equal(s.states.triangles.level,1);s.next();
 s.answer(s.current.card.answer);assert.equal(s.states.triangles.level,2);s.next();assert.equal(s.current.card.level,3);
 s.answer(s.current.card.options.find(o=>o.id!==s.current.card.answer).id);assert.equal(s.states.triangles.level,1);assert.equal(s.states.triangles.streak,0);s.next();
 s.answer(null);assert.equal(s.states.triangles.level,1);assert.equal(s.summary().unknown,1);
});
test('topic knowledge/streaks remain independent under mixed answers',()=>{
 const s=session({topicIds:deck.topics.map(t=>t.id),length:12});
 while(!s.done){const c=s.current.card;s.answer(c.topicId==='triangles'?c.answer:null);s.next();}
 assert.equal(s.states.triangles.level,3);assert.equal(s.states.areas.level,1);assert.equal(s.states.circles.level,1);
 assert.equal(s.summary().topics.find(t=>t.id==='triangles').correct,4);
});

test('adaptation clamps at both bounds, resets successful pairs, and summary keeps five zero groups',()=>{
 const full={...deck,cards:Array.from({length:16},(_,i)=>({...deck.cards[0],id:'clamp-'+i,level:1+i%5})),topics:[{id:'triangles',title:'Треугольники',count:16}]};
 const s=new core.Session(full,{topicIds:['triangles'],length:16,mode:'learning'},random(1));
 const initial=s.summary();assert.deepEqual(initial.levels.map(group=>group.level),[1,2,3,4,5]);
 assert.ok(initial.levels.every(group=>group.total===0&&group.correct===0&&group.wrong===0&&group.unknown===0));
 for(let index=0;index<10;index++) {
  const record=s.answer(s.current.card.answer);
  assert.equal(record.before,1+Math.min(4,Math.floor(index/2)));
  assert.equal(record.after,1+Math.min(4,Math.floor((index+1)/2)));
  assert.equal(s.states.triangles.streak,(index+1)%2);s.next();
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
 assert.deepEqual(s.records.map(record=>record.card.level),[1,1,2,2,3,3,4,4,5,5]);
 assert.deepEqual(s.summary().levels.map(group=>[group.level,group.total,group.correct]),[[1,2,2],[2,2,2],[3,2,2],[4,2,2],[5,2,2]]);
});

test('answering a different topic preserves the pending success streak',()=>{
 const s=session({topicIds:['triangles','areas'],length:4});
 const first=s.current.card.topicId,other=first==='triangles'?'areas':'triangles';
 s.answer(s.current.card.answer);s.next();assert.equal(s.current.card.topicId,other);
 s.answer(null);assert.deepEqual([s.states[first].level,s.states[first].streak],[1,1]);s.next();
 // Equal coverage may select either topic; its state remains independent in both cases.
 while(!s.done){const card=s.current.card;s.answer(card.topicId===first?card.answer:null);s.next();}
 assert.deepEqual([s.states[first].level,s.states[first].streak],[2,0]);
 assert.deepEqual([s.states[other].level,s.states[other].streak],[1,0]);
});
test('no repeats, balanced coverage and exact length over 50 RNG seeds',()=>{
 for(let seed=0;seed<50;seed++){
  const s=session({topicIds:deck.topics.map(t=>t.id),length:36},seed);
  while(!s.done){s.answer(s.current.card.answer);s.next();}
  assert.equal(s.records.length,36);assert.equal(new Set(s.records.map(r=>r.card.id)).size,36);
  assert.equal(s.summary().correct,36);
  const first=s.records.slice(0,3).map(r=>r.card.topicId);assert.equal(new Set(first).size,3);
 }
});
test('fallback chooses nearest, simpler on tie; exhausted topics redistribute',()=>{
 const sparse={title:'sparse',topics:[{id:'a',title:'A',count:2},{id:'b',title:'B',count:1}],cards:[{...deck.cards[0],id:'a-low',topicId:'a',level:2},{...deck.cards[1],id:'a-high',topicId:'a',level:4},{...deck.cards[2],id:'b-only',topicId:'b',level:1}]};
 const s=new core.Session(sparse,{topicIds:['a'],length:2,mode:'learning'},random(2));assert.equal(s.current.card.level,2);s.answer(null);s.next();assert.equal(s.current.card.level,4);s.answer(null);s.next();assert.equal(s.records.length,2);
 const ramp={...sparse,topics:[{id:'a',title:'A',count:6}],cards:[...Array.from({length:4},(_,i)=>({...deck.cards[0],id:'ramp-'+i,topicId:'a',level:i<2?1:2})),...sparse.cards.slice(0,2)]};
 const tie=new core.Session(ramp,{topicIds:['a'],length:6,mode:'learning'},random(2));
 for(let i=0;i<4;i++){assert.equal(tie.current.card.level,i<2?1:2);tie.answer(tie.current.card.answer);tie.next();}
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
 assert.ok(!/<script[^>]+src=|<link[^>]+href=["'](?!data:)|fetch\(/.test(html));
 const raw=html.match(/globalThis.FlashcardsCatalog = ([\s\S]*?);<\/script>/)[1];
 const catalog=JSON.parse(raw); const paths=JSON.parse(fs.readFileSync(path.join(root,'config/catalog.json'),'utf8'));
 assert.equal(catalog.length,paths.length);
 for(let i=0;i<catalog.length;i++) {
  assert.equal(catalog[i].source,fs.readFileSync(path.join(root,paths[i]),'utf8').replace(/\r\n?/g,'\n'));
  const parsed=core.parseDocument(catalog[i].source); assert.deepEqual(catalog[i].metadata,parsed.metadata); assert.equal(catalog[i].count,parsed.cards.length);
  assert.equal(catalog[i].filename,path.basename(paths[i]));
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
