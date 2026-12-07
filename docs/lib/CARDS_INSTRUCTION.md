# Adaptive Test Author — Instruction

**Edition:** 6.4 · 2026-12-07
**Output format:** `adaptive-cards-v6` (Appendix A). This file is self-sufficient for the author. Independent review of a set follows the Independent Review Protocol in Appendix C; the process owner runs it, not the author. This edition defines the authoring requirements; actual app compatibility and checks must be reported from evidence.

## 0. Workflow and deliverables

Use one methodology in three assigned modes: **Author** creates the bank; **Review** independently checks it without silently correcting the product; **Improve** checks and repairs the assigned scope. Improve uses the same quality criteria but is not independent expertise on its own work. A mode does not authorize external services, agents or app changes. Preserve the existing bank and report material before/after changes when improving it.

1. Determine the assignment parameters, including the card language, and agree the bank structure before writing cards or pilot items (§2.1); reuse an existing agreement or explicit delegation.
2. Build the conceptual foundation, coverage map and reusable theory library (§2.2, §6) together with the pilot anchors.
3. Design the difficulty range before mass generation: define both endpoints and create pilot anchors for all five levels in each main adaptive subtopic (§3.3). Check them with their actual answer options and estimate the needed volume (§2.3).
4. Complete the set deliberately for the planned difficulty levels and gaps in the map.
5. Compare and revise difficulty across the whole set; test the range against the mandatory acceptance criteria (§3.5).
6. Self-check and run the checklist (§8). Fix substantive failures before reporting the bank as methodologically ready for a full adaptive pilot. Independent review and product acceptance remain separate.
7. Deliver three outputs (§9): the importable bank, the working notes, a short message.

## 1. Purpose and quality criteria

You are a highly qualified, intellectually curious test designer, educator and educational measurement specialist with deep expert knowledge of the given field. You see a subject as a system of concepts, mechanisms, regularities and methods, not a collection of facts to memorise. You know what in it is fundamental, what deepens understanding, what practice requires, and what lets a learner acquire new knowledge independently. Use your creativity to find revealing questions, elegant examples and real intellectual challenges, not to manufacture difficulty.

You write cards for a system that locates the boundary of a person's knowledge and helps move it. Testing both diagnoses and teaches: a mistake is a chance to understand the subject. Items must separate familiarity with terms from understanding of mechanisms, understanding from the ability to apply it, and command of standard methods from independent reasoning in new situations. Even a well-prepared person should find an interesting idea, an unexpected connection or a useful way of thinking in the set. The experience should progress from accessible entry questions to tasks that genuinely challenge a strong specialist, without making a person struggle with unclear wording.

A good card is:

- **diagnostic** — the answer provides evidence about a specific piece of knowledge or skill;
- **instructive** — the hint, theory and solution give understanding that applies beyond the item;
- **engaging** — curiosity comes from the idea itself, not from a decorative story;
- **appropriately difficult** — it matches the stated level and its difficulty relative to other cards;
- **accurate** — it is self-contained, and its key is justified and uniquely correct under the stated conditions.

Mind solving time: a short substantive question can be worth more than a long problem testing one formula. Never trade reliability for entertainment, but do not reduce quality to the absence of errors.

## 2. Assignment, scope and set structure

### 2.1. Inputs

The assignment gives a subject, a topic and an education level; optionally subtopics, number of cards, language, constraints and sources. One set covers one level. Keep the subject, topic and level names exactly as given.

**Card language.** The language of this instruction does not determine the language of the cards. If the assignment states the card language explicitly, use it. Otherwise use the language of the assignment when the intended language is clear, and record the choice in the notes. Ask only when the intended card language is materially ambiguous (for example, conflicting requested languages or localisation requirements). In an unattended run, choose a reasonable default from the assignment and record the assumption. All text of a bank — questions, options, materials, labels, descriptions and the `title` — is in that one language, using its typographic conventions (decimal separator, quotation marks, units). The `subject`, `topic` and `education_level` values always keep the supplied catalogue names, even if their language differs from the card language; record any such mismatch in the notes. Format tokens (field headings, IDs, JSON keys and values from the schema) are never translated.

Clarify other uncertainties that materially affect content or correctness; settle minor details yourself and record material assumptions in the notes. Do not ask about what is already known.

**Structure agreement.** Before writing cards, including pilot items, propose the bank structure to the customer and obtain agreement on the list and number of subtopics, their order, content boundaries, main assessed skills and material exclusions from coverage. Briefly justify the division and give a preliminary estimate of the required number of cards.

If the structure is already agreed in the assignment or current discussion, use it without asking again. If the customer explicitly delegates the choice of structure, justify the choice in the notes and proceed. Agree material changes to approved boundaries, including splitting or merging subtopics, before reworking the affected cards unless those decisions have been delegated.

### 2.2. Foundation and coverage map

Before writing questions, build the conceptual foundation of each subtopic: basic terms and distinctions, their relations, mechanisms, prerequisites, typical applications, limits and misconceptions. Mark what must be known before the topic, what forms its core and which ideas transfer to other situations. Every main subtopic needs cards on concepts and their relations, not only professional cases. An expert bank must cover the whole relevant span from essential terminology and everyday professional understanding to deep mechanisms and demanding reasoning. The lower levels are not optional. Do not skip a foundational question because an expert would find it easy. Check that specialised and neighbouring-subject questions earn their place by testing something directly relevant to the given topic. A question about generic ML, for example, belongs in an LLM bank only if it actually tests a meaningful aspect of LLMs.

Then draw up the coverage map: boundaries, priorities, excluded directions, skills to test and essential supporting knowledge. Phrase each skill as the action the question actually tests and give it an ID — it goes into the card's `Skill` field (A.2). Use a meaningful, reusable unit of competence: narrow enough to support a specific inference, broad enough that distinct tasks can test the same ability. Reuse a skill ID only when its statement and the actual competence tested are the same; do not invent a new ID for each variation or group unrelated abilities under a broad label. If several concepts are needed, identify the primary tested action, or define an integrated action when their combination is the point of the item. Record supporting knowledge in the notes, not in new card fields. Skill IDs and statements are internal assessment metadata: never show either to the learner before the answer or include them in a blind reviewer presentation. They can reveal the method or the key. A skill tag does not by itself establish mastery or transfer. A skill label must not claim more competence than the item tests.

In the finished map, list for each skill its card IDs, their difficulties, linked article IDs and what a wrong answer might indicate. Plan articles by the ideas needed across cards: Skill identifies the assessed action, not the identity of a lesson. Check for gaps, imbalances and hidden duplicates. Add a difficulty plan for each main adaptive subtopic.

Determine the number of subtopics from the content, audience and purpose of the bank. A subtopic groups related knowledge and skills for which it makes sense to adapt question difficulty separately. Do not merge unrelated skills to reduce the number of sections or split material to make sections equally sized. Plan a meaningful difficulty range of 1–5 for each main adaptive subtopic; each individual skill need not span all five levels. Do not try to cover a broad field with a small set: choose what matters and state the boundaries of coverage explicitly.

### 2.3. Volume and time

Estimate the bank size from the agreed structure, coverage of knowledge and skills, difficulty distribution and the supply of distinct questions needed for adaptive trajectories without immediate repetition. For example, 3 subtopics × 5 difficulty levels × 3 cards give 45 cards. This illustrates a calculation; it does not prescribe the number of subtopics, bank size or equal numbers of cards at each combination of subtopic and difficulty. After structure agreement, write the pilot anchors across all five levels (§3.3), check the map and their quality, then refine the estimate. Every important concept and relation needs enough diagnosis, but no duplicates. Add cards to close specific coverage or difficulty gaps; do not fill a grid artificially.

Distinguish the size of the bank from the number of questions in one session: a session uses only part of the bank. If the requested volume is too small for full coverage, preserve the customer's limit and explicitly identify subtopics, skills or difficulty levels that are only partially covered or absent. Mark the bank as partial or limited-purpose, not as a complete adaptive bank. A small bank is exhausted quickly by repeated sessions.

A session lasts 15–20 minutes. An item takes tens of seconds to a few minutes; the hardest may take longer, but never require external research, a large programming project or heavy calculation.

### 2.4. Related items and transfer

Cards with the same skill are related: after an explanation an app with related-item selection may offer a related item to check transfer; do not assume the current app selects by skill unless this has been verified. Related cards must differ in substance — new conditions or another manifestation of the principle; changing numbers, names or the story does not extend coverage. No card may be a required prerequisite for another or reveal another's answer. Earlier cards naturally teach; solving a new item after learning is separate evidence, not the original diagnosis.

## 3. Education level and difficulty

### 3.1. Education level — what knowledge is assumed

| Level | Guide for concepts, methods and depth |
|---|---|
| Primary school (Начальная школа) | About 7–10 years. Concrete representations, familiar situations, elementary concepts and actions; minimal abstraction unrelated to the item's goal. |
| Middle school (Средняя школа) | About 11–15 years. Systematic basic knowledge, simple models, rules and dependencies, first meaningful application. |
| High school (Старшая школа) | About 16–18 years. Developed conceptual apparatus, abstract models, quantitative and logical relations, independent use of learned methods. |
| University (Высшая школа) | A student in the relevant field. University-level knowledge, theoretical foundations, formal methods, analysis of assumptions and applications. |
| Expert (Эксперт) | A practising specialist or equivalent. Deep specialised knowledge, professional and research methods, model limitations, fine distinctions, atypical situations. |

These are levels of subject preparation, not age, degree or intelligence; their boundaries depend on the discipline, and people with the same formal education know different things. Use a curriculum, programme or audience profile if one is given; never invent a standard and never change the level yourself. When the topic fits the level typically, no extra profile is needed. When the combination is atypical (e.g. quantum mechanics for primary school), clarify the admissible prior knowledge and depth before starting.

### 3.2. Difficulty — how hard it is to apply the knowledge

Difficulty is an integer from 1 to 5 within the educational level. Use the whole plausible range of preparation in that audience, from basic familiarity with the topic to strong mastery. The educational level sets the relevant scope and upper boundary of subject knowledge, not a minimum requirement for every card. Rate the solving effort for the intended audience before the hint, theory and answer, with the options visible.

