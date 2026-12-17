# Shared library discovery and publication

Before implementing a potentially reusable operation, search the project's
Architecture Routing Index. This applies to autonomous main developers, delegated
developers and QA runners. Choose **reuse / extend / adopt / new**, with a short
reason in the ordinary assignment or CHANGE PACKET. A current verified binding in
the same context can be reused for local fixes; a changed need requires a targeted
new search. A rule read or self-report alone does not prove the search happened.

Common supplies this helper and policy. The project owns its library implementations,
index, categories and public contracts. Put new shared implementations in the
project's library module and call its public interface from consumers; entity data
is input, not a branch by article/screen name. Do not copy implementations to callers.
Do not register every internal function. Existing external packages can be adopted
under the project's dependency rules; discovery does not install or execute them.

## Invoke without loading the full architecture skill

For Codex, use `.agents/skills/module-architecture/scripts/library.py`; for Claude,
use `.claude/skills/module-architecture/scripts/library.py` in the selected project.
Use its already authorized Python 3.11+ interpreter. Both providers receive the same
single source through the whole skill bundle. Base and software include the bundle;
base does not add the architect role. Reading this reference or calling the helper
does not activate architecture work or require reading its full SKILL.md.

```text
python PROVIDER_PATH/library.py browse --project ABS_PROJECT
python PROVIDER_PATH/library.py browse --project ABS_PROJECT --category data
python PROVIDER_PATH/library.py browse --project ABS_PROJECT --view operations
python PROVIDER_PATH/library.py browse --project ABS_PROJECT --view formats
python PROVIDER_PATH/library.py search --project ABS_PROJECT --operation render-table --input records --output markdown
python PROVIDER_PATH/library.py search --project ABS_PROJECT --query "таблица"
python PROVIDER_PATH/library.py show --project ABS_PROJECT --id project::table-renderer
python PROVIDER_PATH/library.py validate --project ABS_PROJECT
```

`browse` reveals immediate children (categories), or a bounded vocabulary page
(operations/formats). `search` uses exact structured IDs and casefolded AND-substring
text matching on ID/summary/aliases/category labels. The agent interprets the need,
then selects operations/formats; arbitrary natural-language understanding is not
promised. One `offers` record must satisfy all supplied operation/format filters.
Results are sorted by qualified stable ID. Category filtering includes descendants.

Default search shows CURRENT routes and verified tools. `--include-candidates`
also reveals stale/unknown/candidate declarations; readiness is separate from
possible usefulness. `show` returns the declaration and Module Card reference,
never bodies of source files, contracts or history. Read the selected public
contract before deciding suitability. A checked symbol/file is not runtime QA.

## Empty results, errors and limits

JSON `library-result-1` contains `status`, `completeness`, catalog revisions/hashes,
`total`, `returned`, `offset`, `next_offset`, `records`, `gaps`, `limits`; search
also gives `excluded_total`. Continue the same query with `--offset NEXT_OFFSET`.
Zero records on a later page do not mean zero total matches.

- `OK`: complete valid catalog with the reported result. A candidate still needs
  contract and evidence review; helper output does not authorize execution.
- `NO_MATCH`: no matching declaration in a complete catalog.
- `NO_SUITABLE`: declarations exist but formats/operation or readiness exclude them.
- `INCOMPLETE` / exit 3: missing catalog/binding, declared partial catalog or
  unsupported transitive dependency; do not conclude absence.
- `INVALID` / exit 2: malformed query/catalog, broken ref/entry point, unsafe path,
  duplicate ID, cycle or digest mismatch. No successful empty library is fabricated.

After an empty narrow search, do at most two targeted expansions: remove category,
then inspect constituent formats/adjacent operations or drop the assumed input/text
and include candidates. Markdown containing Mermaid is not itself Mermaid input;
absence of Markdown→SVG does not exclude a Mermaid renderer plus explicit extraction.
If still unsuitable, explain the limitation and choose extend/adopt/new or ask the
architect about a new operation. Do not turn an incomplete catalog into “new”.

