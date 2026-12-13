---
slug: physics-u2-kinematics-addendum-1
stage: review
verdict: needs-revision
previous: lesson-specifications/reports/physics-u2-kinematics-addendum-1-implementation.md
reviewed_on: 2026-12-13
---

# Review: Frame by Frame, Spec addendum 1 (Explore, Apply, Engineer)

**Spec:** `lesson-specifications/approved/physics/physics-u2-kinematics-addendum-1.md` · **Lab:** `learning-lab/frame-by-frame/` · **Rubric:** `curriculum/review-rubric.md`

**Independence.** The same assistant wrote this addendum, built it and is now reviewing it. To make up for that, the review:
- **parses the spec's A7 tables directly** and compares every row with the built question: skill, level, answer, every trap value and code, trap feedback, and the wording of prompts, hints and solutions. It then runs the kit's own checker on each field (`a7-compare.mjs`, 571 checks).
- **compares A6's "In plain words" and "Go deeper" bullets** with the lab's text by script.
- **adds browser probes the build's run didn't cover:**
  - hints one at a time, and the solution only after two tries
  - other units and the sign trap
  - the level and answers surviving a reload
  - keyboard use of the level switch and the bench
  - the core path at Engineer level with no bench work: badges, the final at 12 of 15
  - the tutor panel and the report page
  - the Run Report printed to PDF, with and without Clip 03
  - a NaN/undefined scan of every page at every level with every panel open
  - 390 px and reduced motion

The owner may want a second pair of eyes on the student-facing wording.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | Every A7 answer matches the spec's value within its rounding (33 rows, 37 fields). `test-frame-by-frame.mjs` recomputes every A10 value with plain formulas (190/190). The scratch key script gives 153/153. The ratios in the solutions check out: ×8 spread, ±1.7% in g, 3.4× stop, 1.35 m and 1.17 m below the lip, 8.25 m/s along the slope. |
| 2 | Answer keys and checking | PASS | Every field accepts its own answer and its 3 s.f. form. Lengths, speeds and times are also accepted in cm, km/h and ms. Every field rejects a random wrong value, a missing unit and the wrong kind of unit. Every A7 trap is present with its code, and returns that code through the kit's checker. No trap is inside its answer's window. Both choice items have exactly one right option, with each distractor carrying its A7 code. No hint 1 or 2 contains the answer. |
| 3 | Instructional quality | PASS | "In plain words" sits right after the objectives and "Go deeper" right after the worked example, with A6's text (script: every bullet matches). Each bench comes before the badge, titled "Engineer bench (optional)". Hints show one at a time, and the solution is offered only after two tries. Traps name the mistake, e.g. 9.38 → "Divide by 2Δx." |
| 4 | Sport authenticity and honesty | PASS | No new real-world claims. Clip 02, Clip 03, the cable camera, the drone and the "bite" stop are labelled fictional. The reaction time reads "a classroom number for this lab" in every item, figure and the report. The "This is physics, not advice…" line is in `e-p-max` and "Go deeper" for Lessons 4 and 5. Both lab disclaimers print on the Engineer page. |
| 5 | Curriculum alignment | PASS | All 33 new kinds are in `questionKinds()` and tracked to existing `phys1.*` skills (no new skills). `curriculum.sql` has their rows (check-site). Two spec-wording slips are recorded as errata (N5), and two challenge items could map to a better-fitting skill (N6). |
| 6 | Functionality | PASS | Tests 190/190, check-site 766/766, 52/52 offline suites. Browser: build run 22/22 and shell smoke 32/32; this review's probes 17/19 + 12/15, where every failure was the probe's own mistake (explained in the evidence log). The core completes with the benches untouched; the final certifies at 12 of 15 at Engineer level; the Run Report is 1 page without Clip 03 and 2 with it (PDFKit page count). No page errors, and no NaN or undefined on any page at any level. |
| 7 | Accessibility | NEEDS REVISION | Switching the level by keyboard drops focus to the page body (I1). The level buttons are all Tab stops with no arrow keys, unlike the kit's own segmented control (N1). Otherwise: the switch is labelled, its buttons are 44 px with a visible focus outline, the bench and level panels are `<details>` that open from the keyboard, the level is shown in text, and there's no sideways scroll at 390 px with reduced motion on. |
| 8 | Student experience | PASS | The benches read as "harder problems on the same clip". Clip 03 pulls all five lessons together. Lead Analyst is clearly optional, and nothing blocks the core path. On a phone, the top bar is now three rows tall (N2), and a few numbers lose a trailing zero (N3). |

