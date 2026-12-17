# unit-regression

Before changing a reported defect, run the smallest available check of the
original violation on the before version; repeat the same check on the final
version. A test, script or recorded manual action is sufficient. Assert externally
meaningful behavior and relevant boundaries; keep fixtures minimal.

Confirm that the before failure demonstrates the intended defect, not a broken
test, import error or environment failure. Correct an invalid oracle before
using its result. xfail, a passing hidden suite or a test count cannot establish
that the original complaint is fixed.

Record the exact command/action, checked source/artifact version (hash/revision
when needed) and observed result for both runs. Mark unexecuted checks NOT_RUN.
If before reproduction is unavailable or disproportionately costly, explain why,
what evidence remains and the resulting confidence/acceptance limit; never invent
a failing run. New functionality has no universal test-first requirement.
Self-verification remains distinct from independent final-artifact acceptance.
This is the normative before/after defect-evidence contract.

Challenge the oracle with a counterexample: can a passing status hide lost user
data? Follow the shared [historical divergent-sync example](../../qa-testing/references/divergent-sync-oracle.md)
for diverged histories: assert preserved cloud content or conflict, not just
`SYNCED` for matching device/lineage and higher local revision. Keep source-level
finding, Android reachability and live execution evidence separate.
