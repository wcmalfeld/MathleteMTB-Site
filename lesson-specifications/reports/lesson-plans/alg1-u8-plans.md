---
course: alg1
unit: 8
stage: lesson-plans
status: approved         # draft → approved (Gate P) → review signed off (Gate Q)
approved_on: 2026-12-15
approval_note: "approve the Unit 8 plans"
written_on: 2026-12-15
plans: private-content/lesson-plans/alg1/u8-quadratic-equations-and-functions.mjs   # git-ignored
checks: private-content/lesson-plans/alg1/checks/u8.mjs                             # git-ignored
replaces: nothing (Unit 8 had no plans)
---

# Algebra 1 Unit 8: Quadratic Equations and Functions, lesson plans

> No answers in this file. The repository is public, and the answers live only in the private plans.

There are five format-2 plans, one per topic (`curriculum/lesson-plans/framework.md`). Each is a 50-minute class lesson. Afterwards, students do that topic's lesson of **Pump Track Architect** (`learning-lab/pump-track-architect/`) as homework.

**These are new plans.** Unit 8 had no plans before, in any course file. The Algebra 2 quadratics plans use other topic ids and weren't touched.

The lessons from the Unit 2 to Unit 7 reviews were applied in the first draft:
- **Lab items read from the code.** Every Pump Track Architect item was read from `logic/questions.js`, `logic/roller.js`, `logic/workbench.js` and `components/labs.js`. That includes:
  - the five lessons
  - the five practice generators
  - the four certification rounds
  - the practice and final rollers with their target heights
  - the fences and roost presets
  - the interactives' presets and slider ranges
- **Taught in class.** Everything the lab assumes is taught or retrieved inside the 50 minutes.
- **Traps.** Every trap code each lab lesson uses is taught in that topic's plan (§2).
- **No lab items in any form.** A new quadratic scan compares every class quadratic with every quadratic the lab shows or generates, up to a constant multiple and with equations rearranged to "= 0" (§3).
- **No spoilers:**
  - No teaching stage or foundation works a check, exit or guided "try" item. (The review found two checks taught just before them, in 8.4 and 8.5, and they were replaced.)
  - Every `ifWrong` hint is worded by the student's working, never by naming a wrong answer. (The review found three in 8.3 that weren't, now rewritten.)
  - Activity notes, investigate questions and `homework.before` give no verdicts.
  - No misconception row is an assessed item. (The review found two 8.3 rows that matched checks, now changed.)
- **Lab words.** Every lab-specific word is glossed: roller, dip, crest, baseline, marker, height line, Δ, construction zone, existing boundary, roost, and the level names.
- **Spelling and phone width.** The spelling is US. Long lines are split so they fit at 390 px, and no formula block scrolls.

## 1. The unit at a glance

| Topic | Class lesson (50 min) | Homework: lab lesson | Homework |
|---|---|---|---|
| 8.1 Graphing Quadratics | **"Every Number Has a Job":** recognizing quadratics; direction from the sign of $a$; graphing from a table; intercepts, vertex, maximum or minimum; width from the size of $a$; standard, vertex and factored form of one parabola. Activity: "Form match". | Lesson 1, Shape the Flow | 2 nights: about 15–20 min, then about 30–35 min |
| 8.2 Vertex and Axis of Symmetry | **"Find the Turning Point":** $x = -\frac{b}{2a}$ derived from the roots; the axis $x = h$; mirror points; maximum or minimum; fractions for $a$ and $b$; the vertex in context; vertex form from a vertex and one point. Activity: "Mirror points". | Lesson 2, Find the Flow | 2 nights, about 20–25 min each |
| 8.3 Solving Quadratics by Factoring | **"Set It to Zero":** the zero-product property and why only 0 works; the sign of a root; number factors; standard form first; clearing fractions; never dividing by $x$; two solutions at one height; which solutions make sense. Activity: "Check the solver". | Lesson 3, Find the Landing Points | 2 nights, about 25 min each |
| 8.4 Quadratic Formula | **"Any Quadratic at All":** the formula; $a$, $b$, $c$ with their signs; simplifying square roots; dividing every term by $2a$; exact answers and decimals; the discriminant and the graph; choosing a method. Activity: "Discriminant sort". | Lesson 4, The Precision Builder | 2 nights, about 25 min each |
| 8.5 Applications of Quadratic Functions | **"Best Fit and Landing":** an area from a fencing constraint with three fenced sides; the best width and the maximum area; the projectile model $-16t^2 + vt + h_0$; peak and landing; keeping or discarding solutions; model limits. Activity: "Keep or discard?". | Lesson 5, Build the Ultimate Pump Track | 2 nights: about 25–30 min, then about 20–25 min |

