# Appendix A. Format adaptive-cards-v6

**Edition:** 6.9

V6 extends strict v5 with a local Theory Library, ordered article references and safe Markdown only in article Body. It retains English headings, Skill, all five metadata fields, the literal-dollar escape, v5 vector primitives and label restrictions. Old text does not acquire Markdown. A v6 parser is required. Field headings and reserved labels are fixed English tokens whatever the card language.

## A.1. File and metadata

UTF-8 Markdown, at most 2 MiB. The first non-empty line is `---`, then flat metadata and a closing `---`. Required: `title`, `format: adaptive-cards-v6`, `subject`, `topic`, `education_level`. A value is a string of 1–200 characters: plain (no leading YAML special characters, no `: ` or ` #`), a JSON string in double quotes, or a single-quoted string with inner quotes doubled. No duplicates, unknown keys, comments, nesting, tags, anchors or multiline values. Keys are case-sensitive.

## A.2. Topics and cards

Up to 100 topics and 2000 cards. Topic: `# topic-id | Title` (title up to 200 characters). Card: `## card-id | N`, N an integer 1–5. All IDs (topics, cards, skills, options, figures, shapes) match `[a-z][a-z0-9-]{0,63}`; topic IDs are unique among topics, card IDs among cards. Blank lines outside multiline fields are ignored.

Card fields, strictly in this order:

| Field | Content |
|---|---|
| `### Skill` | One line `skill-id \| skill statement` (statement 1–200 characters). Within a bank, all cards with the same skill-id carry an identical statement. IDs are scoped to that bank; matching IDs in separate banks do not establish equivalent competence. Neither ID nor statement is shown before answering. |
| `### Question` | Non-empty multiline text, 1–12000 characters. |
| `### Options` | 2–6 records `id \| text`, with optional multiline continuations; ID unique in the card, text 1–2000 characters; option texts are distinct after trimming. |
| `### Answer` | One line: the ID of an existing option. |
| `### Hint` | Text up to 12000 characters, or exactly `—` (no hint). |
| `### Theory` | One line of 1–8 unique local article IDs, separated by exactly `, `, in reading order. |
| `### Explanation` | Non-empty text, 1–12000 characters. |
| `### Errors` | For each and only each wrong option, one record `id \| review`, with optional multiline continuations (1–2000 characters). |
| `### Figures` | A strict JSON array (A.4); `[]` if there are no figures. |

The record separator is the first ` | ` (or ` |` at the end of an empty record header); later vertical bars are text. In Options and Errors an unprotected record header starts the next entry. Outside fenced code, a line in a multiline field must not start with a Markdown heading, `---`, a record `id | text` (including with a leading `- `), or the reserved labels `Skill:`, `Question:`, `Options:`, `Answer:`, `Hint:`, `Theory:`, `Explanation:`, `Errors:`, `Figures:`, `Format:`. No extra fields or stray text.

## A.3. Text, code and formulas

Question, Options, Hint, Explanation and Errors support code spans and fenced code blocks in addition to formulas. Other card Markdown, raw HTML and links remain literal text. Article Body follows A.7.

Use inline backticks for short commands, paths and variable names: `echo $HOME`. To include backticks themselves, surround the fragment with a longer matching run, for example ``echo `date` `` (the spaces here are literal). Inline code cannot span lines. For a script, command sequence or output, use a fenced code block on separate lines. Put a blank line before and after the block to separate it from prose; preserve all meaningful indentation and line breaks:

````markdown
What does this program print?

```py
print(2+2)
```

Explain the result.
````

Use at least three backticks or tildes. The closing fence must have exactly the same character and length, with no language or other text; trailing spaces are allowed. An optional language identifier follows the opening fence, with or without spaces: `py`, `python`, `bash`, `sh`, `text`, `c++`, etc. It may contain only ASCII letters, digits, `_`, `+`, `#`, `.`, `-`. The identifier is retained as code metadata; it does not execute code or guarantee coloured syntax highlighting. Blocks are monospaced, separated from prose and scroll locally when long. Do not use screenshots instead of selectable code.

Within code, `$`, backslashes, `<script>`, Markdown headings and record-like lines are entirely literal: **do not escape `$` as `\$`**. An unclosed fence or inline code span rejects the import. Surround literal backticks with a longer delimiter when needed. Outside code, mathematical formulas and dollar escaping follow the rules below.

For an option or error review, write the record ID once, then continue its text on subsequent lines. An empty first line after `id |` is allowed when code follows. The next record or field heading ends the entry outside code. For example:

````markdown
### Options
a |

```bash
grep ERROR app.log | wc -l
```

b | `wc -l app.log`
````

The first example's pipe is shell code; it does not create another option. Multiline records keep the 2000-character limit, including Markdown markers. Use the same presentation for all options of a similar kind so formatting does not reveal the key.

