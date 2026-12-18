/** Current deliverable acceptance: exact bank composition and author-format compatibility. */
'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {parseDocument,Session,LessonSession,CardReview}=require('../src/core.js');
const lectureFormat=require('../src/lecture.js');
const root=path.resolve(__dirname,'..');
const files=JSON.parse(fs.readFileSync(path.join(root,'config/catalog.json'),'utf8')).flatMap(entry=>entry.files);
test('the catalog embeds twelve v6 tests with their expected subjects and sizes',()=>{
 assert.deepEqual(files,[
  'app/tests/geometry-ru.md',
  'app/tests/llm-agents-ru.md',
  'app/tests/quantum-mechanics-ru.md',
  'app/tests/symmetry-ru.md',
  'app/tests/symmetry-ua.md',
  'app/tests/linux-expert-ru.md',
  'app/tests/linux-expert-en.md',
  'app/tests/pedagogy-primary-school-ru.md',
  'app/tests/chem-organic-high-ru.md',
  'app/tests/machine-learning-ru.md',
  'app/tests/physics-mechanics-hs-ru.md',
  'app/tests/llm-agents-middle-ru.md',
  'app/tests/time-measures-ua.md',
  'app/tests/ingenuity-ru.md',
  'app/tests/ingenuity-ua.md'
 ]);
 const expected=[
  ['Математика','Геометрия','Средняя школа'],
  ['Компьютер','LLM и Агенты','Эксперт'],
  ['Физика','Квантовая механика','Высшая школа'],
  ['Математика','Симметрия','Начальная школа'],
  ['Компьютер','Работа с Linux','Эксперт'],
  ['Компьютер','Работа с Linux','Эксперт'],
  ['Педагогика','Начальная школа','Эксперт'],
  ['Химия','Органические соединения','Старшая школа'],
  ['Компьютер','Машинное обучение','Эксперт'],
  ['Физика','Механика','Старшая школа'],
  ['Компьютер','LLM и Агенты','Средняя школа'],
  ['Математика','Меры времени','Начальная школа'],
  ['Математика','Сообразительность','Начальная школа'],
  ['Математика','Сообразительность','Начальная школа']
 ];
 files.filter(file=>file!=='app/tests/symmetry-ua.md').forEach((file,i)=>{
  const deck=parseDocument(fs.readFileSync(path.join(root,file),'utf8'));
  assert.equal(deck.metadata.format,'adaptive-cards-v6');
  assert.deepEqual([deck.metadata.subject,deck.metadata.topic,deck.metadata.education_level],expected[i]);
  if(i===1) {
   assert.equal(deck.cards.length,126);
   assert.equal(deck.theoryLibrary.length,26);
   assert.deepEqual(deck.topics.map(topic=>topic.id),['llm','prompts-skills','agent-programming','context-chatbots']);
   assert.deepEqual(deck.topics.map(topic=>topic.count),[28,25,44,29]);
   assert.deepEqual([1,2,3,4,5].map(level=>deck.cards.filter(card=>card.level===level).length),[26,44,35,13,8]);
  }
   else assert.equal(deck.cards.length,[36,null,54,48,66,66,75,86,111,62,60,60,120,120][i]);
  if(i===2) {
   assert.deepEqual(deck.topics.map(topic=>[topic.id,topic.count]),[
    ['quantum-math',13],['quantum-states',14],['quantum-measurements',13],['quantum-dynamics',14]
   ]);
   assert.deepEqual([1,2,3,4,5].map(level=>deck.cards.filter(card=>card.level===level).length),[9,14,14,9,8]);
  }
  if(i===3) {
   const withoutQuestionFigure=deck.cards.filter(card=>!card.illustrations.some(figure=>figure.target==='question'));
   assert.deepEqual(withoutQuestionFigure.map(card=>card.id),['sym-cut-hole']);
   for(const topic of deck.topics) assert.deepEqual([...new Set(deck.cards.filter(card=>card.topicId===topic.id).map(card=>card.level))].sort(),[1,2,3,4,5]);
  }
  if(i===6) {
   assert.equal(deck.topics.length,5);
   assert.equal(deck.theoryLibrary.length,24);
   for(const topic of deck.topics) assert.deepEqual([1,2,3,4,5].map(level=>deck.cards.filter(card=>card.topicId===topic.id && card.level===level).length),[3,3,3,3,3]);
  }
  if(i===7) {
   assert.deepEqual(deck.topics.map(topic=>topic.id),['structure','hydrocarbons','oxygen','nitrogen-bio','links']);
   assert.deepEqual(deck.topics.map(topic=>topic.count),[16,17,18,17,18]);
   assert.equal(deck.theoryLibrary.length,24);
   assert.deepEqual([1,2,3,4,5].map(level=>deck.cards.filter(card=>card.level===level).length),[20,22,20,15,9]);
  }
  if(i===8) {
   assert.deepEqual(deck.topics.map(topic=>topic.id),['data','models','training','evaluation','neural']);
   assert.deepEqual(deck.topics.map(topic=>topic.count),[20,22,23,22,24]);
   assert.equal(deck.theoryLibrary.length,36);
   assert.deepEqual([1,2,3,4,5].map(level=>deck.cards.filter(card=>card.level===level).length),[25,34,37,15,0]);
  }
  if(i===9) {
   assert.deepEqual(deck.topics.map(topic=>[topic.id,topic.count]),[
    ['kinematics',16],['dynamics',15],['conservation',16],['statics',15]
   ]);
   assert.equal(deck.theoryLibrary.length,19);
   assert.deepEqual([1,2,3,4,5].map(level=>deck.cards.filter(card=>card.level===level).length),[12,12,12,14,12]);
  }
  if(file==='app/tests/llm-agents-middle-ru.md') {
   assert.equal(deck.topics.length,5);
   assert.equal(deck.theoryLibrary.length,11);
   for(const topic of deck.topics) {
    assert.deepEqual([1,2,3,4,5].map(level=>deck.cards.filter(card=>card.topicId===topic.id && card.level===level).length),[2,3,3,2,2]);
   }
  }
  if(file==='app/tests/time-measures-ua.md') {
   assert.deepEqual(deck.topics.map(topic=>topic.id),['calendar','clock','units','duration']);
   assert.equal(deck.theoryLibrary.length,20);
   for(const topic of deck.topics) {
    assert.deepEqual([1,2,3,4,5].map(level=>deck.cards.filter(card=>card.topicId===topic.id && card.level===level).length),[3,3,3,3,3]);
   }
  }
  if(file.startsWith('app/tests/ingenuity-')) {
   assert.deepEqual(deck.topics.map(topic=>topic.id),[
    'ingenuity','number-reasoning','pattern-reasoning','spatial-reasoning','counting-choices','groups-guarantees'
   ]);
   for(const topic of deck.topics) {
    assert.deepEqual([1,2,3,4,5].map(level=>deck.cards.filter(card=>card.topicId===topic.id && card.level===level).length),[4,4,4,4,4]);
   }
  }
  assert.ok(deck.cards.every(card=>card.skill?.id && card.skill.statement && card.theory===null && card.theoryRefs.length && Array.isArray(card.illustrations)));
  const referenced=new Set(deck.cards.flatMap(card=>card.theoryRefs));
  assert.equal(referenced.size,deck.theoryLibrary.length);
  assert.ok(deck.theoryLibrary.every(article=>referenced.has(article.id)));
  const run=new Session(deck,{topicIds:deck.topics.map(t=>t.id),length:deck.cards.length,mode:'diagnostic'},()=>.37);
  while(!run.done){run.answer(null);run.next();}
  assert.equal(run.summary().total,deck.cards.length);
  assert.equal(new Set(run.records.map(r=>r.card.id)).size,deck.cards.length);
 });
 const llm=parseDocument(fs.readFileSync(path.join(root,files[1]),'utf8'));
 assert.deepEqual(llm.topics.map(t=>t.title),['LLM','Промпты и скилы','Агентное программирование','Контекст и чат-боты']);
});
test('the canonical author instruction has three importable complete v6 examples',()=>{
 const instruction=fs.readFileSync(path.join(root,'docs/lib/CARDS_INSTRUCTION.md'),'utf8').replace(/\r\n?/g,'\n');
 const examples=[...instruction.matchAll(/````markdown\n([\s\S]*?)\n````/g)].filter(([,source])=>source.startsWith('---\n'));
 assert.equal(examples.length,3);
 for(const [,source]of examples){const deck=parseDocument(source);assert.equal(deck.metadata.format,'adaptive-cards-v6');assert.ok(deck.cards.length);assert.ok(deck.theoryLibrary.length);}
 assert.ok(examples.some(([,source])=>parseDocument(source).theoryLibrary.some(article=>article.illustrations.length>1)));
});

