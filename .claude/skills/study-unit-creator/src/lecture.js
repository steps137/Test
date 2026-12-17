/** Parses lecture Markdown and validates scene content and audio metadata without a DOM. */
(function (root, factory) {
    if (typeof module === "object" && module.exports) module.exports = factory(require("./theory.js"), require("./math.js"), require("./messages.js"));
    else root.FlashcardsLecture = factory(root.FlashcardsTheory, root.FlashcardsMath, root.FlashcardsMessages);
})(globalThis, function (theory, math, messages) {
    "use strict";

    const {contentLanguages} = messages;
    const idPattern = "[a-z][a-z0-9]*(?:-[a-z0-9]+)*";
    const idToken = new RegExp(`^${idPattern}$`);
    const maxIdLength = 64;
    const maxSourceLength = 2 * 1024 * 1024;
    const maxSvgLength = 32 * 1024;
    const maxSvgElements = 256;
    const maxSvgDepth = 16;
    const lectureMarker = /^\uFEFF?<!-- (lecture-v[12]) -->(?=\r?\n|$)/;
    const elementHeading = new RegExp(`^:::(text|definition|formula|figure) +(${idPattern})(?: *\\| *(.+))?$`);
    const svgNamespace = "http://www.w3.org/2000/svg";
    const xmlCharacters = /^[\t\n\r\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]*$/u;
    const xmlEntities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
    const xmlEscapes = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
    const elementAttributes = new Map([
        ["svg", "xmlns viewBox"],
        ["g", ""],
        ["rect", "x y width height rx ry"],
        ["circle", "cx cy r"],
        ["line", "x1 y1 x2 y2"],
        ["path", "d"],
        ["text", "x y dx dy text-anchor font-size font-family font-weight"],
    ].map(([tag, names]) => [tag, new Set(names.split(" "))]));
    const numberToken = "[+-]?(?:[0-9]+(?:\\.[0-9]*)?|\\.[0-9]+)(?:[eE][+-]?[0-9]+)?";
    const numberPattern = new RegExp(`^${numberToken}$`);
    const pathArity = { M: 2, Z: 0, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7 };
    const paint = /^(?:#[0-9a-f]{3,4}|#[0-9a-f]{6}|#[0-9a-f]{8}|none|transparent|currentColor|black|silver|gray|white|maroon|red|purple|fuchsia|green|lime|olive|yellow|navy|blue|teal|aqua|orange)$/i;

    const boundedNumber = (value, minimum = -10000, maximum = 10000) =>
        value.length <= 24 && numberPattern.test(value) && Number(value) >= minimum && Number(value) <= maximum;
    const opacity = value => boundedNumber(value, 0, 1);
    const size = value => boundedNumber(value, 0);
    const presentation = new Map([
        ["fill", value => paint.test(value)],
        ["stroke", value => paint.test(value)],
        ["stroke-width", size],
        ["stroke-linecap", value => /^(?:butt|round|square)$/.test(value)],
        ["stroke-linejoin", value => /^(?:miter|round|bevel)$/.test(value)],
        ["opacity", opacity],
        ["fill-opacity", opacity],
        ["stroke-opacity", opacity],
    ]);

    /**
     * Check a path using explicit SVG commands and bounded numeric operands.
     * @param {string} value - Path instructions with separated operands.
     * @returns {boolean} Whether the path uses the supported SVG path subset.
     */
    function validPath(value) {
        const command = /([MmZzLlHhVvCcSsQqTtAa])([^MmZzLlHhVvCcSsQqTtAa]*)/gy;
        if (!/^[Mm]/.test(value) || value.length > 4096) return false;
        let used = 0;
        for (let part; (part = command.exec(value));) {
            used = command.lastIndex;
            const type = part[1].toUpperCase();
            const args = part[2].trim();
            const arity = pathArity[type];
            if (arity === 0) {
                if (args) return false;
                continue;
            }
            const operands = args.split(/ *, *| +/);
            if (!args || operands.length % arity || !operands.every(value => boundedNumber(value))) return false;
            if (type === "A") {
                for (let index = 0; index < operands.length; index += arity) {
                    if (Number(operands[index]) < 0 || Number(operands[index + 1]) < 0) return false;
                    if (!/^[01]$/.test(operands[index + 3]) || !/^[01]$/.test(operands[index + 4])) return false;
                }
            }
        }
        return used === value.length;
    }

    const svgValue = new Map([
        ["xmlns", value => value === svgNamespace],
        ["viewBox", value => {
            const values = value.split(/ *, *| +/);
            return values.length === 4 && values.every(value => boundedNumber(value)) &&
                Number(values[2]) > 0 && Number(values[3]) > 0;
        }],
        ["width", size], ["height", size], ["rx", size], ["ry", size], ["r", size],
        ["d", validPath],
        ["text-anchor", value => /^(?:start|middle|end)$/.test(value)],
        ["font-size", size],
        ["font-family", value => value.length <= 96 && value.split(",").every(family => /^[A-Za-z][A-Za-z0-9 -]*$/.test(family.trim()))],
        ["font-weight", value => /^(?:normal|bold|[1-9]00)$/.test(value)],
    ]);

    /**
     * Rebuild a standalone XML image from the closed lecture SVG grammar.
     * @param {string} source - SVG fence content, with LF line endings.
     * @param {(message: string) => never} fail - Throws a diagnostic associated with the lecture block.
     * @param {Set<string>} [parts] - Collect named top-level groups when a board can reveal them.
     * @returns {string} Canonical SVG suitable for an inert SVG image source.
     */
    function canonicalSvg(source, fail, parts) {
        if (source.length > maxSvgLength) fail(`SVG exceeds ${maxSvgLength} characters`);
        const input = source.trim();
        const openTag = /<([A-Za-z][A-Za-z0-9-]*)/y;
        const closeTag = /<\/([A-Za-z][A-Za-z0-9-]*)[ \t\n]*>/y;
        const attribute = /[ \t\n]+([A-Za-z][A-Za-z0-9-]*)[ \t\n]*=[ \t\n]*(?:"([^"<]*)"|'([^'<]*)')/y;
        const endTag = /[ \t\n]*(\/?>)/y;
        const output = [];
        const stack = [];
        let offset = 0;
        let elements = 0;
        while (offset < input.length) {
            const parent = stack[stack.length - 1];
            if (input[offset] !== "<") {
                const next = input.indexOf("<", offset);
                const content = input.slice(offset, next < 0 ? input.length : next);
                offset += content.length;
                if (parent === "text") output.push(escapeXml(decodeXml(content, fail)));
                else if (!/^[ \t\n]*$/.test(content)) fail("unexpected SVG text outside <text>");
                continue;
            }
            closeTag.lastIndex = offset;
            const closing = closeTag.exec(input);
            if (closing) {
                if (closing[1] !== parent) fail(`unexpected SVG closing tag </${closing[1]}>`);
                stack.pop();
                output.push(`</${parent}>`);
                offset = closeTag.lastIndex;
                continue;
            }
            openTag.lastIndex = offset;
            const opening = openTag.exec(input);
            const tag = opening?.[1];
            if (!elementAttributes.has(tag)) fail("unsupported SVG element or XML construct");
            if ((elements === 0 && tag !== "svg") || (elements > 0 && (!parent || tag === "svg"))) {
                fail("SVG requires one standalone <svg> root");
            }
            if (parent && parent !== "svg" && parent !== "g") fail(`unexpected SVG child inside <${parent}>`);
            if (++elements > maxSvgElements || stack.length >= maxSvgDepth) fail("SVG exceeds the element or nesting limit");

            const attributes = new Map();
            attribute.lastIndex = openTag.lastIndex;
            offset = attribute.lastIndex;
            for (let match; (match = attribute.exec(input));) {
                offset = attribute.lastIndex;
                const [, name, doubleQuoted, singleQuoted] = match;
                const part = name === "data-part" && parts && tag === "g" && parent === "svg";
                const validator = part ? value => value.length <= maxIdLength && idToken.test(value) :
                    presentation.get(name) || (elementAttributes.get(tag).has(name) && (svgValue.get(name) || boundedNumber));
                if (!validator || attributes.has(name)) fail(`unexpected or duplicate SVG attribute ${name} on <${tag}>`);
                const value = decodeXml(doubleQuoted ?? singleQuoted, fail).replace(/[ \t\n]+/g, " ").trim();
                if (!validator(value)) fail(`invalid SVG attribute ${name} on <${tag}>`);
                if (part) {
                    if (parts.has(value)) fail(`duplicate SVG part '${value}'`);
                    parts.add(value);
                }
                attributes.set(name, value);
            }
            endTag.lastIndex = offset;
            const end = endTag.exec(input);
            if (!end) fail(`malformed SVG attributes on <${tag}>`);
            if (tag === "svg" && (!attributes.has("xmlns") || !attributes.has("viewBox"))) {
                fail("the <svg> root requires xmlns and viewBox");
            }
            const markup = [...attributes.keys()].sort().map(name => ` ${name}="${escapeXml(attributes.get(name))}"`).join("");
            output.push(`<${tag}${markup}>`);
            if (end[1] === "/>") output.push(`</${tag}>`);
            else stack.push(tag);
            offset = endTag.lastIndex;
        }
        if (!elements || stack.length) fail("missing or unclosed SVG element");
        return output.join("");
    }

    /**
     * Decode the five predefined XML entities once and reject every other entity reference.
     * @param {string} value - XML text or attribute content.
     * @param {(message: string) => never} fail - Throws a diagnostic associated with the lecture block.
     * @returns {string} Literal XML character data.
     */
    function decodeXml(value, fail) {
        if (!xmlCharacters.test(value)) fail("invalid SVG XML characters");
        return value.replace(/&(?:(amp|lt|gt|quot|apos);)?/g, (_, entity) => {
            if (!entity) fail("only predefined XML entities are allowed in SVG");
            return xmlEntities[entity];
        });
    }

    const escapeXml = value => value.replace(/[&<>"']/g, character => xmlEscapes[character]);

    /**
     * Recognize a supported lecture header before invoking the corresponding material parser.
     * @param {string} source - Raw Markdown, optionally with a BOM.
     * @returns {boolean} Whether the first line declares a supported lecture version.
     */
    function isLectureSource(source) {
        return lectureMarker.test(source);
    }

    /**
     * Parse lecture Markdown, checking every element before it can be shown.
     * @param {string} source - Author source with optional BOM and LF or CRLF line endings.
     * @returns {object} Hierarchy in author order. V2 has a format tag, slide elements and layout, and step `show` arrays.
     * @throws {Error} On invalid content, with a source line and a specific diagnostic.
     */
    function parseLecture(source) {
        if (typeof source !== "string" || source.length > maxSourceLength || !xmlCharacters.test(source)) {
            throw new Error(`Lecture line 1: expected valid text of at most ${maxSourceLength} characters`);
        }
        const lines = source.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").split("\n");
        let cursor = 0;
        const current = () => lines[cursor]?.trim() ?? "";
        const skipBlank = () => { while (cursor < lines.length && !current()) cursor++; };
        const fail = (message, line = cursor, reference) => {
            const error = new Error(`Lecture line ${line + 1}: ${message}`);
            if (reference) error.unknownElement = reference;
            throw error;
        };
        const version = lectureMarker.exec(lines[cursor++])?.[1];
        if (!version) fail("expected <!-- lecture-v1 --> or <!-- lecture-v2 -->", 0);
        const v2 = version === "lecture-v2";

        /**
         * Read a single required nonempty field, allowing empty lines between fields.
         * @param {RegExp} pattern - Expected line format with the value in its first capture.
         * @param {string} description - Expected field for diagnostics.
         * @returns {string[]} The matched line and its captures.
         */
        function readField(pattern, description) {
            skipBlank();
            const match = pattern.exec(current());
            if (!match) fail(`expected ${description}`);
            cursor++;
            return match;
        }

        const [, bankId] = readField(new RegExp(`^bank: +(${idPattern})$`), "bank: <id>");
        if (bankId.length > maxIdLength) fail(`bank id exceeds ${maxIdLength} characters`, cursor - 1);
        const [, language] = readField(new RegExp(`^language: +(${contentLanguages.join("|")})$`),
            `language: ${contentLanguages.join(", ")}`);
        const [, title] = readField(/^# +(.+)$/, "a lecture title (# …)");
        const chapterOrSlideIds = new Set();
        const chapters = [];
        const groupHeadings = ["##", "###", "####"].map(marker => new RegExp(`^${marker} +(${idPattern}) *\\| *(.+)$`));

        /**
         * Read a chapter, slide or block heading and reserve its ID in the applicable scope.
         * @param {number} level - Zero-based chapter/slide/block heading level.
         * @param {Set<string>} seenIds - IDs already used in the applicable scope.
         * @returns {{id: string, title: string}} The stable ID and heading text.
         */
        function readHeading(level, seenIds) {
            const kind = ["chapter", "slide", "block"][level];
            const [, id, text] = readField(groupHeadings[level], `a ${kind} heading with <id> | <title>`);
            if (id.length > maxIdLength) fail(`${kind} id exceeds ${maxIdLength} characters`, cursor - 1);
            if (seenIds.has(id)) fail(`duplicate ${kind} id '${id}'`, cursor - 1);
            seenIds.add(id);
            return { id, title: text };
        }

        /** Read one validated figure with a separate accessible description.
         * @param {string} id - Author location used in SVG diagnostics.
         * @param {boolean} [board] - Allow direct named groups for drawing and focus.
         * @returns {{alt: string, svg: string, parts?: string[]}} Figure description and canonical SVG.
         */
        function readFigure(id, board) {
            const [, alt] = readField(/^Alt: +(.+)$/, "a nonempty Alt: line");
            readField(/^```svg$/, "an opening SVG fence (```svg)");
            const start = cursor;
            while (cursor < lines.length && current() !== "```") cursor++;
            if (cursor === lines.length) fail("unclosed SVG fence", start - 1);
            const parts = board ? new Set() : undefined;
            const svg = canonicalSvg(lines.slice(start, cursor).join("\n"), message => fail(`${id}: ${message}`, start), parts);
            cursor++;
            return { alt, svg, ...(parts?.size && { parts: [...parts] }) };
        }

        /** Read v2 layout and declarations before the first step.
         * @returns {object} Layout and declarations indexed for reference checks.
         */
        function readElements() {
            skipBlank();
            let layout = "stack";
            if (current().startsWith("Layout:")) {
                [, layout] = readField(/^Layout: +(split|board)$/, "Layout: split or Layout: board");
            }
            const board = layout === "board";
            let columns;
            let rows;
            let placementLine;
            if (board) {
                skipBlank();
                placementLine = cursor;
                if (current().startsWith("Row:")) {
                    rows = [];
                    do {
                        const [, left, right] = readField(/^Row: +([^|]+)(?:\|([^|]+))?$/, "Row: IDs or Row: left IDs | right IDs");
                        rows.push(right === undefined ? [listIds(left)] : [listIds(left), listIds(right)]);
                        skipBlank();
                    } while (current().startsWith("Row:"));
                } else {
                    columns = readField(/^Columns: +([^|]+)\|([^|]+)$/, "Columns: left IDs | right IDs").slice(1).map(listIds);
                }
            }
            const elements = new Map();
            skipBlank();
            const first = cursor;
            while (current().startsWith(":::")) {
                const [, type, id, title] = readField(elementHeading, "a slide element (:::type id | optional title)");
                if (id.length > maxIdLength) fail(`element id exceeds ${maxIdLength} characters`, cursor - 1);
                if (elements.has(id)) fail(`duplicate element id '${id}'`, cursor - 1);
                if (type === "definition" && !title) fail(`definition '${id}' requires a title`, cursor - 1);
                const element = { id, type, title: title ?? "" };
                skipBlank();
                if (board && current().startsWith("Accent:")) {
                    [, element.accent] = readField(/^Accent: +(blue|red|green|amber)$/, "Accent: blue, red, green or amber");
                    skipBlank();
                }
                if (board && current().startsWith("Style:")) {
                    [, element.style] = readField(/^Style: +(plain|rule|wash|panel|outline)$/, "Style: plain, rule, wash, panel or outline");
                    skipBlank();
                    if (type === "formula" && element.style !== "plain" && element.style !== "outline") {
                        fail("Formula style must be plain or outline", cursor - 1);
                    }
                }
                if (board && current().startsWith("Labels:")) {
                    if (type !== "figure") fail("Labels is available only on figures");
                    [, element.labels] = readField(/^Labels: +(match)$/, "Labels: match");
                }
                if (type === "figure") Object.assign(element, readFigure(id, board));
                else {
                    skipBlank();
                    const start = cursor;
                    while (cursor < lines.length && !current().startsWith(":::")) cursor++;
                    if (cursor === lines.length) fail(`unclosed element '${id}'`, start - 1);
                    const content = lines.slice(start, cursor).join("\n").trimEnd();
                    try {
                        if (type === "formula") {
                            const formula = /^\$\$([^$]+)\$\$$/.exec(content);
                            if (!formula) throw new Error("expected a single display formula ($$…$$)");
                            math.parseFormula(formula[1].trim(), "adaptive-cards-v6", true);
                        } else theory.parseBody(content, []);
                    } catch (error) {
                        fail(`${id}: ${error.message}`, start);
                    }
                    element.content = content;
                }
                readField(/^:::$/, "an element closing line (:::)");
                elements.set(id, element);
                skipBlank();
            }
            if (!elements.size) fail("expected at least one slide element", first);
            if (board) {
                const placement = rows ? rows.flat(2) : columns.flat();
                if (new Set(placement).size !== elements.size || placement.length !== elements.size ||
                    placement.some(id => !elements.has(id))) {
                    fail(`${rows ? "Row entries" : "Columns"} must place every slide element exactly once`, placementLine);
                }
            }
            return { layout, elements, columns, rows };
        }

        const listIds = value => value.split(",").map(id => id.trim());

        /** Resolve a step's complete, ordered visibility list against this slide's declarations.
         * @param {Map<string, object>} elements - Declarations on the current slide.
         * @param {string} layout - Selected presentation mode.
         * @returns {string[]} Visible element IDs, in the order written in Show.
         */
        function readShow(elements, layout) {
            const [, value] = readField(/^Show: +(.+)$/, "a nonempty Show: list");
            const ids = listIds(value);
            if (ids.includes("")) fail("Show must contain a comma-separated list of element IDs", cursor - 1);
            for (const id of ids) {
                if (!elements.has(id)) fail(`Show references unknown element '${id}'`, cursor - 1, id);
            }
            if (new Set(ids).size !== ids.length) fail("Show contains a duplicate element ID", cursor - 1);
            if (layout === "split" && ids.filter(id => elements.get(id).type === "figure").length > 1) {
                fail("split layout allows only one visible figure per step", cursor - 1);
            }
            return ids;
        }

        /** Resolve a board step. Draw names visible SVG groups; focus names visible blocks or groups.
         * @param {Map<string, object>} elements - Declarations on the current slide.
         * @param {string[]} show - Validated visible blocks.
         * @returns {{draw: string[], focus: string[]}} Complete sets for the current step.
         */
        function readBoardStep(elements, show) {
            skipBlank();
            const draw = current().startsWith("Draw:") ? listIds(readField(/^Draw: +(.+)$/, "Draw: figure.part, …")[1]) : [];
            const allowedParts = new Set(show.flatMap(id => (elements.get(id).parts ?? []).map(part => `${id}.${part}`)));
            if (new Set(draw).size !== draw.length || draw.some(id => !allowedParts.has(id))) {
                fail("Draw requires distinct parts of figures listed in Show", cursor - 1);
            }
            skipBlank();
            const focus = current().startsWith("Focus:") ? listIds(readField(/^Focus: +(.+)$/, "Focus: block or figure.part, …")[1]) : [];
            const visible = new Set([...show, ...draw]);
            if (new Set(focus).size !== focus.length || focus.some(id => !visible.has(id))) {
                fail("Focus requires distinct blocks in Show or parts in Draw", cursor - 1);
            }
            return { draw, focus };
        }

        skipBlank();
        while (cursor < lines.length) {
            const chapter = { ...readHeading(0, chapterOrSlideIds), slides: [] };
            do {
                const slide = { ...readHeading(1, chapterOrSlideIds), blocks: [] };
                const scene = v2 ? readElements() : null;
                if (scene) {
                    slide.layout = scene.layout;
                    slide.elements = [...scene.elements.values()];
                    if (scene.columns) slide.columns = scene.columns;
                    if (scene.rows) slide.rows = scene.rows;
                }
                const blockIds = new Set();
                do {
                    const { id, title: caption } = readHeading(2, blockIds);
                    const [, narration] = readField(/^> +(.+)$/, "a narration line (> …)");
                    const content = scene ? { show: readShow(scene.elements, scene.layout) } : readFigure(id);
                    if (scene?.layout === "board") Object.assign(content, readBoardStep(scene.elements, content.show));
                    slide.blocks.push({ id, caption, narration, ...content });
                    skipBlank();
                } while (current().startsWith("#### "));
                chapter.slides.push(slide);
            } while (current().startsWith("### "));
            chapters.push(chapter);
        }
        if (!chapters.length) fail("expected at least one chapter");
        return { bankId, language, title, chapters, ...(v2 && { format: version }) };
    }

    /**
     * Estimate the reading time of a narration line at 150 words per minute with a 600 ms pause.
     * @param {string} narration - Narration shown in text mode.
     * @returns {number} Milliseconds of display time, with a 4000 ms minimum.
     */
    function textBlockMs(narration) {
        const words = narration.trim().match(/\S+/g) || [];
        return Math.max(4000, words.length * 400 + 600);
    }

    /**
     * Check runtime audio metadata against the current slide block order.
     * @param {{blocks: Array<{id: string}>}} slide - Parsed slide.
     * @param {unknown} candidate - Embedded audio data URI, duration in ms and block start marks in ms.
     * @returns {boolean} Whether the audio descriptor is structurally usable for this slide.
     */
    function validMedia(slide, candidate) {
        if (!Array.isArray(slide?.blocks) || !slide.blocks.length || !candidate ||
            typeof candidate.src !== "string" || !validAudioSource(candidate.src) ||
            !Number.isFinite(candidate.durationMs) || candidate.durationMs <= 0 ||
            !Array.isArray(candidate.marks) || candidate.marks.length !== slide.blocks.length) return false;

        let previous = -1;
        for (const [index, block] of slide.blocks.entries()) {
            const mark = candidate.marks[index];
            if (!mark || !block || typeof block.id !== "string" || mark.blockId !== block.id ||
                !Number.isFinite(mark.startMs) || mark.startMs < 0 || mark.startMs <= previous ||
                mark.startMs >= candidate.durationMs) return false;
            previous = mark.startMs;
        }
        return true;
    }

    /**
     * Check base64 framing without decoding potentially large embedded audio.
     * @param {string} src - Data URI candidate.
     * @returns {boolean} Whether the URI contains standard padded base64 and an approved audio MIME.
     */
    function validAudioSource(src) {
        const prefix = /^data:audio\/(?:mpeg|wav);base64,/.exec(src);
        if (!prefix) return false;
        const payload = src.slice(prefix[0].length);
        const valid = /^[A-Za-z0-9+/]+={0,2}$/.exec(payload);
        return payload.length % 4 === 0 && valid?.[0].length === payload.length;
    }

    /**
     * Check whether every lecture chapter belongs to the requested bank variant.
     * @param {object} lecture - Parsed lecture.
     * @param {string} bankId - Logical bank ID.
     * @param {string} language - Bank variant language.
     * @param {Array<{id: string}>} topics - Topics parsed from the bank.
     * @returns {boolean} Whether identity, language and chapter IDs agree.
     */
    function matchesBank(lecture, bankId, language, topics) {
        if (lecture.bankId !== bankId || lecture.language !== language) return false;
        const topicIds = new Set(topics.map(topic => topic.id));
        return lecture.chapters.every(chapter => topicIds.has(chapter.id));
    }

    return { isLectureSource, parseLecture, textBlockMs, validMedia, matchesBank };
});
