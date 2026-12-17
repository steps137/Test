/** Read-only lecture validation using the application's Markdown, math and SVG checks. */
'use strict';

const fs = require('node:fs');
const {parseLecture} = require('../src/lecture.js');

const [file, ...extra] = process.argv.slice(2);

if (!file || extra.length) {
    console.error('Usage: node scripts/check-lecture.cjs <lecture.md>');
    process.exitCode = 2;
} else {
    try {
        const source = new TextDecoder('utf-8', {fatal: true}).decode(fs.readFileSync(file));
        const lecture = parseLecture(source);
        const slides = lecture.chapters.flatMap(chapter => chapter.slides);
        const blocks = slides.reduce((sum, slide) => sum + slide.blocks.length, 0);
        console.log(`Format OK: bank=${lecture.bankId}, language=${lecture.language}, chapters=${lecture.chapters.length}, slides=${slides.length}, blocks=${blocks}, format=${lecture.format ?? 'lecture-v1'}`);
    } catch (error) {
        console.error(`${file}: ${error.message}`);
        process.exitCode = 1;
    }
}
