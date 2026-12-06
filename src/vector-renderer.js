/** Safe SVG geometry and CSS-sized text overlays for normalized vector diagrams; no input parsing. */
(function (root) {
    'use strict';
    const NS='http://www.w3.org/2000/svg';
    const y = value => 100-value;
    const coordinates = point => point[0]+','+y(point[1]);

    /** Find occupied geometry and label anchors, including exact arc extrema, with readable edge padding.
     * @param {Array<object>} shapes - Validated, constructed primitives in Cartesian coordinates.
     * @returns {{left:number,top:number,width:number,height:number}} SVG viewport in downward-y coordinates.
     */
    function bounds(shapes) {
        const points=[];
        for(const shape of shapes) {
            for(const key of ['at','from','to']) if(shape[key]) points.push(shape[key]);
            if(shape.points) points.push(...shape.points);
            if(shape.type==='point') {
                points.push([shape.at[0]-1.5,shape.at[1]-1.5],[shape.at[0]+1.5,shape.at[1]+1.5]);
            }
            if(shape.type==='circle' || shape.type==='arc') {
                const angles=shape.type==='circle' ? [0,90,180,270] : [shape.start,shape.end];
                if(shape.type==='arc') for(let angle=Math.ceil(shape.start/90)*90;angle<shape.end;angle+=90) angles.push(angle);
                for(const angle of angles) points.push([shape.center[0]+shape.radius*Math.cos(angle*Math.PI/180),shape.center[1]+shape.radius*Math.sin(angle*Math.PI/180)]);
            }
            if(shape.type==='axes') points.push([shape.x[0],shape.origin[1]],[shape.x[1],shape.origin[1]],[shape.origin[0],shape.y[0]],[shape.origin[0],shape.y[1]]);
        }
        const xs=points.map(point=>point[0]),ys=points.map(point=>point[1]);
        const left=Math.min(...xs)-10,right=Math.max(...xs)+10,low=Math.min(...ys)-10,high=Math.max(...ys)+10;
        return {left,top:y(high),width:right-left,height:high-low};
    }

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
     * Main diagrams fit 320 × 320 CSS px; answer options fit 132 × 132 CSS px.
     * Plain-text overlays keep bold labels at 17 CSS px (14 in options) as geometry scales.
     * @param {Element} container - DOM container to append to, without clearing existing content.
     * @param {object} diagram - Normalized result of FlashcardsVector validation; do not pass raw JSON.
     * @returns {HTMLElement} Appended figure, cropped to occupied geometry without changing proportions.
     */
    function renderDiagram(container,diagram) {
        const doc=container.ownerDocument, figure=doc.createElement('figure'),plot=doc.createElement('div');
        const frame=bounds(diagram.shapes);
        figure.className='vector-diagram';
        figure.style.cssText='margin:6px auto;max-width:100%;display:flex;justify-content:center;white-space:normal';
        plot.className='vector-plot';
        const option=typeof diagram.target==='string' && diagram.target.startsWith('option:');
        const size=option ? 132 : 320;
        const width=Math.min(size,size*frame.width/frame.height);
        plot.style.cssText='position:relative;width:100%;max-width:'+width+'px;aspect-ratio:'+frame.width+'/'+frame.height+';flex:none';
        figure.setAttribute('role','img'); figure.setAttribute('aria-label',diagram.description);
        const svg=doc.createElementNS(NS,'svg');
        svg.setAttribute('viewBox',[frame.left,frame.top,frame.width,frame.height].join(' ')); svg.setAttribute('aria-hidden','true');
        svg.style.cssText='display:block;width:100%;height:100%;overflow:visible';
        plot.append(svg);
        for (const shape of diagram.shapes) {
            const palette={ink:'currentColor',accent:'var(--vector-accent, currentColor)',muted:'var(--vector-muted, currentColor)',red:'var(--vector-red, #c62828)',blue:'var(--vector-blue, #225cce)'};
            const fills={none:'none',soft:'var(--vector-soft, transparent)',red:palette.red,blue:palette.blue};
            const attrs={stroke:palette[shape.color],'stroke-width':shape.strokeWidth,'vector-effect':'non-scaling-stroke',fill:fills[shape.fill] || 'none'};
            if (shape.dashed) attrs['stroke-dasharray']='4 3';
            if (shape.type==='label') {
                const label=doc.createElement('span'); label.textContent=shape.text;label.setAttribute('aria-hidden','true');
                label.className='vector-label';
                label.style.cssText='position:absolute;transform:translate(-50%,-50%);font:700 '+(option ? 14 : 17)+'px/1.2 system-ui,sans-serif;background:var(--surface, white);padding:0 2px;white-space:nowrap;pointer-events:none';
                label.style.left=((shape.at[0]-frame.left)/frame.width*100)+'%';label.style.top=((y(shape.at[1])-frame.top)/frame.height*100)+'%';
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
        figure.append(plot);container.append(figure);return figure;
    }
    const api=Object.freeze({renderDiagram});
    if (typeof module!=='undefined' && module.exports) module.exports=api;
    else root.FlashcardsVectorRenderer=api;
})(typeof globalThis!=='undefined'?globalThis:this);
