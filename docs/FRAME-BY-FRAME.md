# Frame by Frame

**Mathlete MTB · Physics · Unit 2: Kinematics: The Science of Motion** · `learning-lab/frame-by-frame/` · built 2026-12-08.

- **Spec:** `lesson-specifications/approved/physics/physics-u2-kinematics.md`
- **Research brief:** `curriculum/mtb-research/physics-u2-kinematics.md`
- **Implementation report:** `lesson-specifications/reports/physics-u2-kinematics-implementation.md`

The student is the junior ride-data analyst for the film and coaching crew at **Copperline Bike Park** (fictional). The coach, **Avery Lund** (fictional; they/them), has one slow-motion clip, **Clip 01**: one run down the intermediate jump line at 240 frames per second, side on. Avery asks one question: what exactly happened on that run, and could we have predicted it?

One run carries the whole unit. Every number is a fictional classroom number, computed from the model in `logic/model.js` through the kit:
- **the drop-in:** 2.5 m/s² from rest for 3 s, so 7.5 m/s after 11.25 m, on a ramp that drops 3 m for every 4 m across (9, −6.75)
- **the run-in:** 1.5 s at 7.5 m/s (11.25 m), with timing gates 3.0 m apart crossed 96 frames (0.4 s) apart
- **the jump:** takeoff 7.5 m/s at 30° (6.495, 3.75): 0.765 s of airtime to lip height, a 0.717 m peak and a 4.97 m range. The knuckle is 4.5 m out, then the landing drops 1 m for every 2 m, so touchdown is at (6.10, −0.80)
- **the run-out:** braking at −3.75 m/s² from 7.5 m/s (2 s, 7.5 m), then a walk back of 1.5 m in 3 s
- **the drops:** a glove falls 1.225 m in 120 frames (g = 9.8), and the 4.9 m camera tower gives a 1.0 s fall

g is 9.8 m/s² across the Physics course. Jump Lab was changed from 9.80665 to match (owner, Gate A).

## The spec check

Every A10 value was recomputed before coding with the spec's own key script (`frac.js`, with g = 49/5): 435 checks, 0 failed. `scripts/test-frame-by-frame.mjs` recomputes the values independently with its own formulas. No correction to the spec was needed.

## The experience

| Topic | Route | Lesson | Badge | Tools |
|---|---|---|---|---|
| Motion in One Dimension | `#frames` | 1: Frame Count | Timekeeper | Frame scrubber: ±1 / ±24 frames (buttons, ← →, Shift for 24), Mark A / Mark B, interval, flip the positive direction |
| Motion Graphs | `#graphs` | 2: The Graphs | Graph Reader | Graph bench: x–t, v–t and a–t stacked, with a time cursor, tangent, chord and shaded area |
| Constant Acceleration and Free Fall | `#brakes` | 3: Speed Up, Slow Down | Brake Zone | Braking bench (sliders with typed boxes, a ghost bar at double the speed), Drop (the glove and the tower), Equation picker |
| Vectors | `#vectors` | 4: Arrows | Vector Ace | Vector board: magnitude and angle or components (synced), tip to tail, change in velocity |
| Projectile Motion | `#air` | 5: Air Time | Airtime | Air frames: strobe every 24 frames, projections, velocity arrow; the Jump Lab card (opens Jump Lab in a new tab) |

Each lesson runs: the hook, objectives, workbench cards, a prediction before the worked example and the tool, guided questions with three hints, a solution and named traps, a knowledge check, independent practice with new numbers, and a written answer saved for the Run Report.

**Answers carry units.** Number answers use the kit's new `quantity` question type. A bare number is explained ("Add the unit") and not counted. A unit of the wrong kind is a counted wrong answer. Any unit of the right kind is converted (27 km/h is 7.5 m/s). The window is ±1% (at least ±0.01). Every box shows the expected kind ("a speed, e.g. 7.5 m/s").

**The final: Ride-Data Analyst.** 15 items, 3 per lesson, in four rounds with the spec's numbers. It passes at 12 of 15 first tries.

**The extension: the Run Report.** One Letter page in black, filled only from saved answers (given values labelled as given). It has the clip, timing, graphs, braking, arrows, the jump, five written answers, sources and disclaimers 1, 2 and 4.

**Disclaimers (B6)** appear word for word:
- 1 and 2 on the opening and on the Run Report
- 3 beside the frame scrubber and the air frames
- 4 beside the Tracker mention in Lesson 1 and on the Run Report

check-site enforces all of them.