**Every plan has:**
- a 4-question retrieval warm-up from earlier units and topics, with the last lesson's two review questions timed into its 5 minutes
- three checks for understanding
- four guided examples that fade (model → together → try → try), one MTB and three non-MTB, including a find-the-mistake example
- 12–13 practice problems from concept to challenge, 2 of them MTB
- a 3-question exit ticket
- a homework section with 2 next-day review questions drawn from the lab

Every plan's stages total 50 minutes (5/3/8–9/8–9/8/7/5/5; 8.4 is 5/2/11/7/8/7/5/5, giving its formula lesson more time).

**The homework is two nights per lesson (a decision for you, §5).** The lab gives each lesson as 40–60 minutes (45–50, 40–45, 45–50, 45–50 and 50–60), about 4 hours in all. One night would break P11's 15–35 minutes. So each lesson is split at a section boundary:
- **Night 1 (tonight):** the opening sections, through the lesson's main interactive. The next lesson's two review questions come from night 1. In Lesson 5, night 1 also includes Challenge B, the dirt roost.
- **Night 2:** the missions, knowledge check and practice, up to the badge.

The plans use Unit 6's pattern. Night 2 is spaced review, set only on an evening with no new lab night (a weekend, or the unit review and test days), in a fixed order from Lesson 1 night 2 to Lesson 5 night 2. A five-lesson unit has about four such evenings, so the last night 2 may come after the unit test, and the plans say so. Each plan's homework section gives the split.

**The certification.** As in Units 5 to 7, 8.5 mentions the Final Design Challenge (12 questions, pass mark 10) as something students can try once they have all five badges.

## 2. Each topic

### 8.1 Graphing Quadratics (`alg1.graphing-quadratics`)

**The arc:**
- **Warm-up:**
  - evaluating at a negative value (Unit 1)
  - squaring a binomial (7.2)
  - factoring a trinomial (7.4)
  - function notation (Unit 4)
- **Launch:** students predict the shape of $y = x^2$ from its table (a line, a V, or something else?), then plot it. Then they predict the effect of the minus sign.
- **Teach 1:** what makes a function quadratic, including a product of binomials; direction from $a$ alone, including $a$ written last and a negative constant. Check: three items.
- **Teach 2:** graphing from a table; intercepts, vertex, maximum or minimum; the domain in context. Check: features read from a given table.
- **Teach 3:**
  - the size of $a$, with four graphs and the denominator slip
  - the three forms of the foundation parabola, read and expanded, with $a$ the same in each
  - the foundation's worked example (factored form to a sketch) is kept for reference, not taught: Guided example 1 does the same job

  Check: width, the vertex sign, roots and the y-intercept.
- **Then:**
  - guided examples: factored form to the features; vertex form to the other two; a fictional dip in feet and inches; Jo's vertex sign
  - "Form match": eight cards make two parabolas and two decoys
  - the exit ticket

**What the lab lesson asks:**
- Night 1 (about 15–20 minutes): the brief; the profile designer (which is quadratic; a roller opens down; a dip opens up); building a roller to a brief.
- Night 2 (about 30–35 minutes): decoding the baseline roller's three forms; intercepts and the y-intercept; checking that the forms agree; comparing steepness; the domain; the knowledge check; practice.

