---
slug: geometry-u5-transformations
stage: implementation
status: complete
previous: lesson-specifications/approved/geometry/geometry-u5-transformations.md
---

# Implementation report: Halfturn: Design the H6 Rotor

**Mathlete MTB · Geometry · Unit 5: Transformations** · `learning-lab/halfturn/` · built 2026-12-04. Build write-up: `docs/HALFTURN.md`.

## 1. Gate check

- **The spec:** `lesson-specifications/approved/geometry/geometry-u5-transformations.md`, `status: approved`, approved on 2026-12-04. The note reads: "Approved in chat: “Spec approved: geometry-u5-transformations” (authoring decisions kept as drafted: lesson-kit/transforms.js proposed; counterclockwise rotations by default as a drawing convention; points typed as x and y; topic hooks left as they are; one-page print and focus checks in B7)".
- **Not already built:** no implementation report existed for this slug.
- **The spec was read in full:** yes.

## 2. Spec verification (before coding)

The spec's A10.1 script (`halfturn-keys.mjs`) was run against the kit before coding and again after the build, from the repository root:

```
node halfturn-keys.mjs "$PWD"
… Checks: all 45307 passed.      (exit 0, both runs)
```

The lab's tests then recompute the same values independently. Reflections, quarter turns and dilations are written out again in the test file, and symmetry is counted from the feature positions. Each value is compared with the spec's number, written out as a literal:

| Spec item | Spec value | Recomputed | Method | OK? |
|---|---|---|---|---|
| Radii; scale factors | 80, 90, 101.5; 9/8, 203/160 ≈ 1.27, 203/180 ≈ 1.13, 8/9 ≈ 0.89 | same | `frac.js` | ✓ |
| Bolt 2 | (11, 11√3 ≈ 19.05) | same; x² + y² = 484 | `special3060(11)` | ✓ |
| Classic cutout | sides 8√2, 8√5 ≈ 17.89; area 192 (shoelace and ½ × 24 × 16) | same | `sqrtExact`, shoelace | ✓ |
| Classic at 180 / 203 | (9, 54), (0, 72); 9√5 ≈ 20.12; area 243; ≈ 309.07 | same | dilation by 9/8 and 203/160 | ✓ |
| Sweep slot | a parallelogram, slope 0.4, area 104 | same | edge vectors, shoelace | ✓ |
| Caliper moves | 10, 21.5, 11.5; bolts 74 apart; U′ (100, 37), (111.5, 37) | same | translation | ✓ |
| Rear pad | (72, −54) at 180, (81.2, −60.9) at 203, equal to the dilations of (64, −48) | same | translation = dilation | ✓ |
| Badge | (18, 16) from C(10, 10); trap (28, 26); 2 lines, order 2 | same | dilation from a centre | ✓ |
| Symmetry | bolts 6/6, Classic 6/6, Sweep 0 lines, slots order 12, rotor order 6; order = gcd(s, 6) for s = 4–24 | same | counted from the angle positions | ✓ |
| Lesson answers (A10.2) | 69 answers with a value, 21 point traps and 29 number traps | all match | literals in the test | ✓ |
| Final rounds A–D (A10 table) | all 40 answers and 40 traps | all match | rules recomputed per round | ✓ |
| Practice ranges | as A10 | 1,000 sheets per kind recomputed | rules in the test | ✓ |

**Corrections found:** none. No question, answer or number was changed.

## 3. What was built

A five-lesson lab on the kit's mission shell (`mountMissions`), set in a fictional disc-rotor design studio, with one interactive per lesson:
1. **Caliper slide and slot mover:** translations and vectors.
2. **Mirror bench:** reflections, two mirrors, and the rotor flipped to its other side.
3. **Turntable:** rotations, rotational symmetry, and the star pattern.
4. **Size bench:** dilations from the hub, with the bolt circle kept fixed.
5. **Pattern designer:** lines of symmetry, order with the six bolts, and the arrow.

