---
slug: physics-u8-fluids-pressure-and-hydraulics
stage: review
verdict: fail
previous: lesson-specifications/reports/physics-u8-fluids-pressure-and-hydraulics-implementation.md
reviewed_on: 2026-12-14
---

# Review: Glacier to Valley

**Spec:** `lesson-specifications/approved/physics/physics-u8-fluids-pressure-and-hydraulics.md` · **Lab:** `learning-lab/glacier-to-valley/` · **Rubric:** `curriculum/review-rubric.md`

**Who reviewed it:** a separate session from the one that built the lab. Every number was recomputed with this review's own scripts, kept in the scratchpad:
- `review/review-math.mjs`: independent formulas, keys, traps and answer checking
- `review/review-kinds.mjs`: tracking and skills
- `review-walk.mjs`: the browser walk-through

The builder's tests, its browser script (`gtv-e2e.mjs`) and the implementation report were not relied on.

**Gate check:** the implementation report exists with `status: complete`. No earlier review existed.

## Summary

| # | Category | Rating | Key evidence |
|---|---|---|---|
| 1 | Mathematical accuracy | PASS | My own formulas, written from the spec's A5 text and not from `fluids.js`, match all 38 A10 values. They also match the lab's key on all 61 graded A7 items, all 195 practice sheets and all 4 final rounds (44 number items). The spec's A10.1 script also reproduces: 1325/0. |
| 2 | Answer keys and checking | NEEDS REVISION | Every item was checked:<br>- each choice has exactly one right option<br>- every trap returns its own code and feedback, and none sits in its answer's window<br>- all 112 trap values printed in spec A7 match the lab's<br>- the 3-figure form and the other units are accepted (kPa, bar, psi, MPa, N/m², cm², cm2, mL, cc, g/mL, kg/m³)<br>- a missing unit returns `no-unit`; a wrong-kind unit returns `wrong-unit`<br><br>But hint 2 gives the final's answer in round A's `f-fk-port` (I2), and in 9 of the 54 Port table sheets (N1). |
| 3 | Instructional quality | **FAIL** | All four lessons follow the framework's sequence, and difficulty rises. But **the damper bench teaches the wrong physics (B1):** closing ports makes the damping-force bar *shorter*. |
| 4 | Sport authenticity and honesty | PASS | Every real-world quote in `model.js` matches the brief's sources: NASA, the Alpe d'Huez page, BIKE magazine, OpenStax §11.6, NIST densities, USGS and both O*NET pages were all opened today. The six B6 disclaimers are where B6 puts them (browser-checked). No brand names, and no setup, riding or service advice. |
| 5 | Curriculum alignment | NEEDS REVISION | `questionKinds()` gives 98 kinds. They match `activities.mjs` one-to-one, with 0 skill mismatches, and cover all 15 Unit 8 skills. The topic pages link `#gate`, `#squeeze`, `#lift` and `#fork`. But the generated knowledge base is stale: the course map says `#start`, and the lesson library has no spec or write-up links (I1). |
| 6 | Functionality | PASS | Results:<br>- test-glacier-to-valley 1366/0<br>- fluids 23/0, quantity 149/149<br>- check-site 807/807<br>- every offline suite passes<br><br>In the browser:<br>- all 4 lessons answer through to their badges<br>- the reload keeps 4 of 4<br>- the final fails at 9/12 and passes at 10/12<br>- the sheet prints on 1 Letter page<br>- no page errors |
| 7 | Accessibility | NEEDS REVISION | Every bench control is labelled. The lift ride moves 100 m per arrow key. Tab reaches the Squeeze button, with a 3 px focus outline. Reduced motion freezes the damper and brake benches, with arrows instead of motion. No sideways scroll at 390 px. But at 390 px the drawings' labels are about 5 CSS px (I3). |
| 8 | Student experience | PASS | One coherent story, from the tire gauge to the damper, ending in a sheet the student made. The tone is encouraging. There are a few nits (N5–N10). |

**Overall verdict: FAIL.** Category 3 fails because of B1: a bench a student is asked to explore shows the opposite of the physics the lesson teaches. The fix is one line. Everything else is NEEDS REVISION or better.

## Findings (most severe first)

Confidence: **high** means reproduced in the browser or by script; **medium** means read from the code and reasoned.

