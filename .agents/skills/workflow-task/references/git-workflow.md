# Git as context and provenance

## Commit-driven development

Git is the primary checkable change journal: what changed, why and its TASK.
Every completed logical change must pass an appropriate check and diff review,
then a local commit before the next independent step or final handoff. Choose
steps by cohesion and verifiability; do not defer every commit to TASK closure.
Update affected current SPEC, architecture and contracts with the change. REPORT
keeps verification and limits; neither REPORT nor working memory replaces Git.

An instruction to execute development in an existing repository includes ordinary
local commits in the authorized scope. Do not ask permission for each commit.
An explicit applicable owner prohibition wins. Init, push, remotes, history changes
and installation retain their separate authority; this rule does not grant them.
On preparation → execution, recheck the actual current owner instruction. A ban
limited to preparation expires with that stage; independent prohibitions remain.
Historical context is evidence, not a new source of authority.

A worker may hand off a checkable uncommitted delta for intermediate integration.
The integration owner still owes the checked commit before calling that logical
step complete. An explicit ban, no usable repository or unsafe commit conditions
require a concrete exception or unfinished Git stage: scope, reason, preserved
delta and next safe action. Never call an optional-helper failure unavailable Git.
Do not bypass foreign/mixed changes to satisfy the commit requirement.

Before final response inspect actual HEAD/index/worktree: report created revisions
and remaining changes, or the concrete applicable exception. Commits prove neither
product acceptance nor tests, PLAN closure or native runtime behavior.

Git records snapshots, not correctness or acceptance. Project policy and user
authorization control writes. A role, task, handoff or `--allow-commit` flag
cannot grant permission. Project prohibitions take precedence.

## New standalone project

Schema-2 bootstrap exposes `git_preparation` in preview. With Git available and
no repository it plans `git init --initial-branch=main`; apply performs init only
after file publication validates. Existing/unborn/worktree and parent repositories
are preserved; missing Git is explicit and broken boundaries cause refusal.
Require exclusive access to the target directory and ancestor Git boundaries.
Rechecks detect injected drift but cannot exclude every arbitrary-writer race.
Git initialization and file publication are separate steps, not one transaction.
Rollback never removes `.git`, commits, configuration or user data. Inspect retained
metadata after init/receipt failure before retry; never repair global settings.

The Chair makes the first meaningful commit under project policy after reviewing
`.gitignore` and explicit file composition. For unborn main use
`git_commit.py initial-plan --repo PROJECT --paths .gitignore README.md ...`.
Save the JSON outside the target worktree, inspect its exact bytes and hash, then
use the ordinary `commit --plan ... --expect-plan-sha256 ... --allow-commit ...`
route. Initial-plan requires an empty index, existing selected files and .gitignore;
it binds content/status, not authorship. Private stats/traces and transaction paths
require a separate review. Hooks/signing/filters and foreign staged data are refused.
It does not initialize Git, set identity or imply permission to include all files.
Subsequent commits use the pre-edit capture/plan workflow below; push is owner-only.

With existing commit authority, do this at the first coherent validated scaffold,
before beginning unrelated implementation; do not wait for an owner reminder or
accumulate a whole project first. Consultation alone grants no Git authority.
If authority is missing or index/configuration conflicts prevent the operation,
state the specific issue and the smallest required decision instead of skipping it.

Review project files, selected managed agents/skills, manifests/lock and exclusions
as explicit groups. Managed capabilities normally belong in Git for reproducible
recovery; do not blanket-ignore skills based on file count. Check known unchanged
capabilities in a batch against trusted source/lock hashes and file membership;
inspect deviations and user edits individually. Reading every unchanged skill for
meaning or repeating release QA is unnecessary for a commit. Still review the
actual staged paths/bytes and preserve private data and foreign index changes.

For a reported slow initial commit record preparation start, selection/hash review,
plan, staging/commit and finish timestamps, Git/tool call counts and owner-wait
time separately. Compare the same selected capabilities and conditions. A helper
benchmark cannot establish autonomous native behavior or disprove a reported
10–15 minute delay; retain that limit when the original delay cannot be reproduced.

## Start and resume

Read project policy. Diagnose Git availability, actual repository/worktree root,
Git/common directory, branch or detached HEAD, exact HEAD and staged/unstaged/
untracked changes. Use `git --no-optional-locks` for read-only inspection. Before
edits retain original user changes and a checkable base/delta (hashes/preimages
when uncommitted). Distinguish unavailable Git executable, no repository, unborn,
existing/worktree or parent repository, and access/boundary errors. Failure of a
different CLI or optional helper is not Git unavailability. A broken `.git` or
access error requires diagnosis, never a fallback init. Preserve parent repository
boundaries without nested init. Non-main/detached state needs diagnosis and
applicable authority, not an automatic branch switch.

## Connected project without a repository

When a connected project still has no repository, the Chair must briefly explain
the observed state and offer a concrete Git setup: the exact project boundary,
`.gitignore` exclusions, explicit composition of a first meaningful commit and
the needed init/commit permission under project policy. Check existing permission
first and perform its authorized scope without asking again. Preserve an explicit
owner prohibition or deferral and its reason/revisit condition in context; do not
repeat the offer until that condition changes. Do not invent a prohibition from
absence of Git, a helper failure or an agent's earlier REPORT. If the prior basis
is unknown, say so and resolve it with the owner rather than silently inheriting it.

