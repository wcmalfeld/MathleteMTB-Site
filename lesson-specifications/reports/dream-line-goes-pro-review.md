---
slug: dream-line-goes-pro
stage: review
verdict: needs-revision
previous: none (built before the current workflow; no implementation report)
reviewed_on: 2026-12-05
---

# Review: The Dream Line Goes Pro

**Spec:** `lesson-specifications/approved/algebra-1/solvingEquationsandInequalities.md` · **Lab:** `learning-lab/dream-line-goes-pro/` · **Rubric:** `curriculum/review-rubric.md`

**Built before the current workflow.** The lab has no implementation report, so this review checks the lab against its original spec, `docs/DREAM-LINE-GOES-PRO.md` and today's rubric and teaching framework. The owner agreed to this under the Algebra 1 improvement plan. The reviewer is the same assistant that has been maintaining the site, so this review is not fully independent; every value was recomputed and every check re-run rather than taken from the docs.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | Every spec §30 value recomputed by hand and with `equation.js`, plus all 30 practice items and the 4 final rounds: 395 checks, 2 failures (both answer-checking issues, see 2). The spec's own error (`4(x + 3) + 2x = 38 → 3`; it's 4⅓) was already corrected in the lab (`= 30`) and recorded in the docs. |
| 2 | Answer keys and checking | NEEDS REVISION | `ib-write` rejects the correct `105 ≥ 45 + 12h`, and its "wrong direction" trap never fires (G5). The final's substitution-check question states the substituted value in both options (G2). Everything else accepts its answer and equivalent forms, and each trap returns its own code. |
| 3 | Instructional quality | NEEDS REVISION | No stage opens with objectives, and none has a knowledge check (framework §3, steps 1 and 7) (G3). The final's inequality question always needs the sign reversed, and its third hint says so (G6). |
| 4 | Sport authenticity and honesty | PASS | Sag, grade-limit and fiction notes are where students see them (Stage 1 Activity 4, Stage 4 Activity 3, Stage 5 Activity 5, the board, the park page). The FOX setup-guide link resolves (HTTP 200). The only real-world claims are definitions (sag, grade as rise over horizontal run), and they're correct. No real budgets or construction standards are used. |
| 5 | Curriculum alignment | PASS | All 104 question kinds are tracked to the unit's 16 skills (5 topics). Each of the 5 topic pages links to its own stage (`#garage`, `#crew`, `#showdown`, `#formula`, `#operations`). |
| 6 | Functionality | NEEDS REVISION | Tests 64/64, check-site 538/538, all offline suites pass, and the browser run had no errors. But the final certifies a student who got every question right only on a retry: the report shows "10 of 10, 0 independent" under **Certified park engineer** (G1). |
| 7 | Accessibility | NEEDS REVISION | After every move in the equation solver, keyboard focus drops to the top of the page (G4). The number-line and workbench toggles are 36 px high at phone width (G7). No sideways scroll at 390 px on any page. |
| 8 | Student experience | PASS | The story is coherent across stages, Unit 1 continuity works (a starter park, with a link to build one), feedback is specific and encouraging, and the report and park page are clear. |

**Overall verdict: NEEDS REVISION** (four categories need revision; none fail).

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| G1 | important | Functionality / assessment | `goes-pro.js:296–303` (`LAB.final`), `logic/questions.js:416` | The final counts answers right after retries, so the two-option and three-option questions can be guessed through. The spec (§14) says "Do not award mastery solely for guessing the final answer", and the lab's own hook says "certification looks at how you solved, not just the final number", yet the working box is saved but never used in grading. | A student answers all 10 wrong, then right: certified. The report then shows "Certification: 10 of 10, 0 independent" beside **Certified park engineer**. | Set `firstTry: true`, as Dream Line Project F1 did. Update `notYet`, the `PASS_MARK` comment and the docs. Reword the hook to "Your working is saved with your answers for your tutor to review." |
| G2 | important | Answer keys | `logic/questions.js:424–426` (`fa-check`) | Both options state the left side's value, so the student never has to substitute. | Round 1: "Yes: the left side is 31, which equals 31" / "No: the left side is 31, not 31". It's the same in all 4 rounds. | Make the options "Yes, it's a solution" / "No, it isn't", and keep the value in the solution and the wrong-option feedback. Or ask for the left side as a number, then yes/no. |
| G3 | important | Instructional quality | every stage page (`goes-pro.js` page functions) | Framework §3 asks each mission to open with its objectives and to include a 3–5 question knowledge check before the independent practice. Goes Pro has neither (it predates the framework). Unit 1 was in the same position and was retrofitted by its addendum 1. | Every stage: no "In this stage you will", and no knowledge-check card. | A spec addendum (as for Dream Line Project), with objectives and a knowledge check for all five stages. It also needs the owner's decision on badges students have already earned (Unit 1 chose to keep them, option (a), using the kit's `migrate`/`kept`). |
| G4 | important | Accessibility | `components/labs.js:44–79` (`equationSolver`): `draw()` rebuilds the move buttons | Pressing a move button by keyboard rebuilds the buttons and drops focus to `<body>`. A keyboard or screen-reader user has to tab back from the top of the page after every step. | sv-a: focus "Add 8 to both sides" and press Enter → `document.activeElement` is BODY. The same happens after the right move. | Restore focus after `draw()`: to the first move button, or to the feedback when the solver finishes. This is the same approach as Unit 1's F3. The number line rebuilds its controls on a shape change too, so apply it there. |
| G5 | important | Answer keys (kit) | `lesson-kit/equation.js:233` (`checkEquation`) | An inequality written with its sides swapped is rejected unless the sign is also reversed. The sign check also runs before the traps, so the "wrong direction" trap is never reached. The student sees "Use the inequality sign from the situation." and nothing is recorded. | `ib-write`: `105 ≥ 45 + 12h` (correct) → "Use the inequality sign from the situation." `45 + 12h ≥ 105` → the same message, code `unreadable`, so the `direction` misconception isn't recorded. | A kit change (needs sign-off): accept the mirrored relation when the sides are swapped, and test the traps before the sign check. Only `ib-write` in this lab is affected; check the other labs that use `type: 'equation'` with ≤/≥ answers. |
| G6 | nit | Instructional quality | `logic/questions.js:394–413, 434` | All four final rounds' inequalities need the sign reversed, and hint 3 says "Negative coefficient: reverse the sign." A student can't show they know when *not* to reverse it. | Rounds 1–4: `−5x + 4 ≥ 29`, `60 − 4x > 20`, `−2x − 7 < 3`, `15 − 3x ≤ 0` all have `flip: true`. | Give two rounds a positive coefficient, and make hint 3 conditional (as `ix-solve` already does). |
| G7 | nit | Accessibility | kit `segs` inside the lab (Number Line Studio, Simple/Advanced workbench toggle) | Toggle buttons are 36 px high at 390 px. That passes WCAG 2.2 AA (24 px) but is below the 44 px the site uses elsewhere (Unit 1 F6). | Park Operations at 390 px: "One ray", "● closed (included)", "← smaller values": 36 px. | Extend Unit 1's F6 rule to `.dgp .ls-seg` (min 44 × 44 px). |
| G8 | nit | Answer keys | `logic/questions.js:158, 202, 318` | The independent-practice number questions (`gx-val`, `cx-val`, `fx-val`) have no traps, so a wrong answer gets only the generic message and no misconception is recorded. | Setup sheet 1 (x + 9 = 41): answering 50 (added instead of subtracted) → generic "not quite". | Compute traps from the story (the wrong inverse, dividing before removing the constant, the flipped formula), as Unit 1 addendum 1 did for its crew sheets. |
| G9 | nit | Spec | spec §30, multi-step table | The spec still lists `4(x + 3) + 2x = 38 → 3`. The lab and docs use `= 30`, but the approved spec was never annotated. | (38 − 12)/6 = 4⅓. | Add a dated correction note to the spec (owner approval). |

