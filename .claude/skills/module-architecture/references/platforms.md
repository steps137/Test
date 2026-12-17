# Platform-specific boundary questions

Load only the relevant language/build evidence. These are review questions, not
an AST resolver or mandatory new dependencies.

| Platform | Focused evidence and risks |
|---|---|
| Kotlin / Android | Gradle API vs implementation visibility, lifecycle/coroutines, persisted schemas; logical boundaries need not become Gradle modules. |
| C++ | Public headers, linkage/ABI, ownership/lifetimes, threading and cancellation; avoid exporting concrete platform adapters. |
| Python | Package imports, public protocols, import-time state and exceptions; a naming convention alone does not enforce privacy. |
| TypeScript / JavaScript | Export surface, package graph, browser/server boundaries, async errors and disposable resources. |
| iOS / Windows / Android transfer | Identify native UI, storage, threading, text-position and cancellation semantics; share contracts only after characterization tests. Verify on the actual target; source portability is not runtime acceptance. |

Use an existing verified dependency checker when available. Propose focused
positive/negative edge tests; document dynamic imports/code-generation limits.
MODULE_BOUNDARIES.yaml and a universal boundary linter are optional and deferred
until a schema and demonstrated benefit justify them. No LOC-driven extraction.
