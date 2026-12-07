# LLM и Агенты — библиотека v6 и карта связей

TASK_016, 2026-12-07. Текущий [банк](llm-agents-ru.md): 126 карточек, 4 подтемы, 26 статей. Замечания R1–R9 исправлены в вопросах, вариантах, объяснениях, статьях и подписях. Результаты и границы самопроверки — в [REPORT_016](../../docs/reports/REPORT_016_00_llm_bank_fixes.md).

## Охват и подготовка

Компьютер / LLM и Агенты / Эксперт. LLM — большая языковая модель; RAG — поиск внешних данных с передачей их генератору; MCP — Model Context Protocol, протокол подключения инструментов и данных. Банк охватывает генерацию, контекст, промпты и скилы, агентную разработку, источники и права чат-ботов. Скил в формате Agent Skills — папка с инструкцией SKILL.md и необязательными ресурсами. KV-кэш хранит ключи и значения механизма attention, то есть внимания модели. Нужны основы вероятностей, состояния программы, контрактов инструментов, конкуренции и прав доступа.

## Фактический диапазон

Сложность — авторская оценка 1–5, не эмпирическая калибровка. Все уровни представлены в каждой подтеме; это не доказывает достаточности экспертного диапазона.

| Подтема | 1 | 2 | 3 | 4 | 5 | Всего |
|---|---:|---:|---:|---:|---:|---:|
| LLM | 6 | 8 | 9 | 3 | 2 | 28 |
| Промпты и скилы | 4 | 10 | 6 | 3 | 2 | 25 |
| Агентное программирование | 9 | 17 | 11 | 5 | 2 | 44 |
| Контекст и чат-боты | 7 | 9 | 9 | 2 | 2 | 29 |

На уровнях 4–5 всего 21 карточка; по каждой подтеме уровень 5 содержит только две карточки. Перенос навыка на новые задания и границы между уровнями не проверялись на обучающихся. В той же группе из 50 добавленных ранее карточек правильный вариант теперь строго самый длинный в 11 случаях вместо 40. Стратегия выбора самого длинного варианта при случайном разрешении равной длины даёт 24,7% вместо 82,7%; выбор самого короткого — 23,7%. Это механическая проверка по числу символов, не измерение знаний учащихся. Слепая предметная приёмка и эмпирическая калибровка по-прежнему нужны.

## Происхождение и границы изменений

В TASK_015 владелец расширил банк с 76 до 126 карточек; исходная редакция была сохранена и рассмотрена в [REPORT_015](../../docs/reports/REPORT_015_00_llm_bank_review.md). По следующему прямому поручению в TASK_016 исправлены 43 карточки и 8 статей. Все ID, ключи, уровни, навыки, подтемы, ссылки и геометрия рисунков сохранены; у схемы окна уточнены подписи и доступное описание. Текущий SHA-256 банка: `9b85afff6ce158b9d10ba5062d2fdcaecb7edc643b408aa4e1b07cd90061dc25`.

Историческая миграция v5→v6 описана в [REPORT_003](../../docs/reports/REPORT_003_00_shared_theory.md). Её проверка сохранности 76 карточек относится к тому этапу. Прежний v5 воспроизводится из Git `5ad6c768835921822b08db082ec4af347f0e34ab`, путь `examples/llm-agents.md`, SHA-256 blob `7ce9e70ed689fcb2aacf75bea6c8448eae74e42be09edbdd6f53b449c8a07007`. Это не контрольная сумма нынешнего банка.

## Проектирование библиотеки

Библиотека содержит 26 статей и 14 рисунков; у карточек ещё 3 рисунка. Все статьи используются. Статьи разделяют обучение и контекст, выборку и вероятность ответа, поиск и подтверждение, инструкции и исполнение, память и права производных данных. Отдельные материалы раскрывают скилы, MCP, обвязку агента, параллельную разработку и проверку промптов. Число статей не является показателем предметной правильности.

## Skill → карточка → статьи

Skill — записанное автором проверяемое действие. Ниже полная карта, вычисленная из текущего банка; она подтверждает связи, но не освоение навыка по одному ответу.

