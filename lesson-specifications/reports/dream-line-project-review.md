---
slug: dream-line-project
stage: review
verdict: needs-revision
previous: none (built before the current workflow: no research brief or implementation report; audited against the original spec and docs/DREAM-LINE-PROJECT.md, with the owner's approval)
reviewed_on: 2026-12-04
---

# Review: The Dream Line Project (Algebra 1, Unit 1: Foundations of Algebra)

**Built before the current workflow.** The lab was built on 2026-11-26 from an older-style PRD. It has no research brief (stage 1), no A10 answer-key section and no implementation report (stage 3). The owner approved reviewing it anyway. It is judged against its own spec and the current rubric, and the gaps that come only from the newer framework are labelled as such.

**Spec:** `lesson-specifications/approved/algebra-1/foundationsOfAlgebra.md` · **Lab:** `learning-lab/dream-line-project/` · **Build write-up:** `docs/DREAM-LINE-PROJECT.md` · **Rubric:** `curriculum/review-rubric.md`

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | Values were recomputed by hand-written arithmetic, not the lab's engine. That covers the spec's 12-row table and every lesson number (28 numeric, 6 board, 5 crew sheets with their first wrong line), all 6 order-practice sheets, all 4 final rounds, and all 7 number cards plus 8 practice cards. Everything matches, with no corrections. |
| 2 | Answer keys and checking | NEEDS REVISION | 706 checker checks pass. Every answer is accepted, along with fractions, commas, true minus signs and reordered terms. Every trap is named and every random wrong answer rejected. Every choice question has exactly one right option, and hints hold the answer back. **But the certification counts answers reached after retries (F1)**, and answers typed with a unit are rejected (F7). |
| 3 | Instructional quality | NEEDS REVISION | It has hooks, a workbench (simple and advanced), worked solutions, 9 prediction-first moments, interactives, misconception-specific feedback, rising difficulty and a 4-topic final. **But no stage shows its objectives or has a knowledge check, and Stage 2 has no independent practice set (F2).** |
| 4 | Sport authenticity and honesty | NEEDS REVISION | The fiction is labelled: crew-hours, the map and "your park, its crew and its numbers". There is no construction or safety advice. The real-world statements are feature definitions only. **But six photos of real parks and riders have no recorded source or licence, in a public repository (F4).** There is no research brief: it was built before that stage existed. |
| 5 | Curriculum alignment | NEEDS REVISION | All 104 question kinds are mapped, and all 12 Unit 1 skills are tracked (4 to 24 kinds each). HSA-SSE.A.1 and 6.EE.A are linked and relevant. **The number-classification standard is weak: HSN-RN doesn't cover classifying numbers, and 8.NS is named but not linked (F8).** |
| 6 | Functionality | NEEDS REVISION | Tests 64/64, check-site 536/536, all 9 Algebra 1 suites pass. Browser walkthrough: all 4 stages and badges, reload, final, report and finished park; no console errors (only the git-ignored `supabase-config.js` 404); no NaN or undefined text. **But the four topic pages open the lab's front page, not the matching stage (F5).** |
| 7 | Accessibility | NEEDS REVISION | Labelled inputs, ✓ and ✗ with words, polite live feedback, reduced motion respected, no sideways scroll at 390 px. **But keyboard focus drops to the top of the page after every calculation-board step and after adding a park feature (F3).** The workshop's operator buttons are 33×36 px on a phone (F6). |
| 8 | Student experience | PASS | The story holds: design a park, plan it, organise it, certify, finished blueprint. The tone is encouraging ("Have another go, or take a hint"). Pacing fits 4 × 10–12 min. Readable on a phone (screenshots at 390 px). |

**Overall verdict: NEEDS REVISION.** Nothing in the lab teaches anything false, and its math is right throughout. The fixes are about assessment validity (F1), the newer teaching framework (F2), keyboard access (F3), photo licensing (F4) and topic links (F5).

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| F1 | important | 2, 3 | `dream-line.js` `LAB.final` (no `firstTry`); `lesson-kit/missions.js` `finalState` | The pass mark counts any answer reached without the solution, however many tries it took. A student can retry multiple-choice and tick-all items until they're right and still certify. That contradicts spec §13 ("Do not equate a correct guess with demonstrated mastery") and §7 ("Distinguish independent mastery"). | Round 1 in Chrome: 7 right first try, the other 3 fixed on a second try. The screen shows "10 / 10" and **Certified park designer**. The report reads "Certification: 10 of 10, 7 independent". | Set `final.firstTry: true`, the kit option Lift Line and Halfturn already use. The pass mark becomes 8 of 10 right on the first try, hints allowed. Update the pass-mark wording in `docs/` and on the page. This changes the assessment, so it needs your approval. |
| F2 | important | 3 | all four stage pages | **Framework gap (built before it was written).** No stage lists its objectives at the start: they appear only in the report. No stage has a knowledge check. Stage 2 (Plan the Build) has no independent-practice set and no "New …" button. The other three stages' "generated" practice cycles a fixed pool (6, 6 and 8 variants), so it repeats. | On #plan, the badge comes from the lesson questions alone. Sheet 7 of "More builder's notes" is sheet 1 again. | Add to each stage: objectives at the start, a 3-question knowledge check, and a generated practice set for Stage 2 (substitute and evaluate with new numbers). Optionally widen the pools into generators. This adds content, so it needs a spec addendum approved first (Gate B), then the build. |
| F3 | important | 7 | `components/labs.js` `calcBoard`; `components/park.js` (park studio Add) | Each step redraws the expression, and the pressed button disappears, so focus falls to `<body>`. A keyboard user is sent back to the top of the page after every operation and every feature added. | Focus the × on "5 + 3 × 4" and press Enter. The board shows "5 + 12", but `document.activeElement` is `body`. The same happens after pressing Enter on a park feature's **Add**. | Restore focus after a redraw: to the next operation in the same board (or the board's live region when it's finished), and to the same **Add** button. This follows the pattern of Halfturn's `keepFocus` and the kit's `segs` fix. |
| F4 | important | 4 | `logic/park.js` `PHOTOS`; `assets/photos/Alg1_Foundations/` | Six photos of real parks and riders are shown, with no recorded source, photographer or licence. The repository is public. `image1.jpeg` looks like an event or press photo, with a sponsor-style banner and a filming drone. In `image2.jpeg` a trail builder's T-shirt is printed. CLAUDE.md asks for licensing to be mentioned when photos show brands. | Board, "A real jump line" (image1); Plan the Build (image2). Their metadata has no GPS or author fields. | Owner: say where each photo came from (your own, licensed stock, or press). Record the credit and licence next to `PHOTOS`. Replace any you don't have rights to. |
| F5 | important | 6 | `content/classes/activities.mjs` (the `dream-line-project` entry has no `stages`) | Every Unit 1 topic page opens the lab's front page instead of its stage. The later labs (Goes Pro onward) have a `stages` map. | `classes/algebra-1/order-of-operations/` links to `learning-lab/dream-line-project/?from=…` with no `#materials`. | Add `stages` for the four topics (#blueprint, #plan, #materials, #toolkit) and re-run `build-classes.mjs`. This is a data-only change. |
| F6 | nit | 7 | `components/labs.js` workshop demos (commutative and associative) | The operator buttons (+ × − ÷) are 33×36 px at 390 px, under the 44 px minimum. | #toolkit at 390 px: eight buttons at 32–33 × 36. | `min-width: 44px; min-height: 44px` on those buttons in `dream-line.css`. |
| F7 | nit | 2 | `lesson-kit/validate.js` `parseNumber` (unit list) | Answers typed with the unit shown are rejected as unreadable for mi, hours and markers. ft is accepted. | "1.8 mi", "1.8 miles", "23 hours" and "78 markers" all get "Enter a number like 9.2, 41.4 or 1000". | Accept `mi`, `miles`, `hours`, `h` and the question's own unit word. That's a kit change (needs sign-off; re-run every lab's suite). Or strip `q.unit` in the lab. |
| F8 | nit | 5 | `dream-line.js` `REFS` | Number classification cites "8.NS, HSN-RN" but links only HSN-RN. That page has no classification standard (it covers rational exponents and why sums and products are rational or irrational). 8.NS.A.1, the right one, isn't linked. | REFS[2] | Link https://www.thecorestandards.org/Math/Content/8/NS/ (8.NS.A.1) and keep HSN-RN.B.3 as an extension. |

## Spec vs build

- **Part I (vision and outcomes):** as specified. All four outcome groups are taught and tracked. It stays separate from Trail Builder.
- **Part II (opening, three environments, layout):** built on the kit's mission shell, not the spec's single persistent screen. The canvas, library and build plan live on the mission board, with a compact park on each stage. The build write-up records this as a deliberate choice, but nobody approved it at the time; it's the house pattern now. Tap-to-add works (checked). I didn't re-check drag-and-drop or the environment switch (see "Not verified").
- **Stage 01:** all five activities, the builder's notes (6w, 4j + 3b, 5n, 4f + 8), anatomy, explain (with a written answer and sample), and "Design your own line" with the +8 prediction. Matches.
- **Stage 02:** substitution before evaluation (enforced by `form: 'shape'`), 2274.5 ft, 1.8 mi, 2 mi, and the five prediction-first challenges in the spec's level order. Matches. **No practice set (F2).**
- **Stage 03:** 78 markers with the spec's steps, the calculation board with the spec's 6 expressions, 24 versus 20, the fraction bar (8), and five crew mistakes. Matches.
- **Stage 04:** the 7 cards (natural numbers start at 1, stated), properties A–F with the spec's examples and non-examples (0 has no inverse), and rapid-fire with a misuse. Matches.
- **§6 and §7 (blueprint and certification):** 10 questions in the 2/3/2/3 split, 4 rounds of new numbers, the results screen and three buttons, and the finished, named park. **The pass rule counts retries (F1).**
- **§8–13:** predictions not on every item, three teaching hints, workbench simple and advanced, levels, tutor mode, report. Present.
- **§19 (engine):** no `eval` (check-site enforces it), exact fractions.
- **§22 (tests):** every row of the spec's table is in `test-dream-line-project.mjs`, and I recomputed them independently.
- **§26 (non-goals):** respected. The crew-hours are labelled fictional, there are no real jump dimensions or safety specifications, and the map is a concept sketch.

## Evidence log

```
node scripts/test-dream-line-project.mjs        → 64/64 checks passed.
node scripts/check-site.mjs                     → 536/536 checks passed.
the other 8 Algebra 1 suites                    → slope-lab 161/161, dream-line-goes-pro 64/64, frame-the-line 59/59, uplift 54/54,
                                                  project-evolve 46/46, wrap-lab 43/43, split-report 42/42, pump-track-architect 36/36
node dlp/dlp-review.mjs (independent)           → 706 passed, 1 failed
   FAIL "hints 1–2 never state the numeric answer": ex-more "Only 4t changes." and fr-two "4.5 ÷ 3 = 1.5."
   Both are false positives: 4t is the term, not the answer 4 hours; the 3 is the divisor, not the answer 3 mi.
   unit forms: "1.8 mi" ✗, "1.8 miles" ✗, "23 hours" ✗, "78 markers" ✗, "2274.5 ft" ✓, "1/4" ✓   (F7)
   question kinds per Unit 1 skill: 4 (evaluate-formulas) to 24 (apply-order); all 12 tracked; 104 kinds, 88 lesson questions
node e2e/dlp-e2e.mjs (browser, reviewer's)      → 50 ok, 2 failed
   FAIL "7 of 10 right does not certify": a real defect, F1 (screenshot dlp-final-7.png: 10 / 10, Certified park designer)
   FAIL "390 px #toolkit touch targets": F6
   ok: board tap-to-add gives H = 4t + 3b + 5 = 23; traps named (4t + 3b → site preparation; 43 + 32 + 5 → "not forty-three");
       a wrong pick on the board gets its reason; all 6 boards finish; every stage's questions answered and its badge earned;
       second practice sheets; reload keeps the park and badges; 8 of 10 certifies; extension and report render with the
       three buttons; no NaN/undefined/null; no sideways scroll at 390 px on 8 pages; reduced motion; every input labelled
node e2e/dlp-dbg2.mjs                           → focus after a board step: body; after Enter on cb-2: body; after a keyboard Add: body (F3)
                                                  small buttons on #toolkit at 390 px: + × − ÷ at 32–33 × 36 (F6)
```

**Recomputed by hand** (plain arithmetic in `dlp-review.mjs`, not `expr.js`):
- **the lessons:** 23, 2274.5, 2105.5, 1.8, 3, 2, 2.75, 8.25, the challenges (19, 16.75, 16, 1982, 41), 78, 24, 20, 56, 10, 8, 4, 110, 5, 10, 1, −7, 1/4 and 20
- **the six boards:** 17, 16, 17, 8, 8, 78
- **the crew sheets:** 16, 18, 110, 26, 5, and the first wrong line of each
- **order practice:** 27, 57, 24, 8, 55, 26
- **the four final rounds:** every number, expression, card, property and crew line

**Sources opened:** the four Common Core pages (HSA-SSE, 6.EE, HSN-RN, 8.NS). There are no other real-world sources to check: the lab makes no factual claims beyond feature definitions and labelled fiction.

**Screenshots looked at:**
- opening, board (desktop)
- Plan the Build and the Toolkit at 390 px
- the final after round 1
- the report's objective table and park blueprint
- the six photos

## Not verified

- **Not exercised in this review:** drag-and-drop placement, the three environment switches, tutor-mode toggles, and the written-answer review. The 2026-11-26 build write-up reports them passing (57/57), but I didn't re-run them.
- **Real devices:** no real phone or screen reader (headless Chrome only).
- **Signed-in progress:** not checked; the live-Supabase suites weren't run, per CLAUDE.md.
- **Photo provenance (F4):** needs the owner's answer.

## Changes made during review

None.

## Fixes applied after review (2026-12-04)

The owner approved F1, F3, F5 and F6 ("I approve F1, F3, F5 and F6, and write the F2 addendum").

| # | Change | Files |
|---|---|---|
| F1 | The final now counts only answers right on the first attempt (hints allowed): `final.firstTry: true`, the rule Lift Line and Halfturn use. The "not yet" message and the build write-up say "right on the first try". | `dream-line.js`, `logic/questions.js` (comment), `docs/DREAM-LINE-PROJECT.md` |
| F3 | The calculation board keeps keyboard focus: after a miss, the same operation; after a step, the first operation left (in reading order, so it gives nothing away); when finished, the board; after a hint, the next-hint button; after the solution, the feedback. The park studio puts focus back on the same feature's **Add** or pick button after the library redraws, and on the map spot after Remove or Cancel. A hint now also redraws the hint button, so its "(n left)" count is current. | `components/labs.js`, `components/park.js` |
| F5 | `stages` map added for the four Unit 1 topics (#blueprint, #plan, #materials, #toolkit). Course pages, Ski course pages and the Teacher Curriculum rebuilt. New check-site check: "Each Unit 1 topic page opens The Dream Line Project at its own stage". | `content/classes/activities.mjs`, `scripts/check-site.mjs`, `classes/algebra-1/*`, `ski/classes/algebra-1/*`, `teacher-curriculum/algebra-1/index.html`, `curriculum/course-map/algebra-1.md` |
| F6 | The demo operation pickers are 44 × 44 px minimum (scoped to the lab's demo panels; the kit is unchanged). | `styles/dream-line.css` |

Not done: F2 (a spec addendum is being written for approval), F4 (waiting for the owner's photo sources), F7 and F8 (not approved).

### Checks after the fixes

```
node scripts/test-dream-line-project.mjs   → 64/64 checks passed.
node scripts/check-site.mjs                → 537/537 checks passed.   (one new check)
other offline suites                       → dream-line-goes-pro 64/64, slope-lab 161/161, frame-the-line 59/59, uplift 54/54,
                                              project-evolve 46/46, wrap-lab 43/43, split-report 42/42, pump-track-architect 36/36, lift-line 54/54
node scripts/build-knowledge-base.mjs      → 5 course maps, 28 activities in the library, 151 references indexed
node e2e/dlp-e2e.mjs (browser)             → 52 ok, 0 failed   (was 50/2: "7 of 10 right does not certify" and "390 px #toolkit touch targets" now pass)
node e2e/dlp-focus.mjs (browser, keyboard) → after a wrong op: the same op · after Get a hint: "Next hint (2 left)" · after a right step: the next op ·
                                              when finished: the board · after Add ×2: the same Add button · after a pick: the same pick button · no page errors
```

Topic links now read, for example, `dream-line-project/?from=classes%2Falgebra-1%2Forder-of-operations%2F#materials`.

F2: the owner asked for a spec addendum. It was drafted, then approved by the owner on 2026-12-04 with option (a) and Part 4 (Gate B). It is now at `lesson-specifications/approved/algebra-1/dream-line-project-addendum-1.md`. The answer-key script reports 238 passed, 0 failed.

**F2 closed:** addendum 1 was built, reviewed, fixed, and signed off by the owner (Gate C) on 2026-12-05. See `dream-line-project-addendum-1-review.md`.