## Spec vs build

| Spec section | Built | Deviation |
|---|---|---|
| §5–7 Opening, Unit 1 continuity, five-stage navigation | Opening screen, board with the Unit 1 park (read-only) or a starter park and a link to build one, five stages, each with a badge | none |
| Stage 1 (Activities 1–4) | Balance solver (sv-a…sv-f), substitution checks, write-and-solve sheets, the sag challenge with shock and O-ring, practice | A fraction answer (sv-f) and a second sag sheet (sg-mm) were added: in scope |
| Stage 2 (Activities 1–4) | Budget, materials calculator with package visual, distributive workshop, three challenges, practice | Challenge 3 corrected to `= 30` (G9) |
| Stage 3 (Activities 1–4) | Design A vs B with a predict-first graph, no-solution and infinitely-many cases with graphs, the five-pair comparison challenge, practice | none |
| Stage 4 (Activities 1–5) | d = rt, grade (the profile updates for the chosen unknown), sag, rearrangement studio, engineering assessment practice | none |
| Stage 5 (Activities 1–6) | Budget inequality, sign-reversal demo, Number Line Studio, compound AND/OR, grade limit, approval dashboard with written reasoning | none |
| §13 Open Your Dream Line | Park, name, summary, results checklist, badges | none |
| §14 Final certification | 10 questions, 2 per topic, 4 rounds, pass mark 8 | Counts retries (G1); fa-check gives the value away (G2); always flips (G6) |
| §17–18 Hints and feedback | 3 progressive hints everywhere; misconception-specific feedback; no lock-out | Practice has no traps (G8) |
| §19 Three levels; "demonstrate understanding before unlocking the most advanced challenges" | Beginner, intermediate and advanced questions in every stage | Advanced questions aren't gated within a stage (consistent with every other mission lab; not raised as a finding) |
| §20–21 Tutor Mode, session report | Shared tutor panel (jump links, hints and reveal toggles, written reasoning); report with accuracy by topic, independent vs helped, ideas to practise | none |
| §34 Course integration | All five topic pages open their own stage | none |
| §36 Non-goals | Fiction, sag and grade notes; FOX link; no real budgets or jump engineering | none |
| Framework §3 (newer than the spec) | — | No objectives and no knowledge check (G3) |

