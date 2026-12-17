# Component setup and contracts

This kit transfers geometry and styling without the source application's data. `assets/layout.css` contains components and responsive composition; `themes.css` contains tokens, font families and the five styles' character. `icons.js`, `preferences.js` and `splitters.js` are ordinary browser ES modules. Serve static files over HTTP; runtime needs no npm dependencies, CDN, API or other installed skills.

## Setup

Paths below are relative to `examples/index.html`. Preserve the structure or explicitly rewrite links when transferring. `fonts.css` locates WOFF2 in its own directory. Keep the [OFL](../licenses/OFL.txt) and [provenance](../licenses/PROVENANCE.md) with the fonts.

```html
<html lang="ru" data-theme="clarity" data-density="compact">
<link rel="stylesheet" href="../assets/fonts/fonts.css">
<link rel="stylesheet" href="../assets/themes.css">
<link rel="stylesheet" href="../assets/layout.css">
```

Change style/density through attributes on the existing `html`; do not recreate DOM nodes. The application owns selection, form values, open dialog and its initiator. Do not replace these nodes to change styling.

| `data-theme` | Character and constraints |
| --- | --- |
| `clarity` | Light cards, system sans-serif |
| `night-ops` | Dark technical surfaces, monospaced numbers |
| `paper-ink` | Separated paper sections, serif headings |
| `flat-game` | Light pink palette, rounded shapes, local Nunito, no shadows |
| `simple` | Shared warm surface, horizontal rules, minimal frames, no portrait |

## Roles and independent density

Choose roles by meaning. Errors, statuses and buttons use the body role. Check auxiliary text against actual input, hover, sidebar, preview and nested-quote surfaces; target contrast is 4.5:1. Color measurement does not replace a designer reading at normal scale.

| Role | Token | px / line-height |
| --- | --- | --- |
| Auxiliary | `--type-aux` | 14 / 1.5 |
| Body | `--type-body` | 16 / 1.5 |
| Block heading | `--type-block` | 18 / 1.3 |
| Page heading | `--type-page` | 24 / 1.3 |
| Number | `--type-number` | 30 / 1.2 |

| `data-density` | Within-group frame gap | Between groups | Card padding | Row vertical padding | Control min-height |
| --- | --- | --- | --- | --- | --- |
| `compact` | 12 px | 16 px | 12 px | 4 px | 44 px |
| `standard` | 16 px | 24 px | 18 px | 8 px | 48 px |
| `spacious` | 20 px | 32 px | 24 px | 12 px | 52 px |

Density does not shrink fonts. Measure gaps between visible boundaries separately from internal padding. A splitter occupies the gap; it must not add another gap.

## Families and composition

| Area | HTML / rule | Finding trace |
| --- | --- | --- |
| Toolbar | `.appearance-controls` contains `.appearance-field.style-control` with `label`, `select`, `small`; reset is `.appearance-reset`. Shared label/control/helper rows use CSS subgrid; helper does not shift control-frame alignment | D00,D03 |
| Controls | `.button.primary/.secondary/.danger`, `.icon-button`, native input/select: equal border-box, min-height and line-height for the same role. Multiline buttons grow; labels are not clipped | D02,D03 |
| Information | `.chip` has a side rule; `.status-badge` is a labeled status without an action frame or hover. `.text-button` is underlined in default state. Do not assign click behavior to an information badge | D02 |
| Table | `.table-card` contains `.table-heading` / `.table-scroll` / `.table-footer`; section heading uses block role; thead is body/700 with its own surface/rule; data is body/400. Name the scroll region and set `tabindex="0"` | D05 |
| Column status | `.status-cell .status-badge`, `failed/running/done/queued`: width `10em`, min-height 32 px, shared alignment. Long localization requires reviewing the entire family. In cards, content-sized width is allowed; progress keeps its meaningful length | D04 |
| Panels | `.charts-grid.panel-row` or `.support-grid.panel-row` contains `.card.panel`, separator, `.card.panel`. Each panel contains `.card-heading`, `.panel-body`, `.panel-footer`. Subgrid aligns the three tracks; long headers/footers expand the shared track. A footer without an action contains useful explanation | D07,D08,D09 |
| Icons | `icon(name)` returns decorative SVG viewBox24; caller names the button. Glyph20 beside text, glyph24 in `.icon-button`; stroke2, Flat game 2.2. Do not stretch individual paths; hit target is separately at least 44 px | D06 |
| Quotes | `blockquote.quote` with nested `blockquote`, sources `.quote-source`; both quote levels use body, source uses aux. Two rules, long-word wrapping, no native margins | D01,D10 |
| Cascade | Geometry/states in layout; tokens/character in themes. Fix confirmed conflicts at their source rather than adding override chains | D10 |

Required control states: default, hover, pressed, disabled and visible keyboard focus. Supplement color with frames, underlining and text; color cannot be the sole action/status cue. Assess icon weight/baseline beside text, frame dimensions and hit area separately. Distinguish declared CSS dimensions from actual measured bounding boxes.

The browser must support subgrid. Below 1050 CSS px panels use separate natural rows; vertical splitters are hidden and removed from Tab order. Below 700 px toolbar reset wraps; below 400 px fields use one column. Keep every table column in local scrolling; the document must not scroll horizontally. Dialog width is viewport-bounded and height limited to 88dvh, with internal scrolling and native Escape. Check 360/768/1440 CSS px and actual browser zoom 200%; CSS transform does not substitute for zoom.

## Public modules and lifecycle

`icon(name)` from `icons.js` returns an SVG string from a local allowlist; unknown names return empty. Only this function's result may be inserted into a decorative holder through innerHTML. Never insert user markup into SVG.

`loadPreferences(storage)` validates theme, density and panels; the adapter provides `getItem(key)`. Storage refusal/corrupt JSON return defaults. `savePreference(storage,key,value)` catches `setItem` failure. Runtime keys: `styles.theme.v1`, `styles.density.v1`, `styles.panels.v1`. The workshop adapter prefixes `common-candidate.` to avoid changing another application's preferences on the same origin.

Call `initSplitters(initial,onCommit)` after all six required targets exist: `#charts-splitter` / `.charts-grid`, `#support-splitter` / `.support-grid`, `#table-splitter` / `#table-container`. Each separator has `role="separator"`, accessible name, `aria-orientation` and `tabindex="0"`; the module updates ranges/values. It returns `refresh()`, `reset()`, `destroy()`. The callback receives only `{charts,support,tableHeight}`; the application owns persistence without rebuilding data. One target set is supported per page; the API currently uses these fixed selectors. Applications without these compositions need an explicit adapter rather than unrelated placeholder widgets.

Left-panel shares: 35–65%, defaults 59/53%; desktop minimum 280 px per column. Table height is auto or 160–640 px, visible height capped at 65dvh. The module owns pointer capture, cancellation and temporary listeners. Arrows change share by 2 percentage points or height by 24 px, Shift multiplies by 5, Home/End select boundaries. Escape takes priority for gesture cancellation. Call `refresh()` after appearance changes and `destroy()` on page departure. For bfcache pagehide, release the splitter and restore it on persisted pageshow from its last state; do not register permanent UI listeners twice. [demo.js](../examples/demo.js) demonstrates the lifecycle.

This standalone example does not prove regression safety for filters, CSV or the source product's model. Its checks cover only portable compositions and these public APIs on a new page. See [acceptance.md](../acceptance.md) for observation status.
