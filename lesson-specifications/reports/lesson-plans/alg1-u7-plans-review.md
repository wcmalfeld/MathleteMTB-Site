---
course: alg1
unit: 7
stage: lesson-plans-review
status: signed-off
verdict: fail (fixes applied; re-check fixes R1–R6 applied)
fixes_approved: "approve all fixes, option a" (2026-12-15); "approve all fixes" (R1–R6, 2026-12-15)
reviewed_on: 2026-12-15
plans: private-content/lesson-plans/alg1/u7-polynomials-and-factoring.mjs   # git-ignored
planning_report: lesson-specifications/reports/lesson-plans/alg1-u7-plans.md
lab: learning-lab/wrap-lab/ (stages #design, #expand, #cutsheet, #reverse)
signed_off_by: owner
signed_off_on: 2026-12-15
sign_off_note: "Unit 7 plans signed off"
---

# Algebra 1 Unit 7: Polynomials and Factoring, lesson plans review

> No answers in this file. The repository is public, and the answers live only in the private plans.

**Verdict: FAIL, by the rubric's rule.** Category 1 fails because of two pieces of wrong math in teacher-facing text. Both are one-line fixes:
- **B1.** A 7.4 misconception response names the wrong first term.
- **B2.** The 7.4 homework launch defines "over the integers" as "whole-number coefficients".

Every computed answer in the plans was recomputed and is correct. Four important findings also need fixing before sign-off:
- **I1.** 7.3 presents a three-term GCF result as "factored" when its bracket still factors. The plan's own definition of "complete", and the lab's answer box, would both reject it.
- **I2.** Unstripped `ifWrong`, `expect` and `investigate` text gives away check and activity answers to unverified teachers. This is the Unit 6 I2 pattern again.
- **I3.** Three assessed items are worked in class before students meet them: 7.3's "try" (Rosa), 7.2 Teach 1 check (c), and the set-up of 7.1 Teach 3 check (b).
- **I4.** 7.4 holds more than its minutes allow. Its Teach 3, the 4-minute activity, and the exit ticket with the homework launch are all over-full.

**How the review was done:**
- The reviewer was independent. It didn't read the planner's scratchpad scripts and didn't use `checks/u7.mjs` as its math check. It ran that script only to compare (582 passed). That script misses B1 and I1, because it doesn't pair prose responses or the foundation table with the kit's "complete" check.
- Every Wrap Lab item was read in `logic/questions.js`:
  - the four stages
  - all six sheets of each of the four practice generators
  - the four certification rounds
- Also read:
  - `wrap.js` (the activity order, predictions, tables and written responses)
  - `components/labs.js` (every preset and slider range)
  - `logic/workbench.js`, `logic/studio.js` and `main.js`
  - the kit's `factor.js` (`checkFactored`, `classify`, `factorQuadratic`)
  - the spec `WRAP_LAB.md` and `content/classes/activities.mjs`
- The reviewer's scripts are in its scratchpad (`review-u7/`):
  - `math.mjs`: question-and-answer pairs with the kit
  - `equalities.mjs`: every written equality chain
  - `overlap.mjs`: a letter-blind polynomial scan
  - `strip.mjs`: a simulation of `lesson_without_answers()`, plus a search for assessed items that are pre-worked
  - `leak.mjs`: a leak scan
  - `traps.mjs`: a trap-code census
  - `counts.mjs`: minutes, checks and practice mix
  - `render.mjs` and `formula.mjs`: renders from disk

## 1. Ratings

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Math | **FAIL** (B1, B2; I1; nits N1, N7) | `math.mjs` makes 338 assertions; 336 pass. They cover every warm-up, launch, foundation row and worked example, check, card verdict, guided step, practice item, exit item, homework review, challenge, extension and misconception row. The kit checks expansions with `samePoly`, factorizations by multiplying back plus `checkFactored`, and "doesn't factor" claims with `factorQuadratic`. The 2 failures are B1 and I1. `equalities.mjs` finds 110 true equality chains. Its 72 "not equal" results are all assignments ($x$ = a value, $a \times c$ = a number, each checked by hand) or slips meant to be wrong (misconceptions, activity cards, the find-the-mistake items), and each was confirmed false. B2 is a wrong definition in the homework launch. |
| 2 | Evidence alignment | **NEEDS REVISION** (I3; nit N1) | Each plan has a 4-item retrieval warm-up from real earlier topics, plus 2 minutes for the last lab's review questions. There are 3, 3, 2 and 3 all-student whiteboard checks with thinking time and an `ifWrong`, model → together → try → try, a find-the-mistake, why-questions, tiles, area model, grid and pair table linked to symbols, 6–7 misconceptions each, and 3–4 exit items. But three assessed items are pre-worked (I3), so they test recall rather than understanding. |
| 3 | Lab fit | **NEEDS REVISION** (B2; nits N2–N4, N6) | `homework.lab` is `wrap-lab`, and each topic maps to the right stage (`activities.mjs`). Every trap code each stage uses, and the kit's send-backs, is taught in that topic's plan (§3). Every review question quotes the lab correctly. No class item is a lab item: `overlap.mjs` checked 708 lab signatures against 1,585 class signatures, and its only hits are pattern formulas, the review questions (meant to quote the lab) and coincidental operands (N3). But the launch's gloss of the lab's "over the integers" is wrong (B2), several `homework.before` citations point to stages that don't hold the item (N4), and two class checks are the lab's own item templates (N2). |
| 4 | Timing | **NEEDS REVISION** (I4; nit N6) | All four plans total 50 (5/3/8/9/9/6/5/5; 5/3/9/8/9/6/5/5; 5/4/10/11/8/7/5; 5/3/10/9/8/6/4/5). 7.1–7.3 are full but feasible. 7.4's Teach 3 (8 minutes), activity (4 minutes) and exit with launch (5 minutes) are not. In every plan, a 6-minute guided stage and a 2-minute homework launch are tight. Practice climbs from concept to standard to MTB to challenge. |
| 5 | Curriculum | **PASS** | Every course-map skill is an objective and is taught: `classify-polynomials`, `add-polynomials` and `subtract-polynomials`; `multiply-binomials`, `special-products` and `multiply-polynomials`; `gcf`, `grouping` and `check-factoring`; `factor-x2-bx-c`, `factor-ax2-bx-c` and `special-patterns`. HSA-APR.A.1 fits 7.1–7.2 and HSA-SSE.A.2 fits 7.3–7.4. Every warm-up `from` is a real earlier topic id (`curriculum.mjs`, course map) or `prior`. |
| 6 | Sport honesty | **PASS** | MTB practice is 17%, 15%, 15% and 14% (2 of 12, 13, 13 and 14). The class stories (bike parks, a pump track, a trail crew, a wash pad, a shop display) are all labelled fictional, simplified or modeled. The three real-world statements (film cut into one panel per tube; a junction fitted in sections; panels cut from sheets) match the lab's own photo captions in `studio.js`. Wrap Lab has no research brief in `curriculum/mtb-research/`. No brand appears. |
| 7 | Access | **PASS** (nit N8) | Support, extension and ELL notes are concrete and topic-specific: paper tiles, a like-terms table, area-model and grid templates, a GCF organizer, a grouping template, a factor-pair table, and sentence frames. Lab words are glossed: brackets, panel card, design units, film stock, batch, graphics order, region, strip, cut sheet, reverse-engineer. There are no figures, so no alternative text is needed. Nit: UK spellings (N8). |
| 8 | Technical and privacy | **NEEDS REVISION** (I2; nit N5) | The build passes, and check-site passes 837/837. 0 of 437 answer strings appear in `lessons.json`, the four public pages or the unit report. (The one string match is the notation $a \times c$, not an answer.) The SQL strips every answer field the plans use. Renders: 8 of 8 have 0 errors, no page overflow and no raw markup, and no heading holds math. But unstripped fields give away answers (I2), and two formula blocks hide most of their content in a scroll box (N5). |

## 2. Findings

### Blockers

- **B1. 7.4 `resources.misconceptions[2]` (factoring as if $a = 1$): the response names the wrong first term.**
  - The row's example is the foundation's worked example. The response says to multiply back and compare first terms, but the "not …" term it quotes isn't that trinomial's first term. It is left over from an earlier draft's example.
  - A teacher reading it aloud would tell students something false.
  - **Fix:** quote the worked example's own leading term in the response.
- **B2. 7.4 homework launch (`stages[7].teach`): "“over the integers” means with whole-number coefficients" is wrong.**
  - Integers include negatives. Almost every factorization in the lesson, and in the lab's Stage 4, has a negative coefficient.
  - A student told "whole-number coefficients" the night of the lab could decide that a factorization with a minus sign "doesn't count", or that a trinomial "doesn't factor over the integers" when it does.
  - The vocabulary entry ("integer coefficients") is right, so the launch contradicts the plan.
  - **Fix:** "means with integer coefficients (positive or negative whole numbers)".

### Important

- **I1. 7.3: the three-term GCF example is called "factored", but its bracket still factors** (foundation table row 4, Teach 1 `teach`).
  - 7.3's vocabulary defines "Factored completely" as "No factor can be factored further". Objective 3 asks students to say whether a factorization is complete.
  - The kit's `checkFactored` (the lab's answer box) sends this exact answer back with `not-fully-factored`. The reviewer's `math.mjs` confirms this.
  - Students learn "GCF out = done" on the very day "complete" is defined. In 7.4, the same move is then treated as incomplete (`guided[0]`, the misconception "not factoring completely").
  - **Fix (owner's choice):**
    - (a) Change the example's constant so the bracket is a trinomial that doesn't factor. Re-run the overlap scan.
    - (b) Keep it, rename the table's column "GCF factored out", and add a line to Teach 1: "complete for today's GCF; tomorrow we'll see this bracket factors further". This makes a deliberate bridge to 7.4.
- **I2. Unstripped teacher text gives away answers to unverified teachers.** `lesson_without_answers()` keeps `teach`, `expect`, `ifWrong`, `investigate`, `connection`, `outcomes`, `foundation` and `resources`. The Unit 6 review's rule (I2, approved: word each `ifWrong` by the student's working, not by the wrong option) wasn't applied here.
  - **`check.ifWrong` lines that name the wrong answer, and so imply the right one:**
    - 7.1 Teach 1 (d), "If (d) is yes".
    - 7.1 Teach 2 (a). Two of the three options share a coefficient, so "picks a pair with the same coefficient" identifies the answer.
    - 7.2 Teach 1 (a) and (c). Together, the two quoted wrong signs give the whole of (c).
    - 7.2 Teach 2 (a) and (c).
    - 7.2 Teach 3 (b) and (c). The quoted slips give the leading term and the middle sign of (b), and the form of (c).
    - 7.3 Teach 1 (a) and (b).
    - 7.4 Teach 3 (a), (b) and (c). Point (c) tells the teacher to multiply back a forced factorization, which shows its verdict.
  - **Activity text:**
    - 7.1 activity stage `expect` and `investigate[1]` give card 3's verdict.
    - 7.2 `investigate[2]` names one no-match card.
    - 7.3 activity stage `expect` gives item 6's verdict.
    - 7.4 activity stage `expect` gives card 2's method. `investigate[1]` and `[2]` give cards 3 and 1.
  - **Resources:** 7.3 `misconceptions[1]` and 7.4 `misconceptions[3]` are the "find the mistake" items themselves (Rosa's and Max's), slip and fix.
  - The unit report's §3 says the piece-by-piece scan found and fixed every real case. It didn't look at what an `ifWrong` implies.
  - **Fix:**
    - Reword each `ifWrong` by the student's working, for example "If (c) is wrong, label each side's terms with their signs and redo the four regions".
    - Drop card and item numbers from the stage `expect` lines.
    - Phrase the investigate questions without verdicts ("Which cards didn't match? Why?").
    - Use other numbers in the two misconception rows than the find-the-mistake items use.
