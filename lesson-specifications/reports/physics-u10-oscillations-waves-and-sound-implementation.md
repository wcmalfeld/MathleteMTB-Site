---
slug: physics-u10-oscillations-waves-and-sound
stage: implementation
status: complete
previous: lesson-specifications/approved/physics/physics-u10-oscillations-waves-and-sound.md
---

# Implementation report: Good Vibrations

**Mathlete MTB · Physics · Unit 10: Oscillations, Waves and Sound** · built 2026-12-14 at `learning-lab/good-vibrations/`

## 1. Gate check

- **The spec** is at `lesson-specifications/approved/physics/physics-u10-oscillations-waves-and-sound.md`, with `status: approved`, approved on 2026-12-14.
  - Approval note: 'Gate B in chat: "approve Good Vibrations spec with all defaults". Approved as written, with the lab renamed Good Vibrations (lab id good-vibrations)…'.
- The owner started this stage with `/implement-mathlete-lesson physics-u10-oscillations-waves-and-sound`.
- No implementation report existed before this one.
- The spec was read in full: yes.

## 2. Spec verification (before coding)

I extracted the spec's A10.1 script unchanged and ran it from the repository root with `--show`. I then compared its output with the spec's printed A10.2:

```
$ node <scratchpad>/gv-a101.mjs "$PWD" --show > gv-a101-out.txt     (exit 0)
$ diff <(sed '/^$/d' gv-a101-out.txt) <(sed '/^$/d' <spec's A10.2 block>) && echo IDENTICAL
IDENTICAL
(last line) Checks: 2473 passed, 0 failed.
```

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| The whole A10.2 output (model, the bank with traps, 4 practice sheets, final rounds A–D, worked examples) | as printed | identical, line for line | the A10.1 script, then `diff` | ✓ |
| Sag of the test bike (40 kg, 10,000 N/m, 160 mm travel) | 39.2 mm; 24.5% | the same | `staticCompression`, `sagPercent` | ✓ |
| Period and frequency; heavier front | 0.3974 s; 2.516 Hz; 0.4867 s | the same | `period`, `frequency` | ✓ |
| A 30 mm bounce | energy 4.5 J; top speed 0.4743 m/s; a_max 7.5 m/s² | the same | `springEnergy`, `maxSpeed`, `maxAcceleration` | ✓ |
| Resonance on 1.0 m bumps; stiffer spring | 2.52 m/s; 3.082 m/s | the same | `resonanceSpeed` | ✓ |
| Spoke: wave speed, first note, four times as tight | 200 m/s; 344.8 Hz; 689.7 Hz | the same | `stringWaveSpeed`, `harmonicFrequency` | ✓ |
| Freehub at 5 m/s (2.30 m wheel) | 2.174 rev/s; 54 points 117.4 Hz; 36 points 78.26 Hz; 10 m/s 234.8 Hz | the same | `turnsPerSecond`, `clickFrequency` | ✓ |
| Decibels: one, two and ten hubs | 60; 63.01; 70 dB | the same | `decibels` | ✓ |
| The pass at 10 m/s | 241.9 Hz coming; 228.1 Hz going | the same | `dopplerSource` | ✓ |

**Corrections:** none. No spec number needed correcting.

## 3. What was built

The setting is a test day at Halden Test Works, a fictional team:

- The student is the test technician.
- Noor Castell (they/them) is the test engineer.
- Teo (he/him) rides the test bike.

The lab is built on the kit's mission shell (`mountMissions`) and the shared components (workbench, predict, written response, tutor, report blocks, badges), following Hot Rotor.

**The four lessons**, one per topic, each with its own route, so every topic page opens its own lesson:

| Lesson | Route | Bench | Badge |
|---|---|---|---|
| Bounce | `#bounce` | bounce (with a "Sag at rest" view) | Spring Reader |
| Bump Run | `#bumps` | bump (with a "three dampers" view) | Resonance Spotter |
| Spoke Song | `#spokes` | spoke, plus an interference strip | Wave Reader |
| Freehub | `#buzz` | freehub with a sound meter; pass | Sound Tracker |

**The final, Ride Tester:** 12 items in four rounds. It passes at 10 right on the first try.

**The Test Sheet** is one Letter page in print.

**The report** groups slips into ten kinds.

**Kit:** `lesson-kit/waves.js` is new. It is pure, imports only `kinematics.js`, names no lab, and has its own tests (`scripts/test-waves.mjs`). `quantity.js` is unchanged, as B2 says.

**The bank:** 80 A7 items, practice sheets for 4 kinds, the 12 final ids and 4 written items, giving **100 tracked kinds** over all 18 skills. There are 18 worked-example cards.

