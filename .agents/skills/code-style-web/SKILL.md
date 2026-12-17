---
name: code-style-web
description: "Apply browser TS/JS/HTML/CSS conventions, lifecycle safety and public API TSDoc/JSDoc. Use for web source edits/review; not generic Python/C++ style or UI acceptance."
---

# Web code style

Use this skill for browser-facing TypeScript, JavaScript, HTML, and CSS. Preserve an established project style when one exists; for new code, use the rules below.

## TypeScript baseline

- Prefer TypeScript for application code. Use JavaScript only when required by a tool/configuration or when the project explicitly chooses it.
- Enable and preserve strict type checking. Avoid `any`; use precise types or `unknown` plus validation at trust boundaries.
- Keep modules cohesive and dependencies explicit. Avoid global mutable state and hidden singleton coupling.
- Separate renderer/UI/framework code from domain/core logic when practical. Core logic should not depend on DOM, PixiJS, React, or another renderer unless that dependency is part of its responsibility.
- Prefer small explicit public interfaces over broad convenience objects. Public API changes are architectural changes and must follow the project contract/documentation process.
- Handle asynchronous failures explicitly. Clean up event listeners, timers, animation frames, subscriptions, and other browser resources during teardown.
- Keep browser/network/file inputs untrusted until validated.

## Required documentation

Every source module must begin with a concise module-level TSDoc/JSDoc comment describing its responsibility and important boundaries.

Every public API and every non-trivial function, class, constructor or method must have a TSDoc/JSDoc comment that explains its observable contract. Simple private helpers/getters/setters with clear names, obvious parameters and no hidden side effects are exempt from boilerplate; explain non-obvious logic even when private. Include:

- `@param` for every parameter, including units/ranges when relevant;
- `@returns` for every non-`void` return value;
- `@throws` when callers must understand an error condition;
- side effects, ownership/lifecycle, timing, coordinate system, or threading/browser assumptions when relevant.

Generated code and trivial anonymous callbacks such as `items.map(item => item.id)` are exempt. If an anonymous callback becomes non-trivial, extract it into a named documented function or document the surrounding operation clearly.

Document exported types, interfaces, enums, and configuration fields when their meaning is not self-evident. Comments should explain contract and intent, not paraphrase syntax.

Example:

```ts
/**
 * Blends a facial state toward a target pose.
 *
 * @param current - Current normalized facial channels.
 * @param target - Desired normalized facial channels.
 * @param weight - Blend weight in the inclusive range [0, 1].
 * @returns A new blended facial state; inputs are not mutated.
 */
export function blendFaceState(
    current: FaceStateData,
    target: FaceStateData,
    weight: number,
): FaceStateData {
    // ...
}
```

## Module architecture

- A module should have one clear responsibility. Avoid "god" modules/classes that own rendering, state, networking, persistence, and UI at once.
- Keep public exports deliberate; do not export internals "just in case".
- Prefer dependency injection or explicit construction for replaceable services/renderers instead of importing a global implementation deep inside core logic.
- Represent externally meaningful state with typed data structures rather than loose dictionaries.
- Keep file and symbol names descriptive and stable enough to support cross-links from architecture documentation.

## HTML and CSS

- Prefer semantic HTML and accessible controls. Associate labels with inputs and preserve keyboard operation where applicable.
- Keep styling separate from domain logic. Avoid inline style mutation for complex state when classes/variables are clearer.
- Use a consistent layout strategy and avoid unexplained pixel constants when a named CSS custom property improves intent.
- Design browser canvases and overlays for resizing explicitly; do not assume one viewport size unless the product contract says so.

## Formatting, lint, and tests

- Use the project formatter and linter; do not hand-format against configured tools.
- New behavior should have focused unit/integration tests where practical. Test public behavior and invariants, not incidental implementation details.
- Renderer code should separate deterministic state/mixing logic from visual output so core behavior can be tested without a browser canvas when practical.
- Do not weaken type checking, lint rules, or tests merely to make a change pass.
