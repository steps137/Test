/** Dependency-free integrity and static-reference verification, scoped to an installable skill. */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { lstat, readFile, readdir, realpath } from 'node:fs/promises';
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Required deliverable paths; manifest.json separately covers its own exact inventory. */
export const REQUIRED_SKILL_FILES = [
    'SKILL.md', 'README.md', 'acceptance.md', 'package.json', 'verify.mjs', 'serve.mjs',
    'references/components.md', 'references/control-pairs.md', 'references/browser-checks.md',
    'examples/index.html', 'examples/pairs.html', 'examples/demo.js', 'examples/demo.css', 'examples/pairs.css',
    'assets/layout.css', 'assets/themes.css', 'assets/icons.js', 'assets/preferences.js', 'assets/splitters.js',
    'assets/fonts/fonts.css', ...[400, 600, 700, 800].map(weight => `assets/fonts/nunito-${weight}.woff2`),
    'assets/fonts/OFL.txt', 'licenses/OFL.txt', 'licenses/PROVENANCE.md',
];

/** Verifies exact bytes and local links. Owner documents may use the package root; skill files cannot leave their subtree.
 * External documentation URLs are inventoried without fetching; external runtime dependencies are errors.
 * @param {string} directory - Manifest directory; defaults to this skill.
 * @returns {Promise<object>} Manifest plus non-persisted verification observations.
 * @throws {Error} For invalid inventory, changed bytes, broken/escaping links, missing OFL or runtime resources.
 */
