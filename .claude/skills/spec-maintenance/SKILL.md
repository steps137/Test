---
name: spec-maintenance
description: Create or maintain a functional project specification from agreed intent and affected changes. Use for SPEC authoring; recover an existing product with spec-recovery and check behavior with spec-verification.
---

# Create and maintain SPEC

Read the shared [SPEC contract](../workflow-task/references/project-spec.md).
Work within the authorized document scope; discussion alone does not authorize edits.

For a new specification, establish the product purpose, selected version and useful
functional branches with the owner. Start from agreed behavior and examples rather
than implementation folders. Offer a compact tree; do not impose a fixed number of
branches, depth, requirement fields or IDs. Only a material unresolved decision
needs a question. A request to stop subdividing applies to the selected branch.

Write `docs/PROJECT_SPEC.md` as the entry point to functional pages in `docs/spec/`.
Use as much prose as needed to explain purpose, rules, limitations and examples.
Use `[ ]` for planned behavior, `[x]` for evidence-backed behavior of the selected
version, `[?]` for a hypothesis, pending check or owner review/acceptance. Separate mixed
claims. Explain scope/version once per meaningful branch and link evidence there.
Owner agreement with intent is distinct from runtime evidence.

For maintenance, read the affected branch, its parent and the current change packet,
then inspect relevant decisions/source/tests/observations. Classify the change:
accepted intent, implementation change, evidence update or contradiction. Keep a
known implementation defect visible; do not silently rewrite the requirement to
match it. Ask the owner before adopting new semantic intent. Update affected links
and context; completed behavior stays in SPEC after its PLAN task moves to DONE.

Return changed branches, version/evidence scope, unresolved decisions and the next
useful verification. A small edit needs a targeted recheck, not a full-tree audit.