| # | Severity | Category | Where | What's wrong | Concrete failing case | Suggested fix |
|---|---|---|---|---|---|---|
| B1 | **blocker** (high confidence) | 3 (and 4) | `learning-lab/glacier-to-valley/components/labs.js:271` (`damperSvg`, `force = … * Math.sqrt(portRatio(1) / r) …`) | `portRatio(1) / r` equals the number of open ports, so the illustrative force bar grows with *more* open ports. Physically, and by the lab's own teaching, it's the reverse. F10: "the size of the orifice directly affects how much oil can get through at a given pressure". The course map's hook: "The smaller the port … the harder it resists". `fk-three` and `fk-force` teach that less port area means faster oil and more pressure. A student who closes ports on the bench learns that a smaller orifice damps *less*. | Damper bench, "Hard hit: 2 m/s":<br>- 4 ports open: force bar **216.5 px**<br>- 1 port open: **113.9 px**<br><br>Measured in the browser. Screenshots: `review/shots/03-damper-4ports.png` and `03-damper-1port.png`. | Use `Math.sqrt(r / portRatio(4))`, or simply `r / portRatio(4)` capped, so fewer ports make a longer bar. Add a unit or browser check that the bar at 1 port is longer than at 4. Update the description at `labs.js:306` ("fewer ports … make it longer"). |
| I1 | important (high) | 5 | `curriculum/course-map/physics.md:708`; `curriculum/lesson-library/index.md:47` (both generated) | `build-knowledge-base.mjs` wasn't re-run after the mission rename and the write-up. The course map still routes Lesson 1 to `#start`, which opens the shell's opening page, not Lesson 1. The lesson library shows "—" for both the spec and the write-up, although both exist. | File times: course map 08:30:43, `activities.mjs` 08:35:39 and `docs/GLACIER-TO-VALLEY.md` 08:44:34. The implementation report lists these files as regenerated. | Re-run `node scripts/build-knowledge-base.mjs`, then confirm `#gate` and the spec and docs links appear. |
| I2 | important (high) | 2 | `learning-lab/glacier-to-valley/logic/questions.js:442` (`f-fk-port` hints) | Hint 2 prints the computed area ratio. When the shaft speed is 1.0 m/s, the ratio *is* the answer. The final counts answers right "on the first try, hints allowed" (`missions.js:119`), so on the certification the hint hands over the answer. | Final round A: "A 14 mm piston moves at 1.00 m/s … 3 ports of 1.2 mm". Hint 2 reads "Ratio: 14² ÷ (3 × 1.2²) = 45.4", and the answer is 45.4 m/s. | Make hint 2 the method ("Ratio: d² ÷ (n × d_p²)") and move the number to hint 3. Or change round A's speed to, say, 1.5 m/s (68.1 m/s, outside every other key's window); that's a spec change. |
| I3 | important (high) | 7 | `learning-lab/glacier-to-valley/styles/glacier-to-valley.css` (`.gtv-svg-small` 11px, `.gtv-svg-tiny` 10px), all five benches | At 390 px each drawing is about 288 CSS px wide, from a 640 to 780 unit viewBox. The 11 px labels render at about **5 CSS px**, unreadable on a phone. The implementation report flagged this (§6). | `review/shots/14-390-brake.png`: "master stroke", "each pad", "caliper: two pistons a side" and "rotor" are about 5 px. `14-390-damper.png`: "F10 says the force rises…" is smaller still. | Below about 600 px, enlarge the label classes in the viewBox (for example `@media (max-width: 600px) { .gtv .gtv-svg-small { font-size: 18px } … }`), or let the drawings scroll inside `.gtv-view` at a minimum width of about 560 px. |
| N1 | nit (high) | 2 | `questions.js:353` (`p-fk-flow` hints) | The same pattern as I2, in practice: at v = 1.0 m/s, hint 2's area ratio is the answer. | 9 of the 54 Port table sheets. For example, sheet #1 (14 mm, 4 ports, 1.0 m/s): hint 2 "… = 21.8", answer 21.8 m/s. | The same fix as I2: put the ratio's value in hint 3. |
| N2 | nit (high) | 2 | `learning-lab/glacier-to-valley/glacier-to-valley.js:58` (the "answers have units" note) | The note's examples include **3.00 m/s**, which is the final's round A `f-fk-cont` key. It isn't on the final's page, but it's the pattern the Unit 7 review's I1 asked labs to avoid. Its other values (125 kPa, 1.25 bar, 15.0 cm², 45.0 mm³, 1.50 g/cm³, 900 N) and the four new kit examples equal no key (checked against all 61 lesson keys, 195 sheets and 4 rounds). | `review-math.mjs`: "Shown example values that equal a key: 3 m/s = key of f-fk-cont/R1". | Use, say, 2.50 m/s, and add the note's values to the lab test's no-clash check. |
| N3 | nit (high) | 2 | `learning-lab/lesson-kit/quantity.js:85–94` (`GROUPED`, `parseQuantity`) | Spec B7 #3 says `sg-patch` accepts "0.003 27 m²". With a space inside the decimals it reads as "unreadable", which isn't counted. The lab's own hints and solutions write decimals that way ("0.003 00 m²", "0.002 50 m²"), so a student copying the style is told to "Type a number and its unit". | `checkQuantity(sg-patch, '0.003 27 m²')` → `unreadable`. "0.00327 m²" is accepted. | Either join digit groups after a decimal point in `parseQuantity` (a kit change), or write the lab's hints without the spaces. |
| N4 | nit (medium) | 3 | `labs.js:270` (damper dots) and the description at `labs.js:306` | The description says the dots move "in the continuity ratio (slowed for the screen)". The fast dots move at r/4 of the slow dots' speed, capped at 120. | At 4 ports the drawn speed ratio is about 7 : 1; the model's is 28.4 : 1. | Say "faster, though not to scale", or draw the true ratio with a wider cap. |
| N5 | nit (high) | 8 | `labs.js:95` (patch bench bars) | The label "+ the air outside (the valley)" runs past the drawing's right edge at the default 588 N and 1.80 bar. | `review/shots/07-patch-abs.png`: "(the valley)" is cut off; at 390 px "(the va" shows (`13-390-gate.png`). | Anchor the label at the end (`gtv-end`, x = 630), or put it under the bar's start. |
| N6 | nit (high) | 8 | `labs.js:191–192` (lift ride) | At "Start" the cable car and the "start (glacier)" label sit at the drawing's top edge, and the label is clipped. | `review/shots/04-lift-start.png`. | Add about 30 units of headroom (shift `Y` down), or put the label beside the summit. |
| N7 | nit (high) | spec vs build | `learning-lab/glacier-to-valley/components/sheet.js:56` | Spec A9 asks the sheet's Air section for "ρgh vs the model (`lf-rhogh-long`)". It's missing. The build adds `lf-abs`, `sg-abs`, `sq-piston-f`, `lf-buoy-v` and `fk-three`, and groups all six disclaimers in one block instead of beside each section. The implementation report doesn't list this. | The Pressure Sheet's "The lift" block has five rows, none of them ρgh. | Add `row('ρgh over the climb (vs the model)', A('lf-rhogh-long'))`. The extra rows and the grouped disclaimers are acceptable. |
| N8 | nit (high) | 8 | `questions.js:195` (`sq-caliper-area` solution) | The solution repeats itself. | It reads "254 mm² (254 mm²)." | Use `π × 9² ≈ 254 mm²`. |
| N9 | nit (high) | 8 | `content/classes/activities.mjs:1688` ("3 hours"); `glacier-to-valley.js:204` ("about 3 hours") | Spec A1 says about 2¾ hours (4 × 35 + 20 + 10 = 170 min). | — | Use "2¾ hours". |
| N10 | nit (high) | 8 | `glacier-to-valley.js:162` and the shared report blocks | Small polish:<br>- Spec A4 puts the careers "on the completion screen and on the Pressure Sheet"; the build puts them at the end of Lesson 4 and on the sheet.<br>- The report lists slips twice: B4 says "Slips appear once, grouped", but the kit's "Mistakes that came up" sits below "Slips by kind".<br>- The report's "Questions needing more practice" shows raw ids ("Final certification: f-sg-units").<br>- The sheet says "Start 3330 m" while the opening says "3,330 m". | `review/shots/12-report.png`, `11-sheet.png`. | Accept the careers placement, or add the careers to `FINAL.doneLede`'s screen. Suppress the duplicate mistake list (`reportBlocks` option) and give the final ids labels. Write `H_TOP.toLocaleString('en-US')` on the sheet. |

