---
slug: physics-u11-electricity-magnetism-and-the-e-mtb
stage: implementation
status: complete
previous: lesson-specifications/approved/physics/physics-u11-electricity-magnetism-and-the-e-mtb.md
---

# Implementation report: Electricity and Magnetism (End of Line)

Mathlete MTB · Physics · Unit 11 · lab id `end-of-line` · `learning-lab/end-of-line/` · built 2026-12-18 to 2026-12-19

## 1. Gate check

- **The spec:** `lesson-specifications/approved/physics/physics-u11-electricity-magnetism-and-the-e-mtb.md`, `status: approved`, approved by the owner on 2026-12-18. Approval note: "Gate B in chat: 'approve the End of Line spec for Physics Unit 11'. Approved as written; the open questions keep their drafted defaults…".
- **Read in full:** yes, Part A and Part B (1749 lines).
- **Not already built:** no implementation report existed for this slug.
- **Later owner decisions applied:**
  - Plain curriculum names (2026-12-18): lessons and badges are named after their topics; the finals, reports and challenge badges are "Unit N …".
  - The unit title "Electricity and Magnetism" (2026-12-19) is the lab's student-facing title.

## 2. Spec verification (before coding)

The spec's A10.1 script was extracted unchanged and run from the repository root with `--show`. Its output is identical to the spec's printed A10.2: a `diff` found no differences. It ends `Checks: 2803 passed, 0 failed.` The A10.3 choice check gave `A7 rows 177, choice rows 40. Checks: 943 passed, 0 failed.`

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| Pack 10S5P: V, Ah, Wh, kg, r | 36 V, 21 Ah, 756 Wh, 3.5 kg, 0.040 Ω | 36, 21, 756, 3.5, 0.04 | A10.1 script; `test-end-of-line` Part 2 through `electric.js` | yes |
| Pack charge and energy | 75,600 C; 2.72 MJ | 75600; 2,722,000 J | same | yes |
| Peak and rated current | 16.7 A; 6.94 A | 16.67; 6.944 | same | yes |
| Terminal voltage at the peak | 35.3 V | 35.33 | same | yes |
| Main cable, thick and thin | 6.88 mΩ; 34.4 mΩ | 0.00688 Ω; 0.0344 Ω | same | yes |
| Grains 2.0 and 3.0 pC at 1.0 mm | 53.9 nN | 53.94 | same | yes |
| Climb power; electrical; current | 436 W; 312.5 W; 8.68 A | 436.1; 312.5; 8.681 | same | yes |
| Descent ceiling | 81.7 Wh (10.8%) | 81.67; 10.80 | same | yes |
| Pulses at 25 km/h | 2.99 Hz | 2.986 | same | yes |
| Cable field at 1.0 cm | 333 μT | 3.333 × 10⁻⁴ T | same | yes |
| Model coil torque; generator peak | 1.2 N·m; 4 V | 1.2; 4 | same | yes |
| Blue LED: f, photon | 667 THz; 2.76 eV | 6.667 × 10¹⁴; 2.76 | same | yes |
| Engineer climb; T-36 XL | 58.5 Wh; 907.2 Wh, 33.3 mΩ, 100.7 kg | 58.52; 907.2, 0.03333, 100.7 | same | yes |
| Final rounds A–D (12 items × 4) | A7 table | all keys and traps recomputed | Part 1 and Part 2 | yes |
| Practice spaces | 36, 24, 20, 18, 16, 11 sheets | the same | Part 1 and Part 2 | yes |
| The brief's classroom numbers (§6) | 27 values | all within 0.6% | Part 1 | yes |

**Corrections found:** none. No spec number was wrong.

**Five overlaps in the spec's own numbers.** None is an error, so all five are kept as written. The test names each one and fails if a new one appears.
- **`e-pt-zero`:** the answer (1.0 mm) sits beside the prompt's 1 pC grain.
- **Three grain practice sheets** give 8.99 nN, the same digits as k in the prompt: 1 & 1 pC at 1.0 mm; 2 & 2 pC and 1 & 4 pC at 2.0 mm. The spec changed the main item for this reason (its open question 2), but these sheets keep it.
- **The 36 V across 6 Ω practice sheet** gives 6 A.
- **The pack workbench card's 13S3P example (590 Wh)** sits within 1% of `e-pk-terminal-power` (589 W), though the units differ.
- **The rated 250 W (F27)**, shown throughout Lesson 4, equals `pw-charge-fast`'s answer (250 W, F19).

## 3. What was built

