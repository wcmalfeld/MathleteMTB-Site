# Quad Sheet: The Cinder Ridge Ride Map

**Mathlete MTB · Geometry · Unit 6: Similarity and Scale** · `learning-lab/quad-sheet/` · built 2026-12-06.

- **Spec:** `lesson-specifications/approved/geometry/geometry-u6-similarity-and-scale.md`
- **Research brief:** `curriculum/mtb-research/geometry-u6-similarity-and-scale.md`
- **Implementation report:** `lesson-specifications/reports/geometry-u6-similarity-and-scale-implementation.md`

The student is a volunteer mapper for the **Cinder Ridge Trail Alliance**, a fictional trail group. Its map coordinator, **Mara Quinn**, sends the jobs. One fictional 1:24,000 planning sheet carries the whole unit. Three trails form a 1.5-2-2.5 in right triangle:
- Creek Climb, solid
- Ridge Traverse, dashed
- Return Run, dotted

A connector, the Middle Line, runs parallel to Ridge Traverse.

## The spec check

Every A10 value was recomputed with the kit (`frac.js`, `transforms.js`, `triangles.js`) before coding, and again after the build: 164 checks, 0 failed. The spec's numbers are correct. There's one inconsistency inside the spec, recorded in the report: the prism-third trap for `sc-ridge-vol` is 1 in A7: the pyramid's ⅓ applied to the prism, ⅓ × (½ × 2.5 × 0.6) × 4 = ⅓ × 0.75 × 4 = 1. The A10 script lists 2, which is ⅓ × 2.5 × 0.6 × 4 (it leaves out the triangle's ½). The lab follows A7.

## The experience

Each lesson is a mission with its own route, opened from its Geometry topic page:

| Topic | Route | Lesson | Badge | Tool |
|---|---|---|---|---|
| Scale Drawings | `#scale` | 1: Read the Sheet | Sheet Reader | Map table: pick a trail, the loop or two points; read map in → ground in → ft → mi; switch the scale |
| Proportional Reasoning | `#proportion` | 2: Set Up the Proportion | Proportion Planner | Connector planner: step S along Creek Climb in 0.1 in steps; parallel or tilted; the two ratios side by side |
| Similar Figures | `#similar` | 3: Same Shape, Bigger Map | True to Shape | Enlarger: slider for k (0.5–2.5 in eighths) and a move pad in quarter inches (keys and buttons), presets for the pocket map, the largest fit and "stretch to fill" · Loop tester: Knob Loop (similar, k = 0.8) and Spur Loop (not similar) |
| Scale Factors | `#factors` | 4: Paper and Resin | Scale Master | Print and resin bench: k = ½, 1, 2, 3 and heights × 1 or × 2; perimeter × k, area × k², resin × k³, and the exaggerated model (× 2, not similar) |

**Each lesson runs in this order:**
1. the hook (spec A6, word for word)
2. objectives
3. workbench cards
4. a prediction before the worked example and the tool
5. questions with three hints, a solution and named traps
6. a three-question knowledge check
7. independent practice (seeded sheets of 24)
8. the badge note

Lesson 3 links back to Halfturn (`#dilate`) and Panel Point (`#similar`). Lesson 4 ends with a written answer for Mara, `sc-write` ("Is the display model similar?"), which is saved and printed on the ride map. The careers note (O*NET cartographers) follows it.

**The final, Cinder Ridge Mapper,** has 12 items, three per lesson, in four rounds A–D (round 5 repeats A). The pass mark is 10 of 12 right on the first try. The yes/no items alternate their right answer across rounds.

**The extension, the Cinder Ridge Pocket Ride Map,** prints on two Letter pages:
- **Page 1** is the map at 1:12,000 at actual size. It's an SVG drawn at 96 units per inch, so the frame prints 8 × 10 in and the scale bar 1 in = 1,000 ft. With 0.25 in page margins, the frame sits ⟨0.25, 0.5⟩ from the page's lower-left corner, the student's translation. It carries the title, the scale bar and disclaimers 1–3.
- **Page 2** is the legend and the relief card, built only from the student's saved answers: the trail lengths, the scales, the resin values and the written answer. It carries all five disclaimers. Given values are labelled "given".

The report shows slips in six groups:
- Units and conversions
- Scale direction
- Distances and loops
- Proportions and the side-splitter
- Similarity and transformations
- Scale factors for area and volume

