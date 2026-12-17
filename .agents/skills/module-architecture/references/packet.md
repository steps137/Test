# Compact Architecture Packet

Adapt the existing docs/architecture/README.md and docs/contracts/. Small projects
may keep all sections in one file; do not create a parallel architecture truth.
Every source claim names its base revision and evidence level.

## Spine

Record only non-obvious shared decisions:
ID / decision / rationale / status / impacted modules / supersedes.
Include alternatives and consequences for a real trade-off, not a TASK diary.

## Module Card

module_id; purpose; non-responsibilities; owns (files/packages); public API and
consumers; data/state owner; behavior/errors/cancellation/compatibility;
allowed/forbidden dependencies; focused tests; escalation path; evidence revision.
Contracts expose only what consumers need, with relevant safety semantics.

## Architecture Routing Index

Minimal entry: capability_id; user phrases/synonyms; owner_module_id;
related_module_ids (optional); public_contract_refs; module_card_ref;
evidence_revision; freshness=CURRENT|STALE|UNKNOWN.
Index is a short routing entry point, not a duplicate of all cards/source.
For shared-tool discovery use the single canonical JSON index specified in
[library discovery](library-discovery.md), linked by README instead of a duplicate
routing table. Module Cards keep public module contracts; implementation declarations
live in the same index. Validate module
IDs, refs and owner consistency. Revision drift requires explicit revalidation or
STALE, not automatic acceptance. Do not require a second full-repo manifest.

## Cross-module Change Request

Conflict / source edge or symbol / missing contract and reason / options /
affected modules / compatibility and verification / required approvals /
proposed division of work. Parent approves expansion or separates a contract stage.

## Developer Module Packet

Goal; module_id; base revision/root; owned_write_scope; read_scope (own entry points
plus named foreign public contracts); invariants; dependency_constraints;
focused_tests; escalation_on_missing_contract; ask-before-reading-foreign-implementation;
completion criteria; rollback; handback CHANGE PACKET.

Skill assignment: task_kinds + origin; required_skills = role REQUIRED union
activated CONDITIONAL; exact installed provider-local SKILL.md paths. Preflight
resolves selection, not actual reading. Include instructions to read every selected
skill and return SKILL_READ skill/path + call/result refs before first code mutation.
Missing/inconsistent assignment or unread mandatory skill: STOP and ask Chair.
Chair verifies successful native READ outputs/order against the first mutation;
late reads, installed-byte checks and self-report alone do not meet acceptance.
Reuse only verified same-context reads of unchanged files. Compliance is assessed
separately from both installation and reading. No new hook or automatic guard.

Before launch confirm revision, owner and packet availability. An obvious local
fix may use a short in-message packet, no new file or agent. After work compare
git diff --name-only / change packet to owned_write_scope and dependency contracts.
A diff detects writes, not reads; only actual tool traces or isolation can support
read locality. Self-report is insufficient; unavailable native telemetry remains
NOT_VERIFIED. Never infer token/time/cost savings from packet/index byte counts.
