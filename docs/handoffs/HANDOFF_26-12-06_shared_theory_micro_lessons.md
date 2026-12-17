# HANDOFF — Общая библиотека теории для адаптивных тестов Diagento

**Дата:** 2026-12-06  
**Кому:** Ди  
**Статус:** согласованное направление развития методологии; конкретный технический синтаксис ниже — предложение к реализации и проверке, не действующий контракт.  
**Базовая редакция:** `CARDS_INSTRUCTION_EN_v5.3.md`, формат `adaptive-cards-v5`.

## 1. Цель и контекст

Адаптивный тест Diagento предназначен одновременно для диагностики и обучения. Карточка выявляет конкретный пробел, а образовательный материал помогает человеку понять принцип и затем самостоятельно решить новую задачу.

В предыдущих обсуждениях решили использовать одну профессиональную методологию для трёх режимов работы: Author (создание), Review (независимая экспертиза) и Improve (экспертиза и самостоятельное улучшение). Отдельная большая инструкция Критика не нужна. Это направление сохраняется. Динамический диапазон 1–5, карта знаний, качество дистракторов, независимость проверки и остальные требования редакции 5.3 также сохраняются.

Новая задача — существенно повысить содержательность и качество представления теоретических материалов, не превращая их в учебник и не дублируя одно и то же знание в каждой карточке.

### Наблюдения по реальным банкам

Проверены предоставленные Сергеем `geometry.md` (средняя школа) и `llm-agents.md` (эксперт), оба в v5. Программный подсчёт полей `Theory` и разбор JSON иллюстраций дали:

| Показатель | Геометрия | LLM и Агенты |
|---|---:|---:|
| Карточек | 36 | 76 |
| Средний объём теории, слов (разбиение по пробелам) | 27,9 | 26,9 |
| Минимум / максимум, слов | 20 / 33 | 15 / 50 |
| Иллюстраций всего | 10 | 0 |
| Иллюстраций с `target: theory` | 0 | 0 |

Дословно повторяющихся полей Theory в этих двух банках нет. Проблема в **смысловом дублировании**: например, `triangles-5` и `triangles-9` по-разному пересказывают теорему Пифагора, а `triangles-10`, `areas-11`, `circles-9` и другие используют тот же принцип. В LLM `llm-few-shot` и `llm-context-training` повторяют различие контекста и обучения параметров; `llm-temperature-purpose` и `llm-temp-order` — действие температуры; `llm-kv-cache` и `llm-cache-layer-edit` опираются на причинные зависимости в Transformer.

Большинство существующих теорий — короткое определение, формула или перефразированное решение. Они редко объясняют механизм, дают наглядный образ, показывают связь знаний или границы применимости. Краткость сама по себе не дефект; дефект — отсутствие образовательного выигрыша относительно уже имеющегося решения.

## 2. Предлагаемая архитектура

**Разделить банк диагностических задач и библиотеку образовательных микроуроков, оставив их в одном автономном Markdown-файле.**

- Карточка по-прежнему содержит проверяемое умение (`Skill`), вопрос, варианты, ключ, индивидуальную подсказку, решение и разбор ошибок.
- Теория становится самостоятельной именованной статьёй с постоянным ID, названием, содержательным Markdown и собственными векторными иллюстрациями.
- Поле `Theory` карточки хранит упорядоченные ссылки на одну или несколько статей, а не копии текста.
- Одна статья может использоваться карточками разных сложностей, навыков и подтем. Одна карточка может требовать нескольких статей.
- Статья может быть полезна вне контекста исходной задачи; она не ссылается на её варианты, конкретные численные данные или правильный ответ.

Пример отношений:

```text
Найти гипотенузу  ──────────────┐
Найти катет       ──────────────┤
Площадь по диагонали квадрата ──┼──► pythagorean-theorem
Высота равнобедренного тр-ка ───┘              
             └────────────────────► isosceles-triangle
```

`Skill` и `Theory` не следует объединять. Skill отвечает на вопрос «что человек умеет делать?», Theory — «какое знание ему нужно понять?». Отношение между ними не один-к-одному. Оценка сложности относится к задаче, а не автоматически к статье. Статья соответствует образовательному уровню всего банка, при необходимости может раскрывать углублённый аспект знания.

### Гранулярность

Единица библиотеки — самостоятельная содержательная идея: понятие, теорема, метод, механизм или тесно связанный комплекс знаний. Не делай ни единственную огромную статью на весь раздел геометрии, ни отдельную статью на каждый численный вариант применения одной формулы.