## Spec vs build

| Spec section | Built | Deviation and status |
|---|---|---|
| A1 metadata | Lab id, story, characters (Sacha they/them, Inès she/her) and badges as specified | Time estimate (N9) |
| A2 objectives | Objectives listed per lesson; all 15 skills tracked | none |
| A3 prerequisites | Handled in the workbench cards (πr² from the diameter, unit steps, the NASA formula bracket first) | none |
| A4 context | Every quoted fact matches the brief and the live sources (see the evidence log) | Careers placement (N10) |
| A5 model | `model.js` on `fluids.js`; every A5 table value matches my independent formulas | none |
| A6 lessons | All ten framework steps in each lesson: hook, objectives, workbench, predict, worked example, bench, guided items, knowledge check, practice, badge. | Lesson 2's two predictions are merged into one four-option choice (clamp × travel). Equivalent; **acceptable** (not listed in the implementation report). |
| A7 bank | All 82 A7 ids, including 4 written, with the spec's answers. All 112 printed trap values and codes match. | Knowledge-check hints were written by the build (A7 gives none); none gives the answer before the third. **Acceptable.** |
| A7 sheets | Counts 42, 45, 54 and 54, in their spaces; every key equals my formula | N1 |
| A7 final | 12 items × 4 rounds; all 44 number keys equal the Rounds table at 3 figures; 12 distinct skills per round | I2 |
| A8 misconceptions | 45 codes in use, each named and in exactly one slip group | none |
| A9 mastery | Pass at 10 of 12 on the first try (hints allowed, the kit's `firstTry` rule); the sheet built from saved answers | N7 (a missing sheet row). Note that the kit counts a hinted first try, which is why I2 matters. |
| B1 placement | Home `phys1.fluids`; the four topic pages, MTB and Ski "also in MTB", link `#gate`, `#squeeze`, `#lift` and `#fork` | **Deviation 1 (`#gate` for `#start`): acceptable.** `start` is the shell's opening route, and the rename was forced. The knowledge base wasn't regenerated (I1). |
| B2 reuse and kit | `fluids.js` (new; names no lab; g as a parameter) and `quantity.js` (pressure, area, volume and density, plus the digit-power rule `cm2` → cm²) | The digit-power rule wasn't named in B2. It's harmless for existing units (quantity 149/149 and every lab suite pass) but needs your kit sign-off. Note N3. |
| B3 interactives | Five benches with B3's controls and presets; no bench prints a value a question asks for | B1, N4, N5, N6.<br>- **Deviation 2** (square-root arrow scale): **acceptable**. B3 says "to scale", and the description says square-root.<br>- **Deviation 3** (the spacer's water reading, 34.00 g, derived): **acceptable**.<br>- **Deviation 5** (a fixed-width oval; its area is to scale): **acceptable**. |
| B4 progress | 98 kinds; `activities.mjs` maps all of them; rewards rows for the activity and the final (12 ids); check-site entries; a `used-concepts.md` row | I1, N10 |
| B5 visuals and accessibility | Original line art, no photos or brands; words and arrows as cues; a kind hint under each box | I3 |
| B6 disclaimers | All six, word for word, where B6 says. Browser-checked on the opening, the four lessons and the sheet. | **Deviation 4** (`SETUP_NOTE` also on the lift ride): **acceptable**. |
| B7 acceptance | Items 1, 2 and 4–13 met. Item 3 is met except the spaced "0.003 27 m²" (N3). Item 7 is met (no bench prints an answer). | N3 |
| B8 non-goals | No settings, technique, service or race tips; the pitch-over item says "never a target" | none |

