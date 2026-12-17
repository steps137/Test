/** Read-only command-line format validation using the application's v6 parser. */
'use strict';

const fs = require('node:fs');
const {parseDocument} = require('../src/core.js');

const [file, ...extra] = process.argv.slice(2);

if (!file || extra.length) {
    console.error('Usage: node scripts/check-card-bank.cjs <bank.md>');
    process.exitCode = 2;
} else {
    try {
        const source = new TextDecoder('utf-8', {fatal: true}).decode(fs.readFileSync(file));
        const deck = parseDocument(source);
        console.log(`Format OK: cards=${deck.cards.length}, topics=${deck.topics.length}, articles=${deck.theoryLibrary.length}`);
        for (const topic of deck.topics) {
            const levels = [0, 0, 0, 0, 0];
            for (const card of deck.cards) {
                if (card.topicId === topic.id) levels[card.level - 1]++;
            }
            console.log(`${topic.id} (L1–L5): ${levels.join(' / ')}`);
        }
    } catch (error) {
        console.error(`${file}: ${error.message}`);
        process.exitCode = 1;
    }
}
