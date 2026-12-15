---
course: alg1
unit: 6
stage: lesson-plans-review
status: signed-off
verdict: needs-revision (fixes applied; re-check fixes R1–R4 applied)
reviewed_on: 2026-12-15
fixes_approved: "approve all fixes, option a" (2026-12-15); "approve all fixes" (R1–R4, 2026-12-15)
signed_off_by: owner
signed_off_on: 2026-12-15
sign_off_note: "Unit 6 plans signed off"
plans: private-content/lesson-plans/alg1/u6-exponents-and-exponential-relationships.mjs   # git-ignored
planning_report: lesson-specifications/reports/lesson-plans/alg1-u6-plans.md
lab: learning-lab/project-evolve/ (stages #prototype, #testlab, #launch, #market)
---

# Algebra 1 Unit 6: Exponents and Exponential Relationships, lesson plans review

> No answers in this file. The repository is public, and the answers live only in the private plans.

**Verdict: NEEDS REVISION.** There is no blocker. Every answer was recomputed and is correct. But four important findings need fixing before sign-off:
- **The homework schedule.** With daily lessons, the review nights pile onto the next unit's homework. Unit 5's review nights land on 6.1–6.4's homework nights, and Unit 6's land on Unit 7's.
- **Unstripped teacher notes give away check answers.** These are in 6.3 and 6.4 (and, in smaller ways, 6.2). Unverified teachers can see them.
- **6.1's find-the-mistake "try" uses a lab Stage 1 item.** It uses the same product, letter-blind, that students meet in that night's homework.
- **6.1 is over-full.** Its Teach 3, class activity and homework launch hold more than their minutes allow.

**How the review was done:**
- The reviewer was independent. It didn't read the planner's scratchpad scripts and didn't use `checks/u6.mjs` as its math check. It ran that script only to compare: 321 passed.
- Every Project Evolve item was read in `logic/questions.js`. That covers the four stages, the addendum's worked examples and knowledge checks, all six sheets of the four practice generators, and the four certification rounds. Also read: `evolve.js` (activity order, the badge rule and the predictions), the kit's `powers.js` and `scinot.js` (how answers are read and what is sent back), the spec `EVOLVE.md` and `project-evolve-addendum-1.md`.
- The reviewer's own scripts are in its scratchpad (`review-u6/`):
  - `math.mjs`: the math check
  - `overlap.mjs`: a letter-blind shape scan
  - `traps.mjs`: a trap-code census
  - `leak.mjs`: a leak scan
  - `render.mjs`: a render from disk

## 1. Ratings

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Math | **PASS** | 269 of 269 assertions match, recomputed with the kit's `mono`/`monoEq`, `fpow`, `Frac`, `parseSci` and `normalize`. They cover every warm-up, launch, foundation example and table, check, card verdict and fix, guided step, practice item, exit item, homework review, challenge and the coin model. The extension tasks were checked for solvability. A control run with three changed values fails all three. Notation is consistent. |
| 2 | Evidence alignment | **PASS** (nits N3, N5) | Each plan has a 4-item retrieval warm-up plus 2 minutes for the last lab's review. Each has two or three whole-class whiteboard checks with wait time and what to do if many miss. Guided practice fades from model to together to try, with a find-the-mistake. There are why-questions, linked representations (factors written out, the base-3 table, place value, tables and graphs), a misconception table and a 3-item exit. Nits: two "try" examples have their key step already on the board (N3), and 6.2's warm-up is almost all yesterday's topic (N5). |
| 3 | Lab fit | **NEEDS REVISION** (I1, I3; nits N1, N2, N7) | `homework.lab` is `project-evolve`, and the stage for each topic is right. Every trap code each stage uses is taught in that topic's plan (§3). Every night split falls on a real lab activity heading. Every review question comes from night 1. But the review nights stack onto other homework across units (I1). 6.1's "try" example is a lab Stage 1 item (I3). Several near-echoes remain (N1, N2). |
| 4 | Timing | **NEEDS REVISION** (I4; I1 for homework load) | All four plans total 50. The per-night minutes fit the lab's own labels: 75–85 over 3 nights, 55–65 over 2, and 40–50 over 2 for each of the last two stages. 6.2, 6.3 and 6.4 are full but feasible. 6.1's Teach 3, activity and homework launch are over-full. |
| 5 | Curriculum | **PASS** | Every course-map skill is an objective and is taught. That's 3 skills for each of the four topics, including `half-life-style` as the table-based target. All eight standards codes exist and fit: the text was read on thecorestandards.org (8.EE, HSA-SSE, HSF-LE, HSF-IF). HSA-SSE.A.2 is a loose fit for exponent rewriting but acceptable. Every warm-up `from` is a real earlier topic id or `prior`. |
| 6 | Sport honesty | **PASS** | MTB items are 15–18% of practice in each plan (2 of 13, 2 of 12, 2 of 11 and 2 of 11). Every count, price, rate and measurement is labelled made-up or simplified. Real-world statements are general: CAD scaling, rigs that log readings, and percentage depreciation as a simplification. They agree with the lab's `TEST_NOTE`, `MARKET_NOTE` and spec, which also cites the real rig context. No real brand appears. |
| 7 | Access | **PASS** (nit N4) | Support, extension and ELL notes are concrete and specific to each topic: factor strips, a place-value chart, rate–factor cards, sentence frames. Lab words are glossed: brackets, CAD, calibration block, test rig, bushing, seal, early-access waitlist, campaign, depreciation, retention factor. Both graphs have plain-words captions. Nit: calculators are never mentioned (N4). |
| 8 | Technical and privacy | **NEEDS REVISION** (I2) | The build passes, and check-site passes 837/837. 0 of 176 answer strings appear in `lessons.json` or the four public pages. The SQL strips every answer field the plans use. Renders: 8 of 8 have 0 errors and no overflow. But several `check.ifWrong` and activity notes, which the SQL doesn't strip, give away assessed answers to unverified teachers (I2). |

## 2. Findings

### Blockers

None.

### Important

- **I1. The review nights stack onto the next unit's homework (all four `homework.assign`, the `NIGHTS` text, 6.4 `homework.followup[1]`, unit report §1).**
  - Unit 5 (signed off) sets its four night-2 parts "after 5.4 and its night 1, one a night". With daily lessons, those nights are 6.1–6.4's homework nights.
  - Each Unit 6 plan also says "Set night 1 tonight". So on each of those four evenings a student has an Uplift review night (about 25–30 minutes) plus a Project Evolve night 1 (25–30 minutes). That is 50–60 minutes of lab a night, against P11's 15–35.
  - Unit 6 then does the same to Unit 7: its five review nights fall on the evenings of Unit 7's first five lessons. 6.4's follow-up says "Unit 7 begins next", without saying how the two fit together.
  - The schedule is coherent inside the unit, but not across units. Neither the plans nor the unit report mentions the overlap with Unit 5.
  - **Fix (owner's choice):** record one cross-unit rule in the plans and the unit report. For example:
    - (a) review nights go on days with no new lab night, such as weekends or a unit review or assessment day
    - (b) the first lessons of a unit set no new lab night while the previous unit's review nights run, so their night 1s move into the review sequence
    - (c) a review night and a night 1 share one evening only if together they stay within about 35 minutes
  - Then reword `NIGHTS`, each `assign`, and 6.4's follow-up to match. Note it for Unit 5 as well, which has the same issue.
- **I2. Teacher notes that `lesson_without_answers()` doesn't strip give away check answers.** It strips `warmup.a`, `stages[].check.a`, `guided.steps/answer`, `practice.a/work`, `exit.a/why`, `activity.answers`, `homework.review.a` and `resources.challenge.a`. It doesn't strip `teach`, `expect`, `ifWrong`, `investigate`, `connection`, `outcomes` or `foundation`.
  - **6.3 Teach 2 `check.ifWrong` (the worst case):** every part of the check is a choice between two options, and the note names the wrong option of each, for example "If (a) picks …", "If (b) is called …" and "If (c) picks …". An unverified teacher can read all three answers off it.
  - **6.4 Teach 1 `check.ifWrong`:** the (c) line says which of the three models is wrongly called decay, which gives away its classification. The (b) line names the tempting wrong percent.
  - **Smaller cases:**
    - 6.2 Teach 2 `ifWrong` (a) says what to write on the board, which yields the answer's exponent.
    - 6.3 `activity.connection` says which card is "that trap", and the activity stage's `expect` describes the same card. Together they answer `investigate[0]`.
    - 6.4 `activity.outcomes` ("including the 'exactly at' case") hints at `investigate[1]`.
  - The planning report says no `expect`, `ifWrong` or `investigate` text gives part of an answer. That is not right.
  - **Fix:** word each `ifWrong` by the student's working, not by which option they chose. For example: "If (a) is wrong, ask for both tables' differences and ratios"; "If (c) is wrong, build the two 3-year tables side by side"; "If anyone misclassifies a model in (c), ask whether its number is multiplied each step or subtracted". Drop the card number from the 6.3 `connection`, and "exactly at" from the 6.4 outcome. Then read every unstripped field again.
- **I3. 6.1 `guided[3]` (Jo's swapped rules, a "try") uses lab Stage 1's `pp-3` product, letter-blind, with the factors swapped.**
  - Students do `pp-3` that night, in Activity 2 of night 1. The class therefore works that item's exact exponent arithmetic just beforehand.
  - The reviewer's letter-blind scan (`overlap.mjs`, 123 lab shapes) also finds smaller echoes:
    - 6.1 `activity.investigate[2]`'s product equals a Stage 1 practice-sheet item (sheet 3), with the factors swapped.
    - Teach 1's regrouping step has the same inner product as practice sheet 1.
    - Teach 2's worked step contains the certification's power-of-a-power law item.
    - The first step of `guided[0]` contains a practice-sheet power of a power.
  - The planning report's "after changing them: none" is not right.
  - **Fix:** give Jo's pair other exponents. The same pair must not be in `pp-1`–`pp-4` or in any `RULE_PRACTICE` product. Preferably change `investigate[2]`'s pair too. The inner-step echoes are optional.
- **I4. 6.1 holds more than its minutes allow.**
  - **Teach 3 (8 minutes):**
    - the base-3 table built as a class
    - the zero rule from the quotient rule
    - the "what is it attached to" trap
    - a negative exponent
    - two powers of ten as decimals
    - a quotient that comes out negative
    - a coefficient that stays on top
    - a negative inside a power of a power
    - a three-part check

    That is eight separate ideas plus a check.
  - **Class activity (5 minutes):** pairs mark 8 cards, fix the wrong ones and name a law on each "in about 3 minutes", which is about 20 seconds a card. Then three investigate questions in 2 minutes.
  - **Exit ticket and homework launch (5 minutes):** after a 3-minute exit, about 2 minutes are left for the typing demo (^, 1/, "Reads as", unsimplified answers sent back), two glosses, the three-night split, the later review nights and the badge rule.
  - **Fix:**
    - Move the negative-inside-a-power-of-a-power example and the second power of ten from Teach 3 into the guided stage or practice.
    - Cut the card set to 6, or have pairs fix only 3 cards of their choice.
    - Move the CAD and calibration-block glosses into the launch or the MTB connection.
    - Optionally take a minute from the 3-minute launch's argument. Keep the total at 50.

### Nits

- **N1. 6.2 near-echoes of lab Stage 2:**
  - `resources.challenge[1]` (readings times the time per reading, with the coefficient pair 4.0 and 3.0, then normalizing) mirrors the lab's own Stage 2 worked example in story, coefficients and the normalizing step.
  - Teach 2 check (a) uses the same coefficient pair and the same mixed-sign exponents as test-challenge item `tc-3`, with the exponents mirrored.
  - Teach 2's "easy case" has the coefficient pair of one practice sheet.
  - **Fix:** change the coefficients.
- **N2. Same structure and same answer as lab teaching items** (the planner's open question 4):
  - 6.4's foundation worked example uses the same rate, factor and "first year below" answer as the lab's Stage 4 worked example, which is in that night's Activity 1. Only the start and target differ.
  - 6.3 Teach 2 check (c) has the structure of knowledge check `kc-gr-3`.
  - 6.3 `practice[8]`'s "fictional trail apps" story echoes `kc-gr-2`.
  - Keeping the structure is reasonable, because it is the skill. Change 6.4's phone rate, so that the factor and the answer year differ from the lab's, and rename the 6.3 apps story.
- **N3. "Try" examples with their key step already on the board:**
  - 6.4 `guided[3]` (Lee): its rate is a column of the foundation's rate–factor table, which Teach 1 works.
  - 6.3 `guided[3]` (Sam): its rate is in Teach 1's spoken rate–factor list.
  - 6.1 Jo's contrast is Teach 2's `ask[0]` with one exponent changed.
  - 6.3 Teach 2 works activity card 6's exact "4% of the original" case.
  - **Fix:** change the rates in the tables or in the tries, and use another percent in Teach 2's example.
- **N4. Calculators are never mentioned.** 6.3 and 6.4 need powers such as cubes of 1.12 and 0.85, a fourth power of 1.1 and a tenth power of 0.9. Add "scientific calculators" to the 6.3 and 6.4 materials or teach text. Say whether 6.2's computations are by hand. Mention the lab's floating calculator in the homework launch.
- **N5. 6.2 warm-up:** three of the four items are from 6.1 and one is `prior`. Nothing comes from an earlier unit, which weakens P2. Swap one 6.1 item for a Unit 1–5 item, for example a percent or a decimal from Unit 1.
- **N6. 6.4 `practice[8]` (the MTB video):** "In which week after the first" can be read as the model's index or as the calendar week, which differ by one. Ask for the value of $w$, or say "how many weeks after the first week".
- **N7. 6.4:** the lab's Activity 5 asks what a bigger depreciation rate does to the curve and which rate keeps more. Class meets this only in the coin activity's `investigate[2]`, and `homework.before` doesn't list it. Add a line to Teach 1 ("bigger rate, smaller factor, faster fall") and to `homework.before`.
- **N8. 6.2 activity card B** is the exact number used in Teach 3 and in a misconception row, so ordering it becomes recall. Change card B.
- **N9. Planning report corrections:** after the fixes, correct these statements:
  - "no `expect`, `ifWrong` or `investigate` text gives part of an answer" (I2)
  - the letter-blind scan's "none" (I3)
  - §1 should say how the review nights fit the next unit's homework (I1)

## 3. Lab fit, stage by stage

| Stage | Lab lesson (graded items, plus 3 or 2 practice) | Trap codes used (census of stage, knowledge check and all 6 practice sheets) | Taught in class | Gaps |
|---|---|---|---|---|
| 1 #prototype | 41 + 3: cubes, base and exponent, the product rule (prediction and worked example), different bases, coefficients, the quotient rule (pairs cancelling), power of a power, power of a product, zero exponents (with and without parentheses, 0⁰), negative exponents (decimals, a fraction, a power of a power, why the base can't be 0), the design challenge (name the law, a written answer), and a knowledge check | times-exponent, base-exponent-swap, multiply-exponents, different-bases, add-coefficients, divide-exponents, add-in-power, outside-only, zero-is-zero, zero-coef, zero-zero, negative-value, decimal-count, denominator-zero, coefficient | All. base-exponent-swap is in the misconception table only, but the vocabulary and foundation separate base and exponent. | I3, I4 |
| 2 #testlab | 29 + 2: readings (× 60 × 60), small measurements, the converter, multiplying (prediction and worked example), normalizing, dividing (negative exponents), a standard-number answer, doubling, comparing and ordering, units, the test challenge, and a knowledge check | missing-conversion, not-normalized, decimal-count, coef-only, add-coefficients, exp-arith, lost-units, exp-sign | All. The answer formats (x10^, e, or a standard number with commas) match `parseSci`. | N1, N8 |
| 3 #launch | 22 + 2: the factor (not the rate), the model with tiles, the meaning of the start, the worked example, the table, $N(3)$, people rounded, linear against exponential (prediction, table, graph, words, why), reading three models' parts (rate in %), writing and evaluating a model, the simulator, and a knowledge check (one option is decay) | rate-as-factor, add-percent, linear-exponential, initial-factor-swap, times-exponent, indivisible, decimal-count, decay-multiplier | All | N2, N3 |
| 4 #market | 20 + 2: the retention factor, the model with tiles, the meaning of the factor, the "ever $0?" prediction and worked example, the table, a linear model, comparing at year 5, shapes, which model a table shows, the target (between, first, why not the midpoint), changing the rate, limitations, a written answer, and a knowledge check | rate-retention-swap, decay-multiplier, subtract-constant, initial-factor-swap, times-exponent, linear-exponential, exact-crossing, guaranteed-value | All. The effect of a bigger rate appears only in an investigate question (N7). | N2, N6, N7 |

The certification uses the same codes, all taught.

**Night splits.** Each split was checked against `evolve.js`:
- Stage 1 ends night 1 at Activity 4 "Power of a power", and night 2 at Activity 7.
- Stage 2 ends night 1 at Activity 4 "Multiplication".
- Stage 3 ends night 1 at Activity 3 "Linear or exponential?".
- Stage 4 ends night 1 at Activity 3 "Linear vs exponential decay".
- All eight review questions come from night 1. Their quoted lab numbers match the code.

**Homework launches.** These match the kit:
- `checkMonomial` sends back equal but unsimplified answers with a reason.
- The "Reads as" line exists for monomial, expression and scientific-notation inputs.
- The model boxes are labelled "N =" and "V =", with tiles.

## 4. Category 8 evidence (pasted outputs)

```
$ export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH

$ node scripts/build-teacher-curriculum.mjs
wrote 64 files and private-content/build/teacher-lessons.json (58 lessons). Upload with: node scripts/admin.mjs lessons-upload

$ node scripts/check-site.mjs
…
PASS  .gitignore covers .env, generated config and private-tools/

837/837 checks passed.

$ node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/alg1/u6-exponents-and-exponential-relationships.mjs project-evolve
alg1.exponent-rules
  calculations also in the lab: none
  decimals also in the lab (check context): 0.1
alg1.scientific-notation
  calculations also in the lab: none
  decimals also in the lab (check context): 5.0 6.0 3.0 2.0 3.5 1.8 4.0 4.5 1.5 1.3 1.1 5.5 2.5 9.0 3.2 1.2 1.25
alg1.exponential-growth
  calculations also in the lab: none
  decimals also in the lab (check context): 1.30 1.3 1.5 0.3 1.15 1.05 1.25 0.25 2.5 1.1 5.0
alg1.exponential-decay
  calculations also in the lab: none
  decimals also in the lab (check context): 0.70 0.3 0.5 0.15 0.85 0.75 1.25 0.25 1.15

No calculations shared with the lab.

$ node review-u6/math.mjs            (reviewer's own)
269 passed, 0 failed

$ node review-u6/overlap.mjs         (reviewer's own, letter-blind)
lab signatures: 123
alg1.exponent-rules       shared: 5 product / power-of-a-power shapes (I3; one is a scan artifact of a written-out expansion)
alg1.scientific-notation  shared: none (same coefficient pairs, different exponents: 2 — N1)
alg1.exponential-growth   shared: none
alg1.exponential-decay    shared: none

$ node private-content/lesson-plans/alg1/checks/u6.mjs   (planner's, run for comparison only)
321 passed, 0 failed
```

| Check | Result |
|---|---|
| Overlap script | Its text search misses the letter-blind and order-swapped matches in I3 and N1. The flagged decimals were read in context: coefficients and common factors used with other exponents, starts or stories. |
| Leak scan | 176 answer strings (every answer field) searched for: 0 in `content/teacher-curriculum/lessons.json` or the four `teacher-curriculum/algebra-1/*/index.html` pages. The public entries carry only `warmup` as a count and the homework's `lab`, `minutes`, `assign` and `why`. |
| SQL `lesson_without_answers()` | Strips every answer field the plans use (no `work` field is used). It doesn't strip `teach`, `expect`, `ifWrong`, `investigate`, `connection`, `outcomes` or `foundation` (I2). |
| Render (`render.mjs`, from the build bundle on disk, with requests to `/private` refused) | 8 of 8 renders (4 plans at 1280 px and 390 px): 12 sections each, 0 page errors, no horizontal overflow, no raw markup. 6.3 and 6.4 each have their graph. |
| Planning report | No answers found. |
| Git | `private-content/` is ignored. Nothing staged. The build reproduced the working tree's existing changes. |

## 5. What wasn't verified

- **The lab as a student:** not played in a browser. Lab items were read in code and generated in Node.
- **Rendering:** checked for errors, overflow and raw markup, not by eye. The graph colors and label placement weren't re-inspected in screenshots.
- **Research brief:** Project Evolve has no file in `curriculum/mtb-research/`. Claims were checked against the spec and the lab's data notes. The plans' sport claims are general and hedged.
- **Standards:** the wording was read on thecorestandards.org through a page summary, verbatim where quoted.
- **Timing:** judged from the content, not from a lesson taught in class.
- **Unit 5:** its plans weren't reviewed again. Only their homework text was read, for I1.

## 6. Proposed fixes (awaiting the owner's approval)

1. **I1:** choose a cross-unit review-night rule, (a), (b) or (c). Write it into the Unit 6 plans and the unit report, and note it for Unit 5.
2. **I2–I4:** as written in §2.
3. **Nits N1–N9:** as written.

All fixes go in the private plans, apart from the unit report notes (I1, N9). After the fixes:
- rebuild and re-run check-site
- re-run the reviewer's math, overlap and leak scripts
- read the unstripped fields again
- append the results here

Awaiting the owner's decision, then an independent re-check, then sign-off (Gate Q).

## 7. Fixes applied (2026-12-15)

The owner approved: "approve all fixes, option a". Each fix is in the private plans; no answers are quoted here.

| # | Fix |
|---|---|
| I1 | Option (a). The review nights go only on evenings with no new lab night (weekends, the unit review and test days), never on top of a lesson's night 1. This is written in `NIGHTS` (so in every `assign`), in 6.4's homework launch and follow-up (which now say not to stack the nights onto Unit 7's night 1s), and in the unit report §1. 6.1's `assign` applies the same rule to any Unit 5 review nights not yet done. Unit 5's published plans are unchanged; the unit report §5 raises this for the owner. |
| I2 | Every flagged `ifWrong` is now worded by the student's working, not by the option chosen: 6.3 Teach 2, 6.4 Teach 1, 6.2 Teach 2 (a), and also 6.1 Teach 3 (b) and 6.3 Teach 1. The 6.3 activity `connection`, its stage `expect` and a resources note no longer name the trap card. The 6.4 `outcomes` no longer mention the "exactly at" case. Every unstripped field was read again. |
| I3 | Jo's pair and `investigate[2]`'s pair are now pairs no lab product or power of a power uses. The inner steps in Teach 1, Teach 2 and `guided[0]` were changed as well. |
| I4 | 6.1's Teach 3 now covers 6 ideas in 7 minutes. The negative inside a power of a power and the second power of ten moved to the foundation and practice, and `homework.before` points there. The card set is down to 6 cards (about half a minute a card). The exit ticket and homework launch stage has 6 minutes. The total is still 50. |
| N1 | 6.2 `challenge[1]` is a new division story (a 3D printer's layers). Check (a) and the easy case have new coefficient pairs. |
| N2 | 6.4's phone example has a new rate, factor, target and answer year, and its graph was redrawn. The 6.3 "trail apps" story is now "online riding clubs". |
| N3 | 6.4's rate–factor table and 6.3's spoken rate list no longer contain Lee's or Sam's rate. Jo's pair now differs from Teach 2's question. Teach 2's "percent of the original" example uses another percent than card 6. |
| N4 | 6.3 and 6.4 Teach 1 tell students to use scientific calculators for the powers. 6.2 says its numbers are by hand. The 6.2, 6.3 and 6.4 launches mention the lab page's calculator button. |
| N5 | 6.2's warm-up swaps a 6.1 item for a Unit 2 item (`alg1.one-step-equations`) that previews dividing coefficients. |
| N6 | 6.4 `practice[8]` defines $w$ and asks for the first whole $w$. |
| N7 | 6.4's foundation and Teach 1 say that a bigger rate gives a smaller factor and a faster fall. `homework.before` lists it. |
| N8 | 6.2 activity card B is a new number. The order and the answers were rechecked. |
| N9 | The unit report was corrected: the no-spoilers claim (with a correction note in §3), the letter-blind scan history, the §1 schedule rule, and the 6.1 arc. |

Problems found and fixed while applying the fixes:
- The first replacement for `guided[0]` matched a lab power of a power, and one new check number was the lab worked example's. The reviewer's scan caught both, and both were changed.
- A bare dollar sign in the new 6.4 caption stopped the build. It now says "200 dollars".
- A long new 6.2 answer overflowed at phone width. It was split.

**Checks after the fixes:**

```
$ node private-content/lesson-plans/alg1/checks/u6.mjs        (planner's, updated for the new numbers)
325 passed, 0 failed
$ node scripts/build-teacher-curriculum.mjs
wrote 64 files and private-content/build/teacher-lessons.json (58 lessons). Upload with: node scripts/admin.mjs lessons-upload
$ node scripts/check-site.mjs
837/837 checks passed.
$ node scripts/lesson-plan-overlap.mjs <plans> project-evolve
No calculations shared with the lab.
$ node review-u6/overlap.mjs                                  (reviewer's letter-blind scan)
alg1.exponent-rules       shared: none
alg1.scientific-notation  shared: none
alg1.exponential-growth   shared: none
alg1.exponential-decay    shared: none
$ node u6-scan.mjs                                            (planner's letter-blind scan)
No shared expressions, scientific-notation numbers or models.
$ node review-u6/leak.mjs
answer strings 176 found in public output 0
$ strip simulation (fields lesson_without_answers() keeps)
2 left: the two "which is larger" items already noted (the answer is one of the two numbers asked about)
stage minutes: 6.1 5/3/9/8/7/7/5/6, 6.2 5/3/10/9/5/7/6/5, 6.3 5/4/11/10/8/7/5, 6.4 5/4/11/10/8/7/5 (50 each)
renders: 8/8 from disk, no console errors, nothing clipped; 6.4 graph checked in desktop and phone screenshots
```

The reviewer's `math.mjs` still passes (269/269), but it holds the draft's items. The new numbers are checked by the updated planner script, and need an independent recompute in the re-check.

Next: an independent re-check of these fixes, then sign-off (Gate Q).

## 8. Independent re-check (2026-12-15)

The re-checker read §2 and §7, then the plans, the unit report and the lab code directly. It did not rely on the planner's account or on `checks/u6.mjs` (run only for comparison). Its own scripts are in its scratchpad (`recheck-u6/`):
- `math.mjs`: an independent recompute of every changed or new numeric item, with the kit's `powers.js` (`mono`, `monoEq`, `fpow`), `scinot.js` (`parseSci`, `normalize`, `isNormal`) and `frac.js` (exact `Frac`). It also checks the answer text, the card verdicts and order, the graph's data against its caption, the years named in 6.4's Teach 2, and each plan's 50 minutes.
- `shapes.mjs`: a letter-blind search of all 49 exponent shapes in 6.1 (new and old) through the full lab text. That text covers every stage question, worked example, knowledge check, all six sheets of each practice generator, the four certification rounds, `evolve.js`, `workbench.js` and `labs.js`. Control shapes known to be in the lab were found, so the search works.
- `strip.mjs`: simulates `lesson_without_answers()` (read from `supabase/teacher-curriculum.sql`) and looks for each answer's tokens in the kept fields.
- `render2.mjs`: renders the four plans from the build bundle on disk, with requests to `/private` refused, and screenshots 6.4's graph.

### 8.1 Findings from the review

| # | Status | Evidence |
|---|---|---|
| I1 | **Fixed** | `NIGHTS` (and so every `assign`): later nights only after 6.4, only on evenings with no new lab night, never on top of a night 1. 6.1 `assign` applies the same rule to Unit 5's unfinished review nights. 6.4's homework launch and `followup[1]` name Unit 7's night 1s and the 50–60-minute load. Unit report §1 states the rule, and §5 raises Unit 5's published wording for the owner. The 6.1, 6.2 and 6.3 launches say the same. The wording is coherent. |
| I2 | **Fixed** | 6.3 Teach 2, 6.4 Teach 1 and 6.2 Teach 2 `ifWrong` are now worded by the student's working. 6.3's `connection`, activity-stage `expect` and notes no longer name the trap card. 6.4's `outcomes` no longer mention the "exactly at" case. Every kept field was read again, and the strip simulation finds no check, exit or activity answer in a kept field beyond coincidental short numbers and the N3-type echoes in 8.2. (The unit report still carries the "exactly at" phrase: see N9.) |
| I3 | **Fixed** | Jo's pair and `investigate[2]`'s pair are not in `pp-1`–`pp-4`, `RULE_PRACTICE` (any sheet), the knowledge check or the certification. The inner steps of Teach 1, Teach 2 and `guided[0]` match no lab shape. `shapes.mjs` has one hit: a negative-exponent example in Teach 3 and the foundation table, unchanged since the draft, has the same form as a lab practice sheet's *result*. That is a rule illustration, not an item. Optional. |
| I4 | **Fixed** | Teach 3 now holds six ideas in 7 minutes. The negative inside a power of a power is in practice, the longer powers of ten are in the foundation, and `homework.before` points to both. There are 6 cards (about half a minute each, then 2 minutes of investigate). The exit and launch stage has 6 minutes. The stages total 50. |
| N1 | **Fixed** | `challenge[1]` is a new 3D-printer division story. Check (a) and the easy case use coefficient pairs not in any lab operation (Stage 2, `tc-*`, `SCI_PRACTICE`, `FINAL_SETS`, worked example, knowledge check). |
| N2 | **Fixed** | 6.4's phone example has a different rate, factor, target and answer year from the lab's Stage 4 worked example and from every `DECAY_PRACTICE`, `FINAL_SETS` and knowledge-check model. 6.3 `practice[8]` is now "online riding clubs". (See R1 for a side effect of the new numbers.) |
| N3 | **Fixed** | 6.4's rate–factor table no longer has Lee's rate, and 6.3's spoken list no longer has Sam's. Jo's pair differs from Teach 2's `ask[0]`. Teach 2's "percent of the original" example uses a different percent from card 6. |
| N4 | **Fixed** | 6.3 and 6.4 Teach 1 name scientific calculators. 6.2's Teach 2 says it is by hand. The 6.2, 6.3 and 6.4 launches mention the lab page's calculator button. |
| N5 | **Fixed** | 6.2 `warmup[1]` is from `alg1.one-step-equations`, a real topic id (`content/classes/curriculum.mjs`). |
| N6 | **Fixed** | 6.4 `practice[8]` defines $w$ and asks for the first whole $w$. The answer agrees with the definition. |
| N7 | **Fixed** | The 6.4 foundation and Teach 1 say a bigger rate gives a smaller factor and a faster fall, and `homework.before` lists it. |
| N8 | **Fixed** | 6.2 card B is a new number, not Teach 3's or the misconception row's. The full order and the ninth card's place were recomputed and match the answers. |
| N9 | **Partly fixed** | The no-spoilers correction, the scan history, §1's schedule rule and 6.1's arc are corrected. Still stale in the unit report: (1) §2 6.4 "Then" says "Coin decay" includes an "exactly at the target" case, the hint I2 removed from the plan's `outcomes`. (2) §2 6.4 Principles P6 quotes a midpoint ask in years that no longer matches the plan's Teach 2 after the N2 change. (3) §2 6.2's warm-up arc and its "P1, P2: Unit 6.1 and prior knowledge" don't mention the new Unit 2 item from N5. (4) Minor: §1 says the schedule follows "option (b)" (Unit 5's planning option) next to the review's "I1, option (a)", which reads as a contradiction. |

### 8.2 New findings

**Blockers:** none.

**Important:**
- **R1. 6.4: the redrawn phone example's crossing sits on the midpoint, which weakens the "not the midpoint" teaching point** (foundation worked example step 4, the graph, Teach 2's teach text and `ask[1]`).
  - Teach 2 asks "is it exactly at the midpoint?", then says "Show the graph: the curve isn't a straight line, so halfway in time isn't halfway in value."
  - With the new numbers, the model's actual crossing of the target is within about 0.02 years of the midpoint of the two bracketing years. In the rendered graph (screenshots at 1280 px and 390 px) the curve visibly meets the dashed target line at the midpoint.
  - The statement is still true, but the graph the teacher points to looks like it says the opposite, at the step that prepares for the lab's `exact-crossing` trap. (The draft's numbers were also near their midpoint, about 0.09 years off. The new ones are closer.)
  - **Suggested fix:** lower the target by roughly 10% (for example), so that the same year is still the first below but the crossing is visibly about a quarter-year past the midpoint. Then update the target in the worked example's question, steps and answer, the graph's `hline` and label, the caption, Teach 2's text, and 6.4 `mtb`/notes if they name it. Re-run the math, overlap, leak and render checks. Alternatively, keep the numbers and change Teach 2 to argue from the table (unequal drops) rather than from the graph.

**Nits:**
- **R2. 6.3 `exit[0]`'s rate is in Teach 1's new spoken rate–factor list** (Teach 1 `teach`), so the exit ticket's factor step is already on the board. This is the N3 pattern, possibly introduced when the list was changed for N3. **Fix:** swap that list entry for a rate used nowhere else in 6.3 or the lab.
- **R3. 6.4 `exit[0]` uses the same percent as the launch and Teach 1's opening factor.** Its retention factor is worked aloud at the start of the lesson. This was probably in the draft too. **Fix (optional):** change the exit item's rate.
- **R4. Unit report staleness:** see N9 above. Fix the four items listed there.

### 8.3 Check outputs

```
$ export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH

$ node recheck-u6/math.mjs                      (re-checker's own, kit engines, current plans)
(two diagnostic console lines with values omitted here: no answers in this file)
163 passed, 0 failed

$ node recheck-u6/shapes.mjs                    (letter-blind, 49 6.1 shapes against the full lab text)
HIT: one Teach 3 rule example (unchanged since the draft; same form as a lab practice sheet's result)
shapes checked 49 hits 1

$ node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/alg1/u6-exponents-and-exponential-relationships.mjs project-evolve
alg1.exponent-rules        calculations also in the lab: none   decimals: 0.1
alg1.scientific-notation   calculations also in the lab: none   decimals: 5.0 6.0 3.0 2.0 4.5 9.0 1.8 4.0 3.5 1.3 1.1 5.5 1.5 2.5 3.2 1.2 1.25
alg1.exponential-growth    calculations also in the lab: none   decimals: 1.30 1.3 1.5 0.3 1.15 1.05 1.25 0.25 2.5 1.1 5.0
alg1.exponential-decay     calculations also in the lab: none   decimals: 0.5 0.15 0.85 0.75 1.25 0.25 1.15
No calculations shared with the lab.

$ node review-u6/overlap.mjs                    (original reviewer's letter-blind scan)
lab signatures: 123
alg1.exponent-rules class signatures 46 shared: none
alg1.scientific-notation class signatures 10 shared: none
alg1.exponential-growth class signatures 23 shared: none
alg1.exponential-decay class signatures 27 shared: none

$ node review-u6/math.mjs                       (draft items; not a check of the new numbers)
269 passed, 0 failed

$ node private-content/lesson-plans/alg1/checks/u6.mjs   (planner's, comparison only)
325 passed, 0 failed

$ node scripts/build-teacher-curriculum.mjs
wrote 64 files and private-content/build/teacher-lessons.json (58 lessons). Upload with: node scripts/admin.mjs lessons-upload
(git status identical before and after the build)

$ node scripts/check-site.mjs
837/837 checks passed.

$ node review-u6/leak.mjs
answer strings 176 found in public output 0

$ node recheck-u6/strip.mjs                     (lesson_without_answers() simulation)
no check, exit, guided, activity or challenge answer left in a kept field, apart from coincidental short
numbers (a coefficient or start value that also appears in another item's question) and R2/R3

$ node recheck-u6/render2.mjs                   (from disk, /private refused)
4 plans x 1280 px and 390 px: 12 sections each, 0 page errors, no horizontal overflow; 6.3 and 6.4 one graph each.
The only "$" flagged is the axis label "Modeled value ($)". 6.4 graph viewed in both screenshots: labels clear of
the lines; see R1.

Public files: a grep of the four public U6 pages, lessons.json, the unit report and this file for the new answers
(6.1 Jo, investigate, guided[0]; 6.2 checks, order, challenge; 6.3 clubs; 6.4 phone table, years, practice[8]): 0 hits.
```

### 8.4 Re-check verdict

**NEEDS REVISION.** Every finding from the review is fixed in the plans, and every changed number was recomputed independently and is correct. There are no new lab overlaps, the total is still 50 minutes for every plan, and nothing leaks to the public output. Two things remain before Gate Q:
- **R1 (important):** a one-number change to 6.4's target, with its graph, caption and text, so that the graph shows the crossing away from the midpoint.
- **N9 / R4:** four stale lines in the unit report.

R2 and R3 are optional nits. After the fixes, a quick confirmation is enough: re-run the math, the overlap scans, the leak scan and the 6.4 render. A full re-review isn't needed.

## 9. Re-check fixes applied (2026-12-15)

The owner approved all four re-check findings ("approve all fixes", 2026-12-15).

| Finding | Fix |
|---|---|
| R1 | 6.4's phone example: the target was lowered, so the model's crossing falls well past the midpoint between the two whole years (about 2.8 years, checked in the math script). The question, steps, answer, graph target line, label, caption and Teach 2 text were updated. The year the value first drops below is unchanged. |
| R2 | 6.3 Teach 1's rate list: the entry that matched the exit ticket's rate was replaced with a rate used nowhere else in 6.3 or the lab. |
| R3 | 6.4 exit ticket: the scooter's rate was changed so it no longer repeats the launch's rate. |
| R4 | Unit report: the schedule wording ("option (b)" beside "option (a)"), 6.2's warm-up list and its P1/P2 line, the coin activity's "exactly at the target" case, and 6.4's P6 midpoint year were corrected. |

**Checks after the fixes:**
- Planner math check: `326 passed, 0 failed` (one new check: the crossing is past the midpoint).
- `build-teacher-curriculum.mjs`: `wrote 64 files … (58 lessons)`.
- `check-site.mjs`: `837/837 checks passed.`
- `lesson-plan-overlap.mjs … project-evolve`: `No calculations shared with the lab.` The reviewer's signature scan: all four plans `shared: none`. The planner's scan: `No shared expressions, scientific-notation numbers or models.` The new numbers appear in the lab's code only as SVG pixel coordinates.
- Leak scan: 0 of 177 answer strings in public output. Strip simulation: only the 2 known "which is larger" items.
- Renders: 8 of 8 (four plans, desktop and phone), no errors, no overflow, nothing clipped. The 6.4 graph was looked at in screenshots: the curve meets the target line visibly past the midpoint, and the labels are clear.
