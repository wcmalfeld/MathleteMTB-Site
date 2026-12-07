---
slug: project-evolve
stage: review
verdict: needs-revision
previous: none (built before the current workflow; no implementation report)
reviewed_on: 2026-12-06
---

# Review: Project Evolve: The MTB Innovation Lab

**Spec:** `lesson-specifications/approved/algebra-1/EVOLVE.md` · **Lab:** `learning-lab/project-evolve/` (id `project-evolve`) · **Rubric:** `curriculum/review-rubric.md`

**Built before the current workflow.** Project Evolve (Algebra 1 Unit 6, Exponents & Exponential Functions) has no implementation report and no research brief. Like the Uplift review, this one checks the lab against:
- its original spec (the PRD)
- `docs/PROJECT-EVOLVE.md`
- today's rubric and teaching framework

**Owner focus** (from the Algebra 1 improvement plan, 2026-12-06):
1. the framework gaps: objectives, knowledge checks, predictions
2. worked examples before practice
3. realistic stage times

**Independence.** The reviewer is the same assistant that maintains the site, so the review isn't fully independent. To make up for that:
- **Separate scripts:** `ev/ev-review.mjs` recomputes every value in plain floats, without the lab's engine. It then runs every question through the kit's checkers.
- **New browser scripts:** `e2e/ev-walk.mjs` (walkthrough and certification) and `e2e/ev-words.mjs` (what each stage asks of a student).
- **Re-run, not taken from the docs:** every check below.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | Every spec §27 value was recomputed in plain floats, and all match. So do all 9 practice sheets and all 4 certification rounds. The engine's exact fractions agree with the floats everywhere. |
| 2 | Answer keys and checking | NEEDS REVISION | 660 checker runs, 1,162 passed, 0 failed. Every answer and its equivalent forms are accepted. Every trap returns its own code. Random wrong values are rejected. A plain number typed for a scientific-notation question gets "right value, now write it in scientific notation". But the certification passes on retries (F1). Two final items always put the right option second (F8). Round 2 repeats two practice sheets exactly (F9). Hint 2 gives the answer away in three items (F10). |
| 3 | Instructional quality | NEEDS REVISION | Every stage has a hook, Workbench cards, interactives, rising questions and a practice sheet. The final covers all four topics, three questions each. **But no stage has learning objectives (F2), a knowledge check (F3) or a worked example before its graded questions (F4). Stages 2 and 4 have no prediction (F5).** |
| 4 | Sport authenticity and honesty | NEEDS REVISION | The disclaimers (fictional test figures, the modelled resale value, the market note, photos) are visible, and check-site enforces them. No real brand is presented as the lab's. But the photos' source and licence aren't recorded (F6), and one shows a branded real race bike. TEST_NOTE's real-world claim has no recorded source (F11). |
| 5 | Curriculum alignment | PASS | All 12 Unit 6 skills are tracked. All 121 question kinds map to a skill. The standards cited (8.EE.A.1, A.3, A.4; HSF-LE.A.1, A.2; HSF-IF.C.8b) were confirmed on thecorestandards.org today and fit the content. One OpenStax link is broken (F12). |
| 6 | Functionality | PASS | test-project-evolve 46/46, check-site 598/598, all 34 offline suites pass. Browser walkthrough: every route at 1280 and 390 px, a trap then the right answer, progress kept after a reload, the certification unlocking and scoring, the Product Lifecycle Report and session report, and no console errors or NaN/undefined text. |
| 7 | Accessibility | PASS | Inputs are labelled, focus is visible, there's no sideways scroll at 390 px, feedback is announced, and reduced motion is handled by the kit. |
| 8 | Student experience | NEEDS REVISION | The story holds: one bike, from CAD prototype to test rig to launch to the used market, ending in a lifecycle report. The tone is encouraging. But the time estimates are far too short (F7). The lab says "35–50 minutes" in all; measured by the course rule, it's about 3½ hours. |