The student is the electrical test engineer at the fictional Tarnwell Cycles. They take the fictional T-36 e-MTB through six stations with the line lead, Dele Okoro (they/them), and the painter, Tomas Ferrand (he/him). The lab runs on the kit's mission shell.

**Structure:**
- Levels: Explore, Apply and Engineer (default Apply).
- Six lessons named after their topics:

| Route | Lesson |
|---|---|
| `#paint` | Charge and Electric Fields |
| `#harness` | Current, Resistance, and Ohm's Law |
| `#pack` | Series and Parallel Circuits |
| `#power` | Electrical Power and Energy |
| `#motor` | Magnetism, Motors, and Generators |
| `#radio` | Electromagnetic Waves and Light |

- Each lesson has an optional Engineer bench (three items).
- The optional **Engineer challenge: the T-36 XL** (`#xl`, 10S6P) has eight parts and a note. All six benches plus the XL earn the **Unit 11 Challenge** badge.
- The **Unit 11 Final** has 12 items in four rounds and passes at 10 of 12 on the first try.
- The **Unit 11 Report** is one Letter page built from saved answers. An Engineer page is added once the challenge is done.

**The question bank:**
- 152 graded questions: 86 number or quantity items, 40 choices, 18 bench items and 8 challenge parts. Seven written answers are on top.
- Six practice spaces.
- Nine slip groups.
- 23 workbench cards and a prefix card.

**Benches:** paint booth with traced field lines; harness; V–I tester; pack builder; series and parallel network; power board with a climb strip and gauge; cable compass; wheel-magnet pulse bench (no control changes the signal); motor with animation; coil and generator; descent ceiling; spectrum strip; radio check; XL comparison table.

**Answers are held back (B3):**
- A bench reading inside the answer window of an unanswered item on that bench's list (`UNLOCK`) is locked until the item is answered or its solution is shown (`logic/unlock.js`).
- Questions whose prompt or hints quote another item's answer wait for that item (`GATES`).

**Kit:**
- `lesson-kit/electric.js` is new (with `scripts/test-electric.mjs`).
- `quantity.js` gained the electrical units. mΩ is accepted as milliohm, and webers are spelled as prefix + `wb`, so check-site's whiteboard rule stays strict.

**Decisions within the spec's latitude:**
- Harness and cable currents are buttons with set values, including the 16.7 A peak, rather than a continuous slider.
- The spectrum slider shows the band name, so it doesn't give away 667 THz.
- The V–I tester is drawn with `plot.js`.
- The descent board's loss shares are illustrative, and labelled so.

## 4. Every file created or modified

**Created**

| File | Why |
|---|---|
| `learning-lab/end-of-line/index.html`, `main.js`, `end-of-line.js` | the page, the site link (progress, breadcrumbs, media spaces) and the lessons on the mission shell |
| `learning-lab/end-of-line/logic/model.js` | model values, facts, the five disclaimers, references, careers, worked examples, practice spaces, final rounds, `UNLOCK` |
| `learning-lab/end-of-line/logic/questions.js` | the computed question bank, misconceptions, slip groups, missions, practice, final, gates, question kinds |
| `learning-lab/end-of-line/logic/unlock.js` | locked readings and gates |
| `learning-lab/end-of-line/logic/workbench.js` | 23 workbench cards, prefix card |
| `learning-lab/end-of-line/components/labs.js` | the benches |
| `learning-lab/end-of-line/components/sheet.js` | drawings and the Unit 11 Report |
| `learning-lab/end-of-line/styles/end-of-line.css` | scoped under `.eol`; one-page print |
| `learning-lab/video-spaces/labs/end-of-line.js` | eight media spaces |
| `learning-lab/lesson-kit/electric.js`, `scripts/test-electric.mjs` | the kit's electricity module and its tests (committed earlier by the owner) |
| `scripts/test-end-of-line.mjs` | the lab's tests |
| `docs/END-OF-LINE.md` | build write-up |
| `lesson-specifications/reports/physics-u11-electricity-magnetism-and-the-e-mtb-implementation.md` | this report |

**Modified by hand**

