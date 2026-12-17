/** Validate lecture sources and bind only reviewed, local narration to the offline build. */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {parseLecture, validMedia, matchesBank} = require('../src/lecture.js');

const maxTrackBytes = 16 * 1024 * 1024;
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

/**
 * Identify a parsed scene, including ordered blocks, SVG, captions, and spoken text.
 * @param {object} lecture - Parsed lecture identity and language.
 * @param {object} chapter - Parent chapter of the scene.
 * @param {object} slide - Parsed slide prior to attaching media.
 * @returns {string} Lowercase SHA-256 in the declared format's manifest convention.
 */
function sceneDigest(lecture, chapter, slide) {
    const identity = [lecture.format ?? 'lecture-v1', lecture.bankId, lecture.language, lecture.title,
        chapter.id, chapter.title, slide.id, slide.title];
    if (lecture.format === 'lecture-v2') {
        const board = slide.layout === 'board';
        const styled = board && (slide.rows || slide.elements.some(element => element.style || element.labels));
        return sha256(JSON.stringify([...identity, slide.layout,
            ...(board ? [slide.rows ?? slide.columns] : []),
            slide.elements.map(({id, type, title, content, alt, svg, accent, style, labels}) =>
                [id, type, title, content ?? null, alt ?? null, svg ?? null,
                    ...(board ? [accent ?? null] : []), ...(styled ? [style ?? null, labels ?? null] : [])]),
            slide.blocks.map(({id, caption, narration, show, draw, focus}) =>
                [id, caption, narration, show, ...(board ? [draw, focus] : [])]),
        ]));
    }
    return sha256(JSON.stringify([...identity,
        slide.blocks.map(({id, caption, narration, alt, svg}) => [id, caption, narration, alt, svg]),
    ]));
}

/**
 * Open an optional regular file directly inside the verified lecture directory.
 * @param {string} file - Absolute path composed from validated catalog and lecture IDs.
 * @param {number} maximum - Maximum bytes to read, including incomplete uploads.
 * @returns {Buffer|null} Source bytes, or null if absent or unsuitable.
 */
function readOptional(file, maximum) {
    const stat = fs.lstatSync(file, {throwIfNoEntry: false});
    if (!stat?.isFile() || stat.size > maximum || fs.realpathSync(file) !== file) return null;
    return fs.readFileSync(file);
}

/**
 * Attach complete, current audio/mark pairs. Missing, edited or stale pairs leave
 * the corresponding slide in text mode.
 * @param {object} lecture - Fresh parsed lecture, mutated only to add valid media.
 * @param {string} base - Absolute file prefix for this language variant.
 */
function attachMedia(lecture, base) {
    const source = readOptional(base + '.media.json', 256 * 1024);
    if (!source) return;
    let manifest;
    try {
        manifest = JSON.parse(source.toString('utf8').replace(/^\uFEFF/, ''));
    } catch {
        return;
    }
    if (manifest?.version !== 1 || !manifest.slides || Array.isArray(manifest.slides)) return;
    for (const chapter of lecture.chapters) {
        for (const slide of chapter.slides) {
            const entry = Object.hasOwn(manifest.slides, slide.id) && manifest.slides[slide.id];
            if (!entry || entry.sceneSha256 !== sceneDigest(lecture, chapter, slide)) continue;
            const wave = readOptional(base + '--' + slide.id + '.wav', maxTrackBytes);
            if (!wave || wave.toString('ascii', 0, 4) !== 'RIFF' ||
                wave.toString('ascii', 8, 12) !== 'WAVE' || sha256(wave) !== entry.audioSha256) continue;
            const media = {
                src: 'data:audio/wav;base64,' + wave.toString('base64'),
                durationMs: entry.durationMs,
                marks: entry.marks,
            };
            if (validMedia(slide, media)) slide.media = media;
        }
    }
}

/**
 * Find lecture Markdown adjacent to the matching catalog identity and variant.
 * An unknown chapter or mismatched lecture identity is a source error.
 * @param {string} root - Absolute repository root.
 * @param {object[]} catalog - Validated catalog assembled for shipment.
 * @param {Function} parseDeck - Public v6 deck parser.
 * @returns {object} Lectures grouped by catalog identity and language.
 */
function buildLectures(root, catalog, parseDeck) {
    const directory = path.join(root, 'app', 'lectures');
    if (!fs.existsSync(directory)) return {};
    if (!fs.statSync(directory).isDirectory() || fs.realpathSync(directory) !== directory) {
        throw new Error('Unsafe lecture source directory');
    }
    const lectures = Object.create(null);
    for (const group of catalog) {
        for (const [language, variant] of Object.entries(group.variants)) {
            const base = path.join(directory, group.id + '-' + language);
            const file = base + '.md';
            if (!fs.lstatSync(file, {throwIfNoEntry: false})) continue;
            const source = readOptional(file, 2 * 1024 * 1024);
            if (!source) throw new Error('Unsafe lecture source: ' + path.basename(file));
            const lecture = parseLecture(source.toString('utf8'));
            if (!matchesBank(lecture, group.id, language, parseDeck(variant.source).topics)) {
                throw new Error('Lecture does not match the bank or its chapters: ' + path.basename(file));
            }
            attachMedia(lecture, base);
            lectures[group.id] ??= Object.create(null);
            lectures[group.id][language] = lecture;
        }
    }
    return lectures;
}

if (require.main === module) {
    const file = process.argv[2];
    if (!file) throw new Error('Usage: node scripts/build-lectures.cjs <lecture.md>');
    const lecture = parseLecture(fs.readFileSync(file, 'utf8'));
    const slides = lecture.chapters.flatMap(chapter => chapter.slides.map(slide => ({
        slideId: slide.id,
        sceneSha256: sceneDigest(lecture, chapter, slide),
        blocks: slide.blocks.map(({id, narration}) => ({id, narration})),
    })));
    process.stdout.write(JSON.stringify(slides, null, 2) + '\n');
}

module.exports = {buildLectures, sceneDigest, attachMedia};
