# Map the Line: the MTB Ride Data Lab

This is the Algebra 1 lab for Unit 3: Linear Relationships. It was built from [lesson-specifications/approved/algebra-1/linearRelationships.md](../lesson-specifications/approved/algebra-1/linearRelationships.md).

As the PRD asks, it **extends the Slope & Linear Relationships Lab** rather than competing with it:
- **Same address and id:** it lives at `/learning-lab/slope-lab/` with tracking id `slope-lab`, so course links, saved answers and rewards rows carry on.
- **Old shell replaced:** the old app (Learn, Explore and Practice pages) is gone.
- **Everything useful kept:**
  - the **original 32 questions** with their ids, diagrams and specialised checker
  - the **slope engine**
  - the **Trail Designer's ideas**, now in the rise-over-run visualizer and the trail profile designer

- **Curriculum:** it covers all six Unit 3 topics and all 19 of their skills. Its home topic is Slope and Rate of Change.
- **Topic links:** each topic page opens its own stage, for example "Opens at: Stage 1: Scout the Mountain".
- **Skills from the original bank:** those questions still count toward the slope-intercept and writing-equations skills they mapped to before.
- **Time:** 40–55 minutes. **Level:** beginner to advanced.

## Checking the PRD

Every value in section 30 was recomputed by the engine (`logic/linear.js`, exact fractions), and all of them are right:

| PRD item | Result |
|---|---|
| Quadrants | I, II, III, IV and the origin |
| Different scales | (60, 10) |
| Profile points | (0, 1200) … (600, 1205) |
| (0, 1200) → (300, 1215) | ±0.05 = ±5% |
| Flat section | 0 |
| Vertical line | undefined (never Infinity) |
| 12 m over 240 m / 120 m | 5% / 10% |
| Linear / nonlinear tables | 1200, 1205, 1210, 1215 linear; 1200, 1205, 1211, 1215 nonlinear |
| Distance each minute | 0, 240, 480 … linear and proportional; pump track nonlinear |
| d = 240t | k = 240 m/min, through the origin |
| e = 1200 + 0.05x | linear, intercept 1200, not proportional |
| Riders | A k = 200, B k = 240, C ratios 180, 195, 210 (not proportional) |

No corrections were needed.

Two small clarifications:
- **Doubling the run:** the PRD's Stage 3 prediction ("elevation increases by 10 m but horizontal distance doubles") is asked as "same 10 m rise, run doubles from 200 to 400 m", so the answer is unambiguous: the slope halves.
- **Highest point:** "At what distance does the highest point occur?" is answered as "from 300 m to 400 m", because the profile is flat at 1215 m.

All the data is labelled fictional, and no real location is used. Grades are classroom calculations, not design standards. Undefined slope is never presented as a rideable trail. check-site enforces all of these.

## The experience