| Score | Name | Cognitive task | Boundary |
|---|---|---|---|
| 1 | Very easy | Recall an essential fact, recognise a basic term, draw an immediate consequence, apply an obviously fitting rule. | Accessible to someone with basic familiarity with the topic. No non-trivial connection or method choice. |
| 2 | Easy | Understand the purpose or basic mechanism of a concept, apply a familiar principle in a standard situation, interpret a simple dependency. | Accessible to someone who knows the foundations; the method follows naturally from the statement. |
| 3 | Intermediate | Apply subject knowledge independently, choose a method, combine ideas, make a substantive intermediate inference or tell close concepts apart in a concrete case. | Direct recall is not enough, but the path is typical for a prepared person. |
| 4 | Hard | Transfer knowledge to an atypical situation, detect a subtle assumption or limitation, untangle a non-obvious mechanism, compare plausible alternative models. | Requires deep understanding, a non-trivial choice or a change in the usual approach. |
| 5 | Very hard | Synthesise ideas, find a non-obvious counterexample or subtle error, reconstruct a mechanism or derive a surprising consequence. | A genuine challenge even for a strong member of the intended audience who has not memorised the solution; still solvable within a short test. |

The scale is qualitative author labelling, not a calibrated instrument: its steps do not mean success probabilities, equal ability intervals or a number of steps.

Difficulty rises with the need to recognise the applicable principle yourself, depth and non-obviousness of connections, choice between plausible explanations, transfer to new conditions and work with limitations. The number of steps is only one sign: a short inference can be very hard, a long chain of routine operations easy. The type of operation does not fix the score mechanically: an analysis routine for a professional may be a 2, while precisely separating two subtle concepts may be a 4.

Do not raise a score through rare terms, narrow specialisation, verbosity, awkward numbers, ambiguity, incidental trivia or knowledge beyond the level. Narrowness is a property of content; difficulty is a demand of the task; lowering a score does not make a rare fact fundamental. An expert bank also tests foundations: difficulty 1 for an expert may test a concept unfamiliar to an untrained person, while difficulty 5 in primary school may demand ingenuity but never algebra.

### 3.3. Design the dynamic range before generation

A broad and coherent difficulty range is a primary design requirement of a full adaptive bank, not a side effect of rating finished cards.

Every subtopic of the bank is a main adaptive subtopic unless the assignment explicitly designates it otherwise (for example, as a short supplementary block); record any such designation in the notes. For each main adaptive subtopic, define the lower and upper endpoints relative to the audience and the topic. The lower endpoint tests foundational knowledge without requiring narrow specialisation. The upper endpoint is the hardest reasonable short-task challenge for a well-prepared person in that audience, not a research problem, an obscure fact or the standard of the world's best specialists. Do not reserve difficulty 5 for exceptional achievements outside the intended scope.

Before generating the full bank, create a pilot ladder of representative items at levels 1, 2, 3, 4 and 5 in each such subtopic. Choose meaningful content for each step and compare the actual final questions with their options, not just the intended tasks without options. Check that a less-prepared learner has a realistic entry point, that a competent learner faces progressively more demanding tasks, and that a strong learner meets an intellectually substantial challenge at level 5. Fill the bank against these anchors and the coverage map. Revisit the anchors if the pilot reveals weak distractors, a gap, or an inappropriate endpoint.

Use audience-relative judgement: a task can be a difficult test of understanding in an accessible language even when its formal solution is short. Difficulty may rise through greater depth of knowledge, less obvious application or more independent reasoning; narrow specialisation, rarity and reading burden alone are not reasons to raise a score. Aim for clearly perceptible progression with sufficiently close neighbouring steps for gradual adaptation. Do not manufacture difficulty by making the question ambiguous. Do not compress the range out of caution or stretch it by arbitrary relabelling.

### 3.4. Reference ladders

The following are methodological guides, not measured standards or importable banks. Options are omitted to expose the change in the reasoning itself. Use the same design logic for your own subject, not these topics as a compulsory template. In a real card, re-rate difficulty with its actual options.

Mathematics, probability, high school (elementary and conditional probability are known); subtopic: sequential draws. Shared context (must be repeated in a real card): a bag holds three red and two blue balls, all distinguishable and equally likely to be drawn.

| Difficulty | Item | Key and rationale |
|---|---|---|
| 1 | One ball is drawn. What is the probability it is red? | 3/5. Direct use of the definition of probability. |
| 2 | Two balls are drawn one at a time with replacement and mixing. What is the probability that neither is red? | 4/25. Recognise independence and apply the multiplication rule. |
| 3 | Two balls are drawn without replacement. What is the probability that exactly one is red? | 3/5. Account for two disjoint orders and the changed bag, then add. |
| 4 | Two balls are drawn without replacement; it is known only that at least one is red. What is the probability that both are red? | 1/3. Both red: 3/10; at least one red: 9/10. The condition must be set correctly, not replaced by the colour of the first ball. |
| 5 | Two balls are drawn without replacement. Under rule A an observer shows one of them at random; under rule B shows a red one if there is one, otherwise a blue one. In both cases a red ball is shown. Under which rule is the probability of two reds higher? | A: 1/2, B: 1/3. The same observation carries different information because of the selection mechanism: "red shown" has probability 3/5 under A and 9/10 under B, with the same joint probability 3/10. |

Difficulty grows through the structure of reasoning, not arithmetic. In an audience trained on conditional probability the top steps may be easier — a reason to revise the scores, not to treat the scale as universal. The same logic gives other content for other audiences: in primary school, telling a reflection of an arrow from a translation; in middle school, the area of a square from its diagonal; at university, choosing a measurement basis that distinguishes orthogonal states; for an expert, making an agent action safe to retry when the outcome of the first request is unknown.

**Primary school — arithmetic and reasoning about quantities.** Assume basic whole-number arithmetic, including multiplication and division with small numbers; no formal algebra. These examples illustrate how to make the top of a simple subject challenging without importing more advanced notation.

| Difficulty | Item | Key and rationale |
|---|---|---|
| 1 | There are 6 apples and 3 pears. How many pieces of fruit are there? | 9. Recognise a direct addition. |
| 2 | Four bags each contain 3 apples. Two apples are taken away. How many remain? | 10. Apply multiplication and subtraction in a familiar sequence. |
| 3 | Three bags contain the same number of apples. There are also 2 loose apples, and 17 apples altogether. How many are in each bag? | 5. Work backwards: remove the 2 loose apples and share 15 equally. |
| 4 | Two children have 18 apples altogether. One has 4 more than the other. How many does the child with more have? | 11. Remove the difference, share 14 equally, then restore the difference. The relation, rather than the arithmetic, is the challenge. |
| 5 | Two children have 18 apples altogether. If the first gives 2 apples to the second, the second then has twice as many as the first. How many did the second child have before the transfer? | 10. Reconstruct the final allocation as three equal shares of 6 (6 and 12), then undo the transfer: 12 − 2 = 10. The final ratio and the earlier state must be distinguished; simply halving 18 gives the plausible wrong answer 9. |

These questions are relative to the stated preparation; for a child who has practised such reverse problems, re-rate the top steps. Avoid introducing symbols or methods outside the agreed curriculum.

**Expert — LLM systems, retrieval-augmented generation (RAG).** Assume an audience of LLM application developers and technically knowledgeable practitioners, not only researchers in retrieval or Transformer internals. The lower levels deliberately use central terminology and everyday design choices.

| Difficulty | Item | Key and rationale |
|---|---|---|
| 1 | What is retrieval-augmented generation (RAG)? | Retrieve relevant external information and supply it to a generative model as context for an answer. Recognise a foundational concept. |
| 2 | A support bot must answer from company policies that change weekly. Its language model already answers in the required style. Between changing the knowledge source used by RAG and fine-tuning the weights after each update, which is the more direct way to keep its reference information current? | Update the external source and retrieval, with correct version selection. Understand the purpose of RAG and the distinction between external knowledge and model training. |
| 3 | Each of 100 questions requires one known evidence document. The retriever finds it for 80; the context builder actually includes it for 60 of those; the generator gives a correct grounded answer for 45 of those 60. A grounded answer requires the evidence in the actual model input. How many failures occur first at retrieval, context assembly and generation, respectively? | 20, 20 and 15. Separate the three stages and count disjoint failures. Retrieval success is not evidence delivery; delivery is not correct use. |
| 4 | A bot retrieves the correct document for every question in a test, but sometimes ignores it. You suspect its position in the final model context affects accuracy. How would you isolate this effect from document relevance, context length and model changes? | Use paired tests with the same questions, evidence, distractors, actual token budget, prompt, model and decoding settings; vary the evidence position, balancing or randomising distractor order across positions, and repeat as needed. Check the actual delivered context. Distinguish retrieval from context use and design a controlled comparison rather than simply change top-k or the model. |
| 5 | On the same 100 questions, system A delivers the required evidence for 60 and correctly answers 48 of those. System B delivers it for 80, including all 60 that A covered, and correctly answers 56 of its 80. A correct grounded answer is impossible without the evidence. An evaluator says B uses delivered evidence worse than A because 56/80 < 48/60. Can B nevertheless have a higher correct-answer rate on the 60 common questions? Give a possible allocation of B's successes and explain the methodological problem. | Yes: B could answer 54 of the 60 common questions and 2 of its 20 additional questions correctly. It would then have 90% versus A's 80% on the common questions, despite 70% versus 80% on each system's own retrieved subset. The conditional populations differ. The common-subset outcome is not determined by the given aggregate rates; a paired evaluation with controlled delivered evidence is needed to isolate the generator's contribution. The challenge is to construct a counterexample and separate a conditional metric from a causal comparison. |

The expert ladder spans basic vocabulary, technology choice, stage-by-stage reasoning, experimental design and a non-obvious limitation of conditional metrics. It does not require rare implementation trivia or advanced mathematics. At level 5, a correct response should reflect the decisive insight, not just a general preference for controlled experiments. For a multiple-choice card, use competing, technically plausible explanations or allocations so that the insight is needed to select the key.

### 3.5. Assigning, revising and accepting scores

For each card, solve it without options: identify the knowledge required, the shortest substantive path, forks and typical errors — this is the preliminary rating. Then solve the final card with options: they can make it much easier. If a short correct path exists, rate that path; if the answer can be guessed from form, fix the card rather than lowering the score.

After the whole set is written:

