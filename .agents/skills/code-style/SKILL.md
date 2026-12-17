---
name: code-style
description: "Apply readable source and documentation conventions to Python, C++, Kotlin and Java. Use when editing/reviewing those languages; browser TS/JS/HTML/CSS uses code-style-web."
---

# Code style

Preserve the existing project's style unless the task explicitly asks for a style change.

- Prefer readable, compact code over unnecessary abstraction.
- Keep changes local and reviewable.
- Document non-obvious units, coordinate/sign conventions, physical assumptions, and side effects.
- Do not split short readable expressions merely to satisfy arbitrary line length.
- Do not compress unrelated statements into hard-to-read one-liners.
- Avoid unexplained magic constants when a named constant/configuration improves meaning.
- For C++ project code, preserve existing naming and header/source organization.
- For new or substantially changed class members/functions, follow the project's documentation requirements.
- Comments should explain why or physical/algorithmic meaning, not restate obvious syntax.
- Tests should describe behavior and regression intent, not implementation trivia.

## Meaningful source documentation

For substantial handwritten modules/files explain purpose, layer/responsibility, important entry points, state/lifecycle and constraints; a self-contained class may replace a redundant file banner. Document public types/interfaces and non-trivial internal functions: observable behavior, pre/postconditions, non-obvious parameters (units/ranges/null/ownership), results/sentinels, caller-relevant errors, side effects/I/O/state mutation and relevant async/cancellation/thread/lifetime contracts. Type signatures/tags do not replace meaning. Explain algorithm choice, assumptions and invariants where material; link living architecture for deeper explanation.

Exempt trivial getters/setters, obvious short private helpers/lambdas and generated code from boilerplate unless stricter project/language rules require it. For browser code follow code-style-web public API/non-trivial logic TSDoc/JSDoc and its explicit private-helper exceptions. Do not rewrite a legacy codebase's comments in an ordinary TASK; record bounded debt. A misleading comment is a defect; update adjacent documentation when changing significant code behavior in the same delta.

Load only relevant language guidance: [Python](references/python.md), [C++](references/cpp.md), [Kotlin](references/kotlin.md), [Java](references/java.md). For TypeScript/JavaScript apply code-style-web; generic exceptions never weaken that contract.
