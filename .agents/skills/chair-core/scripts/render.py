"""Validate a brainstorming record and render its HTML, Markdown or console view.

The JSON record is the source of truth. The CLI reads it without changing it.
Only explicitly accepted choices from applicable branches contribute to the plan.
"""

import argparse
import json
import re
import sys
from dataclasses import dataclass
from graphlib import CycleError, TopologicalSorter
from os.path import relpath
from pathlib import Path
from tempfile import NamedTemporaryFile
from typing import Any, Callable
from urllib.parse import quote

Record = dict[str, Any]
ID = re.compile(r"[a-z][a-z0-9-]{0,63}")
STATUS = {
    "accepted": "Принято",
    "open": "Открыто",
    "waiting": "Ждёт решения",
    "inactive": "Не применяется",
}
CONFIRMED_BY = {"owner": "владелец", "delegated": "делегировано владельцем", "derived": "следует из условий"}
BATCH_RESULTS = frozenset({"applied", "completed", "no-options", "conflict", "needs-review"})
TOPIC_STATUS = {
    "discuss": "Обсуждаем",
    "delegated": "На выбор Дианы",
    "deferred": "Позже",
    "omitted": "Пропускаем",
}
MERMAID_ENTITIES = str.maketrans(
    {char: f"#{ord(char)};" for char in '#"&<>[]{}|`'}
)


@dataclass
class Discussion:
    """Validated inputs shared by all presentations of a discussion."""

    title: str
    goal: str
    constraints: list[str]
    agenda: dict[str, Record]
    folders: dict[str, Record]
    focus: str | None
    decisions: dict[str, Record]
    options: dict[str, dict[str, Record]]
    states: dict[str, str]
    parents: dict[str, tuple[str, str | None]]
    demo: Record | None
    version: int
    last_batch: Record | None

    def ready(self) -> list[str]:
        """Return questions ready for input, including open questions with no options."""
        return [identifier for identifier, state in self.states.items() if state == "open"]

    def in_folder(self, question: str, folder: str) -> bool:
        """Locate a question in the folder hierarchy of its navigation root."""
        while question in self.parents:
            question = self.parents[question][0]
        return self.folder_in(self.decisions.get(question, {}).get("folder"), folder)

    def folder_in(self, identifier: str | None, folder: str) -> bool:
        """Return whether a folder is the requested folder or one of its descendants."""
        while identifier:
            if identifier == folder:
                return True
            identifier = self.folders[identifier].get("parent")
        return False

    def scope_has_question(self, target: tuple[str, str], question: str) -> bool:
        scope, identifier = target
        if scope == "folder":
            return self.in_folder(question, identifier)
        return self.decisions.get(question, {}).get("topic") == identifier

    def scope_has_folder(self, target: tuple[str, str], folder: str) -> bool:
        scope, identifier = target
        return self.folder_in(folder, identifier) if scope == "folder" else self.folders[folder]["topic"] == identifier

    def permits(self, action: Record) -> bool:
        """Check browser actions against the validated graph, independent of viewing focus."""
        kind = action["kind"]
        scope, identifier = batch_target(action)
        if scope != "question":
            topic = self.folders.get(identifier, {}).get("topic") if scope == "folder" else identifier
            if topic not in self.agenda or self.agenda[topic]["status"] in {"deferred", "omitted"}:
                return False
            return kind == "more" or (
                kind == "delegate" and any(self.scope_has_question((scope, identifier), q) for q in self.ready())
            )
        state = self.states.get(action["question"])
        if kind == "more":
            return state in {"open", "accepted"}
        if kind == "delegate":
            return state == "open"
        option = action["option"]
        if option not in self.options.get(action["question"], {}):
            return False
        if state == "open":
            return "reconsider" not in action
        return (state == "accepted" and action.get("reconsider") is True
                and option != self.decisions[action["question"]]["selection"]["option"])

    def status(self, identifier: str) -> str:
        return "Сейчас" if identifier == self.focus else STATUS[self.states[identifier]]

    def topic_status(self, identifier: str) -> str:
        return TOPIC_STATUS[self.agenda[identifier]["status"]]

    def attribution(self, identifier: str) -> str:
        """Return the approving party for a question with a saved selection."""
        return CONFIRMED_BY.get(self.decisions[identifier]["selection"]["by"], "демонстрация")

    def actions(self) -> list[str]:
        """Return only actions backed by accepted, applicable decisions."""
        return [
            action
            for identifier, state in self.states.items()
            if state == "accepted"
            for action in self.options[identifier][self.decisions[identifier]["selection"]["option"]].get("plan", [])
        ]