- **I3. Assessed items worked in class before students meet them** (P4, P5):
  - **7.3 `guided[3]` (Rosa, a "try").** Its polynomial and its full factorization are the foundation table's row 3, the foundation paragraph after it, Teach 1's "Stress the 1 in …", Teach 1 `ask[1]` and the "Watch for this" note. Students have seen the item worked about five times before they "try" it alone. **Fix:** give Rosa a different binomial with the same dropped-1 slip, not one in the lab (Stage 3 GCF items and cut sheets).
  - **7.2 Teach 1 check (c).** This is the exact product Teach 1 uses to show a negative in the area model, and the teach text gives two of its four regions. **Fix:** change the check's product, or the teaching example.
  - **7.1 Teach 3 check (b).** Teach 3's "order" example is the same "subtract … from …" sentence, already written in the right order, which is the point of the item. **Fix:** use another pair in the teaching example.
  - **Smaller case:** 7.3 activity `investigate[2]` is the launch's binomial with the letter changed, with the same complete answer. **Fix:** change the numbers.
  - The unit report's "No teaching stage works a check, exit or guided 'try' item in advance" is not right.
- **I4. 7.4 holds more than its minutes allow.**
  - **Teach 3 (8 minutes):**
    - the recognition rule
    - two perfect squares
    - two differences of squares, with the coefficient trap
    - a sum of squares, multiplied back
    - a GCF-first difference of squares
    - three asks
    - a three-part check

    That is six worked expressions plus a check.
  - **Class activity (4 minutes):** pairs label 6 cards and fully factor and multiply back 2 "in about 3 minutes", then take three investigate questions "in the last minute".
  - **Exit ticket and homework launch (5 minutes):** a 4-question exit in 3 minutes (one non-monic, one explanation), then 2 minutes for:
    - two tools
    - the factored-box demonstration (`BOX_FAC`, five rules)
    - two glosses
    - the certification
  - **Across all four plans:** guided practice has 6 minutes for a model, a "together" and two 2-minute tries with partner comparison. The homework launch has about 2 minutes for the tool demo, the typing rules and 2–4 glosses. Unit 6 needed the same fix (U6 I4).
  - **Fix:**
    - Move the GCF-first difference of squares and the second perfect square from Teach 3 into the foundation or practice.
    - Make the activity "label all six, factor one", with two investigate questions.
    - Move the two glosses and the certification note to the launch or the MTB connection.
    - Consider taking a minute from the 3-minute launch, and giving the guided stage 7 minutes in all four plans where a minute can be found. Keep each total at 50.

