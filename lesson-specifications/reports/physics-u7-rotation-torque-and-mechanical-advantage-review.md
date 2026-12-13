---
slug: physics-u7-rotation-torque-and-mechanical-advantage
stage: review
verdict: needs-revision
previous: lesson-specifications/reports/physics-u7-rotation-torque-and-mechanical-advantage-implementation.md
reviewed_on: 2026-12-12
---

# Review: Assist Mode

**Spec:** `lesson-specifications/approved/physics/physics-u7-rotation-torque-and-mechanical-advantage.md` · **Lab:** `learning-lab/assist-mode/` · **Rubric:** `curriculum/review-rubric.md`

**Who reviewed it:** the same session that built the lab. To keep the review independent, every number was recomputed with a separate script written for this review (`review.mjs`, kept in the scratchpad). The lab's own tests and the implementation report were not relied on.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | The spec's A10.1 script reproduces A10.2 exactly (2685/0). My own formulas matched the lab on every A7 item, 260 practice sheets, all 4 final rounds (60 items) and the 6 loop setups. |
| 2 | Answer keys and checking | NEEDS REVISION | The checkers behave correctly on every item: the right answer, its 3-figure form, every trap code, a random wrong value, and a missing unit. But **answers are printed on screen before a try** (I1). |
| 3 | Instructional quality | PASS | All five lessons follow the framework's sequence. Difficulty rises from Foundation to Challenge. All 59 trap codes are named in A8 and grouped in the report. Nits N2 and N3 come from the spec. |
| 4 | Sport authenticity and honesty | PASS | Every source quote matches the brief, except one accurate F4 quote missing from the brief's row (N4). The eight disclaimers are enforced where B6 puts them. No brand names. Links resolve apart from publisher bot blocks. |
| 5 | Curriculum alignment | PASS | `questionKinds()` gives 114 kinds. They map one-to-one to `activities.mjs`'s tracking and cover all 19 Unit 7 skills in the course map. Standards links resolve. |
| 6 | Functionality | PASS (browser checks not re-run) | test-assist-mode 1920/0, check-site 766/766, rotation 35/35, quantity 140/140, 52 offline suites pass. The five topic pages open their own lessons (base href checked). The browser walk-through wasn't re-run in this review (see Not verified). |
| 7 | Accessibility | PASS (keyboard pass not run) | From the code: all 12 drawings have `role="img"` and a label, plus a "Describe the drawing in words" panel. Every control is a labelled slider, select or button. The crank drag has a slider alternative. Feedback is in live regions. Reduced motion is handled. 44 px minimums. A keyboard-only pass wasn't run (see Not verified). |
| 8 | Student experience | PASS | One coherent story: a test engineer at a fictional e-MTB maker, Test Loop rivals and a one-page Assist Spec. Encouraging tone. Nits N5 and N7. |

