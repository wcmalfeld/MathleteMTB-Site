---
slug: ski-algebra-1-u3-linear-relationships
sport: ski
stage: implementation
status: complete
previous: lesson-specifications/approved/algebra-1/ski-algebra-1-u3-linear-relationships.md
---

# Implementation report: Lift Line: Plan the Summit Express

**Mathlete Ski · Algebra 1 · Unit 3: Linear Relationships** · lab `lift-line` at `learning-lab/lift-line/` · built 2026-11-29 to 30. The build write-up is `docs/LIFT-LINE.md`.

## 1. Gate check

- The spec is at `lesson-specifications/approved/algebra-1/ski-algebra-1-u3-linear-relationships.md`, `status: approved`, approved on 2026-11-29. Its note: "Approved in chat: 'Spec approved: ski-algebra-1-u3-linear-relationships, use neutral difficulty labels.'"
- No implementation report existed before this one.
- I read the spec in full (Parts A and B, 845 lines).

## 2. Spec verification (before coding)

I saved the spec's own script (A10.1) to the scratchpad and ran it against the kit as it stood:

```
$ node lift-line-keys.mjs "$PWD"
Checks: all passed (no trap equals its answer; every multiple-choice item has exactly one right option by construction; every round is clean and inside the real ranges of F6)
exit 0
```

The lab's tests then recompute every value independently with the kit, against the spec's numbers written out as literals (the tests don't import the spec's script):

| Spec item | Spec value | Recomputed | Method | OK? |
|---|---|---|---|---|
| Slope, grade, climb per cable metre | 5/12; 125/3 % ≈ 41.7 %; 5/13 ≈ 0.385 | same | `Frac`, `line.js` | ✓ |
| Ride time, climb rate, horizontal rate, top | 125 s; 2 m/s; 24/5 m/s; 2,650 m | same | `model()` | ✓ |
| k, chairs per hour, gap | 40; 600; 6 s | same | `model()` | ✓ |
| Map quadrants, B → T distance | axis, III, IV, I, II; 600 m | same | `quadrant()` | ✓ |
| Tower tops and ground (T1–T9) | 2425…2625; 2413…2613 | same | E = 2400 + (5/12)x; top − height | ✓ |
| Ground linear? | no | no (steps 23, 29, 22, 23, 22, 32, 20, 29) | `tableRate` | ✓ |
| Segments A–E | +, −, 0, undefined, − (B −1/3, −33.3 %) | same | `slopeKind` | ✓ |
| Real lifts, climb per cable metre (F1–F5) | 0.279, 0.225, 0.381, 0.160, 0.227, 0.190 | same | rise ÷ inclined | ✓ |
| Real climb rates at full speed | 1.67, 1.91, 0.80 m/s | same | speed × rise ÷ inclined | ✓ |
| ln-table, ln-real | 0, 130 … 650 m; 241.67 s, 4.03 min, 28.3 s | same | d = 5.2t; 270 − 1450/6 | ✓ |
| ln-which, pr-which | only A linear; d, h, R proportional (5.2, 2, 40), E not | same | `tableRate`, `proportionalK` | ✓ |
| Worked examples | 260; 2500; 62.5 s; 2600; 100; 200; 600 | same | model | ✓ |
| All 60 lesson keys and their named traps | A10 table | same (one test compares all 60) | lab questions vs literals | ✓ |
| Rounds A–D, all 12 items and their traps | A10 table | same, all inside the F6 ranges | `round()` | ✓ |

**Corrections:** none were needed. The spec's own four corrections, made before approval (A10), are already in the build.

## 3. What was built

Six missions on the kit's mission shell, one per topic:

- `#map`, `#towers`, `#grade`, `#signs`, `#speed`, `#capacity`
- each lesson has its objectives, Simple / Advanced workbench cards, a predict-first step, a worked example, an interactive, its guided questions (A7), a three-question knowledge check, and a seeded "new numbers" practice sheet (24 per lesson)
- a badge for each lesson

They're followed by:

- **Lift Planner Certification:** 12 items, rounds A–D, pass at 10 of 12 right on the first try.
- **Summit Express proposal:** printable, built from saved work only, with disclaimers 1–3.
- **The report:** accuracy by lesson, slips by the five B4 groups, the `sg-why` written work, and buttons to revisit each mission.

Decisions within the spec's latitude:

- **The `points` type goes in the kit, as the spec proposed** (`lesson-kit/points.js`, wired into `ask.js`).
  - The cursor snaps to half a gridline, so a placed point is always an exact pair of numbers.
  - "Within half a gridline" (A7) is read as "the snap point at the model's coordinates". The literal reading would accept (60, 2450) for (60, 2425), a whole tower step off.
- **`line.js` in the kit**, as B2 asks. Map the Line's own helpers are untouched (B8).
- **Exact-set traps for tick-all questions:** `checkMulti(options, chosen, setTraps)`. A7's `sg-sort` "B only → `missed-one`" and `pr-which` "all four / E only" need to recognise a whole set of ticks. The old behaviour is unchanged when no set traps are given.
- **First-try pass mark:** `missions.js` gained `final.firstTry`. A9 says "10 of 12 right on the first try"; the shell otherwise counts answers eventually right without the solution. Lift Line turns it on; no other lab changes.
- **Ski logo:** `missions.js` gained `brand`, so the top bar says "Mathlete.Ski". The default stays "MTB".
- **Workbench label:** the shared Algebra 1 workbench gained an optional `contextLabel` ("On the Summit Express:" instead of "In your park:").
- **Practice sheets, Lesson 1:** A6 is ambiguous ("four landmarks … one in each quadrant, one on an axis"). Each sheet has one landmark in each quadrant plus one on an axis (five in all), and asks four questions: a quadrant, a coordinate pair, the point on an axis, and an elevation from the scale.
- **Practice sheets, Lesson 4:** each sheet asks for four classifications plus one two-field question (the slopes of the positive and negative segments).
- **Lesson 4 written explanation:** `sg-why` is the choice question; the written explanation is saved separately (`sg-why-text`) for the tutor panel and the proposal.
- **Levels:** Beginner, Intermediate and Advanced, as the owner chose at Gate B.

## 4. Every file created or modified

**Note:** a commit made during the build, `6107430` ("Enhance sport-aware lesson workflow for Ski and MTB"), already includes these files from this build: `lesson-kit/line.js`, `lesson-kit/points.js`, the `ask.js` / `validate.js` / `missions.css` changes, and early versions of `lift-line/logic/model.js` and `logic/questions.js`. They're listed below as part of this build; `git diff` shows only what changed after that commit.