**What class teaches:**
- every `homework.before` item
- the traps, every code Lesson 1 uses: `not-quadratic`, `direction-sign`, `a-size`, `form-scale`, `form-sign`, `feet-inches`, `root-sign`, `intercept-axis`, `domain`
- the answer boxes and the designer's $a$ in 48ths (homework launch); the level names (homework assignment)

**Principles:**
- P1, P2: Units 1, 4 and 7.
- P3, P5: three chunks, each with a check.
- P4: Jo's slip.
- P6: why $a$ alone decides the direction, and why $a$ is the same in every form.
- P7: table, graph and the three forms of one parabola.
- P9: seven misconceptions.
- P10: three exit questions.
- P11: two nights.
- P12: review questions from the lab.

**Standards:** HSF-IF.C.7a, HSF-IF.B.4, HSF-IF.C.8a.

### 8.2 Vertex and Axis of Symmetry (`alg1.vertex-and-axis-of-symmetry`)

**The arc:**
- **Warm-up:**
  - vertex form (8.1)
  - dividing by a negative fraction (prior knowledge)
  - evaluating a quadratic (Unit 1)
  - roots and the number halfway between them (8.1)
- **Launch:** students predict whether the turning point lies halfway between the roots, then substitute three values.
- **Teach 1:** deriving $-\frac{b}{2a}$ from the roots of $ax^2 + bx$; the steps; a maximum and a minimum example. Check: $a$ and $b$ in a reordered expression; two vertices.
- **Teach 2:** the axis as a vertical line; mirror points; maximum or minimum; a fraction example. Check: an axis, a mirror point, a fractional vertex.
- **Teach 3:** where and how much, with units, in a fictional profit model; reading vertex form; writing it from a vertex and one point. Check: in context, vertex form, and finding $a$.
- **Then:**
  - guided examples: fractions and a mirror point; a minimum checked against the roots; a fictional dip's depth in inches; Leo's dropped minus
  - "Mirror points": four cards, one with an axis that isn't a whole number
  - the exit ticket

**What the lab lesson asks:**
- Night 1: a prediction, then the crest of the baseline roller with $-\frac{b}{2a}$ in feet and inches; the crest finder (axis, maximum, symmetry).
- Night 2: the missions (other crests, moving the crest, a dip); the knowledge check; practice.

**What class teaches:**
- every `homework.before` item
- the traps, every code Lesson 2 uses: `abc-sign`, `vertex-sign`, `vertex-2a`, `vertex-y`, `axis-y`, `symmetry`, `max-min`, `feet-inches`, `form-sign`, `form-scale`, `intercept-axis`, `arithmetic`

**Principles:**
- P1, P2: 8.1, Unit 1 and prior knowledge.
- P3, P5: three chunks with checks.
- P4: Leo's slip.
- P6: why the vertex is halfway, and why $c$ doesn't move the axis.
- P7: roots, formula and graph.
- P9, P10, P11, P12 as in 8.1.

**Standards:** HSF-IF.B.4, HSF-IF.C.7a.

### 8.3 Solving Quadratics by Factoring (`alg1.solving-quadratics-by-factoring`)

**The arc:**
- **Warm-up:**
  - factoring a trinomial (7.4) and a GCF (7.3)
  - two linear equations (Unit 2)
  - roots from factored form (8.1)
- **Launch:** what must be true when two numbers multiply to 0, and when they multiply to 12?
- **Teach 1:** the zero-product property; the sign of a root; the root 0; a number factor; working backward from two roots to the factors and the equation. Check: three equations.
- **Teach 2:** standard form first (the foundation table); never dividing by $x$; GCF first; clearing fractions; the wrong-zero trap. Check: three equations.
- **Teach 3:**
  - two solutions at one height
  - discarding a negative width
  - a non-monic equation

  Check: a fictional ball's height, a rectangle and a non-monic equation.
- **Then:**
  - guided examples: standard form and a check; clearing a fraction; a fictional jump arc at one height; Mia's division by $x$
  - "Check the solver": six worked solutions, some with a slip that substitution can't catch
  - the exit ticket

