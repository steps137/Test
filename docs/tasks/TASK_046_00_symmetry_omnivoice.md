# TASK_046 — Повернення голосу OmniVoice у «Симетрії»

17 грудня 2026 · Виправлення після відгуку про звучання

**Common:** project-pinned `5.6.1` (`PROJECT_PROFILE.yaml`, `COMMON_LOCK.json`); runtime-observed `UNKNOWN` (`agents-common version --verbose` повернула `Access is denied`).

Власник повідомив про погане звучання Piper у готовій «Симетрії». Для вибору надано два записи першого слайда. Власник обрав повторне озвучення всіх 11 слайдів через OmniVoice.

Джерело реплік — чинна [українська лекція](../../app/lectures/symmetry-ua.md). Відтворити параметри «Мір часу» в OmniVoice 0.2.1. Мова `uk`, голос `female, middle-aged`, швидкість `0.95`, 24 кроки, `seed=36`, обчислення `float32`. Вихідні критерії — 11 доріжок, 33 мітки, коректна прив’язка до сцен, відтворення у каталозі та в автономній лекції.

[Налаштування «Мір часу»](../reports/REPORT_036_00_lecture_pilot.md#среда-озвучки) · [Результат](../reports/REPORT_046_00_symmetry_omnivoice.md).
