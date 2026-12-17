"""Embed the validated discussion and shared browser assets into one portable HTML file."""

import json
from html import escape
from pathlib import Path

from render import Discussion

ASSETS = Path(__file__).resolve().parent

# The 64×64 PNG is embedded so exported HTML has the same icon offline.
TREE_ICON = (
    "iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAA"
    "DsMAAA7DAcdvqGQAAAQTSURBVHhe7ZtbSBRRGID3sbcdCymQLgTRzmioZ7KMqAxKCovCF62H6qGiB4sCIbMH7UJ2oTIqskKq"
    "lywEl566PhQ9RHQnyKTyUpKJ6JaVUxmc+mfdZff84zq3M+vszoHv5cw55z//N2fPGZYZn89g8UsFef5sucgvkU1+Ua4dN8B8"
    "1HkV5LFztlSmT18yAQYXJNIkSEQRJJm6AxLMEOVt/txcgc1Jd4EBBJH04MFdhCiH/AGyE24km9+oBawJkvwIDeZmRNLqn507"
    "g80VFWgkSHIHGiAVgNWQLRexOUfLyJ1PzeQjiHJoUo4cYHNXN7uUW/aj04E2R9goNBqmMifj777bd3vDECVTKpiiClCPO9Qg"
    "DRBJnSpAEOWb6GI6IJLWkZ3fTU949uKbGCCFbGU64fOL8lq2Mp2wfPwtLC2nKzduoUvXbUTXeGJXXFgBtWylHiDwq/YP9Af9"
    "G6Wjr5eu3VqB2tqJ3XFNCYBJxE6AZWt1DepjBzziGhYwOX8Bfdv9CQWP5fNgiM5aXIz6WoFXXMMCxroLETZUVqG+VuAV17CA"
    "in0HUVAt9p89h/pagVdcwwJgs2GDatH89DHqa4XjwRYUQwsQxfZNhGEB0+YX0f5fQygwywMlRPdcb0L9zbC5vp7eHRqgg3QY"
    "xWGRS0pR/0QYFgCMtRzfDyv01s9+FasSIPnIWC9/D6JYsTRca0b9x8KUAKD6xCnNldA+rNA7Pweik7YiITb5CK//fNdcCZeC"
    "N9STgh1jLEwLAOYsX00rDx+jBxsu0LvvW+lDJYQmbFaCVvIR7g+F6IPuTlp3sVG9EfBUyPbXiyUBsWTmF9Ij926hyZqRkCh5"
    "4PyLJzRr3hLUzwy2CQDskOBk8oCtAgArEpxOHrBdAKBXQlZxCZ1Zto5OXbUmKckDXAQAeiScGeiiZV3PaF3fB3TNieQBbgIA"
    "PRKufvuC6pxKHuAqANAjYTR4Jw9wFwCYkeBE8oAjAgAjEpxKHnBMAKBHgpPJA44KAEDC6TfPUeLA5c42R5MHHBcAFB49QBu/"
    "dsclD6fBouN1qC1vkiJg7qFa9fyv6W1TnwH2976j6z8+V+vZtrxJqgAWT4AnwBOA2vLGE+AJ8AR4AjwBbCVvPAGegHEkIEOS"
    "q9hK3uTX7EXJJ09AYG45W8kb+CucTR7I3rEdteWND96fZyudYFnLlbjkV9xuphPz5qN2vPHBC8NspVPkVO5Sl31u9e6kJA+E"
    "3xVOn+8E4hFJT/hbgSScBOMCUb6kCgj/DNLvhem4bwzhCwq2QWpDgtHko6sgbb4aIYrmh1PhV+dT/6cAzz5s7tESfjBKXQmw"
    "4bM5o6I+HIlyiO3sboiS8M6zZeRkaMIDuRES1PzN6ylwVMB56boNUl3BpCnhp7L/yz+zbnasSTg5tQAAAABJRU5ErkJggg=="
)