**Overall verdict: NEEDS REVISION.** Categories 2, 3, 4 and 8 need revision, and none fails. The maths is right and the lab works. As with Uplift, most findings are spec-level additions (F2–F5, F7), so they go through a spec addendum (Gate B). The rest are small build fixes.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| F1 | important | 2 | `evolve.js` `LAB.final` (no `firstTry`) | The certification counts answers that are right after retries. `PASS_MARK` says "right without the solution shown", so a wrong first try still counts. This is the same problem Uplift and Frame the Line had. | Round 1 in the browser: 9 right first try, 3 right only after a wrong try. The score shows "12 / 12 · 9 right on the first try · pass mark 10 of 12", and the page awards the **MTB Product Innovation Certification**. | Set `firstTry: true` on the final. Say "first try" in the blurb and the pass-mark line. |
| F2 | important | 3 | all four stages | No learning objectives (framework §3 step 1). | Stage 1 opens with the hook and goes straight to Activity 1. | Addendum: "In this stage you will:" with one objective per skill, 3 per stage, from the course map. |
| F3 | important | 3 | all four stages | No knowledge check (framework §3 step 7). | A student finishes Stage 2 with no short check on its three skills: convert, compute, compare. | Addendum: a knowledge check per stage, one question per objective, with new numbers computed by the engine, and the usual hints, solutions and traps. |
| F4 | important | 3 | all four stages | No worked example before the graded questions (framework §3 step 4). Workbench cards explain the ideas, but no problem is solved step by step before students are graded. | In Stage 3, the graded `gw-*` items on N(t) = 500(1.20)ᵗ come with no growth model worked through first. | Addendum: a worked example per stage, step by step, ending with what it means for the product. Place it after the stage's prediction. |
| F5 | important | 3 | Stages 2 and 4 | No prediction. The predictions per stage are 1 / 0 / 1 / 0 (`product` in Stage 1, `month4` in Stage 3). | Stage 4 asks students to compute 20% depreciation without first asking whether a value losing 20% a year ever reaches $0. | Addendum: one prediction each for Stage 2 (for example, which reading is bigger) and Stage 4 (whether the value ever reaches zero). |
| F6 | important | 4 | `logic/product.js` PHOTOS (4 photos) | The photos' source and licence aren't recorded. image1 is a real downhill race bike with visible brand logos. image2–4 are CAD, a fork rig and a shock dyno. The captions present them as real-world context, not as the lab's product, which is correct. | The repository is public, and nothing shows who took the photos or that they may be published. | Owner: record each photo's source and licence, or replace it. No code change unless a photo is replaced. |
| F7 | important | 8 | `logic/questions.js` MISSIONS `minutes` ('10–13', '9–12', '8–11', '8–11'); meta "35–50 minutes" | The time estimates are far too short. | By the course rule (1.5 min per graded question including one practice sheet, 1 min per 150 words, 2 min per interactive), measured in the browser: Stage 1 has 38 + 3 questions, 1,166 words and 3 interactives (≈ 75 min). Stage 2 has 26 + 2, 1,116 words and 3 interactives (≈ 55). Stage 3 has 19 + 2, 875 words and 1 interactive (≈ 40). Stage 4 has 17 + 2, 1,091 words and 1 interactive (≈ 40). With the certification and report, that's about 3½–4 hours. | Addendum: realistic times per stage, including what F2–F5 add, and "about 4 hours, over several sessions" for the whole lab. Stage 1 is long. The addendum could also cut a few of its 38 items, but that's the owner's call. |
| F8 | nit | 2 | `finalQuestions`: `fb-compare`, `fc-linexp` | The right option is always second, in all four rounds. Both are two-option items built with `choice()`. | A student retrying rounds can learn "pick the second one". | Rotate positions by round with `arrange(qs, round)`, as Uplift now does. |
| F9 | nit | 2 | `FINAL_SETS` round 2 | Round 2's growth item `[1200, 5, 2]` is the same as practice sheet `GROWTH_PRACTICE[1]`. Its decay item `[5000, 10, 3500]` is the same as `DECAY_PRACTICE[0]`. The spec asks for new numbers in each round. | A student who did those practice sheets meets the same numbers again in the certification. | Change both sets to fresh values with clean answers, and test that no final set equals a practice set. |
| F10 | nit | 2 | `gw-table`, `dk-table`, `dv-std` hints | Hint 2 gives the answer: in `gw-table` the first two cells (600, 720), in `dk-table` the first two of five ($4,800, $3,840), and in `dv-std` the whole answer ("5.04 → 50400"). | A student can press hint twice and copy the answer. | Make hint 2 show the method (for example "the first month: 500 × 1.2"), leaving the numbers to hint 3 or the solution. |
| F11 | nit | 4 | `logic/product.js` TEST_NOTE; spec §3 | "Real suspension labs run long durability tests on machines that replay recorded ride data" has no recorded source. It is true, and SRAM's own story "Proving Grounds" (sram.com/en/life/stories/zebs-proving-grounds) describes it. Spec §3 also names RockShox and a 28–52-hour figure with no link. | A teacher who asks "says who?" finds no reference. | Add the SRAM page to the lab's references as context, not as an affiliation, and to the spec's sources. The lab already labels the 28 hours and 200 readings per second as fictional. |
| F12 | nit | 5 | `evolve.js` REFS | The OpenStax link `…/6-5-integer-exponents-and-scientific-notation` returns 404. The section is now 6.7: `…/pages/6-7-integer-exponents-and-scientific-notation` loads. | The reference shows a "page not found". | Fix the URL, then rebuild the knowledge base (`curriculum/standards/index.md` has the same link). |
| F13 | nit | 3 | spec §13 final | The spec lists "graph interpretation" among the final's response types. The final has no graph item: graph reading is only in the lessons (`lv-graph`, `ld-shape`). | none for students | Accept as a deviation, or add a graph item through the addendum. Recommended: accept. The final already assesses all 12 skills. |