/** Exercise real UI event handlers against a minimal DOM; geometry/native input require browser QA.
 * @param {Array<object>} catalog - Embedded catalog records for the test.
 * @param {boolean} responsive - Enable media-query/resize behavior with simulated native reparent blur.
 * @param {Array<string>} browserLanguages - Locale preferences.
 * @param {string} search - Current URL query.
 * @param {object} assets - Optional embedded lecture, standalone lecture, and authoring ZIP fixtures.
 * @returns {object} Controls, sort buttons, events and observed sessions.
 */
function uiHarness(catalog,responsive=false,browserLanguages=['ru'],search='',assets={}) {
 const vm=require('node:vm'),nodes=new Map(),sessions=[],sortButtons=[],renderCalls=[];let tones=0;
 const shell=fs.readFileSync(path.join(root,'src/shell.html'),'utf8');
 let doc;
 class Node {
  constructor(tag='div'){this.tagName=tag;this.children=[];this.attributes={};this.dataset={};this.listeners={};this.hidden=false;this.value='';this.style={};this.className='';this.isConnected=true;this.classList={add:name=>{this.className+=' '+name;},remove:name=>{this.className=this.className.split(' ').filter(item=>item!==name).join(' ');}};}
  append(...nodes){for(const node of nodes){this.children.push(node);node.parentElement=this;}}
  prepend(node){const parent=node.parentElement;if(parent)parent.children.splice(parent.children.indexOf(node),1);if(node.contains(doc.activeElement))doc.activeElement=null;this.children.unshift(node);node.parentElement=this;}
  replaceChildren(...nodes){this.children=[];this.append(...nodes);}
  hasAttribute(key){return Object.hasOwn(this.attributes,key);}
  removeAttribute(key){delete this.attributes[key];}
  setAttribute(key,value){this.attributes[key]=String(value);}
  toggleAttribute(key,force){if(force)this.setAttribute(key,'');else this.removeAttribute(key);}
  addEventListener(type,handler){(this.listeners[type]??=[]).push(handler);}
  removeEventListener(type,handler){this.listeners[type]=(this.listeners[type]||[]).filter(item=>item!==handler);}
  dispatch(type,extra={}){const event={key:'',detail:1,preventDefault(){},...extra};for(const handler of [...(this.listeners[type]||[])])handler(event);}
  focus(){doc.activeElement=this;}
  scrollIntoView(options){this.lastScroll=options;}
  closest(){return null;}
  contains(node){return this===node || this.children.some(child=>child.contains?.(node));}
  get options(){return this.children;}
  get valueAsNumber(){return Number(this.value);}
  querySelector(selector){return this.children.find(node=>selector==='.'+node.className || selector==='[aria-current]' && node.hasAttribute('aria-current'))||null;}
  requestSubmit(button){if(!button.disabled)this.dispatch('submit');}
  showModal(){this.open=true;}
  close(){this.open=false;this.dispatch('close');}
 }
 for(const [tag,kind,id] of shell.matchAll(/<([a-z0-9]+)\b[^>]*\bid="([^"]+)"[^>]*>/g)){
  const node=new Node(kind);node.id=id;node.hidden=/\shidden(?=[\s>])/.test(tag);
  if(kind==='details')node.open=/\sopen(?=[\s>])/.test(tag);
  const i18n=tag.match(/\bdata-i18n="([^"]+)"/);if(i18n)node.dataset.i18n=i18n[1];
  nodes.set(id,node);
 }
 nodes.get('lecture').querySelectorAll=()=>[...nodes.values()].filter(node=>node.id?.startsWith('lecture-'));
 nodes.get('question-grid').append(nodes.get('question-panel'));nodes.get('question-panel').append(nodes.get('question-text'));
 for(const key of ['subject','topic','education_level','languages','lectureTopicCount','topicCount','count','level-1','level-2','level-3','level-4','level-5']){
  const th=new Node('th'),button=new Node('button'),arrow=new Node('span');button.dataset.catalogSort=key;arrow.className='sort-direction';button.append(arrow);th.append(button);sortButtons.push(button);
 }
 const intro=new Node('section');
 const uiLanguage=new Node('select');uiLanguage.dataset.uiLanguage='';nodes.set('ui-language',uiLanguage);
 doc={documentElement:new Node('html'),activeElement:null,getElementById:id=>nodes.get(id),createElement:tag=>new Node(tag),createTextNode:text=>Object.assign(new Node('#text'),{textContent:text}),addEventListener(){},
  querySelectorAll(selector){
   const all=[...new Set([...nodes.values(),...sortButtons].flatMap(function visit(node){return [node,...node.children.flatMap(visit)];}))];
   if(selector==='*')return all;
   if(selector==='[data-message]')return all.filter(node=>node.dataset.message);
   if(selector==='[data-i18n]')return all.filter(node=>node.dataset.i18n);
   if(selector==='[data-ui-language]')return [uiLanguage];
   if(selector==='dialog')return [...nodes.values()].filter(node=>node.tagName==='dialog');
   if(selector==='[data-catalog-sort]')return sortButtons;
   if(selector==='input[name=topic]:checked')return nodes.get('topics').children.map(label=>label.children[0]).filter(input=>input.checked);
   return [];
  },
  querySelector(selector){if(selector==='.intro')return intro;if(selector==='dialog[open]')return [...nodes.values()].find(node=>node.tagName==='dialog'&&node.open);return null;}
 };
 nodes.get('length').value=2;
 class ObservedSession extends Session{constructor(deck,settings){super(deck,settings,()=>0);sessions.push(this);}}
 let parseCalls=0;
 const events={},blobs=[],revoked=[];let narrow=false;
 const sandbox={document:doc,navigator:{languages:browserLanguages},FlashcardsMessages:require('../src/messages.js'),window:{addEventListener(type,handler){events[type]=handler;}},location:{search},URLSearchParams,TextEncoder,TextDecoder,Intl,Option:class extends Node{constructor(text,value){super('option');this.textContent=text;this.value=value;}},FlashcardsCore:{parseDocument(source){parseCalls++;return parseDocument(source);},Session:ObservedSession,LessonSession,CardReview},FlashcardsMath:{renderContent(node,text,format){renderCalls.push({text,format});node.textContent=text;node.replaceChildren();}},FlashcardsVectorRenderer:{renderDiagram(node,diagram){const figure=new Node('figure');figure.diagram=diagram;node.append(figure);}},FlashcardsTheoryRenderer:{renderContent(node,text){sandbox.FlashcardsMath.renderContent(node,text,'adaptive-cards-v6');},renderArticle(node,article){renderCalls.push({text:article.body.replace(/\n!\[figure:[^\]]+\]/g,''),format:'adaptive-cards-v6'});node.textContent=article.body.replace(/\n!\[figure:[^\]]+\]/g,'');node.replaceChildren();for(const diagram of article.illustrations){const figure=new Node('figure');figure.diagram=diagram;node.append(figure);}}},FlashcardsCatalog:catalog};
 sandbox.AudioContext=class {constructor(){this.state='running';this.currentTime=0;this.destination={};}createOscillator(){tones++;return {frequency:{},connect(){},start(){},stop(){},disconnect(){}};}createGain(){return {gain:{setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},disconnect(){}};}close(){return Promise.resolve();}};
 sandbox.Blob=Blob;sandbox.atob=atob;sandbox.FlashcardsAuthoringZip=assets.zip??'UEsDBAD/gA==';sandbox.URL={createObjectURL(blob){blobs.push(blob);return 'blob:fixture-'+blobs.length;},revokeObjectURL(url){revoked.push(url);}};
 sandbox.FlashcardsLecture=lectureFormat;
 sandbox.FlashcardsLectures=assets.lectures;
 sandbox.FlashcardsStandaloneLecture=assets.standalone;
 sandbox.Audio=class extends Node{load(){} pause(){}};
 sandbox.AbortController=AbortController;
 let lectureTime=0,nextFrame=0;
 const frames=new Map();
 sandbox.performance={now:()=>lectureTime};
 sandbox.requestAnimationFrame=callback=>{const id=++nextFrame;frames.set(id,callback);return id;};
 sandbox.cancelAnimationFrame=id=>frames.delete(id);
 if(responsive)sandbox.matchMedia=()=>({matches:narrow});
 vm.createContext(sandbox);
 vm.runInContext(fs.readFileSync(path.join(root,'src/lecture-player.js'),'utf8'),sandbox);
 vm.runInContext(fs.readFileSync(path.join(root,'src/ui.js'),'utf8'),sandbox);
 return {nodes,sortButtons,sessions,renderCalls,doc,events,blobs,revoked,advanceLecture(ms){
  lectureTime+=ms;
  const pending=[...frames.values()];frames.clear();
  for(const frame of pending)frame(lectureTime);
 },resize(isNarrow){narrow=isNarrow;events.resize();},choose(value){
  const options=nodes.get('options'),target=options.children.find(label=>label.children[0].value===value).children[0];
  target.checked=true;options.dispatch('change',{target});
 },get parseCalls(){return parseCalls;},get tones(){return tones;}};
}
const settle=async()=>{for(let i=0;i<8;i++)await Promise.resolve();};
async function loadFile(nodes,source,name='fixture.md') {
 const bytes=new TextEncoder().encode(source);
 const file=nodes.get('file');
 file.files=[{name,size:bytes.byteLength,arrayBuffer:async()=>bytes.buffer}];
 file.dispatch('change');
 await settle();
}

