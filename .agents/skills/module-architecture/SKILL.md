---
name: module-architecture
description: Design or audit module boundaries, public contracts and task routing for new modules, cross-module changes or architecture drift. Maintain a compact capability index and bounded developer packets. Do not use for routine local fixes, implementation, or documentation-only maintenance.
---

# Module architecture

The goal is independent local changes using one module's implementation and its
neighbors' published contracts. File length and build-module counts are not quality
metrics. Chair routes ordinary tasks without calling an architect every time.

For project shared tools use the single [discovery/publication contract](references/library-discovery.md)
and `scripts/library.py`. Organize categories, operations and dependency semantics
in the existing Routing Index; stable IDs survive category moves. New operations,
ambiguous classification, duplication or shared-contract changes need a bounded
architecture packet without ordinary parent history. Routine publication does not.

## Select the mode and evidence

- DESIGN / CHANGE: new boundaries, shared APIs, platforms or parallel implementation.
- AUDIT / DRIFT: check accepted boundaries against focused source/import evidence;
  challenge cycles, hidden cross-feature coordination and concrete-adapter access.
- ROUTE / DELEGATE: maintain the Architecture Routing Index or resolve ambiguous,
  missing or stale ownership. Ordinary assignment remains with Chair.

Start with goal, constraints, base revision, relevant cards/contracts, open questions
and risk. Agree a source/read budget: named entry points, initial file/byte allowance,
and stop/escalation conditions. Read architecture, build graph and APIs first, then
only source needed to test a specific boundary claim; never ingest a whole repo by
default. Label claims SOURCE_CONFIRMED, ACCEPTED_CONTRACT, USER_DECISION, PROPOSED
or UNKNOWN, with provenance. Documents alone do not prove implementation behavior.

## Procedure

1. Build a small AS-IS map: responsibilities, file/package owners, exported APIs,
   data/state owners, consumers, allowed/forbidden dependency direction, evidence.
2. State observable quality goals and failure constraints. Compare leave-as-is,
   minimal extraction and broader change by benefit, migration cost and risk.
   Prefer the least change meeting the goal. Use an ADR (decision record) only
   for a consequential trade-off; distinguish proposed from accepted decisions.
3. Specify minimal exported contracts: inputs/results, behavior/errors, lifecycle,
   cancellation, compatibility and state ownership as relevant. A portable interface
   needs safety semantics and consumer-facing contract tests, not just signatures.
   Examples include identity, atomic rollback, post-commit cancellation, UTF-16
   positions and versioned data; these are examples, not universal requirements.
4. Use the existing architecture entry point and contracts. Keep one compact
   [Architecture Packet](references/packet.md): spine, Module Cards, capability
   index, change requests and developer packets. One file can suffice.
5. Route by fresh index: exact owner → card + foreign public contracts → local
   packet. Multiple owners → cross-module impact sketch and separate assignments.
   Missing/stale/conflicting entry → bounded symbol/import exploration or an
   architect request; do not invent an owner. Report requested_capability,
   match=exact|ambiguous|missing|stale, owner, related, contract_refs,
   evidence_revision and next_action. Natural language matching is not made
   deterministic by storing synonyms in YAML.
6. Plan actual changes, focused contract/dependency tests, acceptance and rollback.
   Partition disjoint implementation ownership; no product source edits in an
   architecture-only assignment. Request Chair approval for contract/scope changes
   before a worker reads foreign implementation or writes outside ownership.
7. Update canonical contracts, cards and index together when boundaries/APIs
   change, or mark affected entries STALE until reconciled at a named revision.
   Check refs/owners, known capability routes and invalid/stale cases. Executable
   import constraints require a verified language-aware resolver; do not promise
   universal AST enforcement. See [platform considerations](references/platforms.md).
8. Hand back decisions/options, evidence, affected modules, permitted read/write
   scopes, invariants, focused tests, migration/rollback, doc impacts and open risks.
   Independent code-critic challenges high-risk designs; never PASS your own review.

## Boundaries and escalation

Chair owns priority, approval, integration and ownership arbitration. Code-senior
designs/implements inside the assigned subsystem; thinker resolves a hard technical
choice, strategist evaluates direction/value. Docs-maintainer applies accepted
documentation changes. Architect is read-only by default: propose the document
delta, or use an explicitly granted Markdown-only write boundary. No child agents
without explicit parent authority. Instructions are not host ACLs or a sandbox.

Do not call architect for a trivial known-path fix, test repair, cosmetic rename
or formatting when contracts remain sufficient. Escalate unknown data ownership,
new platforms/shared APIs, recurring cross-module requests, cycles and violations.

Use companion skills only when assigned and installed: architecture-docs maintains
the accepted living map; code-docs-audit checks source/document truth; code-development
implements; workflow-task manages the TASK; code-testing selects test methods.
Their bodies are not duplicated here. This bundle has no required companion to
read its own references; missing optional capabilities go back to Chair.
