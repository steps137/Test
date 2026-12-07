# TASK_016 — исправление замечаний к банку LLM

Дата: 2026-12-07. Статус: COMPLETE для исправлений и адресной самопроверки; независимая предметная приёмка NOT_VERIFIED.

**Common:** project-pinned `5.5.4` ([профиль](../../PROJECT_PROFILE.yaml), [lock](../../COMMON_LOCK.json)); runtime-observed `UNKNOWN` — CLI в этой задаче не запускался.

## Запрос и границы

Владелец поручил устранить R1–R9 из [REPORT_015](../reports/REPORT_015_00_llm_bank_review.md) и пересобрать HTML. Исполнение здесь прямо разрешено. База main@d5e0a237df75e89ba19e4d833b06ad6c8a542e6e; отслеживаемые файлы чистые, исходные посторонние untracked сохраняются. Это новая задача исправления результатов предыдущей рецензии; исторический REPORT_015 не переписывается.

Владение: банк LLM, его заметки, готовый HTML, затронутый snapshot исходных тестов, свидетельства и текущая документация. Состав 126 карточек/4 подтем/26 статей, идентификаторы, уровни, ключи и связи сохранить. Разрешены уточнения условий, редактура вариантов/объяснений/ошибок и подписей рисунка. Формат, API, UI-исходники, другие банки, Common и PLAN/DONE не менять. Скачивание не проверять.

## Приёмка

1. R1: все сравниваемые стратегии имеют заданные вероятности; независимость и правило ничьей явны; ключ проверяется точным расчётом. Согласовать вопрос, Errors и статью.
2. R2: переработать варианты новых карточек без удлинения ради объёма; одинаково учитывать смысловую правдоподобность и длину, устранить преимущество выбора самого длинного варианта. Пересчитать распределение рангов длины на тех же 50 ID.
3. R3–R9: уточнить Structured Outputs, окно/рисунок, наследование контекста и стоимость субагентов, temperature 0, конфликты Git/очередь слияний, предпосылки кэша и статистические выводы. Проверить связанные вопросы, Errors, статьи и подписи.
4. Проверить структуру и точное встраивание исходника, неизменность прочих банков, воспроизводимость сборки и все существующие source-тесты; актуализировать snapshot только после содержательной проверки diff.
5. Проверить исправленные материалы в готовом HTML через preview. Независимую QA и нативные каналы не подменять самопроверкой; перечислить ограничения. Записать результат R1–R9 в [один REPORT](../reports/REPORT_016_00_llm_bank_fixes.md), обновить заметки/STATE/CONTEXT/HISTORY и локально зафиксировать проверенный состав через редактор.

## Маршрут и готовность

Модуль flashcards: [Module Card](../architecture/modules/flashcards.md), [формат](../contracts/card-format.md). Reuse parseDocument, assemble, Node test runner и Nimbalyst preview; новых зависимостей нет. Навыки прочитаны в текущем контексте: workflow-task, docs-writing/docs-markdown/docs-report, code-development/code-style-web, code-testing/qa-testing, context-management/architecture-docs. Виды работ: bounded-task, document-writing, report-writing, code-implementation, web-implementation, code-regression, product-qa, context-maintenance, architecture-maintenance; origin=user-scope-inference. Работа основного агента без субагентов. Session history continuing, root session control unavailable, usage_mode=user-session.

Результаты R1–R9 и точные границы проверки — в [REPORT_016](../reports/REPORT_016_00_llm_bank_fixes.md).