## Kit changes

- **`lesson-kit/quantity.js`** (new): parses a number with its unit (length, time, velocity, acceleration, angle) and converts it to SI. `checkQuantity` returns `correct`, `empty`, `unreadable`, `no-unit`, `wrong-unit`, a trap's code, `sign` or `wrong`. It also accepts mm and the word forms (metres, seconds, degrees) beyond the spec's list.
- **`lesson-kit/vec.js`** (new): 2-D vectors (polar ↔ components, size, angle from an axis, sum, difference, scale, and a trig-free ratio ramp).
- **`lesson-kit/kinematics.js`** (new): the constant-acceleration solver (any three of Δx, v₀, v, a, t, and which equations it used), `equationFor`, piecewise `motion`, free fall and stopping, and the projectile functions, including touchdown on a sloped line.
- **`lesson-kit/ask.js`** (modified): the `quantity` type, with one box or several (`fields`); `no-unit`, like `unreadable`, isn't counted.

## Wiring

- **`content/classes/activities.mjs`:** the `frame-by-frame` entry, with home `phys1.kinematics`, five stages and its question map. It sits before Jump Lab, with `leadsOn: ['phys1.projectile-motion']`, so it is listed first on Projectile Motion while Jump Lab stays second.
- **`content/classes/model.mjs`:** gained the opt-in `leadsOn` field. A home lab still comes first; `leadsOn` ranks an activity with the home lab on the topics it names. Without it, Jump Lab (home Projectile Motion) would outrank Frame by Frame there.
- **`supabase/rewards.sql`:** the activity row and the `frame-by-frame.final` row.
- **`scripts/check-site.mjs`:**
  - the LABS entry
  - B6 placement
  - the five topic pages
  - Jump Lab at g = 9.8
  - the link-out
  - the three kit engines
  - kit-coupling names
- **`learning-lab/jump-lab/index.html`:** `G = 9.8`, "9.8 m/s²", and "32.2 ft/s²" (was 32.17) wherever g is shown in feet.

## Review fixes (2026-12-08)

The review (`lesson-specifications/reports/physics-u2-kinematics-review.md`) found two build problems, and both are fixed:
- **F1, givens shown in full:** `N` in `logic/model.js` now shows any value exact to 4 decimals as it is (1.225 m, 1.764 m, 14.0625), and everything else at 3 s.f. Before, it rounded givens to 3 s.f., so "2 × 1.23 ÷ 0.25 = 9.8" didn't add up. No answer changed, only the shown givens and worked steps.
- **F2, the braking bench:** the deceleration slider steps by 0.25 (was 0.5), so Clip 01's 3.75 m/s² sits on its grid. Before, it read "4 m/s²" while the working used 3.75. This departs from the spec's B table (step 0.5), which contradicted its own 3.75 preset.

The tests check both: no rounded drop height in any prompt, hint or solution, and every braking preset on its slider's grid.

## Addendum 1: Explore, Apply and Engineer (2026-12-13)

Built from `lesson-specifications/approved/physics/physics-u2-kinematics-addendum-1.md` (report: `lesson-specifications/reports/physics-u2-kinematics-addendum-1-implementation.md`).

- **Three levels.** A switch in the top bar (Explore, Apply, Engineer; Apply by default) is saved with the student's progress as `level`. Every lesson has an Explore block ("In plain words", open at Explore) before its hook, and an Engineer block ("Go deeper", open at Engineer) before its third act. Nothing is hidden at any level: the blocks are `<details>` that open by default at their level.
- **Five Engineer benches**, one per lesson (`#fbf-<mission>-e`): 23 graded items, plus the written `e-p-drag` on Lesson 5's bench. Every bench is optional at every level, and it opens by default at Engineer. Its items are in no lesson's graded list, so badges, unlocking and the final are unchanged. A live status counts the items done (right, or solution shown).
- **Clip 03, the Engineer challenge:** an optional sixth mission (`#engineer`, card marked "optional" on the board) with 8 parts and a written note (`ch-write`).
- **Lead Analyst:** a lab badge for all five benches, `e-p-drag`, all 8 Clip 03 parts and the note. It isn't a site badge, so `rewards.sql` is unchanged.
- **Run Report:** a second, Engineer page (`.fbf-rr--engineer`, starting a new printed page) once Clip 03 and its note are done.
- **Model:** the "Engineer level" section of `logic/model.js` derives every new number (Clip 02 and Clip 03 givens included). The new misconception codes (29) form an eighth slip group, "engineer".
- **Kit:** `missions.js` gained levels (`LAB.levels`, `ctx.level()`, `ctx.levelBlock()`) and optional missions (`optional: true`); see `LESSON-KIT.md`. The shared tutor panel (`dream-line-project/components/shared.js`) gained an optional `groupOf` for ids outside any mission.

