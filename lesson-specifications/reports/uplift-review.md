---
slug: uplift
stage: review
verdict: needs-revision
previous: none (built before the current workflow; no implementation report)
reviewed_on: 2026-12-06
---

# Review: Uplift: The Ultimate Bike Park Operations Challenge

**Spec:** `lesson-specifications/approved/algebra-1/UPLIFT.md` · **Lab:** `learning-lab/uplift/` (id `uplift`) · **Rubric:** `curriculum/review-rubric.md`

**Built before the current workflow.** Uplift (Algebra 1 Unit 5, Systems of Equations) has no implementation report and no research brief. Like the Map the Line, Dream Line Goes Pro and Frame the Line reviews, this one checks the lab against:
- its original spec (the PRD)
- `docs/UPLIFT.md`
- today's rubric and teaching framework

**Owner focus** (from the Algebra 1 course review, 2026-12-06):
1. the framework gaps: objectives, knowledge checks, predictions
2. worked examples before practice
3. realistic mission times

**Independence.** The reviewer is the same assistant that maintains the site, so the review isn't fully independent. To make up for that:
- **Separate scripts:** `upl/probe.mjs` recomputes in plain floats with Cramer's rule, without the lab's engine. `upl/keys.mjs` runs every question through the kit's checkers, and `upl/hints.mjs` scans the hints.
- **A new browser walkthrough:** `e2e/upl-review.mjs`. The build's own walkthrough (52/52) was in an earlier session's scratchpad and is gone.
- **Re-run, not taken from the docs:** every check below.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | The spec §29 examples were recomputed with plain arithmetic, and all nine match. All 24 practice sheets (6 × 4 stages) and all 4 certification rounds match an independent float recomputation (87 checks, 0 issues). Every fleet and stock answer is whole and non-negative. |
| 2 | Answer keys and checking | NEEDS REVISION | 630 checker runs over the lessons, 24 practice sheets and 4 final rounds. Every answer is accepted, every trap returns its own code, random wrong values are rejected, every choice has exactly one right option with feedback, and no hint 1 or 2 gives the answer away. But the certification passes on retries (F1). Two final items always put the right option second (F8). |
| 3 | Instructional quality | NEEDS REVISION | Every stage has a hook, Workbench cards (20), at least one prediction (5 in all), interactives, rising questions and independent practice. **No stage has learning objectives (F2), no stage has a knowledge check (F3), and no stage shows a worked example before its graded questions (F4).** The final covers all four topics with a stated pass mark (8 of 10). |
| 4 | Sport authenticity and honesty | NEEDS REVISION | The four honesty notes (fictional prices, the soil model, crew rates, photos) are visible, and check-site enforces them. No real park or operator is named as the lab's. But the photos show brands and their source and licence aren't recorded (F5). Two real-world claims, the City of Davis 70/30 soil blend and IMBA's crew-output guidance, have no recorded source and couldn't be confirmed today (F6). |
| 5 | Curriculum alignment | PASS | All 12 Unit 5 skills in the course map are tracked. All 102 question kinds map to a skill. The five cited Common Core standards (8.EE.C.8; HSA-REI.C.5, C.6, D.11; HSA-CED.A.3) were confirmed on thecorestandards.org today and fit the content. |
| 6 | Functionality | PASS | test-uplift 54/54, check-site 597/597, all 34 offline suites pass. The browser walkthrough went 27 ok, 0 failed: every route at 1280 and 390 px, a trap then the right answer, progress after a reload, the certification unlocking and certifying, the Command Center, the report, and no console errors or NaN/undefined/null text. |
| 7 | Accessibility | PASS | Every input is labelled, focus is visible, there's no sideways scroll at 390 px and no control under 44 px on any route. The plotter takes typed coordinates (keyboard). Feedback is announced (`aria-live`), the graphs have `role="img"` labels, and reduced motion is handled in `uplift.css` and the kit. |
| 8 | Student experience | NEEDS REVISION | The story holds: one park, four departments, and an opening-day Command Center the student fills in. The tone is encouraging. But the time estimates are far too short (F7): "about 10–13 min" for stages with 14–19 graded questions, a practice sheet, 2–3 interactives and about 1,000 words. |

