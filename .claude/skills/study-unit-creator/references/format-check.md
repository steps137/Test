# Check the bank format

**Edition:** 6.9

Inspect the entire final Markdown file against the [adaptive-cards-v6 specification](format-v6.md).

- Verify the five required metadata keys, the `adaptive-cards-v6` format value, and the topic and card structure. Check headings, field order and separators against the specification. Put notes and delivery commentary in separate documents or messages.
- Check ID uniqueness in each scope. The key must name one option. The error reviews must cover exactly the wrong options. Theory references must resolve to existing articles, and figure targets must exist in the same card. Figure fields contain valid JSON arrays, including `[]` when empty.
- Check formulas, code fences, text limits and article markup under Appendix A. After a format edit, recheck all affected sections and their references.

With Node.js, run the application's read-only v6 validator from the project root or the extracted skill folder. The skill ZIP includes the command and its dependencies.

```sh
node scripts/check-card-bank.cjs "path/to/bank.md"
```

Exit code `0` and `Format OK` mean the parser accepted the file. Exit code `1` reports a file or format error, and `2` reports incorrect command usage. Record the result for the actual file revision. If the command cannot run, complete the specification inspection and record import as unverified. Report parser acceptance, rendering and content review separately.