It ends with the final, "H6 Design Certified" (8 of 10 on the first try, four rounds), and the one-page H6 design sheet. It reuses the Algebra 1 workbench, predict, written-response, tutor and report components, as Wayfinder does. The experience, lesson by lesson, is in `docs/HALFTURN.md`.

**Decisions within the spec's latitude:**
- **`sy-write` is written work, not a graded kind,** as Wayfinder's `qp-why` is. That gives **100 tracked question kinds** (80 lesson, 10 practice, 10 final), where B4 counts 101. Every one of the 15 skills is still practised and tracked, and the written answer is saved, shown to the tutor, printed on the sheet and shown in the report. This is the one deviation from the spec's numbers.
- **Whole-point traps:** point answers are typed as x and y (a and b for vectors), as the approval note says. Their traps are matched as whole points through the new `comboTraps`, because per-field traps couldn't tell, for example, (90, 47) from (80, 37) apart.
- **The Classic's 30° mirror line** has no simple coordinate rule, so the mirror bench draws its images and labels them "drawn only". Nothing graded uses it.
- **Floating-point trigonometry is used only to draw** (turning the cutouts round the rotor). Answers, the model and the sheet are exact; check-site and the tests both enforce this.
- **The topic hooks** in `curriculum.mjs` are left as they are (B1).

## 4. Every file created or modified

| File | New / modified | Why |
|---|---|---|
| `learning-lab/halfturn/index.html`, `main.js` | new | the lab's page; `main.js` is the only file that talks to the site (questionId `halfturn:<id>`, Exit back to `?from=` or Translations) |
| `learning-lab/halfturn/halfturn.js` | new | the five lessons, the final, the sheet route and the report (the `LAB` configuration) |
| `learning-lab/halfturn/logic/model.js` | new | the H6 model, disclaimers, facts, rounds and seeded practice sheets, all exact |
| `learning-lab/halfturn/logic/questions.js` | new | the A7 bank, practice generators, final rounds, misconceptions, slip groups and `questionKinds()` |
| `learning-lab/halfturn/logic/workbench.js` | new | 15 workbench cards |
| `learning-lab/halfturn/components/labs.js` | new | the drawings and the six interactives |
| `learning-lab/halfturn/components/sheet.js` | new | the opening art and the H6 design sheet |
| `learning-lab/halfturn/styles/halfturn.css` | new | scoped under `.half`; a symbol font for √ ⟨ ⟩ → ≈ ′ ″ ²; one-page black print |
| `learning-lab/lesson-kit/transforms.js` | new (kit) | exact transformation rules (sign-off below) |
| `learning-lab/lesson-kit/validate.js` | modified (kit) | `checkFields(…, comboTraps)` |
| `learning-lab/lesson-kit/ask.js` | modified (kit) | passes `q.comboTraps` |
| `learning-lab/lesson-kit/triangles.js` | modified (kit) | `speakNotation` reads ⟨ ⟩, → and ′ |
| `content/classes/activities.mjs` | modified | the `halfturn` activity, 15 skills, five stages, tracking |
| `supabase/rewards.sql` | modified | the `halfturn` lab row and `halfturn.final` |
| `scripts/check-site.mjs` | modified | the LABS entry, B6 wording and placement, the topic and Ski pages, no trigonometry in the logic, transforms.js, and kit coupling (`halfturn`) |
| `scripts/test-halfturn.mjs` | new | the lab's unit tests (59 checks) |
| `curriculum/mtb-research/used-concepts.md` | modified | the disc-brake row |
| `docs/HALFTURN.md` | new | the build write-up |

**Generated by the builders:**
- the Geometry and Ski Geometry course pages, and the five Unit 5 topic pages in each
- `classes/geometry/scale-factors/` (its "nearby topics" sentence)
- `classes/index.html` and the home page's course cards
- `teacher-curriculum/geometry/index.html`
- `supabase/curriculum.sql` and `supabase/catalog.sql`
- `curriculum/course-map/geometry.md`, `curriculum/lesson-library/index.md` and `curriculum/mtb-research/sources.md`

**Not mine, left alone:** `assets/photos/MyContent/Labs/` (untracked). The Halfturn logic files were already staged before this session; I staged nothing.

