# Reuse execution tools, choose the oracle independently

Start with the changed user invariants and risky boundaries, author's executed
checks and explicit gaps. An affected input module without relevant checks is a
visible risk before QA, not an assumption of coverage. This does not require 100%
coverage or a universal browser matrix.

Inspect project package scripts, test config and existing runner documentation
first. Confirm the candidate runner supports the needed actions/evidence, current
artifact and allowed output/cache paths. Reuse an adequate runner. If none fits,
describe the reproducible gap and choose the smallest authorized addition; do not
build a universal CDP framework merely because another agent used CDP before.

For a potentially reusable runner operation also apply the short
[library search/publication contract](../../module-architecture/references/library-discovery.md).
Record reuse/extend/adopt/new in the QA handoff. Do not treat missing/partial catalog
as no match, copy a shared implementation to consumers, or infer independent
acceptance from its author's verification refs.

For browser checks record browser/runtime version when observable, actual browser
viewport from the browser (for example innerWidth/innerHeight or runner viewport),
HTTP versus file URL, and real/fake clock, animation/time advancement and relevant
runtime features. OS window dimensions do not prove viewport. HTTP success or
source inspection does not prove rendered behavior. No install/download follows
from runner discovery; dependency authority still applies.

Derive expected behavior from the original requirement and independent observable
states. Author runner code can execute actions or prepare fixtures, but its
assertions are not the independent oracle. Retain exact revision, findings and
evidence in a compact handoff; after a fix rerun affected cases plus adjacent
smoke. Rebuild another harness only for a concrete unsupported action/evidence
gap. Missing mandatory native/browser evidence remains NOT_VERIFIED.
