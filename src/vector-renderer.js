/** Safe SVG geometry and CSS-sized text overlays for normalized vector diagrams; no input parsing. */
(function (root) {
    'use strict';
    const NS='http://www.w3.org/2000/svg';
    const y = value => 100-value;
    const coordinates = point => point[0]+','+y(point[1]);

    /** Append a fixed-name SVG node with renderer-owned attributes only.
     * @param {Element} parent - Owned SVG parent.
     * @param {string} tag - Internal SVG tag.
     * @param {object} attributes - Internal attribute map; never spread untrusted data.
     * @returns {Element} Appended SVG element.
     */
    function node(parent,tag,attributes) {
        const result=parent.ownerDocument.createElementNS(NS,tag);
        for (const [key,value] of Object.entries(attributes)) result.setAttribute(key,String(value));
        parent.append(result); return result;
    }

    /** Append one validated diagram. Caller owns/removes the returned figure; no listeners or observers.
     * Labels are positioned plain-text HTML overlays so they stay 14 CSS px as the SVG scales.
     * @param {Element} container - DOM container to append to, without clearing existing content.
     * @param {object} diagram - Normalized result of FlashcardsVector validation; do not pass raw JSON.
     * @returns {HTMLElement} Appended figure; geometry retains its square coordinate system.
     */
    function renderDiagram(container,diagram) {
        const doc=container.ownerDocument, figure=doc.createElement('figure'),plot=doc.createElement('div'),caption=doc.createElement('figcaption');
        figure.className='vector-diagram';
        figure.style.cssText='margin:8px 0;max-width:300px;max-height:300px;display:flex;flex-direction:column;align-items:center;gap:6px;white-space:normal';
        plot.className='vector-plot';
        plot.style.cssText='position:relative;width:100%;max-width:210px;aspect-ratio:1;flex:none';
        figure.setAttribute('role','img'); figure.setAttribute('aria-label',diagram.description);
        const svg=doc.createElementNS(NS,'svg');
        svg.setAttribute('viewBox','-8 -8 116 116'); svg.setAttribute('aria-hidden','true');
        svg.style.cssText='display:block;width:100%;height:100%;overflow:visible';
        plot.append(svg);
        for (const shape of diagram.shapes) {
            const palette={ink:'currentColor',accent:'var(--vector-accent, currentColor)',muted:'var(--vector-muted, currentColor)'};
            const attrs={stroke:palette[shape.color],'stroke-width':1.5,'vector-effect':'non-scaling-stroke',fill:shape.fill==='soft'?'var(--vector-soft, transparent)':'none'};
            if (shape.dashed) attrs['stroke-dasharray']='4 3';
            if (shape.type==='label') {
                const label=doc.createElement('span'); label.textContent=shape.text;label.setAttribute('aria-hidden','true');
                label.className='vector-label';
                label.style.cssText='position:absolute;transform:translate(-50%,-50%);font:14px/1.2 system-ui,sans-serif;white-space:nowrap;pointer-events:none';
                label.style.left=((shape.at[0]+8)/116*100)+'%';label.style.top=((108-shape.at[1])/116*100)+'%';
                label.style.color=palette[shape.color];plot.append(label);
            } else if (shape.type==='point') node(svg,'circle',{...attrs,cx:shape.at[0],cy:y(shape.at[1]),r:1.5,fill:palette[shape.color]});
            else if (shape.type==='line' || shape.type==='arrow') {
                node(svg,'line',{...attrs,x1:shape.from[0],y1:y(shape.from[1]),x2:shape.to[0],y2:y(shape.to[1])});
                if (shape.type==='arrow') {
                    const dx=shape.to[0]-shape.from[0],dy=shape.to[1]-shape.from[1],length=Math.hypot(dx,dy),size=Math.min(4,length/3),ux=dx/length,uy=dy/length;
                    const a=[shape.to[0]-size*ux+size*.5*uy,shape.to[1]-size*uy-size*.5*ux],b=[shape.to[0]-size*ux-size*.5*uy,shape.to[1]-size*uy+size*.5*ux];
                    node(svg,'polyline',{...attrs,points:[a,shape.to,b].map(coordinates).join(' ')});
                }
            } else if (shape.type==='polygon' || shape.type==='polyline') node(svg,shape.type,{...attrs,points:shape.points.map(coordinates).join(' ')});
            else if (shape.type==='circle') node(svg,'circle',{...attrs,cx:shape.center[0],cy:y(shape.center[1]),r:shape.radius});
            else if (shape.type==='arc') {
                const start=shape.start*Math.PI/180,end=shape.end*Math.PI/180,r=shape.radius,c=shape.center;
                const at=angle=>[c[0]+r*Math.cos(angle),c[1]+r*Math.sin(angle)];
                if (shape.end-shape.start===360) node(svg,'circle',{...attrs,cx:c[0],cy:y(c[1]),r});
                else node(svg,'path',{...attrs,d:'M '+coordinates(at(start))+' A '+r+' '+r+' 0 '+(shape.end-shape.start>180?1:0)+' 0 '+coordinates(at(end))});
            } else if (shape.type==='axes') {
                node(svg,'line',{...attrs,x1:shape.x[0],y1:y(shape.origin[1]),x2:shape.x[1],y2:y(shape.origin[1])});
                node(svg,'line',{...attrs,x1:shape.origin[0],y1:y(shape.y[0]),x2:shape.origin[0],y2:y(shape.y[1])});
            }
        }
        caption.textContent=diagram.caption;caption.style.cssText='font:14px/1.3 system-ui,sans-serif;overflow-wrap:anywhere;align-self:stretch';
        figure.append(plot,caption);container.append(figure);return figure;
    }
    const api=Object.freeze({renderDiagram});
    if (typeof module!=='undefined' && module.exports) module.exports=api;
    else root.FlashcardsVectorRenderer=api;
})(typeof globalThis!=='undefined'?globalThis:this);