| File | New / modified | Why |
|---|---|---|
| `learning-lab/lift-line/index.html` | new | The lab's page (kit, mission-shell, Dream Line and Map the Line styles, then its own; progress scripts, then the module) |
| `learning-lab/lift-line/main.js` | new | The only site connection: progress, session, `?from=` back link (ski/classes, classes, teacher-curriculum) |
| `learning-lab/lift-line/lift-line.js` | new | `LAB` config and the six lesson pages, the final, the proposal extension and the report |
| `learning-lab/lift-line/logic/model.js` | new (first in `6107430`) | The model, map, towers, segments, real lifts F1–F5, rounds A–D, practice generators, disclaimers, references |
| `learning-lab/lift-line/logic/questions.js` | new (first in `6107430`; later fixes) | Every A7 question, practice sheets, the final, ideas (the 19 skills), A8 misconceptions, slip groups |
| `learning-lab/lift-line/logic/workbench.js` | new | Workbench cards |
| `learning-lab/lift-line/components/labs.js` | new | The interactives (B3) |
| `learning-lab/lift-line/components/proposal.js` | new | Opening art; the Summit Express proposal |
| `learning-lab/lift-line/styles/lift-line.css` | new | Ski palette, scoped under `.lift` |
| `learning-lab/lesson-kit/line.js` | new (in `6107430`) | Exact slope helpers (B2.1) |
| `learning-lab/lesson-kit/points.js` | new (in `6107430`) | The `points` question type (B2.2) |
| `learning-lab/lesson-kit/ask.js` | modified (in `6107430`) | Wires `points`; passes `setTraps` to `checkMulti` |
| `learning-lab/lesson-kit/validate.js` | modified (in `6107430`) | `checkMulti` optional exact-set traps |
| `learning-lab/lesson-kit/missions.css` | modified (in `6107430`) | Points-grid styles |
| `learning-lab/lesson-kit/missions.js` | modified | `brand` option; `final.firstTry` pass rule |
| `learning-lab/dream-line-project/components/labs.js` | modified | Optional workbench `contextLabel` (default unchanged) |
| `content/classes/activities.mjs` | modified | The `lift-line` activity (`sport: 'ski'`, six stages, all 19 skills, tracking map) |
| `supabase/rewards.sql` | modified | `lift-line` activity row and `lift-line.final` assessment |
| `scripts/check-site.mjs` | modified | `LABS` entry; B6 disclaimer checks; Ski and MTB listing checks; catalog `sport.ski`; kit-module check; kit-coupling list gains lift-line / Summit Express / Ptarmigan |
| `scripts/test-lift-line.mjs` | new | The lab's unit tests |
| `scripts/test-sports.mjs` | modified | Four checks described the pre-pilot state ("Ski has no activities yet"; MTB pages have nothing under "Also in"; all 9 Ski units "Coming"). They now describe the pilot that spec B1 asks for. |
| `curriculum/ski-research/used-concepts.md` | modified | Row for Lift Line; "lift capacity" candidate narrowed to queues |
| `docs/LIFT-LINE.md` | new | Build write-up |
| `lesson-specifications/reports/ski-algebra-1-u3-linear-relationships-implementation.md` | new | This report |

**Generated** (by `build-classes.mjs`, `build-catalog.mjs`, `build-knowledge-base.mjs`):

- **MTB topic pages:** `classes/algebra-1/{coordinate-plane, graphing-ordered-pairs, slope-and-rate-of-change, positive-and-negative-slope, linear-relationships, proportional-relationships}/index.html` (Lift Line under "Also in Skiing").
- **Ski pages:** `ski/classes/index.html`, `ski/classes/algebra-1/index.html` and the same six `ski/classes/algebra-1/<topic>/index.html` (Lift Line first).
- **SQL:** `supabase/curriculum.sql`, `supabase/catalog.sql`.
- **Knowledge base:** `curriculum/course-map/algebra-1.md`, `curriculum/lesson-library/index.md`, `curriculum/ski-research/sources.md`, `curriculum/standards/index.md`.

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Spec script | `node lift-line-keys.mjs "$PWD"` | `Checks: all passed (…)`, exit 0 |
| Lab unit tests | `node scripts/test-lift-line.mjs` | `54/54 checks passed.` (full list below) |
| Site checks | `node scripts/check-site.mjs` | `470/470 checks passed.` (it was 455/455 before this build) |
| Offline unit suites | each `node scripts/test-<x>.mjs` | berm-lab 67/67 · bike-park-blueprint-lab 66/66 · carve-lab 83/83 · dream-line-goes-pro 64/64 · dream-line-project 64/64 · enduro-route-lab 71/71 · frame-the-line 59/59 · intro-to-physics 80/80 · jump-lab 42/42 · lift-line 54/54 · map-the-line 44/44 · newtons-laws 92/92 · project-evolve 46/46 · pump-track-architect 36/36 · pump-track-lab 48/48 · race-day-workshop 92/92 · race-intelligence-lab 54/54 · ride-systems-lab 70/70 · slope-lab 161/161 · split-report 42/42 · sports 49 passed, 0 failed · suspension-systems-lab 48/48 · trail-dynamics-lab 49/49 · uplift 54/54 · wrap-lab 43/43 |
| Live-Supabase suites | — | **Not run**, per CLAUDE.md (access, coaching, organizations, progress, library, rewards, teacher-curriculum) |
| Browser run-through | headless Chrome via `puppeteer-core` in the scratchpad (not a repo dependency), page served locally | Passed; log below |
| Screenshots reviewed | opening, board, all six missions, the slope triangle, the ride, the plotting grid, the map, the sorting board, the final, the proposal, the report, 390 px views | Reviewed. Fixed after review: segmented buttons under 44 px; a sideways scroll on the proposal at 390 px; a low-contrast label in the opening art; crowded ±6 map ticks. Re-run clean. |

