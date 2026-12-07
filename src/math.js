/** Bounded formula validation and offline rendering: KaTeX for v6, legacy MathML for v2–v5. */
(function (root) {
    'use strict';
    const messages = typeof module !== 'undefined' && module.exports ? require('./messages.js') : root.FlashcardsMessages;
    const katex = typeof module !== 'undefined' && module.exports ? require('../vendor/katex/katex.min.js') : root.katex;
    const symbols = Object.freeze({pi:'π',alpha:'α',beta:'β',gamma:'γ',theta:'θ',Delta:'Δ',cdot:'·',times:'×',div:'÷',pm:'±',le:'≤',ge:'≥',ne:'≠',approx:'≈',circ:'°',angle:'∠',triangle:'△',infty:'∞',parallel:'∥',perp:'⊥'});
    const node = (tag, children = [], text = '') => ({tag, children, text});

    /** Parse one bounded expression into a DOM-independent tree.
     * @param {string} source - Restricted LaTeX, up to 1000 characters.
     * @param {string} format - Card format; v6/v5 reject empty text arguments, and only v6 adds the vert command.
     * @returns {object} MathML-shaped tree.
     * @throws {Error} On unsupported syntax, missing arguments or excessive nesting.
     */
    function parseLegacyFormula(source, format = 'adaptive-cards-v4') {
        if (!source.trim() || source.length > 1000) throw messages.error("error.math_01",[]);
        let pos = 0;
        const space = () => { while (/\s/.test(source[pos] || '') && pos < source.length) pos++; };
        /** Parse a required braced command argument.
         * @param {number} depth - Current nesting depth.
         * @returns {object} Argument tree.
         */
        function group(depth) {
            space();
            if (source[pos] !== '{') throw messages.error("error.math_02",[]);
            pos++;
            return row(depth + 1, true);
        }
        /** Read one base atom, without trailing scripts.
         * @param {number} depth - Nesting depth.
         * @returns {object} One expression tree.
         */
        function atom(depth) {
            space();
            if (depth > 20) throw messages.error("error.math_03",[]);
            const char = source[pos++];
            if (!char || char === '}' || char === '^' || char === '_') throw messages.error("error.math_04",[]);
            if (char === '{') return row(depth + 1, true);
            if (char === '\\') {
                const command = /^[a-zA-Z]+/.exec(source.slice(pos));
                if (!command) {
                    if ([',',';'].includes(source[pos])) { pos++; return node('mtext', [], ' '); }
                    throw messages.error("error.math_05",[]);
                }
                pos += command[0].length;
                const name = command[0];
                if (format === 'adaptive-cards-v6' && name === 'vert') return node('mo', [], '|');
                if (name === 'frac') return node('mfrac', [group(depth), group(depth)]);
                if (name === 'sqrt') return node('msqrt', [group(depth)]);
                if (name === 'text') {
                    space();
                    if (source[pos++] !== '{') throw messages.error("error.math_06",[]);
                    const end = source.indexOf('}', pos);
                    if (end < 0 || /[{}\\]/.test(source.slice(pos, end))) throw messages.error("error.math_07",[]);
                    const value = source.slice(pos, end); pos = end + 1;
                    if (['adaptive-cards-v5','adaptive-cards-v6'].includes(format) && !value.trim()) throw messages.error("error.math_08",[]);
                    return node('mtext', [], value);
                }
                if (!Object.hasOwn(symbols, name)) throw messages.error('error.command',[name]);
                return node(['pi','alpha','beta','gamma','theta','Delta'].includes(name) ? 'mi' : 'mo', [], symbols[name]);
            }
            if (/[0-9]/.test(char)) {
                const rest = /^[0-9.,]*/.exec(source.slice(pos))[0]; pos += rest.length;
                return node('mn', [], char + rest);
            }
            if (/[a-zA-Zа-яА-ЯёЁ]/.test(char)) return node('mi', [], char);
            return node('mo', [], char);
        }
        /** Parse an expression until its matching brace or end.
         * @param {number} depth - Nesting depth.
         * @param {boolean} braced - Whether a closing brace is required.
         * @returns {object} Row tree.
         */
        function row(depth, braced) {
            if (depth > 20) throw messages.error("error.math_09",[]);
            const children = [];
            space();
            while (pos < source.length && source[pos] !== '}') {
                const base = atom(depth);
                let sub = null, sup = null;
                space();
                while (source[pos] === '^' || source[pos] === '_') {
                    const op = source[pos++];
                    if ((op === '^' && sup) || (op === '_' && sub)) throw messages.error("error.math_10",[]);
                    const arg = atom(depth + 1);
                    if (op === '^') sup = arg; else sub = arg;
                    space();
                }
                children.push(sub && sup ? node('msubsup',[base,sub,sup]) : sub ? node('msub',[base,sub]) : sup ? node('msup',[base,sup]) : base);
                space();
            }
            if (braced) {
                if (source[pos] !== '}') throw messages.error("error.math_11",[]);
                pos++;
                if (!children.length) throw messages.error("error.math_12",[]);
            } else if (source[pos] === '}') throw messages.error("error.math_13",[]);
            return node('mrow', children);
        }
        return row(0, false);
    }

    /** Create isolated settings for untrusted mathematics; macros never persist between formulas.
     * @param {boolean} displayMode - Whether to use display rather than inline typography.
     * @returns {object} Identical validation/rendering options with bounded expansion and dimensions.
     */
    function katexOptions(displayMode = false) {
        return {displayMode,output:'htmlAndMathml',throwOnError:true,trust:false,strict:'error',maxExpand:1000,maxSize:10,macros:Object.create(null)};
    }

    /** Validate one formula before import using the same engine as the visible v6 renderer.
     * @param {string} source - Nonempty LaTeX, at most 1000 characters and 20 braced levels.
     * @param {string} format - v6 selects KaTeX; omitted/legacy formats retain their MathML tree contract.
     * @param {boolean} displayMode - Whether the v6 formula has display delimiters; defaults to inline.
     * @returns {object} Validated v6 token {tag:'katex',source} or a legacy MathML-shaped tree.
     * @throws {Error} Localized syntax/limit error; resource, HTML and macro-definition commands are rejected.
     */
    function parseFormula(source, format = 'adaptive-cards-v4', displayMode = false) {
        if(format!=='adaptive-cards-v6')return parseLegacyFormula(source,format);
        if(typeof source!=='string' || !source.trim() || source.length>1000)throw messages.error('error.math_01',[]);
        // KaTeX's trust boundary forbids active resources; reject these commands explicitly as import errors too.
        const forbidden=/\\(?:href|url|includegraphics|htmlClass|htmlId|htmlStyle|htmlData|html@mathml|def|gdef|edef|xdef|let|futurelet|global|newcommand|renewcommand|providecommand|newenvironment|renewenvironment|csname|endcsname|catcode|input|include|require|begingroup|endgroup)(?![a-zA-Z])/;
        if(forbidden.test(source) || /\\[a-zA-Z]*@/.test(source))throw messages.error('error.math_16',[]);
        if(/\\text\s*\{\s*\}/.test(source))throw messages.error('error.math_08',[]);
        if(/(?<!\\)\{\s*\}/.test(source))throw messages.error('error.math_12',[]);
        let depth=0;
        const groups=/\\(?:left|right|begin|end|bgroup|egroup)(?![a-zA-Z])|\\.|[{}]/g;
        for(const [token] of source.matchAll(groups)) {
            if(['{','\\left','\\begin','\\bgroup'].includes(token)) {if(++depth>20)throw messages.error('error.math_03',[]);}
            if(['}','\\right','\\end','\\egroup'].includes(token) && --depth<0)throw messages.error('error.math_13',[]);
        }
        if(depth)throw messages.error('error.math_11',[]);
        try {katex.renderToString(source,katexOptions(displayMode));}
        catch {throw messages.error('error.math_16',[]);}
        return {tag:'katex',source};
    }

    /** Split text and validate all formula spans; unmatched dollars are errors.
     * @param {string} text - Plain text with $inline$ or $$display$$ expressions.
     * @param {string} format - Card format; v6/v5 decode plain-text \\$, legacy versions retain their delimiter semantics.
     * @returns {Array<object>} Text and parsed math spans.
     * @throws {Error} On malformed delimiters or unsupported formulas.
     */
    function splitContent(text, format = 'adaptive-cards-v4') {
        const parts = [];
        let pos = 0, plain = '';
        while (pos < text.length) {
            if (['adaptive-cards-v5','adaptive-cards-v6'].includes(format) && text[pos] === '\\' && text[pos+1] === '$') {
                plain += '$'; pos += 2; continue;
            }
            if (text[pos] !== '$') { plain += text[pos++]; continue; }
            const start = pos;
            if (plain) { parts.push({text:plain}); plain = ''; }
            const display = text[start + 1] === '$';
            const delimiter = display ? '$$' : '$';
            const end = text.indexOf(delimiter, start + delimiter.length);
            if (end < 0) throw messages.error("error.math_14",[]);
            const source = text.slice(start + delimiter.length, end);
            if (source.includes('$')) throw messages.error("error.math_15",[]);
            parts.push({source, display, tree:parseFormula(source,format,display)});
            pos = end + delimiter.length;
        }
        if (plain) parts.push({text:plain});
        return parts;
    }

    /** Replace a container with literal text and validated math; document stays caller-owned.
     * @param {HTMLElement} element - Destination container.
     * @param {string} text - Already validated content; validated again defensively.
     * @param {string} format - Card format; omitted retains legacy dollar semantics.
     */
    function renderContent(element, text, format = 'adaptive-cards-v4') {
        const doc = element.ownerDocument;
        const ns = 'http://www.w3.org/1998/Math/MathML';
        /** Materialize a whitelisted tree without parsing HTML.
         * @param {object} tree - Parser-produced node.
         * @returns {Element} MathML element.
         */
        function materialize(tree) {
            const result = doc.createElementNS(ns, tree.tag);
            if (tree.text) result.textContent = tree.text;
            for (const child of tree.children) result.append(materialize(child));
            return result;
        }
        element.replaceChildren();
        for (const part of splitContent(text,format)) {
            if (!part.tree) { element.append(doc.createTextNode(part.text)); continue; }
            const wrapper = doc.createElement('span'); wrapper.className = part.display ? 'formula display' : 'formula';
            if(format==='adaptive-cards-v6') {
                wrapper.className+=' katex-formula';
                // Only validated mathematics reaches KaTeX's DOM builder; prose never becomes HTML.
                katex.render(part.source,wrapper,katexOptions(part.display));
                element.append(wrapper);continue;
            }
            const math = doc.createElementNS(ns,'math');
            math.setAttribute('aria-label', part.source);
            if (part.display) math.setAttribute('display','block');
            math.append(materialize(part.tree)); wrapper.append(math); element.append(wrapper);
        }
    }
    const api = Object.freeze({parseFormula, splitContent, renderContent});
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
    else root.FlashcardsMath = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
