---
name: code-testing
description: "Select source-level unit, regression, property, fuzz or mutation methods for assigned code. Use for local tests/adversarial checks; not full product acceptance or permission to implement fixes."
---

# Code testing router

Read shared [testing-core](../qa-testing/references/testing-core.md) from the
required qa-testing companion bundle. Choose one method and the applicable language.

| Need | Reference |
|---|---|
| Focused regression | [unit](references/unit-regression.md) |
| Invariants / generated data | [property](references/property-testing.md) |
| Malformed input / crashes | [fuzzing](references/fuzzing.md) |
| Test sensitivity | [mutation](references/mutation-testing.md) |
| Python | [Python](references/python.md) |
| JS / TS | [JS/TS](references/js-ts.md) |
| C++ | [C++](references/cpp.md) |

Derive oracles from requirements, not implementation. Run bounded checks in an
isolated workspace; never claim a test ran from its source alone. Return the shared
handoff semantics. qa-tester owns product QA; code-critic provides independent
criticism. A method is not a new profession or top-level skill.
