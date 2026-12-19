# Wheel Bench: Measure Every Circle

**Mathlete MTB · Geometry · Unit 7: Circles** · `learning-lab/wheel-bench/` · built 2026-12-06.

- **Spec:** `lesson-specifications/approved/geometry/geometry-u7-circles.md`
- **Research brief:** `curriculum/mtb-research/geometry-u7-circles.md`
- **Implementation report:** `lesson-specifications/reports/geometry-u7-circles-implementation.md`

The student is the bench technician at **Kettle Gap Cycles**, a fictional bike shop. The head mechanic, **Ari Lindqvist**, hands over the jobs. Two fictional wheels carry the whole unit:
- **the 29er:** a 622 mm rim (the ISO bead seat, F1) plus 58 mm of tire top and bottom, so 738 mm across
- **the 27.5:** a 584 mm rim (F2) plus 58 mm, so 700 mm across

Each wheel has 32 spoke holes on its rim circle.

## The spec check

Every A10 value was recomputed before coding with the spec's own script (`wheel-bench-keys.mjs`, using `frac.js`, `polygons.js` and `triangles.js`): 459 checks, 0 failed. It ran again after the build, with the same result. `scripts/test-wheel-bench.mjs` recomputes the values independently with the new `circles.js`. It doesn't import the spec's script. The spec's numbers are correct, and no correction was needed.

## The experience

Each lesson is a mission with its own route, opened from its Geometry topic page. The missions run in story order:

| Topic | Route | Lesson | Badge | Tool |
|---|---|---|---|---|
| Circumference | `#circumference` | 1: What "29" Means | Rollout | Rollout bench: rim 622 / 584, tire height 40–65 mm, roll one turn (the valve traces its path along a ruler), roll n turns; presets for the 29er, the 27.5 and the customer's 2,262 mm rollout; a speed-sensor chart card (2,326 against 738π ≈ 2,318.5: 7.5 mm, 0.3%) |
| Arc Length | `#arcs` | 2: Part of a Turn | Arc Reader | Turning wheel: an angle dial in 11.25° steps (one gap; arrow keys, Page Up/Down, Home/End, − and +), a wheel switch; minor and major arcs, arc length on the tire and on the rim circle |
| Central and Inscribed Angles | `#angles` | 3: Angles in the Rim | Template Reader | Rim template: modes for an angle at a hole, a triangle, a quadrilateral and a central angle; hole pickers (native selects, 0–31); "slide the vertex"; the octagon; presets 16 to 0 and 8, triangle 0-8-20, quad 0-6-14-24 |
| Area of Circles | `#area` | 4: The Sidewall Band | Band Width | Graphic planner: a wheel switch, a sector dial in 15° steps; disc, rim, band and sector areas in π form and to 0.1 cm²; a "sector strips" view (the disc cut into 16 sectors, laid into a near-rectangle πr by r) |
| Tangents and Secants | `#tangents` | 5: Ground, Wall and Ledge | Ledge Line | Ground, wall and ledge: scene tabs; on the ground, the radius ⊥ floor and point P 370 mm from the 27.5's hub (tangent 120 mm); against the wall, the 350 mm square; on the ledge, a height stepper 20–200 mm and x² = h(2r − h) for both wheels |

**Each lesson runs in this order:**
1. the hook (spec A6)
2. objectives
3. workbench cards (15 in all)
4. a prediction before the worked example and the tool
5. questions with three hints, a solution and named traps
6. a knowledge check
7. independent practice (seeded sheets of 24, two kinds per lesson)
8. the badge note

Recaps link back to Halfturn (`#rotate`, Lesson 2), Wayfinder (`#regular`, Lesson 3) and Panel Point (`#pythagoras`, Lesson 5). Lesson 5 ends with a written answer for the customer, `ts-write` ("A bigger wheel and a square step"). It's saved, shown in the report and printed on the cards.

**Answers.** Number answers accept commas and the π forms: 738π, 738 pi, 738*π, π alone, and 45π/2. A π answer is checked as its value. Typing π as 3.14 (2,317.3 for 738π) gets its own feedback: "That's π as 3.14. Use the π key and round at the end." That trap is added only where the 3.14 value lands outside the item's tolerance.