**Overall verdict: NEEDS REVISION.** Categories 2, 3, 4 and 8 need revision, and none fails. The maths is right and the lab works. Most findings are spec-level additions (F2–F4, F7), so they go through a spec addendum (Gate B), as Units 1–4 did.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| F1 | important | 2 | `uplift.js` `LAB.final` (no `firstTry`) | The certification counts answers that are right after retries. The pass mark says "8 of 10 right without the solution", but a wrong first try still counts. Frame the Line had the same problem (its F1), fixed there with `firstTry`. | Round 1 in the browser: 7 right first try, 3 right only after a wrong try. The score shows "10 / 10 … 7 right on the first try", and the page awards **Certified Bike Park Operations Director**. | Set `firstTry: true` on the final, as Frame the Line does, and say "first try" in the pass-mark line. Attempts already made are kept; only the count changes. |
| F2 | important | 3 | all four stages | No learning objectives. Framework §3 step 1 asks for them at the start of each mission, and Units 1–4 gained them in their addenda. | Stage 1 opens with the hook and goes straight to Activity 1; nothing says what the student will be able to do. | Addendum: "In this stage you will:" with one objective per skill (12 in all, 3 per stage), from the course map and spec §4. |
| F3 | important | 3 | all four stages | No knowledge check (framework §3 step 7: 3–5 questions on the stage's objectives). | A student finishes Stage 3 with no short check that ties back to elimination's three skills. | Addendum: a knowledge check per stage, one question per objective (3 each), new numbers, computed from the engine, with the usual hints, solutions and traps. |
| F4 | important | 3 | all four stages | No worked example before the graded questions (framework §3 step 4). The predictions lead straight into graded items. Stage 2's substitution workbench is an interactive step-through, not a demonstrated solution. Stage 3 (elimination) and Stage 4 (mixture, rate) have nothing a student can watch first. | In Stage 3, the first thing after "Which variable would be easiest to eliminate?" is graded elimination work on 2x + 3y = 310, 4x + 3y = 470. | Addendum: a worked example in each stage, revealed after its prediction, step by step and ending with the meaning in context. This is the course-wide improvement #2. |
| F5 | important | 4 | `assets/photos/Alg1_SystemsofEquations/` (3 photos on the board and stages) | Real photos with brands: a Maxxis logo on the uplift truck, plus (from the build notes) GT, RockShox, WTB, Schwalbe, Troy Lee and Five Ten. Their source and licence aren't recorded anywhere. PHOTO_NOTE correctly labels them real, with the park fictional. | The repository is public. Nothing shows who took the photos or that they may be published. | Owner: record each photo's source and licence (or replace it). No code change unless a photo is replaced. |
| F6 | important | 4 | `logic/park.js` SOIL_NOTE, CREW_NOTE; spec §11 | Two real-world claims have no recorded source: "the 70% clay / 30% sand blend comes from one published pump-track project specification (the City of Davis)", and "IMBA guidance reports broad ranges of daily trail production". The City of Davis document refused automated access (403), and searches found no clay/sand figure and no IMBA production figure. | A teacher or student who asks "where does 70/30 come from?" finds no link. | Either record the sources (a quick research pass, or the owner supplies them) and add them to REFS, or reword to remove the attribution: "a 70/30 clay–sand blend is used here as a classroom value; real mixes vary and need professional assessment". |
| F7 | important | 8 | `logic/questions.js` MISSIONS `minutes`; opening meta "40–55 minutes" | The time estimates are far too short. Stage 1 says "about 10–13 min" but has 15 graded questions, a practice sheet, 3 interactives and about 1,100 words. | At the course rule proposed in the course review (about 1.5 min per graded question including one practice sheet, 1 min per 150 words, 2 min per interactive), the stages come to about 36, 39, 38 and 33 min, or about 2½–3 hours with the certification and the Command Center. | Addendum: about 35–40 min per stage, and "about 3 hours" for the whole lab. Adding objectives, checks and worked examples (F2–F4) adds about 5 min per stage, which is included. Use the same rule in every Algebra 1 lab. |
| F8 | nit | 2 | `finalQuestions`: `fa-interp`, `fd-verify` | The right option is always second, in all four rounds. | A student retrying rounds can learn "pick B". | Vary the right option's position by round (as the lesson items already are: positions 0/1/2/3 used 9/9/11/2 times). |
| F9 | nit | 3 | spec §13 response types | The spec lists drag-and-drop transformations in the final. The build uses typed scaling (`fc-scale`) instead. The same skill is assessed, and nothing prevents keyboard use. | none for students | No fix: record as an accepted deviation. |

## Spec vs build

- **Parts I–II (vision, opening, destinations, HQ):** built. The three destinations change the scenery only; the four department cards fill in as badges are earned. The PRD's real parks (Blue Derby, LAAX, Whistler) are inspiration only and aren't named in the lab, as the spec asks.
- **Part III (four stages):** every activity in the spec is built, with its interactive:
  - Stage 1: the pricing graph and the classifier
  - Stage 2: the fleet builder and the substitution workbench
  - Stage 3: the invoices and the coefficient scaler
  - Stage 4: the mixing station and the crew simulator

  The spec predates the framework, so it doesn't ask for objectives, knowledge checks or worked examples (F2–F4).
- **Part IV (Opening Day Command Center):** built. All four departments are verified in both equations, and the board reads "THE MOUNTAIN IS OPEN." when every department is approved.
- **Part V (certification):** 10 questions, 3/2/2/3 as specified, 4 rounds, every listed skill, and a written answer. The pass mark is 8 of 10, but it isn't enforced on the first try (F1). Drag-and-drop wasn't built (F9).
- **Part VI (shared systems):**
  - **Predictions:** one per stage, two in Stage 4, all five of the spec's examples.
  - **Workbench, hints and feedback:** three hints; feedback names the misconception.
  - **Tutor mode, report:** built.
  - **Explore mode:** the interactives are free to use without grading.
- **Parts VII–XII (visuals, tech, QA, roadmap, integration, done):** met. The engine is exact fractions and classifies by structure (determinant, then proportional rows), with no eval. The four topic pages open their own stages (check-site). The disclaimers are enforced.

## Evidence log

```
$ node <scratchpad>/upl/probe.mjs "$PWD"         # plain-float Cramer recomputation, no lab engine
checks 87 ISSUES 0
final right-answer positions per item (rounds 1-4): {"fa-type":[1,2,0,1],"fa-interp":[1,1,1,1],"fb-choose":[0,3,2,3],"fd-verify":[1,1,1,1]}
lesson choice right-answer positions: {"0":9,"1":9,"2":11,"3":2}

spec §29 by plain arithmetic:
C=8r+12, C=4r+36 → [6,60] · y=6x+20, y=6x+30 → none · y=8(x+2), y=8x+16 → infinite
x+y=18, 60x+90y=1260 → [12,6] · x+y=20, 50x+80y=1240 → [12,8] · 2x+3y=310, 4x+3y=470 → [80,50]
3x+2y=260, 2x+3y=240 → [60,40] · mixture → [5,5] · D=300+120t, D=160t → [7.5,1200]

$ node <scratchpad>/upl/keys.mjs "$PWD"          # kit checkers: validate.js, expr.js, equation.js
types {"expression":13,"lineplot":2,"plot":7,"number":19,"choice":59,"line":12,"fields":60}
checks 638 ISSUES 8   (all 8 are each final round's raw data object, not a question: 0 real issues)

$ node <scratchpad>/upl/hints.mjs "$PWD"         # does hint 1 or 2 contain the answer?
0 hits

$ node <scratchpad>/upl/align.mjs "$PWD" …       # course map vs tracking
kinds 102, tracked 102, kinds without a skill: none; all 12 Unit 5 skills tracked

$ node scripts/test-uplift.mjs                    → 54/54 checks passed.
$ node scripts/check-site.mjs                     → 597/597 checks passed.
offline suites (34, the live-Supabase seven skipped) → failing: 0
$ node e2e/upl-review.mjs http://localhost:8766 … → 27 ok, 0 failed
  stage audit: shuttle/fleet/workshop/mountain: objectives false, knowledge check false, worked example false,
               predictions 1/1/1/2, practice true
  certification: "10 / 10 · 7 right on the first try · pass mark 8 of 10" → CERTIFIED BIKE PARK OPERATIONS DIRECTOR
```

- **Standards:** opened on thecorestandards.org on 2026-12-06. 8.EE.C.8 (a–c), HSA-REI.C.5, C.6, D.11 and HSA-CED.A.3 all exist and match.
- **OpenStax references:** all three load (HTTP 200).
- **Screenshots looked at (390 px):** the opening, Stage 1 and Stage 3.

## Not verified

- **The City of Davis soil specification and the IMBA production guidance (F6):** the Davis document returned 403 to automated access, and searches found neither figure.
- **The photos' source and licence (F5):** only the owner knows.
- **A real screen reader, real phones, Safari and Firefox:** not tested; only headless Chrome.
- **Live Supabase saving:** the live suites weren't run, by rule.
- **The full guided walk of every lesson question in the browser:** the walkthrough checked one item's trap, right answer and reload, plus the certification. The other items were checked through the same checkers in Node (category 2).

## Changes made during review

None.

## After the review (2026-12-06)

The owner approved the recommendations: "approve the Uplift fixes, go with your recommendations".

**Build fixes applied:**
- **F1:** the certification now counts first tries only (`LAB.final.firstTry`, in `uplift.js`). The pass mark is still 8 of 10, hints allowed. The blurb and the "not yet" line say so.
- **F8:** in each certification round, the right option moves (`arrange(qs, round)` in `logic/questions.js`). Right-option positions across rounds 1–4: `fa-interp` 1, 4, 3, 2; `fd-verify` 1, 3, 2, 1.
- **F6:** `SOIL_NOTE` and `CREW_NOTE` (`logic/park.js`) no longer attribute anything to the City of Davis or IMBA. They describe the blend as a classroom value and the crew rates as hypothetical. check-site still requires both disclaimers.

**Through the spec addendum** (`lesson-specifications/drafts/uplift-addendum-1.md`, for Gate B): F2 objectives, F3 knowledge checks, F4 worked examples, F7 times.

**Still open:** F5, the photos' source and licence, is the owner's to record. F9 is accepted as it is.

**Checks after the fixes:**
```
$ node scripts/test-uplift.mjs                    → 57/57 checks passed (3 new: F1, F8, F6)
$ node scripts/check-site.mjs                     → 597/597 checks passed
$ node e2e/upl-review.mjs http://localhost:8766 … → 27 ok, 0 failed
  certification: 7 right first try + 3 right after a retry → "7 / 10 … pass mark 8 of 10 right on the first try", not certified, new round offered
```
