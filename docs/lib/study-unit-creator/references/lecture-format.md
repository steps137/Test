# Lecture format

## Supported `lecture-v1` format

Each block contains one complete SVG state, a caption, narration, and an accessible description. The player switches between those states. For slides built from separate text, formulas, or callouts, use [lecture-v2](#lecture-v2-format).

### Markdown

The first line is `<!-- lecture-v1 -->`. Follow it with `bank: <id>`, `language: en|ua|ru|es`, and `# Lecture title`. Headings are `## id | Chapter title`, `### id | Slide title`, and `#### id | Block caption`. A lecture needs at least one chapter with a slide and a block. The hierarchy may contain multiple chapters, slides, and blocks.

An ID starts with a lowercase Latin letter and contains lowercase Latin letters, digits, and single hyphens between segments. The maximum length is 64 characters. Chapter and slide IDs share one namespace across the lecture. Block IDs are unique within their slide. In a paired lecture, chapter IDs match bank subtopic IDs. Markdown format validation alone does not establish that association.

After each block heading, provide one nonempty `> Narration` line, one nonempty `Alt: Accessible description` line, and one complete illustration in a fenced `svg` block. The player renders titles, captions, narration, and descriptions as literal text. Blank lines between fields are allowed. The parser accepts UTF-8 with or without a BOM, LF or CRLF, and up to 2,097,152 UTF-16 code units per file. [Example lecture](../examples/lecture-calendar-ua.md).

### SVG

Use one root `<svg>` with `xmlns="http://www.w3.org/2000/svg"` and four numbers in `viewBox`. The width and height in `viewBox` are positive. Supported children are `g`, `rect`, `circle`, `line`, `path`, and `text`. Groups can contain other permitted elements. Put text content inside `text`. Provide the accessible description outside the SVG with `Alt:`.

| Element or purpose | Attributes |
| --- | --- |
| `rect` | `x`, `y`, `width`, `height`, `rx`, `ry` |
| `circle` | `cx`, `cy`, `r` |
| `line` | `x1`, `y1`, `x2`, `y2` |
| `path` | `d` with commands `M Z L H V C S Q T A` in either case, with space- or comma-separated arguments |
| `text` | `x`, `y`, `dx`, `dy`, `text-anchor`, `font-size`, `font-family`, `font-weight` |
| Presentation | `fill`, `stroke`, `stroke-width`, `stroke-linecap`, `stroke-linejoin`, `opacity`, `fill-opacity`, `stroke-opacity` |

Coordinates and widths are unitless numbers within ±10,000. Sizes and stroke widths are nonnegative. Opacity ranges from 0 to 1. Colours use hex notation, the supported basic names, `none`, `transparent`, or `currentColor`. Use a local font family written in Latin letters, such as `sans-serif`. The five predefined XML entities are `amp`, `lt`, `gt`, `quot`, and `apos`. Limits per drawing are 32,768 UTF-16 code units, 256 elements, and 16 levels of nesting. Use only the listed static geometry and attributes.

### Preview

Each v1 block shows a complete illustration. Keep the `viewBox` and the coordinates of landmarks consistent within a slide. The player fits the drawing to a 16:10 stage while preserving its proportions. The caption is part of the composition. The **Text** panel shows the narration and highlights the current line.

Before each chapter's first authored slide, the player shows a 1.8-second title slide from the chapter title. In text mode, each block gets time at 150 words per minute plus 0.6 seconds for the image, with a minimum of 4 seconds. Run `node scripts/check-lecture.cjs "path/to/lecture.md"` from the skill folder to check the source. Inspect the rendered lecture when the player is available.

<a id="необязательная-озвучка"></a>

### Optional audio

Use one `<bank>-<language>--<slide>.wav` track per authored slide. Assemble and listen to the complete track, then record the start of each actual line in milliseconds. The `<bank>-<language>.media.json` manifest contains `version: 1` and a `slides` object keyed by slide ID. Each entry contains `sceneSha256`, `audioSha256`, the positive actual `durationMs`, and a `marks` array in block order. Each mark contains `blockId` and numeric `startMs`. Start times are nonnegative, strictly increasing, and less than the duration.

```json
{
  "version": 1,
  "slides": {
    "new-month": {
      "sceneSha256": "<scene sha256>",
      "audioSha256": "<WAV sha256>",
      "durationMs": 8400,
      "marks": [
        {"blockId": "last-day", "startMs": 160},
        {"blockId": "next-day", "startMs": 3650}
      ]
    }
  }
}
```

For `sceneSha256`, hash the UTF-8 bytes of the compact JSON array below using values returned by the [lecture parser](../src/lecture.js). The inner array contains all blocks in display order. Use the parser's canonical SVG. For `audioSha256`, hash the WAV bytes. Store both hashes as lowercase hexadecimal strings.

```javascript
[
  "lecture-v1", bankId, language, lectureTitle,
  chapterId, chapterTitle, slideId, slideTitle,
  [[blockId, caption, narration, alt, svg], /* remaining blocks */]
]
```

After changing the scene or audio, recheck the track, marks, and hashes. Markdown validation checks the source and SVG. Build and listening checks verify the WAV binding and alignment.

<a id="проект-формата-lecture-v2"></a>
<a id="формат-lecture-v2"></a>

## `lecture-v2` format

Chapters, slides, and steps give the order of the explanation. Individual slide elements can appear in multiple steps.

### Structure

- Start with `<!-- lecture-v2 -->`. The fields `bank:` and `language:`, the chapter, slide, and step headings, and their ID scopes follow v1. Each chapter corresponds to a bank subtopic when paired.
- Declare one or more elements before the first step. An element opens with `:::type id` or `:::type id | Title` on its own line and closes with `:::`. An element's ID is unique within its slide. Titles are literal. A `definition` requires a title. `text` and `definition` use the [theory article Body grammar](format-v6.md) with separate `figure` elements in place of article figure references. Lines beginning with `:::` are reserved for element boundaries.
- A `formula` contains one expression enclosed in `$$…$$`. The delimiters may be on separate lines. Local KaTeX applies the same limits as for v6 cards. A `figure` contains a nonempty `Alt:` line and an SVG fence under the [v1 SVG rules](#svg). An optional figure title becomes its caption.
- A step consists of `#### id | Caption`, a `> Narration` line, and `Show: id, id, …`. `Show` lists every visible element in display order. Unknown or repeated IDs and empty lists produce line errors. Each route to a step yields the same visible content. A contents link opens the first step of its slide.
- The default layout is one column. Place `Layout: split` before the first element to reserve the right column for one visible figure and put the other elements on the left in `Show` order. On narrow screens, the figure follows the other elements. A step with no figure uses the full width.

<a id="компоновка-доска"></a>

### Board layout

`Layout: board` gives elements stable positions. Add one or more `Row:` declarations. `Row: intro` places an element across the width of the row. `Row: diagram | equation, result` places the diagram on the left and the equation and result vertically on the right. The cells of a paired row are vertically centred. Formulas are centred within their cell and normally take the width of their content. Place each declared ID exactly once. At widths up to 679 CSS px, paired cells stack. The legacy syntax `Columns: left-id | right-id` still defines one two-column row with its original default styling.

- `Show` lists every visible block in the step. Hidden blocks reserve their space. For a cumulative explanation, repeat the IDs of earlier visible blocks.
- `Accent: blue|red|green|amber` after an element declaration assigns a colour role. Use `**…**` for bold text. Keep colour meanings consistent between drawings and related notation.
- `Style:` follows the optional `Accent`. `plain` displays ordinary text or math. `rule` gives a left rule, `wash` a fill, `panel` a framed fill, and `outline` a simple frame. With `Row:`, definitions default to `rule` and other elements to `plain`. Formulas accept `plain` and `outline`.
- For a figure, put `Labels: match` after the optional `Accent` and `Style` and before `Alt:` to size SVG labels to match the on-screen body text. Keep authored `font-size` values without `Labels` for a standalone SVG scene designed with larger text.
- A board SVG may add `data-part="id"` to a `g` directly inside `svg`. A part ID is unique within the figure. After `Show`, `Draw: figure.part, …` lists the visible named groups. Every listed part belongs to a figure in `Show`. With no `Draw`, the player displays the base geometry outside the named groups.
- After `Show` and an optional `Draw`, use `Focus: block, figure.part, …` for emphasis. Each block must be in `Show` and each part in `Draw`. Emphasis preserves layout dimensions. On moving back, the previous step's lists determine visibility and emphasis.

Example steps for a slide where `rule` spans the first row and `equation` sits beside `sketch`, an SVG with two named groups of forces.

```text
Layout: board
Row: rule
Row: sketch | equation

… element declarations …

#### vertical | Показываем вертикальные силы
> Сначала рассмотрим тяжесть и реакцию опоры.
Show: rule, sketch
Draw: sketch.vertical
Focus: sketch.vertical

#### horizontal | Добавляем горизонтальные силы и уравнение
> Тяга и сопротивление входят в сумму с разными знаками.
Show: rule, equation, sketch
Draw: sketch.vertical, sketch.horizontal
Focus: equation, sketch.horizontal
```

<a id="пример-слайда"></a>

### Example slide

````markdown
<!-- lecture-v2 -->
bank: physics-mechanics-hs
language: ru
# Механика — старшая школа

## kinematics | Кинематика
### velocity-on-axis | Скорость вдоль оси
:::definition projection | Проекция скорости
Знак проекции показывает направление движения вдоль выбранной оси.
:::

:::formula average
$$
\overline{v}_x = \frac{x_2-x_1}{t_2-t_1}
$$
:::

:::text example
Если координата за 2 с уменьшилась на 6 м, средняя проекция скорости равна −3 м/с.
:::

#### sign | Направление движения
> Сначала выбираем положительное направление оси, затем определяем знак перемещения.
Show: projection

#### calculation | Расчёт по координатам
> Делим изменение координаты на длительность интервала. Знак результата показывает, в какую сторону произошло перемещение.
Show: projection, average, example
````

### Playback and scene hashes

Audio marks point to the actual narration start using the step ID. Changes to the scene or to `Show` order require rechecking the audio binding.

Text-mode timing takes narration and newly shown text into account. A newly shown display formula adds 3.5 seconds and a newly shown figure adds 2 seconds. Learners can pause to read a difficult step. Run `node scripts/check-lecture.cjs "path/to/lecture.md"` from the skill folder for either Markdown version.

For v2 `sceneSha256`, hash the UTF-8 representation of the compact JSON below. Elements are in declaration order and steps in display order. The ordinary `layout` is `stack` or `split`. Use an empty string for an omitted element title. For text, callouts, and formulas, `content` is the validated Markdown with LF line endings and no surrounding blank lines. For a figure, `content` is `null` and `alt` and canonical `svg` are populated. Other elements use `null` for `alt` and `svg`.

```javascript
[
  "lecture-v2", bankId, language, lectureTitle,
  chapterId, chapterTitle, slideId, slideTitle, layout,
  [[id, type, title, content, alt, svg], /* remaining elements */],
  [[blockId, caption, narration, [elementId, /* remaining IDs */]], /* remaining steps */]
]
```

For `layout: board`, insert `rows` after `layout`. Each row is an array of one or two ID lists. In the legacy `Columns` layout, this field holds an array of two ID lists. After each element's `svg`, append `accent` or `null`. When the slide uses `Row` or any element specifies `Style` or `Labels`, append `style` and `labels` next, using `null` for omitted values. After each step's `Show` list, append `draw` and `focus`. Both default to empty lists. Canonical SVG includes the named part IDs.

The v1 scene hash uses its [original serialisation](#optional-audio).