Lift Line's own site checks (from `check-site.mjs`):

```
PASS  Lift Line styles are all scoped under .lift, braces balanced
PASS  Lift Line module doesn’t depend on the site (only its page connects it)
PASS  Lift Line page loads progress tracking in order, then the kit and mission-shell styles, then its own, then the module
PASS  Lift Line runs on the shared mission shell
PASS  Lift Line practice sets are wired the way the shell expects
PASS  Lift Line never builds HTML from strings
PASS  Lift Line question kinds are registered in supabase/curriculum.sql (92)  (lab: 92 | sql: 92)
PASS  Lift Line is linked from its home topic and a related one
PASS  Lift Line earns lab XP on certification, and its final counts as an assessment
PASS  Lift Line carries its five disclaimers word for word (fiction, no affiliation, simplified model, safety, not a trail rating)
PASS  Lift Line shows the disclaimers where the spec says: opening and proposal (1–3), Lessons 3 and 5 (model, safety), Lesson 4 (run)
PASS  Lift Line is a Ski activity, listed first on the six Ski Unit 3 topic pages at its own lesson, and Unit 3 is no longer “Coming to Mathlete Ski”
PASS  Lift Line is under “Also in Skiing” on the MTB Unit 3 topic pages, and Map the Line still opens there first
PASS  Lift Line requires sport.ski in the catalog
PASS  Slope helpers and point plotting live in the kit (line.js, points.js), exact and with no eval, and Lift Line uses them
PASS  Lesson kit doesn’t depend on the site or on any one lesson
PASS  Mathlete Ski course pages mark every unit without a Skiing activity “Coming to Mathlete Ski”
PASS  Labs on the Mathlete Ski Classes pages link back to them (their ?from= rule accepts ski/classes/…)
```

`node scripts/test-lift-line.mjs -v`:

