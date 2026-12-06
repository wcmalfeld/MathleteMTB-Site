---
slug: frame-the-line
stage: review
verdict: needs-revision
previous: none (built before the current workflow; no implementation report)
reviewed_on: 2026-12-05
---

# Review: Frame the Line

**Spec:** `lesson-specifications/approved/algebra-1/linearEquations_Functions.md` · **Lab:** `learning-lab/frame-the-line/` (id `frame-the-line`) · **Rubric:** `curriculum/review-rubric.md`

**Built before the current workflow.** Frame the Line has no implementation report and no research brief. Like the Map the Line and Dream Line Goes Pro reviews, this one checks the lab against:
- its original spec
- `docs/FRAME-THE-LINE.md`
- today's rubric and teaching framework

**Independence.** The reviewer is the same assistant that maintains the site, so the review isn't fully independent. To make up for that:
- A separate script recomputed every value (`ftr/probe.mjs` in the scratchpad).
- A new browser walkthrough was written (`e2e/ftr-review.mjs`).
- Every check was re-run, not taken from the docs.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | Spec §30 was recomputed by plain arithmetic: C(d) = 1800 + 420d, the (300, 0) intercept correction, S = 600 − 40h, E = 120 + 90h, the domains and ranges. So were every stage answer, all 30 practice sheets (5 sets × 6) and all 4 final rounds. 1,393 checks gave 0 maths errors (the 47 "failures" are explained in the evidence log). Slopes and intercepts stay exact fractions. |
| 2 | Answer keys and checking | NEEDS REVISION | Every question accepts its answer, and the equivalent forms are accepted too (`1800 + 420d`, `0 <= d <= 8`). Every trap returns its own code. But the final certifies on retries alone (F1), and `fb-mean`'s right answer is the first option in all 4 rounds (F2). |
| 3 | Instructional quality | NEEDS REVISION | No stage opens with objectives, and none has a knowledge check. Only Stage 2 asks for a prediction, and Stage 4 has no independent practice (framework §3) (F3). The spec's final also asks for short written explanations and matching, which aren't built (F5). |
| 4 | Sport authenticity and honesty | NEEDS REVISION | The honesty notes are right, and students see them on the board and the production board: fictional classroom credits, the simplified storage model, and fictional riders and concepts. But the three stage photos show a sponsor's helmet livery and a real aircraft registration, and their licensing isn't recorded (F4). |
| 5 | Curriculum alignment | PASS | All 106 question kinds map to skills, with none unmapped. All 18 of the unit's skills (6 topics × 3) are practised and tracked. Each topic page opens its own stage, and check-site enforces those links. |
| 6 | Functionality | PASS | Results: tests 59/59, check-site 540/540, 29 offline suites passed. Browser walkthrough: 20/0, with no page errors or failed requests. Answers survive a reload. The production board, the session report and the final all render, with no NaN, null or undefined. |
| 7 | Accessibility | PASS | Keyboard: arrow keys pick an option, Tab reaches Check, and Enter submits. At 390 px no page scrolls sideways and no button is under 44 px. With reduced motion on, 0 elements animate. Every photo has alt text. Expression inputs show their "C =" label. |
| 8 | Student experience | PASS | The story holds together, from plan to budget, checkpoint, graph, limits and direct. The feedback is specific and encouraging, for example "That's the right line, but write it in point-slope form using the point (3, 3060)". There are small nits (F6–F12). |