THEME_START = """
(() => {
  const root = document.documentElement;
  const key = "diana-tree-theme";
  let preference = "dark";
  try {
    const saved = localStorage.getItem(key);
    if (saved === "dark" || saved === "light") preference = saved;
  } catch {
    // Local file viewers may deny persistent storage.
  }

  function apply() {
    const dark = preference === "dark";
    root.dataset.theme = dark ? "dark" : "light";
    const button = document.getElementById("theme-toggle");
    if (!button) return;
    button.firstElementChild.textContent = dark ? "☀" : "☾";
    document.dispatchEvent(new Event("diana-theme-change"));
  }

  apply();
  document.addEventListener("DOMContentLoaded", () => {
    apply();
    document.getElementById("theme-toggle").addEventListener("click", () => {
      preference = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(key, preference);
      } catch {
        // Theme switching still works for this view.
      }
      apply();
    });
  }, { once: true });
})();
"""


def render_html(
    discussion: Discussion,
    source_link: str | None = None,
    *,
    live_revision: str | None = None,
    choice_token: str | None = None,
    viewer_identity: str | None = None,
) -> str:
    """Produce one self-contained document; only the live variant polls its local server."""
    payload = {
        "title": discussion.title,
        "goal": discussion.goal,
        "constraints": discussion.constraints,
        "agenda": list(discussion.agenda.values()),
        "folders": list(discussion.folders.values()),
        "focus": discussion.focus,
        "version": discussion.version,
        "ready": discussion.ready() if discussion.version == 3 else [],
        "lastBatch": discussion.last_batch,
        "decisions": [
            dict(
                decision,
                placement=discussion.parents.get(identifier),
                state="done" if discussion.states[identifier] == "accepted" else discussion.states[identifier],
            )
            for identifier, decision in discussion.decisions.items()
        ],
        "demo": discussion.demo,
        "source": source_link,
        "revision": live_revision,
        "choiceToken": choice_token,
        "viewerIdentity": viewer_identity,
    }
    # Keep JSON inside its inert script element even when discussion text contains markup.
    embedded = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    css = (ASSETS / "tree_view.css").read_text(encoding="utf-8")
    script = (ASSETS / "tree_view.js").read_text(encoding="utf-8")
    files = ['<button type="button" data-export-spec>SPEC</button>']
    if live_revision:
        files.append('<a href="/tree.html" download="tree.html" data-ui-text>Скачать HTML</a>')
    if source_link:
        files.append(f'<a href="{escape(source_link)}" target="_blank" rel="noopener" data-ui-text>Открыть JSON</a>')
    files_menu = (
        '<details class="files-menu"><summary aria-label="Файлы" title="Файлы" data-ui-label data-ui-title>'
        '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2.5 6V4.5h5l2 2h8v9h-15Z"/></svg>'
        '<span data-ui-text>Файлы</span></summary><div class="files-links">'
        '<button type="button" class="popup-close" data-close-files aria-label="Закрыть меню файлов" title="Закрыть" data-ui-label data-ui-title>×</button>'
        + "".join(files) + '<p data-spec-status role="status" hidden></p></div></details>'
    )
    return f"""<!doctype html>
<html lang="ru" data-theme="dark">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{escape(discussion.title)}</title>
  <link rel="icon" type="image/png" sizes="64x64" href="data:image/png;base64,{TREE_ICON}">
  <script id="tree-theme">{THEME_START}</script>
  <style id="tree-style">{css}</style>
</head>
<body>
  <header id="header">
    <div class="head">
      <div class="head-start">
        <nav class="tabs" aria-label="Представления" data-ui-label>
          <button data-view="discussion" aria-current="page" aria-label="Обсуждение" data-ui-label><span class="tab-full" data-ui-text>Обсуждение</span><span class="tab-short" data-ui-text aria-hidden="true">Дерево</span></button>
          <button data-view="plan" data-ui-text>План</button>
          <button data-view="task" aria-label="Задача" data-ui-label><span class="tab-full" data-ui-text>Задача</span><span class="tab-short" data-ui-text aria-hidden="true">Цель</span></button>
        </nav>
        {files_menu}
      </div>
      <div class="head-actions">
        <div class="meter" id="meter"></div>
        <div id="batch-feedback" hidden>
          <span class="sr-only" data-batch-message role="status"></span>
          <button type="button" data-review-batch aria-haspopup="dialog" disabled></button>
        </div>
        <select class="ui-language" id="ui-language" aria-label="Язык интерфейса" data-ui-label>
          <option value="en" lang="en">en</option><option value="ru" lang="ru" selected>ru</option><option value="ua" lang="uk">ua</option>
        </select>
        <button class="theme-toggle" id="theme-toggle" aria-label="Включить светлую тему"><span aria-hidden="true">☀</span></button>
        <button type="button" id="tree-help" aria-haspopup="dialog" aria-controls="help-dialog" aria-label="Help" title="Help">
          <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="M7.5 7.5a2.5 2.5 0 1 1 4 2c-1.3.9-1.5 1.4-1.5 2m0 2.4v.2"/></svg>
        </button>
        <button type="button" id="batch-apply" class="pick-choice" hidden disabled>Применить</button>
      </div>
    </div>
  </header>
  <dialog id="batch-dialog" aria-labelledby="batch-title">
    <div class="dialog-heading">
      <h2 id="batch-title" data-ui-text>Пакет действий</h2>
      <form method="dialog"><button type="submit" class="popup-close" value="close" aria-label="Закрыть пакет" title="Закрыть" data-ui-label data-ui-title autofocus>×</button></form>
    </div>
    <ul id="batch-items"></ul>
  </dialog>
  <dialog id="help-dialog" aria-labelledby="help-title">
    <div class="dialog-heading">
      <h2 id="help-title">Help</h2>
      <form method="dialog"><button type="submit" class="popup-close" value="close" aria-label="Закрыть подсказки" title="Закрыть" data-ui-label data-ui-title autofocus>×</button></form>
    </div>
    <p data-ui-text>Откройте тему или вопрос в дереве. Принятые решения можно посмотреть в SPEC, сравнить с вариантами и выгрузить через меню «Файлы».</p>
    <p data-help-batch data-ui-text hidden>Отметьте варианты и нажмите «Применить». Пока Ди обрабатывает пакет, можно готовить следующий. Черновики, требующие сверки, остаются в меню пакета. Если Ди уже закончила ждать, напишите «Дальше» в чате.</p>
    <div class="legend" id="legend"></div>
  </dialog>
  <div class="layout" id="layout">
    <aside id="sidebar">
      <div class="aside-head">
        <span data-ui-text>Темы и решения</span>
        <div class="aside-actions">
          <button type="button" id="expand-tree" aria-controls="tree" aria-label="Развернуть всё дерево" title="Развернуть всё дерево">
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 5 5 5-5M5 10l5 5 5-5"/></svg>
          </button>
          <button type="button" id="close-tree" class="popup-close" aria-label="Закрыть дерево" title="Закрыть" data-ui-label data-ui-title>×</button>
        </div>
      </div>
      <nav class="tree" id="tree" aria-label="Дерево решений" data-ui-label></nav>
    </aside>
    <div id="panel-divider" role="separator" aria-orientation="vertical" aria-controls="sidebar"
         aria-label="Ширина дерева решений" data-ui-label tabindex="0"></div>
    <button class="drawer-scrim" id="scrim" aria-label="Закрыть дерево" data-ui-label tabindex="-1"></button>
    <main id="main" aria-label="Рабочая область" data-ui-label tabindex="-1"><noscript>Для просмотра дерева включите JavaScript.</noscript></main>
  </div>
  <script type="application/json" id="discussion-data">{embedded}</script>
  <script id="tree-script">{script}</script>
</body>
</html>
"""
