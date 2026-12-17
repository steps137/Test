# product-qa

Map requirements to acceptance checks and risk. Include happy path, invalid inputs, state transitions, recovery, compatibility and regression. Distinguish a missing requirement from broken behavior. Report uncovered requirements explicitly.

For original user defects follow [bug closure](bug-closure.md); status issue separately from task/test, use final-artifact original gesture evidence and affected neighboring regression; static visual correctness does not close a dynamic UX defect.

## Performance build representativeness (5.3.10)

Before an expensive profiling series or performance architecture rewrite, record build variant, debuggable, optimization/minification settings (R8 for Android where relevant), profiler/instrumentation overhead, target device, data shape/workload and basic reproducibility. If configuration differences may dominate, first use one small safe comparison on the SAME CODE in supported configurations, or explicitly qualify the measurements. Do not infer debug caused the slowdown without measurement. Dynamic first/repeat workload, lifecycle, tail latency (p95/p99 where relevant) and resource growth belong to the bounded question; microbench is not automatically user-experience.

Debug/assembleDebug/debuggable=true is valid for functional QA, debugging and instrumentation. Non-debuggable/optimized/R8/profileable can be a production-like comparison, not a mandatory release gate for ordinary unit/UI functional fixes. If production-like build is unavailable, keep methodological qualification and do not claim product speedup or create an artificial BLOCKED. Emulator measurements do not certify physical Redmi/tablet performance.

A real device's existing app data/signature/keystore/backup/rollback are protected. Incompatible signing requires a separately authorized data-preserving strategy; do not propose uninstall or clear-data just to compare builds. No automatic device install/deploy or product optimization in common validation.