**Overall verdict:** NEEDS REVISION. No category fails, but categories 2, 3 and 4 need revision.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| F1 | important | 2 | `frame-the-line.js:212` (`LAB.final` has no `firstTry`); `logic/questions.js:360` | The final counts a question as passed once it's eventually right, however many tries it took. The spec's results screen (§14) asks for first-attempt accuracy, and the code comment says "right without the solution shown". | Browser: answer all 12 wrong, then right. The page shows "0 right first try with no hints", then **CERTIFIED FILM PRODUCER**. Because `ff-func` has only 2 options, guessing alone can't fail it. | Add `firstTry: true` (the kit's rule allows hints), as in Map the Line M1. Update the comment. |
| F2 | important | 2 | `logic/questions.js:151` (`mean()` puts the right option first); `finalQuestions` doesn't call `arrange()` | `fb-mean`'s right answer is the first option in every round. | Rounds 1–4 show positions 0, 0, 0, 0. In the browser, round 1 lists "The fixed amount: $480…" first. | Rotate the final's choice options by id and round, for example with `arrange()` keyed on `id + round`. Keep `ff-func`'s fixed Function / Not order. |
| F3 | important | 3 | every stage page in `frame-the-line.js` | Framework gaps: no stage objectives, no knowledge checks, a prediction only in Stage 2 (`predict(ctx,'faster',…)`, line 90), and no Stage 4 practice (`practiceFor` has no `graph`). | The stage scan found objectives in 0/6 stages, knowledge checks in 0/6, predictions in 1/6, and practice in 5/6. | A spec addendum, like Map the Line addendum 1: objectives, 2–3 knowledge-check questions per stage, a prediction in each stage, and Stage 4 practice. Decide how earned badges carry over (Map the Line used option (a), keep them). |
| F4 | important | 4 | `logic/film.js:11–19`, `assets/photos/Alg1_LinearEquations/image1–3.jpeg` | The code says the photos are "the owner's own files, from real mountain bike film shoots", but nothing records the rights. They look like professional editorial shots. `image2` (Stage 3) shows a rider whose helmet carries an energy-drink sponsor's livery. `image3` (Stage 2) shows a helicopter with a readable real registration (ZS-ADV). The spec says "Do not … use third-party images without appropriate licensing." | — | The owner should confirm they hold the rights to all three, and record the source or licence in `docs/FRAME-THE-LINE.md`. If not, replace the photos, like Dream Line Project F4. No EXIF GPS was found. |
| F5 | nit | 3 | the final page (`frame-the-line.js:212–229`) | The spec's §14 mix includes "Drag-and-drop matching" and "Short written explanations". The final has neither. (§24, responsive design, says "No mandatory drag-and-drop", so the matching gap is minor.) | `fb-mean` checks "explain m and b" as multiple choice only. | In the addendum, add one written explanation (saved for the tutor, not graded), or record the deviation as accepted. |
| F6 | nit | 2 | `logic/questions.js:323` `fn-ctx-graph` | This number question has no traps. | Typing 210 (E(1)) or 180 (90 × 2, intercept missing) gets only the generic "Not quite". | Add traps 210 `read-wrong-x` and 180 `missing-intercept`. |
| F7 | nit | 8 | `logic/questions.js:336` `fx-eval` solution | The solution shows an ASCII plus-minus. | Practice set 1: "S(9) = 600 + -40(9) = 240." Set 4: "B(7) = 5000 + -420(7)". | Format it as "600 − 40(9)". |
| F8 | nit | 3 | `gr-s-yint` (line 229), `gr-std-y` (line 239) | Hints give the answer early. | `gr-s-yint` hint 2 is "600 − 40(0)." and hint 3 is "600." `gr-std-y` hint 2 is "S = 600." | Make hint 2 "Every term with h becomes 0.", and keep the answer for the solution. |
| F9 | nit | 8 | Stages 1–3 | The same answer, `420d + 1800`, is the key for 7 stage questions (`w-desc`, `w-sp-eq`, `w-2p-eq`, `w-tab-eq`, `w-graph-eq`, `si-rewrite`, `ps-si`). It's deliberate ("one model, many representations"), but after the first one a student can type it from memory. | — | Leave it, or give one or two of them (e.g. `w-graph-eq`) a different line. |
| F10 | nit | 8 | `logic/questions.js:238` `gr-std-x` solution | The solution ends "(This is the correct intercept.)", left over from the spec correction. It reads oddly to a student. | — | Remove the parenthetical. |
| F11 | nit | 2 | `FINAL_SETS[2].fn` | Round 3's `ff-eval` reuses the stage model C = 1800 + 420d, which students have seen many times. The spec says "a new production, new numbers". | Round 3: "C(7)". | Use a new function in round 3. |
| F12 | nit | 8 | the production board graph (`#extension`) | The line runs through the "(0, 1800)" label. | Screenshot `ftl-extension.png`. | Move the label up and right. |

