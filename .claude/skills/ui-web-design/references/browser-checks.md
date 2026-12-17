# Component and control-pair checks

This ready-to-use instruction is part of the skill and requires neither installed ui-design/qa-testing nor the source project. Read [SKILL.md](../SKILL.md), the [component contract](components.md) and this file before checking. Record actual reading/actions separately from file presence.

## Delivery, then browser

Run local verification and the server using [README](../README.md). Record the SHA-256 of [manifest.json](../manifest.json), candidate version, environment, FILE result and HTTP result. Their success does not imply browser acceptance. If a browser is unavailable, stop only the browser part: rendering/actions stay NOT_OBSERVABLE/NOT_VERIFIED; structural checks continue.

With a browser, open the actual workshop or consuming application. Record browser/version, viewport in CSS px, actual zoom, theme/density, font readiness and initial field values. The independent reviewer must not be the author of the change. Cover complete comparable families:

| Family | Action and evidence |
| --- | --- |
| Fields/toolbar | Compare label/frame top, bottom and baseline, long labels/helpers, reset wrapping; screenshot and computed border-box/padding/line-height |
| Actions/information | Distinguish action/field/status/chip before hover; check default/hover/pressed/disabled/focus; measure glyph, frame and hit target separately |
| Status/table | All four labels share column geometry; progress keeps meaningful length; section heading/theads/data are distinct; scrolling is local |
| Adjacent panels | Shared header/body/footer lines with long heading/footer, no action, and after splitter changes |
| Text/icons | Five roles, actual foreground/background pairs and contrast; normal-scale reading; text/icon-button optics; two quote depths without shrinking text |
| Behavior | Theme/density with edited field/open dialog, Escape/focus return, storage denied/corrupt/reload/bfcache; native pointer/keyboard splitter commit/cancel/blur/Home/End/Shift/reset |

For kit/workshop acceptance, check all five themes at compact density at 360/768/1440 CSS px and actual 200% browser zoom; select other density states by risk. For a consuming application, check its supported styles and actual compositions rather than requiring unused themes/widgets. CSS transform is not browser zoom. Check document overflow/clipping, accessible names, Tab/focus, console/network and local font loading. The standalone workshop does not certify another application's CSV or business filters.

## Blind pairs and rechecks

Open [pairs.html](../examples/pairs.html). **Before reading expected answers, save** each case's A/B difference, effect on reading/action, preference and evidence. Only then read [control-pairs.md](control-pairs.md). Record misses, false positives and side effects, then separately check the proposed corrected variant. Without a browser, visual defect detection remains unproven.

Original findings D00–D10 are traced in the [component map](components.md); five pairs cover D00/D01/D04/D07+D08/D06. Assign OPEN, PARTLY_FIXED, AWAITING_QA or CLOSED from the actual original action, not a successful source test. After a change obtain the new exact build and recheck the original trigger plus affected neighboring risks. List mandatory unverified criteria explicitly and exclude them from an overall PASS. See [acceptance.md](../acceptance.md) for skill limitations.