**Decisions within the spec's latitude** (the reviewer should look at each):

1. **No `plot.js` or `energybars.js` on the benches.**
   - B2 asks for `plot.js` for the traces and the resonance curve, and `energybars.js` for the bounce's energy strip. Both print values on their axes or bars, and B3 says no bench prints a number a question asks for.
   - So the benches draw their own unlabelled SVG: gridlines and ticks, no values. This is the same choice Hot Rotor made for `energybars.js`.
2. **A second alternative example: frequency.**
   - B2 names the time example only. The kit's "e.g. 0.40 s" sits in `bn-period`'s window, so those boxes show "a time, e.g. 12.5 s".
   - The kit's frequency example, "2.4 Hz", equals the answer of one `p-bm-drive` practice sheet (3 m/s over 1.25 m bumps). So frequency boxes show "a frequency, e.g. 12.5 Hz (or rev/s)".
   - The tests check every key against both the kit's examples and the lab's.
3. **`bm-res-which` lists its options in numeric order** (1.0, 2.5, 5.0, 10 m/s) instead of shuffling them, so a speed scale reads as a scale.
4. **"Light" damping on the bump bench** uses the damping ratio that matches the spec's light damper, which keeps 40% of the energy each cycle (ζ ≈ 0.073). "None" is drawn as ζ = 0.01 so the curve stays finite, "critical" as 1 and "heavy" as 2. This is for drawing only; no answer uses it.
5. **The pass bench exaggerates the rider's speed 10× against sound,** so the bunching shows. The drawing says so ("drawing: rider sped up 10× against sound").
6. **"Hear it" is silent below 20 Hz as well as above 2,000 Hz.**
   - Below 20 Hz, a slow freehub's clicks aren't a note. It says so and suggests a faster speed.
   - B3 states only the 2,000 Hz limit.
7. **Each bench's notes:**
   - the bounce bench carries disclaimers 1 and 2
   - the bump bench disclaimer 3
   - the spoke bench the truing caution and disclaimer 2
   - the sound meter disclaimer 4
   These are in addition to the placements B6 lists.
