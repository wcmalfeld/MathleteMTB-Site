---
slug: physics-u6-circular-motion-and-gravitation
stage: review
verdict: needs-revision
previous: lesson-specifications/reports/physics-u6-circular-motion-and-gravitation-implementation.md
reviewed_on: 2026-12-12
---

# Review: Speed by Design

**Spec:** `lesson-specifications/approved/physics/physics-u6-circular-motion-and-gravitation.md` · **Lab:** `learning-lab/speed-by-design/` · **Rubric:** `curriculum/review-rubric.md`

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | An independent script with its own formulas (not `circular.js`, the spec's script or the lab's tests) recomputed all 36 A5 values, every lesson key, all 621 practice sheets and all four final rounds: 1806 checks, 0 failed. The spec's own key script: 768/0. Four printed values differ from the exact ones in the last figure, all inside the ±1% window (N1). |
| 2 | Answer keys and checking | PASS | Every quantity item accepts its key with a unit and its equivalent forms (km/h, kN, degrees, rpm, rev/s). With no unit, the checker asks for the unit. A wrong-kind unit gives `wrong-unit`. Every trap returns its own code and sits outside the window, and a random wrong value is wrong. Every choice item has exactly one right option. B7.3 passes, and rpm is rejected for ω. In the browser, the solution is held back until the second try and hints come one at a time. |
| 3 | Instructional quality | PASS | All five lessons have the full framework sequence, and difficulty runs Foundation → Application → Challenge. Wrong answers get named feedback (25/25 walk-through). The final covers every topic and 15 of 16 skills, with the pass mark (12 of 15) stated. |
| 4 | Sport authenticity and honesty | NEEDS REVISION | Every quotation was checked against the live sources: CA State Parks (PDF text), USFS pages 6 and 12, the IMBA Canada pages, NASA and NIST. All are accurate except one: `ft-design` puts "reduce the speed of cyclists" in quotation marks, but the handbook says "reducing the speed of cyclists" (F1). The five disclaimers are visible where B6 requires. There is no riding or building advice. |
| 5 | Curriculum alignment | PASS | The 16 skills tracked are exactly the course map's Unit 6 skills. All 102 question kinds are mapped in `activities.mjs`. The five topic pages open the right routes. Standards: the AP and NGSS links return 200; the CCSS links couldn't be checked here (see Not verified). |
| 6 | Functionality | PASS | The lab's tests (44/44), check-site (747/747) and all 50 offline suites pass. In the browser: progress survives a reload, the final fails at 11/15 and certifies at 12/15, and the Line Review and report render. There's no junk text and there are no console errors. |
| 7 | Accessibility | PASS | Keyboard only, a typed answer and a choice can each be submitted. Benches have 3 px focus outlines, and the world switch works with the arrow keys. Feedback is `role="status"`. At 390 px there's no sideways scroll, every control is labelled, targets are at least 44 px and every drawing has a label and a text description. Under reduced motion the turn bench is still and has no pause button. |
| 8 | Student experience | PASS | One trail and one question carry all five lessons into the Line Review. The tone is encouraging ("Have another go, or take a hint."). The drawings were checked in screenshots (arrows to scale; crest 0.73×, dip 1.41×). The Line Review prints on one Letter page. |

**Overall verdict:** NEEDS REVISION, because category 4 needs revision. The fix is one wording change. It's in the spec's A7 as well as the lab, so it needs your approval as a spec addendum.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| I1 | important | 4 | `logic/questions.js:266` (`ft-design`); spec A7 row `ft-design` | The quotation marks claim exact wording, but the source says something slightly different. | The student reads: Why does a tight radius help "reduce the speed of cyclists" (F1)? The handbook (checked in the PDF text) says: "an important element in mountain bike trail design is reducing the speed of cyclists." | Change the prompt to: Why does a tight radius help with "reducing the speed of cyclists" (F1)? Record it as Spec Addendum 1 (A7 `ft-design`). |
| N1 | nit | 1 | spec A5/A7/A10.2; lab keys | Four values the spec prints differ from the lab's exact keys in the last figure. All four are inside the ±1% window, so a student typing the spec's number is marked right. | `bk-slow-f`: spec 294 N, exact 293.48 N (the lab shows 293 N). `uc-half`: spec 2.51 s, lab 2.52 s (5.03 ÷ 2 rounded). `f-ft-lean` round A: spec 22.4°, exact 22.45°. `f-bk-design` round D: spec 5.37, exact 5.365. | No build change. Note them as spec errata in the addendum. |
| N2 | nit | 2 | `logic/questions.js` (`Q()` → `quantityText`) | Solutions show some newton answers in a way that doesn't match the spec's or the other items' style. | `bk-normal`'s solution says "≈ 1020 N" where the spec has 1017 N (1017 is marked right). `f-cr-dip` rounds B and C show "1084.5 N" and "1047.5 N"; the spec has 1085 and 1048. | Round force solutions of 1000 N and up to the whole newton in the lab's own `Q()`, not in the kit. |
| N3 | nit | 3 | `components/labs.js` profile bench | A6 Lesson 4 says "a dot rolls the profile"; the bench draws a still dot at the crest's top and the dip's bottom. Everything else B3 asks for is there: both radius sliders, the speed slider, three presets, the bars and the "wheels light" path. | — | Accept as built (B3's table doesn't require motion), or add a rolling dot that respects reduced motion. |
| N4 | nit | — | B2 | `vec.js` is listed in B2 but not used. The force components come from `circular.js`. | — | Accept (the result is the same) or record it as an approved deviation. |
| N5 | nit | 8 | bank cross-section | The bank slider steps in whole degrees, so the switchberm preset is 5°. The preset's label says "to the nearest degree", and the typed box takes any value. | — | Accept. |
| N6 | pre-existing | 6 | site-wide dock | The Whiteboard/Scratch dock prints on the Line Review, as it does on other labs. | — | The site-wide whiteboard print-rule decision (open since Runoff). |

