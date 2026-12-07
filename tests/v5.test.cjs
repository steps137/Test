/** Requirement-derived v5 schema, version boundaries and independent-attempt regression checks. */
'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const core=require('../src/core.js'),math=require('../src/math.js'),vector=require('../src/vector.js');
const format='adaptive-cards-v6';
const context={optionIds:['a','b'],wrongIds:['b'],hasHint:true,format};
const diagram={id:'drawing',target:'question',description:'Две точки.',shapes:[{id:'point',type:'point',at:[30,40]},{id:'name',type:'label',at:[40,50],text:'A',color:'red'}]};

/** Make a minimal complete v5 bank with independent field strings for negative mutations.
 * @param {Array<object>} figures - Untrusted figure records to serialize.
 * @returns {string} Source accepted only by the v5 schema.
 */
function document(figures=[]) {
 return '---\ntitle: V6\nformat: adaptive-cards-v6\nsubject: Математика\ntopic: Геометрия\neducation_level: Школа\n---\n# topic | Тема\n## card | 3\n### Skill\nidentify | Различать фигуры\n### Question\nКакова фигура?\n### Options\na | Треугольник\nb | Круг\n### Answer\na\n### Hint\nПосчитайте стороны.\n### Theory\ntriangle-basics\n### Explanation\nТри стороны образуют треугольник.\n### Errors\nb | У круга нет сторон.\n### Figures\n'+JSON.stringify(figures)+'\n# Theory Library\n## triangle-basics | Треугольник\n### Body\nТреугольник имеет три стороны.\n### Figures\n[]\n';
}

/** Apply a negative mutation, proving the intended valid fragment actually exists.
 * @param {string} before - Present fixture fragment.
 * @param {string} after - Mutated fragment.
 * @returns {string} Changed complete source.
 */
function changed(before,after) {const source=document();assert.ok(source.includes(before),before);return source.replace(before,()=>after);}

test('v5 imports English tokens, normalized bank-scoped skill, five metadata fields and every level',()=>{
 for(const level of [1,2,3,4,5]) {
  const deck=core.parseDocument(changed('## card | 3','## card | '+level));
  assert.deepEqual(deck.cards[0].skill,{id:'identify',statement:'Различать фигуры'});
  assert.equal(deck.cards[0].level,level);assert.equal(Object.keys(deck.metadata).length,5);
 }
 assert.equal(core.parseDocument('\uFEFF\n'+document().replaceAll('\n','\r\n')).cards.length,1);
 assert.equal(core.parseDocument(changed('Посчитайте стороны.','—')).cards[0].hint,null);
});

test('v5 requires all metadata and rejects unknown/duplicate keys, mixed versions and malformed field order',()=>{
 for(const key of ['title','format','subject','topic','education_level']) {
  const source=document().replace(new RegExp('^'+key+': .*\n','m'),'');assert.throws(()=>core.parseDocument(source));
 }
 for(const [before,after] of [['subject: Математика','subject: Математика\nsubject: Другое'],['topic: Геометрия','topic: Геометрия\nother: text'],['adaptive-cards-v6','adaptive-cards-v5'],['### Question','### Вопрос'],['### Skill\nidentify | Различать фигуры\n',''],['### Skill','### Skill:'],['### Skill','Skill:'],['### Hint','### Theory'],['### Question','### Question\n### Question']]) assert.throws(()=>core.parseDocument(changed(before,after)),/Строка/);
 for(const level of [0,6,-1,1.5])assert.throws(()=>core.parseDocument(changed('## card | 3','## card | '+level)));
 assert.throws(()=>core.parseDocument(document()+'stray'));
});

test('skill is one strict ID/statement record, bounded and identical across a bank',()=>{
 for(const skill of ['', 'Identify | text','a_b | text','- identify | text','identify|text','identify | ', 'identify | '+ 'x'.repeat(201),'identify | text\nsecond | extra','identify | text\nstray']) assert.throws(()=>core.parseDocument(changed('identify | Различать фигуры',skill)));
 const source=changed('identify | Различать фигуры','identify | '+ 'x'.repeat(200));
 assert.equal(core.parseDocument(source).cards[0].skill.statement.length,200);
 const second=document().slice(document().indexOf('## card'),document().indexOf('# Theory Library')).replace('## card |','## second |');
 const append=extra=>document().replace('# Theory Library',extra+'# Theory Library');
 assert.equal(core.parseDocument(append(second)).cards.length,2);
 assert.throws(()=>core.parseDocument(append(second.replace('Различать фигуры','Другой смысл'))),/Skill identify/);
 assert.equal(core.parseDocument(append(second.replace('identify |','other |'))).cards.length,2);
 assert.equal(core.parseDocument(changed('Различать фигуры','Различать | фигуры')).cards[0].skill.statement,'Различать | фигуры');
});

