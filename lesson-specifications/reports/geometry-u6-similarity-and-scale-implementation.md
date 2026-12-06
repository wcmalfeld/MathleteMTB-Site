---
slug: geometry-u6-similarity-and-scale
stage: implementation
status: complete
previous: lesson-specifications/approved/geometry/geometry-u6-similarity-and-scale.md
---

# Implementation report: Quad Sheet: The Cinder Ridge Ride Map

**Mathlete MTB · Geometry · Unit 6: Similarity and Scale** · `learning-lab/quad-sheet/` · built 2026-12-06. Build write-up: `docs/QUAD-SHEET.md`.

## 1. Gate check

- **The spec:** `lesson-specifications/approved/geometry/geometry-u6-similarity-and-scale.md`, `status: approved`, approved on 2026-12-06. The note reads: "Approved in chat: “I approve the spec, go with your recommendations” (authoring decisions kept as drafted: the names Quad Sheet, Cinder Ridge Trail Alliance and Mara Quinn; lessons in story order…; topic hooks left as they are; pass 10 of 12; the two-page Pocket Ride Map with page 1 at actual 1:12,000 size)".
- **Not already built:** no implementation report existed for this slug.
- **The spec was read in full:** yes.

## 2. Spec verification (before coding)

Every A10 number was recomputed with the kit before coding, and again after the build. The script used `frac.js`, `transforms.js` `dilate`/`translate` and `triangles.js` `hypotenuse`, and was run from the repository root:

```
node quad-sheet-keys.mjs "$PWD"      (scratchpad)
Checks: 164 passed, 0 failed.        (exit 0, both runs)
```

| Spec item | Spec value | Recomputed | Method | OK? |
|---|---|---|---|---|
| 1:24,000 → ft per map inch | 2,000 | 2,000 | 24,000 ÷ 12 (Frac) | ✓ |
| Creek Climb, Ridge Traverse, Return Run | 1.5, 2, 2.5 in → 3,000, 4,000, 5,000 ft | same | `hypotenuse(1.5, 2)` = 2.5 exactly | ✓ |
| The loop | 6 in → 12,000 ft → 2.3 mi | 12,000 ÷ 5,280 = 2.27 → 2.3 | Frac, rounding | ✓ |
| Middle Line | PS 0.6, SQ 0.9, PU 1, UR 1.5, SU 0.8 in = 1,600 ft | same | PS/SQ = PU/UR; SU = PS/PQ × QR | ✓ |
| Accuracy standard | 1/50 in → 40 ft; 40 ft → 0.02 in | same | Frac | ✓ |
| Pocket map | k 2, ⟨0.25, 0.5⟩: P (2.25, 2.5), Q (2.25, 5.5), R (6.25, 5.5) | same | `translate(dilate(p, 2), v)` | ✓ |
| Fit and stretch | 2.125 and 2.2 (not similar) | same | 8.5/4, 11/5 | ✓ |
| Angle at P | 53° (53.13°) | 53.13 → 53 | atan2(2, 1.5) | ✓ |
| Areas | window 20 → 80; loop 1.5 → 6 sq in; 6,000,000 sq ft ≈ 0.22 sq mi | same | × k², × 2,000², ÷ 5,280² | ✓ |
| Ridge | 0.6 in; prism 3 cu in; × 8 = 24; × ⅛ = 0.375; exaggerated 6 | same | Frac | ✓ |
| Every A7 answer (66 items) and its traps | A7 | same; every trap more than 1.5% from its answer | per item | ✓ |
| Practice spaces | 24 / 24 / 68 / 24 / 60 / 80 / 40 / 40 sheets | same | enumerated | ✓ |
| Final rounds A–D | the A10 table | same; no value repeats a lesson answer | per round | ✓ |

**One inconsistency inside the spec (not a math error):** the `sc-ridge-vol` prism-third trap is **1** in A7 (the pyramid's ⅓ on the prism: ⅓ × (½ × 2.5 × 0.6) × 4 = ⅓ × 0.75 × 4 = 1) but **2** in the A10 script (⅓ × 2.5 × 0.6 × 4, which also leaves out the triangle's ½). The lab follows A7, which matches A8's description of `prism-third`. The owner may want the A10 script corrected to ⅓ × 0.75 × 4. *(Wording corrected at review, F3: this line first said ⅓ × 2.5 × 0.6 × 4 = 1, which is false.)*

