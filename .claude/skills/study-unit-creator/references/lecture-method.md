# Design a lecture that prepares learners for practice

A chapter prepares learners for a subtopic, a slide develops one idea, and a step makes the next part of the reasoning visible. Use the assessment bank's coverage map or reconstruct it from the assigned items. Identify the knowledge learners bring, the misconceptions to address, and the action learners should be able to perform after the chapter.

## Script and translation

1. Give each chapter a clear learning goal. Begin with an accessible situation, explain the rule or mechanism, work an example, and show when the method changes. Use data or objects distinct from the assessment items. The practice task should leave the decisive step for the learner.
2. Design the completed slide, then decide when to add a line, reveal part of a drawing, or highlight something already visible. Preserve positions, scale, and the meaning of each colour across steps. For example, a force arrow and its related equation can use the same colour. Reinforce that connection with a label, sign, or explanation.
3. Coordinate the caption, narration, and diagram. Use a short caption to name the visible step. Use narration to explain its meaning or cause. Use `Alt:` to convey the essential state of the figure and what changes. Introduce unfamiliar terms before using them. Write numbers, dates, and units in the form they should be spoken when practical.
4. When translating, preserve the association with the bank, the order, IDs, and the meaning of the drawings. Translate headings, captions, narration, descriptions, and SVG labels. Check the translated labels in the player. Rebind audio when a narration line or scene state changes.

<a id="композиция-доски"></a>

### Board composition

- Give a definition, condition, or conclusion a full row when it belongs above the diagram and calculation. Pair a diagram with the explanation or equation that interprets it. Use alignment and spacing to show the relationship.
- Choose vertical placement from the completed frame. When the layout supports it, centre a compact composition between the title and step caption. Start dense content at the top. Set positions once for the slide so new writing or emphasis leaves previously visible elements in place.
- Leave more space between distinct parts of the reasoning, such as a calculation and its conclusion. Keep related lines closer. Whitespace can separate ideas, reserve space for a later step, or balance the completed frame.
- Use plain text for commentary and intermediate calculations. Use a left rule for a definition, a soft fill for a condition, and a framed fill for a condition or textual conclusion that deserves extra emphasis. Use a simple outline for a key formula or final result. Centre a standalone formula in its part of the row and vertically align it with the associated content.
- Set successive equations on separate lines beside a diagram. In LaTeX, `aligned` can line up the relation signs and `\\[0.5em]` can separate stages of a calculation. At the target width, check that the entire formula is visible without horizontal scrolling.
- Match diagram labels to the size of the surrounding text. In a mixed composition, start with `Labels: match` and check that labels fit on the target displays. An animated SVG that fills its own slide can use larger type where the composition calls for it.
- Page forwards and backwards. At the first, intermediate, and final steps, check the purpose of the open space. If a short completed composition has substantially more space below than above, reconsider the vertical placement of the whole group. A long frame in a fixed-height scene can scroll inside the stage. On laptops and tablets, check legibility and access to the controls.

## Self-check and review

- Follow the chapters in presentation order from the learner's perspective. Check the premise, reasoning, and visual evidence at each significant transition. Verify facts, numbers, and wording against suitable sources. Check whether the example prepares the learner to transfer the method.
- Compare each chapter with its subtopic and each diagram with its caption, narration, and accessible description. Flag unclear changes, jumps in placement, ambiguous captions, and clutter. When the player is available, import the Markdown and step through the slides. Inspect figure legibility and the transcript below the stage.
- If audio is supplied, listen to each entire slide. Compare where each line actually starts with the cue and the visual change, then check the transition to the next slide. Record which tracks you actually heard. In text mode, check whether the reading time is sufficient for the explanation and figure.
- In Review, record the version, criteria, chapters, and scope. For each finding, name the chapter, slide, or step ID and explain what the learner would observe and why it matters. In Improve, recheck the changed steps and any neighbours whose relationship changed.

Deliver `<bank>-<language>.md`, the check results, and the WAV files and cue manifest when requested. [Lecture format](lecture-format.md).
