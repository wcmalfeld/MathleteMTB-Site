---
slug: ski-physics-u2-kinematics
stage: review
verdict: needs-revision (fixes applied 2026-12-17)
signed_off_by: owner
signed_off_on: 2026-12-17
sign_off_note: "yes i sign off" (Gate C, after review fixes F1, F2 and N1)
previous: lesson-specifications/reports/ski-physics-u2-kinematics-implementation.md
reviewed_on: 2026-12-17
---

# Review: Landing Zone (Ski Physics, Unit 2 Kinematics)

**Spec:** `lesson-specifications/approved/physics/ski-physics-u2-kinematics.md` · **Lab:** `learning-lab/landing-zone/` · **Rubric:** `curriculum/review-rubric.md`

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | My own script, written from first principles rather than the lab's tests, agrees with the lab: 16/16. It covers all 5 poles, the window edges (9.1304 and 10.1853 m/s), the trap times, Test Run 7, 89 A7 number keys, 401 practice items recomputed from the numbers in their prompts, and all 60 final answers (rounds A–D). The spec's A10 scripts give 1705/0. |
| 2 | Answer keys and checking | PASS | The kit's checkers were run on 190 items. Each accepts the key at 3 s.f. and in another unit. Each rejects a bare number ("add the unit"), a random wrong value, a flipped sign and every trap. Hints 1–2 never give the key, and every choice item has exactly one right option. |
| 3 | Instructional quality | NEEDS REVISION | Every lesson follows the framework's order. However, four written-reflection samples can be opened before writing, and they contain the keys to graded items (F1). |
| 4 | Sport authenticity and honesty | PASS | Petrone (F10–F15) and Löfquist (F16–F17) were found verbatim, and the FIS figures (K5, K6, K9) were confirmed in the PDFs. Disclaimers 1–3 are in place (check-site). Nothing involves terrain, snow-safety or equipment decisions. One wording nit (N1). |
| 5 | Curriculum alignment | PASS | All 22 Unit 2 skills are practised (3–11 kinds each) and tracked, and `questionKinds()` matches `activities.mjs` exactly. The AP standards link resolves (200). All five Ski topic links route correctly. |
| 6 | Functionality | PASS | test-landing-zone 59/59, test-kinematics 41/41, check-site 900/900, spec checks 1705/0. Review walk 13/13 with no page errors. The final's pass mark behaves correctly at 11/15 and 12/15. |
| 7 | Accessibility | NEEDS REVISION | Keyboard use, labels, live regions, the roving radio groups, data tables and spoken notation are all good. At 390 px the drawing labels shrink to 4.4–7.3 px (F2). |
| 8 | Student experience | PASS | The story holds together (Marlo, Tabletop 4, Test Run 7), the tone is encouraging and the pacing is about 35 minutes a lesson. Minor nits: N2, N3. |

**Overall verdict:** NEEDS REVISION, because two categories need revision and none fail.

## Findings (most severe first)

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| F1 | important | 3 Instructional (spec deviation) | `logic/questions.js` `WRITTEN` (≈ line 829), shown by `writtenResponse` in `dream-line-project/components/labs.js` | The spec says, for every written item, "A model answer is shown after submitting" (A7). In the build, the sample sits in a closed "Compare with a sample response" panel that the student can open **at any time**. Four of the samples quote the keys of graded items. | **t-write** gives `t-trap` (10.2 m/s) and puts a value inside `t-lip`'s window, on the same Lesson 1 page. **v-write** gives `v-dvy` (6.56 m/s). **ch-write** gives `ch-pole` (22.1 m) and `ch-land-x` (8.62 m), on the challenge page. **z-write** gives `v-touch` (12.8 m/s) and `v-touch-angle` (41.9°). A student who opens the sample first can earn these items without working them out, and those items count toward the badges. | Hide the sample until a non-empty answer is saved, as the spec says. This can be done with a lab-level wrapper, without changing the shared component for other labs. Also consider rewording the four samples by method ("the trap's average over the last metre is a little above the lip speed"), so a sample never restates a key. |
| F2 | important | 7 Accessibility | `components/labs.js` drawings (`.lzn-draw`) at 390 px | The SVG drawings scale down to fit, so their text labels render at 4.4–7.3 CSS px on a phone (zone drawing 4.4–5.5, full jump 4.9, vector board 5.2–5.9). Below about 10 px they can't be read. On the zone drawing, "flat bottom" also overlaps "across, every 0.10 s". | iPhone width (390 px): the Landing Zones drawing's "3.5 m below the lip", "knuckle" and the axis note can't be read without zooming (screenshot `zone-svg-390.png`). | At narrow widths, raise the SVG font size in drawing units (for example a `@media (max-width: 600px)` rule on `.lzn-draw text`), or drop the minor labels and rely on the text description that is already there. Move the "across, every 0.10 s" note clear of "flat bottom". |
| N1 | nit | 4 Honesty / wording | zones "Go deeper" text and the `e-z-model` prompt | Student-facing text says "The brief’s drag-free check…" and "(brief A9: our arithmetic, not a measurement)". "Brief" is internal jargon. This wording came from spec A6 and A7. | A student reads "brief A9" and has no idea what it is. | Write "our own arithmetic, not a measurement" and "Our drag-free check…". |
| N2 | nit | 8 Experience | mission pages | The hook appears twice, in the header and again in the first card. Frame by Frame does the same. | Repeated text at the top of each lesson. | Optional: drop the hook from the first card. |
| N3 | nit | 3 Instructional | graph bench | A height mark at t = 3.0 s lets a student read the position there. `g-tangent` (7.5 m/s) asks for a slope, not a height, and the value can be read off the grid anyway. | None found that gives a key outright. | None needed. Recorded only. |

