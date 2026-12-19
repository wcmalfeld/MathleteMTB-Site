---
course: geo
unit: 6
stage: lesson-plans
status: approved         # draft → approved (Gate P) → review signed off (Gate Q)
approved_by: owner
approved_on: 2026-12-19
approval_note: "approve the Geometry Unit 6, 7, 8 and 9 plans"
written_on: 2026-12-19
plans: private-content/lesson-plans/geo/u6-similarity-and-scale.mjs   # git-ignored
checks: private-content/lesson-plans/geo/checks/u6.mjs                # git-ignored
---

# Geometry Unit 6: Similarity and Scale, lesson plans

> No answers in this file. The repository is public, and the answers live only in the private plans.

There are four format 2 plans, one per topic (`curriculum/lesson-plans/framework.md`). Each is a 50-minute class lesson. Afterwards, students do that topic's lesson of the **Similarity and Scale lab** (`learning-lab/quad-sheet/`, a fictional trail alliance's planning map) as homework. All four are `status: 'review'`.

**These are new plans.** Unit 6 had no plans before. The drafts went straight into `geo/`: there is no `parked/` step, and nothing needs to be retired. Unit 6 sits in quarter 3, so drafts in review don't trip check-site's current-quarter rule.

**Teaching order.** The plans follow the lab's order, not the course map's list:
1. Scale Drawings
2. Proportional Reasoning
3. Similar Figures
4. Scale Factors

The lab builds in that order: Lesson 3 enlarges the map read in Lesson 1, and Lesson 4 uses all three. The course map and the Teacher Curriculum pages list the topics the other way round (open question 1).

**Names.** The plans follow the plain-names rule (owner, 2026-12-18):
- the lab is called "the Similarity and Scale lab"
- its lessons are named by their topics, and so are the plan titles
- the end-of-unit check is the lab's Unit 6 Final, and the printable sheet is the Unit 6 Report

The wording was checked against the lab's current text after the site-wide rename.

## 1. The unit at a glance

| Topic | Class lesson (50 min) in one line | Homework: lab lesson | Homework minutes |
|---|---|---|---|
| 6.1 Scale Drawings | Reading 1 : n as a ratio and in feet per inch, map to ground and back, miles, a loop and a Pythagorean diagonal, redrawing bigger (lengths and points × k, scale number ÷ k) and detail. Activity: a desk map measured with a ruler, then copied at half size. | Similarity and Scale, Lesson 1: Scale Drawings | about 35 |
| 6.2 Proportional Reasoning | Map proportions with matching units, the triangle proportionality theorem part to part, the parallel piece from whole sides, the converse, and a map's accuracy limits (an error on paper, half the contour interval). Activity: a parallel cut on lined paper, then a slanted one. | Similarity and Scale, Lesson 2: Proportional Reasoning | about 35 |
| 6.3 Similar Figures | Dilate from O then translate (the order matters), testing triangles by every pair of sides, rectangles by both ratios, a stretch isn't similar, missing sides and angles, and the largest k that fits a page. Activity: two partners do the two steps in opposite orders. | Similarity and Scale, Lesson 3: Similar Figures | about 35 |
| 6.4 Scale Factors | k between figures and between maps (and the way back), perimeter × k, area × k² (map area to square feet and square miles), volume × k³, a prism's volume, a cube root, a model height, and the one-direction stretch. Activity: building with linking cubes. | Similarity and Scale, Lesson 4: Scale Factors | about 35 |

**Homework minutes.** These come from the spec (A1: 35 minutes per lesson) and the lab (`MISSIONS`, 35 each). Each night is the lesson, its knowledge check and its independent practice, up to the lesson's badge.

**Night 5.** 6.4's follow-up sets a fifth night, following the convention the owner chose for Unit 5:
- the lab's Unit 6 Final: 12 questions, about 20 minutes, passed with 10 of 12 right on the first try
- the printable Unit 6 Report: about 10 minutes

The Final is the unit's end-of-unit check, and day 5 is left for a unit review (open question 2).

## 2. Each topic