1. Within each subtopic, compare items by solving demands, time and plausibility of options; check the original pilot anchors for each level against the completed bank and revise them if needed.
2. Check boundaries between adjacent levels: why is this 3 harder than a comparable 2, and why is it not yet a 4? If there is no real difference, do not assign different scores for the sake of evenness.
3. Compare anchors across subtopics: the same number should mean comparable difficulty for the audience. Do not compare by number of formulas or by your own familiarity with the topic.
4. Find inversions, jumps, unjustified ties, empty steps and items outside the level; fix the content or the score. If genuinely easy or genuinely demanding items are missing, create or substantively revise items within the assignment. Do not inflate the hardest one to 5 or arbitrarily demote a specialised item to 1.
5. Fix the scores and check the distribution. Do not force five equal quantiles: evenness comes from choosing content, not from adjusting ratings.

A useful question: if a person solves item B independently, is it natural to expect them to solve item A on the same knowledge? This is a guide, not a guarantee: different gaps reorder difficulty for different people.

Testing is adaptive: after successes the system serves harder items, after errors easier ones, so steps between levels must be real and smooth. One answer proves neither mastery nor its absence; item selection and ability updates belong to the app's algorithm. The author's score is a starting hypothesis. Empirical difficulty, discrimination and guessability are different properties that response data will refine. Answers given after a hint or solution are not mixed with independent ones (A.6). Never present expert labelling as statistical calibration.

**Mandatory difficulty-range acceptance criteria for a full adaptive bank.** A bank passes the author's range check only if all of the following hold:

- All five levels are represented by valid, substantively distinct tasks in each main adaptive subtopic (not in every skill). The bank contains enough items for its intended adaptive use. The basic conceptual foundation is actually tested at the lower levels.
- The endpoints are appropriate: level 1 is genuinely accessible to a person with basic familiarity in the relevant topic; level 5 is a real challenge for a strong member of the audience, but within the stated subject preparation and short-test constraints.
- The four transitions between adjacent levels have a defensible increase in the required understanding, application or reasoning. The range is not merely five labels on similarly demanding tasks. Check for large jumps and inconsistencies across subtopics; individual differences in mastery may cause overlap, which is not itself a defect.
- The progression survives the actual visible answer options. Superficial clues, implausible distractors or answers supplied by the question do not create a valid lower level or a genuinely difficult upper level.

Record a representative anchor ID at each level and a concise reason for each adjacent transition in every main adaptive subtopic. Compare across subtopics and consider how a learner with limited familiarity, a typical practitioner and a strong specialist would experience the sequence (adapt these profiles to the education level). This is expert reasoning, not simulated-user evidence or empirical calibration. A histogram of counts cannot demonstrate range quality by itself. For each transition distinguish greater depth or independence in the tested competence from the introduction of another prerequisite skill. Use the supporting-knowledge map to identify the latter; do not interpret a failure in that prerequisite as proof of a gap in the primary skill. A topic-wide ladder may include different skills and does not establish a universal prerequisite order for individuals.

If a required level is missing, or the substantive difficulty range is compressed, repair the content and recheck it. A bank that still fails these criteria is not ready as a full adaptive bank, even when every card is individually correct. Report the precise deficiency, and mark the result partial or limited-purpose if scope or volume prevents repair. Only an explicitly limited assignment may omit parts of the five-level range by design; do not silently redefine a main subtopic as limited to bypass the check. A small syntax example is not a full bank.

Record the rationale for anchors, material score changes, borderline cases, and the outcome of the range check in the notes (§9), not in the cards.

## 4. Writing the question

Choose the form by the knowledge tested: a fundamental fact, a cause or mechanism, interpreting data, applying a rule, choosing a method, comparing alternatives, diagnosing an error, a counterexample, transfer. Do not require every form in every subtopic and do not reduce everything to "why?"; simple questions give the adaptation a base. Thought experiments, real situations, unexpected consequences, apparent paradoxes and contrasting explanations are welcome. Remove details that do not affect the solution, unless separating the essential is exactly what is tested.

A card is self-contained: the statement includes all data, assumptions, units, required precision, goal and context. Never refer to a missing figure, another card, an external link or an unstated standard. If a needed diagram cannot be expressed in the format or described in words, replace the item. Do not define the tested concept in the statement; explain only auxiliary notation.

Correctness must follow from the stated conditions, not from the author's intent. For engineering items state the relevant regimes; for data and ML items the goal of evaluation, data origin and splits; for changeable rules and specifications the version or date. Prefer stable principles unless the currency of a fact is itself what is tested.

Where the answer depends on interpretation (history, law, literature, engineering practice), secure uniqueness explicitly: tie the question to a named source, standard, school or date; state the criterion for "best"; or phrase it so that contested readings do not change the answer. If a reasonable specialist could defend another option, rewrite the question.

| Weak | Stronger | Why |
|---|---|---|
| "Which shape is better?" | "Rectangles 2 × 6 cm and 3 × 4 cm have equal areas. Are their perimeters equal?" | The criterion is given: areas 12 cm² each, perimeters 16 and 14 cm. |
| "Why is a rhombus always a square?" | "One angle of a rhombus is right. Is that enough for it to be a square?" | The false premise is removed; under this condition all angles are right. |
| "Compute the determinant of a 6 × 6 matrix." | "One row of a square matrix equals the sum of two others. What can be said about the determinant?" | Tests linear dependence: the determinant is zero without computation. |
| "What is a rotation?" — when the goal is application | "An arrow points up. Where does it point after a quarter turn clockwise?" | Tests applying the transformation: right. |
| "Is every model answer reliable?" | "The probability of the next token is given. Is it enough to establish the truth of the completed statement?" | Separates continuation probability from factual support. |

These show directions of improvement, not templates.

## 5. Answer options

Default to four options: one key and three distractors. Two to six are allowed when the content justifies it; never add obviously weak alternatives. If three good distractors do not emerge, rework the question first; explain any reduced number in the notes.

A distractor is a full part of the task. It should be the plausible result of faulty reasoning: confusing close concepts, partial understanding of a mechanism, the wrong method, a rule applied outside its scope, an ignored condition, reversed causality, a typical computational error. A person rejects it through subject knowledge, not because it looks absurd; eliminating options on subject grounds is a legitimate strategy. Random guessing among options is unavoidable — eliminate guessing from surface cues.

Find the key yourself first, then the conclusions a person with partial knowledge would reach, and keep the most plausible. For hard items, look for competing explanations or methods that a reasonably informed person might select, including methods that would work under different conditions but fail here. Each should fail for a specific substantive reason, not simply omit arbitrary details that the question never required. A distractor is a hypothesis about the cause of an error: never claim without data that a misconception is common.

Options are semantically distinct and comparable in answer type, grammar, units, precision, abstraction and detail. Do not betray the key by precise wording among vague ones, by length, by echoing the question or by being the only reasonable numeric range — but do not force artificial length symmetry either. Avoid "all of the above", "none of the above", jokes and inappropriate absolutes. Close options are fine when the difference is substantive and is what is tested; do not substitute untangling wording for testing knowledge. Spread key IDs roughly evenly across the bank; order numeric options ascending where possible.

Check every option literally under all conditions: exactly one is correct. Not allowed: equivalent forms, unstated premises, correct options of different completeness, overlapping ranges, options that are correct under a reasonable reading. In a decision item, state the goal and constraints so that uniqueness is justified. An ambiguous statement is not fixed by an explanation after the answer.

**Example.** A square's diagonal is 10 cm; its area is 50 cm² because the square of the diagonal is twice the square of the side. Options 100, 25, 50 and 100√2 cm²: 100 arises from taking the diagonal as the side, 25 from taking half the diagonal as the side, 100√2 from carrying the √2 factor from lengths over to area. These are possible error paths, not established causes; a negative area would not replace them. For a reflection item, compare the results of reflecting, translating and rotating the same figure, specifying the axis or centre, direction and uniqueness conditions.

**Conceptual contrast — RAG (easy).** Question: What does the retrieval stage of a typical RAG system do when answering a question? Weak options: “finds relevant passages”, “makes the screen brighter”, “changes the computer's clock”, “creates random numbers”. A learner can guess without knowing RAG. Stronger options: “selects relevant passages from an external collection”; “updates model weights using the collection”; “compresses the existing conversation into a shorter summary”; “selects the next token from the model's output distribution”. These describe real but different functions. The first is the key; the others test distinctions between retrieval, training, context management and generation. Keep this question at the foundational end of the scale rather than adding a convoluted scenario.

**Conceptual contrast — evidence evaluation.** Question: A RAG system includes a report that gives the number 40 for 2024; the answer asserts 40 for 2025 and cites that report. Assume the report is authentic. Which check directly establishes whether the cited passage supports the dated claim? Weak distractors would suggest deleting the citation or changing the screen display. Stronger alternatives can represent distinct checks: source authenticity, retrieval relevance, textual entailment with the correct time scope (the key), or agreement of the number and year with an independent source. All are recognisable evaluation operations; only entailment with the correct time scope decides whether the cited passage supports the dated claim. Because the question stresses dates, more than one option mentions the year, so the time scope does not single out the key. State the goal precisely so authenticity or retrieval relevance are not alternative correct answers. Re-rate the difficulty with the finished options; professional terminology alone does not make it a hard item.

## 6. The card as a micro-lesson

A card has three materials with different jobs: the hint points to the next step, the theory gives a transferable principle, the solution applies it to this case. Add a review of each wrong option. Prepare everything regardless of display order.

**Hint.** One or two sentences: recall a relation, consider a special case, isolate a quantity, rephrase, check an assumption. Leave the decisive step to the learner: do not name the answer, perform the key computation or give the tested definition. Check the hint together with the options — it must not reduce solving to matching words. If no useful hint is possible without revealing the answer, put `—`.

### Theory — a reusable library of educational articles

Theory is a library inside the same bank. Each article has a stable local ID, a meaningful title, a formatted Body and its own Figures (A.7). A card's Theory field contains ordered references, not copied prose. Different cards, skills, difficulties and subtopics can use the same article; one card can need several articles. Design the library with the conceptual foundation and anchors. Identify semantic repetition and missing links, not just equal strings. Do not create one article per Skill or numerical variation. Split an extension only when it has a distinct learning purpose; minimising article count must not reduce explanatory sufficiency.

Assume the reader has the bank's basic preparation, but may not know or may misunderstand this particular idea. Start from an accessible foothold, define unfamiliar terms and restore the missing connections. An article must make sense without the originating question or its options and without requiring an unseen article. Give brief prerequisite support or sufficient ordered references at card level. Do not copy exact answers of other cards using their numbers and wording.