**Overall verdict: NEEDS REVISION.** One important accessibility finding (I1), which is a two-line kit fix, plus nits. All six deviations are minor; D1 was approved on 2026-12-13, and the rest need sign-off.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| I1 | important | Accessibility | `lesson-kit/missions.js` `setLevel` → `rerender()` → `drawLevel()` | Choosing a level redraws the level buttons, so the button that had focus is removed and focus falls to `<body>`. A keyboard or screen-reader user loses their place, and the next Tab starts again at "Skip to the lab". | Tab to "Explore" and press Enter: the level changes, and `document.activeElement` is `body` (probe: "focus after switching level: `mcalc-on mwb-on`", the body). | After `rerender()` in `setLevel`, focus the newly checked level button when focus was inside the switch, e.g. `if (levelSeg.contains(document.activeElement)) …` captured before, then `levelSeg.querySelector('[aria-checked="true"]').focus()`. |
| N1 | nit | Accessibility | `missions.js` `drawLevel` | `role="radio"` buttons, but no arrow-key navigation or roving tabindex (all three have `tabIndex 0`; ArrowRight does nothing). B5 asked to match Intro to Physics, and `lesson.js` has the same gap. The kit's `controls.js` segmented control already implements the full pattern. | Focus "Apply" and press → : nothing happens. | Build the switch with `controls.js`'s segmented control (arrows, Home/End, roving tabindex). This would also fix I1 if it keeps its buttons. |
| N2 | nit | Student experience | top bar at 390 px | The top bar is now 199 px tall: three rows, with Exit alone on the last. Nothing overflows, but it takes a quarter of the phone screen on every page (`rv-clip03-390.png`). | Open any page at 390 px. | At narrow widths, put the Level switch and the meter on one row (smaller level buttons, still 44 px tall), or move Exit beside Fresh start. |
| N3 | nit | Answer keys / experience | `logic/questions.js` (via `N()`), `components/sheet.js` | Some Engineer numbers drop the trailing zero that A7 shows. This is the lab's rule that exact values are shown as they are (base review F1), but in a sig-figs-aware Engineer bench it reads oddly. | `e-c-zone`: "in 6 m" (A7 "6.0 m"); `ch-acc` solution "(9 − 12.5 + 4) ÷ 0.25 = 2 m/s²" (A7 "(9.00 − 12.50 + 4.00) … = 2.0 m/s²"); `ch-takeoff` "8 m/s" (A7 "8.0"); `ch-peak` hint 2 "11.4 ÷ 19.6" (A7 "11.43"); Engineer page "40°" (A7 "40.0°"). | Either accept the lab convention (recommended, no change), or show the Engineer items' measured givens and answers to the precision A7 writes. |
| N4 | nit | Student experience | `components/sheet.js`, Engineer page, Clip 03 block | The row label "v_y" prints with a literal underscore, while "vₓ" just above it is a proper subscript. | Print the Run Report with Clip 03 done: "vₓ 7.25 m/s / v_y 3.38 m/s". | Use the same subscript markup for v_y. |
| N5 | nit (spec errata) | Curriculum alignment | spec A2 | A2 leaves out `e-m-centred` (A7 gives it `instantaneous-velocity`, as built). A2 and A7 say `components` for `e-p-inv-vy` and `e-p-inv-v`; the lab tracks the projectile topic's components skill as `launch-components` (→ `phys1.projectile-motion.components`), which is what the Lesson 5 row means. | — | Note both as errata in the spec; the build is right. |
| N6 | nit | Curriculum alignment | `logic/questions.js` `ch-vx`, `ch-vy` | They split Clip 03's *takeoff* velocity but are tracked to `phys1.vectors.components`. The course map gives "Split a takeoff velocity into horizontal and vertical components" to the projectile topic, and `p-comp` uses `launch-components`. A7 just says `components`, so it's ambiguous. | Tutor reports count Clip 03's takeoff components under Vectors, not Projectile Motion. | Track them as `launch-components` (and re-run `build-classes` and `curriculum.sql`), or keep them and record the choice. |
| N7 | nit | Spec vs build | tutor panel (`dream-line-project/components/shared.js` via `tutorOf`) | B4: "The tutor panel shows the student's level". The level appears on the board's Engineer card and in the report page's stats ("LEVEL Engineer · ENGINEER BENCHES 0 of 5 · LEAD ANALYST not yet"), but not inside the "For tutors" panel itself. The Engineer group there works ("Engineer bench, Mission 3: … last answer 9.38 m/s²"). | Open "For tutors": no level line. | Add a "Level: …" line to the panel's header through the lab's tutor config, or accept the report page as meeting B4. |
| P1 | pre-existing | Student experience | site-wide dock; `brakeBars` figure | Seen during the review but not caused by this change. The floating Whiteboard/Scratch dock prints on the Run Report (already logged site-wide in the U6 review, N6). The braking-bars figure, now also shown with `e-c-react`, has labels of about 6 px at 390 px. | `rr-eng-p2.png`, bottom right; `rv-bench-390.png`. | Track separately; not part of this addendum. |

