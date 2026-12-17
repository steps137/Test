---
name: code-development
description: "Investigate and implement assigned code changes within module ownership and contracts. Use for implementation/refactoring, not independent product QA or read-only criticism."
---

# Code development

For established boundaries start from Chair's routed module_id and Developer
Module Packet: own write paths/source entry points, named foreign public
contracts, base revision, invariants, dependency constraints and focused tests.
Ask through a Cross-module Change Request before reading foreign implementation
or expanding writes when contracts are insufficient. Return changed paths for
scope verification; a clean diff proves no foreign writes, not no foreign reads.

Use this skill for code investigation, implementation, refactoring, API changes, and tests.

## Choose the mode first

**Analysis / review / proposal only:** if the user has not explicitly asked to edit code, inspect first and keep source unchanged. Return concise findings and proposed changes, then wait for approval.

**Direct implementation:** if the user explicitly asks to implement/fix/refactor, implement the requested scope without an extra approval round, then verify it.

## Read before editing

For delegated code work, confirm the packet explicitly names task_kinds + origin,
required_skills (role REQUIRED union activated CONDITIONAL) and installed SKILL.md
paths. Read every selected skill with a tool before first code mutation and return
SKILL_READ skill/path + call/result refs (tool order if refs unavailable). Missing
or inconsistent assignment/read means STOP and ask Chair. Reuse only a verified
same-context read of an unchanged file. Installed-byte checks and acknowledgement
are not reads; late reading does not repair order, and reading alone does not prove
compliance. Chair independently checks read results/chronology before acceptance.

