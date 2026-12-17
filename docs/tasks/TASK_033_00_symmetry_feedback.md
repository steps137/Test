# TASK_033 — Замечания к тесту «Симметрия»

**Дата** 2026-12-15. **Режим** Improve. [Результаты](../reports/REPORT_033_00_symmetry_feedback.md).

**Common:** project-pinned `5.5.7` (`PROJECT_PROFILE.yaml`, `COMMON_LOCK.json`); runtime-observed `UNKNOWN` (`agents-common --version` при старте вернула `Access is denied`).

Исправить оба языковых варианта теста для начальной школы по замечаниям владельца от 15 декабря. Исходная рабочая копия продолжает [TASK_032](TASK_032_00_symmetry_card_revisions.md), база Git — `main@5c0c12a`.

- В формулах, подписях и условиях обозначать именованную прямую отражения буквой m. Говорить «ось симметрии» при проверке симметрии фигуры, «прямая» при заданном отражении. Сократить текстовые описания рисунков в ответах.
- Добавить подсказки в `sym-on-axis` и `sym-half-turn`. Сделать варианты рисунками в `sym-half-shape`, `sym-segment-hinge` и `sym-segment-cross`.
- Добавить сетку и прямой вопрос о правоте Олены в `sym-false-axis`. Убрать рисунок из условия `sym-cut-hole` и точку O из `sym-tilted-pair`. Расширить шкалу в `sym-turn-off-center`, показать стороны квадрата в `sym-color-break`.
- Упростить условия `sym-one-axis-repair`, `sym-forced-fourth-axis`, `sym-turn-fixed`, `sym-letter-axis`, `sym-two-mirrors`, `sym-pattern-reverse`, `sym-shape-axes`, `sym-undo-move` и `sym-fold-axis-hole`. В `sym-mirror-order` показать B и пересчитать результат для двух точек. Переписать решение `sym-turn-center`.
- Использовать «малюнок» в украинских `sym-circle-axes`, `sym-letter-turn` и `sym-flag-turn`. Поднять `sym-one-axis-repair` до уровня 5 и удалить `sym-two-centers` в обеих версиях.

Перерешать затронутые карточки, сверить варианты, подсказки и рисунки. Проверить файлы валидатором v6 и паритетом сборки. Пересобрать автономный HTML и проверить изменённые состояния в браузере. Обновить количество карточек в каталожном тесте, документации и карте навыков.
