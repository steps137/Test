/** Assemble standalone HTML and catalog from validated local v4/v3/v2 files; no network/dependencies. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {parseDocument} = require('../src/core.js');
const root = path.resolve(__dirname,'..');

/** Read project text with stable LF endings across Windows and Unix checkouts.
 * @param {string} file - Absolute local source path.
 * @returns {string} UTF-8 text normalized to LF.
 */
function readText(file) {return fs.readFileSync(file,'utf8').replace(/\r\n?/g,'\n');}

/** Load an allowlisted local deck and derive the complete catalog record.
 * @param {string} file - Relative examples/*.md path from the catalog configuration.
 * @returns {{source:string,filename:string,metadata:object,count:number,levels:Array<number>}} Validated record; levels indexes 0–4 count actual difficulties 1–5.
 * @throws {Error} For unsafe/missing paths, malformed cards or incomplete catalog metadata.
 */
function readCatalogEntry(file) {
    if(typeof file!=='string' || !/^examples\/[a-z0-9-]+\.md$/.test(file)) throw new Error('Unsafe catalog path');
    const source=readText(path.join(root,file));
    const deck=parseDocument(source);
    for(const key of ['subject','topic','education_level']) if(!deck.metadata[key]) throw new Error(file+': catalog requires '+key);
    const levels=[1,2,3,4,5].map(level=>deck.cards.filter(card=>card.level===level).length);
    return {source,filename:path.basename(file),metadata:deck.metadata,count:deck.cards.length,levels};
}

/** Assemble without writing, deriving catalog metadata from each Markdown header.
 * @returns {string} Standalone HTML with sources and escaped catalog JSON.
 * @throws {Error} On unsafe paths, invalid decks, missing catalog metadata or unresolved markers.
 */
function assemble() {
    let html = readText(path.join(root,'src/shell.html'));
    for (const [marker,file] of [['CSS','style.css'],['MATH','math.js'],['VECTOR','vector.js'],['VECTOR_RENDERER','vector-renderer.js'],['THEORY','theory.js'],['THEORY_RENDERER','theory-renderer.js'],['CORE','core.js'],['UI','ui.js']]) {
        const content = readText(path.join(root,'src',file));
        if (/<\/script/i.test(content)) throw new Error('Unsafe closing script tag in '+file);
        html = html.replace('/* BUILD:'+marker+' */',()=>content);
    }
    const files = JSON.parse(readText(path.join(root,'config/catalog.json')));
    const catalog = files.map(readCatalogEntry);
    const serialized=JSON.stringify(catalog).replaceAll('<','\\u003c').replaceAll('>','\\u003e').replaceAll('\u2028','\\u2028').replaceAll('\u2029','\\u2029');
    html=html.replace('/* BUILD:CATALOG */',()=>serialized);
    if(/\/\* BUILD:/.test(html)) throw new Error('Unresolved build marker');
    return html;
}

if(require.main===module) {
    const html=assemble();
    fs.mkdirSync(path.join(root,'app'),{recursive:true});
    fs.writeFileSync(path.join(root,'app/flashcards.html'),html,'utf8');
    console.log('Built app/flashcards.html ('+Buffer.byteLength(html)+' bytes)');
}
module.exports={assemble};