Общую основу раскрывай один раз; углублённые вопросы могут ссылаться на основную статью и отдельное дополнение, если оно действительно нужно. Например, статья о причинном attention и статья о KV-кэше; для сложной задачи о правке префикса могут быть нужны обе. Не вводи разные версии одной статьи только потому, что связанные карточки имеют разные баллы сложности.

Для первой реализации достаточно локальной библиотеки банка. Глобальная библиотека между банками, граф зависимостей статей, отдельное версионирование статей, интерактивные симуляции, внешние ресурсы и динамическая генерация теории во время прохождения теста не нужны. Это потенциальные следующие этапы, а не обязательства текущего изменения.

## 3. Предлагаемый новый текст профессиональной инструкции (EN)

Ниже — готовая замена абзаца `Theory` в §6 редакции 5.3 (можно выделить его в самостоятельный подраздел). Текст объединяет ранее обсуждавшиеся требования к глубине и Markdown-композиции с общей библиотекой микроуроков. Он рассчитан на будущий формат с поддержкой библиотек и Markdown. До реализации формата нельзя требовать от агента генерировать такой файл как совместимый с v5.

### Theory — a library of reusable educational micro-lessons

#### Purpose

Treat theory as a collection of short, self-contained educational articles about the concepts, principles, methods and mechanisms underlying the test questions. Each article is a micro-lesson, not an answer key, a definition copied from a glossary or an introduction to a particular solution.

Its purpose is to develop a deeper and more coherent understanding of the subject. The learner should gain something intellectually valuable beyond knowing the correct answer to a particular question. Aim to make the material interesting enough that a curious person may want to read it even after answering correctly.

#### Design the knowledge library and reuse its articles

Use the conceptual foundation and coverage map to identify the knowledge that the cards assess and require. Plan the main articles together with the pilot items, refine the library as the set grows, and link each card to the smallest sufficient set of relevant articles.

A theory article is an independent educational object with a stable ID, a meaningful title, a Markdown body and, where useful, its own illustrations. Create one high-quality article for a shared concept instead of writing multiple shallow or slightly rephrased versions of the same explanation in different cards.

A single article may support cards of different skills, difficulties and subtopics. A card may reference multiple articles when solving it requires several concepts or principles. Order the references in a helpful learning sequence, from the essential foundation to the relevant extension. Avoid unnecessary references; an optional interesting connection may belong in an article without requiring an additional article.

Do not equate a skill with a theory article. A skill describes a tested action, whereas theory explains the knowledge supporting that action. Do not split an article merely because related cards have different difficulty scores. Create a separate extension only when it addresses a distinct, useful aspect that would otherwise overload the foundational article.

Every article must be understandable independently of the card that links to it. Do not assume the learner has opened another article first: briefly state essential prerequisites or give sufficient supporting references at the card level. Keep the whole bank self-contained. Prefer a library of coherent, reusable ideas to a collection of card-specific explanations.

#### Intellectual content

Depending on the nature of the subject, explain the most useful of the following:

- **Essence and meaning:** what the concept represents and why it matters.
- **Mechanism and reasoning:** why a principle holds, how a process works, or how a relationship arises.
- **Connections:** how the concept relates to other important ideas and forms part of a larger system of knowledge.
- **Applications:** how the knowledge can be used in practical or theoretical situations.
- **Consequences:** useful, interesting or unexpected results that follow from the principle.
- **Conditions and limitations:** where the principle applies, where it does not, and which assumptions matter.
- **Misconceptions:** distinctions that prevent characteristic misunderstandings.

These are intellectual resources, not a mandatory template. Select the elements that contribute most to understanding. Do not merely state a definition or formula followed by an immediate application. Include a meaningful explanatory element — a reason, mechanism, intuitive model, example, connection, consequence or limitation — that develops understanding beyond the answer itself.

#### Subject-specific approaches

For mathematics, reveal the meaning behind formulas and theorems. Use geometric interpretations, intuitive arguments, short proofs, derivations, alternative representations and useful consequences. For physics and natural sciences, explain phenomena, causal relationships, models and their limits. For computer science and technology, explain operating principles, architectures, information flows, design decisions, trade-offs, practical applications and failure modes. For humanities and social sciences, explain historical context, causal relationships, essential distinctions and alternative interpretations where relevant; distinguish evidence from interpretation.

