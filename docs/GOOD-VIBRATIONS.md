# Good Vibrations

**Mathlete MTB · Physics · Unit 10: Oscillations, Waves and Sound** · `learning-lab/good-vibrations/` · built 2026-12-14

- **Spec:** `lesson-specifications/approved/physics/physics-u10-oscillations-waves-and-sound.md` (Gate B 2026-12-14, "approve Good Vibrations spec with all defaults").
- **Research brief:** `curriculum/mtb-research/physics-u10-oscillations-waves-and-sound.md` (Gate A 2026-12-14, "approve suspension and sound test day, all defaults").
- **Implementation report:** `lesson-specifications/reports/physics-u10-oscillations-waves-and-sound-implementation.md`.

The student is the test technician on a test day at Halden Test Works, a fictional test team. Noor Castell (they/them) is the test engineer, and Teo (he/him) rides the test bike. Noor's question is what the bike does when it moves: the fork as a spring and a mass, the bumps that can drive it, the spoke that rings, and the freehub's buzz as Teo rides past. There are four lessons, one for each Unit 10 topic:

1. **Bounce** (`#bounce`, springs and simple harmonic motion). Badge: Spring Reader.
2. **Bump Run** (`#bumps`, damping and resonance). Badge: Resonance Spotter.
3. **Spoke Song** (`#spokes`, wave properties). Badge: Wave Reader.
4. **Freehub** (`#buzz`, sound). Badge: Sound Tracker.

The student finishes with a one-page **Test Sheet**.

## The spec check

- **The spec's own key script (A10.1):** extracted from the spec unchanged and run from the repository root with `--show`. A `diff` against the spec's printed A10.2 found no differences, and it ends `Checks: 2473 passed, 0 failed.`
- **No spec number needed correcting.**
- **The lab's model** (`logic/model.js`) computes every value with the kit's new `waves.js`, plus `kinematics.js` (g = 9.8) and `quantity.js`. Nothing is typed in.
- **The unit tests** (`scripts/test-good-vibrations.mjs`) have two parts:
  - **Part 1** is the A10.1 script, embedded. It recomputes everything with its own formulas.
  - **Part 2** checks the lab against Part 1:
    - the model, every item, every practice sheet and every final round
    - the units in B7 #3, the answer boxes' examples and the hints
    - skills, the activity entry and the worked examples
    - the benches' pure parts, "Hear it", brands, the disclaimers and the sheet's ids

## The experience

- **The opening:** the test bike on a stand, with the setup note and the fictional-team note.
- **Every lesson** follows the framework's sequence:
  - hook and objectives
  - simple and advanced explanations
  - predict-first and the bench
  - a worked example with different numbers
  - guided practice and a knowledge check
  - independent practice (sheets of new numbers)
  - a written reflection
  - the badge
- **Every bench** has these:
  - its model line, what the model leaves out, and a text description
  - presets, keyboard-operable sliders and segmented controls
  - no number that a question asks for: traces, bars, rulers and curves have gridlines or ticks, never value labels
  - the sliders show only what the student set
- **Lesson 1, Bounce: the bounce bench.**
  - **Controls:** spring 6,000–16,000 N/m, front mass 30–60 kg, push depth 10–40 mm, and "Let go".
  - **Presets:** the test bike, heavier front, stiffer spring.
  - **Drawing:** position, velocity and acceleration traces, and an energy strip (spring and motion shares).
  - **The "Sag at rest" view:** shows the bike at rest against a ruler ticked every 20 mm.
- **Lesson 2, Bump Run: the bump bench.**
  - **Controls:** speed 1–8 m/s, bump spacing 0.5–2.0 m, and damping none, light, critical or heavy.
  - **Presets:** 1.0 m bumps at 2.5 m/s, and at 5.0 m/s.
  - **Drawing:**
    - "Ride" rolls the wheel over the bumps, with the fork's settled trace beneath.
    - The resonance curve (labelled "model shape") carries a dot at the current speed, and the bench says when the dot is on the peak.
    - The "three dampers" view shows traces A (solid), B (dashed) and C (dotted) from the same start, unlabelled as to type.
