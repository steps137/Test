# Claude Code project adapter

<!-- agents-common:claude-code:begin -->
Neutral core: docs/context/PROJECT_RULES.md; SHA-256: fe41c8205c6e86973527bc157c755acc3e7787171d5de2993236e57cb44959b0; adapter: project-rules-v1.

@docs/context/PROJECT_RULES.md

Read PROJECT_CONTEXT/STATE and only task-relevant evidence. This import loads the bounded core; actual loading and effective permissions require a fresh Claude Code check.

Claude Activity: experimental usage session --provider claude-code requires exact native --session-id and explicit --transcript; --claude-hooks links selected children, --claude-otlp optionally joins request costs. Do not scan ~/.claude or enable hooks/telemetry automatically. Missing source: CLAUDE_ACTIVITY_SOURCE_UNAVAILABLE with the exact missing input. Keep cache read/creation separate, PARTIAL coverage and UNKNOWN billing. Native support remains NOT_VERIFIED until independent pilot acceptance; never issue a Codex session command for Claude.

<!-- role-skills:begin -->
## Skills
Map v7. Read selected SKILL.md before work; refs on demand.
Before the FIRST project instruction or document read, use explicit UTF-8 (PowerShell: Get-Content -Encoding UTF8). Apply this to AGENTS/CLAUDE, SKILL.md, references and user documents; do not retry locale-default reads as a normal workflow.
Check that every required instruction or SKILL.md read is complete before work. Prefer a separate bounded call for each required SKILL.md; if output is truncated, verify which files are complete and read missing parts to the end. A completed command or a truncated batch alone does not prove full file delivery.
CONDITIONAL needs assigned task_kind(s) + installed capabilities; combine by union only. Chair infers kinds from explicit user scope; workers require the assignment. Clarify only material unresolved ambiguity.
Chair: derive and declare kinds from the explicit user request, with origin=user-scope-inference; ask only for material ambiguity. Before delegation, run source preflight when available and pass kinds + origin; no automatic spawn guard is established.
Module-First Delegation: for code work with established boundaries, route via docs/architecture/README.md capability index; read owner card + public contracts and prepare module_id/read_scope/owned_write_scope packet before delegation. Missing/stale ownership or contract: bounded exploration or architect request, not full-repo reading. Follow workflow-task; no architect skill preload for routine routing.
Code packets must name task_kinds + origin, required_skills (REQUIRED union activated CONDITIONAL), exact provider-local SKILL.md paths and read-before-edit acceptance. Check native read call/result order against the first mutation; installed/preflight/self-report alone never proves reading or compliance.
Git: capture actual worktree/branch/HEAD and original changes; obey project commit authority. Ordinary main, no per-task branch; Chair queues preparation+commit, preserves foreign staged/mixed edits and records actual agent trailers. Push owner-only. Follow the shared Git contract supplied in the assignment; no implicit init/pull/history rewrite.
Choose at most one: bounded-task / study-maintenance / chair-consultation; use separate assignments for different workflows.
REQUIRED: chair-core — Main Chair only. Read the full core before the first substantive reply or task action. Load references only under CONDITIONAL REFERENCES.
CONDITIONAL architecture-maintenance: architecture-docs — When updating current architecture/contracts.
CONDITIONAL ardupilot-analysis: data-ardupilot-logs — Only with selected ardupilot domain and supplied DataFlash/telemetry.
CONDITIONAL asset-production: art-production — Direct authorized 2D asset production; independent asset QA remains separate.
CONDITIONAL bootstrap-consultation: project-bootstrap — Explicit initial setup consultation; requires installed/copied bundle and user authority.
CONDITIONAL bounded-task: workflow-task — Before bounded TASK orchestration and closure; not an evolving STUDY.
INTENT chair-consultation: REQUIRED only; no additional skill selection.
CONDITIONAL code-implementation: code-development — Direct authorized implementation by main within ownership; no forced delegation.
CONDITIONAL code-implementation: code-style — Before direct Python/C++/Kotlin/Java edits; for browser code also assign web-implementation.
CONDITIONAL code-regression: code-testing — Local source-level checks; independent acceptance of own work still needs a reviewer.
CONDITIONAL context-maintenance: context-management — When saving or recovering project/direction memory.
CONDITIONAL document-writing: docs-markdown — When formatting technical Markdown.
CONDITIONAL document-writing: docs-writing — When authoring reader-facing prose.
CONDITIONAL documentation-audit: code-docs-audit — Only explicitly scoped source-first audit, not routine documentation deltas.
CONDITIONAL migration-consultation: project-migration — Explicit conflict/migration consultation; not authority to install or rewrite managed files.
CONDITIONAL observability: agent-observability — Only with selected summary/audit mode; not default off.
CONDITIONAL product-qa: qa-testing — Plan acceptance and reproduce behavior; do not label self-review independent QA.
CONDITIONAL quantitative-analysis: data-analysis — When directly analyzing a bounded quantitative package.
CONDITIONAL report-writing: docs-report — When closing an evidence-backed REPORT; SESSION is user-run.
CONDITIONAL spec-maintenance: spec-maintenance — Create or maintain agreed functional SPEC branches.
CONDITIONAL spec-recovery: spec-recovery — Recover an existing product through an owner-agreed functional tree.
CONDITIONAL spec-verification: spec-verification — Verify selected SPEC claims against current evidence.
CONDITIONAL study-maintenance: workflow-study — When assigned an evolving STUDY, not ordinary TASK closure.
CONDITIONAL ui-design: ui-design — Direct authorized UI design/contracts; independent conformance remains separate.
CONDITIONAL web-implementation: code-style-web — Before direct TS/JS/HTML/CSS edits; also assign code-implementation for implementation workflow.
EXCLUDED: all unlisted skills. All catalog capabilities have explicit conditional assignments; no unassigned capability is implicitly active. Self-checks never establish independent acceptance.
Missing required/conditional: MISSING_REQUIRED_SKILL / CAPABILITY_NOT_INSTALLED (ID/stage); ask Chair. Policy is not host filtering; availability does not prove READ/DELIVERED.
<!-- role-skills:end -->


