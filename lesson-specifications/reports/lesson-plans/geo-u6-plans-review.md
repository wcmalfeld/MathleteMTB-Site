---
course: geo
unit: 6
stage: lesson-plans-review
status: review            # review → signed-off (Gate Q)
verdict: needs revision (no blockers)
reviewed_on: 2026-12-19
plans: private-content/lesson-plans/geo/u6-similarity-and-scale.mjs   # git-ignored; new plans, no parked/ step
planning_report: lesson-specifications/reports/lesson-plans/geo-u6-plans.md
lab: learning-lab/quad-sheet/ (the Similarity and Scale lab: Lessons 1–4, the Unit 6 Final and the Unit 6 Report)
gate_p: approved 2026-12-19 ("approve the Geometry Unit 6, 7, 8 and 9 plans")
---

# Geometry Unit 6: Similarity and Scale, lesson plans review

> No answers in this file. The repository is public, and the answers live only in the private plans.

**Verdict: NEEDS REVISION, by the rubric's rule.** No category fails. Three categories need revision, all for fixable reasons:
- **I1 (timing).** Six teach stages hold more than their minutes. Scale Factors is the fullest: it carries two lessons' worth of new material.
- **I2 (lab fit).** One Lesson 4 item (the ratio of ground area to map area) isn't taught in the form the lab asks for it, though the plan says it is.
- **I3 (curriculum).** The Teacher Curriculum pages number the four topics in the course's order, which is not the order the plans are taught in. As built, the page headed 6.1 is the plan written to be taught last.

Everything else is nits. The math is right everywhere: my own script recomputes 563 values and checks with the kit's engines, and none fails. Every next-day review question matches the lab's own values in code. No class calculation is one of the lab's. The plans use the plain names throughout ("the Similarity and Scale lab", lessons by topic name, "Unit 6 Final", "Unit 6 Report"); "Quad Sheet" and "Mission" appear nowhere in them or on the built pages.

**How the review was done:**
- The reviewer was independent. It wrote its own scripts in the scratchpad (`review-geo-u6/`). It ran the planner's `checks/u6.mjs` only to compare.
- It read:
  - all four plans in full, and the planning report
  - the approved spec's A1–A4, and the lab in code: `logic/questions.js` (every graded item, knowledge check, practice-sheet generator and the final's four rounds), `logic/model.js`, the lesson pages in `quad-sheet.js`, and the controls in `components/labs.js`
  - the rubric, the framework, the evidence base, the course map and `docs/TEACHER-CURRICULUM.md`
- **The reviewer's scripts:**
  - `check.mjs`: every numeric answer, recomputed from its givens and compared against the text of the plan field that holds it. It uses `frac.js`, `transforms.js` (`dilate`, `translate`), `triangles.js` (`hypotenuse`) and the lab's `model.js` (read only, for the review questions). It also checks the three figures' coordinates, each "similar or not" and "parallel or not" verdict, that the wrong values quoted in the find-the-mistake examples really follow from the slip named, stage totals, check counts, exit and review counts, the MTB share, the practice order, the guided phases, the warm-up sources and the plain names.
  - `dump-lab.mjs`: every lab item's prompt, type, level and trap codes, by lesson, with three practice sheets and all four rounds of the final.
  - `strip.mjs`: the answer fields the plans use, against `lesson_without_answers()`; and a search of the public `lessons.json` and the four built pages for every stripped answer string.
- Every kept `expect`, `ifWrong`, `followup`, note and activity line was read by hand, as a teacher without answer access would see it.
- The seven standards pages were re-read on thecorestandards.org on 2026-12-19 (through a fetch helper).