**What the lab lesson asks:**
- Night 1: the roller's endpoints by the zero-product property; the trail marker challenge (standard form, the factored box, the roots, which markers are on the trail, why two).
- Night 2: working backward from two marker locations; rearranging; a design problem; the knowledge check (including dividing by $x$); practice.

**What class teaches:**
- every `homework.before` item
- the traps, every code Lesson 3 uses: `zero-product`, `root-sign`, `lost-root`, `not-standard`, `abc-sign`, `symmetry`, `max-min`, `feet-inches`, `domain`, `arithmetic`
- the factored answer box (homework launch)
- working backward (Teach 1, practice challenge)

**Principles:**
- P1, P2: Units 2 and 7, and 8.1.
- P3, P5: three chunks with checks.
- P4: Mia's slip.
- P6: why only 0, and why dividing by $x$ loses a solution.
- P7: equation, factors and graph.
- P9, P10, P11, P12 as in 8.1.

**Standards:** HSA-REI.B.4b, HSA-SSE.B.3a.

### 8.4 Quadratic Formula (`alg1.quadratic-formula`)

**The arc:**
- **Warm-up:**
  - a discriminant value with negatives (Unit 1)
  - solving by factoring (8.3)
  - a vertex (8.2)
  - estimating a square root (prior knowledge)
- **Launch:** an equation that won't factor. Does it have solutions? The warm-up's vertex says it does.
- **Teach 1:** the formula and its steps, used on the launch equation; simplifying square roots, which the lab needs and is taught here; the formula agrees with factoring. Check: $a$, $b$, $c$ from an unordered equation; an exact solution; simplifying.
- **Teach 2:** the discriminant with three graphs and a table; $\Delta < 0$ means no real solutions; a perfect square means the equation factors. Check: three discriminants.
- **Teach 3:** choosing a method; a fictional ball that never reaches one height and just reaches another. Check: three method choices and one decimal solution.
- **Then:**
  - guided examples: $a \ne 1$; standard form first; a fictional jump arc at a height that won't factor; Ana's lost $-b$
  - "Discriminant sort": six cards sorted by Δ, marking the ones that factor
  - the exit ticket

**What the lab lesson asks:**
- Night 1: the formula on the roller's precision mark ($a$, $b$, $c$; Δ; the count; exact roots; decimals); the discriminant explorer (heights at, below and above the crest, with a prediction).
- Night 2: choosing a method; the knowledge check; practice.

**What class teaches:**
- every `homework.before` item
- the traps, every code Lesson 4 uses: `abc-sign`, `disc-sign`, `disc-count`, `formula-2a`, `max-min`, `method`, `not-standard`
- simplest radical form, which the lab's exact answer needs and earlier units don't teach

**Principles:**
- P1, P2: Unit 1, 8.2, 8.3 and prior knowledge.
- P3, P5: three chunks with checks.
- P4: Ana's slip.
- P6: why every term is divided by $2a$, and why $\Delta < 0$ isn't "negative answers".
- P7: formula, discriminant and graph.
- P9, P10, P11, P12 as in 8.1.

**Standards:** HSA-REI.B.4b.

### 8.5 Applications of Quadratic Functions (`alg1.applications-of-quadratic-functions`)

**The arc:**
- **Warm-up:**
  - a vertex (8.2)
  - the formula (8.4)
  - expanding $x$ times a binomial (7.2)
  - a literal equation for a fence (Unit 2)
- **Launch:** students predict the best width of a pen against a wall, then fill in a table.
- **Teach 1:** constraint, area function, vertex, domain. Check: a new fence.
- **Teach 2:** the projectile model in feet and seconds; the peak; landing by the formula; discarding the negative time. Check: peak, height, landing.
- **Teach 3:**
  - which answers count: both on the way up and down, a negative time or length, a model used outside its domain
  - the model's limits

  Check: three decisions.
