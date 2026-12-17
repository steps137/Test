---
name: spec-verification
description: Verify a selected SPEC branch against agreed intent and current product evidence, report contradictions and targeted impact. Use for specification checks; mechanical link checks alone cannot establish behavior.
---

# Verify a SPEC branch

Read the shared [SPEC contract](../workflow-task/references/project-spec.md).

Bind the selected branch to exact product/version and specification bytes. Read its
parent scope, accepted decisions and original acceptance criteria. For each material
claim choose the cheapest sufficient evidence: source inspection, focused test,
actual artifact action, native dialogue or owner decision. Keep these channels
separate. Use qa-testing for product acceptance; self-checks are not independent QA.

Compare intended behavior, implementation, tests, existing reports and observations.
Look for counterexamples, missing coverage, stale version applicability and claims
that combine checked and unchecked behavior. An existing test or report link is
not proof it covers the claim. Mechanical links establish navigation only.

Report scope, exact revision/hashes, verified claims and their evidence class,
contradictions, NOT_VERIFIED criteria and next actions. Offer an explicit correction
or a bounded task for a mismatch; do not silently downgrade agreed intent to match
a defect. Native dialogue, human acceptance or a new-root continuation may remain
unverified even when offline fixtures pass. Keep assertions awaiting owner review
or acceptance `[?]`. Only actually checked claims may become
`[x]`; respect document ownership and any required owner decisions before edits.

After a small change recheck affected claims and adjacent invariants, retaining
prior evidence only with an explicit impact argument. No full audit on every edit.
Preserve the frontier in existing context so another session can verify freshness
and continue the selected branch without repeating the whole recovery.
