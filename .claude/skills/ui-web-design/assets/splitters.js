/** Accessible pointer/keyboard panel resizing; owns its listeners, never rebuilds content. */
import { DEFAULT_PANELS, validatePanels } from './preferences.js';

/**
 * Binds three separators to existing panel containers. Pointer cancellation rolls back.
 * @param {object} initial - Persisted panel preferences, validated again at this boundary.
 * @param {Function} onCommit - Receives a new validated preferences object after a completed change.
 * @returns {{reset:Function,refresh:Function,destroy:Function}} Page-owned lifecycle operations.
 */
export function initSplitters(initial, onCommit) {
    let values = validatePanels(initial);
    let gesture = null;
    const lifetime = new AbortController();
    const root = document.documentElement;
    const mobile = window.matchMedia('(max-width: 1050px)');
    const entries = [
        { key: 'charts', bar: document.querySelector('#charts-splitter'), group: document.querySelector('.charts-grid') },
        { key: 'support', bar: document.querySelector('#support-splitter'), group: document.querySelector('.support-grid') },
        { key: 'tableHeight', bar: document.querySelector('#table-splitter'), group: document.querySelector('#table-container') },
    ];
    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

    /** Computes content-safe bounds in CSS px or percentage points for the current viewport.
     * @param {object} entry - Separator definition.
     * @returns {number[]} Inclusive minimum and maximum.
     */
    function bounds(entry) {
        if (entry.key === 'tableHeight') return [160, Math.max(160, Math.min(640, window.innerHeight * .65))];
        const gap = parseFloat(getComputedStyle(root).getPropertyValue('--group-gap')) || 12;
        const usable = entry.group.getBoundingClientRect().width - gap;
        const min = Math.min(50, Math.max(35, 280 / Math.max(1, usable) * 100));
        return [min, 100 - min];
    }

    /** Paints sizes and accessibility metadata, preserving stored desktop ratios on narrow views. */
    function refresh() {
        for (const entry of entries) {
            const [min, max] = bounds(entry);
            const actual = clamp(values[entry.key] ?? entry.group.getBoundingClientRect().height, min, max);
            const horizontal = entry.key === 'tableHeight';
            entry.bar.tabIndex = !horizontal && mobile.matches ? -1 : 0;
            entry.bar.setAttribute('aria-disabled', String(!horizontal && mobile.matches));
            entry.bar.setAttribute('aria-valuemin', String(Math.ceil(min)));
            entry.bar.setAttribute('aria-valuemax', String(Math.floor(max)));
            entry.bar.setAttribute('aria-valuenow', String(Math.round(actual)));
            entry.bar.setAttribute('aria-valuetext', horizontal ? values.tableHeight === null ? 'Автоматическая высота' : `${Math.round(actual)} пикселей` : `${Math.round(actual)}% левой панели`);
            if (horizontal) root.style.setProperty('--table-height', values.tableHeight === null ? 'auto' : `${actual}px`);
            else {
                root.style.setProperty(`--${entry.key}-ratio`, `${actual}fr`);
                root.style.setProperty(`--${entry.key}-rest`, `${100 - actual}fr`);
            }
        }
    }

    /** Ends the current captured gesture and disposes every transient listener.
     * @param {boolean} cancelled - Restore the pre-gesture value instead of committing.
     */
    function finish(cancelled) {
        if (!gesture) return;
        const previous = gesture;
        gesture = null;
        previous.controller.abort();
        if (cancelled) values[previous.entry.key] = previous.initial;
        if (previous.entry.bar.hasPointerCapture(previous.pointerId)) previous.entry.bar.releasePointerCapture(previous.pointerId);
        root.classList.remove('resizing');
        refresh();
        if (!cancelled) onCommit({ ...values });
    }

    /** Starts a single captured pointer gesture, with cancellation/selection ownership.
     * @param {PointerEvent} event - Primary left-button or touch pointer.
     * @param {object} entry - Bound separator definition.
     */
    function start(event, entry) {
        if (gesture || event.button !== 0 || !event.isPrimary || (entry.key !== 'tableHeight' && mobile.matches)) return;
        event.preventDefault();
        entry.bar.focus();
        const controller = new AbortController();
        const horizontal = entry.key === 'tableHeight';
        const startHeight = entry.group.getBoundingClientRect().height;
        gesture = { entry, controller, pointerId: event.pointerId, initial: values[entry.key] };
        entry.bar.setPointerCapture(event.pointerId);
        root.classList.add('resizing');
        entry.bar.addEventListener('pointermove', move => {
            if (move.pointerId !== event.pointerId) return;
            const rect = entry.group.getBoundingClientRect();
            const gap = parseFloat(getComputedStyle(root).getPropertyValue('--group-gap')) || 12;
            const raw = horizontal ? startHeight + move.clientY - event.clientY : (move.clientX - rect.left - gap / 2) / (rect.width - gap) * 100;
            const [min, max] = bounds(entry);
            values[entry.key] = clamp(raw, min, max);
            refresh();
        }, { signal: controller.signal });
        entry.bar.addEventListener('pointerup', up => { if (up.pointerId === event.pointerId) finish(false); }, { signal: controller.signal });
        for (const type of ['pointercancel', 'lostpointercapture']) entry.bar.addEventListener(type, () => finish(true), { signal: controller.signal });
    }

    for (const entry of entries) {
        entry.bar.addEventListener('pointerdown', event => start(event, entry), { signal: lifetime.signal });
        entry.bar.addEventListener('keydown', event => {
            if (event.key === 'Escape' && gesture) { event.preventDefault(); finish(true); return; }
            if (entry.key !== 'tableHeight' && mobile.matches) return;
            const horizontal = entry.key === 'tableHeight';
            const decrease = horizontal ? 'ArrowUp' : 'ArrowLeft';
            const increase = horizontal ? 'ArrowDown' : 'ArrowRight';
            if (![decrease, increase, 'Home', 'End'].includes(event.key)) return;
            event.preventDefault();
            finish(true);
            const [min, max] = bounds(entry);
            const step = (horizontal ? 24 : 2) * (event.shiftKey ? 5 : 1);
            const current = clamp(values[entry.key] ?? entry.group.getBoundingClientRect().height, min, max);
            values[entry.key] = event.key === 'Home' ? min : event.key === 'End' ? max : clamp(current + (event.key === increase ? step : -step), min, max);
            refresh();
            onCommit({ ...values });
        }, { signal: lifetime.signal });
    }
    window.addEventListener('blur', () => finish(true), { signal: lifetime.signal });
    mobile.addEventListener('change', () => { finish(true); refresh(); }, { signal: lifetime.signal });
    const observer = new ResizeObserver(refresh);
    for (const entry of entries) observer.observe(entry.group);
    window.addEventListener('resize', refresh, { signal: lifetime.signal });
    refresh();
    return {
        refresh,
        reset() { finish(true); values = { ...DEFAULT_PANELS }; refresh(); onCommit({ ...values }); },
        destroy() { finish(true); lifetime.abort(); observer.disconnect(); },
    };
}
