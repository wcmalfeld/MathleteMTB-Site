---
slug: physics-u2-kinematics
stage: review
verdict: needs-revision
previous: lesson-specifications/reports/physics-u2-kinematics-implementation.md
reviewed_on: 2026-12-08
---

# Review: Frame by Frame

**Spec:** `lesson-specifications/approved/physics/physics-u2-kinematics.md` · **Lab:** `learning-lab/frame-by-frame/` · **Rubric:** `curriculum/review-rubric.md`

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | NEEDS REVISION | Every A10 value recomputes (spec key script 435/0; lab vs independent keys 294/294). But the display formatter rounds 4-significant-figure *givens* to 3 s.f., so some shown arithmetic is wrong: "2 × 1.23 ÷ 0.25" is 9.84, not the 9.8 the lab presents (F1). |
| 2 | Answer keys and checking | PASS | Every quantity item accepts its own answer in SI and in converted units (27 km/h = 7.5 m/s), rejects a bare number without counting it, and counts a wrong-kind unit. Every trap code fires with its A8 text. Every choice item has exactly one right option. No hint gives the answer away. |
| 3 | Instructional quality | PASS | All five lessons follow the framework: hook, objectives, workbench, predict, worked example, tool, guided practice with three hints, knowledge check, independent practice and a written answer. Every A7 id is present with the spec's level, skill and traps. Two small order nits (N2, N3). |
| 4 | Sport authenticity and honesty | PASS | 11 quoted source phrases found on their live pages (Tracker ×3, NIST, IMBA Canada ×3, Crankworx, O*NET ×3). Disclaimers 1–4 appear word for word where the spec puts them (check-site and e2e). No riding, setup or building advice. Copperline Bike Park and Avery Lund are labelled fictional. One wording nit (N5). |
| 5 | Curriculum alignment | PASS | All 22 Unit 2 skills are tracked, matching the course map. All five topic pages link to the right lesson routes. The final has 3 items per lesson. |
| 6 | Functionality | NEEDS REVISION | Tests: 169 + 54 + 17 + 36, check-site 678/678, 44 offline suites, e2e 50/50 with no console errors. But the braking bench's deceleration slider can't hold Clip 01's 3.75 m/s²: it shows "4 m/s²" while the bench calculates with 3.75 (F2). |
| 7 | Accessibility | PASS | Every tool control is reachable and works by keyboard. Every control and drawing has a name, and every control shows a focus ring. Each tool has a live region, and the graphs and drops have tables. Nothing animates under reduced motion. At 390 px no page scrolls sideways, and every control is at least 44 px. |
| 8 | Student experience | PASS | One clip carries the whole unit and the tone is encouraging. The final certifies at 12/15 and offers a new round below that. The Run Report prints on one page even with long answers. The carried items are minor (Run Report graphs small on screen). |