## Evidence log

**1. My independent math and answer script** (`review/review-math.mjs`; formulas written from spec A5, not imported from `fluids.js`):

```
$ node review-math.mjs /Users/wcmalfeld/MathleteMTB/MathleteMTB-Site
Shown example values that equal a key: 3 m/s = key of f-fk-cont/R1
A10 values: 38; A7 items keyed: 61; spec trap values compared: 112; practice sheets: 195; final rounds: 4
Checks: 4648 passed, 13 failed.
FAIL B7 sg-patch 0.003 27 m²                                     → N3
FAIL p-sg-patch#27: hint 1-2 contains 20 …                        → false alarm ("200000 Pa" contains "20")
FAIL p-fk-flow#1/#7/#13/#19/#25/#31/#37/#43/#49: hint 2 = answer  → N1 (v = 1.0 m/s)
FAIL p-fk-flow#6: hint 1-2 contains 18 …                          → false alarm ("18²")
FAIL f-fk-port/R1: hint 1-2 contains 45.4 …                       → I2
```

**What the script checked for every quantity item, practice sheet and final item:**
- the exact key and its 3-figure form are accepted
- other units are accepted, e.g. `sg-abs`: 3.01 bar, 43.7 psi, 0.301 MPa, 301325 Pa, 2.97 atm; `sq-pressure`: 6290 kPa, 62.9 bar, 6.29 N/mm²; `sg-patch`: 0.00327 m², 3270 mm², 32.7 cm2; `lf-buoy-v`: 20 mL, 20 cc; `sg-oil`: 850 kg/m³, 0.85 g/mL
- each trap returns its own code and non-empty feedback
- no trap sits inside the answer's window
- a random wrong value is rejected
- a bare number returns `no-unit`, which isn't counted
- "… s" returns `wrong-unit`

