# Conditional reference

Read only for an explicitly selected exact-TASK accounting experiment; never required by ordinary SESSION closure.

## Specialized opt-in TASK usage at boundaries

Only for an explicitly selected Codex TASK-accounting experiment, read docs-report's Local Codex recorded usage contract and create a task checkpoint (prefer the actual runtime turn ID). For an explicitly selected specialized TASK experiment, attempt its collector; ordinary closure leaves statistics uncollected until the user runs SESSION. Use the observed model/reasoning, project config/model_rates.json and archived tariff snapshot. If unavailable, report the concrete reason; no token estimates from text length.

## Specialized opt-in TASK accounting gate

Apply [Task Identity Gate](../../docs-report/references/task-identity.md). Preserve time/rates before root discovery; UNKNOWN does not excuse a malformed Activity table. A primary interval and substantial continuation scopes remain distinct; minor report corrections do not create a new accounting table.

## Specialized opt-in original TASK provenance

Only in an explicitly requested specialized TASK-accounting experiment, before implementation follow [the accounting protocol](../references/native-task-binding-rc1.md): preserve one immutable begin checkpoint and original native command proof with a fresh nonce or exact call ID and an absolute project path. Bind only the original TASK turn through verified native task_started/turn_context and the original typed command; a later current turn is not a historical TASK selector. Keep root, native turn, TASK attribution and observed usage separate. Missing supported runtime evidence stays UNKNOWN; do not invent telemetry.

## Specialized opt-in early native TASK binding

After the original begin and before substantial work, make one early bind/status check when native timing permits. Require `ROOT_TASK_LINKED`, verified root→turn→TASK identity and `task_scope_linked=true`; exit code 0 alone is insufficient. If the original call/output records are still flushing (`BEGIN_OUTPUT_PENDING`), allow at most one bounded bind retry after those records appear. Never repeat begin, loop retries or spawn accounting-only agents. Read the latest identity in `checkpoint.json.identity.jsonl` (or `activity.json.identity` after close) for `diagnostic_code`; compact `collection_status.json` retains legacy `reason_code`/stage and `stages.task_scope_linked` for compatibility. On final failure record `diagnostic_code` plus the legacy `reason_code` and preserve honest UNKNOWN usage while product work continues. `BEGIN_COMMAND_NOT_RECOGNIZED`, `NATIVE_MARKER_NOT_FOUND` and `TURN_NOT_VERIFIED` distinguish command parsing, marker absence and unsupported turn proof.

The current adapter supports the literal installed `agents-common` / Windows `agents-common.cmd` launcher and Python `tools/common.py usage begin` or `collect_codex_usage.py --begin`. Python accepts optional `-B` followed by optional exact `-X utf8` before the script; `py` / `py.exe` requires `-3` before those flags. A leading PowerShell `& ` and quoted Windows paths are supported. Arbitrary Python options, shell expansion and compound commands are rejected. For typed `functions.exec`, use only the canonical single `tools.exec_command` wrapper and its matching native output/frozen receipt; this supersedes older reference text that excludes all JS orchestration. Use the same authorized installed runtime; these accepted forms do not authorize interpreter search or host changes. Preserve historical checkpoints, reports and native traces unchanged.