Adapt the depth, language, abstraction and examples to the education level and scope of the bank. Do not introduce unnecessary advanced prerequisites or unsupported claims merely to make the material sound sophisticated.

#### Educational composition and Markdown formatting

Present each article as a visually structured micro-lesson, rather than an uninterrupted block of text alternating with figures.

Use short, logically connected paragraphs. Use meaningful subheadings, bold emphasis for key concepts and conclusions, italics for useful distinctions, bullet or numbered lists for properties and sequences, tables for comparisons, mathematical formulas and derivations, blockquotes for memorable principles, and short illustrative code examples where they help explain a mechanism. Use the supported subset of the active format; never introduce arbitrary HTML, executable content, remote resources or unsupported syntax.

Choose the composition according to the nature of the knowledge. A simple concept may need only two well-written paragraphs; a complex mechanism may benefit from several short sections, a diagram and a comparison table. Formatting must reveal intellectual structure, not merely decorate the text. Avoid excessive fragmentation, needless headings, large tables and indiscriminate emphasis. Check readability on narrow screens as well as wider ones.

#### Illustrations and visual reasoning

Actively look for opportunities to explain knowledge visually. Use geometric constructions, diagrams, graphs, conceptual models and process schemes whenever they substantially improve understanding. A theoretical illustration should reveal a relationship, demonstrate a principle, explain a mechanism or support a derivation, not merely repeat the question's illustration.

Keep illustrations with their theory article, using the supported declarative figure schema and the article's supported figure-placement syntax. Place each figure where it supports the surrounding explanation. Refer to the significant objects and relationships it depicts. Preserve accessibility, subject accuracy, readability and the meaning of colours in both interface themes. If a figure cannot be rendered or checked, disclose that limitation; never claim visual verification without evidence.

#### Depth and length

Keep each article intellectually concentrated and suitable for optional reading during a short adaptive testing session. Recommended approximate lengths:

| Material | Typical words |
|---|---:|
| Elementary concept or terminology | 40–80 |
| Mathematical rule or scientific principle | 60–120 |
| Mechanism, technology or professional method | 80–150 |
| Complex concept requiring deeper explanation | 120–200 |

These are guidelines, not quotas. A concise explanation with an excellent illustration can be more valuable than a long text. Never add words merely to reach a target. Focus on one coherent idea and its most valuable immediate connections. Avoid textbook chapters, encyclopaedic surveys and long chains of prerequisites.

#### Relationship to the card and the solution

The question diagnoses knowledge; the hint supports independent reasoning; theory develops general understanding; the solution applies that understanding to the particular task; error reviews explain why specific alternatives are incorrect.

The solution must remain understandable without opening a theory article. Do not replace it with a reference to the library. Conversely, theory must not retell a specific question or its solution. An article may contain a worked example of its own when that helps transfer, but avoid giving away the exact answers to other cards through unnecessary reuse of their data or wording.

Theory is an educational resource and may reveal the principle needed to solve the question. Do not expose its contents, titles or figures in a way that cues an independent diagnostic answer before educational help is allowed. Prior learning is natural; a later independent response after study is evidence of transfer or subsequent performance, not the original diagnostic baseline.

#### Quality control

Before accepting the library and its links, check that:

- Each article delivers genuine explanatory value beyond the correct answer to any individual card. A mere definition, formula or paraphrase is insufficient unless it is accompanied by an appropriate explanatory element.
- Each article is accurate, self-contained, engaging, appropriate to the intended level, visually clear and as concise as its educational purpose permits.
- Meaningful examples, derivations, comparisons and illustrations have been used where they improve understanding; they are not required as decoration.
- Every card links to relevant and sufficient material, all references resolve within the bank, and there is no unnecessary semantic duplication between articles.
- The explanation of each card is still self-contained, and its hint and error reviews retain their distinct functions.

Review shared articles as independent educational works. When revising a shared article, check the relevance and correctness of the cards that depend on the changed content; the same article may serve several skills. Do not create a new article merely to avoid the work of reviewing a shared one.

The ultimate goal is to create a small but complete intellectual experience: an opportunity to understand something that the learner previously knew only superficially, misunderstood or had never considered. The criterion of instructional effectiveness is successful independent application in a new situation, not the number of words read or the fact that an article was opened.

---

### Сопутствующие правки в методологии 5.3

При интеграции нового раздела не оставлять противоречащие ему старые требования:

