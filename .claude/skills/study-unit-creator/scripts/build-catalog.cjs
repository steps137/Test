/** Build catalog records and validate the structural parity of translations. */
'use strict';

const {parseDocument} = require('../src/core.js');
const {contentLanguages: languages} = require('../src/messages.js');

/** Parse a v6 source and derive the record used by the offline browser catalog. */
function readCatalogSource(source, filename) {
    const deck = parseDocument(source);
    for (const key of ['subject', 'topic', 'education_level']) {
        if (!deck.metadata[key]) throw new Error(filename + ': catalog requires ' + key);
    }
    const levels = [1, 2, 3, 4, 5].map(level => deck.cards.filter(card => card.level === level).length);
    return {source, filename, metadata: deck.metadata, topicCount: deck.topics.length, count: deck.cards.length, levels, deck};
}

/** Project stable identities, keys, levels, links and figures without translatable prose. */
function structure(deck) {
    const figures = items => items.map(({description, caption, ...figure}) => ({
        ...figure, shapes: figure.shapes.map(shape => {
            const copy = {...shape};
            if (copy.type === 'label') delete copy.text;
            return copy;
        }),
    }));
    return {
        format: deck.metadata.format,
        topics: deck.topics.map(topic => topic.id),
        cards: deck.cards.map(card => ({
            id: card.id, topicId: card.topicId, level: card.level, skill: card.skill?.id ?? null,
            options: card.options.map(option => option.id), answer: card.answer, hint: card.hint !== null,
            theory: card.theory !== null, theoryRefs: card.theoryRefs, errors: card.errors.map(error => error.id),
            illustrations: figures(card.illustrations),
        })),
        articles: deck.theoryLibrary.map(article => ({id: article.id, illustrations: figures(article.illustrations)})),
    };
}

/** Group validated variants by stable test ID and check their translation structure. */
function buildCatalog(config, read) {
    if (!Array.isArray(config)) throw new Error('Catalog must be an array');
    const ids = new Set(), usedFiles = new Set();
    return config.map(entry => {
        if (!entry || Object.keys(entry).sort().join(',') !== 'baseLanguage,files,id' ||
            !/^[a-z][a-z0-9-]{0,63}$/.test(entry.id) || ids.has(entry.id) ||
            !languages.includes(entry.baseLanguage) || !Array.isArray(entry.files) || !entry.files.length) {
            throw new Error('Invalid or duplicate test identity');
        }
        ids.add(entry.id);
        const variants = {};
        for (const file of entry.files) {
            const language = languages.find(code => file === `app/tests/${entry.id}-${code}.md`);
            if (!language || variants[language] || usedFiles.has(file.toLowerCase())) {
                throw new Error('Invalid or duplicate language file: ' + file);
            }
            usedFiles.add(file.toLowerCase());
            variants[language] = {...read(file), language};
        }
        const base = variants[entry.baseLanguage];
        if (!base) throw new Error('Missing base language: ' + entry.id);
        const signature = JSON.stringify(structure(base.deck));
        for (const variant of Object.values(variants)) {
            if (JSON.stringify(structure(variant.deck)) !== signature) {
                throw new Error('Translation structure differs: ' + variant.filename);
            }
            delete variant.deck;
        }
        return {
            id: entry.id, baseLanguage: entry.baseLanguage, languages: languages.filter(language => variants[language]),
            metadata: base.metadata, topicCount: base.topicCount, count: base.count, levels: base.levels, variants,
        };
    });
}

module.exports = {buildCatalog, readCatalogSource};
