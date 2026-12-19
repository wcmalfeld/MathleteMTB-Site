# Lap Map: Race-Day Venue

**Mathlete MTB · Geometry · Unit 9: Coordinate Geometry** · `learning-lab/lap-map/` · built 2026-12-18.

- **Spec:** `lesson-specifications/approved/geometry/geometry-u9-coordinate-geometry.md`
- **Research brief:** `curriculum/mtb-research/geometry-u9-coordinate-geometry.md`
- **Implementation report:** `lesson-specifications/reports/geometry-u9-coordinate-geometry-implementation.md`

The student is the junior mapper on the course crew of **Fallow Ridge Racing**, a fictional organiser putting on a fictional XCO race at the fictional **Fallow Ridge** venue. The course designer, **Marisol Quint** (fictional; they/them), asks one question: where does everything go, and can we prove the layout meets the rules? The mapping lead, **Dev Halloran** (fictional; they/them), checks the map. The UCI's real course rules (start box, arrows, crossings, feed and finish zones) are used only as geometry.

One map carries the whole unit. It's the lab's own, on a local venue grid in metres (with a real-size UTM-style grid in Lesson 1):
- **the lap:** B (150, 100) → W1 (330, 340) → W2 (810, 700) → W3 (1050, 380) → W4 (840, 100) → B, with sides 300, 600, 400, 350 and 690 m (2,340 m on the map)
- **the short track:** a cut-through from J (570, 520), halfway up the climb, straight south to K (570, 100): the loop B → W1 → J → K is 1,440 m
- **the arrows:** 10 m either side of each junction on its straight, (562, 514) and (578, 526) at J
- **the headings:** slopes 4/3, 3/4, −4/3, 4/3 and 0; a right angle at W2, and W3W4 ∥ BW1
- **the crossings:** X₁ through E (240, 220), X₂, X₃ (x = 600) and X₄, each perpendicular to its section
- **the start box:** P (154, 97), Q (244, 217), R (236, 223), S (146, 103): a 150 m by 10 m rectangle, (0, 0), (90, 120), (82, 126), (−8, 6) when slid so P is at the origin

## The spec check

Every A10 value was recomputed before coding with the spec's own script (A10.1, on the kit's `frac.js`, `line.js`, `polygons.js`, `triangles.js` and `equation.js`): 248 checks, 0 failed. It was re-run after the build with the same result. `scripts/test-lap-map.mjs` recomputes the values independently with its own arithmetic (its own fractions, distances, midpoints, lines and quadrilateral names), and doesn't import the spec's script or trust the model's numbers. No correction to the spec was needed after approval.

## The experience

Each lesson is a mission with its own route, opened from its Geometry topic page:

| Topic | Route | Lesson | Badge | Tool |
|---|---|---|---|---|
| Distance Formula | `#lap` | 1: The Lap | Lap Measured | Grid reader: two point pickers or typed points, presets (start straight, climb, both descents, bottom straight, W1 to W3), the segment's right triangle and its legs, a real-size coordinates toggle, "Walk the lap" adding one side at a time to the 2,340 m total (with the map note) |
| Midpoint Formula | `#arrows` | 2: The Arrows | Arrowed | Arrow placer: J, J₂, the start-line stakes, the box diagonals; the steps in and out; "Turn here" (the short track: the ends' midpoint leaves J); "Lose a stake" with x and y checked by the midpoint; a midpoint tool with two pickers |
| Slope Review | `#headings` | 3: The Headings | On Heading | Slope probe: presets (the five sides and the cut-through), two pickers, the rise-and-run triangle, Δy ÷ Δx and the slope's kind; "Compare" highlights parallel or perpendicular sections (thick, dash-dotted and labelled); a grade picture beside the map picture |
| Equations of Lines | `#crossings` | 4: The Crossings | Crossings Drawn | Crossing tool: section picker, a 10 m-step slider, the section in both forms, the crossing's equation and the product −1; bisector mode with a probe slider showing both exact distances; presets X₁–X₄ and the announcer's line |
| Coordinate Proofs | `#start-box` | 5: The Start Box | Box Proved | Proof bench: the start box, the finish zone, two pads and triangle W1W2W3; a corner picker and "Slide to origin" (the original dashed, the translation arrow); each side's slope and length and each diagonal's midpoint and length, with "Pin to proof"; a classifier for four typed corners |

**Each lesson runs in this order:**
1. the hook (spec A6)
2. objectives
3. workbench cards (15 in all). Their examples use the riders' paddock (fictional), never a graded item's numbers (review I1; tested)
4. a prediction before the worked example and the tool
5. questions with three hints, a solution and named traps (69 in all: number, point and pair, line, choice and one two-column proof)
6. a written answer, saved for the Venue Map Sheet
7. a knowledge check
8. independent practice (seeded sheets: 28, 12, 15, 24, 15, 15, 56, 56 and 20)
9. the badge note

**The final, Venue Mapper,** unlocks with all five badges. It has 15 items (three per lesson) in four rounds with new numbers, and the pass mark is 12 right on the first try. Roots can be typed exactly (200√13) or as decimals. Lines asked in slope-intercept form must be in that form: the right line in another form is answered "right line, wrong form" and isn't counted. The calculator steps aside on the final, as on every mission-shell final.

**The Venue Map Sheet** is one printable Letter page in black, filled only from saved answers (the stakes are labelled "given"). It has the venue map, the map's lengths, the arrows, the headings, the crossings and posts, the start box and its proof, the five written answers (each prints up to five lines), the sources, the four disclaimers and "Every placement on this map is checked by the race officials before race day."

**The report** adds slips by kind (distances and roots, perimeters, midpoints and endpoints, slopes and signs, parallel and perpendicular, equations and intercepts, placing and proving, naming shapes), the crew's notes, and which of the five tools were used.

## Disclaimers (spec B6)

They appear word for word, and check-site enforces both the strings and where they go:
1. The race organiser, its crew, the venue, the course and every map coordinate in this lab are fictional. The race rules quoted are the UCI's real ones (UCI Cycling Regulations, Part 4, 2026 edition); Mathlete isn't affiliated with the UCI or any event.
2. Map distances here are straight lines on a flat grid. A real course bends, climbs and descends, so the distance you ride is longer than any straight line on the map.
3. This lab practises coordinate geometry. It isn't guidance for designing, marking or making a race course safe: real courses are laid out by organisers and approved by the race officials under the rules.
4. This placement rule is the lab's model, not a UCI rule.

**Where they appear:**
- strings 1–3 on the opening; all four on the Venue Map Sheet (with the officials note)
- string 2 in Lesson 1 beside the lap total, and in the grid reader once the lap is walked
- string 4 beside the feed zone (`m-fz`), the crossing tool (and inside it), and the medical post and announcer's line (`l-med`, `l-bis-2`)

There are no photos (the owner's choice at Gate B). The map is the lab's own SVG: north up, east right, a north arrow, grid lines labelled in metres, every point a labelled marker (its coordinates on hover and in the points table), sections named, crossings dashed with a right-angle mark. Lines are told apart by dash, weight and label, never colour alone.

## Kit changes

**New: `learning-lab/lesson-kit/coords.js`.** Pure, with no DOM and no eval, and built on `frac.js`, `line.js`, `polygons.js` and `triangles.js`:
- `distance(A, B)`: an exact root (`sqrtExact(dist2(A, B))`)
- `endpoint(M, A)`: the other end, 2M − A
- `perpSlope(m)`: −1/m, with 0 ↔ undefined (null)
- `lineThrough(P, m)`: `{ m, b }` or `{ vertical: x }`
- `lineText(L)` and `pointSlopeText(L, P)`: text the kit's line checker accepts. Point-slope always writes the slope ("y − 3 = −1(x − 3)"), because the checker can't read "−(x − 3)".
- `perpBisector`, `sameLine`, `onLine`, `translate`, `placeAtOrigin`
- `classifyBySlopes(quad)`: 'rectangle', 'parallelogram', 'trapezoid' or 'none'
- `quadProblem(quad)`: null for a true four-sided figure, or 'repeated', 'collinear' or 'crossed' (added after the review, N5; the proof bench's classifier refuses those shapes)

It is tested by `scripts/test-coords.mjs` on neutral numbers (38 checks), and names no lab. No other kit file changed.

`scripts/check-site.mjs`'s kit-coupling list now includes Lap Map's names (lap-map, lap map, fallow ridge, marisol quint, dev halloran, venue map sheet, venue mapper).

## Setup SQL

Re-run, in this order:
- `supabase/curriculum.sql`: the 98 question kinds and the three new topic hooks
- `supabase/catalog.sql`: the catalog row
- `supabase/rewards.sql`: the activity row and `lap-map.final`
- `supabase/mistakes.sql`: the plain names of the lab's mistake codes

## Files

- **The page:** `learning-lab/lap-map/index.html`, which loads the progress scripts, the kit's styles, Dream Line's and Map the Line's styles, then `styles/lap-map.css` and `main.js`
- **The site connection:** `main.js` (the only file that talks to the site; question ids are `lap-map:<id>`)
- **The lesson pages and LAB config:** `lap-map.js`
- **The model:** `logic/model.js` (the venue, the box, the crossings, the practice spaces and rounds A–D), `logic/questions.js` (every question, practice, the final, `questionKinds()`) and `logic/workbench.js`
- **The components:** `components/labs.js` (the venue map and the five tools) and `components/sheet.js` (the opening art and the Venue Map Sheet)
- **The tests:** `scripts/test-lap-map.mjs` (198 checks) and `scripts/test-coords.mjs` (38 checks)
- **check-site:** a LABS entry and the Unit 9 block (disclaimers and their placement, topic links, Map the Line still second on Slope Review, Ski "Also in", the kit)

## Tests

```
node scripts/test-lap-map.mjs    # 198/198
node scripts/test-coords.mjs     # 38/38
node scripts/check-site.mjs      # 946/946
```

The browser run-through (puppeteer-core in a scratchpad, local Chrome) passed 56/56:
- every lesson through the page, with a trap answer first
- typed forms: 721.11, 10√226, 100√13, and the line "100 = y"
- each tool's presets and results, and focus kept after a redraw
- a reload, a new practice sheet
- the final passing at 12 of 15, with the calculator hidden
- the sheet's print on one Letter page three ways: filled, with a long answer, and blank
- 390 px, with no sideways scroll and 44 px controls

## Review fixes (2026-12-18)

The review (`lesson-specifications/reports/geometry-u9-coordinate-geometry-review.md`) found NEEDS REVISION. The owner approved every fix, and spec Addendum 1 records them:
- **I1:** the workbench examples moved to the fictional paddock, and a test checks that no card result is a graded answer.
- **N5:** the classifier refuses degenerate shapes (`quadProblem`).
- **N6:** the final's "rectangle" option for a parallelogram is now `wrong-class`.
- **N8:** the bench corners are named Z₁–Z₄, G₁–G₄ and H₁–H₄.
- **N10:** the remaining numbers are computed.
- **N2:** the sheet prints all four disclaimers.
- **N3:** the Lesson 4 hook has a new line.
- **N4:** the badge is "Box Proved".
- **N7:** `real-grid-digits` is removed, leaving 61 codes.
- **N9:** no F# or A# ids are shown to students.
- **N1:** the arrow placer has no section picker (approved).

`supabase/mistakes.sql` was rebuilt without `real-grid-digits`.


## Naming (2026-12-18)

Owner rule: labs take their unit's title, lessons their topic's name, and badges, the final and the report plain names. Display text only; ids, routes, question ids and the `lap-map` folder are unchanged.

| What | Old | New |
|---|---|---|
| Lab | Lap Map: Race-Day Venue | Coordinate Geometry |
| Lesson 1 (and badge) | The Lap (Lap Measured) | Distance Formula |
| Lesson 2 (and badge) | The Arrows (Arrowed) | Midpoint Formula |
| Lesson 3 (and badge) | The Headings (On Heading) | Slope Review |
| Lesson 4 (and badge) | The Crossings (Crossings Drawn) | Equations of Lines |
| Lesson 5 (and badge) | The Start Box (Box Proved) | Coordinate Proofs |
| Final | Venue Mapper | Unit 9 Final |
| Report | Venue Map Sheet | Unit 9 Report |

Mentions of other labs now use their new names: Map the Line → Algebra 1's Linear Relationships lab; Panel Point → Unit 3, Triangles; Halfturn → Unit 5, Transformations. Kept as the setting: Fallow Ridge Racing, Marisol Quint, Dev Halloran, the lap, arrows, crossings and start box.