### Nits

- **N1. Math wording:**
  - 7.4 foundation sign rules: "the larger number takes the sign of $b$". This should be the number with the larger absolute value (size). Read literally, it fails for a pair like a negative and a smaller positive.
  - 7.2 activity `investigate[2]`: "with whole numbers $p$ and $q$". The answer relies on $q = -p$, so the question should say "integers".
- **N2. Class checks that are the lab's own item templates, with only the numbers changed.** The unit report reports just one wording repeat.
  - 7.2 Teach 2 check (c) is lab `pg-cell` ("In the grid for …, what goes in the cell for …?").
  - 7.4 Teach 3 check (a) is lab `ps-id`, with the same three-option design: the right square, a half-middle distractor and a "last term minus 1" distractor.
  - Closer than ideal, but not item copies:
    - 7.1 Teach 2 check (a) and `ad-like`
    - 7.2 Teach 1 `ask[0]` and `bn-four` (by design, per the report)
    - 7.2 Teach 3 `ask[2]` and `ds-fit`
    - 7.4 `practice[1]` and `dsq-sum`
  - The numbers differ in every case, so the framework's rule 3 is met.
  - **Owner's choice:**
    - (a) keep them, since the format is the skill
    - (b) change the two template clones to another format: for example, fill the whole grid's second row; or give one trinomial and ask "is it a perfect square, and how do you know?"
