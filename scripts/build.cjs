/** Assemble standalone HTML, validated v6 catalog and pinned local KaTeX; build performs no network I/O. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {parseDocument} = require('../src/core.js');
const root = path.resolve(__dirname,'..');

/** Read project text with stable LF endings across Windows and Unix checkouts.
 * @param {string} file - Absolute local source path.
 * @returns {string} UTF-8 text normalized to LF.
 */
function readText(file) {return fs.readFileSync(file,'utf8').replace(/\r\n?/g,'\n');}

/** Verify the pinned distribution and inline WOFF2 resources without runtime file or network requests.
 * @returns {{script:string,css:string,license:string}} Trusted vendor code, self-contained CSS and license comment.
 * @throws {Error} For version/hash mismatch, unsafe paths or unresolved CSS resources.
 */
function katexAssets() {
    const directory=path.join(root,'vendor/katex');
    const manifest=JSON.parse(readText(path.join(directory,'manifest.json')).replace(/^\uFEFF/,''));
    if(manifest.package!=='katex' || manifest.version!=='0.19.1')throw new Error('Unexpected KaTeX version');
    for(const file of manifest.files) {
        if(!/^(?:katex\.min\.(?:js|css)|LICENSE|package\.json|fonts\/KaTeX_[A-Za-z0-9_-]+\.woff2)$/.test(file.path))throw new Error('Unsafe KaTeX path');
        const bytes=fs.readFileSync(path.join(directory,file.path));
        if(bytes.length!==file.bytes || crypto.createHash('sha256').update(bytes).digest('hex')!==file.sha256)throw new Error('KaTeX checksum mismatch: '+file.path);
    }
    let css=readText(path.join(directory,'katex.min.css'));
    css=css.replace(/src:([^;}]+)(;|(?=\}))/g,(declaration,sources)=>{
        const font=/url\((?:["']?)(fonts\/KaTeX_[A-Za-z0-9_-]+\.woff2)(?:["']?)\)\s*format\(["']woff2["']\)/.exec(sources);
        if(!font || !manifest.files.some(file=>file.path===font[1]))throw new Error('Unverified KaTeX font');
        const encoded=fs.readFileSync(path.join(directory,font[1])).toString('base64');
        return 'src:url(data:font/woff2;base64,'+encoded+') format("woff2");';
    });
    if([...css.matchAll(/url\(([^)]+)\)/g)].some(match=>!match[1].startsWith('data:font/woff2;base64,')))throw new Error('External KaTeX CSS resource');
    const script=readText(path.join(directory,'katex.min.js'));
    if(/<\/script/i.test(script))throw new Error('Unsafe KaTeX script terminator');
    const license=readText(path.join(directory,'LICENSE')).replaceAll('--','—');
    return {script,css,license:'<!-- KaTeX 0.19.1 — '+license+' -->'};
}

/** Load an allowlisted local deck and derive the complete catalog record.
 * @param {string} file - Relative app/tests/*.md path from the catalog configuration.
 * @returns {{source:string,filename:string,metadata:object,topicCount:number,count:number,levels:Array<number>}} Validated record; levels indexes 0–4 count actual difficulties 1–5.
 * @throws {Error} For unsafe/missing paths, malformed cards or incomplete catalog metadata.
 */
function readCatalogEntry(file) {
    if(typeof file!=='string' || !/^app\/tests\/[a-z0-9-]+-(en|ua|ru)\.md$/.test(file)) throw new Error('Unsafe catalog path');
    const absolute=path.join(root,file);
    for(let current=absolute;current!==root;current=path.dirname(current)) {
        if(fs.lstatSync(current).isSymbolicLink()) throw new Error('Linked catalog path: '+file);
    }
    if(!fs.statSync(absolute).isFile() || fs.realpathSync(absolute)!==absolute) throw new Error('Unsafe catalog file: '+file);
    const source=readText(path.join(root,file));
    const deck=parseDocument(source);
    for(const key of ['subject','topic','education_level']) if(!deck.metadata[key]) throw new Error(file+': catalog requires '+key);
    const levels=[1,2,3,4,5].map(level=>deck.cards.filter(card=>card.level===level).length);
    return {source,filename:path.basename(file),metadata:deck.metadata,topicCount:deck.topics.length,count:deck.cards.length,levels,deck};
}

/** Project only invariants a translation must preserve; authored prose is deliberately absent.
 * @param {object} deck - Parsed language variant.
 * @returns {object} Stable identities, keys, levels, links and figure geometry.
 */