| Skill | Проверяемое действие | Карточка (уровень) | Статьи в порядке чтения |
|---|---|---|---|
| `context-limit` | Определять назначение контекстного окна модели | `llm-context-window` (1) | `tokens-context` |
| `text-embedding` | Распознавать эмбеддинг текста как представление для семантического поиска | `llm-embedding-definition` (1) | `embedding-retrieval` |
| `autoregressive-step` | Определять непосредственный результат шага авторегрессионной генерации | `llm-generation-step` (1) | `autoregression` |
| `hallucination` | Распознавать смысл галлюцинации в ответах LLM по фактам | `llm-hallucination` (1) | `autoregression`, `evidence-time` |
| `rag-definition` | Распознавать сочетание поиска внешних данных и генерации ответа | `llm-rag-definition` (1) | `rag-pipeline` |
| `tokenization` | Различать токен и слово при определении единиц входа модели | `llm-token-unit` (1) | `tokens-context` |
| `context-versus-training` | Различать изменение входного контекста и обновление параметров модели | `llm-context-training` (2) | `training-context` |
| `evaluate-answer-quality` | Выбирать проверку предметной правильности и полезности ответов по заданной цели | `llm-eval-regression` (2) | `evaluation` |
| `context-versus-training` | Различать изменение входного контекста и обновление параметров модели | `llm-finetune-purpose` (2) | `training-context` |
| `source-entailment` | Проверять, подтверждает ли источник конкретное утверждение ответа | `llm-grounding-check` (2) | `evidence-time` |
| `metric-scope` | Ограничивать вывод о качестве модели фактически измеренным свойством | `llm-sft-truth` (2) | `training-context`, `evaluation` |
| `temperature-effect` | Определять влияние положительной температуры на распределение при фиксированных логитах | `llm-temperature-purpose` (2) | `sampling` |
| `token-probability` | Интерпретировать условную вероятность следующего токена | `llm-token-prob` (2) | `autoregression` |
| `tokenization` | Различать токен и слово при определении единиц входа модели | `llm-tokenizer-length` (2) | `tokens-context` |
| `attention-scale` | Объяснять масштабирование скалярного произведения через дисперсию компонент | `llm-attention-scale` (3) | `attention-causality` |
| `causal-dependencies` | Определять допустимые зависимости позиций при причинной маске | `llm-causal-prefill` (3) | `attention-causality` |
| `evaluation-independence` | Выбирать независимую оценку после отбора по тестовому набору | `llm-eval-leak` (3) | `evaluation` |
| `sequence-probability` | Сравнивать вероятности полных последовательностей вместо локальных максимумов | `llm-greedy-path` (3) | `autoregression` |
| `cache-dependencies` | Определять допустимое переиспользование KV-кэша по зависимостям вычисления | `llm-kv-cache` (3) | `attention-causality`, `kv-cache` |
| `rag-evidence-path` | Локализовать отсутствие свидетельства на пути от поиска до фактического контекста | `llm-rag-missing-evidence` (3) | `rag-pipeline` |
| `rag-current-source` | Выбирать обновляемый внешний источник для актуальных фактических ответов | `llm-rag-or-training` (3) | `rag-pipeline` |
| `temperature-effect` | Определять влияние положительной температуры на распределение при фиксированных логитах | `llm-temp-order` (3) | `sampling` |
| `embedding-compatibility` | Диагностировать несовместимость кодировщиков запросов и документов по контрольному сравнению | `llm-rag-ablation` (3) | `embedding-retrieval` |
| `temperature-topp` | Определять совместное действие температуры и top-p на множество кандидатов | `llm-temp-topp` (4) | `sampling` |
| `kv-cache-size` | Оценивать объём KV-кэша по устройству слоёв внимания | `llm-kv-memory` (4) | `kv-cache` |
| `causal-dependencies` | Определять допустимые зависимости позиций при причинной маске | `llm-sliding-window` (4) | `attention-causality`, `kv-cache` |
| `cache-dependencies` | Определять допустимое переиспользование KV-кэша по зависимостям вычисления | `llm-cache-layer-edit` (5) | `attention-causality`, `kv-cache` |
| `answer-marginal` | Отличать самую вероятную цепочку рассуждения от самого вероятного итогового ответа | `llm-self-consistency` (5) | `autoregression`, `sampling` |
| `few-shot` | Распознавать задание поведения примерами во входном запросе | `llm-few-shot` (1) | `training-context`, `prompt-design` |
| `system-prompt-role` | Определять назначение системного промпта | `ps-system-prompt` (1) | `prompt-design` |
| `skill-concept` | Распознавать скил агента и отличать его от инструмента, MCP-сервера и дообучения | `ps-skill-definition` (1) | `skills` |
| `clear-instruction` | Формулировать задачу для модели с целью, контекстом и критерием результата | `ps-clear-instruction` (1) | `prompt-design` |
| `data-delimiters` | Отделять данные от инструкций разметкой и понимать пределы этой защиты | `ps-xml-delimiters` (2) | `prompt-design`, `prompt-injection` |
| `skill-disclosure` | Определять, какие части скила и когда попадают в контекст агента | `ps-skill-metadata` (2) | `skills` |
| `instruction-motivation` | Выбирать формулировку инструкции, которая сообщает желаемое поведение и его причину | `ps-positive-instruction` (2) | `prompt-design` |
| `structured-output` | Различать просьбу о формате и принудительное соблюдение схемы вывода | `ps-format-schema` (2) | `output-reasoning` |
| `example-diversity` | Подбирать примеры в промпте так, чтобы они не задавали ложных закономерностей | `ps-few-shot-diversity` (2) | `prompt-design` |
| `prompt-chaining` | Определять, что даёт разбиение задачи на цепочку отдельных вызовов | `ps-prompt-chain` (2) | `output-reasoning` |
| `skill-disclosure` | Определять, какие части скила и когда попадают в контекст агента | `ps-skill-tokens` (2) | `skills` |
| `skill-concept` | Распознавать скил агента и отличать его от инструмента, MCP-сервера и дообучения | `ps-skill-vs-mcp` (2) | `skills`, `tools-mcp` |
| `skill-security` | Оценивать риски стороннего скила как стороннего кода и инструкций | `ps-skill-security` (2) | `skills` |
| `skill-placement` | Выбирать место для знаний агента: системный промпт, файл проекта, скил или инструмент | `ps-skill-or-system-prompt` (2) | `skills` |
| `cache-prefix` | Строить промпт так, чтобы кэширование префикса срабатывало, и оценивать его выгоду | `ps-cache-prefix` (3) | `prompt-caching` |
| `reasoning-before-answer` | Размещать рассуждение до итогового ответа и отделять итог для программы | `ps-reasoning-order` (3) | `output-reasoning`, `autoregression` |
| `instruction-motivation` | Выбирать формулировку инструкции, которая сообщает желаемое поведение и его причину | `ps-overtrigger` (3) | `prompt-design`, `harness` |
| `skill-description` | Писать описание скила, по которому агент правильно решает, когда его применять | `ps-skill-description-fix` (3) | `skills` |
| `skill-scripts` | Выносить детерминированные операции скила в проверенные скрипты | `ps-skill-scripts` (3) | `skills` |
| `skill-disclosure` | Определять, какие части скила и когда попадают в контекст агента | `ps-skill-split` (3) | `skills` |
| `cache-prefix` | Строить промпт так, чтобы кэширование префикса срабатывало, и оценивать его выгоду | `ps-cache-cost` (4) | `prompt-caching` |
| `prompt-change-evaluation` | Оценивать вклад изменения промпта или скила контролируемым сравнением | `ps-skill-eval` (4) | `prompt-evaluation` |
| `prompt-change-evaluation` | Оценивать вклад изменения промпта или скила контролируемым сравнением | `ps-judge-order` (4) | `prompt-evaluation` |
| `prompt-change-evaluation` | Оценивать вклад изменения промпта или скила контролируемым сравнением | `ps-fewshot-test-leak` (5) | `prompt-evaluation`, `evaluation` |
| `cache-prefix` | Строить промпт так, чтобы кэширование префикса срабатывало, и оценивать его выгоду | `ps-dynamic-skill-list` (5) | `prompt-caching`, `skills` |
| `agent-observation` | Распознавать результат инструмента как наблюдение агента | `agent-observation` (1) | `agent-loop` |
| `agent-purpose` | Определять назначение агента с доступом к инструментам | `agent-purpose` (1) | `agent-loop` |
| `react-cycle` | Распознавать чередование выбора действия и внешней обратной связи в агентном цикле | `agent-react` (1) | `agent-loop` |
| `completion-criterion` | Определять назначение критерия завершения задачи | `agent-stop-condition` (1) | `agent-loop` |
| `tool-error` | Интерпретировать отказ инструмента без выполнения действия | `agent-tool-error` (1) | `authority-validation` |
| `harness-concept` | Определять обвязку (harness) агента и её функции | `agent-harness-term` (1) | `harness` |
| `tool-definition` | Распознавать состав определения инструмента и его роль в выборе вызова | `agent-tool-definition` (1) | `tools-mcp` |
| `mcp-concept` | Распознавать назначение MCP и роли его участников | `agent-mcp-term` (1) | `tools-mcp` |
| `subagent-concept` | Определять субагента и его отношение к основному агенту | `agent-subagent-term` (1) | `multi-agent` |
| `approval-scope` | Определять допустимое действие в границах пользовательского подтверждения | `agent-approval-boundary` (2) | `authority-validation` |
| `react-cycle` | Распознавать чередование выбора действия и внешней обратной связи в агентном цикле | `agent-loop` (2) | `agent-loop` |
| `resource-cap` | Выбирать механизм принудительного ограничения расхода вызовов агента | `agent-loop-limit` (2) | `agent-loop`, `authority-validation` |
| `agent-count` | Выбирать исходную организацию агентов по зависимостям и стоимости обмена | `agent-one-or-many` (2) | `dependencies` |
| `plan-feedback` | Корректировать план по наблюдению о невыполненной предпосылке | `agent-plan-revision` (2) | `agent-loop` |
| `goal-verification` | Выбирать наблюдаемую проверку достижения конечной цели | `agent-postcondition` (2) | `agent-loop` |
| `goal-verification` | Выбирать наблюдаемую проверку достижения конечной цели | `agent-result-test` (2) | `evaluation` |
| `least-privilege` | Ограничивать полномочия агента потребностями поставленной задачи | `agent-sandbox` (2) | `authority-validation` |
| `persistent-memory` | Отличать внешнюю долговременную память от текущего контекста | `agent-short-long-memory` (2) | `memory` |
| `client-tool-execution` | Определять исполнителя функции в клиентском tool calling | `agent-tool-execution` (2) | `agent-loop` |
| `mcp-concept` | Распознавать назначение MCP и роли его участников | `agent-mcp-roles` (2) | `tools-mcp` |
| `mcp-primitives` | Различать инструменты, ресурсы и промпты MCP-сервера | `agent-mcp-primitives` (2) | `tools-mcp` |
| `harness-enforcement` | Выбирать механизм обвязки, который гарантирует правило, а не просит о нём модель | `agent-hook` (2) | `harness`, `authority-validation` |
| `context-compaction` | Понимать сжатие контекста агента и сохранять важное вне сводки | `agent-compaction` (2) | `harness`, `memory` |
| `subagent-brief` | Составлять поручение субагенту с целью, известным контекстом, границами и критерием готовности | `agent-subagent-brief` (2) | `multi-agent` |
| `goal-verification` | Выбирать наблюдаемую проверку достижения конечной цели | `agent-verify-report` (2) | `multi-agent`, `agent-loop` |
| `agent-count` | Выбирать исходную организацию агентов по зависимостям и стоимости обмена | `agent-parallel-fit` (2) | `multi-agent`, `dependencies` |
| `failed-dependency` | Учитывать отказ обязательной зависимости до выдачи полного результата | `agent-dependency-failure` (3) | `dependencies` |
| `independent-evidence` | Отличать согласие агентов от независимого подтверждения результата | `agent-multiagent-oracle` (3) | `dependencies` |
| `parallel-dependencies` | Планировать параллельные чтения без нарушения зависимостей последующих действий | `agent-parallel` (3) | `dependencies` |
| `uncertain-retry` | Восстанавливать неопределённый результат записи с проверкой и дедупликацией | `agent-retry` (3) | `safe-actions` |
| `argument-semantics` | Проверять смысл аргументов инструмента относительно заявки, помимо типов JSON | `agent-schema` (3) | `authority-validation` |
| `atomic-precondition` | Выбирать атомарную проверку предусловия при конкурентной записи | `agent-stale-check` (3) | `safe-actions` |
| `tool-definition` | Распознавать состав определения инструмента и его роль в выборе вызова | `agent-too-many-tools` (3) | `tools-mcp` |
| `parallel-code-isolation` | Организовывать параллельную работу агентов над кодом без взаимных помех | `agent-worktree` (3) | `parallel-code` |
| `subagent-context-economy` | Объяснять, как субагенты экономят контекст оркестратора и во что это обходится | `agent-subagent-context` (3) | `multi-agent` |
| `independent-evidence` | Отличать согласие агентов от независимого подтверждения результата | `agent-independent-reviewer` (3) | `multi-agent`, `dependencies` |
| `semantic-merge-check` | Проверять результат слияния параллельных изменений, а не только каждую ветку отдельно | `agent-semantic-merge` (3) | `parallel-code` |
| `resource-cap` | Выбирать механизм принудительного ограничения расхода вызовов агента | `agent-budget` (4) | `agent-loop`, `authority-validation` |
| `compensation-recovery` | Восстанавливать компенсирующий процесс по устойчивому журналу и ключам операций | `agent-compensate` (4) | `safe-actions` |
| `equal-budget-evaluation` | Сравнивать агентные стратегии в одинаковом общем бюджете задачи | `agent-eval` (4) | `evaluation` |
| `independent-evidence` | Отличать согласие агентов от независимого подтверждения результата | `agent-correlated-reviewers` (4) | `dependencies`, `multi-agent` |
| `semantic-merge-check` | Проверять результат слияния параллельных изменений, а не только каждую ветку отдельно | `agent-merge-queue` (4) | `parallel-code` |
| `versioned-approval-recovery` | Восстанавливать запись при неопределённом результате с сохранением версии и точного подтверждения | `agent-approval-version` (5) | `safe-actions` |
| `protected-oracle` | Строить проверку результата агента на критерии, который агент не мог изменить | `agent-oracle-tamper` (5) | `multi-agent`, `parallel-code` |
| `company-authority` | Выбирать действующий корпоративный документ как основание ответа | `context-company-source` (1) | `evidence-time` |
| `input-history` | Различать доступную модели историю во входе и историю, сохранённую интерфейсом | `context-dialog-history` (1) | `tokens-context` |
| `prompt-injection-term` | Распознавать постороннюю инструкцию внутри анализируемого документа как prompt injection | `context-prompt-injection-term` (1) | `prompt-injection`, `authority-validation` |
| `message-role` | Определять назначение ролей сообщений в API диалога | `context-roles` (1) | `prompt-injection`, `authority-validation` |
| `bot-generation` | Отличать генеративный чат-бот от фиксированных сценарных веток | `context-scripted-bot` (1) | `autoregression` |
| `summary-purpose` | Определять назначение сжатия истории диалога | `context-summary-purpose` (1) | `memory` |
| `unknown-source-answer` | Выбирать ответ без выдумывания факта при отсутствии разрешённого источника | `context-unknown-answer` (1) | `evidence-time` |
| `instruction-provenance` | Определять полномочия инструкции по происхождению, а не по надписи в тексте | `context-authority` (2) | `authority-validation` |
| `context-budget` | Рассчитывать остаток токенного бюджета с учётом резервов | `context-budget` (2) | `tokens-context` |
| `source-entailment` | Проверять, подтверждает ли источник конкретное утверждение ответа | `context-citation` (2) | `evidence-time` |
| `data-minimization` | Выбирать минимально необходимые разрешённые данные для ответа | `context-data-minimization` (2) | `authority-validation` |
| `human-handoff` | Выбирать полезные данные для передачи обращения оператору | `context-handoff-human` (2) | `memory`, `authority-validation` |
| `input-history` | Различать доступную модели историю во входе и историю, сохранённую интерфейсом | `context-history-storage` (2) | `tokens-context` |
| `evaluate-answer-quality` | Выбирать проверку предметной правильности и полезности ответов по заданной цели | `context-quality-metrics` (2) | `evaluation` |
| `summary-conditions` | Проверять сохранение существенных условий при сжатии памяти | `context-summary` (2) | `memory` |
| `instruction-provenance` | Определять полномочия инструкции по происхождению, а не по надписи в тексте | `context-system-user-text` (2) | `prompt-injection`, `authority-validation` |
| `least-privilege` | Ограничивать полномочия агента потребностями поставленной задачи | `context-injection` (3) | `prompt-injection`, `authority-validation` |
| `memory-removal` | Удалять факт из всех заданных путей повторного поступления в контекст | `context-memory-delete` (3) | `memory` |
| `time-scoped-join` | Соединять связи по согласованной дате действия для подтверждённого ответа | `context-multi-hop` (3) | `evidence-time` |
| `position-experiment` | Изолировать влияние позиции документа в контролируемом эксперименте | `context-position` (3) | `evaluation` |
| `rag-current-source` | Выбирать обновляемый внешний источник для актуальных фактических ответов | `context-rag-update` (3) | `rag-pipeline` |
| `retrieval-generator-metrics` | Раздельно вычислять полноту поиска и условную успешность генерации | `context-retrieval` (3) | `rag-pipeline`, `evaluation` |
| `retrieval-permissions` | Ограничивать попадание и повторное использование документов текущими правами пользователя | `context-retrieval-acl` (3) | `access-derived` |
| `memory-correction` | Учитывать явное исправление факта при сборке текущего контекста | `context-summary-correction` (3) | `memory`, `evidence-time` |
| `retrieval-permissions` | Ограничивать попадание и повторное использование документов текущими правами пользователя | `context-cache-scope` (3) | `access-derived` |
| `memory-write-provenance` | Ограничивать запись в долговременную память происхождением сведений | `context-memory-injection` (4) | `memory`, `prompt-injection` |
| `summary-conditions` | Проверять сохранение существенных условий при сжатии памяти | `context-pinned-constraints` (4) | `memory` |
| `derived-provenance-check` | Определять область проверки прав по полному происхождению производного ответа | `context-revocation-race` (5) | `access-derived` |
| `retrieval-generator-metrics` | Раздельно вычислять полноту поиска и условную успешность генерации | `context-conditional-metrics` (5) | `evaluation`, `rag-pipeline` |