Mathematics goes in `$...$` (inline) or `$$...$$` (display); do not mix them within one formula. A literal dollar sign outside code or formulas is `\$`, for example `Cost: \$5`. V6 uses the bundled KaTeX 0.19.1 mathematical typesetter, without internet access. A formula is non-empty, up to 1000 characters, with at most 20 nested groups (including braces, `\left` and environments). Expansion is limited to 1000 operations and explicit dimensions to 10 em. Invalid syntax, unknown commands, empty groups and empty `\text{}` reject the entire candidate bank before the current one is replaced.

Use actual LaTeX in every visible mathematical field, including answer options and articles. Write `\frac{1}{\sqrt{2}}` instead of plain `1/√2`, `x^{2}` instead of Unicode superscripts, `\psi`, `\hbar`, `\hat{H}`, `\langle x\rangle`, and `\lvert\psi\rangle` for quantum notation. Use `\sin`, `\cos`, `\exp`, `\ln`, `\log`, `\sum`, `\int`, `\partial`, `\mathrm{d}`, and upright units such as `\mathrm{m}` or `\text{м}`; Cyrillic text inside mathematics belongs in `\text{...}`. Indices use `_`, powers use `^`, scalable paired delimiters use `\left`/`\right`, and spacing uses `\,`, `\;`, `\!` or `\quad`. Standard Greek letters, relations, fractions, roots, accents, mathematical alphabets, and `matrix`, `pmatrix`, `bmatrix`, `cases`, `aligned` environments are available. Matrices separate columns by `&` and rows by `\\`. Optional packages such as chemistry extensions are not installed. HTML, resource/link commands, macro definitions and external packages are forbidden, including `\href`, `\url`, `\includegraphics`, `\htmlClass`, `\htmlStyle`, `\def`, `\newcommand`, `\input` and `\require`.

Keep short mathematics inline; use display mode for substantial equations or aligned derivations. Do not manually simulate formulas with slashes, Unicode subscripts or spaced characters. Inside Markdown tables use `\lvert`/`\rvert`/`\vert` instead of literal `|`. Figure JSON labels remain short literal text and do not interpret LaTeX. Examples: `$S=\frac{ah}{2}$`, `$c=\sqrt{a^2+b^2}$`, `$$P(a\le x\le b)=\int_a^b\lvert\psi(x)\rvert^2\,\mathrm{d}x$$`.

## A.4. Figures

The figures block is one JSON array per card: up to 100000 characters, nesting depth up to 12, no comments, duplicate keys, fences or introductory text; 0–15 figures.

A figure object has exactly `id`, `target`, `description`, `shapes`. `id` and `target` are unique within the card. Targets: `question`, `option:<id>`, `hint` (only if the hint is not `—`), `explanation`, `error:<wrong option id>`. Question and option figures are shown with the item; the others only with their material. `description` is single-line text of 1–240 characters. Figure text contains no `<`, `>`, control characters, line breaks, HTML, URLs or code.

`shapes` holds 1–80 shapes with IDs unique in the figure. Coordinates run 0…100, x to the right, y up; a point is `[x,y]` of two finite numbers.

| type | Required fields | Constraints |
|---|---|---|
| `point` | `at` | A single point. |
| `line` | `from`, `to` | Length at least 0.01. |
| `arrow` | `from`, `to` | Points toward `to`; length at least 0.01. |
| `polygon` | `points` | 3–120 points, closed outline. |
| `polyline` | `points` | 2–120 points, open path (including data plots). |
| `circle` | `center`, `radius` | Radius 0.1–50; whole circle inside the field. |
| `arc` | `center`, `radius`, `start`, `end` | Radius 0.1–50, carrier circle inside the field; angles in degrees counter-clockwise from the positive x-axis, each −720…720; 0 < end − start ≤ 360. |
| `label` | `at`, `text` | Centre within 5–95; text 1–24 characters, horizontal. |
| `axes` | `origin`, `x`, `y` | `x` and `y` are start/end coordinate pairs; `origin` strictly inside both ranges. Ticks and axis titles are labels. |

Style: every shape accepts `color` — `ink` (main text colour, default), `accent` (interface accent), `muted` (secondary), `red`, `blue`. Every shape except `label` accepts `dashed` (default `false`) and `strokeWidth` — `1`, `1.5` (default) or `2.5` CSS px, not scaled with the figure. Only `polygon` and `circle` accept `fill` — `none` (default), `soft` (soft theme background), `red`, `blue`. `red` and `blue` stay red and blue in both themes; `accent` and `soft` depend on the theme. Other values, CSS colours and unknown keys are forbidden. Stroke width must not be the only carrier of meaning.

Constructions: `{"id":…,"type":"reflect","source":…,"axis":[[x1,y1],[x2,y2]]}` or `{"id":…,"type":"rotate","source":…,"center":[x,y],"angle":a}`. `source` is a previously declared shape or construction of the same figure, not `axes`; forward references, expressions and loops are forbidden. Axis points are distinct (squared distance at least 0.01); the axis is an infinite line. The angle is −360…360°, positive counter-clockwise. The result stays within 0…100 and inherits the source's type and style, which cannot be overridden. Labels stay horizontal; reflecting an arc swaps its ends and keeps a positive sweep.

