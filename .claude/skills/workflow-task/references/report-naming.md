# New TASK / REPORT / STAT names

NEW linked documents use `TASK_XXX_YY_topic.md`, `REPORT_XXX_YY_topic.md`,
and `STAT_XXX_YY_topic_ZZ.md` in docs/tasks, docs/reports and docs/stats.
XXX has at least three digits; YY has at least two, with 00 for main and 01+
for real subtasks, not revisions/authors/QA iterations. Never truncate larger numbers.
The logical main ID is TASK_XXX; a subtask keeps TASK_XXX_YY. All three share
one semantic ASCII topic. ZZ starts at 01 and advances for intentional cumulative
SESSION snapshots; these snapshots must not be summed as separate expenses.
One TASK → one canonical REPORT; continuation/fixes update that REPORT.

Existing paths, links and numbers stay valid, including TASK_NNN_SS_REPORT_...
and docs/stats/REPORT_...md, _02.md. Begun legacy stats chains keep their family;
no automatic parallel STAT_..._01. Arbitrary legacy Markdown report paths remain
readable by the SESSION publisher. This NEW-name gate never scans, renames or
rejects an existing report merely because it is linked/read. An explicit migration
requires a separate old→new mapping and provenance verification. An overview
cannot replace individual canonical reports; do not reuse existing numbers/paths.

Before completing a task that creates a NEW canonical report, run this mechanical
check with the full logical task ID and the intended path (use the installed
common root for the script):

```text
python <common-root>/skills/workflow-task/scripts/report_identity.py --task TASK_002 --new-report docs/reports/REPORT_002_00_MIGRATION.md --new-task docs/tasks/TASK_002_00_MIGRATION.md
```

For subtask TASK_002_01 use REPORT_002_01_DESCRIPTION.md. The checker returns
NAME_VALID or exit 2 with NEW_REPORT_NAME_INVALID. It checks the name/ID only,
not file existence, content, uniqueness across a directory or report completion.
Pass only the new canonical path; no recursive history scan or rename is performed.
A request such as REPORT_002 needs an explicit mapping to the actual TASK and
full topic/name; do not silently adopt shorthand as canonical. Existing
historical names remain valid and are never fed into this NEW-name gate solely
because the task reads or links them. Same-TASK report updates retain their path.
