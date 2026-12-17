## At project / major-milestone boundaries

At software-project start and after the first substantial functional milestone,
the main agent must perform the [functional-description coverage check](project-spec.md#detect-a-gap-and-agree-the-work),
including equivalent documents, prior authorization and saved deferrals. This
check applies before any SPEC skill has been assigned; it does not authorize recovery.

When a new project or substantial stage is recognized, the main Chair may **offer once** to discuss goals, architectural options, the quality strategy, documentation and near-term roadmap with Diana. An offer is not activation: if declined or the user wants immediate work, continue normally. Diana is the main Chair consultation mode; ordinary TASK execution still uses this workflow after authorization. Preserve current `PROJECT_PLAN` decisions and owner confirmations.

At the end of a meaningful milestone, give the owner a **short quality/readiness explanation** in the existing REPORT or Chair summary: user-visible outcome, architectural/contract evidence where relevant, verification on source/tests/actual product, independent QA if any, what remains unverified and the next high-value check. Tie results to the actual revision and evidence; never imply independence or production readiness from code review, test counts or documentation alone. Do not create a recurring quality report or run expensive full regression by default.

Use for `TASK_XXX` or equivalent engineering/research work.

Before implementation identify mandatory independent checks and resolve actual
authority/tool availability through [delegation authority](delegation-authority.md).
Reuse applicable owner consent; surface a real blocker early with a concrete
decision, rather than discovering missing mandatory QA only at final PARTIAL.

1. Read the task completely and identify goal, constraints, deliverables, acceptance criteria, immutable interfaces, and authoritative inputs. At start/resume follow [Git workflow](git-workflow.md), including the no-repository decision, actual Git/worktree/branch/HEAD, staged/unstaged/untracked baseline and project policy. For a plan item read its `(i)`, parent context and current sources before work; verify saved-base freshness. Read `PROJECT_PROFILE.yaml` once and note `observability: off | summary | audit` (missing means `off`).
2. Read `PROJECT_CONTEXT.md`, select the direction and read its working memory plus `PROJECT_STATE.md` and only the contracts needed for this task. Check changes since the saved revision and handoff freshness. Confirm the goal, scope, selected directions and main-session mode before substantial preparation; use the start/readiness rules below. Follow links to older reports/evidence only when required.
3. If `observability: audit`, initialize the task's compact semantic sidecar according to `agent-observability` and emit one `task_start` event. Do not create audit work in `off`; `summary` needs no sidecar.
4. Decide whether a separate agent context actually pays for itself through specialization, parallelism, independent verification, protection from large logs/code, or expensive deep reasoning. In `audit`, record only material spawn/no-spawn decisions; do not log routine internal deliberation.
5. If delegating, send one compact task package: Goal, Scope/Ownership, Inputs/Evidence paths, revision/diff, Contract, Constraints, Acceptance/Verification, relevant AGENTS/skills paths and Expected handoff. Include original user changes, executor-owned delta and permitted Git operations; use main ordinarily, no per-TASK/worker branch. Bind resulting commits or uncommitted hashes/diff to the assigned base. Prefer paths and revision/range over copied file contents. The worker loads the critical project instructions and skills itself. For independent reviewers/testers default to `fork_turns: none` where supported; `all` needs a concrete history-dependent reason and disclosure of the effect on independence.
6. Aim for one self-contained request -> one completed handoff. Repeat a call only for a concrete failed criterion, contradiction, new input, specific finding, or a new logical stage. In `audit`, record the reason for material repeats/fallbacks.
7. Implementation/write agents finish their bounded stage with a verified semantic CHANGE PACKET for substantive repository changes: result, changed paths/revision, contract/invariant changes, executed checks and evidence, unresolved risks and Documentation impact. Include `Origin task/run` when known. Chair checks the packet and relevant diff/evidence rather than repeating the whole investigation; widen reading if the packet is inconsistent or insufficient. Use an existing handoff instead of requiring an extra file.
8. Use independent reviewers/critics when the value of a separate context is material. Reviewers verify the result and, for implementation, the CHANGE PACKET and `Documentation impact`. Re-review after fixes starts with the findings, changed revision/diff and affected invariants; broaden only for new risks, contradictions or missing evidence. Do not repeat an unchanged assignment. In `audit`, add a compact `handoff_assessment` only when a child result materially affects or fails to affect the task.
9. Main/Chairman integrates verified results, resolves conflicts, decides follow-up, and updates durable project truth. Check actual history/diff against the agreed base, ownership and parallel changes; a commit is not correctness evidence. Coordinate one preparation/commit slot and use actual agent trailers under the Git workflow contract. At exit explain committed and remaining staged/unstaged/untracked changes. Route non-`none` documentation impact to the relevant documentation scope; do not broadcast the whole repository.
10. Write one canonical task report, `REPORT_XXX_YY_topic.md` paired with TASK_XXX_YY_topic.md (main YY=00, real subtask01+; logical TASK ID unchanged; legacy paths stay valid). Integrate independent review/QA handoffs as attributed sections, not routine sibling CODE_REVIEW/QA reports. Do not create routine `REVISION_001` report chains; revise the current report for the same task or create a new TASK for substantively new work. Read docs-writing and docs-markdown for final document preparation; follow docs-report and its separate user-collected Activity statistics.
11. When a new task exists because of a material relation to earlier work (`escaped_defect`, `rework`, `regression`, `new_evidence`, `requirement_change`, etc.), preserve that relation according to `agent-observability` in `audit` mode rather than rewriting old reports.
12. Update affected `PROJECT_CONTEXT` working memory, its direction map/stopping point and cross-direction effects without regenerating unrelated directions. Update `PROJECT_STATE.md` and, for durable milestone/decision changes, `PROJECT_HISTORY.md`.
13. If `observability: audit`, emit a compact final `task_outcome` and any material human-intervention/task-lineage events not yet recorded. Do not duplicate platform execution telemetry.
14. Optionally run a read-only `docs-validator` pass when worth the coordination cost.
15. Return a concise completion summary.

Avoid repeated context gathering, duplicate main/child work, broad repository scans, large raw tool outputs, conversational ping-pong between agents, and observability activity that materially distorts the task itself.

## 5.3 orchestration and hygiene

Chair owns orchestration, acceptance and integration, not every specialist task.
Delegate meaningful scoped work to canonical roles with minimum sufficient context;
use Thinker for hard reasoning. qa-tester owns product QA, code-critic independently
challenges code, ui-tester/art-tester specialize. No code-tester/report-critic role.
Before starting a new task, Chair checks observable context warnings and whether
native platform compaction is needed for itself and each active agent separately.
With context_compaction: native (default), use the platform's built-in mechanism
when available; off disables proactive requests by this workflow, not autonomous
platform behavior. Preserve results, active constraints, decisions and open questions
in PROJECT_CONTEXT, affected direction files, STATE/HISTORY and authoritative reports before compaction. If the platform offers
no compaction control, report that limitation without claiming context was cleared.
Do not schedule compaction during task execution, invent occupancy percentages or
use an in-thread summary as proof of forgetting. No external context curator or
semantic retirement mechanism is supplied in 5.3.
Every substantive multi-agent TASK may have a separate `docs/stats/STAT_XXX_YY_topic_01.md` (legacy chains preserved) Activity report with Est.Cost $, In, k / Cached In, k / Out, k and totals; the engineering REPORT remains independent of collection. Audit mode only adds semantic sidecars.

## Start readiness and main-session mode

Before a new independent stage apply the launch decision below. Confirm readiness
in the normal opening/handoff: goal/scope, selected PROJECT_CONTEXT directions,
saved revision/freshness, session_history_state=fresh|continuing|unknown,
root_session_control=available|unavailable|unknown and usage_mode=user-session by
default. No extra checklist document is needed. Only an explicitly selected
exact-TASK experiment needs a checkpoint; a late checkpoint cannot certify earlier work.

Use only available native controls and respect the profile. Save decisions,
evidence, constraints, unresolved questions, revision and the next step in the
existing context before a handoff. Files, summaries and `context_compaction:
native` do not prove clearing. No universal token threshold or unconditional
mid-task compaction; a runtime-specific threshold needs observation and a safe boundary.

## Major TASK preparation and launch decision

Before turning an open project discussion into implementation, read
[project-start](project-start.md): placement and stack acceptance alone do not
authorize execution. Reuse an already concrete direct assignment. An onboarding
explanation is not active consultation; an explicit discussion choice activates it.

Recognize a major boundary by meaning: a new substantial standalone result,
multiple modules/new architecture, or an explicit request to prepare a TASK.
List length alone is not a threshold. A request such as “Let's prepare a pilot
editor” authorizes necessary source reads, a TASK with scope/acceptance/dependencies
and a recoverable context. It does not itself authorize product implementation,
builds or development delegation. TASK START records readiness, not launch permission.

For that preparation, show the prepared TASK and ask in the project language:
“Задача подготовлена. Рекомендую выполнить её в новом чате. Продолжим в новом чате?”
Offer the unambiguous choices **«Да, в новом чате» / «Нет, выполняй здесь»**
(translate for other project languages). Use an available interactive text choice;
otherwise ask in normal chat. Wait for the answer before dependent execution;
silence and unavailable root controls grant no permission.

- **Yes, new chat:** save the frontier, tell the owner to open a new root chat in
  this project, and provide a short fenced `text` block containing `Выполни TASK_…`
  with the actual prepared ID (translate the command when appropriate). End the
  preparation here. Do not promise a nonexistent button or launch a paid root/provider.
- **No, execute here:** execute the prepared TASK here using this answer as
  authorization; do not ask the same question again.

Reuse concrete existing authorization: “prepare and execute here”, an explicit
implementation instruction, the execution command for a prepared TASK in a new
root, already authorized continuation, and local corrections in the same stage
proceed without this repeated choice. Preparation wording does not cancel a
separate applicable implementation permission. Verify that permission from the
user instruction/record and its scope; an agent-written “continuation authorized”
in TASK/context is not evidence. Clarify material ambiguity before dependent work.
Do not turn each local fix, delegated packet or reviewer recheck into a major launch.

At this transition also recheck [commit authority](git-workflow.md#commit-driven-development)
against the current owner request. “Only prepare”, “now execute”, and “execute
without commits” have different scopes. Stage-specific historical restrictions
do not become permanent; an independently applicable owner ban remains binding.

## Operational TASK Start Gate (5.3.7)

Before TASK START read [common document metadata](common-document-metadata.md)
and preserve the initial project-pinned/runtime observation or sourced UNKNOWN.
Later environment changes must not replace that initial observation.

Before build/edit/delegation or broad investigation of a standalone-major TASK, emit a compact TASK START marker in the normal opening (no separate Markdown document): scope=standalone-major|continuation/local; session_history_state=fresh|continuing|unknown; root_session_control=available|unavailable|unknown; selected project_context paths; saved/current revision and freshness; usage_mode=user-session|explicit-task; only explicit-task additionally records usage_checkpoint=ready|unavailable with reason. Minimal safe readiness/source reads are allowed before the marker. It is a factual declaration, not proof of a reset.

Apply the major launch decision above before execution. fresh + unavailable is
ready for an authorized TASK and must not be sent to another fresh session.
unknown stays unknown; verify the frontier and disclose uncertainty. Continuing
history does not revoke existing authorization, and unavailable controls do not
create it. A late checkpoint does not certify earlier work. Preserve constraints,
decisions, revision, findings and next step at stage boundaries.
