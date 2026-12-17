/** Discussion viewer. Model state comes from Python; prepared actions stay in this tab until sent. */
(() => {
  "use strict";

  const languageKey = "diana-tree-language";
  const languages = ["ru", "en", "ua"];
  let language = "ru";
  try {
    const stored = localStorage.getItem(languageKey);
    if (languages.includes(stored)) language = stored;
  } catch {
    // The selector still works where browser storage is unavailable.
  }
  const labels = {
    "Представления": ["Views", "Подання"],
    "Обсуждение": ["Discussion", "Обговорення"],
    "Дерево": ["Tree", "Дерево"],
    "План": ["Plan", "План"],
    "Задача": ["Task", "Завдання"],
    "Файлы": ["Files", "Файли"],
    "Закрыть меню файлов": ["Close files menu", "Закрити меню файлів"],
    "Скачать HTML": ["Download HTML", "Завантажити HTML"],
    "Открыть JSON": ["Open JSON", "Відкрити JSON"],
    "Язык интерфейса": ["Interface language", "Мова інтерфейсу"],
    "Включить светлую тему": ["Use light theme", "Увімкнути світлу тему"],
    "Включить тёмную тему": ["Use dark theme", "Увімкнути темну тему"],
    "Пакет действий": ["Action batch", "Пакет дій"],
    "Закрыть пакет": ["Close batch", "Закрити пакет"],
    "Закрыть": ["Close", "Закрити"],
    "Закрыть подсказки": ["Close help", "Закрити підказки"],
    "Темы и решения": ["Topics and decisions", "Теми й рішення"],
    "Откройте тему или вопрос в дереве. Принятые решения можно посмотреть в SPEC, сравнить с вариантами и выгрузить через меню «Файлы».": ["Open a topic or question in the tree. View accepted decisions in SPEC, compare the options, or export the SPEC from Files.", "Відкрийте тему або питання в дереві. Прийняті рішення можна переглянути в SPEC, порівняти з варіантами й експортувати через меню «Файли»."],
    "Отметьте варианты и нажмите «Применить». Пока Ди обрабатывает пакет, можно готовить следующий. Черновики, требующие сверки, остаются в меню пакета. Если Ди уже закончила ждать, напишите «Дальше» в чате.": ["Mark your choices and click Apply. You can prepare the next batch while Di handles this one. Drafts that need review stay in the batch menu. If Di has stopped waiting, type Next in the chat.", "Позначте варіанти й натисніть «Застосувати». Поки Ді опрацьовує пакет, можна готувати наступний. Чернетки, які треба звірити, залишаються в меню пакета. Якщо Ді вже завершила очікування, напишіть «Далі» в чаті."],
    "Развернуть всё дерево": ["Expand the whole tree", "Розгорнути все дерево"],
    "Свернуть всё дерево": ["Collapse the whole tree", "Згорнути все дерево"],
    "Закрыть дерево": ["Close tree", "Закрити дерево"],
    "Дерево решений": ["Decision tree", "Дерево рішень"],
    "Ширина дерева решений": ["Decision tree width", "Ширина дерева рішень"],
    "Рабочая область": ["Workspace", "Робоча область"],
    "Решение принято": ["Decision accepted", "Рішення прийнято"],
    "Рекомендация Ди": ["Di’s recommendation", "Рекомендація Ді"],
    "Текущий вопрос": ["Current question", "Поточне питання"],
    "Открытый вопрос": ["Open question", "Відкрите питання"],
    "Ждёт выбора": ["Waiting for a choice", "Очікує вибору"],
    "Не применяется": ["Does not apply", "Не застосовується"],
    "Ещё не разобрано": ["Pending discussion", "Ще не розглянуто"],
    "Папка ещё не заполнена": ["Folder is empty", "Папка ще порожня"],
    "Есть незавершённые вопросы": ["Unresolved questions", "Є невирішені питання"],
    "Все применимые вопросы решены": ["All applicable questions resolved", "Усі застосовні питання вирішено"],
    "Прежний выбор": ["Previous choice", "Попередній вибір"],
    "Подготовлено": ["Drafted", "Підготовлено"],
    "Передано Ди, ждёт принятия": ["Sent to Di, awaiting acceptance", "Передано Ді, очікує прийняття"],
    "Следует из условий": ["Derived from the constraints", "Випливає з умов"],
    "Решение Дианы": ["Diana’s decision", "Рішення Діани"],
    "Обсуждаем": ["Discussing", "Обговорюємо"],
    "Пропускаем": ["Skipped", "Пропускаємо"],
    "Позже": ["Later", "Пізніше"],
    "На выбор Дианы": ["Delegated to Diana", "На вибір Діани"],
    "Без темы": ["No topic", "Без теми"],
    "Выбор": ["Choice", "Вибір"],
    "Ещё": ["More", "Ще"],
    "Реши сама": ["Decide yourself", "Виріши сама"],
    "Принято": ["Accepted", "Прийнято"],
    "Выполнено": ["Completed", "Виконано"],
    "Новых вариантов нет": ["No new options", "Нових варіантів немає"],
    "Конфликт": ["Conflict", "Конфлікт"],
    "Нужно уточнение": ["Needs clarification", "Потрібне уточнення"],
    "Свернуть": ["Collapse", "Згорнути"],
    "Раскрыть": ["Expand", "Розгорнути"],
    "Сейчас нет применимых вопросов": ["No applicable questions", "Наразі немає застосовних питань"],
    "Текущая тема": ["Current topic", "Поточна тема"],
    "Открыто": ["Open", "Відкрито"],
    "Темы": ["Topics", "Теми"],
    "К текущему вопросу": ["Go to current question", "До поточного питання"],
    "Путь к вопросу": ["Question path", "Шлях до питання"],
    "Добавить вопросы в папку": ["Add questions to folder", "Додати питання до папки"],
    "Поручить Ди открытые вопросы в папке": ["Delegate the open questions in this folder to Di", "Доручити Ді відкриті питання в папці"],
    "Показать варианты": ["Show options", "Показати варіанти"],
    "Показать список веток": ["Show branch list", "Показати список гілок"],
    "Показать SPEC": ["Show SPEC", "Показати SPEC"],
    "Схема неподдерживаемого формата.": ["Unsupported diagram format.", "Непідтримуваний формат схеми."],
    "Схема игрового поля": ["Board diagram", "Схема ігрового поля"],
    "Преимущество": ["Advantage", "Перевага"],
    "Недостаток": ["Drawback", "Недолік"],
    "Обоснование": ["Rationale", "Обґрунтування"],
    "Пересмотреть выбор": ["Reconsider choice", "Переглянути вибір"],
    "Выбрать": ["Choose", "Вибрати"],
    "Пересмотр может изменить зависимые решения.": ["Reconsidering may affect dependent decisions.", "Перегляд може змінити залежні рішення."],
    "Готовых вариантов пока нет.": ["No options ready yet.", "Готових варіантів поки немає."],
    "Ответ сохранён. Напишите «Дальше» в чате.": ["Choice saved. Type Next in the chat.", "Вибір збережено. Напишіть «Далі» в чаті."],
    "Ответ получен.": ["Choice received.", "Вибір отримано."],
    "Отправляю выбор…": ["Sending choice…", "Надсилаю вибір…"],
    "Версия вопроса изменилась. Проверь текущую развилку.": ["The question changed. Review the current options.", "Питання змінилося. Перевірте поточні варіанти."],
    "Не удалось подтвердить отправку. Можно повторить выбор.": ["Unable to confirm delivery. You can choose again.", "Не вдалося підтвердити надсилання. Можна вибрати повторно."],
    "тот же идентификатор выбран · нужна сверка": ["same option ID chosen · needs review", "вибрано той самий ідентифікатор · потрібна звірка"],
    "нужна сверка": ["needs review", "потрібна звірка"],
    "больше не доступно": ["no longer available", "більше недоступно"],
    "Открыть": ["Open", "Відкрити"],
    "Убрать": ["Remove", "Прибрати"],
    "Следующий пакет": ["Next batch", "Наступний пакет"],
    "Повторить": ["Retry", "Повторити"],
    "Применить": ["Apply", "Застосувати"],
    "Связь потеряна. Откройте дашборд из чата.": ["Connection lost. Open the dashboard from the chat.", "Зв’язок втрачено. Відкрийте дашборд із чату."],
    "Передаю пакет…": ["Sending batch…", "Надсилаю пакет…"],
    "Пакет передан, ждёт Ди.": ["Batch sent, waiting for Di.", "Пакет надіслано, очікуємо Ді."],
    "Передача не подтверждена.": ["Delivery unconfirmed.", "Надсилання не підтверджено."],
    "Пакет · на сверку": ["Batch · to review", "Пакет · на звірку"],
    "Выборы подготовлены. Нажмите «Применить».": ["Choices drafted. Click Apply.", "Вибір підготовлено. Натисніть «Застосувати»."],
    "Выберите варианты и примените пакет.": ["Mark choices and apply the batch.", "Позначте варіанти й застосуйте пакет."],
    "Открыть состав и результаты пакета.": ["Open the batch actions and results.", "Відкрити склад і результати пакета."],
    "Передано Ди": ["Sent to Di", "Передано Ді"],
    "Передаётся": ["Sending", "Надсилається"],
    "Передача не подтверждена": ["Delivery unconfirmed", "Надсилання не підтверджено"],
    "Версия или доступные действия изменились.": ["The revision or available actions changed.", "Версія або доступні дії змінилися."],
    "Ди ещё обрабатывает предыдущий пакет.": ["Di is still processing the previous batch.", "Ді ще опрацьовує попередній пакет."],
    "Передача не подтверждена. Можно повторить отправку.": ["Delivery unconfirmed. You can retry.", "Надсилання не підтверджено. Можна повторити."],
    "Спецификация раздела": ["Section specification", "Специфікація розділу"],
    "Папка ещё не заполнена.": ["This folder is empty.", "Ця папка ще порожня."],
    "Текущая развилка пока не выбрана.": ["No question selected.", "Питання ще не вибрано."],
    "Ветка не применяется при текущем выборе.": ["This branch does not apply to the current choice.", "Ця гілка не застосовується до поточного вибору."],
    "Вопрос ждёт решения по предпосылке.": ["This question is waiting for a prerequisite decision.", "Питання очікує рішення за передумовою."],
    "Прежний выбор ждёт повторного подтверждения.": ["The previous choice needs confirmation again.", "Попередній вибір потребує повторного підтвердження."],
    "Уточнения варианта": ["Option refinements", "Уточнення варіанта"],
    "Общие продолжения": ["General follow-up questions", "Загальні подальші питання"],
    "Согласованные условия": ["Agreed constraints", "Узгоджені умови"],
    "Черновик плана": ["Draft plan", "Чернетка плану"],
    "Из принятых применимых вариантов. Запуск работы согласуется отдельно.": ["Based on accepted, applicable options. Agree separately on starting work.", "На основі прийнятих застосовних варіантів. Початок роботи погоджується окремо."],
    "Дополнительные решения в демонстрации условны.": ["Additional demo decisions are illustrative.", "Додаткові рішення в демонстрації умовні."],
    "Подтверждённых действий пока нет.": ["No confirmed actions yet.", "Підтверджених дій поки немає."],
    "Просмотр дерева. Для «Выбрать» и «Ещё» откройте живую ссылку из чата Дианы.": ["Tree preview. Open the live link from Diana’s chat to choose or request more options.", "Перегляд дерева. Щоб вибрати або запитати ще варіанти, відкрийте живе посилання з чату Діани."],
    "{n} пикселей": ["{n} pixels", "{n} пікселів"],
    "Цель": ["Goal", "Мета"],
    "Не удалось скачать SPEC. Повторите попытку.": ["Unable to download SPEC. Try again.", "Не вдалося завантажити SPEC. Спробуйте ще раз."],
  };

  function tr(text, count) {
    const translated = language === "ru" ? text : (labels[text]?.[language === "en" ? 0 : 1] ?? text);
    return count === undefined ? translated : translated.replace("{n}", count);
  }

  const dataElement = document.getElementById("discussion-data");
  let data = JSON.parse(dataElement.textContent);
  const main = document.getElementById("main");
  const tree = document.getElementById("tree");
  const layout = document.getElementById("layout");
  const sidebar = document.getElementById("sidebar");
  const expandTreeButton = document.getElementById("expand-tree");
  const helpButton = document.getElementById("tree-help");
  const helpDialog = document.getElementById("help-dialog");
  const header = document.querySelector("header");
  const compact = matchMedia("(max-width: 760px)");
  const panelDivider = document.getElementById("panel-divider");
  const topics = new Map();
  const folders = new Map();
  const decisions = new Map();
  const roots = new Map();
  const children = new Map();
  const nestedFolders = new Map();
  const folderParents = new Map();
  const scopeWork = new Map();
  const openCounts = new Map();
  const folderOutline = '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>';
  const marks = {
    done: ["Решение принято", '<circle cx="12" cy="12" r="9"/><path d="m7.5 12 3 3 6-6"/>'],
    rec: [
      "Рекомендация Ди",
      '<path d="m12 3 2.8 5.7 6.3.9-4.5 4.4 1.1 6.2-5.7-3-5.7 3 1.1-6.2-4.5-4.4 6.3-.9Z"/>',
    ],
    focus: [
      "Текущий вопрос",
      '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3" fill="currentColor"/>',
    ],
    open: ["Открытый вопрос", '<circle cx="12" cy="12" r="9"/>'],
    waiting: ["Ждёт выбора", '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'],
    inactive: ["Не применяется", '<circle cx="12" cy="12" r="9"/><path d="m8 8 8 8m0-8-8 8"/>'],
    unstarted: ["Ещё не разобрано", '<circle cx="12" cy="12" r="9" stroke-dasharray="2.6 3"/>'],
    topic: ["Папка ещё не заполнена", folderOutline],
    "folder-pending": ["Есть незавершённые вопросы", folderOutline + '<path d="M7 13h.1m4.9 0h.1m4.9 0h.1" stroke-linecap="round"/>'],
    "folder-done": ["Все применимые вопросы решены", folderOutline + '<path d="m8 13 3 3 5-6"/>'],
    previous: ["Прежний выбор", '<path d="M9 8H4V3m.7 5A8 8 0 1 1 4 16"/>'],
    draft: ["Подготовлено", '<path d="M4 19h16M6 15l8-8 3 3-8 8H6Z"/>'],
    sent: ["Передано Ди, ждёт принятия", '<path d="M5 12h13m-6-6 6 6-6 6"/>'],
    derived: ["Следует из условий", '<path d="M6 5v14m0-7h12m-5-5 5 5-5 5"/>'],
    delegated: ["Решение Дианы", '<circle cx="12" cy="8" r="3"/><path d="M5 19a7 7 0 0 1 14 0"/>'],
  };
  const topicLabels = {
    discuss: "Обсуждаем",
    omitted: "Пропускаем",
    deferred: "Позже",
    delegated: "На выбор Дианы",
  };
  const words = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => words[char]);
  const key = (...parts) => parts.join(":");
  const group = (decision) => decision.topic ?? "";
  const container = (decision) => decision.folder ? key("folder", decision.folder) : key("topic", group(decision));
  const topicTitle = (topic) => topic?.id === "" ? tr("Без темы") : topic?.title;
  const navTitle = (decision) => decision.nav_title ?? decision.question;
  const findOption = (decision, id) => decision.options.find((option) => option.id === id);
  const acceptedOption = (decision) => decision.state === "done" ? findOption(decision, decision.selection?.option) : null;
  let pendingChoice = false;
  let recordedChoice = null;
  let requestedChoice = null;
  let resumeRequired = false;
  let choiceMessage = "";
  let questionAudio;
  let soundGestureSeen = false;
  function ordered(decision) {
    const first = decision.selection?.option ?? decision.recommendation?.option;
    return [...decision.options].sort((a, b) => Number(b.id === first) - Number(a.id === first));
  }

  function append(map, id, value) {
    if (!map.has(id)) map.set(id, []);
    map.get(id).push(value);
  }

  /** Rebuild indexes from the validated snapshot without changing user navigation. */
  function indexData() {
    for (const index of [topics, folders, decisions, roots, children, nestedFolders, folderParents, scopeWork, openCounts]) {
      index.clear();
    }
    for (const topic of data.agenda) topics.set(topic.id, topic);
    for (const folder of data.folders ?? []) {
      const parent = folder.parent ? key("folder", folder.parent) : key("topic", folder.topic);
      folders.set(folder.id, folder);
      folderParents.set(key("folder", folder.id), parent);
      append(nestedFolders, parent, folder);
    }
    for (const decision of data.decisions) {
      decisions.set(decision.id, decision);
      const parent = decision.placement;
      if (parent) append(children, key(...parent), decision);
      else append(roots, container(decision), decision);
    }
    if (data.decisions.some((decision) => !decision.topic)) {
      topics.set("", { id: "", title: "Без темы", status: "discuss" });
    }
    const count = (id) => openCounts.set(id, (openCounts.get(id) ?? 0) + 1);
    const work = (id) => {
      if (!scopeWork.has(id)) scopeWork.set(id, { total: 0, active: 0, accepted: 0, pending: false });
      return scopeWork.get(id);
    };
    for (const decision of data.decisions) {
      let root = decision;
      while (root.placement) {
        const [parent] = root.placement;
        if (decision.state === "open") count(key("decision", parent));
        root = decisions.get(parent);
      }
      for (let id = container(root); id; id = folderParents.get(id)) {
        const scope = work(id);
        scope.total += 1;
        if (decision.state !== "inactive") scope.active += 1;
        if (decision.state === "done") scope.accepted += 1;
        if (decision.state === "open") count(id);
        if (decision.state === "open" || decision.state === "waiting") scope.pending = true;
      }
    }
    for (const [id, parent] of folderParents) {
      if (work(id).total) continue;
      for (let ancestor = parent; ancestor; ancestor = folderParents.get(ancestor)) {
        work(ancestor).pending = true;
      }
    }
  }
  indexData();

  // History state belongs to this tab and survives the full reload used by the live server.
  const previousView = history.state?.discussionView;
  const saved = previousView?.viewerIdentity === data.viewerIdentity ? previousView : null;
  const batchDialog = document.getElementById("batch-dialog");
  const batchApply = document.getElementById("batch-apply");
  const batchFeedback = document.getElementById("batch-feedback");
  const drafts = new Map(saved?.drafts ?? []);
  // Old tabs kept only a batch ID, so keep their drafts without guessing the payload.
  let submission = saved?.submission?.entries ? saved.submission : null;
  let batchReceipt = saved?.batchReceipt?.revision === data.revision ? saved.batchReceipt : null;
  let batchMessage = "";
  let sendingBatch = false;
  let viewerOffline = false;
  const liveBatch = () => data.version === 3 && Boolean(data.choiceToken);
  const pendingReceipt = () => batchReceipt?.status === "batch" && batchReceipt.revision === data.revision;
  const sentActions = () => pendingReceipt()
    ? batchReceipt.actions ?? []
    : submission ? submission.entries.map(([, draft]) => draft.action) : [];
  const actionKey = (action) => action.folder ? key("folder", action.folder)
    : action.topic ? key("topic", action.topic) : action.question;
  const readyDraft = (draft) => draft && !draft.requiresReview && draft.revision === data.revision;
  const sentAction = (target) => {
    if (pendingReceipt() || submission?.revision === data.revision) {
      return sentActions().find((action) => actionKey(action) === target);
    }
  };
  const actionNames = { choose: "Выбор", more: "Ещё", delegate: "Реши сама" };
  const outcomeNames = {
    applied: "Принято", completed: "Выполнено", "no-options": "Новых вариантов нет",
    conflict: "Конфликт", "needs-review": "Нужно уточнение",
  };
  soundGestureSeen = Boolean(saved?.soundGestureSeen);
  const expanded = new Set(saved?.expanded ?? []);
  const comparisonBranches = new Set(saved?.comparisonBranches ?? []);
  const changedFocus = saved && saved.focus !== data.focus;
  const following = !saved || saved.following;
  let selected = following ? data.focus : decisions.has(saved.selected) ? saved.selected : null;
  let selectedFolder = !following && folders.has(saved?.folder) ? saved.folder : null;
  let selectedTopic = selected ? group(decisions.get(selected))
    : folders.get(selectedFolder)?.topic ?? (topics.has(saved?.topic) ? saved.topic : null);
  let selectedOption = !following && selected && findOption(decisions.get(selected), saved?.option) ? saved.option : null;
  let view = ["discussion", "task", "plan"].includes(saved?.view) ? saved.view : "discussion";
  const displayedTarget = () => selected !== null ? { question: selected }
    : selectedFolder ? { folder: selectedFolder } : { topic: selectedTopic };

  const focusAttributes = [
    "data-branch-mode",
    "data-toggle",
    "data-decision",
    "data-topic",
    "data-folder",
    "data-option-view",
    "data-view",
    "id",
  ];

  /** Describe focused controls structurally so a new DOM can restore a manual reading position. */
  function focusedControl() {
    const control = document.activeElement;
    const region = [sidebar, main, header].find((region) => region.contains(control));
    if (!region) return null;
    const attr = focusAttributes.find((attr) => control.hasAttribute(attr));
    return attr ? [region.id, attr, control.getAttribute(attr)] : null;
  }

  /** Capture navigation and keyboard position separately from the server snapshot. */
  function captureView() {
    return {
        view,
        selected,
        topic: selectedTopic,
        folder: selectedFolder,
        option: selectedOption,
        viewerIdentity: data.viewerIdentity,
        focus: data.focus,
        following:
          view === "discussion" && !selectedOption && !selectedFolder
          && selected === data.focus && (selected !== null || selectedTopic === null),
        expanded: [...expanded],
        comparisonBranches: [...comparisonBranches],
        mainScroll: main.scrollTop,
        treeScroll: tree.scrollTop,
        drawerOpen: layout.classList.contains("drawer-open"),
        soundGestureSeen,
        drafts: [...drafts],
        submission,
        batchReceipt,
        keyboard: focusedControl(),
        openPlans: [...main.querySelectorAll("article details[open]")].map(
          (details) => details.closest("article").dataset.option,
        ),
    };
  }

  function remember() {
    try {
      history.replaceState({ ...history.state, discussionView: captureView() }, "");
    } catch {
      // A preview may restrict access to history state. The page remains usable.
    }
  }

  /** Reveal the necessary ancestors while leaving neighboring expansion state alone. */
  function reveal(decision) {
    expanded.add(key("topic", group(decision)));
    while (decision.placement) {
      const [parent] = decision.placement;
      expanded.add(key("decision", parent));
      decision = decisions.get(parent);
    }
    for (let id = container(decision); id; id = folderParents.get(id)) expanded.add(id);
  }

  /** Toggle all branches while preserving the open discussion and user selection. */
  function toggleWholeTree() {
    if (expandTreeButton.classList.contains("is-expanded")) {
      expanded.clear();
    } else {
      for (const topic of topics.keys()) expanded.add(key("topic", topic));
      for (const folder of folders.keys()) expanded.add(key("folder", folder));
      for (const decision of decisions.values()) {
        if (!decision.placement) continue;
        const [parent] = decision.placement;
        expanded.add(key("decision", parent));
      }
    }
    drawTree();
  }

  const status = (decision) => decision.id === data.focus ? "focus"
    : decision.state === "done" ? selectionMark(decision) : decision.state;
  function mark(state, label = marks[state][0]) {
    const localized = esc(tr(label));
    return `<span class="mark ${state}" role="img" aria-label="${localized}" title="${localized}"><svg viewBox="0 0 24 24" aria-hidden="true">${marks[state][1]}</svg></span>`;
  }

  /** Create a tree row with separate selection and expansion controls. */
  function row({ id, depth, kind, state, markerLabel, text, sub, action, expandable, current, extra = "" }) {
    const open = expanded.has(id);
    const arrow = open ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4";
    const toggle = expandable
      ? `<button class="twisty" data-toggle="${esc(id)}" aria-expanded="${open}" aria-label="${tr(open ? "Свернуть" : "Раскрыть")} ${esc(text)}"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="${arrow}"/></svg></button>`
      : '<span class="spacer" aria-hidden="true"></span>';
    return `<div class="node node-${kind} node-${state}" data-depth="${depth}" style="--depth:${depth}">${toggle}<button class="node-label" ${action} ${current ? 'aria-current="true"' : ""}>${mark(state, markerLabel)}<span class="node-text">${kind === "topic" ? `<strong>${esc(text)}</strong>` : esc(text)}${sub ? `<small>${esc(sub)}</small>` : ""}</span>${extra}</button></div>`;
  }

  function scopeState(id) {
    const scope = scopeWork.get(id);
    if (!scope?.total) return "topic";
    if (scope.pending) return "folder-pending";
    return scope.active ? "folder-done" : "topic";
  }

  const scopeLabel = (id) => scopeWork.get(id)?.total && scopeState(id) === "topic"
    ? "Сейчас нет применимых вопросов" : undefined;

  function scopeItems(id, depth) {
    return [
      ...(nestedFolders.get(id) ?? []).map((folder) => ({ folder, depth })),
      ...(roots.get(id) ?? []).map((decision) => ({ decision, depth })),
    ];
  }

  /** @param {object} decision - Displayed question. @returns {object[]} General and selected-option children. */
  function visibleChildren(decision) {
    const choice = acceptedOption(decision);
    const general = children.get(key(decision.id, null)) ?? [];
    const refinements = choice ? children.get(key(decision.id, choice.id)) ?? [] : [];
    return [...general, ...refinements];
  }

  /** Build the visible rows using a stack so nesting depth does not consume the JS call stack. */
  function drawTree() {
    const rows = [];
    const scroll = tree.scrollTop;
    for (const topic of topics.values()) {
      const id = key("topic", topic.id);
      const stack = scopeItems(id, 1).reverse();
      const activeTopic = data.focus && topic.id === group(decisions.get(data.focus));
      const count = openCounts.get(id) ?? 0;
      rows.push(
        row({
          id,
          depth: 0,
          kind: "topic",
          state: scopeState(id),
          markerLabel: activeTopic ? "Текущая тема" : scopeLabel(id),
          text: topicTitle(topic),
          sub: [
            topic.status !== "discuss" ? tr(topicLabels[topic.status]) : "",
            count ? `${tr("Открыто")}: ${count}` : "",
          ].filter(Boolean).join(" · "),
          action: `data-topic="${esc(topic.id)}"`,
          expandable: stack.length > 0,
          current: view === "discussion" && selected === null && !selectedFolder && selectedTopic === topic.id,
        }),
      );
      if (!expanded.has(id)) continue;
      while (stack.length) {
        const { decision, depth, folder } = stack.pop();
        if (folder) {
          const id = key("folder", folder.id);
          const contents = scopeItems(id, depth + 1);
          const count = openCounts.get(id) ?? 0;
          rows.push(row({
            id, depth, kind: "folder", state: scopeState(id), markerLabel: scopeLabel(id), text: folder.title,
            sub: count ? `${tr("Открыто")}: ${count}` : "",
            action: `data-folder="${folder.id}"`, expandable: contents.length > 0,
            current: view === "discussion" && selectedFolder === folder.id,
          }));
          if (expanded.has(id)) stack.push(...contents.reverse());
          continue;
        }
        const id = key("decision", decision.id);
        const choice = acceptedOption(decision);
        const branch = visibleChildren(decision);
        const count = openCounts.get(id) ?? 0;
        const draft = drafts.get(decision.id);
        const prepared = decision.state !== "done" && readyDraft(draft);
        rows.push(row({
          id, depth, kind: "decision", state: status(decision), text: navTitle(decision),
          sub: choice ? [choice.title, count ? `${tr("Открыто")}: ${count}` : ""].filter(Boolean).join(" · ") : "",
          action: `data-decision="${decision.id}"`,
          expandable: branch.length > 0,
          current: view === "discussion" && selected === decision.id,
          extra: sentAction(decision.id) ? mark("sent") : prepared ? mark("draft") : "",
        }));
        if (expanded.has(id)) {
          for (const child of branch.reverse()) stack.push({ decision: child, depth: depth + 1 });
        }
      }
    }
    tree.innerHTML = rows.join("");
    tree.scrollTop = scroll;
    const hasBranches = Boolean(tree.querySelector("[data-toggle]"));
    const fullyExpanded = hasBranches && !tree.querySelector('[data-toggle][aria-expanded="false"]');
    const action = tr(fullyExpanded ? "Свернуть всё дерево" : "Развернуть всё дерево");
    expandTreeButton.disabled = !hasBranches;
    expandTreeButton.classList.toggle("is-expanded", fullyExpanded);
    expandTreeButton.setAttribute("aria-label", action);
    expandTreeButton.title = action;
  }

  function mobileBar(label) {
    return `<div class="mobile-bar"><button id="open-tree" aria-controls="sidebar" aria-expanded="false">${tr("Темы")}</button><span class="mobile-location">${esc(label)}</span></div>`;
  }

  function backToFocus() {
    return data.focus && (data.focus !== selected || selectedOption)
      ? `<button class="back" data-decision="${data.focus}">${tr("К текущему вопросу")}</button>`
      : "";
  }

  /** Present the selected path with navigable ancestors and the independent working focus. */
  function breadcrumb(decision) {
    const path = [];
    let item = decision;
    while (item.placement) {
      const [parent, option] = item.placement;
      item = decisions.get(parent);
      path.unshift(
        `<button data-decision="${parent}">${esc(navTitle(item))}</button>`,
        ...(option ? [`<button data-decision="${parent}" data-option-view="${option}">${esc(findOption(item, option).title)}</button>`] : []),
      );
    }
    for (let id = item.folder; id; id = folders.get(id).parent) {
      path.unshift(`<button data-folder="${id}">${esc(folders.get(id).title)}</button>`);
    }
    const topic = topics.get(group(decision));
    if (topic) path.unshift(`<button data-topic="${esc(topic.id)}">${esc(topicTitle(topic))}</button>`);
    path.push(selectedOption
      ? `<button data-decision="${decision.id}">${esc(navTitle(decision))}</button>`
      : `${mark(status(decision))}<span>${esc(navTitle(decision))}</span>`);
    if (selectedOption) path.push(`<span>${esc(findOption(decision, selectedOption).title)}</span>`);
    return `<nav class="crumb" aria-label="${tr("Путь к вопросу")}">${path.join('<span class="sep" aria-hidden="true">›</span>')}${backToFocus()}</nav>`;
  }

  /** Keep draft actions attached to the displayed question or folder. */
  function stageControls(target, canDelegate, folder = false) {
    const draft = drafts.get(target);
    const staged = sentAction(target)?.kind ?? (readyDraft(draft) ? draft.action.kind : undefined);
    const moreHint = folder ? ` title="${tr("Добавить вопросы в папку")}"` : "";
    const delegateHint = folder ? ` title="${tr("Поручить Ди открытые вопросы в папке")}"` : "";
    return `<div class="batch-actions"><button data-stage="more" aria-pressed="${staged === "more"}"${moreHint}>${tr("Ещё")}</button>${canDelegate || folder ? `<button data-stage="delegate" aria-pressed="${staged === "delegate"}"${delegateHint}${canDelegate ? "" : " disabled data-unavailable"}>${tr("Реши сама")}</button>` : ""}</div>`;
  }

  /** @param {string} branch - Question or folder key. @param {boolean} inSpec - Whether SPEC is visible. */
  function branchModeToggle(branch, inSpec) {
    const label = tr(inSpec
      ? branch.startsWith("decision:") ? "Показать варианты" : "Показать список веток"
      : "Показать SPEC");
    const icon = inSpec
      ? '<circle cx="9" cy="4" r="2"/><path d="M9 6v3M4 12V9h10v3"/><rect x="2" y="12" width="4" height="4" rx="1"/><rect x="12" y="12" width="4" height="4" rx="1"/>'
      : '<path d="M7 4h8M7 9h8M7 14h8M3.5 4h.1m-.1 5h.1m-.1 5h.1"/>';
    return `<button type="button" class="branch-mode" data-branch-mode="${esc(branch)}" aria-label="${label}" title="${label}"><svg viewBox="0 0 18 18" aria-hidden="true">${icon}</svg></button>`;
  }

  function decisionBar(decision, toggle, showActions) {
    const controls = showActions && liveBatch() && ["open", "done"].includes(decision.state)
      ? stageControls(decision.id, decision.state === "open") : "";
    return `<div class="decision-bar">${breadcrumb(decision)}${branchTools(controls, toggle)}</div>`;
  }

  function branchTools(controls, toggle) {
    return controls || toggle ? `<div class="branch-tools">${controls}${toggle}</div>` : "";
  }

  /** Draw only the supported grid from bounded numeric coordinates and a textual caption. */
  function diagram(grid, sharedCaption, title) {
    if (!grid) return '<div class="no-diagram" aria-hidden="true"></div>';
    const { rows, cols, pattern, caption } = grid;
    const size = (value) => Number.isInteger(value) && value > 0 && value <= 16;
    if (
      grid.kind !== "block-grid" ||
      !size(rows) ||
      !size(cols) ||
      !["hatch", "dot", "fill"].includes(pattern)
    ) {
      return `<div class="diagram"><p>${tr("Схема неподдерживаемого формата.")}</p>${typeof caption === "string" ? `<p>${esc(caption)}</p>` : ""}</div>`;
    }
    const coordinates = (cells) =>
      new Set(
        (Array.isArray(cells) ? cells : [])
          .filter((cell) => Array.isArray(cell) && cell.length === 2 && cell.every(Number.isInteger))
          .map((cell) => cell.join(":")),
      );
    const occupied = coordinates(grid.blocks);
    const affected = coordinates(grid.affected);
    const charged = coordinates([grid.charge]);
    const shapes = [];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const position = key(row, col);
        const cell = charged.has(position) ? "charge" : occupied.has(position) ? "block" : "empty";
        const x = 4 + col * 22;
        const y = 4 + row * 22;
        shapes.push(
          `<g transform="translate(${x} ${y})"><rect class="cell-${cell}" width="20" height="20" rx="2"/>`,
        );
        if (affected.has(position)) {
          if (pattern === "hatch")
            shapes.push('<path class="cell-hatch" d="m2 8 6-6m-6 14 14-14m-10 16 12-12m-4 12 4-4"/>');
          if (pattern === "dot") shapes.push('<circle class="cell-dot" cx="10" cy="10" r="5"/>');
          if (pattern === "fill")
            shapes.push('<rect class="cell-fill" x="1" y="1" width="18" height="18" rx="2"/>');
        }
        if (cell === "charge") shapes.push('<path class="cell-bolt" d="m11 3-5 8h5l-2 6 6-9h-5z"/>');
        shapes.push("</g>");
      }
    }
    if (data.version === 3) {
      for (const [[row, col], [nextRow, nextCol]] of grid.connections ?? []) {
        shapes.push(`<line class="cell-connection" x1="${14 + col * 22}" y1="${14 + row * 22}" x2="${14 + nextCol * 22}" y2="${14 + nextRow * 22}"/>`);
      }
    }
    return `<figure class="diagram"><svg viewBox="0 0 ${cols * 22 + 6} ${rows * 22 + 6}" role="img" aria-label="${esc(`${title}. ${typeof caption === "string" ? caption : tr("Схема игрового поля")}`)}">${shapes.join("")}</svg>${!sharedCaption && typeof caption === "string" ? `<figcaption>${esc(caption)}</figcaption>` : ""}</figure>`;
  }

  const selectionMark = (decision) => {
    const by = decision.selection?.by;
    return by === "derived" || by === "delegated" ? by : "done";
  };

  /** Render one question, with its independent recommendation and resolution. */
  function comparison(decision, onlyOption = null) {
    const options = onlyOption ? [findOption(decision, onlyOption)] : ordered(decision);
    const caption = options[0]?.diagram?.caption;
    const commonCaption =
      typeof caption === "string" &&
      caption &&
      options.every((option) => option.diagram?.caption === caption);
    const sent = sentAction(decision.id);
    const cards = options.map((option) => {
      const reasons = [
        ["rec", decision.recommendation],
        [selectionMark(decision), decision.selection],
        ["previous", decision.previous_selection],
      ].filter(([, choice]) => choice?.option === option.id);
      const recommended = decision.recommendation?.option === option.id;
      const sentChoice = sent?.kind === "choose" && sent.option === option.id;
      const icons = reasons.filter(([state]) => state !== "rec").map(([state]) => mark(state)).join("")
        + (sentChoice ? mark("sent") : "");
      const fields = [
        [null, "effect"],
        ["Преимущество", "benefit"],
        ["Недостаток", "tradeoff"],
      ];
      const aspects = fields
        .map(
          ([label, field]) =>
            `<div class="aspect ${field}">${label ? `<strong>${tr(label)}</strong>` : ""}<p>${esc(option[field])}</p></div>`,
        )
        .join("");
      const rationale = reasons.length
        ? `<div class="aspect rationale"><strong>${tr("Обоснование")}</strong>${reasons.map(([state, choice]) => `<div class="reason">${mark(state)}<p>${esc(choice.reason)}</p></div>`).join("")}</div>`
        : '<div class="empty-reason" aria-hidden="true"></div>';
      const plan = option.plan?.length
        ? `<details class="option-plan"><summary>${tr("План")}</summary><ul>${option.plan.map((action) => `<li>${esc(action)}</li>`).join("")}</ul></details>`
        : '<div class="no-plan" aria-hidden="true"></div>';
      const draft = drafts.get(decision.id);
      const proposed = readyDraft(draft) ? draft.action : null;
      const canStage = liveBatch() && (decision.state === "open" || (
        decision.state === "done" && decision.selection.option !== option.id
      ));
      const staged = sentChoice || (!sent && proposed?.kind === "choose" && proposed.option === option.id);
      const pick = canStage
        ? `<label class="option-radio"><input type="radio" name="pick-${decision.id}" value="${option.id}" data-pick-draft aria-label="${tr(decision.state === "done" ? "Пересмотреть выбор" : "Выбрать")}: ${esc(option.title)}"${staged ? " checked" : ""}></label>`
        : !liveBatch() && data.choiceToken && decision.id === data.focus && data.version < 3
        ? `<div class="choice-action"><button class="pick-choice" data-pick="${option.id}" aria-label="${tr("Выбрать")}: ${esc(option.title)}">${tr("Выбрать")}</button><p class="choice-status" role="status"></p></div>`
        : "";
      return `<article class="option" data-option="${option.id}"><div class="option-head"><span class="option-star">${recommended ? mark("rec") : ""}</span><h3>${esc(option.title)}</h3><span class="option-icons">${icons}</span>${canStage ? pick : ""}</div>${diagram(option.diagram, commonCaption, option.title)}${aspects}${rationale}${plan}${canStage ? "" : pick}</article>`;
    });
    const interactive = !liveBatch() && data.choiceToken && decision.id === data.focus;
    const reconsideration = liveBatch() && decision.state === "done" && decision.options.length > 1
      ? `<p class="context">${tr("Пересмотр может изменить зависимые решения.")}</p>`
      : "";
    return `${reconsideration}${decision.note ? `<p class="context">${esc(decision.note)}</p>` : ""}${commonCaption ? `<p class="shared-caption">${esc(caption)}</p>` : ""}${options.length ? `<div class="compare${interactive ? " can-pick" : ""}" data-columns="${options.length}" style="--n:${Math.min(options.length, 3)}">${cards.join("")}</div>` : `<p class="context">${tr("Готовых вариантов пока нет.")}</p>`}`;
  }

  function showChoiceStatus() {
    for (const button of main.querySelectorAll("[data-pick]")) {
      button.disabled = pendingChoice || Boolean(recordedChoice);
      const status = button.parentElement.querySelector(".choice-status");
      const message = button.dataset.pick === recordedChoice
        ? (resumeRequired ? 'Ответ сохранён. Напишите «Дальше» в чате.' : 'Ответ получен.')
        : !recordedChoice && button.dataset.pick === requestedChoice ? choiceMessage : "";
      if (status.textContent !== tr(message)) status.textContent = tr(message);
    }
  }

  /** Send only the user's explicit click for the displayed focus and version. */
  async function submitChoice(option) {
    if (pendingChoice || recordedChoice || selected !== data.focus) return;
    pendingChoice = true;
    const revision = data.revision;
    requestedChoice = option;
    choiceMessage = "Отправляю выбор…";
    showChoiceStatus();
    try {
      const response = await fetch("/choice", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Tree-Token": data.choiceToken },
        body: JSON.stringify({ question: data.focus, revision, option }),
        signal: AbortSignal.timeout(6000),
      });
      const result = await response.json();
      if (data.revision !== revision) return;
      if (result.status === "recorded") {
        recordedChoice = result.option;
        resumeRequired = Boolean(result.resumeRequired);
      }
      else if (result.status === "stale") choiceMessage = "Версия вопроса изменилась. Проверь текущую развилку.";
      else throw new Error("Choice unavailable");
    } catch {
      if (data.revision === revision) choiceMessage = "Не удалось подтвердить отправку. Можно повторить выбор.";
    } finally {
      if (data.revision === revision) {
        pendingChoice = false;
        showChoiceStatus();
      }
    }
  }

  /** Restore a previously submitted choice on reload or while viewing in a second tab. */
  async function refreshChoice() {
    if (!data.choiceToken || !data.focus || data.version === 3) return;
    try {
      const response = await fetch("/choice", { headers: { "X-Tree-Token": data.choiceToken }, signal: AbortSignal.timeout(3500) });
      if (!response.ok) return;
      const state = await response.json();
      if (state.revision === data.revision && state.option) {
        recordedChoice = state.option;
        resumeRequired = Boolean(state.resumeRequired);
        showChoiceStatus();
      }
    } catch {
      // A transient viewer failure leaves the displayed tree available.
    }
  }

  /** @param {object} action - Submitted or pending intent. @returns {string} Display label. */
  function actionLabel(action, localized = true) {
    const kind = localized ? tr(actionNames[action.kind]) : actionNames[action.kind];
    if (action.folder) return `${folders.get(action.folder)?.title ?? action.folder} · ${kind}`;
    if (action.topic) return `${topics.get(action.topic)?.title ?? action.topic} · ${kind}`;
    const decision = decisions.get(action.question);
    const name = decision ? navTitle(decision) : action.question;
    const option = decision && action.option ? findOption(decision, action.option)?.title : action.option;
    return [name, kind, option].filter(Boolean).join(" · ");
  }

  /** @param {object} action - Local intent. @returns {string|null} Stable contents of its question or group. */
  function draftContext(action) {
    const question = decisions.get(action.question);
    let context = question ? { topic: topics.get(group(question)), folder: folders.get(question.folder) } : null;
    let members = question ? [question] : [];
    if (!action.question) {
      const groupRecord = action.folder ? folders.get(action.folder) : topics.get(action.topic);
      if (!groupRecord) return null;
      const target = actionKey(action);
      const includes = (id) => {
        for (let node = id; node; node = folderParents.get(node)) if (node === target) return true;
        return false;
      };
      members = data.decisions.filter((decision) => {
        let root = decision;
        while (root.placement) root = decisions.get(root.placement[0]);
        return includes(container(root));
      });
      context = { group: groupRecord, topic: action.folder ? topics.get(groupRecord.topic) : groupRecord,
        folders: data.folders.filter((folder) => includes(key("folder", folder.id))) };
    }
    if (!context) return null;
    const related = new Map(members.map((decision) => [decision.id, decision]));
    // A new upstream resolution can change what a still-open question means.
    for (const decision of related.values()) {
      const prerequisites = [...Object.keys(decision.depends_on ?? {}), ...(decision.requires ?? [])];
      if (decision.placement) prerequisites.push(decision.placement[0]);
      for (const id of prerequisites) if (!related.has(id) && decisions.has(id)) related.set(id, decisions.get(id));
    }
    const questions = [...related.keys()].sort().map((id) => decisions.get(id));
    return JSON.stringify({ goal: data.goal, constraints: data.constraints, context, questions }, (_, value) => value && typeof value === "object" && !Array.isArray(value)
      ? Object.fromEntries(Object.keys(value).sort().map((name) => [name, value[name]])) : value);
  }

  /** @param {object} [previousReceipt] - Retain a superseded receipt for review across revisions. */
  function advanceDrafts(previousReceipt) {
    const published = data.lastBatch;
    if (published && submission?.batch_id === published.batch_id && submission.revision === published.base_revision) submission = null;
    if (previousReceipt?.status === "batch" && previousReceipt.revision !== data.revision
        && !(previousReceipt.batch_id === published?.batch_id && previousReceipt.revision === published?.base_revision)) {
      for (const action of previousReceipt.actions) {
        const target = actionKey(action);
        if (!drafts.has(target)) drafts.set(target, { action, revision: previousReceipt.revision, requiresReview: true });
      }
    }
    for (const [target, draft] of drafts) {
      if (!draft.requiresReview && draft.revision !== data.revision && draft.context && draft.context === draftContext(draft.action)) {
        drafts.set(target, { ...draft, revision: data.revision });
      }
    }
  }

  const readyDrafts = () => [...drafts].filter(([, draft]) => readyDraft(draft));
  const currentTarget = (action) => action.question ? decisions.get(action.question)
    : action.folder ? folders.get(action.folder) : topics.get(action.topic);

  /** @param {string} target - Draft key. @param {object} draft - Saved local intent. @returns {string} Review row. */
  function draftRow(target, draft) {
    const { action } = draft;
    const kind = actionNames[action.kind];
    const label = esc(draft.label?.replace(` · ${kind}`, ` · ${tr(kind)}`) ?? actionLabel(action));
    const current = currentTarget(action);
    const stale = !readyDraft(draft);
    const sameOptionId = action.kind === "choose" && current?.state === "done"
      && current.selection?.option === action.option;
    const status = !stale ? "" : ` · ${tr(sameOptionId ? "тот же идентификатор выбран · нужна сверка"
      : current ? "нужна сверка" : "больше не доступно")}`;
    const open = stale && current
      ? `<button data-review-draft="${esc(target)}" aria-label="${tr("Открыть")} ${label}">${tr("Открыть")}</button>` : "";
    return `<li>${label}${status} ${open}<button data-remove-draft="${esc(target)}" aria-label="${tr("Убрать")} ${label}">${tr("Убрать")}</button></li>`;
  }

  /** Update the review and submit control without moving focus out of an open dialog. */
  function renderBatch() {
    batchApply.hidden = !liveBatch();
    batchFeedback.hidden = !liveBatch();
    helpDialog.querySelector("[data-help-batch]").hidden = batchFeedback.hidden;
    if (batchFeedback.hidden) return;
    const sent = sentActions();
    const ready = readyDrafts().length;
    const stale = drafts.size - ready;
    const pending = pendingReceipt();
    const next = drafts.size ? ` · ${tr("Следующий пакет")}: ${drafts.size}` : "";
    const apply = tr("Применить");
    batchApply.textContent = submission && !sendingBatch ? tr("Повторить")
      : ready ? `${apply} (${ready})` : apply;
    batchApply.disabled = sendingBatch || viewerOffline || pending || (!submission && !ready);
    const message = viewerOffline ? tr("Связь потеряна. Откройте дашборд из чата.")
      : sendingBatch ? tr("Передаю пакет…") + next
      : pending ? tr("Пакет передан, ждёт Ди.") + next
      : submission ? tr("Передача не подтверждена.") + next
      : stale ? `${tr("Пакет · на сверку")}: ${stale}`
      : tr(batchMessage || (drafts.size ? "Выборы подготовлены. Нажмите «Применить»." : "Выберите варианты и примените пакет."));
    const feedback = batchFeedback.querySelector("[data-batch-message]");
    if (feedback.textContent !== message) feedback.textContent = message;
    const review = batchFeedback.querySelector("[data-review-batch]");
    review.disabled = !(drafts.size || sent.length || data.lastBatch?.results.length);
    if (review.textContent !== message) review.textContent = message;
    review.title = review.disabled ? message : `${message} ${tr("Открыть состав и результаты пакета.")}`;
    review.setAttribute("aria-label", review.title);
    const targetSent = Boolean(sentAction(actionKey(displayedTarget())));
    for (const control of main.querySelectorAll("[data-stage], [data-pick-draft]")) {
      control.disabled = targetSent || control.hasAttribute("data-unavailable");
    }
    if (!batchDialog.open) return;
    const draftRows = [...drafts].map(([target, draft]) => draftRow(target, draft));
    const results = data.lastBatch?.results.map((item) =>
      `<li>${esc(actionLabel(item))} · ${esc(tr(outcomeNames[item.status]))}${item.note ? ` · ${esc(item.note)}` : ""}</li>`,
    ) ?? [];
    const list = document.getElementById("batch-items");
    const sentStatus = tr(pending ? "Передано Ди" : sendingBatch ? "Передаётся" : "Передача не подтверждена");
    const sentRows = sent.map((action) => `<li>${esc(actionLabel(action))} · ${sentStatus}</li>`);
    const content = [...sentRows, ...draftRows, ...results].join("");
    if (list._rendered !== content) {
      const before = [...list.querySelectorAll("button")];
      const focused = document.activeElement;
      const index = before.indexOf(focused);
      list.innerHTML = content;
      list._rendered = content;
      if (index !== -1) {
        const attribute = focused.hasAttribute("data-review-draft") ? "data-review-draft" : "data-remove-draft";
        const next = [...list.querySelectorAll("button")];
        const matching = next.find((control) => control.getAttribute(attribute) === focused.getAttribute(attribute));
        (matching ?? next[Math.min(index, next.length - 1)] ?? batchDialog.querySelector("[value=close]"))
          .focus({ preventScroll: true });
      }
    }
  }

  /**
   * Change a local action and preserve the current tree, keyboard and scroll state.
   * @param {string} target - Question ID or namespaced folder key.
   * @param {object|null} action - An intent for this revision, or null to remove it.
   */
  function changeDraft(target, action) {
    if (action) drafts.set(target, {
      action, revision: data.revision, label: actionLabel(action, false), context: draftContext(action),
    });
    else drafts.delete(target);
    const previous = captureView();
    renderSnapshot(previous, false);
  }

  /** @param {object} upload - A rejected attempt whose actions can return to the draft. */
  function restoreSubmission(upload) {
    if (submission !== upload) return;
    for (const [target, draft] of upload.entries) if (!drafts.has(target)) drafts.set(target, draft);
    submission = null;
    advanceDrafts();
  }

  /** Retry an unconfirmed submission with the same ID until its receipt is known. */
  async function submitBatch() {
    if (batchApply.disabled) return;
    if (!submission) {
      const entries = readyDrafts();
      if (!entries.length) return;
      const batchId = Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, "0")).join("");
      submission = { revision: data.revision, batch_id: batchId, entries };
      for (const [target] of entries) drafts.delete(target);
    }
    const upload = submission;
    const { revision, batch_id: batchId } = upload;
    const actions = upload.entries.map(([, draft]) => draft.action);
    sendingBatch = true;
    renderBatch();
    try {
      remember();
      const response = await fetch("/batch", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Tree-Token": data.choiceToken },
        body: JSON.stringify({ revision, batch_id: batchId, actions }),
        signal: AbortSignal.timeout(6000),
      });
      const result = await response.json();
      if (result.status === "recorded") {
        if (submission === upload) submission = null;
        const recorded = { status: "batch", revision, batch_id: batchId, actions };
        if (data.revision === revision) batchReceipt = recorded;
        else advanceDrafts(recorded);
        batchMessage = "";
      } else {
        if (["stale", "busy", "id-conflict", "invalid"].includes(result.status)) restoreSubmission(upload);
        batchMessage = result.status === "stale" ? "Версия или доступные действия изменились."
          : result.status === "busy" ? "Ди ещё обрабатывает предыдущий пакет."
          : "Передача не подтверждена.";
      }
    } catch {
      batchMessage = "Передача не подтверждена. Можно повторить отправку.";
    } finally {
      sendingBatch = false;
      renderSnapshot(captureView(), false);
    }
  }

  /** Recover receipts after lost HTTP responses and across browser tabs. */
  async function refreshBatch() {
    if (!liveBatch() || sendingBatch) return;
    const revision = data.revision;
    const previous = batchReceipt;
    try {
      const response = await fetch("/batch", {
        headers: { "X-Tree-Token": data.choiceToken }, signal: AbortSignal.timeout(3500),
      });
      const receipt = await response.json();
      if (!response.ok || data.revision !== revision || previous !== batchReceipt || sendingBatch) return;
      // A GET can see an external update before the next HTML revision is loaded.
      if (receipt.revision && receipt.revision !== revision) return;
      if (pendingReceipt() && (receipt.status !== "batch" || receipt.batch_id !== previous.batch_id)) return;
      batchReceipt = receipt;
      const matching = receipt.batch_id && receipt.batch_id === submission?.batch_id;
      const recovered = matching && ["batch", "completed", "stale"].includes(receipt.status);
      if (recovered && receipt.status === "stale") restoreSubmission(submission);
      else if (recovered) submission = null;
      if (recovered || receipt.status !== previous?.status || receipt.batch_id !== previous?.batch_id) {
        renderSnapshot(captureView(), false);
      } else {
        renderBatch();
      }
    } catch {
      // Preserve the draft and current reading state until the listener returns.
    }
  }

  /** Allow a short live-update cue after the user's first interaction with this page. */
  function enableQuestionSound() {
    if (!window.AudioContext) return;
    if (!soundGestureSeen) {
      soundGestureSeen = true;
      remember();
    }
    try {
      questionAudio ??= new AudioContext();
      if (questionAudio.state === "suspended") void questionAudio.resume().catch(() => {});
    } catch {
      // The tree can still update silently if the browser has no audio output.
    }
  }

  /** Signal a change of working question without interrupting the browser view. */
  function playQuestionSound() {
    if (questionAudio?.state !== "running") return;
    try {
      const note = questionAudio.createOscillator();
      const volume = questionAudio.createGain();
      const start = questionAudio.currentTime;
      note.frequency.value = 660;
      volume.gain.setValueAtTime(0.001, start);
      volume.gain.exponentialRampToValueAtTime(0.055, start + 0.014);
      volume.gain.exponentialRampToValueAtTime(0.001, start + 0.1);
      note.connect(volume);
      volume.connect(questionAudio.destination);
      note.start(start);
      note.stop(start + 0.11);
      note.onended = () => { note.disconnect(); volume.disconnect(); };
    } catch {
      // A device failure must not delay the next question.
    }
  }

  function questionLinks(questions) {
    return questions.map((decision) =>
      `<li><button class="link" data-decision="${decision.id}">${esc(navTitle(decision))}</button></li>`,
    ).join("");
  }

  /** Show only the immediate contents of a navigation scope. */
  function scopeLinks(id) {
    return (nestedFolders.get(id) ?? []).map((folder) =>
      `<li><button class="link scope-folder" data-folder="${folder.id}">${mark(scopeState(key("folder", folder.id)))}${esc(folder.title)}</button></li>`,
    ).join("") + questionLinks(roots.get(id) ?? []);
  }

  /** Draw the selected option's description and any current refinements from the parent note. */
  function specDescription(decision, option, showTitle = true) {
    const title = showTitle ? `<p class="spec-choice">${esc(option.title)}</p>` : "";
    const note = decision.note ? `<p class="spec-note">${esc(decision.note)}</p>` : "";
    const illustration = option.diagram ? diagram(option.diagram, null, option.title) : "";
    return `<section class="spec-decision" data-spec-decision="${esc(decision.id)}">${title}<p>${esc(option.effect)}</p>${note}${illustration}</section>`;
  }

  /** @param {string} scopeKey - Topic or folder whose accepted branches are in scope. */
  function* specificationEntries(scopeKey) {
    const stack = scopeItems(scopeKey, 0).map((item) => ({ ...item, parents: [] })).reverse();
    while (stack.length) {
      const { folder, decision, depth, parents } = stack.pop();
      if (folder) {
        const id = key("folder", folder.id);
        if (!scopeWork.get(id)?.accepted) continue;
        yield { folder, depth, parents };
        const path = [...parents, folder.title];
        stack.push(...scopeItems(id, depth + 1).map((item) => ({ ...item, parents: path })).reverse());
        continue;
      }
      if (decision.state === "inactive") continue;
      const choice = acceptedOption(decision);
      if (choice) yield { decision, choice, depth, parents };
      const path = choice ? [...parents, decision.question] : parents;
      for (const child of visibleChildren(decision).reverse()) {
        stack.push({ decision: child, depth: depth + Number(Boolean(choice)), parents: path });
      }
    }
  }

  function scopeSpecification(scopeKey) {
    const rows = [...specificationEntries(scopeKey)].map(({ folder, decision, choice, depth }) => {
      const heading = `h${Math.min(depth + 3, 6)}`;
      const indent = Math.min(depth, 3);
      if (folder) return `<${heading} class="spec-folder-title" style="--spec-depth:${indent}"><button class="link" data-folder="${esc(folder.id)}">${esc(folder.title)}</button></${heading}>`;
      return `<section class="spec-entry" style="--spec-depth:${indent}"><${heading}><button class="link" data-decision="${esc(decision.id)}">${esc(decision.question)}</button></${heading}>${specDescription(decision, choice)}</section>`;
    });
    return `<section class="folder-spec" aria-label="${tr("Спецификация раздела")}">${rows.join("")}</section>`;
  }

  const markdownText = (value) => String(value ?? "").replaceAll("&", "&amp;")
    .replace(/[\\`*_\[\]<>|~]/g, "\\$&")
    .replace(/^([ \t]*)([#+-])(?=\s|$)/gm, "$1\\$2")
    .replace(/^([ \t]*\d+)([.)])(?=\s)/gm, "$1\\$2");
  const markdownHeading = (level, value) => `${"#".repeat(Math.min(level, 6))} ${markdownText(value).replace(/\s+/g, " ")}`;

  /** Render the same styled diagram as the dashboard into a portable Markdown image. */
  async function specificationImage(option) {
    const template = document.createElement("template");
    template.innerHTML = diagram(option.diagram, null, option.title);
    const svg = template.content.querySelector("svg");
    if (!svg) return markdownText(option.diagram.caption);
    const [, , width, height] = svg.getAttribute("viewBox").split(" ").map(Number);
    svg.setAttribute("width", width);
    svg.setAttribute("height", height);
    svg.classList.add("diagram");
    const palette = getComputedStyle(document.documentElement);
    const paper = palette.getPropertyValue("--paper").trim();
    for (const property of Array.from(palette)) {
      if (property.startsWith("--")) svg.style.setProperty(property, palette.getPropertyValue(property));
    }
    const style = document.createElementNS("http://www.w3.org/2000/svg", "style");
    style.textContent = [...document.querySelector("#tree-style").sheet.cssRules]
      .filter((rule) => rule.selectorText === ".diagram rect" || rule.selectorText?.includes(".cell-"))
      .map((rule) => rule.cssText).join("\n");
    svg.prepend(style);
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" }));
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = width * 2;
      canvas.height = height * 2;
      const context = canvas.getContext("2d");
      context.fillStyle = paper;
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const caption = markdownText(option.diagram.caption ?? option.title).replace(/\s+/g, " ");
      return `![${caption}](${canvas.toDataURL("image/png")})`;
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  /** Export the current accepted decisions in tree order with embedded diagrams. */
  async function exportSpecification(button) {
    const menu = button.closest(".files-menu");
    const status = menu.querySelector("[data-spec-status]");
    status.hidden = true;
    button.disabled = true;
    try {
      const parts = [markdownHeading(1, data.title), `**${tr("Цель")}**`, markdownText(data.goal)];
      if (data.constraints.length) {
        parts.push(`**${tr("Согласованные условия")}**`, data.constraints.map((item) => `- ${markdownText(item)}`).join("\n"));
      }
      for (const topic of topics.values()) {
        const id = key("topic", topic.id);
        if (!scopeWork.get(id)?.accepted) continue;
        parts.push(markdownHeading(2, topicTitle(topic)));
        if (topic.note) parts.push(markdownText(topic.note));
        for (const { folder, decision, choice, depth, parents } of specificationEntries(id)) {
          const title = folder?.title ?? decision.question;
          const heading = depth + 3 > 6 ? [topicTitle(topic), ...parents, title].join(" › ") : title;
          parts.push(markdownHeading(depth + 3, heading));
          if (folder) {
            continue;
          }
          parts.push(`**${markdownText(choice.title)}**`, markdownText(choice.effect));
          if (decision.note) parts.push(markdownText(decision.note));
          if (choice.diagram) parts.push(specificationImage(choice));
          if (choice.plan?.length) parts.push(`**${tr("План")}**`, choice.plan.map((item) => `- ${markdownText(item)}`).join("\n"));
        }
      }
      const content = (await Promise.all(parts)).filter(Boolean).join("\n\n") + "\n";
      const download = document.createElement("a");
      download.href = URL.createObjectURL(new Blob([content], { type: "text/markdown;charset=utf-8" }));
      download.download = "SPEC.md";
      download.click();
      setTimeout(() => URL.revokeObjectURL(download.href), 1000);
      menu.open = false;
      menu.querySelector("summary").focus();
    } catch {
      status.textContent = tr("Не удалось скачать SPEC. Повторите попытку.");
      status.hidden = false;
    } finally {
      button.disabled = false;
    }
  }

  function discussionView() {
    const decision = decisions.get(selected);
    const folder = folders.get(selectedFolder);
    const topic = topics.get(folder?.topic ?? selectedTopic);
    const topicName = topicTitle(topic) ?? tr("Обсуждение");
    if (!decision) {
      const title = folder?.title ?? topicName;
      const path = [];
      if (folder) {
        for (let id = folder.parent; id; id = folders.get(id).parent) {
          path.unshift(`<button data-folder="${id}">${esc(folders.get(id).title)}</button>`);
        }
        path.unshift(`<button data-topic="${esc(topic.id)}">${esc(topicName)}</button>`);
      }
      const groupKey = folder ? key("folder", folder.id) : topic ? key("topic", topic.id) : null;
      const complete = groupKey && scopeState(groupKey) === "folder-done";
      const inSpec = complete && !comparisonBranches.has(groupKey);
      const toggle = complete ? branchModeToggle(groupKey, inSpec) : "";
      const actions = !inSpec && topic?.id && liveBatch() && !["deferred", "omitted"].includes(topic.status)
        ? stageControls(groupKey, Boolean(openCounts.get(groupKey)), true)
        : "";
      const heading = `${mobileBar(title)}<div class="decision-bar"><div class="crumb">${path.join('<span class="sep" aria-hidden="true">›</span>')}${backToFocus()}</div>${branchTools(actions, toggle)}</div><h2 class="question">${esc(title)}</h2>`;
      if (inSpec) return heading + scopeSpecification(groupKey);
      const links = groupKey ? scopeLinks(groupKey)
        : questionLinks(data.decisions.filter((decision) => data.ready?.includes(decision.id)));
      return `${heading}${!folder && topic?.note ? `<p class="context">${esc(topic.note)}</p>` : ""}${links ? `<ul class="topic-questions">${links}</ul>` : `<p class="context">${tr(folder ? "Папка ещё не заполнена." : topic ? topicLabels[topic.status] : "Текущая развилка пока не выбрана.")}</p>`}`;
    }
    const condition = {
      inactive: "Ветка не применяется при текущем выборе.",
      waiting: "Вопрос ждёт решения по предпосылке.",
    }[decision.state];
    const previous =
      decision.previous_selection && !condition ? "Прежний выбор ждёт повторного подтверждения." : "";
    const choice = acceptedOption(decision);
    const branch = key("decision", decision.id);
    const canShowSpec = choice && (!selectedOption || selectedOption === choice.id);
    const inSpec = canShowSpec && !comparisonBranches.has(branch);
    const toggle = canShowSpec ? branchModeToggle(branch, inSpec) : "";
    const applicable = (questions) => inSpec ? questions.filter((child) => child.state !== "inactive") : questions;
    const continuations = applicable(children.get(key(decision.id, selectedOption)) ?? []);
    const next = continuations.length
      ? `<section class="question-continuations"><h3>${tr(selectedOption ? "Уточнения варианта" : "Общие продолжения")}</h3><ul class="topic-questions">${questionLinks(continuations)}</ul></section>`
      : "";
    if (selectedOption) {
      const option = findOption(decision, selectedOption);
      const content = inSpec ? specDescription(decision, option, false) : comparison(decision, selectedOption);
      return `${mobileBar(topicName)}${decisionBar(decision, toggle, false)}<h2 class="question">${esc(option.title)}</h2>${content}${next}`;
    }
    const refinements = choice ? applicable(children.get(key(decision.id, choice.id)) ?? []) : [];
    const details = refinements.length
      ? `<section class="question-continuations"><h3>${tr("Уточнения варианта")} <button class="link" data-decision="${decision.id}" data-option-view="${choice.id}">${esc(choice.title)}</button></h3><ul class="topic-questions">${questionLinks(refinements)}</ul></section>`
      : "";
    const content = inSpec ? specDescription(decision, choice) : comparison(decision);
    return `${mobileBar(topicName)}${decisionBar(decision, toggle, !inSpec)}<h2 class="question">${esc(decision.question)}</h2>${!decision.placement && topic?.note ? `<p class="context">${esc(topic.note)}</p>` : ""}${condition || previous ? `<p class="branch-note ${decision.state}">${esc(tr(condition || previous))}</p>` : ""}${content}${next}${details}`;
  }

  const taskView = () =>
    `${mobileBar(tr("Задача"))}<h2 class="page-heading">${esc(data.title)}</h2><p class="task-goal">${esc(data.goal)}</p>${data.constraints.length ? `<section class="task-constraints"><h3>${tr("Согласованные условия")}</h3><ul>${data.constraints.map((item) => `<li>${esc(item)}</li>`).join("")}</ul></section>` : ""}${data.demo ? `<p class="demo-note">${esc(data.demo.note)}</p>` : ""}`;

  function planView() {
    const accepted = data.decisions.filter(
      (decision) =>
        decision.state === "done" && findOption(decision, decision.selection?.option)?.plan?.length,
    );
    const groups = accepted.map((decision) => {
      const option = findOption(decision, decision.selection.option);
      return `<section class="plan-group" data-plan-decision="${decision.id}"><h3><button class="link" data-decision="${decision.id}">${esc(navTitle(decision))} · ${esc(option.title)}</button></h3><ul>${option.plan.map((action) => `<li>${esc(action)}</li>`).join("")}</ul></section>`;
    });
    const intro = tr("Из принятых применимых вариантов. Запуск работы согласуется отдельно.");
    const demo = data.demo ? ` ${tr("Дополнительные решения в демонстрации условны.")}` : "";
    return `${mobileBar(tr("План"))}<h2 class="page-heading">${tr("Черновик плана")}</h2><p class="page-description">${intro}${demo}</p>${groups.length ? groups.join("") : `<p>${tr("Подтверждённых действий пока нет.")}</p>`}`;
  }

  /** Render the current view and only reset the reading position on explicit navigation. */
  function render() {
    for (const button of header.querySelectorAll("[data-view]")) {
      if (button.dataset.view === view) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    }
    drawTree();
    const notice = view === "discussion" && !data.choiceToken
      ? `<p class="view-only-note">${tr("Просмотр дерева. Для «Выбрать» и «Ещё» откройте живую ссылку из чата Дианы.")}</p>`
      : "";
    main.innerHTML = notice + { discussion: discussionView, task: taskView, plan: planView }[view]();
    showChoiceStatus();
    renderBatch();
    main.scrollTop = 0;
  }

  function drawer(open, restore = false) {
    layout.classList.toggle("drawer-open", open);
    header.inert = open;
    main.inert = open;
    if (open) {
      sidebar.setAttribute("role", "dialog");
      sidebar.setAttribute("aria-modal", "true");
      sidebar.setAttribute("aria-label", tr("Темы и решения"));
      document.getElementById("close-tree").focus();
    } else {
      for (const name of ["role", "aria-modal", "aria-label"]) sidebar.removeAttribute(name);
    }
    const button = document.getElementById("open-tree");
    button?.setAttribute("aria-expanded", String(open));
    if (restore) button?.focus({ preventScroll: true });
  }

  /** Move focus after a redraw so a keyboard user can continue where they acted. */
  function refocus(button, fromDrawer) {
    if (fromDrawer) {
      document.getElementById("open-tree")?.focus();
    } else if (tree.contains(button) || !button.isConnected) {
      const attr = focusAttributes.find((attr) => button.hasAttribute(attr));
      const matching =
        attr &&
        [...tree.querySelectorAll(`[${attr}]`)].find(
          (item) => item.getAttribute(attr) === button.getAttribute(attr),
        );
      if (matching && !compact.matches) matching.focus({ preventScroll: true });
      else if (!button.isConnected) main.focus({ preventScroll: true });
    }
  }

  /** @param {object} target - Existing question, folder, or topic to display for review. */
  function openDiscussionTarget(target) {
    view = "discussion";
    selected = target.question ?? null;
    selectedFolder = target.folder ?? null;
    selectedOption = target.option ?? null;
    selectedTopic = selected ? group(decisions.get(selected))
      : selectedFolder ? folders.get(selectedFolder).topic : target.topic;
    if (selected) reveal(decisions.get(selected));
    else if (selectedFolder) {
      for (let id = key("folder", selectedFolder); id; id = folderParents.get(id)) expanded.add(id);
    } else expanded.add(key("topic", selectedTopic));
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const fromDrawer = layout.classList.contains("drawer-open");
    if (button === helpButton) {
      helpDialog.showModal();
      return;
    }
    if (button.hasAttribute("data-review-batch")) {
      batchDialog.showModal();
      renderBatch();
      return;
    } else if (button === batchApply) {
      void submitBatch();
      return;
    } else if (button.hasAttribute("data-export-spec")) {
      void exportSpecification(button);
      return;
    } else if (button.hasAttribute("data-close-files")) {
      const menu = button.closest(".files-menu");
      menu.open = false;
      menu.querySelector("summary").focus();
      return;
    } else if (button.dataset.reviewDraft) {
      const draft = drafts.get(button.dataset.reviewDraft);
      if (!draft || !currentTarget(draft.action)) return;
      const { question, folder, topic } = draft.action;
      openDiscussionTarget({ question, folder, topic });
      batchDialog.close();
      renderSnapshot(captureView(), false);
      main.focus();
      remember();
      return;
    } else if (button.dataset.removeDraft) {
      changeDraft(button.dataset.removeDraft, null);
      return;
    } else if (button.dataset.branchMode) {
      const branch = button.dataset.branchMode;
      if (comparisonBranches.has(branch)) comparisonBranches.delete(branch);
      else comparisonBranches.add(branch);
      renderSnapshot(captureView(), false);
      return;
    } else if (button.dataset.stage && liveBatch()) {
      const action = { kind: button.dataset.stage, ...displayedTarget() };
      changeDraft(actionKey(action), action);
      main.querySelector(`[data-stage="${CSS.escape(action.kind)}"]`)?.focus({ preventScroll: true });
      return;
    } else if (button.dataset.pick) {
      void submitChoice(button.dataset.pick);
      return;
    } else if (button.dataset.toggle) {
      const id = button.dataset.toggle;
      if (expanded.has(id)) expanded.delete(id);
      else expanded.add(id);
      drawTree();
      if (fromDrawer) tree.querySelector(`[data-toggle="${CSS.escape(id)}"]`)?.focus({ preventScroll: true });
      else refocus(button, false);
    } else if (button.dataset.view || button.dataset.decision || button.dataset.folder || button.hasAttribute("data-topic")) {
      if (button.dataset.view) view = button.dataset.view;
      else {
        const { decision, folder, optionView, topic } = button.dataset;
        if (folder) comparisonBranches.delete(key("folder", folder));
        else if (topic !== undefined) comparisonBranches.delete(key("topic", topic));
        openDiscussionTarget({ question: decision, folder, option: optionView, topic });
      }
      drawer(false);
      render();
      refocus(button, fromDrawer);
    } else if (button === expandTreeButton) toggleWholeTree();
    else if (button.id === "open-tree") drawer(true);
    else if (button.id === "close-tree" || button.id === "scrim") drawer(false, true);
    else return;
    remember();
  });

  /** Stage a native radio change and restore keyboard focus after the cards redraw. */
  main.addEventListener("change", (event) => {
    const radio = event.target;
    if (!radio.matches("[data-pick-draft]:checked") || !liveBatch()) return;
    const action = { kind: "choose", question: selected, option: radio.value };
    if (decisions.get(selected).state === "done") action.reconsider = true;
    changeDraft(selected, action);
    main.querySelector("[data-pick-draft]:checked")?.focus({ preventScroll: true });
  });

  document.addEventListener("keydown", (event) => {
    if (!layout.classList.contains("drawer-open") || helpDialog.open || batchDialog.open) return;
    if (event.key === "Escape") {
      event.preventDefault();
      drawer(false, true);
    } else if (event.key === "Tab") {
      const buttons = [...sidebar.querySelectorAll("button:not(:disabled)")];
      const target =
        event.shiftKey && document.activeElement === buttons[0]
          ? buttons.at(-1)
          : !event.shiftKey && document.activeElement === buttons.at(-1)
            ? buttons[0]
            : null;
      if (target) {
        event.preventDefault();
        target.focus();
      }
    }
  });
  /** Resize the desktop split in CSS pixels. Viewport clamps leave the user's preference intact. */
  function setupPanelResize() {
    const preference = "diana-tree:sidebar-width";
    const step = 24;
    let drag = null;

    function bounds() {
      const style = getComputedStyle(layout);
      const min = parseFloat(style.getPropertyValue("--sidebar-min"));
      const rightMin = parseFloat(style.getPropertyValue("--main-min"));
      const dividerWidth = panelDivider.offsetWidth;
      return { min, max: Math.max(min, layout.clientWidth - rightMin - dividerWidth) };
    }

    function updateAccessibility() {
      if (compact.matches) return;
      const { min, max } = bounds();
      const width = sidebar.offsetWidth;
      panelDivider.setAttribute("aria-valuemin", min);
      panelDivider.setAttribute("aria-valuemax", max);
      panelDivider.setAttribute("aria-valuenow", width);
      panelDivider.setAttribute("aria-valuetext", tr("{n} пикселей", width));
    }

    /** @param {number} width - Requested width in CSS pixels, bounded to this viewport. */
    function resizeTo(width) {
      const { min, max } = bounds();
      layout.style.setProperty("--sidebar-width", `${Math.round(Math.max(min, Math.min(max, width)))}px`);
      updateAccessibility();
    }

    function saveWidth() {
      try {
        const width = layout.style.getPropertyValue("--sidebar-width");
        if (width) localStorage.setItem(preference, width);
        else localStorage.removeItem(preference);
      } catch {
        // Storage can be disabled for an exported file or a private browser.
      }
    }

    try {
      const width = localStorage.getItem(preference);
      if (/^[1-9]\d{0,3}px$/.test(width ?? "")) layout.style.setProperty("--sidebar-width", width);
    } catch {
      // CSS supplies defaults even when storage is unavailable.
    }

    panelDivider.addEventListener("pointerdown", (event) => {
      if (!event.isPrimary || event.button !== 0) return;
      panelDivider.setPointerCapture(event.pointerId);
      drag = { id: event.pointerId, start: event.clientX, width: sidebar.offsetWidth };
      layout.classList.add("is-resizing");
    });
    window.addEventListener("pointermove", (event) => {
      if (drag?.id === event.pointerId && !compact.matches) {
        resizeTo(drag.width + event.clientX - drag.start);
      }
    });

    /** @param {PointerEvent} event - End this drag even if capture was lost outside the separator. */
    function finishDrag(event) {
      if (drag?.id !== event.pointerId) return;
      drag = null;
      layout.classList.remove("is-resizing");
      saveWidth();
    }
    window.addEventListener("pointerup", finishDrag);
    window.addEventListener("pointercancel", finishDrag);
    panelDivider.addEventListener("lostpointercapture", finishDrag);
    panelDivider.addEventListener("keydown", (event) => {
      const { min, max } = bounds();
      const widths = {
        ArrowLeft: sidebar.offsetWidth - step, ArrowRight: sidebar.offsetWidth + step, Home: min, End: max,
      };
      if (!Object.hasOwn(widths, event.key)) return;
      event.preventDefault();
      resizeTo(widths[event.key]);
      saveWidth();
    });
    panelDivider.addEventListener("dblclick", () => {
      layout.style.removeProperty("--sidebar-width");
      updateAccessibility();
      saveWidth();
    });
    const observer = new ResizeObserver(updateAccessibility);
    observer.observe(sidebar);
    observer.observe(layout);
    updateAccessibility();
  }

  compact.addEventListener("change", () => {
    if (!compact.matches) drawer(false);
  });

  /** Draw a snapshot while preserving a manual visit, scroll, and keyboard focus. */
  function renderSnapshot(previous, moved) {
    const followNewFocus = previous?.following && moved;
    if (data.focus && (!previous || moved)) reveal(decisions.get(data.focus));
    const accepted = data.decisions.filter((decision) => decision.state === "done").length;
    const open = data.decisions.filter((decision) => decision.state === "open").length;
    const acceptedLabel = tr("Принято"), openLabel = tr("Открыто");
    document.getElementById("meter").innerHTML =
      `<span class="meter-full">${acceptedLabel} <strong>${accepted}</strong> · ${openLabel} <strong>${open}</strong></span><span class="meter-mobile"><span title="${acceptedLabel}">${mark("done")}${accepted}</span><span title="${openLabel}">${mark("open")}${open}</span></span>`;
    render();
    if (previous && !followNewFocus) {
      for (const option of previous.openPlans ?? []) {
        const details = main.querySelector(`[data-option="${CSS.escape(option)}"] details`);
        if (details) details.open = true;
      }
      main.scrollTop = previous.mainScroll;
    }
    if (previous) tree.scrollTop = previous.treeScroll;
    if (previous?.drawerOpen && compact.matches) drawer(true);
    if (previous?.keyboard && (!followNewFocus || previous.drawerOpen)) {
      const [region, attribute, value] = previous.keyboard;
      if (focusAttributes.includes(attribute)) {
        const target = document.getElementById(region)?.querySelector(`[${attribute}="${CSS.escape(value)}"]`)
          ?? (attribute === "data-branch-mode" ? main : null);
        target?.focus({ preventScroll: true });
      }
    }
    if ((!previous || followNewFocus) && data.focus && !compact.matches) {
      tree.querySelector('[aria-current="true"]')?.scrollIntoView({ block: "nearest" });
    }
    remember();
  }

  const languageControl = document.getElementById("ui-language");
  const chromeLabels = Object.entries({ text: "textContent", label: "aria-label", title: "title" })
    .flatMap(([type, property]) => [...document.querySelectorAll(`[data-ui-${type}]`)].map((element) => ({
      element, property, source: type === "text" ? element.textContent : element.getAttribute(property),
    })));

  function updateThemeLabel() {
    const light = document.documentElement.dataset.theme === "light";
    const label = tr(light ? "Включить тёмную тему" : "Включить светлую тему");
    const button = document.getElementById("theme-toggle");
    button.setAttribute("aria-label", label);
    button.title = label;
  }

  function updateLanguage() {
    document.documentElement.lang = language === "ua" ? "uk" : language;
    languageControl.value = language;
    for (const { element, property, source } of chromeLabels) {
      if (property === "textContent") element.textContent = tr(source);
      else element.setAttribute(property, tr(source));
    }
    updateThemeLabel();
    const width = panelDivider.getAttribute("aria-valuenow");
    if (width) panelDivider.setAttribute("aria-valuetext", tr("{n} пикселей", width));
    document.getElementById("legend").innerHTML = Object.entries(marks)
      .map(([state, [label]]) => `<span class="legend-item">${mark(state)}<span>${esc(tr(label))}</span></span>`).join("");
  }

  document.addEventListener("diana-theme-change", updateThemeLabel);
  languageControl.addEventListener("change", () => {
    if (!languages.includes(languageControl.value)) return;
    language = languageControl.value;
    try {
      localStorage.setItem(languageKey, language);
    } catch {
      // Keep the current selection when browser storage is unavailable.
    }
    updateLanguage();
    renderSnapshot(captureView(), false);
  });
  updateLanguage();
  setupPanelResize();
  advanceDrafts(saved?.batchReceipt);
  renderSnapshot(saved, changedFocus);
  void refreshChoice();
  void refreshBatch();

  /** Read inert JSON from the matching HTML and keep the current document and audio context. */
  async function updateFromServer() {
    const response = await fetch("/", { cache: "no-store", signal: AbortSignal.timeout(3500) });
    if (!response.ok) return;
    const nextDocument = new DOMParser().parseFromString(await response.text(), "text/html");
    const nextElement = nextDocument.getElementById("discussion-data");
    if (!nextElement) return;
    const nextData = JSON.parse(nextElement.textContent);
    if (data.choiceToken && nextData.choiceToken !== data.choiceToken) return;
    if (nextData.revision === data.revision) return;
    const previous = captureView();
    const moved = data.focus !== nextData.focus;
    const assetsChanged = ["tree-script", "tree-style", "tree-theme"].some((id) =>
      nextDocument.getElementById(id)?.textContent !== document.getElementById(id)?.textContent,
    );
    if (assetsChanged) {
      remember();
      location.reload();
      return;
    }
    data = nextData;
    dataElement.textContent = nextElement.textContent;
    document.title = data.title;
    indexData();
    advanceDrafts(batchReceipt);
    if (previous.following) {
      selected = data.focus;
      selectedTopic = selected ? group(decisions.get(selected)) : null;
    } else if (selected && !decisions.has(selected)) {
      selected = null;
    }
    if (selectedFolder && !folders.has(selectedFolder)) selectedFolder = null;
    if (selectedOption && (!selected || decisions.get(selected).selection?.option !== selectedOption)) selectedOption = null;
    if (selected) selectedTopic = group(decisions.get(selected));
    else if (selectedFolder) selectedTopic = folders.get(selectedFolder).topic;
    else if (!topics.has(selectedTopic)) selectedTopic = null;
    pendingChoice = false;
    recordedChoice = null;
    requestedChoice = null;
    resumeRequired = false;
    choiceMessage = "";
    batchReceipt = null;
    renderSnapshot(previous, moved);
    if (moved && data.focus) playQuestionSound();
  }

  /** Poll serially and update the current document from each new valid revision. */
  async function refresh() {
    let connected = false;
    try {
      const response = await fetch("/revision", { cache: "no-store", signal: AbortSignal.timeout(3500) });
      if (response.ok) {
        const revision = await response.text();
        connected = /^[a-f0-9]{64}$/.test(revision)
          && response.headers.get("X-Tree-Identity") === data.viewerIdentity;
        if (connected && revision !== data.revision) await updateFromServer();
      }
    } catch {
      // A stopped local server leaves the last usable page visible.
    }
    if (viewerOffline === connected) {
      viewerOffline = !connected;
      renderBatch();
    }
    if (connected) {
      await refreshChoice();
      await refreshBatch();
    }
    setTimeout(refresh, 1200);
  }
  if (data.revision) {
    document.addEventListener("click", enableQuestionSound, { capture: true });
    if (soundGestureSeen) enableQuestionSound();
    setTimeout(refresh, 1200);
  }
})();