Observations (not findings):
- The kit shows the solution once all hints are open, even with no tries. That is kit-wide behaviour.
- 28 keys are written as arithmetic on the numbers in their own prompts, as spec A10 prescribes.
- In the flipped (uphill) frame the trap bench still shows the ramp with v > 0. This is deliberate, and the drawing's description explains it.
- The final covers 13 of the 22 skills. The owner accepted this at Gate B (open question 4).
- Some final answers equal A10 values from the lessons, as the spec defines them.

## Spec vs build

- **A1–A5 (scope, objectives, model):** built as specified. The model constants and pole runs come from `logic/model.js` on the kit's `kinematics.js`, which gained `touchdownOnProfile` and 5 tests. Those tests include "a touchdown exactly on a vertex is reported once".
- **A6 (lessons):** all five lessons have the framework sequence and three levels (Explore, Apply, Engineer). The Explore level opens "In plain words"; the Engineer level opens "Go deeper" and the bench.
- **A7 (question bank):** all 83 core, 21 bench and 9 challenge items are present, with lowercase `landing-zone:<kind>` ids. **Deviation (not approved): F1.** The written items' samples are visible before submitting.
- **A8 (misconceptions):** every code is named. `build-mistakes --check` reports nothing for this lab; its only remaining line is the existing `newtons-laws` gap.
- **A9 (final and artifact):** 15 items, 3 per lesson, 4 rounds. The pass mark, 12 right on the first try, works. The Line Sheet prints on 2 pages and includes the Engineer page when there is Engineer work.
- **B3 (benches):**
  - Trap bench: five pole radios, "Run it again", "Flip the frame", "Filmer’s view".
  - Inrun bench: start slider 5–30 m (step 1), run-out entry 4–14 m/s (step 1), "Drop a snowball", ghost bars.
  - Vector board: "Pole to lip" and "Velocities" modes, "Tip to tail", "Change in velocity".
  - Graph bench: cursor and marks.
  - Zone bench: slider, presets, snapping to the nearest pole.
  - All match the spec.
- **B4 (progress and report):** the kinds and skills map, the rewards rows, check-site wiring and knowledge-base rows are all present. The report gives accuracy by lesson, slips grouped, the written answers, the level and Engineer badge, and "Revisit a mission" buttons.
- **B5 (visuals and accessibility):** original drawing to scale, a "+" arrow on every drawing, "−" for negatives, spoken notation, data tables. **Gap: F2** (label size at phone width).
- **B6 (disclaimers):** all three, in the required places (check-site).
- **Earlier deviations recorded in the implementation report:**
  - the accel workbench card no longer states the keys;
  - the graph bench's default marks are a = 1 s, b = 2 s;
  - the zone presets now show their pole.
  These are build choices that protect keys. They don't change the spec's teaching.

## Evidence log

```
node scripts/test-landing-zone.mjs     → Landing Zone: 59 passed, 0 failed.
node scripts/test-kinematics.mjs       → 41/41 passed
node scripts/check-site.mjs            → 900/900 checks passed.
node scripts/build-mistakes.mjs --check → only the existing newtons-laws line; no landing-zone codes missing
spec A10 scripts (check.mjs)           → Checks: 1705 passed, 0 failed.
review-math.mjs (independent)          → review math: 16 passed, 0 failed
  incl. PASS checkers on 190 items (lesson, bench, challenge, 3 sheets per practice space,
  every final round): key at 3 s.f., another unit, no unit, a random wrong value,
  a flipped sign, every trap; hints 1–2 never give the key
walk.mjs (browser, 1280 and 390 px)    → review walk: 13 passed, 0 failed
final pass-mark run (fresh state)      →
  Round 1 · 15 of 15 answered · 11 right on the first try · pass mark 12 → "Start a new round" offered, not certified
  Round 2 · 15 of 15 answered · 12 right on the first try → header shows "Line Analyst" (certified)
  No page errors
```

