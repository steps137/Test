/** Local decorative SVG family. Text labels and accessible names belong to callers. */
const paths = {
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
    left: '<path d="m15 4-8 8 8 8"/>',
    right: '<path d="m9 4 8 8-8 8"/>',
    close: '<path d="m5 5 14 14M19 5 5 19"/>',
    bell: '<path d="M18 9a6 6 0 0 0-12 0c0 6-3 6-3 9h18c0-3-3-3-3-9M10 21h4"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    list: '<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 3"/>',
    settings: '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="9" cy="18" r="2"/>',
    external: '<path d="M6 18 19 5M6 5h13v13"/>',
    up: '<path d="M12 21V3m-7 7 7-7 7 7"/>',
    down: '<path d="M12 3v18m-7-7 7 7 7-7"/>',
    sort: '<path d="M8 3v18m-4-4 4 4 4-4M16 21V3m-4 4 4-4 4 4"/>',
    more: '<circle cx="4" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="20" cy="12" r="1"/>',
    check: '<path d="m4 12 5 5L20 5"/>',
    alert: '<path d="m12 3 10 18H2L12 3ZM12 9v5m0 3v.1"/>',
    search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
    empty: '<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 14h5l2 3h4l2-3h5"/>',
    palette: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/>',
};

/**
 * Returns a decorative 24-unit icon; unknown names fall back to an empty-state drawing.
 * @param {string} name - Local icon identifier, never interpolated as markup.
 * @returns {string} Inline SVG, excluded from focus and the accessibility tree.
 */
export function icon(name) {
    return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths[name] || paths.empty}</svg>`;
}