```
PASS  line.js: slopeBetween is exact (250/600 = 5/12) and null for a vertical segment
PASS  line.js: slopeKind gives positive, negative, zero, undefined and none
PASS  line.js: gradePercent(5/12) = 125/3; tableRate finds a common rate (uneven steps too) or null
PASS  line.js: proportionalK needs a constant ratio through (0, 0)
PASS  line.js: quadrant reads the signs, and a 0 coordinate is on an axis
PASS  The kit doesn’t mention this lab
PASS  points.js: exact placement is right; order doesn’t matter; a point half a snap off is wrong
PASS  points.js: empty, missing, extra and trap points are named
PASS  validate.js: checkMulti setTraps name an exact set of ticks, and the old behaviour is unchanged
PASS  Summit Express: base 2,400 m, rise 250, run 600, inclined 650 (a 5–12–13 triangle), 5.2 m/s, 2,400 riders/h, 4 seats
PASS  Slope 250/600 = 5/12 ≈ 0.4167; grade 125/3 % ≈ 41.7 %; climb per metre of cable 250/650 = 5/13 ≈ 0.385
PASS  Ride time 650 ÷ 5.2 = 125 s; climb rate 250 ÷ 125 = 2 m/s; horizontal rate 600 ÷ 125 = 24/5 m/s; top 2,650 m
PASS  k = 2400 ÷ 60 = 40; 600 chairs per hour; one every 6 s; 10 chairs a minute
PASS  Profile E = 2400 + (5/12)x, ride d = 5.2t, h = 2t, E = 2400 + 2t, x = 4.8t, R = 40m agree at every whole second 0–125
PASS  Map quadrants: lodge (0, 0) axis; bottom (−4, −1) III; top (2, −1) IV; patrol (3, 4) I; pump (−2, 3) II
PASS  Map distance bottom → top terminal: (2 − (−4)) × 100 = 600 m
PASS  Tower tops T1–T9 at x = 60…540: 2425, 2450, …, 2625 (on the cable line)
PASS  Ground under the towers: 2413, 2436, 2465, 2487, 2510, 2532, 2564, 2584, 2613 (heights 12, 14, 10, 13, 15, 18, 11, 16, 12)
PASS  The ground isn’t a line (steps 23, 29, 22, 23, 22, 32, 20, 29); the tower-to-tower rise is 25 m
PASS  Segments: A positive; B negative (−1/3); C zero; D undefined (T5 2510 → 2525); E negative
PASS  Real lifts’ climb per metre of cable (F1–F5): Jordan 8 0.279, Big Red 0.225, Colter 0.381, Disciples 8 0.160, Whiteway 0.227, Burns 0.190
PASS  Real lifts’ published figures are the brief’s (F1–F5)
PASS  Climb rates at full speed: Jordan 8 1.67 m/s, Colter 1.91 m/s, Disciples 8 0.80 m/s
PASS  ln-table: d at 0, 25, 50, 75, 100, 125 s = 0, 130, 260, 390, 520, 650 m
PASS  ln-real: Jordan 8 full speed 241.67 s ≈ 4.03 min; published 270 s; difference 28.3 s
PASS  ln-which: only table A is linear (B and C fictional)
PASS  pr-which: d (k = 5.2), h (k = 2) and R (k = 40) are proportional; E isn’t
PASS  Worked examples: d(50) = 260, E(50) = 2500, half the cable at 62.5 s, E(100) = 2600, h(50) = 100, h(100) = 200, R(15) = 600
PASS  Every one of the spec’s 60 lesson questions has the A10 answer
PASS  The lab has exactly the spec’s lesson questions, no more
PASS  Every numeric trap the spec lists (A10) is in the lab
PASS  Field and equation traps: map-read (4, 3); map-terminal (−1, −4), (4, 1); kc-map-3 (3, 2), (2500, 300); ln-eq E = 2t, E = 2400t + 2; pr-eq R = 2400m
PASS  sg-sort and pr-which name their set traps (A + B, B only; all four, E only)
PASS  The misconception list is exactly the spec’s 30 codes (A8)
PASS  All 60 lesson questions are well-formed, accept their own answer, and no trap equals it
PASS  Practice: 400 seeded sheets per lesson (2400 sheets), every question well-formed and accepting its own answer
PASS  Practice ids don’t collide with lesson or final ids, and every lesson has a set
PASS  Final: all 12 items in all four rounds are well-formed, accept their own answer, and no trap equals it
PASS  Final: pass mark 10 of 12; 12 items, two per topic; round 5 repeats round 1
PASS  1,000 seeded sheets of each kind keep the rules: slopes in lowest terms with denominator ≤ 40, whole or half elevations and rates, speeds 3.0–6.0, capacities 1,500–4,000 in steps of 60, one of each segment kind, one landmark per quadrant plus one on an axis
PASS  Final rounds A–D (Cirque Quad, Ridge Six, Bowl Express, Summit Spur): every A10 value, every key and every named trap, all inside the F6 ranges
PASS  Slope-triangle presets (terminals; T2 → T7) both give 5/12, and every pair of cable points gives 5/12
PASS  Ride presets t = 0, 25, 50, 100, 125 s stay on the ride (0–125 s) and capacity presets on 0–60 min
PASS  Every workbench card has its simple and advanced parts
PASS  The five B6 disclaimer strings are in the lab’s source word for word
PASS  The model’s disclaimers are the spec’s (A4): disclaimer 3 opens with “Lifts are designed, built, inspected and run by trained professionals”
PASS  Activity: a Ski lab at learning-lab/lift-line/, home Slope and Rate of Change, gameId lift-line
PASS  All 19 of the unit’s skills are practised and tracked
PASS  Every question kind (lesson, practice, final) is mapped to skills of its own lesson
PASS  Each lesson’s questions practise only that lesson’s skills, and each final item its topic’s
PASS  Mission routes: #map #towers #grade #signs #speed #capacity, one per topic
PASS  Badges: Map Reader, Tower Surveyor, Grade Checker, Slope Sorter, Cable Pacer, Capacity Planner
PASS  Question ids are lowercase and unique across lessons, practice and the final
PASS  Map the Line is unchanged: still the MTB lab for this unit, no sport set

54/54 checks passed.
```

