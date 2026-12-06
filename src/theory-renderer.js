/** Materialize validated v6 article blocks through fixed DOM tags; owns no application state. */
(function (root) {
    'use strict';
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
            if (block.type==='pre') {const code=make('code');code.textContent=block.text;element.append(code);element.tabIndex=0;element.setAttribute('aria-label','Пример кода');}
            else if (block.items) for(const item of block.items){const li=make('li');appendInline(li,item);element.append(li);}
            else appendInline(element,block.children);
            container.append(element);
        }
    }
    root.FlashcardsTheoryRenderer=Object.freeze({renderArticle});
})(typeof globalThis!=='undefined'?globalThis:this);
