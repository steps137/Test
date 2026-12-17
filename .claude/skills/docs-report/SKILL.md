---
name: docs-report
description: "Create one evidence-backed technical REPORT with verification, uncertainty and recovery details. Use for durable TASK/research results; not general prose editing, evolving STUDY or automatic usage collection."
---

Apply the shared [provider boundary](../workflow-task/references/provider-boundary.md); only enabled provider-native evidence can establish delivery or usage.


# Technical report

Use this skill to create or revise a persistent technical/research report.

Main should normally write the report directly from task evidence and child handoffs. A separate editor is not required by default.

A report should be self-contained enough to understand later without reading the agent conversation.

Read docs-writing for clear exposition and docs-markdown for formatting before preparing or substantially revising a reader-facing document. Read [living reviews](references/living-reviews.md) for a standalone research/survey snapshot covering several tasks. Keep one document per related topic; use sections rather than a chain of small explanatory files.

## One report, independent verification sections

Use canonical `docs/research/` for standalone investigations, technology surveys,
comparisons and analytical materials; `docs/reports/` records specific TASK results;
`docs/reviews/` holds independent reviews/acceptance checks. Follow the project's
documentation catalog when present. Keep existing paths and historical documents;
do not automatically move/rename them. No extra research or review document is
required for each TASK; routine verifier handoffs may stay in its one REPORT.

One TASK has one canonical engineering REPORT; collection produces separate stats pages. Integrate code review, embedding review, QA and other verified child handoffs as sections, not mandatory sibling TASK_*_QA.md / CODE_REVIEW.md files. Preserve reviewer identity, stage/date, tested revision/data, scope, executed checks, findings/status, evidence refs and not_verified/blocked/limitations. Independence comes from the reviewer, not a separate file. An early review PASS never certifies a later parser/schema; a structural PASS does not prove semantic quality. Keep a compact historical record of superseded findings. Statistics belong in separate `docs/stats/` documents, not the engineering REPORT. Substantial continued work may have numbered cumulative SESSION snapshots; keep the source evidence unmodified.

Separate machine artifacts are allowed. A separately requested audit with its own subject/acceptance may have its own document; do not label routine QA an audit to bypass this rule. Do not consolidate or delete old reports automatically during migration. When explicitly asked to consolidate them, preserve evidence/provenance and update references.

For bounded implementation/re-review handoffs and economical closing, read [scoped verification](references/scoped-verification.md). Preserve the tested revision, findings and actual independence; a compact handoff can be embedded in the canonical REPORT rather than becoming another required artifact.

## Report language

Unless the task or project explicitly requests another language, write report headings and explanatory prose in **Russian**. Keep source-code identifiers, API names, commands, paths, filenames, literal configuration keys, and canonical external product/library names in their original form. Do not translate code excerpts.

## Completion status

Near the beginning of a substantive report, state the overall completion status. Use `COMPLETE`, `PARTIAL`, or `BLOCKED` when useful. If a task has several independent objectives or an allowed fallback leaves a primary product/research question unanswered, include a compact objective/status table. Do not label a task complete merely because a fallback implementation runs when the primary acceptance question remains untested.

Where applicable include:

- objective and scope;
- source data/code and relevant versions;
- assumptions and constraints;
- units, coordinate/sign conventions, and signal provenance;
- method and experiment conditions;
- quantitative results and metrics;
- figures/tables with a stated purpose and conclusion;
- limitations and uncertainty;
- reproducibility commands/artifacts;
- changed files and verification.

Clearly separate:

1. **Observation** — directly supported by code, data, simulation, or experiment.
2. **Interpretation** — a mechanism/hypothesis explaining the observation.
3. **Recommendation** — a proposed change or next experiment.

Do not hide poor identifiability behind precise-looking numbers. State when evidence cannot distinguish alternatives.

When document conformance needs an independent pass, use `docs-validator` read-only. Use `docs-editor` only for explicitly requested semantics-preserving edits.

## Software/game task reports

For a software or game project, a completed substantive task report should also record, when applicable:

- architecture decisions and their rationale;
- important implementation changes by module;
- public interfaces/contracts changed;
- art/assets created or changed, with representative embedded previews/contact sheets and repository-relative links to larger asset directories;
- tests, build/run commands, and verification results;
- known limitations, deferred work, and compatibility notes;
- changed files or concise change groups rather than a full diff.

Use repository-relative links. Do not embed machine-specific absolute paths in a persistent report.

When the project requires session recovery, end the report with a **Context recovery** section that tells a future agent what to read first, the current architecture/contracts relevant to the task, the last verified build/run commands, known unfinished work, and the recommended next step. Keep this recovery block compact; current state belongs in the project's `PROJECT_STATE.md`, while the report preserves task history.


## Provider-specific statistics

Follow the [user SESSION contract](../docs-report/references/user-session.md). Save one engineering REPORT, provide the exact verified root/project/report command for the user terminal, and keep immutable STAT pages separate. Never run the collector automatically or add REPORT collection markers. Claude without an approved source reports CLAUDE_ACTIVITY_SOURCE_UNAVAILABLE.

## Bug-fix first view

When fixing a user bug list, start with unique original-ID counts across OPEN/PARTLY_FIXED/AWAITING_QA/CLOSED, then unclosed ORIGINAL actions with actual failure/unknown, change, verification boundary and next step. CLOSED follows with final artifact/environment/action/evidence. QA_BLOCKED/FIX_BLOCKED are reasons, not issue states. Use qa-testing bug-closure and existing evidence reducer; no mandatory new bug register for ordinary TASKs.

## 5.4.3 report evidence and diagnostics

For every NEW TASK/REPORT and standalone audit/review, preserve TASK/date/status
and common project-pinned/runtime-observed versions with their sources using
[common document metadata](../workflow-task/references/common-document-metadata.md).
Equal versions may share a compact line; different versions show both; missing
values are literal UNKNOWN. A build fingerprint is optional and verified only.
Freeze TASK-time metadata; mark the phase of any mid-TASK change. Do not rewrite
historical reports or require a new metadata file.

Use the optional proven participation roster and diagnostics contract in
[accounting](references/accounting.md#543-bounded-large-records-and-proven-participation-roster).
Keep known Chair/subagents in the main 12-column table with — for unverified
model/reasoning/metrics, distinct handoff versus native-billing provenance, and
exact native-ID joins only. Preserve the compact Activity diagnostics immediately
after the table for incomplete accounting, even when the product TASK succeeded.
Report stage/code/trust boundary/evidence; missing diagnostics are UNKNOWN. A
clean complete Activity needs no such block. Never infer historical participants,
OS causes or costs, nor conflate Access denied with native attribution failure.

Read only for explicit exact-TASK accounting. Ordinary closure follows user-session.md. [specialized-task-accounting.md](references/specialized-task-accounting.md).

## Language and user SESSION statistics (5.4.6)

For human reports prefer `PROJECT_PROFILE.yaml: language` (`ru|uk|en`, default `ru`) unless a particular TASK/user explicitly specifies otherwise. Do not force Russian for non-Russian projects. STAT is collected separately from the task REPORT; for a later cumulative snapshot of the same root request `--extend-snapshot`. Unknown weekly allowance is not a zero or a conversion from tokens. Keep native IDs, exact decimals, and provenance in private machine evidence, not the main human tables.

## Claude explicit SESSION source — 5.5.1 WIP

For Claude use the provider-specific `usage session --provider claude-code` with
exact native session ID, explicit transcript and existing REPORT. Do not use a
Codex root command. No source: name the missing transcript/identity; never scan
the Claude home or enable hooks/telemetry without opt-in. The adapter remains
experimental until native acceptance; preserve PARTIAL, cache-read/creation
distinctions and no-overwrite. Details live in common docs/CLAUDE_SESSION_551.md.

## Role and model evidence

Report definition/configured, explicitly requested, resolved and usage models
separately under the [model provenance contract](../workflow-task/references/model-provenance.md).
Current role files and reading a definition after spawn do not prove execution.
Claude cost may use exported estimates or frozen tariffs, with one chosen basis
per record, TTL components and priced-record coverage; never subscription charges.