**Overall verdict: NEEDS REVISION.** One category, answer keys, needs revision because of I1. No category fails.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| I1 | important | 2 | `learning-lab/lesson-kit/quantity.js:59` (`KIND_EXAMPLES`, entries added by this build); `learning-lab/assist-mode/assist-mode.js:59` (the "answers have units" note) | Example values shown before a try are the actual answers. The kit prints each unit kind's example under the answer box ("Type the number and its unit: a torque, e.g. 68.0 N·m."). The units note on every lesson lists six answers. | **Kit examples:** `ct-90` ("400 N on a 170 mm crank, level") shows "e.g. 68.0 N·m" under its box, and the answer is 68.0 N·m. `sr-alpha-wheel` shows "e.g. 3.13 rad/s²", which is its answer. `sm-l-wheel` and `kc-sm-3` show "e.g. 2.00 kg·m²/s", which is their answer. **Units note:** it reads "68.0 N·m, 7.33 rad/s, 179 rpm, 3.13 rad/s², … 16.7 J or 4.73 m/s". Those are the answers to `ct-90`, `sr-cad-rad`, `sr-cut-rpm`, `sr-alpha-wheel`, `sm-ke-rot` (and `sm-omega`, 16.7 rad/s) and `tl-speed`. | Replace the four new kit examples, and the note's numbers, with values that are no answer in any lab: for example 45.0 N·m, 1.80 rad/s², 0.350 kg·m² and 4.50 kg·m²/s; and 45.0 N·m, 2.50 rad/s, 150 rpm, 1.80 rad/s², 0.350 kg·m², 12.0 J, 5.50 m/s. Add a check to `test-assist-mode.mjs` that no example or note value equals any key at 3 significant figures. The kit examples are shared, but only their hint text changes; no key changes. |
| N1 | nit | 2 | `assist-mode/logic/questions.js:387` (`p-tl-speed` hints) | Hint 2 gives the distance per crank turn. At 60 rpm that number equals the speed in m/s, so hint 2 gives the answer. | 36 of the 144 "Gear table" sheets use 60 rpm. For example, 32 × 14 at 60 rpm: hint 2 says "2.326 × 32 ÷ 14 = 5.32 m", and the answer is 5.32 m/s. | Move the computed distance into hint 3 and keep hint 2 as the method. |
| N2 | nit (spec) | 3 | spec A6 Lesson 1 step 5 and A7 `kc-sr-1` | The knowledge check repeats the worked example: 90 rpm → 9.42 rad/s. Already flagged in the implementation report. | The worked example (and the workbench example) work out 90 rpm = 9.42 rad/s. Then `kc-sr-1` asks "90 rpm in rad/s?" | Spec Addendum 1: change `kc-sr-1` to new numbers, e.g. 120 rpm → 12.6 rad/s, with traps 2.0 (`rev-for-rad`) and 754 (`forgot-60`). |
| N3 | nit (spec) | 3 | `assist-mode/logic/workbench.js:28`, from spec A6 Lesson 1 ("The legal 25 km/h (6.94 m/s, R1)") | The "rolling" workbench card, in its Advanced view, gives 25 km/h = 6.94 m/s. It sits just above `sr-cut-ms`, which asks exactly that. | A student opens Advanced and reads "the EU's 25 km/h is 6.94 m/s (R1)" before answering `sr-cut-ms`. | Make the card say "25 km/h ÷ 3.6" without the result. A6's explanation text could follow in Addendum 1. |
| N4 | nit | 4 | brief `curriculum/mtb-research/…-advantage.md:122` (F4); used in spec A4, A6 and A7 and in the lab (workbench, `sm-gyro` and `sm-heavy`, the claim cards) | The quote "various design variables … contribute to stability in complex interacting ways" is attributed to F4, but the brief's F4 row doesn't contain it. | The quote is real. The abstract of Kooijman et al., *Science* 332 (2011), PMID 21493856 (fetched for this review), reads "Our results show that various design variables, like the front mass location and the steer axis tilt, contribute to stability in complex interacting ways." So the lab is accurate, but its source trail skips the brief. | Add the sentence to the brief's F4 row (research errata, with your approval). The lab doesn't change. |
| N5 | nit | 8 | `assist-mode/components/loop.js:229` and `:233` | The race's final and reduced-motion frame is drawn at the slower rider's time, so both dots sit at the finish and the rival's "R" dot is hidden under "you". | Quarry Loop, best setup against Sol: the still frame shows one dot at the finish and the clock at 11:08. The race comparison only shows in the numbers below. | Draw the final frame at the faster rider's finish time, so the other dot sits where that rider was at that moment. |
| N6 | nit | spec vs build | `assist-mode/components/labs.js` (tip bench) | B3 lists `vec.js` for the tip bench. The build uses `rotation.js` and trigonometry only, and the implementation report doesn't list this. | — | Accept it as a deviation. Speed by Design's equivalent (its N4) was accepted. |
| N7 | nit | 8 | `content/classes/activities.mjs:1655` | The activity card says "3½ hours (5 lessons)". Spec A1 says about 3¾ hours (190 lesson minutes + 20 final + 10 Spec). | — | Use "3¾ hours (5 lessons)". |