- **N3. Coincidental overlaps the planner's scan missed** (`overlap.mjs`, by location):
  - 7.3 `guided[0]` and `practice[5]` share one bracket, which is also the primitive part of the answer to lab `nd-2` (Stage 1).
  - 7.2 `practice[3]`'s trinomial operand equals the expansion of certification round 3's binomial product.
  - 7.1 `practice[6]`'s first bracket is lab `dsq-1`'s binomial.
  - None is an item in the same topic. Optional fix: give `practice[5]` a different bracket from `guided[0]`'s, so independent practice doesn't repeat the modeled example.
- **N4. `homework.before` and the unit report cite teaching that isn't there:**
  - 7.3: "a grouping that also works the other way round (Teach 2, Guided example 2)". Neither stage shows one. It is only in a foundation step ("try pairing differently") and in `resources.challenge[1]`. The lab's `gp-1` relies on it in its feedback. **Fix:** in Teach 2, show the worked example (or check (b)) paired the other way in one line.
  - 7.4: the unit report says `foil-add` ("adding $a$ and $c$", lab `nm-ac`) is taught. The plan never says "multiply $a$ by $c$, don't add". **Fix:** one phrase in Teach 2.
  - 7.1: lab Stage 1 writes the panels in function notation, as $A(x)$ + $B(x)$, $S(x)$ and $U(x)$. Function notation is Unit 4 (`alg1.function-notation`), but the plan doesn't retrieve or mention it. **Fix:** one line in the homework launch.
- **N5. Rendering: two formula blocks hide most of their content.** In 7.2 and 7.4, the foundation `formula` puts three identities on one line, inside a horizontal scroll box (`tc-formula-math`, overflow auto).
  - In the screenshots, 7.2 at 1280 px shows only the first two identities (the difference of squares is off-screen), and 7.4 at 390 px shows only the first.
  - Nothing is clipped from the page, but a teacher projecting the plan wouldn't see the difference of squares unless they scroll.
  - **Fix:** split each into three `formula` blocks.
  - The tables in 7.3 and 7.4 scroll at 390 px inside their wrappers, as in earlier units.