| Место | Изменение |
|---|---|
| Заголовок и §0 | Единая Adaptive Test Methodology; в Author проектировать карту знаний, опорные карточки и библиотеку совместно, затем наполнять банк и уточнять связи. Review и Improve используют те же критерии. |
| §2.2, §2.4 | В карте покрытия отражать связь навыков и карточек с нужными статьями; сохранять содержательно разные задания на перенос. Не требовать отдельной статьи на каждый Skill. |
| §6 | Заменить Theory приведённым текстом; оставить индивидуальные Hint, Explanation, Errors; согласовать вводный абзац и пример B.1 с библиотекой. |
| §7 | Различить иллюстрации карточки и иллюстрации статьи; требования предметной точности и читаемости действуют для обоих типов. |
| §8 | Добавить проверку библиотечных ссылок, полноты теории, смысловых дублей, Markdown, иллюстраций и отсутствия утечки ответов. |
| §9 | Банк по-прежнему один файл; в рабочих notes — карта связей, число статей, выявленные пробелы, источники значимых утверждений и выполненные проверки. Не дублировать сам текст статей в notes. |
| Приложения A и B | Обновить контракт и демонстрационные банки только после согласования и реализации формата. Согласовать все ссылки и статусы в основном тексте. |

Критерий качества теории для чек-листа (EN):

> Every theory article is a self-contained, visually structured micro-lesson with genuine explanatory value. The library covers the knowledge required by the cards without unnecessary semantic duplication. All theory references resolve; each card has a relevant, sufficient set of articles and a self-contained solution. Figures and Markdown have been checked with the actual renderer where available. Opening an article is not evidence of mastery.

## 4. Предложение структуры документа `adaptive-cards-v6`

### 4.1. Основной контракт

Предлагается минимальное расширение v5. Один импортируемый UTF-8 Markdown-файл, один предмет/тема/образовательный уровень и язык содержимого; метаданные, ID карточек, `Skill`, сложности 1–5 и остальные поля сохраняются. Английские структурные заголовки остаются неизменными независимо от языка текста.

Новый формат оправдан изменением семантики `Theory` и правил отображения. Не изменять правила v5 под тем же названием: существующие банки должны читаться как прежде.

```text
---
<metadata, format: adaptive-cards-v6>
---
# topic-id | Название подтемы
## card-id | 2
### Skill
...
### Question
...
### Options
...
### Answer
...
### Hint
...
### Theory
article-id-1
article-id-2
### Explanation
...
### Errors
...
### Figures
[]

# Theory Library
## article-id-1 | Название статьи
### Body
Содержательный Markdown; при необходимости формулы и маркеры рисунков.
### Figures
[]

## article-id-2 | Название статьи
### Body
...
### Figures
[]
```

Предлагаемые правила:

1. `# Theory Library` — зарезервированный точный структурный заголовок (без ` | `); встречается один раз, после последней карточки. В v6 все статьи помещаются в этот завершающий раздел. Это позволяет читать файл последовательно и разрешать ссылки после разбора всего банка.
2. В карточке `### Theory` — непустой список ID статей, по одному на строку, без маркеров списка и свободного текста; порядок задаёт рекомендуемую последовательность чтения. Повторы одного ID в карточке запрещены. Обычно достаточно одной–трёх статей; это методический ориентир, не квота. Ссылки только на статьи текущего банка.
3. В библиотеке `## article-id | Title` обозначает статью; ID уникальны среди статей данного банка, по прежнему шаблону `[a-z][a-z0-9-]{0,63}`; название непустое, до 200 символов. Пространство ID статей отдельно от ID карточек и навыков. Одна статья имеет строго два поля: `### Body` (непустой Markdown) и `### Figures` (JSON-массив, `[]` при отсутствии рисунков). Идентификаторы имеют смысл в рамках банка, не глобальные.
4. Поле Body — до 12000 символов как стартовый технический предел по аналогии с v5, а не методическая рекомендация объёма. Сохранить действующие защитные лимиты размера файла (2 MiB), количества тем, карточек, фигур и глубины вложенности; отдельно ограничить число статей (например, до 2000) и проверить пригодность лимитов на пилотных банках. Не увеличивать лимиты без необходимости. Эти конкретные числа для v6 предложены, не проверены в приложении.
5. Все ссылки должны разрешаться после чтения файла; отсутствующие и дублированные ID, повторные структурные поля и невалидные объекты — ошибки импорта с указанием карточки/статьи и места дефекта. Неиспользуемые статьи — предупреждение методической проверки, а не причина потерять весь импорт. В полноценном банке обычно не нужны осиротевшие материалы; допустимость объясняется в notes.
6. `### Figures` карточки сохраняет прежнюю схему v5 и цели `question`, `option:<id>`, `hint`, `explanation`, `error:<id>`, но для v6 цель `theory` в карточке запрещена: теория и её рисунки принадлежат статье. Старые банки с `target: theory` продолжают отображаться согласно своей версии.
7. Для иллюстраций статьи использовать тот же декларативный набор геометрических примитивов, стилей, координат, преобразований и доступных описаний. Предлагаемый объект статьи содержит `id`, `description`, `shapes` (без `target`, поскольку владелец уже определён). Можно иметь несколько рисунков статьи, каждый до прежних ограничений; максимум 15 на статью как стартовый предел. Не менять сам рендерер геометрических примитивов без необходимости.
8. Позиция рисунка в статье задаётся отдельной строкой `{{figure:figure-id}}` в Body. Это локальный маркер формата, а не шаблон с вычисляемыми выражениями. Каждый рисунок должен иметь ровно один такой маркер; ссылки вне статьи, неизвестные ID, дубли и невставленные фигуры отклоняются. Внутри fenced code маркер считается буквальным текстом. Размещение обеспечивает связную композицию, в отличие от вывода всех картинок после текста.

