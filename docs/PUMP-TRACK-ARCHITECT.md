# Pump Track Architect: Build the Flow

This is the Algebra 1 module for Unit 8, Quadratic Equations and Functions. It was built from [lesson-specifications/approved/algebra-1/pumpTrackArchitect.md](../lesson-specifications/approved/algebra-1/pumpTrackArchitect.md).

- **Address:** `/learning-lab/pump-track-architect/`, tracking id `pump-track-architect`.
  - **Name:** the PRD calls the central tool the "Pump Track Profile Lab". That name already belongs to the Algebra 2 polynomials lab (`learning-lab/pump-track-lab/`), so the module goes by its own title.
  - **Location:** every Mathlete lab lives under `learning-lab/`, so this one does too, not under the PRD's suggested `/classes/` route.
- **Lessons:** the five lessons are five missions on the shared mission shell, each with its own route. Each topic page opens its own lesson, and progress carries between them.

| Lesson | Topic page | Route | Badge |
|---|---|---|---|
| 1 Shape the Flow | Graphing Quadratics | `#graph` | Profile Shaper |
| 2 Find the Flow | Vertex and Axis of Symmetry | `#crest` | Crest Finder |
| 3 Find the Landing Points | Solving Quadratics by Factoring | `#mark` | Trail Marker |
| 4 The Precision Builder | Quadratic Formula | `#precision` | Precision Builder |
| 5 Build the Ultimate Pump Track | Applications of Quadratic Functions | `#build` | Pump Track Architect |

- **Lesson 3's topic:** the PRD's Lesson 3, "Factoring Quadratics", maps to the unit's *Solving Quadratics by Factoring* topic. The polynomials unit's "Factoring Quadratics" topic is Wrap Lab's.

## The Jump Trajectory Lab

As the PRD asks, the five quadratics topic pages now list Pump Track Architect instead of the Jump Trajectory Lab, and their jump-based blurbs were rewritten for the pump track.

The Jump Trajectory Lab itself is unchanged. It's still live at its own address, its answers are still tracked, and the teacher-curriculum lessons that use it still link to it. A new `listed: false` field in `content/classes/activities.mjs` keeps an activity live but off the topic pages. To list it again, delete that line.

## Checking the PRD

The kit's exact quadratic engine recomputes every number, and `scripts/test-pump-track-architect.mjs` checks them. All of them are right, and no corrections were needed.

| PRD item | Result |
|---|---|
| Baseline forms | −(1/24)x² + (1/2)x = −(1/24)(x − 6)² + 1.5 = −(1/24)x(x − 12), equal at every x tested |
| Features | down; intercepts 0 and 12; y-intercept 0; vertex (6, 1.5); axis x = 6; 18 in |
| 1.125 ft | x² − 12x + 27 = 0 = (x − 3)(x − 9): x = 3 or 9 (13.5 in) |
| 1 ft | x² − 12x + 24 = 0, Δ = 48, x = 6 ± 2√3 ≈ 2.54 and 9.46 |
| Discriminant explorer | x² − 12x + 24H = 0, Δ = 144 − 96H: H = 1 → 48 (two), 1.5 → 0 (one), 1.75 → −24 (none) |
| Construction zone | A(x) = −2x² + 60x: 15 ft × 30 ft = 450 ft² |
| Dirt roost | r(t) = −16t² + 8t + 1: peak 2 ft at 0.25 s; lands at (1 + √2)/4 ≈ 0.604 s; the negative root is discarded |

**Disclaimers:**
- Profiles are simplified mathematical models, not construction-ready engineering plans.
- The sample dimensions come from one trail's drawings and are not universal UCI standards.
- A real roller isn't necessarily an exact parabola.
- The classroom equation alone isn't enough to build a safe pump track.
- Negative distances aren't trail.
- The roost is an idealized classroom model.
- The fence domain is stated: the width must be between 0 and 30 ft.
- Mathlete isn't affiliated with Crankworx, the UCI or COMBA.

check-site enforces all of these.

## Each lesson

Each lesson has the same parts:
1. The brief and the learning objectives.
2. The scenario, and the Math Workbench with the instruction.
3. A worked example, and at least one interactive tool.
4. Guided questions: each shows its level (Trailhead, Singletrack or Black Diamond), has three progressive hints, and gives feedback that names the mistake.
5. A knowledge check, then independent practice with new numbers.
6. The lesson badge.

Answers can be typed as decimals or exact fractions.