function structure(deck) {
    const figures=items=>items.map(({description,caption,...figure})=>({...figure,shapes:figure.shapes.map(shape=>{const copy={...shape};if(copy.type==='label')delete copy.text;return copy;})}));
    return {format:deck.metadata.format,topics:deck.topics.map(t=>t.id),cards:deck.cards.map(c=>({id:c.id,topicId:c.topicId,level:c.level,skill:c.skill?.id??null,options:c.options.map(o=>o.id),answer:c.answer,hint:c.hint!==null,theory:c.theory!==null,theoryRefs:c.theoryRefs,errors:c.errors.map(e=>e.id),illustrations:figures(c.illustrations)})),articles:deck.theoryLibrary.map(a=>({id:a.id,illustrations:figures(a.illustrations)}))};
}

/** Group validated variants by explicit stable identity and require translation parity.
 * @param {Array<object>} config - Records {id,baseLanguage,files}; no duplicated metadata.
 * @param {Function} read - Validating file reader (injectable for fixture tests).
 * @returns {Array<object>} One catalog row per logical test, with ordered variants.
 * @throws {Error} On identity collisions, missing base, invalid language or divergent structure.
 */
function buildCatalog(config,read=readCatalogEntry) {
    if(!Array.isArray(config)) throw new Error('Catalog must be an array');
    const ids=new Set(),usedFiles=new Set(),languages=['en','ua','ru'];
    return config.map(entry=>{
        if(!entry || Object.keys(entry).sort().join(',')!=='baseLanguage,files,id' || !/^[a-z][a-z0-9-]{0,63}$/.test(entry.id) || ids.has(entry.id) || !languages.includes(entry.baseLanguage) || !Array.isArray(entry.files) || !entry.files.length) throw new Error('Invalid or duplicate test identity');
        ids.add(entry.id);
        const variants={};
        for(const file of entry.files) {
            const language=languages.find(lang=>file===`app/tests/${entry.id}-${lang}.md`);
            if(!language || variants[language] || usedFiles.has(file.toLowerCase())) throw new Error('Invalid or duplicate language file: '+file);
            usedFiles.add(file.toLowerCase());variants[language]={...read(file),language};
        }
        const base=variants[entry.baseLanguage];
        if(!base) throw new Error('Missing base language: '+entry.id);
        const signature=JSON.stringify(structure(base.deck));
        for(const variant of Object.values(variants)) {
            if(JSON.stringify(structure(variant.deck))!==signature) throw new Error('Translation structure differs: '+variant.filename);
            delete variant.deck;
        }
        return {id:entry.id,baseLanguage:entry.baseLanguage,languages:languages.filter(lang=>variants[lang]),metadata:base.metadata,topicCount:base.topicCount,count:base.count,levels:base.levels,variants};
    });
}

/** Assemble without writing, deriving catalog metadata from each Markdown header.
 * @returns {string} Standalone HTML with sources and escaped catalog JSON.
 * @throws {Error} On unsafe paths, invalid decks, missing catalog metadata or unresolved markers.
 */
function assemble() {
    let html = readText(path.join(root,'src/shell.html'));
    const katex=katexAssets();
    html=html.replace('/* BUILD:KATEX_CSS */',()=>katex.css);
    html=html.replace('/* BUILD:KATEX */',()=>katex.script);
    html=html.replace('<!-- BUILD:KATEX_LICENSE -->',()=>katex.license);
    for (const [marker,file] of [['CSS','style.css'],['MESSAGES','messages.js'],['MATH','math.js'],['VECTOR','vector.js'],['VECTOR_RENDERER','vector-renderer.js'],['THEORY','theory.js'],['THEORY_RENDERER','theory-renderer.js'],['CORE','core.js'],['UI','ui.js']]) {
        const content = readText(path.join(root,'src',file));
        if (/<\/script/i.test(content)) throw new Error('Unsafe closing script tag in '+file);
        html = html.replace('/* BUILD:'+marker+' */',()=>content);
    }
    const files = JSON.parse(readText(path.join(root,'config/catalog.json')));
    const catalog = buildCatalog(files);
    /** Escape data for an inline script without allowing imported text to close the element.
     * @param {unknown} value - Build-time catalog or complete instruction text.
     * @returns {string} JSON safe for the shell's inline script context.
     */
    const serialize=value=>JSON.stringify(value).replaceAll('<','\\u003c').replaceAll('>','\\u003e').replaceAll('\u2028','\\u2028').replaceAll('\u2029','\\u2029');
    html=html.replace('/* BUILD:CATALOG */',()=>serialize(catalog));
    html=html.replace('/* BUILD:INSTRUCTION */',()=>serialize(readText(path.join(root,'docs/lib/CARDS_INSTRUCTION.md'))));
    if(/\/\* BUILD:/.test(html)) throw new Error('Unresolved build marker');
    return html;
}

if(require.main===module) {
    const html=assemble();
    fs.mkdirSync(path.join(root,'app'),{recursive:true});
    fs.writeFileSync(path.join(root,'app/flashcards.html'),html,'utf8');
    console.log('Built app/flashcards.html ('+Buffer.byteLength(html)+' bytes)');
}
module.exports={assemble,buildCatalog,katexAssets};
