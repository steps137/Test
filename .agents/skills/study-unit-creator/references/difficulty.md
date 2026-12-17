## 3. Education level and difficulty

**Edition:** 6.9

### 3.1. Education level — what knowledge is assumed

[Audience levels and assumed preparation](../SKILL.md#audience). <!-- STUDY_UNIT: AUDIENCE -->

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

Every subtopic is a main adaptive subtopic unless the assignment explicitly designates it otherwise (for example, as a short supplementary block); record exceptions in the notes. Define its endpoints using §3.2: foundational entry and a substantial short-task challenge for a strong member of the intended audience. Do not reserve difficulty 5 for research problems, obscure facts or exceptional achievements outside that audience's scope.

For a full adaptive bank, create a pilot item with its actual options at each of levels 1–5 in every main adaptive subtopic before mass generation. Check that the sequence offers an accessible entry, progressively greater demands and a substantial short challenge. Use valid pilot items in the final bank. Revise them if the options give away the method, the jump is too large or an endpoint misses the audience.

For an explicitly limited assignment, pilot the agreed subtopics and levels within the card budget. Select examples that test the intended entry, upper challenge or a doubtful transition wherever those are in scope. Count retained pilot cards towards the requested total. Record which levels and transitions the pilot covered and which remain unchecked. For example, a six-card assignment across three subtopics can pilot the two agreed levels in each without first writing fifteen cards.

Make neighbouring steps perceptibly different but close enough for gradual adaptation. Apply the substantive difficulty criteria in §3.2; do not compress the range out of caution or stretch it by arbitrary relabelling. A short solution can still require a difficult insight.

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

- All five levels are represented by valid, substantively distinct tasks in each main adaptive subtopic (not in every skill). The volume check in §2.3 demonstrates that the planned sessions and revisits can be completed within the stated repeat policy. The basic conceptual foundation is actually tested at the lower levels.
- The endpoints are appropriate: level 1 is genuinely accessible to a person with basic familiarity in the relevant topic; level 5 is a real challenge for a strong member of the audience, but within the stated subject preparation and short-test constraints.
- The four transitions between adjacent levels have a defensible increase in the required understanding, application or reasoning. The range is not merely five labels on similarly demanding tasks. Check for large jumps and inconsistencies across subtopics; individual differences in mastery may cause overlap, which is not itself a defect.
- The progression survives the actual visible answer options. Superficial clues, implausible distractors or answers supplied by the question do not create a valid lower level or a genuinely difficult upper level.

Record a representative anchor ID at each level and a concise reason for each adjacent transition in every main adaptive subtopic. Compare across subtopics and consider how a learner with limited familiarity, a typical practitioner and a strong specialist would experience the sequence (adapt these profiles to the education level). This is expert reasoning, not simulated-user evidence or empirical calibration. A histogram of counts cannot demonstrate range quality by itself. For each transition distinguish greater depth or independence in the tested competence from the introduction of another prerequisite skill. Use the supporting-knowledge map to identify the latter; do not interpret a failure in that prerequisite as proof of a gap in the primary skill. A topic-wide ladder may include different skills and does not establish a universal prerequisite order for individuals.

If a required level is missing, or the substantive difficulty range is compressed, repair the content and recheck it. A bank that still fails these criteria is not ready as a full adaptive bank, even when every card is individually correct. Report the precise deficiency, and mark the result partial or limited-purpose if scope or volume prevents repair. Only an explicitly limited assignment may omit parts of the five-level range by design; do not silently redefine a main subtopic as limited to bypass the check. A small syntax example is not a full bank.

For a borderline rating, especially at the 3–4 and 4–5 boundaries, record the shortest valid solution with the final options visible. Name the decisive inference and the concrete skill or prior practice that would make the task one level easier for this audience. For example, a learner who already uses a common piece as a unit and rebases a fraction on the remainder may solve a ribbon problem routinely, while another learner has to discover both steps. Use this comparison to justify the chosen level and flag uncertainty for review.

Record the rationale for anchors, material score changes, borderline cases, and the outcome of the range check in the notes (§9), not in the cards.

