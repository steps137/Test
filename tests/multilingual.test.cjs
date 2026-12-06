/** Catalog grouping validates real parsed fixture variants without translating production banks. */
'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const {parseDocument}=require('../src/core.js');
const {buildCatalog}=require('../scripts/build.cjs');
const source=fs.readFileSync('tests/fixtures/legacy-v3.md','utf8');
const read=file=>{const deck=parseDocument(source);return {source,filename:file.split('/').at(-1),deck,metadata:deck.metadata,count:deck.cards.length,levels:[1,1,1,1,1]};};
function config(languages,baseLanguage=languages[0]) {return [{id:'sample',baseLanguage,files:languages.map(lang=>'app/tests/sample-'+lang+'.md')}];}
test('one/two/three variants remain one logical test with explicit non-Russian base and ordered availability',()=>{
 for(const languages of [['en'],['ua','en'],['ru','ua','en']]) {
  const [entry]=buildCatalog(config(languages),read);
  assert.equal(entry.id,'sample');assert.equal(entry.baseLanguage,languages[0]);
  assert.deepEqual(entry.languages,['en','ua','ru'].filter(lang=>languages.includes(lang)));
  assert.equal(entry.count,parseDocument(source).cards.length);
  assert.equal(Object.keys(entry.variants).length,languages.length);
  assert.ok(!('deck' in entry.variants[languages[0]]));
 }
});
test('duplicate identity, duplicate/unknown suffix, mismatched identity and missing base fail',()=>{
 const one=config(['en'])[0];
 for(const invalid of [[one,one],config(['en','en']),config(['eu']),config(['en'],'ru'),[{...one,files:['app/tests/other-en.md']}],[{...one,files:['../sample-en.md']}]])assert.throws(()=>buildCatalog(invalid,read));
});
test('translated prose may differ but IDs, levels, keys, links and complete composition must match',()=>{
 for(const mutation of [d=>d.cards.pop(),d=>d.cards[0].level++,d=>d.cards[0].id='changed',d=>d.cards[0].answer=d.cards[0].options.find(o=>o.id!==d.cards[0].answer).id,d=>d.cards[0].topicId='other',d=>d.cards[0].theoryRefs=['other']]) {
  assert.throws(()=>buildCatalog(config(['en','ua']),file=>{const result=read(file);if(file.endsWith('-ua.md'))mutation(result.deck);return result;}),/structure differs/);
 }
 assert.equal(buildCatalog(config(['en','ua']),file=>{const result=read(file);result.deck.cards[0].question=file.endsWith('-ua.md')?'Запитання':'Question';return result;}).length,1);
 assert.throws(()=>buildCatalog(config(['en','ua']),file=>{if(file.endsWith('-ua.md'))parseDocument('corrupt');return read(file);}));
});
test('three small v6 language files validate and preserve complete five-level composition',()=>{
 const [group]=buildCatalog(config(['ru','ua','en'],'ua'),file=>{
  const language=/-(en|ua|ru)\.md$/.exec(file)[1];
  const source=fs.readFileSync('tests/fixtures/multilingual-'+language+'.md','utf8'),deck=parseDocument(source);
  return {source,deck,filename:file.split('/').at(-1),metadata:deck.metadata,count:deck.cards.length,levels:[1,2,3,4,5].map(level=>deck.cards.filter(card=>card.level===level).length)};
 });
 assert.equal(group.baseLanguage,'ua');assert.equal(group.count,5);assert.deepEqual(group.levels,[1,1,1,1,1]);
 assert.equal(Object.values(group.variants).reduce((sum,v)=>sum+v.count,0),15);assert.equal(group.count,5,'translated copies do not inflate the logical count');
});
