---
slug: physics-u6-circular-motion-and-gravitation
stage: implementation
status: complete
previous: lesson-specifications/approved/physics/physics-u6-circular-motion-and-gravitation.md
---

# Implementation report: Speed by Design

## 1. Gate check

- **The spec:** `lesson-specifications/approved/physics/physics-u6-circular-motion-and-gravitation.md`, `status: approved`, approved on 2026-12-12.
  - Approval note: 'Approved in chat (Gate B): "approve the Speed by Design spec". Approved as written; the five open questions keep their drafted defaults: Berm Lab linked out (stays live and listed), μ = 0.6 as a labelled model value (0.3 wet), the kit change (quantity.js frequency and angular velocity kinds, new lesson-kit/circular.js), the final covers 15 of 16 skills, and the Unit 6 card becomes Speed by Design.'
- **No earlier implementation report** existed for this slug.
- **The spec was read in full:** yes.

## 2. Spec verification (before coding)

- **The spec's A10.1 key script:** extracted unchanged (a diff against the embedded copy was identical) and run from the repository root, before building and again at the end. Result: `Checks: 768 passed, 0 failed.`
- **The unit tests:** `scripts/test-speed-by-design.mjs` recomputes the model with its own formulas, independently of `circular.js`. It also reads A5's review table, A7's rows and the B6 notes from the spec, and checks the lab against them.

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| Switchback 1 at 3.0 m/s (r 2.4 m) | a 3.75 m/s², T 5.03 s, f 0.199 Hz, ω 1.25 rad/s, F 319 N, lean 20.9° | same | test §1 | yes |
| Wheel (C 2.326 m at 4.0 m/s) | 1.72 rev/s, 10.8 rad/s, r 0.370 m | same | test §1 | yes |
| Flat grip limits (μ 0.6) | 3.76 / 4.47 / 5.42 m/s; wet (0.3) 2.66 m/s; max lean 31.0° | same | test §1 | yes |
| Switchberm (9%) | 5.14°, design speed 1.45 m/s | same | test §1 | yes |
| Berm (3.4 m, 35°) | design 4.83 m/s; N 1017 N; at 6.0 m/s friction 259 N down (μ ≥ 0.216); grip limit 8.64 m/s | same | test §1 | yes |
| Berm at 3.0 m/s | friction **294 N** up the slope | **293.48 N** | test §1 | within window (see below) |
| Crest 6 m / dip 4 m at 4.0 m/s | N 606 N (0.728 × weight); 1173 N (1.41 ×); go-light 7.67 m/s; abrupt 2 m crest 4.43 m/s, 153 N | same | test §1 | yes |
| Gravity | g 9.82 / 3.73 / 1.62 m/s² (within 0.3% of NASA); Mars ratio 0.617; Mars limit 2.32 m/s; Mars go-light 4.73 m/s; 317 N | same | test §1 | yes |
| 77 lesson items | A7's skill, level, type, keys, units and traps (82 rows read) | all match | test §2–3 | yes |
| Choice items | one right option of four, plus the physics behind each | all match | test §3 | yes |
| Practice spaces | p-uc-acc 117, p-ft-vmax 143, p-bk-design 49, p-cr-crest 294, p-gv-inv 18 | the same sets of keys, recomputed | test §3 | yes |
| Final rounds A–D | 15 items each, 15 distinct skills, the spec's printed values | all inside their windows | test §3 | yes |
| Worked examples | L1 4.0 m at 2.5 m/s; L2 3.0 m, μ 0.5, 3.0 m/s; L3 4.0 m, 30°, 6.0 m/s; L4 70 kg, 8.0 m, 5.0 m/s; the Moon's g | same | spec key script; test §1 and §7 (workbench) | yes |

**Corrections found:** none needed. Four printed values differ from the lab's exact keys in the last figure. All four are inside the ±1% answer window, so a student typing the spec's number is marked right:

| Item | Spec | Lab | Reason |
|---|---|---|---|
| `bk-slow-f` (A5, A7) | 294 N | 293 N | Exact 293.48 N; the spec rounded its intermediate steps (85 × 3.45). |
| `uc-half` | 2.51 s | 2.52 s | Its key is the period shown in the prompt (5.03 s) ÷ 2. |
| `f-ft-lean` round A | 22.4° | 22.5° | Exact 22.45°. |
| `f-bk-design` round D | 5.37 m/s | 5.36 m/s | Exact 5.365 m/s. |

The lab doesn't change any spec answer. **The reviewer may want to confirm these readings.**

## 3. What was built

The lab is at `learning-lab/speed-by-design/`, on the kit's mission shell. Its five lessons are routed `#circle`, `#grip`, `#berm`, `#crest` and `#mars`. Then come the final (Line Reviewer, 15 items, pass at 12 first tries, four rounds), the Line Review and the session report. `docs/SPEED-BY-DESIGN.md` describes the student's experience in full.

**Decisions within the spec's latitude:**

- **Structure and names:**
  - It follows Two Bodies' structure and shares the Dream Line workbench, predict, tutor and report components.
  - The root class is `sbd mtl dlp`, and the CSS is scoped under `.sbd`.
- **Activity order:** in `activities.mjs`, Speed by Design comes after Two Bodies and before Berm Lab. It's listed first on the five Unit 6 topic pages, and the Unit 6 card links it. Berm Lab stays listed (owner's default).
- **Kit (B2):**
  - `quantity.js` gained the frequency kind (Hz, rev/s, rps, 1/s, rpm) and the angular-velocity kind (rad/s).
  - New `circular.js` holds every formula. Neither names a lab.
- **Drawings with no answer numbers (B3):** bars and arrows carry no values. The numbers each bench shows are only:
  - **Turn bench:** speed, radius, "29er (F13)" and g.
  - **Grip bench:** μ, radius, speed and g.
  - **Bank cross-section:** the bank, radius, speed, μ and g.
  - **Profile bench:** speed, g and the "1 × weight" line.
  - **Planet switch:** speed, μ, the 1 R → 5 R axis and g = 9.8 (Earth) in the model line. The world's g isn't printed, because Lesson 5 asks for it.
- **The switchberm preset** rounds to the nearest whole degree (5°), so the exact 5.14° stays a question.
- **The Berm Lab card** links out in a new tab. It reads out the given radius, bank and grip, and says Berm Lab uses g = 9.81 m/s² and km/h.
- **Line Review print:** in print, value cells don't wrap, μ keeps its case in headers, sources run in two columns, and each written answer is clamped to four lines.

**Deviations from the spec (for the reviewer):**

