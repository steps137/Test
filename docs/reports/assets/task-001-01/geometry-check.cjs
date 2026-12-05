/** Independent arithmetic oracles for the 36 existing geometry answers; no source mutation. */
const fs=require('node:fs'),assert=require('node:assert/strict'),core=require('../../../../src/core.js');
const deck=core.parseDocument(fs.readFileSync('examples/geometry.md','utf8'));
const degree=n=>n+'°',cm=n=>n+' см',area=n=>n+' см²',pi=n=>n+'π';
const expected=[
 degree(180-40-60),degree(90-35),degree((180-40)/2),degree(180/3),cm(Math.hypot(6,8)),degree(180-2*50),degree(120-45),degree(180/(1+2+3)*3),cm(Math.sqrt(13**2-5**2)),cm(Math.sqrt(5**2-(6/2)**2)),cm(10/2),cm(15*3/5),
 area(7*4),area(6**2),area(8*5/2),area(pi(3**2)),area(9*4),area((6+10)/2*5),area(6*8/2),cm(2*30/12),cm((9*12/2)/((9+12+Math.hypot(9,12))/2)),area(6*(6/2)/2+'√3'),area(10**2/2),3**2+':'+5**2,
 cm(14/2),cm(pi(2*4)),area(pi((10/2)**2)),degree(120),degree(80/2),degree(35*2),cm(pi(2*8*90/360)),area(pi(6**2*60/360)),cm(Math.hypot(16/2,6)),cm(Math.sqrt(13**2-12**2)),cm(6*5),cm(3*8/4)
];
const normalize=text=>text.replaceAll('$','').replaceAll('^\\circ','°').replaceAll('\\pi','π').replace(/\\sqrt\{([^}]+)\}/g,'√$1');
const results=deck.cards.map((card,i)=>{const actual=normalize(card.options.find(x=>x.id===card.answer).text);assert.equal(actual,expected[i],card.id);return {id:card.id,expected:expected[i],actual};});
assert.equal(results.length,36);
console.log(JSON.stringify({checked:results.length,results},null,2));