**Overall verdict: NEEDS REVISION.** No category fails; two need revision (rubric rule).

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| F1 | important | 1 Math | `logic/model.js:114` (`N`), used for givens throughout `logic/questions.js` and `components/labs.js` (`S`) | The display formatter shows any value that isn't exact to 2 dp at 3 s.f. That suits computed results, but it also rounds *given* inputs that have 4 significant figures, so the shown givens differ from the model and the worked arithmetic doesn't add up. | **c-glove-g** and the glove worked example say the glove fell "1.23 m", and the solution reads 2 × 1.23 ÷ 0.25 = 9.8; the true figure is 9.84 (spec A5/A6: "2(1.225) ÷ 0.25 = 9.8"). The Drop tool's button reads "The glove (1.23 m)". **p-peak**'s hint says "14.1 ÷ 19.6" (= 0.719), but the answer is 0.717. **v-land** shows √(42.2 + 14.1). Practice and final givens shown rounded include 1.225 → 1.23, 1.764 → 1.76, 3.136 → 3.14, 2.401 → 2.40, 3.969 → 3.97 and 7.056 → 7.06, in p-c-fall, p-p-drop, f-c-fall and f-p-drop (rounds 1–4), and in their brief and sheet text. Answers are still marked right, because the 1% window covers the gap, but a student who checks the shown arithmetic finds it wrong. | Add a `given` formatter for inputs (exact up to 4 dp, trailing zeros trimmed: 1.225, 1.764, 14.0625) and use it wherever a value is a given or a worked intermediate. Keep `N` for results. Add a test that each practice and final prompt's givens round-trip to the model's values. |
| F2 | important | 6 Functionality (also 1) | `components/labs.js:258` (`brakingBench`, deceleration `sliderBox` step 0.5); spec B table line 1153 | The deceleration slider steps by 0.5, so the browser snaps Clip 01's 3.75 to 4. The slider label shows "4 m/s²" while the readout and bars use 3.75. A typed value is snapped to the 0.5 grid too, so a student can't type 3.75 back in: only the preset can set it. The spec's B table asks for both "step 0.5" and the preset (7.5, 3.75), which contradict each other, and the build copied that. | Opening the bench in its starting state: the slider reads **"Deceleration 4 m/s²"**, and the box beside it reads **3.75**. The working shows **"7.5² ÷ (2 × 3.75) = 7.5 m"** (browser probe). Typing 3.7 gives 3.5, never 3.75. | Use step 0.25 for the deceleration (3.75 is then on the grid; 1–6 is 21 stops). This is a deviation from the B table and needs the owner's approval. Add a check-site or unit check that every preset lies on its slider's grid (Jump Lab already has one). |
| N1 | nit | 8 Experience | `N` in `logic/model.js:114` | Trailing zeros are dropped, where the spec writes measured values as "3.0 m" and "0.40 s". The lab shows "3 m" and "0.4 s". | The timing gates read "3 m apart … 0.4 s". | Optional: once F1's `given` formatter exists, let it keep the spec's stated precision. |
| N2 | nit | 3 Instructional | `frame-by-frame.js:111` (Lesson 3) | The spec's order is predict (A6 step 4), then worked examples, then the tools. The build opens Lesson 3 with the equation picker and c-choose, c-dropin-v and c-dropin-x before the braking prediction. These are equation-choice items, so the prediction still comes before the stop is shown, but the lesson doesn't open on it. | Lesson 3's first activity is the Equation picker. | Optional: move the predict card ahead of the equation picker, or leave it as is (it is sound teaching either way). |
| N3 | nit | 2 Answer keys | `logic/questions.js` (`p-indep`) | One distractor ("the camera is panning") has no misconception text of its own, so it gives the generic wrong-answer message. | Choosing it shows the kit's generic wrong-answer message, with no named reason. | Optional: add a one-line reason, such as "The pan doesn't change the motion; the frames are side on." |
| N4 | nit | 2 Answer keys | `logic/questions.js:326` (`v-scalar`) | `vector-for-scalar` is named when two of the three vectors are ticked (through setTraps). Ticking only one gives the kit's generic "more answers belong". | Ticking only "velocity" gives "Everything you ticked is right, but more answers belong." | Optional: add the three one-tick sets to setTraps. |
| N5 | nit | 4 Authenticity | `JUMP_FACT` (Lesson 5); spec A5 line 189 | "Several times that length, which is why it's called intermediate" goes beyond brief F5. F5 gives 4–7 ft from lip to landing for *beginner* jumps and says lengths "increase with difficulty", but gives no number for intermediate jumps. The spec approved the wording, so this is consistent with the spec, but it reads as a sourced fact. | — | Optional: say "longer than that, as jumps get harder (F5)", or label the intermediate length as the lab's assumption. |

**Carried from the implementation report (owner decisions, not new findings):**
- The whiteboard and scratch buttons print over the Run Report disclaimers (a site-wide print rule).
- The Run Report graphs are small on screen; print is fine.
- Jump Lab's feet-mode worked solutions have 5 intermediate lines one digit off at 32.2 ft/s².
- p-v-sum's 24 rows hold 20 distinct sheets, so a few practice draws repeat.

## Spec vs build