**Number items:** the exact and 3-figure forms are accepted, each trap code is returned (`checkNumber`), and a random value is rejected.

**Choice items:** exactly one option is right, every wrong option has feedback, and no option text repeats.

**2. The spec's own A10.1 script**, extracted and run: `Checks: 1325 passed, 0 failed.`

**3. Tracking** (`review/review-kinds.mjs`):

```
kinds 98 activities kinds 98 · missing in activities: [] extra: [] · kind→skill mismatches: 0
tracked skills total 15 (density, pressure, pressure-units, gauge-absolute, pascal, hydraulic-advantage, piston-travel,
brake-chain, pressure-depth, altitude, buoyancy, continuity, viscosity, damper-flow, bernoulli = content/classes/physics.mjs)
spec ids 98 missing from kinds: [] kinds not in spec: []
codes used 45 not in a group: [] in >1 group: [] not named in MISCONCEPTIONS: [] · non-lowercase ids: []
```

The `rewards.sql` rows are present: `('glacier-to-valley', …)` and `('glacier-to-valley.final', …, array[the 12 final ids])`.

**4. The suites:**

```
node scripts/test-glacier-to-valley.mjs   → Checks: 1366 passed, 0 failed.
node scripts/test-fluids.mjs              → fluids.js: 23 passed, 0 failed
node scripts/test-quantity.mjs            → 149/149 passed
node scripts/check-site.mjs               → 807/807 checks passed.
```

Every offline suite exits 0:
- **Kit and engine suites:** test-calculator 155, test-circles 37, test-circular 25, test-class-students 28, test-congruence 28, test-energybars 22, test-kinematics 36, test-logic 23, test-rotation 35, test-solids 29, test-sports 57, test-vec 17, test-whiteboard 242
- **Lab suites:** test-assist-mode 1922, test-berm-lab 67, test-bike-park-blueprint-lab 66, test-carve-lab 83, test-center-line 124, test-cycle-count 53, test-drawing-board 51, test-dream-line-goes-pro 86, test-dream-line-project 90, test-enduro-route-lab 71, test-frame-by-frame 190, test-frame-the-line 96, test-halfturn 59, test-intro-to-physics 87, test-jump-lab 42, test-lift-line 54, test-map-the-line 82, test-newtons-laws 97, test-panel-point 64, test-project-evolve 72, test-pump-track-architect 36, test-pump-track-lab 48, test-quad-sheet 58, test-race-day-workshop 92, test-race-intelligence-lab 54, test-ride-systems-lab 70, test-runoff 195, test-slope-lab 161, test-soft-landings 178, test-speed-by-design 44, test-speed-without-pedals 169, test-split-report 42, test-suspension-systems-lab 48, test-trail-dynamics-lab 49, test-two-bodies 73, test-uplift 124, test-wayfinder 66, test-wheel-bench 198, test-wrap-lab 43

**The live suites ran by mistake (see "Changes made during review").** My loop's skip list didn't split its words under zsh, so the live suites ran too:
- test-access 21/21
- test-assignments all passed
- test-classes all passed
- test-coaching 18/18
- test-organizations 46/46
- test-signup all passed
- test-teacher-curriculum 17/17
- **test-progress 64/65**: one check failed. Its output says the test accounts and test question were removed. I didn't re-run it, so the failing check is not identified.
- test-library and test-rewards didn't run ("Needs PGlite"); test-whiteboard-live didn't run ("Needs Node 22+").