## Evidence log

```
node scripts/test-dream-line-goes-pro.mjs → 64/64 checks passed.
node scripts/check-site.mjs               → 538/538 checks passed.
Offline suites: berm-lab 67/67 · bike-park-blueprint-lab 66/66 · carve-lab 83/83 · drawing-board 51/51 ·
  dream-line-goes-pro 64/64 · dream-line-project 90/90 · enduro-route-lab 71/71 · frame-the-line 59/59 ·
  halfturn 59/0 · intro-to-physics 80/80 · jump-lab 42/42 · lift-line 54/54 · map-the-line 44/44 ·
  newtons-laws 92/92 · panel-point 64/64 · project-evolve 46/46 · pump-track-architect 36/36 ·
  pump-track-lab 48/48 · race-day-workshop 92/92 · race-intelligence-lab 54/54 · ride-systems-lab 70/70 ·
  slope-lab 161/161 · split-report 42/42 · sports 53/0 · suspension-systems-lab 48/48 ·
  trail-dynamics-lab 49/49 · uplift 54/54 · wayfinder 66/0 · wrap-lab 43/43
  (the live-Supabase suites weren't run)

Reviewer's recompute and checker probe (scratchpad gp/gp-review.mjs) → 395 passed, 2 failed
  §30 one-step 15, 24, 7, 24, 14, −6; multi-step 5, 3, 5, 8, 6 (and 38 → 4⅓, spec error); f = 6, none, all;
  0.3 h = 18 min, 18 km/h, 6%, 18 ft, 300 ft, 15 mm, 30%, 50 mm; h ≤ 5, x ≤ 10, 4 ≤ x ≤ 10, x ≤ 8, x > 4, R ≤ 24;
  OR set {0, 8.5, 9}; practice: 32, 15, 42, 28, 4.5, 28 · 6, 4, 7, 4, 5, 8 · one/all/none/one/none/all ·
  0.4, 18, 30, 16, 240, 15 h/ft/%/km/h/ft/mm · x ≤ 5, x < 2, x ≥ 6, x ≥ −4, x < 10, x ≤ 4;
  final rounds (one-step, multi-step, both sides, type, formula use): (45, 6, 5, all, 8 m), (41, 7, 5, none, 12 ft),
  (−7, 5, 7, all, 8 hours), (8.5, 6, 10, none, 6 m); substitution checks yes, no, yes, no;
  fe-solve x ≤ −5, x < 10, x > −5, x ≥ 5 (all flip)
  FAIL ib-write accepts sides swapped → "Use the inequality sign from the situation." (G5)
  FAIL ib-write trap 45 + 12h ≥ 105 → direction: got unreadable (G5)

Browser (scratchpad e2e/gp-review.mjs, headless Chrome) → 9 ok, 0 failed, plus observations:
  stages: 5/5/5/5/7 activity cards; no objectives or knowledge check on any stage
  sv-a by keyboard: wrong move → "The 8 is added, so undo it with the inverse: subtract 8."; focus → BODY (G4)
  sv-a right move → "Solved: x = 15. Check in the original: 23 = 23 ✓"; recorded correct, 2 attempts
  ib-write "105 ≥ 45 + 12h" and "45 + 12h ≥ 105" → both "Use the inequality sign from the situation.", nothing recorded
  390 px: no sideways scroll on board and all 5 stages; seg toggles 36 px high
  final round 1 with every answer right on the 2nd attempt → "Certified park engineer"; report "10 of 10, 0 independent" (G1)
  round 2 fa-check options: "Yes: the left side is 13, which equals 16" / "No: the left side is 13, not 16" (G2)
  no page errors, no failed requests
```