## 3. What was built

- **Four missions,** each opened from its Geometry topic page:
  - `#scale`: Read the Sheet
  - `#proportion`: Set Up the Proportion
  - `#similar`: Same Shape, Bigger Map
  - `#factors`: Paper and Resin
- **Each mission** follows the framework: hook (A6, word for word), objectives, workbench cards, prediction first, worked example, tool, questions, knowledge check, independent practice (seeded sets of 24), badge.
- **Five tools,** all computed from the model and all keyboard-usable:
  - map table
  - connector planner
  - enlarger (a k slider, and a move pad with arrow keys and buttons)
  - loop tester
  - print and resin bench
- **The final, Cinder Ridge Mapper:** 12 items, three per lesson, four rounds; the pass mark is 10 of 12 on the first try.
- **The extension, the Cinder Ridge Pocket Ride Map:** two Letter pages.
  - Page 1 is the 1:12,000 map at actual size (an 8 × 10 in frame, 1 in scale bar, disclaimers 1–3).
  - Page 2 is the legend and the relief card from the student's saved answers, with the written answer and all five disclaimers.
- **The report,** with six slip groups.

## 4. Every file created or modified

**Created:**
- `learning-lab/quad-sheet/index.html`
- `learning-lab/quad-sheet/main.js`
- `learning-lab/quad-sheet/quad-sheet.js`
- `learning-lab/quad-sheet/logic/model.js`
- `learning-lab/quad-sheet/logic/questions.js`
- `learning-lab/quad-sheet/logic/workbench.js`
- `learning-lab/quad-sheet/components/labs.js`
- `learning-lab/quad-sheet/components/sheet.js`
- `learning-lab/quad-sheet/styles/quad-sheet.css`
- `scripts/test-quad-sheet.mjs`
- `docs/QUAD-SHEET.md`
- this report

**Modified by hand:**
- `learning-lab/lesson-kit/triangles.js`: **kit change.** `speakNotation` gained ∛, ², ³, ∥ and unspaced `n:m`, and its header comment documents them.
- `content/classes/activities.mjs`: the `quad-sheet` activity and its skills map.
- `supabase/rewards.sql`: the `quad-sheet` lab row and `quad-sheet.final`.
- `scripts/check-site.mjs`:
  - the LABS entry
  - the B6 wording and placement checks
  - the four topic pages and Ski "Also in"
  - the exact-math check
  - the spoken-notation check
  - `quad-sheet|cinder ridge` in the kit-coupling list
- `curriculum/mtb-research/used-concepts.md`: a new row, and the "Not yet used" map entry updated.

**Regenerated by the builders:**
- **`build-classes.mjs`:**
  - `classes/index.html`, `classes/geometry/index.html` and the four Unit 6 topic pages
  - `classes/geometry/circumference/index.html` (its "nearby topics" wording)
  - `ski/classes/geometry/index.html` and its four Unit 6 topic pages
  - `index.html`
  - `supabase/curriculum.sql`
- **`build-catalog.mjs`:** `supabase/catalog.sql`.
- **`build-teacher-curriculum.mjs`:** `teacher-curriculum/geometry/index.html`.
- **`build-knowledge-base.mjs`:** `curriculum/course-map/geometry.md`, `curriculum/lesson-library/index.md` and `curriculum/mtb-research/sources.md`.

The spec and the research brief (`??` in git) are the earlier stages' files; this stage didn't change them.

## 5. Checks run (actual output)

**Unit tests:**
```
node scripts/test-quad-sheet.mjs
55 passed, 0 failed.
```
These recompute every A10 value independently. They also check:
- every lesson question, 1,600 seeded practice sheets and all four final rounds: well-formed, each accepts its own answer, every trap is reached with its code, every code is in A8
- every image point equals the kit's dilate then translate
- the choice positions alternate across rounds
- no final value repeats a lesson answer
- the disclaimers, their wording and placement
- the curriculum mapping, rewards, main.js and the print rules