## Spec vs build

- **B1 placement:**
  - Id, route, root class `.sbd`, home topic and public live lab: as specified.
  - The five topic pages link `#circle`, `#grip`, `#berm`, `#crest` and `#mars`, with Speed by Design first.
  - Berm Lab stays listed on the three pages it was on before (`git show HEAD` confirms it was never on vertical-circles or gravitation).
  - The Unit 6 course card links Speed by Design. Ski pages list it under "Also in Mountain Biking".
- **B2 reuse:**
  - The mission shell, `ask.js` types, `controls.js` and `dom.js` are used. `quantity.js` has the two new kinds, and rpm is rejected for angular velocity as B2 requires.
  - `circular.js` is pure and names no lab. `vec.js` isn't used (N4).
- **B3 interactives:**
  - All five benches have the specified controls and presets.
  - The grip bench has the mass slider. The bank bench has the Berm Lab card with "radius 3.4 m, bank 35°". The planet switch redraws the grip bars and the crest/dip with the world's g, plus a 1/d² drawing.
  - The profile dot doesn't roll (N3).
  - The numbers shown in each bench are given values and settings only.
  - *Observation, not a finding:* a student can find the design speed or the grip limit by searching speeds in a bench's typed box until "none needed" shows or the bars meet. This is the discovery B3 describes.
- **B4:** the kinds, skills, activity entry, rewards rows, check-site entries, knowledge base and used-concepts row are present. The report groups slips as specified.
- **B5:** the art is original line drawings. Directions are words, not colour alone. Every quantity box shows "Type the number and its unit: <kind>, e.g. …".
- **B6:** all five disclaimers are word for word and visible where required. The browser checked:
  - the opening: ride and fiction
  - Lessons 1–4: ride and guidance, plus the model note on 2–4
  - Lesson 5: ride and planet
  - the unlocked final: ride
  - the Line Review: all five
- **B7:** criteria 1–13 are met, apart from the nits above.
- **A6:** each lesson has the full sequence, and the worked examples sit behind the predict lock-in, as in the reference labs. Careers appear on Lesson 5's completion and in the Line Review.
- **A9 and the Line Review:** blocks and order as specified. It prints on one Letter page with five long answers.

## Evidence log