test('v5 prose rejects every reserved prefix, structural line and empty/oversized field',()=>{
 for(const field of ['Question','Hint','Explanation']) {
  for(const line of ['Skill: text','Question: text','Options: text','Answer: a','Hint: text','Theory: text','Explanation: text','Errors: text','Figures: []','Format: adaptive-cards-v5','---extra','# topic','###### heading','a | stray','- a | stray']) {
   assert.throws(()=>core.parseDocument(changed('### '+field+'\n','### '+field+'\n'+line+'\n')),undefined,field+': '+line);
  }
  const source=document(),start=source.indexOf('### '+field+'\n')+('### '+field+'\n').length,end=source.indexOf('### ',start);
  for(const value of ['   ','x'.repeat(12001)])assert.throws(()=>core.parseDocument(source.slice(0,start)+value+'\n'+source.slice(end)));
  assert.equal(core.parseDocument(source.slice(0,start)+'x'.repeat(12000)+'\n'+source.slice(end)).cards[0][field.toLowerCase()].length,12000);
 }
 for(const [before,after] of [['b | Круг','b | Треугольник'],['b | Круг','a | Круг'],['### Answer\na','### Answer\nb\na'],['### Answer\na','### Answer\nmissing'],['b | У круга нет сторон.','a | Неверный разбор'],['b | У круга нет сторон.','']])assert.throws(()=>core.parseDocument(changed(before,after)));
});

test('escaped dollars are plain text only in v5 and retain literal backslashes outside that escape',()=>{
 const source=String.raw`Cost: \$5; $x^2$ and $$y=2$$; \$; C:\path`;
 const parts=math.splitContent(source,format);
 assert.deepEqual(parts.filter(p=>!p.tree).map(p=>p.text),['Cost: $5; ',' and ','; $; C:\\path']);
 assert.equal(parts.filter(p=>p.tree).length,2);
 for(const old of [undefined,'adaptive-cards-v2','adaptive-cards-v3','adaptive-cards-v4'])assert.throws(()=>math.splitContent(String.raw`Cost: \$5`,old));
 // Two old delimiters are still math; the preceding slash remains literal legacy text.
 assert.equal(math.splitContent(String.raw`\$5$`)[1].source,'5');
 for(const bad of ['$x', '$$x$', '$x$$', '$$$x$$$', String.raw`$x\$$`,String.raw`$\text{}$`])assert.throws(()=>math.splitContent(bad,format),undefined,bad);
 assert.doesNotThrow(()=>math.splitContent(String.raw`$\text{}$`));
 for(const field of ['Какова фигура?','Треугольник','Круг','Посчитайте стороны.','Три стороны образуют треугольник.','У круга нет сторон.']) assert.doesNotThrow(()=>core.parseDocument(changed(field,String.raw`Cost: \$5 and $x^2$`)));
});

test('legacy v5 renderContent decodes dollars and emits safe literal text plus MathML',()=>{
 const doc={createElement:tag=>node(tag),createElementNS:(ns,tag)=>node(tag),createTextNode:text=>({text})};
 function node(tag){return {tag,ownerDocument:doc,children:[],setAttribute(){},append(...children){this.children.push(...children);},replaceChildren(){this.children=[];}};}
 const container=node('div');math.renderContent(container,String.raw`<script> \$5 $x$`,'adaptive-cards-v5');
 assert.equal(container.children[0].text,'<script> $5 ');assert.equal(container.children[1].children[0].tag,'math');
 assert.throws(()=>math.renderContent(container,String.raw`\$5`));
});

test('v5 figures omit caption; label limits/styles are versioned and constructions inherit them',()=>{
 const source=JSON.stringify([diagram]),snapshot=JSON.stringify(diagram);
 const result=vector.parseIllustrations(source,context)[0];
 assert.equal(Object.hasOwn(result,'caption'),false);assert.deepEqual(result.shapes[1],diagram.shapes[1]);assert.equal(JSON.stringify(diagram),snapshot);
 assert.throws(()=>vector.validateIllustrations([{...diagram,caption:'old'}],context));
 assert.throws(()=>vector.validateIllustrations([diagram],{...context,format:'adaptive-cards-v4'}));
 const label={...diagram.shapes[1],text:'x'.repeat(24)};
 assert.equal(vector.validateIllustrations([{...diagram,shapes:[label]}],context)[0].shapes[0].text.length,24);
 for(const shape of [{...label,text:'x'.repeat(25)},{...label,dashed:false},{...label,strokeWidth:1.5},{...label,fill:'none'}])assert.throws(()=>vector.validateIllustrations([{...diagram,shapes:[shape]}],context));
 const shapes=[diagram.shapes[1],{id:'reflected',type:'reflect',source:'name',axis:[[50,0],[50,100]]},{id:'turned',type:'rotate',source:'reflected',center:[50,50],angle:90}];
 const output=vector.validateIllustrations([{...diagram,shapes}],context)[0].shapes;
 assert.deepEqual(output.map(s=>[s.type,s.color,s.text,Object.hasOwn(s,'strokeWidth')]),Array.from({length:3},()=>['label','red','A',false]));
 const legacy={...diagram,caption:'Old',shapes:[{...label,text:'x'.repeat(32),dashed:true,strokeWidth:2.5}]};
 assert.equal(vector.validateIllustrations([legacy],{...context,format:undefined})[0].shapes[0].strokeWidth,2.5);
 assert.throws(()=>vector.validateIllustrations([{...legacy,shapes:[{...legacy.shapes[0],text:'x'.repeat(33)}]}],{...context,format:undefined}));
});

