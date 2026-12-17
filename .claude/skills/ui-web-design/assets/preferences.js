/** Validated appearance persistence only; never reads or writes operational dashboard data. */
/** Persistable style IDs, shared by selectors and trust-boundary validation. */
export const THEMES = Object.freeze(['clarity', 'night-ops', 'paper-ink', 'flat-game', 'simple']);
/** Independent global geometry presets; compact is the initial state. */
export const DENSITIES = Object.freeze(['compact', 'standard', 'spacious']);
/** Desktop left-panel percentages and optional table viewport height in CSS px. */
export const DEFAULT_PANELS = Object.freeze({ charts: 59, support: 53, tableHeight: null });

/**
 * Validates each persisted dimension independently, rejecting coercion and arrays.
 * @param {unknown} value - Parsed JSON object, possibly malformed or from an older version.
 * @returns {{charts:number,support:number,tableHeight:number|null}} Safe panel preferences.
 */
export function validatePanels(value) {
    const object = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    const valid = (number, min, max) => typeof number === 'number' && Number.isFinite(number) && number >= min && number <= max;
    return {
        charts: valid(object.charts, 35, 65) ? object.charts : DEFAULT_PANELS.charts,
        support: valid(object.support, 35, 65) ? object.support : DEFAULT_PANELS.support,
        tableHeight: valid(object.tableHeight, 160, 640) ? object.tableHeight : null,
    };
}

/**
 * Loads allowlisted appearance values; denied storage and malformed JSON use defaults.
 * @param {{getItem:Function}} storage - Optional browser storage adapter, may throw.
 * @returns {{theme:string,density:string,panels:object}} Validated preferences.
 */
export function loadPreferences(storage) {
    const read = key => { try { return storage?.getItem(key); } catch { return null; } };
    const theme = read('styles.theme.v1');
    const density = read('styles.density.v1');
    let panels;
    try { panels = JSON.parse(read('styles.panels.v1')); } catch { panels = null; }
    return { theme: THEMES.includes(theme) ? theme : 'clarity', density: DENSITIES.includes(density) ? density : 'compact', panels: validatePanels(panels) };
}

/**
 * Stores a single appearance value without making persistence a startup requirement.
 * @param {{setItem:Function}} storage - Browser storage adapter, may throw.
 * @param {string} key - Appearance storage key supplied by the owning controller.
 * @param {string} value - Validated string or serialized validated panel preferences.
 */
export function savePreference(storage, key, value) {
    try { storage?.setItem(key, value); } catch { /* Appearance remains usable without storage. */ }
}
