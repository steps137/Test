# Diana — available common profiles and domain packs

> GENERATED FILE. Source: canonical `profiles/*.yaml` and `profiles_domain/*.yaml`.
> Re-run `python -B -X utf8 tools/generate_diana_capability_catalog.py` in the full common tree.
> Common version at generation: `5.6.1`. Source-manifests SHA-256: `3d1951e2d6ee921f7e366d534a918e9af86b01623f22431345a010b5d71c54dd`.
> This is a catalog of **possible selections**, not evidence of a project installation,
> actual role/skill discovery, provider loading or runtime execution.

## General profiles

### `base`

Core orchestration, durable context, documentation, and deep-review capabilities shared by most projects.

**Agents:** `docs-maintainer`, `docs-editor`, `docs-validator`, `thinker`, `strategist`.

**Skills:** `workflow-task`, `module-architecture`, `context-management`, `architecture-docs`, `docs-writing`, `docs-markdown`, `docs-report`, `chair-core`, `spec-maintenance`, `spec-recovery`, `spec-verification`.

### `research`

Quantitative and research workflow capabilities. Usually combined with base.

**Agents:** `data-analyst`, `research-critic`.

**Skills:** `workflow-study`, `data-analysis`.

### `software`

Scoped software implementation and independent code review. Usually combined with base.

**Agents:** `code-worker`, `code-developer`, `code-senior`, `code-architect`, `code-critic`, `qa-tester`, `ui-designer`, `ui-tester`.

**Skills:** `code-development`, `code-style`, `qa-testing`, `code-testing`, `code-docs-audit`, `module-architecture`, `ui-design`.

### `web-design`

UI/UX, browser-facing code conventions, production art, and independent visual/UI validation. Usually combined with base + software.

**Agents:** `ui-designer`, `ui-tester`, `art-designer`, `art-tester`.

**Skills:** `code-style-web`, `ui-design`, `ui-web-design`, `art-production`, `qa-testing`.

## Domain packs

### `ardupilot`

ArduPilot log-analysis domain profile. Can be combined with research/software profiles as needed.

**Agents:** `data-analyst`.

**Skills:** `data-analysis`, `data-ardupilot-logs`.

## Roles and when they help

Descriptions below are sourced from the canonical Codex role manifests; actual
selection and responsibility remain governed by `ROLE_SKILLS.yaml`.

- **`art-designer`** — Production 2D art specialist who prepares renderer-ready assets against an explicit Asset Contract.
- **`art-tester`** — Independent read-only visual asset QA specialist for Asset Contract and cross-state consistency.
- **`code-architect`** — Design and audit module boundaries, public contracts, ownership and capability routing; propose bounded implementation packets.
- **`code-critic`** — Independent reviewer of implementation, tests, public interfaces, regressions, scope, and change packets.
- **`code-developer`** — Middle-like autonomous developer for substantial implementation and refactoring inside one owned module.
- **`code-senior`** — Senior-like subsystem engineer for complex design, contracts, migrations, and coordinated multi-module changes.
- **`code-worker`** — Junior-like scoped code worker for narrow, well-defined changes against an existing contract.
- **`data-analyst`** — Quantitative analyst for bounded packages of logs, tables, time series, experiments, and model outputs.
- **`docs-editor`** — Semantics-preserving editor for explicitly requested mechanical, grammatical, Markdown, and LaTeX changes.
- **`docs-maintainer`** — Maintains living architecture, contracts, project state/history, and cross-links from verified deltas.
- **`docs-validator`** — Read-only validator for document structure, Markdown/LaTeX rules, links, and mechanical consistency.
- **`qa-tester`** — Independent product QA across requirements, functional, integration, API/data and regression behavior.
- **`research-critic`** — Independent critic of causal, methodological, hypothesis, architecture, identifiability, and evidence claims.
- **`strategist`** — Rare project-direction reviewer comparing original goals with current state/history and recommending CONTINUE, CHANGE, or STOP.
- **`thinker`** — Deep technical problem solver for difficult plans, blockers, contradictions, architecture changes, milestones, and final reasoning review.
- **`ui-designer`** — UI/UX designer for flows, hierarchy, layout, component states, responsiveness, accessibility, and implementation-facing UI contracts.
- **`ui-tester`** — Independent read-only black-box UI/UX validator for implemented flows, responsive states, accessibility, visual checkpoints, and contract compliance.

## Skills and when they help

Descriptions below come from canonical source SKILL.md frontmatter.

