# Runtime observability — 5.3.7

## Boundaries and provenance

Keep requested/declared, configured, native_rollout and native_adapter_reported separate. Configured model/policy is not execution/effective identity. A user report is useful evidence of UX, never an automatically counted runtime event. Completion/idle/interrupt does not prove release. Lack of telemetry is NOT_OBSERVABLE, never zero approvals.

Use the same collector in full and reporting modes. It reads native `session_meta`/`turn_context` scalar policy labels; omit allowlists, paths and command bodies. Explicit effective fields remain separate from configured ones. Native event_msg task_started/task_complete and explicit compacted/context_compacted are recorded with source line refs. Compaction has adjacent usage refs when available; no causal claim or inference from input discontinuity.

## Request/declaration path

In audit mode record task_start with both session axes, and spawn_decision with returned runtime_id, parent_id, role, fork_turns_requested, block, revision and spawn_authority. Pass the audit JSONL through `--lifecycle-events` to the collector. Off/summary do not create semantic logs; an explicitly requested lifecycle experiment may use lifecycle_events.py separately. Important decisions may be batched, but preserve decision timestamps and flush at safe task/spawn/stage boundaries. No mandatory event per model/tool/read/write.

Legacy agent-lifecycle-1.0/semantic schema1 can be read as historical declarations; their unified main_session_mode is retained uninterpreted, never guessed into two axes. New agent-lifecycle-1.1/semantic schema2 task_start requires both axes. Effective fork/release claims in manually authored sidecars/participants remain unverified claims, never overwrite native facts.

```text
python lifecycle_events.py --path events.jsonl --task TASK_001 --event task_start --metadata-json '{"session_history_state":"fresh","root_session_control":"unavailable","usage_checkpoint":"ready"}'
```

Record a severe runtime incident through event=runtime_incident with a bounded reason; identify it as user/Chair reported. Do not duplicate secret commands/contents or ask for per-prompt narration. Frozen source policy/event counts cannot diagnose the Desktop cause. Batch optimization only reduces a potential amplifier.

## Explicit normalized runtime adapter

When a runtime/tool adapter supplies source-backed data, pass `--runtime-events FILE`. This envelope is a supported interchange contract, not a claim that Desktop/VS Code emit all these events. Unsupported native formats stay NOT_OBSERVABLE; do not search arbitrary tool JSON for facts. Required fields: schema=runtime-observation-1.0, task, runtime_id, stable event_id, timezone-aware timestamp, kind, evidence_ref. Source references are bounded locations; never a pasted command or private content.

Kinds: policy (field/value), fork (effective none/all/default), release_confirmed (only explicit release evidence), close_observed (not release), slot (observed value), compaction, task_started/task_complete, approval_request and telemetry_coverage. Policy fields: fork_mode, parent_id, sandbox_policy, approval_policy, permission_profile, auto_review, slot_state. Preserve native_adapter_reported basis; adapters are not provider authentication.

Approval requests require operation_class=workspace_write|process_exec|network|other and target_hash=SHA-256 of a stable sanitized target identity. Export only hash/class/ref, no target text/command. Repeated identical IDs count once; conflicting IDs are excluded with partial diagnostics. Distinct IDs for the same target/class expose repetition. A complete approval-coverage envelope must name exactly coverage_start/coverage_end of the collected interval; otherwise observed counts are lower bounds/partial. Only complete explicit coverage allows observed zero; missing events alone yield unknown.

```json
{"schema":"runtime-observation-1.0","task":"TASK_001","runtime_id":"child-id","event_id":"approval-17","timestamp":"2026-10-11T08:00:00Z","kind":"approval_request","operation_class":"workspace_write","target_hash":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa","evidence_ref":"native-log#L17"}
```

## Reporting and diagnostics

Activity1.6 preserves token/cost/Calls/First In/First Cached/turn fields and adds runtime_observations, runtime_observability and optional session_readiness. Markdown summarizes approval coverage/incidents; details remain in JSON. Native and declaration events do not change usage counts or tariff estimates. Reporting uses the identical adapters and dedup rules; Chair-only PASS refers to attributable recorded inference with existing coverage limitations.

Counter conflict diagnostics preserve cumulative/last counts, timestamps, model basis and bounded source refs (up to16 source records plus omitted count), without raw prompts. The exclusion/reconciliation arithmetic from final5.3.6 is deliberately retained pending the pilot's missing raw conflict records. Do not infer lost usage from activity.json or treat synthetic fixtures as forensic correction of that pilot.
