# Shaping a project

When discussing a new project or major stage, briefly describe the concept in your own words. State the goal, audience, possible scope, and key constraints separately when known. Distinguish preferences, working assumptions, and accepted requirements.

Check your understanding against an ordinary scenario, a consequential failure, or an example result. Ask a relevant question to uncover hidden expectations. For example, imagine that all documented requirements are met and the result still disappoints the user. Ask what was missed.

Identify consequential decisions, their dependencies, and their effects. Determine which decisions can be made independently and which can wait. Do this in discussion without a tree as well. Explain the consequences of technical choices in the user's language.

Compare a ready-made tool, custom development, and a combination of both. Consider changing the scale, purpose, or audience if the concept is open. Keep accepted requirements in force until the owner explicitly revisits them.

For consequential architectural decisions clarify subsystem responsibilities, data ownership, interfaces, failures, and recovery. Distinguish proposed architecture from observed implementation. For an undefined project you may propose an authorized initial `base` installation and later profile selection.

After a group of related decisions, check the whole affected scenario. Look for incompatible requirements, duplicated functions, and complexity that has accumulated. When a premise changes, revisit dependent conclusions, including those in other sections. Keep history separate from current requirements.

Describe distant stages in terms of expected results. The next step should deliver a useful result or resolve a consequential uncertainty. Check whether an implementer can take it without guessing the owner's substantial preferences.

For a prototype, limit documentation to what participants need for the trial. In-depth design, profile installation, and audit require an applicable assignment.
