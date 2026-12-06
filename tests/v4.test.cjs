/** V4 import/vector boundary tests; fixtures are independent of authored banks and browser QA. */
'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const core=require('../src/core.js');
const vector=require('../src/vector.js');
const renderer=require('../src/vector-renderer.js');
const context={optionIds:['a','b'],wrongIds:['b'],hasHint:true};
const baseDiagram={id:'drawing',target:'question',description:'Треугольник с вершинами A, B, C.',caption:'Данные задачи.',shapes:[{id:'triangle',type:'polygon',points:[[20,20],[80,20],[50,70]],fill:'soft'},{id:'name',type:'label',at:[50,82],text:'C'}]};

/** Build a single self-contained v4 card.
 * @param {Array<object>} diagrams - Raw input diagrams.
 * @returns {string} Complete import source.
 */
function document(diagrams=[]) {
 return '---\ntitle: Тест\nformat: adaptive-cards-v4\n---\n# topic | Тема\n## card | 5\n### Вопрос\nЧто изображено?\n### Варианты\na | Треугольник\nb | Круг\n### Ответ\na\n### Подсказка\nПосчитайте стороны.\n### Теория\nТреугольник имеет три стороны.\n### Объяснение\nУ фигуры три стороны, это треугольник.\n### Ошибки\nb | Круг не имеет сторон.\n### Иллюстрации\n'+JSON.stringify(diagrams)+'\n';
}
function validate(shapes) {return vector.validateIllustrations([{...baseDiagram,shapes}],context)[0].shapes;}

