# Project documentation

| Path | Purpose |
|---|---|
| `context/` | Current agent memory, STATE and durable HISTORY. |
| `architecture/` | Current architecture, module ownership and capability routing. |
| `contracts/` | Public interfaces and shared invariants. |
| `lib/` | Reusable user instructions, including [Study Unit Creator for tests and lectures](lib/study-unit-creator/SKILL.md) and its [distribution notes](lib/card-bank/README.md). |
| `tasks/` | Authorized work and acceptance criteria. |
| `reports/` | Results, verification and limits of a specific TASK. |
| `reviews/` | Independent reviews and acceptance checks. |
| `research/` | Standalone research, technology surveys, comparisons and analytical materials. |
| `handoffs/` | Bounded work/ownership transfers when needed. |
| `planning/` | Original kickoffs/roadmaps for multi-workstream projects; optional live plan is `../PROJECT_PLAN.md`. |

Choose by purpose, not by who wrote the document. A standalone research overview
belongs in research even when a TASK commissioned it; the TASK report links its
result and verification. An independent acceptance review belongs in reviews.
Maintain an evolving STUDY in research when it is a standalone investigation.
No new research/review document is required for every TASK; routine reviewer
handoffs may remain inside its one report. Keep existing paths and historical
documents; do not automatically move, rename or overwrite them.

Optional SESSION statistics live separately in `stats/`; private trace evidence
is not part of a public documentation catalog. Bootstrap/update adds missing
scaffold files and preserves existing project-authored documents, including this
catalog and research contents. Directory name: `research`.
