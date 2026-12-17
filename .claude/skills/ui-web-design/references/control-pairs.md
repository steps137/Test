# Expected control-pair mapping

This document is the oracle: a recorded expected mapping for comparison with independent observation. Open it **after** saving observations from [pairs.html](../examples/pairs.html). Giving reviewers this map beforehand removes blindness. Visual detection is currently `NOT_VERIFIED`.

| Case | ID | Intentionally defective variant | Proposed-rule variant | Expected sign |
| --- | --- | --- | --- | --- |
| 1 | D00 | A | B | A includes helper text in a bottom-aligned container, so selects differ in height position. B shares label/control/helper tracks, preserving frame lines |
| 2 | D01 | B | A | B secondary text is both small and pale; A uses auxiliary role 14 px and theme color. Readability needs observation, contrast needs the actual color-pair calculation |
| 3 | D04 | A | B | A has four differently sized statuses; B uses shared column width, min-height and centering |
| 4 | D07,D08 | B | A | B calculates header/footer areas separately, misaligning internal lines; A shared subgrid expands its track to fit the longer neighbor |
| 5 | D06 | A | B | A uses glyph36 beside text and glyph12 in an icon button; B uses glyph20/24. Assess silhouette/weight/baseline as well as the number |

The page intentionally omits defect/fix labels and runtime logic. Initial setting: Clarity/compact. For another theme change only `html.dataset.theme`, recording it; use `html.dataset.density` for density. Start on desktop, then a narrow viewport: one-column reflow can remove comparable lines without fixing the desktop defect.

Observation record: exact manifest/hash, browser/version, viewport/zoom, theme/density, case/variant, visible symptom, reading/action impact, preference, screenshot/measurement. After saving, compare with the map: detected / missed / side effect / not observable. Check the proposed variant separately; detecting a defect does not establish acceptance. Investigate discrepancies on the exact build; do not alter observations to match expectations.

D02/D03/D05/D09/D10 are traced in [components.md](components.md) and the intended workshop: action/information, button/select/input row, table hierarchy, frame gaps and cascade separation. They are not a sixth control pair. Until an actual browser pass, this map records author intent rather than successful independent detection.