test('explanation omits the question and results put decimal-point scores after bar diagnostics',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes;
 n.get('catalog-list').children[0].dispatch('click');await settle();
 n.get('length').value=1;n.get('settings').dispatch('submit');
 const active=ui.sessions[0],card=active.current.card;
 ui.choose(card.options.find(option=>option.id!==card.answer).id);
 const callStart=ui.renderCalls.length;n.get('explain').dispatch('click');
 assert.equal(n.has('explanation-question'),false);
 assert.deepEqual(ui.renderCalls.slice(callStart).map(call=>call.text),[
  card.errors.find(item=>item.id===active.records[0].choice).text,card.explanation
 ]);
 n.get('explanation-close').dispatch('click');
 n.get('finish').dispatch('click');n.get('confirm-ok').dispatch('click');await settle();
 for(const group of ['topic-results','level-results']) {
  const metric=n.get(group).children[0];
  assert.equal(metric.children[1].className,'bar');
  assert.equal(metric.children[2].textContent,'Ошибки: 1 · Не знаю: 0 · Средний балл: 0.0');
 }
 const untested=n.get('topic-results').children.find(metric=>metric.children[1]?.textContent==='Средний балл: —');
 assert.ok(untested,'untested topics retain the missing-score marker');
});

test('help opens from its button and the authoring ZIP releases its URL on pagehide',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes,link=n.get('author-skill');
 n.get('help-open').focus();n.get('help-open').dispatch('click');
 assert.equal(n.get('help-dialog').open,true);assert.equal(ui.doc.activeElement,n.get('help-close'));
 link.dispatch('click');const first=link.href;link.dispatch('click');assert.equal(link.href,first);assert.equal(ui.blobs.length,1);
 assert.equal(ui.blobs[0].type,'application/zip');
 assert.deepEqual(Buffer.from(await ui.blobs[0].arrayBuffer()),Buffer.from([0x50,0x4b,0x03,0x04,0x00,0xff,0x80]));
 ui.events.pagehide();assert.deepEqual(ui.revoked,[first]);assert.equal(link.href,'#');
 link.dispatch('click');assert.equal(ui.blobs.length,2);assert.notEqual(link.href,first);ui.events.pagehide();assert.equal(ui.revoked.length,2);
 n.get('help-close').dispatch('click');
 assert.equal(n.get('help-dialog').open,false);assert.equal(ui.doc.activeElement,n.get('help-open'));
});

test('authoring translation examples preserve the catalogue values',()=>{
 const source=language=>parseDocument(fs.readFileSync(path.join(root,'docs/lib/study-unit-creator/examples/minimal-'+language+'.md'),'utf8'));
 const english=source('en'),russian=source('ru');
 for(const key of ['subject','topic','education_level'])assert.equal(english.metadata[key],russian.metadata[key],key);
 assert.notEqual(english.metadata.title,russian.metadata.title);
});

test('review-language group is outside all practice-only hidden fields',()=>{
 const shell=fs.readFileSync(path.join(root,'src/shell.html'),'utf8');
 assert.doesNotMatch(shell,/name="mode"/);
 for(const id of ['practice-quota','practice-difficulty','practice-order']) {
  const block=shell.match(new RegExp('<(fieldset|div|label) id="'+id+'"[\\s\\S]*?</\\1>'))?.[0];assert.ok(block,id);assert.ok(!block.includes('test-language-options'),id);
 }
});

test('initial catalog sorts by subject, topic and education level, preserving exact ties',()=>{
 const [physics,analysis,algebra]=catalogFixtures();
 const initial={...algebra,metadata:{...algebra.metadata,education_level:'Начальная школа',title:'Начальная алгебра'}};
 const equal={...algebra,metadata:{...algebra.metadata,title:'Другой набор по алгебре'}};
 const ui=uiHarness([physics,analysis,algebra,initial,equal]),button=ui.sortButtons[0];
 assert.equal(ui.nodes.get('catalog').open,true);
 assert.equal(ui.nodes.get('catalog-filter-fields').hidden,true);
 assert.equal(ui.nodes.get('catalog-list').children[0].children.length,7);
 assert.equal(ui.sortButtons.filter(sort=>!sort.parentElement.hidden).length,7);
 assert.equal(button.parentElement.attributes['aria-sort'],'ascending');assert.equal(button.children[0].textContent,' ↑');
 const order=()=>ui.nodes.get('catalog-list').children.map(row=>row.attributes['aria-label']);
 const expected=[initial,algebra,equal,analysis,physics].map(item=>item.metadata.title);
 assert.deepEqual(order(),expected);
 ui.nodes.get('filter-subject').value='Математика';ui.nodes.get('filter-subject').dispatch('change');
 assert.deepEqual(order(),expected.slice(0,-1));
});

test('check and check=1 isolate review navigation, materials, absent hint and exit from practice statistics',async()=>{
 for(const query of ['?check','?check=1','?debug=1&check','?debug=1&check=1','?check&chek=0']) {
  const ui=uiHarness(catalogFixtures(),false,['ru'],query),n=ui.nodes;
  if(query.includes('chek')) {
   assert.equal(n.get('query-dialog').open,true);n.get('query-close').dispatch('click');
  }
  await loadFile(n,theoryFixture('—'));
  n.get('length').value=0;n.get('order').value='random';n.get('settings').dispatch('submit');
  assert.equal(ui.sessions.length,0);assert.equal(n.get('test-mode').textContent,'Проверка карточек');
  assert.equal(n.get('previous-card').disabled,true);assert.equal(n.get('next-card').disabled,false);
  assert.equal(n.get('next-question').hidden,true);assert.equal(n.get('unknown').hidden,true);
  assert.ok(n.get('options').children.some(node=>node.className.includes('debug-correct')));
  const first=n.get('footer-card').textContent;n.get('hint').dispatch('click');assert.equal(n.get('hint-dialog').open,true);assert.match(n.get('hint-body').textContent,/не предусмотрена/);n.get('hint-close').dispatch('click');
  for(const id of ['theory','explain']) {n.get(id).dispatch('click');assert.equal(n.get(id==='explain'?'explanation-dialog':'theory-dialog').open,true);n.get(id==='explain'?'explanation-close':'theory-close').dispatch('click');}
  n.get('next-card').dispatch('click');assert.notEqual(n.get('footer-card').textContent,first);assert.equal(n.get('next-card').disabled,true);
  n.get('next-card').dispatch('click');n.get('previous-card').dispatch('click');assert.equal(n.get('footer-card').textContent,first);
  assert.equal(ui.tones,0);assert.equal(ui.sessions.length,0);n.get('finish').dispatch('click');assert.equal(n.get('setup').hidden,false);assert.equal(n.get('results').hidden,true);
 }
});

