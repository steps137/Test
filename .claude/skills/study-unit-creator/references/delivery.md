## 8. Self-check

**Edition:** 6.9

Review the set as a subject expert, as a test designer and as a test taker.

**Subject.** Re-solve every final card. Recheck calculations by another method, substitution or a computational tool; do not round intermediate values unless the statement requires it. For qualitative claims, check assumptions, limits and counterexamples. For every option, decide whether it satisfies the original statement: exactly one does, and the error reviews contain no errors of their own.

**Sources.** Check expert, contested and changeable claims against primary sources — original papers, official documentation, normative definitions, materials by the authors of methods, university courses; check the version when the answer depends on it. Basic mathematical rules may be checked by derivation. Never invent references, quotes, data or checks. If there is no reliable basis, replace the item or drop it with a stated reason; do not fill a quota with doubtful cards.

**Methodology.** Questions are meaningful, within the level and varied; distractors are plausible. Try to guess the answer without knowing the tested principle. Hints do not reveal the answer; the linked articles and solutions transfer. Read every article independently, check sufficient explanation and every incoming card link, remove avoidable semantic duplication, and distinguish an illustration from a proof. The comparative difficulty review and mandatory range check covered the whole set (§3.5).

**Technical.** Format, field order, IDs, key and review references, skills, scores, formulas, limits, subject colours, card distribution, single card language. If a v6 parser is available, run the whole file through it; its absence is a limitation, not a passed check. Syntactic compatibility does not prove correctness.

After editing a shared article, recheck all incoming links and the relevant ideas for every linked card. After editing a card, recheck its key, options, materials and affected relative difficulty; after substantial rework, compare the anchors again.

**Independent review** follows Appendix C and is not replaced by self-checking. Never call it done without an actual result; if it did not happen, the set's status is "author self-check; no independent review".

**Pre-delivery checklist**

- [ ] The bank structure matches the customer agreement or explicit delegation; the notes record its rationale and coverage limits.
- [ ] Every card has exactly one correct option under a literal reading of the statement.
- [ ] Every distractor is a plausible error with a review; no "all/none", jokes or giveaway cues.
- [ ] The statement is self-contained and does not define the tested concept.
- [ ] Reading burden fits the audience: no avoidable repetition of the figure, unused labels, unnecessary terms or qualifications; essential conditions and accessible descriptions remain.
- [ ] The hint does not take the decisive step, the theory transfers, the solution never cites an option letter.
- [ ] Each card has sufficient ordered local article references; every article is self-contained and adequately explained, with all figures placed and checked.
- [ ] Every card has a meaningful skill; the coverage map in the notes matches the file, covers the conceptual foundation and excludes irrelevant specialised content.
- [ ] The notes identify the pilot anchors and the outcome of the final range check (§3.3 and §3.5). A full adaptive bank meets all four criteria. A partial or limited-purpose bank states its coverage and gaps.
- [ ] Figures: labels sized by the rule, descriptions do not reveal the answer, colours from the statement are `red`/`blue`.
- [ ] The whole bank is in one card language, confirmed or recorded as an assumption.
- [ ] The file passed the v6 parser, or the notes say no parser was available.
- [ ] The notes and message separate "did" from "verified".

**Limits of inference from answers.** A correct choice records that the learner selected the key among the options shown. It provides limited evidence about the assessed skill. One response cannot distinguish the intended reasoning from another valid route or a lucky guess, establish practical mastery, or pinpoint the cause of an error. Interpret an independent answer, an answer after a hint and a new item solved after instruction separately. A short test gives only an approximate picture of the learner’s knowledge.

## 9. Deliverables

1. **Bank** — a separate UTF-8 file `app/tests/<test-id>-<language>.md` in v6, with language `en`, `ua`, `ru`, or `es`. Supply importable content only, without an outer code fence, preamble, or report. Body may contain supported fenced code. Use `ua` for Ukrainian filenames and `uk` for its HTML language tag. Each logical test has a stable `test-id` and an explicitly configured base language. Supply each available version in a separate file. Missing translations are allowed. The build derives metadata and counts from validated files and embeds all configured versions into the standalone HTML. Manual import loads only the supplied file. If a file cannot be created, output the full text as one code block.
2. **Notes** — `app/tests/<test-id>.notes.md` accompanies the logical test and its available languages. Keep it beside the bank and outside the catalogue. Record the parameters and assumptions, including language choice, the agreed or delegated structure, its rationale, boundaries and approved changes. Maintain the single coverage map from §2.2. Alongside it, give the volume assumptions and revisit check (§2.3), planned and final difficulty distribution, pilot anchors, transition reasons, material score changes, borderline cases and the range-check result (§3.5). For limited work, identify gaps. Explain article design decisions, including merged, split or unused articles. List sources with the claims they support, checks with their tools and outcomes, unresolved limitations and independent review status.
3. **Short message** — subject, topic, level, language, scope; number of cards and distribution by subtopic and difficulty, missing levels and deviations from the assignment; the outcome of the range check and any partial/limited-purpose status; main limitations and independent review status; pointer to the notes.

Do not publish the set or change the app without instruction. Never claim that a card is accepted, that difficulty was measured or that the file was tested in any environment without direct evidence; state where and with what the file was actually checked.

### Translation as a separate operation

Translate a bank when the customer requests a language version. Preserve its meaning, test identity, complete item set, subtopic/card/skill/article/figure/option IDs, order, links, keys and difficulty levels. Translate the title, subtopic names, internal skill statements and learner-facing text, including options, feedback, accessible descriptions and semantic figure labels. Follow §2.1 for catalogue names and keep geometry, mathematical meaning and schema tokens intact.

Solve each translated question with its final options under §3.5 and §5. Check that the same key is uniquely justified and the wording still requires comparable reasoning. Grammatical agreement can identify the key, and two distinct source terms can become synonyms in translation. Rephrase within the original meaning and recheck. If equivalent wording remains elusive, record the affected card ID and discrepancy in the shared notes and seek agreement on an adaptation before changing the item, key or score. Keep that language version pending while the discrepancy is unresolved. Present a complete translation after the content check, structural comparison and validation of the entire file. Missing languages may remain absent. Changes to bank structure follow §2.1.

