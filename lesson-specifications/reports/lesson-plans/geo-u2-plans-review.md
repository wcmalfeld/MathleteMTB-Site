---
course: geo
unit: 2
stage: lesson-plans-review
status: signed-off
verdict: needs revision (fixes applied)
reviewed_on: 2026-12-16
plans: private-content/lesson-plans/geo/u2-reasoning-and-proof.mjs   # git-ignored
planning_report: lesson-specifications/reports/lesson-plans/geo-u2-plans.md
lab: learning-lab/center-line/ (routes #log, #rules, #proof, #mirror)
gate_p: approved 2026-12-16 ("approve the Unit 2 plans, Unit 3 plans and Trailhead Count spec")
fixes_approved: 2026-12-16 ("approve option a for all Geometry fixes"; re-check nits: "yes, apply all the Geometry and Trailhead Count fixes")
fixes_applied: 2026-12-16
signed_off_by: owner
signed_off_on: 2026-12-16
sign_off_note: "Trailhead Count signed off, Unit 2 and Unit 3 plans signed off"
published: 2026-12-16 (status published; built)
---

# Geometry Unit 2: Reasoning and Proof, lesson plans review

> No answers in this file. The repository is public, and the answers live only in the private plans.

**Verdict: NEEDS REVISION, by the rubric's rule.** No category fails, and there are no blockers. Every number, truth value, counterexample, conditional form, congruence partner and equation in the four plans was recomputed with the kit's `logic.js`, `congruence.js` and `frac.js`, and all are correct. Two categories need revision, because of two important findings:
- **I1.** The midpoint is treated as Unit 1 retrieval, but Unit 1 never taught it. 2.2's warm-up item 4 is the first time most students meet the definition, and the lab's Lesson 2 and 2.3 both rely on it.
- **I2.** Three stages hold more than their minutes: 2.2 Teach 3, 2.2's guided practice and 2.3's guided practice.

Everything else is nits. The plans match the lab closely: all 53 of the lab's trap codes for these four lessons are named in the matching plan, no class item reuses a lab number, equation, congruence statement or scenario, and the vocabulary and notation match the lab's. HSA-REI.A.1, the open standards item, is now confirmed (§5).

**How the review was done:**
- The reviewer was independent. It wrote its own scripts in the scratchpad (`review-geo-u2/`) and didn't use `checks/u2.mjs` as its math check; it ran that script only to compare.
- It read the whole Center Line lab in code: `logic/model.js` (the log, the rules, the final's four rounds, the practice spaces), `logic/questions.js` (the four lessons, their knowledge checks, the practice generators, the final, the written prompts, the reason bank and the misconception list), `logic/workbench.js` and `center-line.js` (hooks, predict-first steps, worked examples, badge rules). It read the approved spec's A1–A3, A6 and the Lesson 3 part of A7, addendum 1, and the research brief's facts table.
- **The reviewer's scripts:**
  - `math.mjs`: stage totals and counts; the n² + n + 11 pattern; every kiln-log conjecture and all four forms of the three activity statements (through `logic.js`); the "ends in 0" family over 1–200; the bike-park sign, class-table and trip data families; every equation through exact fractions; random-length tests of the segment proofs; every congruence partner and "same statement?" item (through `partner` and `sameCorrespondence`); the count of statements in the challenge; the circle figure's label positions; both triangle figures (mirror and congruence by coordinates)
  - `lab.mjs`: a dump of 2,832 lab strings (lessons, all 40 + 24 + 55 + 108 practice sheets, the final's four rounds, the workbench, the written prompts, the page code); trap codes by lesson; the planner's lab problems re-tested; class congruence statements, equations, numbers and six-word phrases against the lab
  - `strip.mjs`: a simulation of `lesson_without_answers()`, a search of every answer (whole and by clause) in the kept text, the four public `lessons.json` entries and the four generated pages
- Everything the SQL keeps (`expect`, `ifWrong`, `ask`, `investigate`, `followup`, notes, extensions) was also read by hand as a teacher without answer access would see it.

## 1. Ratings

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Math | **PASS** | `math.mjs`: 399 passed, 0 failed. That covers every warm-up, check, guided step, practice, exit, activity answer, homework review and challenge with a number, truth value, counterexample, form or partner. Wording answers (if-then rewrites, explanations, paragraph cards, proofs as text) were checked by hand; the proofs' lines were also tested on random lengths. The four figures match their captions (§4). The planner's script also passes (659). |
| 2 | Evidence alignment | **NEEDS REVISION** (I1; nits N2, N3) | Every plan has a 4-item warm-up, three all-student whiteboard checks with thinking time and an `ifWrong`, model → together → try (2.3: model → together → write your own), why-questions in each teach stage, linked representations (tables, the circles figure, paper strips, cut-outs, figures and words), 9–13 named misconceptions and a 3-item exit ticket. Tables are covered before the checks. But 2.2's midpoint warm-up item isn't retrieval (I1), and two check parts are answered by what the teacher has just said (N2). |
| 3 | Lab fit | **PASS** (nits N1, N6, N7) | `homework.lab` is `center-line` in every plan, and each links its own lesson. Every trap code the lab uses in Lessons 1–4 (16, 15, 11 and 11 codes, sheets included) is named in the matching plan, though three are taught only in a misconceptions row (N1). Typed notation (△ and ≅ keys or `=~`, sides without a bar, m∠), the reason names, "2·LM", the rule and fact labels and the frame words are taught or glossed. No class item reuses a lab congruence statement, equation, spacer stack or scenario (§3). The minutes fit the spec's 30 per lesson; 2.3's 35 reflects the proof bench. |
| 4 | Timing | **NEEDS REVISION** (I2) | All four total 50 (2.1 and 2.4: 5/3/8/7/7/7/8/5; 2.2: 5/3/7/8/7/7/8/5; 2.3: 5/3/7/7/7/8/7/6). Practice climbs concept → standard → MTB → challenge and starts at the guided level. But three stages can't be done in their minutes (I2). |
| 5 | Curriculum | **PASS** (see I1) | Every course-map skill is an objective and is taught: 2.1 `inductive`, `counterexamples`, `deductive`; 2.2 `if-then`, `related-conditionals`, `truth-values`; 2.3 `properties-of-equality`, `two-column`, `paragraph-proofs`; 2.4 `write-congruence`, `corresponding-parts`, `cpctc`. Standards re-read on thecorestandards.org on 2026-12-16: MP3, HSG-CO.A.1, HSG-CO.B.7, HSG-CO.C.9 and HSA-REI.A.1 exist and fit (§5). Warm-up `from` ids are real earlier topics, and no item uses its own lesson's content. One `from` names a topic that didn't teach the item's content (I1). |
| 6 | Sport honesty | **PASS** (nit N5) | MTB practice is 15–17% in every plan. Every trail, bike-park, club, shop, ramp and race item says "fictional", and each `mtb.assumptions` says so too. The gauge's rules, the hub-width rule and Park Tool's role match brief F3–F11, with the non-affiliation line. No brand appears as a fictional one. One caveat in 2.4 goes beyond the brief (N5). |
| 7 | Access | **PASS** (nit N4; see I1) | Support, extension and ELL notes are concrete: a three-box card, a printed kiln log with a marking column, pre-cut p / not p strips, a form card, proof strips, a property card with a picture per move, three-color letter positions and sentence frames for each topic. Vocabulary is defined before use, apart from the midpoint (I1). Every figure has a caption that works as a text alternative. |
| 8 | Technical and privacy | **PASS** (nits N3, N8) | Build: 85 files, 79 lessons, no schema errors. check-site: 838/839; its one FAIL is a Unit 3 artefact of the shared build, not a Unit 2 finding (§5). Renders: 8 of 8 clean. The public `lessons.json` entries and the four generated pages hold no answer (0 of 194 answer strings). The SQL strips every answer field the plans use. The unit report holds no answers. No kept field gives an answer; three hints come close (N3). |

## 2. Findings

### Blockers

None.

### Important

- **I1. The midpoint is new in 2.2, but it is used as retrieval.**
  - 2.2 `warmup[3]` asks for half of a segment from its midpoint, with `from: 'geo.segments-and-angles'`. Unit 1 never taught the midpoint. It isn't a course-map skill of that topic, the Drawing Board lab never mentions it, and the Unit 1 plans use the word once, in one challenge item. For most students the warm-up's self-marked answer is their first sight of the definition.
  - The definition then carries weight. The lab's Lesson 2 asks for the midpoint's biconditional definition (`cs-bicond-def`, with `missing-condition` and `example-not-definition` traps), and the 2.2 review question and 2.3's proofs build on it. 2.2's `homework.before` cites warm-up 4 as where it's taught. 2.2 has no midpoint vocabulary entry; 2.3 has one, a day later.
  - A warm-up is meant to be retrieval of earlier topics (P1, P2). This item isn't.
  - **Fix (owner's choice):**
    - (a) **Teach it in 2.2:** add a midpoint entry to 2.2's vocabulary (a point on the segment that splits it into two equal parts), and in Teach 3, beside the linear-pair definition, say that a midpoint's definition has two conditions (no lab item is worked). Replace warm-up 4 with a Unit 1 segment-addition or angle-naming item.
    - (b) **Keep the warm-up, make it honest:** set its `from` to `'prior'`, add the vocabulary entry, and add a sentence to the warm-up stage's `teach` saying that this item introduces the definition the unit uses.
- **I2. Three stages hold more than their minutes** (P3).
  - **2.2 Teach 3 (7 minutes):** the false-only-when rule, the right-angles example (five steps, tested with real angles), the circles figure, the biconditional, the linear-pair definition and the example-that-isn't-a-definition, three named slips, two why-questions, and a 4-part check with thinking time. That is nearer 9–10 minutes.
  - **2.2 guided practice (7 minutes):** the stage gives "about a minute each" to Examples 3 and 4. But Example 3 has three parts, two of them full conditional sentences to write and judge against the riders' data. With the model, the together example, comparing and revealing, it is about 9 minutes.
  - **2.3 guided practice (8 minutes):** 1 minute for a five-line think-aloud proof, 2 for Proof 3, then 5 for students' own proof: 3 minutes writing, a partner compare and repair, and a class check of one student's proof line by line. It is about 10 minutes. 2.3's exit (three items in 4 minutes, one a four-line proof, plus a 2-minute launch) is also tight. The planner already flagged 2.3 as tight (open question 1).
  - **Fix (owner's choice):**
    - (a) **Move work out:** in 2.2, take the biconditional and definitions part of Teach 3 into Guided example 2 (already a biconditional and a definition), keeping a one-line pointer in Teach 3. Cut 2.2's Guided example 3 to two parts (the statement and its converse) and move the contrapositive part into practice. In 2.3, take the owner's two-day option from the plan's own note (stop after Teach 3, start day two with Proof 3).
    - (b) **Rebalance in one day:** in 2.2, swap Teach 2 and Teach 3's minutes (Teach 3 gets 8) and drop Guided example 4 to practice. In 2.3, take 1 minute from the activity (drop the 2-minute share to 1) and 1 from Teach 1, give 2 to guided practice, and make the class check of a student's proof part of the next day's warm-up.

### Nits

- **N1. Three lab traps are taught only through a misconceptions row.**
  - 2.1: the halving traps (`whole-not-half`, `quarter`) from the lab's first item and its knowledge check. No class item has a halving pattern.
  - 2.2: `overgeneral` ("sometimes" read as "always"), in the lab's R5 converse item. It appears only in the foundation's note and a misconceptions row, not in a stage, check or practice item.
  - The unit report lists all three as taught.
  - **Fix:** in 2.1, add one standard practice item with a halving table in a non-bike context. In 2.2, add one practice item where a source says "can sometimes" and a student claims "always", with a counterexample from the source. Neither should use a lab number.
- **N2. Two check parts are answered by what was just said** (P5).
  - 2.3 Teach 2 check (b) asks why a particular reason can't be right. Teach 2's `teach` has just said what a proof never does and named the slip.
  - 2.4 Teach 3 check (c) repeats the question Teach 2 asked aloud about whether the reason runs backward (it also appears in the vocabulary, `practice[1]` and `practice[10]`).
  - 2.2 `practice[10]` (a challenge) is answered by one sentence of the foundation's "Which relatives agree?" paragraph, so it isn't a stretch.
  - **Fix:** swap 2.3 (b) for a new circular line in a different proof. Replace 2.4 (c) with a transfer item (for example, which of two given facts CPCTC can produce). Change 2.2 `practice[10]` to a case where students must find the relationship themselves, such as a statement whose inverse is given as true.
- **N3. Three kept hints point at a verdict.** `lesson_without_answers()` keeps every `ifWrong` and `expect`. None states an answer, but three come close:
  - 2.1 Teach 2 `ifWrong` for (d), which all but states the count it asks for
  - 2.1 Teach 3 `ifWrong` for (c), which sends the student to look for a sentence that the rule doesn't contain
  - 2.2's warm-up stage `expect`, which names the idea that settles warm-up item 2
  - **Fix (optional):** word each by the method. For example: "If (d) is wrong, ask what 'every' promises"; "If (c) is wrong, ask which words of each rule the fact matches"; "The library item is a rule read backward: ask what the rule promises, and in which direction."
- **N4. 2.2 Teach 1 check (c) has more than one right form.** An instruction sentence can take its condition from more than one part of the sentence (the place, or the object), and the answer key gives only one of them. The foundation's microwave row and the lab's `cs-ifthen-1` model the object. A teacher marking with the key may reject a right answer. **Fix:** add the other form to the answer, and "accept either if the meaning is unchanged".
- **N5. 2.4 `mtb.assumptions` goes beyond the brief.** "Many modern ones aren't symmetric on purpose" isn't in the research brief. F8 only says frames can work with larger errors, and the brief avoids wheel dish on purpose. **Fix:** "Real frames have small differences between the left and right sides, and a gauge reading is checked against the manufacturer's tolerances (F8)", or drop the clause.
- **N6. The lab's Lesson 1 predict-first clashes with 2.1's launch.** 2.1's launch keeps "can't tell yet" open as a reasonable vote, and Teach 1 teaches why. The lab's predict-first (frames 7–10) stores "Can't tell until we check" as not right, and it counts in the lab's prediction tally. A student who learned the lesson well can lose that one. **Fix in the plan:** one line in 2.1's homework assignment: "The lab's first prediction marks one option as right after the log is revealed; if you chose 'can't tell', say why in class." The lab fix is in §4.
- **N7. 2.3's Proof 2 has the same shape as the lab's center-line proof** (optional). Rows 3–6 of Proof 2 use the same four reasons, in the same order, as the lab's `gp-proof-3` rows 2–5, with other letters and one extra midpoint step. `practice[9]` repeats the shape again. The theorem has to be taught, and the lab states it in the prompt, so this is teaching, not a pre-empted item. **Optional fix:** in Proof 2, give the equidistant point first and the midpoint second, so that the lab's version isn't a relabelling.
- **N8. Unit report corrections.**
  - §3 still says the build, check-site and render were "Not run" and "No figure has been seen rendered", above the main session's section that ran them.
  - §3 and §5: HSA-REI.A.1 is now confirmed (§5 here).
  - §2 trap lists: mark `quarter`, `whole-not-half` (2.1) and `overgeneral` (2.2) as taught only in a misconceptions row until N1 is fixed.
  - §2 2.2 "Lab need" table: add the midpoint definition (I1).
  - §4 item 5: the repeated statement is on 6 of the lab's 108 Lesson 4 practice sheets.

## 3. Lab fit, lesson by lesson

| Lab lesson (route), spec minutes | Graded items, then the sheet | Trap codes (lesson + all sheets) | Taught in class | Gaps |
|---|---|---|---|---|
| 1 The Log (#log), 30 | 10 (a pattern number, a log choice, two counterexamples, a "does it prove?", five rule items) + a written answer + 3 checks; a predict-first; 1 per log sheet (40) | affirm-conclusion, converse-assumed, counter-fits, counter-misses-hypothesis, guide-misread, ignore-rule, ind-ded, inverse-assumed, irrelevant-fact, left-right, misread-log, no-deduction, one-case-true, pattern-is-proof, quarter, whole-not-half | All 16 named. Conjectures from a table (activity), counterexamples that meet the hypothesis (Teach 2), two rules on one reading and "under" at its boundary (Guided example 1), syllogism and backward reasoning (Teach 3, Guided example 3), inductive or deductive (Guided example 2). The gauge words, R1–R6 and F-numbers are in the assignment. | N1 (halving), N6 |
| 2 The Rules (#rules), 30 | 13 + a written contrapositive + 3 checks; a predict-first; 1 per rule sheet (24) | contra-differs, converse-assumed, counter-fits, counter-misses-hypothesis, example-not-definition, guide-misread, half-negated, ignore-rule, inverse-assumed, inverse-contra, irrelevant-fact, missing-condition, one-case-true, overgeneral, swap-hyp-concl | All 15 named. If-then form for an instruction and for a condition that comes last (Teach 1), the three relatives including parts that already say "not" (Teach 2, check, exit), the "one part negated" slip, which matches the lab's distractor (Guided example 4), truth against a table (activity), biconditionals and missing conditions (Teach 3, Guided example 2). | I1 (midpoint), N1 (overgeneral) |
| 3 The Proof (#proof), 30 (plan: 35) | 12 (four property names, two half-widths, three proof benches, a spacer-stack equation and its property, a paragraph choice) + a written paragraph proof + 3 checks; a predict-first; 2 per hub sheet (55) | add-not-subtract, circular, cpctc-backwards, divide-first, doubled, missing-reason, pattern-is-proof, quarter, symmetric-transitive, whole-not-half, wrong-property | All 11. The lab's reason names (the plan's table says "the names the lab uses"), "of Equality" and "of Congruence", combining like terms as a reason, the converse of the perpendicular bisector theorem with the two-points postulate, subtract-then-divide with halves as decimals, and the CPCTC trap (a misconceptions row says it is the next lesson's). | N7 |
| 4 The Mirror (#mirror), 30 | 12 (two typed statements, four part choices, four CPCTC numbers, a proof, a "NOT" choice) + a written paragraph + 3 checks; a predict-first; 2 per frame sheet (108) | added-sides, alphabetical, by-picture, circular, cpctc-backwards, non-corresponding, order-mismatch, sign-slip, supplement, wrong-property, x-not-angle | All 11. Typing with the keys or `=~`, sides without a bar, m∠, the shared side, set-equal-not-add, "y" as the variable (Guided example 1 uses y, like the lab's length item). | none |

**Final.** Alignment Inspector (12 items, pass mark 10 on the first try) uses only codes taught across the four plans. No plan sets it, which is the planner's open question 3.

**No lab item in class.**
- **Statements:** 26 congruence statements in the plans against 41 in the lab (lessons, all 108 practice sheets, the final's rounds). None has the same matching, apart from the lab's △HSL ≅ △HSR in 2.4's homework review, which is there on purpose.
- **Equations:** none of the class's seven angle or side equations is a lab equation on a reachable sheet. One class exit equation is in the lab's pool of possible CPCTC equations, but no sheet ever draws it.
- **Spacer stacks and numbers:** no class equation matches a spacer stack, a hub or a half-width. Five class numbers coincide with values in the lab's 100–160 mm range, but they are angles and equation values, not hubs.
- **Scenarios and phrases:** the stories are a kiln log, a pool, a juice plant, a school, a library, a microwave, trails, a bike park, a club, a ramp, a rack and pennants. None is the lab's shop, log, gauge, hubs or frames. The shared six-word phrases are definitions, theorem and property names, and the homework launch quoting the lab's hook.

## 4. The planner's lab problems, re-checked in the code

| # | Planner's claim | Reviewer's finding |
|---|---|---|
| 1 | Counterexample practice gives itself away | **Confirmed.** On all 40 Lesson 1 log sheets, the right answer is the same position in the log, and the prompt says the conjecture fits every frame before it. The spec's A6 builds this in. In all four final rounds, the conjecture is picked to fit the first four frames, so the only possible counterexample is the frame the prompt says "arrives". **Lab fix:** let the counterexample fall anywhere in the log, and drop "it fits frames 1–5" from the sheet prompt; in the final, pick the conjecture on all five frames. This needs a spec addendum. |
| 2 | Lesson 3 never leaves a statement blank, and never asks for a whole proof | **Confirmed.** Every proof row's blank is a reason (`gp-proof-1`–`3`, `kc-gp-3`, and `cg-proof` in Lesson 4). The spec's A6 asks for "some statements or reasons blank … or from a statement bank". The plan covers both in class (Proof 3, Guided example 3, the exit ticket). **Lab fix:** add statement blanks to one proof, as the spec says. |
| 3 | A Lesson 1 predict-first marks "can't tell" as wrong | **Confirmed.** The predict-first step stores "Can't tell until we check" as not right, and the prediction tally counts it. That sits against the lesson's own point (N6). **Lab fix:** mark that option as right too, or leave the step unjudged. |
| 4 | `need-many-counters` is unused | **Confirmed.** It is in the misconception list and the "Patterns and counterexamples" slip group, but no lesson item, practice sheet or final item carries it. **Lab fix:** give one distractor that code (for example in `lr-enough` or `lr-counter-1`), or drop it from the list. The plans teach it anyway (2.1 Teach 2). |
| 5 | One practice letter set can repeat a lesson statement | **Confirmed, with a count.** The lesson's △PQR ≅ △XZY appears on 6 of the 108 Lesson 4 practice sheets (the part asked varies). **Lab fix:** skip that permutation in `CG_PART`. |
| 6 | Written answers reach a class teacher only if students bring them | **Confirmed.** They are saved for a tutor and printed on the student's report. Each plan asks students to bring them, and the follow-ups use them. |

## 5. Check outputs (pasted; answer values omitted)

```
$ export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH

$ node scripts/build-teacher-curriculum.mjs          (run by the main session on 2026-12-16, Units 2 and 3 together)
wrote 85 files and private-content/build/teacher-lessons.json (79 lessons). Upload with: node scripts/admin.mjs lessons-upload

$ node scripts/check-site.mjs                        (same build)
NOTE  Frame the Line: 5 of 5 photo credits are still blank (logic/film.js)
FAIL  Every topic in the current quarter (2) has a published lesson plan  (6 missing: geo.triangle-classification,
      geo.triangle-angle-relationships, geo.triangle-congruence, geo.similar-triangles, geo.pythagorean-theorem,
      geo.special-right-triangles)
838/839 checks passed.
  The one FAIL is six Unit 3 topics. It exists only because Unit 3's published plans were swapped out for
  this shared build. In the normal state check-site passes 839/839. It isn't a Unit 2 finding.

$ node scripts/lesson-plan-render.mjs <plans> …     (main session, from disk)
ok   logical-reasoning       desktop/phone  sections 12, figures 0, overflow false, raw markup none, wide math none
ok   conditional-statements  desktop/phone  sections 12, figures 1, …
ok   geometric-proofs        desktop/phone  sections 12, figures 2, …
ok   congruence-statements   desktop/phone  sections 12, figures 2, …
8 of 8 renders clean.

$ node private-content/lesson-plans/geo/checks/u2.mjs    (planner's, comparison only)
Geometry Unit 2 plan checks: 659 passed, 0 failed

$ node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/geo/u2-reasoning-and-proof.mjs center-line
(all four topics: calculations also in the lab: none; decimals also in the lab: none)
No calculations shared with the lab.

$ node scripts/lesson-plan-scan.mjs <plans> center-line lesson-specifications/reports/lesson-plans/geo-u2-plans.md --kept
4 plans, 182 answer strings, 12770 lab strings, 1 report(s)
FAIL: 0
READ (judge in context; private, don’t paste into a report): 0
(kept text printed for all four plans and read in full: no answer; N3's three hints are the closest)

$ node scripts/lesson-plan-scan.mjs <plans> center-line <unit report> --phrases
FAIL: 0
READ: 120, all "phrase shared with the lab": definitions (inductive reasoning, counterexample, the three relatives,
  truth values, biconditional), property and theorem names, the slip names, and the homework launches quoting the
  lab's hooks. Judged fine: shared wording between class and lab is intended.

$ node scripts/test-center-line.mjs
(2 trap values sit inside the kit's 1.5% window of their answer without equalling it; the answer is checked first.)
Center Line: 124 passed, 0 failed.

$ node review-geo-u2/math.mjs                    (reviewer's own; kit logic.js, congruence.js, frac.js)
geo.logical-reasoning       5/3/8/7/7/7/8/5 = 50 | warm 4 | checks 3 | guided model>together>try>try | practice 12 mtb 17% | exit 3 | review 2 | hw 30
geo.conditional-statements  5/3/7/8/7/7/8/5 = 50 | warm 4 | checks 3 | guided model>together>try>try | practice 12 mtb 17% | exit 3 | review 2 | hw 30
geo.geometric-proofs        5/3/7/7/7/8/7/6 = 50 | warm 4 | checks 3 | guided model>together>try      | practice 12 mtb 17% | exit 3 | review 2 | hw 35
geo.congruence-statements   5/3/8/7/7/7/8/5 = 50 | warm 4 | checks 3 | guided model>together>try>try | practice 13 mtb 15% | exit 3 | review 2 | hw 30
kiln activity statements: the three families recomputed with logic.js; each matches the activity answer
399 passed, 0 failed

$ node review-geo-u2/lab.mjs                     (2,832 lab strings)
log     16 codes | rules 15 codes | proof 11 codes | mirror 11 codes | final 22 codes (all among the above)
MISCONCEPTIONS 40 unused: need-many-counters
p-lr-log: one right position on all 40 sheets | f-lr-counter: one right position in all four rounds
proof blank kinds: reason
practice repeats the lesson's PQR/XZY statement: 6 sheet(s)
class statements 26, lab statements 41, shared: the lab's own HSL/HSR (homework review, by design)
class angle/side equations also a lab equation: none
class equations in the lab's CPCTC pool (reachable or not): 1 (never drawn by a sheet)
class a, b, right side matching a lab spacer stack: none
class item numbers equal to a lab hub width or half-width: 5 (angles and equation values, not hubs)
lab scenario words outside the launch, homework and mtb: none ("gauge" in 2.1 is the fictional trail mud gauge)

$ node review-geo-u2/strip.mjs
answer-like fields used: warmup.a, stages.check.a, guided.steps, guided.answer, practice.a, exit.a, exit.why,
  activity.answers, homework.review.a, resources.challenge.a
answer strings 194 | whole answers in public lessons.json or the 4 pages: 0 | whole answers in kept text: 0
answer clauses found in kept text: 18, all read by hand: the plan's own rules quoted in a question, property and
  theorem names taught in the foundation, a given repeated from its own question, or Proof 1's teaching line
answer-only numbers in the public entries: none (all four topics)
public entries hold: id, title, hook, minutes, summary, standards, objectives, question, mtb, activity (title,
  objective, materials), counts, format, warm-up count, homework (lab, minutes, assign, why)

checkLesson() from content/teacher-curriculum/schema.mjs: [] for all four plans
```

| Check | Result |
|---|---|
| SQL `lesson_without_answers()` | Strips every answer field the plans use: `warmup.a`, `stages[].check.a`, `guided.steps` and `guided.answer`, `practice.a`, `exit.a` and `exit.why`, `activity.answers`, `homework.review.a`, `resources.challenge.a`. No `work` field is used. It keeps the foundation (including its worked examples, by design), `teach`, `expect`, `ask`, `ifWrong`, `investigate`, `homework.before`, `followup` and the rest of `resources`. N3 is the only concern there. |
| Standards | Re-read on thecorestandards.org on 2026-12-16 (the site opened this time). **HSA-REI.A.1** is "Explain each step in solving a simple equation as following from the equality of numbers asserted at the previous step, starting from the assumption that the original equation has a solution. Construct a viable argument to justify a solution method." (https://www.thecorestandards.org/Math/Content/HSA/REI/). It fits 2.3's equations-with-reasons. HSG-CO.A.1 (precise definitions), HSG-CO.B.7 (congruent if and only if corresponding parts are congruent) and HSG-CO.C.9 (including points on a perpendicular bisector being exactly those equidistant from the endpoints) were re-read on the HSG/CO page. MP3 was confirmed for the lab's spec on 2026-12-08. |
| Figures | Circles (2.2): the "ends in 0" circle sits inside "divisible by 5", and each number label lies in its stated region (checked by coordinates). Four points (2.3): A, B, C, D in order, one mark on AB and on CD. Perpendicular bisector (2.3): W at the midpoint with single marks, J equidistant with double marks, the dashed line through J and W. Congruent triangles (2.4): the right triangle is the left one reflected, and the marks match the stated pairs. Shared side (2.4): the parallelogram's two triangles are congruent in the stated order. All were viewed at desktop and phone width, and a phone crop of 2.3's properties table reads cleanly. |
| Unit report | No answers found (read by hand, and the scan: FAIL 0, READ 0). Corrections in N8. |
| This review | Read by hand for answers: none. Numbers here are counts, minutes, percentages, standards codes, item positions and the lab's own public labels. |
| Git | `private-content/` is ignored. Nothing was staged, and no file was changed apart from this one. |

## 6. What wasn't verified

- **The lab as a student:** not played in a browser. Every lesson item, all 227 practice sheets and the four final rounds were generated in Node, and the lesson pages were read in code. The night loads were judged from item counts and the spec's minutes.
- **Timing:** judged from the content, not from a lesson taught in class.
- **Renders:** the main session's run was used (8 of 8 clean). Every figure screenshot was viewed, plus one phone crop. The full-page screenshots weren't read end to end.
- **The build and check-site:** not run by the reviewer (shared-tree rule). The main session's outputs are pasted above, and the reviewer checked the public JSON and the generated pages from that build.
- **The live SQL:** no live-Supabase suite was run. The stripping was simulated from the function's text.
- **Earlier-topic plans:** that Unit 1 never taught the midpoint was checked in the Unit 1 plans, the Drawing Board code and the course map (I1). The Algebra 1 warm-up sources were checked only to see that the topic ids exist.

## 7. Proposed fixes (awaiting the owner)

1. **I1:** choose option (a) or (b).
2. **I2:** choose option (a) or (b) for each lesson (2.2 and 2.3 can differ). 2.3's option (a) answers the planner's open question 1.
3. **Nits N1–N8** as written. N3 and N7 are optional; N8 changes only the unit report.
4. **Lab problems (§4):** these go to the lab workflow, with a spec addendum for item 1. They don't block the plans.

All plan fixes go in the private plans. After the fixes:
- rebuild and re-run check-site (with Unit 3's published plans in place: 839/839 expected)
- re-run `checks/u2.mjs`, the overlap and scan scripts, and this review's `math.mjs`, `lab.mjs` and `strip.mjs`
- re-render the changed plans
- append the results here

Then sign-off (Gate Q) by the owner. The planner's other open questions still stand: 35 minutes for the 2.3 homework (the reviewer agrees: it fits the proof bench), whether to set Alignment Inspector as the unit assessment, and using the converse of the perpendicular bisector theorem before it can be proved (the plan labels it clearly; the reviewer agrees with the default).

## 8. Approved fixes applied (2026-12-16)

> No answers in this section either: fixes are paraphrased.

**The owner's approval, verbatim:** "approve option a for all Geometry fixes". So option (a) was taken for I1 and for I2 (both 2.2 and 2.3), and every nit N1–N8 was applied as proposed in §2 and §7. N3 and N7 were optional, and "all" took them too. Every change is in the private plans (`private-content/lesson-plans/geo/u2-reasoning-and-proof.mjs`) and their check script (`checks/u2.mjs`). All four plans stay `status: 'review'`: Gate Q is still the owner's.

### What changed

| Finding | Plan and field | What was done |
|---|---|---|
| **I1** (a) | 2.2 `vocab`, `foundation`, `warmup[3]`, Guided example 2, warm-up stage `expect`, `homework.before` | A **Midpoint** entry was added to 2.2's vocabulary: a point on the segment that splits it into two equal parts, with its two conditions named. The foundation's definitions paragraph says that the midpoint's definition has two conditions, beside the linear pair. Guided example 2 says it aloud too (that is where the definitions part of Teach 3 moved under I2; no lab item is worked). Warm-up 4 is now a Unit 1 **segment-addition** item (an expression for each part and the whole, with `from: 'geo.segments-and-angles'`), and it is real retrieval. Nothing earlier taught the midpoint, so no warm-up item could retrieve it. `homework.before` now cites the vocabulary, the foundation and Guided example 2 for the midpoint, not warm-up 4. |
| **I2** (a), 2.2 | Teach 3, guided stage, `guided[1]`, `guided[2]`, `practice` | Teach 3 keeps the false-only-when rule, the right-angles example, the circles figure and a one-line pointer to "if and only if". The biconditional, testing a definition both ways (the linear pair), the midpoint's two conditions, "an example isn't a definition", the why-question on definitions and the missing-condition slip all moved into **Guided example 2**. It gains a part (b) that tests a definition both ways; this was the old check (d), which left the Teach 3 check. The Teach 3 check now has three parts. **Guided example 3** has two parts (the statement and its converse). Its contrapositive part is now an MTB practice item, which also asks whether the riders had to be checked at all. The minutes follow the moved work: Teach 3 goes from 7 to 6, and the guided stage from 7 to 8, with a minute budget per example written into its `teach`. New stage minutes: 5/3/7/8/6/8/8/5 = 50. |
| **I2** (a), 2.3 | `stages`, `resources.notes`, `summary` | The topic now takes **two class periods**, which was the plan's own two-day option. The 50-minute timeline is **day 1**: warm-up 5, launch 3, Teach 1–3 at 8 minutes each (more room, the same content), the modeled equation (Guided example 1) and one practice item to try (4), independent practice on properties and reasons (9), and a day-1 close (5) with a new whiteboard check (three steps to name; answers in the plan's `check.a`). **Day 2** starts with Proof 3, as the note said. It is a 50-minute timeline in `resources.notes`: warm-up, Proof 3 together, the students' own proof (now 12 minutes: writing, partner repair and the class check line by line), the activity, practice, the exit ticket (6 minutes) and the homework launch. A "what to expect" note for day 2 follows it. The lab is set after day 2. The public `summary` says the topic takes two class periods. |
| **N1** | 2.1 `practice[3]` (new), `homework.before`; 2.2 `practice[8]` (new) | 2.1 has a new standard item: a halving table in a fictional park, not about bikes. Students write a conjecture and predict a new case, and the answer names both halving slips. 2.2 has a new standard item: a fictional museum sign says "can sometimes", a student turns it into "always", and the sign itself supplies the counterexample. No lab number or scenario is used (the overlap and scan runs are below). |
| **N2** | 2.3 Teach 2 check (b); 2.4 Teach 3 check (c); 2.2 challenge | 2.3 (b) is now a new short argument, about other points, in which students must find the circular line themselves. 2.4 (c) is now a transfer item: from one congruence statement, students choose which of two facts CPCTC can give, and say why the other can't. 2.2's old challenge (inverse false, so converse?) was replaced by one in which the inverse is given as true. Students must show which relative must then be true, using the two moves, and build an example in which the statement itself is false. |
| **N3** | 2.1 Teach 2 and Teach 3 `ifWrong`; 2.2 warm-up stage `expect` | All three are reworded by the method, following the review's wording ("ask what 'every' promises"; "ask which words of each rule the fact matches"; "a rule read backward: ask what the rule promises, and in which direction"). |
| **N4** | 2.2 Teach 1 check (c) answer | The second right form (with the condition taken from the object) and "accept either if the meaning is unchanged" were added. |
| **N5** | 2.4 `mtb.assumptions` | The unsourced clause was replaced by the brief's F8 point: real frames have small left-right differences, and a gauge reading is checked against the frame manufacturer's tolerances. |
| **N6** | 2.1 `homework.assign`, `homework.followup` | The review's line was added to the assignment: the lab's first prediction marks one option as right after the log is revealed, and anyone who chose "can't tell" says why in class. A follow-up asks those students to explain, which links to Teach 1. |
| **N7** | 2.3 Proof 2 (foundation table), Teach 3 check and `expect` | The equidistant point comes first and the midpoint second. The reason sequence no longer contains the lab's centre-line proof as a run: the check script now tests this. The Teach 3 answer and its `expect` follow the new line numbers. |
| **N8** | the unit report | **Not applied.** This session was told not to edit the planner's unit report. The corrections are recorded here as errata, so that the owner (or the next session that may edit it) can carry them over. See the list below. |

**Errata for `geo-u2-plans.md` (N8, plus what these fixes changed):**
- §3: the "Not run" build, check-site and render lines are stale (the main session ran them; §5 above).
- §3 and §5: HSA-REI.A.1 is confirmed (§5 above).
- §2 2.1 and 2.2 trap lists: `quarter`, `whole-not-half` and `overgeneral` are now taught in a practice item each (N1), not only in a misconceptions row.
- §2 2.2 arc: warm-up 4 is now segment addition (Unit 1), not a midpoint. The "Lab need" table should add the midpoint definition (vocabulary, foundation, Guided example 2).
- §1: 2.2's minutes are now 5/3/7/8/6/8/8/5. 2.3 is now two class periods, and its day-1 minutes are 5/3/8/8/8/4/9/5 (day 2 is in its notes). This answers the planner's open question 1 (§5 there).
- §1 counts: 2.1 has 13 practice items, and 2.2 has 14 (3 MTB, 21%). 2.3 has four checks (the day-1 close adds one).
- §4 item 5: the repeated statement is on 6 of the lab's 108 Lesson 4 practice sheets.

### For the owner

1. **How 2.3's two days are stored (a decision).** Format 2 holds one 50-minute timeline per topic (`checkFormat2` requires `minutes: 50`), and it has no field for a second day. So day 1 is the timeline, and day 2 is a timeline written into the teacher notes. The public page will still say "50 minutes" (the summary now says "two class periods"). If you want day 2 as a real timeline, the plan format needs a change (for example, a `days` field), which is outside this fix. A quarter's pacing that counts one class period per topic also gains a day.
2. **Re-runs that weren't done here:** the shared build and check-site (another session runs them), the renders (`lesson-plan-render.mjs`) of the changed plans, and this review's own `math.mjs`, `lab.mjs` and `strip.mjs`. The planner's `checks/u2.mjs` was extended to recompute every number added or changed (below).
3. **Gate Q:** sign-off is still yours.

### Check outputs (pasted; answer values omitted)

```
$ export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH

$ node private-content/lesson-plans/geo/checks/u2.mjs
Geometry Unit 2 plan checks: 702 passed, 0 failed
  (was 659 before the fixes. New checks: the halving table and its prediction; the segment-addition warm-up;
  the moved definition test in Guided example 2 and the three-part Teach 3 check; the two-part Guided example 3
  and its contrapositive in practice (sentence from logic.js); the museum sign's counterexample; the new
  challenge (inverse ⇔ converse over all 16 truth tables, the statement free to go either way, and its number
  example through logic.js); Proof 2 in its new order on 200 random figures, with no four-reason run shared with
  the lab's centre-line proof; the new circular-line item; the day-1 close; day 2's minutes totalling 50; the
  CPCTC transfer item through congruence.js)

$ node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/geo/u2-reasoning-and-proof.mjs center-line
geo.logical-reasoning       calculations also in the lab: none   decimals also in the lab: none
geo.conditional-statements  calculations also in the lab: none   decimals also in the lab: none
geo.geometric-proofs        calculations also in the lab: none   decimals also in the lab: none
geo.congruence-statements   calculations also in the lab: none   decimals also in the lab: none
No calculations shared with the lab.

$ node scripts/lesson-plan-scan.mjs private-content/lesson-plans/geo/u2-reasoning-and-proof.mjs center-line
4 plans, 186 answer strings, 12770 lab strings, 0 report(s)
FAIL: 0
READ: 0
  (A first run had READ 1: a slip value quoted in the new halving item's answer matched a number in the
  kiln log, a coincidence. The answer now names the slips in words, and the re-run is clean.)

$ node scripts/lesson-plan-scan.mjs <plans> center-line lesson-specifications/reports/lesson-plans/geo-u2-plans.md --kept
4 plans, 186 answer strings, 12770 lab strings, 1 report(s)
FAIL: 0
READ: 0
  (kept text printed for all four plans and read in full, including every new expect, ifWrong, follow-up and
  the two day-2 notes: no answer and no verdict)

$ node scripts/lesson-plan-scan.mjs <plans> center-line lesson-specifications/reports/lesson-plans/geo-u2-plans.md --phrases
FAIL: 0
READ: 120, all "phrase shared with the lab": the same kinds as in §5 (definitions, property and theorem names,
  slip names, the homework launch quoting the lab's hook). Judged fine. The new midpoint wording isn't among them.

$ node scripts/lesson-plan-scan.mjs <plans> center-line <unit report> <this review, with §8>
4 plans, 186 answer strings, 12770 lab strings, 2 report(s)
FAIL: 0
READ: 0

$ node scratchpad/geo-u2-fix/validate.mjs        (checkLesson() from content/teacher-curriculum/schema.mjs, with each topic)
geo.logical-reasoning:       [] | 5/3/8/7/7/7/8/5 = 50 | status review | practice 13, mtb 15% | checks 3
geo.conditional-statements:  [] | 5/3/7/8/6/8/8/5 = 50 | status review | practice 14, mtb 21% | checks 3
geo.geometric-proofs:        [] | 5/3/8/8/8/4/9/5 = 50 | status review | practice 12, mtb 17% | checks 4
geo.congruence-statements:   [] | 5/3/8/7/7/7/8/5 = 50 | status review | practice 13, mtb 15% | checks 3
checkLesson: no errors in any plan
```

| Check | Result |
|---|---|
| Warm-up `from` ids | The only new one is `geo.segments-and-angles` (Unit 1, skill `segment-addition` in the course map). |
| Sport honesty | The only changed real-world sentence is N5, now taken from brief F8. The new items are fictional and say so. |
| This section | Read by hand for answers: none. The numbers here are counts, minutes, percentages and finding labels. |
| Git | Only `private-content/` files (git-ignored) and this report were changed. Nothing was staged or committed. The build and check-site were not run (shared-tree rule). |

### Unit report errata applied (main session, 2026-12-16)

The N8 errata above, and what the fixes changed, are now in `geo-u2-plans.md`:
- §1: 2.3 is marked as two class periods; the minutes are updated; the practice and check counts are corrected.
- §2: 2.2's warm-up and Teach 3 lines are updated; the midpoint is a new lab-need row; the N1 practice items are noted on the trap lists; 2.3 has a line on how the two days split.
- §3: the stale "Not run" and HSA-REI.A.1 lines are corrected, and the 702-check result is added.
- §4 item 5: 6 of the lab's 108 sheets.
- §5 question 1: answered.

## 9. Re-check after fixes (2026-12-16)

> No answers in this section: every item is paraphrased. Numbers here are counts, minutes, percentages, item positions and finding labels.

An independent re-checker read every changed field in the private plans against §2 (what the review asked) and §8 (what the fix helper says it did). It wrote its own script (`scratchpad/geo-u2-recheck/recheck.mjs`, kit `logic.js`, `congruence.js` and `frac.js`, plus the lab's own `CENTER_ROWS`), and didn't rely on `checks/u2.mjs`. It didn't run the build or check-site (shared tree). The main session's results are used for those: build 85 files and 79 lessons with no schema errors, check-site 855/855, renders 8 of 8 clean at desktop and phone.

### Finding by finding

| Finding | Result | Evidence |
|---|---|---|
| **I1** (a) | **Confirmed** | 2.2 now has a Midpoint vocabulary entry naming both conditions. The foundation's definitions paragraph and Guided example 2 both state the two conditions, and no lab item is worked. Warm-up 4 is a Unit 1 segment-addition item (`from: 'geo.segments-and-angles'`, a real Unit 1 topic whose course-map skills include `segment-addition`). It doesn't mention the midpoint. Its numbers were recomputed: the unknown, the asked length and the other part are all positive and sum to the whole. `homework.before` now cites the vocabulary, the foundation and Guided example 2. The 2.2 lab review question on the midpoint's two conditions is now backed by teaching. 2.3's first warm-up item, a contrapositive about a midpoint, is now real retrieval. |
| **I2** (a), 2.2 | **Confirmed, with a small residual (R3 below)** | Teach 3 is 6 minutes. It keeps the false-only-when rule, the right-angles example, the circles figure and a one-line pointer to "if and only if", and its check has three parts. The old part about testing a definition both ways is now Guided example 2 (b). Guided example 3 has two parts. Its contrapositive is now MTB practice item 12, and `logic.js` gives that item's sentence and truth value over the 20 riders (the sign is true, the converse is broken by exactly the Creek Line riders in full-face helmets, and the contrapositive holds). Minutes: 5/3/7/8/6/8/8/5 = 50. The guided stage's written budget (1.5 + 2.5 + about 2 + 1.5) is 7.5 of its 8 minutes. |
| **I2** (a), 2.3 | **Confirmed** | Day 1 is 5/3/8/8/8/4/9/5 = 50. Teach 1–3 are 8 minutes each, then the modeled equation plus one practice item (4), properties practice (9), and a day-1 close with a new three-part whiteboard check (5). The close's numbers were recomputed. Day 2, in `resources.notes`, totals 50 (5 + 7 + 12 + 10 + 7 + 6 + 3). Its internal splits also add up: the own proof is 4 + 3 + 5 = 12, and the activity is 3 + 4 + 3 = 10. The practice items each day cites exist and match their description (day 1: items 1, 2, 3 and 5, with item 4 in guided; day 2: items 6–8). The exit ticket now has 6 minutes, on day 2. The public `summary` says two class periods. Read as a teacher, the split works: day 1 is properties, reading a proof and supplying reasons; day 2 is missing statements, writing a proof, judging paragraphs and the exit ticket; the lab follows day 2. See R2 for one missing signpost. |
| **N1** | **Confirmed** | 2.1 practice item 4 is a non-bike halving table in a fictional park. The table's halves and the prediction were recomputed, and the answer names both slips in words. It is the 4th item, as `homework.before` says. 2.2 practice item 9 is a fictional museum sign that says "sometimes"; modeled with `logic.js` over visitors and days, the student's "always" version has a counterexample of the kind the answer gives. Neither uses a lab number or scenario. The lab's halving item is about hubs, and its only "sometimes" is the cold-set quote. "Bench" occurs in the lab only as "proof bench". |
| **N2** | **Confirmed** | 2.3 Teach 2 check (b) is a new argument about other points, in which a line takes the goal as given. Students must find that line themselves, and the repair in the key was recomputed. 2.4 Teach 3 check (c) is a transfer item: both partners were recomputed with `congruence.js`, and the key agrees. In 2.2 the old challenge was replaced by "the inverse is true". Through `logic.js`, the inverse and the converse agree in all 16 possible sets of case types. The key's example statement is false over 1–200 while its inverse (and converse) hold. Part (a)'s fact is still stated in the foundation, but "show why with the two moves" and part (b) make it a real stretch. That is the form §2 asked for. |
| **N3** | **Confirmed** | The three kept hints are reworded by the method (read in the `--kept` output). The 2.2 warm-up `expect` uses the review's own wording, which still names the idea behind warm-up item 2. It is a hint, not an answer; see R4 (optional). |
| **N4** | **Confirmed** | The second right form and "accept either if the meaning is unchanged" are in the key. |
| **N5** | **Confirmed** | 2.4 `mtb.assumptions` now says what brief F8 supports: small left-right differences, checked against the frame manufacturer's tolerances. The unsourced clause is gone. |
| **N6** | **Confirmed** | The line is in 2.1's `homework.assign`, and a follow-up links back to Teach 1. |
| **N7** | **Confirmed** | Proof 2 now gives the equidistant point first and the midpoint second. Coordinates check the figure: both points are equidistant from the ends, and the dashed line is the perpendicular bisector. The Teach 3 key matches the new rows, and the `expect` now points at the right line numbers. One reason in the projected list is still unused, as the teach says. The lab's four blank reasons no longer appear as a contiguous run. They still appear in order with one extra row between them, which is unavoidable, because the theorem has to be taught. |
| **N8** | **Confirmed** | The unit report now matches the plans. §1 has 2.3 as two periods, all four minute rows, and practice counts 13/14/12/13 with 2/3/2/2 MTB, which matches the plans. §2 has 2.2's new warm-up and Teach 3 lines, the midpoint lab-need row, the N1 notes on the trap lines and 2.3's days line. §3 has the 702 result, HSA-REI.A.1 and the stale "Not run" line corrected. §4 item 5 says 6 of 108. §5 question 1 is answered. §3's quoted scan line (182 answer strings) is the planner's pre-fix run; the current count is 186. That is harmless history. |

### New problems (ranked; none blocks)

- **R1. 2.3 day-1 guided `expect` names the wrong first move** (nit, introduced by the fix). The new day-1 guided stage uses practice item 4. That item's constant is subtracted, so its first step undoes a subtraction. But the `expect` says some students "divide before they subtract". **Fix:** "Some divide first. Ask what undoes the − 12, and why it comes first."
- **R2. The day-1 timeline doesn't say where day 2 is** (nit). The guided and close stages mention day 2, but nothing in the timeline says that day 2's 50-minute plan is in the Teaching notes card under Teacher resources, far down the page. **Fix:** add to the day-1 close `teach`: "Day 2's 50-minute timeline is in the teaching notes (Teacher resources)."
- **R3. 2.2's guided stage is still slightly full** (nit; I2 is mostly resolved). Example 2's 2.5 minutes now carry part (a) with three steps, the definitions step (linear pair, midpoint, an example isn't a definition, the why-question) and part (b). That is nearer 3.5 minutes, so the stage runs about 8.5–9 of 8. Teach 3 at 6 minutes is also at its limit. The overrun is about a minute, down from the 4–5 minutes found in §2. **Optional fix:** take 1 minute from the activity's whole-class discussion (8 → 7) and give the guided stage 9, or cut the definitions step in Example 2 to the midpoint sentence (the linear pair is already worked in the foundation).
- **R4. One N3 hint still points at its verdict** (optional). The 2.2 warm-up `expect` begins by calling the library item a rule read backward. That is the wording the review proposed, and it gives no answer, but a teacher without key access can infer the verdict. **Optional fix:** "For the library item, ask what the rule promises, and in which direction."

### Checks (actual output; answer values omitted)

```
$ export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH

$ node scratchpad/geo-u2-recheck/recheck.mjs        (re-checker's own; kit logic.js, congruence.js, frac.js; lab CENTER_ROWS)
geo.logical-reasoning        5/3/8/7/7/7/8/5 = 50 | practice 13 mtb 2 15% | checks 3 | status review
geo.conditional-statements   5/3/7/8/6/8/8/5 = 50 | practice 14 mtb 3 21% | checks 3 | status review
geo.geometric-proofs         5/3/8/8/8/4/9/5 = 50 | practice 12 mtb 2 17% | checks 4 | status review
geo.congruence-statements    5/3/8/7/7/7/8/5 = 50 | practice 13 mtb 2 15% | checks 3 | status review
2.2 guided minute budget mentions [ 1.5, 2.5, 1.5 ] (examples 3 and 4: "about a minute each")
2.3 day 2 Warm-up 5 | Proof 3 7 | Your own proof 12 | Class activity 10 | Practice 7 | Exit ticket 6 | Homework launch 3 = 50
  class reasons Given > Converse > Given > Definition > Converse > Through
  lab reasons   Given > Converse > Given > Converse > Through
re-check: 302 passed, 0 failed

$ node scratchpad/geo-u2-recheck/schema.mjs         (checkLesson(L, topic) as the build calls it)
all four plans: []   | every warm-up `from` id is a real topic (none 'prior', none its own lesson)

$ node private-content/lesson-plans/geo/checks/u2.mjs   (planner's, comparison only)
Geometry Unit 2 plan checks: 702 passed, 0 failed

$ node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/geo/u2-reasoning-and-proof.mjs center-line
geo.logical-reasoning / conditional-statements / geometric-proofs / congruence-statements:
  calculations also in the lab: none   decimals also in the lab (check context): none
No calculations shared with the lab.

$ node scripts/lesson-plan-scan.mjs private-content/lesson-plans/geo/u2-reasoning-and-proof.mjs center-line \
    lesson-specifications/reports/lesson-plans/geo-u2-plans.md lesson-specifications/reports/lesson-plans/geo-u2-plans-review.md --kept
4 plans, 186 answer strings, 12770 lab strings, 2 report(s)
FAIL: 0
READ (judge in context; private, don’t paste into a report): 0
  (kept text for all four plans read in full, including the two day-2 notes and every new expect, ifWrong and
  follow-up: no answer; R4 is the closest to a verdict. That run was on the review before this section; the
  section was then read by hand for answers: none)
```

| Check | Result |
|---|---|
| Stage minutes | All four timelines total 50; 2.3's day 2 totals 50 too. |
| Moved work fits | 2.3, yes on both days. 2.2, about a minute over in guided practice (R3). |
| New items vs the lab | No new item reuses a lab number, equation, congruence statement, scenario or wording (overlap, scan, and a search of the lab's code for each new item's scenario words). |
| Warm-ups | Every item retrieves an earlier topic. 2.3's day-2 warm-up (in the notes) re-asks day 1, which is right for a two-day topic. |
| Reports | The unit report and this review were read by hand and scanned: no answers. |
| Git | Only this section was added. Nothing was staged or committed. `private-content/` wasn't served or changed. |

### Verdict

**Ready for Gate Q.** Every approved fix (I1, I2 for both lessons, N1–N8) was applied as approved and checks out. The math in every new or changed item was recomputed independently, and all of it is correct. The four new problems are nits, R3 and R4 are optional, and none is a blocker or an important finding. R1 and R2 are one-line wording changes in the private plans that the owner may want before sign-off. They don't change any answer, number or minute, so they need no re-review, only a re-run of `checks/u2.mjs` and the scan. Sign-off is the owner's.

### Re-check nits applied (2026-12-16)

> No answers here: changes are paraphrased, and the numbers are minutes and counts.

The owner approved all four re-check nits ("yes, apply all the Geometry ... fixes"). A helper applied them in the private plans (`geo/u2-reasoning-and-proof.mjs`); all four plans stay `status: 'review'`. Nothing else was changed, and no lab was edited.

| Nit | What changed |
|---|---|
| **R1** | 2.3, day-1 guided stage `expect`: it now says some students divide first, and asks what undoes the constant term and why that comes first. That matches Practice 4, whose first step undoes a subtraction. |
| **R2** | 2.3, day-1 close `teach`: a new sentence says that day 2's 50-minute timeline is in the teaching notes (Teacher resources). |
| **R3** | 2.2: the class activity gives a minute to guided practice. The stages are now 5/3/7/8/6/9/7/5 = 50. In the guided `teach`, Example 2 is now budgeted at about 3.5 minutes (written budget about 8.5 of 9). In the activity `teach`, the whole-class discussion of the investigate questions is now the last 2 minutes (5 in groups, then collecting and discussing). The unit report's §1 minutes row for 2.2 was updated to match. |
| **R4** | 2.2, warm-up `expect`: it no longer calls the library item a rule read backward. It asks what the rule promises, and in which direction. |

**Checks (re-run 2026-12-16; answer values omitted)**

```
$ node private-content/lesson-plans/geo/checks/u2.mjs
Geometry Unit 2 plan checks: 702 passed, 0 failed

$ node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/geo/u2-reasoning-and-proof.mjs center-line
all four topics: calculations also in the lab: none   decimals also in the lab: none
No calculations shared with the lab.

$ node scripts/lesson-plan-scan.mjs private-content/lesson-plans/geo/u2-reasoning-and-proof.mjs center-line \
    lesson-specifications/reports/lesson-plans/geo-u2-plans.md lesson-specifications/reports/lesson-plans/geo-u2-plans-review.md --kept
4 plans, 186 answer strings, 12770 lab strings, 2 report(s)
FAIL: 0
READ: 0   (the changed expect and teach lines were read in the kept text: no answer)

checkLesson(L, topic), as the build calls it, on all four plans: [] (no errors)
```

Not run here: the build and check-site (shared tree; the main session runs them). Nothing was staged or committed. Gate Q sign-off is the owner's.