test('disabled or invalid check flags preserve ordinary practice and invalid parameters are diagnosed',async()=>{
 for(const query of ['','?check=0','?check=true','?check=2','?chek=1','?debug','?check=0&check=1']) {
  const ui=uiHarness(catalogFixtures(),false,['ru'],query),n=ui.nodes;
  const warns=query!=='' && query!=='?check=0';
  assert.equal(Boolean(n.get('query-dialog').open),warns,query);
  if(warns){
   assert.equal(n.get('query-invalid').children[0].children[0].textContent,query.slice(1).split('&')[0]);
   assert.deepEqual(n.get('query-valid').children.map(item=>item.textContent.match(/^\w+/)[0]),['check','debug']);
   n.get('query-close').dispatch('click');assert.equal(n.get('query-dialog').open,false);
  }
  await loadFile(n,theoryFixture('—'));n.get('settings').dispatch('submit');
  assert.equal(ui.sessions.length,1);assert.equal(n.get('next-question').hidden,true);assert.equal(n.get('previous-card').hidden,true);
  assert.ok(!n.get('options').children.some(node=>node.className.includes('debug-correct')));assert.equal(n.get('hint').disabled,true);assert.equal(n.has('hint-unavailable'),false);
  assert.equal(n.get('hint').title,'');assert.equal(n.get('explain').disabled,true);assert.equal(n.get('theory').disabled,true);
 }
});

test('confirmation cross cancels replacement and quota tooltip remains associated and updates with settings',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes;
 n.get('catalog-list').children[0].dispatch('click');await settle();n.get('length').value=1;n.get('settings').dispatch('change');
 assert.match(n.get('length-hint').textContent,/Всего запланировано: 2/);n.get('settings').dispatch('submit');const before=JSON.stringify(ui.sessions[0]);
 await loadFile(n,theoryFixture());assert.equal(n.get('confirm-dialog').open,true);n.get('confirm-close').dispatch('click');await settle();assert.equal(JSON.stringify(ui.sessions[0]),before);assert.equal(n.get('confirm-dialog').open,false);
});

test('the practice difficulty menu updates the planned quota and blocks a bank with no eligible cards',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes;
 const source=require('./fixture-v6.cjs').practice().replace('## triangle-angles | 1','## triangle-angles | 4');
 await loadFile(n,source,'cap-ru.md');
 const maximum=n.get('max-difficulty');
 assert.equal(maximum.value,'5');
 assert.match(n.get('length-hint').textContent,/Вопросов на подтему.*Всего запланировано: 2/);
 maximum.value='1';n.get('settings').dispatch('change');
 assert.equal(n.get('start').disabled,true);
 assert.match(n.get('settings-warning').textContent,/до 1 включительно/);
 n.get('settings').dispatch('submit');assert.equal(ui.sessions.length,0);
 maximum.value='3';n.get('settings').dispatch('change');
 assert.equal(n.get('start').disabled,false);
 assert.match(n.get('length-hint').textContent,/Всего запланировано: 1/);
 n.get('settings').dispatch('submit');
 assert.equal(ui.sessions[0].length,1);
 assert.equal(ui.sessions[0].current.card.level,2);
});

test('UI language changes preserve Session, focus, scrolling and open materials',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes;
 n.get('catalog-list').children[0].dispatch('click');await settle();n.get('length').value=2;n.get('settings').dispatch('submit');
 const active=ui.sessions[0],options=n.get('options').children,firstRadio=options[0].children[0];
 n.get('answer-scroll').scrollTop=67;firstRadio.focus();const before=JSON.stringify(active);
 n.get('ui-language').value='en';n.get('ui-language').dispatch('change');
 assert.equal(n.get('next-question').hidden,true);assert.equal(ui.doc.documentElement.lang,'en');
 assert.equal(ui.sessions.length,1);assert.equal(JSON.stringify(active),before);assert.equal(n.get('options').children,options);
 assert.equal(n.get('answer-scroll').scrollTop,67);assert.equal(ui.doc.activeElement,firstRadio);
 n.get('hint').dispatch('click');assert.equal(n.get('hint-dialog').open,true);const assisted=JSON.stringify(active);
 n.get('ui-language').value='ua';n.get('ui-language').dispatch('change');
 assert.equal(n.get('hint-dialog').open,true);assert.equal(JSON.stringify(active),assisted);assert.equal(ui.doc.documentElement.lang,'uk');
 n.get('hint-close').dispatch('click');ui.choose(active.current.card.answer);const answered=JSON.stringify(active);
 n.get('ui-language').value='ru';n.get('ui-language').dispatch('change');
 assert.equal(n.get('next-question').textContent,'Дальше');assert.equal(JSON.stringify(active),answered);
 assert.equal(ui.tones,2,'one answer plays two tones; changing locale never replays them');
 assert.equal(active.records[0].independent,false);assert.equal(n.get('question-text').lang,'und');
});

test('catalog variant defaults match UI or explicit base; test language changes retain settings and stable topic IDs',async()=>{
 const {buildCatalog}=require('../scripts/build.cjs'),base=catalogFixtures()[0].source;
 const config=[{id:'small',baseLanguage:'en',files:['app/tests/small-en.md','app/tests/small-ua.md']}];
 const catalog=buildCatalog(config,file=>{const source=base.replace('Набор 0',file.endsWith('-en.md')?'English bank':'Український банк');const deck=parseDocument(source);return {source,filename:file.split('/').at(-1),deck,metadata:deck.metadata,count:deck.cards.length,levels:[1,1,1,1,1]};});
 for(const [browser,expected]of [[['uk-UA'],'ua'],[['de-DE'],'en'],[['en-GB'],'en']]) {
  const ui=uiHarness(catalog,false,browser),n=ui.nodes;
  n.get('catalog-list').children[0].dispatch('click');await settle();
  assert.ok(n.get('footer-test').textContent.endsWith('small-'+expected+'.md'));
  assert.equal(n.get('test-language-options').children.length,2);n.get('length').value=3;n.get('order').value='random';
  const topics=n.get('topics').children;topics[0].children[0].checked=false;
  const radio=n.get('test-language-options').children.find(label=>label.children[0].value!==expected).children[0];radio.checked=true;radio.dispatch('change');
  assert.equal(n.get('length').value,3);assert.equal(n.get('order').value,'random');assert.equal(n.get('topics').children[0].children[0].checked,false);
  const source=n.get('footer-test').textContent.split(': ').at(-1);n.get('ui-language').value='ru';n.get('ui-language').dispatch('change');assert.equal(n.get('footer-test').textContent.split(': ').at(-1),source);
 }
});

test('import errors are structured and re-localize without replacing a prior session',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes;n.get('catalog-list').children[0].dispatch('click');await settle();n.get('settings').dispatch('submit');const before=JSON.stringify(ui.sessions[0]);
 await loadFile(n,'invalid');
 n.get('ui-language').value='en';n.get('ui-language').dispatch('change');assert.match(n.get('import-error').textContent,/Could not load.*Line 1: expected/);assert.equal(JSON.stringify(ui.sessions[0]),before);
 n.get('ui-language').value='ua';n.get('ui-language').dispatch('change');assert.match(n.get('import-error').textContent,/Не вдалося.*Рядок 1/);
});
test('unstructured file failures with numeric DOMException codes are localized and preserve the active session',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes;n.get('catalog-list').children[0].dispatch('click');await settle();n.get('settings').dispatch('submit');const before=JSON.stringify(ui.sessions[0]);
 n.get('file').files=[{name:'unreadable-ru.md',size:10,arrayBuffer:()=>Promise.reject(Object.assign(new Error('private read error'),{code:8}))}];n.get('file').dispatch('change');await settle();
 assert.equal(n.get('import-error').hidden,false);assert.match(n.get('import-error').textContent,/Не удалось прочитать или проверить файл/);
 n.get('ui-language').value='en';n.get('ui-language').dispatch('change');assert.match(n.get('import-error').textContent,/The file could not be read or validated/);
 assert.equal(JSON.stringify(ui.sessions[0]),before);
});
test('catalog accessible names retain the author language when the UI language differs',()=>{
 const source=fs.readFileSync(path.join(root,'tests/fixtures/multilingual-ua.md'),'utf8'),deck=parseDocument(source);
 const group={id:'small',baseLanguage:'ua',languages:['ua'],metadata:deck.metadata,count:5,levels:[1,1,1,1,1],variants:{ua:{source,filename:'small-ua.md'}}};
 const ui=uiHarness([group],false,['en']),row=ui.nodes.get('catalog-list').children[0];
 assert.equal(row.lang,'uk');assert.equal(row.attributes['aria-label'],deck.title);
 ui.nodes.get('ui-language').value='ru';ui.nodes.get('ui-language').dispatch('change');
 assert.equal(row.lang,'uk');assert.equal(row.attributes['aria-label'],deck.title);
});
function catalogFixtures(){
 const source=require('./fixture-v6.cjs').practice();
 return [{subject:'Физика',topic:'Ядро',education_level:'Эксперт',title:'Тест 10',count:100},{subject:'Математика',topic:'Анализ',education_level:'Высшая школа',title:'Тест 2',count:2},{subject:'Математика',topic:'Алгебра',education_level:'Средняя школа',title:'Тест 1',count:10},{subject:'Математика',topic:'Алгебра',education_level:'Средняя школа',title:'Тест 1',count:10}].map((item,index)=>({metadata:item,topicCount:[12,2,10,10][index],count:item.count,filename:'test-'+index+'.md',levels:[item.count-2,0,1,0,1],source:source.replace('Геометрия — мини-пример','Набор '+index)}));
}

