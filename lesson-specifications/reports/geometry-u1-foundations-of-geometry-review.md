---
slug: geometry-u1-foundations-of-geometry
sport: mtb
stage: review
verdict: pass (after approved fixes, 2026-12-03)
previous: lesson-specifications/reports/geometry-u1-foundations-of-geometry-implementation.md
reviewed_on: 2026-12-03
status: approved
approved_by: owner
approved_on: 2026-12-03
approval_note: "Gate C signed off in chat: “I sign off” (with the studio renamed: “Let's call it 'frame studio' instead”)"
---

# Review: Drawing Board: Draft a Trail Bike

**Spec:** `lesson-specifications/approved/geometry/geometry-u1-foundations-of-geometry.md` · **Lab:** `learning-lab/drawing-board/` · **Rubric:** `curriculum/review-rubric.md`

This is an independent audit. I didn't take the implementation report's word for anything. My own scripts in the scratchpad typed the spec's A10 values in afresh, recomputed them against the lab, and ran every checker. My own headless-Chrome run did the student walkthrough.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | P1's model, the 54 graded lesson answers, the field and trap values and all four final rounds match the spec's A10, typed into my script from the spec. 92 of 92 checks pass. `angles.js` gives ∠1–∠8 = 65, 115, 115, 65, 65, 115, 115, 65 and names every pair as A5 does. |
| 2 | Answer keys and checking | **NEEDS REVISION** | Every lesson question, all 408 practice questions (every sheet of every lesson) and all 48 final items go through the kit's own checkers. Each accepts its answer, gives its own code for each trap and rejects a wrong value. Every choice has exactly one right option, and every tick-all set is exact. **But 9 choice items always show the right answer first** (finding 1). That includes 3 of the final's 12 items in every round. |
| 3 | Instructional quality | PASS | All four lessons have objectives, workbench cards, predict-first, a worked example, an interactive, guided questions, a knowledge check, a practice sheet and a badge, following A6. The final has one item per skill and states its pass mark. One weak hint in round D (finding 3). |
| 4 | Sport authenticity and honesty | PASS | The real-world statements (head and seat angle definitions, F2's ranges, F5's "about 35%", the careers) match the brief. The four source links still open (BikeRadar, MBR, Canyon, O*NET: HTTP 200). The four B6 disclaimers are word for word where the spec places them. There's no fit, sizing or setup advice: a scan for "should", "better", "recommend" and similar finds none in student text. `used-concepts.md` has the frame-geometry row. |
| 5 | Curriculum alignment | PASS | All 12 unit skills are practised and tracked. Each final item maps to exactly its one skill. The 255 `drawing-board:` rows are in `curriculum.sql` (83 question kinds), `catalog.sql` has the resource with `requires sport.mtb`, and `rewards.sql` has the activity and final. The four topic pages open the right missions; check-site tests this. |
| 6 | Functionality | PASS | `test-drawing-board` 49/49; `check-site` 490/490; all 26 offline suites pass. My headless-Chrome walkthrough had 42 checks pass. It answered every question in all four missions through the page, with 2 wrong first in each. It checked that progress survives a reload, tested the pass mark at its boundary (9 of 12 doesn't certify, 10 of 12 does) and rendered the chart sheet and report. The only failures were 8 touch-target lines about shared page furniture (see category 7). |
| 7 | Accessibility | **NEEDS REVISION** | Everything works by keyboard (the slider moves with the arrow keys, the sums update, and the slider is 44 px tall). Every input and drawing is labelled. Nothing scrolls sideways at 500 px on 9 routes, and nothing animates with reduced motion. **But the page font has no "∥" or "∠" glyphs**, so a fallback draws them tiny: "r ∥ g" reads as "r ı g" (finding 2). |
| 8 | Student experience | PASS | The story holds together from the blank drawing to the chart sheet, and the tone is encouraging. The drawing is clear and labelled, and its ∠1–∠8 are where A5 puts them (screenshots). Small nits: findings 4–6. |

**Overall verdict: NEEDS REVISION.** Categories 2 and 7 need revision; nothing fails. Both fixes are small.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| 1 | important | 2 Answer keys | `logic/questions.js`: `choice()` with `keepOrder: true` | `choice()` puts the right option first, then the wrong ones. `keepOrder` skips the shuffle, so those items always show the right answer first. | **Final, every round:** `f-name`, `f-intersect` and `f-classify` (3 of the 12; the pass mark is 10). **Lessons:** `sa-classify`, `sa-classify-2`, `kc-sa-1`, `ar-identify`, `pp-not-parallel`. **Practice:** every `sax-classify`. Across the final's choice items, the right answer is first 13 times in 16. A student who learns "pick the first" gets three final items free. | Keep the natural order these items want (acute, right, obtuse, straight; segment, ray, line; a line, one point, no point; yes, no), with the right answer *in its natural place*. For example, `keepOrder` could sort by a fixed list rather than keep right-first. Add a test that no item puts its right answer in the same position in every round. |
| 2 | important | 7 Accessibility (readability) | All lab text in Public Sans: prompts, captions, the chart sheet | Public Sans has no ∥ (U+2225) or ∠ (U+2220). The browser falls back to another font and draws them at a fraction of the letter height. | `pp-corresponding` reads "r ı g and ∠5 = 65°", with a dot-sized ∠ (zoomed screenshot, 3×). The drawing captions show "r ı ℓ ı g (arrow marks)". This is the unit's core notation. | In `drawing-board.css`, give `.board` a symbol font for those code points: an `@font-face` with `unicode-range: U+2220-2222, U+2225, U+22A5` and `src: local('STIX Two Math'), local('Cambria Math'), local('Apple Symbols'), local('Segoe UI Symbol')`, put first in the font stack. Then check a zoomed screenshot again. (If the owner prefers, this could go in the kit for every lab.) |
| 3 | nit | 3 Instruction | `f-transversal`, round D (∠2 with ∠5 = 65°) | ∠2 and ∠5 aren't a named pair. Hint 2 says "∠2 is at the other crossing: use ∠2 and its partner there", which doesn't say which partner. The solution states 115° without the reason. This comes from the spec (A10 round D). | Round D: the student is told the pair has no name, and is left guessing. | Hint 2: "∠2 corresponds to ∠6." Hint 3: "∠6 and ∠5 are a linear pair: 180 − 65." Solution: "∠2 = ∠6 (corresponding) = 180 − 65 = 115°." |
| 4 | nit | 8 Experience | `components/labs.js`, the angle labels | The ④ marker touches the K label at the bottom of the head tube. | Lesson 4 drawing (screenshot `sim-parallel-1`). | Nudge ④ a little further right or down. |
| 5 | nit | 6 Functionality vs B3 | Lesson 2 protractor | B3 says "drag/rotate, or arrow keys". Drag-to-rotate isn't built. The protractor works by tapping S, B or V, by buttons for eight angles, or by arrow keys, all reading from the model. The implementation report flagged this. | — | None needed, in my view: the tap, button and key controls are more accessible than dragging. It's your call. |
| 6 | nit | 8 Experience | Chart sheet, section 2 | The student's typed wheelbase and trail show as "1240" and "100" with no unit, beside "440 mm" for the given numbers. | Chart sheet screenshot. | Add " mm" after saved answers in that table. |

**Shared issues, not this lab's (recorded, not counted):**
- **The mission shell's top bar** is under 44 px on every lab, including Lift Line: the "← Geometry" link is 20 px tall and Exit is 33 px. The shared tutor-option checkboxes are 40 px. Lift Line's review didn't flag these, because that audit's script left the top bar out. Fixing them is a kit change (`missions.css`) for every lab. Inline text links and the labels of text boxes are exempt; the box itself is the target.
- **Spec wording:** A5 says seat angles in the lab are 74–77°, but `kc-ar-3` solves to 73°. You chose "build as written". 73° is still inside MBR's "low 70s" (F4), so nothing is wrong. A5's sentence could say "74–77° for the bikes".

## Spec vs build

- **Part A:** built as specified. Every A7 id, the A8 codes (36), A9's four rounds with first-try pass at 10 of 12, the A10 values and the A6 sequence match. The levels are Beginner, Intermediate and Advanced.
- **Deviations the implementer made within the spec's latitude** (implementation report §3):
  - **`lesson-kit/angles.js`** is new, as B2 proposed: `angleKind`, `supplement`, `complement`, `transversalAngles`, `pairName`, `pairRule`, `linearPairX`, `equalX`. **Reviewed: sound.** It's exact, with no trigonometry and no lab names (check-site enforces this), and my script checked its pair names against A5 independently. It needs your sign-off as a kit module.
  - **`said` in `ask.js`** is an optional spoken form for options, so ↔RF is read as "R F with a double-headed arrow". Options without it behave as before. **Sound.** It also needs your sign-off.
  - **`ar-why`** is the shared written-response component, not a graded question kind, as in Lift Line. **Acceptable.**
  - **The ruler** is a six-way segmented control, not a draggable ruler. **Acceptable.**
  - **Drawing values** (wheel radius 300, head tube about 91 mm, stack height) are used for rendering only, and the tests confirm no graded answer reads them. **Sound.**
  - **The studio name** is set once as `STUDIO`. It's still the working name, Contour Frame Studio, not checked against real brands. It needs your decision.
- **Part B:** B1 placement and routes, B4 tracking, rewards and SQL, B5 original SVG and spoken notation, and B6 disclaimers all match. B7's criteria are met except findings 1 and 2, plus the items under Not verified.

## Evidence log

- **Independent maths and checking:** `scratchpad/review/board-review.mjs`. It types the spec's A10 literals in afresh and runs the kit checkers on every lesson question, every practice sheet and every final round. **Result: 92 ok, 0 failed.** The first run reported one failure, caused by my own text pattern for the ̅ overline notation (`B̅V̅`). The answer was right, and the pattern was corrected.
- **Option positions:** the same script reports where the right option sits. Lessons: first in 12 of 22 choice items. Final: 13 of 16. Practice: 64 of 144. Every `keepOrder` item puts it first, always (finding 1).
- **Lab tests and checks:**
  - `node scripts/test-drawing-board.mjs` → 49/49.
  - `node scripts/check-site.mjs` → 490/490.
  - All 26 offline suites pass. The 7 live-Supabase suites weren't run, by rule.
- **Student walkthrough:** `scratchpad/e2e/board-e2e.mjs` (puppeteer-core with the local Chrome, site served locally) → **42 ok, 8 failed**, and all 8 failures are the shared top-bar targets above. It covers:
  - the opening, with all four disclaimers
  - trap feedback: 360 for the wheelbase gives "add the parts", and 113.5 for `ar-slacken` gives "Slacker means a smaller head angle"
  - all four missions answered through the page with 2 wrong first in each, then completed: 18, 18, 16 and 19 answers, nothing left, no NaN or undefined text
  - the board at 4/4, kept after a reload
  - final round 1 at 9/12 first try: not certified (`certified: null`)
  - round 2 at 10/12: certified (`{round: 2, firstTry: 10, total: 12}`), with the page saying "Frame Drafter Certified"
  - the chart sheet, built from saved work with the four disclaimers, and the report
  - the head-angle slider by keyboard: 65 → 64, "∠5 + ∠6 = 64 + 116 = 180", 44 px tall
  - no sideways scroll at 500 px on 9 routes
  - reduced motion
  - every input and drawing labelled
  - no console errors except the 404 for the git-ignored `js/supabase-config.js`
- **Screenshots looked at:** the chart sheet, at full page; the P1 drawing in Lessons 1, 2 and 4, with ∠1–∠8 checked against A5's positions; the report at 500 px; and the ∥ and ∠ text at 3× zoom (finding 2).
- **Sources:** BikeRadar, MBR, Canyon and O*NET return HTTP 200 (2026-12-03). The BLS pages refuse scripted requests; they were checked for the brief on 2026-12-02.

## Not verified

- **Screen readers:** no VoiceOver or NVDA pass. The spoken notation (`said`) was checked only as text in the page.
- **A true 390 px phone:** headless Chrome won't lay out narrower than 500 px, so the narrow-width checks ran at 500 px.
- **Signed-in progress recording:** that needs the live Supabase suites, which weren't run, by rule.
- **Printing:** the chart sheet wasn't printed or saved to PDF.
- **Solutions after two tries:** this is the kit's shared behaviour and wasn't exercised.
- **The symbol fix (finding 2) across fonts:** the problem was seen in Chrome on macOS. Other systems' fallback fonts may differ.

## Changes made during review

None. Findings 1 and 2 are suggested fixes awaiting your approval. Findings 3, 4 and 6 are small and can be done at the same time if you approve them.

**Gate C:** your decision. Approve fixes 1 and 2 (and optionally 3, 4 and 6); I'll make them, re-run the checks and append the results here. Or send the lab back, or sign off as it stands. Separately, the kit additions (`angles.js` and `said`) and the studio name need your decision.

## Approved fixes (2026-12-03)

The owner approved the review's recommendations in chat: "For drawing board, I'll go with your recommendation". That meant fixes 1 and 2, the small fixes 3, 4 and 6, and leaving finding 5 (protractor drag) as built.

| # | Fix | Where |
|---|---|---|
| 1 | `keepOrder` items no longer put the right answer first. They now show a fixed natural order (acute, right, obtuse, straight; segment, ray, line; in a line, in one point, in no point; yes, no, can't tell), and the right answer sits in its natural place. Two new tests: no final choice item keeps the right answer in the same position in all four rounds, and the right answer is first in at most half the final's choice items. Both fail on the old code. | `logic/questions.js` (`NATURAL`, `arrange`), `scripts/test-drawing-board.mjs` §10 |
| 2 | A `'Board Symbols'` `@font-face` (`unicode-range` U+2220–2222, U+2225–2226, U+22A5; local STIX Two Math, Cambria Math, Apple Symbols, Segoe UI Symbol, DejaVu Sans) goes first in `.board`'s body and mono fonts. The CSS is now at `?v=2`. | `styles/drawing-board.css`, `index.html` |
| 3 | Round D `f-transversal` hints: "∠2 and ∠5 aren't a named pair: go through ∠6." / "∠2 corresponds to ∠6, so they're equal." / "∠6 and ∠5 are a linear pair: 180 − 65." Solution: "∠2 = ∠6 (corresponding) = 180 − 65 = 115°." | `logic/questions.js` |
| 4 | ④ sits 150 units out instead of 112, clear of K. | `components/labs.js` |
| 6 | Saved answers on the chart sheet show their unit ("1240 mm", "65°"). | `components/sheet.js` |

**Checks after the fixes:**
- `node scripts/test-drawing-board.mjs`: **51/51** (49 plus the two new ones).
- `node scripts/check-site.mjs`: **490/490**.
- Independent review script: **92 ok, 0 failed**. The right answer is first in 4 of 16 final choice items (was 13), 8 of 22 lesson items (was 12) and 48 of 144 practice items (was 64).
- Browser (headless Chrome): **42 ok, 8 failed**. All 8 failures are the shared shell touch targets listed under "Shared issues", not this lab's. The 3× screenshots show ∠ and ∥ at full letter height. The Lesson 4 drawing shows ④ clear of K, and the chart sheet shows "1240 mm" and "100 mm".

**Verdict after fixes: PASS.** Categories 2 and 7 are now PASS. Gate C is the owner's.

## Gate C (2026-12-03)

The owner signed off in chat: "I sign off". In the same message they named the studio: "Let's call it 'frame studio' instead". `STUDIO` in `logic/model.js` is now "Frame Studio". The lab test, the check-site check, `docs/DRAWING-BOARD.md` and the approved spec are updated to match.

**Kit additions (2026-12-03):** the owner signed off `lesson-kit/angles.js` and the `said` option on `ask.js` in chat: "I sign off angles.js and said".