### 4.2. Markdown в теории

В первой версии включить безопасное, документированное подмножество Markdown в Body статьи:

- абзацы и пустые строки;
- внутренние подзаголовки H4–H6 (семантически ниже заголовка статьи; H1–H3 зарезервированы структурой файла);
- жирный и курсив, inline code, списки, таблицы, blockquote;
- fenced code blocks для коротких примеров, только отображение как текста;
- формулы `$...$` и `$$...$$` с прежним ограниченным математическим синтаксисом и `\$` для буквального доллара вне кода;
- локальные маркеры иллюстраций.

Разбор внешней структуры должен учитывать состояние Markdown-блоков: точная строка `### Figures` завершает Body только вне fenced code; заголовки, разделители, таблицы с ` | ` и фигуры внутри кода не должны интерпретироваться как границы банка, записи вариантов или формулы. Резервированные структурные заголовки H1–H3 вне кода в Body недопустимы, а внутренние H4–H6 и строки таблиц допустимы. Непарные ограждения и повреждённая структура дают понятную ошибку. Согласовать грамматику и поведение на пограничных примерах до фиксации контракта.

Markdown рендерить как безопасную разметку (allowlist поддерживаемых узлов). Не исполнять код; не разрешать raw HTML, произвольный SVG, скрипты, внешние изображения, iframe, загрузку удалённых ресурсов или внедрение CSS. Ссылки на внешние ресурсы для первого этапа не нужны; запретить активные URL и Markdown-изображения, а источники экспертизы оставить в notes. Математику и маркеры рисунков обрабатывать как отдельные разрешённые узлы; содержимое inline/fenced code не интерпретировать как математику или маркеры. Не полагаться на регулярную замену строк для безопасности.

Для минимального объёма изменения остальные поля карточки оставить с буквальным отображением v5. Возможность Markdown в `Explanation`, `Hint`, `Errors` полезна, но может быть отдельным расширением после проверки нового рендерера; она не нужна для выполнения текущей цели.

## 5. Полный демонстрационный банк (предложенный синтаксис)

Это небольшой самодостаточный пример структуры: три существующие по смыслу геометрические карточки, две общие статьи и одна иллюстрация в статье. Он показывает связи многие-ко-многим, а не полноценный адаптивный банк. Значения сложности 2 и 3 здесь иллюстративны, без новой калибровки. Формат v6 ещё не реализован/не проверен в приложении; копировать его в действующий импортёр как готовый банк нельзя.