def unique_object(pairs: list[tuple[str, Any]]) -> Record:
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f"Повторное поле JSON: {key}")
        result[key] = value
    return result


def require_object(value: Any, where: str, required: str, optional: str = "") -> Record:
    if not isinstance(value, dict):
        raise ValueError(f"{where}: нужен объект")
    required_fields = set(required.split())
    missing = required_fields - value.keys()
    extra = value.keys() - required_fields - set(optional.split())
    if missing:
        raise ValueError(f"{where}: отсутствуют поля {', '.join(sorted(missing))}")
    if extra:
        raise ValueError(f"{where}: неизвестные поля {', '.join(sorted(extra))}")
    return value


def require_id(value: Any, where: str) -> None:
    if not isinstance(value, str) or not ID.fullmatch(value):
        raise ValueError(f"{where}: нужен идентификатор из строчных латинских букв, цифр и дефисов")


def require_text(value: Any, where: str) -> None:
    if not isinstance(value, str) or not value.strip() or not value.isprintable():
        raise ValueError(f"{where}: нужна непустая строка без переносов и управляющих символов")


def require_text_list(value: Any, where: str) -> None:
    if not isinstance(value, list):
        raise ValueError(f"{where}: нужен список")
    for position, text in enumerate(value, 1):
        require_text(text, f"{where}[{position}]")


def index_agenda(value: Any) -> dict[str, Record]:
    """Validate agenda topics, which may still have no decision alternatives."""
    if not isinstance(value, list):
        raise ValueError("agenda: нужен список тем")
    topics = {}
    for item in value:
        topic = require_object(item, "agenda", "id title status", "note")
        identifier = topic["id"]
        require_id(identifier, "agenda.id")
        if identifier in topics:
            raise ValueError(f"Повторная тема повестки: {identifier}")
        require_text(topic["title"], f"agenda.{identifier}.title")
        require_id(topic["status"], f"agenda.{identifier}.status")
        if topic["status"] not in TOPIC_STATUS:
            raise ValueError(f"agenda.{identifier}: неизвестное состояние {topic['status']}")
        if "note" in topic:
            require_text(topic["note"], f"agenda.{identifier}.note")
        topics[identifier] = topic
    return topics


def check_choice(
    value: Any, where: str, fields: str, options: dict[str, Record], demo: bool, version: int
) -> None:
    record = require_object(value, where, fields)
    require_id(record["option"], f"{where}.option")
    if record["option"] not in options:
        raise ValueError(f"{where}: нет варианта {record['option']}")
    require_text(record["reason"], f"{where}.reason")
    if "by" in record:
        require_id(record["by"], f"{where}.by")
        allowed = CONFIRMED_BY.keys() if version >= 3 else {"owner", "delegated"}
        if record["by"] not in allowed and not (demo and record["by"] == "demo"):
            raise ValueError(f"{where}.by: неверное основание выбора")


def check_grid(value: Any, where: str) -> None:
    """Validate v3 grid dimensions, bounded coordinates and orthogonal connections."""
    grid = require_object(value, where, "kind rows cols pattern", "blocks charge affected caption connections")
    rows, cols = grid["rows"], grid["cols"]
    if (grid["kind"] != "block-grid" or type(rows) is not int or type(cols) is not int
            or not 1 <= rows <= 16 or not 1 <= cols <= 16 or grid["pattern"] not in ("hatch", "dot", "fill")):
        raise ValueError(f"{where}: неверный формат block-grid")

    def cell(value: Any) -> tuple[int, int]:
        if (not isinstance(value, list) or len(value) != 2 or any(type(n) is not int for n in value)
                or not 0 <= value[0] < rows or not 0 <= value[1] < cols):
            raise ValueError(f"{where}: координаты за границами сетки")
        return tuple(value)

    for field in ("blocks", "affected", "connections"):
        entries = grid.get(field, [])
        if not isinstance(entries, list) or len(entries) > (512 if field == "connections" else rows * cols):
            raise ValueError(f"{where}.{field}: неверный список")
        for entry in entries:
            if field != "connections":
                cell(entry)
            else:
                if not isinstance(entry, list) or len(entry) != 2:
                    raise ValueError(f"{where}: связь должна соединять две клетки")
                (row, col), (next_row, next_col) = map(cell, entry)
                if abs(row - next_row) + abs(col - next_col) != 1:
                    raise ValueError(f"{where}: связь должна соединять соседние клетки")
    if "charge" in grid:
        cell(grid["charge"])
    if "caption" in grid:
        require_text(grid["caption"], f"{where}.caption")