## Статьи и повторное использование

- `tokens-context` — От текста до фактического входа модели. Карточек: 6.
- `training-context` — Примеры во входе и изменение параметров. Карточек: 4.
- `autoregression` — Вероятность продолжения и вероятность истины. Карточек: 7.
- `sampling` — Как температура и top-p меняют выбор токена. Карточек: 4.
- `attention-causality` — Причинное attention: что может влиять на позицию. Карточек: 5.
- `kv-cache` — Что хранит KV-кэш, сколько он весит и когда устаревает. Карточек: 4.
- `embedding-retrieval` — Близость векторов и совместимость поиска. Карточек: 2.
- `rag-pipeline` — RAG как цепочка доставки свидетельства. Карточек: 6.
- `evidence-time` — Источник должен поддерживать именно данное утверждение. Карточек: 7.
- `evaluation` — Как оценивать версии без подмены цели. Карточек: 10.
- `agent-loop` — Агент: действие, наблюдение и проверка цели. Карточек: 11.
- `authority-validation` — Полномочия и проверка аргументов до исполнения. Карточек: 14.
- `safe-actions` — Безопасные повторы, конкуренция и восстановление. Карточек: 4.
- `memory` — Память приложения и потери при сжатии. Карточек: 9.
- `access-derived` — Права распространяются на производный ответ и кэш. Карточек: 3.
- `prompt-injection` — Когда данные пытаются стать инструкциями. Карточек: 6.
- `dependencies` — Параллельность, частичный успех и независимая проверка. Карточек: 7.
- `prompt-design` — Как устроен хороший промпт. Карточек: 7.
- `output-reasoning` — Формат вывода, рассуждение и цепочки вызовов. Карточек: 3.
- `prompt-caching` — Кэширование префикса: порядок частей и цена. Карточек: 3.
- `prompt-evaluation` — Как проверять промпты и скилы. Карточек: 3.
- `skills` — Скилы: упакованное знание с поэтапной загрузкой. Карточек: 10.
- `harness` — Обвязка агента: что окружает модель. Карточек: 4.
- `tools-mcp` — Инструменты и протокол MCP. Карточек: 6.
- `multi-agent` — Оркестратор и субагенты. Карточек: 8.
- `parallel-code` — Параллельная разработка: рабочие копии и слияние. Карточек: 4.

