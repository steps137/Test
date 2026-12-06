/** Restricted LaTeX parser and safe MathML renderer; no HTML interpretation or network access. */
(function (root) {
    'use strict';
    const symbols = Object.freeze({pi:'π',alpha:'α',beta:'β',gamma:'γ',theta:'θ',Delta:'Δ',cdot:'·',times:'×',div:'÷',pm:'±',le:'≤',ge:'≥',ne:'≠',approx:'≈',circ:'°',angle:'∠',triangle:'△',infty:'∞',parallel:'∥',perp:'⊥'});
    const node = (tag, children = [], text = '') => ({tag, children, text});

    /** Parse one bounded expression into a DOM-independent tree.
     * @param {string} source - Restricted LaTeX, up to 1000 characters.
     * @param {string} format - Card format; v6/v5 reject empty text arguments, and only v6 adds the vert command.
     * @returns {object} MathML-shaped tree.
     * @throws {Error} On unsupported syntax, missing arguments or excessive nesting.
     */
    function parseFormula(source, format = 'adaptive-cards-v4') {
        if (!source.trim() || source.length > 1000) throw new Error('Формула пуста или длиннее 1000 символов.');
        let pos = 0;
        const space = () => { while (/\s/.test(source[pos] || '') && pos < source.length) pos++; };
        /** Parse a required braced command argument.
         * @param {number} depth - Current nesting depth.
         * @returns {object} Argument tree.
         */
        function group(depth) {
            space();
            if (source[pos] !== '{') throw new Error('Аргумент команды нужно заключить в {...}.');
            pos++;
            return row(depth + 1, true);
        }
        /** Read one base atom, without trailing scripts.
         * @param {number} depth - Nesting depth.
         * @returns {object} One expression tree.
         */
        function atom(depth) {
            space();
            if (depth > 20) throw new Error('В формуле больше 20 уровней вложенности.');
            const char = source[pos++];
            if (!char || char === '}' || char === '^' || char === '_') throw new Error('В формуле пропущен аргумент.');
            if (char === '{') return row(depth + 1, true);
            if (char === '\\') {
                const command = /^[a-zA-Z]+/.exec(source.slice(pos));
                if (!command) {
                    if ([',',';'].includes(source[pos])) { pos++; return node('mtext', [], ' '); }
                    throw new Error('Неизвестная команда после обратной косой черты.');
                }
                pos += command[0].length;
                const name = command[0];
                if (format === 'adaptive-cards-v6' && name === 'vert') return node('mo', [], '|');
                if (name === 'frac') return node('mfrac', [group(depth), group(depth)]);
                if (name === 'sqrt') return node('msqrt', [group(depth)]);
                if (name === 'text') {
                    space();
                    if (source[pos++] !== '{') throw new Error('После text ожидается {...}.');
                    const end = source.indexOf('}', pos);
                    if (end < 0 || /[{}\\]/.test(source.slice(pos, end))) throw new Error('В text нужен простой текст без вложенных команд.');
                    const value = source.slice(pos, end); pos = end + 1;
                    if (['adaptive-cards-v5','adaptive-cards-v6'].includes(format) && !value.trim()) throw new Error('Пустой аргумент text в формуле.');
                    return node('mtext', [], value);
                }
                if (!Object.hasOwn(symbols, name)) throw new Error(`Команда \\${name} не поддерживается.`);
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
            if (depth > 20) throw new Error('В формуле больше 20 уровней вложенности.');
            const children = [];
            space();
            while (pos < source.length && source[pos] !== '}') {
                const base = atom(depth);
                let sub = null, sup = null;
                space();
                while (source[pos] === '^' || source[pos] === '_') {
                    const op = source[pos++];
                    if ((op === '^' && sup) || (op === '_' && sub)) throw new Error('Повторная степень или индекс у одного символа.');
                    const arg = atom(depth + 1);
                    if (op === '^') sup = arg; else sub = arg;
                    space();
                }
                children.push(sub && sup ? node('msubsup',[base,sub,sup]) : sub ? node('msub',[base,sub]) : sup ? node('msup',[base,sup]) : base);
                space();
            }
            if (braced) {
                if (source[pos] !== '}') throw new Error('Незакрытая группа {...} в формуле.');
                pos++;
                if (!children.length) throw new Error('Пустая группа в формуле.');
            } else if (source[pos] === '}') throw new Error('Лишняя } в формуле.');
            return node('mrow', children);
        }
        return row(0, false);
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
            if (end < 0) throw new Error('Непарные разделители $ или $$ в тексте.');
            const source = text.slice(start + delimiter.length, end);
            if (source.includes('$')) throw new Error('Смешаны разделители формул.');
            parts.push({source, display, tree:parseFormula(source,format)});
            pos = end + delimiter.length;
        }
        if (plain) parts.push({text:plain});
        return parts;
    }

    /** Replace a container with safe text and MathML nodes; document stays caller-owned.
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
