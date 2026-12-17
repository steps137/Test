# Shared testing core (non-triggerable)

Evidence classes: observed execution, structural inspection, model/estimate, and
unverified assertion. State which class supports each finding. Source inspection
cannot prove rendered behavior; a passing sample cannot prove untested coverage.
Use NOT_VERIFIED for unexecuted checks and NOT_OBSERVABLE for unavailable channels.
Keep scope, verified, not_verified, blocked, findings, evidence_refs, limitations
in every tester handoff; distinguish missing evidence from a product failure.
Record severity, expected/observed behavior, reproducible steps and artifact refs.
For reduced evidence read source_ref, included/omitted, loss_notes and expand_hint.
Expand on ambiguity. A defect hidden by reduction is EVIDENCE_GAP, separately from
the product defect; record omitted range and improve selection. Testers execute
checks; critics independently challenge implementation and assumptions. Neither
role silently modifies the tested product. No universal QA JSON result is required.

Return your verified handoff to the Chair for an attributed section of the one TASK_REPORT. Do not create routine sibling QA/CODE_REVIEW reports. Preserve tested revision/stage and scope; old PASS does not certify later changes. For data pipelines perform early content checks of representative real structures, including mixed/unsupported and holdout cases outside development fixtures; correct hashes alone do not prove semantic cleanliness.

## Verification budget and rechecks

After a baseline, classify the change's affected requirements. Run targeted recheck, minimal related smoke, and wider regression only for shared state/layout/API boundaries or concrete risk. Repeated broad runs need a reason. Carry prior PASS only on the same tested revision/surface or with an explicit change-impact justification; otherwise label it not rechecked. A required unexecuted criterion is NOT_VERIFIED, unavailable observation is NOT_OBSERVABLE; overall PASS cannot cover mandatory unchecked criteria.

Stop when acceptance criteria have sufficient evidence and further checks have low expected value. Report product criteria/risk areas; raw N/N is execution metadata, not completeness. Distinguish violated contract, contract-consistent usability finding, and new human preference. Keep verified baseline evidence and exact tested revision.

For a bounded block, write a short risk plan: user invariant, cheapest sufficient
channel, one or two priority negative cases, and stopping criterion. For example,
check diverged sync histories preserve cloud edits or return conflict, then one
valid linear resume; stop once these address the changed branch and adjacent
invariant. Expand only for a concrete remaining risk or failure. Report useful
findings, checked coverage, calls/time when observed, and the value of the next
check; do not impose a universal token cap or invent savings.

Read [runner boundaries](readonly-tools.md) before treating a test/build command
as write-free, and [the divergent-sync oracle](divergent-sync-oracle.md) for data
preservation checks shared with code-testing.

For original user defects follow [bug closure](bug-closure.md); status issue separately from task/test, use final-artifact original gesture evidence and affected neighboring regression; static visual correctness does not close a dynamic UX defect.