def index_decisions(value: Any, version: int, demo: bool) -> tuple[dict[str, Record], dict[str, dict[str, Record]]]:
    """Validate each decision on its own and index alternatives by decision and ID."""
    if not isinstance(value, list):
        raise ValueError("decisions: нужен список")
    decisions = {}
    options = {}
    for position, item in enumerate(value, 1):
        where = f"decisions[{position}]"
        optional = "topic depends_on recommendation selection"
        if version >= 2:
            optional += " nav_title parent previous_selection"
        if version >= 3:
            optional += " note requires folder"
        decision = require_object(item, where, "id question options", optional)
        identifier = decision["id"]
        require_id(identifier, f"{where}.id")
        if identifier in decisions:
            raise ValueError(f"Повторное решение: {identifier}")
        require_text(decision["question"], f"{identifier}.question")
        if "nav_title" in decision:
            require_text(decision["nav_title"], f"{identifier}.nav_title")
        if "note" in decision:
            require_text(decision["note"], f"{identifier}.note")
        if not isinstance(decision["options"], list) or (version < 3 and len(decision["options"]) < 2):
            raise ValueError(f"{identifier}.options: нужен список вариантов (минимум два в v1/v2)")
        alternatives = {}
        for option in decision["options"]:
            where = f"{identifier}.options"
            option = require_object(option, where, "id title effect benefit tradeoff", "plan diagram")
            require_id(option["id"], f"{where}.id")
            if option["id"] in alternatives:
                raise ValueError(f"{where}: повторный вариант {option['id']}")
            for field in ("title", "effect", "benefit", "tradeoff"):
                require_text(option[field], f"{where}.{option['id']}.{field}")
            if "plan" in option or version == 1:
                require_text_list(option.get("plan"), f"{where}.{option['id']}.plan")
            if version == 1 and "diagram" in option:
                raise ValueError(f"{where}.diagram: нужна версия 2")
            if "diagram" in option and not isinstance(option["diagram"], dict):
                raise ValueError(f"{where}.diagram: нужен объект")
            if version >= 3 and "diagram" in option:
                check_grid(option["diagram"], f"{where}.{option['id']}.diagram")
            alternatives[option["id"]] = option
        if decision.get("recommendation") is not None:
            check_choice(decision["recommendation"], f"{identifier}.recommendation", "option reason", alternatives, demo, version)
        for choice in ("selection", "previous_selection"):
            if decision.get(choice) is not None:
                check_choice(decision[choice], f"{identifier}.{choice}", "option by reason", alternatives, demo, version)
        if decision.get("selection") and decision.get("previous_selection"):
            raise ValueError(f"{identifier}: укажите либо действующий, либо прежний выбор")
        decisions[identifier] = decision
        options[identifier] = alternatives
    return decisions, options


