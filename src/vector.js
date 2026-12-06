/** Bounded vector input validation and Euclidean constructions; no DOM or code evaluation. */
(function (root) {
    'use strict';
    const messages = typeof module !== 'undefined' && module.exports ? require('./messages.js') : root.FlashcardsMessages;
    const ID = /^[a-z][a-z0-9-]{0,63}$/;
    const COLORS = ['ink','accent','muted','red','blue'];
    const fail = message => { throw messages.error('error.vectorLocation',[message]); };

    /** Require exactly the declared own keys, rejecting extension and executable attributes.
     * @param {object} value - Untrusted record.
     * @param {Array<string>} required - Required keys.
     * @param {Array<string>} optional - Optional keys.
     */
    function keys(value, required, optional = []) {
        if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).some(key=>!required.includes(key)&&!optional.includes(key)) || required.some(key=>!Object.hasOwn(value,key))) fail(messages.descriptor("error.vector_01",[]));
    }
    function number(value, min = 0, max = 100) {
        if (typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max) fail(messages.descriptor("error.vector_02",[min,max]));
        return value;
    }
    function point(value) {
        if (!Array.isArray(value) || value.length !== 2) fail(messages.descriptor("error.vector_03",[]));
        return value.map(item=>number(item));
    }
    function text(value, max) {
        if (typeof value !== 'string' || !value.trim() || value.length > max || /[<>\u0000-\u001f\u007f]/.test(value)) fail(messages.descriptor("error.vector_04",[max]));
        return value.trim();
    }
    function identifier(value) { if (typeof value !== 'string' || !ID.test(value)) fail(messages.descriptor("error.vector_05",[])); return value; }

    /** Parse strict JSON with bounded nesting and duplicate-key rejection before validation.
     * @param {string} source - Bare JSON array, at most 100000 characters.
     * @param {object} context - Card target linkage; see validateIllustrations.
     * @returns {Array<object>} Fresh normalized diagrams.
     * @throws {Error} For invalid JSON, duplicate keys or invalid diagrams.
     */
    function parseIllustrations(source, context) {
        if (typeof source !== 'string' || source.length > 100000) fail(messages.descriptor("error.vector_06",[]));
        let value;
        try { value = JSON.parse(source); } catch { fail(messages.descriptor("error.vector_07",[])); }
        const stack = [];
        for (let i = 0; i < source.length; i++) {
            const ch = source[i];
            if (ch === '{' || ch === '[') {
                stack.push(ch === '{' ? new Set() : null);
                if (stack.length > 12) fail(messages.descriptor("error.vector_08",[]));
            } else if (ch === '}' || ch === ']') stack.pop();
            else if (ch === '"') {
                const start = i++;
                while (i < source.length && source[i] !== '"') { if (source[i] === '\\') i++; i++; }
                let next = i + 1;
                while (/\s/.test(source[next] || '') && next < source.length) next++;
                if (source[next] === ':') {
                    const key = JSON.parse(source.slice(start,i+1)), seen = stack[stack.length-1];
                    if (seen.has(key)) fail(messages.descriptor("error.vector_09",[key]));
                    seen.add(key);
                }
            }
        }
        return validateIllustrations(value,context);
    }

    /** Normalize one primitive and check its complete geometry inside the 0…100 square.
     * @param {object} shape - Untrusted primitive.
     * @param {boolean} isV5 - Enforce v5 label key and length restrictions.
     * @returns {object} Fresh primitive with default styling made explicit.
     */
    function primitive(shape, isV5 = false) {
        const fields = {point:['at'],line:['from','to'],arrow:['from','to'],polygon:['points'],polyline:['points'],circle:['center','radius'],arc:['center','radius','start','end'],label:['at','text'],axes:['origin','x','y']};
        if (!Object.hasOwn(fields,shape.type)) fail(messages.descriptor("error.vector_10",[]));
        const fillable = ['polygon','circle'].includes(shape.type);
        const labelV5 = isV5 && shape.type === 'label';
        keys(shape,['id','type',...fields[shape.type]],['color',...(!labelV5?['dashed','strokeWidth']:[]),...(fillable?['fill']:[])]);
        const result = {id:identifier(shape.id),type:shape.type,color:shape.color === undefined?'ink':shape.color};
        if (!labelV5) { result.dashed = shape.dashed === undefined?false:shape.dashed; result.strokeWidth = shape.strokeWidth === undefined?1.5:shape.strokeWidth; }
        if (!labelV5 && ![1,1.5,2.5].includes(result.strokeWidth)) fail(messages.descriptor("error.vector_11",[]));
        if (!COLORS.includes(result.color) || (!labelV5 && typeof result.dashed !== 'boolean')) fail(messages.descriptor("error.vector_12",[]));
        if (fillable) { result.fill = shape.fill === undefined?'none':shape.fill; if (!['none','soft','red','blue'].includes(result.fill)) fail(messages.descriptor("error.vector_13",[])); }
        for (const name of ['at','from','to','center','origin']) if (fields[shape.type].includes(name)) result[name] = point(shape[name]);
        if (shape.type === 'line' || shape.type === 'arrow') {
            if (Math.hypot(result.from[0]-result.to[0],result.from[1]-result.to[1]) < 0.01) fail(messages.descriptor("error.vector_14",[]));
        }
        if (shape.type === 'polygon' || shape.type === 'polyline') {
            if (!Array.isArray(shape.points) || shape.points.length < (shape.type==='polygon'?3:2) || shape.points.length > 120) fail(messages.descriptor("error.vector_15",[]));
            result.points = shape.points.map(point);
        }
        if (shape.type === 'circle' || shape.type === 'arc') {
            result.radius = number(shape.radius,0.1,50);
            const [x,y] = result.center, r = result.radius;
            [x-r,x+r,y-r,y+r].forEach(value=>number(snapBoundary(value)));
            if (shape.type === 'arc') {
                result.start = number(shape.start,-720,720); result.end = number(shape.end,-720,720);
                const sweep = result.end-result.start;
                if (sweep <= 0 || sweep > 360) fail(messages.descriptor("error.vector_16",[]));
            }
        }
        if (shape.type === 'label') {
            result.text = text(shape.text,isV5?24:32);
            // Labels use CSS-sized text. Actual text extents still need rendered author/QA checks.
            if (result.at.some(value=>value < 5 || value > 95)) fail(messages.descriptor("error.vector_17",[]));
        }
        if (shape.type === 'axes') {
            result.x = point(shape.x); result.y = point(shape.y);
            if (!(result.x[0] < result.origin[0] && result.origin[0] < result.x[1] && result.y[0] < result.origin[1] && result.origin[1] < result.y[1])) fail(messages.descriptor("error.vector_18",[]));
        }
        return result;
    }

    // Remove trigonometric roundoff only from computed geometry, never raw JSON coordinates.
    function snapBoundary(value) { return Math.abs(value)<1e-8?0:Math.abs(value-100)<1e-8?100:value; }

    /** Resolve an earlier shape through an exact reflection or rotation, without expressions.
     * @param {object} input - Construction record.
     * @param {Map<string,object>} previous - Earlier normalized primitives in this diagram.
     * @param {boolean} isV5 - Retain the schema restrictions when revalidating the result.
     * @returns {object} Validated transformed primitive; text remains upright.
     */
    function construct(input, previous, isV5 = false) {
        const reflection = input.type === 'reflect';
        keys(input,['id','type','source',...(reflection?['axis']:['center','angle'])]);
        identifier(input.source);
        const source = previous.get(input.source);
        if (!source || source.type === 'axes') fail(messages.descriptor("error.vector_19",[]));
        let apply, angleOf;
        if (reflection) {
            if (!Array.isArray(input.axis) || input.axis.length !== 2) fail(messages.descriptor("error.vector_20",[]));
            const a = point(input.axis[0]), b = point(input.axis[1]), dx = b[0]-a[0], dy = b[1]-a[1], norm = dx*dx+dy*dy;
            if (norm < 0.01) fail(messages.descriptor("error.vector_21",[]));
            apply = p => { const t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/norm; return [2*(a[0]+t*dx)-p[0],2*(a[1]+t*dy)-p[1]]; };
            angleOf = angle => 2*Math.atan2(dy,dx)*180/Math.PI-angle;
        } else {
            const center = point(input.center), angle = number(input.angle,-360,360), rad=angle*Math.PI/180, c=Math.cos(rad), s=Math.sin(rad);
            apply = p => [center[0]+(p[0]-center[0])*c-(p[1]-center[1])*s,center[1]+(p[0]-center[0])*s+(p[1]-center[1])*c];
            angleOf = value => value+angle;
        }
        const output = {...source,id:identifier(input.id)};
        const transformedPoint = p => apply(p).map(snapBoundary);
        for (const field of ['at','from','to','center']) if (source[field]) output[field]=transformedPoint(source[field]);
        if (source.points) output.points=source.points.map(transformedPoint);
        if (source.type === 'arc') {
            const start=angleOf(reflection?source.end:source.start), sweep=source.end-source.start;
            output.start=((start%360)+360)%360; output.end=output.start+sweep;
        }
        return primitive(output,isV5);
    }

    /** Validate diagrams and card-local references; never mutates input or card/session state.
     * @param {unknown} value - JSON array of zero to 15 diagram records.
     * @param {{optionIds:Array<string>,wrongIds:Array<string>,hasHint:boolean,format?:string,article?:boolean}} context - Stable IDs, hint availability, format (defaults to v4). V6 article=true omits target/caption; card-local theory is forbidden only in v6.
     * @returns {Array<object>} Fresh diagrams containing only normalized primitives.
     * @throws {Error} On any unknown field, unsafe text, invalid target, geometry or resource bound.
     */
    function validateIllustrations(value, context) {
        const isV6 = context.format === 'adaptive-cards-v6';
        const isV5 = context.format === 'adaptive-cards-v5' || isV6;
        const article = isV6 && context.article === true;
        if (!Array.isArray(value) || value.length > 15) fail(messages.descriptor("error.vector_22",[]));
        const allowed = new Set(['question',...(!isV6?['theory']:[]),'explanation',...(context.hasHint?['hint']:[]),...context.optionIds.map(id=>'option:'+id),...context.wrongIds.map(id=>'error:'+id)]);
        const ids = new Set(), targets = new Set();
        return value.map(diagram=>{
            keys(diagram,['id',...(!article?['target']:[]),'description',...(!isV5?['caption']:[]),'shapes']);
            const id=identifier(diagram.id);
            if (ids.has(id) || (!article && (targets.has(diagram.target) || !allowed.has(diagram.target)))) fail(messages.descriptor("error.vector_23",[id]));
            ids.add(id); targets.add(diagram.target);
            if (!Array.isArray(diagram.shapes) || diagram.shapes.length < 1 || diagram.shapes.length > 80) fail(messages.descriptor("error.vector_24",[]));
            const previous = new Map();
            const shapes=diagram.shapes.map(shape=>{
                if (!shape || typeof shape !== 'object' || Array.isArray(shape)) fail(messages.descriptor("error.vector_25",[]));
                const shapeId=identifier(shape.id);
                if (previous.has(shapeId)) fail(messages.descriptor("error.vector_26",[]));
                const normalized=['reflect','rotate'].includes(shape.type)?construct(shape,previous,isV5):primitive(shape,isV5);
                previous.set(shapeId,normalized); return normalized;
            });
            return {id,...(!article?{target:diagram.target}:{}),description:text(diagram.description,240),...(!isV5?{caption:text(diagram.caption,60)}:{}),shapes};
        });
    }
    const api=Object.freeze({parseIllustrations,validateIllustrations});
    if (typeof module !== 'undefined' && module.exports) module.exports=api;
    else root.FlashcardsVector=api;
})(typeof globalThis !== 'undefined'?globalThis:this);