**Site checks:**
```
node scripts/check-site.mjs
575/575 checks passed.
```
The Quad Sheet lines include:
```
PASS  Quad Sheet question kinds are registered in supabase/curriculum.sql (86)  (lab: 86 | sql: 86)
PASS  Quad Sheet carries its five disclaimers word for word (…)
PASS  Quad Sheet shows the disclaimers where the spec says: …
PASS  Each Geometry Unit 6 topic page opens Quad Sheet at its own lesson, listed first
PASS  Quad Sheet is under “Also in Mountain Biking” on the four Ski Geometry Unit 6 topic pages, opening the same lesson
PASS  The kit’s spoken notation reads ∛, ³, ∥ and a ratio n:m as words (Quad Sheet, spec B5)
PASS  Lock In: all 33 lab pages load js/lock-in.js
```

**Every offline suite** (the live-Supabase suites weren't run): **31 of 31 pass.** These include test-halfturn (59/59), test-panel-point (64/64), test-wayfinder (66 passed) and test-drawing-board (51/51), the labs that share the changed `speakNotation`.

**Browser run-through** in headless Chrome, as a student, with puppeteer-core in the scratchpad (`e2e/qs-e2e.mjs`): **74 ok, 0 failed.** It covered:
- **The opening:** all five disclaimers, and Lock In in the top bar (not floating).
- **Traps named:**
  - 36,000 for Creek Climb
  - 0.6667 upside down for `pr-ss-ur`
  - (2, 2) dilation-only for `sf-image-p`
- **Accepted forms:** 3,000, 2.27 and 3/8.
- **Every mission,** two wrong answers first then all right, with a badge earned on each and no NaN/undefined text.
- **The disclaimers beside the map table, the loop items, the connector planner and the resin bench.**
- **A reload** keeps 4 of 4 and the written answer.
- **The final:** round 1 at 9 of 12 doesn't certify, a new round is offered, and round 2 at 10 of 12 certifies.
- **The ride map:** built from saved values; page 1 is 768 × 960 CSS px (8 × 10 in) with a 96 px (1 in) scale bar in print.
- **Print:** two Letter pages when filled, when blank and with an ≈ 1,100-character written answer; page 2 is all black.
- **Each tool by keyboard:** the enlarger's arrows and slider, and each tool's readouts.
- **Focus:** no tool button drops focus.
- **At 390 px:** no sideways scroll on any view, and touch targets ≥ 44 px.
- **Accessibility:** reduced motion, every input labelled, every drawing labelled, and the ride map's label reads "1 to 12,000".
- **The symbols:** the zoomed screenshot shows the symbol font (`qs-glyphs.png`: ⟨ ⟩, ∛, ∥, ~, ≈, ², ³).
- **The console:** no errors besides the git-ignored `supabase-config.js` 404.

**I looked at the screenshots,** and they led to fixes before the final run:
- The opening sheet's scale bar was dark on the dark page; it now uses light ink.
- "Creek Climb" ran over its line; it now runs vertically beside it.
- Three model notes showed spec references ("(A4)"); they were removed.
- The ride map printed numbers without commas, the Middle Line label crossed Return Run, and the knob's outer contour crossed the map's subtitle. All three were fixed.
- A7's inclusive rounding ranges were rejected at their edge (0.215); the tolerance now includes it.

## 6. Incomplete or not verified

- **Physical printing:** the print was checked through Chrome's PDF output (page count and CSS-inch sizes), not on a physical printer. The 8 × 10 in frame depends on printing at 100% ("Actual size"), which the page tells the student.
- **Screen readers:** only through the spoken labels in the DOM, not with VoiceOver or NVDA.
- **Signed-in progress tracking** (Supabase) wasn't run: those are the live suites.

## 7. Owner actions

1. **Re-run in the Supabase SQL Editor:**
   - `supabase/curriculum.sql`
   - `supabase/catalog.sql`
   - `supabase/rewards.sql`
2. **Sign off the kit change:** `speakNotation` in `lesson-kit/triangles.js` (∛, ², ³, ∥, unspaced n:m).
3. **Decide on the `sc-ridge-vol` trap mismatch** in the spec: A7 says 1 (⅓ × 0.75 × 4), the A10 script says 2 (⅓ × 2.5 × 0.6 × 4). The lab uses 1; the suggested fix is to correct the A10 script.
4. **Teacher Curriculum:** `node scripts/admin.mjs lessons-upload` isn't needed. Only the generated Geometry page changed; the lesson plans didn't.
5. **Next:** `review-mathlete-lesson geometry-u6-similarity-and-scale`.
