/** Verify portable HTML exports from an offline template, with the real file-level CLI. */
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const {test} = require('node:test');
const {assembleStudyUnitTemplate} = require('../scripts/build.cjs');

const skill = path.resolve(__dirname, '../docs/lib/study-unit-creator');
const bank = path.resolve(__dirname, '../app/tests/time-measures-ua.md');
const lecture = path.resolve(__dirname, '../app/lectures/time-measures-ua.md');

/** Run the public bundle command in a separate working directory. */
function runExport(t, ...args) {
    const work = fs.mkdtempSync(path.join(os.tmpdir(), 'study-unit-html-'));
    const output = path.join(work, 'study.html');
    t.after(() => {
        if (fs.existsSync(output)) fs.unlinkSync(output);
        fs.rmdirSync(work);
    });
    const result = spawnSync(process.execPath, [
        path.join(skill, 'scripts/build-study-unit.cjs'), '--output', output, ...args,
    ], {cwd: work, encoding: 'utf8'});
    return {result, output};
}

/** Read embedded JSON without evaluating the application's JavaScript. */
function readGlobal(html, name) {
    const slot = new RegExp(`<script>globalThis\\.${name} = (.*);<\\/script>`);
    return JSON.parse(slot.exec(html)[1]);
}

test('the portable template is the current offline renderer with empty data', () => {
    const template = fs.readFileSync(path.join(skill, 'assets/flashcards-template.html'), 'utf8');
    assert.equal(template, assembleStudyUnitTemplate());
    assert.match(template, /FlashcardsCatalog = \/\* STUDY_UNIT:CATALOG \*\/\[\]/);
    assert.match(template, /FlashcardsLectures = \/\* STUDY_UNIT:LECTURES \*\/\{\}/);
    assert.match(template, /FlashcardsStandaloneLecture = \/\* STUDY_UNIT:STANDALONE_LECTURE \*\/null/);
    assert.doesNotMatch(template, /<!-- lecture-v1 -->\s*\n\s*bank:/);
    assert.doesNotMatch(template, /<script\b[^>]*\bsrc=/);
});

test('portable CLI embeds banks, a lecture, and an associated bank and lecture', async t => {
    const cases = [
        {name: 'bank only', args: ['--test', bank], tests: 1, linked: false, standalone: false},
        {name: 'lecture only', args: ['--lecture', lecture], tests: 0, linked: false, standalone: true},
        {name: 'paired', args: ['--lecture', lecture, '--test', bank], tests: 1, linked: true, standalone: false},
    ];
    for (const entry of cases) {
        await t.test(entry.name, stage => {
            const {result, output} = runExport(stage, ...entry.args);
            assert.equal(result.status, 0, result.stderr);
            const html = fs.readFileSync(output, 'utf8');
            const catalog = readGlobal(html, 'FlashcardsCatalog');
            const linked = readGlobal(html, 'FlashcardsLectures');
            const standalone = readGlobal(html, 'FlashcardsStandaloneLecture');
            assert.equal(catalog.length, entry.tests);
            assert.equal(Boolean(linked['time-measures']?.ua), entry.linked);
            assert.equal(Boolean(standalone), entry.standalone);
            if (entry.standalone) assert.equal(standalone.chapters.length, 4);
            if (entry.linked) assert.match(linked['time-measures'].ua.chapters[0].slides[0].media.src, /^data:audio\/wav;base64,/);
        });
    }
});

test('portable CLI refuses mismatched material before creating the output', t => {
    const {result, output} = runExport(t, '--test', path.join(skill, 'examples/minimal-ru.md'), '--lecture', lecture);
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stderr, /does not match the supplied bank/);
    assert.equal(fs.existsSync(output), false);
});

test('portable CLI pairs Spanish materials by filename, header and chapter', t => {
    const work = fs.mkdtempSync(path.join(os.tmpdir(), 'study-unit-es-'));
    const bankPath = path.join(work, 'geometry-es.md');
    const lecturePath = path.join(work, 'geometry-lesson.md');
    t.after(() => {
        fs.unlinkSync(bankPath);
        fs.unlinkSync(lecturePath);
        fs.rmdirSync(work);
    });
    const source = fs.readFileSync(path.join(skill, 'examples/minimal-en.md'), 'utf8');
    const topic = require('../src/core.js').parseDocument(source).topics[0].id;
    fs.writeFileSync(bankPath, source.replace(/^title:.*$/m, 'title: Geometría'));
    fs.writeFileSync(lecturePath, [
        '<!-- lecture-v1 -->', 'bank: geometry', 'language: es', '# Geometría',
        `## ${topic} | Figuras`, '### length | Longitud', '#### show | Una línea',
        '> Observa la línea.', 'Alt: Una línea horizontal.', '```svg',
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><line x1="1" x2="9" y1="5" y2="5" stroke="black"/></svg>',
        '```',
    ].join('\n'));
    const {result, output} = runExport(t, '--test', bankPath, '--lecture', lecturePath);
    assert.equal(result.status, 0, result.stderr);
    const html = fs.readFileSync(output, 'utf8');
    assert.equal(readGlobal(html, 'FlashcardsCatalog')[0].baseLanguage, 'es');
    assert.equal(readGlobal(html, 'FlashcardsLectures').geometry.es.chapters[0].id, topic);
});
