/** Materialize validated v6 article blocks through fixed DOM tags; owns no application state. */
(function (root) {
    'use strict';
    /** Append literal code in the page theme; language is descriptive metadata only.
     * @param {HTMLElement} container - Owned destination.
     * @param {object} block - Validated code segment with text and optional language.
     */
    function appendCode(container,block) {
        const doc=container.ownerDocument, code=doc.createElement('code');
        code.textContent=block.text;
        if(block.language)code.dataset.language=block.language;
        if(block.type==='code'){container.append(code);return;}
        const pre=doc.createElement('pre');pre.tabIndex=0;pre.append(code);container.append(pre);
    }

    /** Render card text, code and formulas through fixed safe DOM nodes.
     * @param {HTMLElement} container - Caller-owned field, replaced in place.
     * @param {string} text - v6 card content; validated defensively before changing DOM.
     */
    function renderContent(container,text) {
        const parts=root.FlashcardsTheory.parseContent(text),doc=container.ownerDocument;
        container.replaceChildren();container.classList.add('card-content');
        for(const [index,part] of parts.entries()) {
            if(part.type!=='text'){appendCode(container,part);continue;}
            // The block margin supplies blank-line separation without duplicating source newlines.
            let prose=part.text;
            if(parts[index-1]?.type==='pre')prose=prose.replace(/^\n+/,'');
            if(parts[index+1]?.type==='pre')prose=prose.replace(/\n+$/,'');
            const span=doc.createElement('span');root.FlashcardsMath.renderContent(span,prose,'adaptive-cards-v6');container.append(span);
        }
    }
    /** Replace an article container, preserving the caller's ownership of its lifecycle.
     * @param {HTMLElement} container - Destination in the active document.
     * @param {object} article - Validated parseDocument theoryLibrary entry, never raw imported data.
     */
    function renderArticle(container,article) {
        const doc=container.ownerDocument;
        const make=tag=>doc.createElement(tag);
        /** Append only inline nodes admitted by the parser.
         * @param {HTMLElement} parent - Owned inline container.
         * @param {Array<object>} nodes - Validated inline AST.
         */
        function appendInline(parent,nodes) {
            for (const node of nodes) {
                if (node.type==='text') {parent.append(doc.createTextNode(node.text.replace(/\n/g,' ')));continue;}
                if (node.type==='math') {
                    const span=make('span');root.FlashcardsMath.renderContent(span,node.text,'adaptive-cards-v6');parent.append(span);continue;
                }
                const tag={code:'code',em:'em',strong:'strong'}[node.type];
                if (!tag) throw new Error('Unknown article inline node');
                const element=make(tag);
                if (node.type==='code') element.textContent=node.text;else appendInline(element,node.children);
                parent.append(element);
            }
        }
        container.replaceChildren();container.classList.add('theory-article');
        for (const block of article.blocks) {
            if (block.type==='figure') {
                root.FlashcardsVectorRenderer.renderDiagram(container,article.illustrations.find(item=>item.id===block.id));continue;
            }
            if (block.type==='table') {
                const scroll=make('div');scroll.className='theory-table';scroll.tabIndex=0;scroll.setAttribute('role','region');scroll.setAttribute('aria-label','Таблица статьи');
                const table=make('table'), head=make('thead'), row=make('tr');
                for (const cell of block.header) {const th=make('th');th.scope='col';appendInline(th,cell);row.append(th);}
                head.append(row);table.append(head);const body=make('tbody');
                for (const cells of block.rows) {const tr=make('tr');for(const cell of cells){const td=make('td');appendInline(td,cell);tr.append(td);}body.append(tr);}
                table.append(body);scroll.append(table);container.append(scroll);continue;
            }
            const tag=block.type==='heading'?'h'+block.level:{p:'p',quote:'blockquote',pre:'pre',ul:'ul',ol:'ol'}[block.type];
            if (!tag) throw new Error('Unknown article block');
            const element=make(tag);
            if (block.type==='pre') {appendCode(container,block);continue;}
            else if (block.items) for(const item of block.items){const li=make('li');appendInline(li,item);element.append(li);}
            else appendInline(element,block.children);
            container.append(element);
        }
    }
    root.FlashcardsTheoryRenderer=Object.freeze({renderArticle,renderContent});
})(typeof globalThis!=='undefined'?globalThis:this);
