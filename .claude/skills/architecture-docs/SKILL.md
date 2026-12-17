---
name: architecture-docs
description: "Maintain current architecture, module interfaces and contracts from verified source deltas. Use for living design updates, not a full source-first audit or historical TASK report."
---

# Living architecture documentation

Use this skill to create and maintain technical documentation that describes the software as it exists now. Architecture documents are a current map of the system; task reports are historical records of how the system changed. Do not substitute one for the other.

## Required structure

Prefer a small navigable hierarchy:

```text
docs/architecture/README.md      # architecture index / system map
docs/architecture/modules/      # one page per meaningful module/subsystem
docs/contracts/                 # stable cross-module or asset/public contracts
docs/context/PROJECT_STATE.md    # compact current working snapshot
docs/context/PROJECT_HISTORY.md  # durable milestone/decision history
```

Projects may rename these paths, but keep the concepts distinct.

## Architecture index

Projects using shared tools maintain ONE normative Routing Index according to
[library discovery](../module-architecture/references/library-discovery.md).
Link the JSON from README instead of duplicating declarations in a second table;
keep Module Cards/public contracts and verified tool declarations reconciled.

`docs/architecture/README.md` should be the primary entry point. Keep it concise and link to module pages, important contracts, and high-level diagrams. A new agent should be able to identify the relevant module without reading the whole repository.

Use Mermaid where a small dependency/data-flow diagram is clearer than prose. Avoid large decorative diagrams that are expensive to maintain.

## Module page contract

For each important module/subsystem document:

- responsibility and explicit non-responsibilities;
- public interface and intended callers;
- inputs/outputs and ownership of data/state;
- dependencies and dependents;
- lifecycle/state model when relevant;
- invariants, units, coordinate systems, timing assumptions, and error behavior when relevant;
- links to implementation entry points and focused tests;
- links to related modules and contracts;
- important extension points and known limitations.

Use repository-relative Markdown links. Prefer links to stable files/symbol descriptions over brittle absolute line-number links in persistent documents.

## Public contracts

A cross-module contract should describe only what another module needs to rely on: exported classes/functions/types or schema, API behavior, lifecycle, invariants, error semantics, compatibility requirements, and version/migration notes when relevant. For important public classes/modules, maintain an explicit interface page/section that names the exported surface and links back to the implementing module/source. Avoid copying private implementation details into the contract.

A change to a public module API, shared schema, renderer/asset boundary, persisted format, or other cross-module interface requires a documentation check in the same task. If the code owner does not own documentation paths, return a Documentation Update Request to main.

## Cross-links

Keep navigation useful in both directions when it materially helps:

- architecture index -> module page;
- module page -> related module/contract;
- contract -> implementing/consuming module docs;
- module page -> source/test entry points.

Do not create link webs for their own sake. Every link should help answer "where is this defined/implemented/consumed?"

## Current state

`PROJECT_STATE.md` is a compact overwrite-in-place snapshot, not a diary. Keep it small enough to read at session start. It should normally contain:

- current milestone and working functionality;
- last completed task/report;
- current branch/commit when useful;
- build/run/test commands that were last verified;
- architecture/contracts relevant to ongoing work;
- known problems and unfinished work;
- recommended next step.

Detailed history belongs in reports and Git, not in an ever-growing `PROJECT_STATE.md`. `PROJECT_HISTORY.md` keeps only durable milestone/decision summaries with links to authoritative reports, contracts, or revisions.

## Consistency rule

Verified code and approved contracts are evidence; documentation must not invent behavior. If code, tests, and existing docs disagree and intent is not clear, record a Documentation Mismatch and ask main rather than silently choosing one interpretation.


## Delta-driven maintenance

When code changes, start from the verified Base / Revision and CHANGE PACKET. Treat the packet as an index, not a source of truth. Read target documentation first, then diff stat/name-status and only relevant hunks; expand to interfaces/tests and focused surrounding source only when needed. Do not scan the repository broadly merely to refresh documentation.

Use the packet's `Documentation impact` to limit scope: `local`, `contract`, `architecture`, and `state/history` can be combined; `none` means no documentation update is normally required.

Read the whole affected explanation before updating it. Integrate the new behavior,
remove superseded current claims and check related claims on that page. Keep change
chronology in TASK/REPORT/HISTORY. Appending “TASK_N adds…” over an unchanged
explanation does not complete maintenance. Distinguish locally implemented,
published, retained for rollback and planned states when relevant. TASK numbers
and historical paths are legitimate provenance, not defects by themselves.

## Source-first baseline and stack

The primary reader path is architecture index → subsystem explanation → existing source and focused test. TASK/REPORT links belong in final history/provenance and cannot replace current design. Keep implementation, accepted contract, executed test evidence and historical rationale distinct; disclose mismatches rather than selecting an unsupported interpretation.

For substantial software projects maintain a concise stack/dependency inventory: language/platform/toolchain, declared versus resolved versions, source-backed reproducible build/test commands; direct and important transitive runtime/build/test dependencies, role, authoritative upstream URL, license text/SPDX basis and notices/redistribution obligations; separate third-party assets/fonts/icons. Derive from current manifests/locks/wrappers/resolved output and authoritative license sources. Unknown licenses stay UNVERIFIED/NOT_VERIFIED with follow-up; dependency graph alone proves no redistribution rights. Do not guess a project's license from package names.

Ordinary TASKs update relevant pages from verified deltas. If the first substantial milestone or later checkpoint finds missing/stale architectural coverage, propose an explicitly scoped code-docs-audit TASK for one-time audit/bootstrap/reorganize. No full repo scan at every task, no mandatory extra document/reviewer for a small delta. Mechanical links PASS does not establish source truth; independently sample important claims and 4–6 navigation questions when risk warrants.

## Execution explanation for cold readers

Apply the [cold-reader execution contract](references/cold-reader.md). In the existing 4–6 questions include 1–2 how-it-works/failure questions; file-list navigation and mechanical links alone do not pass a complex lifecycle audit. No mandatory second full audit.

At a substantial milestone check coverage of significant subsystems, data and
processes within that milestone; propose bounded code-docs-audit for material
gaps. A small delta needs only its affected explanation checked. Keep reader
comprehension separate from sampling technical claims against source/config/tests.