8. **"Next in Physics: Unit 11."** is passed to the shared report, which shows it only inside its "Suggested next" card, that is, only when an idea needs practice. Hot Rotor behaves the same way.
9. **`used-concepts.md`:** the not-yet-used line "wheels…" now reads "tire contact (…)", because spokes are now used.

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/good-vibrations/index.html` | new | the page |
| `learning-lab/good-vibrations/main.js` | new | site wiring (progress, auth, breadcrumb, Exit → `classes/physics/oscillations/`) |
| `learning-lab/good-vibrations/good-vibrations.js` | new | the LAB config: four pages, final, Test Sheet, report |
| `learning-lab/good-vibrations/logic/model.js` | new | story, notes, facts, references, careers, model |
| `learning-lab/good-vibrations/logic/questions.js` | new | A7 bank, misconceptions, slip groups, practice, written items, missions, final rounds, `ALT_EXAMPLES` |
| `learning-lab/good-vibrations/logic/workbench.js` | new | 18 worked-example cards |
| `learning-lab/good-vibrations/components/labs.js` | new | the five benches and "Hear it" |
| `learning-lab/good-vibrations/components/sheet.js` | new | opening drawing and the Test Sheet |
| `learning-lab/good-vibrations/styles/good-vibrations.css` | new | styles scoped under `.gv`, print rules |
| `learning-lab/lesson-kit/waves.js` | new | the kit's oscillations, waves and sound engine (B2) |
| `content/classes/activities.mjs` | modified | the `GOOD_VIBRATIONS` map and the activity entry (B4) |
| `supabase/rewards.sql` | modified | the `good-vibrations` activity row and the `good-vibrations.final` assessment (12 ids) |
| `scripts/check-site.mjs` | modified | the LABS entry; the Good Vibrations block (disclaimers and placement, no bench numbers, "Hear it", topic links, brands, kit); kit-coupling words |
| `scripts/test-good-vibrations.mjs` | new | lab unit tests (A10.1 embedded + lab checks) |
| `scripts/test-waves.mjs` | new | `waves.js` tests |
| `curriculum/mtb-research/used-concepts.md` | modified | the Good Vibrations row; the Suspension row; the not-yet-used line |
| `docs/GOOD-VIBRATIONS.md` | new | build write-up |
| `lesson-specifications/reports/physics-u10-oscillations-waves-and-sound-implementation.md` | new | this report |

**Generated files**, by `build-classes.mjs`, `build-catalog.mjs` and `build-knowledge-base.mjs`:

- **Course pages:** `classes/index.html` and `classes/physics/index.html` (the Unit 10 card is now Good Vibrations).
- **Topic pages:**
  - `classes/physics/{oscillations,damping-and-resonance,waves,sound}/index.html`
  - `classes/physics/electric-charge-and-field/index.html`: its "Nearby topics already have activities" text
- **Ski pages:** `ski/classes/physics/index.html` and the four `ski/classes/physics/…` Unit 10 topic pages (where the lab appears under "Also in …").
- **Site files:** `classes/topic-index.json`, `index.html`, `js/assignables.js`.
- **SQL:** `supabase/curriculum.sql`, `supabase/catalog.sql`.
- **Knowledge base:** `curriculum/course-map/physics.md`, `curriculum/lesson-library/index.md`, `curriculum/mtb-research/sources.md`, `curriculum/standards/index.md`.

`build-knowledge-base.mjs` printed: "5 course maps, 42 activities in the library, 304 references indexed".

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Spec key script vs A10.2 | the A10.1 script with `--show`, then `diff` | `IDENTICAL` · `Checks: 2473 passed, 0 failed.` |
| Lab unit tests | `node scripts/test-good-vibrations.mjs` | `Checks: 2543 passed, 0 failed.` |
| Kit engine | `node scripts/test-waves.mjs` | `Checks: 28 passed, 0 failed.` |
| Site checks | `node scripts/check-site.mjs` | `842/842 checks passed.` (17 of them Good Vibrations') |
| Offline unit suites | every `scripts/test-*.mjs` except the 11 live-Supabase suites in CLAUDE.md | `offline suites: 59 passed, 0 failed` |
| Browser run-through | headless Chrome (puppeteer-core in the scratchpad) against a local static server, 1280 px and 390 px | `43/43 passed` |
| Screenshots reviewed | opening, each lesson, each bench, the three dampers, the strip, the meter, the pass, the final, the Test Sheet, the report, 390 px pages | reviewed; see below |

**Check-site's Good Vibrations lines** (pasted):

```
PASS  Good Vibrations carries its five disclaimers and the truing caution word for word (model numbers and no setup advice, no fork or wheel work, no riding advice, no hearing advice, a fictional team; spoke pitch is not truing)
PASS  Good Vibrations shows the disclaimers where the spec says: setup and the team on the opening and the Sheet; setup and the mechanic on Lesson 1 (beside the sag items); riding on Lesson 2 and the bump bench; the truing caution and the mechanic on Lesson 3 and the spoke bench; sound on Lesson 4 (the decibel items), the sound meter and beside every Hear it; all on the Sheet
PASS  Good Vibrations’ benches print no number a question asks for (spec B3): no formatted results on the bounce, bump, spoke, freehub or pass benches
PASS  Good Vibrations’ “Hear it” plays only on a press, for about a second, at 2,000 Hz or less, and stays silent while Lock In plays (spec B3)
PASS  Each Physics Unit 10 topic page opens Good Vibrations at its own lesson, listed first
PASS  Good Vibrations names no brand (spec B7 #12): no maker’s name or site in the lab
PASS  Good Vibrations computes every key from the model with the kit (waves.js, kinematics.js), and answers in the kit’s force, stiffness, length, time, frequency, energy and speed units
PASS  Good Vibrations question kinds are registered in supabase/curriculum.sql (100)  (lab: 100 | sql: 100)
PASS  Good Vibrations earns lab XP on certification, and its final counts as an assessment
```

**The browser run-through** (pasted):

```
PASS  Opening: title, the setup disclaimer (B6 #1) and the fictional team (B6 #5)
PASS  bounce: a trap answer (bn-force) is marked wrong with its misconception feedback
PASS  bounce: 1 prediction(s) locked in, every card answered (22), none missing
PASS  bounce: the disclaimers the spec puts here are on the page
PASS  bounce: the story hook is on the page and nothing reads "undefined" or "NaN"
PASS  bounce: the lesson's badge is earned
PASS  bumps: a trap answer (bm-drive) is marked wrong with its misconception feedback
PASS  bumps: 1 prediction(s) locked in, every card answered (20), none missing
PASS  bumps: the disclaimers the spec puts here are on the page
PASS  bumps: the story hook is on the page and nothing reads "undefined" or "NaN"
PASS  bumps: the lesson's badge is earned
PASS  spokes: a trap answer (sw-f1) is marked wrong with its misconception feedback
PASS  spokes: 1 prediction(s) locked in, every card answered (20), none missing
PASS  spokes: the disclaimers the spec puts here are on the page
PASS  spokes: the story hook is on the page and nothing reads "undefined" or "NaN"
PASS  spokes: the lesson's badge is earned
PASS  buzz: a trap answer (fh-db-two) is marked wrong with its misconception feedback
PASS  buzz: 1 prediction(s) locked in, every card answered (22), none missing
PASS  buzz: the disclaimers the spec puts here are on the page
PASS  buzz: the story hook is on the page and nothing reads "undefined" or "NaN"
PASS  buzz: the lesson's badge is earned
PASS  No audio context was made while working through all four lessons (Hear it never plays unpressed)
PASS  Bounce bench: the spring slider moves by keyboard-sized steps, shows only what the student set, and keeps focus
PASS  Bump bench: 1.0 m bumps at 2.5 m/s put the dot on the resonance peak, and it says so
PASS  Spoke bench: the third pattern has four nodes counting the ends, and it says so
PASS  Hear it: one press plays (one audio context, the button reads Stop), a second press stops it at once
PASS  Hear it: silent while Lock In plays (no new audio context, and it says why)
PASS  Sound meter: ten hubs put the bar one tick above the one-hub mark, and it says so (no number)
PASS  Pass bench: after the ride past, the pitch was higher coming and dropped going
PASS  No bench shows a lesson answer with its unit (B3)
PASS  After a reload the board keeps the progress: 4 of 4 missions, final unlocked, the written answers
PASS  Final: 12 items answered right on the first try
PASS  Final: passed, Ride Tester
PASS  Test Sheet: saved answers (the sag 39.2 mm, the first note 345 Hz) and the final line
PASS  Test Sheet: all five disclaimers and the truing caution
PASS  Test Sheet prints on one Letter page (asking for page 2 fails)
PASS  Report: slips by kind (ten groups) and the technician’s notes
PASS  390 px: no page scrolls sideways
PASS  Reduced motion: the spoke’s swing is drawn still as an envelope, and the pulses as before / overlapping / after side by side
PASS  Reduced motion: the bounce bench draws all three traces at once
PASS  390 px: bench controls are at least 44 px tall
PASS  390 px: drawing labels render at about 13 px or more
PASS  No page errors

43/43 passed
```

**What the checks and screenshots led to fixing** (the run-through was re-run after each fix):

- **`say()` stripped every space** from prompts (a malformed replacement pair). Fixed to a narrow no-break space.
- **The bump bench's mass was clipped** at the top of the drawing. The scene moved down.
- **The three-damper letters** sat away from their traces. They now sit on them, the traces show from the start, and the caption reads "all three start the same distance from rest" and "A solid · B dashed · C dotted".
- **The spoke's "rim" label** overlapped the corner note.
- **The interference strip** was held to 320 px wide even with motion on.
- **Phone labels** rendered under 13 px. The smallest drawing labels are now 15 px on phones.
- **The strip's caption** "gridlines every 1 mm" equalled `sw-des`'s answer (1 mm). It now reads "gridlines a millimetre apart".
- **"Hear it" at low frequencies** said "above 2,000 Hz". It now has its own below-20 Hz message.

**One run-through check was changed rather than the lab.** "Next in Physics: Unit 11." is checked in the source, not on screen. The shared report component shows it only when the "Suggested next" card appears (decision 8).

## 6. Incomplete or not verified

Nothing the spec asks for is left undone. Observations for the review:

1. **B2's `plot.js` and `energybars.js` aren't used** (decision 1). This deviates from B2's letter in favour of B3's no-numbers rule. The reviewer should confirm the deviation.
2. **The frequency example** (decision 2) goes beyond B2, which names only the time example.
3. **"Hear it" was tested by script only.**
   - The run-through checked that it creates no audio context unpressed, plays and stops on a press, and stays silent under Lock In.
   - Nobody listened to the tones. Headless Chrome has no speakers.
4. **Not tested against the live database.** The run-through used a local static server with progress kept on the device, so saving progress to an account wasn't exercised. The live suites weren't run, per CLAUDE.md.
5. **A screen reader was not used.** Accessible names, live regions and keyboard paths were checked by script only.
6. **Ski topic pages** list the lab under "Also in …". This is the standard behaviour for an MTB lab; nothing Ski-specific was built.

## 7. Owner actions

- **Re-run in the Supabase SQL Editor:**
  - `supabase/curriculum.sql`
  - `supabase/catalog.sql`
  - `supabase/rewards.sql`
- **Nothing is committed.** Commit when you're ready, after the review.
- **Next step:** `review-mathlete-lesson physics-u10-oscillations-waves-and-sound`.