## 5. Checks run (actual output)

| Check | Command | Result (pasted) |
|---|---|---|
| Spec key script | `node halfturn-keys.mjs "$PWD"` | `Checks: all 45307 passed.` |
| Lab unit tests | `node scripts/test-halfturn.mjs` | `59 passed, 0 failed.` |
| Site checks | `node scripts/check-site.mjs` | `536/536 checks passed.` |
| Offline unit suites | every `scripts/test-*.mjs` except the seven live-Supabase suites | all exit 0, listed below |
| Browser run-through | puppeteer-core with local Chrome (scratchpad `ht-e2e.mjs`), against `python3 -m http.server` | `73 ok, 0 failed` |
| Screenshots reviewed | opening, each tool, the sheet, 390 px Lesson 3, the zoomed symbols, the long-answer print | see below |

**Offline suites:**

```
test-berm-lab 67/67 passed · test-bike-park-blueprint-lab 66/66 · test-carve-lab 83/83 · test-drawing-board 51/51
test-dream-line-goes-pro 64/64 · test-dream-line-project 64/64 · test-enduro-route-lab 71/71 · test-frame-the-line 59/59
test-halfturn 59 passed, 0 failed · test-intro-to-physics 80/80 · test-jump-lab 42/42 · test-lift-line 54/54
test-map-the-line 44/44 · test-newtons-laws 92/92 · test-panel-point 64/64 · test-project-evolve 46/46
test-pump-track-architect 36/36 · test-pump-track-lab 48/48 · test-race-day-workshop 92/92 · test-race-intelligence-lab 54/54
test-ride-systems-lab 70/70 · test-slope-lab 161/161 · test-split-report 42/42 · test-sports 53 passed, 0 failed
test-suspension-systems-lab 48/48 · test-trail-dynamics-lab 49/49 · test-uplift 54/54 · test-wayfinder 66 passed, 0 failed
test-wrap-lab 43/43
```

Wayfinder and Panel Point were re-run after the last kit change, because they use `checkFields` and `speakNotation`: 66/66 and 64/64.

