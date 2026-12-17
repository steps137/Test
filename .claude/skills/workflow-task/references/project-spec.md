# Functional project specification

SPEC describes what the product does and what has been agreed for it to do.
`docs/PROJECT_SPEC.md` is the readable entry point to a functional tree under
`docs/spec/`, with meaningful depth that may differ between branches. The owner
controls intent and structure. No fixed number of branches, field passport,
registry or requirement ID is mandatory. Use stable anchors only where useful.

The main text explains purpose, behavior, rules, important limits and examples.
Use small `(i)` links for rationale and primary sources and `[NNN_SS]` links to
existing REPORTs for checks. Place shared applicability/version and evidence at
the meaningful section; keep agent bookkeeping out of every requirement paragraph.

- `[ ]`: planned behavior.
- `[x]`: factual behavior confirmed within the stated product/version/evidence scope.
- `[?]`: presumed behavior requiring clarification, checking or owner review/acceptance.

Use `[?]` for a prepared assertion or result awaiting the owner's review or
acceptance, including when the agent's checks are already complete. Do not leave
that item `[ ]` merely because the owner has not answered. Keep unfinished work
`[ ]`. Before `[x]`, resolve any required owner decision and retain sufficient
evidence for the exact claim. Owner approval of intent does not establish runtime
behavior: agreed future behavior remains `[ ]` until the stated evidence exists.

Mark a coherent assertion; split mixed claims. Headings need no checkboxes.
Agreement with intent or a tree, code publication, tests and native behavior are
different facts. State the evidence channel and limits. An offline `[x]` may only
claim the offline behavior actually established. A branch check cannot certify
the entire tree. Missing observations stay explicit; defects do not redefine intent.

PLAN/DONE are concise operational goals and accepted results. SPEC retains both
current and planned behavior after the corresponding task leaves PLAN. Architecture
explains implementation; technical contracts define interfaces; REPORT preserves
bounded evidence and history. Link these sources without duplicating their logs.

The Chair owns freshness and documentation impact; implementers identify affected
rules, independent QA owns its evidence scope, and the owner resolves semantic
decisions. Verify on affected changes, request or a useful milestone. Inspect current
sources before updating claims; perform targeted rechecks rather than a full audit
for every local change. Preserve contradictions and ask when intent is unresolved.

Choose spec-maintenance for creation/changes, spec-recovery for an existing product,
spec-verification for conformance checking. Shared rules live here once. Keep agreed
structure, unresolved questions, version/revision, evidence gaps and the exact next
branch in existing PROJECT_CONTEXT. New sessions check freshness there. Do not create
a context file per checkbox or claim that saved context proves a native reset.

## Detect a gap and agree the work

At software-project start and after the first substantial functional milestone,
the main agent checks whether an agreed functional description exists and covers
the affected area. Judge equivalent documents by content: a different filename
does not require a duplicate; a PROJECT_SPEC.md file proves neither agreement nor
coverage. Assess user goals/scenarios, not just module/API lists. Keep the result
in existing PROJECT_CONTEXT.

For missing/materially incomplete coverage, briefly explain the consequence,
propose minimum functional branches and a useful time to work. Use spec-maintenance
for a new description, bounded spec-recovery for an existing product with scattered
requirements, and spec-verification for the selected conformance question. Reuse
existing owner authorization; otherwise agree scope/timing before dependent work.
A gap grants no authority to recover the whole product or invent approved
requirements. Continue unrelated authorized work within its bounds.

Preserve explicit owner decisions, agreed scope, supplied reason and revisit
condition in existing PROJECT_CONTEXT. Do not infer deferral/reason/approval from
silence. A saved deferral suppresses the same offer on each small TASK; return at
its condition, owner request or materially new functional scope. No separate
registry, mandatory JSON state or repeated questionnaire is needed.

For an existing product, choose one significant user area, propose its tree to the
owner and recover only the agreed branch. Leave other coverage explicitly incomplete.
Separate agreed intent, observed behavior and assumptions when code/TASK/REPORT/API
sources conflict. Code is not automatically approved intent; tree agreement does
not approve every assertion. Organize by user goals/scenarios; link architecture/API
contracts without copying their full contents.

## Integrate changed behavior

Use Documentation impact and ordinary integration/closure to check that the final
meaning of an agreed behavior change reaches its affected functional branch. TASK
keeps the assignment, REPORT the checks, SPEC current or agreed future behavior
with its evidence limits. A stale affected branch requires an authorized targeted
update or a visible unresolved question; TASK/REPORT alone do not complete it.
If SPEC is absent or explicitly deferred, retain the gap and decision rather than
claiming maintenance done. A small fix does not require full recovery or a whole-tree
audit; untouched branches stay outside the targeted check. Future intent and
unrelated offline checks never justify `[x]`.