## Disclaimers (B6)

The five strings are in `logic/model.js`, word for word: `FICTION_NOTE`, `STRAIGHT_NOTE`, `ROUTE_NOTE`, `EXAGGERATION_NOTE` and `AFFILIATION_NOTE`. They appear:
- all five on the opening screen
- string 2 beside the map table
- string 3 beside the loop items (Lesson 1) and beside the connector planner (Lesson 2)
- string 4 beside the resin bench's exaggerate-heights switch
- strings 1–3 on page 1 of the ride map, and all five on page 2

check-site and `scripts/test-quad-sheet.mjs` enforce both the wording and the placement.

## Kit changes (need the owner's sign-off)

`learning-lab/lesson-kit/triangles.js` → `speakNotation` gained five spoken forms (B5):
- ∛ → "the cube root of"
- ² → "squared"
- ³ → "cubed"
- ∥ → "is parallel to"
- an unspaced ratio `1:24,000` → "1 to 24,000"

A spaced colon ("Round 1: 2 trails") is left alone. Every lab that uses `speakNotation` (Panel Point, Wayfinder, Halfturn) still passes its suite. No new kit module was needed. The kit doesn't mention the lab (check-site's kit-coupling list now includes `quad-sheet|cinder ridge`).

## Decisions within the spec

- **`sc-write` is a written response,** not a graded kind, as Halfturn's `sy-write` is. So the lab tracks 86 question kinds (66 lesson + 8 practice + 12 final), not B4's 87.
- **The 53° angle at the trailhead** is computed once in the model from the trails (`atan2`). It's a given in the questions and is never asked for. check-site allows trig only on that line.
- **The rounding ranges in A7 are inclusive** (2.25–2.35 mi, 0.215–0.225 sq mi), so the tolerance is the half-step plus 10⁻⁹.
- **On the opening sheet,** the "Creek Climb" label runs vertically beside its trail, and the scale bar below the paper uses light ink on the dark page.
- **Review fixes (2026-12-06):**
  - The labels near the Middle Line use pixel offsets, so they don't overlap at any size.
  - Lesson 3 gained a "Missing measures" workbench card.
  - The map table draws a second bar for the chosen scale.
  - The enlarger shows the side ratios to the sheet.

  See the review report.

## Setup SQL

Re-run in the Supabase SQL Editor:
- `supabase/curriculum.sql` (the 86 question kinds and the skills)
- `supabase/catalog.sql`
- `supabase/rewards.sql` (the `quad-sheet` activity row and `quad-sheet.final`)

## Files

**The lab, `learning-lab/quad-sheet/`:**
- `index.html`, `main.js`, `quad-sheet.js`
- `logic/model.js`, `logic/questions.js`, `logic/workbench.js`
- `components/labs.js`, `components/sheet.js`
- `styles/quad-sheet.css`

**Tests:** `scripts/test-quad-sheet.mjs`, 58 checks.

**Wiring:**
- `content/classes/activities.mjs`
- `scripts/check-site.mjs`
- `supabase/rewards.sql`
- `curriculum/mtb-research/used-concepts.md`
- the generated pages and SQL (`classes/`, `ski/classes/`, `teacher-curriculum/geometry/`, `supabase/curriculum.sql`, `supabase/catalog.sql`, `curriculum/`)

## Naming (2026-12-18)

Owner rule: labs take their unit's title, lessons their topic's name, and badges, the final and the report plain names. Display text only; ids, routes, question ids and the `quad-sheet` folder are unchanged.

| What | Old | New |
|---|---|---|
| Lab | Quad Sheet: The Cinder Ridge Ride Map | Similarity and Scale |
| Lesson 1 (and badge) | Read the Sheet (Sheet Reader) | Scale Drawings |
| Lesson 2 (and badge) | Set Up the Proportion (Proportion Planner) | Proportional Reasoning |
| Lesson 3 (and badge) | Same Shape, Bigger Map (True to Shape) | Similar Figures |
| Lesson 4 (and badge) | Paper and Resin (Scale Master) | Scale Factors |
| Final | Cinder Ridge Mapper | Unit 6 Final |
| Report | Cinder Ridge Pocket Ride Map | Unit 6 Report |

Kept as the setting: the Cinder Ridge Trail Alliance, Mara Quinn, and the printed map's own title ("Cinder Ridge Pocket Ride Map") inside the report.
