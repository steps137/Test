/** Run via browser_evaluate in a fresh mechanics build at a laptop or tablet viewport. */
(async function checkLectureBoard() {
    'use strict';

    const byId = id => document.getElementById(id);
    const assert = (ok, message) => { if (!ok) throw new Error(message); };
    const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
    const pause = () => {
        const toggle = byId('lecture-toggle');
        if (/pause|пауза/i.test(toggle.getAttribute('aria-label'))) toggle.click();
    };

    const row = [...document.querySelectorAll('#catalog-list tr[tabindex]')]
        .find(item => item.getAttribute('aria-label')?.includes('Механика') || item.textContent.includes('Механика'));
    assert(row, 'Open a fresh HTML containing the mechanics bank and lecture.');
    row.click();
    for (let attempt = 0; byId('lecture-open').hidden && attempt < 40; attempt++) await wait(25);
    assert(!byId('lecture-open').hidden, 'The paired lecture is available in settings.');
    byId('lecture-open').click();
    pause();
    const iconVisible = name => !byId('lecture-' + name + '-icon').hasAttribute('hidden');
    assert(iconVisible('repeat'), 'Pause offers Repeat.');
    const chapter = byId('lecture-slide-title').textContent;
    byId('lecture-toggle').click();
    for (let attempt = 0; !iconVisible('play') && attempt < 120; attempt++) await wait(35);
    assert(iconVisible('play') && byId('lecture-slide-title').textContent === chapter, 'Repeat stops on the same block and offers Play.');
    document.querySelectorAll('.lecture-branch[aria-expanded="false"]').forEach(button => button.click());
    const graph = [...document.querySelectorAll('.lecture-tree ul a')].find(link => link.textContent === 'Площадь под графиком скорости');
    assert(graph, 'The graph slide is in the contents.');
    graph.click();
    await document.fonts.ready;
    await wait(350);

    const block = id => document.querySelector(`[data-block-id="${id}"]`);
    const part = id => block('phases').querySelector(`[data-part="${id}"]`);
    const visible = node => getComputedStyle(node).visibility === 'visible';
    const focus = node => node.hasAttribute('data-board-focus');
    const footprint = node => [node.offsetLeft, node.offsetTop, node.offsetWidth, node.offsetHeight].join(',');
    const shell = () => ['lecture-stage', 'start', 'lecture-practice', 'lecture-prev-block', 'lecture-next-block']
        .map(id => footprint(byId(id))).join('/');
    const shellBefore = shell();
    const baseline = [block('signed-area'), block('forward'), block('phases')].map(node => [node, footprint(node)]);
    const previous = () => byId('lecture-prev-block').click();
    const next = () => { byId('lecture-next-block').click(); pause(); };

    assert(visible(part('forward')) && focus(part('forward')), 'The first graph region is visible and focused.');
    assert(!visible(part('backward')) && block('backward').inert, 'Future content is hidden and inert.');
    next();
    assert(iconVisible('play'), 'Next stays paused when reached from a stopped block.');
    assert(visible(part('forward')) && !focus(part('forward')), 'The old region remains while focus moves.');
    assert(visible(part('backward')) && focus(part('backward')), 'The second region is added and focused.');
    next();
    assert(focus(part('forward')) && focus(part('backward')), 'A later step can focus two already drawn regions.');
    previous();
    assert(iconVisible('play'), 'Previous stays paused when reached from a stopped block.');
    assert(!focus(part('forward')) && focus(part('backward')), 'Going back restores the earlier focus.');
    previous();
    assert(!visible(part('backward')) && focus(part('forward')), 'Going back removes the later region.');
    assert(baseline.every(([node, prior]) => node.isConnected && footprint(node) === prior),
        'Retained blocks keep the same nodes, positions and sizes.');
    const equationSlide = [...document.querySelectorAll('.lecture-tree ul a')].find(link => link.textContent === 'От схемы сил к ускорению');
    equationSlide.click();await document.fonts.ready;await wait(350);
    assert(shell() === shellBefore, 'The stage and practice controls keep their footprints on another slide.');
    assert(byId('lecture-prev-block').offsetLeft < byId('lecture-next-block').offsetLeft, 'Previous is to the left of Next.');
    const svg = block('sled').querySelector('svg[data-labels="match"]');
    svg.getBoundingClientRect();
    for (let attempt = 0; !svg.style.getPropertyValue('--lecture-label-size') && attempt < 80; attempt++) await wait(25);
    assert(svg.style.getPropertyValue('--lecture-label-size'), 'The rendered figure has adjusted label typography.');
    const label = svg.querySelector('text');
    const labelPx = parseFloat(getComputedStyle(label).fontSize) * svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
    assert(Math.abs(labelPx - parseFloat(getComputedStyle(svg.parentElement).fontSize)) < 0.5, 'SVG labels match the body size.');
    const chapterLink = [...document.querySelectorAll('.lecture-chapter a')].find(link => link.textContent === 'Динамика');
    const transcript = byId('lecture-transcript');
    for (const open of [false, true]) {
        equationSlide.click();transcript.open = open;
        window.scrollTo(0, document.documentElement.scrollHeight);
        await wait(160);
        const bottom = scrollY;
        chapterLink.click();await wait(160);
        assert(Math.abs(scrollY - bottom) < 1, 'The title transition preserves the outer scroll position.');
    }
    const flight = [...document.querySelectorAll('.lecture-tree ul a')].find(link => link.textContent === 'Два прохождения одной высоты');
    flight.click();next();await document.fonts.ready;
    function fitEquation(id) {
        const frame = block(id).querySelector(':scope > div');
        const formula = frame.querySelector('.formula.display');
        for (const node of [frame, formula]) {
            node.scrollLeft = 100000;
            assert(node.scrollLeft === 0 && node.offsetHeight === node.clientHeight,
                id + ' fits without even a subpixel scroll range or reserved bar.');
        }
        return formula.querySelectorAll('math mtable > mtr').length;
    }
    const equationRows = fitEquation('midpoint');
    assert(equationRows === 4, 'The four quantities are set on separate aligned lines.');
    [...document.querySelectorAll('.lecture-tree ul a')].find(link=>link.textContent==='Две встречи и максимум расстояния').click();
    await document.fonts.ready;
    assert(fitEquation('roots') === 2, 'The factored expression breaks once at multiplication.');
    return {pass: true, viewport: [innerWidth, innerHeight], devicePixelRatio, retainedBlocks: baseline.length, labelPx, equationRows};
})()
