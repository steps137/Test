# Export tests and lectures as offline HTML

Use Node.js to embed validated Markdown in the bundled [HTML template](../assets/flashcards-template.html). Run the [build command](../scripts/build-study-unit.cjs) from the skill directory. A browser can open the result directly. Deliver the Markdown sources alongside the HTML.

```text
node scripts/build-study-unit.cjs --output "practice.html" --test "topic-ru.md"
node scripts/build-study-unit.cjs --output "lecture.html" --lecture "lesson.md"
node scripts/build-study-unit.cjs --output "study.html" --test "topic-ru.md" --lecture "lesson.md"
```

- Repeat `--test` for multiple banks or language versions. Use `<bank>-<en|ua|ru|es>.md` for bank filenames. The first supplied version of each bank sets its default language. Language versions of the same bank share the same structure and keys.
- For a pair, the lecture's `bank:` and `language:` match the ID and language of a supplied test, and every lecture chapter matches one of its subtopics. Repeat `--lecture` for different banks or language versions. A lecture-only build accepts one lecture and opens it on page load.
- Place checked WAV files and the `<bank>-<language>.media.json` manifest beside the Markdown if audio is supplied. The builder includes only tracks with matching hashes and cues. Other slides remain available in text mode. [Audio format](lecture-format.md#optional-audio).
- Use an unused output filename. Open the HTML after building it and check access to the requested materials. If it contains a linked lecture and bank, check the transition from the lecture to practice. Scripts, styles, fonts, and materials are embedded in the file.
