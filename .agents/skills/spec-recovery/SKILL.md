---
name: spec-recovery
description: Recover a functional specification for an existing product through selective evidence and an owner-agreed tree. Use when behavior is undocumented or scattered; do not silently accept inferred requirements.
---

# Recover an existing product's SPEC

Read the shared [SPEC contract](../workflow-task/references/project-spec.md).

Select a product version and bounded recovery branch. Sample its purpose, main user
actions, architecture and relevant decisions/source/tests/runtime evidence. Never
infer architecture or behavior solely from directory names. State missing sources
and contradictions; do not reconstruct unavailable decisions as facts.

Offer large functional blocks with a short reason for the grouping. Let the owner
correct and agree the tree, then move from general to specific along one branch.
Ask about meaningful alternatives in ordinary conversation, without an interview
quota. “Хватит дробить, описывай функционал” / “Stop splitting, describe behavior”
stops subdivision of that branch. Other branches may have a different depth.
Until agreement, keep the structure explicitly proposed and continue independent
evidence work. Agreement with the tree does not approve every inferred requirement.

Populate the selected branch with purpose, functional rules and useful examples.
Compare approved intent, documents, code, tests and observed behavior; describe what
each can establish. Mark hypotheses and assertions awaiting owner review `[?]`,
planned intent `[ ]`, and only bounded evidence-backed facts with required owner
decisions resolved `[x]`. Present contradictions and semantic choices to the owner;
do not choose whichever source is easiest or treat one native check as full coverage.

Save agreed branches, pending tree/intent decisions, selected version and hashes,
evidence gaps, the exact next branch and relevant paths in existing PROJECT_CONTEXT.
A new session reads that frontier and checks freshness before continuing. A saved
summary does not prove a native context reset. Hand off recovered scope and open
questions for spec-verification; recovery cannot independently accept itself.
