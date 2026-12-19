# Wayfinder: Sign the Basin Loop

**Mathlete MTB · Geometry · Unit 4: Quadrilaterals and Polygons** · `learning-lab/wayfinder/` · the third Geometry lab.

Spec: `lesson-specifications/approved/geometry/geometry-u4-quadrilaterals-and-polygons.md` (approved 2026-12-04). Implementation report: `lesson-specifications/reports/geometry-u4-quadrilaterals-and-polygons-implementation.md`.

## The spec check

- **The spec's A10 script (A10.1)** was run against the kit before coding and again after the build. Both times it exited 0 with "Practice combinations checked: 352; checks: 542 … Checks: all passed".
- **The lab's own tests** (`scripts/test-wayfinder.mjs`) recompute every A10 value independently and compare each with the spec's number, written out as a literal. They cover all 73 lesson answers, the model's values and the four final rounds.
- **No numbers were corrected,** and no question or answer was changed.
- **The MUTCD Revision 1 re-check (B8)** was run before building, against FHWA's 11th Edition with Revision 1 (December 2025). Everything the spec uses is unchanged:
  - Table 2A-1's shapes, including the trapezoid "isosceles or right-angled"
  - Part 9's 9A.02, Table 9A-1's off-road sizes (STOP 18 × 18, YIELD 18 × 18 × 18, W11-1 and W11-15 18 × 18, W11-15P 18 × 12) and the placement guidance
  - Table 2B-1
  
  Section 2C.02's standard sentence still couldn't be extracted from the PDF (its Option paragraph is unchanged), so F4 keeps the 2009 quote, as the spec allows.

## The experience

The student designs the sign set for the **Basin Loop**, a fictional mountain-bike trail network, for the (also fictional) Basin Loop Trail Association. The sign set:
- a regular octagon 18 in across (STOP)
- an equilateral triangle with 18 in sides (YIELD)
- an 18 in square on its point (the Trail Crossing warning) and its 18 × 12 in plaque
- an isosceles trapezoid guide sign, bases 30 and 18 in, 6 in high, and a right trapezoid, bases 30 and 24 in

Two markers are the lab's own designs: the network's kite arrow and its slash marker, the parallelogram P(0, 0), Q(6, 0), R(10, 4), S(4, 4). The loop on the trailhead map is a pentagon with corners 100°, 120°, 95°, 110° and 115°.

| # | Route | Lesson | Interactive | Badge |
|---|---|---|---|---|
| 1 | `#quads` | Sorting the Sign Shapes | **Shape sorter:** sort the warning diamond, the plaque, the two guide signs, the arrow marker and the blue-square and black-diamond difficulty symbols into the family tree (quadrilateral, trapezoid, isosceles trapezoid, kite, parallelogram, rectangle, rhombus, square). Each wrong placement says which property is missing, and both the blue square and the black diamond land in the same families. **Trapezoid stretcher:** the top base from 6 to 30 in; the midsegment, the legs and the base-angle relation update. | Shape Sorter |
| 2 | `#parallelograms` | The Slash Marker | **Grid builder:** move P, Q, R or S (click, or keys 1–4 and the arrows), or load a preset (the slash marker, its S-at-(4, 5) draft, the arrow kite, a trapezoid, a rectangle). The proof panel checks the four tests (opposite sides parallel, opposite sides equal, diagonals bisect each other, one pair parallel and equal) with slopes, lengths and midpoints. | Slash Prover |
| 3 | `#rectangles` | Square and True | **Diagonal tester:** skew the plaque blank by an inch and the diagonals stop matching. Turn the warning square 0°, 15°, 30° or 45° and it stays a square, while its height reaches 18√2 ≈ 25.46 in on its point. The rhombus marker shows its perpendicular diagonals. | Square and True |
| 4 | `#regular` | The STOP Octagon | **Corner cutter:** cut equal corners off the 18 in square, from 0 to 9 in. Only x = 18 − 9√2 ≈ 5.27 makes every side equal, and the area is checked both ways (square minus corners, and ½ × perimeter × apothem). Presets: "STOP (x = 18 − 9√2)" and "Thirds". **Polygon fan:** n from 3 to 12, with the triangles from one corner, the interior sum and the regular angles. | Octagon Expert |
| 5 | `#angles` | Closing the Loop | **Loop walker:** ride the Basin Loop corner by corner. The turns (exterior angles) add up to 360°, and the rider ends facing the way they set off. Other loop presets give other n. | Loop Closer |

Each lesson follows the framework:
- objectives
- workbench cards (Simple / Advanced), each with "On the Basin Loop"
- a prediction step and a worked example
- guided questions and a three-question knowledge check
- a seeded "new numbers" practice sheet: 24 per lesson, with new quadrilaterals, markers, diagonals, regular polygons and loops each time

Lesson 1 ends with the written response `qp-why`: "Are the blue square and the black diamond the same shape?"

Finishing all five lessons unlocks **Wayfinding Certified**:
- **Items:** 10, 2 per lesson, covering 14 of the 15 skills. As the spec says, `square-properties` is practised in Lesson 3 only.
- **Rounds:** four, A–D, each a different fictional sign set with new numbers.
- **Pass mark:** 8 of 10 right on the first try.