`git status` was the same before and after.

**5. Topic pages** (generated HTML; `<base href="../../../">`): `classes/physics/pressure-and-density/` links `glacier-to-valley/?from=…#gate`, `fluids/` → `#squeeze`, `fluid-statics/` → `#lift`, `fluid-flow/` → `#fork`. The Ski pages do the same under "Also in MTB". `topic-index.json` has all four routes.

**6. Browser walk-through** (`review-walk.mjs`: headless Chrome, `python3 -m http.server 8791` started as pid 7307 and stopped by that pid). Result: 49/53, with the 4 FAILs triaged below.

| Step | Result |
|---|---|
| Opening | Disclaimers 4 and 1 shown. |
| gate | 216 items answered with the practice. Trap `sg-psi` 1241 → "Fewer psi than kPa: divide.". `sg-patch` 3.27 → "Pressure in Pa (× 1000), area from m² to cm² (× 10 000).". A bare "32.7" → "Add the unit (for example cm²)." (not counted). Badge earned; both B6 notes present. |
| squeeze | `sq-pressure` 6.29 kPa → "1 N/mm² is 1 MPa, a thousand kPa."; `sq-ratio` 2 → "Area goes with diameter squared.". Badge; notes 1, 2, 3 and 6 present. |
| lift | `lf-top-gauge` 154 → "Less air outside means a higher gauge.". Badge; notes 1, 5 and 6 present. |
| fork | `fk-fast` 228 → "All four ports share the flow.". Badge; notes 1, 3 and 6 present. |
| Choice feedback | Re-checked separately: `fk-viscosity` with "density" → "Viscosity is how much a fluid resists flowing.". The walk's "Right." for `lf-which` and `fk-bernoulli` came from my script's option matching, not the lab. |
| Damper bench | **B1**: force bar 216.5 px with 4 ports, 113.9 px with 1 port. |
| Lift ride | Two ArrowRight presses take it 700 → 900 m, announced "At 900 metres: the air outside is lower, so the gauge reads higher.". |
| Controls | Every bench control is labelled. Tab reaches "Squeeze", with a solid 3 px focus outline. |
| Reload | The board keeps "4 of 4 missions · final unlocked". |
| Final, round 1 | 3 wrong: "9 of 12 right on the first try this round (the pass mark is 10)", then "Start a new round". |
| Final, round 2 | 2 wrong: "10 / 12 … CERTIFIED · GLACIER MECHANIC" (`10-final-r2-pass.png`). My text check failed only because the heading is CSS-uppercased. |
| Calculator on the final | Hidden. The "FAIL" was my selector matching a zero-height wrapper; the screenshot shows no calculator button on the final. |
| Pressure Sheet | All six disclaimers; "Glacier Mechanic: final 10 of 12, round 2."; every row filled; the written answers printed. Chrome's PDF: **1 Letter page**. |
| Report | "Slips by kind" counts Units 2, Pressure and area 1, Gauges 1, Hydraulics 1, Flow 1 (the uppercase heading again failed my regex). The mechanic's notes and the four-lesson table are present. |
| 390 px | No page scrolls sideways (opening, board, the four lessons, final, sheet, report). |
| Reduced motion | The damper is still, with "oil in the ports: fast" arrows and no pause button. The brake bench shows the squeezed frame with no animation. |
| Errors | No page errors. |

