# Bounded QA context — experimental 5.3.6

Agents are disposable; state is durable. Semantic continuity does not require conversational continuity. Significant QA begins with a compact requirement/risk -> evidence/state plan. Split coherent acceptance blocks, not mechanically one screen per agent. Keep raw XML/stdout/screenshots in evidence artifacts; handoffs contain findings, status and paths.

Use an external compact checkpoint, for example docs/reports/traces/TASK/qa_checkpoint.json: schema qa-checkpoint-1.0; task, revision/build, plan_id, completed criterion/status/evidence refs, open findings, next block, worker IDs. It is machine evidence, not another Markdown REPORT. Persist only in authorized evidence surfaces; read-only workers return checkpoint content to Chair when they cannot write it.

Same-thread recheck requires both the same bounded block and a recorded check of its pilot budget. New independent blocks use fresh scoped context/fork_turns:none where supported. Budget signals: observed model calls/current or cumulative input, completed logical blocks, revision change, verification becoming diagnosis/design, native compaction, platform warnings. Thresholds are unset by default; a pilot may supply model/runtime-specific values with experimental/shadow/enforce mode. Shadow records a trigger; enforce finishes a safe checkpoint and asks the authorized coordinator/Chair for a fresh worker. Never invent live counters or percentages; unavailable monitoring is explicitly recorded. Native compaction is a re-evaluation signal, not proof of fresh context.

Optional coordinator mode is OFF unless Chair explicitly grants allowed tester roles, blocks, max workers/concurrency and stop conditions. The existing qa-tester coordinates bounded fresh workers only where runtime permits nested spawn; it keeps revision/checklist/findings/refs, not raw histories. It cannot create recursive coordinators or edit product files. Chair-coordinated fresh testers are the supported fallback. No canonical coordinator role is introduced. Chair creates a fresh coordinator batch at a safe frontier when needed.

Record actual runtime ID/parent/role, requested fork mode, observed effective mode only if exposed, block/revision, first-call usage and lifecycle observations. completed/idle/interrupted is not slot release proof. Use available close/release on accepted owned workers, then observe success/failure; unavailable controls remain unknown. No automatic external CLI bypass. Runtime limits are discovered from evidence, never hardcoded as 3/4/7 universal slots.

Batch deterministic scenario actions, retain raw outputs, inspect summary/failure slices and use model calls for planning/branching/interpretation. Count model calls per verified criterion only with known calls and explicit coverage; no universal budget or guaranteed saving. Preserve criteria and independence even when a budget forces a handoff.

## Bounded acceptance requests and polling

Each significant QA block declares original criteria, exact revision/build, allowed
test targets, evidence channel, current frontier and a concrete stop condition.
Batch deterministic actions and their output reduction where safe. Repeating a
check or polling again requires a new observation, changed state or an explicit
pending operation; record that reason compactly. Tool errors, model usage records
and polling iterations are different counts and must not be equated.

After a fix, recheck the finding and affected adjacent criteria. A new independent
block gets a saved checkpoint and fresh bounded context where supported; a local
recheck may retain the worker with its observed context/budget limits disclosed.
Stop once the declared criteria have sufficient evidence or a concrete blocker
has a reproducible handoff. Do not remove acceptance criteria to reduce calls,
invent universal call/token limits, infer memory clearing or add a coordinator.

## Coordinator discovery and applicability

Coordinator is an optional mode of existing qa-tester, not a role or profile capability. Before diagnosing absence, check actual installed agent bytes/version/hash, whether qa-tester is selected by lock, whether its definition contains the optional mode, explicit Chair authority packet (mode=coordinator, allowed roles, blocks, max_workers/max_concurrency, stop conditions), then runtime nested-spawn support. `agents-common diagnose-project .` reports definition/lock routing without claiming authority or runtime support. Distinguish absent build, unselected role, missing activation packet, runtime blocker, and applicable-but-skipped mode; missing evidence stays unresolved. Do not activate automatically or add a qa-coordinator role. Chair-coordinated fresh testers remains valid default/fallback.