## Spec vs build

| Spec section | Built | Deviation and status |
|---|---|---|
| A1 metadata | Lab id, story, characters and badges as specified | Time estimate (N7) |
| A2 objectives | Objectives shown per lesson; all 19 skills tracked | none |
| A4 context | All real-world statements match the spec and brief | F4's extra quote isn't in the brief (N4) |
| A5 model | `logic/model.js` on `rotation.js`; A10.2 reproduced | `tl-speed`'s prompt shows 3.544 m against the spec's 3.545 (implementation deviation 1). The key is the same, 4.73 m/s. **Acceptable.** |
| A6 lessons | All ten steps per lesson; simple and advanced explanations in the workbench toggle | N2 and N3 (spec origin). The Lesson 1 bench's "25 km/h line" toggle is built as "Show the speed gauge". Equivalent. |
| A7 bank | All 83 A7 items with the spec's skill, level, type, answer and trap codes (checked against the parsed tables); written and loop items in `WRITTEN` and `loopCells` | Knowledge-check hints were written by the build, since A7 gives none (implementation deviation 3). No hint gives the answer before the third. **Acceptable.** |
| A7 sheets | 45/140/144/112/35 sheets, in their spaces, with keys matching independent formulas | N1 |
| A7 final | 15 items × 4 rounds; values match the Rounds table; `f-tl-cog` has 4 options | none |
| A8 misconceptions | 59 codes in use, all named and grouped | none |
| A9 mastery | Pass at 12 of 15 on the first try; the Assist Spec from saved answers | none |
| B1 placement | Home `rotational-dynamics`; the five topic pages list it first; Gear Ratio Lab still listed | none (Gear Ratio Lab's `listed: false` waits for Gate C) |
| B2 reuse and kit | `rotation.js` (new) and `quantity.js` kinds, as approved. `ask.js` passes `kind`; `missions.js` gained the `requires` hook, with `park.js` | The `ask.js` and `requires` changes weren't named in the spec (implementation deviations 6 and 7) and need your kit sign-off. Kit examples: I1. |
| B3 interactives | Four benches and the Test Loop, with B3's controls and presets | N5, N6. No bench prints a computed result (check-site). |
| B4 progress | Kinds, skills, rewards rows, check-site entries and the knowledge-base row all present | none |
| B6 disclaimers | All eight word for word, placements enforced by check-site | none |
| B7 #12 brands | No maker named anywhere. Maker sources are cited without names or links (`MAKER_REFS`) | Required by the spec. **Acceptable.** |

## Evidence log

- **The spec's key script:**
  - Extracted from A10.1 and run with `node a10.mjs "$PWD"`.
  - Result: `Checks: 2685 passed, 0 failed.`
  - `diff` against the spec's printed A10.2 found no differences.
- **The independent review script** (`review.mjs`, scratchpad):
  - Last line: `Review checks: 5900 passed, 27 failed.`
  - **11 of the failures:** written and loop items, which sit in `WRITTEN` and `loopCells` rather than `QUESTIONS`. Confirmed present there.
  - **3 false positives:** "156.25" contains "6.25"; `sm-ke-rot`'s ω and its energy are both 16.7.
  - **13 real:** the `p-tl-speed` 60 rpm hints (N1).
  - **What it covers:**
    - Parses A7: 94 rows, compared on skill, level, type, printed answer and trap codes and values.
    - Runs `checkQuantity` and `checkNumber` on every item: the exact answer, its 3-figure form, a bare number (`no-unit`), every trap (the right code, outside the window) and a random wrong value.
    - Checks that each choice has one right option.
    - Recomputes 260 practice sheets and all 4 final rounds with its own formulas, and checks the sheets stay inside A7's spaces.
    - Compares the 6 loop setups' totals with A10.2.
- **Units (B7 #3):**
  - `ct-90` accepts 68 N·m, 68 N m and 68 Nm; "68 J" gives `wrong-unit` with "Torque is in N·m, not joules."
  - `sr-cut-rpm` accepts 179 rpm and 2.99 rev/s; "18.8 rad/s" gives `wrong-unit`.
  - `tl-speed` accepts 4.73 m/s, 17.0 km/h and 10.6 mph.
  - An energy answer typed in N·m is still accepted. "7.33 Hz" for rad/s gives `wrong-unit`.
- **Skills:**
  - `questionKinds()` has 114 kinds; `activities.mjs` `tracking.questions` has the same 114, with 0 mismatches.
  - All 19 course-map Unit 7 skills are used and listed.
- **Codes:** 59 trap codes in use; none missing from A8 and none ungrouped.
- **Answers shown before a try:** every always-visible text (kit examples, the units note, the workbench) was compared with every key at 3 figures. That comparison found I1 and N3.
- **Sources:**
  - **Quotes:** all 61 quoted strings in the lab were compared with the brief. Those not found are dialogue and claims, the O*NET careers (in the brief without the final period) and the F4 sentence (N4).
  - **Links:** `curl` on the 31 URLs in the spec and lab returned 200 for all, except:
    - the motor maker's page: 403, a bot block (not linked from the lab)
    - the two DOI links: 403, publisher bot blocks (the open PMC copy and the Cornell story load)
    - the Common Core page: 511, a bot challenge
  - **F4:** checked against the NCBI E-utilities abstract (PMID 21493856).
- **Suites:**
  - `node scripts/test-assist-mode.mjs`: `Assist Mode: 1920 passed, 0 failed.`
  - `node scripts/check-site.mjs`: `766/766 checks passed.`
  - `node scripts/test-rotation.mjs`: `rotation.js: 35 passed, 0 failed`
  - `node scripts/test-quantity.mjs`: `140/140 passed`
  - All offline suites: `suites run: 52, failed: 0` (run during the implementation wrap-up the same day, after the last code change).
- **Topic pages:** all five link `learning-lab/assist-mode/?from=…#spin|torque|loop|balance|inertia` under `<base href="../../../">`.
- **Screenshots looked at** (from the build's run, after its fixes): the race view, and the spin, crank, tip and spin-up benches.

## Not verified

- **No fresh browser walk-through in this review.** Starting a local web server was blocked by the session's permission check, so it wasn't run. Not re-checked in a browser:
  - wrong-then-right answers on screen
  - progress surviving a reload
  - the final at exactly 12 of 15
  - the report page
  - 390 px width
  - a keyboard-only pass

  The build's run (same day) covered the rest without errors, but not the reload or the keyboard pass. Run these once a local server is allowed.
- **Signed-in saving to Supabase:** not exercised; the live suites aren't run unprompted.
- **Real touch devices:** not tested.

## Changes made during review

None during the review itself. The approved fixes are recorded below.

## Fixes applied (approved 2026-12-12)

The owner approved every recommended fix in chat: "run all recommended fixes". The spec records the Part A changes as **Addendum 1** (`approved/physics/physics-u7-rotation-torque-and-mechanical-advantage.md`, frontmatter `addendum_1`).

| Finding | Change | Files |
|---|---|---|
| I1 | **Kit unit examples:** none equals an Assist Mode answer now. Torque 92.0 N·m, angular acceleration 1.80 rad/s², moment of inertia 0.350 kg·m², angular momentum 4.50 kg·m²/s, frequency 2.4 Hz. The old "1.5 Hz" sat under `sm-tuck`, whose answer is 1.50 rev/s; the guard test found it. **Assist Mode's own speed example** is 13.5 m/s; the kit's shared 7.5 m/s is a Gear table answer, and it stays unchanged for other labs. **The units note** reads "92.0 N·m, 4.20 rad/s, 150 rpm, 1.80 rad/s², 0.350 kg·m², 9.50 J or 13.5 m/s". **New tests** type every example and note value into all 600+ quantity keys (lessons, every practice sheet, every final round); none is accepted. | `lesson-kit/quantity.js`, `assist-mode/logic/questions.js`, `assist-mode/assist-mode.js`, `scripts/test-assist-mode.mjs` |
| N1 | `p-tl-speed`: hint 2 is the method; the distance per turn moved to hint 3. | `assist-mode/logic/questions.js` |
| N2 | `kc-sr-1`: 120 rpm → 12.6 rad/s (traps 2.0 `rev-for-rad`, 754 `forgot-60`), in the lab, spec A7, A10.1 and A10.2, and the test's copy of A10.1. | `assist-mode/logic/questions.js`, the spec, `scripts/test-assist-mode.mjs` |
| N3 | The "rolling" workbench card gives the method, not 6.94 m/s. Spec A6 is reworded to match. | `assist-mode/logic/workbench.js`, the spec |
| N4 | The brief's F4 row records the abstract's sentence, marked as an erratum. | `curriculum/mtb-research/physics-u7-rotation-torque-and-mechanical-advantage.md` |
| N5 | The race and its still frame end when the first rider crosses, so both dots show. | `assist-mode/components/loop.js` |
| N6 | Accepted as a deviation (Addendum 1). | the spec |
| N7 | "3¾ hours (5 lessons)"; pages and catalog rebuilt. | `content/classes/activities.mjs`, generated `classes/`, `supabase/curriculum.sql`, `supabase/catalog.sql` |

**Checks after the fixes:**
- **Spec key script** (A10.1, re-extracted): `Checks: 2685 passed, 0 failed`; the output matches the updated A10.2 exactly.
- `node scripts/test-assist-mode.mjs`: `Assist Mode: 1922 passed, 0 failed.` (two new I1 guards)
- `node scripts/check-site.mjs`: `766/766 checks passed.`
- **All offline suites:** `suites run: 52, failed: 0`. This covers `test-quantity` and `test-speed-by-design`, which share the kit examples.
- **The review script:** `5913 passed, 14 failed`. All 14 are the known non-defects: 11 written and loop items checked elsewhere, and 3 digit-substring false positives. The 13 `p-tl-speed` hint failures are gone.
- `node scripts/build-knowledge-base.mjs`: rebuilt.

**Still not verified:**
- **Browser:** the browser walk-through and the keyboard-only pass still need a local web server, which this session's permission check blocks. The changed screens (the race's final frame, the hint text, the units note) were therefore checked by tests only, not looked at in a browser.

**Verdict after fixes:** every finding is resolved or accepted, and on the evidence above, categories 1–8 all meet the rubric. The browser and keyboard checks above remain open. **Gate C is the owner's call.**


## Gate C (signed off 2026-12-12)

The owner signed off in chat: "ran the sql's. I sign off on gate c for assist mode". The SQL re-runs (`supabase/curriculum.sql`, `catalog.sql`, `rewards.sql`) are done. The sign-off covers:
- **The lab:** with the review fixes and Spec Addendum 1.
- **The kit changes:**
  - `lesson-kit/rotation.js` (new)
  - `quantity.js`: the torque, angular-acceleration, moment-of-inertia and angular-momentum kinds, mph, and the new unit examples
  - `ask.js` passing `kind`
  - the `missions.js` `requires` hook, honoured by `dream-line-project/components/park.js`

**After Gate C** (spec B1; Gate B decision 2):
- **Gear Ratio Lab is `listed: false`** in `content/classes/activities.mjs`. Its page stays live and tracked, and it's no longer listed on Physics → Rotational Dynamics.
- **Checks:** `check-site.mjs` and `test-assist-mode.mjs` now check this state (766/766 and 1922/0).
- **No SQL change:** `curriculum.sql` includes every tracked activity whether listed or not, and the catalog doesn't read `listed`, so no SQL re-run is needed for this change.

The browser walk-through and keyboard-only pass were not re-run after the fixes, because the local server start was blocked by the session's permission check. The owner signed off with that noted.
