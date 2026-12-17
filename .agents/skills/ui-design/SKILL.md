---
name: ui-design
description: "Define UI flows, states, accessibility and implementation-facing UI Contracts. Use for assigned interface design or read-only conformance; not independent acceptance of your own design or 2D asset production."
---

# UI design

Use before implementing a new interface, transferring platform, or changing UI; apply a proportionate contract/review to the affected surface.

Create a compact UI Contract that states:

- user goal and primary flows;
- information hierarchy and navigation;
- screen/component structure;
- states: default, loading, empty, error, disabled, focus/keyboard, success where relevant;
- responsive breakpoints/behavior and overflow rules;
- accessibility/focus expectations;
- visual tokens or design-system constraints when applicable;
- required assets and their contract with the renderer/application;
- implementation constraints and immutable application/data contracts;
- acceptance evidence expected from implementation.

Prefer a stable contract plus a small number of representative mockups/screenshots over broad prose. If the desired UX requires changing an existing public/data/application contract, return a UI Contract Change Request instead of silently redefining it.

## Component families and implementation review

Apply to creation, platform transfer and UI changes; scale work to the affected surface. For components with the same visual role define visible height/width, baseline, padding, shape/border, icon size/placement, spacing/alignment and justified exceptions. Specify glyph geometry, visible button/frame geometry and effective touch target separately. Different roles, multiline input and accessible font sizing may require different dimensions.

Translate compactness into width/content/font-sensitive grouping, wrap, overflow and information-priority rules. Inspect whether metadata consumes an unnecessary row despite available width; compactness must preserve readability and accessibility.

For a first native layout/platform implementation or substantial redesign: UI Contract -> rendered implementation -> designer conformance review -> independent applicable QA. Review the actual target renderer, not only code/mockups. Small changes need proportionate affected-component checks, not a mandatory second full design pass. Unframed commands, exact date placement and project-specific dimensions belong in the project UI Contract.


## Versioned browser styles

When a project selects a supplied style such as Paper & Ink, use the installed
`ui-web-design` component contract for browser work. Record the kit version and
selected style in the project UI Contract. Apply its approved defaults without
repeated aesthetic approval; discuss new requirements and substantial deviations.
Pin copied application assets separately: updating common does not silently update
the application's style. A software-only project may not have this optional kit;
request the missing capability through the project owner when needed.

Define comparable families by meaning: action, field, status, information. Compare
label/control/helper tracks, adjacent panel header/body/footer tracks, table status
geometry and section/column/data hierarchy in the composition. Additional helper
text must not shift the neighboring field. Long text expands the shared track;
do not clip it for equality or add a fake action to fill a footer.

Check secondary text size and color together on each actual surface. Density
changes spacing while preserving roles and readability. Measure gaps between
visible boundaries separately from padding; assess icon weight and baseline next
to its label and action frame. Inspect the actual target render with long text,
narrow viewport and increased system/browser scale. Record observations,
measurements, justified differences and unverified conditions; role/file presence
does not prove skill reading or conformance. Independent QA receives the original
criteria and exact build separately from the author's own review.