test('catalog sorts twelve columns and counts unique lecture chapters across languages',()=>{
 const catalog=catalogFixtures().map((item,index)=>({...item,id:'test-'+index}));
 const lectures={
  'test-0':{en:{chapters:[{id:'first'}]},ru:{chapters:[{id:'first'},{id:'second'}]}},
  'test-2':{ru:{chapters:[{id:'third'}]}}
 };
 const lectureCounts={'test-0':2,'test-1':0,'test-2':1,'test-3':0};
 const ui=uiHarness(catalog,false,['ru'],'',{lectures}),rows=()=>ui.nodes.get('catalog-list').children;
 const filters=ui.nodes.get('catalog-filters');filters.checked=true;filters.dispatch('change');
 assert.equal(ui.nodes.get('catalog-filter-fields').hidden,false);
 ui.nodes.get('catalog-info').checked=true;ui.nodes.get('catalog-info').dispatch('change');
 const collator=new Intl.Collator('ru',{numeric:true,sensitivity:'base'});
 for(const button of ui.sortButtons){
  const key=button.dataset.catalogSort;
  for(const direction of (key==='subject'?[-1,1]:[1,-1])){
   button.dispatch('click');
   const expected=[...catalog].sort((a,b)=>(key==='lectureTopicCount'?lectureCounts[a.id]-lectureCounts[b.id]:key==='count'?a.count-b.count:key==='topicCount'?a.topicCount-b.topicCount:key.startsWith('level-')?a.levels[Number(key.at(-1))-1]-b.levels[Number(key.at(-1))-1]:key==='languages'?collator.compare((a.languages||[]).join(','),(b.languages||[]).join(',')):collator.compare(a.metadata[key],b.metadata[key]))*direction||catalog.indexOf(a)-catalog.indexOf(b));
   assert.deepEqual(rows().map(row=>row.children.map(cell=>cell.textContent)),expected.map(item=>[item.metadata.subject,item.metadata.topic,item.metadata.education_level,(item.languages||[]).join(', '),String(lectureCounts[item.id]),String(item.topicCount),String(item.count),...item.levels.map(String)]));
   assert.equal(button.parentElement.attributes['aria-sort'],direction===1?'ascending':'descending');
  }
 }
 assert.equal(ui.parseCalls,0);
 assert.equal(ui.nodes.get('catalog-count').textContent,'Наборов: 4');
 ui.nodes.get('filter-topic').value='Ядро';
 ui.nodes.get('filter-subject').value='Математика';ui.nodes.get('filter-subject').dispatch('change');
 assert.equal(ui.nodes.get('filter-topic').value,'','changing subject clears an unavailable topic');
 assert.equal(rows().length,3);assert.equal(ui.nodes.get('catalog-count').textContent,'Наборов: 3');
 filters.checked=false;filters.dispatch('change');
 assert.equal(ui.nodes.get('catalog-filter-fields').hidden,true);
 assert.equal(rows().length,3);assert.equal(ui.nodes.get('filter-subject').value,'Математика');
 assert.equal(ui.nodes.get('catalog').open,true);
 ui.nodes.get('filter-level').value='Эксперт';ui.nodes.get('filter-level').dispatch('change');
 assert.equal(ui.nodes.get('catalog-count').textContent,'Наборов: 0');assert.equal(rows()[0].children[0].colSpan,12);
 ui.nodes.get('filter-reset').dispatch('click');assert.equal(rows().length,4);
 assert.equal(ui.sortButtons.at(-1).parentElement.attributes['aria-sort'],'descending');
 ui.nodes.get('catalog-info').checked=false;ui.nodes.get('catalog-info').dispatch('change');
 assert.equal(rows()[0].children.length,7);assert.equal(ui.sortButtons[0].parentElement.attributes['aria-sort'],'ascending');
});

test('row Enter/Space/click share atomic import; double click, cancellation and invalid input preserve answers',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes;
 n.get('catalog').open=true;
 n.get('catalog-list').children[0].dispatch('keydown',{key:'Enter'});await settle();
 assert.equal(ui.parseCalls,1);assert.equal(n.get('catalog').open,false);assert.equal(ui.doc.activeElement,n.get('deck-title'));
 n.get('length').value=2;n.get('settings').dispatch('submit');
 const active=ui.sessions[0];ui.choose(active.current.card.answer);
 const snapshot=JSON.stringify(active);n.get('catalog').open=true;
 const row=n.get('catalog-list').children[1];row.dispatch('click');row.dispatch('click',{detail:2});await settle();
 assert.equal(ui.parseCalls,2);assert.equal(n.get('confirm-dialog').open,true);
 n.get('confirm-cancel').dispatch('click');await settle();
 assert.equal(JSON.stringify(active),snapshot);assert.equal(n.get('catalog').open,true);
 await loadFile(n,'invalid');
 assert.equal(JSON.stringify(active),snapshot);assert.equal(n.get('catalog').open,true);assert.equal(n.get('import-error').hidden,false);
 row.dispatch('keydown',{key:' '});await settle();n.get('confirm-ok').dispatch('click');await settle();
 assert.equal(n.get('catalog').open,false);assert.equal(ui.doc.activeElement,n.get('deck-title'));
});

test('answer activation commits once, marks both outcomes and controls the next question',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes;
 await loadFile(n,catalogFixtures()[0].source);
 assert.match(n.get('setup-test-meta').textContent,/^Предмет: .+ · .+ · .+$/);
 n.get('length').value=2;n.get('settings').dispatch('submit');const active=ui.sessions[0];
 assert.equal(n.get('practice-test-meta').textContent,n.get('setup-test-meta').textContent);
 assert.equal(n.get('test').lastScroll.block,'start');
 assert.equal(active.mode,'learning');
 for(const id of ['theory','explain','next-question'])assert.equal(n.get(id).hidden,true,id);
 const card=active.current.card,wrong=card.options.find(option=>option.id!==card.answer).id;
 ui.choose(wrong);ui.choose(card.answer);
 assert.equal(active.records.length,1);assert.equal(active.current.card,card);
 const marking=id=>n.get('options').children.find(label=>label.children[0].value===id).dataset;
 assert.equal(marking(wrong).result,'wrong');assert.equal(marking(wrong).highlight,'1');
 assert.equal(marking(card.answer).result,'correct');assert.equal(marking(card.answer).highlight,undefined);
 for(const id of ['theory','explain','next-question'])assert.equal(n.get(id).hidden,false,id);
 n.get('next-question').dispatch('click');assert.equal(n.get('theory').hidden,true);
 ui.choose(active.current.card.answer);
 assert.equal(marking(active.current.card.answer).highlight,'1');assert.equal(n.get('hint').disabled,true);
});

test('unknown reveals the correct option without highlighting a selection',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes;
 await loadFile(n,theoryFixture());n.get('settings').dispatch('submit');
 n.get('unknown').dispatch('click');
 assert.equal(ui.sessions[0].records[0].outcome,'unknown');
 const marked=n.get('options').children.filter(label=>label.dataset.result);
 assert.equal(marked.length,1);assert.equal(marked[0].dataset.result,'correct');
 assert.equal(marked[0].dataset.highlight,undefined);
 assert.equal(n.get('theory').hidden,false);assert.equal(n.get('theory').disabled,false);
 assert.equal(n.get('explain').disabled,false);assert.equal(n.get('next-question').hidden,false);
});

/** Supply two simple v6 cards with deliberately distinct question/theory content and diagrams.
 * @param {string} hint - Hint text, including the absent-hint marker.
 * @returns {string} Complete valid bank independent of production content.
 */
