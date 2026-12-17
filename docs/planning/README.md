# Планирование проекта

Храните здесь исходные постановки. Один живой `docs/PROJECT_PLAN.md` содержит
крупные направления и задачи; подэтапы — только если полезны. Сразу после
названия идут этапы; служебную преамбулу и раздел «Правила» в PLAN не добавляйте.
Правила ведения остаются в skills, рабочая база и подробности — в контексте.
Задачи выбираются по этапу и тексту; сквозные PLAN-IDs не вводятся, необязательная
нумерация начинается с 1 внутри каждого этапа. Порядок задаёт последовательность. Существенные
зависимости и параллельность поясняются кратко. Дальние TASK заранее не создаются.
Изменения — по поручению владельца; идеи остаются предложениями.

Только подтверждение владельца закрывает TODO, с реальными короткими REPORT
ссылками в конце строки. Отдельно подтвердите перенос этапа/подэтапа в DONE;
отказ сохраняется в контексте. DONE после активных этапов хранит пункты, дату
и ссылки и находится в конце файла.
Ссылки `[(i)](путь#раздел)` ведут к существующему устойчивому контексту; прочитайте
пункт и родительский контекст перед продолжением, проверьте свежесть базы.
STATE — краткая навигация, CONTEXT — смысл и договорённости, HISTORY — вехи,
TASK/REPORT — поручения и доказательства. PLAN малому проекту необязателен.
Полный контракт — в provider-local workflow-task references/project-plan.md.

PLAN: number tasks from 1 within each stage; restart in the next. PLAN has active stages, no Rules/service preamble/DONE. Keep procedures in skills. Archive: `docs/PROJECT_DONE.md`, linked from STATE/CONTEXT, read only when past decisions/results are needed. Owner confirmation checks each item; separate confirmation closes/moves each stage. Preserve refusal in context and completed items/date/REPORT/context links.
