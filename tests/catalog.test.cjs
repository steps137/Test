/** Current deliverable acceptance: exact bank composition and author-format compatibility. */
'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {parseDocument,Session,CardReview}=require('../src/core.js');
const root=path.resolve(__dirname,'..');
const files=JSON.parse(fs.readFileSync(path.join(root,'config/catalog.json'),'utf8')).flatMap(entry=>entry.files);
test('the catalog embeds seven authorized v6 tests, including organic chemistry for high school',()=>{
 assert.deepEqual(files,['app/tests/geometry-ru.md','app/tests/llm-agents-ru.md','app/tests/quantum-mechanics-ru.md','app/tests/symmetry-ru.md','app/tests/linux-expert-ru.md','app/tests/linux-expert-en.md','app/tests/pedagogy-primary-school-ru.md','app/tests/chem-organic-high-ru.md']);
 const expected=[['Математика','Геометрия','Средняя школа'],['Компьютер','LLM и Агенты','Эксперт'],['Физика','Квантовая механика','Высшая школа'],['Математика','Симметрия','Начальная школа'],['Компьютер','Работа с Linux','Эксперт'],['Компьютер','Работа с Linux','Эксперт'],['Педагогика','Начальная школа','Эксперт'],['Химия','Органические соединения','Старшая школа']];
 files.forEach((file,i)=>{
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
  else assert.equal(deck.cards.length,[36,null,24,49,66,66,75,86][i]);
  if(i===3) {
   assert.ok(deck.cards.every(card=>card.illustrations.some(figure=>figure.target==='question')));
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
test('the canonical author instruction has four importable complete v6 examples',()=>{
 const instruction=fs.readFileSync(path.join(root,'docs/lib/CARDS_INSTRUCTION.md'),'utf8').replace(/\r\n?/g,'\n');
 const examples=[...instruction.matchAll(/````markdown\n([\s\S]*?)\n````/g)].filter(([,source])=>source.startsWith('---\n'));
 assert.equal(examples.length,4);
 for(const [,source]of examples){const deck=parseDocument(source);assert.equal(deck.metadata.format,'adaptive-cards-v6');assert.ok(deck.cards.length);assert.ok(deck.theoryLibrary.length);}
 assert.ok(examples.some(([,source])=>parseDocument(source).theoryLibrary.some(article=>article.illustrations.length>1)));
});

/** Exercise real UI event handlers against a minimal DOM; geometry/native input require browser QA.
 * @param {Array<object>} catalog - Embedded catalog records for the test.
 * @param {boolean} responsive - Enable media-query/resize behavior with simulated native reparent blur.
 * @returns {object} Controls, sort buttons, events and observed sessions.
 */
function uiHarness(catalog,responsive=false,browserLanguages=['ru'],search='') {
 const vm=require('node:vm'),nodes=new Map(),sessions=[],sortButtons=[],renderCalls=[];let tones=0;
 const shell=fs.readFileSync(path.join(root,'src/shell.html'),'utf8');
 let doc;
 class Node {
  constructor(tag='div'){this.tagName=tag;this.children=[];this.attributes={};this.dataset={};this.listeners={};this.hidden=false;this.value='';this.style={};this.className='';this.isConnected=true;this.classList={add:name=>{this.className+=' '+name;},remove:name=>{this.className=this.className.split(' ').filter(item=>item!==name).join(' ');}};}
  append(...nodes){for(const node of nodes){this.children.push(node);node.parentElement=this;}}
  prepend(node){const parent=node.parentElement;if(parent)parent.children.splice(parent.children.indexOf(node),1);if(node.contains(doc.activeElement))doc.activeElement=null;this.children.unshift(node);node.parentElement=this;}
  replaceChildren(...nodes){this.children=[];this.append(...nodes);}
  removeAttribute(key){delete this.attributes[key];}
  setAttribute(key,value){this.attributes[key]=String(value);}
  addEventListener(type,handler){(this.listeners[type]??=[]).push(handler);}
  removeEventListener(type,handler){this.listeners[type]=(this.listeners[type]||[]).filter(item=>item!==handler);}
  dispatch(type,extra={}){const event={key:'',detail:1,preventDefault(){},...extra};for(const handler of [...(this.listeners[type]||[])])handler(event);}
  focus(){doc.activeElement=this;}
  closest(){return null;}
  contains(node){return this===node || this.children.some(child=>child.contains?.(node));}
  get options(){return this.children;}
  get valueAsNumber(){return Number(this.value);}
  querySelector(selector){return this.children.find(node=>selector==='.'+node.className)||null;}
  showModal(){this.open=true;}
  close(){this.open=false;this.dispatch('close');}
 }
 for(const match of shell.matchAll(/<([a-z0-9]+)\b[^>]*\bid="([^"]+)"[^>]*>/g))nodes.set(match[2],new Node(match[1]));
 nodes.get('question-grid').append(nodes.get('question-panel'));nodes.get('question-panel').append(nodes.get('question-text'),nodes.get('answer-indicator'));
 for(const key of ['subject','topic','education_level','languages','topicCount','count','level-1','level-2','level-3','level-4','level-5']){
  const th=new Node('th'),button=new Node('button'),arrow=new Node('span');button.dataset.catalogSort=key;arrow.className='sort-direction';button.append(arrow);th.append(button);sortButtons.push(button);
 }
 const intro=new Node('section'),mode=new Node('input');mode.value='learning';
 const uiLanguage=new Node('select');uiLanguage.dataset.uiLanguage='';nodes.set('ui-language',uiLanguage);
 let answer=null;
 doc={documentElement:new Node('html'),activeElement:null,getElementById:id=>nodes.get(id),createElement:tag=>new Node(tag),createTextNode:text=>Object.assign(new Node('#text'),{textContent:text}),addEventListener(){},
  querySelectorAll(selector){
   const all=[...new Set([...nodes.values(),...sortButtons].flatMap(function visit(node){return [node,...node.children.flatMap(visit)];}))];
   if(selector==='*')return all;
   if(selector==='[data-message]')return all.filter(node=>node.dataset.message);
   if(selector==='[data-ui-language]')return [uiLanguage];
   if(selector==='dialog')return [...nodes.values()].filter(node=>node.tagName==='dialog');
   if(selector==='[data-catalog-sort]')return sortButtons;
   if(selector==='input[name=topic]:checked')return nodes.get('topics').children.map(label=>label.children[0]).filter(input=>input.checked);
   return [];
  },
  querySelector(selector){if(selector==='.intro')return intro;if(selector==='dialog[open]')return [...nodes.values()].find(node=>node.tagName==='dialog'&&node.open);if(selector==='input[name=mode]:checked')return mode;if(selector==='input[name=answer]:checked')return answer;return null;}
 };
 nodes.get('length').value=2;
 class ObservedSession extends Session{constructor(deck,settings){super(deck,settings,()=>0);sessions.push(this);}}
 let parseCalls=0;
 const events={},blobs=[],revoked=[];let narrow=false;
 const sandbox={document:doc,navigator:{languages:browserLanguages},FlashcardsMessages:require('../src/messages.js'),window:{addEventListener(type,handler){events[type]=handler;}},location:{search},URLSearchParams,TextEncoder,TextDecoder,Intl,Option:class extends Node{constructor(text,value){super('option');this.textContent=text;this.value=value;}},FlashcardsCore:{parseDocument(source){parseCalls++;return parseDocument(source);},Session:ObservedSession,CardReview},FlashcardsMath:{renderContent(node,text,format){renderCalls.push({text,format});node.textContent=text;node.replaceChildren();}},FlashcardsVectorRenderer:{renderDiagram(node,diagram){const figure=new Node('figure');figure.diagram=diagram;node.append(figure);}},FlashcardsTheoryRenderer:{renderContent(node,text){sandbox.FlashcardsMath.renderContent(node,text,'adaptive-cards-v6');},renderArticle(node,article){renderCalls.push({text:article.body.replace(/\n!\[figure:[^\]]+\]/g,''),format:'adaptive-cards-v6'});node.textContent=article.body.replace(/\n!\[figure:[^\]]+\]/g,'');node.replaceChildren();for(const diagram of article.illustrations){const figure=new Node('figure');figure.diagram=diagram;node.append(figure);}}},FlashcardsCatalog:catalog};
 sandbox.AudioContext=class {constructor(){this.state='running';this.currentTime=0;this.destination={};}createOscillator(){tones++;return {frequency:{},connect(){},start(){},stop(){},disconnect(){}};}createGain(){return {gain:{setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},disconnect(){}};}close(){return Promise.resolve();}};
 sandbox.Blob=Blob;sandbox.FlashcardsInstruction='Complete UTF-8 instruction: Україна';sandbox.URL={createObjectURL(blob){blobs.push(blob);return 'blob:fixture-'+blobs.length;},revokeObjectURL(url){revoked.push(url);}};
 if(responsive)sandbox.matchMedia=()=>({matches:narrow});
 vm.runInNewContext(fs.readFileSync(path.join(root,'src/ui.js'),'utf8'),sandbox);
 return {nodes,sortButtons,sessions,renderCalls,doc,mode,events,blobs,revoked,resize(isNarrow){narrow=isNarrow;events.resize();},choose(value){answer={value};nodes.get('answer-form').dispatch('change');},get parseCalls(){return parseCalls;},get tones(){return tones;}};
}
const settle=async()=>{for(let i=0;i<8;i++)await Promise.resolve();};

test('instruction URL is reused, revoked and restored as a keyboard link after pagehide',async()=>{
 const ui=uiHarness(catalogFixtures()),link=ui.nodes.get('author-instruction');
 link.dispatch('click');const first=link.href;link.dispatch('click');assert.equal(link.href,first);assert.equal(ui.blobs.length,1);
 assert.equal(await ui.blobs[0].text(),'Complete UTF-8 instruction: Україна');ui.events.pagehide();assert.deepEqual(ui.revoked,[first]);assert.equal(link.href,'#');
 link.dispatch('click');assert.equal(ui.blobs.length,2);assert.notEqual(link.href,first);ui.events.pagehide();assert.equal(ui.revoked.length,2);
});

test('review-language group is outside all practice-only hidden fields',()=>{
 const shell=fs.readFileSync(path.join(root,'src/shell.html'),'utf8');
 for(const id of ['practice-settings','practice-quota','practice-order']) {
  const block=shell.match(new RegExp('<(fieldset|div|label) id="'+id+'"[\\s\\S]*?</\\1>'))?.[0];assert.ok(block,id);assert.ok(!block.includes('test-language-options'),id);
 }
});

test('initial catalog is subject ascending with matching indicator and locale comparator',()=>{
 const catalog=catalogFixtures(),ui=uiHarness(catalog),button=ui.sortButtons[0];
 assert.equal(button.parentElement.attributes['aria-sort'],'ascending');assert.equal(button.children[0].textContent,' ↑');
 const expected=[...catalog].sort((a,b)=>new Intl.Collator('ru',{numeric:true,sensitivity:'base'}).compare(a.metadata.subject,b.metadata.subject));
 assert.deepEqual(ui.nodes.get('catalog-list').children.map(row=>row.attributes['aria-label']),expected.map(item=>item.metadata.title));
});

test('exact check query isolates review navigation, materials, absent hint and exit from practice statistics',async()=>{
 for(const query of ['?check=1','?debug=1&check=1']) {
  const ui=uiHarness(catalogFixtures(),false,['ru'],query),n=ui.nodes;
  n.get('paste').value=theoryFixture('—');n.get('paste-form').dispatch('submit');await settle();
  n.get('length').value=0;n.get('order').value='random';n.get('settings').dispatch('submit');
  assert.equal(ui.sessions.length,0);assert.equal(n.get('test-mode').textContent,'Проверка карточек');
  assert.equal(n.get('previous-card').disabled,true);assert.equal(n.get('next-card').disabled,false);
  assert.equal(n.get('submit-answer').hidden,true);assert.equal(n.get('unknown').hidden,true);
  assert.ok(n.get('options').children.some(node=>node.className.includes('debug-correct')));
  const first=n.get('footer-card').textContent;n.get('hint').dispatch('click');assert.equal(n.get('hint-dialog').open,true);assert.match(n.get('hint-body').textContent,/не предусмотрена/);n.get('hint-close').dispatch('click');
  for(const id of ['theory','explain']) {n.get(id).dispatch('click');assert.equal(n.get(id==='explain'?'explanation-dialog':'theory-dialog').open,true);n.get(id==='explain'?'explanation-close':'theory-close').dispatch('click');}
  n.get('next-card').dispatch('click');assert.notEqual(n.get('footer-card').textContent,first);assert.equal(n.get('next-card').disabled,true);
  n.get('next-card').dispatch('click');n.get('previous-card').dispatch('click');assert.equal(n.get('footer-card').textContent,first);
  assert.equal(ui.tones,0);assert.equal(ui.sessions.length,0);n.get('finish').dispatch('click');assert.equal(n.get('setup').hidden,false);assert.equal(n.get('results').hidden,true);
 }
});

test('absent, zero and unknown check values preserve ordinary answer gating and conceal the key',async()=>{
 for(const query of ['','?check=0','?check=true','?check=2']) {
  const ui=uiHarness(catalogFixtures(),false,['ru'],query),n=ui.nodes;
  n.get('paste').value=theoryFixture('—');n.get('paste-form').dispatch('submit');await settle();n.get('settings').dispatch('submit');
  assert.equal(ui.sessions.length,1);assert.equal(n.get('submit-answer').hidden,false);assert.equal(n.get('previous-card').hidden,true);
  assert.ok(!n.get('options').children.some(node=>node.className.includes('debug-correct')));assert.equal(n.get('hint').disabled,true);assert.equal(n.has('hint-unavailable'),false);
  assert.equal(n.get('hint').title,'');assert.equal(n.get('explain').disabled,true);assert.equal(n.get('theory').disabled,true);
 }
});

test('confirmation cross cancels replacement and quota tooltip remains associated and updates with settings',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes;
 n.get('catalog-list').children[0].dispatch('click');await settle();n.get('length').value=1;n.get('settings').dispatch('change');
 assert.match(n.get('length-hint').textContent,/Всего запланировано: 2/);n.get('settings').dispatch('submit');const before=JSON.stringify(ui.sessions[0]);
 n.get('paste').value=theoryFixture();n.get('paste-form').dispatch('submit');await settle();assert.equal(n.get('confirm-dialog').open,true);n.get('confirm-close').dispatch('click');await settle();assert.equal(JSON.stringify(ui.sessions[0]),before);assert.equal(n.get('confirm-dialog').open,false);
});

test('UI language changes preserve pending choice, Session, focus, scrolling and open materials',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes;
 n.get('catalog-list').children[0].dispatch('click');await settle();n.get('length').value=2;n.get('settings').dispatch('submit');
 const active=ui.sessions[0];ui.choose(active.current.card.answer);const options=n.get('options').children;
 n.get('answer-scroll').scrollTop=67;n.get('submit-answer').focus();const before=JSON.stringify(active);
 n.get('ui-language').value='en';n.get('ui-language').dispatch('change');
 assert.equal(n.get('submit-answer').textContent,'Answer');assert.equal(ui.doc.documentElement.lang,'en');
 assert.equal(ui.sessions.length,1);assert.equal(JSON.stringify(active),before);assert.equal(n.get('options').children,options);
 assert.equal(n.get('answer-scroll').scrollTop,67);assert.equal(ui.doc.activeElement,n.get('submit-answer'));
 n.get('hint').dispatch('click');assert.equal(n.get('hint-dialog').open,true);const assisted=JSON.stringify(active);
 n.get('ui-language').value='ua';n.get('ui-language').dispatch('change');
 assert.equal(n.get('hint-dialog').open,true);assert.equal(JSON.stringify(active),assisted);assert.equal(ui.doc.documentElement.lang,'uk');
 n.get('hint-close').dispatch('click');n.get('answer-form').dispatch('submit');const answered=JSON.stringify(active);
 n.get('ui-language').value='ru';n.get('ui-language').dispatch('change');
 assert.equal(n.get('submit-answer').textContent,'Дальше');assert.equal(JSON.stringify(active),answered);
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
 n.get('paste').value='invalid';n.get('paste-form').dispatch('submit');await settle();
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

test('catalog handlers sort all eleven columns both ways, keep stable ties, filter and count without import',()=>{
 const catalog=catalogFixtures(),ui=uiHarness(catalog),rows=()=>ui.nodes.get('catalog-list').children;
 const collator=new Intl.Collator('ru',{numeric:true,sensitivity:'base'});
 for(const button of ui.sortButtons){
  const key=button.dataset.catalogSort;
  for(const direction of (key==='subject'?[-1,1]:[1,-1])){
   button.dispatch('click');
   const expected=[...catalog].sort((a,b)=>(key==='count'?a.count-b.count:key==='topicCount'?a.topicCount-b.topicCount:key.startsWith('level-')?a.levels[Number(key.at(-1))-1]-b.levels[Number(key.at(-1))-1]:key==='languages'?collator.compare((a.languages||[]).join(','),(b.languages||[]).join(',')):collator.compare(a.metadata[key],b.metadata[key]))*direction||catalog.indexOf(a)-catalog.indexOf(b));
   assert.deepEqual(rows().map(row=>row.children.map(cell=>cell.textContent)),expected.map(item=>[item.metadata.subject,item.metadata.topic,item.metadata.education_level,(item.languages||[]).join(', '),String(item.topicCount),String(item.count),...item.levels.map(String)]));
   assert.equal(button.parentElement.attributes['aria-sort'],direction===1?'ascending':'descending');
  }
 }
 assert.equal(ui.parseCalls,0);
 assert.equal(ui.nodes.get('catalog-count').textContent,'Наборов: 4');
 ui.nodes.get('filter-topic').value='Ядро';
 ui.nodes.get('filter-subject').value='Математика';ui.nodes.get('filter-subject').dispatch('change');
 assert.equal(ui.nodes.get('filter-topic').value,'','changing subject clears an unavailable topic');
 assert.equal(rows().length,3);assert.equal(ui.nodes.get('catalog-count').textContent,'Наборов: 3');
 ui.nodes.get('filter-level').value='Эксперт';ui.nodes.get('filter-level').dispatch('change');
 assert.equal(ui.nodes.get('catalog-count').textContent,'Наборов: 0');assert.equal(rows()[0].children[0].colSpan,11);
 ui.nodes.get('filter-reset').dispatch('click');assert.equal(rows().length,4);
 assert.equal(ui.sortButtons.at(-1).parentElement.attributes['aria-sort'],'descending');
});

test('row Enter/Space/click share atomic import; double click, cancellation and invalid input preserve answers',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes;
 n.get('catalog').open=true;
 n.get('catalog-list').children[0].dispatch('keydown',{key:'Enter'});await settle();
 assert.equal(ui.parseCalls,1);assert.equal(n.get('catalog').open,false);assert.equal(ui.doc.activeElement,n.get('deck-title'));
 n.get('length').value=2;n.get('settings').dispatch('submit');
 const active=ui.sessions[0];ui.choose(active.current.card.answer);n.get('answer-form').dispatch('submit');
 const snapshot=JSON.stringify(active);n.get('catalog').open=true;
 const row=n.get('catalog-list').children[1];row.dispatch('click');row.dispatch('click',{detail:2});await settle();
 assert.equal(ui.parseCalls,2);assert.equal(n.get('confirm-dialog').open,true);
 n.get('confirm-cancel').dispatch('click');await settle();
 assert.equal(JSON.stringify(active),snapshot);assert.equal(n.get('catalog').open,true);
 n.get('paste').value='invalid';n.get('paste-form').dispatch('submit');await settle();
 assert.equal(JSON.stringify(active),snapshot);assert.equal(n.get('catalog').open,true);assert.equal(n.get('import-error').hidden,false);
 row.dispatch('keydown',{key:' '});await settle();n.get('confirm-ok').dispatch('click');await settle();
 assert.equal(n.get('catalog').open,false);assert.equal(ui.doc.activeElement,n.get('deck-title'));
});

test('hint gates on committed correct learning outcome, resets next question and preserves diagnostic secrecy',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes;
 n.get('paste').value=catalogFixtures()[0].source;n.get('paste-form').dispatch('submit');await settle();
 n.get('length').value=2;n.get('settings').dispatch('submit');const active=ui.sessions[0];
 assert.equal(n.get('theory').disabled,true);assert.equal(n.get('theory').title,'Сначала ответьте или нажмите «Не знаю».');
 ui.choose(active.current.card.answer);assert.equal(n.get('hint').disabled,false);
 n.get('answer-form').dispatch('submit');assert.equal(n.get('hint').disabled,true);
 n.get('answer-form').dispatch('submit');assert.equal(n.get('hint').disabled,false);
 n.get('unknown').dispatch('click');assert.equal(n.get('hint').disabled,false);
 n.get('back').dispatch('click');ui.mode.value='diagnostic';n.get('length').value=2;n.get('settings').dispatch('submit');
 assert.equal(n.get('hint').disabled,true);n.get('unknown').dispatch('click');assert.equal(n.get('hint').disabled,true);assert.equal(n.get('theory').disabled,true);
});

/** Supply two simple v4 cards with deliberately distinct question/theory content and diagrams.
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
 n.get('paste').value=catalog[0].source;n.get('paste-form').dispatch('submit');await settle();
 n.get('length').value=1;n.get('settings').dispatch('submit');
 const active=ui.sessions[0];ui.choose(active.current.card.answer);n.get('answer-form').dispatch('submit');
 const snapshot=JSON.stringify(active);n.get('theory').dispatch('click');
 assert.equal(n.get('theory-body').textContent,'Текст только теории');
 assert.deepEqual(n.get('theory-body').children.map(node=>node.diagram.id),['theory']);
 assert.equal(n.has('theory-question'),false);assert.equal(JSON.stringify(active),snapshot);
 n.get('theory-close').dispatch('click');n.get('answer-form').dispatch('submit');
 const review=n.get('review').children[0],actions=review.children.find(node=>node.className==='actions');
 assert.equal(actions.children[0].disabled,false,'results keep hints even after correct answers');
 actions.children[1].dispatch('click');assert.equal(n.get('theory-body').textContent,'Текст только теории');assert.equal(n.get('theory-body').children[0].diagram.id,'theory');
 n.get('theory-close').dispatch('click');
 catalog[1].source=theoryFixture('—');n.get('catalog-list').children[0].dispatch('click');await settle();
 n.get('length').value=2;n.get('settings').dispatch('submit');assert.equal(n.get('hint').disabled,true);assert.equal(n.has('hint-unavailable'),false);
});

test('newer catalog selection supersedes an earlier unresolved selection without applying its deck',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes,rows=n.get('catalog-list').children;
 n.get('catalog').open=true;rows[0].dispatch('keydown',{key:'Enter'});rows[1].dispatch('keydown',{key:' '});await settle();
 assert.equal(ui.parseCalls,1);assert.equal(n.get('deck-title').textContent,'Набор 2');assert.equal(n.get('catalog').open,false);
});

test('legacy import is rejected before replacing the current practice',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes;
 n.get('catalog-list').children[0].dispatch('click');await settle();n.get('settings').dispatch('submit');const snapshot=JSON.stringify(ui.sessions[0]);
 n.get('paste').value=catalogFixtures()[0].source.replace('adaptive-cards-v6','adaptive-cards-v2');n.get('paste-form').dispatch('submit');await settle();
 assert.match(n.get('import-error').textContent,/только adaptive-cards-v6/);assert.equal(JSON.stringify(ui.sessions[0]),snapshot);assert.equal(n.get('confirm-dialog').open,undefined);
});
test('hint shows only its own text and diagram and preserves the pending answer',async()=>{
 const ui=uiHarness(catalogFixtures()),n=ui.nodes;
 const withHint=theoryFixture('Ориентир',true);
 n.get('paste').value=withHint;n.get('paste-form').dispatch('submit');await settle();
 n.get('length').value=2;n.get('settings').dispatch('submit');const active=ui.sessions[0];
 const choice=active.current.options[1].id;ui.choose(choice);const before=active.summary(),state={...active.states.topic};
 n.get('hint').dispatch('click');
 assert.equal(n.has('hint-question'),false);assert.equal(n.get('hint-body').textContent,'Ориентир');
 assert.deepEqual(n.get('hint-body').children.map(node=>node.diagram.target),['hint']);
 assert.equal(active.current.hintUsed,true);assert.deepEqual(active.summary(),before);assert.deepEqual(active.states.topic,state);n.get('hint-close').dispatch('click');
 n.get('answer-form').dispatch('submit');assert.equal(active.records[0].choice,choice);assert.equal(active.records[0].independent,false);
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
 n.get('paste').value=source;n.get('paste-form').dispatch('submit');await settle();
 n.get('length').value=2;n.get('settings').dispatch('submit');const active=ui.sessions[0];
 assert.ok(ui.renderCalls.every(call=>call.format==='adaptive-cards-v6'));
 assert.ok(ui.renderCalls.every(call=>!call.text.includes('secret-skill')&&!call.text.includes('Секретное')));
 ui.choose('b');n.get('hint').dispatch('click');n.get('hint-close').dispatch('click');n.get('answer-form').dispatch('submit');
 assert.equal(active.records[0].independent,false);const snapshot=JSON.stringify(active);
 n.get('hint').dispatch('click');assert.equal(JSON.stringify(active),snapshot);n.get('hint-close').dispatch('click');
 n.get('theory').dispatch('click');n.get('theory-close').dispatch('click');n.get('explain').dispatch('click');n.get('explanation-close').dispatch('click');
 n.get('answer-form').dispatch('submit');ui.choose('a');n.get('answer-form').dispatch('submit');assert.equal(active.records[1].independent,true);
 n.get('answer-form').dispatch('submit');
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
 n.get('catalog-list').children[0].dispatch('click');await settle();
 assert.equal(n.get('footer-test').textContent,'Тест: test-1.md');assert.equal(n.get('footer-card').textContent,'');
 n.get('length').value=2;n.get('settings').dispatch('submit');const active=ui.sessions[0];
 assert.equal(n.get('footer-card').textContent,'Карточка: '+active.current.card.id);
 n.get('unknown').dispatch('click');const identity=n.get('footer-test').textContent,card=n.get('footer-card').textContent;
 n.get('catalog-list').children[1].dispatch('click');await settle();n.get('confirm-cancel').dispatch('click');await settle();
 assert.equal(n.get('footer-test').textContent,identity);assert.equal(n.get('footer-card').textContent,card);
 n.get('paste').value='invalid';n.get('paste-form').dispatch('submit');await settle();
 assert.equal(n.get('footer-test').textContent,identity);assert.equal(n.get('footer-card').textContent,card);
 n.get('answer-form').dispatch('submit');assert.equal(n.get('footer-card').textContent,'Карточка: '+active.current.card.id);
 n.get('unknown').dispatch('click');n.get('answer-form').dispatch('submit');assert.equal(n.get('footer-card').textContent,'');
 n.get('paste').value=catalog[0].source;n.get('paste-form').dispatch('submit');await settle();
 const pasted=n.get('footer-test').textContent;assert.match(pasted,/^Тест: text-[0-9a-f]{16}-[0-9]+$/);
 n.get('paste').value='\uFEFF'+catalog[0].source.replace(/\r?\n/g,'\r\n');n.get('paste-form').dispatch('submit');await settle();
 assert.equal(n.get('footer-test').textContent,pasted,'line endings and BOM do not change content identity');
});

test('file/drop identity is a basename and an older file read cannot replace a newer import',async()=>{
 const catalog=catalogFixtures(),ui=uiHarness(catalog),n=ui.nodes;
 const bytes=source=>new TextEncoder().encode(source).buffer;
 let resolveOld;
 n.get('file').files=[{name:'old.md',size:100,arrayBuffer:()=>new Promise(resolve=>{resolveOld=resolve;})}];
 n.get('file').dispatch('change');
 n.get('paste').value=catalog[1].source;n.get('paste-form').dispatch('submit');await settle();
 const current=n.get('footer-test').textContent;resolveOld(bytes(catalog[0].source));await settle();
 assert.equal(n.get('footer-test').textContent,current);
 n.get('drop-zone').dispatch('drop',{dataTransfer:{files:[{name:'folder\\source.markdown',size:100,arrayBuffer:async()=>bytes(catalog[0].source)}]}});await settle();
 assert.equal(n.get('footer-test').textContent,'Тест: source.markdown');
 n.get('file').files=[{name:'chosen.md',size:100,arrayBuffer:async()=>bytes(catalog[1].source)}];n.get('file').dispatch('change');await settle();
 assert.equal(n.get('footer-test').textContent,'Тест: chosen.md');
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
 n.get('answer-indicator').focus();ui.resize(true);assert.equal(ui.doc.activeElement,n.get('answer-indicator'));
 ui.resize(false);assert.equal(n.get('question-panel').parentElement,n.get('question-grid'));assert.equal(ui.doc.activeElement,n.get('answer-indicator'));
});
