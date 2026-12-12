---
slug: physics-u5-momentum-and-collisions
stage: implementation
status: complete
previous: lesson-specifications/approved/physics/physics-u5-momentum-and-collisions.md
---

# Implementation report: Two Bodies

## 1. Gate check

- **The spec:** `lesson-specifications/approved/physics/physics-u5-momentum-and-collisions.md`, `status: approved`, approved on 2026-12-11.
  - Approval note: 'Approved in chat (Gate B): "approve the Two Bodies spec". Approved as written; the four open questions keep their drafted defaults …'
- **No earlier implementation report** existed for this slug.
- **The spec was read in full:** yes.

## 2. Spec verification (before coding)

- **The spec's A10.1 key script:** extracted unchanged (a diff against the embedded copy was identical) and run from the repository root, before building and again at the end. Result: `Checks: 783 passed, 0 failed.`
- **The unit tests:** `scripts/test-two-bodies.mjs` recomputes the model independently, on the kit's `kinematics.js` and `vec.js`. It also reads A10.2 (the script's printed output) from the spec, and checks the lab against both.

| Spec item | Spec value | Recomputed | Command / method | OK? |
|---|---|---|---|---|
| The pair | 75 + 12 = 87 kg at 4.6 m/s | 87 kg | test §1 | yes |
| Launch (equal heights) | v_up = g × 0.48 ÷ 2 = 2.352 m/s; peak at 0.24 s | 2.352 m/s, 0.24 s | test §1 (`timeToPeak`) | yes |
| COM rise | 0.2822 m, below the 0.33 m box | 0.28176 m | test §1 (`peakHeight`) | yes |
| Takeoff momentum | 400.2 forward, 204.6 up, 27.08° | 400.2, 204.624, 27.081° | test §1 | yes |
| Pair's COM | 0.9241 m | 0.92414 m | test §1 | yes |
| Tuck split (0.25 m) | bike +0.2155 m, body −0.0345 m; wheels peak 0.4978 m (above the box) | same; 12 × 0.2155 = 75 × 0.0345 | test §1 | yes |
| Drop study | m = 884.8 ÷ 9.8 = 90.29 kg; v = 2.384 / 3.067 / 3.624 m/s; Δp = 215.3 / 276.9 / 327.2 N·s | same (`fallSpeed`) | test §1 | yes |
| Peak ÷ weight (F13) | 6.15 / 7.68 / 8.90 | same | test §1 | yes |
| Triangle times | 0.117 / 0.110 / 0.107 s | same | test §1 | yes |
| 25° downslope at the shown 3.07 m/s | v⊥ 0.8383, along 5.4665, Δp 277.2 → 75.67 N·s | same (`vec.dot`); v⊥ = v sin(φ − α) | test §1 | yes |
| Cart pull (2.0 m/s) | rider −0.32 m/s, 27.84 J | −0.32, 27.84 | test §1 | yes |
| In-air pull and catch | 204.45 kg·m/s; rider 1.926 m/s; 289.1 J → 240.2 J (48.88 J lost) | same | test §1 | yes |
| 2-D push | rider (4.44, 1.40) m/s, 4.6555 m/s at 17.50° | same (`vec.mag`) | test §1 | yes |
| Lesson 1 pull (30 N·s) | bike 2.5, rider −0.4 m/s; 37.5 J and 6 J | same | test §1 | yes |
| 54 lesson number items | A10.2's keys, units, skills and traps | all match | test §2 | yes |
| 13 choice items | one right option of four; the physics behind each | all match | test §3 | yes |
| Practice spaces | p-mo-p 324, p-im-drop 13, p-im-force 100, p-co-recoil 180, p-cm-two 180 | the same sets of keys, recomputed | test §3 | yes |
| Final rounds A–D | A10.2's 48 printed values | all match; no answer in a same-kind window | test §4 | yes |
| Worked examples | 426.4 kg·m/s, 1.79 m/s; 2.38 m/s, 215 N·s, 1790 N, 2680 N; −0.24 m/s, 15.66 J; 0.890 m | same | test §5 | yes |
| Predictions | peaks grow 1.45×; Δp grows √2.3 ≈ 1.52×; KE ratio 6.25 | same | test §5 | yes |

**Corrections found:** none. No spec number needed changing.

## 3. What was built

The lab is at `learning-lab/two-bodies/`, on the kit's mission shell. Its four lessons are routed `#momentum`, `#landing`, `#pull` and `#box`. Then come the final (Two-Body Analyst, 12 items, pass at 10 first tries, four rounds), the Hop Report and the session report. `docs/TWO-BODIES.md` describes the student's experience in full.

**Decisions within the spec's latitude:**

