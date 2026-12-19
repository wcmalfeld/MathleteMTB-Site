# Runoff: Drainage Day

**Mathlete MTB · Geometry · Unit 8: Area and Volume** · `learning-lab/runoff/` · built 2026-12-08.

- **Spec:** `lesson-specifications/approved/geometry/geometry-u8-area-and-volume.md`
- **Research brief:** `curriculum/mtb-research/geometry-u8-area-and-volume.md`
- **Implementation report:** `lesson-specifications/reports/geometry-u8-area-and-volume-implementation.md`

The student is the quantity planner for the **Kestrel Fork Trail Crew**, a fictional volunteer crew. Water is washing out a stretch of **the Hollow Line**, a fictional singletrack. The crew leader, **Sol Marchetti** (fictional; they/them), asks one question: how much has to be dug, piped, wrapped, filled and hauled, before anyone picks up a shovel?

One stretch of trail carries the whole unit. All of it is fictional, built on the Forest Service's published minimums (F1–F15):
- **the bench cut:** a 3 ft tread on a hillside rising 1 ft per 2 ft, with a 1:1 backslope. Its stakes are O (0, 0), T (3, 0) and B (6, 3), so the cut is 4.5 ft², and 540 ft³ = 20 yd³ over 120 ft.
- **the culvert:** a 12 in pipe, 8 ft long (wrap 8π ft², volume 2π ft³). It sits in a trapezoid trench 1.5 ft across the bottom, 3.5 ft across the top and 2 ft deep, so the backfill is 40 − 2π ≈ 33.72 ft³.
- **the drain dip:** 0.5 ft deep over 20, 10 and 20 ft (profile 15 ft², 45 ft³).
- **the outlet:** a sump shaped as a square pyramid 3 ft across and 2 ft deep (liner 15 ft², 6 ft³).
- **the gravel:** a pile shaped as a cone 8 ft across and 3 ft high (tarp 20π, gravel 16π ≈ 1.86 yd³), plus a 12 in rock.

## The spec check

Every A10 value was recomputed before coding with the spec's own script (A10.1, using `frac.js`): 238 checks, 0 failed. It was re-run after the build with the same result. `scripts/test-runoff.mjs` recomputes the values independently with its own formulas, and doesn't import the spec's script or trust the model's numbers. No correction to the spec was needed after approval.

## The experience

Each lesson is a mission with its own route, opened from its Geometry topic page:

| Topic | Route | Lesson | Badge | Tool |
|---|---|---|---|---|
| Area of Two-Dimensional Figures | `#cut` | 1: The Cut | Cut Sheet | Survey grid (axes in ft): presets (the bench cut, the spillway apron, the dip bottom, the knick), your own stakes tapped on the grid or typed as (x, y) pairs, "box it in" (the box and its corner triangles, dashed), "show base and height" (dashed height with a right-angle square) |
| Surface Area | `#wrap` | 2: The Wrap | Wrapped | Unroller: the culvert, the water tank, the sump, the gravel pile and the spillway box; flags such as "ends capped"; the solid and its labelled net side by side (the sump and pile show the height–radius–slant right triangle), with a table of the pieces |
| Volume | `#haul` | 3: The Haul | Truckload | Fill bench: cone and cylinder, or pyramid and prism, with the same base and height; fill the big one with three of the small ones; ft³ / yd³ / in³ tabs with a unit-cube drawing, presets for the pile and the sump, and the rock in cubic inches and feet |
| Composite Figures | `#backfill` | 4: The Backfill | Backfilled | Trench builder: pipe 9–24 in, room 12 or 15 in each side, length 6–12 ft; the pipe hatched and labelled "removed". The drain dip: L1, L2, L3 and depth, split into two triangles and a rectangle |
| Three-Dimensional Geometry | `#drawings` | 5: The Drawings | Plan Reader | Slicer (five solids × five cuts, the plane drawn on the solid and the slice beside it), spinner (six shapes, each drawn with its axis beside the solid it sweeps), net matcher (the net beside its folded solid) |