## Основания существенных утверждений

Первичные источники открыты 2026-12-06. Они поддерживают указанные механизмы, но не являются эмпирической проверкой этого банка.

- [Vaswani et al., Attention Is All You Need, §3.2](https://arxiv.org/html/1706.03762v7): attention, масштабирование и причинная маска; применение графа зависимостей к точному KV-кэшу выведено в статье с явными условиями.
- [Brown et al., Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165): примеры в контексте при отсутствии градиентного обновления в этом режиме.
- [Lewis et al., RAG](https://papers.nips.cc/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html): сочетание параметрической модели и внешнего поиска; инженерное разделение доставки на стадии объяснено как схема приложения.
- [Yao et al., ReAct](https://arxiv.org/abs/2210.03629): чередование действий с рассуждением и наблюдениями, без требования раскрытия скрытого внутреннего процесса.
- [AWS Builders’ Library: safe retries](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/): идентичность запроса и безопасные повторы при неизвестном результате.
- [OWASP LLM01:2025](https://genai.owasp.org/llmrisk/llm01-prompt-injection/): косвенная инъекция и разделение модели/исполнителя.
- [Liu et al., Lost in the Middle](https://arxiv.org/abs/2307.03172): наблюдаемый эффект позиции на изученных моделях; статья банка объясняет контролируемую проверку, не объявляет эффект универсальным.

Рассуждения об атомарной проверке версии/прав и компенсации являются выводами из явно заданных контрактов карточек. Они не обещают возможности любого реального сервиса. API-пределы, цены и модели поставщиков не обобщаются.

Первичные источники новых механизмов (Agent Skills, MCP, структурированный вывод, кэширование и контекст субагентов) открыты 2026-12-07 и связаны с исправлениями и их проверкой в [REPORT_016](../../docs/reports/REPORT_016_00_llm_bank_fixes.md). Рекомендации поставщиков не являются универсальными гарантиями и не заменяют калибровку банка.

## Проверки и пределы

Строгий parseDocument v6, структура и все связи проверены; HTML точно встраивает текущий источник. Для self-consistency явно заданы вероятности четырёх стратегий, независимость и равномерное разрешение ничьих; динамический расчёт даёт 0,562953540159735 для ключа d против 0,40, 0,30 и 0. Уточнены границы Structured Outputs и temperature 0, формула окна L×(W−1), контекст субагентов, условия кэша, Git и парная статистика. Восемь изменённых статей согласованы с карточками.

104 source-теста проходят. В конечном HTML через preview выполнен DOM-просмотр всех 126 карточек, открыты девять целевых объяснений и все восемь изменённых статей; на 360 CSS px переполнения страницы нет. Схема окна просмотрена на снимке. Это самопроверка редактора изменений, не независимая предметная QA. Проверка не устанавливает калибровку сложности или отсутствие любых иных методических дефектов. Нативные file://, физические клавиши/wheel/zoom и вспомогательные технологии NOT_VERIFIED. Проверки скачивания не запускались по указанию владельца. Подробности — в [REPORT_016](../../docs/reports/REPORT_016_00_llm_bank_fixes.md).