```markdown
---
title: "Геометрия — библиотека теории (пример)"
format: adaptive-cards-v6
subject: "Математика"
topic: "Геометрия"
education_level: "Средняя школа"
---
# triangles | Треугольники
## triangles-5 | 2
### Skill
right-triangle-length | Находить неизвестную сторону прямоугольного треугольника по двум другим
### Question
Катеты прямоугольного треугольника равны 6 и 8 см. Найдите гипотенузу.
### Options
a | 10 см
b | 14 см
c | $\sqrt{28}$ см
d | 100 см
### Answer
a
### Hint
Определите, какая сторона лежит напротив прямого угла. Как теорема Пифагора связывает её с двумя известными сторонами?
### Theory
pythagorean-theorem
### Explanation
По теореме Пифагора $c=\sqrt{6^2+8^2}=\sqrt{100}=10$ см.
### Errors
b | Сумма катетов — длина ломаной, а не гипотенуза.
c | Вычитание квадратов используется при поиске катета, если известна гипотенуза.
d | 100 см² — квадрат длины. Чтобы получить длину, нужно извлечь квадратный корень.
### Figures
[]

## triangles-9 | 2
### Skill
right-triangle-length | Находить неизвестную сторону прямоугольного треугольника по двум другим
### Question
Гипотенуза прямоугольного треугольника 13 см, один катет 5 см. Найдите второй катет.
### Options
a | 12 см
b | 8 см
c | $\sqrt{194}$ см
d | 18 см
### Answer
a
### Hint
Выразите квадрат неизвестного катета из теоремы Пифагора.
### Theory
pythagorean-theorem
### Explanation
Гипотенуза — самая длинная сторона. По теореме Пифагора второй катет равен $\sqrt{13^2-5^2}=\sqrt{144}=12$ см.
### Errors
b | Разность длин гипотенузы и катета не является другим катетом.
c | Сложение квадратов катетов нужно при поиске гипотенузы; здесь она уже известна.
d | Катет не может быть длиннее гипотенузы 13 см.
### Figures
[]

## triangles-10 | 3
### Skill
isosceles-height | Находить высоту равнобедренного треугольника через половину основания
### Question
Боковые стороны равнобедренного треугольника по 5 см, основание 6 см. Найдите высоту к основанию.
### Options
a | 3 см
b | 4 см
c | $\sqrt{61}$ см
d | 8 см
### Answer
b
### Hint
Проведите высоту к основанию. Какие стороны получившегося прямоугольного треугольника известны?
### Theory
isosceles-triangle
pythagorean-theorem
### Explanation
Высота к основанию равнобедренного треугольника делит основание пополам. Получаем прямоугольный треугольник с гипотенузой 5 см и катетом 3 см. По теореме Пифагора $h=\sqrt{5^2-3^2}=4$ см.
### Errors
a | 3 см — половина основания, а не высота.
c | В качестве известного катета берут половину основания, а не всё основание. Высота — другой катет, не гипотенуза.
d | Высота к основанию не может быть длиннее боковой стороны 5 см.
### Figures
[]

# Theory Library
## pythagorean-theorem | Теорема Пифагора
### Body
В прямоугольном треугольнике две стороны, образующие прямой угол, называются **катетами**, а сторона напротив него — **гипотенузой**.

#### Геометрический смысл

Если построить квадрат на каждой стороне прямоугольного треугольника, площадь квадрата на гипотенузе будет равна сумме площадей двух других квадратов.

{{figure:three-squares}}

Поскольку площадь квадрата равна квадрату его стороны, получаем:

$$a^2+b^2=c^2$$

Здесь a и b — катеты, c — гипотенуза.

#### Как применять

| Что известно | Что можно найти |
|---|---|
| Катеты a и b | $c=\sqrt{a^2+b^2}$ |
| Гипотенуза c и катет a | $b=\sqrt{c^2-a^2}$ |

Этот принцип помогает находить диагонали, высоты фигур и расстояния. Он работает непосредственно для прямоугольных треугольников, поэтому часто первый шаг решения — построить такой треугольник.

**Обратная теорема:** если квадрат самой длинной стороны треугольника равен сумме квадратов двух остальных, треугольник прямоугольный.
### Figures
[{"id":"three-squares","description":"Прямоугольный треугольник с квадратами на катетах a и b и гипотенузе c; площади обозначены a², b², c².","shapes":[{"id":"triangle","type":"polygon","points":[[35,40],[35,64],[67,40]],"strokeWidth":2.5},{"id":"square-a","type":"polygon","points":[[35,40],[35,64],[11,64],[11,40]],"color":"red","fill":"soft"},{"id":"square-b","type":"polygon","points":[[35,40],[67,40],[67,8],[35,8]],"color":"blue","fill":"soft"},{"id":"square-c","type":"polygon","points":[[35,64],[67,40],[91,72],[59,96]],"color":"accent","fill":"soft"},{"id":"right-angle","type":"polyline","points":[[35,46],[41,46],[41,40]]},{"id":"area-a","type":"label","at":[23,52],"text":"a²"},{"id":"area-b","type":"label","at":[51,24],"text":"b²"},{"id":"area-c","type":"label","at":[63,68],"text":"c²"}]}]

## isosceles-triangle | Симметрия равнобедренного треугольника
### Body
У равнобедренного треугольника две боковые стороны равны, а углы при основании равны между собой. Если соединить вершину между равными сторонами с серединой основания, получатся два равных треугольника: у них равны все три соответствующие стороны.

#### Одно построение — три свойства

Линия от вершины к середине основания одновременно является:

- **медианой** — делит основание пополам;
- **биссектрисой** — делит угол при вершине пополам;
- **высотой** — перпендикулярна основанию, поскольку смежные углы у его середины равны.

Такая симметрия позволяет свести задачу о целом равнобедренном треугольнике к задаче об одном прямоугольном треугольнике. Например, если известны основание и боковая сторона, высоту можно найти по теореме Пифагора. Для произвольного треугольника три указанных отрезка не обязаны совпадать.
### Figures
[]
```