Every plan has the same frame. The stage minutes are 5 / 3 / 8 / 7 / 7 / 7 / 8 / 5 = 50:
- **A 5-minute warm-up** of four retrieval items from earlier units and the previous topic. It includes 2 minutes for last night's two lab review questions. In 6.1 those 2 minutes go to Unit 5 instead.
- **A 3-minute launch** with a vote, settled later in the lesson.
- **Three short teach steps.** Each has one worked example and ends with an all-student whiteboard check. Each check has an `ifWrong` that names a question to ask, not the answer.
- **Guided practice that fades:** model, then together, then try (MTB), then try (find the mistake).
- **An 8-minute hands-on class activity** with investigate questions.
- **An exit ticket** of three questions.
- **The homework launch:** the lab on the board, plus the "How the lab works" and "Words in the lab" lines in `homework.assign`.

**The practice list** in each plan is for early finishers or a later day. Each plan says so in its notes, and `homework.before` cites only stages, never the practice list (the Unit 5 review's N1).

**Principles, using `framework.md`'s numbering:**

| Principle | Where it shows |
|---|---|
| P1 retrieval, P2 spacing | the warm-up, and the next-day review |
| P3 small steps | three teach chunks |
| P4 fading examples | the guided phases, and a find-the-mistake item in each plan |
| P5 checks for understanding | three all-student checks in each plan |
| P6 why-questions | an `ask` in every teach stage |
| P7 linked representations | figures, tables, the hands-on activity and the sport's picture |
| P8 practice that climbs | concept, then standard, then MTB, then challenge |
| P9 misconceptions | every lab trap code named and answered (§2 per topic) |
| P10 exit ticket | three exit questions in each plan |
| P11 the lab as homework | covered in §2 per topic |
| P12 next-day feedback | two review questions from the lab |

**Avoiding the lab's own items.** Class numbers avoid the lab's own items. They were read from the lab's code: every graded item, the knowledge checks, the practice-sheet generators and the final's four rounds. Class uses other scales, other triangles, other connector lengths, other points and moves, and other areas, volumes and scale factors. The private plans file lists everything that was avoided. The USGS 1:24,000 scale is named as a fact, but it is never worked in feet in class.

### 6.1 Scale Drawings (`geo.scale-drawings`)

**The arc:**
1. Warm-up: inches and feet, a hypotenuse, a dilation from O, a proportion.
2. Launch: a vote on a 2-inch trail at a fictional scale.
3. Teach 1: read the scale. Teach 2: diagonals, loops and the way back. Teach 3: redraw it bigger, and detail.
4. Guided: four inches to the mile (model); a town plan's diagonal (together); a race-course lap (MTB); an answer left in inches (mistake).
5. Activity: the desk map.
6. Exit ticket.

**What the lab lesson asks** (14 items, 3 knowledge-check items, 2 per practice sheet):
- the scale in feet per inch
- trail lengths in feet, a Pythagorean diagonal, the loop in feet and miles
- one mile as a map length
- a planned trail drawn on the map
- the scale after redrawing twice as big, a length and a point on the redrawn map
- which map shows more detail
- another scale read in feet

**What class teaches so the homework works:** n ÷ 12, multiplying from map to ground and dividing from ground to map, ÷ 5,280 with rounding only at the end, a² + b² with the root, every leg of a loop, a mile on the map, a dilation from O, the scale number divided by k, and "larger scale means more detail". The words in the lab are in the assignment.

**Trap codes taught:** units-not-converted, divide-not-multiply, scale-inverted, scale-direction, ratio-vs-words, copied-length, scale-detail, added-legs, no-root, loop-missing-leg and miles-feet.

### 6.2 Proportional Reasoning (`geo.proportional-reasoning`)

**The arc:**
1. Warm-up: a scale in feet and two miles on the map, corresponding angles, the Unit 3 parallel-line triangle, a translation.
2. Launch: a vote on where a parallel cut meets the other side.
3. Teach 1: map proportions. Teach 2: the theorem, with a figure using the lab's letters P, Q, R, S and U. Teach 3: the converse and a map's accuracy.
4. Guided: part to part, then whole (model); an unknown piece (together); a flow line on a park plan (MTB); a part used where the whole belongs (mistake).
5. Activity: the parallel cut.
6. Exit ticket.

**What the lab lesson asks:**
- choosing the right proportion, solving it in inches and then feet, and why one scale fits every trail
- the accuracy standard in feet and back, half the contour interval, a road in miles drawn on the map
- the connector's far piece, its ground length and the connector's own length
- the converse, twice

**What class teaches so the homework works:**
- map over ground in the same units, and choosing between proportions
- part to part, and whole to whole for the parallel piece
- the converse with both ratios
- a map error × n, then feet, and half the interval
- miles to feet before dividing (warm-up item 1)

**Trap codes taught:** proportion-upside-down, units-not-converted, scale-inverted, scale-not-uniform, half-missed, ss-inverted, ss-part-whole and converse-ratio.

### 6.3 Similar Figures (`geo.similar-figures`)

**The arc:**
1. Warm-up: the triangle proportionality theorem, a dilation, a translation, a triangle's angle sum.
2. Launch: is a zoomed or a stretched copy "the same map"?
3. Teach 1: dilate then translate, and the other order. Teach 2: testing similarity. Teach 3: missing measures and the biggest fit.
4. Guided: a whole triangle in two steps, with a slope check (model); similar triangles and a missing angle (together); a poster map enlarged for a board (MTB); two ratios taken as enough (mistake).
5. Activity: two partners, two orders.
6. Exit ticket.

**What the lab lesson asks:**
- images of points under "dilate by 2, then translate"
- choosing the right sequence
- an angle and a side on the pocket map
- testing two triangles of trails, k between them, and a side in feet
- AA for the cut-off triangle
- a rectangle against a page: similar or not, and the largest k that fits
- a stretch to fill the page

**What class teaches so the homework works:**
- both steps, in order, and why the other order lands elsewhere
- a translation can't change size; angles stay
- sort and divide every pair; rectangles need both ratios
- the smaller of two fitting factors; a stretch isn't similar
- AA from a parallel line, retrieved from 6.2

**Trap codes taught:** missed-step, order-matters, translation-only, k-inverted, add-not-multiply, angle-scaled, ratio-check, one-ratio-only, congruent-not-similar, same-size-only, fit-not-similar, fit-wrong-side, stretch-is-similar and copied-length.

### 6.4 Scale Factors (`geo.scale-factors`)

**The arc:**
1. Warm-up: a similarity test, a scale drawing, a triangle's area and a box's volume, cubes.
2. Launch: how many cubes make a cube three times as big?
3. Teach 1: k and lengths. Teach 2: areas on paper and on the ground. Teach 3: volumes, and a stretched model.
4. Guided: a box's surface area and volume (model); a real hill's height on two models (together); a 3D-printed jump model (MTB); k used for an area and k² for a volume (mistake).
5. Activity: building with linking cubes.
6. Exit ticket.

**What the lab lesson asks:**
- k between two map scales, and back
- a perimeter, two map areas, and a ground area in square feet and square miles
- the whole map's area ratio
- a real height on a true-scale model
- a prism's volume, its volume at two other sizes, and k from a volume ratio
- a board's area
- an exaggerated model's volume
- a short written note on why the exaggerated model isn't similar

**What class teaches so the homework works:**
- old scale number ÷ new scale number, and the reciprocal for the way back
- × k, × k² and × k³
- (n ÷ 12)² for a ground area and ÷ 5,280² for square miles
- feet × 12 ÷ n for a model height
- the prism with its ½ and no ⅓
- a cube root
- the stretched copy, explained in a written sentence (Teach 3's check (d)) before the lab's written note

**Trap codes taught:** k-inverted, perimeter-k-squared, k-not-squared, area-units-squared, cubed-for-area, area-unchanged, prism-half, prism-third, k-not-cubed, k-squared-for-volume, cube-root, scale-inverted, units-not-converted and stretch-is-similar.

## 3. Checks

**The math check** (`private-content/lesson-plans/geo/checks/u6.mjs`). It does the following:
- recomputes every answer: warm-up, checks, worked and guided examples, activity, practice, exit and challenges. It uses the kit's `frac.js`, `transforms.js` (`dilate`, `translate`) and `triangles.js` (`hypotenuse`), and the lab's own scale and similarity helpers, read only.
- tests the three figures: true shape, the right angles, S and U at the stated distances, SU parallel to QR, and the dilated and translated triangle.
- works out every numeric statement in the math markup, and every plain-text arithmetic chain.
- checks every worked and guided example's answer line against its steps.
- checks the homework review answers against the lab's model.

Output:

```
131 numeric statements in the math markup worked out
78 plain-text arithmetic statements worked out
28 worked and guided examples: answer lines checked against their steps
457 passed, 0 failed
```

**Schema** (`checkLesson()` from `content/teacher-curriculum/schema.mjs`, run from a scratch script with each topic's labs taken from `activities.mjs`; the build itself was not run, as the brief asks):

```
geo.scale-drawings labs: quad-sheet OK
geo.proportional-reasoning labs: quad-sheet OK
geo.similar-figures labs: quad-sheet OK
geo.scale-factors labs: quad-sheet OK
all plans pass checkLesson
```

**Overlap** (`node scripts/lesson-plan-overlap.mjs … quad-sheet`): "No calculations shared with the lab."
- The first run found one shared calculation, a ratio in 6.2's practice. It was changed.
- The decimals still flagged are common values used in other roles, such as a given side or a coordinate. None is a lab item's value in the same role. The lab's questions were also read in code.

**Scan** (`node scripts/lesson-plan-scan.mjs … quad-sheet --kept`, with this report): FAIL 0. The READ lines left are all "answer in kept text", and all were judged harmless:
- a given length in the activity materials
- coordinates in a figure caption
- a value that the next-day review quotes from the lab on purpose

**Changes made because of the scan.** The first scan run had 22 READ lines. These were reworked:
- several numbers that did two jobs in a plan, for example an example's result reused as a check answer, or an example's factor reused as a guided answer
- a resource note whose sample decimal was a guided answer
- a vocabulary line whose cube-root example was a check answer
- one `expect` line that hinted at an activity answer

All kept text, meaning what a teacher without answer access sees, was read in full.

**Not run here:**
- `node scripts/build-teacher-curriculum.mjs` and `node scripts/check-site.mjs`. Helpers don't run them; the main session builds once for every unit.
- The render (`scripts/lesson-plan-render.mjs`). It draws the built lessons, so it needs the build first.

## 4. Lab problems found

No errors were found in the lab. Every value the plans quote in the next-day review matches `logic/model.js`. Notes for the lab workflow, none blocking:

1. **The board names its four lessons "Mission" in the tutor panel and the report.** For example, "Mission 4" appears in the written-work label and the revisit buttons, while the lessons and the activity list say "Lesson". This is a wording inconsistency left after the rename. The plans say "Lesson".

## 5. Open questions for the owner

1. **Topic order.** `content/classes/curriculum.mjs` lists Unit 6 as Scale Factors, Proportional Reasoning, Similar Figures, Scale Drawings. The Teacher Curriculum numbers them 6.1 to 6.4 in that order. The lab, and these plans, teach the reverse of the first and last. Options:
   - (a) reorder the topics in `curriculum.mjs`, which also changes the Classes pages and the generated SQL
   - (b) keep the order and add a note on the unit page that the lessons are taught Scale Drawings first

   The plans work either way, but their warm-up sources assume the lab's order.
2. **Night 5.** The Unit 6 Final and the Unit 6 Report are set as a fifth night in 6.4's follow-up, with day 5 as a unit review (the Unit 5 convention). Is that right for Unit 6?
3. **Homework length.** Each lab lesson is 35 minutes (spec A1), longer than Unit 5's 30. Lesson 4 has 15 graded items, 3 knowledge-check items and a written note. Is 35 minutes a night acceptable for the pilot class, or should Lesson 4 be split over two nights?
4. **Standards.** 6.4 cites HSG-GMD.A.3 and HSG-MG.A.1 as related standards for volume ratios. No Common Core standard names k³, as the spec's A2 notes.

## 6. Approval (Gate P)

<!-- approved_on, approval_note: the owner's words -->