**Each lesson runs in this order:**
1. the hook (spec A6)
2. objectives
3. workbench cards (14 in all)
4. a prediction before the worked example and the tool
5. questions with three hints, a solution and named traps
6. a written answer, saved for the Work-Day Sheet
7. a knowledge check
8. independent practice (seeded sheets)
9. the badge note

**The final, Drainage Planner,** unlocks with all five badges. It has 15 items (three per lesson) in four rounds with new numbers, and the pass mark is 12 right on the first try. π answers can be typed as 40.5π, 40.5 pi or a decimal. Mixed answers (50 − 2.5π) are asked as decimals. The calculator steps aside on the final, as on every mission-shell final.

**The Work-Day Sheet** is one printable Letter page in black, filled only from saved answers. It has the cut on its grid, the culvert in its trench, the dip's profile, and the outlet and pile as tables. It also carries the five written answers (each prints up to six lines), the sources, and the four disclaimers plus "Quantities are rounded up and checked by the crew leader."

**The report** adds slips by kind (heights and halves, radius and diameter, faces and slants, units, the ⅓, adding and subtracting pieces, slices, nets and spins) and the crew's notes.

## Disclaimers (spec B6)

They appear word for word, and check-site enforces both the strings and where they go:
1. The crew, the trail and its numbers are made up for this lab.
2. The shapes and minimum sizes come from the US Forest Service's published standard trail drawings and its Trail Construction and Maintenance Notebook. Mathlete isn't affiliated with the Forest Service.
3. This lab is about geometry, not trail building. It doesn't teach you to build or repair a trail. Trail work needs the land manager's permission and a trained crew leader, and every real project has its own design.
4. The pipe, trench, pile and rock are simplified shapes, and the numbers are rounded classroom numbers, not a design for a real trail.

**Where they appear:**
- all four on the opening and on the Work-Day Sheet
- string 4 beside the fill bench (Lesson 3)
- strings 2 and 3 beside the trench builder (Lesson 4)