### Пример связей для LLM и агентных систем

Структура библиотеки одинаково применима к технологическим темам. Ниже не новые карточки, а предложение связей для уже имеющихся ID:

| Карточка из `llm-agents.md` | Возможные статьи библиотеки |
|---|---|
| `llm-temperature-purpose` | `sampling-temperature` |
| `llm-temp-order` | `sampling-temperature` |
| `llm-few-shot` | `in-context-learning` |
| `llm-context-training` | `in-context-learning`, `fine-tuning` |
| `llm-kv-cache` | `causal-attention`, `kv-cache` |
| `llm-cache-layer-edit` | `causal-attention`, `kv-cache` (при необходимости отдельное углубление об инвалидации кэша) |
| `llm-rag-definition` | `rag-pipeline` |
| `llm-rag-or-training` | `rag-pipeline`, `fine-tuning` |
| `llm-rag-missing-evidence` | `rag-pipeline`, `rag-evaluation` |

Например, качественная статья `sampling-temperature` может показать два распределения вероятностей при одинаковых логитах и разных температурах, объяснить сглаживание и сохранение порядка вероятностей при положительной температуре, связать параметр с разнообразием и отделить разнообразие от достоверности. Одна такая статья обслуживает и терминологический вопрос, и более глубокое математическое задание.

## 6. Поведение приложения

Пользователь открывает «Теория» и видит ссылки на относящиеся к текущей задаче статьи (или сразу одну статью, если она единственная). Название, Markdown, формулы и рисунки образуют единое читаемое представление. При нескольких статьях сохраняется заданный порядок; необязательно открывать все. Индивидуальные подсказка, решение и разбор ошибок остаются доступными по своим правилам.

При независимой диагностической попытке содержимое, названия и иллюстрации теории не должны выдавать ответ заранее. В обучении сохранить действующее правило: теория и решение после попытки, подсказка доступна по существующему сценарию; в диагностике материалы доступны в итогах. Не менять сам алгоритм адаптации в рамках этой задачи. Сохранять различие между самостоятельным ответом, ответом с помощью и последующим решением после обучения.

Полезное, но необязательное улучшение интерфейса — отмечать статью «ранее просмотрена» и не навязывать повторное чтение в пределах сеанса. Такая отметка не равна освоению и не повышает оценку компетентности. Если реализуется, ключ идентичности должен включать банк и ID статьи, а при обновлении материала корректно учитывать его редакцию. Глобальная история чтения и личная библиотека пользователя пока не требуются.

## 7. Совместимость и миграция

- Сохранять чтение и отображение прежних v2–v5; в частности, v5 использует буквальную индивидуальную Theory и карточные рисунки `target: theory`. Не переинтерпретировать старое поле как ID и не включать новый Markdown-рендеринг для старых текстов автоматически.
- Внутри приложения можно использовать общий интерфейс показа образовательного материала для старого inline-текста и новой статьи, без обязательной физической конвертации существующих файлов. Выбор внутренней реализации — за разработчиком.
- Переход существующего банка на v6 — отдельная содержательная редактура. Выявить общие понятия, создать или объединить содержательные статьи, перенести/проверить рисунки, связать задачи; не ограничиваться заменой строки `format` или дедупликацией по точному совпадению текста.
- Сохранять ID той же задачи при редактуре, новую задачу считать новой сущностью согласно методологии. Не менять сложность только из-за переноса теории. При изменении самих вопросов и вариантов проверять сложность по прежним критериям.
- Сохранить исходные банки; сначала проверить новую схему и интерфейс на демонстрационных материалах, затем выбрать небольшую содержательную выборку из геометрии и LLM для пилотного улучшения. Массовая миграция не является текущим требованием.

