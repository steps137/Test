## Provider-specific statistics

Follow the [user SESSION contract](../../docs-report/references/user-session.md). Save one engineering REPORT, provide the exact verified root/project/report command for the user terminal, and keep immutable STAT pages separate. Never run the collector automatically or add REPORT collection markers. Claude without an approved source reports CLAUDE_ACTIVITY_SOURCE_UNAVAILABLE.

## Documentation and context checkpoints

After the first substantial software milestone or detected documentation drift inspect architecture coverage within task scope; propose explicit code-docs-audit when baseline is missing, not repeated full scans. Ordinary changes update affected architecture and meaningful source comments in the same delta. At task closure replace superseded current PROJECT_CONTEXT, retain lasting decisions/constraints/open risks and source links under context-management's six-area contract; never prepend a new diary entry.

## Closing and the next independent TASK

Before final response verify actual revisions and the remaining staged/unstaged/
untracked delta under the [commit-driven contract](git-workflow.md#commit-driven-development).
The integrator commits completed checked changes; an intermediate worker delta,
REPORT or memory update cannot substitute for that step. Disclose each applicable
exception/unfinished Git stage with its reason and next safe action. This check
does not mark product/native acceptance or PLAN closure PASS.

The next-step recommendation does not authorize or start that stage. Before
preparing/launching it read the single
[launch decision](start-and-context.md#major-task-preparation-and-launch-decision).

After a substantial standalone TASK save its one engineering REPORT and current
PROJECT_STATE/PROJECT_CONTEXT. Keep the final answer compact; optional pending onboarding must not insert recurring service notes (see [onboarding](diana-onboarding.md#first-start-and-persistence)). The final **chat response** must contain, in order:

1. Brief result/status and a link to the existing REPORT (plus artifact/limits when needed).
2. One copy-ready provider-specific statistics command with verified real values;
   for Codex follow the [user SESSION contract](../../docs-report/references/user-session.md). If unavailable, give the concrete
   ROOT_ID_NOT_VERIFIED or CLAUDE_ACTIVITY_SOURCE_UNAVAILABLE limitation and remedy.
3. **Immediately after the command/limitation**, one line recommending a new root
   chat in this project for the named next independent TASK/step. No long explanation
   between these two items. Saving this recommendation only inside REPORT is insufficient.

The recommendation is not a blocker. Local fixes in this TASK need no new root;
authorized continuation proceeds. A statistics-only request gets the command or
limitation without another fresh-root recommendation. Do not run collection or
require the user to collect before product closure; do not insist on recollecting
an already collected snapshot. TASK accounting checkpoints/R0/R1 remain opt-in.

At the next TASK start, report session_history_state=fresh|continuing|unknown and root_session_control=available|unavailable|unknown from evidence. Checkpoint, saved files and native compaction do not prove root reset. Never claim a reset or start a nested CLI/root merely to satisfy this guidance. A fresh root reads current STATE/CONTEXT, the active TASK and only relevant reports, with material gaps stated. No extra mandatory handoff artifact is needed.

## Common metadata for new TASK/REPORT

Before final completion, read [report naming](report-naming.md) and mechanically
check every NEW canonical TASK/REPORT with scripts/report_identity.py using its
documented route. Resolve mismatched ID/topic before the final handoff; existing
historical document paths remain unchanged. No per-agent reports are introduced.

Apply [Common document metadata](common-document-metadata.md) at TASK START and report closure, including standalone audit/review documents. Preserve project-pinned versus runtime-observed versions and their sources at TASK time; unknown runtime remains UNKNOWN. Equal observations may be compact; differences and mid-TASK upgrades require both versions and phase attribution. Optional verified fingerprints never follow from VERSION alone. Lint each explicitly NEW document with `scripts/common_metadata.py --new-document PATH`; no history scan/rewrite or extra mandatory file is introduced.

Read only for an explicitly selected exact-TASK accounting experiment; never required by ordinary SESSION closure. [specialized-task-accounting.md](specialized-task-accounting.md).

## Multi-workstream plans and second SESSION snapshots (5.4.6)

Use one optional live `docs/PROJECT_PLAN.md`: stages → substages → result tasks, in order, with only material dependencies/parallelism. Follow the self-contained [live-plan contract](project-plan.md). Edit on owner instruction, preserve discussion as proposals. Before checking a TODO show its exact plan location/text and existing REPORT evidence and ask “Закрываем задачу?” (or the project-language equivalent); only owner confirmation permits `[x]` and short linked report numbers at the end of that item. TASK completion/commit never closes TODO. Separately confirm closing/moving a stage or substage to DONE; preserve refusal in context. The plan is owner-first: title/optional short date, then broad project directions and tasks; no service preamble or per-TASK stages. Default navigation is stage name + task text, no global PLAN IDs; Task numbers `1.`, `2.`, … are mandatory and restart within each stage; these are navigation, not permanent IDs. Do not add a Rules section or repeat skill procedures in the human PLAN; keep procedures in skills and working Git-base/detail in context. PLAN contains active stages only. Separately owner-confirmed stages move to docs/PROJECT_DONE.md, preserving completed items, completion date and REPORT/context links. The archive is not mandatory startup/PLAN input; read it only for needed past decisions/results. STATE points to PLAN; CONTEXT retains meaning and continuation, HISTORY milestones. Do not create distant TASKs or a context file per checkbox/worker/branch. If a user asks to refresh statistics for **the same verified root SESSION** after more work and an earlier immutable STAT exists, provide the command with `--extend-snapshot`; rechecking the earlier sealed snapshot does not require it. Do not combine cumulative `_01/_02` totals. For a new root, verify a new native ID. Avoid independent collection on every small edit. Use the project's language for prose. Use `.cache/task-NNN/<run>/` for disposable checks; preserve retained evidence and absolute links before moving any paths.

## Claude explicit SESSION source

For Claude use the provider-specific `usage session --provider claude-code` with
exact native session ID, explicit transcript and existing REPORT. Do not use a
Codex root command. The opt-in identity/completion hook (`common/docs/CLAUDE_SESSION_HOOK.md`)
can deliver metadata and preserve local completion witnesses; rebind after native
transitions, never use 'latest'. No source: name the missing transcript/identity;
never scan the Claude home or enable hooks/telemetry without opt-in. SESSION is
cumulative across TASKs; association with REPORT is not exact TASK attribution. The adapter remains
experimental until native acceptance; preserve PARTIAL, cache-read/creation
distinctions and no-overwrite. Details live in common docs/CLAUDE_SESSION_551.md.

## Functional specification

At integration, check that agreed behavior changes reach their affected functional
branches through [Integrate changed behavior](project-spec.md#integrate-changed-behavior).
Record missing/deferred coverage or unresolved updates visibly; TASK/REPORT do not
replace SPEC. Keep the check targeted to affected behavior.

For SPEC creation/maintenance, recovery or verification use the matching selected
`spec-maintenance`, `spec-recovery` or `spec-verification` skill and the shared
[SPEC contract](project-spec.md). Classify affected SPEC branches in
documentation impact; preserve intent, evidence scope and unresolved owner decisions.
For PLAN closure use `[?]` for a result presumed ready pending owner acceptance;
only owner confirmation makes `[x]`. See the [PLAN contract](project-plan.md).