The build's walk-through (48/48) and the 65 offline suites were also passing at build time.

**Screenshots I looked at:**
- the final at 12/15;
- every bench at 1280 px;
- the zone drawing at 390 px.

**Drawing label sizes at 390 px**, in CSS px (min–max), measured in the browser:

| Lesson | Drawing | Size |
|---|---|---|
| trap | full jump | 4.9–5 |
| trap | ramp | 6.4–7.3 |
| graphs | ms-plot | 4.6–5.9 |
| inrun | bars | 5.8–5.9 |
| inrun | drop | 10.5 |
| arrows | vectors | 5.2–5.9 |
| zones | jump | 4.4–5.5 |
| zones | strip | 5.8 |

## Not verified

- **Levy 2015 (F1–F9):** Springer redirects to a login page, and no open copy was found. The research brief recorded these as verified on 2026-12-16.
- **Keyboard on the trap and zone benches:** both are native radio, range and button controls, so they are keyboard-operable by construction. The graph bench and mode groups were walked by keyboard; these two benches were not.
- **The kit's `plot.js` graphs** also render small at 390 px (4.6–5.9 px). That affects every lab using the kit, so it is outside this lab's scope.
- **Reduced motion** was not exercised in the browser this time.
- **The live-Supabase suites** were not run, by the project rule.

## Changes made during review

None.

## Fixes applied after review (2026-12-17)

The owner approved the fixes by running `/implement-mathlete-lesson ski-physics-u2-kinematics` after the review asked about F1, F2 and the "brief" wording.

| Finding | What changed | Where |
|---|---|---|
| F1 | Each written sample is hidden behind "Save your own answer first" until the student saves a non-blank answer. This matches spec A7 ("shown after submitting"). The shared `writtenResponse` component is unchanged; the gate is a lab-level wrapper. All seven samples were reworded to explain the method without any computed answer. A new unit test fails if a sample quotes a computed key. | `landing-zone.js` (`write`), `logic/questions.js` (`WRITTEN`), `scripts/test-landing-zone.mjs` |
| F2 | On screens 640 px wide or less, drawings keep a minimum width (540, 460 or 380 px) inside a frame that scrolls sideways. The frame is focusable and labelled only while it overflows. Labels are now 9.2–10.5 px at 390 px, up from 4.4–7.3. Small labels got a halo. Six label collisions were fixed: <br>• "+ direction of travel" moved clear of "foot of the ramp"; <br>• "lip (gate 2)", "gate 1" and "takeoff ramp 18°" moved off the ramp line; <br>• "inrun" moved under its arrow, clear of "pole to lip"; <br>• the trap bench's "v > 0 / v < 0" goes under the snow on the inrun; <br>• "across, every 0.10 s" moved below its axis. | `components/labs.js`, `styles/landing-zone.css` |
| N1 | "The brief’s drag-free check" became "Our own drag-free check". "(brief A9: our arithmetic, not a measurement)" became "(our own arithmetic, not a measurement)". | `landing-zone.js`, `logic/questions.js` |

N2 (the hook shown twice) and N3 (graph-bench heights) were left as they are, as the review recommended.

**Spec deviation to note:** the N1 wording differs from spec A6 and A7 text. It is a student-facing wording change only; the teaching and the facts are unchanged.

### Checks re-run

```
node scripts/test-landing-zone.mjs     → Landing Zone: 60 passed, 0 failed.   (new: no sample quotes a computed answer)
node scripts/test-kinematics.mjs       → 41/41 passed
node scripts/check-site.mjs            → 900/900 checks passed.
node scripts/build-mistakes.mjs --check → only the existing newtons-laws line
offline unit suites                    → 65 run, failing: none
spec A10 scripts (check.mjs)           → Checks: 1705 passed, 0 failed.
review-math.mjs (independent)          → review math: 16 passed, 0 failed
sample gate (browser, all six pages)   → gate check: 31 passed, 0 failed
  every sample hidden before saving; clicking can't reveal it; a blank answer keeps it hidden;
  after saving it appears; still there after a reload; no page errors
label overlap scan (every drawing, every bench button and radio, 390 and 1280 px)
                                       → at rest: overlaps: 0 (the only one left, "v" passing "inrun 18°", lasts while the dot is moving; reduced motion has no animation)
drawing label sizes at 390 px          → 9.2–10.5 px on every lab drawing (was 4.4–7.3)
build walk-through (lz-e2e.mjs)        → 48/48 passed
review walk (walk.mjs)                 → review walk: 13 passed, 0 failed
```

Screenshots looked at: every drawing at 390 px and 1280 px, before and after the label moves.

**Still not verified:** the Levy 2015 sources (paywalled), and the kit's `plot.js` graphs at 390 px (kit-wide, outside this lab).

**Status:** Gate C signed off by the owner on 2026-12-17 ("yes i sign off").