test('v4 imports separate theory, empty illustrations, all targets and v4-only absent hint',()=>{
 const card=core.parseDocument(document()).cards[0];
 assert.equal(card.skill,null);
 assert.equal(card.theory,'Треугольник имеет три стороны.');assert.deepEqual(card.illustrations,[]);
 const diagrams=['question','option:a','option:b','hint','theory','explanation','error:b'].map((target,index)=>({...baseDiagram,id:'drawing-'+index,target}));
 assert.equal(core.parseDocument(document(diagrams)).cards[0].illustrations.length,7);
 const absent=core.parseDocument(document().replace('Посчитайте стороны.','—')).cards[0];assert.equal(absent.hint,null);
 assert.throws(()=>core.parseDocument(document([{...baseDiagram,target:'hint'}]).replace('Посчитайте стороны.','—')),/цель/);
 const v3=document().replace('adaptive-cards-v4','adaptive-cards-v3').replace(/### Теория\n.*\n/,'').replace(/### Иллюстрации\n\[\]\n/,'').replace('Посчитайте стороны.','—');
 const old=core.parseDocument(v3).cards[0];assert.equal(old.hint,'—');assert.equal(old.theory,null);assert.deepEqual(old.illustrations,[]);
 const v2=v3.replace('adaptive-cards-v3','adaptive-cards-v2').replace('## card | 5','## card | 3').replace('### Подсказка\n—\n','');
 assert.equal(core.parseDocument(v2).cards[0].hint,null);
 assert.throws(()=>core.parseDocument(v2.replace('## card | 3','## card | 4')));
});

test('v4 requires theory/illustrations and validates formulas before returning a deck',()=>{
 for(const source of [document().replace(/### Теория\n.*\n/,''),document().replace('Треугольник имеет три стороны.',' '),document().replace(/### Иллюстрации\n\[\]\n/,''),document().replace('Треугольник имеет три стороны.','$\\bad{x}$'),document().replace('### Теория','Теория:')]) assert.throws(()=>core.parseDocument(source),/Строка/);
 const before=core.parseDocument(document()),snapshot=JSON.stringify(before);
 assert.throws(()=>core.parseDocument(document().replace('[]','[{"bad":true}]')));assert.equal(JSON.stringify(before),snapshot);
});

test('linkage uses stable IDs and rejects unknown/correct-error/duplicate targets and IDs',()=>{
 for(const target of ['option:c','error:a','error:c','question:x','Hint'])assert.throws(()=>core.parseDocument(document([{...baseDiagram,target}])));
 assert.throws(()=>core.parseDocument(document([baseDiagram,{...baseDiagram,id:'other'}])));
 assert.throws(()=>core.parseDocument(document([baseDiagram,{...baseDiagram,target:'theory'}])));
 const card=core.parseDocument(document([{...baseDiagram,target:'option:b'}])).cards[0];
 assert.equal(card.illustrations[0].target,'option:b');assert.equal(core.shuffle(card.options,()=>0)[0].id,'b');
});

test('strict JSON rejects duplicate keys including escaped names, fences and deep nesting',()=>{
 const json=JSON.stringify([baseDiagram]);
 for(const source of [json.replace('"id":"drawing"','"id":"drawing","id":"other"'),json.replace('"id":"drawing"','"id":"drawing","\\u0069d":"other"'),'```json\n'+json+'\n```','['.repeat(13)+'0'+']'.repeat(13)])assert.throws(()=>vector.parseIllustrations(source,context));
 const literal=[{...baseDiagram,caption:'Ключ "id": не является JSON-ключом.'}];
 assert.equal(vector.parseIllustrations(JSON.stringify(literal),context)[0].caption,literal[0].caption);
});

test('unknown executable attributes, HTML/URLs-as-properties and resource excess are rejected',()=>{
 for(const shape of [{id:'x',type:'image',href:'https://example.com/x.svg'},{id:'x',type:'point',at:[50,50],onclick:'run()'},{id:'x',type:'label',at:[50,50],text:'<script>x</script>'},{id:'x',type:'label',at:[50,50],text:'A'.repeat(33)},{id:'x',type:'line',from:[1,2],to:[3,4],color:'url(x)'},{id:'x',type:'point',at:[NaN,50]}]) assert.throws(()=>validate([shape]));
 assert.throws(()=>vector.validateIllustrations([{...baseDiagram,href:'x'}],context));
 assert.throws(()=>validate(Array.from({length:81},(_,i)=>({id:'p-'+i,type:'point',at:[50,50]}))));
 assert.throws(()=>validate([{id:'line',type:'polyline',points:Array.from({length:121},()=>[1,1])}]));
 assert.equal(vector.validateIllustrations([{...baseDiagram,caption:'W'.repeat(60)}],context)[0].caption.length,60);
 assert.throws(()=>vector.validateIllustrations([{...baseDiagram,caption:'W'.repeat(61)}],context));
});

test('geometry validates numbers, endpoints, circles, arcs, axes and labels',()=>{
 const valid=[{id:'p',type:'point',at:[0,100]},{id:'l',type:'line',from:[0,0],to:[100,100]},{id:'a',type:'arrow',from:[20,10],to:[50,60]},{id:'c',type:'circle',center:[50,50],radius:50},{id:'arc',type:'arc',center:[50,50],radius:20,start:20,end:320},{id:'axes',type:'axes',origin:[50,50],x:[10,90],y:[10,90]},{id:'graph',type:'polyline',points:[[10,20],[40,80],[80,30]]}];
 assert.equal(validate(valid).length,7);
 for(const shape of [{id:'p',type:'point',at:[101,10]},{id:'p',type:'point',at:[-1e-10,10]},{id:'c',type:'circle',center:[10,50],radius:20},{id:'a',type:'arc',center:[50,50],radius:10,start:90,end:0},{id:'l',type:'line',from:[1,1],to:[1,1]},{id:'t',type:'label',at:[0,50],text:'A'},{id:'a',type:'axes',origin:[0,0],x:[0,50],y:[0,50]}]) assert.throws(()=>validate([shape]));
});

test('reflection and rotation construct exact geometry without mutating source data',()=>{
 const shapes=[{id:'p',type:'polygon',points:[[20,20],[40,20],[30,40]]},{id:'mirror',type:'reflect',source:'p',axis:[[50,0],[50,100]]},{id:'turn',type:'rotate',source:'p',center:[50,50],angle:90}];
 const snapshot=JSON.stringify(shapes),normalized=validate(shapes);
 assert.deepEqual(normalized[1].points,[[80,20],[60,20],[70,40]]);
 assert.ok(Math.abs(normalized[2].points[0][0]-80)<1e-8);assert.ok(Math.abs(normalized[2].points[0][1]-20)<1e-8);
 assert.equal(JSON.stringify(shapes),snapshot);assert.notEqual(normalized[0].points,shapes[0].points);
 for(const extra of [{id:'r',type:'rotate',source:'missing',center:[50,50],angle:90},{id:'r',type:'rotate',source:'p',center:[0,0],angle:180},{id:'r',type:'reflect',source:'p',axis:[[1,1],[1,1]]},{id:'r',type:'rotate',source:'p',center:[50,50],angle:'90'},{id:'r',type:'rotate',source:'p',center:[50,50],angle:90,code:'run()'}]) assert.throws(()=>validate([shapes[0],extra]));
});

test('reflected arcs preserve positive sweep and normalized circles remain in bounds',()=>{
 const output=validate([{id:'a',type:'arc',center:[40,50],radius:10,start:0,end:90},{id:'r',type:'reflect',source:'a',axis:[[50,0],[50,100]]}]);
 assert.deepEqual(output[1].center,[60,50]);assert.equal(output[1].start,90);assert.equal(output[1].end,180);
});

test('renderer creates only fixed SVG tags and literal accessible text; labels stay CSS sized',()=>{
 const documentMock={createElement:tag=>element(tag),createElementNS:(ns,tag)=>element(tag,ns)};
 function element(tag,namespace) {return {tag,namespace,ownerDocument:documentMock,children:[],attributes:{},style:{},append(...nodes){this.children.push(...nodes);},setAttribute(key,value){this.attributes[key]=value;}};}
 const container=element('div'),diagram=vector.validateIllustrations([baseDiagram],context)[0];
 const figure=renderer.renderDiagram(container,diagram),plot=figure.children[0],svg=plot.children[0],label=plot.children[1];
 assert.equal(container.children[0],figure);assert.equal(figure.attributes['aria-label'],diagram.description);
 assert.equal(svg.namespace,'http://www.w3.org/2000/svg');assert.equal(svg.children[0].tag,'polygon');
 assert.equal(label.textContent,'C');assert.match(label.style.cssText,/14px/);assert.equal(figure.children.length,1);
 assert.match(figure.style.cssText,/margin:6px auto/);assert.equal(svg.children[0].attributes['stroke-width'],'1.5');
 assert.equal(svg.attributes.viewBox,'10 8 80 82');
 assert.ok(!JSON.stringify(figure.attributes).includes('onclick'));
});

test('bounded strokeWidth defaults, rejects unsafe values and survives constructions without mutation',()=>{
 const shape={id:'line',type:'line',from:[20,20],to:[40,40]};
 assert.equal(validate([shape])[0].strokeWidth,1.5);
 for(const strokeWidth of [1,1.5,2.5]) {
  const input=[{...shape,strokeWidth},{id:'mirror',type:'reflect',source:'line',axis:[[50,0],[50,100]]},{id:'turn',type:'rotate',source:'mirror',center:[50,50],angle:90}];
  const snapshot=JSON.stringify(input),output=validate(input);
  assert.deepEqual(output.map(item=>item.strokeWidth),[strokeWidth,strokeWidth,strokeWidth]);
  assert.equal(JSON.stringify(input),snapshot);
 }
 for(const strokeWidth of [null,'1',true,0,-1,1.2,2,3,NaN,Infinity,{},'url(x)','1;fill:red']) assert.throws(()=>validate([{...shape,strokeWidth}]),/strokeWidth/);
 assert.throws(()=>validate([shape,{id:'r',type:'rotate',source:'line',center:[50,50],angle:90,strokeWidth:1}]),/поля/);
 const prior=core.parseDocument(document()),session=new core.Session(prior,{topicIds:['topic'],length:1,mode:'learning'},()=>0);
 session.answer('a');const snapshot=JSON.stringify(session);
 assert.throws(()=>core.parseDocument(document([{...baseDiagram,shapes:[{...shape,strokeWidth:'2.5'}]}])),/strokeWidth/);
 assert.equal(JSON.stringify(session),snapshot);
});

test('renderer crops a short line and partial arc to occupied geometry, applies selected widths',()=>{
 const doc={createElement:tag=>el(tag),createElementNS:(ns,tag)=>el(tag)};
 function el(tag){return {tag,ownerDocument:doc,children:[],attributes:{},style:{},append(...nodes){this.children.push(...nodes);},setAttribute(key,value){this.attributes[key]=String(value);}};}
 const shapes=[{id:'line',type:'line',from:[40,50],to:[60,50],strokeWidth:1},{id:'arc',type:'arc',center:[50,50],radius:10,start:0,end:90,strokeWidth:2.5}];
 const figure=renderer.renderDiagram(el('div'),{...baseDiagram,shapes:validate(shapes)}),plot=figure.children[0],svg=plot.children[0];
 assert.equal(svg.attributes.viewBox,'30 30 40 30');
 assert.deepEqual(svg.children.map(item=>item.attributes['stroke-width']),['1','2.5']);
 assert.ok(plot.style.cssText.includes('aspect-ratio:40/30'));
});

test('semantic colors and fills survive transformations; arbitrary CSS and style overrides are rejected',()=>{
 for(const color of ['red','blue'])for(const fill of ['none','soft','red','blue']) {
  const input=[{id:'c',type:'circle',center:[30,60],radius:8,color,fill,strokeWidth:2.5},{id:'r',type:'reflect',source:'c',axis:[[50,0],[50,100]]},{id:'t',type:'rotate',source:'r',center:[50,50],angle:90}];
  const snapshot=JSON.stringify(input),output=validate(input);
  assert.deepEqual(output.map(s=>[s.color,s.fill,s.strokeWidth]),Array.from({length:3},()=>[color,fill,2.5]));
  assert.equal(JSON.stringify(input),snapshot);
 }
 for(const value of ['#ff0000','rgb(0,0,255)','url(x)','var(--ink)','RED',null,3])for(const field of ['color','fill']) {
  assert.throws(()=>validate([{id:'c',type:'circle',center:[50,50],radius:8,[field]:value}]));
 }
 assert.throws(()=>validate([{id:'c',type:'circle',center:[30,60],radius:8,fill:'red'},{id:'r',type:'reflect',source:'c',axis:[[50,0],[50,100]],fill:'blue'}]));
 const doc={createElement:tag=>el(tag),createElementNS:(ns,tag)=>el(tag)};
 function el(tag){return {tag,ownerDocument:doc,children:[],attributes:{},style:{},append(...nodes){this.children.push(...nodes);},setAttribute(key,value){this.attributes[key]=String(value);}};}
 const drawing={...baseDiagram,shapes:validate([{id:'c',type:'circle',center:[50,50],radius:8,color:'blue',fill:'red'},{id:'label',type:'label',at:[50,70],text:'К',color:'red'}])};
 const plot=renderer.renderDiagram(el('div'),drawing).children[0];
 assert.equal(plot.children[0].children[0].attributes.stroke,'var(--vector-blue, #225cce)');
 assert.equal(plot.children[0].children[0].attributes.fill,'var(--vector-red, #c62828)');
 assert.equal(plot.children[1].style.color,'var(--vector-red, #c62828)');
});