- **Then:**
  - guided examples: a pen against a barn; a fictional ball's peak and landing; a fictional bike park's practice area; Sam's width given as the maximum area
  - "Keep or discard?": six cards
  - the exit ticket

**What the lab lesson asks:**
- Night 1 (about 25–30 minutes):
  - Challenge A, the construction zone, with the blueprint (length, area, best width, maximum, why, domain)
  - Challenge B, the dirt roost (peak time, peak height, landing, which root, the model's limits)
- Night 2 (about 20–25 minutes):
  - Challenge C, the final review (two items and a written design response)
  - the knowledge check and practice

**What class teaches:**
- every `homework.before` item
- the traps, every code Lesson 5 uses: `area-model`, `form-sign`, `vertex-2a`, `vertex-sign`, `max-input`, `max-min`, `extrapolate`, `disc-count`, `negative-time`, `model-limit`
- the 3-decimal-place landing times (homework launch)

**Principles:**
- P1, P2: Units 2 and 7, 8.2 and 8.4.
- P3, P5: three chunks with checks.
- P4: Sam's slip.
- P6: when both solutions count.
- P7: table, function and graph.
- P9, P10, P11 as in 8.1.
- P12: the review questions go with the first Unit 9 lesson.

**Standards:** HSA-CED.A.1, HSF-IF.B.4, HSF-IF.B.5.

## 3. Checks

**Math check** (`node private-content/lesson-plans/alg1/checks/u8.mjs`), in two passes with the kit's engines (`quadratic.js`, `factor.js`, `frac.js`):
1. **Written identities.** Every polynomial identity written in the plans (`A = B = C` inside math, steps and tables included) is checked term by term.
2. **Every question paired with its answer:**
   - vertices, roots, discriminants and exact roots ($p \pm q\sqrt{n}$) from `quad` and `solve`
   - decimals to the stated places
   - values at a point, and the tables
   - factorizations: they multiply back and pass the kit's "complete" check
   - each answer is found in the plan as written

   Stage totals (50) and draft status are also checked.

```
equalities: 42 checked; 524 skipped (solved equations, prose or non-polynomial)
649 passed, 0 failed
```

(After the review fixes; the first draft gave 622 passed, 0 failed.) The 524 skipped are equations being solved (for example "… = 0"), single values, and statements about $a$, $b$ and $c$. Pass 2 checks them through their quadratics.

**Checked by hand:** the wording answers (why $a$ alone decides the direction, why the axis is vertical, why only 0 works, what $\Delta < 0$ means, what a model leaves out).

**Build** (`node scripts/build-teacher-curriculum.mjs`):
```
wrote 73 files and private-content/build/teacher-lessons.json (67 lessons). Upload with: node scripts/admin.mjs lessons-upload
```

**Site checks** (`node scripts/check-site.mjs`):
```
837/837 checks passed.
```

**Lab overlap** (`node scripts/lesson-plan-overlap.mjs <plans> pump-track-architect`):
- **First draft:** one real calculation matched, the discriminant arithmetic of a repeated-root check item, which is also the lab's crest equation. It was changed.
- **Now:** two matches remain, both false positives. The script reads a class vertex form ending "+ 1" as the lab's "+ 1.5".
- **Decimals:** the ones that remain (0.5, 1.5, 4.5 and others) are coincidences in other contexts.

**Quadratic scan.** That script reads numbers only, so a scratchpad scan was added. It builds 72 normalized quadratics from:
- the lab's rollers and dips
- the height equations at every target in the lessons, the practice rollers and the four final rounds
- the fences and roost presets
- every question, option, hint and mission text
- the practice generators and the final rounds
- the quoted text in `workbench.js`, `components/` and the lab script

It then checks the 606 class quadratics, divided by $a$ and with equations rearranged to "= 0".
- **First draft:** the class shared these real items, all changed:
  - two final-round marker equations: the 8.1 foundation parabola with its dip, and the 8.2 worked example
  - a final-round crest equation (an 8.3 activity card and a vocabulary example)
  - a jump arc used in four places, a multiple of a practice roller with the same landing point
  - an 8.3 activity card that was a multiple of the lab's divide-by-$x$ knowledge-check equation
  - a warm-up expression that is one of the lab's "which is quadratic?" options
  - four application items whose best input equaled the construction zone's or a practice fence's (a profit, two revenues, a perimeter)
  - an 8.2 example on the scale of a practice roller
  - a projectile and Sam's area function
- **After the review:** the review found application items whose headline answers were still the lab's fence lengths, now changed, and a practice item that repeated an earlier one. The fixes were scanned again, and two new examples that matched lab items (a final-round option and a generated practice solution) were replaced before they were kept.
- **What is left:** none of it is an item.
  - Products $x(x - k)$, for small $k$, that match the lab's wrong options in a final round, one knowledge-check hint, or a practice roller scaled to a different height with a different question.
  - The vertex-form fragment of Jo's find-the-mistake example.

**By hand:**
- The class stories differ from the lab's. The lab uses a pump-track design team, its roller, markers, a construction zone and a dirt roost. The class uses tables and graphs, fictional bike shop prices and profits, pens against walls and barns, balls and stones, a rider's jump arc, and one dip between rollers.
- The dip examples use other depths and positions than the lab's dip.

**Render.** Each plan was rendered from disk with puppeteer at 1280 px and 390 px. Nothing was served from `private-content/`.
- 10 of 10 renders: no errors, no page overflow, nothing clipped, no formula block scrolls.
- Three long lines were split at "=" for phones.
- The three-forms formula labels were moved into a paragraph, because they were cut off at 390 px.
- The 8.3 foundation table and the 8.1 nine-column table scroll sideways inside their table frame, as tables do on phones.

**Privacy:**
- **Leak scan:** 0 of 222 answer strings appear in `lessons.json` or the five generated pages.
- **Strip simulation** (what `lesson_without_answers()` leaves): no whole answer outside the foundation and teaching text, except one coincidence. A two-character axis answer also appears in an unrelated question's wording.
- **Piece-by-piece scan** (every part of every answer, searched in the kept fields) found four real cases in the first draft, all fixed:
  - a concept question answered by the foundation's trap example
  - a launch that stated a warm-up answer
  - a challenge already worked in Teach 3
  - an extension that duplicated an activity card

  It also found one worked example that shared a factored form with an activity decoy, now changed.
- **What is left:** general statements ($\Delta = 0$, $a < 0$, $r(0) = h_0$), questions restated in their answers, the activity's own cards, and a substring of a longer value.
- **Read by hand:** every `expect`, `ifWrong`, investigate and `homework.before` line. One stale `expect` line was corrected after an example changed.

## 4. Lab problems found

For the lab workflow, not fixed here:

1. **UK spelling in the lab.** These conflict with the site's US spelling:
   - "pedalling": `pump-track-architect.js` (2)
   - "maths": `logic/questions.js` (1, in a `rs-model` option)
   - "centred" / "Centred": `logic/questions.js` (2)
   - "modelled": `components/build.js` (1)
   - "colour": `styles/pump-track-architect.css` (1, check whether this is in a comment)
   - "brackets": `logic/roller.js` (1); the earlier units also kept this word
2. **The lab's length.** The lessons are labelled 40–60 minutes, each longer than one night under P11. The plans split them in two (§1). A shorter lab, or a marked optional part, would let each lesson be one night.

## 5. Open questions for the owner

1. **Two nights per lesson.** Is Unit 6's pattern right here: night 1 tonight, night 2 as spaced review on evenings with no new lab night, in a fixed order? The alternative is to set both nights on consecutive evenings and accept that the unit's lab work runs past its class lessons.
2. **The certification.** As in Units 5 to 7, the Final Design Challenge is mentioned as optional. Should it be a set assignment instead?
3. **Simplest radical form.** 8.4 teaches simplifying square roots in its Teach 1, because the lab's exact answer needs it and no earlier Algebra 1 topic covers it. Is that the right place, or does your course teach it earlier?