Upgrade deliberately preserves no-repository state; it must not silently initialize
an existing project. The Chair supplies the decision above on the next work/resume,
not automatic upgrade code. Hashes/preimages are interim evidence when Git is
unavailable, deferred or prohibited; they do not replace Git history or justify an
indefinite unaddressed no-repository note. Unrelated authorized work can continue;
wait for permission only for dependent Git writes. If Git itself is unavailable,
report the actual executable check and required next step without installing or
repairing global settings. Initialization and commit remain separate permissions.

Assigned workers report actual root/branch/HEAD and original changes, then their
owned commits or checkable uncommitted delta to the Chair. With no repository,
return the observed state and need for a Chair decision; no worker init or expanded
permission. A role name grants no Git authority; read-only roles cannot commit.
All permitted commits use the one Chair-coordinated slot below.

## Repository and branch policy

Ordinary work stays in `main`. A TASK, worker or template does not justify a
branch. Incompatible concurrent changes, a reviewed integration experiment or
necessary technical isolation may justify an exception recorded in TASK/context
with ownership/integration conditions. Branch/worktree creation and fetching
external changes need applicable authority. Permission to commit does not grant
pull, merge, rebase, cherry-pick or push. Push to GitHub is owner-only.

## One preparation/commit slot

Chair coordinates one slot for selection, preparation of the index (the staged
snapshot), final checks and commit. Other participants must not change index/HEAD
or checked files during that operation. Parallel edits require disjoint ownership
and conflict checks; worktrees have separate indices but shared refs. Never use
blind `git add .`, `git add -A` or `git commit -a`. An owned path can contain user
edits: establish authorship from pre-edit evidence and actual hunks, not path names.

Inspect the entire index. Preserve foreign staged/unstaged data. Mixed edits in
one file need a separately reviewed hunk-based procedure or stop for its owner.
Do not automatically unstage, reset, stash or move user changes. `git commit --
paths` takes selected working-tree content, not only the executor's hunks. Review
the complete staged diff and exact expected branch/HEAD and bytes before commit.
A changed base/content invalidates affected checks. Recheck the resulting revision.

The optional [git_commit.py](../scripts/git_commit.py) implements a conservative
route: `capture` reads selected paths before edits; `plan` binds status/diff,
index, branch/HEAD and chosen bytes afterwards. Store receipts outside the target
worktree, review the actual diff, hash the exact plan. `commit` checks that digest,
requires an assertion of existing project authorization, holds an exclusive
`agents-common-commit.lock` in Git's common directory, rechecks before staging and
commit, stages explicit literal paths and compares staged membership/blob bytes.
It never initializes Git, changes branch/identity/config, rewrites history or pushes.

It refuses dirty selected preimages (including existing untracked files), any
existing staged changes, non-main/detached HEAD, stale plans, occupied queue,
hooks/signing and staged-byte transformations. These cases need a separately
reviewed manual procedure. A baseline is evidence for authorship, not proof of it.
Unsupported `GIT_*` environment overrides are refused before Git starts; only
optional-lock/terminal-prompt controls and `GIT_CONFIG_NOSYSTEM=1` (exclude system
configuration) are accepted. Default system LFS filter definitions can therefore
require the manual route. Do not alter user configuration to make the helper run.
Use `UNKNOWN` for unavailable native IDs. Example command shapes (replace all
placeholders and use the enabled provider's installed script location):

```text
python git_commit.py capture --repo PROJECT --paths src/example.py
python git_commit.py plan --repo PROJECT --baseline BASELINE_JSON
python git_commit.py commit --repo PROJECT --plan PLAN_JSON --expect-plan-sha256 SHA256 --allow-commit --task TASK_NNN --provider codex --role chair --agent NATIVE_ID --creator codex/chair/NATIVE_ID --message "TASK_NNN: meaningful step"
```

Capture/plan emit JSON to stdout; save in explicit UTF-8. The helper never reads
policy on the user's behalf. After a staging/check/commit failure stop and inspect
status/index/HEAD: the index may retain the chosen delta. There is no automatic
rollback/reset or stale-lock deletion. Crash recovery first needs owner-established
lock identity/liveness. Hooks/signing/filter workflows need their own procedure.

The queue file excludes cooperating helper users, not arbitrary Git tools. Require
exclusive index/HEAD access; another writer can race the final check and Git's own
locks. Rechecks detect observed drift, not every race. This is neither an atomic
transaction nor OS isolation. Tests cover two participants across preparation and
commit, HEAD/content changes between phases, foreign staged data and mixed files.

## Attribution, acceptance and exit

Apply the mandatory [commit-driven cycle](#commit-driven-development) after each
completed logical step; record ordinary fixes as new commits. Do not silently
substitute an uncommitted final delta for integration owner's commit obligation.
Preserve user Git identity; add actual provenance as trailers:

```text
Task: TASK_NNN
Agent-Provider: codex
Agent-Role: code-developer
Agent-Instance: actual-native-id-or-UNKNOWN
Commit-Creator: codex/chair/actual-native-id-or-UNKNOWN
```

These distinguish executor from committing agent. Never invent IDs, models or
review. Chair accepts/integrates worker commits by risk, checking actual history/
diff against assigned base/ownership, concurrent changes and current evidence.
A commit does not close TODO or prove tests. At exit explain committed revisions,
remaining staged/unstaged/untracked data, preserved user changes and report/delta
needed for recovery. Prohibited/unavailable commits keep the same base/delta
evidence without a commit. Private stats/traces are never automatically published.

Primary semantics: [git-commit](https://git-scm.com/docs/git-commit),
[git-interpret-trailers](https://git-scm.com/docs/git-interpret-trailers).
