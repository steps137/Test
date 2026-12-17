# Common identity in new documents

Every **new** canonical TASK/REPORT and standalone audit/review written under common includes its usual TASK ID, date and status, plus a compact Common header. Preserve existing filenames, project language and header style. These optional examples are not new mandatory project files.

Record project-pinned common from `PROJECT_PROFILE.yaml` / `COMMON_LOCK.json` and runtime observed at TASK START (for example installed `agents-common version --verbose`). Keep source pointers for each; never infer installed runtime from a project lock or infer RC/build fingerprint from VERSION. If sources conflict, record both and the unresolved conflict rather than selecting silently. UNKNOWN is a valid value, with the unavailable source/reason stated. Fingerprint is optional and only included when independently observed.

```markdown
**Common:** project-pinned `5.4.1` (`COMMON_LOCK.json`); runtime-observed `5.4.2` (`agents-common version --verbose at TASK START`).
```

Equal versions can share a compact line while retaining distinct sources:

```markdown
**Common:** project-pinned = runtime-observed `5.4.2` (`COMMON_LOCK.json`; `agents-common version --verbose at TASK START`).
```

```markdown
**Common:** project-pinned `5.4.1` (`PROJECT_PROFILE.yaml`); runtime-observed `UNKNOWN` (`CLI unavailable at TASK START`).
```

Freeze these observations at TASK time; reopening a historical REPORT does not refresh its header. If common changes during a TASK, preserve initial observations and add phase-labelled headers describing which work used each pair:

```markdown
**Common [implementation]:** project-pinned `5.4.1` (`COMMON_LOCK.json at start`); runtime-observed `5.4.2` (`CLI at start`).
**Common [validation after upgrade]:** project-pinned `5.4.3` (`COMMON_LOCK.json after apply`); runtime-observed `5.4.3` (`CLI after upgrade`).
```

The small companion `scripts/common_metadata.py --new-document PATH` checks only an explicitly new document's first 30 lines for a sourced header, including phased/equal/UNKNOWN cases. It is a header lint, not verification of source truth or a reason to scan/rewrite history. Its `render_common` helper accepts explicit observations without reading the current machine. Resolve missing metadata before final handoff; do not collect extra native usage merely to decorate a header. Optional TASK/REPORT skeletons live under `templates/documents/` and are not bootstrap outputs.