## The photos (2026-12-16)

The owner chose six photos and a new unit cover from the Frame by Frame photo pack ("add your picks to the lab and use that cover"). This changes the spec's B5, which said "No photos".

| Where | Photo | Credit |
|---|---|---|
| Lesson 1, Frame Count | one rider twice over a forest jump, from a fixed camera (since 2026-12-18) | bjoern.gramm, CC BY 2.0 |
| Lesson 2, The Graphs | a jump line in Innsbruck | Simon Legner, CC BY-SA 4.0 |
| Lesson 3, The braking bench | a World Cup racer scrubbing speed into a dirt turn (since 2026-12-18) | Hugo LUC, CC BY-SA 4.0 |
| Lesson 4, Arrows | a rider leaving a wooden lip | _morgado, CC BY 2.0 |
| Lesson 5, Air Time | a whole log-to-deck jump in a forest trail park, side on (since 2026-12-18) | US Air Force (public domain) |
| Unit 2 card on the Physics page | a rider silhouetted in the air off a rock ridge at sunset below La Meije (since 2026-12-18; was two slopestyle riders upside down) | Denis Sirac, CC BY 4.0 |

- **Code:** `components/photos.js`. Credits are under References on the lesson board, and on the unit card for the cover (`coverCredit` in `activities.mjs`).
- **Files:** `assets/photos/Physics/frame-by-frame/`, cropped, resized and stripped of metadata. The crops leave out the spectators (Lessons 1 and 5), a sponsor banner (Lesson 3) and the Gore-Tex name on a flag (cover; the flag's tip still shows). A small Gore-Tex flag remains in Lesson 5's photo.
- **Honesty:** the photos are labelled real, not Copperline or Clip 01, and nothing is measured from them. They don't print on the Run Report.
- The old cover (`assets/photos/Physics/frame-by-frame-air.jpg`, the owner's photo) is kept but no longer used.
- **2026-12-18, three photos replaced** from a second pack (`photo-packs/physics/frame-by-frame-v2/`, owner: "find the best photos for this unit and implement them"). Lesson 1's two-photo pair, where the camera turned between shots, became one fixed-camera image of a rider at two points on a jump. Lesson 3's front-wheel stop on pavement became real braking on dirt in a race. Lesson 5's gap, whose landing was barely in frame, became a whole jump with both decks. Lessons 2 and 4 and the cover are unchanged: the pack's pump-track photo was left out because its "own work" licence looked doubtful. Brands are visible on the Lesson 3 racer (Scott, Fox, Whoop); the Lesson 5 rider is a US service member, and nothing implies any endorsement. The files were re-encoded with no metadata.

## Setup SQL

The owner re-runs `supabase/curriculum.sql`, `supabase/catalog.sql` and `supabase/rewards.sql`. After Addendum 1, only `supabase/curriculum.sql` changed (33 new question kinds).

## Files and tests

- **The lab:** `index.html`, `main.js`, `frame-by-frame.js`, `logic/model.js`, `logic/questions.js`, `logic/workbench.js`, `components/labs.js`, `components/sheet.js`, `styles/frame-by-frame.css`
- **Tests:** `scripts/test-frame-by-frame.mjs` (190 checks, 17 of them for Addendum 1), `test-quantity.mjs` (54), `test-vec.mjs` (17), `test-kinematics.mjs` (36)

## Naming (2026-12-18)

Owner rule: labs take their unit's title, lessons their topic's name, and badges, finals and reports plain names. Display text only; every id, route, question id, gameId and storage key is unchanged.

- Lab: Frame by Frame → **Kinematics: The Science of Motion** (Physics Unit 2)
- Lessons (badge = lesson name): Frame Count (Timekeeper) → Motion in One Dimension; The Graphs (Graph Reader) → Motion Graphs; Speed Up, Slow Down (Brake Zone) → Constant Acceleration and Free Fall; Arrows (Vector Ace) → Vectors; Air Time (Airtime) → Projectile Motion
- Optional Engineer badge: Lead Analyst → Unit 2 Challenge
- Final: Ride-Data Analyst → Unit 2 Final
- Report: Run Report → Unit 2 Report
- Links to other labs: Jump Lab → Projectile Motion Lab