## Spec vs build

- **A1 / A9a, time:** the opening states the extra 1¾ hours, and each bench gives its minutes (15, 12, 15, 12, 18; challenge 25). ✓
- **A2, skills:** no new skills; the mappings match A2 and A7 except the errata (N5) and N6.
- **A6, teaching sequence:**
  - "In plain words" comes after the objectives and "Go deeper" after the worked example, with A6's bullets and key words.
  - The bench comes before the badge and opens with its worked step.
  - The Clip 03 page is after Lesson 5 and before the final. ✓
- **A7, questions:** all 23 graded bench items, 8 challenge parts and 2 written items, with A7's answers, traps and codes. Wording matches, apart from numbers shown without trailing zeros (N3) and one prompt improved for students: `e-m-centred` says "(frames 456 and 504)", not the internal id "`m-inst`".
- **A8, codes:** all 29 are named, with feedback that matches A8 (script).
- **A9, mastery:**
  - Final, lesson badges and Ride-Data Analyst unchanged at every level (browser: the core completes with the benches untouched; 12 of 15 certifies at Engineer).
  - Lead Analyst needs everything and doesn't depend on the level.
  - The Engineer page shows every A9 item and prints only after Clip 03.
- **B1–B3:**
  - Routes unchanged; Clip 03 is a sixth mission marked optional.
  - The level switch, start card, folded panels and bench summary are as specified ("Engineer bench (optional) · about N min · k of n done").
  - Every panel opens by hand at any level.
- **B4:** ids are `frame-by-frame:<id>`, lowercase. Optional work never blocks the core. Tutor grouping ✓; level in the tutor panel itself, see N7.
- **B5:** radio group ✓, 44 px ✓, `<details>` ✓, text tags ✓, black-on-white Engineer page on one Letter page ✓. Keyboard: I1 and N1.
- **B6:** all present (checked by test and browser).
- **B7:** criteria 1–8 met. For criterion 8, "every mission-shell lab's e2e" was met by a page-by-page smoke run of all 32 labs plus their unit suites, not full answer-every-question runs (see Not verified).
- **B8:** no change to other units, Jump Lab or the final; no new simulator; no calculus. ✓

**Deviations (from the implementation report):**
- **D1** bench item done = right or solution shown: **approved by the owner 2026-12-13**.
- **D2** the Clip 03 figure is shown once, at the top of the page: sign-off needed (recommended).
- **D3** an Engineer card on the board: sign-off needed (recommended).
- **D4** saving a written answer refreshes the live counts: a fix, recommended.
- **D5** an optional `groupOf` in the shared tutor panel: sign-off needed; it's opt-in, and every suite passes.
- **D6** the check-site Fresh start pattern allows the level switch: sign-off needed.

## Evidence log

- `node scripts/test-frame-by-frame.mjs` → `190/190 passed`
- `node scripts/check-site.mjs` → `766/766 checks passed.`
- The 52 offline suites (every `scripts/test-*.mjs` except the 7 live-Supabase ones and `test-whiteboard-live`) → `offline suites: 52 run, 0 failed`
- `node …/scratchpad/fbf-addendum-keys.mjs` (repo root) → `Checks: 153 passed, 0 failed.`
- `review/a7-compare.mjs` → `33 rows parsed; 569/571 passed`. The 2 failures are the `launch-components` id (N5, spec errata). Wording notes: the trailing-zero items (N3) and the `e-m-centred` / `e-v-drone` prompts, whose options are listed separately in the build.
- `review/a6-compare.mjs` → every A6 bullet found in the lab's text (lowest overlap 0.75, where "Key words" is set in bold and numbers are computed).
- **`review/rv-e2e.mjs` → 17/19.** The two failures were the probe's:
  - It read only the first 1,600 characters of the tutor panel.
  - It tried the final before the core was done, so the final was still locked.

  Both were re-done in `rv-core.mjs`. Info lines: focus after a level switch = `body` (I1); ArrowRight does nothing; tabIndex `[0,0,0]` (N1); top bar 199 px at 390 (N2).
- **`review/rv-core.mjs` → 12/15.** The three failures were the probe's:
  - It looked for "Level" inside the tutor panel, where it isn't (N7); the report page has it.
  - Its byte-pattern PDF page counter returned 0 on compressed PDFs. PDFKit (`pages.swift`) gives `rr-main.pdf 1` and `rr-eng.pdf 2`.
- **Screenshots and PDFs looked at:**
  - `rv-bench-390.png` (bench at 390; tiny braking-figure labels, P1)
  - `rv-clip03-390.png` (three-row top bar, N2)
  - `rr-eng-p2.png` (the Engineer page: one Letter page, both disclaimers, "v_y" N4, "40°" N3, dock P1)
  - the build's `fbf-start-1280.png` and `fbf-bench-open-1280.png`