1. **The profile bench is static:** no rolling dot. B3/A6 say "a dot rolls"; the dot is drawn at the crest top and the dip bottom. The turn bench is animated, with a pause button and a still drawing under reduced motion.
2. **`vec.js` is not used** (B2 lists it). The force components come from `circular.js`'s trigonometry.
3. **Bank slider steps are whole degrees.** The typed box takes any value.
4. **`quantityText` shows values of 1000 and up to three figures** in solutions: the berm's 1017 N shows as "1020 N". This is the kit's existing behaviour. The Line Review shows the student's own saved answer.

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/speed-by-design/index.html` | new | page shell |
| `learning-lab/speed-by-design/main.js` | new | site wiring (progress, auth, exit to the Uniform Circular Motion topic) |
| `learning-lab/speed-by-design/speed-by-design.js` | new | five lesson pages, final, Line Review, LAB config |
| `learning-lab/speed-by-design/logic/model.js` | new | story, B6 notes, facts, REFS, careers, given values, computed values, practice spaces, rounds |
| `learning-lab/speed-by-design/logic/questions.js` | new | lessons L1–L5, A8 misconceptions, practice, written items, missions, final |
| `learning-lab/speed-by-design/logic/workbench.js` | new | 15 workbench cards |
| `learning-lab/speed-by-design/components/labs.js` | new | turn bench, grip bench, bank cross-section, Berm Lab card, profile bench, planet switch |
| `learning-lab/speed-by-design/components/sheet.js` | new | opening plan and the Line Review |
| `learning-lab/speed-by-design/styles/speed-by-design.css` | new | scoped styles and print rules |
| `learning-lab/lesson-kit/circular.js` | new | the circular-motion and gravitation engine |
| `learning-lab/lesson-kit/quantity.js` | modified | frequency and angular-velocity kinds |
| `scripts/test-circular.mjs` | new | 25 checks |
| `scripts/test-quantity.mjs` | modified | the new kinds |
| `scripts/test-speed-by-design.mjs` | new | 44 checks |
| `scripts/check-site.mjs` | modified | LABS entry; disclaimers and placement; no bench numbers; topic pages; Berm Lab still listed; circular.js purity; kit-coupling names |
| `content/classes/activities.mjs` | modified | the activity and its skills map |
| `supabase/rewards.sql` | modified | the activity row and the `speed-by-design.final` row |
| `curriculum/mtb-research/used-concepts.md` | modified | the row for trail design for speed |
| `docs/SPEED-BY-DESIGN.md` | new | build write-up |
| `lesson-specifications/reports/physics-u6-circular-motion-and-gravitation-implementation.md` | new | this report |

**Generated** (by `build-classes`, `build-catalog` and `build-knowledge-base`):
- `classes/index.html`, `classes/topic-index.json` and `index.html`
- `classes/physics/index.html` and `classes/physics/{uniform-circular-motion,flat-turns,banked-turns,vertical-circles,gravitation,rotational-kinematics}/index.html`
- `ski/classes/physics/index.html` and its five Unit 6 topic pages
- `supabase/curriculum.sql` and `supabase/catalog.sql`
- `curriculum/course-map/physics.md`, `curriculum/lesson-library/index.md`, `curriculum/mtb-research/sources.md` and `curriculum/standards/index.md`

**Uncommitted from earlier this session (not part of this build):** `assets/photos/Physics/frame-by-frame-air.jpg` and `assets/photos/RidingContent/MilesTbog.png` (the Frame by Frame cover, whose `cover:` line is also in `activities.mjs`), and the spec's move to `approved/`.

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Spec key script (A10.1) | `node speed-by-design-keys.mjs "$PWD"` (extracted unchanged) | `Checks: 768 passed, 0 failed.` |
| Lab unit tests | `node scripts/test-speed-by-design.mjs` | `44/44 checks passed.` |
| Kit engines | `node scripts/test-circular.mjs`, `node scripts/test-quantity.mjs` | `25/25 passed`, `118/118 passed` |
| Site checks | `node scripts/check-site.mjs` | `747/747 checks passed.` (with the existing `NOTE  Frame the Line: 5 of 5 photo credits are still blank`) |
| Knowledge base | `node scripts/build-knowledge-base.mjs` | `knowledge base: 5 course maps, 38 activities in the library, 245 references indexed` |
| Offline unit suites | every `scripts/test-*.mjs` except the live-Supabase suites | All 50 exit 0. berm-lab 67/67; bike-park-blueprint-lab 66/66; calculator 155; carve-lab 83/83; center-line 124; circles 37; circular 25/25; congruence 28; cycle-count 53; drawing-board 51/51; dream-line-goes-pro 86/86; dream-line-project 90/90; enduro-route-lab 71/71; energybars 22/22; frame-by-frame 173/173; frame-the-line 96/96; halfturn 59; intro-to-physics 87/87; jump-lab 42/42; kinematics 36/36; lift-line 54/54; logic 23; map-the-line 82/82; newtons-laws 97/97; panel-point 64/64; project-evolve 72/72; pump-track-architect 36/36; pump-track-lab 48/48; quad-sheet 58; quantity 118/118; race-day-workshop 92/92; race-intelligence-lab 54/54; ride-systems-lab 70/70; runoff 195/195; slope-lab 161/161; soft-landings 178/178; solids 29/29; speed-by-design 44/44; speed-without-pedals 169/169; split-report 42/42; sports 57; suspension-systems-lab 48/48; trail-dynamics-lab 49/49; two-bodies 73/73; uplift 124/124; vec 17/17; wayfinder 66; wheel-bench 198/198; whiteboard 242/242; wrap-lab 43/43 (all "0 failed") |
| Browser run-through | scratchpad `sbd-e2e.mjs` (puppeteer-core, local Chrome, `python3 -m http.server`) | `23/23`. Each lesson: wrong answers get named feedback, every card found its definition, badge earned (18 / 17 / 17 / 15 / 15 cards). Reload keeps progress (5/5 missions). Final round 1 with 4 wrong: 11 / 15, not passed, new round offered. Round 2 with 3 wrong: certified at 12 of 15. The Line Review shows "Line Reviewer: final 12 of 15, round 2." with no unanswered cells. The report renders. No NaN, undefined, null or Infinity. No console or page errors. |
| Accessibility pass | scratchpad `sbd-shots.mjs` at 390 px | Every route: `wide: 390` (no sideways scroll), no unlabelled controls, no target under 44 px, every drawing `role="img"` with a label, `aria-live` regions present. Tab reaches the world radios, sliders, typed boxes and the description summary, each with a 3 px outline. The arrow key moves the world (The Moon → Earth), and the live region says "Earth, 3.0 metres per second, 1 radius from the center." |
| Motion | `sbd-shots.mjs`, `sbd-rm.mjs` | Turn bench: moves, and the pause stops it. Under `prefers-reduced-motion: reduce` there's no pause button and the drawing is still. |
| No bench numbers (B3) | `sbd-shots.mjs` lists every number in each bench's text and labels | circle `29 13 3.0 2.4 9.8`; grip `9.8 2.4 3.0 0.6`; berm `0.6 9.8 35 3.4 6.0`; crest `1 9.8 6.0 4.0`; mars `1 5 3.0 0.6 9.8 2.4 6.0 4.0`. These are given values, the settings, g = 9.8 (Earth), "29er (F13)" and the 1 × weight and 1 R–5 R axes. No answers are among them. |
| Print (B5, acceptance 10) | `sbd-print.mjs`: every written answer filled with long text, then `page.pdf({ format: 'letter' })` | 1 page, black: header and certification, question, features, notes, turn table, three blocks, five clamped answers, careers and sources |
| Screenshots reviewed | open, five benches, the Berm Lab card, Mars and Moon, berm at 390 px, the Line Review on screen and in print | All looked at. Fixes made from them: bigger turn arrows; berm arrows scaled to fit, with friction drawn just off the tread so it shows; the clipped "the turn's center is to the left" label; upper-case μ in presets and the turn table header; value cells wrapping in print; "1 radii". The Whiteboard and Scratch dock also prints. That dock is site-wide (see §6). |

## 6. Incomplete or not verified

- **The site-wide Whiteboard and Scratch dock prints** on the Line Review's page, as on other labs. The whiteboard print-rule decision is already pending from Runoff. This lab doesn't hide it, because the dock isn't the lab's own.
- **Real devices:** not tested on a phone or a screen reader. The checks were in headless Chrome at 390 px.
- **Live progress saving** (Supabase) wasn't exercised. The run-through used local progress only, and the live suites weren't run, as the rules say.
- **The deviations in §3** (static profile dot, no `vec.js`, whole-degree bank slider, 1020 N display) and **the four last-figure differences in §2** are for the reviewer.

## 7. Owner actions

- **Re-run in the Supabase SQL Editor:** `supabase/curriculum.sql`, `supabase/catalog.sql` and `supabase/rewards.sql`.
- **Commit** when you're ready. Nothing has been committed or staged.
- **Next step:** `review-mathlete-lesson physics-u6-circular-motion-and-gravitation`.