## A.5. Compatibility

The app accepts only `adaptive-cards-v6`; earlier and future format versions are rejected before replacing the active test. Do not relabel older banks automatically: moving from v2–v4 to v6 assigns skills and designs articles; moving from v5 designs the article library. A reworked item keeps its ID; a replacement item gets a new one. Never convert old scores arithmetically — re-rate them by meaning. Code markup extends v6 without changing existing plain-text cards; it does not make older formats importable.

## A.6. Display of materials

The v6 app contract is as follows; claim implementation or acceptance only after checking the actual app. In learning mode the hint is available before answering and after a wrong or unknown answer; after a correct submitted answer it is disabled. Theory and solution are available after the attempt. In diagnostic mode materials appear only in the results. Opening an available hint before submission marks the current attempt as assisted, while leaving the selected option, current score, target difficulty and success streak unchanged. On submission, an assisted answer is included in attempted/correct/wrong/unknown totals and visibly identified, but excluded from the separate independent-answer statistics; it neither raises nor lowers target difficulty nor changes the existing success streak. An independent wrong/unknown answer retains the normal downward adaptation. Opening materials after an answer or in results never changes that recorded answer's independence. These attempt rules apply across supported bank versions; the bank file does not store a learner's attempt state. Skill IDs/statements are not rendered before answering, and skill-based related-item selection is not required by this format. The hint window shows only the hint and its figure; the theory window opens one article directly or shows an ordered list for several links, with a return-to-list route. Titles and content are absent from DOM until access is allowed. Article navigation, closing and reopening leave the answer and adaptation unchanged. If the app rejects a file, do not guess a fix: report the exact error and confirm the schema with the app owner.

## A.7. Theory Library and Body grammar

After the final card, write exactly one terminal section `# Theory Library`. It contains 1–200 articles. Each article has `## article-id | Title` (title 1–200 characters), then exactly `### Body`, its text, `### Figures`, and a strict JSON array. No topic or card follows the library. Article IDs use the normal ID grammar and are unique in a separate article namespace. References are local, ordered and duplicate-free. Resolve every reference after reading the entire document; any failure rejects the bank before active state changes. Unused articles are permitted but must be justified in notes.

Body has 1–12000 characters. The existing 2 MiB whole-file, formula and figure limits remain. Up to 4000 AST nodes (the parser's block/inline records and arrays), inline emphasis depth 4, 200 articles and 8 references per card are technical bounds, not recommended lesson lengths. An article owns up to 15 figures. Each figure has exactly `id, description, shapes`, without target/caption, and uses A.4 geometry. IDs are unique inside the article, not across the whole bank. Use a standalone line `![figure:local-id]` to place each figure exactly once. Unknown, repeated or missing placements are errors. Card target theory is forbidden in v6.

Supported Body Markdown is deliberately bounded:

- Blank-line-separated paragraphs; ordinary newlines within a paragraph become spaces. Internal headings are only `#### Title`, `##### Title`, `###### Title`.
- Paired `**strong**` and `*emphasis*`; unmatched markers are literal. Runs of three or more stars are literal; nested emphasis uses separate markers with text between them. Code and formulas are opaque to emphasis.
- Flat bullet lines `- text` or numbered lines starting at `1. text` and continuing consecutively. No indented or nested blocks.
- Quotes use `> text`; consecutive quote lines form one block. Nested quotes are rejected.
- Tables have outer pipes on every row: `| A | B |`, a same-width separator `| --- | --- |`, then equal-width data rows. At most 20 columns and 200 data rows. Alignment colons are unsupported. A literal pipe cannot occur inside a cell, even in code; use the supported formula command `\vert` where suitable.
- Article inline code uses one pair of backticks on one line, with nonempty content. Fenced code follows A.3, with the optional language identifier and matching closing delimiter. Everything inside is literal, including dollars, headings and figure markers. Code is never executed.
- Formulas use A.3, with display formulas allowed to span lines. Figure-placement markers inside a formula are rejected; other code/heading-like characters do not become document structure and remain subject to formula validation. Outside code, malformed formula delimiters reject the document.

Article field markers and headers inside fenced code or a display formula do not terminate Body. The exact unprotected `### Figures` ends it. Other structural headings #–###, `---`, malformed fences/tables/figure markers and nested/indented blocks are rejected. Unsupported inline syntax, links, remote images and raw HTML remain literal text: no HTML/SVG/CSS parsing, clickable resource or external request is created. Content uses only permitted DOM nodes and validated formulas/vectors. Errors identify the article/card and a line or Body-relative location; they preserve the previously active bank, answers and source name. Tables, code and long formulas scroll within the dialog.

For example, an article about the file format can quote a figure marker inline. In the excerpt below, the fenced lines, including the apparent field boundaries, are literal code. The final unquoted `### Figures` ends the Body.

````markdown
### Body
A marker such as `![figure:absent]` can be quoted as data.

```text
### Figures
# Theory Library
## not-an-article | Literal
![figure:absent]
$not-a-formula
<script>literal</script>
```
### Figures
[]
````