- **N6. 7.4 homework minutes.** Stage 4 has 24 graded items (Stages 1–3 have 18, 17 and 17) plus 2 independent-challenge items, most of them typed factorizations. The lab's label is 11–14 minutes, but 15 is optimistic. **Fix:** say "about 15–20 minutes", which is still within P11.
- **N7. 7.2 `resources.extend[0]`:** "Show with the area model that $(x + 1)(x + 5)(x + 6)$ needs eight products". A 2-D area model gives 4 products, then 6. Eight is the term-by-term (box) count. **Fix:** "multiplying out term by term (a box with 2 × 2 × 2 parts)".
- **N8. UK spellings, although the report says the spelling is US:**
  - "recognising" or "recognise" (7.3 summary, activity objective and outcomes; 7.4 summary, objective 3 and activity outcomes)
  - "organise" (7.2 Teach 2)
  - "organiser" (7.3 support)
  - "colour" (7.1 Teach 3 students)
  - "labelled" (7.4 activity stage)

  Units 5 and 6 have none.
- **N9. Unit report corrections, after the fixes:**
  - §3 "no spoilers" (I2, I3)
  - the polynomial scan's "what is left" (N3)
  - §2 7.4's `foil-add` claim (N4)
  - "the spelling is US" (N8)
  - the math check's coverage (it passes while B1 and I1 stand)

## 3. Lab fit, stage by stage

| Stage | Lab lesson (graded items + 2 independent challenge) | Trap codes used (stage, all 6 practice sheets, plus the kit) | Taught in class | Gaps |
|---|---|---|---|---|
| 1 #design | 18: classifying 6 panel cards plus one non-polynomial (a sorter), like terms, adding with the tile organizer, why unlike terms don't combine, remaining material, choosing the distributed line, two subtractions, the material kit (classify, add, subtract, what a coefficient means), a written explanation | degree-terms, degree-wrong, not-polynomial, unlike-terms, add-exponents, added-instead, negative-first-only; expression box: unsimplified sent back | All. The four-term name is in `guided[0]`. | N4 (function notation) |
| 2 #expand | 17: area-model prediction and total, 4 monomial products (one in the letter $a$), why four products, 2 binomial products, the square of a sum and why $2ab$, the difference of squares and why the picture needs room, a grid cell, a binomial × trinomial, a work-order error, a missing number from sum and product, a difference of squares with coefficients | foil-missing, foil-add, distribute-one, add-exponents, square-no-middle, single-middle, dos-sign, degree-wrong, pair-sum-only, pair-product-only | All. The missing number is in activity `investigate[0]`'s "product and sum". | N2 |
| 3 #cutsheet | 17: a numeric GCF, factoring it out, 5 GCF factorizations (one in $a$), grouping (first step, each group, finish, in $x$ and $y$), 4 workshop groupings, one with no common binomial, 2 multiply-back checks | partial-gcf, distribute-one, grouping-no-common, unlike-terms, no-verify; factored box: incomplete-gcf, "expanded form", "Nearly: both parts share a common factor" | All. The other pairing appears only in resources (N4). | I1, N4 |
| 4 #reverse | 24: a pair choice and factorization, 4 monic, $a \times c$, the split, 3 non-monic, 2 perfect squares and an identification, 4 differences of squares and a sum of squares, a 5-item mixed challenge (one doesn't factor, one dimensions item) | pair-product-only, pair-sum-only, non-monic-error, foil-add, middle-term, sign, always-factors, single-middle, dos-sign, sum-of-squares, grouping-no-common; factored box: not-fully-factored, incomplete-gcf | All except "don't add $a$ and $c$" (N4). No Stage 4 item needs a GCF first: every lab coefficient triple has GCD 1. The class teaches it anyway, which is right for the course. | B2, N2, N4, N6 |

**Certification.** It uses degree-terms, degree-wrong, always-factors and sum-of-squares, all taught. The 12 questions and the pass mark of 10 match `PASS_MARK`.

**Interactive presets.** These were checked against class items:
- the tile, area-model, grid, GCF, grouping, pair-finder and tile-builder presets
- the cut-out sliders ($b$ from 1 to 5)
- the area-model sliders (coefficients 1–3, numbers from −6 to 6)

The area-model sliders can build a few class binomial products as free exploration, but none is a lab item.

**Homework launches.** These match the kit:
- `checkExpression` sends back unsimplified answers.
- The factored box sends back expanded answers, common factors left inside a bracket, and factors that still factor.
- The "Reads as" line exists.
- The badge names are right.

## 4. Check outputs (pasted; answer values omitted)

