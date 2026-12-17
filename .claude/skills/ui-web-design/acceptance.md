# ui-web-design 0.1.1 acceptance

Styling 0.3.0; status **DRAFT_NOT_BROWSER_VERIFIED**. This revision repairs the delivery unit: required files are contained under ui-web-design. See [manifest.json](manifest.json) for exact inventory and SHA-256; transfer the manifest together with its files.

## Separate evidence

FILE: `node verify.mjs` checks exact bytes, local Markdown links/fragments, HTML/CSS/JS dependencies, fonts and OFL. Local root escape is an error. External documentation URLs are listed without fetching. No installed-common or source-project links are required.

Upstream Styles records 2026-11-12 Windows/Node.js v24.22.1 FILE checks: 27 listed files plus manifest, exact bytes, local references/resources and negative cases. Its 23 source tests include 10 packaging checks; these are not browser tests.

HTTP: a skill-only copy runs its own `node serve.mjs`. Check workshop, pairs, all CSS/JS/WOFF2, exact bytes/MIME, HEAD, unknown-path refusal and POST refusal. Test both `.agents/skills/` and `.claude/skills/` in empty disposable directories. Do not use real managed directories. Record execution separately from browser results.

Upstream reports both transfer layouts: 28 files each, FILE PASS, 16 runtime URLs and 19 permitted HTML links HTTP PASS; HEAD200, unknown404, POST405. Its independent QA repeated skill-only transfers and an escaping link to an existing neighbor. These are file-transfer/resource-serving checks without browser execution. The common integrator rechecks the exact English derivative and records its own evidence in the common release report; upstream results do not attest derivative bytes.

BROWSER: actual render, computed geometry, readability, viewport/zoom, focus/native pointer/keyboard, JS behavior, console/network and blind A/B detection remain **NOT_VERIFIED** without browser evidence. Structural PASS does not close them. D00–D10 remain AWAITING_QA; packaging does not change styling limitations. Consumer-project checks are required for actual application behavior.

Component CSS/JS behavior remains 0.3.0. Upstream examples change only resource paths and displayed candidate version. This common derivative translates instructions and clarifies selected-style application scope; it does not fix visual defects. See [browser-checks.md](references/browser-checks.md) and [provenance](licenses/PROVENANCE.md). Author license UNKNOWN; font OFL preserved. This package does not install or release common itself.