test('v5 figure linkage, strict JSON and failed last-card import preserve a prior session',()=>{
 const targets=['question','option:a','option:b','hint','explanation','error:b'];
 assert.equal(core.parseDocument(document(targets.map((target,i)=>({...diagram,id:'drawing-'+i,target})))).cards[0].illustrations.length,6);
 for(const target of ['option:missing','error:a','error:missing','Hint'])assert.throws(()=>core.parseDocument(document([{...diagram,target}])));
 assert.throws(()=>core.parseDocument(document([{...diagram,target:'hint'}]).replace('Посчитайте стороны.','—')));
 for(const figures of [[diagram,{...diagram,id:'second'}],[diagram,{...diagram,target:'theory'}],[{...diagram,onclick:'run()'}],[{...diagram,shapes:[{...diagram.shapes[0],at:[101,0]}]}]]) assert.throws(()=>core.parseDocument(document(figures)));
 const json=JSON.stringify([diagram]);for(const invalid of [json.replace('"id":"drawing"','"id":"drawing","\\u0069d":"other"'),'```json\n'+json+'\n```','['.repeat(13)+'0'+']'.repeat(13)])assert.throws(()=>vector.parseIllustrations(invalid,context));
 const deck=core.parseDocument(document()),run=new core.Session(deck,{topicIds:['topic'],length:1,mode:'learning'},()=>0);run.answer('a');const prior=JSON.stringify(run);
 const second=document().slice(document().indexOf('## card')).replace('## card |','## second |').replace('[]','[{"bad":true}]');
 assert.throws(()=>core.parseDocument(document()+second));assert.equal(JSON.stringify(run),prior);
});

/** Create enough same-topic cards to observe pending streaks and adaptation.
 * @param {string} mode - learning or diagnostic.
 * @returns {object} Fresh session with six cards and no repeats.
 */
function session(mode='learning') {
 const deck=core.parseDocument(document());deck.cards=Array.from({length:6},(_,i)=>({...deck.cards[0],id:'card-'+i}));deck.topics[0].count=6;
 return new core.Session(deck,{topicIds:['topic'],length:6,mode},()=>0);
}

test('pre-answer hints mark assistance only; assisted outcomes freeze both level and pending streak',()=>{
 for(const choice of ['a','b',null]) {
  const run=session();run.answer('a');run.next();
  const state={...run.states.topic},before=run.summary();assert.equal(run.markHintUsed(),true);assert.equal(run.markHintUsed(),true);
  assert.deepEqual(run.states.topic,state);assert.deepEqual(run.summary(),before);assert.equal(run.records.length,1);
  const record=run.answer(choice);assert.equal(record.hintUsed,true);assert.equal(record.independent,false);assert.equal(record.before,record.after);assert.deepEqual(run.states.topic,state);
  assert.throws(()=>run.answer('a'));run.next();assert.equal(run.current.hintUsed,false);run.answer('a');assert.equal(run.states.topic.level,3);assert.equal(run.states.topic.streak,0);
  assert.equal(run.summary().total,3);assert.deepEqual(run.summary().independent,{total:2,correct:2,wrong:0,unknown:0});assert.equal(run.summary().assisted.total,1);
  for(const groups of [run.summary().topics,run.summary().levels])for(const category of ['independent','assisted'])assert.equal(groups.reduce((sum,g)=>sum+g[category].total,0),run.summary()[category].total);
 }
});

test('post-answer/results/diagnostic/absent hint never rewrites independence or finished state',()=>{
 const run=session();run.answer('b');let snapshot=JSON.stringify(run);assert.equal(run.markHintUsed(),false);assert.equal(JSON.stringify(run),snapshot);
 run.next();run.markHintUsed();run.finish();snapshot=JSON.stringify(run);assert.equal(run.markHintUsed(),false);assert.equal(JSON.stringify(run),snapshot);assert.equal(run.summary().total,1);assert.equal(run.summary().independent.total,1);
 const diagnostic=session('diagnostic');snapshot=JSON.stringify(diagnostic);assert.equal(diagnostic.markHintUsed(),false);assert.equal(JSON.stringify(diagnostic),snapshot);assert.equal(diagnostic.answer('a').independent,true);
 const absent=session();absent.current.card.hint=null;snapshot=JSON.stringify(absent);assert.equal(absent.markHintUsed(),false);assert.equal(JSON.stringify(absent),snapshot);
});
