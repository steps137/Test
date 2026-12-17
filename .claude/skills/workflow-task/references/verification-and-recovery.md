## Bounded verification and reporting

Before QA, author supplies affected invariants/risky boundaries, executed checks
and known gaps (including untested affected modules). QA derives its own oracle.
Discover/reuse suitable existing runners before adding tools; for a browser
confirm actual viewport, runtime, time mode and HTTP/file origin through
[runner suitability](../../qa-testing/references/runner-reuse.md). A reused runner
does not make its author's assertions independent acceptance criteria.

Use qa-testing's context-lifecycle for significant/repeated QA: bounded coherent blocks, compact external checkpoint, observed budget signals and fresh scoped successors. Same-worker recheck needs the same block plus checked budget; new scope defaults fresh. Supply finding, changed paths/revision and affected surface for focused rechecks; no automatic full-matrix replay. Coordinator mode needs explicit bounded spawn authority and runtime support; otherwise Chair coordinates fresh testers. Do not invent release or use external CLI as a silent fallback.

Only for an explicitly selected TASK-accounting experiment, record PRODUCT_WORK_END/REPORTING_BEGIN before report synthesis. Specialized experimental closure allows one R0 work snapshot and one R1 closing snapshot after REPORT_WRITTEN/REPORTING_END; collector --mode reporting computes their bounded interval deterministically. Do not loop report/collect/rewrite. Unknown current-response tail remains partial and final response is separate, observed post hoc only if supported.

## UI routing

For new, transferred or changed UI apply ui-design and relevant qa-testing branches. On rendered target-platform screens compare affected component families and spatial use; native editor changes require applicable temporal keyboard checks. New native layout/platform or major redesign needs designer conformance review plus independent QA. Scale small-change checks to risk. Mandatory unchecked criteria remain NOT_VERIFIED/NOT_OBSERVABLE, not an overall PASS.

For freshness use visible history and explicit evidence, not reset-control availability. fresh + unavailable is valid. Record declarations separately from runtime observations. Before delegation record actual returned child ID, parent, role, requested fork, block/revision and bounded authority through agent-observability in audit mode or an explicitly enabled lifecycle sidecar. Load the selected qa-tester definition before declaring its optional mode unavailable; profiles select roles, not a coordinator role.

## Windows execution boundaries and reporting fidelity

For Windows setup, interpreter, profile or device failures read [windows-capability](windows-capability.md) before retry/escalation. Prefer sandbox and a read-only shell preflight independent of target Python. Keep product/verification/accounting/host capability status separate. Do not repair ACL or redesign launcher automatically. Continuing+unavailable standalone work without prior authority gets one fresh-root handoff/choice before costly operations; existing authorization continues and fresh+unavailable is ready. Use the generated 12-column activity.md table without merging numeric columns.

## Original defect acceptance

Before fixing a defect read the normative [before/after regression contract](../../code-testing/references/unit-regression.md); preserve its command/action, checked version and observed result.

For bug-fix lists preserve original IDs/actions, apply qa-testing bug-closure and final current-artifact evidence. Review original gestures and targeted neighboring actions after shared changes; implementation/build/test-detection PASS is not CLOSED. Require open-first issue outcomes/counts in the same REPORT; ordinary non-bug TASKs need no register.

## Substantial engineering impasse

Apply [technical-impasse](technical-impasse.md). Record bounded THINKER / NO_THINKER with rationale only when material stall/architecture stakes warrant; avoid automatic expensive consultation and unverified speed claims.

New reports follow the workflow-task report-naming reference; cross-task overview never replaces individual canonical reports. Historical report names/links are not automatically changed.

Before final completion, mechanically check each NEW canonical TASK/REPORT name
with scripts/report_identity.py as described in references/report-naming.md;
resolve ID/shorthand mismatches before writing the final handoff. Existing report
updates and historical links retain their paths. This adds no per-agent reports.

## Bounded prerequisite recovery (5.3.10)

Chair owns ordinary technical preparation inside the authorized TASK. First failed tool call is not automatically BLOCKED: preserve exact error/context, distinguish host/sandbox/tool/source, and try 1–2 qualitatively different supported low-cost alternatives when safe. For product prerequisites prefer the authorized installed tools. Ordinary SESSION accounting is a user terminal operation after TASK, not agent prerequisite recovery; do not search Python/host routes for it. Create missing temporary synthetic fixtures and start permitted disposable test setup without another user pause, subject to [dependency-operation authority](#dependency-operations-and-existing-authorization) before any environment, installation or download action. Existing narrow authorization is reused, never requested repeatedly.

This autonomy does not grant host privileges, new network/paid-service access, secrets, production/user data, device writes, software installs or ACL/ownership/PATH/registry/security changes. At an actual authority/privacy/device/scope boundary stop and request the exact minimal missing operation; follow [Windows capability routing](windows-capability.md). Two distinct supported routes failing means bounded BLOCKED with observed error and next action, not an infinite retry loop.

Keep prerequisite recovered, implementation done, QA acceptance and accounting known separate. Python running with root UNKNOWN is not a missing-interpreter failure or zero cost. For coordination-heavy build/install/QA tasks pass relevant primary facts: current build/version/hash, actual device/data/signing state, exact reproduction, acceptance and evidence. Include only what matters; no mandatory obstacle log, evidence matrix, extra role or QA ceremony for a small command fix. Model routing remains frozen.

## Dependency operations and existing authorization

Before an environment/dependency operation, distinguish creating an environment,
installing packages, downloading artifacts and network access. Permission for
disposable test setup, a temporary venv or a project cache does not itself grant
installation or download permission. Local installation can be entirely offline;
network permission alone does not authorize installation either.

First check the user's existing authorization for the concrete operation/target.
Reuse it without asking again. Otherwise use available authorized tools; if the
missing operation is necessary, name the minimal exact command, target and any
download/network requirement and request only that missing permission before
execution. State which intended check was NOT_RUN and the confidence limit.
Do not disguise pip, a local wheel install or cache population as mere fixture
creation. This is the normative dependency-authority rule; caller references
must route here before acting. Host/runtime restrictions still apply.

## Independent review by risk

Require independent review for material risks to user-data preservation, persisted
format/backward compatibility, security, installation, recovery or rollback.
Preserve stricter project-specific review requirements. An ordinary new function
alone does not require an expensive independent ceremony; choose checks by the
actual risk and original acceptance criteria.

Before requesting or accepting review bind its exact source/artifact revision,
scope, original criteria, change packet/diff and evidence. Use a fresh bounded
reviewer who did not implement the tested change. Retain attributed findings and
the owner's acceptance/rejection; after fixes recheck the affected findings and
adjacent invariants on the new exact revision, widening only for a concrete risk.
If independent review is unavailable, retain NOT_VERIFIED and every unclosed
mandatory criterion. Self-checks never become independent acceptance.
