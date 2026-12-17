# llm-agents-middle — рабочие заметки

## Аудитория и границы

Русский банк «Компьютер → LLM и Агенты → Средняя школа». Целевая аудитория — подготовленные подростки примерно 11–15 лет, которые регулярно пользуются чат-ботами и уже пробовали создавать и отлаживать программы с агентом. Предполагаются проценты, дроби, чтение небольших фрагментов Python. Формулы нейросетей, устройство обучения, сравнения конкретных моделей и цены вне области банка.

Редакция от 2026-12-09, режим Improve по методике 6.9. Рецензия прежней редакции и проверка доработки записаны в [REPORT_029](../../docs/reports/REPORT_029_00_llm_agents_middle.md). Независимая слепая оценка текущей редакции и пилот на целевых учениках ожидаются.

## Содержание и объём

| Подтема | Что проверяется |
| --- | --- |
| Как модель пишет текст | Генерация, токены, случайность, влияние предыдущего текста и различие между предложением и действием |
| Контекст и надёжность ответов | Состав запроса, память, сокращение диалога, доказательность источника и проверка утверждений |
| Промпты и скилы | Цель, ограничения, примеры, выбор и загрузка скила, сравнение двух промптов |
| Агенты и инструменты | Цикл поиска и исправления, тесты, актуальность результата, доля полных успехов |
| Безопасность | Степень доступа, секреты, данные из чужих источников, текущие полномочия пользователя |

Сохранены 60 карточек, пять подтем и 11 связанных статей. В каждой подтеме по 12 карточек с распределением 2 / 3 / 3 / 2 / 2. План на 15–20 минут — 8–12 заданий из выбранных подтем. Продвижение 1→2→3→4→5 и первый возврат 1→2→1 доступны с новыми карточками. На третьем обращении к одному из крайних уровней в той же подтеме может понадобиться карточка соседней сложности. Приложение берёт ближайшую доступную сложность и не повторяет карточку в одном прохождении. Для нескольких независимых повторов на уровне 5 объём целевого уровня потребуется проверить на пилоте.

## Карта покрытия