def index_folders(values: Any, agenda: dict[str, Record]) -> dict[str, Record]:
    """Validate an acyclic navigation hierarchy inside each topic."""
    if not isinstance(values, list):
        raise ValueError("folders: нужен список папок")
    folders = {}
    for item in values:
        folder = require_object(item, "folders", "id topic title", "parent")
        identifier = folder["id"]
        require_id(identifier, "folder.id")
        require_id(folder["topic"], "folder.topic")
        require_text(folder["title"], f"folder.{identifier}.title")
        if identifier in folders or folder["topic"] not in agenda:
            raise ValueError(f"folder.{identifier}: повтор папки или неизвестная тема")
        folders[identifier] = folder
    edges = {}
    for identifier, folder in folders.items():
        edges[identifier] = ()
        if "parent" in folder:
            parent = folder["parent"]
            require_id(parent, f"folder.{identifier}.parent")
            if parent not in folders or folders[parent]["topic"] != folder["topic"]:
                raise ValueError(f"folder.{identifier}: нужна родительская папка из той же темы")
            edges[identifier] = (parent,)
    try:
        TopologicalSorter(edges).prepare()
    except CycleError as error:
        raise ValueError("Цикл папок: " + " → ".join(error.args[1])) from error
    return folders


def decision_structure(
    decisions: dict[str, Record], options: dict[str, dict[str, Record]],
    deferred: set[str],
) -> tuple[dict[str, str], dict[str, tuple[str, str | None]]]:
    """Resolve applicability and one navigation parent per question independently."""
    dependencies = {}
    prerequisites = {}
    parents = {}
    for identifier, decision in decisions.items():
        dependencies[identifier] = requirements = decision.get("depends_on", {})
        if not isinstance(requirements, dict):
            raise ValueError(f"{identifier}.depends_on: нужен объект «решение → вариант»")
        for parent, option in requirements.items():
            require_id(option, f"{identifier}.depends_on.{parent}")
            if parent not in decisions or option not in options[parent]:
                raise ValueError(f"{identifier}: нет зависимости {parent} → {option}")
        required = decision.get("requires", [])
        require_text_list(required, f"{identifier}.requires")
        if len(set(required)) != len(required) or any(parent not in decisions for parent in required):
            raise ValueError(f"{identifier}.requires: нужны различные известные вопросы")
        prerequisites[identifier] = required
        if "parent" in decision:
            placement = require_object(decision["parent"], f"{identifier}.parent", "decision", "option")
            parent = placement["decision"]
            require_id(parent, f"{identifier}.parent.decision")
            if parent not in decisions or decisions[parent].get("topic") != decision.get("topic"):
                raise ValueError(f"{identifier}.parent: нужен вопрос из той же темы")
            option = placement.get("option")
            if "option" in placement:
                require_id(option, f"{identifier}.parent.option")
                if requirements.get(parent) != option:
                    raise ValueError(f"{identifier}.parent.option: условие должно быть в depends_on")
            parents[identifier] = parent, option
        elif len(requirements) == 1 and "folder" not in decision:
            parent, option = next(iter(requirements.items()))
            if decisions[parent].get("topic") == decision.get("topic"):
                parents[identifier] = parent, option

    try:
        edges = {identifier: set(requirements).union(prerequisites[identifier])
                 for identifier, requirements in dependencies.items()}
        for identifier, (parent, _) in parents.items():
            edges[identifier].add(parent)
        order = tuple(TopologicalSorter(edges).static_order())
    except CycleError as error:
        raise ValueError("Цикл зависимостей: " + " → ".join(error.args[1])) from error

    states = {}
    applicability = {}
    for identifier in order:
        requirements = dependencies[identifier]
        state = "accepted" if decisions[identifier].get("selection") is not None else "open"
        if identifier in parents:
            parent, _ = parents[identifier]
            if applicability[parent] in ("inactive", "waiting"):
                state = applicability[parent]
        if decisions[identifier].get("topic") in deferred:
            state = "inactive"
        for parent, required_option in requirements.items():
            parent_selection = decisions[parent].get("selection")
            if states[parent] == "inactive" or (
                parent_selection is not None and parent_selection["option"] != required_option
            ):
                state = "inactive"
                break
            if state != "inactive" and states[parent] in ("open", "waiting"):
                state = "waiting"
        applicability[identifier] = state
        if state in {"open", "accepted"} and any(states[parent] != "accepted" for parent in prerequisites[identifier]):
            state = "waiting"
        if (decisions[identifier].get("selection") is not None and state != "accepted"
                and decisions[identifier].get("topic") not in deferred):
            raise ValueError(f"{identifier}: снимите принятый выбор, его условия больше не выполнены")
        states[identifier] = state
    return states, parents