- **A2 objectives / course map:** all 22 skills, each practised and tracked in `activities.mjs` (verified against `curriculum/course-map/physics.md`). Matches.
- **A4/A5 context and model:** Copperline Bike Park, Avery Lund (they/them) and Clip 01 at 240 fps match. The model's numbers match A10: 7.5 m/s, 0.4 s gates, 22.5 m to the lip, (6.495, 3.75), 0.765 s, 0.717 m, 4.97 m, touchdown (6.10, −0.80), the 7.5 m stop and the 1.225 m glove. The deviation is *display only* (F1).
- **A6 lessons:** five lessons, in the framework order. Lesson 3's opening order differs slightly (N2). The objectives, hooks, worked examples and written answers are as specified.
- **A7 bank:** every id is present, with matching levels, skills, types and trap codes (scripted comparison). Hints are three per item.
- **A8 misconceptions:** every code used has its fix text word for word, including the 26 added during implementation.
- **A9 assessment:** Ride-Data Analyst, 15 items (3 per lesson), four rounds with the spec's numbers, pass at 12/15 first try (e2e: 11/15 doesn't certify, 12/15 does). The Run Report is built from saved work only.
- **A10 keys:** 435/0 with the spec's own script; the lab's computed answers match the independent keys 294/294.
- **B1 placement:** five topic pages; listed first on Projectile Motion through `leadsOn`, with Jump Lab second. Matches.
- **B2 kit reuse / new engines:** quantity.js, vec.js and kinematics.js are in the kit, name no lab, and are pure (tests).
- **B3 tools:**
  - The scrubber, graph bench, drop, equation picker, vector board, air frames and Jump Lab card match.
  - The braking bench matches its B table row *as written*, but that row contradicts itself (F2).
- **B4 progress/XP:** the rewards.sql activity row and `frame-by-frame.final` row with 15 ids. Question ids lowercase.
- **B5 visuals:** the opening drawing, the strobe and the bars, each with a text alternative.
- **B6 disclaimers:** 1–4 word for word in the specified places (check-site).
- **B7 acceptance criteria:** met, apart from F1 (shown arithmetic) and F2 (slider value).
- **B8 non-goals:** no video upload, no air resistance, no riding advice. Respected.
- **Jump Lab g = 9.8:** done, as approved at Gate A (check-site).

## Evidence log

```
node scripts/test-frame-by-frame.mjs   → 169/169 passed
node scripts/test-quantity.mjs         → 54/54 passed
node scripts/test-vec.mjs              → 17/17 passed
node scripts/test-kinematics.mjs       → 36/36 passed
node scripts/check-site.mjs            → 678/678 checks passed.
offline suites (live-Supabase suites skipped) → suites pass=44 fail=0
browser run-through (headless Chrome, scratchpad fbf-e2e.mjs) → 50/50 browser checks passed. console errors: []
```

- **Recomputation:** the spec's A10 key script gave 435 checks, 0 failed. An independent key script (scratchpad `rv-fbf/keys-vs-lab.mjs`) matched the lab's computed answers 294/294. The A7 comparison (`rv-fbf/a7.mjs`) found every id, level, skill and trap code. The checker probes (`rv-fbf/check.mjs`) covered right, converted, bare-number, wrong-unit, trap and random-wrong inputs for every quantity item, and found no hint leaks.
- **Skills:** 22 tracked: phys1.kinematics.{distance-displacement, average-velocity, instantaneous-velocity, acceleration, reference-frames}, motion-graphs.{read-xt, read-vt, area-displacement, sketch-graphs}, accelerated-motion.{kinematic-equations, stopping-distance, free-fall, multi-stage}, vectors.{scalars-vectors, components, add-vectors, resultant}, projectile-motion.{components, independence, flight, predict-landing, launch-variables}.
- **Topic pages:** `classes/physics/{kinematics, motion-graphs, accelerated-motion, vectors, projectile-motion}/index.html` each link to frame-by-frame (5 references each).
- **Keyboard probe** (scratchpad `fbf-kbd.mjs`, with reduced motion emulated): every tool's controls are named (unnamed = 0), have a focus ring (focusNoRing = 0) and have a live region. The drawings are all named. Controls with no visible change were only already-selected segments, Back at frame 0, or a slider at its end. Reduced motion: 0 elements animating on every lesson. Console errors: none.
- **Braking bench probe** (`fbf-box2.mjs`): initial `{"boxes":["7.5","3.75"],"ranges":["7.5","4"],"outs":["7.5 m/s","4 m/s²"],"calc":"7.5² ÷ (2 × 3.75) = 7.5 m"}`. After typing 10 + Enter: `"10² ÷ (2 × 3.75) = 13.3 m"` (the boxes work by keyboard).
- **Sources fetched 2026-12-08** (HTTP 200, phrase found):
  - Tracker: "a free video analysis and modeling tool built on the Open Source Physics (OSP) Java framework", "designed to be used in physics education", and "manual and automated object tracking with position, velocity and acceleration overlays and data"
  - NIST: "9.806 65"
  - IMBA Canada: "4-7 feet from the lip to the landing", "2-3 feet", and "Jump length must be paired with jump height and takeoff angle so riders will hit the landing"
  - Crankworx: "athletes ride a course built with jumps, drops, and wooden features"
  - O*NET 27-4031.00, 19-2012.00 and 17-2141.00: their task phrases
  - OpenStax College Physics 2e, chapters 2 and 3: 200
  - AP Physics 1 course page and the Apple iPhone 16 specs page: 200