## Spec vs build

- **Opening and story:** built. The product and the team are fictional, and the real photos are labelled as context.
- **Stage 1, Prototype Design Lab (exponent rules):** every activity is built: repeated multiplication, the product, quotient and power rules, and zero and negative exponents. It has the CAD scaling interactives and the `product` prediction. Missing: objectives, a worked example, a knowledge check.
- **Stage 2, Engineering Test Lab (scientific notation):** built: the dataset count, convert, multiply and divide, and compare, with the sensor interactives. Missing: a prediction, objectives, a worked example, a knowledge check.
- **Stage 3, Product Launch (growth):** built: the 20% waitlist, the tracker table, linear vs exponential, and the `month4` prediction. Missing: objectives, a worked example, a knowledge check.
- **Stage 4, The Used Market (decay):** built: the 20% depreciation table, linear vs exponential decay, the first year below a target, and the "limits of the model" written response. Missing: a prediction, objectives, a worked example, a knowledge check.
- **§13 certification:** 12 questions (3 per topic), 4 rounds, pass 10 of 12. There's no first-try rule (F1) and no graph item (F13).
- **Artifact:** the Product Lifecycle Report renders all four phases. Built as specified.
- **Times:** the spec says 35–50 minutes; the build matches the spec, and both are far short (F7).

## Evidence log