def mermaid(discussion: Discussion) -> list[str]:
    """Show the current alternatives and the branches referenced by saved decisions or dependencies."""
    decisions = discussion.decisions
    options = discussion.options
    focus = discussion.focus
    decision_nodes = {identifier: f"d{index}" for index, identifier in enumerate(decisions)}
    branch_nodes = {
        (identifier, option): f"{decision_nodes[identifier]}o{index}"
        for identifier, alternatives in options.items()
        for index, option in enumerate(alternatives)
    }
    required_branches = {
        (parent, option)
        for decision in decisions.values()
        for parent, option in decision.get("depends_on", {}).items()
    }
    lines = ["flowchart TD", '    root["Замысел"]']
    topic_nodes = {identifier: f"t{index}" for index, identifier in enumerate(discussion.agenda)}
    for number, (identifier, topic) in enumerate(discussion.agenda.items(), 1):
        label = f"{number}. {TOPIC_STATUS[topic['status']]} — {topic['title']}".translate(MERMAID_ENTITIES)
        lines.append(f'    root --> {topic_nodes[identifier]}["{label}"]')
    folder_nodes = {identifier: f"f{index}" for index, identifier in enumerate(discussion.folders)}
    for identifier, folder in discussion.folders.items():
        parent_node = folder_nodes.get(folder.get("parent"), topic_nodes[folder["topic"]])
        label = folder["title"].translate(MERMAID_ENTITIES)
        lines.append(f'    {parent_node} --> {folder_nodes[identifier]}["{label}"]')
    for identifier, decision in decisions.items():
        node = decision_nodes[identifier]
        status = discussion.status(identifier)
        question = f"{status} — {decision['question']}".translate(MERMAID_ENTITIES)
        lines.append(f'    {node}["{question}"]')
        placement = discussion.parents.get(identifier)
        if placement and placement[1] is None:
            lines.append(f"    {decision_nodes[placement[0]]} --> {node}")
        elif "folder" in decision:
            lines.append(f"    {folder_nodes[decision['folder']]} --> {node}")
        elif not decision.get("depends_on"):
            parent_node = topic_nodes.get(decision.get("topic"), "root")
            lines.append(f"    {parent_node} --> {node}")
        recommendation = decision.get("recommendation") or {}
        selection = decision.get("selection") or {}
        first = selection.get("option") or recommendation.get("option")
        alternatives = sorted(options[identifier], key=lambda option: option != first)
        for option in alternatives:
            selected = option == selection.get("option")
            if identifier != focus and not selected and (identifier, option) not in required_branches:
                continue
            branch = branch_nodes[identifier, option]
            prefix = "Рекомендуется — " if identifier == focus and option == recommendation.get("option") else ""
            title = (prefix + options[identifier][option]["title"]).translate(MERMAID_ENTITIES)
            lines.append(f'    {node} --> {branch}["{title}"]')
        for parent, option in decision.get("depends_on", {}).items():
            lines.append(f"    {branch_nodes[parent, option]} --> {node}")
    if focus is not None:
        lines.append("    classDef current stroke-width:3px")
        lines.append(f"    class {decision_nodes[focus]} current")
    return lines


