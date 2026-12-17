/** Locale selection and structured failures remain independent of DOM and bank language. */
'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const messages=require('../src/messages.js'),core=require('../src/core.js'),math=require('../src/math.js'),vector=require('../src/vector.js'),theory=require('../src/theory.js');
test('browser preferences map Ukrainian to ua, support regional tags and fall back to ru',()=>{
 for(const [input,expected]of [[['en-US'],'en'],[['uk-UA'],'ua'],[['ua'],'ua'],[['RU-ru'],'ru'],[['de','fr'],'ru'],[[],'ru'],[['de','en-GB'],'en']])assert.equal(messages.initialLanguage(input),expected);
 assert.equal(messages.htmlLanguage('ua'),'uk');assert.equal(messages.htmlLanguage(null),'und');
 assert.equal(messages.htmlLanguage('es'),'es');assert.equal(messages.initialLanguage(['es-ES','en-US']),'en');
});
test('errors preserve Error compatibility and nested context in every UI language',()=>{
 for(const action of [()=>core.parseDocument('bad'),()=>math.parseFormula('\\unsupported'),()=>vector.parseIllustrations('bad',{}),()=>theory.parseBody('![figure:missing]',[])]) {
  let error;try{action();}catch(caught){error=caught;}
  assert.ok(error instanceof Error);assert.ok(error.code);
  assert.equal(error.message,messages.formatError(error,'ru'));
  const en=messages.formatError(error,'en'),ua=messages.formatError(error,'ua');
  assert.ok(en.length>8&&ua.length>8);assert.notEqual(en,error.message);assert.notEqual(ua,error.message);
  assert.ok(!/[А-Яа-яЁё]/.test(en));
 }
 const source=fs.readFileSync('tests/fixtures/legacy-v3.md','utf8').replace('### Вопрос','### Missing');
 assert.throws(()=>core.parseDocument(source),error=>/Line/.test(messages.formatError(error,'en')));
 assert.equal(messages.formatError(new TypeError('private detail'),'en'),'The file could not be read or validated.');
});
