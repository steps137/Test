/** Shared interface messages and structured validation errors; no DOM, storage or session state. */
(function(root) {
    'use strict';
    // Columns are en / ua / ru. Authored bank content never passes through this dictionary.
    const strings = {
        queryTitle:['Invalid HTML parameters','Помилка в параметрах HTML','Ошибка в параметрах HTML'],
        queryInvalid:['The following parameters were ignored. Check their names and values.','Ці параметри пропущено. Перевірте назви й значення.','Эти параметры пропущены. Проверьте названия и значения.'],
        queryValid:['Supported parameters','Допустимі параметри','Допустимые параметры'],
        queryCheck:['check or check=1 opens card review. check=0 switches it off.','check або check=1 відкриває перегляд карток. check=0 вимикає його.','check или check=1 включает просмотр карточек. check=0 выключает его.'],
        queryDebug:['debug=1 highlights correct answers before the attempt. debug=0 switches it off.','debug=1 позначає правильні відповіді до спроби. debug=0 вимикає підсвічування.','debug=1 выделяет правильные ответы до попытки. debug=0 выключает выделение.'],
        appName:['Knowledge','Знання','Знания'],
        pageTitle:['Knowledge — adaptive practice','Знання — адаптивна практика','Знания — адаптивная практика'],
        skip:['Skip to content','До вмісту','К содержимому'],
        uiLanguage:['Interface language','Мова інтерфейсу','Язык интерфейса'],
        lightTheme:['Switch to light theme','Увімкнути світлу тему','Включить светлую тему'],
        darkTheme:['Switch to dark theme','Увімкнути темну тему','Включить тёмную тему'],
        adaptivePractice:['Adaptive practice','Адаптивна практика','Адаптивная практика'],
        intro:['Choose a test. Difficulty adapts to your answers in each subtopic.','Виберіть тест. Складність змінюватиметься за відповідями в кожній підтемі.','Выберите набор. Сложность подстроится под ответы в каждой подтеме.'],
        chooseMaterial:['Tests and lectures','Тести й лекції','Тесты и лекции'],
        fileOpen:['Choose file','Вибрати файл','Выбрать файл'],help:['Help','Допомога','Помощь'],
        dropHelp:['Drop a Markdown test or lecture here.','Можна перетягнути сюди Markdown-файл із тестом або лекцією.','Можно перетащить сюда Markdown-файл с тестом или лекцией.'],
        lectureOpen:['Lecture','Лекція','Лекция'],
        reopenLecture:['Open lecture','Відкрити лекцію','Открыть лекцию'],
        reopenLectureNamed:['Open lecture: {0}','Відкрити лекцію: {0}','Открыть лекцию: {0}'],
        lecturePreview:['Lecture preview','Попередній перегляд лекції','Предпросмотр лекции'],
        lectureLoaded:['Opened lecture: {0}','Відкрито лекцію: {0}','Открыта лекция: {0}'],
        lectureLoadError:['Could not open the lecture. {0}','Не вдалося відкрити лекцію. {0}','Не удалось открыть лекцию. {0}'],
        lectureCheckLine:['Check line {0}.','Перевірте рядок {0}.','Проверьте строку {0}.'],
        lectureUnknownElement:['Line {0}: Show refers to an undeclared element «{1}».','Рядок {0}: Show посилається на неоголошений елемент «{1}».','Строка {0}: Show ссылается на необъявленный элемент «{1}».'],
        lectureFileRetry:['Check the lecture format and open the file again.','Перевірте формат лекції та відкрийте файл знову.','Проверьте формат лекции и откройте файл снова.'],
        lectureSource:['Lecture: {0}','Лекція: {0}','Лекция: {0}'],
        lectureChapterId:['Chapter: {0}','Розділ: {0}','Глава: {0}'],
        lecturePosition:['Slide: {0} · Block: {1}','Слайд: {0} · Блок: {1}','Слайд: {0} · Блок: {1}'],
        lectureClose:['Close lecture','Закрити лекцію','Закрыть лекцию'],
        lectureContents:['Contents','Зміст','Оглавление'],
        lectureChapterSlides:['Slides in {0}','Слайди теми «{0}»','Слайды темы «{0}»'],
        lecturePlayback:['Lecture controls','Керування лекцією','Управление лекцией'],
        lecturePause:['Pause','Пауза','Пауза'],
        lecturePlay:['Play','Відтворити','Воспроизвести'],
        lectureRestart:['Replay lecture','Повторити лекцію','Повторить лекцию'],
        lectureRepeat:['Repeat block','Повторити блок','Повторить блок'],
        lectureListen:['Turn on audio','Увімкнути звук','Включить звук'],
        lectureMute:['Turn off audio','Вимкнути звук','Выключить звук'],
        lectureAudioBlocked:['Select “Turn on audio” to play narration.','Натисніть «Увімкнути звук», щоб почути озвучення.','Нажмите «Включить звук», чтобы запустить озвучку.'],
        lectureAudioFailed:['Audio did not play. Continuing with text.','Не вдалося відтворити звук. Показ триває в текстовому режимі.','Не удалось воспроизвести звук. Показ продолжается в текстовом режиме.'],
        lecturePrevBlock:['Previous block','Попередній блок','Предыдущий блок'],
        lectureNextBlock:['Next block','Наступний блок','Следующий блок'],
        lectureTranscript:['Text','Текст','Текст'],
        readyTests:['Ready-made tests','Готові тести','Готовые тесты'],sets:['Tests: {0}','Тестів: {0}','Наборов: {0}'],
        catalogInfo:['Information','Інформація','Информация'],catalogFilters:['Filters','Фільтри','Фильтры'],
        subject:['Subject','Предмет','Предмет'],topic:['Topic','Тема','Тема'],educationLevel:['Level','Рівень','Уровень'],language:['Language','Мова','Язык'],cards:['Cards','Карток','Карточек'],
        reset:['Reset','Скинути','Сбросить'],all:['All','Усі','Все'],
        catalogRegion:['Ready-made test table','Таблиця готових тестів','Таблица готовых тестов'],
        catalogCaption:['Choose a test row with a click, Enter or Space. Headers sort the table.','Виберіть рядок тесту натисканням, Enter або пробілом. Заголовки сортують таблицю.','Выберите строку теста нажатием, Enter или пробелом. Заголовки сортируют таблицу.'],
        difficulty:['Difficulty {0}','Складність {0}','Сложность {0}'],
        subtopics:['Subtopics','Підтем','Подтем'],
        helpStartTitle:['Start with a ready-made test','Почніть із готового прикладу','Начните с готового примера'],
        helpStart:['Choose a ready-made test or upload your own file.','Виберіть готовий тест або завантажте власний файл.','Выберите готовый тест или загрузите свой файл.'],
        authorBefore:['To create your own tests, ','Щоб створити власні тести, ','Чтобы создать свои тесты, '],
        authorLink:['download the authoring skill (ZIP)','завантажте скіл автора (ZIP)','скачайте скил автора (ZIP)'],
        authorAfter:[' and upload it to ChatGPT or Claude.',' і додайте архів у ChatGPT або Claude.',' и загрузите архив в ChatGPT или Claude.'],
        helpAuthorLevel:['In the chat, specify the subject, topic and level (primary, middle or high school, higher education, or expert). You can also describe your audience in your own words.','У чаті вкажіть предмет, тему й рівень (початкова, середня, старша чи вища школа або експертний рівень). Цільову аудиторію можна також описати своїми словами.','В чате укажите предмет, тему и уровень (начальная, средняя, старшая или высшая школа либо экспертный уровень). Целевую аудиторию можно также описать своими словами.'],
        helpAuthorNotes:['The chat may create two files. If it does, ignore the *.notes.md file.','Чат може створити два файли. У такому разі пропустіть файл *.notes.md.','Чат может создать два файла. В этом случае проигнорируйте файл *.notes.md.'],
        whatTest:['Subtopics to practice','Що перевіримо','Что проверим'],
        reviewTopicHelp:['Review every card in the selected subtopics.','Перегляньте всі картки вибраних підтем.','Просмотрите все карточки выбранных подтем.'],
        learning:['Learning','Навчання','Обучение'],
        testMetadata:['Subject: {0} · {1} · {2}','Предмет: {0} · {1} · {2}','Предмет: {0} · {1} · {2}'],
        questionCount:['Questions','Питань','Вопросов'],
        difficultyMaximum:['Maximum','Максимум','Максимум'],
        maxDifficulty:['Maximum difficulty','Максимальна складність','Максимальная сложность'],
        lessonBuild:['Build a lesson','Зібрати урок','Собрать урок'],
        lessonCollapse:['Collapse lesson settings','Згорнути склад уроку','Свернуть состав урока'],
        lessonStart:['Start lesson','Почати урок','Начать урок'],
        lessonPractice:['Go to lesson exercises','Перейти до вправ уроку','Перейти к заданиям урока'],
        lesson:['Lesson','Урок','Урок'],
        lessonContents:['Lesson plan','Склад уроку','Состав урока'],
        lessonReview:['Review','Повторення','Повторение'],
        lessonPuzzle:['Brain teasers','Кмітливість','Сообразительность'],
        lessonSubtopic:['Subtopic','Підтема','Подтема'],
        lessonLecture:['Lecture before exercises','Лекція перед вправами','Лекция перед заданиями'],
        lessonNoReview:['No review','Без повторення','Без повторения'],
        lessonAllSubtopics:['All subtopics','Усі підтеми','Все подтемы'],
        lessonUnavailable:['No matching questions at this level and language.','Немає відповідних завдань для цього рівня й мови.','Нет подходящих заданий для этого уровня и языка.'],
        lessonAvailable:['Available at the selected difficulty: {0}.','Доступно за вибраної складності: {0}.','Доступно при выбранной сложности: {0}.'],
        lessonCountError:['Enter a whole number from {0}.','Введіть ціле число від {0}.','Введите целое число от {0}.'],
        lessonTotal:['{0} questions · Main topic: {1} · Review: {2} · Brain teasers: {3}','Завдань: {0} · Основна тема: {1} · Повторення: {2} · Кмітливість: {3}','Заданий: {0} · Основная тема: {1} · Повторение: {2} · Сообразительность: {3}'],
        lessonSkip:['Skip','Пропустити','Пропустить'],
        lessonExercisesDone:['Lesson progress: {0} of {1} questions completed.','Перебіг уроку: пройдено {0} з {1} завдань.','Пройдено заданий урока: {0} из {1}.'],
        lessonMainResult:['Main topic · {0}','Основна тема · {0}','Основная тема · {0}'],
        lessonExtras:['Extra questions','Додаткові завдання','Дополнительные задания'],
        lessonExtraResult:['{0} · {1} · Planned: {2}','{0} · {1} · Заплановано: {2}','{0} · {1} · Запланировано: {2}'],
        lessonSkipped:['Skipped: {0}','Пропущено: {0}','Пропущено: {0}'],
        quotaIncrease:['Increase question count','Збільшити кількість питань','Увеличить количество вопросов'],
        quotaDecrease:['Decrease question count','Зменшити кількість питань','Уменьшить количество вопросов'],
        order:['Subtopic order','Порядок підтем','Порядок подтем'],sequential:['Sequential','Послідовно','Последовательно'],random:['Random','Випадково','Случайно'],
        start:['Start practice','Почати практику','Начать практику'],
        adaptationHelp:['Each subtopic starts at difficulty 1. Each independent correct answer raises the difficulty; an error or “Don’t know” lowers it, within 1–5. A hint before answering keeps the difficulty unchanged.','Кожна підтема починається зі складності 1. Кожна самостійна правильна відповідь підвищує складність; помилка або «Не знаю» знижує її в межах 1–5. Підказка до відповіді залишає складність без змін.','Старт со сложности 1 в каждой подтеме. Каждый самостоятельный верный ответ повышает сложность; ошибка или «Не знаю» понижают, в пределах 1–5. Подсказка до ответа сохраняет сложность.'],
        cardReview:['Card review','Перевірка карток','Проверка карточек'],reviewHelp:['Review includes every card in the selected subtopics, in bank order then increasing difficulty. Quotas and random order do not apply; no answers or scores are recorded.','Перевірка охоплює всі картки вибраних підтем у порядку банку, далі за зростанням складності. Квоти й випадковий порядок не діють; відповіді та бали не записуються.','Просмотр включает все карточки выбранных подтем в порядке банка, затем по возрастанию сложности. Квоты и случайный порядок не действуют; ответы и баллы не записываются.'],
        previousCard:['Previous card','Попередня картка','Предыдущая карточка'],nextCard:['Next card','Наступна картка','Следующая карточка'],exitReview:['Back to settings','До налаштувань','К настройке'],reviewPosition:['Card {0} of {1}','Картка {0} з {1}','Карточка {0} из {1}'],reviewProgress:['Card review progress','Поступ перевірки карток','Позиция просмотра карточек'],
        averageScore:['Average score','Середній бал','Средний балл'],averageScoreValue:['Average score: {0}','Середній бал: {0}','Средний балл: {0}'],scoreNumber:['{0}','{0}','{0}'],metricDetails:['{0} · {1}','{0} · {1}','{0} · {1}'],
        finish:['Finish early','Завершити достроково','Завершить досрочно'],
        answeredProgress:['Questions answered','Питань із відповіддю','Отвечено вопросов'],question:['Question','Питання','Вопрос'],questionNumber:['Question {0}','Питання {0}','Вопрос {0}'],position:['Question {0} of {1}','Питання {0} з {1}','Вопрос {0} из {1}'],
        questionRegion:['Question text','Умова питання','Условие вопроса'],actionsRegion:['Answer and actions','Відповідь і дії','Ответ и действия'],optionsRegion:['Question and answer options','Питання та варіанти відповіді','Вопрос и варианты ответа'],chooseAnswer:['Choose one answer','Виберіть одну відповідь','Выберите один ответ'],
        next:['Next','Далі','Дальше'],unknown:['Don’t know','Не знаю','Не знаю'],hint:['Hint','Підказка','Подсказка'],theory:['Theory','Теорія','Теория'],explain:['Explain','Поясни','Объясни'],explanation:['Explanation','Пояснення','Объяснение'],
        correctOption:['Correct option','Правильний варіант','Правильный вариант'],wrongOption:['Incorrect option','Неправильний варіант','Неправильный вариант'],
        noHint:['The author has not provided a hint for this card.','Для цієї картки авторську підказку не передбачено.','Для этой карточки авторская подсказка не предусмотрена.'],
        noTheory:['This test has no separate theory.','У цьому тесті немає окремої теорії.','В этом наборе нет отдельной теории.'],
        firstAnswer:['Answer or choose “Don’t know” first.','Спочатку дайте відповідь або натисніть «Не знаю».','Сначала ответьте или нажмите «Не знаю».'],
        diagnosticExplain:['Explanations are available in diagnostic results.','Пояснення доступні в підсумках діагностики.','Объяснения доступны в итогах диагностики.'],
        diagnosticHint:['Hints are available in diagnostic results.','Підказки доступні в підсумках діагностики.','Подсказки доступны в итогах диагностики.'],
        diagnosticTheory:['Theory is available in diagnostic results.','Теорія доступна в підсумках діагностики.','Теория доступна в итогах диагностики.'],
        correctHint:['Hints are unavailable after a correct answer.','Після правильної відповіді підказка недоступна.','После правильного ответа подсказка недоступна.'],
        accepted:['Answer recorded. Review will be available at the end.','Відповідь прийнято. Розбір буде доступний після завершення.','Ответ принят. Разбор будет доступен после завершения.'],
        correct:['Correct','Правильно','Верно'],wrong:['Incorrect','Неправильно','Неверно'],unknownAnswer:['Answer: don’t know','Відповідь: не знаю','Ответ: не знаю'],errors:['Errors','Помилки','Ошибки'],
        results:['RESULTS OF THIS SESSION','РЕЗУЛЬТАТИ ЦЬОГО ПРОХОДЖЕННЯ','РЕЗУЛЬТАТЫ ЭТОГО ПРОХОЖДЕНИЯ'],byTopic:['By subtopic','За підтемами','По подтемам'],byDifficulty:['By question difficulty','За складністю питань','По сложности вопросов'],repeat:['What to review','Що повторити','Что повторить'],review:['Answer review','Розбір відповідей','Разбор ответов'],back:['Set up a new session','До налаштувань нового проходження','К настройкам нового прохождения'],
        source:['Test: {0}','Тест: {0}','Тест: {0}'],cardId:['Card: {0}','Картка: {0}','Карточка: {0}'],
        cancel:['Cancel','Скасувати','Отмена'],confirm:['Confirm','Підтвердити','Подтвердить'],close:['Close','Закрити','Закрыть'],task:['Problem','Задача','Задача'],noScript:['Enable JavaScript in your browser to use this app.','Для роботи карток увімкніть JavaScript у браузері.','Для работы карточек включите JavaScript в браузере.'],
        checking:['Validating test…','Перевіряємо тест…','Проверяем набор…'],
        replaceTitle:['Load a new test?','Завантажити новий тест?','Загрузить новый набор?'],replaceMessage:['The current session and its answers will be lost. Results are not saved.','Поточне проходження та його відповіді буде втрачено. Результати не зберігаються.','Текущее прохождение и его ответы будут потеряны. Результаты не сохраняются.'],
        cancelled:['Import cancelled. The current session remains in memory.','Завантаження скасовано. Поточне проходження збережено в пам’яті.','Загрузка отменена. Текущее прохождение сохранено в памяти.'],loaded:['Loaded {0}. {1} cards; subtopics: {2}.','Завантажено {0}. Карток: {1}; підтем: {2}.','Загружен {0}. {1} карточек; подтем: {2}.'],
        loadError:['Could not load the test. {0}','Не вдалося завантажити тест. {0}','Не удалось загрузить набор. {0}'],retry:['Correct the file and load it again. The current test and answers are unchanged.','Виправте файл і завантажте знову. Поточний тест і відповіді не змінено.','Исправьте набор и загрузите снова. Текущий набор и ответы не изменены.'],
        noMatches:['No tests match these filters. Change the filters or choose Reset.','За вибраними фільтрами тестів немає. Змініть фільтри або натисніть «Скинути».','Наборов по выбранным фильтрам нет. Измените фильтры или нажмите «Сбросить».'],selectTest:['Choose test: {0}','Вибрати тест: {0}','Выбрать тест: {0}'],
        cardCount:['{0} cards','Карток: {0}','{0} карточек'],pieces:['{0} items','{0} шт.','{0} шт.'],
        quotaHelp:['Questions per subtopic. Enter a positive whole number. Planned total: {0}.','Питань на підтему. Введіть додатне ціле число. Разом заплановано: {0}.','Вопросов на подтему. Введите положительное целое число. Всего запланировано: {0}.'],
        selectTopic:['Select at least one subtopic.','Виберіть хоча б одну підтему.','Выберите хотя бы одну подтему.'],invalidQuota:['Enter a positive whole number of questions per subtopic.','Введіть додатне ціле число питань на підтему.','Введите положительное целое число вопросов на подтему.'],
        invalidMaxDifficulty:['Choose a maximum difficulty from 1 to 5.','Виберіть максимальну складність від 1 до 5.','Выберите максимальную сложность от 1 до 5.'],
        noCardsWithinDifficulty:['No cards in the selected subtopics at level {0} or below. Choose another subtopic or raise the limit.','У вибраних підтемах немає карток зі складністю до {0} включно. Виберіть іншу підтему або підвищте межу.','В выбранных подтемах нет карточек сложности до {0} включительно. Выберите другую подтему или повысьте предел.'],
        limited:['Limited by available cards: {0}. No questions are added from other subtopics.','Обмежено наявними картками: {0}. Питання з інших підтем не додаються.','Ограничено доступными карточками: {0}. Вопросы из других подтем не добавляются.'],quotaItem:['{0}: {1}','{0}: {1}','{0}: {1}'],unknownLanguage:['Language unknown for this file','Мова цього файлу невідома','Язык этого файла неизвестен'],
        materials:['Choose a material to review.','Виберіть матеріал для повторення.','Выберите материал для повторения.'],materialBack:['Back to materials','До списку матеріалів','К списку материалов'],
        metric:['{0} of {1} correct','{0} з {1} правильно','{0} из {1} верно'],untested:['Not tested','Не перевірено','Не проверено'],metricErrors:['Errors: {0} · Don’t know: {1}','Помилки: {0} · Не знаю: {1}','Ошибки: {0} · Не знаю: {1}'],
        resultCount:['{0}. Answered {1} of {2} planned questions. {3}','{0}. Дано відповідей: {1} з {2} запланованих питань. {3}','{0}. Отвечено {1} из {2} запланированных вопросов. {3}'],finished:['Test completed.','Тест завершено.','Тест завершён.'],finishedEarly:['Test finished early.','Тест завершено достроково.','Тест завершён досрочно.'],
        independenceCount:[' Independent: {0} (correct {1}, errors {2}, don’t know {3}). With a hint: {4} (correct {5}, errors {6}, don’t know {7}).',' Самостійно: {0} (правильно {1}, помилки {2}, «Не знаю» {3}). З підказкою: {4} (правильно {5}, помилки {6}, «Не знаю» {7}).',' Самостоятельно: {0} (верно {1}, ошибки {2}, «Не знаю» {3}). С подсказкой: {4} (верно {5}, ошибки {6}, «Не знаю» {7}).'],
        resultSummary:['{0}{1}','{0}{1}','{0}{1}'],reviewNumber:['{0}. ','{0}. ','{0}. '],reviewTail:[' · {0}/5 · {1} · {2}',' · {0}/5 · {1} · {2}',' · {0}/5 · {1} · {2}'],
        recommendUntested:['{0}: not tested independently. Select this subtopic in a new session.','{0}: самостійно не перевірено. Виберіть цю підтему в новому тесті.','{0}: самостоятельно не проверено. Выделите вопросы для этой подтемы в новом тесте.'],
        recommendErrors:['{0}: review the {1} independent questions with errors or “Don’t know”, then practice new cards.','{0}: повторіть розв’язання {1} самостійних питань із помилками або «Не знаю», потім потренуйтеся на нових картках.','{0}: повторите решения {1} самостоятельных вопросов с ошибками или «Не знаю», затем потренируйтесь на новых карточках.'],
        recommendCorrect:['{0}: {1} of {2} independent answers correct in this sample. Try new questions for broader coverage.','{0}: самостійно в цій вибірці {1} з {2} правильно. Для ширшого охоплення спробуйте нові питання.','{0}: самостоятельно в этой выборке {1} из {2} верно. Для более широкого охвата попробуйте новые вопросы.'],
        noAnswers:['No answers yet. The pending question is excluded from results.','Відповідей ще немає. Незавершене питання не включено до результатів.','Ответов пока нет. Незавершённый вопрос не включён в результаты.'],
        reviewSummary:['{0}. {1} · {2}/5 · {3} · {4}','{0}. {1} · {2}/5 · {3} · {4}','{0}. {1} · {2}/5 · {3} · {4}'],independent:['Independent','Самостійно','Самостоятельно'],assisted:['With a hint','З підказкою','С подсказкой'],yourUnknown:['Your answer: “Don’t know”.','Ваша відповідь: «Не знаю».','Ваш ответ: «Не знаю».'],yourAnswer:['Your answer: ','Ваша відповідь: ','Ваш ответ: '],
        finishTitle:['Finish this session?','Завершити проходження?','Завершить прохождение?'],finishMessage:['Only committed answers will count. The pending question is excluded.','До підсумку увійдуть лише зафіксовані відповіді. Незавершене питання не враховується.','В итог войдут только уже отвеченные вопросы. Незавершённый вопрос не учитывается.'],number:['{0}','{0}','{0}'],
        'error.unexpected':['The file could not be read or validated.','Не вдалося прочитати або перевірити файл.','Не удалось прочитать или проверить файл.'],
        'error.directory':['Folders cannot be loaded. Choose one Markdown file.','Папку завантажити не можна. Виберіть один Markdown-файл.','Папку загрузить нельзя. Выберите один Markdown-файл.'],
        'error.oneFile':['Exactly one Markdown file is required.','Потрібен рівно один Markdown-файл.','Нужен ровно один Markdown-файл.'],
        'error.extension':['Choose an .md or .markdown file.','Виберіть файл .md або .markdown.','Выберите файл .md или .markdown.'],
        'error.fileSize':['The file exceeds 2 MiB.','Файл перевищує 2 MiB.','Файл больше 2 MiB.'],
        'error.utf8':['The file is not valid UTF-8.','Файл містить некоректний UTF-8.','Файл содержит некорректный UTF-8.'],
        'error.lineLocation':['Line {0}: {1}','Рядок {0}: {1}','Строка {0}: {1}'],
        'error.vectorLocation':['Figures: {0}','Ілюстрації: {0}','Иллюстрации: {0}'],
        'error.bodyLocation':['Body, line {0}: {1}','Body, рядок {0}: {1}','Body, строка {0}: {1}'],
        'error.command':['Command \\{0} is not supported.','Команда \\{0} не підтримується.','Команда \\{0} не поддерживается.'],
        'error.block':['{0}: nonempty text up to 12000 characters is required.','{0}: потрібен непорожній текст до 12000 символів.','{0}: нужен непустой текст до 12000 символов.']
        ,
"error.math_01":["The formula is empty or exceeds 1000 characters.","Формула порожня або довша за 1000 символів.","Формула пуста или длиннее 1000 символов."],
"error.math_02":["Enclose the command argument in {...}.","Аргумент команди потрібно взяти у {...}.","Аргумент команды нужно заключить в {...}."],
"error.math_03":["The formula exceeds 20 nesting levels.","У формулі понад 20 рівнів вкладеності.","В формуле больше 20 уровней вложенности."],
"error.math_04":["A formula argument is missing.","У формулі пропущено аргумент.","В формуле пропущен аргумент."],
"error.math_05":["Unknown command after a backslash.","Невідома команда після зворотної скісної риски.","Неизвестная команда после обратной косой черты."],
"error.math_06":["Expected {...} after text.","Після text очікується {...}.","После text ожидается {...}."],
"error.math_07":["text requires plain text without nested commands.","У text потрібен звичайний текст без вкладених команд.","В text нужен простой текст без вложенных команд."],
"error.math_08":["Empty text argument in formula.","Порожній аргумент text у формулі.","Пустой аргумент text в формуле."],
"error.math_09":["The formula exceeds 20 nesting levels.","У формулі понад 20 рівнів вкладеності.","В формуле больше 20 уровней вложенности."],
"error.math_10":["Repeated superscript or subscript on one symbol.","Повторний степінь або індекс в одного символу.","Повторная степень или индекс у одного символа."],
"error.math_11":["Unclosed {...} group in formula.","Незакрита група {...} у формулі.","Незакрытая группа {...} в формуле."],
"error.math_12":["Empty group in formula.","Порожня група у формулі.","Пустая группа в формуле."],
"error.math_13":["Unexpected } in formula.","Зайва } у формулі.","Лишняя } в формуле."],
"error.math_14":["Unpaired $ or $ delimiters in text.","Непарні роздільники $ або $ у тексті.","Непарные разделители $ или $ в тексте."],
"error.math_15":["Mixed formula delimiters.","Змішані роздільники формул.","Смешаны разделители формул."],
"error.math_16":["Invalid or unsupported mathematical syntax. HTML, resource and macro-definition commands are forbidden.","Некоректний або непідтримуваний математичний запис. Команди HTML, ресурсів і визначення макросів заборонені.","Некорректная или неподдерживаемая математическая запись. Команды HTML, ресурсов и определения макросов запрещены."],
"error.vector_01":["invalid or unknown object fields.","некоректні або невідомі поля об’єкта.","неверные или неизвестные поля объекта."],
"error.vector_02":["number outside the range {0}…{1}.","число поза діапазоном {0}…{1}.","число вне диапазона {0}…{1}."],
"error.vector_03":["a point must be a pair of coordinates.","точка має бути парою координат.","точка должна быть парой координат."],
"error.vector_04":["plain single-line text up to {0} characters without HTML is required.","потрібен звичайний однорядковий текст до {0} символів без HTML.","нужен обычный однострочный текст до {0} символов без HTML."],
"error.vector_05":["invalid ID.","некоректний ID.","неверный ID."],
"error.vector_06":["JSON exceeds 100000 characters.","JSON перевищує 100000 символів.","JSON превышает 100000 символов."],
"error.vector_07":["expected a strict JSON array.","очікується строгий JSON-масив.","ожидается строгий JSON-массив."],
"error.vector_08":["JSON exceeds 12 nesting levels.","JSON вкладено глибше ніж на 12 рівнів.","JSON вложен глубже 12 уровней."],
"error.vector_09":["duplicate JSON key {0}.","повтор JSON-ключа {0}.","повтор JSON-ключа {0}."],
"error.vector_10":["unknown shape type.","невідомий тип фігури.","неизвестный тип фигуры."],
"error.vector_11":["strokeWidth must be 1, 1.5 or 2.5 CSS px.","strokeWidth має бути числом 1, 1.5 або 2.5 CSS px.","strokeWidth должен быть числом 1, 1.5 или 2.5 CSS px."],
"error.vector_12":["invalid color or dashed value.","некоректний колір або dashed.","неверный цвет или dashed."],
"error.vector_13":["invalid fill.","некоректна заливка.","неверная заливка."],
"error.vector_14":["zero-length segment.","відрізок нульової довжини.","отрезок нулевой длины."],
"error.vector_15":["invalid vertex count (up to 120).","некоректна кількість вершин (до 120).","неверное число вершин (до 120)."],
"error.vector_16":["the arc must run counterclockwise through (0,360] degrees.","дуга має йти проти годинникової стрілки на кут (0,360].","дуга должна идти против часовой стрелки на угол (0,360]."],
"error.vector_17":["labels require a margin of 5 from the edge.","підпис потребує відступу 5 від краю.","подпись требует отступа 5 от края."],
"error.vector_18":["the axes origin must be strictly inside both ranges.","початок осей має бути строго всередині обох діапазонів.","начало осей должно быть строго внутри обоих диапазонов."],
"error.vector_19":["a construction must reference a preceding shape other than axes.","побудова має посилатися на попередню фігуру, крім axes.","построение ссылается на предыдущую фигуру, кроме axes."],
"error.vector_20":["a reflection axis requires two points.","вісь відбиття задається двома точками.","ось отражения задаётся двумя точками."],
"error.vector_21":["the reflection axis points coincide.","точки осі відбиття збігаються.","точки оси отражения совпадают."],
"error.vector_22":["expected an array of up to 15 figures.","очікується масив до 15 рисунків.","ожидается массив до 15 рисунков."],
"error.vector_23":["duplicate ID/target or unknown target for figure {0}.","повтор ID/цілі або невідома ціль рисунка {0}.","повтор ID/цели или неизвестная цель рисунка {0}."],
"error.vector_24":["1–80 shapes are required.","потрібно 1–80 фігур.","нужно 1–80 фигур."],
"error.vector_25":["expected a shape object.","очікується об’єкт фігури.","ожидается объект фигуры."],
"error.vector_26":["duplicate shape ID.","повтор ID фігури.","повтор ID фигуры."],
"error.theory_01":["a figure insertion must occupy a separate line with a valid ID.","вставка рисунка має займати окремий рядок із коректним ID.","вставка рисунка должна занимать отдельную строку с корректным ID."],
"error.theory_02":["unpaired or empty inline code.","непарний або порожній inline code.","непарный или пустой inline code."],
"error.theory_03":["unpaired formula delimiters.","непарні роздільники формули.","непарные разделители формулы."],
"error.theory_04":["a figure cannot be inserted inside a formula; use a separate line outside it.","вставка рисунка недопустима всередині формули; використайте окремий рядок поза формулою.","вставка рисунка недопустима внутри формулы; используйте отдельную строку вне формулы."],
"error.theory_05":["markup exceeds 4 nesting levels.","розмітку вкладено глибше ніж на 4 рівні.","разметка вложена глубже 4 уровней."],
"error.theory_06":["Body requires 1–12000 characters of text.","Body: потрібен текст 1–12000 символів.","Body: нужен текст 1–12000 символов."],
"error.theory_07":["unclosed code block.","не закрито блок code.","не закрыт блок code."],
"error.theory_08":["nested blocks and indentation are not supported.","вкладені блоки й відступи не підтримуються.","вложенные блоки и отступы не поддерживаются."],
"error.theory_09":["unknown or repeated figure insertion {0}.","невідома або повторна вставка рисунка {0}.","неизвестная или повторная вставка рисунка {0}."],
"error.theory_10":["a figure insertion must occupy a separate line with a valid ID.","вставка рисунка має займати окремий рядок із коректним ID.","вставка рисунка должна занимать отдельную строку с корректным ID."],
"error.theory_11":["unsupported structural line.","непідтримуваний структурний рядок.","неподдерживаемая структурная строка."],
"error.theory_12":["invalid table header/separator.","некоректний заголовок/роздільник таблиці.","неверный заголовок/разделитель таблицы."],
"error.theory_13":["invalid cell count or more than 200 table rows.","некоректна кількість комірок або понад 200 рядків таблиці.","неверное число ячеек или больше 200 строк таблицы."],
"error.theory_14":["nested quotations are not supported.","вкладені цитати не підтримуються.","вложенные цитаты не поддерживаются."],
"error.theory_15":["a flat list numbered from 1 is required.","потрібен плоский список із номерами від 1.","нужен плоский список с номерами от 1."],
"error.theory_16":["missing figure insertion {0}.","немає вставки рисунка {0}.","нет вставки рисунка {0}."],
"error.theory_17":["more than 4000 markup nodes.","понад 4000 вузлів розмітки.","больше 4000 узлов разметки."],
"error.core_01":["The document must be text up to 2 MiB.","Документ має бути текстом розміром до 2 MiB.","Документ должен быть текстом размером до 2 MiB."],
"error.core_02":["expected “{0}”.","очікується «{0}».","ожидается «{0}»."],
"error.core_03":["reserved structural line inside {0}. Expected “{1}”.","зарезервований структурний рядок усередині {0}. Очікується «{1}».","зарезервированная структурная строка внутри {0}. Ожидается «{1}»."],
"error.core_04":["expected “id | Text” without a list marker.","очікується «id | Текст» без маркера списку.","ожидается «id | Текст» без маркера списка."],
"error.core_05":["duplicate option ID {0}.","повтор ID варіанта {0}.","повтор ID варианта {0}."],
"error.core_06":["option/error text must contain 1–2000 characters.","текст варіанта/помилки має містити 1–2000 символів.","текст варианта/ошибки должен содержать 1–2000 символов."],
"error.core_07":["too many entries (maximum {0}).","забагато записів (максимум {0}).","слишком много записей (максимум {0})."],
"error.core_08":["This format is unsupported. Use adaptive-cards-v6 following the authoring instruction.","Цей формат не підтримується. Використайте adaptive-cards-v6 за інструкцією автора.","Этот формат не поддерживается. Используйте adaptive-cards-v6 по инструкции автора."],
"error.core_09":["unknown field or invalid metadata header line.","невідоме поле або некоректний рядок метазаголовка.","неизвестное поле или неверная строка метазаголовка."],
"error.core_10":["duplicate metadata field {0}.","повтор метаполя {0}.","повтор метаполя {0}."],
"error.core_11":["invalid double-quoted string.","некоректний рядок у подвійних лапках.","неверная строка в двойных кавычках."],
"error.core_12":["invalid single-quoted string.","некоректний рядок в одинарних лапках.","неверная строка в одинарных кавычках."],
"error.core_13":["expected a plain or quoted string without YAML constructs.","очікується простий рядок або рядок у лапках, без YAML-конструкцій.","ожидается простая строка или строка в кавычках, без YAML-конструкций."],
"error.core_14":["metadata must contain 1–200 characters on one line.","метаполе має містити 1–200 символів в одному рядку.","метаполе должно содержать 1–200 символов в одной строке."],
"error.core_15":["title and format metadata are required.","потрібні метаполя title і format.","нужны метаполя title и format."],
"error.core_16":["Version {0} is unsupported; only adaptive-cards-v6 is accepted. Use the authoring instruction to convert the file.","Версія {0} не підтримується; приймається лише adaptive-cards-v6. Перетворіть файл за інструкцією автора.","Версия {0} не поддерживается; принимается только adaptive-cards-v6. Преобразуйте файл по инструкции автора."],
"error.core_17":["v6 requires title, format, subject, topic and education_level.","для v6 потрібні title, format, subject, topic і education_level.","для v6 нужны title, format, subject, topic и education_level."],
"error.core_18":["topic {0} has no cards.","у темі {0} немає карток.","в теме {0} нет карточек."],
"error.core_19":["duplicate topic ID.","повтор ID теми.","повтор ID темы."],
"error.core_20":["topic title must contain 1–200 characters.","назва теми має містити 1–200 символів.","название темы должно содержать 1–200 символов."],
"error.core_21":["more than 100 topics.","понад 100 тем.","больше 100 тем."],
"error.core_22":["expected a topic “# id | Title” or card “## id | N”, N from 1 to {0}.","очікується тема «# id | Назва» або картка «## id | N», N від 1 до {0}.","ожидается тема «# id | Название» или карточка «## id | N», N от 1 до {0}."],
"error.core_23":["card level for {0} must be from 1 to {1}.","рівень картки для {0} має бути від 1 до {1}.","уровень карточки для {0} должен быть от 1 до {1}."],
"error.core_24":["duplicate card ID {0}.","повтор ID картки {0}.","повтор ID карточки {0}."],
"error.core_25":["Skill requires one “id | statement” line of 1–200 characters.","Skill: потрібен один рядок «id | твердження» довжиною 1–200 символів.","Skill: нужна одна строка «id | утверждение» длиной 1–200 символов."],
"error.core_26":["Skill {0}: the statement must match throughout the test.","Skill {0}: твердження має збігатися в усьому тесті.","Skill {0}: утверждение должно совпадать во всём наборе."],
"error.core_27":["card {0}: 2–6 distinct options are required.","картка {0}: потрібні 2–6 різних варіантів.","карточка {0}: нужны 2–6 различных вариантов."],
"error.core_28":["card {0}: the answer must reference an existing ID.","картка {0}: відповідь має посилатися на наявний ID.","карточка {0}: ответ должен ссылаться на существующий ID."],
"error.core_29":["card {0}: Theory requires 1–8 unique IDs separated by “, ”.","картка {0}: Theory потребує 1–8 унікальних ID через «, ».","карточка {0}: Theory требует 1–8 уникальных ID через «, »."],
"error.core_30":["card {0}: explain every incorrect option and only those options.","картка {0}: потрібне пояснення кожного неправильного варіанта і лише його.","карточка {0}: нужно пояснение каждого неверного варианта и только его."],
"error.core_31":["card {0}: {1}","картка {0}: {1}","карточка {0}: {1}"],
"error.core_32":["card {0}: {1}","картка {0}: {1}","карточка {0}: {1}"],
"error.core_33":["more than 2000 cards.","понад 2000 карток.","больше 2000 карточек."],
"error.core_34":["the document contains no cards.","документ не містить карток.","документ не содержит карточек."],
"error.core_35":["topic {0} has no cards.","у темі {0} немає карток.","в теме {0} нет карточек."],
"error.core_36":["expected an article “## article-id | Title” up to 200 characters.","очікується стаття «## article-id | Назва» до 200 символів.","ожидается статья «## article-id | Название» до 200 символов."],
"error.core_37":["duplicate article ID {0}.","повтор ID статті {0}.","повтор ID статьи {0}."],
"error.core_38":["article {0}: missing ### Figures outside code/formula.","стаття {0}: відсутній ### Figures поза кодом/формулою.","статья {0}: отсутствует незакрытый кодом/формулой ### Figures."],
"error.core_39":["article {0} (Body from line {1}): {2}","стаття {0} (Body від рядка {1}): {2}","статья {0} (Body от строки {1}): {2}"],
"error.core_40":["more than 200 articles.","понад 200 статей.","больше 200 статей."],
"error.core_41":["Theory Library requires at least one article.","Theory Library потребує хоча б однієї статті.","Theory Library требует хотя бы одну статью."],
"error.core_42":["card {0}: unknown article {1}.","картка {0}: невідома стаття {1}.","карточка {0}: неизвестная статья {1}."],
"error.core_43":["Check subtopics, mode and test length.","Перевірте підтеми, режим і довжину тесту.","Проверьте подтемы, режим и длину теста."],
"error.core_44":["This question is already complete.","Це питання вже завершено.","Этот вопрос уже завершён."],
"error.core_45":["Unknown answer option.","Невідомий варіант відповіді.","Неизвестный вариант ответа."],
"error.core_46":["Answer or choose “Don’t know” first.","Спочатку дайте відповідь або виберіть «Не знаю».","Сначала ответьте или выберите «Не знаю»."]
    };
    const languages=Object.freeze(['en','ua','ru']);
    const contentLanguages=Object.freeze([...languages,'es']);
    /** Map public ua to the standard Ukrainian language tag used by HTML and Intl.
     * @param {string|null} language - Public language code, or unknown author language.
     * @returns {string} BCP 47 language tag (und for unknown content).
     */
    function htmlLanguage(language) {return language==='ua'?'uk':contentLanguages.includes(language)?language:'und';}
    /** Choose the first supported browser preference; never persists a selection.
     * @param {Array<string>} preferences - Ordered browser language preferences.
     * @returns {string} en, ua or ru; unsupported preferences fall back to ru.
     */
    function initialLanguage(preferences=[]) {
        for(const preference of preferences) {const primary=String(preference).toLowerCase().split('-')[0];if(primary==='uk'||primary==='ua')return 'ua';if(languages.includes(primary))return primary;}
        return 'ru';
    }
    /** Create a language-independent message descriptor; params may contain nested descriptors/errors.
     * @param {string} code - Stable dictionary key.
     * @param {Array} params - Text, numeric or nested message parameters.
     * @returns {{code:string,params:Array}} Plain data, with no rendered text.
     */
    function descriptor(code,params=[]) {return {code,params};}
    /** Format a known interface message; author text parameters remain literal.
     * @param {string} code - Stable dictionary key.
     * @param {Array} params - Literal parameters; nested structured errors are recursively localized.
     * @param {string} language - en, ua or ru.
     * @returns {string} Plain text; callers must use safe text nodes/attributes.
     * @throws {Error} For an unknown key (programming error).
     */
    function translate(code,params=[],language='ru') {
        if(!Object.hasOwn(strings,code))throw new Error('Unknown message: '+code);
        if(code==='scoreNumber')return params[0]===null ? '—' : new Intl.NumberFormat('en',{minimumFractionDigits:1,maximumFractionDigits:1,useGrouping:false}).format(params[0]);
        const template=strings[code][Math.max(0,languages.indexOf(language))];
        return template.replace(/\{(\d+)\}/g,(_,index)=>{const value=params[index];return value?.code?translate(value.code,value.params,language):typeof value==='number'?new Intl.NumberFormat(htmlLanguage(language)).format(value):String(value??'');});
    }
    /** Build a validation Error retaining Russian .message compatibility and structured localization.
     * @param {string} code - Stable validation code.
     * @param {Array} params - Safe structured context, never executable input.
     * @returns {Error} Error with code/params; no parser state is mutated.
     */
    function error(code,params=[]) {return Object.assign(new Error(translate(code,params,'ru')),descriptor(code,params));}
    /** Normalize a caught failure without retaining browser internals or assuming its code is ours.
     * @param {unknown} failure - Caught parser/file failure, including DOMException numeric codes.
     * @returns {{code:string,params:Array}} Known validation descriptor or a generic read failure.
     */
    function fromError(failure) {
        return typeof failure?.code==='string' && failure.code.startsWith('error.') && Object.hasOwn(strings,failure.code)
            ? descriptor(failure.code,Array.isArray(failure.params)?failure.params:[])
            : descriptor('error.unexpected');
    }
    /** Format a caught failure; unstructured browser errors receive a localized generic message.
     * @param {unknown} failure - Caught parser/file failure.
     * @param {string} language - Interface language.
     * @returns {string} Safe user-facing error text.
     */
    function formatError(failure,language) {const message=fromError(failure);return translate(message.code,message.params,language);}
    const api=Object.freeze({languages,contentLanguages,htmlLanguage,initialLanguage,descriptor,translate,error,fromError,formatError});
    if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.FlashcardsMessages=api;
})(typeof globalThis!=='undefined'?globalThis:this);
