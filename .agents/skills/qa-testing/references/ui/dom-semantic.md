# UI testing

Use after a meaningful UI implementation milestone.

Validate the rendered application as an external user against the explicit UI Contract and acceptance criteria. Do not read implementation source merely to infer whether the UI works; source code is not evidence of rendered behavior. If a defect is observed, report **what** is wrong and leave root-cause/code diagnosis to the implementation workflow unless the parent explicitly changes the task.

## Evidence strategy

Choose the minimum evidence sufficient for each requirement:

1. Start from the relevant UI Contract / acceptance criterion.
2. Prefer DOM, accessibility-tree, semantic state, and layout evidence when they can verify the requirement reliably.
3. Perform real user actions (click, type, keyboard, scroll, navigation) and observe the resulting state rather than inferring transitions from source.
4. Capture a screenshot only when:
   - rendered appearance itself is part of the requirement;
   - DOM/accessibility/layout evidence is ambiguous or insufficient; or
   - the rendered surface is not adequately represented structurally, for example canvas, WebGL, custom graphics, charts, or sprite-based UI.
5. Do not capture screenshots by interaction count. Select visual checkpoints from requirements, and let one checkpoint verify multiple visual requirements when possible.

Examples:

- button enabled/disabled after validation → DOM/semantic state is normally sufficient;
- focus order → accessibility/focus state;
- navigation or loading/error transition → interaction + resulting DOM/state;
- modal visual hierarchy, clipping, typography, overlap, responsive composition → layout + selective screenshot;
- canvas/WebGL/game rendering → visual evidence may be primary.

Cover:

- primary and failure flows;
- navigation and state transitions;
- loading/error/empty/disabled/focus states;
- responsive behavior, clipping, overflow, scroll, and target-device constraints;
- visual hierarchy, spacing, alignment, typography consistency;
- keyboard/focus behavior and obvious accessibility regressions;
- asset presence and renderer integration where relevant.

Each finding should include severity, exact screen/state, requirement when available, evidence channel, observed evidence, expected behavior, and a verification step. Distinguish a defect in the contract from a defect in the implementation. Do not turn UI testing into redesign unless the parent explicitly changes the task.

Do not manually duplicate mechanically observable action/observation telemetry merely for audit purposes. If the platform exposes DOM snapshots, accessibility observations, screenshots, clicks, typing, navigation, or similar operations as runtime/tool events, external audit tooling should recover those facts from execution traces. Semantic logging is only for information the mechanical trace cannot recover reliably, such as why a particular evidence channel was chosen for a requirement.