- **`architecture-docs`** — Maintain current architecture, module interfaces and contracts from verified source deltas. Use for living design updates, not a full source-first audit or historical TASK report.
- **`art-production`** — Produce renderer-ready 2D assets and state manifests against an Asset Contract. Use for assigned art creation; not independent acceptance of your own assets or generic UI design.
- **`chair-core`** — Required core for the main Chair. Applies to discussion, research, planning, execution, and evaluation of results. Main Chair only. Load references when their conditions apply.
- **`code-development`** — Investigate and implement assigned code changes within module ownership and contracts. Use for implementation/refactoring, not independent product QA or read-only criticism.
- **`code-docs-audit`** — Audit source against technical documentation and repair approved architectural coverage gaps. Use only for explicitly scoped source-first audits; not routine per-task documentation maintenance.
- **`code-style`** — Apply readable source and documentation conventions to Python, C++, Kotlin and Java. Use when editing/reviewing those languages; browser TS/JS/HTML/CSS uses code-style-web.
- **`code-style-web`** — Apply browser TS/JS/HTML/CSS conventions, lifecycle safety and public API TSDoc/JSDoc. Use for web source edits/review; not generic Python/C++ style or UI acceptance.
- **`code-testing`** — Select source-level unit, regression, property, fuzz or mutation methods for assigned code. Use for local tests/adversarial checks; not full product acceptance or permission to implement fixes.
- **`context-management`** — Maintain or recover project/direction working memory and verified stopping points. Use for context handoff or explicit history audits; not an evolving research STUDY or TASK accounting checkpoint.
- **`data-analysis`** — Analyze bounded datasets, logs and experiments with reproducible quantitative methods. Use for general data evidence; ArduPilot DataFlash and flight telemetry additionally require data-ardupilot-logs.
- **`data-ardupilot-logs`** — Analyze ArduPilot DataFlash/BIN and flight telemetry with timestamp, field, unit and parser provenance checks. Use for flight logs with the domain capability; not generic tables or application code.
- **`docs-markdown`** — Validate technical Markdown syntax, links, tables, formulas and rendering. Use for formatting/render checks; prose structure belongs to docs-writing and evidence-backed REPORTs to docs-report.
- **`docs-report`** — Create one evidence-backed technical REPORT with verification, uncertainty and recovery details. Use for durable TASK/research results; not general prose editing, evolving STUDY or automatic usage collection.
- **`docs-writing`** — Write clear, self-contained reader-facing prose with defined terms and supported explanations. Use for substantive writing or semantics-preserving edits; not Markdown mechanics alone or a substitute for report evidence.
- **`module-architecture`** — Design or audit module boundaries, public contracts and task routing for new modules, cross-module changes or architecture drift. Maintain a compact capability index and bounded developer packets. Do not use for routine local…
- **`qa-testing`** — Independently validate product behavior, integration, UI or assets against acceptance criteria on the actual artifact. Use for product QA; source-level test methods belong to code-testing and fixes to implementers.
- **`spec-maintenance`** — Create or maintain a functional project specification from agreed intent and affected changes. Use for SPEC authoring; recover an existing product with spec-recovery and check behavior with spec-verification.
- **`spec-recovery`** — Recover a functional specification for an existing product through selective evidence and an owner-agreed tree. Use when behavior is undocumented or scattered; do not silently accept inferred requirements.
- **`spec-verification`** — Verify a selected SPEC branch against agreed intent and current product evidence, report contradictions and targeted impact. Use for specification checks; mechanical link checks alone cannot establish behavior.
- **`ui-design`** — Define UI flows, states, accessibility and implementation-facing UI Contracts. Use for assigned interface design or read-only conformance; not independent acceptance of your own design or 2D asset production.
- **`ui-web-design`** — Design consistent browser components and compositions using a portable five-style kit, text roles, density, shared panel tracks and accessible splitters. Independent browser acceptance is a separate stage.
- **`workflow-study`** — Maintain an evolving research STUDY as hypotheses and evidence change. Use for iterative investigation; not a bounded TASK closure or automatic checkpoint/collector workflow.
- **`workflow-task`** — Execute a bounded engineering/research TASK through acceptance, integration and one canonical REPORT. Use for work with closure criteria; not an evolving STUDY or mandatory exact-TASK accounting.

## Scope of this catalog

The main Chair / Diana is a mode, not an entry in the `agents` arrays.
General `base` includes `chair-consultation`; profiles do not launch agents.
This generated common reference records possible capabilities only.
Selection, assignments and permissions remain governed by the project and
`tools/ROLE_SKILLS.yaml`. Installed availability, native reading and execution
need their own evidence. A missing profile does not prohibit subject discussion.