**The lab tools (the PRD's five modes):**
- **Profile designer:** sliders for a, b and c (a moves in 48ths, so −1/24 is reachable); standard, vertex or factored form; intercepts and vertex shown or hidden; and a plain-words description. The real roller is drawn solid over dirt, and the rest of the parabola is dashed. Each change to a is explained.
- **Roller builder:** a graded tool that checks the curve's features (start, opening, crest, end), not how it looks.
- **Crest finder:** presets for a and a slider for b. A marker moves along the curve, its mirror point shows the symmetry, and "Mark the crest" highlights the vertex.
- **Trail marker challenge:** target heights that factor nicely, with a step-by-step factoring workspace. Students type both solutions and the markers appear on the graph.
- **Discriminant explorer:** a target-height slider and presets (1, 1.5 and 1.75 ft). Δ, the number of solutions, and the dots on the graph update live, with a step-by-step formula workspace.
- **Trail Builder's Blueprint:** a width slider, the fenced rectangle drawn to scale, the area curve with its vertex, and every quantity listed.
- **Roost trajectory explorer:** sliders for starting height, launch speed and time, plus an animated dirt particle (it jumps to the end with reduced motion).
- **Final roller designer:** sliders for span and crest that build a full specification. It also feeds the extension.

**Final Design Challenge:**
- 12 questions: three forms, three on the vertex, three on intercepts and markers, and three on precision and the discriminant.
- There are 4 rounds of design briefs; round 1 is the PRD's 12 ft, 18 in brief.
- The pass mark is **10 of 12**, giving the title **Certified Pump Track Architect**.

**Roller Design Specification (extension):** a printable spec sheet for the roller the student designed. It covers every form, the crest in inches, the axis, the intercepts, the 1 ft marks, the discriminant checks, the domain, the site plan and roost, and a certificate.

**Progress and XP:** the module uses the existing progress tracking and Trail XP. There's one session-level XP award, and the Final Design Challenge counts as an assessment. Lesson completion shows as badges, and the session report lists the lab tools used and the slips.

## Kit changes

- **`lesson-kit/quadratic.js` (new):** exact quadratic algebra moved out of Trail Dynamics Lab (`quad`, `solve`, `verify`, the three forms, `completeSquare`, `atHeight`, `meetLine`).
- **Trail Dynamics:** it now re-exports the kit engine and keeps its complex-number extension. Its 49 tests still pass.
- **`content/classes/model.mjs`:** supports `listed: false`.

## Setting it up

Re-run these in the Supabase SQL Editor:
1. `supabase/curriculum.sql`
2. `supabase/catalog.sql`
3. `supabase/rewards.sql`, which adds the reward activity and the `pump-track-architect.final` assessment.

## Files and tests

```
learning-lab/pump-track-architect/
  index.html, main.js            the page and its site connection
  pump-track-architect.js        config, the five lesson pages, the Final Design Challenge, the spec
  logic/roller.js                the roller model, scenarios, notes, careers and references
  logic/questions.js             every question (computed), practice, certification
  logic/workbench.js             Math Workbench content
  components/graph.js            the roller profile graph (on the kit plotter)
  components/labs.js             designer, roller builder, crest finder, trail markers, discriminant explorer
  components/build.js            blueprint, roost explorer, final designer, design studio, spec sheet
  components/visuals.js          the opening blueprint art
  styles/pump-track-architect.css   scoped under .pta
```

```
node scripts/test-pump-track-architect.mjs   # the PRD's numbers, engine, every question, presets, curriculum (36)
node scripts/check-site.mjs                  # disclaimers, the shared engine, lesson links on all five topic pages
```

The real-Chrome run-through passed **57/57**. It covered every tool and its feedback, the misconception traps, the five badges, a reload, passing at 10 of 12, the spec sheet, the report, the tutor panel, the topic page link, the Jump Trajectory Lab still loading, and phone width on every page.

## Naming (2026-12-18)

Display names now follow the curriculum (owner rule: labs take their unit's title, lessons their topic's). Ids, routes, question ids and storage keys are unchanged.

- Lab: Pump Track Architect (Build the Flow) → **Quadratic Equations and Functions**
- Lessons: Shape the Flow → Graphing Quadratics; Find the Flow → Vertex and Axis of Symmetry; Find the Landing Points → Factoring Quadratics (the curriculum's title for the solving-by-factoring topic; its focus line still reads "Solving Quadratics by Factoring"); The Precision Builder → Quadratic Formula; Build the Ultimate Pump Track → Applications of Quadratic Functions
- Badges: Profile Shaper, Crest Finder, Trail Marker, Precision Builder, Pump Track Architect → the lesson's topic name
- Final: Final Design Challenge → **Unit 8 Final** ("Certified Pump Track Architect" → "Unit 8 Final passed")
- Report: Roller Design Specification → **Unit 8 Report**
- Removed the "Pump Track Profile Lab tools" and "The Split Report" mentions (now "lab tools" and "Data and Statistics"). Kept as story: the design brief, the design studio, the opening lede.