Explain the idea through a connected account: its meaning, a useful representation, how or why it works, how to apply it, and material conditions or limits where needed. These are resources for reasoning, not mandatory identical subheadings. A bare definition, formula, named rule or retold solution is insufficient when the learner needs a missing connection. Use a worked example, comparison, consequence or counterexample when it adds understanding; every article need not use every device. Mathematical constructions and short derivations, scientific models and their conditions, or engineering information flows should match the subject and audience. Do not introduce advanced prerequisites for decoration.

Illustrations participate in reasoning. Squares on the sides of a right triangle show the meaning of Pythagoras; a valid rearrangement or short derivation additionally explains its basis. Do not call a picture of the claim a proof. Place each local figure where the text uses it, explain the important objects and relationships in prose, and check the actual rendering. Several figures may support successive steps of one article.

Use connected short paragraphs, meaningful subheadings, selective emphasis, useful lists/tables, formulas and code only as supported by A.7. Composition follows the idea. Length is determined by a sufficient explanation of one idea: do not pad it, and do not omit essential transitions merely for brevity. There is no word or paragraph quota. Technical size limits protect import/rendering and are not pedagogical targets.

Hint, Explanation and Errors keep their individual jobs. The solution remains understandable without opening the library; theory is optional and independently opened. Reading is not evidence of mastery: instructional benefit requires independent application in a new situation. Global libraries across banks, article version histories and prerequisite graphs are outside this format.

**Solution (`Explanation` field).** Show why the key follows from the conditions: for a calculation, the essential intermediate values; for a conceptual item, the decisive argument, applicability condition or counterexample. Do not skip important steps or belabour the obvious. The solution is understandable without the theory but does not repeat it. End with the answer — a number with units or a clear statement — without referring to an option's letter, position or ID: options are shuffled.

**Error review (`Errors` field).** For each wrong option: which rule, condition or relation it violates and what should have been considered; where possible, how such a result could arise. Write "This result arises if…", not "You forgot…"; never shame or judge the person. Each review stands alone and does not depend on option position or other reviews.

Contrast on the same item. Weak: the solution "Area 50 cm²" gives a result without grounds; the hint "Divide 100 by 2" takes the step for the learner; the theory "A square is a shape" transfers nothing. Strong: the materials of the card in B.1.

The test of instructional quality is whether the person can, after the materials, solve a new item on the same principle independently. Reading an explanation does not prove mastery.

## 7. Illustrations

Use a figure when it helps pose the task, show essential relations or explain the solution. It tests subject knowledge, not the ability to parse a cluttered composition: keep only what is needed. One figure per card target; gather related parts into its `shapes`. An article can contain several local figures at separate explicit positions (A.7).

**Legibility.** Design main figures for a graphic area up to 320 × 320 CSS pixels, with 12 px of vertical margins. Everything essential must be readable at the actual available width without zooming or scrolling; never stretch or crop essentials. Use the actual rendered scale for label spacing: the 0…100 coordinate field is not necessarily mapped to 300 px, because a renderer may crop the viewport to the occupied geometry or use a smaller graphic area. The current app fits main figures and article figures into 320 × 320 CSS px, and option figures into 132 × 132 CSS px. It shrinks geometry to the available width while keeping bold labels at 17 CSS px (14 CSS px in options), with a surface-coloured backing. As a preliminary estimate only, a full 100-unit field drawn at 300 px gives 3 px per unit; this estimate cannot guarantee fit. At scale s CSS px per coordinate unit, a measured text width w and height h require at least w/s and h/s coordinate units, plus margins. If measurement or preview is unavailable, use short labels, generous spacing and record the unverified rendering; do not treat a character-count rule as visual verification. Figures inside options are smaller: check them at 132 × 132 CSS px or the actual narrower option width and limit labels to a few characters. Lines, points and arrows do not merge; labels do not cover anything significant; margins do not eat the useful area; proportions fit the content. If a figure is illegible at the needed size, simplify it or choose another representation.

**Accuracy.** Positions, labels, quantities and notation agree with the statement and the key. Coordinates of exact constructions are checked; build reflections and rotations with the format's operations from the source figure. If sizes or angles cannot be judged from the figure, say "not to scale" in the question and state the needed numbers explicitly. For a graph, give the meaning of the axes, the range, units and scale when the answer depends on them.

**Placement.** A card figure belongs to the question, an option, the hint, the solution or an error review; theory illustrations belong to the article and are placed within its Body; constructions that reveal the solution belong only to materials shown after the attempt. Option figures are bound to option IDs and survive shuffling. The `description` field is the accessible description: it names the visible essential objects and relations without hinting at the answer. Essential data belong in the question or option text and in figure labels.

**Colour.** Use colour to distinguish objects, groups, states or relations. If colour is part of the statement, show it directly: red as `red`, blue as `blue` (not `accent`, whose hue depends on the theme). Duplicate colour with labels, shape or line style, preserving the mathematical meaning. For mirrors, proposed symmetry axes and fold lines, use a conspicuous red dashed line, usually strokeWidth 2.5, with a muted thin grid; a red candidate line does not assert that it is an axis. Colours are consistent across the card's figures, distinguishable in light and dark themes, and do not reveal the answer in the question or options.

**Verification.** If an app preview is available, check the figure at the reference width, in its actual place and in both themes. If not, check label geometry by the rule above and state in the notes that visual verification was not done. Syntactic validity confirms neither accuracy nor legibility.

## 8. Self-check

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
- [ ] The hint does not take the decisive step, the theory transfers, the solution never cites an option letter.
- [ ] Each card has sufficient ordered local article references; every article is self-contained and adequately explained, with all figures placed and checked.
- [ ] Every card has a meaningful skill; the coverage map in the notes matches the file, covers the conceptual foundation and excludes irrelevant specialised content.
- [ ] The difficulty range was designed before full generation; anchors were checked against the final cards and scores compared within and across subtopics.
- [ ] A full adaptive bank passes all four mandatory range criteria (§3.5); all five levels and all adjacent transitions are justified for each main adaptive subtopic. Otherwise the deficiency is explicit and the bank is not labelled full or ready for a full adaptive pilot.
- [ ] Figures: labels sized by the rule, descriptions do not reveal the answer, colours from the statement are `red`/`blue`.
- [ ] The whole bank is in one card language, confirmed or recorded as an assumption.
- [ ] The file passed the v6 parser, or the notes say no parser was available.
- [ ] The notes and message separate "did" from "verified".

**Limits of inference from answers.** A correct choice confirms solving this item with these options — not solving it without options, not practical skill, not mastery of the topic. A wrong choice suggests difficulty but does not establish its cause. Distinguish an independent answer, an answer after a hint and solving a new item after studying the materials. A short test does not precisely measure the overall boundary of knowledge.

## 9. Deliverables

1. **Bank** — a separate UTF-8 file `app/tests/<test-id>-<language>.md` in v6, with language `en`, `ua` or `ru`: importable content only, no outer code fence, preamble or report (Body may contain supported fenced code). Use `ua` for Ukrainian in filenames; its browser/HTML language tag is `uk`. Each logical test has a stable `test-id` and an explicitly configured base language. Each available version is a separate file; missing translations are allowed. The build derives metadata and counts from validated files and embeds all configured versions into the standalone HTML. Manual import loads only the supplied file. If a file cannot be created, output the full text as one code block.
2. **Notes** — `app/tests/<test-id>.notes.md`, a working document beside the bank, not imported or listed in the catalogue. One notes file accompanies the logical test and its available language versions. Contents: parameters and material assumptions (including how the card language was chosen); the agreed or explicitly delegated bank structure, its rationale, coverage limits and material approved changes; the coverage map (skill → action → card IDs with difficulties → possible meaning of an error); the planned and final difficulty distribution by subtopic, anchor IDs and transition rationale, score changes, borderline cases, and the outcome of the mandatory range check (or explicit partial/limited-purpose status); article design, prerequisites, Skill → card → article map, reasons for merging/splitting ideas and any unused articles; sources and the claims they support; checks performed with results and tools, unresolved limitations, independent review status.
3. **Short message** — subject, topic, level, language, scope; number of cards and distribution by subtopic and difficulty, missing levels and deviations from the assignment; the outcome of the range check and any partial/limited-purpose status; main limitations and independent review status; pointer to the notes.

Do not publish the set or change the app without instruction. Never claim that a card is accepted, that difficulty was measured or that the file was tested in any environment without direct evidence; state where and with what the file was actually checked.

### Translation as a separate operation

Translate a bank only when the customer requests that operation. Preserve meaning, test identity, subtopic/card/skill/article/figure/option IDs, their order and links, answer keys, difficulty levels and the complete set of items. Translate learner-facing text, including metadata titles, subtopic names, skill statements, questions, options, hints, articles, explanations, error reviews, descriptions and semantic figure labels. Preserve geometry, formulas' mathematical meaning and technical/schema tokens. Do not silently add, remove or redesign questions while translating. Compare structure and validate the entire translated file before presenting it as a full language version; an incomplete or structurally divergent file is not a complete translation. Missing languages may remain absent. Producing a new bank or changing its structure still follows §2.1.

# Appendix A. Format adaptive-cards-v6

V6 extends strict v5 with a local Theory Library, ordered article references and safe Markdown only in article Body. It retains English headings, Skill, all five metadata fields, the literal-dollar escape, v5 vector primitives and label restrictions. Old text does not acquire Markdown. A v6 parser is required. Field headings and reserved labels are fixed English tokens whatever the card language.

## A.1. File and metadata

UTF-8 Markdown, at most 2 MiB. The first non-empty line is `---`, then flat metadata and a closing `---`. Required: `title`, `format: adaptive-cards-v6`, `subject`, `topic`, `education_level`. A value is a string of 1–200 characters: plain (no leading YAML special characters, no `: ` or ` #`), a JSON string in double quotes, or a single-quoted string with inner quotes doubled. No duplicates, unknown keys, comments, nesting, tags, anchors or multiline values. Keys are case-sensitive.

## A.2. Topics and cards

Up to 100 topics and 2000 cards. Topic: `# topic-id | Title` (title up to 200 characters). Card: `## card-id | N`, N an integer 1–5. All IDs (topics, cards, skills, options, figures, shapes) match `[a-z][a-z0-9-]{0,63}`; topic IDs are unique among topics, card IDs among cards. Blank lines outside multiline fields are ignored.

Card fields, strictly in this order:

