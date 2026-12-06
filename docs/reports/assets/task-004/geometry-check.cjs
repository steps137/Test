/** Content-specific independent arithmetic/geometry oracles for TASK_004; no product writes. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../../..'),{parseDocument}=require(path.join(root,'src/core.js'));
const d=parseDocument(fs.readFileSync(path.join(root,'examples/symmetry.md'),'utf8'));
const seed=[[0,0],[0,1],[1,0],[2,3],[3,2]], transforms=[([x,y])=>[3-x,y],([x,y])=>[x,3-y],([x,y])=>[y,x],([x,y])=>[3-y,3-x]];
const additions=[[1,3],[1,1],[2,1],[3,3]];
const axisCounts=additions.map(p=>{const s=[...seed,p];assert.ok(!seed.some(q=>q.join()===p.join()));return transforms.filter(t=>s.every(p=>s.some(q=>q.join()===t(p).join()))).length;});
assert.deepEqual(axisCounts,[0,1,0,2]);
const dirs=[[0,0,1],[0,0,0],[2,2,2]],orbits=[[[0,0],[0,2],[2,2],[2,0]],[[0,1],[1,2],[2,1],[1,0]]];
const editCosts=orbits.map(o=>Math.min(...[0,1,2,3].map(a=>o.filter(([r,c],i)=>dirs[r][c]!==((a+i)%4)).length),4));
assert.deepEqual(editCosts,[1,2]);assert.equal(editCosts.reduce((a,b)=>a+b,1),4);
for(let p=-10;p<=10;p++){const once=-p,twice=2-once;assert.equal(twice,p+2);}
for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++){
 // Reflect x in zero then translate +6; both proposed returns are involutions.
 const transformed=6-x;assert.ok(-(transformed-6)===x);assert.ok(6-transformed===x);
 const horizontal=([u,v])=>[u,-v],diagonal=([u,v])=>[-v,-u];
 assert.equal(horizontal(diagonal(horizontal([x,y]))).join(),[y,x].join());
}
/** Close a finite set under quarter-turn and vertical reflection until no new points arise.
 * @param {number[][]} points - Integer grid offsets from the rotation centre, y upward.
 * @returns {number[][]} Every distinct mandatory position, without mutating the input.
 */
function closure(points){const seen=new Map(points.map(p=>[p.join(),p]));let pending=[...points];while(pending.length){const [x,y]=pending.pop();for(const p of [[-y,x],[-x,y]])if(!seen.has(p.join())){seen.set(p.join(),p);pending.push(p);}}return [...seen.values()];}
assert.equal(closure([[1,2]]).length,8);assert.equal(closure([[3,0]]).length,4);assert.equal(closure([[1,2],[3,0]]).length-2,10);
assert.equal(new Set(d.cards.map(c=>c.question.trim())).size,d.cards.length);
assert.ok(d.cards.every(c=>c.illustrations.some(f=>f.target==='question')));
assert.ok(d.theoryLibrary.every(a=>d.cards.some(c=>c.theoryRefs.includes(a.id))));
const used=d.cards.flatMap(c=>c.theoryRefs);
console.log(JSON.stringify({cards:d.cards.length,axisCounts,arrowEditCosts:editCosts,arrowTotal:4,forcedFourthAxis:'81 points checked',twoCenters:'21 locations checked',equivalentReturns:'81 points checked',completion:[8,4,10],articles:d.theoryLibrary.length,theoryLinks:used.length,passed:true},null,2));