Screenshots looked at: the Setup Garage (desktop), the final round 2 header, the Number Line Studio at 390 px, and the full session report.

## Not verified

- **Signed-in progress:** the live-Supabase suites weren't run (CLAUDE.md), so signed-in progress and saving to Supabase weren't exercised.
- **Real devices and assistive technology:** no real phone or screen reader was used; headless Chrome only. The number line's keyboard use was checked by its controls (buttons and a range input), not walked through end to end.
- **Formula Rearrangement Studio and the approval dashboard:** these were checked by code reading and the unit tests, not clicked through in this review.
- **Other labs and G5:** G5 is a kit behaviour, and other labs with `equation`-type inequality answers weren't probed.

## Changes made during review

None.

## Fixes applied after review (2026-12-05)

The owner approved all nine findings in chat: "I approve G1–G9 and write the G3 addendum." The G5 approval also signs off the kit change.

| # | What changed | Where |
|---|---|---|
| G1 | The final counts first-attempt answers only (hints allowed). The hook now reads "Only answers right on your first attempt count toward certification (hints are fine). Your working is saved with your answers for your tutor to review." `notYet` says "right on the first try". | `goes-pro.js` (`LAB.final.firstTry: true`), the `PASS_MARK` comment in `logic/questions.js` |
| G2 | The `fa-check` options are now "Yes: x = 7 is a solution" / "No: x = 7 isn't a solution". The substituted value appears only in the feedback and the solution. | `logic/questions.js` |
| G3 | Spec addendum drafted for the owner's approval (Gate B), with one decision open (badges already earned). | `lesson-specifications/drafts/dream-line-goes-pro-addendum-1.md` |
| G4 | The equation solver and the number line put focus back after every redraw: on the same control if it still exists, then a control of the same kind, then the first move, then the feedback (`tabindex -1`). | `components/labs.js` (`keepFocus`) |
| G5 | **Kit:** `checkEquation` accepts an inequality written the other way round (`105 ≥ 45 + 12h`). When the sign differs, it checks the traps before explaining. The "right solution, wrong form" message now says "inequality" for inequalities. Only this lab uses the `equation` type. | `lesson-kit/equation.js` |
| G6 | Final rounds 2 and 4 are now `3x − 8 < 13` (x < 7) and `2x + 9 ≥ 1` (x ≥ −4). Hint 3 reads "Is the coefficient negative? Only then does dividing reverse the sign." The `flip` idea is tracked only where it applies. | `logic/questions.js` |
| G7 | `.dgp .ls-seg` is at least 44 × 44 px. | `styles/goes-pro.css` (v=2); `index.html` (`main.js?v=2`) |
| G8 | Traps computed from each story's numbers: 6/6 setup sheets, 5/6 crew jobs (job 4's wrong answers don't come out clean) and 6/6 engineering jobs. | `logic/questions.js` (`trapsOf`) |
| G9 | A dated correction note sits under both `= 38` rows. The rows are left as written. | `approved/algebra-1/solvingEquationsandInequalities.md` |