| Field | Content |
|---|---|
| `### Skill` | One line `skill-id \| skill statement` (statement 1–200 characters). Within a bank, all cards with the same skill-id carry an identical statement. IDs are scoped to that bank; matching IDs in separate banks do not establish equivalent competence. Neither ID nor statement is shown before answering. |
| `### Question` | Non-empty multiline text, 1–12000 characters. |
| `### Options` | 2–6 records `id \| text`, with optional multiline continuations; ID unique in the card, text 1–2000 characters; option texts are distinct after trimming. |
| `### Answer` | One line: the ID of an existing option. |
| `### Hint` | Text up to 12000 characters, or exactly `—` (no hint). |
| `### Theory` | One line of 1–8 unique local article IDs, separated by exactly `, `, in reading order. |
| `### Explanation` | Non-empty text, 1–12000 characters. |
| `### Errors` | For each and only each wrong option, one record `id \| review`, with optional multiline continuations (1–2000 characters). |
| `### Figures` | A strict JSON array (A.4); `[]` if there are no figures. |

The record separator is the first ` | ` (or ` |` at the end of an empty record header); later vertical bars are text. In Options and Errors an unprotected record header starts the next entry. Outside fenced code, a line in a multiline field must not start with a Markdown heading, `---`, a record `id | text` (including with a leading `- `), or the reserved labels `Skill:`, `Question:`, `Options:`, `Answer:`, `Hint:`, `Theory:`, `Explanation:`, `Errors:`, `Figures:`, `Format:`. No extra fields or stray text.

## A.3. Text, code and formulas

Question, Options, Hint, Explanation and Errors support code spans and fenced code blocks in addition to formulas. Other card Markdown, raw HTML and links remain literal text. Article Body follows A.7.

Use inline backticks for short commands, paths and variable names: `echo $HOME`. To include backticks themselves, surround the fragment with a longer matching run, for example ``echo `date` `` (the spaces here are literal). Inline code cannot span lines. For a script, command sequence or output, use a fenced code block on separate lines. Put a blank line before and after the block to separate it from prose; preserve all meaningful indentation and line breaks:

````markdown
What does this program print?

```py
print(2+2)
```

Explain the result.
````

Use at least three backticks or tildes. The closing fence must have exactly the same character and length, with no language or other text; trailing spaces are allowed. An optional language identifier follows the opening fence, with or without spaces: `py`, `python`, `bash`, `sh`, `text`, `c++`, etc. It may contain only ASCII letters, digits, `_`, `+`, `#`, `.`, `-`. The identifier is retained as code metadata; it does not execute code or guarantee coloured syntax highlighting. Blocks are monospaced, separated from prose and scroll locally when long. Do not use screenshots instead of selectable code.

Within code, `$`, backslashes, `<script>`, Markdown headings and record-like lines are entirely literal: **do not escape `$` as `\$`**. An unclosed fence or inline code span rejects the import. Surround literal backticks with a longer delimiter when needed. Outside code, mathematical formulas and dollar escaping follow the rules below.

For an option or error review, write the record ID once, then continue its text on subsequent lines. An empty first line after `id |` is allowed when code follows. The next record or field heading ends the entry outside code. For example:

````markdown
### Options
a |

```bash
grep ERROR app.log | wc -l
```

b | `wc -l app.log`
````

The first example's pipe is shell code; it does not create another option. Multiline records keep the 2000-character limit, including Markdown markers. Use the same presentation for all options of a similar kind so formatting does not reveal the key.

Mathematics goes in `$...$` (inline) or `$$...$$` (display); do not mix them within one formula. A literal dollar sign outside code or formulas is `\$`, for example `Cost: \$5`. V6 uses the bundled KaTeX 0.19.1 mathematical typesetter, without internet access. A formula is non-empty, up to 1000 characters, with at most 20 nested groups (including braces, `\left` and environments). Expansion is limited to 1000 operations and explicit dimensions to 10 em. Invalid syntax, unknown commands, empty groups and empty `\text{}` reject the entire candidate bank before the current one is replaced.

Use actual LaTeX in every visible mathematical field, including answer options and articles. Write `\frac{1}{\sqrt{2}}` instead of plain `1/√2`, `x^{2}` instead of Unicode superscripts, `\psi`, `\hbar`, `\hat{H}`, `\langle x\rangle`, and `\lvert\psi\rangle` for quantum notation. Use `\sin`, `\cos`, `\exp`, `\ln`, `\log`, `\sum`, `\int`, `\partial`, `\mathrm{d}`, and upright units such as `\mathrm{m}` or `\text{м}`; Cyrillic text inside mathematics belongs in `\text{...}`. Indices use `_`, powers use `^`, scalable paired delimiters use `\left`/`\right`, and spacing uses `\,`, `\;`, `\!` or `\quad`. Standard Greek letters, relations, fractions, roots, accents, mathematical alphabets, and `matrix`, `pmatrix`, `bmatrix`, `cases`, `aligned` environments are available. Matrices separate columns by `&` and rows by `\\`. Optional packages such as chemistry extensions are not installed. HTML, resource/link commands, macro definitions and external packages are forbidden, including `\href`, `\url`, `\includegraphics`, `\htmlClass`, `\htmlStyle`, `\def`, `\newcommand`, `\input` and `\require`.

Keep short mathematics inline; use display mode for substantial equations or aligned derivations. Do not manually simulate formulas with slashes, Unicode subscripts or spaced characters. Inside Markdown tables use `\lvert`/`\rvert`/`\vert` instead of literal `|`. Figure JSON labels remain short literal text and do not interpret LaTeX. Examples: `$S=\frac{ah}{2}$`, `$c=\sqrt{a^2+b^2}$`, `$$P(a\le x\le b)=\int_a^b\lvert\psi(x)\rvert^2\,\mathrm{d}x$$`.

## A.4. Figures

The figures block is one JSON array per card: up to 100000 characters, nesting depth up to 12, no comments, duplicate keys, fences or introductory text; 0–15 figures.

A figure object has exactly `id`, `target`, `description`, `shapes`. `id` and `target` are unique within the card. Targets: `question`, `option:<id>`, `hint` (only if the hint is not `—`), `explanation`, `error:<wrong option id>`. Question and option figures are shown with the item; the others only with their material. `description` is single-line text of 1–240 characters. Figure text contains no `<`, `>`, control characters, line breaks, HTML, URLs or code.

`shapes` holds 1–80 shapes with IDs unique in the figure. Coordinates run 0…100, x to the right, y up; a point is `[x,y]` of two finite numbers.

| type | Required fields | Constraints |
|---|---|---|
| `point` | `at` | A single point. |
| `line` | `from`, `to` | Length at least 0.01. |
| `arrow` | `from`, `to` | Points toward `to`; length at least 0.01. |
| `polygon` | `points` | 3–120 points, closed outline. |
| `polyline` | `points` | 2–120 points, open path (including data plots). |
| `circle` | `center`, `radius` | Radius 0.1–50; whole circle inside the field. |
| `arc` | `center`, `radius`, `start`, `end` | Radius 0.1–50, carrier circle inside the field; angles in degrees counter-clockwise from the positive x-axis, each −720…720; 0 < end − start ≤ 360. |
| `label` | `at`, `text` | Centre within 5–95; text 1–24 characters, horizontal. |
| `axes` | `origin`, `x`, `y` | `x` and `y` are start/end coordinate pairs; `origin` strictly inside both ranges. Ticks and axis titles are labels. |

Style: every shape accepts `color` — `ink` (main text colour, default), `accent` (interface accent), `muted` (secondary), `red`, `blue`. Every shape except `label` accepts `dashed` (default `false`) and `strokeWidth` — `1`, `1.5` (default) or `2.5` CSS px, not scaled with the figure. Only `polygon` and `circle` accept `fill` — `none` (default), `soft` (soft theme background), `red`, `blue`. `red` and `blue` stay red and blue in both themes; `accent` and `soft` depend on the theme. Other values, CSS colours and unknown keys are forbidden. Stroke width must not be the only carrier of meaning.

Constructions: `{"id":…,"type":"reflect","source":…,"axis":[[x1,y1],[x2,y2]]}` or `{"id":…,"type":"rotate","source":…,"center":[x,y],"angle":a}`. `source` is a previously declared shape or construction of the same figure, not `axes`; forward references, expressions and loops are forbidden. Axis points are distinct (squared distance at least 0.01); the axis is an infinite line. The angle is −360…360°, positive counter-clockwise. The result stays within 0…100 and inherits the source's type and style, which cannot be overridden. Labels stay horizontal; reflecting an arc swaps its ends and keeps a positive sweep.

## A.5. Compatibility

The app accepts only `adaptive-cards-v6`; earlier and future format versions are rejected before replacing the active test. Do not relabel older banks automatically: moving from v2–v4 to v6 assigns skills and designs articles; moving from v5 designs the article library. A reworked item keeps its ID; a replacement item gets a new one. Never convert old scores arithmetically — re-rate them by meaning. Code markup extends v6 without changing existing plain-text cards; it does not make older formats importable.

## A.6. Display of materials

The v6 app contract is as follows; claim implementation or acceptance only after checking the actual app. In learning mode the hint is available before answering and after a wrong or unknown answer; after a correct submitted answer it is disabled. Theory and solution are available after the attempt. In diagnostic mode materials appear only in the results. Opening an available hint before submission marks the current attempt as assisted, while leaving the selected option, current score, target difficulty and success streak unchanged. On submission, an assisted answer is included in attempted/correct/wrong/unknown totals and visibly identified, but excluded from the separate independent-answer statistics; it neither raises nor lowers target difficulty nor changes the existing success streak. An independent wrong/unknown answer retains the normal downward adaptation. Opening materials after an answer or in results never changes that recorded answer's independence. These attempt rules apply across supported bank versions; the bank file does not store a learner's attempt state. Skill IDs/statements are not rendered before answering, and skill-based related-item selection is not required by this format. The hint window shows only the hint and its figure; the theory window opens one article directly or shows an ordered list for several links, with a return-to-list route. Titles and content are absent from DOM until access is allowed. Article navigation, closing and reopening leave the answer and adaptation unchanged. If the app rejects a file, do not guess a fix: report the exact error and confirm the schema with the app owner.

## A.7. Theory Library and Body grammar

After the final card, write exactly one terminal section `# Theory Library`. It contains 1–200 articles. Each article has `## article-id | Title` (title 1–200 characters), then exactly `### Body`, its text, `### Figures`, and a strict JSON array. No topic or card follows the library. Article IDs use the normal ID grammar and are unique in a separate article namespace. References are local, ordered and duplicate-free. Resolve every reference after reading the entire document; any failure rejects the bank before active state changes. Unused articles are permitted but must be justified in notes.