function theoryFixture(hint='Ориентир',withHint=false){
 const diagram=target=>({id:target,target,description:'Описание '+target,shapes:[{id:'p',type:'point',at:[50,50]}]});
 const card=id=>'## '+id+' | 3\n### Skill\nsecret-skill | Секретное проверяемое умение\n### Question\nТекст только задачи\n### Options\na | Верный\nb | Ошибка\n### Answer\na\n### Hint\n'+hint+'\n### Theory\narticle\n### Explanation\nПолное решение\n### Errors\nb | Разбор\n### Figures\n'+JSON.stringify([diagram('question'),...(withHint?[diagram('hint')]:[])])+'\n';
 const {target,...articleFigure}=diagram('theory');
 return '---\ntitle: Теория\nformat: adaptive-cards-v6\nsubject: Математика\ntopic: Геометрия\neducation_level: Школа\n---\n# topic | Тема\n'+card('one')+card('two')+'# Theory Library\n## article | Статья\n### Body\nТекст только теории\n![figure:theory]\n### Figures\n'+JSON.stringify([articleFigure])+'\n';
}

test('theory dialog from learning and results contains only theory and its own diagram; absent hint stays disabled',async()=>{
 const catalog=catalogFixtures();catalog[0].source=theoryFixture();
 const ui=uiHarness(catalog),n=ui.nodes;
 await loadFile(n,catalog[0].source);
 n.get('length').value=1;n.get('settings').dispatch('submit');
 const active=ui.sessions[0];ui.choose(active.current.card.answer);
 const snapshot=JSON.stringify(active);n.get('theory').dispatch('click');
 assert.equal(n.get('theory-body').textContent,'Текст только теории');
 assert.deepEqual(n.get('theory-body').children.map(node=>node.diagram.id),['theory']);
 assert.equal(n.has('theory-question'),false);assert.equal(JSON.stringify(active),snapshot);
 n.get('theory-close').dispatch('click');n.get('next-question').dispatch('click');
 const review=n.get('review').children[0],actions=review.children.find(node=>node.className==='actions');
 assert.equal(actions.children[0].disabled,false,'results keep hints even after correct answers');
 actions.children[1].dispatch('click');assert.equal(n.get('theory-body').textContent,'Текст только теории');assert.equal(n.get('theory-body').children[0].diagram.id,'theory');
 n.get('theory-close').dispatch('click');
 catalog[1].source=theoryFixture('—');
 n.get('catalog-list').children.find(row=>row.attributes['aria-label']===catalog[1].metadata.title).dispatch('click');await settle();
 n.get('length').value=2;n.get('settings').dispatch('submit');assert.equal(n.get('hint').disabled,true);assert.equal(n.has('hint-unavailable'),false);
});

test('newer catalog selection supersedes an earlier unresolved selection without applying its deck',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes,rows=n.get('catalog-list').children;
 n.get('catalog').open=true;
 rows.find(row=>row.attributes['aria-label']==='Тест 10').dispatch('keydown',{key:'Enter'});
 rows.find(row=>row.attributes['aria-label']==='Тест 2').dispatch('keydown',{key:' '});await settle();
 assert.equal(ui.parseCalls,1);assert.equal(n.get('deck-title').textContent,'Набор 1');assert.equal(n.get('catalog').open,false);
});

test('legacy import is rejected before replacing the current practice',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes;
 n.get('catalog-list').children[0].dispatch('click');await settle();n.get('settings').dispatch('submit');const snapshot=JSON.stringify(ui.sessions[0]);
 await loadFile(n,catalogFixtures()[0].source.replace('adaptive-cards-v6','adaptive-cards-v2'));
 assert.match(n.get('import-error').textContent,/только adaptive-cards-v6/);assert.equal(JSON.stringify(ui.sessions[0]),snapshot);assert.equal(n.get('confirm-dialog').open,undefined);
});
test('hint shows only its own text and diagram and preserves the unanswered card',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes;
 const withHint=theoryFixture('Ориентир',true);
 await loadFile(n,withHint);
 n.get('length').value=2;n.get('settings').dispatch('submit');const active=ui.sessions[0];
 const choice=active.current.options[1].id;const before=active.summary(),state={...active.states.topic};
 n.get('hint').dispatch('click');
 assert.equal(n.has('hint-question'),false);assert.equal(n.get('hint-body').textContent,'Ориентир');
 assert.deepEqual(n.get('hint-body').children.map(node=>node.diagram.target),['hint']);
 assert.equal(active.current.hintUsed,true);assert.deepEqual(active.summary(),before);assert.deepEqual(active.states.topic,state);n.get('hint-close').dispatch('click');
 ui.choose(choice);assert.equal(active.records[0].choice,choice);assert.equal(active.records[0].independent,false);
});

