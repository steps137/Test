/** V6 public-contract checks: atomic import, bounded Markdown and strict version isolation. */
'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const core=require('../src/core.js'),theory=require('../src/theory.js');
const source=fs.readFileSync(require('node:path').join(__dirname,'fixtures/shared-v6.md'),'utf8').replace(/\r\n?/g,'\n');
const parse=value=>core.parseDocument(value);
const change=(a,b)=>source.replace(a,b);

test('v6 shares article identity and preserves reference order independent of Skill',()=>{
 const deck=parse(source);
 assert.equal(deck.cards.length,2);assert.equal(deck.theoryLibrary.length,2);
 assert.deepEqual(deck.cards.map(c=>c.theoryRefs),[['pythagorean-theorem'],['square-area','pythagorean-theorem']]);
 assert.equal(deck.cards[0].theory,null);assert.equal(deck.theoryLibrary[0].illustrations.length,2);
 assert.ok(deck.theoryLibrary[0].blocks.some(block=>block.type==='pre'));
 assert.ok(deck.theoryLibrary[0].blocks.some(block=>block.type==='table'));
 const article=deck.theoryLibrary[1];assert.equal(article.blocks.at(-1).type,'pre');
 assert.match(article.blocks.at(-1).text,/### Figures\n# Theory Library/);
 assert.equal(article.blocks.filter(b=>b.type==='table').length,1);
 assert.equal(parse(source.replace(/\n/g,'\r\n')).theoryLibrary.length,2);
});

test('v6 rejects missing/duplicate/invalid IDs, references, fields and library structure',()=>{
 for(const [a,b] of [
  ['### Theory\npythagorean-theorem','### Theory\nmissing'],
  ['### Theory\npythagorean-theorem','### Theory\npythagorean-theorem, pythagorean-theorem'],
  ['square-area, pythagorean-theorem','square-area,pythagorean-theorem'],
  ['square-area, pythagorean-theorem','square-area\npythagorean-theorem'],
  ['## square-area |','## pythagorean-theorem |'],
  ['# Theory Library\n## pythagorean','# Theory Library\n# Theory Library\n## pythagorean'],
  ['### Body\nПрямой','### Body\n### Body\nПрямой'],
  ['### Body\nПрямой','### Question\nПрямой'],
  ['## square-area |','## Bad_id |'],
  ['### Theory\npythagorean-theorem','### Theory\n'+Array.from({length:9},(_,i)=>'ref-'+i).join(', ')]
 ]) assert.throws(()=>parse(change(a,b)),/Строка/);
 assert.throws(()=>parse(source.slice(0,source.indexOf('# Theory Library'))),/Theory Library/);
 assert.throws(()=>parse(source+'# late-topic | Late\n'),/статья/);
});

test('article geometry and placement are local, complete and validated before rendering',()=>{
 for(const [a,b] of [
  ['![figure:squares]','![figure:missing]'],
  ['![figure:dissection]','![figure:squares]'],
  ['![figure:squares]',''],
  ['![figure:squares]','text ![figure:squares]'],
  ['"id":"squares","description"','"id":"squares","target":"theory","description"'],
  ['"id":"squares","description"','"id":"squares","id":"squares","description"'],
  ['[96,64]','[101,64]'],
  ['"text":"a²"','"text":"'+ 'x'.repeat(25)+'"'],
  ['"id":"c-name","type":"label"','"id":"c-name","type":"label","strokeWidth":2.5']
 ]) assert.throws(()=>parse(change(a,b)),/статья pythagorean-theorem/);
 const diagram={id:'bad',target:'theory',description:'Описание.',shapes:[{id:'p',type:'point',at:[1,1]}]};
 assert.throws(()=>parse(change('### Figures\n[]','### Figures\n'+JSON.stringify([diagram]))),/карточка hypotenuse/);
});

test('Markdown supports composition and literal code without evaluating imported content',()=>{
 const body='#### Вход\n\n**Смысл** и *пример* с $x^2$.\n\n- один\n- два\n\n1. первый\n2. второй\n\n> Цитата\n> продолжение\n\n| A | B |\n| --- | --- |\n| `x` | $y$ |\n\n~~~text\n### Figures\n![figure:missing]\n$bad\n~~~\n\n<script src="https://invalid.example/a.js">text</script>\n\n`$bad ![figure:missing]`';
 const blocks=theory.parseBody(body,[]);
 assert.deepEqual(blocks.map(b=>b.type),['heading','p','ul','ol','quote','table','pre','p','p']);
 assert.equal(blocks.at(-1).children[0].type,'code');
 assert.match(blocks.at(-2).children[0].text,/<script/);
 assert.equal(blocks[6].text,'### Figures\n![figure:missing]\n$bad');
});

test('malformed Markdown and resource limits fail deterministically',()=>{
 for(const body of ['','x'.repeat(12001),'```js\nx','`x','$$x','$x',' $x$','####', '# hidden','### Figures','---','![figure:bad]', 'text\n![figure:bad]', '| A | B |\n| --- |\n| x | y |','| A |\n| --- |\n| x | y |','- item\n  - nested','1. first\n3. third','> > nested',String.raw`$\unknown{x}$`]) assert.throws(()=>theory.parseBody(body,[]),undefined,body);
 assert.throws(()=>theory.parseBody('Paragraph.',['missing']),/missing/);
 assert.doesNotThrow(()=>theory.parseBody('```\n![figure:ignored]\n```',[]));
 assert.doesNotThrow(()=>theory.parseBody('Price: \\$8; $x$.',[]));
});

test('figure markers inside single/multiline math reject before bank acceptance; code remains literal',()=>{
 for(const body of ['$![figure:ghost]$','$$\n![figure:ghost]\n$$']) {
  assert.throws(()=>theory.parseBody(body,[]),/вставка рисунка/);
  const start=source.indexOf('### Body\n')+9,end=source.indexOf(']\n## square-area',start)+1;
  assert.throws(()=>parse(source.slice(0,start)+body+'\n### Figures\n[]'+source.slice(end)),/статья pythagorean-theorem/);
 }
 assert.doesNotThrow(()=>theory.parseBody('`$$ ![figure:ghost] $$`',[]));
 assert.doesNotThrow(()=>theory.parseBody('```\n$$\n![figure:ghost]\n$$\n```',[]));
});

test('code/math are opaque to emphasis and display-block detection (independent review regressions)',()=>{
 assert.deepEqual(theory.parseBody('`$$`\n#### Heading',[]).map(b=>b.type),['p','heading']);
 assert.deepEqual(theory.parseBody('`$$`\n```text\nhello\n```',[]).map(b=>b.type),['p','pre']);
 const emphasis=theory.parseBody('**`a**b`**',[])[0].children;
 assert.equal(emphasis[0].type,'strong');assert.deepEqual(emphasis[0].children,[{type:'code',text:'a**b'}]);
 const nested=theory.parseBody('*outer **inner** tail*',[])[0].children;
 assert.equal(nested[0].type,'em');assert.equal(nested[0].children[1].type,'strong');
 assert.equal(theory.parseBody('*a **b *c **d *e',[])[0].children.map(n=>n.text).join(''),'*a **b *c **d *e');
 assert.equal(theory.parseBody('***bold italic***',[])[0].children[0].text,'***bold italic***');
 assert.equal(theory.parseBody('**$a*b$**',[])[0].children[0].children[0].type,'math');
 const table=String.raw`| $a\vert b$ |`+'\n| --- |';assert.equal(theory.parseBody(table,[])[0].type,'table');
 assert.throws(()=>require('../src/math.js').splitContent(String.raw`$a\vert b$`,'adaptive-cards-v5'));
 for(const body of ['`$$`\n#### Heading','`$$`\n```text\nhello\n```','**`a**b`**','*outer **inner** tail*',table]) {
  const s=source.indexOf('### Body\n')+9,e=source.indexOf('### Figures\n[',s);
  const figs=source.indexOf(']\n## square-area',e)+1;
  const replacement=source.slice(0,s)+body+'\n### Figures\n[]'+source.slice(figs);
  assert.doesNotThrow(()=>parse(replacement));
 }
});

test('a last-article failure cannot mutate an existing session or its recorded independence',()=>{
 const deck=parse(source),run=new core.Session(deck,{topicIds:['triangles'],length:2,mode:'learning'},()=>.2);
 run.answer(null);const before=JSON.stringify({records:run.records,states:run.states,current:run.current});
 assert.throws(()=>parse(change('### Figures\n[]\n','### Figures\nnot-json\n')));
 assert.equal(JSON.stringify({records:run.records,states:run.states,current:run.current}),before);
 // Reading article data never participates in adaptation or help tracking.
 for(const article of deck.theoryLibrary) theory.parseBody(article.body,article.illustrations.map(f=>f.id));
 assert.equal(JSON.stringify({records:run.records,states:run.states,current:run.current}),before);
});

test('geometry retains v5 data and LLM retains the corrected TASK_016 baseline and article links',()=>{
 // Snapshot includes metadata (except format), topics and cards except Theory/refs.
 // Geometry was independently extracted from Git 5ad6c768835921822b08db082ec4af347f0e34ab.
 // TASK_004 deliberately reauthors symmetry; its current composition is checked in catalog.test.cjs.
 // TASK_012 intentionally retypesets quantum prose; its keys/structure/figures are frozen in task012.test.cjs.
 // TASK_016 corrects the reviewed LLM content while preserving all 126 card IDs,
 // answer keys, levels, skills, topic memberships and article reference order.
 const expected={geometry:'0bb7f4639b3941f9aaaf4a6a8d396f63871d2c33cf106e76e1de9249e6c36c22','llm-agents':'d4d6ca3ee8631cbe8f24e5fe7e7a7fea85de6bf7d9f7550dab06e7b418c0da2d'};
 for(const [name,hash]of Object.entries(expected)) {
  const deck=parse(fs.readFileSync(require('node:path').join(__dirname,'../app/tests/'+name+'-ru.md'),'utf8'));
  const {format,...meta}=deck.metadata;
  const cards=deck.cards.map(({theory,theoryRefs,...frozen})=>frozen);
  assert.equal(require('node:crypto').createHash('sha256').update(JSON.stringify({meta,topics:deck.topics,cards})).digest('hex'),hash,name);
  const used=new Set(deck.cards.flatMap(card=>card.theoryRefs));
  assert.equal(used.size,deck.theoryLibrary.length,name);
  assert.ok(deck.theoryLibrary.every(article=>used.has(article.id)));
 }
 assert.throws(()=>parse(fs.readFileSync(require('node:path').join(__dirname,'fixtures/legacy-v5.md'),'utf8')),/только adaptive-cards-v6/);
});