def validate(data: Any) -> Discussion:
    """Validate the entire record and calculate decision states before rendering."""
    version = data.get("version") if isinstance(data, dict) else None
    if type(version) is not int or version not in (1, 2, 3):
        raise ValueError("version: поддерживаются версии 1, 2 и 3")
    optional = {1: "agenda", 2: "agenda demo", 3: "agenda demo last_batch folders"}[version]
    data = require_object(data, "document", "version title goal constraints focus decisions", optional)
    demo = data.get("demo")
    if "demo" in data:
        require_object(demo, "demo", "note")
        require_text(demo["note"], "demo.note")
    require_text(data["title"], "title")
    require_text(data["goal"], "goal")
    require_text_list(data["constraints"], "constraints")
    agenda = index_agenda(data.get("agenda", []))
    folders = index_folders(data.get("folders", []), agenda)
    decisions, options = index_decisions(data["decisions"], version, demo is not None)
    if not agenda and not decisions:
        raise ValueError("Нужна хотя бы одна тема повестки или развилка")
    for identifier, decision in decisions.items():
        if "topic" in decision:
            require_id(decision["topic"], f"{identifier}.topic")
            if decision["topic"] not in agenda:
                raise ValueError(f"{identifier}: неизвестная тема {decision['topic']}")
    deferred = {identifier for identifier, topic in agenda.items()
                if version >= 3 and topic["status"] in {"deferred", "omitted"}}
    states, parents = decision_structure(decisions, options, deferred)
    for identifier, decision in decisions.items():
        if "folder" in decision:
            folder = decision["folder"]
            require_id(folder, f"{identifier}.folder")
            if folder not in folders or folders[folder]["topic"] != decision.get("topic") or identifier in parents:
                raise ValueError(f"{identifier}.folder: нужна папка той же темы и одно место в дереве")
    focus = data["focus"]
    if focus is not None:
        require_id(focus, "focus")
        if states.get(focus) != "open":
            raise ValueError("focus: решение должно быть открытым и применимым")
        topic = agenda.get(decisions[focus].get("topic"))
        if topic and topic["status"] in ("deferred", "omitted"):
            raise ValueError("focus: тема отложена или пропущена")
    last_batch = data.get("last_batch")
    if "last_batch" in data:
        check_batch_result(last_batch)
    return Discussion(
        data["title"], data["goal"], data["constraints"], agenda, folders, focus, decisions,
        options, states, parents, demo, version, last_batch,
    )


def batch_target(record: Record) -> tuple[str, str]:
    """Identify a question, nested folder or topic without conflating identical IDs."""
    scopes = record.keys() & {"question", "folder", "topic"}
    if len(scopes) != 1:
        raise ValueError("Batch record requires exactly one question, folder or topic")
    scope = next(iter(scopes))
    require_id(record[scope], f"batch {scope}")
    return scope, record[scope]


def check_batch_result(value: Any) -> None:
    """Validate the persisted acknowledgement stored alongside the new tree."""
    record = require_object(value, "last_batch", "batch_id base_revision results")
    for key, length in (("batch_id", 32), ("base_revision", 64)):
        if not isinstance(record[key], str) or not re.fullmatch(rf"[a-f0-9]{{{length}}}", record[key]):
            raise ValueError(f"last_batch.{key}: неверный идентификатор")
    if not isinstance(record["results"], list) or not 1 <= len(record["results"]) <= 64:
        raise ValueError("last_batch.results: нужен непустой список результатов")
    seen = set()
    for item in record["results"]:
        result = require_object(item, "last_batch.results", "kind status", "note question folder topic")
        target = batch_target(result)
        if (result["kind"] not in ("choose", "more", "delegate") or not isinstance(result["status"], str)
                or result["status"] not in BATCH_RESULTS or target in seen
                or (target[0] != "question" and (result["kind"] == "choose" or result["status"] == "applied"))):
            raise ValueError("last_batch.results: неверное действие или результат")
        seen.add(target)
        if "note" in result:
            require_text(result["note"], "last_batch.results.note")


