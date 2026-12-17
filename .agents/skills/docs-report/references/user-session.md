# Codex user SESSION — separate immutable STAT pages

## Contract

The Chair creates one engineering `docs/reports/REPORT_XXX_YY_topic.md`, completes task-specific QA/STATE, and **never asks the user to edit Activity or paste tables**. `PENDING_USER_COLLECTION` and Activity marker blocks are not required in new REPORTs. Legacy REPORTs containing those markers are left byte-for-byte unchanged by the stats collector. Claude uses the existing explicit native-source SESSION adapter (`common/docs/CLAUDE_SESSION_551.md`), with `--provider claude-code`, verified native ID and transcript. Its opt-in identity hook (`common/docs/CLAUDE_SESSION_HOOK.md`) does not run collection. Without an approved source report CLAUDE_ACTIVITY_SOURCE_UNAVAILABLE; never scan the home or silently enable hooks/telemetry.

At completion or on the user request "дай команду статистики" / "get Activity summary command", the Chair supplies ONE copy-ready command with real paths and verified root identity:

```powershell
agents-common usage session --project "D:\Agents\Todo" --session-id "VERIFIED_ROOT_UUID" --report "docs/reports/REPORT_008_00_ACTIVITY.md"
```

This is the command shape, not a ready command: replace every placeholder. The user can run it from **any** directory in a regular terminal. Source REPORT is read-only; `--report` identifies the existing report. `--participants` may specify the current evidence-backed roster when available. For the final chat sequence follow [workflow-task closure](../../workflow-task/SKILL.md#closing-and-the-next-independent-task): result/REPORT → command or concrete limitation → immediately fresh-root recommendation naming the next independent TASK. Omit that recommendation on a statistics-only request.

## Native root session identity

In a Codex agent's tool shell, obtain `CODEX_SESSION_ID` from THAT execution's environment (PowerShell `$env:CODEX_SESSION_ID`; POSIX `$CODEX_SESSION_ID`). This is distinct from reading environment variables in a separate user terminal. `CODEX_THREAD_ID` may identify the current agent thread, and should not be silently used as a root; only native root/project verification permits it. If agent-shell identity is inaccessible, ask the user to use Codex `/status` for the Chat ID. Do not use approximate timestamps or model-written aliases. The CLI checks that any given UUID is a native root of the selected project and rejects a child/other project. An unknown ID is a visible limitation, not an invitation to guess.

## Immutable output and retries

For a new canonical REPORT_XXX_YY_topic.md, first output is `docs/stats/STAT_XXX_YY_topic_01.md`; explicit `--extend-snapshot` creates `_02.md`, then `_03.md`. YY=00 main, 01+ real subtasks; topic matches TASK/REPORT. Widths grow without truncation. All are cumulative SESSION snapshots from root start to each frozen endpoint, **not separate TASK accounting**; never sum them as independent expenses. A repeat without `--extend-snapshot` uses the latest sealed frontier without recollection or overwrite. Existing legacy basename chains (`REPORT_...md`, `_02.md`) keep their names, even when their REPORT fits the new pattern; no parallel STAT _01 is made. Noncanonical legacy REPORT paths remain supported. Mixed families, missing indices, duplicate/invalid suffixes, foreign project/report/root metadata and absent/tampered sealed evidence fail closed. Explicit history migration is a separate task, never automatic.

Without `--report` no TASK/REPORT/STAT is invented: output remains only in `docs/reports/traces/SESSION_ROOT_ID/`, with source_report=null and stats=null.

The CLI retains source evidence in `docs/reports/traces/SESSION_ROOT_ID/`, optionally `snapshot_*/`. If a prior SESSION evidence snapshot already exists from 5.4.4 RC1 and the original REPORT was not updated, RC2 can publish it separately without rereading the native logs. It does not clean up prior `.activity-transaction-*` recovery directories. The new publisher prepares the stats page in the destination directory and creates the final name without clobbering existing files. On unsupported filesystems a publication may fail, but the main REPORT is never opened for writing.

Unknown children remain in the main statistics table with UNKNOWN costs/tokens and a partial total. Estimates use frozen API-equivalent rates, not subscription billing. `--extend-snapshot` is not required for an idempotent retry; it is required only when intentionally collecting more of the same SESSION. The original REPORT is not modified even when output fails.

## Privacy

`docs/stats/` may include model, costs and native thread identifiers. The detailed trace directory may include further private local source metadata. Do not automatically commit or publish these paths; follow the project's explicit Git/privacy rules. No configuration/permissions bypass, host ACL edit or global runtime migration is part of SESSION collection.

Specialized begin/bind/close TASK accounting remains separately available and unchanged. It is not required for ordinary closure; collection never blocks completion of product work.