- **Lesson 3, Spoke Song: the spoke bench.**
  - **Controls:** tension 500–2,000 N, length 0.24–0.32 m, harmonic 1, 2 or 3, "Pluck" and "Hear it".
  - **Presets:** the model spoke, a slack spoke (500 N), four times as tight (2,000 N).
  - **Drawing:** the standing wave, with node dots and antinode rings.
  - **The interference strip:** two pulses, each 1–4 mm high, crest or trough. "Send" runs them, and the strip draws each pulse thin and their sum thick, on gridlines a millimetre apart.
- **Lesson 4, Freehub: the freehub bench and the pass bench.**
  - **Freehub controls:** engagement points 18, 24, 36 or 54; speed 1–12 m/s; circumference 2.20 or 2.30 m; "Coast" (a turning ratchet with click marks, slowed on screen); and "Hear it".
  - **The sound meter:** 1–10 equal hubs on a dB bar with ticks every 10 dB.
  - **The pass bench:** pass speed 0–15 m/s and "Ride past". Wavefronts bunch ahead and spread behind, and a pitch line shows the drop. The drawing speeds the rider up 10× against sound and says so.
- **"Hear it"** is optional and appears on the spoke and freehub benches only.
  - **When it plays:** only on a press. It makes about one second of a quiet tone (the spoke) or click train (the hub). A second press stops it at once.
  - **Its notes:** "Optional. Turn your volume down first." and the sound note sit beside it.
  - **When it stays silent:**
    - while Lock In plays (it says why)
    - above 2,000 Hz
    - below 20 Hz, where it suggests a faster speed
  - **The audio context** is made only on the first press.
- **Reduced motion:**
  - The bounce and damping traces are drawn at once.
  - The spoke's swing is drawn still, as an envelope.
  - The pulses are drawn before, overlapping and after, side by side.
  - The wavefronts are drawn once.
- **The final, Ride Tester:** 12 items, three per lesson, in four rounds (A–D) of new numbers. It passes at 10 right on the first try, without the solution shown. The calculator is hidden, as on every mission-shell final.
- **The Test Sheet** (the extension) is one Letter page built from the student's saved answers, with nothing recalculated:
  - the bike and the question
  - the fork
  - the bumps
  - the wheel
  - the sound
  - the student's four written notes
  - all five disclaimers and the truing caution
  - careers (O*NET) and sources
- **The report** groups slips into ten kinds:
  - springs and sag
  - period and frequency
  - graphs and energy
  - damping
  - resonance
  - waves
  - standing waves and interference
  - pitch
  - decibels
  - Doppler

  It also shows the student's notes. "Next in Physics: Unit 11." appears in the shared report's "Suggested next" card, which shows only when an idea needs practice.

## Disclaimers (B6)

| Note | Where it appears |
|---|---|
| 1. Setup: model numbers, no suspension or wheel setup advice | opening; Lesson 1 (beside the sag items); the bounce bench; the sheet |
| 2. Mechanic: never adjust a real fork, shock or wheel | Lesson 1; Lesson 3; the bounce and spoke benches; the sheet |
| 3. Riding: bump speeds are model values, not riding advice | Lesson 2; the bump bench; the sheet |
| 4. Sound: levels for context, not hearing-health advice | Lesson 4 (before the decibel items); the sound meter; beside every "Hear it"; the sheet |
| 5. Team: the team and its people are fictional | opening; the sheet |
| Truing: spoke pitch is physics, not how a wheel is trued | Lesson 3; the spoke bench; the sheet |

`check-site.mjs` checks the exact strings and where they appear.

## Kit changes

- **`lesson-kit/waves.js`** (new). It is pure, imports only `kinematics.js` (for g) and names no lab.
  - **Constants:** `SPEED_OF_SOUND_20C` (343), `I0` (10⁻¹²).
  - **Springs:** `springForce`, `springRate`, `staticCompression`, `sagPercent`, `angularFrequency`, `period`, `frequency`.
  - **Simple harmonic motion:** `positionAt`, `velocityAt`, `accelerationAt`, `maxAcceleration`, `springEnergy`, `maxSpeed`, `kineticAt`.
  - **Damping and driving:** `energyAfterCycles`, `amplitudeAfterCycles`, `drivingFrequency`, `drivingPeriod`, `resonanceSpeed`, `drivenAmplitude` (drawing only).
  - **Waves:** `waveSpeed`, `stringWaveSpeed`, `harmonicFrequency`, `harmonicWavelength`, `nodeCount`, `superpose`.
  - **Sound:** `engagementAngle`, `turnsPerSecond`, `clickFrequency`, `decibels`, `intensityFromDecibels`, `dopplerSource`.
  - **Tests:** `scripts/test-waves.mjs`.
