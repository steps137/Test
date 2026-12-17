> Codex default only: Chair issues `agents-common usage session --project ABS_PROJECT --session-id VERIFIED_ROOT --report EXISTING_REPORT_PATH`; the user can run it from any directory. Source engineering REPORT is **never changed**; separate `docs/stats/STAT_XXX_YY_topic_01.md` holds Activity (begun legacy basename chains preserved). Claude without an approved source reports CLAUDE_ACTIVITY_SOURCE_UNAVAILABLE. Explicit `--extend-snapshot` creates `_02`, `_03`... immutable cumulative outputs. No pre-TASK step is mandatory; TASK checkpoint/R0/R1 below is specialized opt-in. SESSION is not exact TASK expenditure; freeze rates at collection.

# Activity accounting 1.0

The formatter is bundled with docs-report and mirrored in agent-observability for
standalone compatibility. Keep both byte-identical. Existing --events, --row-json,
--chairman-assessment and --json-output flags remain; output contract changes in 5.3.

Rows: agent (unique instance ID), role, contribution, result, usage_complete.
Missing usage_complete means false. Set true only if the source collector certifies
coverage of the entire task interval. A certified no-call interval is a known zero;
missing records without that certification remain unknown.

Usage JSONL records: task, kind=model, provider, response_id, agent, model, rate_id,
input_tokens, cached_input_tokens, output_tokens; copied=true excludes inherited
records. Input includes cached tokens. Null means unknown. Only explicit integers
are accepted; tools are excluded. Use provider-native response identity namespaced
by provider/account as necessary. The collector must distinguish copied history
from the child's actual billed request (which can include context tokens).

Deduplicate identical source records by provider/response_id within the task.
Conflicting duplicates are unresolved and excluded, never assigned first-wins.
Unknown agent/missing identity produces unresolved partial totals. Per-agent
completeness requires the collector's coverage assertion, not a heuristic.

Rates JSON maps model to currency=USD, rate_id, source_ref, effective_date,
input_per_million, cached_input_per_million, output_per_million. The recorded
rate_id must match the explicitly selected tariff. There is no dynamic price lookup; bootstrap supplies an editable release-time tariff template.
Unknown cache split/rate/model => unknown cost, even if tokens are known. Pricing
supports these three billed categories only; normalize provider usage correctly
and mark unsupported billing incomplete. Do not fabricate provider usage from
transcript size. Est.Cost $ is an estimate, not an invoice or quality score.

Example: python scripts/agent_activity.py --task TASK_1 --row-json
'{"agent":"qa-1","role":"qa-tester","result":"PASS"}' --usage usage.jsonl
--rates rates.json --json-output activity.json

## 1.1 additions

Model and Reasoning retain their actual metadata provenance; configured/requested settings are an explicit estimate basis, not proof of execution identity. Never guess missing values from today's defaults. Multiple observed values are listed; missing values stay unknown. Recorded counters from local Codex have identity_basis=runtime_snapshot and snapshot_id=SHA256(thread ID + cumulative snapshot); response_id is reserved for real provider IDs. These sources are runtime accounting, not certified billing. Dedup keys include identity basis.

Tariffs are loaded from config/model_rates.json with source/date/rate_id. Prices are USD per million tokens; input includes cache. Long-context multipliers apply to each full request exceeding above_input_tokens, not aggregated TASK input. Save rates_snapshot.json plus SHA-256. Selected prices are an explicit API-equivalent estimate. User tariff edits must preserve historical snapshots.

## Economical routine completion

For routine tasks, run the collector once at the reporting boundary, read its compact activity.md/status, merge verified contribution/result, and write one concise REPORT. Do not load raw rollouts into model context, create per-task accounting scripts, independently recompute tariff arithmetic, or spawn agents solely to validate a generated table. Additional accounting investigation is appropriate only for changes to accounting itself, an explicit audit request, or a concrete inconsistency that prevents the required result. With a normal PARTIAL/BLOCKED status, preserve known values and one concise reason; finish the product task without investigating historical sessions.

