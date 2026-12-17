# Kotlin source documentation

Use KDoc for public/significant declarations; @param/@property/@receiver/@return/@throws where meaningful, not mandatory empty tags. A short source header can explain the file's role. Infer language from content/extension: src/main/java can contain Kotlin .kt.

For suspend functions explain supported cancellation and propagated failures; verify cleanup/ownership and do not silently swallow cancellation. Describe Flow/StateFlow emission/state ownership, observers and lifecycle when material. Document Compose state/effects and who owns/disposes resources; Android lifecycle, permission and Storage Access Framework (SAF) failure/null/recovery contracts where relevant. Do not assert these guarantees solely from the type name or a KDoc block. Review actual branches/callers/tests. Trivial callbacks/getters need no generic boilerplate unless project rules require it.