## 8. Критерии приёмки и следующий шаг

Ожидаемый результат — работающий импорт и отображение автономного банка с общей библиотекой, а также согласованная профессиональная инструкция, которая позволяет агенту создавать и улучшать такие банки. Конкретный синтаксис и инструменты реализации можно изменить по обоснованным техническим причинам, сохранив пользовательские свойства и явно зафиксировав итоговый контракт.

| Проверка | Критерий |
|---|---|
| Повторное использование | Две карточки, ссылающиеся на один ID, показывают один и тот же материал, без копирования текста в карточки. |
| Несколько статей | Карточка с двумя ссылками открывает обе статьи в заданном порядке. |
| Валидация | Ошибочные ID, отсутствующие ссылки, дубли, неправильные рисунки/маркеры, незакрытые блоки диагностируются понятно; повреждённый файл не становится частично принятым без явного статуса. |
| Markdown | Абзацы, внутренние заголовки, списки, таблицы, формулы и код корректно сосуществуют; вложенная разметка не ломает импорт. Код и опасный контент не исполняются, сетевые ресурсы не загружаются. |
| Иллюстрации | Рисунок показывается в указанном месте статьи, с доступным описанием, читаемым в светлой и тёмной теме и при контрольной ширине 300 CSS px. Проверить минимум одну статью с несколькими рисунками. |
| Независимая диагностика | До разрешённого момента обучения не раскрываются текст, заголовки и иллюстрации статей; режимы диагностики и обучения сохраняют существующее поведение. |
| Регрессия | Старые банки v2–v5, включая v5 с inline-теорией и её иллюстрацией, по-прежнему импортируются и отображаются корректно. |
| Методическая ценность | На пилотной геометрии и LLM теория действительно объясняет механизм/принцип, даёт переносимое понимание, не пересказывает каждое решение. Число статей меньше числа карточек там, где проверяется общее знание; искусственная экономия за счёт потери нужного материала не допускается. |
| Проверка зависимостей | При правке общей статьи понятен список связанных карточек; Критик/Редактор проверяет затронутое содержание и связи, а не повторяет полный аудит без причины. |

Порядок действий, который предлагается Ди:

1. Сопоставить предложение с текущим парсером, моделью данных, экраном теории и контрактами версии в реальном репозитории. Согласовать точную грамматику, обработку Markdown, лимиты и обратную совместимость.
2. Реализовать минимальный v6, обновить тесты парсера, отображения и безопасности, проверить реальные сценарии по таблице приёмки. Не менять не относящиеся к задаче алгоритмы и интерфейсы.
3. Интегрировать предложенный текст в единую профессиональную методологию на базе 5.3, синхронизировать её технические примеры с реально поддерживаемой схемой. Не объявлять v6 действующим до проверки.
4. Провести содержательный пилот на нескольких группах связанных карточек геометрии и LLM. Сравнить прежнюю индивидуальную теорию с новыми микроуроками по глубине, читаемости, полезности, покрытию и дублированию. Объём текста и число статей — вспомогательные показатели, не самостоятельная цель. При возможности проверить перенос знания новой задачей на людях; без такого эксперимента не утверждать доказанный учебный эффект.

### Что не сделано в этом handoff

Здесь не менялись приложение, действующая инструкция 5.3, исходные банки или их оценки сложности. Реальный репозиторий парсера/рендерера не исследован, поэтому технические свойства v6 и возможности импорта — проектное предложение. Пример предназначен для проверки предлагаемого контракта, а не для промышленного использования или эмпирической оценки трудности. Пример проверен локальным скриптом: порядок полей, три карточки, две статьи, ключи и разборы, согласованность Skill, разрешение ссылок и маркеров, JSON рисунка и диапазоны координат; расчёты ответов (10, 12, 4 см) и геометрия трёх квадратов (площади 576, 1024, 1600 в условных квадратных единицах) проверены. Это не тест действующего импортёра. Отрисовка и независимая экспертиза не выполнены.

Главная идея: **банк задач диагностирует знания, библиотека микроуроков развивает знания. Вместе они формируют адаптивный образовательный продукт, в котором хороший материал создаётся один раз и доступен там, где он нужен.**
