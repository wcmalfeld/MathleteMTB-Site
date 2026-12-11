---
slug: ski-physics-u5-momentum-and-collisions
sport: ski
stage: implementation
status: complete
previous: lesson-specifications/approved/physics/ski-physics-u5-momentum-and-collisions.md
---

# Implementation report: Soft Landings

## 1. Gate check

- **The spec:** `lesson-specifications/approved/physics/ski-physics-u5-momentum-and-collisions.md`, `status: approved`, approved on 2026-12-11.
- **Its approval note:** "Approved in chat (Gate B): "approve the soft landings spec". Approved as written; the five open questions keep their drafted defaults: Kicker Air Time stays a separate tool, MTB Unit 5 gets its own angle later (Soft Landings listed under "Also in Skiing" until then), the name Cinder Peak is kept, the final covers 12 of 13 skills, and the EFH bar shows the labelled 1.5 m research line."
- **Read in full:** yes, Part A and Part B.
- **Not already built:** no implementation report existed before this one.

## 2. Spec verification (before coding)

The spec's A10.1 key script (`soft-landings-keys.mjs`, run from the repository root) uses the kit's `kinematics.js` and `vec.js`. I ran it before building and again after the build:

```
Checks: 688 passed, 0 failed.
exit 0
```

`scripts/test-soft-landings.mjs` then recomputes the model on its own and compares it with the lab:

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| Skier mass | 75 kg (70 + 5) | 75 kg | test-soft-landings | ✓ |
| Slope meets the flat | 6 + 4√3 ≈ 12.93 m | 12.93 m | test-soft-landings | ✓ |
| Run A, 8 m/s | deck, x 4.20 m, EFH 0.383 m | 4.20 m, 0.383 m | kinematics.js | ✓ |
| Run B, 10 m/s | slope, x 11.6 m, 12.8 m/s at 42.6°, v⊥ 2.79 m/s, EFH 0.396 m, J 209 N·s, F 837 N, about 2 × body weight | the same | kinematics.js + vec.js | ✓ |
| Run C, 11 m/s | flat, x 14.1 m, EFH 4.72 m = peak 0.722 m + 4 m | the same | kinematics.js | ✓ |
| Slope zone | 9.56–10.32 m/s; EFH 0.59 m → 4.64 m across the cliff | the same | bisection in the test | ✓ |
| Momentum | 750 kg·m/s; across 705, up 257; KE 3750 J and 3600 J | the same | test | ✓ |
| Sticky bump | 75 kg at 2.4 m/s plus a 25 kg sled → 1.8 m/s, 54 J lost | the same | test | ✓ |
| Springy bump | sled 3.6 m/s, no KE lost | the same | test | ✓ |
| 2-D bump | 1.95 m/s at 22.6° | the same | vec.js | ✓ |
| Center of mass | standing 0.94 m, tucked 0.66 m; skier and sled 1.0 m | the same | test | ✓ |
| Run B's center-of-mass peak | 0.597 m at 0.349 s | the same (from the shown v_y 3.42) | test | ✓ |
| All 52 A10 number items, practice pools, 4 final rounds | A10 | every key inside its window, every trap outside | test (A10 parsed from the spec) | ✓ |

**Corrections:** none needed. No spec number was changed.

## 3. What was built

**The lab:** Soft Landings at `learning-lab/soft-landings/`, on the lesson kit's mission shell (`brand: 'Ski'`, root class `sfl`).
- **Four missions:** Momentum, The landing, Run-out bump and The spin check.
- **Each mission has:**
  - the A6 hook word for word, the objectives and the safety note
  - predict-first on its bench
  - worked examples, the A7 bank (63 items) and a practice sheet
  - one written answer and a badge
- **The final:** Park Impact Analyst, 12 items, a pass at 10, 4 checked rounds.
- **The artifact:** a one-page Landing Report built only from saved answers.
- **The five tools:** momentum bench, landing bench, bump table, spin strobe and balance beam. Details are in `docs/SOFT-LANDINGS.md`.

