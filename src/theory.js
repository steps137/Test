/** Bounded v6 article Markdown parser. Produces data only; no DOM, HTML, I/O or evaluation. */
(function (root) {
    'use strict';
    const messages = typeof module !== 'undefined' && module.exports ? require('./messages.js') : root.FlashcardsMessages;
    const math = typeof module !== 'undefined' && module.exports ? require('./math.js') : root.FlashcardsMath;
    const FORMAT = 'adaptive-cards-v6';
    const ID = '[a-z][a-z0-9-]{0,63}';

    /** Read inline code, formulas and emphasis before interpreting ordinary text.
     * @param {string} source - One inline span (paragraphs can contain newlines).
     * @returns {Array<object>} Whitelisted inline nodes; unknown markup remains text.
     * @throws {Error} On malformed code/formulas or excessive nesting.
     */
    function inline(source) {
        const nodes = [];
        let pos = 0, plain = '';
        const flush = () => {
            if (plain.includes('![figure:')) throw messages.error("error.theory_01",[]);
            if (plain) nodes.push({type:'text',text:plain}); plain='';
        };
        while (pos < source.length) {
            if (source[pos] === '\\' && source[pos+1] === '$') { plain+='$'; pos+=2; continue; }
            if (source[pos] === '`') {
                flush(); const end=source.indexOf('`',pos+1);
                if (end < 0 || source.slice(pos+1,end).includes('\n') || end===pos+1) throw messages.error("error.theory_02",[]);
                nodes.push({type:'code',text:source.slice(pos+1,end)}); pos=end+1; continue;
            }
            if (source[pos] === '$') {
                flush(); const delimiter=source[pos+1]==='$'?'$$':'$', end=source.indexOf(delimiter,pos+delimiter.length);
                if (end < 0) throw messages.error("error.theory_03",[]);
                const value=source.slice(pos,end+delimiter.length);
                if (value.includes('![figure:')) throw messages.error("error.theory_04",[]);
                math.splitContent(value,FORMAT);
                nodes.push({type:'math',text:value}); pos=end+delimiter.length; continue;
            }
            if (source[pos] === '*') {
                const run=/^\*+/.exec(source.slice(pos))[0];
                if(run.length>2){plain+=run;pos+=run.length;continue;}
                flush();nodes.push({type:'marker',text:run});pos+=run.length;continue;
            }
            plain+=source[pos++];
        }
        flush();
        // Emphasis consumes only marker tokens, so code/math content cannot close it.
        const frames=[{children:[]}];
        for (const token of nodes) {
            const top=frames.at(-1);
            if (token.type!=='marker') {top.children.push(token);continue;}
            if (top.marker===token.text) {
                frames.pop();frames.at(-1).children.push({type:token.text==='**'?'strong':'em',children:top.children});
            } else {
                frames.push({marker:token.text,children:[]});
            }
        }
        while(frames.length>1){const top=frames.pop();frames.at(-1).children.push({type:'text',text:top.marker},...top.children);}
        const pending=frames[0].children.map(node=>({node,depth:0}));
        while(pending.length){const {node,depth}=pending.pop();if(node.children){if(depth>=4)throw messages.error("error.theory_05",[]);for(const child of node.children)pending.push({node:child,depth:depth+1});}}
        return frames[0].children;
    }

    /** Track display delimiters outside inline code and escaped dollars.
     * @param {string} line - A non-fenced line.
     * @param {boolean} current - Whether a display formula is currently open.
     * @returns {boolean} Display formula state after this line.
     */
    function displayAfter(line,current) {
        const scan=line.replace(/`[^`]*`/g,'').replace(/\\\$/g,'');
        return (scan.match(/\$\$/g)||[]).length%2 ? !current : current;
    }

    /** Locate the article Figures boundary, protecting fenced code and multiline math.
     * @param {Array<string>} lines - Complete normalized document lines.
     * @param {number} start - First Body line, zero based.
     * @returns {number} Index of the unprotected exact `### Figures`, or lines.length.
     */
    function bodyEnd(lines,start) {
        let fence=null, display=false;
        for (let i=start;i<lines.length;i++) {
            const line=lines[i];
            if (fence) { if (line===fence) fence=null; continue; }
            const opening=/^(`{3,}|~{3,})([a-zA-Z0-9-]*)$/.exec(line);
            if (!display && opening) { fence=opening[1]; continue; }
            if (!display && line==='### Figures') return i;
            // Inline code is opaque, including dollars. Escaped dollars do not delimit math.
            display=displayAfter(line,display);
        }
        return lines.length;
    }

    /** Validate one article body and all local figure placements before acceptance.
     * @param {string} source - Nonempty supported Markdown, at most 12000 characters.
     * @param {Array<string>} figureIds - Validated article-local diagram IDs.
     * @returns {Array<object>} Bounded block/inline AST for the safe renderer.
     * @throws {Error} With a Body-relative line for invalid structure, math or references.
     */
    function parseBody(source,figureIds) {
        if (typeof source!=='string' || !source.trim() || source.length>12000) throw messages.error("error.theory_06",[]);
        const lines=source.split('\n'), blocks=[], placed=new Set();
        let pos=0;
        const fail=message=>{throw messages.error('error.bodyLocation',[pos+1,message]);};
        const cells=line=>line.slice(1,-1).split('|').map(value=>value.trim());
        const isTable=line=>/^\|.*\|$/.test(line);
        const isSpecial=line=>/^(?:#{1,6}(?:\s|$)|`{3,}|~{3,}|!\[figure:|[-*] |\d+\. |> |\||---$|[ \t])/.test(line);
        try {
            while (pos<lines.length) {
                const line=lines[pos];
                if (!line.trim()) {pos++;continue;}
                const fence=/^(`{3,}|~{3,})([a-zA-Z0-9-]*)$/.exec(line);
                if (fence) {
                    const start=++pos;
                    while (pos<lines.length && lines[pos]!==fence[1]) pos++;
                    if (pos===lines.length) fail(messages.descriptor("error.theory_07",[]));
                    blocks.push({type:'pre',text:lines.slice(start,pos).join('\n')}); pos++; continue;
                }
                if (/^[ \t]/.test(line)) fail(messages.descriptor("error.theory_08",[]));
                const figure=new RegExp('^!\\[figure:('+ID+')\\]$').exec(line);
                if (figure) {
                    if (!figureIds.includes(figure[1]) || placed.has(figure[1])) fail(messages.descriptor("error.theory_09",[figure[1]]));
                    placed.add(figure[1]); blocks.push({type:'figure',id:figure[1]});pos++;continue;
                }
                if (line.replace(/`[^`]*`/g,'').includes('![figure:')) fail(messages.descriptor("error.theory_10",[]));
                const heading=/^(#{4,6}) (.+)$/.exec(line);
                if (heading) {blocks.push({type:'heading',level:heading[1].length-1,children:inline(heading[2])});pos++;continue;}
                if (/^#{1,6}(?:\s|$)|^---$|^`{3,}|^~{3,}/.test(line)) fail(messages.descriptor("error.theory_11",[]));
                if (isTable(line)) {
                    const header=cells(line), separator=lines[pos+1];
                    if (header.length>20 || !separator || !isTable(separator) || cells(separator).length!==header.length || cells(separator).some(cell=>!/^---+$/.test(cell))) fail(messages.descriptor("error.theory_12",[]));
                    const rows=[];pos+=2;
                    while (pos<lines.length && isTable(lines[pos])) {
                        const row=cells(lines[pos]);
                        if (row.length!==header.length || rows.length>=200) fail(messages.descriptor("error.theory_13",[]));
                        rows.push(row.map(cell=>inline(cell)));pos++;
                    }
                    blocks.push({type:'table',header:header.map(cell=>inline(cell)),rows});continue;
                }
                if (/^> /.test(line)) {
                    const quote=[];
                    while (pos<lines.length && /^> /.test(lines[pos])) {
                        const value=lines[pos++].slice(2);
                        if (/^>/.test(value)) fail(messages.descriptor("error.theory_14",[]));
                        quote.push(value);
                    }
                    blocks.push({type:'quote',children:inline(quote.join(' '))});continue;
                }
                if (/^- |^\d+\. /.test(line)) {
                    const ordered=/^\d/.test(line), items=[];
                    while (pos<lines.length && (ordered?/^\d+\. /:/^- /).test(lines[pos])) {
                        const match=ordered?/^(\d+)\. (.+)$/.exec(lines[pos]):/^- (.+)$/.exec(lines[pos]);
                        if (!match || (ordered && Number(match[1])!==items.length+1)) fail(messages.descriptor("error.theory_15",[]));
                        items.push(inline(match[ordered?2:1]));pos++;
                    }
                    blocks.push({type:ordered?'ol':'ul',items});continue;
                }
                const paragraph=[line];pos++;
                // Display formulas can include otherwise structural-looking lines.
                let display=displayAfter(line,false);
                while (pos<lines.length && (display || (lines[pos].trim() && !isSpecial(lines[pos])))) {
                    const next=lines[pos++];paragraph.push(next);
                    display=displayAfter(next,display);
                }
                blocks.push({type:'p',children:inline(paragraph.join('\n'))});
            }
            const missing=figureIds.filter(id=>!placed.has(id));
            if (missing.length) fail(messages.descriptor("error.theory_16",[missing.join(', ')]));
            let count=0;
            const visit=value=>{if(value && typeof value==='object'){count++;for(const child of Object.values(value)) visit(child);}};
            visit(blocks);if(count>4000) fail(messages.descriptor("error.theory_17",[]));
            return blocks;
        } catch (error) { if (error.code==='error.bodyLocation') throw error; fail(error); }
    }
    const api=Object.freeze({parseBody,bodyEnd});
    if (typeof module!=='undefined' && module.exports) module.exports=api;
    else root.FlashcardsTheory=api;
})(typeof globalThis!=='undefined'?globalThis:this);
