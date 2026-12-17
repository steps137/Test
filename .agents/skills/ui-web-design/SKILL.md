---
name: ui-web-design
description: "Design consistent browser components and compositions using a portable five-style kit, text roles, density, shared panel tracks and accessible splitters. Independent browser acceptance is a separate stage."
---

# Consistent web components

Candidate 0.1.1, styling 0.3.0, status `DRAFT_NOT_BROWSER_VERIFIED`. Kit dimensions are project values to validate, not universal aesthetic rules. This skill directory contains all instructions, examples, assets and licenses; neighboring directories and an installed common are unnecessary.

Before applying the kit, read [components.md](references/components.md) for asset setup, style selection, roles/density, HTML contracts and lifecycle. [README](README.md) explains standalone verification and preview with `node verify.mjs` and `node serve.mjs` from this directory. Use the [workshop](examples/index.html) as a composition example. Preserve user data and the current interface contract.

For a new composition identify comparable action, field, status and information families; shared label/control/helper and header/body/footer tracks. Do not mechanically equalize different semantic roles. Preserve wrapping, local table scrolling and accessible names. Compare complete rows/columns across supported styles and independent density settings, rather than isolated elements. Distinguish visible frame, glyph and hit target.

When a project chooses an approved style such as Paper & Ink (`paper-ink`), apply its supplied defaults without repeating aesthetic approval. Discuss new needs and substantial deviations. Record styling version 0.3.0 and the selected style in the project contract; application copies stay pinned when common updates. For a consuming application test the style(s) it supports. The complete five-style matrix applies to kit/workshop acceptance.

Read the [browser check route](references/browser-checks.md) for validation. A reviewer first observes the [A/B pairs](examples/pairs.html), records differences and impact, then reads [control-pairs.md](references/control-pairs.md). CSS presence, skill reading and successful HTTP do not establish browser acceptance. Record the exact build, actual render, browser-measured dimensions, pointer/keyboard behavior and unverified criteria. [Acceptance boundaries](acceptance.md) and [provenance](licenses/PROVENANCE.md) are local to this directory.