Before a defect fix read [unit-regression](../code-testing/references/unit-regression.md) and apply its before/after evidence contract. Before environment/dependency operations read [dependency authority](../workflow-task/references/verification-and-recovery.md#dependency-operations-and-existing-authorization); reuse concrete existing authorization.

Understand the current behavior before making changes. Read only the relevant code, interfaces, tests, and task context. Do not load the whole repository merely to become familiar with it.

Before a potentially reusable operation, follow the short
[shared-library discovery contract](../module-architecture/references/library-discovery.md):
search first, then record reuse/extend/adopt/new in the normal packet. Main developers
have the same obligation. Put new shared implementation in the project's library,
publish its contract/declaration/evidence together, and use its public API from callers.

For text reads, preserve UTF-8 explicitly. Avoid large combined reads and unnecessary re-reads.

Before editing, read [Git workflow](../workflow-task/references/git-workflow.md)
and record the actual Git base and original changes. Workers with no repository
return that state and the need for a Chair decision with their checkable delta;
they do not initialize Git. A missing helper or role name grants no Git permission.
For a new major stage satisfy the
[launch decision](../workflow-task/references/start-and-context.md#major-task-preparation-and-launch-decision)
before implementation; an assigned authorized local packet needs no repeated choice.

## Choose the capability level for delegated code work

Choose the lowest level that can complete the package reliably:

- `code-worker` — narrow implementation against an existing contract: straightforward tests, boilerplate, small local fixes, adapters, mechanical refactoring; no API/architecture/dependency decisions.
- `code-developer` — autonomous implementation inside one module, including internal algorithms, data structures, refactoring, and module-local tests; public/cross-module changes require escalation unless explicitly assigned.
- `code-senior` — difficult subsystem design/refactoring, public module contracts, migrations, and coordinated changes across several explicitly assigned modules; product-wide architecture remains with main by default.

Independent adversarial test design and code review are not automatically worker tasks; use `code-critic` when the goal is to find missing cases or defects independently.

Each module instance should start from a fresh/minimal child context: local goal + Module Contract + compact architecture + public interfaces. Do not copy the parent's accumulated history or foreign implementation into every developer context. Multiple instances of one role should have separate Module Contracts and separate local histories.

## Module Contract for large products

When the task is delegated to a scoped developer, require:

```text
Role level / module or subsystem
Goal
Owned paths (read-write)
Public/interface paths (read-only)
Architecture/context documents
Forbidden paths
Expected inputs and outputs
Interfaces/contracts that must remain compatible
Local tests allowed
Build/run operations requiring parent request
Escalation conditions
Completion criteria
```

Only `Owned paths` are writable. Foreign implementation and shared files remain read-only unless the parent expands ownership.

Read foreign modules through their public contract when possible: headers, interfaces, schemas, API docs, IDL, architecture diagrams, or focused interface tests. Do not crawl foreign implementation simply to gain general context.

If a necessary change belongs to another module, return:

```text
Cross-module Change Request
- target module/path:
- required behavior/interface change:
- reason:
- compatibility impact:
- suggested verification:
```

Do not implement it yourself unless the parent reassigns ownership.

## Build and run requests

Run local tests only when they are within the assigned scope and allowed by the Module Contract.

For global builds, integration tests, complete application runs, simulations, deployments, or other shared executions, send:

```text
Build/Run Request
- command or target:
- reason:
- prerequisites:
- expected artifact/result:
- success criterion:
```

Let the parent/integration owner execute the shared operation and return the needed result.

## Editing rules

Complete each logical change through the normative
[commit-driven cycle](../workflow-task/references/git-workflow.md#commit-driven-development):
appropriate check → diff review → local commit before the next independent step
or final handoff. Current development authorization includes scoped local commits
in an existing repository unless an applicable owner prohibition says otherwise.
Report an explicit exception/unfinished Git stage when a safe commit is blocked.
An intermediate uncommitted handoff does not discharge the integrator's duty.

- Preserve external API unless the task explicitly changes it.
- Prefer the smallest coherent change.
- Avoid unrelated cleanup and opportunistic refactoring.
- Do not edit files outside assigned scope.
- Add/update tests for changed behavior when appropriate.
- Verify the diff after editing.
- Follow project Git policy and the provider-local workflow-task references/git-workflow.md contract. Ordinary work stays in main; record justified branch exceptions, never create a branch per TASK/worker. Chair coordinates the whole preparation/commit slot; preserve foreign staged and mixed-file user changes. Attribute actual executor and committing agent, use UNKNOWN for missing IDs. Push is owner-only; no implicit init/pull/merge/history rewrite. Return exact base, commits, intermediate delta or explicit unfinished Git stage, and final status.

## Source links

Use workspace/repository-relative source references by default. In VS Code chat, a compact reference such as `src/module/file.cpp:120` is preferred when the client makes it clickable. In persistent Markdown, link to the file with a repository-relative path and mention the relevant symbol or line range in text.

Do not embed machine-specific absolute drive paths in persistent documentation or handoffs unless explicitly required.


## Code and architecture documentation

Maintain code-level documentation for source changed by the task. If the project has stricter language-specific rules (for example `code-style-web`), follow them.

When a change affects a public API, module boundary, shared schema, persisted format, asset/renderer interface, or another cross-module contract, the living architecture/contract documentation must be checked in the same task. If those documentation paths are outside the code agent's writable scope, return:

```text
Documentation Update Request
- source/module changed:
- documentation target:
- interface/behavior change:
- evidence:
- suggested update:
- blocking: yes/no
```

Do not silently broaden code ownership just to update unrelated documentation; let main route the request or assign `docs-maintainer`.


## Coordination and change packets

Prefer one self-contained delegation -> one completed handoff. Pass repository-relative paths, contracts, and revision/range instead of copying whole files into prompts. Use progressive disclosure: task/contract -> change packet -> diff stat/name-status -> relevant diff hunks -> public interfaces/tests -> focused surrounding source.

Every implementation agent that makes a substantive repository change must return a semantic CHANGE PACKET:

```text
CHANGE PACKET
- Origin task/run:
- Base / Revision:
- Changed paths:
- Interfaces:
- Behavior:
- Configuration:
- Architecture:
- Documentation impact: local | contract | architecture | state/history | none
- Verification:
- Open issues:
```

Impact classes may be combined; `none` stands alone. Omit empty fields. Do not paste large diffs or logs into the packet. `code-critic` independently checks the packet and the impact classification against the actual delta.

## Completion

Report:

```text
Findings
Evidence
Uncertainty
Artifacts
Requests
Recommended next step
```

Keep the handoff compact; do not paste full files or large diffs.

## Source documentation delta

For changed public interfaces/non-trivial behavior apply code-style and relevant language reference; update inaccurate nearby doc comments in the same TASK. CHANGE PACKET records material documentation impact and affected architecture pages. Large retrospective comment insertion is a separate scoped proposal, not implicit code delta.