**Tests:** five checks were added to `scripts/test-dream-line-goes-pro.mjs` (G1, G2, G5, G6, G8). The old check "every certification inequality needs the sign reversed" was replaced, because G6 changes it on purpose. The test count goes from 64 to 68. `docs/DREAM-LINE-GOES-PRO.md` has a "Review fixes" section.

### Checks after the fixes

```
node scripts/test-dream-line-goes-pro.mjs → 68/68 checks passed.
node scripts/check-site.mjs               → 538/538 checks passed.
Reviewer probe (gp/gp-review.mjs, expectations updated for G6) → 397 passed, 0 failed
Every offline suite: berm-lab 67/67 · bike-park-blueprint-lab 66/66 · carve-lab 83/83 · drawing-board 51/51 ·
  dream-line-goes-pro 68/68 · dream-line-project 90/90 · enduro-route-lab 71/71 · frame-the-line 59/59 · halfturn 59/0 ·
  intro-to-physics 80/80 · jump-lab 42/42 · lift-line 54/54 · map-the-line 44/44 · newtons-laws 92/92 · panel-point 64/64 ·
  project-evolve 46/46 · pump-track-architect 36/36 · pump-track-lab 48/48 · race-day-workshop 92/92 ·
  race-intelligence-lab 54/54 · ride-systems-lab 70/70 · slope-lab 161/161 · split-report 42/42 · sports 53/0 ·
  suspension-systems-lab 48/48 · trail-dynamics-lab 49/49 · uplift 54/54 · wayfinder 66/0 · wrap-lab 43/43
build-classes / build-teacher-curriculum / build-knowledge-base → no changes to generated files (no SQL to re-run)

Browser, fixes (e2e/gp-fixes.mjs) → 15 ok, 0 failed
  solver: focus stays on a wrong move, on the next-hint button, on the next move after a right step, on the feedback at the end
  number line: focus stays on the shape toggle and on "Check my graph"
  ib-write: "45 + 12h ≥ 105" → "“At most 105” means 105 or less: ≤."; "105 ≥ 45 + 12h" → right
  390 px: no toggle under 44 px, no sideways scroll
  final: 10 right, all on retries → not certified ("0 of 10 right on the first try"); 8 right first time → certified
  fa-check options no longer give the left side; no page errors
Browser, regression: gp-review.mjs walkthrough 9 ok, 0 failed · Unit 1 dlp-e2e 53 ok, 0 failed
```

**Still open:** G3 waits for the addendum's approval and build. Gate C stays with the owner.

## G3 closed and Gate C (2026-12-05)

- **G3:** closed by addendum 1, which was approved, built (`dream-line-goes-pro-addendum-1-implementation.md`) and reviewed PASS (`dream-line-goes-pro-addendum-1-review.md`).
- **Gate C:** the owner signed off on 2026-12-05 ("I approve N1 and N2, and sign off Gate C"), covering The Dream Line Goes Pro with G1–G9 applied and addendum 1.