```
$ export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH

$ node scripts/build-teacher-curriculum.mjs
wrote 68 files and private-content/build/teacher-lessons.json (62 lessons). Upload with: node scripts/admin.mjs lessons-upload
(git status identical before and after the build)

$ node scripts/check-site.mjs
…
PASS  .gitignore covers .env, generated config and private-tools/

837/837 checks passed.

$ node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/alg1/u7-polynomials-and-factoring.mjs wrap-lab
alg1.adding-and-subtracting-polynomials   calculations also in the lab: none   decimals: none
alg1.multiplying-polynomials              calculations also in the lab: none   decimals: none
alg1.factoring-expressions                calculations also in the lab: none   decimals: none
alg1.factoring-quadratics                 calculations also in the lab: none   decimals: none
No calculations shared with the lab.

$ node review-u7/math.mjs                 (reviewer's own; kit factor.js / expr.js)
FAIL factoring-expressions foundation table row 4: kit checkFactored = not-fully-factored        (I1)
FAIL factoring-quadratics misconceptions[2]: the response's first term is not the question's    (B1)
336 passed, 2 failed

$ node review-u7/equalities.mjs           (every "A = B = …" inside math, splits rejoined)
equalities equal: 110; not equal: 72; skipped (not polynomial): 4
(the 72: value assignments and a×c products, checked by hand; and intended slips, each confirmed false)

$ node review-u7/overlap.mjs              (letter-blind; expansions, primitive parts, negations, bracket contents)
lab signatures: 708
class signatures checked: 1585
hits: pattern formulas (vocabulary, objectives, foundation), the homework.review questions (they quote the lab
by design), one classroom misconception monomial, and the three coincidental operands in N3

$ node review-u7/traps.mjs                (trap codes, per stage, all practice sheets and certification rounds)
design   degree-terms, degree-wrong, not-polynomial, unlike-terms, add-exponents, added-instead, negative-first-only
expand   foil-missing, foil-add, distribute-one, add-exponents, square-no-middle, single-middle, dos-sign, degree-wrong, pair-sum-only, pair-product-only
cutsheet partial-gcf, distribute-one, grouping-no-common, unlike-terms, no-verify
reverse  pair-product-only, pair-sum-only, non-monic-error, foil-add, middle-term, sign, always-factors, single-middle, dos-sign, sum-of-squares, grouping-no-common
certification degree-terms, degree-wrong, always-factors, sum-of-squares

$ node review-u7/strip.mjs                (lesson_without_answers() simulation + pre-worked items)
72 raw hits, read one by one: real cases are I2 and I3; the rest are a question's own expression echoed in
its steps, generic notation, or substrings of longer expressions

$ node review-u7/leak.mjs
answer strings 437, found in public output 0 (one match is the notation "a × c" in the unit report, not an answer)
public lessons.json entries carry: activity {kind, tool, title, objective, materials}, warmup as a count,
homework {lab, minutes, assign, why}

$ node review-u7/counts.mjs
7.1 stages 5/3/8/9/9/6/5/5 = 50 | checks 3 | practice 12, MTB 17% | exit 3 | review 2 | homework 15
7.2 stages 5/3/9/8/9/6/5/5 = 50 | checks 3 | practice 13, MTB 15% | exit 3 | review 2 | homework 15
7.3 stages 5/4/10/11/8/7/5   = 50 | checks 2 | practice 13, MTB 15% | exit 3 | review 2 | homework 15
7.4 stages 5/3/10/9/8/6/4/5 = 50 | checks 3 | practice 14, MTB 14% | exit 4 | review 2 | homework 15
lab stages: design 9–12 min, 18 graded · expand 10–13, 17 · cutsheet 9–12, 17 · reverse 11–14, 24

$ node review-u7/render.mjs               (from the build bundle on disk; requests to /private refused)
4 plans × 1280 px and 390 px: 12 sections each, 0 page errors, page overflow 0, no raw $ or \ markup,
no heading with math. Wide elements stay inside scroll wrappers: the 7.3 and 7.4 tables at 390 px, and the
7.2 and 7.4 formula blocks at both widths (N5, confirmed in screenshots)

$ node private-content/lesson-plans/alg1/checks/u7.mjs   (planner's, comparison only)
equalities checked: 103; skipped (not polynomial): 33
582 passed, 0 failed
```

| Check | Result |
|---|---|
| SQL `lesson_without_answers()` | Strips every answer field the plans use: `warmup.a`, `check.a`, `guided.steps` and `guided.answer`, `practice.a`, `exit.a` and `exit.why`, `activity.answers`, `homework.review.a`, `resources.challenge.a`. No `work` field is used. It doesn't strip `teach`, `expect`, `ifWrong`, `investigate`, `connection`, `outcomes`, `foundation` or `resources` (I2). |
| Unit report | No answers found. |
| Git | `private-content/` is ignored. Nothing was staged or changed apart from this file. |

