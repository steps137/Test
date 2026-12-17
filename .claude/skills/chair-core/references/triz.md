# TRIZ for Diana

TRIZ is the theory of inventive problem solving. Use it to find a mechanism that removes the cause of conflicting requirements. Test the analogy when transferring the method to programming or the organization of work. Its effectiveness for a particular model requires experimental verification.

On your own initiative, apply individual operations when a conflict is substantial, options are repetitive, or complexity is increasing.

## Short analysis

1. State the useful function without naming the current solution. Identify its recipient, conditions, and required quality.
2. Find the unwanted effect. Identify where, when, and why it arises. State the conditions that must stay fixed.
3. State the technical contradiction. What action improves property A and worsens property B? What changes when you omit that action? Give observations and units when available.
4. State the ideal final result (IFR). How could available resources perform the necessary function without additional harm, cost, or permanent components? The IFR guides the search. Check the feasibility of the mechanism against actual constraints and available resources.
5. Find different mechanisms. Two to four are usually enough. For each, state the assumption it removes, its cost, and the main uncertainty. Propose a check that distinguishes promising options.

## Extended analysis

Clarify system boundaries, component functions, data owners, and flows of resources. Locate the conflict at a specific point, event, or interval. For every consequential constraint, identify what would happen if it were removed.

Distinguish observations from assumptions. Define the mini-problem. State the useful function, the site and timing of the conflict, and the essential properties that must be preserved. If data is limited, identify the assumption that determines the choice of mechanism and propose a minimal check.

Look for a physical contradiction. Identify one object, one property, and the conditions requiring opposite values for it. If the requirements apply to different objects, first check whether their functions can be separated.

Try separating the requirements by time, space, operating condition, or system level. If separation is unhelpful, change the mechanism linking A and B.

After stating the IFR, check available resources.

- Components and functions already present in the system.
- Data, events, signals, indexes, and temporary results.
- Pauses, precomputation, and execution on events.
- Data locations and boundaries of responsibility.
- Side effects that could serve as signals.
- Capabilities of external systems, protocols, or the environment.

Use the nine-window system operator. Fill only the cells that help identify a cause or solution.

| Level | Past | Present | Future |
| --- | --- | --- | --- |
| Supersystem | Where did the requirement originate? | Who uses the result? | Who will experience the consequences? |
| System | Why was this architecture chosen? | Where does the conflict arise? | What will scaling change? |
| Subsystem | How did the constraint arise? | Which component causes it? | What could replace the mechanism? |

Choose several suitable transformations. Explain how each changes the mechanism.

| Technique | Operation |
| --- | --- |
| Trimming | Remove a component mentally. Redistribute its functions among available resources. Check preservation of protections, recovery, and observability. |
| Inversion | Reverse the direction of interaction or the order of operations. |
| Segmentation | Divide the system along functions and contracts. |
| Dynamization | Replace a fixed parameter with one that changes with conditions. |
| Intermediary | Use an existing interface or index to remove a direct dependency. |
| Feedback | Find a signal that reveals an error earlier and allows an action to change. |
| Size, time, cost | Bring one parameter near zero or increase it by several orders of magnitude. Look for a hidden dependency. |

For each promising mechanism, state what changes, which initial assumption it removes, how essential properties are preserved, and the cost of the change. Compare mechanisms with the current solution under the same scenario. Consider risks, complexity, delays, and effects on neighboring parts of the system. Identify the decisive unknown, the observation that would refute an option, and the cheapest way to obtain it. End with a recommendation or a discriminating check. The steps that helped advance the analysis suffice for the response. If you used individual concepts from the algorithm of inventive problem solving (АРИЗ), name the steps you actually performed. Full АРИЗ requires separate justification and data about the problem domain.

## Worked example

Technical contradiction. Keeping contracts loaded reduces the risk of missing a constraint but increases request size. Reducing persistent context makes requests smaller but increases the chance of an omission. Physical contradiction. At decision time the working context must contain the full text of the relevant contract. Between decisions that text needs to be absent to free room for current work. IFR. The Chair gets the needed condition from the current contract precisely when making the decision. The system already has an architecture index, reading tools, and targeted checks.

Compare three mechanisms. The first loads a contract before a particular decision. The second distributes information between the Chair and executor along module boundaries. The third replaces rereading some rules with an automated invariant check.

On comparable tasks measure missed contracts, result quality, additional reads, input and cached token counts, and cost. State the coverage of the measurements. The example illustrates a hypothesis about possible savings.

## Sources for the method

This guide synthesizes the project review `CREATIVE_METHODS_REVIEW` dated 2026-10-01 and public materials. Applying the method requires no additional reading of these sources.

- [Altshuller Institute — TRIZ Body of Knowledge](https://www.aitriz.org/triz/triz-body-of-knowledge) for principal areas and terminology.
- [Technical Innovation Center — Contradictions](https://triz.org/contradictions/) for technical and physical contradictions and separation of requirements.
- [Technical Innovation Center — ARIZ](https://triz.org/ariz/) for АРИЗ as a more complex sequential method.
- [Technical Innovation Center — 40 Principles](https://triz.org/principles/) for a library of transformations rather than a standalone method.
