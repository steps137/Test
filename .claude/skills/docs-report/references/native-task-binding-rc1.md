# agents-common 5.3.11 RC2 — TASK binding

This contract describes the RC2 repair over RC1. Source fixtures and unit tests do not establish live acceptance; consult the distribution's separate native canary and two-TASK evidence for the observed result. Global installation is a separate user acceptance action.

## Root, turn, TASK and usage

Begin freezes original TASK, UTC start and project tariff before discovery. CODEX_THREAD_ID/CODEX_SESSION_ID, optional CODEX_TURN_ID and explicit IDs are candidates, not authentication. Conflicts/invalid IDs fail closed. Exact suffix/native metadata lookup verifies actual session_meta.id/session_id and root status; no child promotion, CWD/time/latest-session or prompt-text inference. Foreign metadata omission is separate from targeted root proof. Without a usable ID, bounded legacy exact native TASK discovery remains conservative.

A native turn needs task_started and matching turn_context. Turn verification alone does not establish TASK/project association. New numerical attribution requires the original typed native tool call with exact TASK and one matching **absolute --project**, plus a unique literal --begin-marker or original --native-call-id. Generate an unpredictable marker before issuing the original command; never reuse it. The existing direct adapter accepts response_item/function_call exec_command/functions.exec_command with JSON arguments.cmd containing one begin command: agents-common usage begin, Python common.py usage begin or collect_codex_usage.py --begin. Python paths can use a single leading PowerShell invocation operator. Shell pipelines and compound commands remain unsupported.

The observed functions.exec adapter requires a native response_item/custom_tool_call named exec and a unique later response_item/custom_tool_call_output with the same call_id. Input must exactly equal native_binding.controlled_exec(options), using compact JSON options and this single-command JavaScript grammar:

```javascript
const result = await tools.exec_command({"cmd":"<one supported begin command>"}); text(result);
```

Do not add comments, declarations, other calls, conditional execution or output substitutions. The live native serializer appends a terminal line feed; the parser permits exactly one optional terminal LF or CRLF after the canonical source, with no other whitespace normalization. It accepts only the documented exec_command option keys and does not evaluate arbitrary JavaScript. Both call and output must carry internal_chat_message_metadata_passthrough.turn_id matching the active native turn and matching turn_context. Any additional supplied turn attribution must agree.

Begin freezes a fresh 256-bit random nonce in checkpoint.json.binding.json under begin_receipt. That receipt contains version=1, nonce, checkpoint_sha256, start, task, marker and project_sha256. The checkpoint hash covers the original file bytes; start is its frozen UTC boundary, and the project hash covers the resolved project path string encoded as UTF-8. Begin emits one line with prefix ACCOUNTING_BEGIN_RECEIPT followed by the receipt encoded as compact JSON with sorted keys. The matched native output must contain exactly one structured exec result with integer exit_code=0 and exactly one matching receipt line in its output string. The native call and output timestamps must bracket start; this corroborates execution of the original begin and rejects later re-emission, without selecting a turn by time. A nonce stored only in a file, JavaScript mentioning begin, an echoed receipt, an unmatched output or a failed command proves nothing. Duplicate calls, markers, outputs, conflicting turns and replay under another checkpoint fail closed.

If trace has not flushed, ROOT_VERIFIED / TURN_PENDING is valid. bind/close rechecks original request and appends proof bound to checkpoint SHA/TASK/start/tariff. No resetting begin, no diagnostic/current turn substitution for history. One root+verifiedturn is assigned to one immutable checkpoint; project-private atomic claims prevent marker/call aliases. Original command project target prevents cross-project replay. Claims do not modify native source/global install. Protect and retain original checkpoint/receipt/identity/weekly sidecars; full native IDs live only in local machine evidence, mode0600 where supported, not a Windows ACL guarantee.

## CLI

```text
<authorized-python> <absolute-RC-common>/tools/common.py usage begin --project <absolute-test-project> --task TASK_A --begin-marker <unique-literal-token>
<authorized-python> <absolute-RC-common>/tools/common.py usage bind --project <absolute-test-project> --task TASK_A
<authorized-python> <absolute-RC-common>/tools/common.py usage close --project <absolute-test-project> --task TASK_A
<authorized-python> <absolute-RC-common>/tools/common.py usage report --project <absolute-test-project> --task TASK_A --from <R0/activity.json> --to <R1/activity.json> --output-dir <separate-report-directory>
```

Use the same installed package/interpreter; no automatic elevation, interpreter search or sandbox/security changes. Permission denial provides the exact narrow operation request. If Python itself cannot start, Python code cannot diagnose it. Begin/bind may return0 while evidence is pending; inspect stage_code/TASK linkage, not exit alone. Unsupported/UNKNOWN is not zero cost.