## 5. What wasn't verified

- **The lab as a student:** not played in a browser. Items were read in code and generated in Node (every practice sheet and certification round).
- **Rendering:** checked by script for errors, overflow and raw markup. Only the formula blocks were inspected in screenshots.
- **Research brief:** Wrap Lab has none in `curriculum/mtb-research/`, only a line in `used-concepts.md`. Sport claims were checked against the lab's `studio.js` captions and notes, and against the spec.
- **Standards:** the codes were checked against the course's use and the known CCSS cluster text, not re-read on the official site in this review.
- **Timing:** judged from the content, not from a lesson taught in class.
- **Unit 8:** 7.4's review questions are meant for the first Unit 8 lesson. Unit 8 has no plans yet, so that hand-off couldn't be checked.

## 6. Proposed fixes (awaiting the owner's approval)

1. **B1, B2:** the one-line corrections in §2.
2. **I1:** choose option (a) or (b).
3. **I2–I4:** as written in §2.
4. **N2:** choose option (a) or (b). The other nits (N1, N3–N9) are as written.

All fixes go in the private plans, apart from the unit report notes (N9). After the fixes:
- rebuild and re-run check-site
- re-run the reviewer's math, overlap, strip and leak scripts
- render 7.2 and 7.4 again
- append the results here

Then an independent re-check, then sign-off (Gate Q).

The planner's open questions in the unit report §5 still stand for the owner:
- the certification as a set assignment
- algebra tiles or sketches
- a site-wide `.m` wrap at narrow widths

## 7. Fixes applied (2026-12-15)

The owner approved every fix: "approve all fixes, option a". That means option (a) for I1 (change the example) and for N2 (keep the template-style checks). The fixes were made in the private plans and the unit report. No lab was changed.

| Finding | What changed |
|---|---|
| B1 | 7.4's as-if-$a = 1$ misconception now quotes the worked example's own leading term. |
| B2 | "Over the integers" is glossed as integer coefficients (positive or negative whole numbers). The gloss moved to Teach 1 (see I4). |
| I1 (a) | 7.3's three-term GCF example (foundation table row 4 and Teach 1) has a new constant. Its bracket doesn't factor, so it passes the kit's `checkFactored`. Teach 1 adds "check that nothing common is left inside the bracket". |
| I2 | All 13 `ifWrong` points the review named are reworded by the student's working; four more that quoted a wrong answer (7.1 Teach 3 (a), 7.3 Teach 2 (c), 7.4 Teach 1 (a)–(c)) were reworded as well. The activity `expect` lines no longer name a card or give a verdict. The investigate questions are phrased without verdicts. The two misconception rows use other numbers than the find-the-mistake items. |
| I3 | New numbers for Rosa's item (same slip), for the 7.2 Teach 1 negative example (it no longer matches check (c)), for the 7.1 Teach 3 "subtract … from …" example (it no longer matches check (b)), and for the 7.3 investigate item. |
| I4 | 7.4 Teach 3 is down to 7 minutes: the second perfect square and the GCF-first difference of squares moved into the foundation. The activity is "label all six, factor one", with two investigate questions. "Reverse-engineer" and the certification note moved to the launch (the certification also to the MTB connection), and "over the integers" moved to Teach 1. The homework launch keeps only the tools and the answer box. Guided practice is 7 minutes in 7.1, 7.2 and 7.4 (one minute each from 7.1 Teach 1, 7.2 Teach 1 and 7.4 Teach 3); 7.3 already had 8. Stage minutes: 7.1 5/3/7/9/9/7/5/5, 7.2 5/3/8/8/9/7/5/5, 7.3 5/4/10/11/8/7/5 (unchanged), 7.4 5/3/10/9/7/7/4/5. All total 50. |
| N1 | The sign rule says "the number with the larger absolute value". 7.2's investigate question says "integers $p$ and $q$", and now asks about both no-match expansions. |
| N2 (a) | No change. |
| N3 | 7.3 `practice[5]` has a bracket different from `guided[0]`'s. The two optional overlaps are kept. |
| N4 | 7.3 Teach 2 shows the worked example paired the other way, in one line, and `homework.before` points to it. 7.4 Teach 2 says "multiply $a$ by $c$; don't add them", and so does `homework.before`. The 7.1 homework launch explains the lab's function notation for panels (Unit 4), with a new `homework.before` line. |
| N5 | The 7.2 and 7.4 foundation formulas are three `formula` blocks each. |
| N6 | 7.4 homework: "about 15–20 minutes" (`minutes: 20`), still within P11. |
| N7 | 7.2 `extend[0]` says "multiplying out term by term (a box with 2 × 2 × 2 parts)". |
| N8 | Seven UK spellings changed to US. A scan of the plans finds none left. |
| N9 | Unit report updated: the no-spoilers claim, the spelling, the 7.4 arc, the `foil-add` teaching, the homework length, the math check's coverage, the polynomial scan's remainder, and the privacy scan. |

