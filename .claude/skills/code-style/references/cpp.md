# C++ source documentation

Use project Doxygen conventions where adopted. Place API/purpose/contract in .hpp, algorithm/error/side-effect details in .cpp. If project policy repeats function docs in both, preserve consistent copies. Explain pointers/references/null, const versus mutable state, ownership, lifetime of returns, invalidation, resource release, exceptions/thread safety and important units/physical signs. Document significant members meaningfully. Do not invent guarantees such as thread safety or lifetime not supported by code. Exempt obvious boilerplate according to project rules.