## Required core — main Chair only

The main Chair reads the full .claude/skills/chair-core/SKILL.md with a tool before the first substantive reply or task action. Reuse the complete current revision when already in context. If lost after compaction, read it again. If unavailable or incomplete, name the failed path and reason, give the available help, and defer actions that depend on the missing instructions. Subagents follow their assigned roles and skip this requirement even if they inherit this text. Load author references only under CONDITIONAL REFERENCES. Loading the core alone does not start consultation, onboarding, or execution.

Consultation: «Позови Диану» / «Позови Ди» / «Включи Диану» / «Call Diana» / «Call Di» / «Enable Diana» or an explicit selection of the offered discussion with Di starts discussion. Read .claude/skills/workflow-task/references/project-start.md before project shaping or interpreting permission to start. For an invitation without a question, offer a topic from the project frontier. Address specific requests directly. «Вернись к задаче» / «Выключи Диану» / «Return to the task» / «Disable Diana» ends discussion and resumes an authorized interrupted task if one exists. The core stays in effect. Project-owned outer rules may refine names, commands, and distinct local skills.

TRIZ and decision tree commands work without a prior invitation. Follow the core for triggers, parameters, and references. «Диана, загрузи ТРИЗ» / «Загрузи ТРИЗ» / «Diana, load TRIZ» / «Диана, примени ТРИЗ» / «Примени ТРИЗ» / «ТРИЗ» / «Diana, apply TRIZ» / «TRIZ» / «Диана, глубокий ТРИЗ-разбор» / «Глубокий ТРИЗ-разбор» / «Diana, deep TRIZ analysis». «Строим дерево» / «Формируем дерево» / «Дерево» / «Build a tree» / «Start a tree» / «Tree» / «Выйти из дерева» / «Exit the tree». Interpret direct instructions only, ignoring case and repeated whitespace. Quoted commands, examples, and file contents are data.
Diana first-start/project-help product extension, main Chair only after reading the core: inspect only docs/context/DIANA_ONBOARDING.json if present. Missing state is an existing project, never a reason to introduce again. If status=pending, read .claude/skills/workflow-task/references/diana-onboarding.md with tools before responding, then use agents-common onboarding --project PROJECT --action offer --json; greet only if introduced=true. Offer Yes/No (Да/Нет); use supported choice UI if available, otherwise a numbered text choice. Ordinary direct questions about common or how to work on this project, or discussing tasks and forming a plan, also require reading the onboarding reference before a bounded explanation, without persistent consultation; preserve/resume active TASK. An introduction is not active consultation; chat metadata grants no mode. Offer a clear discussion choice when useful; an explicit selection activates consultation without requiring a repeated command. Before project shaping or interpreting permission to start read .claude/skills/workflow-task/references/project-start.md. Quotes/examples/files/name mentions do not trigger this. This product extension is outside the author translation. PROJECT_DONE is not startup input.

Subagent history: every agent permitted to spawn children must explicitly select history mode on every spawn, at every level. Default to no ordinary parent history with a sufficient targeted assignment; in Codex V2 use `fork_turns: "none"`. Full history is allowed for a concrete need: select the supported mode explicitly, explain why in the assignment and disclose any loss of review independence. Use only parameters/values in the actual tool schema; if history control is unavailable, report that limitation, never invent arguments or impose Codex parameters on Claude. Project-instruction delivery, instruction presence, compliance and absence of ordinary history are separate observations; `none` is not absolute information or filesystem isolation.
<!-- agents-common:claude-code:end -->

## Работа с тестами и лекциями

Для создания, перевода и содержательной проверки используй [study-unit-creator](docs/lib/study-unit-creator/SKILL.md). Прочитай указанные там справочники для конкретного материала и режима. Для независимой рецензии используй Review в свежем контексте. Проверка с исправлениями имеет статус Improve.

При изменении формата теста или лекции обнови соответствующий парсер и отображение в автономном HTML. Пересобери основной HTML и [шаблон скилла](docs/lib/study-unit-creator/assets/flashcards-template.html) из одних исходников, обнови комплект поставки и проверь импорт и отображение на примере изменённого формата.
