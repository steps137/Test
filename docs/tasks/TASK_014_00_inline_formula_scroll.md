# TASK_014: лишняя прокрутка короткой формулы

**Дата:** 2026-12-07. **Статус:** исправление и авторская preview-проверка завершены.
**Common:** project-pinned `5.5.4` ([профиль](../../PROJECT_PROFILE.yaml), [lock](../../COMMON_LOCK.json)); runtime-observed `UNKNOWN` (CLI в этой сессии вернул Access is denied; повторный обход не выполнялся).

## Запрос и границы

Исправить горизонтальную полосу у короткой формулы `V=V_0` в [квантовой механике](../../app/tests/quantum-mechanics-ru.md), карточка `qm-barrier`. База `main@74953762de4135a42855b46b65fc3588ce18c1d1`; отслеживаемые файлы чистые, изначальные untracked сохраняются. Основной агент владеет исправлением и интеграцией.

Область: CSS формул, браузерная регрессия, пересобранный HTML и относящиеся документы. Банки, парсер, KaTeX vendor и API не менять. Решение extend существующих стилей; библиотеки/зависимости не добавлять. Для небольшой правки обязательная независимая QA не назначена; авторскую проверку не выдавать за независимую.

## Приёмка и локальный UI Contract

- Отображение `qm-barrier` через каталог и просмотр карточек: короткие формулы не имеют прокрутки, базовая линия/индексы сохранены.
- Небольшой запас справа учитывает служебный 2 px элемент KaTeX; нет скрытия переполнения вместо исправления.
- Действительно длинные inline/display-выражения прокручиваются внутри и не расширяют страницу.
- Проверить 18/36 CSS px в изолированной браузерной регрессии и реальную карточку при 1280/360 px; две темы и один снимок финальной карточки. CSS-масштаб не считать настоящим browser zoom.
- Сборка/source-тесты/документы проходят. Нативные file://, physical keyboard/wheel и zoom остаются за пределами доступной проверки. Download-проверки не повторять.

TASK START: scope=continuation/local; task_kinds=bounded-task, code-implementation, web-implementation, code-regression, product-qa, ui-design, document-writing, report-writing, context-maintenance, architecture-maintenance, spec-maintenance; origin=user-scope-inference; session_history_state=continuing; root_session_control=unavailable; usage_mode=user-session. Контекст: [PROJECT_CONTEXT](../context/PROJECT_CONTEXT.md), [STATE](../context/PROJECT_STATE.md), [UI](../contracts/ui.md), [Module Card](../architecture/modules/flashcards.md).

Результаты: [REPORT_014](../reports/REPORT_014_00_inline_formula_scroll.md).