| Stage | What happens |
|---|---|
| 1 Scout the Mountain | A **mountain map** with a coordinate grid, the trailhead at the origin. Students tap features, or move a waypoint with sliders. Then quadrants, a point on an axis (no quadrant), the GPS finder (with reversed-order traps), a **map with 20 m and 5 m scales** (with count-instead-of-scale and same-scale traps), and a placement challenge on the grid. There is practice too. |
| 2 Plot Your Line | **Plot the GPS readings**: click to snap to the grid, or type them. Build the elevation profile on different scales; climb, flat and descent are labelled. A **linked map and profile** view: select a waypoint in either and both highlight. Then read the graph (click a point), describe patterns, and find a missing waypoint. |
| 3 Measure the Grade | Rise, run, slope and grade, uphill and downhill (signed vs "5% downhill"). A prediction (same rise, double the run) leads to the **rise-over-run visualizer**: drag point B or use the sliders, with live rise, run, slope, grade and angle, and an undefined vertical case. It carries the Trail Designer's challenges. Then slope from points, tables, graphs and words, the connector challenge, and run vs along-trail distance. Practice, plus the **original 24-question practice bank** at three levels (optional). |
| 4 Read the Terrain | Positive, negative, zero and undefined slope. Classify steep and shallow profiles. Negative slope isn't negative elevation, and not all downhills have the same slope. A short written explanation, with a sample response. |
| 5 Analyze Rider Data | Constant rate of change, first differences and y = 1200 + 0.05x. Four tables (linear or not), plus an **unequally spaced** one. Words, tables, graphs and equations in both directions. The **trail profile designer**: change one section and linearity breaks. Practice, plus the **original 8-question transfer challenge** (optional; still the `slope-lab.transfer` assessment). |
| 6 Find Your Flow | The **ride data dashboard**: speed and time sliders, and a head start that turns proportional into linear-not-proportional. Then d = 240t and k from a table, which graphs pass through the origin, linear vs proportional side by side, writing d = 180t and d = 210t, and the flow challenge with riders A, B and C. There is practice too. |
| Ultimate Ride Analysis Challenge | Five tasks (16 questions): map a network across all four quadrants; plot and read an elevation profile; positive, negative, zero and undefined slopes; a linear table, its rate, its equation, its graph and what its numbers mean; and classifying proportional, linear and nonlinear datasets. Students pass with **13 of 16 right on the first try** (hints are fine), across four networks. Task 5’s datasets come under neutral letters in a different order each round. |
| Ride Data Report | The plotted map, the ordered-pair table, the profile, the slopes, the linear relationships, k, and the student's own interpretation (saved for the tutor). |
| Report | Accuracy and attempts for each of the six topics; answers done independently vs with help; misconceptions; review items; badges; and how many of the original bank's questions are done. |

The badges are Trail Scout, GPS Mapper, Grade Analyst, Terrain Reader, Ride Data Analyst and Flow Master.

The workbench, prediction-first steps, tutor panel and report blocks are the shared Algebra 1 ones from The Dream Line labs, so all of Algebra 1 has **one tutor interface**. The page loads Unit 1's `dream-line.css` for them.

## Progress continuity

- **Same storage slot:** the old lab saved to the same browser key the shell uses (`mathlete-slope-lab:v1:<student>`).
- **Migration:** on first load, `migrate()` renames old upper-case records (F3) to lower case (f3), so they count here.
- **Server records:** the server already stored lower-case ids (`slope-lab:f3`), so account history lines up too.
- **Snapshots:** `main.js` keeps the original bank's detailed answer snapshots for "Review My Mistakes".

## Review fixes (2026-12-05)