**The final, Wheel Bench Technician,** has 15 items, three per lesson, in four rounds A–D. All are number items. The pass mark is 12 of 15 right on the first try. The final is calculator-free: the floating calculator steps aside, and circle answers can be given in terms of π (every final π item has a whole coefficient).

**The extension, Know Your Wheel,** is one printable Letter page in black. It has:
- a card for each wheel, side by side, with the wheel drawn to the same scale (the tire, the rim circle, the 32 holes and the shaded 90° graphic sector)
- the student's saved answers on each card: the outer diameter, the circumference, the chart difference (29er), the spoke-hole gap and its length (29er), the sidewall band, the 90° graphic (29er) and the ledge reach at h = 100 mm. Given values are marked "(given)", and nothing is recalculated.
- the written answer, the Sources card (F1–F4) and all five disclaimers

It fits on one page whether blank, filled or with a long written answer.

The report shows slips in seven groups:
- π and circumference
- units and rolling
- arcs and degrees
- inscribed angles and polygons
- areas and bands
- tangents
- chords and secants

## Disclaimers (B6)

The five strings are in `logic/model.js`, word for word: `FICTION_NOTE`, `TIRES_NOTE`, `RIDING_NOTE`, `LEDGE_NOTE` and `AFFILIATION_NOTE`. They appear:
- all five on the opening screen and on Know Your Wheel
- string 2 beside the rollout bench and its chart card (Lesson 1)
- strings 3 and 4 beside the ground, wall and ledge scene (Lesson 5)

check-site and `scripts/test-wheel-bench.mjs` enforce both the wording and the placement.

## Kit changes (need the owner's sign-off)

- **New module, `learning-lab/lesson-kit/circles.js`** (pure, no DOM, no eval, no trigonometry, degrees only). It builds on `frac.js`, `triangles.js` (`sqrtExact`) and `polygons.js` (`regularExterior`). It provides:
  - **π multiples**, kept as `{ coef: Frac, value }` like the kit's roots: `piMultiple`, `circumference`, `circumferenceFromR`, `arcLength`, `circleArea`, `sectorArea`, `annulusArea` and `piText` ("738π", "π", "22.5π", "1555π/6")
  - **numbers from a measured circumference:** `diameterFrom`, `radiusFrom`, `turnAngle`
  - **arcs and angles,** for points numbered 0 … n − 1 clockwise: `gapAngle`, `arcBetween`, `inscribedAt`, `oppositeInscribed`, `chordsAngle`, `secantsAngle`, `tangentsCentral`
  - **lengths:** `tangentLength`, `chordPiece`, `secantTangent`, `edgeReach`

  Its offline tests are in `scripts/test-circles.mjs` (37 checks).
- **`validate.js`:**
  - `parseNumber` reads multiples of π (738π, 738 pi, 738*π, π, −π, 45π/2) as their value, so every existing lab is unaffected.
  - It strips cm, cm² and sq cm units, as it already did for mm.
  - A trap may carry its own `tolerance`. Without one, it keeps the 1.5% rule.
  - The unreadable message mentions π.
- **`triangles.js` `speakNotation`:**
  - π is read "pi", with a space when a letter follows: 2πr → "2 pi r".
  - ⊥ is read "is perpendicular to".
- **Not done in the kit:** reading ° as "degrees". That rule broke Panel Point's suite, which expects "45°" to stay as it is, and B7 says existing suites must pass unchanged. Wheel Bench reads ° as "degrees" through its own reader (`say` in `logic/questions.js`), so other labs' speech is unchanged.

Every offline suite still passes. The kit doesn't mention the lab: check-site's kit-coupling list now includes `wheel-bench|wheel bench|kettle gap`.

## Decisions within the spec

