---
slug: physics-u4-work-energy-and-power
stage: implementation
status: complete
previous: lesson-specifications/approved/physics/physics-u4-work-energy-and-power.md
---

# Implementation report: Speed Without Pedals

## 1. Gate check

- The spec is at `lesson-specifications/approved/physics/physics-u4-work-energy-and-power.md`, `status: approved`, approved on 2026-12-11 (note: 'Gate B 2026-12-11: "approve the speed without pedals spec" (all five open-question defaults kept)').
- No earlier implementation report existed for this slug.
- The spec was read in full: yes.

## 2. Spec verification (before coding)

The spec's A10.1 script was copied to the scratchpad and run from the repository root, before building and again after the kit changes: `Checks: 1028 passed, 0 failed.`

The lab's model and `scripts/test-speed-without-pedals.mjs` (an independent recomputation seeded from A10.1) agree with every value below.

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| Mass | 66 + 14 = 80 kg | 80 kg | test, §1 | yes |
| Rolling resistance | 0.02 × 80 × 9.8 = 15.68 N | 15.68 N | test, §1 | yes |
| Loss per roller / half roller | 125.44 J / 62.72 J | 125.44 / 62.72 | test, §1 | yes |
| Gravity over a 0.5 m roller | mgh = 392 J | 392 J | test, §1 | yes |
| Pump work | (1200 − 700) × 0.30 = 150 J | 150 J | test, §1 | yes |
| Coasting from 6.0 m/s | clears 8 crests, stalls on roller 9 | 8, stalls on 9 | test, §1 (B7.8) | yes |
| Coasting speeds by roller (crest / valley) | A10.2's table | identical to 2 d.p. | test, §1 | yes |
| Pumping 150 J | 6.05 m/s after roller 1, 6.49 after 10 | 6.051 … 6.492 | test, §1 (B7.8) | yes |
| F7 race speed | 191 ÷ 17.028 = 11.2 m/s | 11.2168 | test, §1 | yes |
| F9 check | 3.6 × 68.5 within 2% of 249 W | 246.6 W | test, §1 | yes |
| The climb | 50 m in 250 s: 39 200 J, 156.8 W | 39 200 J, 156.8 W | test, §1 | yes |
| Riders A and B | 0.255 vs 0.250 m/s up | 0.2551 / 0.2497 | test, §1 | yes |
| 55 lesson number items | A10.2's keys and traps | all match, traps outside windows | test, §2–3 | yes |
| 10 choice items | one right option each | all match; physics holds | test, §3 | yes |
| Practice spaces | p-wk 216, p-ke 99, p-co-v 30, p-cl 175, p-spring 30 | same sets of keys | test, §3 | yes |
| Final rounds A–D | A10.2's printed values; f-wk-sign negative / zero / positive / negative | all match | test, §4 | yes |

Corrections found: none. No spec number was changed.

## 3. What was built

A four-lesson MTB physics lab on the kit's mission shell (`mountMissions`), root class `.swp`, MTB styling.
- **The lessons** are Forces on a Roller (`#work`), Energy on the Line (`#energy`), The Ledger (`#ledger`, the home lesson) and The Climb (`#climb`). Each has a bench, predict-first, worked examples, the A7 questions, a knowledge check, a practice sheet, one written answer and a badge.
- **The final** is Line 2 Energy Analyst: 16 items, pass mark 13 first tries, 4 rounds.
- **The artifact** is the one-page Energy Ledger.

`docs/SPEED-WITHOUT-PEDALS.md` describes the experience in full.

**Decisions within the spec's latitude:**
- **Kit change 1 (B2), quantity.js:**
  - Spaced thousands: the spec offered "parse it, or keep prompts and keys free of it". I made it parse: "70 000 N/m" works with normal, thin and no-break spaces. The lab displays numbers of 5+ digits with a narrow no-break space.
  - A display fix: `quantityText` showed e-notation from 1000 up for non-exact values ("1.63e+3 J"). It now shows three significant figures without it ("1630 J").
  - `normUnit` collisions were checked: none. "w", "n/m" and "n/mm" are new; "mm" stays a length.
- **Kit change 2 (B2):** `energybars.js` as specified. Its chart caps its own drawn width at about 1.6 × its natural width, so a three-bar chart doesn't fill the page.
- **Work bench sliders (B3):**
  - The force slider steps by 5 N, as specified. The typed box takes any value, so the rolling-resistance preset is exactly 15.68 N.
  - The gravity presets treat a roller's face as a straight slope: 4.031 m at 97.13° / 82.87°, giving ∓392 J. The bench says so in a note.
