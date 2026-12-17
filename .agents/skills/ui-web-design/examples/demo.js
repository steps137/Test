/** Independent workshop controller: appearance and dialog only, no product data imports. */
import { icon } from '../assets/icons.js';
import { THEMES, DENSITIES, loadPreferences, savePreference } from '../assets/preferences.js';
import { initSplitters } from '../assets/splitters.js';

const lifetime = new AbortController();
const root = document.documentElement;
// Keep the reusable validator's keys, but isolate this workshop from other same-origin apps.
const storage = {
    getItem(key) { return window.localStorage.getItem(`common-candidate.${key}`); },
    setItem(key, value) { window.localStorage.setItem(`common-candidate.${key}`, value); },
};
const preferences = loadPreferences(storage);
const dialog = document.querySelector('#note-dialog');
let opener = null;
let splitters = null;
let actionCount = 0;

/** Applies validated appearance to existing nodes; input, dialog and focus state survive. */
function applyAppearance() {
    root.dataset.theme = preferences.theme;
    root.dataset.density = preferences.density;
    for (const select of document.querySelectorAll('[data-theme-select]')) select.value = preferences.theme;
    for (const select of document.querySelectorAll('[data-density-select]')) select.value = preferences.density;
    splitters?.refresh();
}

/** Binds the existing separator elements; commit owns only appearance persistence. */
function bindSplitters() {
    splitters = initSplitters(preferences.panels, panels => {
        preferences.panels = panels;
        savePreference(storage, 'styles.panels.v1', JSON.stringify(panels));
    });
}

/** Handles a theme/density selector after strict allowlist validation.
 * @param {Event} event - Native change from an existing select.
 */
function changeAppearance(event) {
    const select = event.currentTarget;
    const isTheme = select.hasAttribute('data-theme-select');
    const allowed = isTheme ? THEMES : DENSITIES;
    if (!allowed.includes(select.value)) return;
    const key = isTheme ? 'theme' : 'density';
    preferences[key] = select.value;
    savePreference(storage, `styles.${key}.v1`, select.value);
    applyAppearance();
}

/** Opens the existing native dialog and records its focus return target.
 * @param {Event} event - Activation from a note action.
 */
function openNote(event) {
    opener = event.currentTarget;
    dialog.showModal();
    document.querySelector('#close-dialog').focus();
}

/** Announces a local demonstration action without changing page structure. */
function announceAction() {
    actionCount += 1;
    document.querySelector('#action-result').textContent = `Действие подтверждено. Всего: ${actionCount}.`;
}

/** Releases active gesture/observer resources on every hide; bfcache retains UI listeners.
 * @param {PageTransitionEvent} event - Browser lifecycle event with persistence state.
 */
function hidePage(event) {
    splitters?.destroy();
    splitters = null;
    if (!event.persisted) lifetime.abort();
}

/** Rebinds resources after a restored back/forward cache document.
 * @param {PageTransitionEvent} event - Restored document lifecycle event.
 */
function showPage(event) {
    if (event.persisted && !splitters) bindSplitters();
}

for (const holder of document.querySelectorAll('[data-icon]')) holder.innerHTML = icon(holder.dataset.icon);
applyAppearance();
bindSplitters();
for (const select of document.querySelectorAll('[data-theme-select], [data-density-select]')) select.addEventListener('change', changeAppearance, { signal: lifetime.signal });
for (const button of document.querySelectorAll('#open-dialog, [data-open-note]')) button.addEventListener('click', openNote, { signal: lifetime.signal });
for (const button of document.querySelectorAll('#demo-action, #text-action')) button.addEventListener('click', announceAction, { signal: lifetime.signal });
document.querySelector('#reset-panels').addEventListener('click', () => splitters?.reset(), { signal: lifetime.signal });
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close(), { signal: lifetime.signal });
dialog.addEventListener('close', () => { if (opener?.isConnected) opener.focus(); }, { signal: lifetime.signal });
window.addEventListener('pagehide', hidePage, { signal: lifetime.signal });
window.addEventListener('pageshow', showPage, { signal: lifetime.signal });
