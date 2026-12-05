/** Current deliverable acceptance: exact bank composition and author-format compatibility. */
'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {parseDocument,Session}=require('../src/core.js');
const root=path.resolve(__dirname,'..');
const files=JSON.parse(fs.readFileSync(path.join(root,'config/catalog.json'),'utf8'));
test('the catalog embeds exactly the four authorized complete v4 banks',()=>{
 assert.deepEqual(files,['examples/geometry.md','examples/llm-agents.md','examples/quantum-mechanics.md','examples/symmetry.md']);
 const expected=[['Математика','Геометрия','Средняя школа',36],['Компьютер','LLM и Агенты','Эксперт',30],['Физика','Квантовая механика','Высшая школа',24],['Математика','Симметрия','Начальная школа',24]];
 files.forEach((file,i)=>{
  const deck=parseDocument(fs.readFileSync(path.join(root,file),'utf8'));
  assert.equal(deck.metadata.format,'adaptive-cards-v4');
  assert.deepEqual([deck.metadata.subject,deck.metadata.topic,deck.metadata.education_level,deck.cards.length],expected[i]);
  assert.ok(deck.cards.every(card=>card.theory && Array.isArray(card.illustrations)));
  const run=new Session(deck,{topicIds:deck.topics.map(t=>t.id),length:deck.cards.length,mode:'diagnostic'},()=>.37);
  while(!run.done){run.answer(null);run.next();}
  assert.equal(run.summary().total,deck.cards.length);
  assert.equal(new Set(run.records.map(r=>r.card.id)).size,deck.cards.length);
 });
 const llm=parseDocument(fs.readFileSync(path.join(root,files[1]),'utf8'));
 assert.deepEqual(llm.topics.map(t=>t.title),['LLM','Агентное программирование','Контекст и чат-боты']);
});
test('the canonical author instruction has an importable full v4 example',()=>{
 const instruction=fs.readFileSync(path.join(root,'docs/lib/CARDS_INSTRUCTION.md'),'utf8').replace(/\r\n?/g,'\n');
 const examples=[...instruction.matchAll(/```markdown\n([\s\S]*?)\n```/g)];
 assert.ok(examples.length>0);
 for(const [,source]of examples){const deck=parseDocument(source);assert.equal(deck.metadata.format,'adaptive-cards-v4');assert.ok(deck.cards.length);}
});
