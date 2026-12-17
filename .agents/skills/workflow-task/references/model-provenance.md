# Role, runtime type and model provenance

Before spawning, record the intended role, native tool type, definition model and
effort, supported per-call override and permitted fallback. Use the definition's
model unless a project-authorized override has a concrete reason. A read after
spawn does not switch the child's model.

When a registered role is unavailable, report the limitation. Only if project rules
allow a generic substitute, pass the role's model explicitly through the runtime's
supported parameter and retain its origin. In Claude Agent calls the model
parameter accepts aliases; do not invent an effort parameter or substitute a full
ID where the tool only accepts aliases. If equivalent selection is unavailable,
use an authorized route or stop that stage with NOT_VERIFIED. Do not silently
inherit the Chair model or start a paid external provider to bypass a restriction.
In Codex, respect the actual spawn tool contract: a full-history fork may disallow
model/effort overrides. Select a supported fresh bounded role route when allowed.

Retain native child ID as identity. Report separately:

- assigned role and origin (registered type, linked explicit assignment/map,
  UNKNOWN or conflict), plus actual native type;
- definition model/effort and its version/hash when available; a current file
  observed after execution is labelled current-only;
- explicitly requested model/effort, resolved model from the linked result, and
  model from attributable usage; absent parameters remain UNKNOWN;
- overrides, fallback reason and result/usage conflicts. Never copy definition
  effort into execution evidence or call an alias an execution-reported full ID.

Reviewers with Bash or MCP may still cause writes. Frontmatter limits and textual
read-only duties do not create an OS sandbox. Tests, browser actions and temporary
writes require the project's existing scope and isolation; keep real data intact.

Claude rules checked 2026-11-15: [model selection and tool limits](https://code.claude.com/docs/en/sub-agents).
The runtime's version and actual available schema remain authoritative.


## Explicit linked generic assignment

When the runtime supports only a generic fallback, put this exact single-line
envelope at the beginning of its prompt (replace role/definition/instance):

```text
<!-- agents-common:assignment {"schema":"role-assignment-1","role":"code-critic","definition":".claude/agents/code-critic.md","instance":"assignment"} -->
```

Only assignment/recheck are defined instance kinds. Pass a supported model alias
explicitly when a fallback is authorized. The paired native call/result and child
ID bind the assignment; the envelope cannot attest registration, definition
selection, model execution or tool restrictions. Conflicting roles remain visible.
Do not add unknown fields to the native Agent tool schema.
