# GitHub mathematical expressions

Use this branch when the delivery target is GitHub Markdown. GitHub uses MathJax;
local preview is a different renderer. Its [official syntax guide](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/writing-mathematical-expressions)
documents dollar-delimited inline/display math and fenced `math` blocks (checked
2026-10-29). Follow the project's `$...$` / `$$...$$` convention by default.

Start with a small portable subset: superscripts/subscripts, `\frac`, `\sqrt`,
Greek letters, `\sum`, `\mathrm`, `\lvert`/`\rvert`, `\left`/`\right` and `\,`.
This is a conservative authoring choice, not a claim that other macros are banned.
Keep custom macros/packages out of portable documents unless the target render
has been checked. `\operatorname{...}` is not categorically forbidden: test its
actual expression and surrounding Markdown; use defined text or `\mathrm{...}`
where that conveys the intended meaning clearly.

In tables avoid literal pipe characters in formulas; move complex formulas outside
tables. Keep Markdown links outside math and escape literal currency dollar signs
where they collide with delimiters. Check a representative inline formula, display
formula, table cell and nearby link in the actual GitHub rendered document.
If no target render was observed, report GITHUB_RENDER_NOT_VERIFIED; syntax lint
and local rendering do not establish GitHub acceptance. Renderer behavior can
change; do not turn an observed macro issue into a permanent blacklist.