test('v6 UI passes format to every rendered material, hides Skill and reports assisted answers separately',async()=>{
 const source=theoryFixture()
  .replaceAll('Текст только задачи',String.raw`Задача \$5`)
  .replaceAll('a | Верный',String.raw`a | Верный \$1`)
  .replaceAll('b | Ошибка',String.raw`b | Ошибка \$2`)
  .replaceAll('Ориентир',String.raw`Ориентир \$3`)
  .replaceAll('Текст только теории',String.raw`Теория \$4`)
  .replaceAll('Полное решение',String.raw`Решение \$6`)
  .replaceAll('b | Разбор',String.raw`b | Разбор \$7`);
 const ui=uiHarness(catalogFixtures()),n=ui.nodes;
 await loadFile(n,source);
 n.get('length').value=2;n.get('settings').dispatch('submit');const active=ui.sessions[0];
 assert.ok(ui.renderCalls.every(call=>call.format==='adaptive-cards-v6'));
 assert.ok(ui.renderCalls.every(call=>!call.text.includes('secret-skill')&&!call.text.includes('Секретное')));
 n.get('hint').dispatch('click');n.get('hint-close').dispatch('click');ui.choose('b');
 assert.equal(active.records[0].independent,false);const snapshot=JSON.stringify(active);
 n.get('hint').dispatch('click');assert.equal(JSON.stringify(active),snapshot);n.get('hint-close').dispatch('click');
 n.get('theory').dispatch('click');n.get('theory-close').dispatch('click');n.get('explain').dispatch('click');n.get('explanation-close').dispatch('click');
 n.get('next-question').dispatch('click');ui.choose('a');assert.equal(active.records[1].independent,true);
 n.get('next-question').dispatch('click');
 const resultText=n.get('results-count').children.map(node=>node.textContent).join('');
 assert.match(resultText,/Самостоятельно: 1 \(верно 1/);assert.match(resultText,/С подсказкой: 1 \(верно 0, ошибки 1/);
 assert.match(n.get('review').children[0].children[0].children.map(node=>node.textContent).join(''),/С подсказкой/);assert.match(n.get('review').children[1].children[0].children.map(node=>node.textContent).join(''),/Самостоятельно/);
 assert.match(n.get('recommendations').children[0].children.map(node=>node.textContent).join(''),/самостоятельно в этой выборке 1 из 1 верно/);
 const finished=JSON.stringify(active),actions=n.get('review').children[1].children.find(node=>node.className==='actions');actions.children[0].dispatch('click');assert.equal(JSON.stringify(active),finished);n.get('hint-close').dispatch('click');
 assert.ok(ui.renderCalls.every(call=>call.format==='adaptive-cards-v6'));
 for(const text of [String.raw`Задача \$5`,String.raw`Верный \$1`,String.raw`Ошибка \$2`,String.raw`Ориентир \$3`,String.raw`Теория \$4`,String.raw`Решение \$6`,String.raw`Разбор \$7`])assert.ok(ui.renderCalls.some(call=>call.text===text),text);
});

test('footer identity changes only with successful import and follows author IDs across topics',async()=>{
 const catalog=catalogFixtures(),ui=uiHarness(catalog),n=ui.nodes;
 const rows=n.get('catalog-list').children;
 rows.find(row=>row.attributes['aria-label']===catalog[1].metadata.title).dispatch('click');await settle();
 assert.equal(n.get('footer-test').textContent,'Тест: test-1.md');assert.equal(n.get('footer-card').textContent,'');
 n.get('length').value=2;n.get('settings').dispatch('submit');const active=ui.sessions[0];
 assert.equal(n.get('footer-card').textContent,'Карточка: '+active.current.card.id);
 n.get('unknown').dispatch('click');const identity=n.get('footer-test').textContent,card=n.get('footer-card').textContent;
 rows.find(row=>row.attributes['aria-label']===catalog[0].metadata.title).dispatch('click');await settle();n.get('confirm-cancel').dispatch('click');await settle();
 assert.equal(n.get('footer-test').textContent,identity);assert.equal(n.get('footer-card').textContent,card);
 await loadFile(n,'invalid');
 assert.equal(n.get('footer-test').textContent,identity);assert.equal(n.get('footer-card').textContent,card);
 n.get('next-question').dispatch('click');assert.equal(n.get('footer-card').textContent,'Карточка: '+active.current.card.id);
 n.get('unknown').dispatch('click');n.get('next-question').dispatch('click');assert.equal(n.get('footer-card').textContent,'');
 await loadFile(n,catalog[0].source,'local-test.md');
 assert.equal(n.get('footer-test').textContent,'Тест: local-test.md');
});

test('file/drop identity is a basename and an older file read cannot replace a newer import',async()=>{
 const catalog=catalogFixtures(),ui=uiHarness(catalog),n=ui.nodes;
 const bytes=source=>new TextEncoder().encode(source).buffer;
 let resolveOld;
 n.get('file').files=[{name:'old.md',size:100,arrayBuffer:()=>new Promise(resolve=>{resolveOld=resolve;})}];
 n.get('file').dispatch('change');
 await loadFile(n,catalog[1].source);
 const current=n.get('footer-test').textContent;resolveOld(bytes(catalog[0].source));await settle();
 assert.equal(n.get('footer-test').textContent,current);
 n.get('drop-zone').dispatch('drop',{dataTransfer:{files:[{name:'folder\\source.markdown',size:100,arrayBuffer:async()=>bytes(catalog[0].source)}]}});await settle();
 assert.equal(n.get('footer-test').textContent,'Тест: source.markdown');
 n.get('file').files=[{name:'chosen.md',size:100,arrayBuffer:async()=>bytes(catalog[1].source)}];n.get('file').dispatch('change');await settle();
 assert.equal(n.get('footer-test').textContent,'Тест: chosen.md');
});

/** Build a valid, minimal lecture so tests can vary pairing metadata independently of the bank. */
function importLectureFixture(bank='geometry-demo',language='ru',chapters=['areas','triangles'],title='Геометрия в рисунках') {
 const body=chapters.flatMap(id=>[
  `## ${id} | ${id}`,`### slide-${id} | Слайд`,`#### block | Подпись`,
  '> Реплика','Alt: Рисунок','```svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><circle cx="10" cy="10" r="5"/></svg>','```'
 ]);
 return ['<!-- lecture-v1 -->',`bank: ${bank}`,`language: ${language}`,`# ${title}`,...body].join('\n');
}

test('one chooser and drop zone accept a test and its lecture in either order',async()=>{
 for(const lectureFirst of [true,false]) {
  const catalog=catalogFixtures(),ui=uiHarness(catalog),n=ui.nodes;
  const lecture=importLectureFixture(),bank=catalog[0].source;
  if(lectureFirst) {
   await loadFile(n,lecture,'lecture.md');
   assert.equal(n.get('lecture').hidden,false);assert.equal(n.get('lecture-practice').hidden,true);
   assert.equal(n.get('lecture-preview-label').hidden,false);
   n.get('lecture-next-block').dispatch('click');assert.match(n.get('lecture-slide-image').src,/^data:image\/svg\+xml/);
   await loadFile(n,bank,'geometry-demo-ru.markdown');
  } else {
   await loadFile(n,bank,'geometry-demo-ru.markdown');
   n.get('length').value=3;n.get('order').value='random';
   n.get('topics').children[1].children[0].checked=false;n.get('settings').dispatch('change');
   const bytes=new TextEncoder().encode(lecture);
   n.get('drop-zone').dispatch('drop',{dataTransfer:{files:[{name:'lecture.md',size:bytes.byteLength,arrayBuffer:async()=>bytes.buffer}]}});
   await settle();
   assert.equal(n.get('lecture').hidden,false);assert.equal(n.get('lecture-practice').hidden,false);
   assert.equal(n.get('lecture-back').hidden,true);assert.equal(n.get('setup').hidden,false);
   assert.equal(n.get('length').value,3);assert.equal(n.get('order').value,'random');
   assert.equal(n.get('topics').children[1].children[0].checked,false);
  }
  assert.equal(n.get('setup').hidden,false);assert.equal(n.get('lecture-open').hidden,false);
  assert.equal(n.get('imported-lecture').hidden,true);
  n.get('lecture-open').dispatch('click');
  const openedChapters=n.get('lecture-contents-list').children.map(chapter=>chapter.children[0].children[1].textContent);
  assert.deepEqual(openedChapters,lectureFirst ? ['triangles','areas'] : ['triangles']);
  n.get('lecture-practice').dispatch('click');
  assert.equal(n.get('test').hidden,false);assert.equal(ui.sessions.length,1);
  assert.match(n.get('footer-test').textContent,/geometry-demo-ru\.markdown/);
 }
});

test('mismatched identity, language or chapters keep an imported lecture independently playable',async()=>{
 for(const lecture of [importLectureFixture('different'),importLectureFixture('geometry-demo','en'),importLectureFixture('geometry-demo','ru',['unknown'])]) {
  const catalog=catalogFixtures(),ui=uiHarness(catalog),n=ui.nodes;
  await loadFile(n,catalog[0].source,'geometry-demo-ru.md');
  await loadFile(n,lecture,'geometry-demo-ru.md');
  assert.equal(n.get('lecture-practice').hidden,true);
  n.get('lecture-back').dispatch('click');
  assert.equal(n.get('lecture-open').hidden,true);assert.equal(n.get('imported-lecture').hidden,false);
  n.get('imported-lecture-open').dispatch('click');
  assert.equal(n.get('lecture-heading').textContent,'Геометрия в рисунках');
  n.get('lecture-back').dispatch('click');assert.equal(ui.doc.activeElement,n.get('imported-lecture-open'));
 }
});

test('a malformed file or cancelled bank replacement preserves both slots and the active practice',async()=>{
 const catalog=catalogFixtures(),ui=uiHarness(catalog),n=ui.nodes;
 await loadFile(n,catalog[0].source,'geometry-demo-ru.md');
 n.get('settings').dispatch('submit');n.get('unknown').dispatch('click');
 const practice=ui.sessions[0],snapshot=JSON.stringify(practice),card=n.get('footer-card').textContent;
 await loadFile(n,importLectureFixture('geometry-demo','ru',['areas']));
 assert.equal(n.get('lecture').hidden,false);assert.equal(n.get('lecture-practice').hidden,true);
 assert.equal(n.get('confirm-dialog').open,undefined);
 await loadFile(n,'<!-- lecture-v1 -->\nbank: malformed');
 assert.equal(n.get('import-error').hidden,false);assert.match(n.get('import-error').textContent,/лекцию/);
 assert.equal(n.get('lecture-heading').textContent,'Геометрия в рисунках');
 await loadFile(n,catalog[1].source,'other-ru.md');
 assert.equal(n.get('confirm-dialog').open,true);
 n.get('confirm-cancel').dispatch('click');await settle();
 n.get('lecture-back').dispatch('click');
 assert.equal(n.get('test').hidden,false);assert.equal(n.get('footer-card').textContent,card);
 assert.equal(JSON.stringify(practice),snapshot);assert.equal(ui.sessions.length,1);
 n.get('imported-lecture-open').dispatch('click');assert.equal(n.get('lecture-heading').textContent,'Геометрия в рисунках');
 await loadFile(n,catalog[1].source,'other-ru.md');
 n.get('confirm-ok').dispatch('click');await settle();
 assert.equal(n.get('setup').hidden,false);assert.match(n.get('footer-test').textContent,/other-ru\.md/);
 n.get('imported-lecture-open').dispatch('click');assert.equal(n.get('lecture-heading').textContent,'Геометрия в рисунках');
 await loadFile(n,importLectureFixture('other','ru',['triangles'],'Другая лекция'));
 assert.equal(n.get('lecture-heading').textContent,'Другая лекция');assert.equal(n.get('lecture-practice').hidden,false);
});

test('embedded and imported lectures play normally in check mode and lead to card review',async()=>{
 const legacy=catalogFixtures()[0],variant={...legacy,filename:'a-different-basename-ru.md'};
 const group={...legacy,id:'geometry-demo',variants:{ru:variant},baseLanguage:'ru',languages:['ru']};
 const standalone=lectureFormat.parseLecture(importLectureFixture('geometry-demo','ru',['triangles'],'Встроенная лекция'));
 for(const search of ['','?check','?check=1']) {
  const ui=uiHarness([group],false,['ru'],search,{lectures:{'geometry-demo':{ru:standalone}}}),n=ui.nodes;
  n.get('catalog-list').children[0].dispatch('click');await settle();
  assert.equal(n.get('lecture-open').hidden,false);
  n.get('lecture-open').dispatch('click');assert.equal(n.get('lecture-heading').textContent,'Встроенная лекция');
  assert.equal(n.get('lecture-back').hidden,true);
  await loadFile(n,importLectureFixture('geometry-demo','ru',['triangles']));
  assert.equal(n.get('lecture-practice').hidden,false);
  assert.equal(n.get('lecture-heading').textContent,'Геометрия в рисунках');
  n.get('lecture-practice').dispatch('click');
  assert.equal(n.get('test-mode').textContent,search?'Проверка карточек':'Обучение');
 }
});

test('Spanish file imports pair with a Spanish lecture and tag the authored content',async()=>{
 const catalog=catalogFixtures(),ui=uiHarness(catalog),n=ui.nodes;
 await loadFile(n,catalog[0].source,'geometry-demo-es.md');
 assert.equal(n.get('deck-title').lang,'es');
 await loadFile(n,importLectureFixture('geometry-demo','es',['triangles'],'Geometría'), 'leccion.md');
 assert.equal(n.get('lecture-heading').lang,'es');
 assert.equal(n.get('lecture-practice').hidden,false);
});

test('lecture footer follows chapter, slide and block IDs and clears when practice starts',async()=>{
 const catalog=catalogFixtures(),ui=uiHarness(catalog),n=ui.nodes;
 const original=importLectureFixture('geometry-demo','ru',['triangles']);
 const nextBlock=original.slice(original.indexOf('#### block')).replace('#### block','#### next');
 await loadFile(n,catalog[0].source,'geometry-demo-ru.md');
 await loadFile(n,original+'\n'+nextBlock,'lecture-draft.md');
 assert.equal(n.get('footer-test').textContent,'Тест: geometry-demo-ru.md');
 assert.equal(n.get('footer-lecture').textContent,'Глава: triangles');
 n.get('lecture-next-block').dispatch('click');
 assert.equal(n.get('footer-lecture').textContent,'Слайд: slide-triangles · Блок: block');
 n.get('lecture-next-block').dispatch('click');
 assert.equal(n.get('footer-lecture').textContent,'Слайд: slide-triangles · Блок: next');
 n.get('lecture-prev-block').dispatch('click');
 assert.equal(n.get('footer-lecture').textContent,'Слайд: slide-triangles · Блок: block');
 assert.equal(n.get('setup').hidden,false);
 assert.equal(n.get('lecture-back').hidden,true);
 for(const label of n.get('topics').children) label.children[0].checked=false;
 n.get('settings').dispatch('change');
 assert.equal(n.get('lecture-practice').disabled,true);
 n.get('topics').children[0].children[0].checked=true;
 n.get('settings').dispatch('change');
 assert.equal(n.get('lecture-practice').disabled,false);
 n.get('lecture-practice').dispatch('click');
 assert.equal(n.get('footer-lecture').textContent,'');
 assert.match(n.get('footer-card').textContent,/^Карточка: /);
});

test('lecture pause permits one repeat, keeps manual paging paused, and starts automatically only from Play',async()=>{
 const ui=uiHarness(catalogFixtures()), n=ui.nodes;
 const original=importLectureFixture('geometry-demo','ru',['triangles']);
 const second=original.slice(original.indexOf('#### block')).replace('#### block','#### second');
 await loadFile(n,original+'\n'+second,'lecture-draft.md');
 const click=id=>n.get('lecture-'+id).dispatch('click');
 const visible=id=>!n.get('lecture-'+id+'-icon').hasAttribute('hidden');
 const location=()=>n.get('footer-lecture').textContent;
 click('next-block');
 assert.match(location(),/Блок: block$/);assert.ok(visible('pause'));
 click('toggle');assert.ok(visible('repeat'));
 click('toggle');assert.ok(visible('pause'));
 ui.advanceLecture(30000);
 assert.match(location(),/Блок: block$/);assert.ok(visible('play'));
 click('toggle');ui.advanceLecture(1);
 assert.match(location(),/Блок: second$/);assert.ok(visible('pause'));
 click('toggle');click('prev-block');
 assert.match(location(),/Блок: block$/);assert.ok(visible('play'));
 click('next-block');assert.ok(visible('play'));assert.match(location(),/Блок: second$/);
 ui.advanceLecture(30000);
 assert.match(location(),/Блок: second$/);assert.ok(visible('play'));
 click('prev-block');assert.ok(visible('play'));assert.match(location(),/Блок: block$/);
 click('toggle');assert.ok(visible('pause'));
 ui.advanceLecture(lectureFormat.textBlockMs(lectureFormat.parseLecture(original).chapters[0].slides[0].blocks[0].narration));
 assert.match(location(),/Блок: second$/);assert.ok(visible('pause'));
 click('toggle');click('prev-block');assert.ok(visible('play'));
 ui.advanceLecture(30000);
 assert.match(location(),/Блок: block$/);assert.ok(visible('play'));
});

test('unpaired lecture footer names its Markdown without attributing it to another bank',async()=>{
 const catalog=catalogFixtures(),ui=uiHarness(catalog),n=ui.nodes;
 await loadFile(n,catalog[0].source,'geometry-demo-ru.md');
 await loadFile(n,importLectureFixture('other','ru',['areas']),'draft.md');
 assert.equal(n.get('footer-test').textContent,'Лекция: draft.md');
 assert.equal(n.get('lecture-back').hidden,false);
 n.get('lecture-next-block').dispatch('click');
 assert.equal(n.get('footer-lecture').textContent,'Слайд: slide-areas · Блок: block');
 n.get('lecture-back').dispatch('click');
 assert.equal(n.get('footer-test').textContent,'Тест: geometry-demo-ru.md');
 assert.equal(n.get('footer-lecture').textContent,'');
});

test('lecture-only artifact starts the player and omits empty catalog and ZIP controls',()=>{
 const standalone=lectureFormat.parseLecture(importLectureFixture());
 const ui=uiHarness([],false,['ru'],'',{standalone,zip:''}),n=ui.nodes;
 assert.equal(n.get('lecture').hidden,false);assert.equal(n.get('catalog').hidden,true);
 assert.equal(n.get('author-download').hidden,true);assert.equal(n.get('lecture-practice').hidden,true);
 assert.equal(n.get('lecture-preview-label').hidden,true);
 assert.equal(ui.doc.activeElement,n.get('lecture-heading'));
 n.get('lecture-back').dispatch('click');n.get('imported-lecture-open').dispatch('click');
 assert.equal(n.get('lecture-heading').textContent,standalone.title);
 assert.equal(n.get('lecture-preview-label').hidden,true);
 n.get('author-skill').dispatch('click');assert.equal(ui.blobs.length,0);
});

test('results show only answered integer levels, while summary retains five levels and untested topics',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes;
 n.get('catalog-list').children[0].dispatch('click');await settle();
 n.get('length').value=1;n.get('settings').dispatch('submit');const active=ui.sessions[0];
 n.get('unknown').dispatch('click');n.get('finish').dispatch('click');n.get('confirm-ok').dispatch('click');await settle();
 const titles=n.get('level-results').children.map(metric=>metric.children[0].children[0].textContent);
 assert.deepEqual(titles,[String(active.records[0].card.level)]);assert.equal(active.summary().levels.length,5);
 const allText=JSON.stringify([n.get('topic-results').children,n.get('level-results').children],(key,value)=>key==='parentElement'?undefined:value);
 assert.ok(!allText.includes('Мало данных'));
 assert.equal(ui.doc.activeElement,n.get('results-title'));
});

test('responsive layout preserves question focus on resize and breakpoint changes',()=>{
 const ui=uiHarness(catalogFixtures(),true),n=ui.nodes;
 n.get('question-text').focus();ui.resize(false);assert.equal(ui.doc.activeElement,n.get('question-text'));
 ui.resize(true);assert.equal(n.get('question-panel').parentElement,n.get('answer-scroll'));assert.equal(ui.doc.activeElement,n.get('question-text'));
 ui.resize(false);assert.equal(n.get('question-panel').parentElement,n.get('question-grid'));assert.equal(ui.doc.activeElement,n.get('question-text'));
});