- **Screenshots looked at:** `fbf-brakes.png` (Lesson 3 at 1280 px), `fbf-air-390.png` (Lesson 5 at 390 px). Plus, from the implementation run: the opening, frames, graphs, vectors, air, final, report and Run Report (screen and PDFs).

## Not verified

- **Red Bull Rampage page:** 403 to automated fetches. The quote ("pits the world's best freeride mountain bikers against Utah's brutal desert cliffs") was not re-confirmed in this review; it was confirmed at research.
- **Common Core standards pages** (HSA-CED, HSF-IF, HSG-SRT, HSN-VM): 511, a bot wall, so not re-opened. The AP Physics 1 page resolved.
- **Assistive technology:** no real screen reader (VoiceOver/NVDA) and no touch device. The checks were automated name, role and focus checks only.
- **Other browsers:** Chrome only, not Safari or Firefox.
- **Live saving to Supabase** (progress, the final, rewards): the live suites weren't run, per the working rules. The SQL re-runs (curriculum, catalog, rewards) are still pending with the owner.

## Changes made during review

None during the review itself.

**Fixes applied afterwards (2026-12-08):** the owner sent the findings back with `/implement-mathlete-lesson physics-u2-kinematics`. F1 and F2 are fixed; nits N1–N5 are not (optional). Details are in the implementation report, §8.
- **F1:** `N` (`logic/model.js`) shows values exact to 4 dp in full. The glove now reads "1.225 m" and "2 × 1.225", and p-peak's hint reads "14.0625 ÷ 19.6". The practice and final drop heights show in full (1.764, 3.136, …). No answer changed.
- **F2:** the deceleration slider steps by 0.25, so the bench opens at "3.75 m/s²", matching its working.
- **Re-run:** test-frame-by-frame 173/173 (4 new checks for F1 and F2); check-site 678/678; 44/44 offline suites; browser run-through 50/50, no console errors.

With F1 and F2 fixed, categories 1 and 6 meet PASS, by the same evidence as above. The verdict at the top records the review as it was run; Gate C is the owner's.

## Gate C

**Signed off 2026-12-08** by the owner, in chat: "i sign off on frame by frame". That covers what was put to the owner for this gate:
- Frame by Frame itself, with the fixes above (F1, F2)
- F2's departure from the spec's B table: the deceleration slider steps by 0.25, not 0.5
- the kit changes from the build: `lesson-kit/quantity.js`, `vec.js` and `kinematics.js`, the `quantity` type in `ask.js`, and the opt-in `leadsOn` in `content/classes/model.mjs`
- Jump Lab at g = 9.8 (approved at Gate A)

Left open, outside this sign-off:
- N1–N5: optional nits, not applied (N5's wording is a spec item, for `author-mathlete-lesson` if wanted)
- carried from the implementation report:
  - Jump Lab's feet-mode worked-solution digits (5 lines one digit off at 32.2)
  - the site-wide whiteboard print rule
  - the p-v-sum practice repeats
- the SQL re-runs: `supabase/curriculum.sql`, `supabase/catalog.sql` and `supabase/rewards.sql`
- the commit