| File | Why |
|---|---|
| `learning-lab/lesson-kit/quantity.js` | electrical units (earlier units committed by the owner); uncommitted: the weber spelling change for the whiteboard check |
| `content/classes/activities.mjs` | `END_OF_LINE` map and the activity entry |
| `learning-lab/video-spaces/spaces.js` | lab file added to `LAB_FILES`; the six Unit 11 topic spaces removed from `TOPIC_SPACES` (0 uploads in `lesson_videos`, checked 2026-12-19) |
| `supabase/rewards.sql` | activity row and `end-of-line.final`, in the inserts and the plain-names update block |
| `scripts/check-site.mjs` | `LABS` entry and the lab's checks (disclaimers and placements, topic links, brands, workaround words, wheel bench, model on the kit, `electric.js`, report), plus the kit-coupling names |
| `scripts/test-video-spaces.mjs` | its look-up example used `phys1.circuits`, a Unit 11 topic space that moved into the lab; it now uses `phys1.capstone` |
| `curriculum/mtb-research/used-concepts.md` | the lab's row; the night-lighting candidate notes the headlight is now used |
| `docs/MEDIA-SPACES.md` | Unit 11's hand-written topic spaces moved into the lab |

**Generated** (by `build-classes`, `build-catalog`, `build-mistakes`, `build-knowledge-base`):
- `classes/index.html`, `classes/physics/index.html`, the six Unit 11 topic pages and `experimental-design` (its "nearby topics" wording), `classes/topic-index.json`
- the six Ski Unit 11 topic pages and `ski/classes/physics/index.html` ("Also in MTB")
- `index.html` (course cards), `js/assignables.js`
- `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/mistakes.sql`
- `curriculum/course-map/physics.md`, `curriculum/lesson-library/index.md`, `curriculum/mtb-research/sources.md`, `curriculum/standards/index.md`