Use Est.Cost $ rounded to USD cents (positive values below one cent: <$0.01); show In, k / Cached In, k / Out, k in thousands with one decimal and apostrophe grouping (3'236.3). Unknown remains —; preserve partial. JSON retains exact counts and unrounded costs; sum before display rounding.

One live snapshot ends routine collection: record its timestamp and that later REPORT/final-response work is excluded. Do not recollect repeatedly to include the cost of documenting the previous snapshot. For small tasks keep the report to result, verification, activity table and short recovery/limitations as applicable. Link standard accounting methodology rather than repeating it. No routine hashes of unrelated files or extra validation artifacts unless they serve acceptance criteria or a specific preservation risk.

Do not scan ignored traces to reconstruct product context. Bootstrap/migration add /docs/reports/traces/ to project .gitignore without replacing user entries. Already tracked files require a separate deliberate index update; migration does not run git rm or delete local evidence.

## 1.2: cache and readable participants

Rows/total add cached_in: exact count in value with partial flag, rendered as Cached In, k. It is a subset of In; never add it again. Unknown remains —; partial is per field. High cached share is not a quality score for context. Rendering old 1.1 JSON keeps cache unknown. Merge may recompute cache from source usage while preserving old-source uncertainty. Input/cache/out validation and cost rules are unchanged.

Optional row fields canonical_role and instance_name define the human label. Runtime agent ID remains the key for dedup/merge/attribution; actual model/reasoning never come from a label or TOML default. A known role without a name gets a short ID; collisions get distinguishing IDs. Full identities stay in JSON and the compact legend. Root Chair displays Председатель; local project roles are allowed.

Use existing verified participant handoffs or pass --participants FILE to agent_activity.py, collect_codex_usage.py or merge_codex_usage.py. This optional file is compact display metadata, not an observability/audit requirement. It can live beside the ignored task trace outputs. Write it from observed spawn IDs plus explicit role/name assignment; do not ask workers to reconstruct IDs, invent names for historical runs, or scan rollouts for plot context.

```json
{"task":"TASK_001","agents":{"ACTUAL_RUNTIME_INSTANCE_ID":{"canonical_role":"code-senior","instance_name":"Фейнман","contribution":"parser","result":"accepted"}}}
```

Only canonical_role, instance_name, contribution, result are allowed. The task must match and IDs must exist in the collected scope; unknown IDs fail rather than relabeling another worker. For separately collected roots use a source-specific map or apply the combined map to merge. Configured TOML role is asserted via explicit task metadata, not inferred from a worker's description. Collector also retains an available runtime agent_nickname; absent metadata uses an honest fallback.

## 5.3.4 weekly allowance observations

The display label is Est.Cost $; structured `cost` fields and archived reports remain compatible. `activity-summary-1.3` adds `weekly_allowance` without replacing recorded token accounting. Exact decimals and unrounded dollars remain in JSON.

Prefer already recorded `event_msg` / `token_count.payload.rate_limits`. If the host exposes an existing authenticated app-server connection, an explicit `account/rateLimits/read` response or `account/rateLimits/updated` notification can be supplied without launching a model, reading credentials, signing in, resetting sessions or polling. Do not claim VS Code/Desktop support unless those fields are actually observed. The collector does not create an app-server connection. API-key usage without subscription allowance is not applicable; missing data is unknown.

Normalize `rateLimits` / `rateLimitsByLimitId`, usedPercent, windowDurationMins, resetsAt and limitId, including recorded snake_case equivalents. Identify the weekly window by 10080 minutes, not its primary/secondary name. Multiple buckets are separate; use `--limit-bucket` rather than summing. Supply a non-secret stable local `--limit-account-key` only when the account identity is established. Missing account, plan, bucket or reset prevents a certified pair.

At TASK start use --begin (or an actual runtime --turn-id); retain start snapshots in checkpoint.json. At end use the same checkpoint. A recorded observation must be within 120 seconds at or before the corresponding boundary; this tolerance and observation timestamps are visible limitations, not proof of exact interval consumption. Historical starts cannot be replaced by today's current allowance. Reused checkpoints never move task start. An explicit snapshot file envelope is:

```json
{"observed_at":"2026-10-07T12:00:00Z","source":"account/rateLimits/read","account_key":"local-account-A","precision_step":null,"payload":{"rateLimits":{"limitId":"codex","planType":"pro","secondary":{"usedPercent":12.25,"windowDurationMins":10080,"resetsAt":1792000000}}}}
```

Supply `--limit-start-json` at begin and `--limit-end-json` at end if needed. Source precision_step is the known observation increment in percent; null means unknown. Do not infer it from an integer reading. Preserve fractional readings.

The table shows Scope, Remaining at start, Remaining at end, Usage %, Est.Cost $, % / $. Remaining 88% → 85% means usage 3% of the full weekly allowance, not 3/88. Certified pairing requires the same account, plan, bucket and reset/window; observed arithmetic permits an unknown account with an explicit continuity caveat, as specified below. Reset, counter decrease, malformed data, absent start or ambiguous bucket means unknown. Equal readings mean no discernible change, not certified zero. Never add overlapping TASK deltas or infer a project's share from session paths or tokens.

Divide observed usage by complete, positive, unrounded TASK dollars. Unknown/partial cost or zero denominator produces no ratio. Mixed or unknown workloads may show a ratio but label NOT FOR CALIBRATION. Only a deliberately verified isolated experiment (`--limit-load-scope verified_isolated`) is a calibration candidate; this option records supplied evidence, not an automatic isolation check. No universal conversion or claimed stable relationship: models, reasoning, cache, speed, plan and tariff basis may change it. New merged sources do not add account percentages; retain individual observations in source artifacts, or collect one matched boundary pair for the combined scope.

Use release template → project-owned config/model_rates.json → immutable TASK rates_snapshot.json. Migration does not replace user rates. Missing exact model IDs retain token counts with unknown/partial cost and a concise diagnostic. A rerun with different rates is rejected in the same output directory; explicit repricing uses a new directory. Long-context thresholds apply per recorded full request input including cached tokens, not TASK aggregates. Pricing provenance was checked on 2026-10-07; API-equivalent estimate excludes separately unobserved charges and is not subscription billing.

Sources: https://developers.openai.com/codex/app-server/ and each model's source_ref in config/model_rates.json. Real Windows VS Code/Desktop integration remains a local test; synthetic fixtures validate parsing and arithmetic only.

Ratio display is approximate and rounded according to the known source increment divided by unrounded cost; exact ratio remains in JSON. Unknown increment does not certify calibration even with isolated load. Begin freezes rates_snapshot.json; ordinary reruns use it.

## 5.3.5 ownership, coverage and observed weekly arithmetic

The collector recognizes a coherent inherited prefix from an ancestor before child creation even when timestamps were rewritten. It excludes copied records and retains the inherited cumulative baseline for subsequent delta checks. Without stable provider request identity, two distinct cumulative snapshots support prefix recognition; one match remains ambiguous and marks coverage incomplete. Similar counts, a foreign model, or a spawn-time burst alone do not prove replay. Preserve diagnostics/provenance and raw traces. Runtime usage records are not certified API-call counts or provider billing. Recompute historical summaries from original sources and their frozen tariff in a separate output directory; do not sum overlapping snapshots.

`model_basis` is `execution_reported` for event payload/info model, `configured` for turn_context, otherwise `unknown`. Configured/requested identity may support a clearly labelled API-equivalent estimate; it does not prove execution model. Reasoning from turn_context is likewise configured. Missing identities/tariffs/cache stay unknown or partial. `cost_coverage` exposes priced/unpriced assigned records, known tokens in each group, model basis, unresolved identity and cached-input cost share of the known priced subtotal. It is not completeness of provider billing.

activity-summary-1.4 adds `observed_usage_percent` and `observed_percent_per_dollar`, separate from `usage_percent`, `percent_per_dollar`, `account_continuity_confirmed` and calibration eligibility. Compatible plan/bucket/window/reset observations with a missing account key can yield approximate arithmetic. Known account changes, reset/window mismatch, invalid/reversed observations or counter decrease prohibit pairing. Equal readings do not establish zero usage. Unknown account/precision or mixed workload prohibits calibration, but does not prohibit arithmetic division by a full positive unrounded cost. Missing/partial/zero cost yields no ratio. The table renders observed arithmetic with an explicit unconfirmed-continuity note; it never claims project attribution. Example: remaining90→87%, complete cost9.84 yields observed3% and approximately0.30%/$, while confirmed usage remains null for an unknown account.

Checkpoint before substantive preparation; close with one deterministic collector run, the generated table and a short Chair assessment. Read raw traces with an LLM only for a concrete unresolved defect. Indexed collection reads session metadata first and fully parses the selected root/descendants/ancestors. Malformed or missing metadata limits coverage. Native host availability and economy require local evidence; synthetic tests do not certify Windows integrations.

## 5.3.6 experimental: starts, lifecycle and reporting

Activity1.5 preserves existing values and adds model_call_count, first_input_tokens and first_cached_input_tokens as value/partial objects. Calls counts attributable recorded usage/response records, not tool calls or certified provider requests. First metrics refer to the first observed instance call in scope; partial unless creation/turn-start coverage is established. Per-task-turn first_input_tokens/first_cached_input_tokens/first_output_tokens/timestamp live in turn_start_usage. Missing boundaries do not invent turns. First cache share does not establish clean context, inheritance or effective fork.

The collector supports explicit response.completed, event_msg/model_response, response_item/response and raw_response_event/response.completed adapters with response.id and usage. It never mines arbitrary nested tool JSON. Stable response IDs reconcile linked token_count records without adding them twice. A response-only gap may replace a cumulative gap only when its source-backed sums equal the exact cumulative delta; anonymous overlap remains unresolved. Unknown formats/cache, conflicting IDs/counts/model identity and broken baselines remain partial with diagnostics. recording_status is recorded/partial/reconciled/unresolved; source traces are never changed. Real TASK_008 native layout must still be checked in the pilot.

For missing native spawn arguments record compact explicit events with lifecycle_events.py --path PATH --task TASK --event spawn --metadata-json JSON. Metadata may include runtime_id, parent_id, role, requested fork mode, block/revision and evidence_ref. Use --lifecycle-events PATH with collector. Requested is never inferred effective; parent conflicts are rejected. Completed/interrupt/close_requested is not release proof; manual close_observed claims are historical/unverified; new close/release proof uses the runtime adapter. No private prompts/raw tool arguments are logged. This pilot sidecar is separate from optional semantic audit and may be explicitly enabled even with observability off.

Specialized opt-in TASK measurement: TASK_BEGIN -> PRODUCT_WORK_END/REPORTING_BEGIN -> REPORT_WRITTEN/REPORTING_END -> final tail. Use one R0 full snapshot at product end and one R1 full snapshot after writing REPORT, in distinct directories, preserving the original frozen tariff and task start. Run collect_codex_usage.py --mode reporting --from R0/activity.json --to R1/activity.json --task TASK --project PATH --codex-home PATH --output-dir REPORTING_DIR. Reporting uses the same canonical collector/attribution/rates and (R0 boundary, R1 boundary]; no arithmetic on rounded displayed values or double cumulative sums. Output directory must not overwrite either snapshot directory. Markdown has only Chair/reporting and Total/reporting; JSON retains per-agent detail, other-agent usage, elapsed and shares. Complete positive-denominator shares only; unknown cost stays unknown. Chair-only PASS describes observed attributable inference, not provider completeness.

Reporting is partial-tail in a live run: the current response/final answer may not yet be in native records. Preserve that limitation; post-hoc external observation can close it in the pilot. Do not rewrite/recollect recursively. Tools doing arithmetic have no intrinsic model inference, but Chair responses before/after commands count. Additional raw-trace investigations are explicit exceptional work, not routine closure. No universal reporting percentage budget is imposed.

## Stabilization 5.3.7

Use [runtime-observability.md](runtime-observability.md) for Activity1.6 provenance, lifecycle1.1/session axes, bounded permission/compaction adapters and unresolved root-conflict scope. Preserve existing R0/R1, tariffs, partial-tail and reporting dedup semantics.

## 5.3.9 accounting gate

Apply [task-identity.md](task-identity.md). Preserve time/rates before root discovery; UNKNOWN does not excuse a malformed Activity table. A primary interval and substantial continuation scopes remain distinct; minor report corrections do not create a new accounting table.

## 5.4.3: bounded large records and proven participation roster

The native proof adapter fully decodes each JSONL record. Its fixed upper budgets
are 16 MiB per trace record and 16 MiB total selected root trace, 65,536 records;
metadata remains 256 KiB per record / 32 MiB total. Limits may be lowered but not
raised above these ceilings. This admits a supported large message before or after
begin without discarding content. Records above the previous 256 KiB threshold
must have a supported typed native family/subtype. Unknown large formats,
malformed JSON, duplicate begin/marker identities and exhausted budgets remain
fail-closed. No repeated cap-growth or automatic retries are performed. The usage
inventory separately allows 16 MiB per record / 64 MiB total across selected
lineage records. Bounded decoding can use several times the encoded byte size in
memory; this is a finite offline parser budget, not a streaming skip mechanism.
Identity diagnostics retain error class, stage, fixed limits and hashed line refs.
An early `NATIVE_MARKER_NOT_FOUND` does not establish the cause of a later
`INCOMPLETE_TURN_COVERAGE` / `TRACE_RECORD_CAP`.

The existing optional `--participants FILE` accepts a `roster` list in the direct
formatter and Codex collector, alongside the compatible `agents` metadata map:

```json
{"task":"TASK_001","roster":[{"participation_id":"chair-handoff","canonical_role":"Chair","instance_name":"Observed name","contribution":"integration","result":"accepted","evidence_ref":"REPORT.md#attributed-handoffs"},{"participation_id":"review-handoff","canonical_role":"reviewer","evidence_ref":"REPORT.md#review","native_agent_id":"EXPLICIT_OBSERVED_NATIVE_ID"}]}
```

Supply entries only from attributed TASK handoffs; `evidence_ref` points to that
existing evidence. The formatter validates the supplied declaration; it does not
independently prove the content of a handoff. `participation_id` is an explicit
report-local participation key, never a generated native session ID. Missing
native identities need not be reconstructed. Each entry requires a unique key,
nonempty evidence reference and role; optional fields are name, contribution,
result and explicit `native_agent_id`. Metrics, model, reasoning and rates are
forbidden. Duplicate keys/native mappings and identity collisions fail closed.
Only an explicit exact native ID joins a collected row; equal names never join
rows or assign costs. Handoff-only rows carry `identity_basis=recorded_handoff`
and `participation_provenance.class=attributed_handoff`, show all metrics/model/
reasoning as `—`, and keep total/coverage partial. Native usage records are not
modified. With no roster, absent participants remain unknown. Known Chair plus
workers belong in the existing main 12-column table even when collector rows
are empty; do not replace them with a generic participants UNKNOWN sentence.
Zero priced records or unknown TASK linkage cannot certify `scope_complete`.

At close with another output directory, supply the **original** checkpoint:

```sh
agents-common usage close --project . --task TASK_001 --checkpoint docs/reports/traces/TASK_001/checkpoint.json --output-dir docs/reports/traces/TASK_001/R1
```

Do not create begin again. R0 and R1 are cumulative snapshots of the same TASK;
reporting is the source-proven delta using `usage report --from R0/activity.json
--to R1/activity.json --output-dir reporting`, never their sum. Reporting remains
partial-tail. The supplied TASK_038 canary is historical field evidence of a
successful binding, not a fixture for recounting other TASKs.

Immediately after the table, preserve the formatter's compact **Activity
diagnostics** for incomplete/unknown/failed accounting or coverage warnings.
It reports accounting status/window, stage/reason/diagnostic, root/turn/TASK
flags, observed versus attributed usage, scan/coverage flags, any observed
error/limit and existing local evidence filenames, with one safe next action.
Missing fields are UNKNOWN. CLI `PERMISSION_DENIED` is independent of native
attribution; no ACL/root-cause inference follows. Keep product TASK status
independent. Clean `COMPLETE_RECORDED` with complete scope and no warnings needs
no diagnostic block. Do not paste native records, private paths or exception
message dumps into reports, or rerun bind/close to improve the presentation.