- **Independent math and checker script** (`scratchpad/rv6/rv-math.mjs`, own formulas): `1806 passed, 0 failed`. A5 table: every value within 0.34% of the spec's printed value. Notes printed: `final 1 f-ft-lean: exact 22.454 prints as 22.5; spec has 22.4` and `final 4 f-bk-design: exact 5.3648 prints as 5.36; spec has 5.37`.
- **Spec key script (A10.1, extracted unchanged):** `Checks: 768 passed, 0 failed.`
- **Text scan of every generated string** (lessons, all practice sheets, all final rounds): `5978 strings scanned; 0 flags` (articles, NaN/undefined, double spaces, −0).
- **Lab tests:** `node scripts/test-speed-by-design.mjs` → `44/44 checks passed.`
- **Site checks:** `node scripts/check-site.mjs` → `747/747 checks passed.` (with the existing NOTE about Frame the Line's photo credits).
- **Offline suites:** `offline suites: 50 run, 0 failed`.
- **Alignment:** the 16 skills mapped are exactly the course map's Unit 6 skills: angular-velocity, banking, centripetal-acceleration, centripetal-force, compression-normal, crest-normal, design-speed, inverse-square, law-of-gravitation, lean-angle, leave-ground, max-speed, off-design, period-frequency, speed-and-radius, surface-gravity. `kinds 102 map 102 missing []`.
- **Browser, student walk-through** (`rv6-e2e.mjs`, review server): `25/25`.
  - named feedback on wrong answers in every lesson; badges at 18/17/17/15/15 cards
  - careers on Lesson 5's completion
  - reload keeps 5/5
  - the unlocked final shows the ride note
  - round 1 with 4 wrong is 11/15, not passed; round 2 with 3 wrong is certified at 12/15
  - the Line Review is certified with no unanswered cells; the report renders
  - no junk text; no errors
- **Browser, review checks** (`rv6-browser.mjs`): `20/21`. The one failure was the final page while locked, which correctly shows no questions. The ride note on the unlocked final was then confirmed in the walk-through. The other results:
  - every disclaimer in place
  - unit hints on every quantity box (13/11/12/11/9)
  - no unit → "Add the unit (for example m/s²)."
  - first wrong try → "Square the speed. Have another go, or take a hint."
  - one hint per click; "Show the solution" after the second try
  - keyboard submit of `uc-omega` and `kc-uc-4` → "Right, first try."
  - a 3 px focus outline
- **Sources** (opened 2026-12-12):
  - The CA State Parks PDF text was extracted locally with PDFKit; it's identical to the research copy. All six quotes are exact; F1 is "reducing the speed of cyclists" (I1).
  - USFS pages 12 and 6: exact. On page 6 the source puts double quotes around "rolled", and it writes 4 ½ as a single character.
  - IMBA switchberm, Downhill Trails and Twists and Turns: exact. The lab cuts the downhill-trails sentence with an ellipsis ("… work well to slow riders smoothly"); the full sentence continues "and in a fun manner".
  - NASA Earth, Mars and Moon fact sheets and NIST G (2022 CODATA) match F14–F17.
- **Screenshots looked at:**
  - the five benches, the Berm Lab card, and the planet switch on Mars and the Moon
  - Lesson 1, the final and the Line Review at 390 px
  - the Line Review print PDF (1 page)

## Not verified

- **CCSS links** (`thecorestandards.org/Math/Content/HSA/CED/`, `HSG-SRT`): the server answers automated requests with 511. They were read on 2026-12-08 during authoring and haven't been re-opened in a browser.
- **Live Supabase saving and rewards** (XP, the `speed-by-design.final` row in a live database): the live suites weren't run, as the project rules say, and the SQL isn't applied yet.
- **Real devices and screen readers:** checked in headless Chrome only.
- **Pacing against the stated minutes (35–40 per lesson):** judged from card counts, not timed with a student.

## Changes made during review

None during the review itself. The approved fixes are listed below.

## Fixes applied (approved 2026-12-12)

The owner, in chat: "approve the fixes and accept the deviations".

| Finding | Change | Files |
|---|---|---|
| I1 | The `ft-design` prompt now quotes F1 word for word: Why does a tight radius help with "reducing the speed of cyclists" (F1)? | `learning-lab/speed-by-design/logic/questions.js`; spec A7 row (Addendum 1) |
| N1 | Recorded as errata in Spec Addendum 1: 294 → 293 N, 2.51 → 2.52 s, 22.4° → 22.5°, 5.37 → 5.36 m/s. No build change. | spec (Addendum 1) |
| N2 | The lab's `Q()` shows forces of 1000 N and more to the whole newton. `bk-normal` now reads "≈ 1017 N"; `f-cr-dip` rounds B and C read "1085 N" and "1048 N". The kit is unchanged. | `learning-lab/speed-by-design/logic/model.js` |
| N3, N4, N5 | Accepted as built and recorded in Spec Addendum 1's deviations table. | spec (Addendum 1) |
| N6 | Pre-existing and site-wide: left to the whiteboard print-rule decision. | — |

**Checks re-run after the fixes:**
- `node scripts/test-speed-by-design.mjs` → `44/44 checks passed.`
- `node scripts/test-circular.mjs` → `25/25 passed`; `node scripts/test-quantity.mjs` → `118/118 passed`
- `node scripts/check-site.mjs` → `747/747 checks passed.`
- The spec's key script, re-extracted after the addendum → `Checks: 768 passed, 0 failed.`
- The independent review script → `1806 passed, 0 failed`; the text scan → `5978 strings scanned; 0 flags`
- Offline suites → `offline suites: 50 run, 0 failed`
- `node scripts/build-knowledge-base.mjs` → `knowledge base: 5 course maps, 38 activities in the library, 245 references indexed`
- Browser walk-through (`rv6-e2e.mjs`) → `25/25`

With I1 fixed, category 4 meets every criterion, and every finding is fixed or accepted. **Gate C (your sign-off) is still open.**

## Gate C

**Signed off 2026-12-12** by the owner, in chat: "sign off Gate C for Speed by Design". That covers:
- Speed by Design itself, with the approved fixes above (I1, N1, N2), recorded in the spec as Addendum 1
- the three deviations, accepted 2026-12-12 and recorded in Addendum 1: the still profile dot, no `vec.js`, and the whole-degree bank slider
- the kit changes: the frequency and angular-velocity kinds in `quantity.js`, and the new `lesson-kit/circular.js`

Left open, outside this sign-off:
- N6: the site-wide Whiteboard dock printing on the Line Review (the whiteboard print-rule decision)
- not verified: the Common Core pages (they block automated requests), a real screen reader and phone, signed-in progress, physical printing
- the SQL re-runs: `supabase/curriculum.sql`, `supabase/catalog.sql` and `supabase/rewards.sql`
- the commit