def render(data: Any, markdown: bool) -> str:
    """Render a complete view, or raise ValueError without touching an output file."""
    discussion = validate(data)
    decisions = discussion.decisions
    options = discussion.options
    focus = discussion.focus

    def label(text: str) -> str:
        return re.sub(r"([\\`*_\[\]<>])", r"\\\1", text) if markdown else text

    def heading(text: str, level: int = 2) -> str:
        return "#" * level + " " + label(text) if markdown else text

    lines = [heading(discussion.title, 1), "", label(discussion.goal)]
    if discussion.constraints:
        lines += ["", heading("Согласованные условия"), ""]
        lines += [f"- {label(condition)}" for condition in discussion.constraints]
    if discussion.demo:
        lines += ["", label(discussion.demo["note"])]
    if discussion.agenda:
        lines += ["", heading("Повестка"), ""]
        for number, topic in enumerate(discussion.agenda.values(), 1):
            lines.append(f"{number}. {discussion.topic_status(topic['id'])} — {label(topic['title'])}")
            if topic.get("note"):
                lines.append(f"{' ' * (len(str(number)) + 2)}{label(topic['note'])}")
    if markdown:
        lines += ["", heading("Дерево решений"), "", "```mermaid", *mermaid(discussion), "```"]

    lines += ["", heading("Сейчас обсуждаем"), ""]
    if focus is None:
        if discussion.agenda and not decisions:
            lines.append("Пока обсуждаем повестку. Варианты появятся при разборе первой темы.")
        else:
            lines.append("Текущая развилка пока не выбрана.")
    else:
        decision = decisions[focus]
        recommendation = decision.get("recommendation") or {}
        lines.append(label(decision["question"]))
        if decision.get("note"):
            lines.append(label(decision["note"]))
        alternatives = sorted(options[focus], key=lambda option: option != recommendation.get("option"))
        for option_id in alternatives:
            option = options[focus][option_id]
            recommended = option_id == recommendation.get("option")
            prefix = "Рекомендация — " if recommended else ""
            lines += ["", heading(prefix + option["title"], 3), ""]
            if recommended:
                lines += [label(recommendation["reason"]), ""]
            lines += [
                f"- Что изменится — {label(option['effect'])}",
                f"- Плюс — {label(option['benefit'])}",
                f"- Недостаток — {label(option['tradeoff'])}",
            ]

    lines += ["", heading("Состояние решений"), ""]
    for identifier, decision in decisions.items():
        question = label(decision["question"])
        selection = decision.get("selection")
        status = discussion.status(identifier)
        if selection is not None:
            title = label(options[identifier][selection["option"]]["title"])
            lines.append(f"- {status} — {question} → {title} ({discussion.attribution(identifier)}).")
            lines.append(f"  {label(selection['reason'])}")
        else:
            lines.append(f"- {status} — {question}")
            previous = decision.get("previous_selection")
            if previous:
                title = label(options[identifier][previous["option"]]["title"])
                lines.append(f"  Прежний выбор — {title}. {label(previous['reason'])}")
            for parent, option in decision.get("depends_on", {}).items():
                parent_choice = label(options[parent][option]["title"])
                lines.append(f"  - При выборе «{parent_choice}».")

    lines += ["", heading("Черновик плана из принятых решений"), ""]
    lines += [f"- {label(action)}" for action in discussion.actions()] or ["Подтверждённых действий пока нет."]
    lines += ["", "Черновик для обсуждения. Запуск работы согласуется отдельно."]
    return "\n".join(lines) + "\n"


def write_view(output: Path, content: str, *, guard: Callable[[], None] | None = None) -> None:
    """After the UTF-8 write, run an optional last check immediately before replace."""
    temporary = None
    try:
        with NamedTemporaryFile(
            mode="w", encoding="utf-8", newline="\n", dir=output.parent, delete=False
        ) as handle:
            temporary = Path(handle.name)
            handle.write(content)
        if guard:
            guard()
        temporary.replace(output)
    finally:
        if temporary is not None:
            temporary.unlink(missing_ok=True)


def source_url(source: Path, output: Path) -> str:
    """Prefer a portable link relative to the saved HTML."""
    source = source.resolve()
    try:
        relative = relpath(source, output.parent.resolve())
    except ValueError:
        return source.as_uri()  # Windows paths on different drives.
    return quote(Path(relative).as_posix())


def main() -> int:
    parser = argparse.ArgumentParser(description="Проверить JSON и показать дерево мозгового штурма.")
    parser.add_argument("source", type=Path, help="JSON с развилками")
    parser.add_argument("--format", choices=("text", "markdown", "html"), default="text")
    parser.add_argument("--output", type=Path, help="записать результат в файл вместо stdout")
    args = parser.parse_args()

    try:
        data = json.loads(args.source.read_text(encoding="utf-8-sig"), object_pairs_hook=unique_object)
        if args.format == "html":
            from html_view import render_html

            link = source_url(args.source, args.output) if args.output is not None else None
            content = render_html(validate(data), link)
        else:
            content = render(data, markdown=args.format == "markdown")
        if args.output is None:
            sys.stdout.write(content)
        else:
            if args.output.resolve() == args.source.resolve():
                raise ValueError("файл вывода совпадает с исходным JSON")
            write_view(args.output, content)
    except (OSError, ValueError) as error:
        print(f"Ошибка — {error}", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
