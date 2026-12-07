# TASK_013: органическая химия в готовых тестах

**Дата:** 2026-12-07. **Статус:** подключение и авторская проверка завершены.
**Common:** project-pinned `5.5.4` ([профиль](../../PROJECT_PROFILE.yaml), [lock](../../COMMON_LOCK.json)); runtime-observed `UNKNOWN` (`agents-common version --verbose`: Access is denied при старте).

## Запрос и границы

Подключить предоставленный владельцем [русский набор органической химии](../../app/tests/chem-organic-high-ru.md) к готовым тестам. Основной агент — владелец интеграции. База `main@d84c2cb5b53edaa01ec9d3aed71d330fe202855a`, отслеживаемые файлы изначально чистые. Набор изначально untracked; остальные untracked, Common, настройки, книги и исторические документы сохраняются.

Переиспользуются публичный парсер v6 и сборщик каталога, без новых зависимостей и изменения API/UI. Область записи: каталог, его source-тест, проверка документов, сведения о подключении, автономный HTML, актуальное описание состава, SPEC/контекст и единый отчёт. Авторский текст сохраняется побайтово; предметная рецензия и калибровка сложности не поручены.

## Приёмка

- Набор проходит полный разбор v6: 86 карточек, 5 подтем, 24 статьи; все ссылки и рисунки валидны.
- Каталог содержит отдельный `chem-organic-high`, язык ru, метаданные из источника; прежние наборы сохранены.
- Готовый HTML включает набор без чтения соседних файлов; в preview доступны выбор, старт, ответ и материалы.
- Сборка, source-тесты и механические проверки документов проходят; исходный SHA-256 `7ac519f6909a29e3eef18d149a0f5f94b5f3bc4a78561d4c8b99cc665ca65292` сохраняется.

Проверка основным агентом не является независимой приёмкой. Для добавления данных без изменения формата, безопасности или алгоритмов отдельная обязательная независимая проверка не назначена; прежние нативные ограничения сохраняются. Скачивание инструкции повторно не проверять по указанию владельца. PLAN/DONE не закрывать.

TASK START: scope=continuation/local; task_kinds=bounded-task, code-implementation, web-implementation, code-regression, product-qa, document-writing, report-writing, context-maintenance, architecture-maintenance, spec-maintenance; origin=user-scope-inference; session_history_state=fresh; root_session_control=unavailable; usage_mode=user-session. Контекст: [PROJECT_CONTEXT](../context/PROJECT_CONTEXT.md), [STATE](../context/PROJECT_STATE.md), [Module Card](../architecture/modules/flashcards.md), [формат](../contracts/card-format.md).

Итог и ограничения: [REPORT_013](../reports/REPORT_013_00_organic_chemistry_catalog.md).