Browser run-through log, as a student. The page was opened from the Ski topic page; some questions in every mission were answered wrong first; predictions were locked in; the page was reloaded after Mission 1; the final was answered with two items wrong first.

```
Exit link: ../../ski/classes/algebra-1/slope-and-rate-of-change/ · logo: Mathlete.Ski
mission map: {"answered":14}       status: ✓ Mission 1 complete.
after reload: ✓ Mission 1 complete.
keyboard plot: "Placed (60, 2425): 60 m across, 2425 m up. 1 point placed." → Right, first try.
mission towers: {"answered":10}    status: ✓ Mission 2 complete.
mission grade: {"answered":14}     status: ✓ Mission 3 complete.
mission signs: {"answered":15}     status: ✓ Mission 4 complete.
mission speed: {"answered":12}     status: ✓ Mission 5 complete.
mission capacity: {"answered":14}  status: ✓ Mission 6 complete.
board after missions: 6 of 6 missions · final unlocked · 80 questions answered, 70 right first try
final: {"answered":12} · score: 10 / 12 · Round 1 · 12 of 12 answered · pass mark 10 of 12 right on the first try
certified: true
proposal: … SLOPE YOU FOUND 0.416667 · PERCENT GRADE YOU FOUND 41.666667 % · ELEVATION EQUATION E = 2t + 2400 · CAPACITY EQUATION R = 40m · The ride up: ↗ positive · The Ptarmigan Bowl run: ↘ negative · The unload ramp: → zero · Tower T5: ↑ undefined · A snowcat road: ↘ negative · (the student's sg-why text) …
390px #start … #report: scrollWidth 390 / 390 on every page; small targets: [] (after the fixes)
reduced motion: chair animation class present = false
ERRORS: none
```

## 6. Incomplete or not verified

- **Screen readers not tested.** The browser run used pointer and keyboard events in headless Chrome. No screen reader (VoiceOver, NVDA) was used, so the spoken output of the grid and the live regions isn't verified beyond the text they contain.
- **Not tested on a real phone.** The 390 px checks ran in an emulated viewport, not on real devices or touch hardware.
- **Signed-in recording not tested.** Progress recording for signed-in students (`main.js` → `MathleteProgress`) wasn't exercised: no live Supabase run (by rule). The 92 question kinds are verified to be registered in `curriculum.sql`.
- **Printing not checked.** The proposal's print layout (`@media print`) wasn't printed or saved to PDF.
- **Swapped-point traps can't fire.** The coordinate-swap traps on the plotting questions (`tow-plot`, `tow-table`, `kc-tow-1`, `f-plot`, e.g. (2425, 60)) are defined, but those points lie off the 0–600 × 2,400–2,650 grid. The grid prevents that mistake rather than catching it; the spec's trap is kept as data.
- **Wrong numbers near a trap get its feedback.** The kit matches a numeric trap within 1.5 % of its value. On large elevations (≈ 2,000 m) a wrong answer within about 30 m of a trap gets that trap's feedback. This is existing kit behaviour, as in the other labs.
- **No Ski course cover.** Ski Algebra 1 still has no course cover (B5, out of scope).

## 7. Owner actions

1. **Re-run SQL** in the Supabase SQL Editor: `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`. Schools see Lift Line only if their plan includes `sport.ski` (`admin.mjs plan-resources <plan> add sport.ski`, as in Step 3).
2. **Commit** the changes when you're ready (nothing has been committed or staged by this build; part of it was already in your commit `6107430`, see §4).
3. **Decisions to confirm in review:**
   - the five kit / shared-component additions in §3 (`points` type, `line.js`, exact-set traps, `final.firstTry`, `brand`, workbench `contextLabel`)
   - the Lesson 1 practice-sheet reading (five landmarks)
4. **Next step:** `review-mathlete-lesson` for this slug.
