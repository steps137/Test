/** Check that incomplete or stale narration never becomes playable in the offline build. */
'use strict';

const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {test} = require('node:test');
const {buildLectures, sceneDigest} = require('../scripts/build-lectures.cjs');
const {parseLecture} = require('../src/lecture.js');

test('the existing v1 manifest keeps its exact scene digests', () => {
    const lecture = parseLecture(fs.readFileSync(require.resolve('../app/lectures/time-measures-ua.md'), 'utf8'));
    const {slides} = require('../app/lectures/time-measures-ua.media.json');
    for (const chapter of lecture.chapters) {
        for (const slide of chapter.slides) assert.equal(sceneDigest(lecture, chapter, slide), slides[slide.id].sceneSha256);
    }
});

test('ordinary v2 layouts keep their original media serialization', () => {
    const svg = '<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="5"></circle></svg>';
    for (const layout of ['stack', 'split']) {
        const source = [
            '<!-- lecture-v2 -->', 'bank: demo', 'language: en', '# Demo', '## motion | Motion', '### speed | Speed',
            ...(layout === 'split' ? ['Layout: split'] : []),
            ':::figure wheel | Wheel', 'Alt: A wheel', '```svg', svg, '```', ':::',
            '#### first | First', '> A wheel rolls.', 'Show: wheel',
        ].join('\n');
        const lecture = parseLecture(source);
        const [chapter] = lecture.chapters;
        const expected = ['lecture-v2', 'demo', 'en', 'Demo', 'motion', 'Motion', 'speed', 'Speed', layout,
            [['wheel', 'figure', 'Wheel', null, 'A wheel', svg]], [['first', 'First', 'A wheel rolls.', ['wheel']]]];
        assert.equal(sceneDigest(lecture, chapter, chapter.slides[0]), createHash('sha256').update(JSON.stringify(expected)).digest('hex'));
    }
});

test('v2 board digests bind positions, content, drawing, and focus', () => {
    const source = fs.readFileSync(require.resolve('../app/lectures/physics-mechanics-hs-ru.md'), 'utf8');
    const digest = (text, slideIndex = 0) => {
        const lecture = parseLecture(text);
        const [chapter] = lecture.chapters;
        return sceneDigest(lecture, chapter, chapter.slides[slideIndex]);
    };
    const original = digest(source);
    assert.equal(digest('\uFEFF' + source.replace(/\r?\n/g, '\r\n')), original);
    for (const edited of [
        source.replace('Row: route | offset, distance', 'Row: offset, distance | route'),
        source.replace('длин всех участков', 'длин участков маршрута'),
        source.replace('Show: projection, route, offset', 'Show: route, projection, offset'),
        source.replace('Alt: Три участка', 'Alt: Показаны три участка'),
        source.replace('Accent: blue', 'Accent: amber'),
        source.replace('Style: outline', 'Style: plain'),
        source.replace('Labels: match\n', ''),
        source.replace('Focus: offset, distance', 'Focus: distance'),
    ]) assert.notEqual(digest(edited), original);
    assert.notEqual(digest(source.replace('Draw: phases.forward, phases.backward\nFocus: backward, phases.backward',
        'Draw: phases.backward\nFocus: backward, phases.backward'), 2), digest(source, 2));
});

test('lecture media requires current scene, exact WAV bytes and complete ordered cues', t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'flashcards-lecture-'));
    t.after(() => fs.rmSync(root, {recursive: true, force: true}));
    const directory = path.join(root, 'app', 'lectures');
    fs.mkdirSync(directory, {recursive: true});
    const base = path.join(directory, 'time-measures-ua');
    const source = fs.readFileSync(path.resolve(__dirname, '../app/lectures/time-measures-ua.md'), 'utf8');
    fs.writeFileSync(base + '.md', source);
    const lecture = parseLecture(source);
    const [chapter] = lecture.chapters;
    const [slide] = chapter.slides;
    const bank = [{id: 'time-measures', variants: {ua: {source: 'fixture'}}}];
    const parseDeck = () => ({topics: lecture.chapters});
    const firstSlide = () => buildLectures(root, bank, parseDeck)['time-measures'].ua.chapters[0].slides[0];
    const wave = Buffer.from('RIFF\u0004\u0000\u0000\u0000WAVE', 'ascii');
    const entry = {
        sceneSha256: sceneDigest(lecture, chapter, slide),
        audioSha256: createHash('sha256').update(wave).digest('hex'),
        durationMs: 4000,
        marks: slide.blocks.map(({id}, index) => ({blockId: id, startMs: index * 1000})),
    };
    const writeManifest = data => fs.writeFileSync(base + '.media.json',
        JSON.stringify({version: 1, slides: {[slide.id]: data}}));
    const track = base + '--' + slide.id + '.wav';

    assert.equal(firstSlide().media, undefined);
    fs.writeFileSync(track, wave);
    writeManifest({...entry, marks: entry.marks.slice(1)});
    assert.equal(firstSlide().media, undefined);
    writeManifest({...entry, audioSha256: '0'.repeat(64)});
    assert.equal(firstSlide().media, undefined);
    writeManifest(entry);
    assert.deepEqual(firstSlide().media, {
        src: 'data:audio/wav;base64,' + wave.toString('base64'),
        durationMs: entry.durationMs,
        marks: entry.marks,
    });
    fs.writeFileSync(base + '.md', source.replace(slide.blocks[0].narration, 'Нова репліка.'));
    assert.equal(firstSlide().media, undefined);
    assert.throws(() => buildLectures(root, bank, () => ({topics: []})), /does not match the bank/);
});