Hard limits: 1 MiB per catalog; 2,000 capabilities; 200 modules; 128 entries per
category/operation/format vocabulary; category ancestry at most 12 parents; 8 aliases,
categories, contracts, offers, formats per offer, evidence refs and limitations per
record; IDs 64 characters; summary/limitations 160 characters; aliases 80; refs 240;
query 200. Default/max page 10 records, actual JSON at most 16,384 UTF-8 bytes;
the page shrinks with an explicit continuation if bytes require it. One declaration
is at most 7,168 UTF-8 bytes (detail budget 8,192 with local wrapper). No exact token,
price or general savings claim follows from character/byte limits.

## One normative Routing Index

Use `docs/architecture/ROUTING_INDEX.json` as the machine representation of the
existing Routing Index. Link it from architecture README; remove the equivalent
hand-maintained routing table. Module Cards retain human module contracts; tool
metadata is stored only in index capability declarations. Small projects may start
with empty lists and `completeness: partial`, then reconcile known public routes.
Common upgrade does not create or overwrite these project-owned files.

Required JSON fields (no unknown fields; duplicate JSON keys are invalid):

```json
{
  "schema_version": 1,
  "catalog": {"id": "project", "revision": "reviewed-revision", "completeness": "complete"},
  "modules": [{"id": "shared-tools", "card": "docs/architecture/shared-tools.md"}],
  "categories": [{"id": "data", "parent": null, "label": "Data / данные", "aliases": []}],
  "operations": [{"id": "render-table", "label": "Render table", "aliases": ["таблица"]}],
  "formats": [{"id": "records", "label": "Records", "aliases": []}, {"id": "markdown", "label": "Markdown", "aliases": []}],
  "capabilities": [{
    "id": "table-renderer", "kind": "tool", "summary": "Render records as a Markdown table",
    "owner": "shared-tools", "related": [], "contracts": ["docs/contracts/table.md"],
    "evidence_revision": "reviewed-revision", "freshness": "CURRENT",
    "aliases": ["таблица", "table"], "categories": ["data"],
    "tool": {
      "offers": [{"operation": "render-table", "inputs": ["records"], "outputs": ["markdown"]}],
      "entry_point": {"path": "shared_tools/tables.py", "symbol": "render_table"},
      "readiness": "verified", "verification_refs": ["tests/test_tables.py"],
      "limitations": ["Text cells only"]
    }
  }],
  "dependencies": []
}
```

IDs match `[a-z][a-z0-9-]{0,63}` and survive category moves. `kind: module` omits
`tool`. `freshness` is CURRENT/STALE/UNKNOWN; `readiness` candidate/verified, with
nonempty verification refs required for verified. Module IDs/owners and all
categories, operations and formats must exist. Refs are existing normalized
root-relative regular files, optional Markdown anchors for contracts/cards.
No traversal, links/junctions/reparse, hardlinks or absolute refs. Entry symbol is
an existing top-level Python function/class checked with AST, never imported;
other languages use file-only entry points. This is syntax, not runtime acceptance.

External package catalogs require `dependencies: [{"id": "package", "sha256":
"64 lowercase hex digits"}]` plus `--dependency package=ABS_PACKAGE_ROOT` supplied
by the caller. Only its canonical index is opened, digest and catalog ID must agree.
Maximum eight dependencies; no neighbor scanning, transitive discovery or execution.
Missing mapping is incomplete; unrecognized mapping or changed digest is invalid.
Qualified output IDs are `catalog::capability`; vocabulary IDs must have consistent
meaning across declared package catalogs (architect resolves collisions).

## Publish and escalate

For an existing operation/category, add implementation, public contract, declaration
and verification evidence together; run `validate` and focused tests before marking
verified. The next fresh executor must discover the publication without knowing ID.
Architect owns classification, operations, dependencies and publication rules; main
integrates. A new operation, ambiguous classification, duplicate capability or common
contract change needs a bounded architecture packet with no ordinary parent history.
Routine publication under accepted rules needs no architect call or separate report.
Keep project data out of Common's managed inventory; verify byte preservation on
upgrade and exact rollback. Text policy does not establish native chronology or isolation.