**Not a finding:** expression inputs show the variable as a label ("C ="). A student who types "C = 420d + 1800" gets "Write just the expression, without an equals sign." and isn't charged an attempt (checked in the browser).

## Spec vs build

- **§1–12, concept and stages:**
  - Built as six stages: Plan the Production, Understand the Budget, Mid-Project Costs, Production Graph, Production Limits and Direct the Film.
  - Each earns a badge: Executive Producer, Budget Director, Production Coordinator, Graphing Editor, Production Manager and Film Director.
  - Stages 1–3 have photos, and the studio board opens on choosing a film concept.
  - Deviation: the framework parts that came later (objectives, knowledge checks, predictions throughout) aren't there (F3). The spec predates them.
- **§13, production board:** built at `#extension`. It has the film details, the budget equation, slope and intercept, the point-slope checkpoint, the storage model, the domain and range, the evaluated functions, a graph, the status tiles, the badges and a project statement. It matches.
- **§14, final:** 12 questions, 2 per topic, Parts A–F, 4 rounds of new numbers, pass mark 10 of 12.
  - Deviations: retries count (F1); no matching or written items (F5); round 3 reuses the stage model (F11).
  - The results screen shows the score, first-try count, badges and board, and the session report breaks results down by topic.
- **§15–16, explore and challenge:** the Stage 2 explorer and the workbenches are built. "Ask for a prediction where appropriate" is met only in Stage 2 (F3).
- **§24, responsive design:** stacked layout, no mandatory drag-and-drop (points can be typed), large inputs. It matches.
- **§30, answer key:** every value is correct as built, including the documented correction to (300, 0).
- **§31, assets:** the photos' licensing isn't recorded (F4).

## Evidence log

**Commands run:**

```
$ node scripts/test-frame-the-line.mjs
59/59 checks passed.
$ node scripts/check-site.mjs
540/540 checks passed.
$ (every scripts/test-*.mjs except the 7 live-Supabase suites)
29 suites, 0 failed
```

**Independent probe** (`scratchpad/ftr/probe.mjs`): 1,393 passed, 47 failed.
- 46 of the failures are the probe's own assumption that "C = …" would be accepted. The kit's expression checker turns it away on purpose, without counting an attempt, and the browser confirmed that.
- 1 failure is real: `fn-ctx-graph has a trap` (F6).
- Notes the probe printed:
  - final choice positions `{"fb-mean":[0,0,0,0],"ff-func":[0,1,0,1]}` (F2)
  - early hints in `gr-s-yint` and `gr-std-y` (F8)
  - ASCII minus in `fx-eval` sets 1 and 4 (F7)

**Curriculum map** (`scratchpad/ftr/map.mjs`): 106 kinds, 106 tracked, 0 without skills. 18 skills used, all 18 of the activity's skills practised.