A retroactive review (`lesson-specifications/reports/map-the-line-review.md`) found M1–M10. The owner approved all of them. M3 (the framework's objectives, knowledge checks, practice for Stages 2 and 4, and predictions) and M10 (two more Task 4 questions) go through a spec addendum. The rest are fixed:

- **M1, the final counts first tries only:** `firstTry: true`, as in both Dream Line labs. The hook and the "not yet" message say so.
- **M2, final answers vary by round:**
  - Task 4's ride table is linear in rounds 2 and 4 (Cedar Bowl and Alder Ridge), not in rounds 1 and 3.
  - Task 5's three datasets appear as Dataset A, B and C, labelled only by their axes, in a different order each round (`TASK5_ORDER`). Their options rotate by round.
  - Task 3's undefined-slope question shows a vertical and a horizontal line (P and Q, alternating by round) and asks which is undefined.
- **M4, keyboard focus:** in the plotting questions, "Check my points", "Get a hint" and "Remove" keep focus on their button, or on the feedback when the button goes away.
- **M5, phone width:** figures lose the browser's default 40 px side margins, `.mt-two` is one shrinkable column on phones, and map labels near the right edge read leftward.
- **M6, touch targets:** feature buttons and toggles are at least 44 px.
- **M7, crowded profiles:** the two plotted elevation profiles (`pl-profile`, `fb-profile`) don't print point names on the graph (`grid.noLabels`); the list beside them gives every point. Profile y-axis numbers sit a little further from the axis.
- **M8, answers from the data:** the remaining typed-in answers are now read from `data.js` or computed by `linear.js`.
- **M9, traps everywhere:**
  - Every typed-number and expression question now has traps: practice rates, the final's highest point, flat slope, rate and equation, `pl-desc`, `tr-zero-m`, `pf-180` and `pf-table-eq`.
  - The unused "pixel distances" code is gone, because points snap to the grid.

**Shared code:** `plotPoints` and `gridSvg` are shared with Frame the Line and Uplift. They gain the focus fix and the inward edge labels. Profile labels are hidden only where a question asks (`noLabels`), so both labs' graphs are otherwise unchanged. Their suites and a browser check of their plotting questions pass.

## Addendum 1 (2026-12-05)

The addendum is `lesson-specifications/approved/algebra-1/map-the-line-addendum-1.md` (review findings M3 and M10). It brings each stage in line with the teaching framework and widens Task 4 of the final:

- **Objectives:** each stage opens with "In this stage you will:" and one objective per skill of its topic (`STAGE_OBJECTIVES`, 19 in all: four in Stage 3, three elsewhere). It reuses Unit 1's `dl-objectives` note, with list styles scoped under `.mtl`.
- **Predictions (predict first):** five new ones, through the shared `predict()`. Each reveal computes its numbers from the lab's engine:
  - Stage 1: a point with negative x and positive y. The reveal is the quadrant-signs table.
  - Stage 2: does 15 m over 300 m look steep on these scales? The reveal is slope 0.05 (5%), and the profile plotting question follows it.
  - Stage 4: the slope as the run shrinks (run 10 → 1, 1 → 10, 0.1 → 100).
  - Stage 5: is the pump track linear? (changes +160, +220, +150, +260)
  - Stage 6: is d = 100 + 240t proportional? (ratios 340, 290)
- **Knowledge checks:** a "Knowledge check · Check your understanding" card (`mt-<stage>-kc`) after the activities and before the independent practice: `kc-sc-1..3`, `kc-pl-1..3`, `kc-gr-1..4`, `kc-tr-1..3`, `kc-ld-1..3` and `kc-pf-1..3`. They join their stage's `graded` list, and the tutor's jump links include each card.
- **New independent practice:**
  - Stage 2 "More tables" (`ox-plot`, `ox-pat`, six tables). The kit's practice box can't draw the lab's plotting type, so `labPractice()` draws it with the same storage (`variant:plot`, keys `v<n>`), so the kit counts completion the same way.
  - Stage 4 "More lines" (`tx-kind`, `tx-dir`, six lines) uses the kit's box.
- **Final (M10):** Task 4 gains `fd-graph`, which asks which of four graphs shows the table (the `fourLines` figure: the right line, one through the origin, one ten times as steep and one going down). It also gains `fd-mean`, which asks what b and m mean. The right letter and position move every round. 16 questions; pass mark 13 (81%).
- **Badges already earned (owner option (a)):** `keepEarlierBadges` (`LAB.migrate`) runs once and records in `kept-before-addendum-1` the stages that were complete under the old lists (`LEGACY_STAGES`, plus the practice set for the four stages that had one). Each mission's `kept` counts those as complete. New students start with an empty record. The record is per device.
- **Tracking:** `kc-tr-3` and `tx-kind` map to the undefined-slope skill (`activities.mjs`). Question kinds: 135 → 160.
- **rewards.sql:** the final's row lists all 16 ids, and an `update` brings an existing row up to date. The difficulty rule now matches only the old lab's numbered ids (`^slope-lab:f[0-9]+$`).
- **Layout:** the four graphs sit one per row on phones and two per row from 600 px.
- **Review fixes (2026-12-05, `map-the-line-addendum-1-review.md`):**
  - **R1:** Stage 2's map-and-profile views are inside the prediction's reveal, after `pl-profile`, so the drawn profile can't answer the prediction.
  - **N1:** the spec's hints and solutions are restored for `kc-gr-2`, `kc-tr-1`, `kc-ld-2` and `kc-pf-2`.
  - **N2:** `kc-pf-2` is labelled fictional.
  - **N3:** "More tables" plots on a plain grid (`grid.plain`, opt-in in `plotPoints`).

## Kit change

`ask.js` now takes `q.figure`: an element, or a function that returns one, shown under the prompt, such as a table, graph or map. It's used for every question that has a figure, including the practice sets.

## Setting it up

Re-run these in the Supabase SQL Editor:
1. `supabase/curriculum.sql`, which registers the new question kinds.
2. `supabase/catalog.sql`
3. `supabase/rewards.sql`, which adds the Ultimate Ride Analysis Challenge as an assessment (16 questions since addendum 1). The transfer assessment is unchanged.

## Files and tests

```
learning-lab/slope-lab/
  index.html, main.js         the page and its site connection (id "slope-lab")
  map-the-line.js             config, the six stage pages, the Ride Data Report, migration
  logic/linear.js             quadrants, scales, exact slope, linear and proportional tests
  logic/data.js               the fictional map, profile and ride datasets
  logic/questions.js          every question, practice sets, challenge rounds, the original bank's ids and ideas
  logic/workbench.js          Math Workbench content
  logic/slope.js, validate.js the original engine and checker (kept)
  content/questions.js        the original 32 questions (kept)
  components/figures.js       coordinate grid (axes through the origin, per-axis scales), profiles, tables
  components/labs.js          plotter (graded), map explorer, linked views, visualizer, designer, dashboard
  components/legacy.js        the original bank, graded by the original checker
  components/visuals.js       map art and the opening scene
  styles/map-the-line.css     scoped under .mtl
```

```
node scripts/test-map-the-line.mjs   # PRD tables, misconceptions, every question, migration, curriculum, review fixes, addendum 1 and its review fixes (82)
node scripts/test-slope-lab.mjs      # the original engine, checker and 32 questions (161)
node scripts/check-site.mjs          # one lab not two, data disclaimers, stage links on all six topic pages, addendum 1 stage structure
```

The real-Chrome run-through passed **39/39**. It covered:
- migrating old answers
- the map explorer
- traps for axis points, scales and swapped coordinates
- snapping clicks and typing points
- the profile scale trap
- the linked views and clicking a point to read it
- the visualizer's challenges and its undefined case
- the original bank's checker and old ids, including the T5 graphing question
- the designer, the dashboard and the stage badges
- passing at 11 of 14
- the Ride Data Report and the report
- tutor mode
- phone width on every page

After the kit change, the Unit 1 (57) and Unit 2 (46) run-throughs and the 10-lab smoke test were re-run, and all pass.

## Naming (2026-12-18)

Display names now follow the curriculum (owner, 2026-12-18). Ids, routes, question ids and the gameId `slope-lab` are unchanged.

- Lab: Map the Line (the MTB Ride Data Lab) → **Linear Relationships**
- Stages (title, short name and badge are now the topic name): Scout the Mountain / Trail Scout → **Coordinate Plane**; Plot Your Line / GPS Mapper → **Graphing Ordered Pairs**; Measure the Grade / Grade Analyst → **Slope and Rate of Change**; Read the Terrain / Terrain Reader → **Positive and Negative Slope**; Analyze Rider Data / Ride Data Analyst → **Linear Relationships**; Find Your Flow / Flow Master → **Proportional Relationships**
- Final: The Ultimate Ride Analysis Challenge (“Certified ride analyst”) → **Unit 3 Final** (“Unit 3 Final passed”)
- Report: The Ride Data Report → **Unit 3 Report**
- “The original Slope Lab practice bank” → “The original slope practice bank”
