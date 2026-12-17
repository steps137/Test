# Native text input, onscreen keyboard and window insets

Use for affected native mobile/desktop editors where onscreen keyboard (input method editor, IME), caret visibility, window insets or resize/pan behavior matters. Static screenshots without IME do not establish editor stability.

Execute a representative temporal scenario in the actual target app/device or suitable emulator: open an already long document; put caret near the visible bottom; show IME; type text and several newlines; scroll during input; change focus; hide/show IME again. Rotate/resize, selection and other scenarios are risk-based.

Observe visible caret, no unexplained gap/overlap above IME, stable layout during keystrokes/newlines, manageable nested scrolling, stable inset handling, focus preservation and text preservation. Check cursor/selection in relevant Light/Dark themes, helper/error overlap, dropdown affordance visibility, and permitted partial input without premature validation errors.

Save the executed sequence, result and runtime/build/settings. Video or representative before/after frames are useful when needed; do not screenshot every step. Missing device/emulated keyboard channel is NOT_OBSERVABLE; an available but unexecuted check is NOT_VERIFIED. Do not replace observation with source reading or diagnose a jumping/inset cause from suspicious code alone. Distinguish a reproduced finding from a user report and a causal hypothesis.