- **Recomputed in the solutions:**
  - 1.26/0.156 = 8.07
  - (1/120) × 2 = 1.7%
  - 36/10.5 = 3.43
  - −½(7.19 − 4.5) = −1.35 m
  - −½(6.84 − 4.5) = −1.17 m
  - 8.477 cos 13.46° = 8.24 m/s
  - range at 60° = range at 30° = 4.97 m

## Not verified

- **Screen readers:** only structure was checked (roles, `aria-checked`, labels, `<details>`).
- **The 32 other mission-shell labs:** every page was drawn and their unit suites run, but there were no full answer-every-question browser runs. Those scripts no longer exist.
- **Real phones and tablets:** emulated 390 px only.
- **Live Supabase recording** of the new question ids: needs `curriculum.sql` re-run first; not run (live suites are owner-run).

## Changes made during review

None. (The approval of D1 was recorded in the implementation report at the owner's instruction before the review began.)

## Fixes applied (2026-12-13)

The owner approved ("i approve") the recommendation:
- fix I1, N1, N2, N4, N5 and N6
- keep N3 as it is
- sign off D2, D3, D5 and D6 (D1 was approved earlier)
- N7 not taken

| # | Fix | Where |
|---|---|---|
| I1 + N1 | The Level switch is now the kit's own segmented control (`controls.js` `segs`). It is one Tab stop; the arrow keys, Home and End move and pick; and its buttons are built once and only re-marked, so focus stays on the chosen button when the page redraws. The start page's "Pick your level" buttons are redrawn, so focus is put back on the one chosen (`data-level`). A Fresh start re-marks the switch. | `lesson-kit/missions.js` |
| N2 | In a lab with a Level switch, at 640 px or less the meter's pips are hidden. They are `aria-hidden`, and the "n/N missions" text beside them stays. The phone top bar is back to two rows (≤ 150 px; it was 199). DOM order is unchanged, so focus order still matches what's on screen. Labs without levels are unchanged. | `lesson-kit/missions.js` (`ms-has-level`), `missions.css` |
| N4 | The Engineer page labels are now v with a real subscript x or y, plus "(across)" and "(up)". | `components/sheet.js` |
| N5 | An "Errata and review decisions" section was added to the spec: A2's missing `e-m-centred` row, the `launch-components` id, the D1 rule, N3 accepted, and D2/D3/D5/D6 signed off. | spec addendum |
| N6 | `ch-vx` and `ch-vy` are now tracked as `launch-components` (→ `phys1.projectile-motion.components`), like `p-comp`. `curriculum.sql` was regenerated (`('frame-by-frame:ch-vx', 'phys1.projectile-motion.components')`). | `logic/questions.js`, test, `supabase/curriculum.sql` |
| check-site | The Fresh start pattern now allows the `ms-has-level` class suffix. | `scripts/check-site.mjs` |

**Checks re-run after the fixes**
- `node scripts/test-frame-by-frame.mjs` → `190/190 passed`. The kit check now also requires `segs('Level'`, and the skill map has `ch-vx`/`ch-vy` → `launch-components`.
- `node scripts/check-site.mjs` → `766/766 checks passed.`
- Offline suites → `offline suites: 52 run, 0 failed`
- `build-classes` and `build-knowledge-base` re-run (`wrote 495 files …`; `5 course maps, 39 activities …`)
- `review/rv-fix.mjs` (new) → `14/14 passed`:
  - one Tab stop on the checked button
  - ArrowRight, Home, ArrowLeft (wrapping) and Space each pick a level and keep focus on it
  - the page redraws for the new level
  - titles kept
  - the start card returns focus to the chosen button
  - a Fresh start re-marks Apply
  - 390 px top bar at most 150 px, with the progress text and no sideways scroll
  - pips still shown at 1280 px
  - no page errors
- The build's `fbf-e2e.mjs` → `22/22 passed`.
- `review/rv-core.mjs` → 12/15. These are the same three probe-side failures as before: N7 (not taken) and the byte-pattern PDF counter. PDFKit gives `rr-main.pdf 1`, `rr-eng.pdf 2`.
- Rendered Engineer page: "vx (across) 7.25 m/s / vy (up) 3.38 m/s", with subscripts.
- `shell-smoke.mjs` on the 32 other mission-shell labs → `32/32 labs passed`.

**Status after the fixes:** every finding the owner chose to fix is fixed, and every check passes. Accessibility (category 7) now meets the rubric, so all eight categories would rate PASS. Gate C is the owner's.

## Gate C

**Signed off by the owner, 2026-12-13:** "i sign off". This was in answer to "Do you sign off Frame by Frame Addendum 1 (Gate C)?", after the approved fixes were applied and every check re-run green. Still to do: commit, and re-run `supabase/curriculum.sql`.
