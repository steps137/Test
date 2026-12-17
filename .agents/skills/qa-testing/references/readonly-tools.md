# Read-only roles and test runners

Claude docs-validator declares `tools: Read, Grep, Glob`. The official
[sub-agent reference](https://code.claude.com/docs/en/sub-agents#frontmatter-reference)
(checked 2026-10-22) documents `tools` as an allowlist; omission inherits all
available sub-agent tools. This is a native tool restriction, not a filesystem
sandbox or a change to global permissions. Its Haiku/low configuration is unchanged.
Source validation establishes configuration only. Native launch, effective tool
availability and denied writes remain NOT_RUN until a permitted live Claude check.

The validator can read the applicable skill/reference files with Read; that is
file_read evidence, not proof of a Skill tool invocation or verified application.
It returns findings and asks the Chair/tester for executed evidence when a runner
is required. QA roles retain their test tools: do not copy this allowlist to an
execution role simply because its product-source contract says read-only.

Before an authorized runner, inspect its command/configuration and likely write
paths. No product source/user-data edits are authorized by a QA task alone.
Temporary tests, reports, `build/` and Gradle caches may be legitimate writes;
Gradle may also rewrite shared build identity/generated files in the checkout.
Use a disposable checkout or isolated output/cache/identity paths when concurrent
work could be affected. If isolation is unsupported, stop that runner and report
the specific blocked path; source inspection can continue. Record actual side
effects and revision. A filesystem read-only sandbox may block a legitimate
runner; never bypass it or silently elevate permissions to obtain PASS.