export async function verify(directory = fileURLToPath(new URL('.', import.meta.url))) {
    const root = resolve(directory);
    await assertPhysical(root);
    const manifest = JSON.parse(await readFile(resolve(root, 'manifest.json'), 'utf8'));
    assert.equal(manifest.schemaVersion, 2, 'manifest schema');
    assert.ok(['skill', 'candidate'].includes(manifest.kind), 'manifest kind');
    assert.equal(manifest.candidateVersion, '0.1.1');
    assert.equal(manifest.applicationVersion, '0.3.0');
    assert.ok(Array.isArray(manifest.files) && manifest.files.length, 'non-empty manifest');
    const listed = manifest.files.map(file => file.path);
    for (const name of listed) assertLocalName(name);
    assert.equal(new Set(listed.map(name => name.toLowerCase())).size, listed.length, 'duplicate/case-colliding paths');
    assert.deepEqual((await inventory(root)).sort(), [...listed, 'manifest.json'].sort(), 'exact allowlist');
    const texts = new Map();
    for (const file of manifest.files) {
        const bytes = await readFile(resolve(root, file.path));
        assert.equal(bytes.length, file.bytes, file.path);
        assert.equal(createHash('sha256').update(bytes).digest('hex'), file.sha256, file.path);
        if (/\.(md|html|css|js|mjs|txt)$/.test(file.path)) texts.set(file.path, bytes.toString('utf8'));
    }
    assert.equal(JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8')).version, manifest.candidateVersion, 'package version');
    if (manifest.kind === 'skill') {
        for (const name of REQUIRED_SKILL_FILES) assert.ok(listed.includes(name), 'required skill file: ' + name);
        assert.match(texts.get('SKILL.md'), /^---\r?\nname: ui-web-design\r?\ndescription: .+\r?\n---/);
        assert.match(await readFile(resolve(root, 'licenses/OFL.txt'), 'utf8'), /SIL OPEN FONT LICENSE.*Version 1\.1/s);
        assert.deepEqual(await readFile(resolve(root, 'assets/fonts/OFL.txt')), await readFile(resolve(root, 'licenses/OFL.txt')), 'font OFL copy');
        for (const weight of [400, 600, 700, 800]) assert.equal((await readFile(resolve(root, `assets/fonts/nunito-${weight}.woff2`))).subarray(0, 4).toString(), 'wOF2', 'WOFF2 signature');
    }
    const external = [], builtins = [], references = [];
    let markdownReferences = 0;
    for (const [name, text] of texts) {
        const full = resolve(root, name);
        const boundary = manifest.kind === 'candidate' && name.startsWith('skills/ui-web-design/') ? resolve(root, 'skills/ui-web-design') : root;
        for (const ref of extractReferences(name, text)) {
            const value = ref.value;
            if (/^node:/.test(value) && name.endsWith('.mjs') && ref.kind === 'module') { builtins.push({ from: name, reference: value }); continue; }
            if (/^(?:https?:|mailto:|\/\/)/i.test(value)) {
                assert.equal(ref.kind, 'reference', `external dependency: ${name} -> ${value}`);
                external.push({ from: name, reference: value, fetched: false }); continue;
            }
            if (/^data:/i.test(value)) { assert.notEqual(ref.kind, 'module', 'data module import'); continue; }
            assert.ok(!/^[a-z][\w+.-]*:/i.test(value) && !value.includes('\\'), `nonportable reference: ${name} -> ${value}`);
            const [pathname, fragment = ''] = value.split('#', 2);
            const decoded = decodeURIComponent(pathname.split('?')[0]);
            assert.ok(!decoded.includes('\\') && !decoded.includes('\0'), 'invalid decoded path: ' + value);
            if (ref.markdown) assert.ok(!decoded.startsWith('/'), 'absolute Markdown path: ' + value);
            if (ref.kind === 'module') assert.ok(decoded.startsWith('.') || decoded.startsWith('/'), 'bare module dependency: ' + value);
            const target = !decoded ? full : decoded === '/' ? resolve(boundary, 'examples/index.html') : decoded.startsWith('/') ? resolve(boundary, '.' + decoded) : resolve(dirname(full), decoded);
            assertInside(target, boundary, `${name} -> ${value}`);
            const targetName = relative(root, target).split(sep).join('/');
            const stat = await lstat(target).catch(() => null);
            assert.ok(stat, `missing local reference: ${name} -> ${value}`);
            assert.ok(!stat.isSymbolicLink(), 'link target: ' + value);
            assert.ok(listed.includes(targetName) || targetName === 'manifest.json' || stat.isDirectory() && (target === root || listed.some(item => item.startsWith(targetName + '/'))), `unlisted dependency: ${name} -> ${value}`);
            if (fragment && /\.(md|html)$/.test(targetName)) assert.ok(documentAnchors(texts.get(targetName) ?? await readFile(target, 'utf8'), targetName).has(decodeURIComponent(fragment)), `missing anchor: ${name} -> ${value}`);
            if (ref.markdown) markdownReferences++;
            references.push({ from: name, reference: value, target: targetName || '.', boundary: relative(root, boundary).split(sep).join('/') || '.' });
        }
    }
    if (manifest.kind === 'candidate') await verify(resolve(root, 'skills/ui-web-design'));
    return { ...manifest, verification: { localReferences: references.length, markdownReferences, references,
        externalReferences: uniqueReferences(external), nodeBuiltins: uniqueReferences(builtins),
        analysis: 'static literal references; browser execution/rendering NOT_VERIFIED' } };
}

/** Extracts supported static references; fenced snippets are not live Markdown links.
 * @param {string} name - Manifest-relative name.
 * @param {string} text - UTF-8 contents.
 * @returns {object[]} Typed references.
 */
function extractReferences(name, text) {
    const result = [];
    const add = (value, kind, markdown = false) => result.push({ value, kind, markdown });
    if (name.endsWith('.txt')) {
        for (const match of text.matchAll(/https?:\/\/[^\s<>"'`)]+/g)) add(match[0], 'reference');
    } else if (name.endsWith('.md')) {
        const prose = text.replace(/^\s*```[^\n]*\r?\n[\s\S]*?^\s*```\s*$/gm, '');
        const codeRanges = [...prose.matchAll(/(`+)[\s\S]*?\1/g)].map(match => [match.index, match.index + match[0].length]);
        const inCode = offset => codeRanges.some(([start, end]) => offset >= start && offset < end);
        // Keep code-formatted link labels, but exclude a whole example link enclosed in inline code.
        for (const match of prose.matchAll(/(!?)\[[^\]\n]+\]\(\s*(<[^>\n]+>|[^\s)]+)(?:\s+["'][^\n]*?["'])?\s*\)/g)) if (!inCode(match.index)) add(match[2].replace(/^<|>$/g, ''), match[1] ? 'asset' : 'reference', true);
        const definitions = new Map();
        for (const match of prose.matchAll(/^ {0,3}\[([^\]]+)\]:\s*(?:<([^>]+)>|(\S+))/gm)) { definitions.set(match[1].toLowerCase(), match[2] || match[3]); add(match[2] || match[3], 'reference', true); }
        for (const match of prose.matchAll(/(!?)\[([^\]\n]+)\]\[([^\]\n]*)\]/g)) {
            if (inCode(match.index)) continue;
            const key = (match[3] || match[2]).toLowerCase();
            assert.ok(definitions.has(key), 'undefined Markdown reference: ' + match[0]);
            add(definitions.get(key), match[1] ? 'asset' : 'reference', true);
        }
        for (const match of prose.matchAll(/<(https?:[^>]+|mailto:[^>]+)>/g)) add(match[1], 'reference', true);
        for (const match of text.matchAll(/https?:\/\/[^\s<>"'`)]+/g)) add(match[0], 'reference');
    } else if (name.endsWith('.html')) {
        const html = text.replace(/<!--[\s\S]*?-->/g, '');
        for (const tag of html.matchAll(/<([a-z][\w:-]*)\b([^>]+)>/gi)) for (const match of tag[2].matchAll(/\b(src|href|poster)\s*=\s*["']([^"']+)["']/gi)) add(match[2], tag[1].toLowerCase() === 'a' && match[1].toLowerCase() === 'href' ? 'reference' : 'asset');
        for (const match of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) result.push(...extractReferences('inline.js', match[1]));
        for (const match of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) result.push(...extractReferences('inline.css', match[1]));
    } else if (name.endsWith('.css')) {
        const css = text.replace(/\/\*[\s\S]*?\*\//g, '');
        for (const match of css.matchAll(/url\(\s*["']?([^\s)"']+)/g)) if (!match[1].startsWith('#')) add(match[1], 'asset');
        for (const match of css.matchAll(/@import\s+["']([^"']+)["']/g)) add(match[1], 'asset');
    } else {
        const tokens = jsTokens(text);
        for (let index = 0; index < tokens.length; index++) {
            const token = tokens[index], next = tokens[index + 1];
            if (token.kind !== 'word') continue;
            if (token.value === 'from' && next?.kind === 'string') add(next.value, 'module');
            if (token.value === 'import' && tokens[index - 1]?.value !== '.') {
                if (next?.kind === 'string') add(next.value, 'module');
                else if (next?.value === '(') {
                    assert.ok(tokens[index + 2]?.kind === 'string' && tokens[index + 3]?.value === ')', 'nonliteral dynamic import cannot be verified: ' + name);
                    add(tokens[index + 2].value, 'module');
                }
            }
            if (token.value === 'new' && next?.value === 'URL' && tokens[index + 2]?.value === '(' && tokens[index + 3]?.kind === 'string'
                && tokens.slice(index + 4, index + 11).map(item => item.value).join('') === ',import.meta.url)') add(tokens[index + 3].value, 'asset');
        }
    }
    return result;
}

/** Lexes the token forms needed for literal dependencies, without executing source or matching quoted diagnostic text.
 * Interpolated template imports are rejected; general JavaScript evaluation is deliberately outside this FILE check.
 * @param {string} source - JavaScript source text.
 * @returns {object[]} Identifiers, literals and punctuation outside comments/regex bodies.
 */
function jsTokens(source) {
    const tokens = [];
    let index = 0;
    while (index < source.length) {
        const char = source[index];
        if (/\s/.test(char)) { index++; continue; }
        if (source.startsWith('//', index)) { index = source.indexOf('\n', index); if (index < 0) break; continue; }
        if (source.startsWith('/*', index)) { const end = source.indexOf('*/', index + 2); assert.ok(end >= 0, 'unterminated JS comment'); index = end + 2; continue; }
        if (char === '"' || char === "'" || char === '`') {
            const quote = char;
            let value = '', interpolated = false, closed = false;
            index++;
            while (index < source.length) {
                const current = source[index++];
                if (current === quote) { closed = true; break; }
                if (quote === '`' && current === '$' && source[index] === '{') interpolated = true;
                if (current !== '\\') { value += current; continue; }
                const escape = source[index++];
                if (escape === '\n') continue;
                if (escape === '\r') { if (source[index] === '\n') index++; continue; }
                if (escape === 'x' || escape === 'u') {
                    const length = escape === 'x' ? 2 : 4;
                    const digits = source.slice(index, index + length);
                    assert.ok(new RegExp('^[0-9a-f]{' + length + '}$', 'i').test(digits), 'unsupported JS string escape');
                    value += String.fromCodePoint(parseInt(digits, 16)); index += length;
                } else value += ({ n: '\n', r: '\r', t: '\t', 0: '\0' })[escape] ?? escape;
            }
            assert.ok(closed, 'unterminated JS literal');
            if (interpolated) assert.ok(!/\bimport\s*\(/.test(value), 'cannot verify import inside interpolated template');
            tokens.push({ kind: interpolated ? 'template' : 'string', value }); continue;
        }
        const last = tokens.at(-1)?.value;
        if (char === '/' && (!last || ['(', '[', '{', '=', ':', ',', ';', '!', '?', 'return', '=>'].includes(last))) {
            index++;
            let inClass = false, closed = false;
            while (index < source.length) {
                const current = source[index++];
                if (current === '\\') { index++; continue; }
                if (current === '[') inClass = true;
                if (current === ']') inClass = false;
                if (current === '/' && !inClass) { closed = true; break; }
            }
            assert.ok(closed, 'unterminated JS regex');
            while (/[a-z]/i.test(source[index] ?? '') && index < source.length) index++;
            tokens.push({ kind: 'regex', value: '<regex>' }); continue;
        }
        const word = source.slice(index).match(/^[\p{L}_$][\p{L}\p{N}_$]*/u);
        if (word) { tokens.push({ kind: 'word', value: word[0] }); index += word[0].length; }
        else { tokens.push({ kind: 'punctuation', value: char }); index++; }
    }
    return tokens;
}

/** @param {string} text - Destination contents. @param {string} name - Destination file. @returns {Set<string>} HTML IDs and Markdown heading anchors. */
function documentAnchors(text, name) {
    const result = new Set([...text.matchAll(/\b(?:id|name)=["']([^"']+)["']/g)].map(match => match[1]));
    if (name.endsWith('.md')) {
        const counts = new Map();
        const prose = text.replace(/^\s*```[^\n]*\r?\n[\s\S]*?^\s*```\s*$/gm, '');
        for (const match of prose.matchAll(/^ {0,3}#{1,6}\s+(.+?)\s*#*\s*$/gm)) {
            const base = match[1].replace(/<[^>]+>/g, '').toLowerCase().replace(/[^\p{L}\p{N}_\-\s]/gu, '').replace(/\s/g, '-');
            const count = counts.get(base) || 0;
            result.add(base + (count ? '-' + count : '')); counts.set(base, count + 1);
        }
    }
    return result;
}

/** @param {object[]} items - Reference observations. @returns {object[]} De-duplicated observations. */
function uniqueReferences(items) { return [...new Map(items.map(item => [item.from + '\0' + item.reference, item])).values()]; }

/** @param {string} name - Manifest-relative name. @throws {Error} On nonportable syntax. */
function assertLocalName(name) { assert.ok(typeof name === 'string' && name && !isAbsolute(name) && !name.includes('\\') && !name.split('/').some(part => part === '..' || part === '.' || !part) && !name.includes(':'), 'nonportable manifest path: ' + name); }

/** @param {string} target - Absolute target. @param {string} boundary - Approved root. @param {string} context - Diagnostic. */
function assertInside(target, boundary, context) { const part = relative(boundary, target); assert.ok(part !== '..' && !part.startsWith('..' + sep) && !isAbsolute(part), 'reference escapes root: ' + context); }

/** Checks physical ancestors without following junctions into a foreign tree.
 * @param {string} directory - Absolute directory.
 * @throws {Error} On a link, junction or alias.
 */
async function assertPhysical(directory) {
    for (let current = directory; ; current = dirname(current)) {
        assert.ok(!(await lstat(current)).isSymbolicLink(), 'link/junction: ' + current);
        assert.equal((await realpath(current)).toLowerCase(), current.toLowerCase(), 'physical path: ' + current);
        if (dirname(current) === current) break;
    }
}

/** @param {string} directory - Absolute directory. @param {string} prefix - Relative prefix. @returns {Promise<string[]>} Regular files, rejecting links and case collisions. */
async function inventory(directory, prefix = '') {
    const result = [], names = new Set();
    for (const entry of await readdir(directory, { withFileTypes: true })) {
        assert.ok(!names.has(entry.name.toLowerCase()), 'directory case collision'); names.add(entry.name.toLowerCase());
        const name = prefix + entry.name;
        assert.ok(!entry.isSymbolicLink(), 'link/junction: ' + name);
        if (entry.isDirectory()) result.push(...await inventory(resolve(directory, entry.name), name + '/'));
        else { assert.ok(entry.isFile(), name); result.push(name); }
    }
    return result;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const result = await verify();
    console.log(JSON.stringify({ status: 'PASS', channel: 'FILE/static references', candidate: result.candidateVersion, files: result.files.length, ...result.verification, browser: 'NOT_VERIFIED' }, null, 2));
}
