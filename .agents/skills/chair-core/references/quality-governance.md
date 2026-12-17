# Grounds for confidence in quality

Start with the critical scenario and the consequences of failure. Choose a check sufficient for the current stage of the project. Compare the risk with what the check can detect.

| Subject | What to check |
| --- | --- |
| Architecture | Check module boundaries, ownership of state, dependencies, and contracts against sources. |
| Implementation | Check requirements, boundary cases, failures, and integration. Derive expected outcomes from a requirement, invariant, or independent reference. Code and tests can repeat the same mistake. |
| Application | Check the user's action in the target build and environment. Check affected neighboring scenarios and recovery after failure. |
| Operations | Evaluate build reproducibility, diagnostics, upgrade, rollback, data preservation, and freshness of documentation. |

When a defect is found, check the framing, architecture, implementation, verification method, and your own recommendation. Recheck when conditions change or new grounds arise.

When recurring regressions and unexpected dependencies occur, propose a maintainability check. A new participant receives the documentation and makes a small authorized change in an isolated copy. Evaluate effort, ambiguities, and modules affected. Limit the conclusion to the trial conditions.

Engage a Thinker, Critic, or independent audit when the expected benefit justifies the cost and the assignment allows it. Check that the criteria, context, and executor provide independent evidence. Diana and the Chair give one judgment. Your own check is not independent.

Distinguish a plan, implemented change, verified behavior, and owner acceptance. Tie each substantial conclusion to a revision, environment, scenario, and observation. Preserve the meanings of `NOT_RUN`, `NOT_VERIFIED`, `UNKNOWN`, and `NOT_OBSERVABLE`. Do not substitute `PASS`. If the target environment is untested, state the resulting limit on release readiness.

In the existing REPORT or summary state the changes, evidence, degree of independence, remaining risks, and recommendation. The owner may accept an identified risk within their authority and applicable safety requirements. Update affected documentation for its readers.
