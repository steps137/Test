---
name: code-docs-audit
description: "Audit source against technical documentation and repair approved architectural coverage gaps. Use only for explicitly scoped source-first audits; not routine per-task documentation maintenance."
---

# Code-grounded documentation audit and reconstruction

Use this skill **only** when explicitly assigned a baseline documentation audit, architecture-documentation bootstrap, or a substantial restructuring of stale/incomplete software documentation. It is an *exceptional, bounded workflow*, not the default after each code TASK. For ordinary delta-driven changes, use `architecture-docs` and the existing `docs-maintainer` workflow.

Despite its `code-` prefix, this is an audit of **documentation against code**, not a code-security or functional-correctness review.

This skill does **not** perform a security/code-quality audit, silently refactor product code, create a new agent role, or treat historical TASK reports as the current architecture. Apply the `architecture-docs` module-page, contract, and link rules to final documents.

## Required input and authority

Obtain from the parent TASK: repository root, documentation scope, read/write boundaries, current source baseline (Git revision plus working-tree changes, or verified file manifest), known contracts, target audience/language, acceptance questions, and whether this run is `audit-only`, `bootstrap`, or `reorganize`.

If any input is unknown, inspect a **minimal** project entry point first. Do not invent a baseline, commit state, product behavior, dependency versions, or licenses. Do not modify anything in `audit-only` mode. In `bootstrap` / `reorganize`, only change explicitly owned documentation paths unless additional authority is granted. Preserve historical reports, primary test evidence, and user data.

## Procedure

### 1. Build a bounded source map

Start with project build manifests, module definitions, primary entry points, important contracts and tests. Prefer tracked-file lists and targeted traversal; skip `.git`, generated outputs, caches, SDK/tool downloads, massive vendored trees, private data and secrets. Confirm the actual working-tree baseline; include uncommitted changes that affect architecture.

Identify architectural boundaries from **code and configurations**, not from old report headings. For each meaningful subsystem record the supported mapping:

`subsystem → responsibility/state/data flow → source entry points → public contracts → focused tests → current docs/gaps`.

An inventory is an index, not a demand to read every source file. Expand progressively when a mapping is uncertain or critical. Show `confirmed / inferred / unknown` provenance for substantive claims. Keep the working map compact, e.g. a matrix with one row per subsystem.

### 2. Diagnose the documentation gap before writing

Evaluate discoverability, self-containment, correctness versus source, completeness of key subsystems, cross-links, duplicated/stale descriptions, build/test instructions and dependency/license coverage. Distinguish obsolete claims from source-versus-contract mismatches; do not silently decide which side is intended.

Propose the **smallest** useful information architecture: concise architecture index, one page per substantial subsystem (not per source file), a technology/dependency inventory, and build/test/navigation guidance where missing. Keep contracts normative and TASK/REPORT history separate. In large restructuring or conflicting sources, send the parent a short affected-files plan / Documentation Mismatch before destructive moves.

### 2a. Sample source-code documentation quality (without product edits)

Use the shared `code-style` source-documentation contract when it is available. Inspect a **small, representative** selection of important modules, public interfaces, and non-trivial functions. Check whether source comments/docstrings/KDoc/Javadoc state purpose, responsibility, parameters, result, errors, side effects, and lifecycle/ownership/units when material. For Kotlin/Android, pay special attention to `suspend`, Flow/Compose state, and storage/permission boundaries. Distinguish a missing comment from a misleading one; avoid asserting comprehensive coverage from a sample.

Record uncovered or outdated declarations as a bounded **source documentation debt** list with source links and importance. **Do not modify product-code comments in any docs-only `audit-only`, `bootstrap`, or `reorganize` run.** Request a separate code-authorized change if retrofitting source comments is required. Do not make comprehensive retrospective comment insertion a gate for accepting useful architecture docs. Do not weaken stricter existing project/language documentation rules, such as Web TSDoc. Within the selected sample, include source/test modules covered by a stricter module-level rule; a generic fixture/trivial-code exemption does not override it.