- **`ts-write` is a written response,** not a graded kind, as in Quad Sheet and Halfturn. It's still registered as a question kind (mapped to `secant-angles-segments`), so the total is B4's 100: 75 lesson, 15 final, 10 practice. The missions' graded lists hold the 74 checked items.
- **`cf-turns`, the "forgot the units" trap,** is 2.07 (4.8 km divided by the circumference in metres, 4.8 ÷ 2.3185), with its own tolerance of 0.5, so that 2 and 2.1 are caught too. The spec lists it as 2.
- **The rounding ranges in A7 are inclusive,** so the tolerance is the half-step plus 10⁻⁹. Exact items use 10⁻⁶.
- **The drawings are in millimetres** (a 29er is 738 units across), so strokes and type are sized in those units. The wheel art is generic: no brand, logo or sidewall text, and the graphic is an abstract sector.
- **The rollout bench is the only animation.** Under reduced motion, the wheel jumps to the end of its turn with the whole trace drawn.
- **Scene controls** (Lesson 5) are built only when the scene changes, so a pressed button stays in the page and keeps keyboard focus. This was found and fixed in the browser run.
- **The page's background turns white in print** (an inline print rule in `index.html`), so printing with background graphics on doesn't print a dark band under the card.

## The name (2026-12-06)

Built and reviewed as **True Round** (`learning-lab/true-round/`). The owner asked for a new name at sign-off, so it's now **Wheel Bench: Measure Every Circle**, id `wheel-bench`, at `learning-lab/wheel-bench/`. Before the SQL was first run, so there are no old rows. Lesson 5's badge, also called True Round, is now **Ledge Line**. The old address redirects here. The CSS root class `.tr` and the `tr-` prefix are internal and stayed.

## After the review (2026-12-06)

- **Addendum 1** (`lesson-specifications/approved/geometry/geometry-u7-circles-addendum-1.md`): the final's round A rolling item is 900 turns → 1,890 m, so its answer can't be copied from the prompt. `test-wheel-bench.mjs` checks this for every round (198 checks).
- **Review nits fixed:** the opening says about 3 hours with the final and the cards; the BikeRadar quote ends "easier …"; the lab's `PT` shows π coefficients with a thousands comma (1,361.61π), while typed answers still use the kit's plain `piText`.

## Setup SQL

Re-run in the Supabase SQL Editor:
- `supabase/curriculum.sql` (the 100 question kinds and the 15 skills)
- `supabase/catalog.sql`
- `supabase/rewards.sql` (the `wheel-bench` activity row and `wheel-bench.final`)

## Files

**The lab, `learning-lab/wheel-bench/`:**
- `index.html`, `main.js`, `wheel-bench.js`
- `logic/model.js`, `logic/questions.js`, `logic/workbench.js`
- `components/labs.js`, `components/card.js`
- `styles/wheel-bench.css`

**The kit:**
- `learning-lab/lesson-kit/circles.js` (new)
- `validate.js` and `triangles.js` (modified)

**Tests:**
- `scripts/test-wheel-bench.mjs`, 194 checks
- `scripts/test-circles.mjs`, 37 checks

**Wiring:**
- `content/classes/activities.mjs`
- `scripts/check-site.mjs`
- `supabase/rewards.sql`
- `curriculum/mtb-research/used-concepts.md`
- the generated pages and SQL: `classes/`, `ski/classes/`, `teacher-curriculum/geometry/`, the home page's course count, `supabase/curriculum.sql`, `supabase/catalog.sql`, `curriculum/`

## Naming (2026-12-18)

Owner rule: labs take their unit's title, lessons their topic's name, and badges, the final and the report plain names. Display text only; ids, routes, question ids and the `wheel-bench` folder (and the `true-round` redirect) are unchanged.

| What | Old | New |
|---|---|---|
| Lab | Wheel Bench: Measure Every Circle | Circles |
| Lesson 1 (and badge) | What “29” Means (Rollout) | Circumference |
| Lesson 2 (and badge) | Part of a Turn (Arc Reader) | Arc Length |
| Lesson 3 (and badge) | Angles in the Rim (Template Reader) | Central and Inscribed Angles |
| Lesson 4 (and badge) | The Sidewall Band (Band Width) | Area of Circles |
| Lesson 5 (and badge) | Ground, Wall and Ledge (Ledge Line) | Tangents and Secants |
| Final | Wheel Bench Technician | Unit 7 Final |
| Report | Know Your Wheel | Unit 7 Report |

Kept as the setting: Kettle Gap Cycles, Ari Lindqvist, the wheel bench itself, and activity names such as the rollout bench and "Ground, wall and ledge" (Lesson 5's ledge activity).
