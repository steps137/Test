/** Embed checked study materials in the portable offline HTML template. */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const {parseLecture, matchesBank} = require('../src/lecture.js');
const {contentLanguages} = require('../src/messages.js');
const {buildCatalog, readCatalogSource} = require('./build-catalog.cjs');
const {attachMedia} = require('./build-lectures.cjs');

const templateSlots = {
    CATALOG: '/* STUDY_UNIT:CATALOG */[]',
    LECTURES: '/* STUDY_UNIT:LECTURES */{}',
    STANDALONE_LECTURE: '/* STUDY_UNIT:STANDALONE_LECTURE */null',
};

/** Serialize data for an inline script without introducing HTML or script delimiters. */
function serializeInline(value) {
    return JSON.stringify(value).replaceAll('<', '\\u003c').replaceAll('>', '\\u003e')
        .replaceAll('\u2028', '\\u2028').replaceAll('\u2029', '\\u2029');
}

/** Read a regular, bounded UTF-8 Markdown file. */
function readMarkdown(file) {
    if (!/\.(?:md|markdown)$/i.test(file)) throw new Error(`Expected a Markdown file: ${file}`);
    const stat = fs.statSync(file);
    if (!stat.isFile() || stat.size > 2 * 1024 * 1024) throw new Error(`Invalid Markdown file or size: ${file}`);
    return new TextDecoder('utf-8', {fatal: true}).decode(fs.readFileSync(file)).replace(/\r\n/g, '\n');
}

/** Read banks and group variants, using the first input language of each bank as its default. */
function readBanks(files) {
    const banks = new Map(), records = new Map();
    const languages = contentLanguages.join('|');
    const bankName = new RegExp('^([a-z][a-z0-9-]{0,63})-(' + languages + ')\\.(?:md|markdown)$');
    for (const file of files) {
        const filename = path.basename(file);
        const match = bankName.exec(filename);
        if (!match) throw new Error(`Expected a bank named <bank>-<${languages}>.md: ${filename}`);
        const [, id, language] = match;
        const catalogPath = `app/tests/${id}-${language}.md`;
        if (records.has(catalogPath)) throw new Error(`Duplicate bank variant: ${id} (${language})`);
        records.set(catalogPath, readCatalogSource(readMarkdown(file), filename));
        if (!banks.has(id)) banks.set(id, {id, baseLanguage: language, files: []});
        banks.get(id).files.push(catalogPath);
    }
    const catalog = buildCatalog([...banks.values()], file => records.get(file));
    return {catalog, records};
}

/** Verify lecture associations and include synchronized WAVs when supplied beside the source. */
function readLectures(files, {catalog, records}) {
    const lectures = Object.create(null);
    let standaloneLecture = null;
    if (!catalog.length && files.length > 1) throw new Error('Lecture-only HTML accepts one lecture.');
    for (const file of files) {
        const lecture = parseLecture(readMarkdown(file));
        if (catalog.length) {
            const {bankId, language} = lecture;
            const record = records.get(`app/tests/${bankId}-${language}.md`);
            if (!record || !matchesBank(lecture, bankId, language, record.deck.topics)) {
                throw new Error(`Lecture does not match the supplied bank, language or topics: ${file}`);
            }
            lectures[bankId] ??= Object.create(null);
            if (lectures[bankId][language]) throw new Error(`Duplicate lecture variant: ${bankId} (${language})`);
            lectures[bankId][language] = lecture;
        } else {
            standaloneLecture = lecture;
        }
        attachMedia(lecture, path.join(path.dirname(path.resolve(file)), `${lecture.bankId}-${lecture.language}`));
    }
    return {lectures, standaloneLecture};
}

/** Fill the three data slots of an intact template in one pass. */
function embedMaterials(template, {catalog, lectures, standaloneLecture}) {
    const data = [catalog, lectures, standaloneLecture];
    const replacements = Object.entries(templateSlots).map(([name, slot], index) => {
        const start = template.indexOf(slot);
        if (start === -1 || start !== template.lastIndexOf(slot)) throw new Error(`Expected one HTML template slot: ${name}`);
        return {start, end: start + slot.length, value: serializeInline(data[index])};
    }).sort((left, right) => right.start - left.start);
    for (const {start, end, value} of replacements) {
        template = template.slice(0, start) + value + template.slice(end);
    }
    return template;
}

/** Validate all inputs before creating a new output HTML. */
function main(args) {
    const tests = [], lectures = [];
    let output;
    for (let index = 0; index < args.length; index += 2) {
        const [flag, value] = [args[index], args[index + 1]];
        if (!value || value.startsWith('--')) throw new Error(`Missing path for ${flag}`);
        if (flag === '--test') tests.push(value);
        else if (flag === '--lecture') lectures.push(value);
        else if (flag === '--output' && !output) output = value;
        else throw new Error(`Unexpected or duplicate option: ${flag}`);
    }
    if (!output || !/\.html$/i.test(output) || !(tests.length || lectures.length)) {
        throw new Error('Usage: node scripts/build-study-unit.cjs --output <file.html> [--test <bank.md>] [--lecture <lecture.md>]');
    }
    const banks = readBanks(tests);
    const material = readLectures(lectures, banks);
    const template = fs.readFileSync(path.join(__dirname, '..', 'assets', 'flashcards-template.html'), 'utf8');
    const html = embedMaterials(template, {catalog: banks.catalog, ...material});
    fs.writeFileSync(output, html, {encoding: 'utf8', flag: 'wx'});
    console.log(`Built ${path.resolve(output)} (${banks.catalog.length} tests, ${lectures.length} lectures)`);
}

if (require.main === module) {
    try {
        main(process.argv.slice(2));
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}

module.exports = {templateSlots, serializeInline};