The extension is the printable **Basin Loop sign schedule**. It is built only from the student's saved answers:
- the sign table: the octagon's side and area, the YIELD area, the most exact names, the diamond's diagonal and top height, the plaque's diagonal, and the trapezoid's midsegment
- the slash marker's slope, midpoint and fourth corner
- the loop's corners and turns (540° and 360°)
- the student's `qp-why` answer

Given values are labelled "(given)", and nothing is recalculated. It carries all four disclaimers.

Where it's listed:
- **MTB:** first on the five Geometry Unit 4 topic pages (`classes/geometry/<topic>/`), each opening its own lesson
- **Ski:** under "Also in Mountain Biking" on the five Ski ones
- **Exit:** back to the page the student came from, or else to Properties of Quadrilaterals

It replaces nothing.

## Decisions within the spec's latitude

- **No trigonometry (B8):**
  - The trapezoid stretcher shows an exact base angle only where it's clean (45° and 90°). Otherwise it states the relation (equal base angles, which add to 180° with the top angles).
  - The diamond turned 15° gives its height as read from the drawing. At 30° it's exact (9 + 9√3), and at 45° 18√2.
  - The regular-polygon apothems are given data (the spec's table), except the octagon's (9, half the width) and the hexagon's (derived in the lesson).
- **Exclusive definitions:** the trapezoid has exactly one pair of parallel sides, as the spec decides. The kite's opposite sides aren't equal, as the spec's feedback implies, so the sorter explains why a rhombus isn't placed as a kite.
- **Naming feedback:** the naming questions use the spec's own feedback for each option. Any other wrong option says "true, but not the most exact name" when it's an ancestor family, and names the missing property otherwise.
- **Symbols:** "parallel" and "perpendicular" are written as words, with no ∥ or ⊥ (B5). The √ and ∠ glyphs come from a system math font ("Wayfinder Symbols"), as in Panel Point.

## Kit changes (all generic; the kit names no lab)

**`lesson-kit/controls.js` `segs` (review fix, signed off by the owner 2026-12-04):** builds its buttons once and only re-marks `aria-checked`, so the button just pressed keeps keyboard focus. Every lab that uses `segs` benefits; all offline suites pass.

**`lesson-kit/polygons.js` (new, signed off by the owner 2026-12-04), on `frac.js`:** exact polygon facts, with no trigonometry and no eval.
- **Angles:** `interiorSum`, `regularInterior`, `regularExterior`, and finding n with `sidesFromExterior`, `sidesFromInterior` and `sidesFromSum` (each returns null when there's no whole n)
- **Coordinates:** `midpoint`, `dist2` and `isParallel`
- **`quadName`:** the most exact name, using the exclusive trapezoid. It tests for a right angle with the dot product at one corner.
- **Others:** `fourthVertex` (P + R − Q) and `regularArea` (½ × n × s × a)

No other kit file changed. The kit-coupling check now also forbids "wayfinder" and "basin loop" in the kit.

## The drawings

- **Exact model, approximate drawings:** the model is exact (fractions and surds). The drawings use floating point for placement only.
- **Visual conventions:**
  - equal sides carry ticks, right angles a square and parallel sides arrows, and every caption says the same in words
  - each drawing has an `aria-label` and a text description or table
  - no figure shows the answer to the question it sits under (an unknown is marked "?" or "x")
- **Screen readers:** the lab's own text goes through `voice()`, and every question carries `speak` (`speakNotation`), so a screen reader hears "angle P", "root 2" and "squared".
- **The signs:** they're drawn as plain outlines, with no sign faces, colours or legends.

## The photos (added 2026-12-16)

Six photos of real trails and signs in other places sit beside the drawings. They're in `assets/photos/Geometry/wayfinder/`, and `components/photos.js` holds each one's description, caption and credit.

| Where | Photo | Credit and licence |
|---|---|---|
| Opening | Singletrack at Sandy Ridge, Oregon | Bureau of Land Management (mypubliclands), CC BY 2.0 |
| Lesson 1, first card | Trailhead post at Hartman Rocks, Colorado: a five-sided sign above square symbol signs | Jeffrey Beall, CC BY 4.0 |
| Lesson 3, first card | Rectangular TRAIL CROSSING sign, Alabama | LakeMartinVoice, CC BY 2.0 |
| Lesson 4, first card | STOP sign on a trail gate, Red Deer, Alberta | kevinmklerks, CC BY 2.0 |
| Lesson 4, YIELD card | Point-down triangular trail-courtesy sign | Virginia State Parks staff, CC BY 2.0 |
| Lesson 5, first card | Trailhead map board, Egan Crest Trail System, Nevada | BLM Nevada, public domain |

- **The owner's request:** the owner chose these photos from free-to-use options. The owner's own photo pack held only links to photos on other sites, with no reuse rights, so none of those was used.
- **Licences:** each licence was checked on the photo's own Flickr or Wikimedia Commons page on 2026-12-16.
  - The credits are listed under References, with links (`board.credits`).
  - The References note adds `PHOTO_NOTE`: the photos are real, shown for context, and none is the Basin Loop.
  - Each caption names the real place.
- **Preparing the files:**
  - Each file was re-saved through a browser canvas, which strips EXIF and location data, and each is under 400 KB.
  - The map board is cropped above its emergency phone numbers.
  - The board itself has old bullet holes, which can be seen.
- **Questions and numbers:** no question, answer or number changed.
- **Printing:** the photos are hidden when printing, so the sign schedule stays one page.
- **Checks:** check-site verifies the photos:
  - they exist, at the path `photos.js` resolves to
  - each is under 400 KB with no EXIF block
  - each has its description, caption and credit
  - each is on the opening or its lesson
  - the References carry the credits

## Setup SQL

Re-run in the Supabase SQL Editor:
- `supabase/curriculum.sql`: the 95 question kinds → skills
- `supabase/catalog.sql`: the resource row
- `supabase/rewards.sql`: the `wayfinder` activity row and the `wayfinder.final` assessment

## Files

- **`learning-lab/wayfinder/`:**
  - `index.html`
  - `main.js`, the only file that talks to the site
  - `wayfinder.js`: the LAB config and the five lesson pages
  - `logic/model.js`: the network, the signs, the markers, the loop, the rounds, the notes and the references
  - `logic/questions.js`: the question bank, practice generators and final
  - `logic/workbench.js`
  - `components/labs.js`: the drawings and the seven interactives
  - `components/sheet.js`: the opening art and the sign schedule
  - `styles/wayfinder.css`, scoped under `.wayf`
- It shares the Algebra 1 workbench, prediction, written-response, tutor-panel and report components (`dream-line-project/components/`), and Map the Line's table styles.

## Tests

- **`node scripts/test-wayfinder.mjs`, 60 checks:**
  - the kit's polygons.js
  - every A10 value, all 73 lesson answers with their exact forms, and every spec trap and misconception code
  - every lesson question, and 400 seeded practice sheets per lesson
  - the generators' rules, 125 marker sets, and the practice shapes covering every quadrilateral name
  - the apothem table
  - the four final rounds, the answer positions in `f-classify`, and that no final value repeats a lesson value
  - the interactives' logic, read from the source
  - the disclaimers and their placement, the curriculum mapping, rewards.sql and main.js
- **`node scripts/check-site.mjs`:**
  - adds the lab to the LABS list
  - the four disclaimers word for word, and where they must appear
  - the five topic pages and the Ski "Also in" listing
  - no trigonometry in the lab's logic or sheet, with the measured apothems kept as data
  - polygons.js in the kit
  - no ∥ or ⊥ in the lab

## References

- MUTCD 11th Edition, Chapter 2A, Table 2A-1 (F1), FHWA, https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/Chapter2a.pdf
- MUTCD 11th Edition, Part 9 (F2, F3, F6, F7), FHWA, https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/part9.pdf
- MUTCD 2009 Edition, Section 2C.03 (F4), FHWA, https://mutcd.fhwa.dot.gov/htm/2009/part2/part2c.htm
- MUTCD 11th Edition, Chapter 2B, Table 2B-1 (F5), FHWA, https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/Chapter2b.pdf
- MUTCD 11th Edition with Revision 1, December 2025 (the B8 re-check), FHWA, https://mutcd.fhwa.dot.gov/kno_11th_Editionr1.htm
- IMBA Canada: Trail Difficulty Rating System (F8), https://imbacanada.com/trail-difficulty-rating-system/
- IMBA Canada: Trail Rating Guidelines (F9), https://imbacanada.com/trail-rating-guidelines/
- Minnesota DNR: Skill level and trail difficulty (F10), https://dnr.state.mn.us/ohv/difficulty.html
- O*NET 53-6041.00 Traffic Technicians, https://www.onetonline.org/link/summary/53-6041.00
- BLS Occupational Outlook Handbook: Graphic Designers, https://www.bls.gov/ooh/arts-and-design/graphic-designers.htm
- BLS Occupational Outlook Handbook: Civil Engineers, https://www.bls.gov/ooh/architecture-and-engineering/civil-engineers.htm

## Naming (2026-12-18)

Display names changed to the curriculum's own (owner rule: labs take the unit title, lessons the topic names). Ids, routes, question ids and the gameId are unchanged.

- Lab: Wayfinder → **Quadrilaterals and Polygons**
- Lessons (and their badges): Sorting the Sign Shapes (Shape Sorter) → **Properties of Quadrilaterals**; The Slash Marker (Slash Prover) → **Parallelograms**; Square and True (Square and True) → **Rectangles and Rhombuses**; The STOP Octagon (Octagon Expert) → **Regular Polygons**; Closing the Loop (Loop Closer) → **Interior and Exterior Angles**
- Final: Wayfinding Certified → **Unit 4 Final**
- Printable report: Basin Loop sign schedule → **Unit 4 Report** (its kicker still says what it holds: the sign schedule)
- Unit 3 recap links now read "Triangles, …" (was "Panel Point, …").
- Kept as story: the Basin Loop and its trail association, "Sign the Basin Loop" opening tagline.