**Browser** (`e2e/ftr-review.mjs`, Chrome headless, http://127.0.0.1:8765): 20 ok, 0 failed. Highlights:
- **Stage scan:** objectives 0/6, knowledge checks 0/6, predictions 1/6, practice 5/6 (not in graph). The scan didn't detect practice because the practice box renders after the stage. The lab defines practice for plan, budget, checkpoint, limits and direct.
- **`w-desc`:**
  - `1800d + 420` → "The rate multiplies d; the starting value is added on its own." (m-b-swap)
  - `C = 420d + 1800` → "Write just the expression…" (no attempt counted)
  - `1800 + 420d` → "Right."
  - After a reload: "You've already got this one."
- **`ps-eq`:**
  - The sign trap → "Point-slope form subtracts the point's coordinates: C − 3060 and d − 3."
  - The slope-intercept form → "That's the right line, but write it in point-slope form…"
- **`dr-domain`:** `(0, 8]` → the endpoint message; `0 <= d <= 8` → "Right."
- **Keyboard:** Arrow, then Tab, lands on "Check", and Enter grades the answer.
- **Final, retries only:** "Round 1 · 12 of 12 answered · 0 right first try with no hints · pass mark 10 of 12…", then "CERTIFIED FILM PRODUCER" (F1).
- **Reduced motion:** 0 animated elements. **390 px:** board, six stages, final and extension all have 0 sideways scroll and no button under 44 px. No page errors or failed requests.

**Screenshots looked at:**
- `ftl-plan`, `ftl-extension`, `ftl-graph-390`, `ftl-final-retries`
- the three stage photos (resized copies)

## Not verified

- **Recording to a signed-in account (Supabase):** the live suites weren't run, per CLAUDE.md. `main.js` was read and follows the standard pattern.
- **Who owns the photos (F4):** only the owner can confirm this.
- **Screen-reader output, real touch devices, and printing the session report.**
- **Standards links:** the spec predates the standards notes, and this review didn't check them.
- **Placing points by dragging on the graphs:** the walkthrough placed points by typing them.

## Changes made during review

None.

## Fixes applied after review (2026-12-05)

The owner wrote "I approve" on 2026-12-05. That approved F1, F2 and F6–F12 as build fixes, and F3 with F5 as a spec addendum. Applied the same day:

| # | Fix | Where |
|---|---|---|
| F1 | `firstTry: true` on the final, and "right on the first try this round" in the not-yet message. The `PASS_MARK` comment was updated. | `frame-the-line.js`, `logic/questions.js` |
| F2 | The final's choice options rotate by id and round (`arrange(…, ':r' + roundNo)`). Round 1–4 positions of `fb-mean`'s right answer: 1, 2, 0, 3. | `logic/questions.js` |
| F6 | `fn-ctx-graph` traps: 210 → `read-wrong-x` (a new code, "Reading a graph at the wrong input"), 180 → `missing-intercept`. | `logic/questions.js` |
| F7 | `fx-eval` solution and hints use a real minus: "S(9) = 600 − 40(9) = 600 − 360 = 240." | `logic/questions.js` |
| F8 | New hints: `gr-s-yint` "Set h = 0." / "Every term with h becomes 0." / "600 − 40(0)."; `gr-std-y` "Set h = 0." / "The h term drops out: 2(0) = 0." / "2(0) + S = 600." | `logic/questions.js` |
| F9 | `w-graph-eq` is now a second crew's line, U = 350d + 1200, through (0, 1200) and (4, 2600), with its own grid. | `logic/questions.js` |
| F10 | The `gr-std-x` solution no longer has the "(This is the correct intercept.)" note. | `logic/questions.js` |
| F11 | Round 3's `ff-eval` uses G(d) = 250 + 65d (G(8) = 770). | `logic/questions.js` |
| F12 | The production board's (0, 1800) label sits under its point. The kit's `plot.js` gained an opt-in mark option, `labelBelow`; no other lab uses it. | `components/labs.js`, `lesson-kit/plot.js` |

Also: `index.html` loads `main.js?v=3`; `docs/FRAME-THE-LINE.md` has a "Review fixes" section; `scripts/test-frame-the-line.mjs` gained 9 checks (one per fix).

**F3 and F5:** written as `lesson-specifications/drafts/frame-the-line-addendum-1.md`, which awaits Gate B. Its answer key: `addendum-keys.mjs` (scratchpad), 75 passed, 0 failed.

**F4:** still open. The owner is to confirm the rights to the three stage photos.

### Checks after the fixes

```
node scripts/test-frame-the-line.mjs  → 68/68 checks passed.
node scripts/check-site.mjs           → 540/540 checks passed.
29 offline suites                     → 29 suites, 0 failed
build-classes / build-catalog / build-knowledge-base → no change to generated files (kinds unchanged), so no SQL to re-run

Browser (e2e/ftr-fixes.mjs) → 9 ok, 0 failed, no page errors:
  F1: 12 right only on a retry → "0 of 12 right on the first try this round", not certified
  F1: 10 of 12 right first time → CERTIFIED FILM PRODUCER
  F2: round 1 fb-mean options: "480 units in total", "The total cost", "The fixed amount…", "$480 for each unit"
  F11: round 1 ff-eval doesn't show the stage model
  F9: w-graph-eq shows "U =" and the (4, 2600) point; "1200 + 350d" → "Right, first try."
  F6: 210 → "That's E(1). Find h = 2 on the horizontal axis…"; 180 → "Add the starting 120 credits…"
  F12: the (0, 1800) label sits under its point (screenshot looked at)
```

**Verdict:** still NEEDS REVISION until addendum 1 is built and reviewed and F4 is answered.
