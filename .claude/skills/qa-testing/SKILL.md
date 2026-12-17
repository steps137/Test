---
name: qa-testing
description: "Independently validate product behavior, integration, UI or assets against acceptance criteria on the actual artifact. Use for product QA; source-level test methods belong to code-testing and fixes to implementers."
---

# QA router

Read [testing-core](references/testing-core.md). Define scope and acceptance criteria,
select the cheapest sufficient evidence channel, execute checks, and report actual
observations. Testing establishes behavior; independent criticism attacks assumptions.

| Surface | Read |
|---|---|
| Requirements, product risks | [product QA](references/product-qa.md) |
| Integration / end-to-end | [integration](references/integration-e2e.md) |
| API / data / backend | [API and data](references/api-data.md) |
| UI semantics / flows | [DOM](references/ui/dom-semantic.md) |
| Appearance / responsive | [rendered visual](references/ui/rendered-visual.md) |
| Native/mobile editor, onscreen keyboard and window insets | [native input](references/ui/native-input.md) |
| Significant or repeated QA, coordinator pilot | [bounded context](references/context-lifecycle.md) |
| Keyboard / assistive interaction | [accessibility](references/ui/accessibility.md) |
| Canvas / WebGL | [graphics](references/ui/canvas-webgl.md) |
| Assets / composites | [art](references/art/visual-asset.md) |

Load only selected branches. For code-level methods use `code-testing`; do not
infer rendered behavior from source. Return scope, verified, not_verified, blocked,
findings, evidence_refs, limitations. No mandatory qa-result.json format.

Before QA obtain the author's compact changed-invariants/risky-boundaries handoff,
checks already run and known gaps, including affected modules with no relevant
check. Choose expected behavior independently from requirements. First discover
an existing suitable project runner; reuse its execution/environment support when
appropriate, not its assertions as an independent oracle. For browser work read
[runner suitability](references/runner-reuse.md) before creating another harness.
For large textual evidence use scripts/evidence_reducer.py; inspect loss_notes and
expand the raw source when the reduction cannot establish a criterion.

Integrate ordinary QA via a compact handoff into the canonical TASK_REPORT, not a mandatory separate Markdown report. Keep reviewer identity, scope, tested stage/revision, findings and limitations.

Before broad QA map requirement/risk -> evidence channel -> representative state. Do not enumerate viewport × theme × locale × font × state without a requirement/risk reason. Batch mechanical checks and read compact summaries/failure slices; retain independent oracle/coverage assessment. Follow testing-core for targeted rechecks and stop rules, context-lifecycle for bounded workers. Preserve all mandatory criteria; budget does not authorize weaker acceptance.

For optional coordinator discovery inspect the selected qa-tester definition, actual lock/hash and explicit bounded authority; a missing separate coordinator inventory item is expected, not evidence of a missing mode. Read context-lifecycle for the diagnosis route.

For user bug lists read [bug closure](references/bug-closure.md): original gesture/action oracle, four issue states, final-artifact witnesses, adjacent regressions and dynamic performance. Test PASS detecting a defect does not close it; optional witness validation never replaces observation.

For costly profiling/performance rewrites apply the build-representativeness preflight in [product QA](references/product-qa.md) before architectural optimization. Functional debug QA remains valid; ordinary unit/UI fixes need no release gate. Device data/signing and explicit install authority remain separate.


For a project using the optional `ui-web-design` kit, read its component contract
and `references/browser-checks.md` for style conformance. Keep QA in this skill;
the kit supplies the design oracle. Test the styles the application actually
supports, using its pinned kit version. The full five-style matrix belongs to
the kit/workshop acceptance, not to every single-style application. Preserve
blind A/B observations before opening the expected control-pair map. Structural
or HTTP success does not prove rendered conformance or independent discovery.