| Навык | Проверяемое действие | Предварительные знания | Какую ошибку может показать ответ | Карточки и статьи |
| --- | --- | --- | --- | --- |
| next-token | Распознавать генерацию текста как пошаговое продолжение уже написанного | — | model seen as a store of ready answers or a search engine | next-step (llm-basics, 1; next-token) |
| training-knowledge | Определять, откуда модель берёт знания о мире без доступа к поиску | training vs. live access | belief that the model searches or reads local files by itself | where-knowledge (llm-basics, 1; next-token) |
| sampling-variation | Объяснять, почему один и тот же запрос даёт разные ответы | same input; no cross-chat memory | belief that the model learns during chat or sees other chats | same-question-twice (llm-basics, 2; next-token) |
| knowledge-cutoff | Предсказывать ответ модели о событиях после окончания обучающих данных | training data collected up to a date | overtrust: model assumed to know recent events or its own gaps | after-training (llm-basics, 2; next-token, context) |
| temperature-choice | Выбирать степень случайности ответов под задачу | randomness of choice | randomness not linked to task type | temperature-choice (llm-basics, 2; next-token) |
| tokens-not-letters | Объяснять ошибки модели в задачах на буквы через деление текста на токены | Разбиение на фрагменты переменной длины | Совпавший общий счёт принимается за правило для каждого фрагмента | letters-in-word (llm-basics, 3; tokens) |
| letter-task-representation | Выбирать проверяемое представление для задачи над отдельными символами | Позиции букв и обратный проход | Запрос скрывает промежуточное представление или обращает слоги вместо букв | reverse-word (llm-basics, 3; tokens) |
| context-versus-training | Различать исправление в разговоре и изменение самой модели | chat does not change model parameters | correction in chat confused with learning | correction-not-learning (llm-basics, 3; next-token, context) |
| self-conditioning | Проверять и пересчитывать выводы, зависящие от ошибочного предыдущего текста | Предыдущий текст влияет на продолжение | Исправление факта принимается за исправление зависимых выводов | defends-mistake (llm-basics, 4; next-token) |
| citation-form-and-source | Различать правдоподобие библиографической ссылки и её проверку по независимому источнику | Библиографические поля и область проверки | Несовпадение выпуска принимается за доказательство полного вымысла или игнорируется | citation-form-and-source (llm-basics, 4; trust-checks, next-token) |
| reasoning-prefix-experiment | Отделять влияние промежуточных вычислений в тексте от общего эффекта изменения запроса | Контрольная подстановка и последовательный вывод | Эффект целого промпта принимается за эффект промежуточного шага | reasoning-prefix-experiment (llm-basics, 5; next-token) |
| state-from-text | Объяснять ошибки модели в задачах с меняющимся состоянием через работу только с текстом | Полная доска и момент подтверждения | Предложение хода принимается за совершённое действие | tic-tac-toe-state (llm-basics, 5; context, next-token) |
| context-definition | Распознавать контекст как текст, который модель получает вместе с запросом | instructions, messages, files form the request | context confused with training data or the internet | what-is-context (context-trust, 1; context)<br>attached-schedule (context-trust, 2; context) |
| hallucination-definition | Распознавать галлюцинацию модели как правдоподобный, но неверный ответ | — | hallucination confused with refusal or form | what-is-hallucination (context-trust, 1; trust-checks) |
| context-between-chats | Определять, какая информация доступна модели в новом чате | each chat sends its own messages | memory imagined as human forgetting or retraining | new-chat-forgets (context-trust, 2; context) |
| independent-check | Выбирать проверку ответа модели по независимому источнику | model output vs. external source | checks that rely on the same model | check-quote (context-trust, 2; trust-checks) |
| context-overflow | Определять, какие сведения сохранятся при переполнении контекста | summaries or truncation of old text | emphasis or importance assumed to survive truncation | rule-lost-in-summary (context-trust, 3; context)<br>long-text-cut (context-trust, 3; context) |
| self-check-weak | Объяснять, почему переспрашивание модели не является проверкой ответа | leading follow-up changes continuation | re-asking treated as verification | are-you-sure (context-trust, 3; trust-checks, next-token) |
| false-premise | Заменять вопрос с ложной предпосылкой проверкой исходного утверждения | Изменение списка и возвращённое значение | Заранее подтверждается ложная предпосылка или проверяется только одно свойство | false-premise (context-trust, 4; trust-checks, next-token) |
| source-supports-claim | Проверять, подтверждает ли источник конкретное утверждение, а не только тему | Выборка, год, среднее и медиана | Совпадение числа принимается за поддержку всего высказывания | source-supports-claim (context-trust, 4; trust-checks) |
| agreement-shared-evidence | Оценивать согласие ответов с учётом общего источника и независимой проверки | Независимость чтений и независимость источников | Повторные чтения одного документа принимаются за новое свидетельство | agreement-shared-evidence (context-trust, 5; trust-checks) |
| summary-check | Проверять утверждения, опирающиеся на пересказ старой части разговора | Последовательность решений и условия публикации | Доверие пересказу пропускает более позднюю поправку | summary-claim (context-trust, 5; context, trust-checks) |
| prompt-definition | Распознавать промпт как текст задания для модели | — | input and output confused | what-is-prompt (prompts-skills, 1; prompt-craft) |
| system-instructions | Распознавать инструкции из настроек как текст, добавляемый к каждому запросу | app adds settings text to each request | settings imagined as learning or not sent | system-instructions (prompts-skills, 1; context, prompt-craft) |
| task-conditions | Дополнять запрос целью и условиями, от которых зависит результат | model knows only the given text | emphasis or praise used instead of conditions | make-a-game (prompts-skills, 2; prompt-craft)<br>explain-for-brother (prompts-skills, 2; prompt-craft) |
| skill-purpose | Определять, когда инструкцию стоит оформить как скил | skills are reusable instructions | skills used for one-off tasks | when-make-skill (prompts-skills, 2; skills) |
| few-shot-examples | Выбирать примеры как способ задать модели точный формат ответа | examples condition format strongly | repetition or emphasis instead of examples; conflict unnoticed | format-by-example (prompts-skills, 3; prompt-craft, next-token)<br>example-contradicts-rule (prompts-skills, 3; prompt-craft) |
| task-decomposition | Разбивать большую задачу для агента на проверяемые шаги | errors are easier to locate in small checked steps | one big request repeated with new wording | split-big-task (prompts-skills, 3; prompt-craft, agent-loop) |
| skill-description | Объяснять, как описание скила определяет, когда агент его использует | Имя и описание доступны до загрузки инструкции | Противоречие пытаются устранить текстом, который появится после выбора | skill-not-triggered (prompts-skills, 4; skills) |
| skill-structure | Связывать основную инструкцию скила с его дополнительными файлами | Обнаружение скила и подтверждённое чтение файлов | Выбор скила принимается за загрузку его обязательных материалов | skill-extra-file (prompts-skills, 4; skills) |
| prompt-comparison | Планировать сравнение промптов с учётом случайности ответов | Одинаковые задачи, повторы, общий критерий, контроль переноса | Знакомые и новые задачи либо прошедшие и лучшие попытки смешиваются | compare-prompts (prompts-skills, 5; prompt-craft, next-token) |
| precise-criteria | Формулировать для агента проверяемый критерий и момент подтверждения перед необратимым действием | Критерий, предварительный список и версия объекта | Согласование относится к пути или новому списку вместо просмотренных файлов | delete-extra-files (prompts-skills, 5; prompt-craft, secrets-permissions) |
| agent-definition | Отличать агента от обычного чат-бота по способности действовать инструментами | tools + loop | agent confused with a bigger model or no limits | agent-vs-chat (agents-tools, 1; agent-loop) |
| tool-definition | Распознавать инструмент агента как действие с возвращаемым результатом | tool returns a result to the agent | tool confused with UI button or prompt | what-is-tool (agents-tools, 1; agent-loop) |
| tool-observation | Определять, как результат инструмента влияет на следующий шаг агента | results enter the context | agent assumed blind to output | error-goes-back (agents-tools, 2; agent-loop) |
| choose-tool | Выбирать действие агента, которое даёт нужные сведения | first-hand data from an action | guessing or generic search instead of observation | choose-tool (agents-tools, 2; agent-loop) |
| read-error-fix | Выбирать исправление кода по сообщению об ошибке и условию задачи | reading Python errors; task requirement | error hidden instead of fixed; message misread | name-error (agents-tools, 2; agent-loop)<br>fix-empty-list (agents-tools, 3; agent-loop, goals-and-tests) |
| loop-intervention | Выбирать вмешательство, когда агент повторяет одну и ту же неудачную попытку | same input → same continuation | waiting or restarting without new information | agent-stuck (agents-tools, 3; agent-loop) |
| test-design | Выбирать набор проверок, который обнаруживает неправильную функцию | tests must fail on wrong code | only positive cases checked | good-test (agents-tools, 3; goals-and-tests) |
| claim-vs-evidence | Отличать сообщение агента об успехе от проверенного результата | Версия кода и входные данные теста | Прошлый тест или тест чтения принимается за проверку текущей записи | done-without-run (agents-tools, 4; agent-loop, trust-checks) |
| step-chain | Оценивать, как надёжность отдельных шагов складывается в надёжность всей задачи | Знаменатель — запуски, дошедшие до шага | Провалы предыдущего шага учитываются повторно | three-steps (agents-tools, 4; step-reliability) |
| goal-vs-check | Различать цель задачи и проверку её выполнения при постановке задания агенту | Округление и порядок вычислений | Зелёный тест принимается за соответствие правилу игры | tests-edited (agents-tools, 5; goals-and-tests) |
| checks-vs-steps | Сравнивать надёжность работы агента с учётом промежуточных проверок | Единая финальная проверка и знаменатель от всех задач | Прохождение промежуточных тестов принимается за полностью верный результат | checks-between-steps (agents-tools, 5; step-reliability, goals-and-tests) |
| secret-exposure | Объяснять, чем опасна публикация секретного ключа | keys identify the account to the service | key assumed bound to device or GitHub password | leaked-key (safety, 1; secrets-permissions) |
| confirm-irreversible | Объяснять, зачем агент спрашивает подтверждения перед необратимыми действиями | some actions cannot be undone | confirmation seen as technical requirement | why-confirm (safety, 1; secrets-permissions) |
| least-privilege | Выбирать минимальный доступ агента, достаточный для задачи | minimal sufficient access | convenience over minimal access; or insufficient access | least-access (safety, 2; secrets-permissions)<br>fix-typos-access (safety, 2; secrets-permissions) |
| secret-storage | Выбирать способ хранения секретного ключа в публикуемом проекте | published files are visible | obscurity in code instead of separation | where-store-key (safety, 2; secrets-permissions) |
| injection-risk | Объяснять, почему внедрённые в данные команды опасны для агента с инструментами | data and commands share context; tools act | danger attributed to model naivety or rules | hidden-page-text (safety, 3; prompt-injection) |
| leaked-key-response | Выбирать действия после утечки секретного ключа | repository history; copying | deleting the line treated as revocation | key-in-history (safety, 3; secrets-permissions) |
| permission-scope | Оценивать риск по объёму запрашиваемых программой прав | granted rights, not stated purpose, define reach | purpose trusted over permissions | extension-access (safety, 3; secrets-permissions) |
| untrusted-instructions | Решать, как поступить с инструкцией из чужого файла, которую предлагает выполнить агент | Целостность файла и права запуска | Совпавшая контрольная сумма принимается за безопасное поведение | readme-instruction (safety, 4; prompt-injection, secrets-permissions) |
| limit-capabilities | Выбирать ограничение возможностей агента как защиту от внедрённых команд | Результат операции может повторяться у разных инструментов | Закрыто одно название действия, но остался другой путь отправки | email-assistant (safety, 4; prompt-injection, secrets-permissions) |
| credential-boundary-for-tools | Размещать секрет вне контекста модели и ограничивать полномочия программы, которая использует секрет | Серверный ключ, права класса и состав результата инструмента | Защищён лишь один из трёх путей раскрытия | credential-boundary-for-tools (safety, 5; prompt-injection, next-token) |
| auth-outside-model | Объяснять, почему проверка личности и прав должна выполняться вне модели | Подтверждённый пользователь, актуальная роль и служебная учётная запись | Старая роль или право служебной записи подменяют право пользователя | class-schedule-bot (safety, 5; prompt-injection, secrets-permissions) |