- **Ledger bench:** the push sliders step by 1 N, so the break-even preset is exact: 1092 N in the valley, 700 N at the crest, a 0.32 m stroke, giving 125.44 J.
- **Climb bench:** power steps by 0.1 W and rider mass by 0.5 kg, so the presets (156.8 W; F9's 68.5 kg) are exact.
- **Energy bench:** it adds a roller-height toggle (0.5 m or 0.8 m), so the "0.8 m UCI roller" preset (B3) can show a crest at that height.
- **Climb bench, an answer giveaway removed during the run-through:** I had added an always-visible Rider A vs B table. It showed the answers to `pw-a-wkg`, `pw-b-wkg` and `cl-time` right above those questions, and B3 doesn't call for it, so it was removed. The Rider A and B presets (B3) remain.
- **Reused:** the shared workbench, `predict`, `writtenResponse`, the tutor panel, the report blocks and the badges, from Dream Line Project's components (as Soft Landings and Frame by Frame do).

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/speed-without-pedals/index.html` | new | the lab's page |
| `learning-lab/speed-without-pedals/main.js` | new | the only site-facing file: progress, back link, breadcrumb |
| `learning-lab/speed-without-pedals/speed-without-pedals.js` | new | the four lesson pages and the shell configuration |
| `learning-lab/speed-without-pedals/logic/model.js` | new | Line 2, the ledger, the climb, disclaimers, facts, practice spaces, final rounds |
| `learning-lab/speed-without-pedals/logic/questions.js` | new | A7 items, A8 misconceptions, slip groups, practice, the final, question kinds |
| `learning-lab/speed-without-pedals/logic/workbench.js` | new | the 14 workbench cards |
| `learning-lab/speed-without-pedals/components/labs.js` | new | the four benches and the Line 2 drawing |
| `learning-lab/speed-without-pedals/components/sheet.js` | new | the opening art and the Energy Ledger |
| `learning-lab/speed-without-pedals/styles/speed-without-pedals.css` | new | the lab's styles, scoped under `.swp`; one-page print rules |
| `learning-lab/lesson-kit/energybars.js` | new | kit: energy bar charts (B2) |
| `learning-lab/lesson-kit/quantity.js` | modified | kit: power, power per mass and stiffness; spaced thousands; no e-notation (B2) |
| `learning-lab/lesson-kit/lesson-kit.css` | modified | kit: `.ls-eb-*` chart styles |
| `scripts/test-speed-without-pedals.mjs` | new | the lab's unit tests (B7) |
| `scripts/test-energybars.mjs` | new | energybars' own tests (B2) |
| `scripts/test-quantity.mjs` | modified | tests for the new units, spaced thousands and display |
| `scripts/check-site.mjs` | modified | LABS entry, B6 checks, topic links, Also-in, kit units, energybars, kit-coupling names |
| `content/classes/activities.mjs` | modified | the activity and its skills map (B4) |
| `supabase/rewards.sql` | modified | the activity row and the `speed-without-pedals.final` row (B4) |
| `curriculum/mtb-research/used-concepts.md` | modified | a pump-track energy row; the pump-track row notes the energy angle |
| `docs/SPEED-WITHOUT-PEDALS.md` | new | the build write-up |
| `lesson-specifications/reports/physics-u4-work-energy-and-power-implementation.md` | new | this report |

**Generated (by the builders):**
- `node scripts/build-classes.mjs`:
  - `classes/physics/{work-energy-theorem,energy-and-gravitation,conservation-of-energy,work-and-power}/index.html` and `classes/physics/index.html`
  - the same five under `ski/classes/physics/`
  - `classes/index.html`, `classes/topic-index.json`
  - `index.html` (the home course card's count: 6 → 7 learning activities)
  - `supabase/curriculum.sql`
- `node scripts/build-catalog.mjs`: `supabase/catalog.sql`.
- `node scripts/build-knowledge-base.mjs`: `curriculum/course-map/physics.md`, `curriculum/lesson-library/index.md`, `curriculum/mtb-research/sources.md`, `curriculum/standards/index.md`.
- `node scripts/build-teacher-curriculum.mjs` was run; it changed no tracked file.

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Spec key script | `node speed-without-pedals-keys.mjs "$PWD"` (A10.1, from the scratchpad) | `Checks: 1028 passed, 0 failed.` |
| Lab unit tests | `node scripts/test-speed-without-pedals.mjs` | `169/169 passed` |
| Kit: energy bars | `node scripts/test-energybars.mjs` | `22/22 passed` |
| Kit: quantities | `node scripts/test-quantity.mjs` | `89/89 passed` |
| Site checks | `node scripts/check-site.mjs` | `715/715 checks passed.` |
| Offline unit suites | every `scripts/test-*.mjs` except the eight live-Supabase suites | all 47 exit 0 (below) |
| Browser run-through | scratchpad puppeteer-core + local Chrome, `python3 -m http.server` | run; details below |
| Screenshots reviewed | opening, each lesson page, each bench, the printed Energy Ledger | reviewed; three fixes made (below) |

**Offline suites (each exit 0):**
- test-berm-lab 67/67, test-bike-park-blueprint-lab 66/66, test-calculator 155/0, test-carve-lab 83/83, test-center-line 124/0, test-circles 37/0, test-congruence 28/0
- test-cycle-count 53/0, test-drawing-board 51/51, test-dream-line-goes-pro 86/86, test-dream-line-project 90/90, test-enduro-route-lab 71/71, **test-energybars 22/22**
- test-frame-by-frame 173/173, test-frame-the-line 96/96, test-halfturn 59/0, test-intro-to-physics 87/87, test-jump-lab 42/42, test-kinematics 36/36, test-lift-line 54/54, test-logic 23/0
- test-map-the-line 82/82, test-newtons-laws 97/97, test-panel-point 64/64, test-project-evolve 72/72, test-pump-track-architect 36/36, test-pump-track-lab 48/48, test-quad-sheet 58/0
- **test-quantity 89/89**, test-race-day-workshop 92/92, test-race-intelligence-lab 54/54, test-ride-systems-lab 70/70, test-runoff 195/195, test-slope-lab 161/161, test-soft-landings 178/178, test-solids 29/29
- **test-speed-without-pedals 169/169**, test-split-report 42/42, test-sports 57/0, test-suspension-systems-lab 48/48, test-trail-dynamics-lab 49/49, test-uplift 124/124, test-vec 17/17, test-wayfinder 66/0, test-wheel-bench 198/198, test-whiteboard 242/242, test-wrap-lab 43/43

(For the suites that report passes and failures, "N/0" means N passed, 0 failed.)

Not run, as CLAUDE.md asks: test-access, test-coaching, test-organizations, test-progress, test-library, test-rewards, test-teacher-curriculum and test-whiteboard-live.

**Browser run-through (what was actually done):**
- Every route loaded with no page errors: the opening, `#work`, `#energy`, `#ledger`, `#climb`, `#final` (locked, as expected) and `#extension`. The only failed request was `js/supabase-config.js`, which is generated and not committed, so it's expected locally.
- **Predictions:** on each lesson the prediction was committed and its bench appeared.
- **Marking:**
  - `wk-push` "1630 J": "Right, first try."
  - `wk-rr-force` "784 N": "That's the whole weight; multiply by 0.02."
  - `wk-rr` "157 J": "It points against the motion: negative." Then "−157 J": "Right."
  - `en-race-ke` "5020 J": right.
  - `cl-power` "0.157 kW": right.
- **Keyboard:** with the ledger stepper focused, ArrowRight × 3 moved to roller 4. The status read "Roller 4. Stalls on roller 9: it clears 8 crests."
- **390 px width:** the opening, all four lessons and the Energy Ledger had `scrollWidth` 390, with no element past the edge.
- **Printing:** with all four written answers filled with long text, the Energy Ledger printed (print media, Letter) to a **1-page** PDF, in black, with every block, the notes and the sources.
- **Fixed after reviewing the screenshots:**
  1. On the Line 2 drawing, the "start deck, 1.2 m up" label was clipped at the left edge; it's now anchored inside the drawing.
  2. On the work bench, the force arrow was too short at small forces, and the "θ" label overlapped the "F" label. The arrow now scales from 50 to 150 px by √F, and θ is labelled in the drawing's corner.
  3. In the kit's energy chart, the title ran into the tallest value, and a three-bar chart scaled up very large. The top padding grows when there's a title, and the drawn width is capped.

  Also, on the energy bench, the zero-level label moved off the ground line. The climb-bench answer giveaway in §3 was found in this same pass.
- Every check above was re-run after the fixes: 169/169, 22/22, 715/715. A second set of screenshots confirmed each fix.

## 6. Incomplete or not verified

- **The final, in the browser:** not played through to its pass mark, nor failed and retried. The pass mark (13 of 16 first tries), the 16 ids, the four rounds' keys and the shell wiring (check-site's "final counts as an assessment") are covered by the unit tests and check-site only.
- **A reload** in the browser wasn't tested (progress persistence is the shared shell's, unchanged).
- **Screen reader:** not tested with a real screen reader. The descriptions, `aria-live` and the table alternatives were checked in code and by the tests.
- **Signed-in progress:** progress against a live account wasn't tested; the live suites weren't run, as instructed.
- **For the review to weigh:** the ledger bench shows "stalls on roller 9: it clears 8 crests" and the valley speeds, as B3 requires. That means the bench, once explored, shows the answers to `co-count` and `co-after`. This follows the spec; whether to keep it is a review question.

## 7. Owner actions

- **SQL:** re-run, in the Supabase SQL Editor: `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`.
- **Commit:** nothing is committed. Everything listed in §4 is uncommitted, along with the brief and the approved spec.
- **Next step:** `review-mathlete-lesson physics-u4-work-energy-and-power`.