**What `test-halfturn.mjs` covers (59 checks):**
- **transforms.js:** every rule against the rules written out in the test, including the composition of every ordered pair of the four lines over 50 points; and `speakNotation`, `comboTraps` and kit independence
- **The model:** every A10 value
- **Symmetry** counted from the feature positions, for each design and every slot count from 4 to 24
- **The 69 lesson answers with a value and every A10.2 trap,** plus the exact forms accepted as typed
- **Questions:** every lesson question, 400 seeded sheets per lesson and all four final rounds, checked for being well-formed, accepting their own answer, and reaching every trap and combination trap with an A8 code. Every A8 code is used.
- **Practice:** 1,000 sheets per kind, with each answer recomputed
- **The final:** rounds A–D against the A10 table, and no final value repeats a lesson item of the same kind (the spec's rule)
- **Tools and text:** the interactives' state and keyboard handling, 15 workbench cards, B6 wording and placement, and no brand names in the drawings
- **Wiring:** the curriculum mapping (15 skills, 100 kinds), `rewards.sql`, `main.js`, the print CSS and the symbol font

**Browser run-through (`ht-e2e.mjs`, 73 checks, all ok):**
- **Opening:** all four disclaimers; no NaN, undefined or null text anywhere.
- **Traps:**
  - (90, 47) for U′ is named as the wrong coordinate.
  - 11√3 and 11 swapped for bolt 2 is named.
  - 216 for the area is named ("multiply by k twice").
  - 11√3 and 9√5 are accepted as typed.
- **Every mission** answered through the page, 2 wrong first: 18, 18, 19, 19 and 16 questions. Nothing was left, each badge was earned, and the written answer was saved.
- **Board and reload:** 5/5, still 5/5 after a reload, and the written answer is kept.
- **Final:** round 1 at 7/10 doesn't certify and offers a new round. Round 2 at 8/10 certifies: `{"round":2,"right":8,"firstTry":8,"total":10}`, and the page says H6 Design Certified.
- **Design sheet and report:**
  - The sheet shows the saved values (1.125, 243 mm², ⟨10, 0⟩, (111.5, 37), (72, −54), 60°, bolt 2, (−50, 12), 0, 6), the written answer and all four disclaimers.
  - The report shows the eight slip groups and the written answer.
- **Print** (Letter PDFs):
  - one page filled, one page with an ≈ 850-character written answer, and one page blank
  - every heading, cell and paragraph on the sheet black in print
- **Keyboard:**
  - **Slot mover:** Shift+← then ↑ gives ⟨−5, 1⟩ and (x − 5, y + 1).
  - **Turntable:** → → gives 60°, all matching, with bolt 1 at bolt 2's place; at 90° it says "looks different".
  - **Mirror bench:**
    - Flip toggles `aria-pressed` false → true, keeps focus, and says "clockwise".
    - The "x-axis then y-axis" preset gives a 180° rotation that matches the rule.
  - **Size bench:** at 203, k = 203/160 ≈ 1.27 and the area is ≈ 309.07; "dilate everything" is flagged as off the hub.
  - **Pattern designer:** 8 slanted slots give order 2 and need an arrow. The slider moves 8 → 9 by keyboard, keeps focus, and gives order 3.
- **Focus check** (Wayfinder review finding 2): every button and segment in all six tools was pressed by keyboard, and none dropped focus to the page.
- **390 px:** no sideways scroll and every touch target ≥ 44 px, on the opening, the board, all five lessons, the final, the sheet and the report.
- **Accessibility:**
  - Reduced motion: nothing animates after a turn.
  - Every input has a label, and every drawing on every lesson has an aria-label.
- **Symbols:** they use the lab's symbol font first (`"Halfturn Symbols", "Public Sans", …`). The zoomed screenshot shows √, ⟨ ⟩, →, ′, ≈ and ² clearly.
- **Console:** no errors besides the git-ignored `supabase-config.js` 404.

**Fixed during the run-through:**
- **Edge tick labels:** the grid's edge labels were clipped. They're now skipped at the edges.
- **Primes at 160:** the 160 caliper was labelled U′/L′ though it hadn't moved; primes now appear only after a move.
- **Tall grids:** they stretched to full width (huge labels). They now render at their natural size.
- **390 px overflow:** a fixed 460 px cap made the small figures overflow at 390 px. The cap is now `min(100%, 460px)`.
- **Sheet scale:** the sheet's rotor drawings were too small for their bolt numbers.
- **Sheet rounding:** the sheet rounded the exact 1.125 to "≈ 1.13". It now rounds only answers with 4 or more decimals.

All checks were re-run after these fixes.

**Screenshots reviewed:** the opening, the caliper slide, the mirror bench, the turntable, the size bench, the pattern designer, the design sheet (screen and print with a long answer), 390 px Lesson 3, and the zoomed symbols. The drawings read clearly, and each one has its table and description.

## 6. Incomplete or not verified

- **Real devices:** no real phone or screen reader was used. The 390 px, keyboard and labelling checks ran in headless Chrome only, and `speakNotation`'s output was checked as text, not listened to.
- **Signed-in run:** none. The progress calls follow Wayfinder's `main.js` pattern, but the live-Supabase suites weren't run, as CLAUDE.md asks.
- **Question kinds:** the spec says 101; the build has 100 (section 3).

## 7. Owner actions

1. **Kit sign-off,** for:
   - `lesson-kit/transforms.js` (new)
   - `comboTraps` in `validate.js` and `ask.js`
   - the `speakNotation` additions in `triangles.js`

   Wayfinder's and Panel Point's suites still pass after these changes.
2. **Confirm the 100-kinds decision:** `sy-write` is written work, not graded.
3. **Re-run in the Supabase SQL Editor:** `supabase/curriculum.sql`, then `supabase/catalog.sql`, then `supabase/rewards.sql`.
4. **Commit** when ready. Nothing is staged by me; the Halfturn logic files were already staged.
5. **Next step:** `review-mathlete-lesson geometry-u5-transformations`.
