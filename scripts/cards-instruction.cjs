/** Assemble the downloadable author instruction from the shared skill references. */
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const library = path.join(__dirname, '..', 'docs', 'lib');
const output = path.join(library, 'CARDS_INSTRUCTION.md');
const skill = path.join(library, 'study-unit-creator');
const parts = [
    'references/workflow.md',
    'references/difficulty.md',
    'references/card-quality.md',
    'references/delivery.md',
    'references/format-v6.md',
    'examples/middle-school-geometry.ru.md',
    'examples/expert-model-selection.ru.md',
    'examples/primary-school-symmetry.ru.md',
    'references/independent-review.md',
];

function readText(file) {
    return fs.readFileSync(file, 'utf8').replace(/\r\n?/g, '\n');
}

function assembleInstruction() {
    const audience = /^## Audience\n([\s\S]+?)(?=^## )/m.exec(readText(path.join(skill, 'SKILL.md')))?.[1];
    const table = audience?.match(/^\| Level \|[^\n]*\n(?:^\|[^\n]*\n)+/m)?.[0].trimEnd();
    if (!table) throw new Error('The skill needs an Audience level table');
    const includeAudience = /^.*<!-- STUDY_UNIT: AUDIENCE -->.*$/m;
    return parts.map(part => {
        const text = readText(path.join(skill, part));
        if (part !== 'references/difficulty.md') return text;
        if (!includeAudience.test(text)) throw new Error('Missing audience reference in difficulty.md');
        return text.replace(includeAudience, table);
    }).join('');
}

/** @returns {string} Assembled instruction with LF line endings.
 * @throws {Error} If the standalone copy is missing or differs from its sources.
 */
function checkedInstruction() {
    const instruction = assembleInstruction();
    if (!fs.existsSync(output) || readText(output) !== instruction) {
        throw new Error('Regenerate docs/lib/CARDS_INSTRUCTION.md: node scripts/cards-instruction.cjs --write');
    }
    return instruction;
}

if (require.main === module) {
    const [action, ...extra] = process.argv.slice(2);
    try {
        if (extra.length || !['--check', '--write'].includes(action)) {
            throw new Error('Usage: node scripts/cards-instruction.cjs --check|--write');
        }
        if (action === '--write') {
            fs.writeFileSync(output, assembleInstruction(), 'utf8');
        }
        console.log(`Author instruction: ${Buffer.byteLength(checkedInstruction())} UTF-8 bytes`);
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}

module.exports = {checkedInstruction};
