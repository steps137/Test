/** Public import/render contracts for literal code and derived catalog subtopic counts. */
'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const core=require('../src/core.js'),theory=require('../src/theory.js');
const fixture=require('./fixture-v6.cjs').practice();
const field=(source,name,next,value)=>source.replace(new RegExp('### '+name+'\\n[\\s\\S]*?(?=\\n### '+next+')'),'### '+name+'\n'+value);

test('card code protects dollars, indentation, HTML and structural markers from parsing',()=>{
 const snippet='print("$HOME")\n    <script>throw 1</script>\n### Options\na | literal\n---';
 const question='До кода.\n\n```py\n'+snippet+'\n```\n\nПосле: $2+2$. Inline `echo $HOME`.';
 const source=field(fixture,'Question','Options',question),deck=core.parseDocument(source);
 assert.equal(deck.cards[0].question,question);
 const parts=theory.parseContent(deck.cards[0].question);
 assert.deepEqual(parts.find(p=>p.type==='pre'),{type:'pre',text:snippet,language:'py'});
 assert.equal(parts.find(p=>p.type==='code').text,'echo $HOME');
 assert.ok(parts.some(p=>p.type==='text'&&p.text.includes('$2+2$')));
 assert.equal(core.parseDocument(source.replace(/\n/g,'\r\n')).cards[0].question,question);
});

test('multiline options and reviews keep record-like code literal and IDs stable',()=>{
 let source=field(fixture,'Answer','Hint','a');
 source=field(source,'Options','Answer','a |\n\n```bash\nprintf "$HOME"\nb | not-an-option\n### Answer\n```\n\nb | Обычный `echo`');
 source=field(source,'Errors','Figures','b | Разбор.\n\n~~~sh\necho $HOME\na | not-a-review\n~~~');
 const card=core.parseDocument(source).cards[0];
 assert.deepEqual(card.options.map(o=>o.id),['a','b']);assert.equal(card.answer,'a');
 assert.equal(theory.parseContent(card.options[0].text)[0].text,'printf "$HOME"\nb | not-an-option\n### Answer');
 assert.match(theory.parseContent(card.errors[0].text).find(p=>p.type==='pre').text,/a \| not-a-review/);
});

test('broken code and formulas reject an entire candidate while a prior session remains usable',()=>{
 const session=new core.Session(core.parseDocument(fixture),{topicIds:['triangles'],perTopic:1,mode:'learning'});
 const before=session.current;
 for(const content of ['```py\nprint(2+2)','`missing','~~~sh\necho x\n```','Текст $unclosed'])assert.throws(()=>core.parseDocument(field(fixture,'Question','Options',content)));
 assert.equal(session.current,before);assert.equal(session.records.length,0);
 assert.throws(()=>core.parseDocument(field(fixture,'Options','Answer','a | `unterminated\nb | text')));
});

test('inline delimiters can contain backticks and ordinary math escapes remain compatible',()=>{
 assert.deepEqual(theory.parseContent('Run ``echo `date` $HOME``; cost: \\$5.'),[{type:'text',text:'Run '},{type:'code',text:'echo `date` $HOME'},{type:'text',text:'; cost: \\$5.'}]);
 assert.equal(theory.parseBody('``` c++\nint x = 2;\n```   ',[])[0].language,'c++');
 assert.equal(theory.bodyEnd(['```py','### Figures','```   ','### Figures'],0),3);
 const formula='$\\text{`x`}$';
 assert.deepEqual(theory.parseContent(formula),[{type:'text',text:formula}]);
 assert.equal(core.parseDocument(field(fixture,'Question','Options',formula)).cards[0].question,formula);
});

test('malformed fences and indented structural lines reject outside literal code',()=>{
 let base=field(fixture,'Answer','Hint','a');
 base=field(base,'Errors','Figures','b | Review');
 base=field(base,'Options','Answer','a | text\nb | other');
 assert.doesNotThrow(()=>core.parseDocument(base));
 for(const [name,next] of [['Question','Options'],['Hint','Theory'],['Explanation','Errors'],['Options','Answer'],['Errors','Figures']]){
  for(const bad of ['~~~bash extra\necho hello','```py extra\nprint(1)','   ~~~sh\necho x']){
   const value=name==='Options'?'a | '+bad+'\nb | other':name==='Errors'?'b | '+bad:bad;
   assert.throws(()=>core.parseDocument(field(base,name,next,value)));
  }
 }
 const source=field(base,'Options','Answer','a | text\n  ### Hint\nb | other');
 assert.throws(()=>core.parseDocument(source));
 const valid=source.replace('text\n  ### Hint','text\n\n~~~text\n  ### Hint\n~~~');
 assert.match(core.parseDocument(valid).cards[0].options[0].text,/  ### Hint/);
});

test('code renderer emits literal fixed DOM nodes and matching language metadata without execution',()=>{
 class Element{constructor(tag){this.tagName=tag;this.children=[];this.dataset={};this.classList={add(){}};this.ownerDocument=doc;}append(...nodes){this.children.push(...nodes);}replaceChildren(){this.children=[];}}
 const doc={createElement:tag=>new Element(tag),createTextNode:text=>({textContent:text})};
 const context={FlashcardsTheory:theory,FlashcardsMath:{renderContent(node,text){node.textContent=text;}}};vm.createContext(context);
 vm.runInContext(fs.readFileSync(require.resolve('../src/theory-renderer.js'),'utf8'),context);
 const container=new Element('div');
 context.FlashcardsTheoryRenderer.renderContent(container,'```py\n<script>globalThis.executed=true</script>\n    $HOME\n```');
 const pre=container.children[0],code=pre.children[0];
 assert.equal(pre.tagName,'pre');assert.equal(pre.tabIndex,0);assert.equal(code.tagName,'code');assert.equal(code.dataset.language,'py');
 assert.equal(code.textContent,'<script>globalThis.executed=true</script>\n    $HOME');assert.equal(context.executed,undefined);
});

test('every catalog subtopic count is derived from parsed source and shared by language variants',()=>{
 const {buildCatalog}=require('../scripts/build.cjs');
 const catalog=buildCatalog(JSON.parse(fs.readFileSync(require.resolve('../config/catalog.json'),'utf8')));
 for(const item of catalog)for(const variant of Object.values(item.variants)){
  const expected=core.parseDocument(variant.source).topics.length;
  assert.equal(item.topicCount,expected);assert.equal(variant.topicCount,expected);
 }
 assert.equal(catalog.find(x=>x.id==='linux-expert').topicCount,6);
});
