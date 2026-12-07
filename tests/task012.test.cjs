/** Requirement-derived formula, packaging and preserved quantum-bank invariants for TASK_012. */
'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
const math=require('../src/math.js'),core=require('../src/core.js'),build=require('../scripts/build.cjs');
const format='adaptive-cards-v6';

test('v6 supports quantum notation, matrices, operators and display derivations',()=>{
    for(const source of [String.raw`\lvert\psi\rangle=N\left(3\lvert0\rangle+4i\lvert1\rangle\right)`,String.raw`i\hbar\frac{\partial\psi}{\partial t}=\hat H\psi`,String.raw`P=\int_a^b\lvert\psi(x)\rvert^2\,\mathrm{d}x`,String.raw`\begin{pmatrix}1&0\\0&-1\end{pmatrix}`,String.raw`\langle\psi\rvert\hat A\lvert\psi\rangle`,String.raw`\begin{aligned}x&=1+2\\&=3\end{aligned}`,String.raw`\sin^2\theta+\cos^2\theta=1`,String.raw`v=2\,\text{м/с}`]) {
        assert.equal(math.parseFormula(source,format).tag,'katex',source);
    }
    assert.equal(math.splitContent(String.raw`Cost: \$5. $\psi$; $$\frac{1}{\sqrt{2}}$$`,format).filter(p=>p.tree).length,2);
});

test('untrusted formulas reject active commands, macro definitions, malformed syntax and resource excess',()=>{
    for(const source of [String.raw`\href{https://example.com}{x}`,String.raw`\url{https://example.com}`,String.raw`\includegraphics{x}`,String.raw`\htmlClass{evil}{x}`,String.raw`\htmlStyle{color:red}{x}`,String.raw`\html@mathml{x}{y}`,String.raw`\def\a{\a}\a`,String.raw`\newcommand{\a}{x}\a`,String.raw`\input{x}`,String.raw`\require{html}`,String.raw`\unsupported`,String.raw`\frac{1}`,String.raw`\sqrt{}`,String.raw`\text{}`,String.raw`x^2^3`,'{'.repeat(21)+'x'+'}'.repeat(21),'x'.repeat(1001)]) {
        assert.throws(()=>math.parseFormula(source,format),undefined,source);
    }
    assert.doesNotThrow(()=>math.parseFormula(String.raw`\left\{x\right\}`,format));
    assert.throws(()=>math.parseFormula('\\left('.repeat(21)+'x'+'\\right)'.repeat(21),format));
    assert.throws(()=>math.splitContent('$x',format));
    assert.throws(()=>math.splitContent('$x$$',format));
});

test('display-only syntax is validated in the actual delimiter mode before import',()=>{
    for(const expression of [String.raw`x=1\tag{1}`,String.raw`\begin{equation}x=1\end{equation}`]) {
        assert.throws(()=>math.splitContent('$'+expression+'$',format));
        const [part]=math.splitContent('$$'+expression+'$$',format);
        assert.equal(part.display,true);assert.equal(part.tree.tag,'katex');
    }
});

test('a failed v6 formula import preserves the previous session',()=>{
    const source=require('./fixture-v6.cjs').practice(),deck=core.parseDocument(source);
    const session=new core.Session(deck,{topicIds:[deck.topics[0].id],length:1,mode:'learning'},()=>.2);
    const before=JSON.stringify(session);
    const broken=source.replace('### Question\n','### Question\n$\\href{https://example.com}{x}$\n');
    assert.throws(()=>core.parseDocument(broken));assert.equal(JSON.stringify(session),before);
});

test('vendor integrity and all 20 font faces survive standalone packaging without resource URLs',()=>{
    const assets=build.katexAssets();
    assert.equal((assets.css.match(/data:font\/woff2;base64,/g)||[]).length,20);
    assert.ok(!/url\((?!data:font\/woff2;base64,)/.test(assets.css));
    assert.ok(!/\.woff["')]|\.ttf["')]/.test(assets.css));
    assert.match(assets.license,/Copyright/);assert.match(assets.license,/MIT/);
    const html=build.assemble();
    assert.match(html,/font-src data:/);assert.match(html,/KaTeX 0\.19\.1/);
    assert.ok(!/<script[^>]+src=|<link[^>]+href=["'](?!data:)/.test(html));
});

test('quantum typesetting preserves original structure, keys, Skill, article identities and every figure',()=>{
    const deck=core.parseDocument(fs.readFileSync(require('node:path').join(__dirname,'../app/tests/quantum-mechanics-ru.md'),'utf8'));
    const structure={metadata:deck.metadata,topics:deck.topics,cards:deck.cards.map(c=>({id:c.id,topicId:c.topicId,level:c.level,skill:c.skill,options:c.options.map(o=>o.id),answer:c.answer,theoryRefs:c.theoryRefs,errors:c.errors.map(e=>e.id),illustrations:c.illustrations})),articles:deck.theoryLibrary.map(a=>({id:a.id,title:a.title,illustrations:a.illustrations}))};
    assert.equal(crypto.createHash('sha256').update(JSON.stringify(structure)).digest('hex'),'c550623cd4b29e3a45e212155757689a1f98668d2111ee29da77f75a4023f66f');
    assert.equal(deck.cards.length,24);assert.equal(deck.theoryLibrary.length,11);
});