### 3. Create or reorganize the living documentation

Write current-state explanations **from implementation and accepted contracts**. Each significant module page contains scope/non-scope, entry points and callers, state and data ownership, interfaces, dependencies, normal and failure/recovery flows, invariants, key tests, known limits and extension points as applicable. Diagrams must be small, meaningful and checked against the code.

Use repository-relative Markdown links to existing implementation files and focused tests; name stable classes/functions symbolically rather than relying on brittle line numbers. The primary reading path must be:

`architecture index → module explanation → source / test`.

Reports and TASKs may appear in a final *History and verification* section, but reading them must not be required to understand the current design. If reorganizing existing documents, repair inbound links or leave discoverable redirects/index pointers; never delete contracts or historical evidence solely because a new page supersedes their summaries. Keep filenames/sections adapted to actual project boundaries.

### 4. Verify stack, dependencies, and third-party rights

Extract languages, targets, tooling and **declared versus resolved versions** from build files, wrappers, catalogues, lockfiles and focused build output. Classify dependencies as runtime/build/test and direct/significant transitive; record purpose and authoritative upstream source. Document included fonts, icons and other assets separately where relevant.

Check license/SPDX identifiers and redistribution/notice obligations against authoritative upstream license texts and package metadata, not package names or guesswork. Distinguish `verified`, `declared-only`, `not verified`, and `conflicting`. `NOT_VERIFIED` requires a visible follow-up, not an invented license. A dependency graph alone does not establish redistribution rights; do not provide unsupported legal assurances. Avoid copying extensive upstream license text into architecture prose; maintain required notices by the project's appropriate mechanism.

### 5. Validate the result independently and economically

Run local link/Markdown checks where possible. Verify 4–6 high-value **reader navigation questions** without reading TASK/REPORT history, e.g. where to change UI navigation, how persistence handles failure, where migration occurs, which test covers a behavior, how to build/test, and which external library supplies a feature.

Separately sample key technical claims against actual code/tests/configuration. `docs-validator` handles mechanical correctness; a bounded independent code-aware reviewer is justified for high-risk or complex claims, not automatically for every page. Explicitly record unverified commands, questionable licenses, unresolved conflicts, and absent test coverage; do not claim comprehensive code auditing from navigation checks.

### 6. Hand off to routine maintenance

Return **one** compact documentation change packet: baseline; new/moved paths; source→docs coverage matrix; evidence and validation performed; remaining documentation debt; links to architectural entry points; and targeted ownership/maintenance instructions. Record the outcome in the existing canonical TASK REPORT (one TASK → one REPORT). Do not create extra recurring audit paperwork.

After a baseline passes, ordinary TASKs use `architecture-docs` and verified CHANGE PACKET / source diffs. Repeat this skill only after significant documentation drift, restructuring, or explicit user request—not on a schedule and not at each task boundary.

## Acceptance gates

- Important subsystems are navigable through **living docs → source files → focused tests**, with no mandatory detour through historical reports.
- The documented responsibilities, interfaces, state and failure behavior are source-backed or visibly labelled uncertain.
- The stack section distinguishes declared/resolved dependencies, upstream links and checked/unchecked license conditions, including third-party assets where relevant.
- Repository-relative links resolve and old useful entry points remain discoverable after reorganization.
- A fresh reader can answer 4–6 agreed practical questions without historical TASK reports.
- Source-doc quality sampled on important symbols; missing/stale source comments are recorded as debt, not silently rewritten.
- No product-code edits, bulk dependency updates, unauthorized recursive file operations or unbounded repository scans occurred.

## Execution explanation for cold readers

Apply the [cold-reader execution contract](../architecture-docs/references/cold-reader.md). In the existing 4–6 questions include 1–2 how-it-works/failure questions; file-list navigation and mechanical links alone do not pass a complex lifecycle audit. No mandatory second full audit.