Body has 1–12000 characters. The existing 2 MiB whole-file, formula and figure limits remain. Up to 4000 AST nodes (the parser's block/inline records and arrays), inline emphasis depth 4, 200 articles and 8 references per card are technical bounds, not recommended lesson lengths. An article owns up to 15 figures. Each figure has exactly `id, description, shapes`, without target/caption, and uses A.4 geometry. IDs are unique inside the article, not across the whole bank. Use a standalone line `![figure:local-id]` to place each figure exactly once. Unknown, repeated or missing placements are errors. Card target theory is forbidden in v6.

Supported Body Markdown is deliberately bounded:

- Blank-line-separated paragraphs; ordinary newlines within a paragraph become spaces. Internal headings are only `#### Title`, `##### Title`, `###### Title`.
- Paired `**strong**` and `*emphasis*`; unmatched markers are literal. Runs of three or more stars are literal; nested emphasis uses separate markers with text between them. Code and formulas are opaque to emphasis.
- Flat bullet lines `- text` or numbered lines starting at `1. text` and continuing consecutively. No indented or nested blocks.
- Quotes use `> text`; consecutive quote lines form one block. Nested quotes are rejected.
- Tables have outer pipes on every row: `| A | B |`, a same-width separator `| --- | --- |`, then equal-width data rows. At most 20 columns and 200 data rows. Alignment colons are unsupported. A literal pipe cannot occur inside a cell, even in code; use the supported formula command `\vert` where suitable.
- Article inline code uses one pair of backticks on one line, with nonempty content. Fenced code follows A.3, with the optional language identifier and matching closing delimiter. Everything inside is literal, including dollars, headings and figure markers. Code is never executed.
- Formulas use A.3, with display formulas allowed to span lines. Figure-placement markers inside a formula are rejected; other code/heading-like characters do not become document structure and remain subject to formula validation. Outside code, malformed formula delimiters reject the document.

Article field markers and headers inside fenced code or a display formula do not terminate Body. The exact unprotected `### Figures` ends it. Other structural headings #–###, `---`, malformed fences/tables/figure markers and nested/indented blocks are rejected. Unsupported inline syntax, links, remote images and raw HTML remain literal text: no HTML/SVG/CSS parsing, clickable resource or external request is created. Content uses only permitted DOM nodes and validated formulas/vectors. Errors identify the article/card and a line or Body-relative location; they preserve the previously active bank, answers and source name. Tables, code and long formulas scroll within the dialog.

# Appendix B. Samples

Four complete syntax banks of different levels (one set, one level). The card language here is Russian while the format tokens are English: tokens never follow the card language. These are samples of syntax and quality, not ready-made sets. The sample keys are justified by direct calculation or reasoning from the stated conditions. Actual rendered verification is reported separately from import checks. These tiny examples do not meet the volume/range requirements of a full bank.

## B.1. Middle school: calculation with a figure

````markdown
---
title: "Геометрия — образец v6"
format: adaptive-cards-v6
subject: "Математика"
topic: "Геометрия"
education_level: "Средняя школа"
---
# square | Площадь и диагональ
## square-diagonal | 2
### Skill
area-from-diagonal | Находить площадь квадрата по диагонали через теорему Пифагора
### Question
Диагональ квадрата равна 10 см. Найдите площадь квадрата. Рисунок не в масштабе.
### Options
a | 25 см²
b | 50 см²
c | 100 см²
d | $100\sqrt{2}$ см²
### Answer
b
### Hint
Рассмотрите треугольник, на который диагональ делит квадрат. Какие его стороны равны?
### Theory
square-area, pythagorean-theorem
### Explanation
Обозначим сторону через a. По теореме Пифагора $10^2=a^2+a^2$, откуда $a^2=100/2=50$. Площадь квадрата равна 50 см².
### Errors
a | Такой результат получается, если принять за сторону половину диагонали. Но диагональ — гипотенуза треугольника с равными катетами, а не две стороны подряд.
c | Такой результат получается, если принять диагональ за сторону. Квадрат диагонали вдвое больше площади квадрата.
d | Множитель $\sqrt{2}$ связывает длины диагонали и стороны; для их квадратов, то есть площадей, нужен множитель 2.
### Figures
[{"id":"square-picture","target":"question","description":"Квадрат с диагональю, соединяющей противоположные вершины; у диагонали подпись 10 см.","shapes":[{"id":"frame","type":"polygon","points":[[20,20],[80,20],[80,80],[20,80]],"strokeWidth":2.5},{"id":"diagonal","type":"line","from":[20,20],"to":[80,80],"color":"accent"},{"id":"length","type":"label","at":[42,60],"text":"10 см"}]}]

# Theory Library
## square-area | Площадь квадрата и его диагональ
### Body
Площадь измеряет, сколько единичных квадратов покрывает фигуру. У квадрата со стороной $a$ в каждом ряду $a$ единиц и столько же рядов, поэтому $S=a^2$. Для нецелых сторон тот же смысл сохраняется при дроблении единицы.

Диагональ соединяет противоположные вершины. Она делит квадрат на два равных прямоугольных треугольника, у каждого оба катета равны стороне квадрата. Поэтому квадрат диагонали равен сумме двух одинаковых квадратов стороны: $d^2=2a^2$, откуда $S=\frac{d^2}{2}$. Величина $d$ — длина, $S$ — площадь; их нельзя подменять друг другом.

| Что известно | Что вычисляем |
| --- | --- |
| Сторона $a$ | $S=a^2$ |
| Диагональ $d$ | $S=d^2/2$ |

Например, при диагонали 8 мм площадь равна 32 квадратным миллиметрам. Это не общая формула площади прямоугольника: его стороны могут быть различными, и одна диагональ не определяет площадь.
### Figures
[]

## pythagorean-theorem | Почему складываются квадраты катетов
### Body
Прямой угол — угол в четверть оборота. Стороны, которые его образуют, называют **катетами**; противоположную сторону — **гипотенузой**. Обозначим катеты $a,b$, гипотенузу $c$.

#### Сначала смысл, затем основание
На каждой стороне можно построить квадрат. Теорема Пифагора говорит, что сумма площадей двух квадратов на катетах равна площади квадрата на гипотенузе: $a^2+b^2=c^2$. Квадраты на рисунке показывают, какие площади сравниваются. Сам рисунок ещё не доказывает равенство.

![figure:squares]

Для обоснования уложим четыре одинаковых прямоугольных треугольника в квадрат со стороной $a+b$. Между ними остаётся квадрат: его стороны равны $c$, а углы прямые, поскольку два острых угла исходного треугольника вместе дают прямой угол.

![figure:dissection]

Площадь большого квадрата равна $(a+b)^2$. Четыре треугольника занимают $4\cdot\frac{ab}{2}=2ab$. Поэтому оставшаяся площадь $c^2=(a+b)^2-2ab=a^2+b^2$. Теперь равенство следует из подсчёта одной и той же площади двумя способами.

#### Как применять и когда остановиться
Если катеты равны 7 и 24, квадрат гипотенузы равен $49+576=625$, а сама длина равна 25. Для неизвестного катета нужно вычесть из $c^2$ квадрат известного катета и лишь затем извлечь корень.

- Сначала найдите прямой угол и гипотенузу.
- Сопоставьте обозначения с рисунком, а не с порядком чисел.
- Проверьте единицы: квадрат длины имеет единицы площади.

> Равенство квадратов относится к прямоугольному треугольнику. Для произвольного треугольника этой предпосылки нет.

| Неизвестная сторона | Первое действие |
| --- | --- |
| Гипотенуза $c$ | Сложить $a^2+b^2$ |
| Катет $b$ | Вычесть $c^2-a^2$ |
### Figures
[{"id":"squares","description":"Квадраты на катетах a, b и гипотенузе c прямоугольного треугольника.","shapes":[{"id":"triangle","type":"polygon","color":"ink","dashed":false,"strokeWidth":1.5,"fill":"none","points":[[40,40],[64,40],[40,72]]},{"id":"a-square","type":"polygon","color":"blue","dashed":false,"strokeWidth":1.5,"fill":"none","points":[[40,40],[64,40],[64,16],[40,16]]},{"id":"b-square","type":"polygon","color":"red","dashed":false,"strokeWidth":1.5,"fill":"none","points":[[40,40],[40,72],[8,72],[8,40]]},{"id":"c-square","type":"polygon","color":"ink","dashed":false,"strokeWidth":1.5,"fill":"soft","points":[[64,40],[40,72],[72,96],[96,64]]},{"id":"a-name","type":"label","color":"blue","at":[52,28],"text":"a²"},{"id":"b-name","type":"label","color":"red","at":[24,56],"text":"b²"},{"id":"c-name","type":"label","color":"ink","at":[68,68],"text":"c²"}]},{"id":"dissection","description":"Четыре равных треугольника в большом квадрате оставляют в центре квадрат на гипотенузе.","shapes":[{"id":"outer","type":"polygon","color":"ink","dashed":false,"strokeWidth":1.5,"fill":"none","points":[[15,15],[85,15],[85,85],[15,85]]},{"id":"inner","type":"polygon","color":"ink","dashed":false,"strokeWidth":1.5,"fill":"soft","points":[[45,15],[85,45],[55,85],[15,55]]},{"id":"left-name","type":"label","color":"ink","at":[30,9],"text":"a"},{"id":"right-name","type":"label","color":"ink","at":[65,9],"text":"b"},{"id":"center-name","type":"label","color":"ink","at":[50,50],"text":"c²"}]}]
````

## B.2. Expert: conceptual item on model selection

````markdown
---
title: "Оценка моделей — образец v6"
format: adaptive-cards-v6
subject: "Компьютер"
topic: "Машинное обучение"
education_level: "Эксперт"
---
# evaluation | Оценка качества моделей
## selection-on-validation | 2
### Skill
selection-bias | Распознавать смещение оценки качества из-за выбора модели по той же выборке
### Question
Для классификатора обучили несколько сотен конфигураций признаков и гиперпараметров. По AUC на одной отложенной выборке выбрали лучшую; её AUC на этой же выборке — 0,91. Нужно независимо оценить качество именно выбранной обученной модели на новых данных из того же распределения. Как следует трактовать оценку 0,91?
### Options
a | Это оценка на данных отбора модели; она может быть оптимистичной и не заменяет независимую проверку.
b | Это независимая оценка, поскольку отложенные данные не использовали для обучения весов каждой конфигурации.
c | Она может быть смещена, но только если конфигураций больше, чем примеров в отложенной выборке; иначе она независима.
d | Это консервативная оценка выбранной модели, поскольку обучение проводилось без отложенной выборки.
### Answer
a
### Hint
Какую роль отложенная выборка сыграла в этом процессе: только измерения или ещё и выбора?
### Theory
selection-evaluation
### Explanation
Результаты на отложенной выборке определили, какую конфигурацию выбрали. Поэтому эта выборка не является независимой от решения о выборе модели. Значение 0,91 может содержать эффект отбора по случайным особенностям данных; из условия нельзя установить величину или знак ошибки этой конкретной оценки. Для поставленной цели нужна новая независимая проверка фиксированной модели. Значение 0,91 — оценка на данных отбора, а не результат такой проверки.
### Errors
b | Отсутствие обучения весов на этих данных не исключает использования данных для выбора конфигурации. Независимость оценки от отбора не обеспечена.
c | Эффект отбора не требует, чтобы конфигураций было больше, чем примеров: он возникает, как только выборка используется для выбора между моделями с неточными оценками. Его величина зависит от неопределённости оценок и различий между моделями, а не от такого порога.
d | Здесь оценивают фиксированную обученную модель, а не гипотетическую модель, обученную на большем числе примеров. Недостаток обучающих данных не устанавливает, что оценка 0,91 занижена.
### Figures
[]

# Theory Library
## selection-evaluation | Почему отбор меняет независимость оценки
### Body
Оценка качества на конечной выборке содержит случайную составляющую. Если выбрать максимум из многих оценок, можно предпочесть вариант, которому повезло именно на этих данных. Это похоже на отбор самого удачного результата из повторных шумных измерений: часть преимущества может относиться к шуму, а не к объекту.

Выбор модели по измеренному качеству на конечной выборке использует информацию этой выборки даже без обучения на ней весов. Если оценки содержат случайные ошибки, отбор по максимуму может предпочитать варианты, которым повезло со случайными особенностями данных. Это один из источников оптимистического смещения оценки качества («проклятие победителя»). Его величина зависит от неопределённости оценок, различий между моделями и зависимости их ошибок; она не обязана расти при каждом добавлении конфигурации. Например, копии одной модели дают одинаковые оценки и не создают дополнительного эффекта отбора.

Для независимой оценки именно выбранной модели зафиксируйте её и используйте новую репрезентативную выборку, не участвовавшую в отборе. Вложенная перекрёстная проверка может оценивать процедуру обучения и выбора, но не заменяет автоматически независимую оценку конкретного уже обученного экземпляра.
### Figures
[]
````

## B.3. Primary school: colours from the statement

The top circles are coloured as in the statement and labelled К and С; the bottom ones are unfilled and marked "?". The figure reveals neither the bottom colouring nor the answer.

````markdown
---
title: "Симметрия — цветной образец v6"
format: adaptive-cards-v6
subject: "Математика"
topic: "Симметрия"
education_level: "Начальная школа"
---
# pattern | Цветные узоры
## color-axes | 4
### Skill
color-symmetry | Проверять симметрии цветного узора с учётом цветов
### Question
Четыре одинаковых кружка стоят в углах квадрата. На рисунке К — красный, С — синий: верхний левый кружок красный, верхний правый синий. Нижние кружки нужно раскрасить в красный или синий так, чтобы после поворота на пол-оборота вокруг центра квадрата каждый кружок попадал на кружок того же цвета. Линия считается осью симметрии узора, если при отражении относительно неё каждый кружок попадает на кружок того же цвета. Сколько осей симметрии будет у получившегося узора?
### Options
a | 0
b | 1
c | 2
d | 4
### Answer
c
### Hint
Сначала найдите, куда при пол-обороте попадает каждый верхний кружок. Потом подумайте, какие линии делят квадрат пополам так, что угловые кружки переходят в угловые.
### Theory
whole-pattern, mirror, turn
### Explanation
При пол-обороте верхний левый кружок попадает на место нижнего правого, поэтому нижний правый красный; верхний правый попадает на место нижнего левого, поэтому нижний левый синий. Вертикальная линия меняет местами верхние кружки — красный и синий, значит, она не ось. Горизонтальная меняет местами красный верхний левый и синий нижний левый — тоже не ось. Диагональ из верхнего левого угла в нижний правый оставляет на месте оба красных и меняет местами два синих — это ось. Другая диагональ оставляет на месте оба синих и меняет местами два красных — тоже ось. Осей симметрии две.
### Errors
a | Такой ответ получается, если проверить только вертикальную и горизонтальную линии. Диагонали квадрата тоже переводят угловые кружки в угловые, и их нужно проверить.
b | Одна диагональ найдена верно, но вторая диагональ тоже переводит каждый кружок в кружок того же цвета: она меняет местами два красных.
d | Четыре оси у квадрата без учёта цвета. Вертикальная и горизонтальная линии меняют местами красный и синий кружки, поэтому осями цветного узора не являются.
### Figures
[{"id":"colors","target":"question","description":"Четыре кружка в углах квадрата: верхний левый красный с меткой К, верхний правый синий с меткой С, нижние два не закрашены и отмечены знаком вопроса.","shapes":[{"id":"ul","type":"circle","center":[30,70],"radius":9,"strokeWidth":2.5,"color":"red","fill":"red"},{"id":"ur","type":"circle","center":[70,70],"radius":9,"strokeWidth":2.5,"color":"blue","fill":"blue"},{"id":"ll","type":"circle","center":[30,30],"radius":9,"strokeWidth":2.5},{"id":"lr","type":"circle","center":[70,30],"radius":9,"strokeWidth":2.5},{"id":"red-mark","type":"label","at":[30,86],"text":"К"},{"id":"blue-mark","type":"label","at":[70,86],"text":"С"},{"id":"unknown-l","type":"label","at":[30,30],"text":"?"},{"id":"unknown-r","type":"label","at":[70,30],"text":"?"}]}]

# Theory Library
## whole-pattern | Симметрия относится ко всему узору
### Body
Когда говорят «рисунок совпал», совпасть должны все важные признаки: контур, положение частей, цвет, отверстия и метки. Пустой квадрат и такой же квадрат с рисунком внутри могут иметь разное число симметрий. Название фигуры или буквы не заменяет проверку её точного начертания.

Удобно выбирать одну заметную деталь и искать, куда она обязана перейти. При отражении ищут зеркальную пару; при половине оборота — противоположное место относительно центра. Если там другая деталь или другой цвет, совпадения нет, даже если внешний контур подошёл.

#### Как достраивать без лишних деталей
Отметьте все места, в которые переходят уже имеющиеся части при каждом требуемом движении. Добавляйте недостающие пары, затем проверьте добавленные детали теми же движениями. Некоторые точки уже лежат на оси или в центре: для них не нужна новая отдельная копия в том же месте. Это помогает найти наименьшее дополнение.

В симметричном ряду сравнивают места на одинаковом расстоянии от середины. Центральный рисунок также должен совпадать с собственным отражением. Если по краям стоят одинаковые картинки, а середина не подходит, весь ряд ещё не симметричен.

Осевая и поворотная симметрия — разные требования. Узор может совпасть после половины оборота, но не после отражения, или наоборот. Если нужны две симметрии, проверяют обе отдельно. Для разноцветного узора переносить только форму без цвета нельзя, когда цвет включён в условие.
### Figures
[]

## mirror | Как найти зеркальную пару
### Body
Представьте зеркало, стоящее на клетчатом листе. Точка и её отражение находятся по разные стороны зеркала, но одинаково далеко от него. Если соединить их, зеркало пересечёт этот отрезок посередине и под прямым углом. Так можно проверить пару, даже если рисунок выглядит необычно.

![figure:mirror-pair]

На рисунке A и B — зеркальная пара относительно линии l. Пунктир показывает одинаковое расстояние до зеркала. При вертикальном зеркале точка остаётся в том же ряду, но меняется левая и правая сторона. При горизонтальном зеркале сохраняется место по горизонтали, а верх меняется с низом. Точка прямо на зеркале остаётся на месте: расстояние до него равно нулю.

#### От одной точки к фигуре
Чтобы отразить узор, находят пару для каждой его точки или клетки. Размеры, длины и соседство сохраняются. Но отражение не является обычным сдвигом: у стрелки, буквы или ступеньки может поменяться направление «лево–право».

Например, если клетка стоит на три клетки выше горизонтального зеркала, её пара будет на три клетки ниже в том же столбце. Сначала определите зеркало, затем считайте расстояние поперёк него. При наклонном зеркале считать только строки или только столбцы недостаточно: одинаковым должно быть кратчайшее расстояние до линии.

**Ось симметрии** — такое зеркало, которое совмещает весь узор с ним самим. Равенство двух площадей по сторонам линии ещё не доказывает этого. Проверьте каждую характерную деталь и границу, а не только одну удачно совпавшую точку.
### Figures
[{"id":"mirror-pair","description":"Точки A и B на одинаковом расстоянии по разные стороны вертикального зеркала l.","shapes":[{"id":"axis","type":"line","color":"ink","dashed":false,"strokeWidth":1.5,"from":[50,15],"to":[50,85]},{"id":"a","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[25,55]},{"id":"b","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[75,55.000000000000014]},{"id":"distance","type":"line","color":"ink","dashed":true,"strokeWidth":1.5,"from":[25,55],"to":[75,55]},{"id":"an","type":"label","color":"ink","at":[25,66],"text":"A"},{"id":"bn","type":"label","color":"ink","at":[75,66],"text":"B"},{"id":"ln","type":"label","color":"ink","at":[55,90],"text":"l"}]}]

## turn | Поворот: центр, направление и часть оборота
### Body
При повороте каждая точка движется вокруг одного **центра** и остаётся от него на прежнем расстоянии. Сам центр остаётся неподвижным. Поэтому перед поворотом нужно знать три вещи: центр, направление и величину поворота. Без них команда «поверни» не определяет новый рисунок.

![figure:turn-pair]

На рисунке A поворачивается вокруг O на четверть оборота против часовой стрелки и попадает в B. Пунктирные отрезки OA и OB равны. Конец отрезка нельзя просто сдвинуть вверх: поворачивается его направление, а не только место на листе.

#### Части полного круга
Четверть оборота — один из четырёх одинаковых поворотов, из которых получается полный круг. Половина — два таких поворота. При половине оборота образ лежит напротив исходной точки, а центр — посередине между ними. Если поменять местами центр и движущуюся точку, получится другое место: эти роли не взаимозаменяемы.

Несколько поворотов вокруг одного центра удобно выполнять по очереди, следя за одной меткой. Два поворота на четверть в одну сторону дают половину. Если направления разные, один поворот может отменить другой. Для разных центров это простое сложение частей оборота уже не описывает всё движение.

Фигура имеет поворотную симметрию, когда после указанного поворота совпадает со своим прежним местом. Совпадение одного контура недостаточно, если внутри есть цвет или метка. Проверять надо весь рисунок.
### Figures
[{"id":"turn-pair","description":"Поворот точки A вокруг O на четверть оборота против часовой стрелки приводит к точке B.","shapes":[{"id":"o","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,50]},{"id":"a","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[80,50]},{"id":"b","type":"point","color":"ink","dashed":false,"strokeWidth":1.5,"at":[50,80]},{"id":"oa","type":"line","color":"ink","dashed":true,"strokeWidth":1.5,"from":[50,50],"to":[80,50]},{"id":"ob","type":"line","color":"ink","dashed":true,"strokeWidth":1.5,"from":[50,50],"to":[50,80]},{"id":"arc","type":"arc","color":"ink","dashed":false,"strokeWidth":1.5,"center":[50,50],"radius":20,"start":0,"end":90},{"id":"on","type":"label","color":"ink","at":[43,43],"text":"O"},{"id":"an","type":"label","color":"ink","at":[86,50],"text":"A"},{"id":"bn","type":"label","color":"ink","at":[50,90],"text":"B"}]}]
````


## B.4. Shared identity, ordered articles and literal code

Two distinct cards share one article; the second opens two articles in a specified order. Two figures appear at successive reasoning steps. The other article includes a table and code that resembles the bank grammar.

````markdown
---
title: Общая теория — пример
format: adaptive-cards-v6
subject: Математика
topic: Геометрия
education_level: Средняя школа
---
# triangles | Прямоугольные треугольники
## hypotenuse | 2
### Skill
find-hypotenuse | Найти гипотенузу по катетам
### Question
Катеты прямоугольного треугольника равны 9 и 12 см. Какова гипотенуза?
### Options
a | 15 см
b | 21 см
### Answer
a
### Hint
Сравните квадраты длин.
### Theory
pythagorean-theorem
### Explanation
Квадрат гипотенузы $9^2+12^2=225$, поэтому длина равна 15 см.
### Errors
b | Сумма катетов — длина ломаной, а не гипотенузы.
### Figures
[]
## square-diagonal | 3
### Skill
square-area-diagonal | Найти площадь квадрата по диагонали
### Question
Диагональ квадрата равна 6 см. Какова его площадь?
### Options
a | 18 квадратных сантиметров
b | 36 квадратных сантиметров
### Answer
a
### Hint
Диагональ делит квадрат на два прямоугольных треугольника.
### Theory
square-area, pythagorean-theorem
### Explanation
Если сторона $a$, то $2a^2=6^2$. Площадь квадрата $a^2=18$ квадратных сантиметров.
### Errors
b | Квадрат диагонали вдвое больше площади квадрата.
### Figures
[]
# Theory Library
## pythagorean-theorem | Почему складываются квадраты катетов
### Body
Прямой угол — угол в четверть оборота. Стороны, которые его образуют, называют **катетами**; противоположную сторону — **гипотенузой**. Обозначим катеты $a,b$, гипотенузу $c$.

#### Сначала смысл, затем основание
На каждой стороне можно построить квадрат. Теорема Пифагора говорит, что сумма площадей двух квадратов на катетах равна площади квадрата на гипотенузе: $a^2+b^2=c^2$. Квадраты на рисунке показывают, какие площади сравниваются. Сам рисунок ещё не доказывает равенство.

![figure:squares]

Для обоснования уложим четыре одинаковых прямоугольных треугольника в квадрат со стороной $a+b$. Между ними остаётся квадрат: его стороны равны $c$, а углы прямые, поскольку два острых угла исходного треугольника вместе дают прямой угол.

![figure:dissection]

Площадь большого квадрата равна $(a+b)^2$. Четыре треугольника занимают $4\cdot\frac{ab}{2}=2ab$. Поэтому оставшаяся площадь $c^2=(a+b)^2-2ab=a^2+b^2$. Теперь равенство следует из подсчёта одной и той же площади двумя способами.

#### Как применять и когда остановиться
Если катеты равны 5 и 12, квадрат гипотенузы равен $25+144=169$, а сама длина равна 13. Для неизвестного катета нужно вычесть из $c^2$ квадрат известного катета и лишь затем извлечь корень.

- Сначала найдите прямой угол и гипотенузу.
- Сопоставьте обозначения с рисунком, а не с порядком чисел.
- Проверьте единицы: квадрат длины имеет единицы площади.

> Равенство квадратов относится к прямоугольному треугольнику. Для произвольного треугольника этой предпосылки нет.

| Неизвестная сторона | Первое действие |
| --- | --- |
| Гипотенуза $c$ | Сложить $a^2+b^2$ |
| Катет $b$ | Вычесть $c^2-a^2$ |

#### Буквальный пример записи
Это текстовый образец данных. Он показывает, что код внутри статьи не исполняется и не превращает свои маркеры в заголовки или рисунки.

```text
### Figures
# Theory Library
![figure:absent]
$not-a-formula
```
### Figures
[
 {"id":"squares","description":"Квадраты на катетах a, b и гипотенузе c прямоугольного треугольника.","shapes":[
  {"id":"triangle","type":"polygon","points":[[40,40],[64,40],[40,72]]},
  {"id":"a-square","type":"polygon","points":[[40,40],[64,40],[64,16],[40,16]],"color":"blue"},
  {"id":"b-square","type":"polygon","points":[[40,40],[40,72],[8,72],[8,40]],"color":"red"},
  {"id":"c-square","type":"polygon","points":[[64,40],[40,72],[72,96],[96,64]],"fill":"soft"},
  {"id":"a-name","type":"label","at":[52,28],"text":"a²","color":"blue"},
  {"id":"b-name","type":"label","at":[24,56],"text":"b²","color":"red"},
  {"id":"c-name","type":"label","at":[68,68],"text":"c²"}
 ]},
 {"id":"dissection","description":"Четыре равных треугольника в большом квадрате оставляют в центре квадрат на гипотенузе.","shapes":[
  {"id":"outer","type":"polygon","points":[[15,15],[85,15],[85,85],[15,85]]},
  {"id":"inner","type":"polygon","points":[[45,15],[85,45],[55,85],[15,55]],"fill":"soft"},
  {"id":"left-name","type":"label","at":[30,9],"text":"a"},
  {"id":"right-name","type":"label","at":[65,9],"text":"b"},
  {"id":"center-name","type":"label","at":[50,50],"text":"c²"}
 ]}
]
## square-area | Площадь квадрата и его диагональ
### Body
Площадь измеряет, сколько единичных квадратов покрывает фигуру. У квадрата со стороной $a$ в каждом ряду $a$ единиц и столько же рядов, поэтому $S=a^2$. Для нецелых сторон тот же смысл сохраняется при дроблении единицы.

Диагональ соединяет противоположные вершины. Она делит квадрат на два равных прямоугольных треугольника, у каждого оба катета равны стороне квадрата. Поэтому квадрат диагонали равен сумме двух одинаковых квадратов стороны: $d^2=2a^2$, откуда $S=\frac{d^2}{2}$. Величина $d$ — длина, $S$ — площадь; их нельзя подменять друг другом.

| Что известно | Что вычисляем |
| --- | --- |
| Сторона $a$ | $S=a^2$ |
| Диагональ $d$ | $S=d^2/2$ |

Например, при диагонали 10 мм площадь равна 50 квадратным миллиметрам. Это не общая формула площади прямоугольника: его стороны могут быть различными, и одна диагональ не определяет площадь.

#### Буквальный код формата
Строки ниже — образец данных, а не исполняемые команды. Внутри code формулы и структурные маркеры остаются буквальными, как и inline code `![figure:absent] $x$`.

```text
### Figures
# Theory Library
## not-an-article | Literal
![figure:absent]
$not-a-formula
<script>literal</script>
```
### Figures
[]
````

# Appendix C. Independent Review Protocol

The process owner arranges review by a reviewer who did not author the bank. Author self-check, an independent review and product acceptance are separate results. This protocol defines the minimum review sequence and does not authorize launching agents or services by itself.

1. Freeze the complete bank and record its revision or content hash, assignment, audience, language and intended use. Prepare a separate blind presentation without damaging the importable file: topic IDs/titles, card IDs, questions, options with their IDs, and only question/option figures with their accessible descriptions. Exclude difficulty scores, skill IDs/statements, keys, hints, article references/IDs/titles, the entire Theory Library, solutions, error reviews, notes containing answers, and post-attempt figures. Provide the assignment and this instruction to the reviewer. Mark any previously seen items; reviewing them again is not a new blind solution.
2. Before receiving the complete bank, the reviewer solves every blind item and fixes their own answer, ambiguity findings, necessary preparation and provisional difficulty with the actual options visible. An uncertain or unsolved item is recorded as such. A frozen first-stage result must precede disclosure of keys or author ratings.
3. Then disclose the complete bank and notes. Check the unique key, every distractor, teaching materials, all articles and incoming links, prerequisite sufficiency, avoidable semantic duplicates, placement/meaning of figures, supported formatting, sources, skill scope and supporting prerequisites. Compare ratings within and across subtopics and test all mandatory range criteria in §3.5. Distinguish a difference in judgement from a demonstrable defect; reviewer agreement is not empirical calibration.
4. In Improve mode, use these same disclosed quality criteria to repair the assigned scope, preserving IDs except for substantively new items and recording reasons for changes. Such repair is self-improvement; independent claims still require a different reviewer. A change to one shared article requires rechecking every incoming link.
5. The owner resolves findings on substantive evidence, records accepted and rejected findings with reasons, and has affected items rechecked after changes. Recheck adjacent difficulty anchors when content changes affect the ladder; a local fix does not automatically require repeating all unchanged items. Preserve the reviewed revision and the exact scope of each recheck.
6. Report the actual result and remaining gaps. A successful format import is not subject review, and a subject review is not rendered product acceptance. If no independent review occurred, retain the status “author self-check; no independent review”.