Legacy --session-id/--turn-id/--checkpoint syntax remains supported. A legacy direct turn or old checkpoint identity alone cannot relabel historical TASK: numeric legacy scope requires exact native TASK source or original new binding. Accepted old files are untouched. One proven turn is supported; declared unproven extras remain partial rather than including neighbors. Two tasks in one root require distinct proven turns and disjoint native records; this repair does not synthesize user turns.

Child linkage accepts explicit parent/parent-turn session_meta fields or the observed typed chain: a unique parent spawn_agent call_id matched to event_msg/sub_agent_activity with kind=started, the same event_id and the child's agent_thread_id, within the original proven parent turn. Child metadata must independently name that parent. A child created before the checkpoint does not acquire this new scope merely by continuing during it. Copied instructions JSON never proves lineage.

The observed token_usage_record adapter validates thread_id against session_meta.id, session_id against session_meta.session_id, turn_id against the child's own turn_context.turn_id and root_turn_id against turn_context.root_turn_id. A root context's supplied root_turn_id must equal its own proven turn; root contexts without that field use their own turn ID. Supplied envelope identities and turn_attribution fields must also agree, including on task_started and turn_context evidence. Attribution additionally checks the original root turn and child spawn linkage. Per-response usage and response_id remain source-backed. When this typed channel exists in a thread, token_count is corroboration only and all legacy response-usage envelopes are excluded: duplicate channels are not summed, and invalid typed identity cannot fall back to anonymous counters or legacy response envelopes. Legacy threads retain their previous counter/response adapters. Model and effort from turn_context are configured provenance; they do not become execution-reported identity. Cache remains part of input, and the frozen price is an API-equivalent estimate rather than subscription billing.

R0 and R1 are separate real snapshots of the same original checkpoint. Pending R0 can refine through a proven original binding at R1, without changing its bytes/start/rates. Reporting counts only R0.end→R1.end in the original proven turn. Mismatched TASK/root/turn/clock/rates or sealed output reject/UNKNOWN, never root-wide fallback. Preserve the12column Activity format+Total; known handoff rows without native attribution stay UNKNOWN.

## 5.4.2 bounded receipt diagnostics

`reason_code` keeps the compatible `BEGIN_RECEIPT_MISMATCH` category;
`diagnostic_code` in identity and collection_status.json distinguishes
`RECEIPT_OUTPUT_MISSING`, `RECEIPT_OUTPUT_UNPARSEABLE`,
`RECEIPT_OUTPUT_AMBIGUOUS`, `EXEC_NONZERO`, `RECEIPT_LINE_MISSING`,
`RECEIPT_LINE_DUPLICATE`, `RECEIPT_LINE_UNPARSEABLE`,
`RECEIPT_VALUE_MISMATCH` and `RECEIPT_SERIALIZATION_MISMATCH`.
Missing matched native output keeps `BEGIN_OUTPUT_PENDING` and adds
`RECEIPT_OUTPUT_MISSING`; missing frozen expected receipt is
`EXPECTED_RECEIPT_MISSING`. Conflicting call/output turn attribution remains
`TURN_AMBIGUOUS` / `TURN_NOT_VERIFIED`; timestamp replay remains
`BEGIN_RECEIPT_REPLAY`. These codes contain no native stdout.

Only the existing documented list of input_text blocks containing one structured
exec result is accepted. Receipt JSON must still equal the exact compact,
sorted-key serialization emitted by begin. Equivalent JSON serialized differently
is diagnosed and rejected; nested JSON, arbitrary output strings, text blocks,
PowerShell output wrappers and arbitrary JavaScript are not newly supported.
Python `-B -X utf8` support and optional single terminal LF/CRLF in the documented
controlled JS wrapper are retained.

Use the existing one early bind/status check, and at most one bounded bind retry
on the original checkpoint when output may not yet have flushed. Do not repeat
begin or manufacture a receipt. Inspect diagnostic_code and TASK linkage even
when bind exits zero. UNKNOWN participants and tokens/cost/calls remain unknown;
display participant aliases do not establish attribution or absence of children.

A historical mismatch without raw native call/output records cannot establish a cause or retroactive TASK attribution. Fixtures verify diagnostics, not historical/native acceptance.

For the 5.4.3 fixed large-record budgets, provenance-separated roster, and compact incomplete-accounting diagnostics, see [accounting.md](accounting.md#543-bounded-large-records-and-proven-participation-roster). Unknown large native formats remain fail-closed; no native records are discarded to find a later begin.