## Опорные задания

| Подтема | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| Как модель пишет текст | next-step | same-question-twice | letters-in-word | defends-mistake | reasoning-prefix-experiment |
| Контекст и надёжность ответов | what-is-context | check-quote | rule-lost-in-summary | source-supports-claim | agreement-shared-evidence |
| Промпты и скилы | what-is-prompt | make-a-game | example-contradicts-rule | skill-not-triggered | compare-prompts |
| Агенты и инструменты | agent-vs-chat | name-error | good-test | done-without-run | tests-edited |
| Безопасность | leaked-key | least-access | extension-access | email-assistant | class-schedule-bot |

Начальные уровни используют понятие и его применение в узнаваемой ситуации. На уровне 3 появляется промежуточная проверка: сопоставление частей строки, отслеживание того, что переживёт сокращение диалога, или выбор тестов для двух случаев ошибки. Уровень 4 требует отделить похожие, но разные свидетельства либо границы полномочий. На уровне 5 нужно сохранить несколько условий одновременно или выбрать проверку, которая развязывает причины.

Для сильного ученика с опытом парных экспериментов сравнение промптов может оказаться уровнем 4. То же относится к поиску неверного тестового ожидания при привычке начинать с правила программы. Граница 4→5 остаётся оценкой составителя. На пилоте стоит смотреть, используют ли ученики нужное рассуждение и выдерживают ли целевой темп.

## Проверки и источники

После раскрытия исходной рецензии обновлены 35 карточек и 11 статей. Для существенно заменённых заданий введены четыре новых ID. Остальные ID и уровни сохранены. Повторно проверены варианты, ключи, разборы и связи статей. Штатный парсер v6, 15 адаптивных прогонов, сборка HTML и 106 автотестов подтверждены. Итоги браузерной проверки в [REPORT_029](../../docs/reports/REPORT_029_00_llm_agents_middle.md).

Поведение сортировки Python сверено с [руководством Python](https://docs.python.org/3/howto/sorting.html). Различие между выбором и чтением скила — со [спецификацией Agent Skills](https://agentskills.io/specification). Для ограничений контекста и генерации использованы источники первоначальной рецензии, перечисленные в отчёте.
