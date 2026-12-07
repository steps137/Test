# PROJECT_STATE

## Текущий результат — 2026-12-07

По [TASK_014](../tasks/TASK_014_00_inline_formula_scroll.md) исправлена ложная горизонтальная полоса у короткой формулы V=V_0 в qm-barrier. Inline-CSS резервирует справа 2 px для служебной геометрии KaTeX, настоящее переполнение сохраняет прокрутку. База main@7495376, готовый HTML 2 487 448 байт, SHA-256 1532028c…d0c2. [REPORT_014](../reports/REPORT_014_00_inline_formula_scroll.md).

Сборка и 104 source-теста PASS. Авторская браузерная регрессия: исходный дефект обнаружен, после правки 14/14 PASS; короткие формулы при 18/36 CSS px и длинные неразрывные inline/display. Реальная карточка на 1280/360 px без полосы у всех семи формул; широкая страница проверена в обеих темах, снимок просмотрен. Независимая QA и нативные file://, physical keyboard/wheel, настоящий zoom, picker/drop, звук и вспомогательные технологии NOT_VERIFIED. CSS 36 px не считается настоящим zoom.

Состав поставки сохранён: 7 логических тестов, 412 карточек без удвоения Linux. Химия ru 86/5/24, педагогика ru 75/5/24, Linux ru/en по 66/6/28, QM 24/3/11 и 411 формул. KaTeX 0.19.1 с 20 WOFF2 автономен. Банки/парсер/vendor/API не менялись. Методические ограничения Linux/педагогики/химии действуют; предметная рецензия и калибровка химии не поручены.

Git main; локальные коммиты инструментом редактора, push владельцем. Common/managed/credentials/чужие untracked сохраняются; PLAN/DONE без решения владельца не закрывать. Повторные download-проверки запрещены владельцем.

Команды: node scripts/build.cjs; node --test tests/*.test.cjs; node scripts/check-docs.cjs. Браузерная регрессия [formula-overflow.js](../../tests/browser/formula-overflow.js) выполняется через browser_evaluate в готовой странице. Python отсутствует, Common CLI runtime UNKNOWN. Следующий самостоятельный шаг — владельческая нативная проверка обновлённого HTML в новом корневом чате. [Контекст](PROJECT_CONTEXT.md), [архитектура](../architecture/modules/flashcards.md), [UI](../contracts/ui.md), [SPEC](../spec/flashcards.md).