**Not changed:**
- `js/progress.js`: `other-unit` already has a name in the kit's mistake list, so `docs/MISTAKES.md` treats it as a named mistake. Adding it to `NO_REASON` would be wrong.
- `content/classes/curriculum.mjs`: the topic hooks are unchanged, as B1 says.

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Spec script | A10.1, extracted | `Checks: 2803 passed, 0 failed.` (output identical to A10.2); choice check `Checks: 943 passed, 0 failed.` |
| Lab unit tests | `node scripts/test-end-of-line.mjs` | `Checks: 2878 passed, 0 failed.` |
| Kit | `node scripts/test-electric.mjs` · `node scripts/test-quantity.mjs` | `44/44 passed` · `241/241 passed` |
| Media spaces | `node scripts/test-video-spaces.mjs` | `36 passed, 0 failed.` |
| Mistakes | `node scripts/test-mistakes.mjs` | `23 passed, 0 failed` |
| Builders | `build-classes` · `build-catalog` · `build-mistakes` · `build-knowledge-base` | `wrote 550 files (classes/, supabase/curriculum.sql, the home page's course cards)` · catalog written · `wrote supabase/mistakes.sql: 2004 names; every code named` · `knowledge base: 6 course maps, 48 activities in the library, 411 references indexed` |
| Site checks | `node scripts/check-site.mjs` | `966/966 checks passed.` (the lab's 17 checks below) |
| Offline unit suites | every `scripts/test-*.mjs` except the 12 live-Supabase suites | 73 run, all exit 0 (see below) |
| Browser run-through | puppeteer-core with local Chrome, local static server (refuses `private-content`, `.env`, `photo-packs`), 1280 and 390 px | no page or console errors on any route; no sideways scroll at 390 (see below) |
| Screenshots reviewed | the opening and lessons at both widths; the report PDF | report prints 1 Letter page plus the Engineer page |

**check-site, the lab's lines (pasted):**
```
PASS  Electricity and Magnetism styles are all scoped under .eol, braces balanced
PASS  Electricity and Magnetism module doesn't depend on the site (only its page connects it)
PASS  Electricity and Magnetism page loads progress tracking in order, then the kit and mission-shell styles, then its own, then the module
PASS  Electricity and Magnetism runs on the shared mission shell
PASS  Electricity and Magnetism practice sets are wired the way the shell expects
PASS  Electricity and Magnetism never builds HTML from strings
PASS  Electricity and Magnetism question kinds are registered in supabase/curriculum.sql (177)  (lab: 177 | sql: 177)
PASS  Electricity and Magnetism is linked from its home topic and a related one
PASS  Electricity and Magnetism earns lab XP on certification, and its final counts as an assessment
PASS  Electricity and Magnetism carries its five disclaimers word for word (fiction and model values, battery safety, the legal limit, the powder gun, models not predictions)
PASS  Electricity and Magnetism shows the disclaimers where the spec says: …
PASS  Each Physics Unit 11 topic page opens Electricity and Magnetism at its own lesson, listed first
PASS  Electricity and Magnetism names no brand outside its REFS (spec B6): not Bosch, PowerTube, Molicel, BMZ, CONGER, Nordson, Encore, Gema, PPG, SON, Schmidt, Garmin, Shimano or Cyclingnews
PASS  Electricity and Magnetism has no speed-limit workaround words anywhere (spec B6), and its wheel bench has no control that changes the speed signal
PASS  Electricity and Magnetism computes every key from the model with the kit (electric.js, kinematics.js, circular.js), checks bench readings against unanswered items (unlock.js), and answers in the kit's electrical units
PASS  Electricity lives in the kit (electric.js), pure, naming no lab, with no eval
PASS  Electricity and Magnetism's report points on to Unit 12
966/966 checks passed.
```

**Offline suites (last line of each, all exit 0):**
```
test-assist-mode: Assist Mode: 1922 passed, 0 failed.      test-berm-lab: 67/67 passed
test-bike-park-blueprint-lab: 66/66 checks passed.         test-calculator: 155 passed, 0 failed.
test-carve-lab: 83/83 passed                               test-center-line: Center Line: 124 passed, 0 failed.
test-circles: 37 passed, 0 failed.                         test-circular: 25/25 passed
test-congruence: 28 passed, 0 failed.                      test-coords: 38 passed, 0 failed
test-cycle-count: 53 passed, 0 failed.                     test-drawing-board: 51/51 checks passed.
test-dream-line-goes-pro: 86/86 checks passed.             test-dream-line-project: 90/90 checks passed.
test-electric: 44/44 passed                                test-end-of-line: Checks: 2878 passed, 0 failed.
test-enduro-route-lab: 71/71 checks passed.                test-energybars: 22/22 passed
test-float: 68 passed, 0 failed                            test-fluids: 30 passed, 0 failed
test-frame-by-frame: 190/190 passed                        test-frame-the-line: 96/96 checks passed.
test-glacier-to-valley: Checks: 1369 passed, 0 failed.     test-good-vibrations: Checks: 2543 passed, 0 failed.
test-halfturn: 59 passed, 0 failed.                        test-hot-rotor: Checks: 3395 passed, 0 failed.
test-intro-to-physics: 87/87 passed                        test-jump-lab: 42/42 passed
test-kinematics: 41/41 passed                              test-landing-zone: 60 passed, 0 failed.
test-lap-map: 198/198 checks passed.                       test-lift-line: 54/54 checks passed.
test-logic: 23 passed, 0 failed.                           test-map-the-line: 82/82 checks passed.
test-mistakes: 23 passed, 0 failed                         test-newtons-laws: 97/97 passed
test-panel-point: 64/64 checks passed.                     test-pilot-report: 24/24 checks passed.
test-project-evolve: 72/72 checks passed.                  test-pump-track-architect: 36/36 checks passed.
test-pump-track-lab: 48/48 checks passed.                  test-quad-sheet: 58 passed, 0 failed.
test-quantity: 241/241 passed                              test-race-day-workshop: 92/92 checks passed.
test-race-intelligence-lab: 54/54 checks passed.           test-ride-systems-lab: 70/70 checks passed.
test-rotation: 43 passed, 0 failed                         test-runoff: 195/195 checks passed.
test-slope-lab: 161/161 passed                             test-soft-landings: 191/191 passed
test-solids: 29/29 checks passed.                          test-speed-by-design: 44/44 checks passed.
test-speed-without-pedals: 169/169 passed                  test-spin-theory: 72 passed, 0 failed
test-split-report: 42/42 checks passed.                    test-sports: 57 passed, 0 failed
test-stats-kit: 31/31 checks passed.                       test-story: Our Story: 34/34 checks passed.
test-suspension-systems-lab: 48/48 checks passed.          test-teacher-guide: 66/66 checks passed.
test-thermal: 19/19 passed                                 test-trail-dynamics-lab: 49/49 checks passed.
test-trailhead-count: 289/289 checks passed.               test-two-bodies: 73/73 passed
test-uplift: 124/124 checks passed.                        test-vec: 17/17 passed
test-video-spaces: 36 passed, 0 failed.                    test-visual-researcher: 57 passed, 0 failed.
test-waves: Checks: 28 passed, 0 failed.                   test-wayfinder: 66 passed, 0 failed.
test-wheel-bench: 198/198 checks passed.                   test-whiteboard: 242/242 checks passed.
test-wrap-lab: 43/43 checks passed.
```
Not run (live Supabase, per CLAUDE.md): test-access, test-assignments, test-class-students, test-classes, test-coaching, test-library, test-organizations, test-progress, test-rewards, test-signup, test-teacher-curriculum, test-whiteboard-live.

**Browser run-through.** All runs were at 1280 and 390 px, with no errors in any of them.
- **Every route:** start, board, the six lessons, xl, final, extension, report.
  - No page errors, no console errors and no sideways scroll at 390 px.
  - The only network misses were 404s for the git-ignored `js/supabase-config.js` (absent from the checkout, not part of the lab).
- **Interactions:**
  - Answering `pt-force` with "53.9 nN" is marked right first try, focus stays in the card, and the force reading unlocks while the field reading stays locked.
  - `hn-time` waits until `hn-ah-c` is answered ("75600 C").
  - The 10S5P preset's readings all stay locked.
  - Arrow keys on the spectrum strip jump between markers, with focus kept on the slider.
  - The Blue LED preset keeps frequency and photon energy locked.
  - The XL table fills its placeholders.
- **Report:** every answer saved and long written answers: one Letter page, plus the Engineer page once the challenge is done. Written answers are cut to four lines on paper.
- **Site:**
  - The Physics course page shows the Unit 11 card as "Electricity and Magnetism", with links to its six lessons.
  - `classes/physics/circuits/` lists the lab first. Its link opens `learning-lab/end-of-line/?from=classes%2Fphysics%2Fcircuits%2F#pack` at "Series and Parallel Circuits".
  - The breadcrumb reads Courses › Physics › Electrical Power and Energy › Electricity and Magnetism, and Exit returns to the circuits page.

## 6. Incomplete or not verified

- **Live database:** no SQL was run. The live suites, including test-rewards, were not run.
- **Browser coverage:** the run covered every route plus targeted interactions; it was not a complete answer-by-answer student run-through. Ski "Also in MTB" placement is covered by check-site, not looked at in a browser.

**Deviations from the spec, for the review:**

1. **Plain names (owner, 2026-12-18 and 2026-12-19).** Route ids are unchanged.

   | Spec name | Built as |
   |---|---|
   | Paint Booth, The Harness, Pack Room, Power Budget, Motor Bench, Radio Check | the six topic titles |
   | Badges: Field Reader, Harness Tester, Pack Builder, Power Budgeter, Motor Mind, Signal Checker | the topic titles |
   | Line Certified | Unit 11 Final |
   | Sign-Off Sheet | Unit 11 Report |
   | Line Engineer | Unit 11 Challenge |
   | Line Change | Engineer challenge: the T-36 XL |
   | The lab's title, End of Line | Electricity and Magnetism |
   | rewards.sql "End of Line: Line Certified" | "Electricity and Magnetism: Unit 11 Final" |

2. **Eight media spaces, not seven:** the site rule adds one on the opening page.
3. **Workbench cards** say some answer numbers in words instead of printing them, where A6's text quotes an answer (6.94 A, 75,600 C, 81.7 Wh, 11% and others).
4. **The paint bench shows locked readings** (B3) where A6 said it shows no values.
5. **The network board's branch currents** stay locked until `pk-par-i` is answered.
6. **Six choice items had only a code for some wrong options** (`kc-pt-2`, `kc-mt-3`, `rd-hop`, `rd-energy-device`, `kc-rd-2`, `kc-rd-4`). Each such option now has its own feedback line (B7 #4).
7. **Gates added beyond the spec's list:** `e-pw-climb-wh` waits for `pw-motor-elec`; `ch-range`, `ch-charge` and `ch-regen` wait for `ch-wh`. Their prompts or hints quote those answers.
8. **The Engineer report page** appears only once the challenge is complete.
9. **Kit limitation, unchanged:** answer boxes don't read "× 10⁻¹⁹"-style input. Quantity boxes accept e-notation ("4.42e-19 J"); number boxes take plain decimals.
10. **The Unit 11 Challenge badge** is the lab's own, as for the other Physics labs, not a database achievement.

## 7. Owner actions

- **SQL to approve, then re-run in this order:**
  1. `supabase/curriculum.sql`
  2. `supabase/catalog.sql`
  3. `supabase/rewards.sql`
  4. `supabase/mistakes.sql`
- **Commit:** the lab, its tests and docs, the wiring and the generated files above. Nothing has been staged or committed. `curriculum/mtb-research/jump-design-lab.md` and the Teacher Curriculum files in the working tree are other work, not this build.
- **Decide:** whether to keep the five number overlaps in §2 (recommended: keep; all are the spec's own numbers).
- **Next step:** `review-mathlete-lesson` for this slug.
