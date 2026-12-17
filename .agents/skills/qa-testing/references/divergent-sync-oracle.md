# Historical negative oracle example

Historical example; not an instruction for the current project.

Validate an oracle against the user's data-preservation invariant before trusting
a green test. The supplied TASK_029_00 report's D-1 source/test finding describes
a resume test with cloud `{A}` rev1 and local `{B}` rev2 sharing device/lineage.
Expecting only `SYNCED` makes destructive replacement pass: the new head loses A.
Equal identity and a larger revision do not establish descent from the cloud head.

Use an independent-history negative case: from common N, A adds cloud-only edits
through N+3; B independently edits the restored N copy through N+4 with the same
device/lineage. Require `UNLINKED_LOCAL_CLOUD_STATE` or explicit user resolution,
and assert the cloud head and cloud-only edits remain unchanged before resolution.
Try another independently diverged content/history pair, including lower local
revision; a lower revision conflict alone does not cover the unsafe higher case.
Include a genuinely linear resume as an adjacent positive control. Compare state
and ancestry, not status alone. Do not encode the current implementation's branch
condition as the expected result.

This is a source-level oracle example, not an executed product engine test.
Source/test evidence of an unsafe branch, Android restore/identity reachability,
and a live device reproduction are separate claims. TASK_029 §10 distinguishes
skill availability, file reads (including a partial code-testing read), Skill tool
invocation, and verified application; a role-shaped handoff proves none of the
missing levels. Do not change product sync policy or Android Auto Backup from
this hypothesis or require this Android scenario for unrelated projects.