## 1. Ratings

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Math | **PASS** | `check.mjs`: 563 passed, 0 failed. That covers scales in words, map to ground and back, miles, every Pythagorean diagonal (all rational, checked with `hypotenuse`), loops, redrawn scales and points, proportions, the triangle proportionality theorem part to part and whole to whole, both converse cases, map errors and half-intervals, every dilate-then-translate image and its other order, every similarity test, the fitting factors, k between maps and back, × k, × k² and × k³, ground areas in square feet and square miles, prism volumes, cube roots, the model heights and the cube counts in the activity. Every worked and guided example's answer line agrees with its own steps. The planner's script agrees (457 passed). Notation is consistent (1 : n, ⟨a, b⟩, ∥, ∼). |
| 2 | Evidence alignment | **PASS** (nit N8) | Each plan has a 4-item warm-up from real earlier topics, never today's content, with the answers given straight after. Each has a prediction launch and three all-student whiteboard checks with thinking time and an `ifWrong` that names a question to ask. Guided practice runs model → together → try (MTB) → try (find the mistake). There are two why-questions in every teach stage. Ideas are linked across a figure or table, a hands-on activity (ruler, lined paper, grid, linking cubes), the rule and the sport's picture. Each plan names 9–12 misconceptions, builds one into a find-the-mistake example, and has a 3-item exit ticket and 2 lab review questions with a follow-up. |
| 3 | Lab fit | **NEEDS REVISION** (I2; nits N1–N4) | `homework.lab` is `quad-sheet` in all four, one lesson a night at 35 minutes (spec A1, and the lab's `MISSIONS`). Every trap code the lab uses in each lesson is named and taught in the matching plan (§3). All eight `homework.review` values match the lab's model. The words and tools in each assignment exist in the lab (map table and its "Map scale" switch, connector planner with its Parallel / Tilted switch, enlarger with k slider, move pad and "Stretch to fill", loop tester, print and resin bench at k = ½, 1, 2, 3 with "Exaggerate heights"). One real gap: I2. |
| 4 | Timing | **NEEDS REVISION** (I1; nit N5) | All four plans total 50 (5/3/8/7/7/7/8/5). Practice climbs concept → standard → MTB → challenge. But six teach stages can't be done in their minutes, and Scale Factors is over by the most (I1). |
| 5 | Curriculum | **NEEDS REVISION** (I3; nit N6) | All 12 course-map skills are objectives and are taught. Warm-up `from` ids are real earlier topics (`geo.pythagorean-theorem`, `geo.dilations`, `geo.translations`, `geo.parallel-and-perpendicular-lines`, `geo.similar-triangles`, `geo.triangle-angle-relationships`, `alg1.proportional-relationships`, earlier Unit 6 topics in the lab's order, and `prior`). The Unit 3 plan does teach the line parallel to a side, so 6.2's warm-up item 3 is fair retrieval. The standards all exist; one doesn't fit as described (N6). The page order contradicts the teaching order (I3). |
| 6 | Sport honesty | **PASS** (nit N7) | Every real-world claim in the stages and the MTB sections is in the spec's A4, from the brief: the USGS 1:24,000 series (F1), "the larger the map scale, the more detail shown" (F2), the accuracy standard and half the contour interval (F3), trails on US Topo maps (F4), and the relief-model statements (F6, with Whiteclouds named as the source). Every plan carries the fictional-alliance and no-advice note; 6.4 adds that the 2× exaggeration is a design choice; 6.2 says the exactly parallel connector is a teaching case. Every class map, plan, course and model is labelled fictional. MTB practice is 2 items per plan (17–18%), plus one MTB guided example each. No real brand appears as a fictional one. |
| 7 | Access | **PASS** (nits N9, N10) | Support, extension and language notes are concrete for each topic: a conversion-chain card, a two-column redraw table, a labelled triangle card, a proportion frame, a two-step card, a three-row ratio table, a "length, area or volume?" strip, cubes on tables, and sentence frames. Vocabulary is defined before use. The three figures have captions that work as text alternatives and match the drawings (coordinates checked in `check.mjs`, and looked at in the renders). |
| 8 | Technical and privacy | **PASS** (nits N11–N13; see the check-site note) | Build: 109 files, 103 lessons. Renders: 8 of 8 clean. The public `lessons.json` has the warm-up as a count only and no answer field for the four plans; none of the 193 stripped answer strings appears in it or in the four built pages. The SQL strips every answer field the plans use. The scan has FAIL 0. The unit report has no answers. check-site: 948/949; the one failure is a stale `supabase/mistakes.sql`, which has nothing to do with these plans (§5). |

## 2. Findings

### Blockers

None.

### Important

- **I1. Six teach stages hold more than their minutes** (P3). Estimated from what each holds, with thinking time and whiteboards for every check part:
  - **6.1 Teach 2 (7 min):** a five-step worked example with the figure labelled as it goes, four named slips, two why-questions, then a four-part check that has a decimal Pythagorean diagonal, a three-leg loop in feet and miles, a planned trail and a mile on the map. About 10–11 minutes.
  - **6.2 Teach 2 (7 min):** the figure, a four-step worked example, settling the launch vote, the AA argument for why the theorem holds, three slips, two rules copied, and a three-part check with decimals. About 9–10. **6.2 Teach 3 (7 min)** teaches two unrelated ideas (the converse, and a map's accuracy limits) with a worked example and a four-part check. About 9.
  - **6.3 Teach 2 (7 min):** a four-row table, a worked example, rectangles, the stretch, settling the launch vote, four slips and a four-part check. About 9.
  - **6.4 Teach 2 (7 min):** the end of one worked example, a second one (ground area, then square miles), four slips, copying, and a four-part check. About 9–10. **6.4 Teach 3 (7 min):** settling the launch vote, a four-part worked example (prism, enlarging, reducing, the stretched copy), the cube root, four slips, and a four-part check that ends with a written sentence. About 10–11.
  - **Why it matters.** Each plan runs roughly 5–8 minutes over as written, so the activity or the exit ticket is what a teacher will drop, and the exit ticket is the evidence for the next day. Scale Factors is the fullest: scale factors between maps, perimeters, areas on paper and on the ground, square miles, prism volume, k³ both ways, the cube root, a model height and the stretched model are two lessons' worth of new material, and its lab lesson is also the longest.
  - **Fix (owner's choice):**
    - (a) **Trim, keeping everything the lab needs.** Cut each over-full check to the two or three parts that carry a lab trap and move the others to the practice list. Hand out the rules as printed cards to annotate, not copy (as the Unit 5 fix did). In 6.2, move the map-accuracy example and its two check parts from Teach 3 into Teach 1, where the other map proportions are, so Teach 3 is the converse only. In 6.1, move "a mile on the map" to Guided example 1, which already works in miles.
    - (b) **Give Scale Factors two class days** (the framework allows this only by the owner's decision): day one for k, perimeters and areas (Teach 1 and 2, the first half of the guided examples), day two for volumes, the cube root, the model height and the stretched model (Teach 3, the cubes activity), with the lab's Lesson 4 set after day two. This also answers open point 3.
    - This review recommends (a) for 6.1–6.3 and (b) for 6.4.
- **I2. 6.4 doesn't teach the area ratio the lab asks for, and says it does.**
  - **What the lab asks.** One advanced Lesson 4 item (`sc-ratio-area`) asks for ground area ÷ map area for any region on the sheet, as a plain ratio with both areas in the same unit: the square of the scale number.
  - **What the class does.** Teach 2 and its second worked example turn a square inch of map into square feet of ground: the square of the feet-per-inch number. `homework.before` cites that example for "the ratio of ground area to map area for a whole map". A student who follows the lesson will give the square-feet-per-square-inch number, which the lab marks wrong without naming the slip. The lab's hints do lead to the right idea, but the lesson hasn't.
  - **Fix:** add one line to Teach 2 and one check part: "On a 1 : n map, lengths on the ground are n times the map's, so areas are n² times, in the same units", with a class scale that isn't the lab's. Then correct the `before` line. (The lab's prompt would also be clearer if it said "both in the same unit": a note for the lab workflow, not for these plans.)
- **I3. The built pages number the unit in the course's order, not the order the plans are taught in.**
  - `content/classes/curriculum.mjs` lists Unit 6 as Scale Factors, Proportional Reasoning, Similar Figures, Scale Drawings, so the Teacher Curriculum's unit page shows 6.1 Scale Factors … 6.4 Scale Drawings. The plans (and the lab, and the spec's A1) run Scale Drawings, Proportional Reasoning, Similar Figures, Scale Factors.
  - **What a teacher would hit.** The page headed 6.1 opens with "the two review questions from the last lesson's lab", assigns the lab's Lesson 4, and ends "this is the unit's last lesson". The page headed 6.4 says it opens the unit. Warm-up sources in the first-listed plan point at topics listed after it.
  - **Fix:** see open point 1 below. This review recommends reordering the four topics in `curriculum.mjs` to the lab's order before these plans are published. Until that is decided, the plans shouldn't be published as they are.

### Nits

- **N1. 6.2: the "turned round" accuracy item is cited to stages that don't do it.** The lab asks for a ground error turned back into map inches. `homework.before` cites Teach 3's check (c) and the third worked example, which only go from map to ground. The skill itself (ground to map divides) is taught in 6.1 and retrieved in the warm-up, so students aren't stranded. **Fix:** cite the warm-up item, or add a one-line part to the check.
- **N2. 6.4: every map-to-map scale factor in class enlarges.** The worked example, Teach 1's check, the practice item and the exit ticket all go to a bigger map. Two of the final's four rounds reprint the sheet at a smaller size (k less than 1). The rule taught covers it, and a side that shrinks is checked, but no map does. **Fix:** make the exit ticket's first question, or one check part, a reprint at a larger scale number.
- **N3. Three places use the lab's own numbers.**
  - The answer-box line in every assignment gives, as its sample of typing with or without commas, a number that is the answer to two Lesson 1 items. The assignment is on the public page. **Fix:** use any other number.
  - 6.1's first practice question uses the pocket map's scale and asks for exactly the distinction that one Lesson 1 trap tests on it. The plans file's own header says this scale is avoided. **Fix:** another scale.
  - 6.4's launch (a cube three times as big each way) uses the same pair of numbers, the other way round, as the lab's cube-root item, and the MTB "pairs" lines state the lab's opening prediction and one knowledge-check answer for the lab's own factor. These are general facts, so this is the mildest of the three. **Fix (optional):** use another factor in the two pairs lines.
- **N4. 6.2's assignment says the connector planner moves S "with the arrow keys".** In the lab, S moves with two buttons ("S down 0.1 in", "S up 0.1 in"); only the enlarger's move pad listens for arrow keys. **Fix:** "with the S up and S down buttons".
- **N5. The 7-minute guided stage and 6.1's activity are tight.** Four examples in 7 minutes is the Unit 5 frame and was accepted there, but 6.1's second example has four steps with a decimal root, and 6.4's first has two multi-digit products. 6.1's desk map asks pairs to measure, compute a diagonal, convert four lengths, draw a half-size copy and write its scale in about 5 minutes. If a pilot teacher runs over, give the half-size copy to early finishers and ask the copy's scale aloud.
- **N6. One "related" standard is described wrongly, and the page can't say "related".** HSG-GMD.A.3 names cylinders, pyramids, cones and spheres; it doesn't name prisms (re-read on the official page, 2026-12-19). The spec's A2 glosses it as "volume formulas for prisms", and 6.4 lists it as a plain standard. See open point 4.
- **N7. One unsourced real-world claim.** 6.1's extension says many hiking maps outside the US are metric at two named scales. It is common knowledge and true, but it isn't in the brief, and the rubric asks for every claim to be. **Fix:** "A fictional metric map at …", or add a source to the brief.
- **N8. 6.4 has no figure.** The table and the cubes carry the idea, and the support notes describe a drawn 2-by-2 square and 2-by-2-by-2 cube. A small figure of those two would give the page the same linked picture the other three plans have (P7). Optional.
- **N9. 6.2 says "P at the top"; the figure and the lab have P at the bottom.** The foundation figure draws P at the lower left with QR along the top, which matches the lab's sheet (the trailhead is the lowest point). But the resources note, the support card, the launch ("3 cm from the top") and the activity ("its top corner P") all put P at the top. A teacher who keeps "the lab's letters on the board" from the note will draw the triangle upside down relative to the lab. **Fix:** say "P is the corner the two cut sides share" and either flip the note and card to match the figure, or say plainly that the activity's triangle is the lab's turned over.
- **N10. Calculators are needed in every lesson but listed once.** Dividing by 5,280, decimal square roots, decimal cubes and squaring 5,280 all need one. Only 6.2's activity lists a calculator. **Fix:** add "a calculator per student" to each plan's "Before class, prepare" line. 6.4's "about 20 linking cubes per pair" is exactly enough only if pairs reuse the first rod; say "about 24".
- **N11. Two kept lines say more than they should.** `lesson_without_answers()` keeps `expect` and `ifWrong`.
  - 6.2 Teach 3's `ifWrong` names an intermediate number from the stripped answer to check part (c). **Fix:** "ask what unit the product is in".
  - 6.3's activity `expect` states the verdict of the second investigate question before asking the question that leads to it. The foundation (kept by design) says the same thing in general terms, so little is lost. **Fix:** "Some pairs decide the order doesn't matter. Ask them to compare where the two triangles are."
  - The four "In Example 4, ask …" lines and the follow-ups that name the slip to reteach were judged against the signed-off Unit 5 plans, which use the same pattern. They name a method to check, not an answer. Left as they are.
- **N12. Phone layout of 6.4's area formula.** At 390 px the formula "ground area = map area × (n ÷ 12)²" is cut off after "map area ×" and has to be scrolled sideways; the layout check doesn't flag it because the box scrolls. Teachers will mostly use desktop or print. **Fix:** write it as "ground sq ft = map sq in × (n ÷ 12)²", or break it over two lines.
- **N13. Planning report.** It says the build and the render were not run; they have now been (§5). Its own §4 note on "Mission" wording in the lab is right: `quad-sheet.js` still says "Mission 4" in the written-work label, "Revisit a mission", "Mission 1: …" on the report's revisit buttons and "Mission board", and passes `stageWord: 'Mission'` to the tutor panel and the report. The lab's written prompt also says "saved for your tutor" where the plans say "teacher". These are for the lab workflow, not the plans.

## 3. The open points, as this review sees them

1. **Should the course be reordered? Yes.** Recommend option (a): reorder Unit 6 in `content/classes/curriculum.mjs` to Scale Drawings, Proportional Reasoning, Similar Figures, Scale Factors.
   - It is the order of the lab (Lesson 3 enlarges the map read in Lesson 1; Lesson 4 uses all three), of the approved spec's A1, and of the plans' warm-up sources.
   - It is also the better mathematical order: the current list puts k² and k³ before the unit has said what a scale or a similar figure is.
   - It is safe by the file's own rules: ids are permanent and don't hold positions, and "topics can be … reordered here without touching any page code".
   - The cost is a rebuild (`build-classes.mjs`, `build-teacher-curriculum.mjs`, `build-knowledge-base.mjs`) and a re-run of `supabase/curriculum.sql`, which needs the owner's approval. Worth checking after the rebuild: the Classes unit page, the lab's "home" topic (already Scale Drawings), and Mathlete Ski's Geometry pages, which share the list.
   - Option (b), a note on the unit page, leaves the page numbers contradicting the lesson numbers inside every plan (I3). Not recommended.
2. **Night 5 as the Final and the Report, with no class plan: fine, with the wording already there.** It follows the Unit 5 precedent the owner approved. 6.4's follow-up already says the three things Unit 5's review had to add: there is no Mathlete plan for day 5, use it as the unit review, and a student without a printer can save the Report as a PDF. The Final's item types are all taught, apart from the small gap in N2. If 6.4 gets two class days (I1), the Final becomes night 6.
3. **Homework length: 35 minutes is the framework's ceiling, and Lesson 4 will run past it for many students.** Lessons 1–3 have 14, 12 and 13 graded items plus 3 knowledge-check items and 2 practice items each; 35 minutes is believable. Lesson 4 has 15 graded items, 3 knowledge-check items, 2 practice items and a written note of two or three sentences, several of them multi-step (square miles, the model height, the prism): 40–45 minutes is more likely. Don't split the lab lesson, since its badge needs all of it. Either give Scale Factors two class days so students arrive better prepared (I1 option b), or keep one night and tell teachers in 6.4's notes that students who run out of time finish Lesson 4 before starting the Final. In the pilot, record how long each night really takes.
4. **Related volume standards: keep one, swap one.**
   - Keep **HSG-MG.A.1** (describing objects with geometric shapes): modelling a ridge as a prism is what it is for.
   - Replace **HSG-GMD.A.3** with **7.G.B.6** (area, volume and surface area of objects composed of triangles, quadrilaterals, polygons, cubes and right prisms). GMD.A.3 doesn't name prisms, and the lesson uses no cylinder, pyramid, cone or sphere. 7.G.B.6 is the standard that covers a triangular prism's volume and the box's surface area.
   - No Common Core standard names the ratio of volumes of similar solids; the spec is right about that (confirmed on the official pages). The `standards` list has no way to mark a code as "related", so the honest place to say so is one line in 6.4's resources notes: "k³ for similar solids goes beyond the listed standards."
   - The same correction belongs in the spec's A2 and the lab's standards notes: for the lab workflow.

## 4. Lab fit, lesson by lesson

| Lab lesson (route), spec minutes | Graded items, then the sheet | Trap codes used | Taught in class | Gaps |
|---|---|---|---|---|
| 1 Scale Drawings (#scale), 35 | 14 (one choice, one point) + 3 KC; 2 per "More trails on the sheet" | units-not-converted, divide-not-multiply, scale-inverted, scale-direction, ratio-vs-words, copied-length, scale-detail, added-legs, no-root, loop-missing-leg, miles-feet | All 11, each named and practised: the scale number ÷ 12, multiply out and divide back, ÷ 5,280 rounded at the end, the diagonal, every leg of a loop, a mile on the map, lengths and points × k, the scale number ÷ k, larger scale means more detail. | none (N3) |
| 2 Proportional Reasoning (#proportion), 35 | 12 (three choices) + 3 KC; 2 per "More connectors" | proportion-upside-down, units-not-converted, scale-inverted, scale-not-uniform, half-missed, ss-inverted, ss-part-whole, converse-ratio | All 8: matching places and units, choosing a proportion, one scale for every trail, part to part, the parallel piece from whole sides, both converse cases, a map error in feet, half the interval, miles to feet before dividing (warm-up item 1 only). | N1, N4, N9 |
| 3 Similar Figures (#similar), 35 | 13 (six choices, two points) + 3 KC; 2 per "Similar or not?" | missed-step, order-matters, translation-only, k-inverted, add-not-multiply, angle-scaled, copied-length, ratio-check, one-ratio-only, congruent-not-similar, same-size-only, fit-not-similar, fit-wrong-side, stretch-is-similar | All 14: both steps in order, the other order, a translation keeps size, angles stay, k as new ÷ old (reducing too), every pair divided, AA from a parallel line (retrieved from 6.2), rectangles by both ratios, the smaller fitting factor, the stretch. | none |
| 4 Scale Factors (#factors), 35 | 15 + a written note + 3 KC (one choice); 2 per "Order check" | k-inverted, perimeter-k-squared, k-not-squared, area-units-squared, cubed-for-area, area-unchanged, prism-half, prism-third, k-not-cubed, k-squared-for-volume, cube-root, scale-inverted, units-not-converted, stretch-is-similar | All 14 codes are named and practised. The model height rests on one guided example. The written note is rehearsed in Teach 3's check (d). | **I2** (the area ratio as a plain number); N2 |
| Unit 6 Final, 20 + Unit 6 Report 10 (set night 5) | 12 items, 3 per lesson, four rounds; pass 10 of 12 on the first try | as above | Every item type is taught. | N2 (a reprint at a smaller size, in two rounds) |

## 5. Checks run

`check.mjs` (reviewer's own; per-plan structure lines, then the total):

```
geo.scale-drawings: stages 5/3/8/7/7/7/8/5 = 50; checks 3; practice 11 (MTB 2, 18%); guided MTB 1/4; from: prior, geo.pythagorean-theorem, geo.dilations, alg1.proportional-relationships
geo.proportional-reasoning: stages 5/3/8/7/7/7/8/5 = 50; checks 3; practice 11 (MTB 2, 18%); guided MTB 1/4; from: geo.scale-drawings, geo.parallel-and-perpendicular-lines, geo.similar-triangles, geo.translations
geo.similar-figures: stages 5/3/8/7/7/7/8/5 = 50; checks 3; practice 11 (MTB 2, 18%); guided MTB 1/4; from: geo.proportional-reasoning, geo.dilations, geo.translations, geo.triangle-angle-relationships
geo.scale-factors: stages 5/3/8/7/7/7/8/5 = 50; checks 3; practice 12 (MTB 2, 17%); guided MTB 1/4; from: geo.similar-figures, geo.scale-drawings, prior, prior
563 passed, 0 failed
```

The planner's `checks/u6.mjs` (run to compare):

```
131 numeric statements in the math markup worked out
78 plain-text arithmetic statements worked out
28 worked and guided examples: answer lines checked against their steps
457 passed, 0 failed
```

`node scripts/lesson-plan-overlap.mjs private-content/lesson-plans/geo/u6-similarity-and-scale.mjs quad-sheet`:

```
No calculations shared with the lab.
```

It lists decimals that also occur somewhere in the lab for each plan. Each was looked at: they are given lengths, coordinates or factors in other roles, not a lab item's value in the same role. The three places where a lab number does return (N3) are whole numbers and words, which this tool doesn't compare.

`node scripts/lesson-plan-scan.mjs … quad-sheet geo-u6-plans.md geo-u6-plans-review.md --kept` (both reports):
- 4 plans, 181 answer strings, 8450 lab strings, 2 reports
- **FAIL: 0**
- **READ: 9**, all "answer in kept text", all judged harmless: a figure coordinate, a worked example's result that shares digits with a guided length, the activity's given lengths in its materials list, the "nearest 0.1" in the assignment, and factors and lengths in the foundation that the next-day review also quotes from the lab on purpose.
- All kept text was read in full. Reading it found the two lines in N11, which the scan can't see.

`node scripts/build-teacher-curriculum.mjs`:

```
wrote 109 files and private-content/build/teacher-lessons.json (103 lessons). Upload with: node scripts/admin.mjs lessons-upload
```

`node scripts/check-site.mjs` (run twice, the same both times):

```
FAIL  supabase/mistakes.sql is up to date (node scripts/build-mistakes.mjs)

948/949 checks passed.
```

The failing check says the generated `supabase/mistakes.sql` is behind the labs' mistake codes. It doesn't read the lesson plans. The working tree holds an unbuilt lab (`learning-lab/end-of-line/`) and a changed kit file, either of which could cause it. This review didn't run `build-mistakes.mjs`, because it may change only its own report. It needs clearing before anything is published.

`strip.mjs`:

```
public entries for U6: 4 … answer-field leaves in public json: 0 (each of the four)
193 answer strings searched; 0 found in public json or pages
SQL strips warmup.a, stages.check.a, guided.steps/answer, practice.a, exit.a/why, activity.answers, homework.review.a, resources.challenge.a: all true
```

`node scripts/lesson-plan-render.mjs …` (from disk, never served):

```
8 of 8 renders clean.
```

All three figures were looked at, at both widths: the right triangle of trails (labels clear of the lines), the triangle with the parallel cut (both angle marks, the "?" on UR; P at the bottom, see N9), and the dilated and translated triangle (the dashed middle step, the right-angle mark). One whole plan was read at desktop width (Proportional Reasoning) and one at phone width (Scale Factors); the three-column table wraps but reads, and the area formula is clipped (N12).

## 6. What wasn't verified

- The lab wasn't done in a browser as a student. Lab fit was checked against the spec and the code: every prompt, trap code, practice-sheet generator and final round, and the controls each assignment names.
- Whether 35 minutes a night holds for a real Grade 9–10 class wasn't measured. The estimates in open point 3 come from item counts.
- The stage-time estimates in I1 are a reviewer's judgement from the content of each stage, not a timed lesson.
- The research brief's sources weren't re-opened; claims were checked against the spec's A4, which quotes the brief.
- The cause of the check-site failure wasn't traced past the check's own message.
- No live database, upload or SQL was run. Nothing was committed or staged, and nothing but this file was changed.