- **`quantity.js`:** unchanged at build (spec B2). After the review it reads spelled-out unit names ("4.5 joules", "300 newtons", "2.52 hertz", "200 newtons per metre"); see below.

## Setup SQL

After pulling, re-run these in the Supabase SQL Editor:

- `supabase/curriculum.sql`: the activity and its skills (100 question kinds).
- `supabase/catalog.sql`: the catalog entry.
- `supabase/rewards.sql`: the `good-vibrations` activity row, and the `good-vibrations.final` assessment with its 12 ids.

## Files

- **`index.html` and `main.js`:** the page.
  - `main.js` is the only file that talks to the site.
  - Exit goes to `classes/physics/oscillations/` by default.
- **`good-vibrations.js`:** the LAB configuration (four pages, the final, the Test Sheet and the report). It exposes `window.GoodVibrations`.
- **`logic/model.js`:** the story, the five disclaimers and the truing caution, the "Hear it" note, the model lines, the facts, references, careers and the model.
- **`logic/questions.js`:**
  - the A7 bank (80 items), misconceptions and slip groups, practice sheets for four kinds, written items, missions and the final's four rounds
  - 100 tracked kinds over 18 skills
  - `ALT_EXAMPLES` for the time and frequency boxes
- **`logic/workbench.js`:** 18 worked-example cards.
- **`components/labs.js`:** the bounce, bump, spoke, freehub and pass benches, and "Hear it".
- **`components/sheet.js`:** the opening drawing and the Test Sheet.
- **`styles/good-vibrations.css`:** scoped under `.gv`, with print rules for one Letter page.

## Tests

- **`node scripts/test-good-vibrations.mjs`:** 2543 checks.
- **`node scripts/test-waves.mjs`:** 28 checks.
- **`node scripts/check-site.mjs`** includes the lab's LABS entry and its own block, which checks:
  - the disclaimers and the truing caution, word for word and where they appear
  - no numbers on the benches
  - "Hear it" plays only on a press, at 2,000 Hz or less, and stays silent while Lock In plays
  - the four topic links, Good Vibrations first
  - no brands
  - the kit imports and `waves.js`'s exports and purity
- **A headless-Chrome run-through** (in the scratchpad, not the repository): 43 checks. It covers:
  - every lesson: its story hook, a trap answer, its disclaimers and its badge
  - that no audio context is made unless "Hear it" is pressed
  - every bench, including "Hear it" and Lock In
  - no bench showing an answer
  - a reload
  - the final passed as Ride Tester
  - the sheet on one page
  - the report
  - 390 px and reduced motion

## After the review

The review (`lesson-specifications/reports/physics-u10-oscillations-waves-and-sound-review.md`) rated the lab NEEDS REVISION, for two answer-key issues. All fixes were approved on 2026-12-14 and applied:

- **I1:** `bm-res-speed`'s second hint no longer gives the answer.
- **I2:** final round D's damper item is now 4.8 J → 0.3 J, so its answer no longer equals the given fraction.
- **N1:** the sound note no longer repeats in Lesson 4.
- **N2:** an unused note was removed.
- **N3:** the kit reads spelled-out unit names.

I1 and I2 are recorded as Addendum 1 in the spec. The same day, at the owner's request, the home page's "Pick a lab" section and the four MTB lab category pages were removed. Berm Lab's default back link now goes to All tools.


## Naming (2026-12-18)

Plain curriculum names (owner rule): display text only; ids, routes, question ids and the `good-vibrations` gameId are unchanged.

- Lab: Good Vibrations → **Oscillations, Waves, and Sound** (Physics Unit 10)
- Lessons and badges (each badge = its lesson's topic): Bounce / Spring Reader → **Springs and Simple Harmonic Motion**; Bump Run / Resonance Spotter → **Damping and Resonance**; Spoke Song / Wave Reader → **Wave Properties**; Freehub / Sound Tracker → **Sound**
- Final: Ride Tester → **Unit 10 Final**
- Report: Test Sheet → **Unit 10 Report**
- The story (Halden Test Works, Noor Castell, Teo) and the bench names (Bounce bench, Freehub bench, …) are unchanged.