There are no photos (the owner's choice at Gate A). Every drawing is the lab's own SVG, after the Forest Service's standard drawings, with a text description and a table of its measurements.

## Kit changes

**New: `learning-lab/lesson-kit/solids.js`.** Pure, with no DOM and no eval, and built on `frac.js`, `triangles.js` (exact roots) and `circles.js` (π text):
- **Exact values:** every area and volume is a + bπ with exact fractions: `val`, `add`, `sub`, `scale`, `value`, `same`, `text` ("40 − 2π", "π/6", "16π/27") and `typedForm`.
- **Areas:** triangle, parallelogram, rectangle, trapezoid, circle and semicircle (by diameter), and polygons by the exact shoelace formula, with `boundingBox` for the box method.
- **Slants:** `slant`, an exact root.
- **Surface areas:** box faces, prisms with open faces left out, cylinder (lateral and total), square-pyramid lateral, cone lateral, and sphere (πd²).
- **Volumes:** prism, cylinder, pyramid, cone and sphere (πd³/6).
- **Unit conversions:** ft³→yd³, in³→ft³ and in²→ft².
- **Three 3-D tables:** 11 cross-sections, 9 nets and 6 solids of revolution, with `crossSection`, `netOf`, `revolve`, `isSolidOfRevolution` and `othersIn`.

It is tested by `scripts/test-solids.mjs` on neutral numbers, and names no lab. `validate.js` and `ask.js` didn't change: the π answers use the reader Wheel Bench added.

`scripts/check-site.mjs`'s kit-coupling list now matches `\bevolve\b` (Project Evolve) as a whole word, so `revolve` in `solids.js` isn't mistaken for a lab name. Runoff's names (runoff, kestrel fork, hollow line, sol marchetti) are on the list.

## Review

Reviewed 2026-12-08: NEEDS REVISION (`lesson-specifications/reports/geometry-u8-area-and-volume-review.md`). The approved fixes were applied the same day:
- keyboard focus kept on rebuilt controls
- the spinner's own solids
- the tool features listed above
- text and order nits

All checks were re-run and pass. **Gate C signed off by the owner 2026-12-08.** Still open: N7 and N11 (spec) and N10 (the site-wide whiteboard print rule).

## The photos (2026-12-16)

The owner chose four photos and a unit cover from the Runoff photo pack ("add your picks to both labs and use those covers"). This changes the "no photos" choice made at Gate A (spec, "Art").

| Where | Photo | Credit |
|---|---|---|
| Lesson 1, The cut | a bench cut in Oregon | Bureau of Land Management, public domain |
| Lesson 3, The haul | dirt jumps in Canberra | Bidgee, CC BY-SA 3.0 AU |
| Lesson 4, The backfill | a crew shaping a turn in Idaho | US Forest Service, public domain |
| Lesson 5, The drawings | the back of a berm in Erfurt | Kai Kemmann, CC BY-SA 4.0 |
| Unit 8 card on the Geometry page | two riders in a hand-built berm | Leslie Kehmeier, CC BY 2.0 (from its Flickr page; Wikimedia Commons says public domain, so the stricter one is used) |

- **Missing:** Lesson 2 (surface area) has no photo. No openly licensed photo of a culvert under a bike trail was found.
- **Code and files:** `components/photos.js`, `assets/photos/Geometry/runoff/` (web-sized, no metadata). Credits are under References on the work site, and on the unit card for the cover.
- **Honesty:** captions name the real places. The photos aren't the lab's crew or trail, nothing is measured from them, and they don't print on the Work-Day Sheet.

## Setup SQL

Re-run in the Supabase SQL Editor:
- `supabase/curriculum.sql`: the 99 question kinds and the topic hooks
- `supabase/catalog.sql`: the catalog row
- `supabase/rewards.sql`: the activity row and `runoff.final`

## Files

- **The page:** `learning-lab/runoff/index.html`, which loads the progress scripts, the kit's styles, Dream Line's and Map the Line's styles, then `styles/runoff.css` and `main.js`
- **The site connection:** `main.js` (the only file that talks to the site; question ids are `runoff:<id>`)
- **The lesson pages and LAB config:** `runoff.js`
- **The model:** `logic/model.js` (stakes, trench, dip, sump, pile, rock, the practice spaces and rounds A–D), `logic/questions.js` (every question, practice, the final, `questionKinds()`) and `logic/workbench.js`
- **The components:** `components/labs.js` (the drawings and five interactives) and `components/sheet.js` (the opening art and the Work-Day Sheet)
- **The tests:** `scripts/test-runoff.mjs` (195 checks) and `scripts/test-solids.mjs` (29 checks)
- **check-site:** a LABS entry and the Unit 8 block (disclaimers and their placement, topic links, Ski "Also in", the kit)

## Tests

```
node scripts/test-runoff.mjs     # 195/195
node scripts/test-solids.mjs     # 29/29
node scripts/check-site.mjs      # 668/668
```

The browser run-through (puppeteer-core in a scratchpad, local Chrome) passed 46/46:
- every lesson through the page, with two wrong answers first
- typed forms (8pi, 25.12, π/6, 256pi)
- a reload
- the final failing at 11 and passing at 12
- the sheet's print on one Letter page, three ways: filled, with long answers, and blank
- 390 px, with no sideways scroll and 44 px controls

## Naming (2026-12-18)

Owner rule: labs take their unit's title, lessons their topic's name, and badges, the final and the report plain names. Display text only; ids, routes, question ids and the `runoff` folder are unchanged.

| What | Old | New |
|---|---|---|
| Lab | Runoff: Drainage Day | Area and Volume |
| Lesson 1 (and badge) | The Cut (Cut Sheet) | Area of Two-Dimensional Figures |
| Lesson 2 (and badge) | The Wrap (Wrapped) | Surface Area |
| Lesson 3 (and badge) | The Haul (Truckload) | Volume |
| Lesson 4 (and badge) | The Backfill (Backfilled) | Composite Figures |
| Lesson 5 (and badge) | The Drawings (Plan Reader) | Three-Dimensional Geometry |
| Final | Drainage Planner | Unit 8 Final |
| Report | Work-Day Sheet | Unit 8 Report |

Kept as the setting: the Kestrel Fork Trail Crew, Sol Marchetti, the Hollow Line, the cut, culvert, haul and backfill as things in the story.
