/** Source-level checks for author lectures, static SVG and slide media descriptors. */
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const test = require("node:test");
const { runInNewContext } = require("node:vm");
const { isLectureSource, parseLecture, matchesBank, textBlockMs, validMedia } = require("../src/lecture.js");

const svg = (body, attributes = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"${attributes}>${body}</svg>`;
const sourceWithSvg = markup => [
    "<!-- lecture-v1 -->", "", "bank: time-measures", "language: ua", "# Міри часу", "",
    "## clock | Годинник", "### read-clock | Як читати годинник",
    "#### minute-hand | Хвилинна стрілка", "> Поглянь на довгу стрілку.", "Alt: Стрілка вказує на дванадцять.",
    "```svg", markup, "```", "",
].join("\n");
const blockFrom = markup => parseLecture(sourceWithSvg(markup)).chapters[0].slides[0].blocks[0];

const v2Source = [
    '<!-- lecture-v2 -->', 'bank: demo', 'language: ru', '# Demo', '## motion | Motion', '### speed | Speed',
    'Layout: split', ':::definition term | Definition', 'A **speed** with $v_x$.', ':::',
    ':::formula rate', String.raw`$$\frac{\Delta x}{\Delta t}$$`, ':::',
    ':::figure axis | Axis', 'Alt: Axis pointing right', '```svg', svg('<line x1="20" x2="60"/>'), '```', ':::',
    ':::text example', 'Use an axis.', ':::',
    '#### first | First', '> Choose an axis.', 'Show: term',
    '#### second | Second', '> Compute the speed.', 'Show: axis, term, rate, example',
    '#### third | Third', '> Try it alone.', 'Show: example', '',
].join('\n');

test('v2 parses declarations and complete step visibility lists in author order', () => {
    const windows = '\uFEFF' + v2Source.replaceAll('\n', '\r\n');
    assert.ok(isLectureSource(windows));
    assert.equal(isLectureSource(v2Source.replace('lecture-v2', 'lecture-v3')), false);
    const lecture = parseLecture(windows);
    assert.equal(lecture.format, 'lecture-v2');
    const [slide] = lecture.chapters[0].slides;
    assert.equal(slide.layout, 'split');
    assert.deepEqual(slide.elements.map(({id, type}) => [id, type]), [
        ['term', 'definition'], ['rate', 'formula'], ['axis', 'figure'], ['example', 'text'],
    ]);
    assert.equal(slide.elements[2].alt, 'Axis pointing right');
    assert.deepEqual(slide.blocks.map(block => block.show), [
        ['term'], ['axis', 'term', 'rate', 'example'], ['example'],
    ]);
    assert.equal(parseLecture(v2Source.replace('Layout: split\n', '')).chapters[0].slides[0].layout, 'stack');
});

test('v2 rejects unresolved or ambiguous steps and validates even hidden content', () => {
    const bad = (from, to, error) => assert.throws(() => parseLecture(v2Source.replace(from, to)), error);
    bad('Show: term', 'Show: missing', {message: /Lecture line \d+: Show references unknown element/, unknownElement: 'missing'});
    bad('Show: term', 'Show: term, term', /Show contains a duplicate/);
    bad('Show: term', 'Show:', /nonempty Show/);
    bad('Show: term', 'Show: term,', /comma-separated/);
    bad(':::definition term | Definition', ':::definition term', /requires a title/);
    bad(':::text example', ':::text term', /duplicate element id/);
    bad('$$\\frac{\\Delta x}{\\Delta t}$$', '$x$', /single display formula/);
    bad('$$\\frac{\\Delta x}{\\Delta t}$$', '$$x$$ $$y$$', /single display formula/);
    bad('Use an axis.', '$$\\href{https://example.test}{x}$$', /example/);
    bad('<line x1=', '<line onclick="no" x1=', /SVG attribute onclick/);
});

test('v2 split allows multiple declared figures with at most one visible at a time', () => {
    const figure = v2Source.slice(v2Source.indexOf(':::figure'), v2Source.indexOf(':::text'));
    const two = v2Source.replace(':::text example', figure.replace('figure axis', 'figure second-axis') + ':::text example');
    assert.doesNotThrow(() => parseLecture(two.replace('Show: term', 'Show: second-axis, term')));
    const both = two.replace('Show: term', 'Show: axis, second-axis, term');
    assert.throws(() => parseLecture(both), /only one visible figure/);
    assert.doesNotThrow(() => parseLecture(both.replace('Layout: split\n', '')));
});

const boardSource = v2Source.replace('Layout: split', 'Layout: board\nColumns: term, rate | axis, example')
    .replace('A **speed**', 'Accent: green\nA **speed**')
    .replace('<line x1="20" x2="60"/>', '<g data-part="arrow"><line x1="20" x2="60"/></g>')
    .replace('Show: axis, term, rate, example', 'Show: axis, term, rate, example\nDraw: axis.arrow\nFocus: rate, axis.arrow');

test('a v2 board separates layout, the visible state, and focus', () => {
    const [slide] = parseLecture(boardSource).chapters[0].slides;
    assert.equal(slide.layout, 'board');
    assert.deepEqual(slide.columns, [['term', 'rate'], ['axis', 'example']]);
    assert.equal(slide.elements[0].accent, 'green');
    assert.deepEqual(slide.elements[2].parts, ['arrow']);
    assert.deepEqual(slide.blocks[1].show, ['axis', 'term', 'rate', 'example']);
    assert.deepEqual(slide.blocks[1].draw, ['axis.arrow']);
    assert.deepEqual(slide.blocks[1].focus, ['rate', 'axis.arrow']);
    assert.deepEqual(slide.blocks[2].draw, []);
    assert.deepEqual(slide.blocks[2].focus, []);
});

test('a v2 board rejects ambiguous placement, hidden focus and unsupported SVG parts', () => {
    const bad = (from, to, error) => assert.throws(() => parseLecture(boardSource.replace(from, to)), error);
    bad('Columns: term, rate | axis, example', 'Columns: term, rate | axis, term', /Columns must place every/);
    bad('Accent: green', 'Accent: #000', /expected Accent/);
    bad('Draw: axis.arrow', 'Draw: axis.unknown', /Draw requires distinct parts/);
    bad('Draw: axis.arrow', 'Draw: axis.arrow, axis.arrow', /Draw requires distinct parts/);
    bad('Show: axis, term, rate, example', 'Show: term, rate, example', /Draw requires distinct parts/);
    bad('Draw: axis.arrow\n', '', /Focus requires distinct blocks/);
    bad('<g data-part="arrow"><line x1="20" x2="60"/></g>', '<line data-part="arrow"/>', /SVG attribute data-part/);
    bad('<g data-part="arrow"><line x1="20" x2="60"/></g>', '<g><g data-part="arrow"/></g>', /SVG attribute data-part/);
    bad('</g>', '</g><g data-part="arrow"/>', /duplicate SVG part/);
    assert.throws(() => parseLecture(v2Source.replace('<line x1=', '<line data-part="arrow" x1=')), /SVG attribute data-part/);
});

test('board rows mix full-width and paired cells, with bounded styles and matching SVG labels', () => {
    const source = boardSource.replace('Columns: term, rate | axis, example', 'Row: term\nRow: axis | rate\nRow: example')
        .replace('Accent: green', 'Accent: green\nStyle: rule')
        .replace(':::formula rate\n', ':::formula rate\nStyle: outline\n')
        .replace('Alt: Axis', 'Labels: match\nAlt: Axis');
    const [slide] = parseLecture(source).chapters[0].slides;
    assert.deepEqual(slide.rows, [[['term']], [['axis'], ['rate']], [['example']]]);
    assert.deepEqual(slide.elements.map(element => element.style), ['rule', 'outline', undefined, undefined]);
    assert.equal(slide.elements[2].labels, 'match');
    assert.doesNotThrow(() => parseLecture(source.replace('Row: axis | rate', 'Row: axis\nRow: rate')));
    assert.throws(() => parseLecture(source.replace('Row: example', 'Row: term')), /Row entries must place every/);
    assert.throws(() => parseLecture(source.replace('Row: axis | rate', 'Row: axis | rate | example')), /expected Row/);
    assert.throws(() => parseLecture(source.replace('Style: outline', 'Style: panel')), /Formula style must be plain or outline/);
    assert.throws(() => parseLecture(source.replace('Style: rule', 'Labels: match')), /only on figures/);
});

test('mechanics v2 pilot pairs with exactly the first two chapters of the released bank', () => {
    const {parseDocument} = require('../src/core.js');
    const lecture = parseLecture(readFileSync(require.resolve('../app/lectures/physics-mechanics-hs-ru.md'), 'utf8'));
    const bank = parseDocument(readFileSync(require.resolve('../app/tests/physics-mechanics-hs-ru.md'), 'utf8'));
    assert.equal(lecture.format, 'lecture-v2');
    assert.ok(matchesBank(lecture, 'physics-mechanics-hs', 'ru', bank.topics));
    assert.deepEqual(lecture.chapters.map(chapter => chapter.id), ['kinematics', 'dynamics']);
    assert.deepEqual(lecture.chapters.map(chapter => bank.cards.filter(card => card.topicId === chapter.id).length), [16, 15]);
    const slides = lecture.chapters.flatMap(chapter => chapter.slides);
    assert.ok(slides.some(slide => slide.rows?.some(row => row.length === 1) && slide.rows.some(row => row.length === 2)));
    for (const slide of slides) {
        assert.equal(slide.layout, 'board', slide.id);
        assert.equal(slide.blocks.at(-1).show.length, slide.elements.length, slide.id);
        for (const [index, block] of slide.blocks.entries()) {
            assert.ok((slide.blocks[index - 1]?.show ?? []).every(id => block.show.includes(id)), slide.id);
        }
    }
});

test("parses the same lecture through CommonJS and the browser global, including BOM and CRLF", () => {
    const markup = svg(`\n <g fill='#168' stroke="none"><circle r='6' cy="100" cx="40"/>\n` +
        `<text font-family="Segoe UI, sans-serif" x="20" y="30">Пів &amp; чверть &lt; 30&apos;</text></g>\n`);
    const source = sourceWithSvg(markup);
    const lecture = parseLecture(source);
    assert.deepEqual(lecture, {
        bankId: "time-measures",
        language: "ua",
        title: "Міри часу",
        chapters: [{
            id: "clock", title: "Годинник", slides: [{
                id: "read-clock", title: "Як читати годинник", blocks: [{
                    id: "minute-hand", caption: "Хвилинна стрілка", narration: "Поглянь на довгу стрілку.",
                    alt: "Стрілка вказує на дванадцять.",
                    svg: '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg"><g fill="#168" stroke="none">' +
                        '<circle cx="40" cy="100" r="6"></circle><text font-family="Segoe UI, sans-serif" x="20" y="30">' +
                        'Пів &amp; чверть &lt; 30&apos;</text></g></svg>',
                }],
            }],
        }],
    });
    const browser = {FlashcardsMessages: require('../src/messages.js')};
    runInNewContext(readFileSync(require.resolve("../src/lecture.js"), "utf8"), browser);
    assert.deepEqual(JSON.parse(JSON.stringify(browser.FlashcardsLecture.parseLecture(`\uFEFF${source.replace(/\n/g, "\r\n")}`))), lecture);
    assert.equal(blockFrom(lecture.chapters[0].slides[0].blocks[0].svg).svg, lecture.chapters[0].slides[0].blocks[0].svg);
});

test("keeps chapter, slide and block order and allows block IDs to recur on other slides", () => {
    const first = sourceWithSvg(svg('<line x2="12" y1="12" stroke="orange"/>'));
    const nextBlock = first.slice(first.indexOf("#### ")).replace("minute-hand", "hour-hand");
    const secondSlide = first.slice(first.indexOf("### ")).replace("read-clock", "practice-clock");
    const secondChapter = first.slice(first.indexOf("## ")).replace("## clock", "## calendar").replace("read-clock", "read-calendar");
    const lecture = parseLecture(first + nextBlock + secondSlide + secondChapter);
    assert.deepEqual(lecture.chapters.map(chapter => [chapter.id, chapter.slides.map(slide => [slide.id, slide.blocks.map(block => block.id)])]), [
        ["clock", [["read-clock", ["minute-hand", "hour-hand"]], ["practice-clock", ["minute-hand"]]]],
        ["calendar", [["read-calendar", ["minute-hand"]]]],
    ]);
});

test("rejects invalid format, metadata, headings and required block content with a line diagnostic", () => {
    const source = sourceWithSvg(svg("<rect/>"));
    const cases = [
        [source.replace("lecture-v1", "lecture-v3"), /line 1: expected <!-- lecture-v1 --> or <!-- lecture-v2 -->/],
        [source.replace("time-measures", "Time_Measures"), /line 3: expected bank/],
        [source.replace("language: ua", "language: skip"), /line 4: expected language/],
        [source.replace("# Міри часу", "#  "), /expected a lecture title/],
        [source.replace("## clock | Годинник", "## clock | "), /line 7: expected a chapter heading/],
        [source.replace("### read-clock | Як читати годинник\n", ""), /line 8: expected a slide heading/],
        [source.replace("Хвилинна стрілка", ""), /line 9: expected a block heading/],
        [source.replace("> Поглянь на довгу стрілку.", "> "), /expected a narration line/],
        [source.replace("Alt: Стрілка вказує на дванадцять.", "Alt:"), /expected a nonempty Alt/],
        [source.replace("```svg", "```html"), /expected an opening SVG fence/],
        [source.replace("```\n", ""), /unclosed SVG fence/],
        [source.slice(0, source.indexOf("## ")), /expected at least one chapter/],
    ];
    for (const [candidate, diagnostic] of cases) assert.throws(() => parseLecture(candidate), diagnostic);
});

test("rejects duplicate chapter and slide IDs globally and duplicate block IDs within a slide", () => {
    const source = sourceWithSvg(svg("<rect/>"));
    assert.throws(() => parseLecture(source + source.slice(source.indexOf("## "))), /duplicate chapter id 'clock'/);
    assert.throws(() => parseLecture(source + source.slice(source.indexOf("## ")).replace("## clock", "## calendar")), /duplicate slide id 'read-clock'/);
    assert.throws(() => parseLecture(source + source.slice(source.indexOf("#### "))), /duplicate block id 'minute-hand'/);
    assert.throws(() => parseLecture(source.replace("### read-clock", "### clock")), /duplicate slide id 'clock'/);
});

test("requires lowercase hyphen-separated IDs of at most 64 characters", () => {
    const source = sourceWithSvg(svg("<rect/>"));
    const maxLengthId = `clock-${"a".repeat(58)}`;
    assert.equal(parseLecture(source.replace("time-measures", maxLengthId)).bankId, maxLengthId);
    for (const [id, kind] of [["time-measures", "bank"], ["clock", "chapter"], ["read-clock", "slide"], ["minute-hand", "block"]]) {
        assert.throws(() => parseLecture(source.replace(id, `${maxLengthId}1`)), new RegExp(`${kind} id exceeds 64 characters`));
    }
    for (const id of ["clock-", "-clock", "clock--hands", "clock_hands", "Clock", "9clock"]) {
        assert.throws(() => parseLecture(source.replace("## clock", `## ${id}`)), /expected a chapter heading/);
    }
});

test("accepts the bounded drawing elements and canonicalizes explicitly escaped literal text", () => {
    const markup = svg('<g opacity="0.8" fill-opacity="1" stroke-opacity=".5">' +
        '<rect x="0" y="0" width="640" height="360" rx="12" ry="12" fill="#dde2e8ff"/>' +
        '<line x1="-3" y1="0" x2="15" y2="1.4e+1" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M 4,5 l 4 9 A 2 2 0 0 1 9 3 Z" stroke-linejoin="bevel"/>' +
        '<text x="20" y="35" dx="1" dy="-1" text-anchor="middle" font-size="16" font-weight="700">' +
        '&lt;rect/&gt; &quot;цитата&quot; &amp;lt;</text></g>');
    const { svg: output } = blockFrom(markup);
    assert.match(output, /<path d="M 4,5 l 4 9 A 2 2 0 0 1 9 3 Z" stroke-linejoin="bevel"><\/path>/);
    assert.match(output, /&lt;rect\/&gt; &quot;цитата&quot; &amp;lt;<\/text>/);
});

test("rejects active content, references, declarations, undeclared entities and malformed XML", () => {
    const cases = [
        [svg("<script/>"), /unsupported SVG element/],
        [svg("<foreignObject/>"), /unsupported SVG element/],
        [svg("<animate/>"), /unsupported SVG element/],
        [svg("<filter/>"), /unsupported SVG element/],
        [svg('<g onload="no"/>'), /unexpected or duplicate SVG attribute onload/],
        [svg('<g style="fill:red"/>'), /unexpected or duplicate SVG attribute style/],
        [svg('<rect href="external.svg"/>'), /unexpected or duplicate SVG attribute href/],
        [svg('<g xmlns:x="urn:other"/>'), /malformed SVG attributes/],
        [svg('<circle fill="url(&quot;external.svg&quot;)"/>'), /invalid SVG attribute fill/],
        [svg('<rect width="2" width="3"/>'), /unexpected or duplicate SVG attribute width/],
        [svg("<text>&external;</text>"), /only predefined XML entities/],
        [svg("<text>&#60;</text>"), /only predefined XML entities/],
        [svg("<text><![CDATA[text]]></text>"), /unsupported SVG element/],
        [svg("<g><rect></g>"), /unexpected SVG closing tag/],
        [svg("<text><g/></text>"), /unexpected SVG child/],
        ["<!DOCTYPE svg>" + svg("<g/>"), /unsupported SVG element or XML construct/],
        [svg("<g/>") + svg("<g/>"), /one standalone <svg> root/],
        ['<svg viewBox="0 0 1 1"><g/></svg>', /requires xmlns and viewBox/],
        [svg("<g/>").replace("http://www.w3.org/2000/svg", "urn:other"), /invalid SVG attribute xmlns/],
    ];
    for (const [candidate, diagnostic] of cases) assert.throws(() => blockFrom(candidate), diagnostic);
});

test("bounds SVG size, nesting, element count and numeric inputs", () => {
    assert.throws(() => blockFrom(svg("<text>" + "a".repeat(32768) + "</text>")), /SVG exceeds 32768 characters/);
    assert.throws(() => blockFrom(svg("<g>".repeat(16) + "</g>".repeat(16))), /SVG exceeds the element or nesting limit/);
    assert.throws(() => blockFrom(svg("<rect/>".repeat(256))), /SVG exceeds the element or nesting limit/);
    assert.throws(() => blockFrom(svg('<circle r="10001"/>')), /invalid SVG attribute r/);
    assert.throws(() => blockFrom(svg('<path d="M 1 1 A 1 1 0 2 0 3 4"/>')), /invalid SVG attribute d/);
    assert.throws(() => blockFrom(svg('<g opacity="-1"/>')), /invalid SVG attribute opacity/);
    assert.throws(() => blockFrom(svg("<g/>").replace("640", "0")), /invalid SVG attribute viewBox/);
});

test("estimates Ukrainian narration at 150 words per minute, with padding and a minimum", () => {
    assert.equal(textBlockMs("Подивись на цю стрілку."), 4000);
    assert.equal(textBlockMs("  Один\tдва три чотири п’ять шість сім вісім дев’ять десять  "), 4600);
});

test("audio requires an approved base64 data URI and a complete ordered timeline inside the duration", () => {
    const slide = { blocks: [{ id: "minute-hand" }, { id: "hour-hand" }] };
    const first = { blockId: "minute-hand", startMs: 0 };
    const second = { blockId: "hour-hand", startMs: 1203.5 };
    const candidate = { src: "data:audio/mpeg;base64,AA==", durationMs: 2200, marks: [first, second] };
    assert.equal(validMedia(slide, candidate), true);
    assert.equal(validMedia(slide, { ...candidate, src: "data:audio/wav;base64,QUJD", marks: [{ ...first, startMs: 50 }, second] }), true);
    assert.equal(validMedia({ blocks: [] }, { ...candidate, marks: [] }), false);

    for (const override of [
        { src: "data:audio/mp3;base64,AA==" }, { src: "data:audio/wav;base64," }, { src: "data:audio/wav;base64,AA" },
        { src: "data:audio/wav;base64,A=== " }, { src: "data:audio/wav;base64,AA==\n" }, { src: "file:audio.wav" },
        { durationMs: Infinity }, { durationMs: 0 }, { durationMs: "2000" }, { durationMs: second.startMs },
        { marks: [first] }, { marks: [first, ,] }, { marks: [second, first] }, { marks: [first, { ...second, startMs: 0 }] },
        { marks: [{ ...first, startMs: -1 }, second] }, { marks: [first, { ...second, startMs: NaN }] },
    ]) assert.equal(validMedia(slide, { ...candidate, ...override }), false, JSON.stringify(override));
    assert.equal(validMedia(slide, null), false);
});