```
$ node <scratchpad>/ev/ev-review.mjs "$PWD"      # plain floats, then the kit's checkers
spec §27 values: all match · practice sheets 9/9 match · final rounds 4/4 match
checker runs 660; 1162 passed, 0 failed
final right-option positions (rounds 1–4): fb-compare [1,1,1,1], fc-linexp [1,1,1,1]
final round 2: growth [1200,5,2] == GROWTH_PRACTICE[1]; decay [5000,10,3500] == DECAY_PRACTICE[0]

alignment: kinds 121, tracked 121, kinds without a skill: none; all 12 Unit 6 skills tracked

$ node scripts/test-project-evolve.mjs            → 46/46 checks passed.
$ node scripts/check-site.mjs                     → 598/598 checks passed.
offline suites (34; the seven live-Supabase suites skipped) → suites 34 failing: 0

$ node e2e/ev-walk.mjs http://localhost:8766      → 24 ok, 3 failed (all 3 test-script artifacts, not lab faults)
  certification: "12 / 12 · 9 right on the first try · pass mark 10 of 12 right without the solution" → certified
$ node e2e/ev-words.mjs http://localhost:8766     # after making each prediction
  {"prototype":{"words":1166,"sims":3,"photos":1},"testlab":{"words":1116,"sims":3,"photos":2},
   "launch":{"words":875,"sims":1,"photos":1},"market":{"words":1091,"sims":1,"photos":0}}

reference links: OpenStax 6-2 → 200; OpenStax 6-5 → 404 (6-7 → 200);
thecorestandards.org 8/EE, HSF/LE, HSF/IF → load (read through the fetch tool); every cited standard present
```

## Not verified

- **The photos' source and licence (F6):** only the owner knows.
- **The spec's 28–52-hour figure:** not found on a primary page. The lab doesn't use it; the lab's 28 hours is labelled fictional.
- **A real screen reader, real phones, Safari and Firefox:** not tested; only headless Chrome.
- **Live Supabase saving:** the live suites weren't run, by rule.
- **Every lesson item by hand in the browser:** the walkthrough checked a trap, a right answer and a reload on sample items, plus the certification. All items were checked through the same checkers in Node (category 2).

## Changes made during review

None.

## After the review (2026-12-06)

The owner approved the recommendations: "approve the Project Evolve fixes, go with your recommendations".

**Build fixes applied:**
- **F1:** the certification counts first tries only (`LAB.final.firstTry` in `evolve.js`). The pass mark is still 10 of 12, hints allowed. The blurb and the "not yet" line say so.
- **F8:** in each certification round, the right option moves (`arrange(qs, round)` in `logic/questions.js`). Right-option positions in rounds 1–4: `fb-compare` and `fc-linexp` 1, 0, 1, 0; `fa-law` 0, 1, 2, 3.
- **F9:** round 2 now uses growth 1,600 at 5% for 2 months (N(2) = 1,764) and decay $7,000 at 10% with a $5,000 target (V(2) = $5,670, first below in year 4). Neither matches a practice sheet.
- **F10:** hint 2 of `gw-table`, `dk-table` and `dv-std` gives the method, not the numbers. The numbers stay in hint 3 and the solution.
- **F11:** the references now include SRAM's "Proving Grounds" story, as real-world context with no affiliation. The spec's sources get it through the addendum.
- **F12:** the OpenStax link now points to section 6.7. The knowledge base was rebuilt, so `curriculum/standards/index.md` has it too.

**Through the spec addendum** (`lesson-specifications/drafts/project-evolve-addendum-1.md`, for Gate B): F2 objectives, F3 knowledge checks, F4 worked examples, F5 predictions in Stages 2 and 4, F7 times.

**Still open:** F6, the photos' source and licence, is the owner's to record. F13 is accepted as it is.

**Checks after the fixes:**
```
$ node scripts/test-project-evolve.mjs            → 49/49 checks passed (3 new: F1, F8, F9)
$ node scripts/check-site.mjs                     → 598/598 checks passed
$ node <scratchpad>/ev/ev-review.mjs "$PWD"       → checker runs 660; 1162 passed, 0 failed
$ node e2e/ev-walk.mjs http://localhost:8766 …    → 23 ok, 4 "failed": the two "undefined" hits are the maths text
  "1/0² is undefined"; dk-table's Year 1 is right in both models; and the old finding check now fails as intended:
  9 right first try + 3 after a retry → "9 / 12 … pass mark 10 of 12 right on the first try", not certified
```
