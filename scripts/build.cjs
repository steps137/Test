/** Assemble standalone HTML, validated v6 catalog and pinned local KaTeX; build performs no network I/O. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {parseDocument} = require('../src/core.js');
const {contentLanguages} = require('../src/messages.js');
const {buildLectures} = require('./build-lectures.cjs');
const {buildCatalog: groupCatalog, readCatalogSource} = require('./build-catalog.cjs');
const {templateSlots, serializeInline} = require('./build-study-unit.cjs');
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
    if(typeof file!=='string' || !new RegExp('^app/tests/[a-z0-9-]+-(' + contentLanguages.join('|') + ')\\.md$').test(file)) throw new Error('Unsafe catalog path');
    const absolute=path.join(root,file);
    for(let current=absolute;current!==root;current=path.dirname(current)) {
        if(fs.lstatSync(current).isSymbolicLink()) throw new Error('Linked catalog path: '+file);
    }
    if(!fs.statSync(absolute).isFile() || fs.realpathSync(absolute)!==absolute) throw new Error('Unsafe catalog file: '+file);
    return readCatalogSource(readText(absolute), path.basename(file));
}

/** Group local bank variants with the same catalog contract as portable builds. */
function buildCatalog(config,read=readCatalogEntry) {
    return groupCatalog(config,read);
}

/** Render the shared offline shell from project sources and pinned KaTeX assets. */
function renderShell(content) {
    let html = readText(path.join(root,'src/shell.html'));
    const katex=katexAssets();
    html=html.replace('/* BUILD:KATEX_CSS */',()=>katex.css);
    html=html.replace('/* BUILD:KATEX */',()=>katex.script);
    html=html.replace('<!-- BUILD:KATEX_LICENSE -->',()=>katex.license);
    for (const [marker,file] of [['CSS','style.css'],['MESSAGES','messages.js'],['MATH','math.js'],['VECTOR','vector.js'],['VECTOR_RENDERER','vector-renderer.js'],['THEORY','theory.js'],['THEORY_RENDERER','theory-renderer.js'],['CORE','core.js'],['LECTURE','lecture.js'],['LECTURE_PLAYER','lecture-player.js'],['UI','ui.js']]) {
        const content = readText(path.join(root,'src',file));
        if (/<\/script/i.test(content)) throw new Error('Unsafe closing script tag in '+file);
        html = html.replace('/* BUILD:'+marker+' */',()=>content);
    }
    for (const [name,value] of Object.entries(content)) {
        const marker=`/* BUILD:${name} */`;
        if (!html.includes(marker)) throw new Error('Missing build marker: '+name);
        html=html.replace(marker,()=>value);
    }
    if(/\/\* BUILD:/.test(html)) throw new Error('Unresolved build marker');
    return html;
}

/** Assemble the released catalog HTML without writing it. */
function assemble() {
    const files=JSON.parse(readText(path.join(root,'config/catalog.json')));
    const catalog=buildCatalog(files);
    const authoringZip=fs.readFileSync(path.join(root,'docs/lib/zip/card-bank-authoring.zip'));
    return renderShell({
        CATALOG: serializeInline(catalog),
        LECTURES: serializeInline(buildLectures(root,catalog,parseDocument)),
        STANDALONE_LECTURE: 'null',
        AUTHORING_ZIP: JSON.stringify(authoringZip.toString('base64')),
    });
}

/** Render the same offline app with empty content slots for the portable skill. */
function assembleStudyUnitTemplate() {
    return renderShell({...templateSlots,AUTHORING_ZIP:'""'});
}

if(require.main===module) {
    const html=assemble();
    fs.mkdirSync(path.join(root,'app'),{recursive:true});
    fs.writeFileSync(path.join(root,'app/flashcards.html'),html,'utf8');
    console.log('Built app/flashcards.html ('+Buffer.byteLength(html)+' bytes)');
}
module.exports={assemble,assembleStudyUnitTemplate,buildCatalog,katexAssets};