**Overlap caught during the fixes.** Four of the new numbers (the 7.2 negative example, the 7.3 investigate item twice, and 7.3 `practice[5]`) turned out to be lab items or lab expansions in the reviewer's location scan. All four were replaced before this section was written.

### Check outputs after the fixes

- **Planner's math check** (`checks/u7.mjs`, updated for every new number; row 4 is now a full factor-and-complete check, plus checks on the B1 response and the new misconception row):
  ```
  equalities checked: 103; skipped (not polynomial): 33
  601 passed, 0 failed
  ```
- **Reviewer's math check:** `math.mjs` had the old 7.3 row 4 hard-coded, and fails only on it (the I1 finding). A copy with the new row:
  ```
  338 passed, 0 failed
  ```
- **Build:** `wrote 68 files and private-content/build/teacher-lessons.json (62 lessons).`
- **Site checks:** `837/837 checks passed.`
- **`lesson-plan-overlap.mjs`:** `No calculations shared with the lab.`
- **Polynomial scans:**
  - The reviewer's location scan finds no class item that matches a lab item, apart from these:
    - the `homework.review` questions, which quote the lab on purpose
    - general notation
    - the launch's slip monomial
    - the two optional N3 overlaps and `guided[0]`'s bracket, all kept
  - The planner’s scan: 21 hits after the re-check fixes (22 before), all general notation, single binomials, lab ids, or monomials.
- **Leak scans:**
  - 0 of 183 answer strings in the public output (planner's scan).
  - 1 of 434 (reviewer's scan): the notation $a \times c$ in the unit report, not an answer.
  - Strip simulation: 0 answers left outside the foundation and teaching text.
  - The piece-by-piece scan finds only:
    - the activity's own card list
    - questions restated inside their answers
    - one false positive (a "−60" containing "−6")
  - Every `ifWrong` was read by hand for implied answers.
- **Stage totals:** 50, 50, 50, 50.
- **Renders** (puppeteer, from disk, 1280 px and 390 px):
  - 8 of 8 with 0 errors, no page overflow, nothing clipped.
  - The formula scan finds no formula block that scrolls. Only the 7.3 and 7.4 tables scroll at 390 px, inside their wrappers, as in earlier units.

Next: an independent re-check, then the owner's sign-off (Gate Q).

## 8. Independent re-check and its fixes (2026-12-15)

An independent re-check confirmed every §7 fix. It recomputed every new or changed number with the kit (73 passed, 0 failed) and confirmed that no new number is a lab item. It found six more problems, R1–R6. The owner approved them all ("approve all fixes"), and they were applied:

| Finding | Severity | What changed |
|---|---|---|
| R1 | Important | 7.3 `homework.before` no longer names the activity item whose verdict it states. The first investigate question asks which item couldn't be signed off, without naming it. |
| R2 | Important | 7.1 Teach 2 check (c) tests a different slip (other coefficients, a cubic) from the one the foundation and a misconception row already show. Its sum was first a monomial used in the lab, so the coefficients were changed again. |
| R3 | Important | 7.1's not-a-polynomial misconception uses the teaching example, not check (d)'s expression. 7.3's largest-power misconception uses other exponents than `practice[1]`. |
| R4 | Nit | 7.4 `homework.before` and the unit report's P9 line no longer say the activity and exit have a sum of squares. They have other quadratics that don't factor. |
| R5 | Nit | The unit report's leak count now matches the scan (183 answer strings). |
| R6 | Nit | 7.1 guided-practice `expect` now names the term Example 3 actually has. |

**Checks after these fixes:**
- Math check: `602 passed, 0 failed` (103 equalities; the new slip is listed and confirmed false).
- Build: 62 lessons. Site checks: `837/837 checks passed.`
- `lesson-plan-overlap.mjs`: `No calculations shared with the lab.`
- The reviewer's location scan shows no hit on any changed field. The planner's polynomial scan has 21 hits, all general notation, single binomials, lab ids or monomials.
- Leak scan: 0 of 183 answer strings in the public output. Strip simulation: 0.
- Stage totals: 50/50/50/50.
- Neither report contains an answer.

Signed off by the owner on 2026-12-15 ("Unit 7 plans signed off"); the plans are published.
