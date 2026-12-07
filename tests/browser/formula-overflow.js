/** Run in the built page via browser_evaluate; check real layout, not CSS text.
 * Temporary fixtures are removed even on failure. No bank or session is changed.
 */
(async function checkFormulaOverflow() {
    'use strict';
    const fixture=document.createElement('section');
    fixture.className='question-text';
    fixture.style.cssText='position:absolute;left:0;top:0;width:280px;visibility:hidden';
    document.body.append(fixture);
    const checks=[];
    /** Measure actual scroll range, including subpixel overflow hidden by integer scrollWidth.
     * @param {HTMLElement} formula - Mounted formula with loaded fonts.
     * @returns {{maxScroll:number,scrollbar:number}} Horizontal range and reserved scrollbar height in CSS px.
     */
    function measure(formula) {
        formula.scrollLeft=100000;
        const maxScroll=formula.scrollLeft;
        formula.scrollLeft=0;
        return {maxScroll,scrollbar:formula.offsetHeight-formula.clientHeight};
    }
    try {
        const short=[String.raw`V=V_0`,String.raw`x_0`,String.raw`E_n`,String.raw`\frac{a_1}{b_2}`,String.raw`\sqrt{x_0}`,String.raw`\sum_{n=0}^{\infty}x_n`];
        for(const fontSize of [18,36]) {
            fixture.style.fontSize=fontSize+'px';
            FlashcardsMath.renderContent(fixture,short.map(source=>'$'+source+'$').join(' '),'adaptive-cards-v6');
            await document.fonts.ready;
            for(const formula of fixture.querySelectorAll('.formula')) {
                const result=measure(formula);
                checks.push({kind:'short',fontSize,source:formula.querySelector('annotation').textContent,...result,pass:result.maxScroll===0&&result.scrollbar===0});
            }
        }
        fixture.style.fontSize='18px';
        // A fraction is indivisible; a plain sum can legitimately wrap at plus signs.
        const long=String.raw`\frac{`+Array.from({length:60},(_,i)=>'x_{'+i+'}').join('+')+'}{y}';
        for(const delimiter of ['$','$$']) {
            FlashcardsMath.renderContent(fixture,delimiter+long+delimiter,'adaptive-cards-v6');
            await document.fonts.ready;
            const formula=fixture.querySelector('.formula'),result=measure(formula);
            checks.push({kind:delimiter==='$'?'long-inline':'long-display',...result,pass:result.maxScroll>0&&fixture.scrollWidth<=fixture.clientWidth});
        }
        return {pass:checks.every(check=>check.pass),viewport:[innerWidth,innerHeight],devicePixelRatio,checks};
    } finally {
        fixture.remove();
    }
})()