**Screenshots looked at** (in `review/shots/`): `03-damper-1port`, `03-damper-4ports` (B1), `04-lift-start` (N6), `06-brake-squeeze`, `07-patch-abs` (N5), `10-final-r2-pass` (I2's round, and the pass), `11-sheet` (N7, N10), `12-report` (N10), `13-390-gate`, `14-390-brake`, `14-390-damper` (I3).

No drawing shows a number that a question asks for. The parts box shows only the given readings, including the spacer's derived 34.00 g. The dials and bars have no values, and the graph's ticks are every 20 kPa and 500 m.

**7. Sources opened on 2026-12-14:**

| Source | What was confirmed |
|---|---|
| NASA atmosmet | "T = 15.04 - .00649 * h", "p = 101.29 * [(T + 273.1)/288.08]^5.256", "…to 11,000 meters", "…averaged and curve fit…" |
| alpedhuez.com/?p=51626 | "Mass Start at 3330 metres above sea level on the Sarenne glacier", "a finish at Allemond 2600 metres below", July 2027 dates |
| BIKE magazine | "starting point at the mountain station at 3,330 metres", "ends in Allemond at an altitude of 700 metres", the snow section "between three and four kilometres", 21 km, 2,715 m |
| OpenStax §11.6 | Both definitions and the 34 psi example, word for word |
| NIST tab1 | 2.699, 4.540, 7.874 |
| USGS | "roughly 1 gram per milliliter" |
| O*NET 49-3091.00 | "Repair and service bicycles", "Install and adjust brakes and brake pads." |
| O*NET 17-2141.00 | The summary quote |
| OpenStax §11.4, §11.5, §11.7, Ch. 11 intro, Ch. 12 intro | All resolve to their titles |

`grep -riE "brembo|sram|rockshox|fox|michelin|garmin|shimano|charger|grip2"` over the lab finds nothing.

## Not verified

- **The makers' pages** (F8–F11, F13) and the TU Delft and NBS documents weren't re-opened. They aren't linked or named in the lab, and their quotes match the brief word for word.
- **Live data:** saving to Supabase, XP and badge rows. The live suites ran by accident, but nothing lab-specific was checked live, and test-progress had one unidentified failure.
- **Keyboard:** a full keyboard-only pass of every bench. I checked labels, Tab to the Squeeze button, the lift's arrow keys and focus styling, but not each segmented control's arrow behaviour bench by bench.
- **Screen reader:** no screen reader was used (the `aria-live` regions and labels were inspected in the DOM only).
- **Printing:** no real printer; "one Letter page" is Chrome's PDF output.
- **Drag:** the lift ride's drag-on-the-mountain wasn't exercised by touch.

## Changes made during review

- **No lab, kit, spec, test or site file was changed.** `git status` was identical before and after.
- **Not approved: the live-Supabase suites ran.** While running "every offline suite", my shell loop's skip list failed under zsh. The live suites CLAUDE.md says not to run unprompted therefore ran against the live project: test-access, test-assignments, test-classes, test-coaching, test-organizations, test-progress, test-signup and test-teacher-curriculum. Each reported creating and then removing its test accounts. test-progress reported 64/65; I didn't re-run it to identify the failing check. The owner may want to confirm no test rows were left behind.

## Fixes applied after review (2026-12-14)

The owner pre-approved the whole pipeline on 2026-12-13, review fixes included ("I approve all of your recommendations"). Each finding was checked before it was fixed. **The verdict above stays as written:** these fixes are for the owner to accept at Gate C, or to send back for a re-review (`-review-2.md`).

**The findings:**

| # | Fix | Where | Evidence it's fixed |
|---|---|---|---|
| B1 | The damper's force bar now grows with **fewer** open ports, a faster shaft and thicker oil (F10). It's computed by an exported `damperForce(st)`, and the bench description says so. | `components/labs.js` (`damperForce`) | Unit check "The damper force bar grows with fewer ports…". In the browser, at the hard hit, the bar is 90 → 102 → 122 → 168 units for 4 → 1 ports. |
| I1 | The knowledge base was rebuilt: the course map routes Lesson 1 to `#gate`, and the lesson library links the spec and `docs/GLACIER-TO-VALLEY.md`. | `node scripts/build-knowledge-base.mjs` | `curriculum/course-map/physics.md:708` reads `#gate` |
| I2, N1 | The port hints no longer print the area ratio's value (it equals the answer at 1 m/s). Hint 3 now says "Multiply the ratio by … m/s." | `logic/questions.js` (`f-fk-port`, `p-fk-flow`) | A new unit check: "No hint prints its own answer". It covers 300 number items across the lessons, practice and final rounds, and fails on the old hint (`["f-fk-port","hint 2",45.4]`). `sg-al`'s hint 3 is exempt, since it's spec A7's own "Compare F6: 2.699". |
| I3 | At ≤ 640 px the bench drawings keep a 560 px minimum width and scroll sideways inside their bench (the page doesn't), and their labels grow (15/13/15 px). The lift ride keeps `pan-y` for its drag. | `styles/glacier-to-valley.css`; `gtv-view--drag` in `labs.js` | At 390 px the smallest label renders at 10.8–11.4 CSS px on every lesson (was about 5). No page scrolls sideways. |
| N2 | The units note's example is now 2.50 m/s, which matches no answer anywhere. | `glacier-to-valley.js` | Checked against all 300 number answers: no clash |
| N3 | **A kit change:** `parseQuantity` joins digits grouped in threes after the decimal point ("0.003 27 m²", "3.141 592 6"). "0.5 2 m" is still not read as 0.52. This meets spec B7 #3. | `lesson-kit/quantity.js` (`DEC_GROUPED`) | `test-quantity` 150/150 (one new check); `sg-patch` accepts "0.003 27 m²" |
| N4 | The description now says the dots move "slowed for the screen, not to scale". | `components/labs.js` | — |
| N5 | The "+ the air outside" label sits under the bars. The bar scale is now 300/360, so the longest absolute bar (2.6 bar + the valley's air) ends at 625 of 640. That bar itself also ran off the edge, which the review hadn't noted. | `components/labs.js` (`barsSvg`) | Browser: no text or bar is clipped at 2.6 bar with absolute shown |
| N6 | The lift drawing is 320 tall, with 20 units of headroom. | `components/labs.js` (`liftSvg`) | Browser: nothing clipped at the Start preset |
| N7 | The Pressure Sheet's lift section has "ρgh, per 100 m" and "ρgh, valley to start" rows. | `components/sheet.js` | Browser: the sheet still prints on one Letter page |
| N8 | `sq-caliper-area`'s solution reads "π × 9² ≈ 254 mm²". | `logic/questions.js` | — |
| N9 | "2¾ hours" on the activity card and the opening, as spec A1 says. | `activities.mjs`, `glacier-to-valley.js` | classes and catalog rebuilt |
| N10 | **Partly fixed:** the report's "needing more practice" list now names final items by lesson and idea, not raw ids, and the sheet writes "3,330 m" and "700 m". | `glacier-to-valley.js` (`FINAL_LABELS`), `components/sheet.js` | — |

**Left as built, for the owner to accept:**
- **The careers are at the end of Lesson 4 and on the sheet,** not on the completion screen. The shell's completion screen takes only text (`doneLede`).
- **The kit's "Mistakes that came up" card** is shown beside "Slips by kind". Ten labs share that pattern, so changing it would mean changing the shell for all of them.

**Found while fixing (not in the review): the lab's `say()` removed every space.** It's the text-to-speech helper for:
- the drawings' accessible names
- the benches' live announcements
- every question's spoken version

**The bug:**
- Its last entry was meant to remove U+202F, the narrow space between digit groups, as Assist Mode's original does.
- In this lab that character had become a plain space, so a screen reader heard "Adampercutaway,itspistonpushed…".

**The fix:**
- The entry is now written as an escape (`' '`), so it can't change unnoticed again.
- A unit check confirms `say()` keeps spaces.
- A browser check confirms every drawing's accessible name has spaces.

**Checks after the fixes:**

```
node scripts/test-glacier-to-valley.mjs   Checks: 1369 passed, 0 failed.
node scripts/test-fluids.mjs              fluids.js: 23 passed, 0 failed
node scripts/test-quantity.mjs            150/150 passed
node scripts/check-site.mjs               807/807 checks passed.
offline suites (55; the 11 live suites skipped, and confirmed not run): failures: none
browser run-through (gtv-e2e.mjs)         35/35 passed
browser checks of the fixes (gtv-fixes.mjs, 12 checks: the damper bar's direction; no clipped text or bars at the extreme settings; 390 px label size and no sideways page scroll; the drawings' accessible names)   12/12 passed
```

Screenshots looked at after the fixes: the damper with 1 port, the brake at 390 px, the patch bench at 2.6 bar with absolute shown, and the lift at the start.

**Generated files rebuilt:** `build-classes.mjs`, `build-catalog.mjs` and `build-knowledge-base.mjs`, so `supabase/curriculum.sql` and `catalog.sql` changed again (the time estimate).

## Owner decisions (2026-12-14)

- **Lesson 1's route stays `#gate`** (implementation deviation 1). Spec B1's `#start` collides with the shell's opening page.
- **The SQL has been run:** `supabase/curriculum.sql`, `catalog.sql` and `rewards.sql`.
- **Gate C signed off** by the owner on 2026-12-14, with the fixes above ("Gate C signed off, commit and push").
