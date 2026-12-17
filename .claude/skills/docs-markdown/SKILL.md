---
name: docs-markdown
description: "Validate technical Markdown syntax, links, tables, formulas and rendering. Use for formatting/render checks; prose structure belongs to docs-writing and evidence-backed REPORTs to docs-report."
---

# Technical Markdown

For GitHub-targeted formulas read [GitHub math](references/github-math.md);
local syntax checks do not prove target rendering.

Use this skill for technical Markdown documents.

For reader-facing prose apply docs-writing; this skill owns Markdown/LaTeX syntax and layout, not the full exposition checklist. Check the final assembled text, including first-use terms in tables/captions, through docs-writing. For substantial reports apply docs-report's one-report and scope rules.

## General layout

- Use `$...$` for inline LaTeX and `$$...$$` for display LaTeX.
- Do not use `\(...\)` or `\[...\]`.
- Do not put `---` between ordinary sections; a single separator may be used immediately after a document header when appropriate.
- Avoid isolated one-symbol display formulas or very short one-line paragraphs when inline text is clearer.
- Keep the document vertically compact without sacrificing readability.
- Avoid section numbering in editable `SKILL.md`, `AGENTS.md`, and `STUDY` documents. Numbering is acceptable in stable `REPORT` documents when useful.

## Formula typography

- Inside Markdown tables, never use a literal `|` inside LaTeX because it conflicts with table delimiters. Use `\lvert`, `\rvert`, `\vert`, `\mid`, etc.
- Long program variable/parameter/signal names in formulas must be upright with `\mathrm{...}`, e.g. `$\mathrm{yawTarDot}$`, `$K_{\mathrm{yawTarDot}}$`.
- When a variable/coefficient is followed by parentheses as multiplication rather than a function call, add a thin separator where helpful, e.g. `$\omega\,(x-\hat{x})$`.
- Avoid a period immediately after a long display equation. Keep a comma when punctuation/grammar requires continuation.
- Use `\boxed{...}` sparingly, mainly for definitions or truly important conclusions; do not box a sequence of equations.
- Avoid visually awkward dotted hats such as `\dot{\hat{x}}` on the left side when an equivalent clearer notation is available and the document already defines it.

## Tables and code

- Keep tables readable; move long derivations outside a table.
- Use fenced code blocks with a language tag where practical.
- Do not place huge generated outputs or raw datasets in the document.

## Claims

Do not change technical meaning merely to improve prose. Preserve numerical values, uncertainty, causal qualifiers, and distinction between observation, interpretation, and recommendation.


## Repository links and images

- Persistent project documents should use repository-relative Markdown links so they remain valid across machines and drive letters.
- Do not store local machine-specific absolute paths in reports/architecture documents unless the document is explicitly machine-specific.
- For a small number of important visual artifacts, embed them with relative image links so they render in VS Code Markdown Preview.
- For large image/asset sets, embed a representative contact sheet or preview and link to the asset directory instead of listing every file.