**Kit change:** `lesson-kit/quantity.js` gained the mass, momentum (N·s is the same kind), force and energy unit kinds. It names no lab.

**Decisions within the spec's latitude:**
- **Rewards `min_attempts` is 5, not 4.** Every lab's row uses 5, and Part B says the row takes "the same form as Frame by Frame's".
- **Keys from shown values:** where a prompt shows a rounded model value, the key is computed from that value, per A7's rule. This applies to `cm-peak-t` and `cm-peak`, which use the shown v_y 3.42. A10's script uses the exact v_y, and both give 0.349 s and 0.597 m; the test checks that the shown-value key sits in the exact key's window.
- **The 2-D bump is sticky only,** as A6 describes it. The bump table's 2-D mode offers no springy or push-off case.
- **Lesson 4 has no Challenge item,** as in A7, so the "difficulty rises" check compares each lesson with its own A7 rows instead of expecting three levels everywhere.
- **`scripts/test-sports.mjs`** had hard-coded Lift Line as the only Ski lab. Its three checks now cover each Ski lab with its unit (Lift Line in Algebra 1 Unit 3, Soft Landings in Physics Unit 5).
- **Fixes found in the browser run-through** (stated here because they came after the first full test pass):
  - Bench numbers of 1000 or more showed as "1.47e+3". The lab's number display now shows 1470, and a unit test covers it.
  - The readout labels were in capitals, which turned "p = mv" into "P = MV". They are now in sentence case.
  - Three drawing labels overlapped and were moved apart: the landing slope's, the run-out's and the "along" arrow's, plus the skier's and sled's speeds after the sticky bump.

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/soft-landings/index.html` | new | page shell (from Frame by Frame), Ski title, CSS v=2 |
| `learning-lab/soft-landings/main.js` | new | the only site-facing module: progress, the back link (classes/, ski/classes/, teacher-curriculum/), the Ski breadcrumb |
| `learning-lab/soft-landings/soft-landings.js` | new | the LAB: four pages, hooks, sections, modes, final, nextUnit |
| `learning-lab/soft-landings/logic/model.js` | new | the A5 model on kinematics.js and vec.js, the disclaimers, facts, refs, shown values, practice pools, final rounds |
| `learning-lab/soft-landings/logic/questions.js` | new | the A7 bank, the A8 misconceptions, practice, written prompts, missions, the final, questionKinds (84) |
| `learning-lab/soft-landings/logic/workbench.js` | new | 13 workbench cards |
| `learning-lab/soft-landings/components/labs.js` | new | the five tools and the drawings |
| `learning-lab/soft-landings/components/sheet.js` | new | the opening art and the Landing Report |
| `learning-lab/soft-landings/styles/soft-landings.css` | new | styles scoped under `.sfl`, ice palette, one-page print |
| `learning-lab/lesson-kit/quantity.js` | modified | mass, momentum, force and energy units |
| `scripts/test-quantity.mjs` | modified | the new units, and no spelling resolving to two kinds |
| `scripts/test-soft-landings.mjs` | new | the lab's unit tests (168) |
| `scripts/test-sports.mjs` | modified | the Ski-lab checks generalized to each Ski lab |
| `scripts/check-site.mjs` | modified | LABS entry, B6 strings, placement and links, "Also in Skiing", catalog sport, kit-coupling names |
| `content/classes/activities.mjs` | modified | the activity (`sport: 'ski'`) and its skills map |
| `supabase/rewards.sql` | modified | the activity row and the `soft-landings.final` row |
| `curriculum/ski-research/used-concepts.md` | modified | the Soft Landings row; the terrain-park "not yet used" note |
| `docs/SOFT-LANDINGS.md` | new | the build write-up |
| `lesson-specifications/reports/ski-physics-u5-momentum-and-collisions-implementation.md` | new | this report |

**Generated:**
- `node scripts/build-classes.mjs`: the course and topic pages, including `ski/classes/physics/` and `classes/physics/`'s momentum-unit pages, plus `supabase/curriculum.sql`
- `node scripts/build-catalog.mjs`: `supabase/catalog.sql`
- `node scripts/build-knowledge-base.mjs`: `curriculum/course-map/physics.md`, `curriculum/lesson-library/index.md` and `curriculum/standards/index.md`, now 35 activities

The working tree also holds uncommitted changes from the earlier Ski Physics course work (`content/classes/sport-text.mjs`, `model.mjs`, `physics.mjs`, `sport-hooks.mjs`, `content/sports.mjs`, `scripts/build-classes.mjs`, and the lab index pages' Ski links). They aren't part of this build.

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Spec key script | `node soft-landings-keys.mjs "$PWD"` | `Checks: 688 passed, 0 failed.` |
| Lab unit tests | `node scripts/test-soft-landings.mjs` | `168/168 passed` |
| Site checks | `node scripts/check-site.mjs` | `700/700 checks passed.` |
| Kit units | `node scripts/test-quantity.mjs` | `71/71 passed` |
| Sports | `node scripts/test-sports.mjs` | `57 passed, 0 failed` |
| Offline unit suites | every `scripts/test-*.mjs` except the live-Supabase ones | all exit 0 (below) |
| Browser run-through | headless Chrome (puppeteer-core in the scratchpad, not a repo dependency) against a local server | `46/46 browser checks passed.` `console errors: []` |
| Screenshots reviewed | opening, each mission, each tool at 1280 and 390 px, final, Landing Report, report | reviewed; the problems found were fixed and re-shot (§3) |

**Offline suites (pasted):**
```
berm-lab: exit 0 | 67/67 passed
bike-park-blueprint-lab: exit 0 | 66/66 checks passed.
calculator: exit 0 | 155 passed, 0 failed.
carve-lab: exit 0 | 83/83 passed
center-line: exit 0 | Center Line: 124 passed, 0 failed.
circles: exit 0 | 37 passed, 0 failed.
congruence: exit 0 | congruence.js: 28 passed, 0 failed.
cycle-count: exit 0 | 53 passed, 0 failed.
drawing-board: exit 0 | 51/51 checks passed.
dream-line-goes-pro: exit 0 | 86/86 checks passed.
dream-line-project: exit 0 | 90/90 checks passed.
enduro-route-lab: exit 0 | 71/71 checks passed.
frame-by-frame: exit 0 | 173/173 passed
frame-the-line: exit 0 | 96/96 checks passed.
halfturn: exit 0 | 59 passed, 0 failed.
intro-to-physics: exit 0 | 87/87 passed
jump-lab: exit 0 | 42/42 passed
kinematics: exit 0 | 36/36 passed
lift-line: exit 0 | 54/54 checks passed.
logic: exit 0 | logic.js: 23 passed, 0 failed.
map-the-line: exit 0 | 82/82 checks passed.
newtons-laws: exit 0 | 97/97 passed
panel-point: exit 0 | 64/64 checks passed.
project-evolve: exit 0 | 72/72 checks passed.
pump-track-architect: exit 0 | 36/36 checks passed.
pump-track-lab: exit 0 | 48/48 checks passed.
quad-sheet: exit 0 | 58 passed, 0 failed.
quantity: exit 0 | 71/71 passed
race-day-workshop: exit 0 | 92/92 checks passed.
race-intelligence-lab: exit 0 | 54/54 checks passed.
ride-systems-lab: exit 0 | 70/70 checks passed.
runoff: exit 0 | 195/195 checks passed.
slope-lab: exit 0 | 161/161 passed
soft-landings: exit 0 | 168/168 passed
solids: exit 0 | 29/29 checks passed.
split-report: exit 0 | 42/42 checks passed.
sports: exit 0 | 57 passed, 0 failed
suspension-systems-lab: exit 0 | 48/48 checks passed.
trail-dynamics-lab: exit 0 | 49/49 checks passed.
uplift: exit 0 | 124/124 checks passed.
vec: exit 0 | 17/17 passed
wayfinder: exit 0 | 66 passed, 0 failed.
wheel-bench: exit 0 | 198/198 checks passed.
whiteboard: exit 0 | 242/242 checks passed.
wrap-lab: exit 0 | 43/43 checks passed.
```
The live-Supabase suites weren't run, per CLAUDE.md: test-access, test-coaching, test-organizations, test-progress, test-library, test-rewards, test-teacher-curriculum and test-whiteboard-live.

**Browser run-through (pasted):**
```
ok   opening shows the fiction and safety notes
ok   opening names the park and the jump; Lock In and the calculator are present
ok   Ski brand on the page
ok   opening has no NaN/undefined/null text
ok   mo-p: 750 kg·m/s accepted
ok   mo-p: 750 N·s accepted (same unit)
ok   mo-p: a bare 750 asks for the unit, not marked wrong
ok   mo-p: 3750 is named as kinetic energy
ok   mo-p: 750 J is a unit of the wrong kind
ok   Lesson 1 has the momentum bench
ok   momentum bench: slider moves the readout and it has a type-in box
ok   #momentum: answered 15 questions through the page (2 wrong first), wrote 1 answer
ok   #momentum: nothing left unanswered
ok   #momentum: badge earned
ok   #momentum: no NaN/undefined/null text
ok   #landing: answered 22 questions through the page (2 wrong first), wrote 1 answer
ok   #landing: nothing left unanswered
ok   #landing: badge earned
ok   #landing: no NaN/undefined/null text
ok   landing bench: slider moves the readout
ok   landing bench carries the EFH note and the model note
ok   landing bench: Runs A, B, C land on the deck, the slope, the flat
ok   #bump: answered 17 questions through the page (2 wrong first), wrote 1 answer
ok   #bump: nothing left unanswered
ok   #bump: badge earned
ok   #bump: no NaN/undefined/null text
ok   bump table: slider or preset changes the readout
ok   #spin: answered 14 questions through the page (2 wrong first), wrote 1 answer
ok   #spin: nothing left unanswered
ok   #spin: badge earned
ok   #spin: no NaN/undefined/null text
ok   spin strobe: the center-of-mass peak is the same for all three moves
ok   board shows 4 of 4 missions
ok   after a reload the board still shows 4 of 4, and the written answers are kept
ok   the calculator steps aside on the final
ok   round 1 at 9 of 12 first try does not certify
ok   a failed round offers a new round
ok   round 2 at 10 of 12 first try certifies (saved; page says Park Impact Analyst)
ok   Landing Report renders from saved work (750 kg·m/s, 837 N, 1.8 m/s, 3.6 m/s, 22.6°), the four written answers, the notes and Sources
ok   report renders with the slip groups and the written answers
ok   the filled Landing Report prints on one Letter page
ok   in print, every heading, cell and paragraph is black
ok   with four long written answers it still prints on one page
ok   the blank Landing Report prints on one Letter page
ok   390 px: no page scrolls sideways
ok   390 px: lab controls are at least 44 px tall

46/46 browser checks passed.
console errors: []
```

## 6. Incomplete or not verified

- **Progress against the live Supabase project** (signed-in saving, XP, the `soft-landings.final` assessment) wasn't exercised: the live suites weren't run, and the SQL hasn't been re-run yet. The browser run used this device's saved progress.
- **The keyboard-only pass and a screen-reader pass** are left to the review. The run checked control sizes, labels on the drawings and the typed boxes, not a full keyboard walk.
- **For the review: the landing bench's "along the snow" arrow** lies on the slope line, so it's hard to see in the drawing; the readout and the label give its value.
- **For the review: the kit's `quantityText`** could show e-notation for a non-round value of 1000 or more (it shows exact two-decimal values as they are). No Soft Landings prompt or key hits this; the lab's own display is fixed. It's unchanged in the kit.
- **The written answers** are checked by the review, not by script (as A10 says).

## 7. Owner actions

- **Re-run in the Supabase SQL Editor:** `supabase/curriculum.sql`, `supabase/catalog.sql` and `supabase/rewards.sql`.
- **Commit** when ready (nothing is staged or committed).
- **Next:** `review-mathlete-lesson ski-physics-u5-momentum-and-collisions`.
