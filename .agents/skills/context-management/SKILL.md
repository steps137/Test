---
name: context-management
description: "Maintain or recover project/direction working memory and verified stopping points. Use for context handoff or explicit history audits; not an evolving research STUDY or TASK accounting checkpoint."
---

Apply the shared [provider boundary](../workflow-task/references/provider-boundary.md); only enabled provider-native evidence can establish delivery or usage.

# Project context management

Use this skill to keep long-running projects recoverable without turning the main context into an ever-growing transcript.

## Information hierarchy

Use the durable compression chain:

```text
raw evidence / source / logs
    -> focused artifacts and task report
    -> PROJECT_HISTORY milestone entry
    -> PROJECT_STATE current truth
```

Do not push raw evidence upward when a verified compact artifact is sufficient. Every higher layer should link back to the lower layer that supports it.

## Agent working memory

PROJECT_STATE and PROJECT_HISTORY remain human-facing current state and milestone history. They do not replace agent working memory.

Read `docs/context/PROJECT_CONTEXT.md` at a new task or fresh session. It records common constraints, decisions, the direction map and instructions selecting `PROJECT_CONTEXT_<DIRECTION>.md`. Initially use two levels only. User or Chair may establish a direction when it has a substantial distinct problem, decisions/open questions and expected return. Do not create a context file per TASK, worker or Git branch. Map each direction's purpose, path, status, last verified revision and stopping point.

For each active direction retain enough detail to resume: problem and acceptance; assumptions, symbols and special terms; current design and rationale; alternatives, unsuccessful attempts and conditions for reconsideration; verified results with evidence; unresolved hypotheses/contradictions; stopping point and next step; required paths, revisions, data, commands and environment. Preserve user preferences not yet codified. Distinguish confirmed, decided and hypothesized; explain the facts as well as linking their sources. Do not enforce a tiny token cap that destroys recoverability.

After each TASK update affected working memory in place, remove superseded claims and retain useful early decisions. Do not regenerate every direction or append a chronological diary. Before a direction switch save its frontier; carry only relevant cross-direction effects. Before resumption read the selected plan item’s `(i)`, applicable parent-substage context and current linked materials; check code/data/contracts and Git HEAD/status/diff against the saved base. Record no-Git/detached/non-main explicitly, never infer availability or switch/init automatically. Clarify material missing meaning in chat. Source links and file presence are not proof of reading. A context file is a handoff, not proof of a platform context reset. Apply the readiness/launch reference below for a new standalone direction; never launch a CLI to bypass thread capacity.

## Readiness before a large standalone TASK

Before preparing or launching a new large TASK read the single
[start/launch contract](../workflow-task/references/start-and-context.md#major-task-preparation-and-launch-decision).
It defines the owner choice, existing-authorization exceptions and readiness
fields. Preserve the recoverable frontier here; neither context writing nor
unavailable root controls grant launch permission or prove clearing. Before
resumption apply [Git workflow](../workflow-task/references/git-workflow.md),
including the Chair decision for a connected project without a repository.

## Explicit context-audit mode

On an explicit audit request, old-project context recovery or missing/stale/conflicting memory, read [references/context-audit.md](references/context-audit.md). Do not run a full historical audit automatically after every TASK or hide it inside a technical migration.

## PROJECT_STATE.md

`docs/context/PROJECT_STATE.md` is the compact current truth. It is overwritten in place and should remain small enough to read at session start. Keep only:

- current goal / milestone;
- current working functionality and active branch/revision when useful;
- important active contracts and constraints;
- unresolved blockers and known risks;
- last verified build/run/test commands when useful;
- next recommended step;
- links to the few documents needed to resume work.

Do not turn STATE into a diary.

## PROJECT_HISTORY.md

`docs/context/PROJECT_HISTORY.md` is durable milestone history, not a duplicate report archive. Add concise entries for decisions or results that future work must remember:

- date / task or milestone;
- what changed or was established;
- why it matters;
- links to the authoritative report/contract/commit;
- superseded decision when applicable.

Detailed evidence remains in task reports, Git, datasets, and artifacts.

## Change propagation

When implementation changes durable project truth, use the verified CHANGE PACKET and its `Documentation impact` classification. Update only the affected layer:

- `local` -> local docs only;
- `contract` -> public contract/interface docs;
- `architecture` -> architecture/module maps/contracts;
- `state/history` -> PROJECT_STATE and, for durable milestones/decisions, PROJECT_HISTORY.

A change may have several impact classes. `none` means no context/doc update is needed.

## Provenance and confidence

Never replace a verified statement with an untraceable summary. Persistent claims should link to a report, test, code revision, experiment artifact, or other evidence when that link materially helps recovery. If evidence is ambiguous, preserve the uncertainty instead of compressing it away.

## Current-context freshness contract

Keep six semantic areas in PROJECT_CONTEXT: purpose/architecture; ONE current stage dated with verified baseline/result versus unverified work; durable decisions/constraints and sources; development environment with dated verified routes; open issues and next safe step; minimal source/direction navigation. Small projects may combine sections. STATE is concise current truth, HISTORY milestones, REPORT evidence, architecture current code; do not duplicate their logs/tables.

After each TASK compare affected current source/contracts/STATE, REPLACE superseded current state rather than prepending another TASK diary. Retain durable safety/data/API/user constraints, rationale and open risks with evidence. Move only needed stopping points into context; keep detailed counters/revisions/QA history in REPORT/HISTORY. Recheck stale claims like no Git or missing search against actual sources; absent sources mean UNVERIFIED/needs reconciliation and exact needed input, never guessed truth. Prior successful environment routes are historical until freshly verified.

Directions exist only for actual persistent branches; keep activation pointers in root, not one context per TASK. Validate 4–6 handoff/navigation questions without old REPORT history: current state, prohibitions, architecture, open blocker, next safe step. Never substitute a historical sample for current project sources. Measure accuracy/omissions/read needs if comparing contexts; token economy remains a hypothesis.

Read when switching independent stages, assigning reviewers or assessing native context controls. Saved files never prove a context reset. [native-context.md](references/native-context.md).

## Long-term plan index (5.4.6)

Keep one owner-facing optional `docs/PROJECT_PLAN.md`: broad durable stages and result tasks, useful substages only. Start with the work, omit service preambles/Rules sections, keep procedures in skills and working detail in context, and address tasks by stage/text; no global PLAN IDs; mandatory task numbers 1., 2., … restart per stage. Keep STATE navigation concise. PLAN records goals/progress; CONTEXT explains the goal, essential original request, agreed decisions/constraints, open questions, completion conditions, current frontier and real TASK/REPORT. Distinguish facts/decisions/proposals and update affected sections during discussion/work. Reuse stable direction/parent context with compact `(i)` links to existing relative paths/sections, not a file per checkbox/TASK/agent/branch. Preserve an owner refusal to close/move an all-checked stage: it remains open for new work. Owner confirmation alone checks TODO; separately confirm movement to docs/PROJECT_DONE.md, retaining completion date/items/REPORT/context links. PLAN contains active stages only, no DONE section; completed tasks stay until their stage closes. STATE/CONTEXT link the archive; read it only for needed past decisions/results, never as mandatory startup input. See the provider-local workflow-task references/project-plan.md and references/git-workflow.md; preserve original kickoffs in docs/planning/. Use the project language.