- **Structure and names:**
  - It follows Speed Without Pedals' structure and shares the Dream Line workbench, predict, tutor and report components.
  - Card ids are `twb-mo-*`, `twb-im-*`, `twb-co-*` and `twb-cm-*`. The root class is `twb mtl dlp`.
- **Drawings with no answer numbers (B3):**
  - The momentum bench's arrows and bars, the pull table's totals and the strobe carry no values.
  - The drop bench's graph table names the triangle's corners in words ("its peak, below the measured line"), not the simulated force. Its peak would give away the average force.
  - The force–time graphs keep their axis ticks, which B5 requires (axis labels and units). A tick reading is approximate and can't reach the 1% window. **The reviewer may want to confirm this reading of B3.**
- **The static question figures** (`im-perp`'s slope drawing, `im-area`'s triangle trace, `co-2d-x`'s 2-D velocities) show only the values their prompts give.
- **The strobe:**
  - It draws the center-of-mass dot every 0.04 s, as B3 asks. It draws the rider and bike every 0.08 s, because whole figures every 0.04 s overlap into a smear at any readable size. The drawing's caption and description say so.
  - It uses one vertical scale for the wheels, bike, hips, dot and box. The figures are drawn narrower than life and spread out sideways.
  - Its "✓ clear / ✕ hit" label comes from the model's wheel heights over the drawn bike's length.
- **Opening art:** the test pair rolling at the box, with no strobe, so Lesson 4's prediction isn't given away.
- **The units note's examples** are worked-example values (426 kg·m/s, 1.79 m/s, 2680 N, 0.890 m), not answers.

**Deviation from the spec (for the reviewer):** B2 lists `energybars.js` for the Lesson 1 and 3 kinetic-energy bars. That chart always prints each bar's value, B3 forbids numbers on the benches, and B2 forbids kit changes. The lab therefore draws its own unnumbered bars in `components/labs.js`.

**Kit changes:** none.

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/two-bodies/index.html` | new | the lab's page |
| `learning-lab/two-bodies/main.js` | new | site connection (progress, back link, breadcrumb) |
| `learning-lab/two-bodies/two-bodies.js` | new | the LAB configuration and the four lesson pages |
| `learning-lab/two-bodies/logic/model.js` | new | given values, formulas, derived values, disclaimers, facts, sources, rounds |
| `learning-lab/two-bodies/logic/questions.js` | new | every A7 item, A8 codes, slip groups, practice, finals, kinds |
| `learning-lab/two-bodies/logic/workbench.js` | new | 13 workbench cards |
| `learning-lab/two-bodies/components/labs.js` | new | the four benches and three static figures |
| `learning-lab/two-bodies/components/sheet.js` | new | opening art and the Hop Report |
| `learning-lab/two-bodies/styles/two-bodies.css` | new | scoped styles and the one-page print rules |
| `scripts/test-two-bodies.mjs` | new | the lab's unit tests (64 checks) |
| `docs/TWO-BODIES.md` | new | the build write-up |
| `lesson-specifications/reports/physics-u5-momentum-and-collisions-implementation.md` | new | this report |
| `content/classes/activities.mjs` | modified | the `TWO_BODIES` map and the activity |
| `supabase/rewards.sql` | modified | the activity row and the `two-bodies.final` row |
| `scripts/check-site.mjs` | modified | LABS entry, B6 disclaimers and placements, no bench numbers, topic links, kit names |
| `curriculum/mtb-research/used-concepts.md` | modified | a "rider and bike as two bodies" row |

**Generated (by `build-classes.mjs`, `build-catalog.mjs` and `build-knowledge-base.mjs`):**
- `classes/index.html`, `classes/topic-index.json`, `classes/physics/index.html`
- `classes/physics/{momentum-and-collisions,impulse-and-force,conservation-of-momentum,center-of-mass}/index.html`, and the same five Physics pages under `ski/classes/`
- `index.html` (the course cards)
- `supabase/curriculum.sql`, `supabase/catalog.sql`
- `curriculum/course-map/physics.md`, `curriculum/lesson-library/index.md`, `curriculum/mtb-research/sources.md`, `curriculum/standards/index.md`

**Not changed by this step but uncommitted from earlier stages:**
- the research brief `curriculum/mtb-research/physics-u5-momentum-and-collisions.md`
- the approved spec

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Spec key script (A10.1) | `node two-bodies-keys.mjs "$PWD"` (scratchpad copy of A10.1) | `Checks: 783 passed, 0 failed.` |
| Lab unit tests | `node scripts/test-two-bodies.mjs` | `64/64 passed` |
| Site checks | `node scripts/check-site.mjs` | `730/730 checks passed.` |
| Offline unit suites | every `scripts/test-*.mjs` except the live-Supabase ones (access, coaching, organizations, progress, library, rewards, teacher-curriculum, whiteboard-live) | all 48 exit 0. Highlights: test-two-bodies 63/63 (64/64 after the spoken-notation check was added), test-soft-landings 178/178, test-speed-without-pedals 169/169, test-sports 57 passed, 0 failed, test-quantity 102/102, test-kinematics 36/36, test-vec 17/17, test-energybars 22/22, test-frame-by-frame 173/173, test-whiteboard 242/242 |
| Browser run-through | scratchpad `twb-e2e.mjs` (puppeteer-core, local Chrome, `python3 -m http.server`) | `20/20`. Each lesson: wrong answers get named feedback, every card found its definition, badge earned (18 / 22 / 17 / 15 cards). Reload keeps the progress (4/4 missions). Final round 1 with 3 wrong: 9 / 12, not passed, new round offered. Round 2 with 2 wrong: certified at 10 of 12. The Hop Report shows the certification and saved answers. The report renders (slips by kind, written work, accuracy by objective). No NaN / undefined / null. No console or page errors |
| Accessibility pass | scratchpad `twb-shots.mjs` at 390 px | every route: `wide: 390` (no sideways scroll), no unlabelled controls, no target under 44 px, every drawing `role="img"` with a label, `aria-live` regions present. Keyboard: Tab reaches presets, radio groups, slider, typed box and table summary, each with a 3 px focus outline. Arrow keys move the radio group, and the live region announces "67 centimetres, stopped in 0.10 seconds, 25 degrees downslope." |
| No bench numbers (B7.7) | `twb-shots.mjs` lists every number in each bench's text and labels | momentum: `0 6.25 9.8 4.6 30`; landing: `48 9 25 6800 11 0 0.05 0.10 9.8`; pull: `2.35 7 9.8 2`; box: `75 12 0.04 0.08 33 1 9.8`. These are given values, the settings, g, F-numbers and the 6.25 KE ratio (no question asks for it), with no answers among them |
| Print (B7.10) | `twb-print.mjs`: every answer filled with long written answers, then `page.pdf({ format: 'letter' })` | 1 page, black, all blocks, notes, careers and sources |
| Screenshots reviewed | opening, the four benches, the downslope drop, pull (air, 2-D), strobe (tuck, no tuck), static figures, 390 px, the printed Hop Report | reviewed. The checks above caught and fixed six problems: the platform label overlapping the bike; the slope running off the drawing and its label colliding; the strobe's figures not matching the dot's scale; the beam's fulcrum covering a label; the 2-D strip stretched to twice its size; and the Hop Report's question column printing on two pages |

**Bugs the run-through caught, fixed before this report:**
- **Spoken notation stripped every space** ("stoppedin0.10"): `say()` and `group()` used an ASCII space where a narrow no-break space was meant. Fixed, and a test was added.
- **Missing "+" arrows:** the pull strip had no "+" direction arrow (B5). Added.
- **Simulated peak in the drop table:** the drop bench's table printed the simulated peak, which gives away the average force. Replaced with words.
- **Downslope arrows:** the along and into arrows on the downslope pointed the wrong way. Corrected to (cos α, sin α) and (−sin α, cos α) in screen space, which matches v⊥ = 0.838 m/s.

## 6. Incomplete or not verified

- **No screen reader.** The accessibility pass was automated (labels, roles, live regions, focus, 390 px). No real screen reader was run.
- **Reduced motion** wasn't emulated, because nothing in the lab animates (check-site and the tests confirm there's no timer or animation in the benches).
- **Live progress saving** wasn't tested (signed in, against Supabase), by the rule against running the live suites. `main.js` is the same as Speed Without Pedals' apart from names.
- **The print** was checked as a Chrome PDF only, not on paper or in other browsers.
- **Print artefact outside this lab (site-wide, not changed):** the floating Whiteboard / Scratch launcher (`js/whiteboard.js`) has no print rule, so it prints over the bottom of the Hop Report's sources. It does the same on every lab's printable page. Lab CSS can't reach it (it lives outside `.twb`). The calculator and Lock In already hide when printing. A one-line `@media print` rule in the whiteboard's styles would fix it everywhere. That's a site change for the owner to approve.
- **For the reviewer to confirm:**
  - the B2/B3 bar-chart deviation (§3)
  - the force–time graphs' axis ticks under B3
  - the strobe's figures every 0.08 s with the dot every 0.04 s

## 7. Owner actions

- **Re-run in the Supabase SQL Editor:** `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`.
- **Nothing is committed.**
  - To commit: the lab folder, `scripts/test-two-bodies.mjs`, `docs/TWO-BODIES.md`, this report, and the modified and generated files listed in §4.
  - Also uncommitted: the brief and the spec.
- **Decision (optional):** whether to hide the whiteboard launcher when printing, site-wide (§6).
- **Next:** `review-mathlete-lesson physics-u5-momentum-and-collisions`.
