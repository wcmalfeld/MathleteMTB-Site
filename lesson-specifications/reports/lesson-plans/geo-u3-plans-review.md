---
course: geo
unit: 3
stage: lesson-plans-review
status: signed-off
verdict: needs revision (fixes applied)
reviewed_on: 2026-12-16
plans: private-content/lesson-plans/geo/u3-triangles.mjs   # git-ignored; moved up from parked/ at Gate Q
replaces: private-content/lesson-plans/geo/triangles.mjs (six format 1 plans; retired at Gate Q as triangles.mjs.retired)
planning_report: lesson-specifications/reports/lesson-plans/geo-u3-plans.md
lab: learning-lab/panel-point/ (routes #classify, #angles, #congruence, #similar, #pythagoras, #special)
gate_p: approved 2026-12-16 ("approve the Unit 2 plans, Unit 3 plans and Trailhead Count spec")
fixes_approved: 2026-12-16 ("approve option a for all Geometry fixes"; re-check nits: "yes, apply all the Geometry and Trailhead Count fixes")
fixes_applied: 2026-12-16
signed_off_by: owner
signed_off_on: 2026-12-16
sign_off_note: "Trailhead Count signed off, Unit 2 and Unit 3 plans signed off"
published: 2026-12-16 (moved up from parked/, status published; built)
---

# Geometry Unit 3: Triangles, lesson plans review

> No answers in this file. The repository is public, and the answers live only in the private plans.

**Verdict: NEEDS REVISION, by the rubric's rule.** No category fails and there are no blockers. Every answer in the six plans that could be recomputed was recomputed with the kit's engines and is right. Four important findings hold back four categories:
- **I1.** 3.4's first next-day review question says the lab's scale model is 1:12. The lab's model is 1:16, so the question and its key don't match what students did that night.
- **I2.** Two checks for understanding are answered by text already in front of the class: 3.5 Teach 3 check (a) simplifies the root the vocabulary uses as its example (kept for teachers without answer access, too), and 3.3 Teach 3 check (b) repeats warm-up item 2 with the same triangles.
- **I3.** 3.6 warm-up item 1 is the lab's Lesson 6 knowledge-check item 1, the same numbers and the same question, on the same night.
- **I4.** 3.3 Teach 1 and 3.5 Teach 1 hold more than their 8 minutes.

**How the review was done:**
- The reviewer was independent. It wrote its own scripts in the scratchpad (`review-geo-u3/`) and didn't use `checks/u3.mjs` as its math check; it ran that script only to compare.
- It read all six plans in full, the planning report, the old plans they replace (`geo/triangles.mjs`), and the whole Panel Point lab in code: `logic/model.js` (the bridge, the final's rounds, the six practice-sheet generators), `logic/questions.js` (every graded question, its traps and solutions, the practice sheets and the final), `logic/workbench.js` (the Math Workbench cards), `panel-point.js` (each lesson page: worked examples, predict-first steps, the written answer, labels) and the parts of `components/labs.js` that hold text (scale bench). It read the approved spec's A1–A4 and the research brief's verified facts (F1–F12).
- The main session ran the build, check-site and the render on 2026-12-16 with these drafts swapped in (the shared tree had another review running, so the reviewer didn't rerun them). Their output is pasted in §4 and judged.
- **The reviewer's scripts:**
  - `math.mjs`: every warm-up, check, guided step, practice, exit, activity, challenge and next-day review answer, recomputed from its givens with `triangles.js` (`bySides`, `byAngles`, `canForm`, `thirdSideRange`, `hypotenuse`, `legOf`, `spaceDiagonal`, `special45`, `special45FromHyp`, `special3060`, `shortFromLong`, `sqrtExact`), `congruence.js` (`partner`), `quadratic.js`, `frac.js` and the lab's own `criterionFor`; the SSA figures' two-triangle condition; the angle-chase figure measured from its coordinates; the activity ratios; stage totals, counts and MTB share; the review questions' lab facts against `model.js`
  - `overlap.mjs`: 9,362 lab strings (the six lessons, 6 × 24 practice sheets, the final's 4 rounds, the workbench, page code) against every class item's numbers; each practice sheet's parameters (apexes, legs, triples, scales, shadows, cut lists); probes for the 12-16-20 and 15-20-25 triples, the typing examples and the vocabulary roots
  - `traps.mjs`: the trap codes each lab lesson, its 24 sheets and the final actually use
  - `strip.mjs`: a simulation of `lesson_without_answers()`, a check that the SQL strips every answer field used, a search of the public `lessons.json` for whole answers and answer pieces, and a search of the kept text (with givens and common angles filtered out)
- Everything kept by the SQL was also read by hand as a teacher without answer access would see it.

## 1. Ratings

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Math | **NEEDS REVISION** (I1) | `math.mjs`: 321 assertions pass. Every numeric answer, root (exact and to the hundredth), criterion, angle chase (both routes), corner verdict, quadratic, scale and shadow is right, and the SSA figure, the class's SSA example and activity recipe C each really admit two triangles. The one failure is I1: a key that states the lab's scale wrongly, so its answer isn't the one students met. The planner's script also passes (1657). |
| 2 | Evidence alignment | **NEEDS REVISION** (I2; nit N5) | Every plan has a 4-item warm-up from real earlier topics, three all-student whiteboard checks with thinking time and an `ifWrong`, model → together → try → try with a find-the-mistake, why-questions in each teach stage, linked representations (strips, folds, torn corners, figures, a class data table, a cardboard box), 7–10 named misconceptions and a 3-item exit. But two checks are answered by text shown earlier (I2). |
| 3 | Lab fit | **NEEDS REVISION** (I1, I3; nits N1–N4) | `homework.lab` is `panel-point` in all six, one lesson a night, 30 minutes (spec A1: 30 per lesson; 13–15 graded items plus a practice sheet). All 56 of the lab's trap codes used in the six lessons are taught in the matching plan (§3). The lab's two-character point names, the a√b boxes, tick-all, ≅ and ~ notation, "too tight / square / too open", feet-to-inches and the side test are all taught. The 12-16-20 and 15-20-25 triples appear nowhere in the lab (its tape sheets stop at 3 × 3-4-5). But I1 and I3, and some lab words and steps aren't prepared (N1–N3). |
| 4 | Timing | **NEEDS REVISION** (I4; nit N7) | All six total 50 (5/3/8/7/7/7/8/5). Practice climbs concept → standard → MTB → challenge and starts at the guided level. 3.3 Teach 1 and 3.5 Teach 1 can't be done in 8 minutes (I4); 3.6's 3-minute launch and 3.1 Teach 3 are tight (N7). |
| 5 | Curriculum | **PASS** (nits N9, N11) | All 18 course-map skills are objectives and are taught. Every standards code was re-read on thecorestandards.org on 2026-12-16 and exists: 7.G.A.1, 7.G.A.2, 8.G.A.5, 8.G.B.6, 8.G.B.7, HSG-CO.B.7, HSG-CO.B.8, HSG-CO.C.10, HSG-SRT.A.2, HSG-SRT.A.3, HSG-SRT.B.5, HSG-SRT.C.6, HSG-SRT.C.8, HSA-REI.B.4. All fit, 8.G.B.6 in 3.1 only loosely (N9). Warm-up `from` ids are real (`alg1.inequalities`, `alg1.evaluating-expressions`, `alg1.variables-on-both-sides`, `alg1.proportional-relationships`, `alg1.solving-quadratics-by-factoring`, `prior`, and earlier geo topics), and no warm-up item uses its own lesson's topic. |
| 6 | Sport honesty | **PASS** (nit N6) | MTB practice is 17% in every plan (2 of 12), plus one MTB guided example. Every trail, ramp, sign and bridge item says "fictional". Truss words and facts (side truss, chords, posts, diagonals, panel points, outriggers, 54 in railing) match brief F3–F6. No brand appears. Three sentences go a little beyond the brief (N6). |
| 7 | Access | **PASS** (nits N1, N10) | Support, extension and ELL notes are concrete (classification card, strips to swing, rule card with colored pencils, proof frame with reasons blank, tracing paper, a squares table to 25², two sketch cards, sentence frames). Vocabulary is defined before use. All 16 figures have captions that work as text alternatives. |
| 8 | Technical and privacy | **NEEDS REVISION** (I2; nits N4, N8) | Build: 85 files, 79 lessons, no schema errors. check-site 838/839; the one FAIL is expected (below). Renders 12 of 12 clean, no overflow, no raw markup, 16 figures. The public `lessons.json` holds 0 whole answers from these plans. The SQL strips every answer field the plans use. But one check's answer sits in the kept vocabulary (I2), and a typing example in the public homework text equals a class answer (N4). |

**The check-site FAIL.** "Every topic in the current quarter has a published lesson plan" fails for the six Unit 3 topics only because, for this one build, the old published plans were set aside and these drafts are still `review`. It goes away at Gate Q, when the drafts are published and the old file is retired. In the normal state check-site passes 839/839.

## 2. Findings

### Blockers

None.

### Important

- **I1. 3.4 `homework.review[0]` gets the lab's scale wrong.**
  - It says the lab's model is 1:12, asks how long an 8 ft panel is on it, and its key explains why 1:12 makes the numbers easy.
  - The lab's model is 1:16: `BRIDGE.scale` is 16, the Lesson 4 page is titled "A 1:16 model, and the railing", and `ts-scale-model` asks exactly this panel at 1:16. Students who did the lab that night got a different length, and the "one inch per foot" reasoning doesn't hold at 1:16.
  - 1:12 does appear in the lab, but only as a setting on the scale bench and in some practice sheets (sheets 9, 10 and 12; sheet 12 asks an 8 ft member at 1:12).
  - **Fix (owner's choice):**
    - (a) Use the lab's model: "The lab's model is 1:16. How long is an 8 ft panel on it, and why do you change feet to inches first?" Recompute the key with the lab's numbers.
    - (b) Keep the "easy numbers" idea but frame it truthfully: "On the scale bench, switch the model to 1:12. Why does every length in feet become the same number in inches?"
- **I2. Two checks are answered by text already in front of the class** (P5).
  - **3.5 Teach 3 check (a)** asks for the simplest form of the same root the vocabulary entry "Simplest root form" uses as its example, answer included. Vocabulary is on the lesson page, is likely projected, and is kept by `lesson_without_answers()`, so a teacher without answer access can also read the check's answer.
  - **3.3 Teach 3 check (b)** ("Which fact did you add, and why is it true?") uses the same two triangles, with the same letters and the same shared side, as warm-up item 2, whose answer was shown and self-marked 20 minutes earlier.
  - **Fix:** in 3.5, change the vocabulary example to a root that no check, practice item or lab item uses (`overlap.mjs` found, for example, that √45 appears in neither), or change check (a)'s root. In 3.3, either give the warm-up item different triangles and a different shared part (a shared angle, which also exercises the reflexive property), or rename the check's triangles and ask the student to name the added fact before naming the criterion.
- **I3. 3.6 warm-up item 1 is a lab item, the same night.** It asks the hypotenuse of a right triangle with two legs of 5 exactly. That is the lab's Lesson 6 knowledge check `kc-tr-1` (a 45-45-90 triangle with 5 ft legs), and practice sheet 6 asks it again. Students do the lab that evening, so the class pre-empts a graded item (framework contract rule 3). The plan file's header says no class number is one of the lab's; this one is.
  - **Fix:** use legs that no lab item or sheet uses (the sheets use whole numbers 2–12, and the knowledge check uses 5), for example 13, and check that the new value isn't used elsewhere in 3.6.
  - **Related, smaller:** 3.6's vocabulary example for "Exact value" equals the answer to the lab's `kc-tr-3` (and sheets 8 and 18). It is a generic example, but changing it costs nothing.
- **I4. Two 8-minute teaching stages hold more than 8 minutes** (P3). Estimated from what each holds:
  - **3.3 Teach 1:** defining congruent; the five-row criteria table, with the teacher sketching all five as "recipes"; the two-finger demonstrations for the included angle and the included side; why AAS works; a slip; students sketching all five criteria themselves; two why-questions; a four-part check with thinking time. About 9–10 minutes.
  - **3.5 Teach 1:** the four-triangle proof figure; the theorem and the hypotenuse; both worked examples (a hypotenuse and a leg); the launch triangle worked together with a calculator and compared with the guesses; three slips; students labeling a sketch; two why-questions; a three-part check, one part exact and decimal. About 9 minutes.
  - **Fix (owner's choice):**
    - (a) **Move work out.** 3.3: the teacher sketches two recipes (SAS and ASA) and points to the table for the rest, and students mark the three parts on two of the five, not all five. 3.5: settle the launch triangle at the start of Guided practice, or make it check (a), and drop one of the two worked examples from the board (check (b) and Guided example 4 already practise the leg).
    - (b) **Rebalance minutes.** Take 1 minute from each plan's class activity (8 → 7) and give it to Teach 1 (9). The stages still total 50. 3.3's activity already has a "recipes A and C only" fallback note; 3.5's activity can drop the real corner.

### Nits

- **N1. Lab words not glossed the night they first appear.**
  - Lesson 2 has two outrigger questions (`ta-sum-outrigger`, `ta-exterior-outrigger`, with the outrigger figure) about the outrigger's brace, the floor beam and "the brace's foot". 3.2's "Words in the lab" line glosses none of them; "outrigger" and "brace" are first glossed in 3.3, and "floor beam" never.
  - Lesson 3 uses "mirror images" and "the mirror panel at the other end" (`tg-use-length`, the matching sheets).
  - **Fix:** in 3.2's Words line, add "an outrigger is the sloping support that holds the side truss upright: a post, a floor beam (the level beam under the deck) and a brace between them". In 3.3, add "floor beam" and "the mirror panel (the matching panel at the other end, flipped)".
- **N2. The railing needs a subtraction the class never practises.** The lab gives the railing's height above the deck (54 in) and needs the short piece of the post above it, from the shared corner (`ts-railing-cut`, with a `wrong-part` trap for using the deck measurement). Every class parallel-line item gives the piece from the shared corner directly (the worked example, Teach 2 check (d), Guided example 2, practice[4]). **Fix:** give one item the whole side and the piece at the far end (for example, in practice[4] give JK and PK instead of JP and PK), so students find the piece at the shared corner first.
- **N3. Source tags are explained three nights early.** 3.1's assignment says what tags like F6 are, but the first student prompt with a tag is in Lesson 4 (`ts-railing-cut`, and the Lesson 4 intro paragraph). **Fix:** repeat the one-line gloss in 3.4's Words line.
- **N4. A typing example matches answers.** The shared roots line in 3.5's and 3.6's homework assignment (public, and read aloud) uses an example root that is the answer to one 3.6 warm-up item, to the lab's final round D 30-60-90 item and to practice sheet 12. It is only an example, but it is the same mistake the planner found in two lab prompts. **Fix:** use a root that no class or lab item uses (check with the overlap search).
- **N5 (optional). Two kept guided `expect` lines point at the find-the-mistake diagnosis.** 3.5's ("ask whether a leg can be longer than the hypotenuse") is the first step of Guided example 4's solution; 3.2's ("add up all three angles of Kai's triangle") nearly so. Neither states the answer, but both are close to what Unit 1's I1 and R7 reworded. **Fix:** "In Example 4, ask students to label the hypotenuse before they judge Jo's method" / "… to label every angle of the triangle before they judge Kai's equation".
- **N6. Three sentences go beyond the brief.**
  - 3.1 `mtb.text[0]`: "the deck hangs between two long frames". F3/F5 say the bridge is "supported by two longitudinal trusses" on its sides; "hangs" suggests a suspension bridge. **Fix:** "the deck runs between two long frames called trusses, one on each side (F3)".
  - 3.5 `hook` and `mtb.text[0]`: "A trail map shows the distance across the ground, as if the hill were flat." Not in the brief, and printed trail lengths are often measured along the ground. **Fix:** "Distance measured on a map is horizontal: the map is flat. The climb is the other leg…".
  - 3.6 `mtb.text[0]`: "Designers often pick shapes with simple angles…" is a claim about designers. **Fix:** "A shape with simple angles has a useful property: one measurement gives all the others."
- **N7. Two more tight stages.**
  - 3.6's 3-minute launch has students fold, measure two lengths, divide to two decimals, then the teacher collects five or six answers and asks why they agree. **Fix:** hand out squares with the fold already made, or let the collection run into Teach 1.
  - 3.1 Teach 3 (7 minutes) holds the strip demonstration, the figure, the "exactly equal" case, why one check is enough, the third-side worked example, the equal-sides case, settling the launch vote, four slips and a four-part check. **Fix:** leave the equal-sides case to practice[6], which already has it.
- **N8. Unit report corrections.**
  - §4 item 6 says "in several lessons". It is all six: L1 `tc-sides-pratt` and `tc-angles-pratt`, L2 `ta-sum-pratt` and `ta-exterior`, L3 `tg-prove-facts` and `tg-use-angle`, L4 `ts-railing-cut` and `ts-railing-diag`, L5 `tp-diagonal`, L6 `tr-warren-height`. In Lessons 2, 3 and 4 the worked example states the next items' answers outright.
  - "Numbers close to the lab's" names two bare decimals that are also class answers. **Fix:** "two decimals appear in both, in unrelated questions".
  - After I3, the plan file's header comment and §3 ("no class figure, number or wording is one of the lab's") should match what changed.
- **N9. 3.1's 8.G.B.6** is "Explain a proof of the Pythagorean Theorem and its converse". 3.1 uses the side test as a rule without proof. **Fix:** keep it, but say "related" in the unit report, or drop it from 3.1 (3.5 carries it).
- **N10 (optional). Two small figure labels.** The opening-angle figure in 3.1 labels c but not a and b, which the formulas above it use; the person's triangle in 3.4's shadow figure has no right-angle mark (the tree's has one). At 390 px the figure labels are small but readable.
- **N11 (optional). CPCTC.** Unit 2's course map has the skill `cpctc`, and the old 3.3 used the name. The new 3.3 says "corresponding parts of congruent triangles are equal" without it. **Fix:** add "(CPCTC, from Unit 2)" once, in the worked proof's answer.

**What the old plans had that the new ones don't.** The new plans keep the strips, the torn corners, the parallel-line proof, the SSA construction, the tree's shadow, the grade extension and the feature set (now labeled fictional). The desk-lamp shadow fallback was rightly dropped: a lamp is a point source, so height ÷ shadow isn't constant. Two things were lost:
- **The bike frame.** The old 3.1–3.3 used the frame's front and rear triangles throughout, and the course map's MTB hooks for 3.1 and 3.2 are about the frame. The new plans use none. The old frame claims weren't in any brief, so dropping them is defensible. A labeled-fictional frame drawing in one practice item per plan would keep the course map's hook without a claim. Optional.
- **Old 3.5's GPS question** (is a GPS reading's extra distance explained by climbing?) was a good reasonableness item. It rested on a claim about GPS error that isn't sourced, so leaving it out is defensible.

## 3. Lab fit, lesson by lesson

| Lab lesson (route), spec minutes | Graded items, then the sheet | Trap codes (lesson + sheets 0–23) | Taught in class | Gaps |
|---|---|---|---|---|
| 1 The Cut List (#classify), 30 | 13 (two tick-all, one two-field), a predict-first, the triangle builder; 3 per cut-list sheet | sides-count, iso-equi, one-angle-only, angles-wrong, short-sum, equal-ok, diff-forgot, right-only, strict-inequality, missed-one | All 10. The side test (used by the sheets' hints), two-character point names (K1–K3), strict limits, a lower limit of 0 for equal sides (sheet 9 has 13 and 13), x-sides with the smallest whole number, the Words line. | none |
| 2 Reading the Angles (#angles), 30 | 14 (three two-field), a predict-first, the angle reader; 3 per angle sheet | exterior-for-interior, sum-not-third, remote-one, interior-for-exterior, exterior-in-sum, iso-not-halved, apex-copy, one-base-only, iso-sum-180, right-angle-forgot, x-not-angle | All 11. Exterior angle both ways, base angles in any position, three equation types. | N1 (outrigger words) |
| 3 Matching Panels (#congruence), 30 | 15 (one tick-all, one two-field), a predict-first (the leaning panel), the panel matcher, a written reason; 2 per matching sheet | criterion-wrong, included-angle, ssa-confusion, extra-fact, reason-wrong, wrong-part, wrong-angle, sign-error, x-not-length, missed-one | All 10. Letter order with two-character names, HL against SAS, why four pinned sides lean, "name a criterion" for the written answer (followed up next day). | N1 (mirror panel, floor beam) |
| 4 The Scale Model (#similar), 30 | 15, a predict-first, the scale bench; 2 per model sheet | unit-convert, scale-flip, additive-scale, parallel-missed, criterion-wrong, similar-congruent, ratio-flip, wrong-part | All 8. 1:n with feet to inches both ways, AA from a parallel line, SSS~, shadows. | I1, N2, N3 |
| 5 Sizing the Diagonals (#pythagoras), 30 | 15 (one two-box), a predict-first, the squaring tape; 2 per tape sheet | add-legs, no-root, subtract-squares, add-for-leg, subtract-sides, converse-direction, close-enough, not-simplest, two-d-only, negative-length | All 10. Decimals in the converse, a√b in two boxes, the box diagonal, the rejected root. | none |
| 6 Special Panels (#special), 30 | 13 (one two-box, one two-field), a predict-first, the layout switcher; 2 per panel sheet | double-not-root2, wrong-ratio, add-legs, halve-hyp, multiply-not-divide, long-leg-wrong, short-for-long, long-for-short, double-long, warren-angle, special-mixup | All 11. From any side, height to side (the lab's Warren-depth item), dividing by a root, the square's diagonal angle, comparing layouts. | I3 |

**Final.** Truss Layout Certification (12 items, pass mark 10, first try) uses only codes taught across the six plans. No plan sets it; 3.6's notes mention it (planner's open question 2).

**No lab item in class, apart from I3.** Class contexts are paper strips, a sign brace, boards, ramps, an A-frame, a loop of trails, a map stand, sign brackets, a gate panel, a classroom model, a photo, a marker and lookout tower, a fence and chimney, a jump, a badge, a platform, a crate, a shelter and a skills park. No class figure uses the lab's bridge, its 6-8-10 panel, its 37°/53° readings, its railing, its 1:16 model or its shadows.
- Of the number sets shared with a lab string (16), all but I3 are coincidences in unrelated items.
- One class apex (3.3 warm-up item 3) equals the apex on angle sheet 1. That is next-day retrieval of the lab, which is fine.
- The `homework.review` questions quote the lab by design; I1 is the one that quotes it wrongly.

**The planner's lab problems (unit report §4), checked in code.** Nothing in the lab was changed.

| # | Planner's claim | Finding |
|---|---|---|
| 1 | Two prompts' typing example is the exact answer | **Confirmed.** `tp-deck-brace` (the deck brace, 8 by 4) and `tr-45-diag` (the 8 ft square's diagonal): each prompt's "or exact like …" example is that question's answer. |
| 2 | `tg-ssa`'s solution uses a 30-60-90 triangle before Lesson 6 | **Confirmed.** The solution finds the distance to the angle's other arm as half the diagonal, "as in a 30-60-90 triangle". Also, the Lesson 3 criteria workbench says HL works "because Pythagoras fixes the third side", which is Lesson 5 (students know the theorem from grade 8, so this is minor). 3.3's resource note covers the first. |
| 3 | The spec calls Transformations "Unit 2" | **Confirmed.** Spec A3, row "Congruence as rigid motion", says "Geometry Unit 2: Transformations". The course map has Unit 2 as Reasoning and Proof and Unit 5 as Transformations. 3.3 teaches slides, turns and flips in plain words and its note points to Unit 5. |
| 4 | "Mission" and "Lesson" labels | **Confirmed.** The written-work label reads "(Mission 3)", the tutor panel and report use `stageWord: 'Mission'`, and the report's revisit links read "Mission n: …"; the lesson pages, the final's sections and the board say "Lesson n". |
| 5 | Source tags in a student prompt | **Confirmed.** `ts-railing-cut`'s prompt ends "(54 in, F6)", and the Lesson 4 intro paragraph cites F6; the opening card cites F3 and F6. See N3. |
| 6 | First guided questions repeat the worked example | **Confirmed, and in all six lessons** (list in N8). |
| 7 | The written answer is "saved for your tutor" | **Confirmed.** The `tg-why` prompt says "Saved for your tutor and printed on your layout sheet". 3.3's follow-up has students read theirs aloud. |

## 4. Check outputs (pasted; answer values omitted)

```
$ export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH

# Run by the main session on 2026-12-16 with these drafts swapped in (not rerun: shared tree)
$ node scripts/build-teacher-curriculum.mjs
wrote 85 files and private-content/build/teacher-lessons.json (79 lessons). Upload with: node scripts/admin.mjs lessons-upload

$ node scripts/check-site.mjs
NOTE  Frame the Line: 5 of 5 photo credits are still blank (logic/film.js)
FAIL  Every topic in the current quarter (2) has a published lesson plan  (6 missing: geo.triangle-classification,
      geo.triangle-angle-relationships, geo.triangle-congruence, geo.similar-triangles, geo.pythagorean-theorem,
      geo.special-right-triangles)
838/839 checks passed.
      (expected while the drafts are unpublished and the old plans set aside; clears at Gate Q; normally 839/839)

$ node scripts/lesson-plan-render.mjs …
ok   triangle-classification desktop {"sections":12,"figures":3,"overflow":false,"rawMarkup":[],"wideMath":[]}
ok   triangle-classification phone   {… "figures":3,"overflow":false …}
ok   triangle-angle-relationships desktop/phone   figures 4, overflow false
ok   triangle-congruence desktop/phone            figures 2, overflow false
ok   similar-triangles desktop/phone              figures 3, overflow false
ok   pythagorean-theorem desktop/phone            figures 2, overflow false
ok   special-right-triangles desktop/phone        figures 2, overflow false
12 of 12 renders clean.

# Run by the reviewer
$ node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/geo/parked/u3-triangles.mjs panel-point
geo.triangle-classification      calculations also in the lab: none   decimals also in the lab (check context): one (value omitted)
geo.triangle-angle-relationships calculations also in the lab: none   decimals: none
geo.triangle-congruence          calculations also in the lab: none   decimals: none
geo.similar-triangles            calculations also in the lab: none   decimals (check context): two (values omitted)
geo.pythagorean-theorem          calculations also in the lab: none   decimals: none
geo.special-right-triangles      calculations also in the lab: none   decimals: none
No calculations shared with the lab.
      (the decimals were read in context: unrelated items. The tool doesn't see I3, which is a root, not a calculation)

$ node scripts/lesson-plan-scan.mjs <plans> panel-point lesson-specifications/reports/lesson-plans/geo-u3-plans.md --kept
6 plans, 274 answer strings, 12802 lab strings, 1 report(s)
FAIL: 0
READ: 10   (answer in kept text: 10; all read: activity givens, the 19.9/20.1 readings the investigate question gives,
            the angle names 30°/60°, the launch's measured ratio; none is an answer students are asked to find)

$ node scripts/lesson-plan-scan.mjs … --phrases
FAIL: 0
READ: 90   (80 phrases shared with the lab: standard wordings of definitions, criteria and theorems, wanted for
            vocabulary match; the same 10 kept-text lines)

$ node scripts/test-panel-point.mjs
64/64 checks passed.

$ node private-content/lesson-plans/geo/checks/u3.mjs        (planner's, comparison only)
301 numeric statements in the math markup worked out
48 equations in x checked at the solution given
1657 passed, 0 failed

$ node review-geo-u3/math.mjs                                (reviewer's own)
FAIL 3.4 homework.review[0] names the lab's model scale 1:16 (it says: 1:12)        (I1)
geo.* (all six): 5/3/8/7/7/7/8/5 = 50; checks 3; warm-up 4; guided model>together>try>try (mtb 1);
                 practice 12, MTB 17%; exit 3; review 2; homework 30 min
3.4 activity: the two class ratios and the 50 cm prediction agree with the plan's "about" values
321 passed, 1 failed

$ node review-geo-u3/overlap.mjs
lab strings 9362
APEX (3.3 warm-up[2]) = angle sheet #1 apex                       (next-day retrieval; fine)
12-16-20 triple: none          15-20-25 triple: none          legs x and x + 5, hypotenuse 25: none
45-45-90 with 5 ft legs: Q:kc-tr-1, P:special#6                     (I3)
vocabulary roots: the 3.6 "exact value" example in Q:kc-tr-3, P:special#8, #18, F2   (I3, related)
typing example root: P:special#12, F4                               (N4)
1:12 model with 8 ft: P:similar#9, #10, #12                         (I1 option b)
class items with all their numbers in one lab string: 16            (read: I3 plus 15 unrelated coincidences)

$ node review-geo-u3/traps.mjs
classify    angles-wrong diff-forgot equal-ok iso-equi missed-one one-angle-only right-only short-sum sides-count strict-inequality
angles      apex-copy exterior-for-interior exterior-in-sum interior-for-exterior iso-not-halved iso-sum-180 one-base-only
            remote-one right-angle-forgot sum-not-third x-not-angle
congruence  criterion-wrong extra-fact included-angle missed-one reason-wrong sign-error ssa-confusion wrong-angle wrong-part x-not-length
similar     additive-scale criterion-wrong parallel-missed ratio-flip scale-flip similar-congruent unit-convert wrong-part
pythagoras  add-for-leg add-legs close-enough converse-direction negative-length no-root not-simplest subtract-sides
            subtract-squares two-d-only
special     add-legs double-long double-not-root2 halve-hyp long-for-short long-leg-wrong multiply-not-divide short-for-long
            special-mixup warren-angle wrong-ratio
final       (22 codes, all among the above)
MISCONCEPTIONS 56

$ node review-geo-u3/strip.mjs
answer fields used: warmup[].a, stages[].check.a, guided[].steps, guided[].answer, practice[].a, exit[].a, exit[].why,
  activity.answers, homework.review[].a, resources.challenge[].a          SQL strips each: yes (10 of 10)
answer strings 292
whole answers in public lessons.json (U3 entries): 0
answer pieces in the same plan's public entry: common angles (45°, 60°, 180°) and one root in the homework
  assignment's typing example (N4)
kept-text hits after filtering givens and common angles: read by hand; all coincidental values except
  VOCAB holds geo.pythagorean-theorem stages[4].check answer piece          (I2)
```

| Check | Result |
|---|---|
| SQL `lesson_without_answers()` | Strips every answer field the plans use (table above). No `work` field is used. It keeps `vocab`, `foundation` (worked examples, by design), `teach`, `expect`, `ask`, `ifWrong`, `investigate`, `homework.before`/`assign`/`followup` and the rest of `resources`; I2's vocabulary case is there. |
| Public `lessons.json` (review build) | U3 entries hold title, hook, summary, standards, objectives, question, mtb, the activity's title/objective/materials, counts and the homework assignment; no answer field and 0 whole answers. |
| Standards | Re-read on thecorestandards.org, 2026-12-16: [HSG/SRT](https://www.thecorestandards.org/Math/Content/HSG/SRT/), [HSG/CO](https://www.thecorestandards.org/Math/Content/HSG/CO/), [8/G](https://www.thecorestandards.org/Math/Content/8/G/), [7/G](https://www.thecorestandards.org/Math/Content/7/G/), [HSA/REI](https://www.thecorestandards.org/Math/Content/HSA/REI/). All 14 codes exist. |
| Figures (all 16, desktop; spot-checked at phone width) | △DEG ticks and lengths as captioned; the opening angle's three triangles with the right verdict under each; the 9-8-20 gap; the parallel through G with alternate angles placed correctly; the exterior angle at E; △JHK on its side with the apex at J; the angle chase (J, M, N, P collinear, MK = MN ticked, both given angles where stated; measured in `math.mjs`); the SSA swing (two distinct M points); the kite with ∠1, ∠2 and ticks; the 8-11-14 / 20-27.5-35 pair (sides on the right edges); PQ ∥ KM with matching corner arcs; the shadows; the four-triangle square (a and b alternate correctly); the box at a slant with floor and space diagonals; half a square; half an equilateral triangle. |
| Unit report | No answers found (read by hand), apart from the bare decimals in N8. Its lab-problem list is accurate (§3 above), with item 6 understated. |
| This review | Read by hand for answers: none. Numbers here are counts, minutes, percentages, standards codes, item ids, sheet numbers and the lab's own public values. |
| Git | `private-content/` is ignored. Nothing was staged, and nothing was changed apart from this file. |

## 5. What wasn't verified

- **The lab as a student:** not played in a browser. Every item, sheet and final round was generated in Node and the lesson pages were read in code; the night's load was judged from item counts and the spec's 30 minutes.
- **Build, check-site and render:** not rerun by the reviewer (shared tree); their 2026-12-16 output was read and judged. The generated topic pages from that build were set aside afterwards, so only the public `lessons.json` from the build was scanned, not the HTML.
- **Phone renders:** figures checked in a sample of phone screenshots, and whole pages by the render's measurements (overflow, raw markup), not by reading each full-page phone screenshot.
- **Timing:** judged from content, not from a lesson taught in class.
- **The 80 shared phrases** were read as a list, not each in its lab context.
- **The planner's planted-error test** (156 of 160 caught) wasn't reproduced.
- **The live SQL:** not run (no live-Supabase suite); the function was read and simulated.

## 6. Proposed fixes (awaiting the owner's approval)

1. **I1:** choose option (a) or (b).
2. **I2, I3:** as written in §2.
3. **I4:** choose option (a) or (b).
4. **Nits N1–N11** as written. N5, N10 and N11 and the bike-frame note are optional.

All fixes go in the private plans, apart from the unit report notes (N8, N9). After the fixes:
- re-run `checks/u3.mjs`, the overlap and scan tools, and the reviewer's math, overlap and strip scripts
- rebuild and re-render with the same temporary swap, and confirm check-site fails only on the unpublished-drafts line
- append the results here

Then sign-off (Gate Q). The planner's open questions in the unit report §5 still stand: six nights of 30 minutes, the certification as an assessment, the side test in 3.1, and whether to fix the lab's two typing examples and `tg-ssa` before publishing. The reviewer would add Lesson 4's source tag and the "Mission"/"Lesson" labels to that lab list, for the lab workflow.

## 7. Approved fixes applied (2026-12-16)

**The owner's approval, verbatim:** "approve option a for all Geometry fixes".

So every finding was applied: I1 with option (a), I2 and I3 as written in §2, I4 with option (a), and N1–N11 as proposed. The changes are in the private plans (`private-content/lesson-plans/geo/parked/u3-triangles.mjs`, still in `parked/`, all six still `status: 'review'`) and their math check (`private-content/lesson-plans/geo/checks/u3.mjs`). No lab, spec, other unit or generated file was touched. No answers below.

### What changed

| # | Plan, field | Done |
|---|---|---|
| I1 (a) | 3.4 `homework.review[0]` | Now uses the lab's 1:16 model: how long the 8 ft panel is on it, and why feet become inches first. The key was recomputed from the lab's own `BRIDGE` values (the check script now imports `BRIDGE` from `logic/model.js`, asserts the scale and panel, and fails if 1:12 appears in the question or key). |
| I2 | 3.5 `vocab` "Simplest root form" | The example is now a root that no check, practice, exit or lab item uses (the one §2 suggested). Teach 3 check (a) is unchanged and its answer is no longer in the kept text. |
| I2 | 3.3 `warmup[1]` | Different triangles and a different shared part: two overlapping triangles that share an angle, still retrieving the reflexive property. Teach 3 check (b) now asks students to find the added fact themselves (its triangles and shared side appear nowhere earlier in the lesson). |
| I3 | 3.6 `warmup[0]` | Legs of 13, as proposed. No lab item or sheet uses them (searched in every generated question, sheet and the workbench). Its answer was then found in 3.6 `practice[6]` (the square's diagonal), so that item was given a new diagonal whose answer is used nowhere else in the unit or the lab. |
| I3, related | 3.6 `vocab` "Exact value" | The example is now a root that nothing in the class or the lab uses. |
| I4 (a) | 3.3 Teach 1 | The teacher sketches two recipes (SAS and ASA) and points to the table for the other three; students sketch and mark two criteria (SSS and AAS), not all five. Minutes unchanged (8). |
| I4 (a) | 3.5 Teach 1 | The teacher thinks aloud through part (a) of the worked example only; for a leg, the rearranged formula goes on the board with "subtract when a leg is missing", and part (b) stays in the foundation as a reference. The launch trail is now check (a) (replacing the old (a), the same skill), so every student works it and the guesses are settled when the whiteboards go up; its `ifWrong` gained a line for it. Minutes unchanged (8). |
| N1 | 3.2 and 3.3 `homework.assign` "Words in the lab", and each `before` list | 3.2 now glosses outrigger (post, floor beam, brace) and "the brace's foot"; 3.3 adds floor beam and the mirror panel (the matching panel at the other end, flipped). |
| N2 | 3.4 `practice[4]` | Gives the whole side and the piece at the far end, so students find the piece at the shared corner first; `homework.before` names the step. |
| N3 | 3.4 "Words in the lab" | Repeats the one-line gloss of source tags such as F6. |
| N4 | `ROOTS` (3.5 and 3.6 homework assignment) | The typing example is now a root that no class or lab item uses. |
| N5 | 3.2 and 3.5 Guided `expect` | Reworded as proposed: label every angle (3.2) or the hypotenuse (3.5) before judging the method. |
| N6 | 3.1 `mtb.text[0]`, 3.5 `hook` and `mtb.text[0]`, 3.6 `mtb.text[0]` | "Hangs" became "runs between … one on each side" (F3/F5 noted in a code comment; the source tag was left out of the teacher-facing sentence, since no plan cites brief tags); the map sentence now says map distance is horizontal because the map is flat; the claim about designers became a property of shapes with simple angles. |
| N7 | 3.6 launch, 3.1 Teach 3 | 3.6's squares come already folded (the setup note says so). 3.1 Teach 3 no longer teaches the equal-sides case; it is left to practice question 7, and `homework.before` points there. |
| N8 | Plan file header | The header now lists the lab's 45-45-90 legs and typing examples among what is avoided, and says `homework.review` quotes the lab on purpose. The unit-report corrections (§4 item 6, the "numbers close to the lab's" wording, §3's sentence) were **not** made here: the unit report was outside this pass's files. |
| N9 | 3.1 `standards` | Option (a), keep 8.G.B.6, is a unit-report wording change ("related"); **not made here** for the same reason. The plan is unchanged. |
| N10 | 3.1 opening-angle figure, 3.4 shadow figure | The opening-angle figure now labels a = 5 and b = 4 (caption too; the figure box was widened and still keeps its true shape in the check); the person's triangle has a right-angle mark. |
| N11 | 3.3 worked proof `answer` | Adds "(CPCTC, from Unit 2)" once. |

All six plans still total 50 minutes (5/3/8/7/7/7/8/5); no stage's minutes changed.

### Check outputs (re-run 2026-12-16; answer values omitted)

```
$ export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH

$ node private-content/lesson-plans/geo/checks/u3.mjs
302 numeric statements in the math markup worked out
48 equations in x checked at the solution given
1670 passed, 0 failed
      (was 1657; new assertions: the lab's scale and panel from model.js, the 3.4 review key,
       practice[4]'s first step, the new 3.5 check (a), the 3.5 vocabulary root,
       the 3.6 warm-up and practice[6])

$ node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/geo/parked/u3-triangles.mjs panel-point
geo.triangle-classification      calculations also in the lab: none   decimals (check context): one (value omitted)
geo.triangle-angle-relationships calculations also in the lab: none   decimals: none
geo.triangle-congruence          calculations also in the lab: none   decimals: none
geo.similar-triangles            calculations also in the lab: none   decimals (check context): two (values omitted)
geo.pythagorean-theorem          calculations also in the lab: none   decimals: none
geo.special-right-triangles      calculations also in the lab: none   decimals: none
No calculations shared with the lab.
      (the same three decimals as in §4, read again in context: unrelated items)

$ node scripts/lesson-plan-scan.mjs private-content/lesson-plans/geo/parked/u3-triangles.mjs panel-point
6 plans, 274 answer strings, 12802 lab strings, 0 report(s)
FAIL: 0
READ: 10   (answer in kept text: 10; the same ten judged in §4, each read again: the angle chase's
            given angle, a recipe length the activity gives, the two readings the investigate
            question gives, the angle names 30° and 60°, the launch's measured ratio, and the
            feature brief's given lengths; none is an answer students are asked to find)

$ node /private/tmp/…/scratchpad/geo-u3-fix/validate.mjs     (checkLesson from content/teacher-curriculum/schema.mjs, as the build calls it)
geo.triangle-classification        status review  stages 5/3/8/7/7/7/8/5 = 50  schema errors: 0
geo.triangle-angle-relationships   status review  stages 5/3/8/7/7/7/8/5 = 50  schema errors: 0
geo.triangle-congruence            status review  stages 5/3/8/7/7/7/8/5 = 50  schema errors: 0
geo.similar-triangles              status review  stages 5/3/8/7/7/7/8/5 = 50  schema errors: 0
geo.pythagorean-theorem            status review  stages 5/3/8/7/7/7/8/5 = 50  schema errors: 0
geo.special-right-triangles        status review  stages 5/3/8/7/7/7/8/5 = 50  schema errors: 0
all six plans: 0 schema errors
      (the same script searched each plan's kept text for exact roots that are answers: none in 3.1–3.5,
       so I2's vocabulary case is gone; in 3.6 only the bare √2 and √3 of the formulas, and two roots
       from the foundation's worked example, kept by design, that coincide with answers to other questions)

$ node /private/tmp/…/scratchpad/geo-u3-fix/probe.mjs …     (every generated lab question, sheet 0–23, workbench card, and the page and logic source)
the new 3.6 warm-up's answer, exact and as the root of the sum (so no lab 45-45-90 item has legs of 13),
the new 3.6 practice[6] answer, both new vocabulary roots and the roots they simplify,
the new typing example, and the new 3.5 check (a) result and its sum of squares: 11 searches, 0 lab hits each
```

**Not re-run here:** the build, check-site and the render. The shared build is run by another session afterwards (running it now would collide with the Unit 2 work). The render matters for N10: the 3.1 opening-angle figure has longer side labels and a wider box, so it should be looked at on desktop and phone when the main session re-renders with the same temporary swap. Expected: check-site fails only on the unpublished-drafts line (§1).

**Still with the owner or the main session:**
- the unit-report notes N8 (three wording fixes) and N9 ("related" for 8.G.B.6 in 3.1)
- the rebuild, check-site and re-render
- Gate Q sign-off

### Unit report notes (main session, 2026-12-16)

- **N8:** done in `geo-u3-plans.md`. §4 item 6 now names all six lessons and their items, and notes the three lessons whose worked example states the next answers. The "numbers close to the lab's" paragraph no longer names the two decimals. A new paragraph records the I3 change, and it now describes the class-versus-lab overlap the same way the plan header does.
- **N9:** option (a). 3.1's section of the unit report lists 8.G.B.6 as "related" only. The plan is unchanged.

## 8. Re-check after fixes (2026-12-16)

An independent re-checker confirmed the approved fixes in §7 against the plans as they are now (`geo/parked/u3-triangles.mjs`, all six still `status: 'review'`). It read every changed field itself rather than relying on §7. It recomputed every new or changed item in its own scratch script (`geo-u3-recheck/recheck.mjs`, using the kit's `triangles.js` and the lab's `model.js`, `questions.js` and `workbench.js`) and searched the whole lab for each new value: the six lessons, 6 × 24 practice sheets, the four final rounds, the workbench, and the page and component source. Nothing was edited apart from this section. No answers below.

(This section is numbered 8 because the review had no §8. The unit-report notes are a subsection of §7.)

### Per finding

| # | Result | Evidence |
|---|---|---|
| I1 | **Confirmed** | 3.4 `homework.review[0]` now names the lab's own scale and panel, and its key is the lab's value, recomputed from `BRIDGE` (scale and panel) and equal to `M0.model.panel`. It matches what `ts-scale-model` asks that night. The "easy numbers" reasoning is gone. The key now explains why the units must match. The guard is in `checks/u3.mjs`: it imports `BRIDGE`, asserts the scale and the panel, asserts the key from them, and fails if "1:12" appears in the question or the key. The rest of 3.4's review block has no 1:12 either. |
| I2 (3.5) | **Confirmed** | The "Simplest root form" vocabulary example is now a different root from Teach 3 check (a). It is correct, it appears nowhere else in the unit, and neither its root nor its simplified form appears in the lab. Check (a)'s answer is in none of 3.5's kept fields (vocabulary, foundation, teach, expect, ask, check questions, `ifWrong`, investigate, homework text, guided, practice and exit questions). |
| I2 (3.3) | **Confirmed** | Warm-up item 2 now uses other triangles, with other letters and a shared *angle*. It still retrieves the reflexive property, which Unit 2's `geometric-proofs` plan teaches, with an angle example. Teach 3 check (b)'s pair of triangles and their shared side appear nowhere earlier in the lesson. (The SSA figure reuses the letters J, K and M, but it is a different figure with no shared side.) So students have to find the added fact themselves. Check (c) was recomputed and is correct. |
| I3 | **Confirmed** | 3.6 warm-up item 1's legs are no leg the lab uses. The sheets' legs are 2, 3 and 5–12 across all 24 sheets; the knowledge check uses another value; the final's 45-45-90 items use three others. Its answer, exact, as the root of the sum and as a decimal, is nowhere in the lab and appears once in the unit. `practice[6]` (the square's diagonal) now has an answer that appears in no other item of the unit, in no other Geometry plan file, and nowhere in the lab, exact or as a decimal. It differs from the warm-up's answer, and its 45° part is kept. The "Exact value" vocabulary root appears only there, and its exact forms aren't in the lab. Its decimal matches one lab *trap* value, but the plans never print that decimal. |
| I4 (3.3) | **Confirmed** | Teach 1: the teacher sketches two recipes (SAS, ASA) and points to the table for the other three. Students sketch two (SSS, AAS). Together the four sketches cover every criterion the four-part check asks for. Estimated: define and table ≈ 1.5, two recipes ≈ 1.5, two-finger demonstrations and the AAS reason ≈ 1.5, student sketches ≈ 1.5, the check with thinking time ≈ 2. About 8 minutes: tight but it fits, where before it was 9–10. |
| I4 (3.5) | **Confirmed** | Teach 1: the proof figure is said in two sentences, only part (a) of the worked example is thought aloud, and the leg rule is written beside it. The launch trail is now check (a), so the separate calculator walk-through is gone, and (a) got its own `ifWrong` line. Part (b) stays in the foundation as a reference; check (b) and Guided example 4 practise the leg. Estimated: figure and theorem ≈ 1.5, part (a) and the leg rule ≈ 1.5, labeling and the why-questions ≈ 1.5, the three-part check, one part needing a calculator ≈ 3. About 7.5–8 minutes. Check (a) was recomputed and matches the launch's givens (to the tenth, and the extra length), and its result appears nowhere earlier in the lesson or in the lab. |
| N1 | Confirmed | 3.2's "Words in the lab" glosses outrigger, floor beam, brace and the brace's foot; 3.3 adds floor beam and the mirror panel; both `before` lists name them. |
| N2 | Confirmed | 3.4 `practice[4]` gives the whole side and the far piece; the key finds the piece at the shared corner first, then the factor, then both lengths (all recomputed); `before` points to "practice question 5". |
| N3 | Confirmed | 3.4's Words line repeats the source-tag gloss. |
| N4 | Confirmed | The shared typing example (3.5 and 3.6) is consistent in both spellings, is no class answer, and isn't in the lab in any form. |
| N5 | Confirmed | 3.2 and 3.5 Guided `expect` lines reworded as proposed. |
| N6 | Confirmed | "Hangs" gone from 3.1 ("one on each side"); 3.5's map sentence no longer says "as if the hill were flat"; 3.6's claim about designers is now a property of shapes. |
| N7 | Confirmed | 3.6's squares come already folded (setup note matches). 3.1 Teach 3 leaves the equal-sides case to practice question 7, which has it; `before` says so. |
| N8 | Confirmed | The plan header now lists the lab's 45-45-90 legs and typing examples among what is avoided. In the unit report, §4 item 6 lists the same twelve item ids as §2 here, in all six lessons, and the "numbers close to the lab's" paragraph names no decimal. The overlap tool finds two distinct decimals, as the report says. The new I3 paragraph describes the change without numbers. |
| N9 | Confirmed | The unit report lists 8.G.B.6 for 3.1 as "related" only. The plan still lists it, which is what option (a) intended. |
| N10 | Confirmed | Opening-angle figure: three "a" and three "b" labels, each on a side whose drawn length matches it; every label inside the box; the box keeps its true shape (planner's check). The person's triangle in 3.4's shadow figure has its right-angle mark. The main session viewed 3.1's figure at both widths. |
| N11 | Confirmed | "CPCTC, from Unit 2" appears exactly once in 3.3. |

Stage minutes: all six still 5/3/8/7/7/7/8/5 = 50.

### New problems (ranked)

No blockers. No important findings. Three optional nits:

1. **3.6: one value used twice.** The new warm-up legs equal the short leg in the foundation's 30-60-90 worked example (a). §2 asked for a value "not used elsewhere in 3.6". The two answers differ (√2 against √3), and nothing is given away. But the warm-up's answer is left on the board ("Leave the answers up"), so the two same-number answers sit side by side. That could feed the √2/√3 mix-up, or serve as a deliberate contrast. **Fix (optional):** change the worked example's short leg to an unused value, or have Teach 2 point out the contrast.
2. **Unit report §3 counts are out of date.** The checks table still shows the planner's first counts, and the build section shows the post-render count. Neither shows the post-fix run, which §7 here records. Its closing sentence ("no class figure or number is one of the lab's", apart from the 3-4-5 multiples and the two decimals) is a little absolute. This review found coincidental number sets in unrelated items and one apex shared with an angle sheet as next-day retrieval (§3). **Fix (optional):** add the post-fix check line, and say "no class item reuses a lab item".
3. **3.3 warm-up item 2: name the version.** Unit 2 names the version of a property ("of Equality" or "of Congruence"). The key says only "the reflexive property". **Fix (optional):** accept either version in the key.

### Check outputs (re-run 2026-12-16; answer values omitted)

```
$ export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH

$ node private-content/lesson-plans/geo/checks/u3.mjs
302 numeric statements in the math markup worked out
48 equations in x checked at the solution given
1670 passed, 0 failed

$ node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/geo/parked/u3-triangles.mjs panel-point
all six topics: calculations also in the lab: none
decimals also in the lab (check context): 3.1 one, 3.4 two (two distinct values; read in context: unrelated items)
No calculations shared with the lab.

$ node scripts/lesson-plan-scan.mjs private-content/lesson-plans/geo/parked/u3-triangles.mjs panel-point \
    lesson-specifications/reports/lesson-plans/geo-u3-plans.md lesson-specifications/reports/lesson-plans/geo-u3-plans-review.md --kept
6 plans, 274 answer strings, 12802 lab strings, 2 report(s)
FAIL: 0
READ: 10   (answer in kept text: 10; the same ten as §4 and §7, each judged again: the angle chase's given
            angle (two lines), recipe C's given length, the two readings the investigate question gives, the
            angle names 30° and 60°, the launch's measured ratio (also in a misconception reply), and the
            feature brief's two given lengths. None is an answer a student is asked to find.)

$ node <scratchpad>/geo-u3-recheck/recheck.mjs        (the re-checker's own: I1–I4, N1–N11, new values against
                                                        every lab question, sheet 0–23, final round and workbench card)
102 passed, 0 failed
```

**Reports read by hand for answers.** The unit report has none. In this review, §1–§7 name only givens, counts, ids and the lab's own public values, and this section names none.

**Not re-run here:** the build, check-site and the render. The main session ran them on 2026-12-16 with the drafts swapped in: 85 files and 79 lessons, no schema errors; check-site 854/855, the one FAIL being the expected unpublished-drafts line; 12 of 12 renders clean at desktop and phone width. It then swapped back (855/855).

### Verdict

**Ready for Gate Q.** Every important finding (I1–I4) and every nit (N1–N11) is applied as the owner approved, and the changed numbers are right. No new blocker or important problem. The three nits above are optional. The rubric's categories that I1–I4 held back (Math, Evidence alignment, Lab fit, Timing, Technical and privacy) now meet PASS. Gate Q sign-off and publishing are the owner's.

### Re-check nits applied (2026-12-16)

> No answers here: changes are paraphrased, with no given or answer value.

The owner approved the re-check fixes ("yes, apply all the Geometry ... fixes"): nits 1 and 3 above. A helper applied them in the private plans (`geo/parked/u3-triangles.mjs`); all six plans stay `status: 'review'`, and the file stays in `parked/`. Nit 2 (unit report counts) wasn't in this request and is unchanged. No lab was edited.

| Nit | What changed |
|---|---|
| **1** (3.6) | The foundation's 30-60-90 worked example, part (a), has a new short leg, and its hypotenuse and long leg (exact and decimal) and the example's answer line were recomputed from it. The new value was screened by script: neither it, its double nor its long-leg decimal appears anywhere in the parked Unit 3 plans or in Panel Point's code (lessons, practice sheets, whose 30-60-90 short legs are small whole numbers, the knowledge checks, the four final rounds and the workbench). It also appears in no other Geometry plan file. It no longer matches the warm-up's legs. `checks/u3.mjs` now computes the new values with the kit's `special3060` and asserts the printed answer, and a guard fails if the example's short leg matches the warm-up's again. |
| **3** (3.3) | Warm-up item 2's key now accepts either version of the property, "of Equality" or "of Congruence" (Unit 2's names). A guard in `checks/u3.mjs` checks that both names are in the key. |

**Checks (re-run 2026-12-16; answer values omitted)**

```
$ node private-content/lesson-plans/geo/checks/u3.mjs
302 numeric statements in the math markup worked out
48 equations in x checked at the solution given
1673 passed, 0 failed          (1670 before, plus the three new guards)

$ node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/geo/parked/u3-triangles.mjs panel-point
all six topics: calculations also in the lab: none
decimals also in the lab (check context): 3.1 one, 3.4 two (the same two distinct values as before; unrelated items)
No calculations shared with the lab.

$ node scripts/lesson-plan-scan.mjs private-content/lesson-plans/geo/parked/u3-triangles.mjs panel-point \
    lesson-specifications/reports/lesson-plans/geo-u3-plans.md lesson-specifications/reports/lesson-plans/geo-u3-plans-review.md --kept
6 plans, 274 answer strings, 12802 lab strings, 2 report(s)
FAIL: 0
READ: 10   (the same ten as §4, §7 and §8, each a given or a launch reading; none involves the changed items)

checkLesson(L, topic), as the build calls it, on all six plans: [] (no errors)
```

Not run here: the build, check-site and the render (shared tree; the main session runs them). Nothing was staged or committed. Gate Q sign-off is the owner's.
