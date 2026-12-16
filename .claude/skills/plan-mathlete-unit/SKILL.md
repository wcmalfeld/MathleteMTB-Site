---
name: plan-mathlete-unit
description: Write the Teacher Curriculum lesson plans for one unit of a Mathlete course, one 50-minute class lesson per topic, built on the sourced evidence about effective math and science teaching in curriculum/lesson-plans/, so that each topic's course lab can be set as homework after the lesson. Researches and records the evidence first if it is missing. Use when asked to plan, write, rewrite or improve lesson plans, teacher lesson plans or the Teacher Curriculum for a course unit. Stops at drafts in review for the owner to approve; does not build labs.
argument-hint: <course> unit <n>   (e.g. algebra 1 unit 1)
---

# Plan a Mathlete unit (lesson plans)

**Job:** for every topic in one unit, a class lesson plan that teaches the topic well and prepares students for that topic's lab, which they then do as homework.

**Boundaries:**
- Write lesson plans only. Never change a lab, its questions or its answers. If a lab is wrong or doesn't fit the topic, report it: the lab workflow (`.claude/skills/README.md`) fixes it.
- No real-world claim that isn't already verified in the lab's research brief (`curriculum/<sport>-research/`), and every made-up number is labelled fictional or simplified.
- Drafts only: plans are written with `status: 'review'`. Only the owner approves, and only the review skill's sign-off step publishes.
- **Answers stay private.** Plans live in the git-ignored `private-content/lesson-plans/`. Nothing with an answer goes in any committed file, including the unit report.

## Read first

- `curriculum/lesson-plans/research.md`: the evidence (R1…), each with its source.
- `curriculum/lesson-plans/framework.md`: the 50-minute lesson standard, its principles (P1…) and the homework-lab contract.
- `curriculum/lesson-plans/rubric.md`: how the plans will be reviewed.
- `docs/TEACHER-CURRICULUM.md`: the plan format (fields, markup, graphs) and the build.
- `content/teacher-curriculum/schema.mjs`: `checkLesson()`, the rules a plan must pass (format 2 is in `checkFormat2`).
- `curriculum/course-map/<course>.md`: the unit's topics, skill ids and earlier units.
- `curriculum/mathlete-philosophy.md` and `curriculum/teaching-framework.md`.

## Inputs

- **Required:** the course and the unit (number or title).
- **Optional:** the owner's notes (pacing, emphasis, a class they have in mind).

## Gate check (stop if it fails)

1. **The evidence exists.** If `curriculum/lesson-plans/research.md` is missing, or has no rows of Tier A or B evidence, research it first (see "Researching the evidence" below), and show it to the owner before writing any plan.
2. **Every topic has a lab.** For each topic, look in `content/classes/activities.mjs` for a live activity on it, with a stage for the topic (`stages`). A topic with no lab can't have a format-2 plan: list it and ask the owner whether to skip it or plan it in format 1.
3. **Not already in review.** If plans for the unit already exist with `status: 'review'` and an unsigned report, ask whether to revise them or start over.

## Workflow

1. **Map the unit.** For each topic, record:
   - its skills (course map) and what students already know: earlier topics and units, and Unit 1 of the course for warm-up material
   - its lab and the lab's lesson for this topic: the stage in `activities.mjs`, that lesson in the approved spec (`lesson-specifications/approved/<course>/…`, A6 and A7), and its questions in the lab's code (`learning-lab/<id>/logic/`)
   - any existing plan for the topic (`private-content/lesson-plans/<course>/*.mjs`)
2. **Fit the lesson to the lab.** The lab is the homework, so the lesson must teach everything the lab's lesson asks, in the lab's notation and vocabulary, at the level the lab starts.
   - List what the lab assumes (`homework.before`). Every item must be taught or retrieved in class.
   - Don't repeat the lab's own numbers, statements, crew names or scenario in class: the homework should feel like using the lesson, not redoing it. Check against the lab's **code**, not your memory of its spec. Standard textbook statements are lab items too, if the lab uses them (a property-sort card that is one of the lab's rapid-fire items).
   - Teach every error the lab traps (its `MISCONCEPTIONS` and each question's trap codes), and use the lab's words (its item names, "numerator", "reciprocal").
   - Why: the first unit planned this way reused the lab's own rapid-fire items, fraction items and crew mistakes, and missed a trap the lab uses three times. The review caught it; this step stops it earlier.
   - Estimate the homework's minutes from the lab lesson's length (the spec's time estimate, or its question count).
3. **Write each plan** to the standard in `framework.md`, and by the rules in "Lessons from past reviews" below:
   - the warm-up (spaced retrieval of earlier topics)
   - the stages, totalling 50 minutes, with at least two checks for understanding
   - worked examples that fade (`model` → `together` → `try`)
   - a short hands-on or problem activity in class (`classroom` or `problem`; the lab isn't done in class)
   - practice, the exit ticket, and the homework with its next-day review
   - Tie each design choice to a principle (P#) in your notes for the report.
   - Keep what was good in an existing plan; rewrite the rest.
4. **One file per unit:** `private-content/lesson-plans/<course>/u<n>-<unit-slug>.mjs`, exporting an array of plans with `format: 2`, `minutes: 50`, `status: 'review'`. When a topic's old plan lives in another file, the build refuses both (two plans for one topic):
   - **If the old plan is published,** write the new file in `<course>/parked/`, which the build skips. Teachers keep the published plan until Gate Q.
   - **To build or render the drafts,** swap them in for a moment, then swap back so check-site passes.
   - **At sign-off,** the old file is retired (renamed, never deleted) and the drafts move up to `<course>/`.
   - **If the old plan isn't published,** remove it from its file.
5. **Verify the math.** Write `private-content/lesson-plans/<course>/checks/u<n>.mjs`, which recomputes every numeric answer in the plans (warm-up, checks, guided, practice, exit, homework review, challenge) with the kit's engines in `learning-lab/lesson-kit/` (`frac.js`, `expr.js`, `equation.js`, `stats.js`…), and run it. A typed answer that the script can't recompute is listed in the report as "checked by hand".
6. **Search for lab overlap:** `node scripts/lesson-plan-overlap.mjs <plans file> <lab id>`. It lists every calculation and decimal used in class that also appears in the lab's `logic/` code.
   - Change every real match.
   - Read the decimal matches in context: many are coincidence.
   - A clean run isn't proof, because the lab may word an item differently. Skim the lab's questions as well.
   - Then run `node scripts/lesson-plan-scan.mjs <plans file> <lab id> --kept`. It generates every question the lab can show, so it finds shared expressions and solving steps the source search misses, and it finds answers in the text that teachers without answer access still see.
     - **FAIL must be 0.** Read every READ line: fix it, or know why it stays.
     - Read the `--kept` lines in full, asking "could someone work out an answer from this?"
     - After writing the unit report, run it again with the report's path added.
7. **Build and check.**
   - `node scripts/build-teacher-curriculum.mjs` (it runs `checkLesson` on every plan and stops on any failure)
   - `node scripts/check-site.mjs`
   - If a browser is available, render the plans from disk: `PUPPETEER_DIR=<folder with puppeteer-core> node scripts/lesson-plan-render.mjs <plans file> <output folder outside the repository>`. Look at every figure, and one whole plan at each width. Never serve `private-content/` from a local web server.
8. **Write the unit report,** `lesson-specifications/reports/lesson-plans/<course>-u<n>-plans.md`, from `lesson-specifications/templates/lesson-plan-report-template.md`. **No answers in it** (the repository is public):
   - per topic: the lesson's arc in a few lines, the lab lesson set as homework, what the lesson teaches so the homework works, and the principles each part uses
   - the checks run, with their actual output, including the overlap search and why any remaining match stays
   - anything a lab does that the lesson can't prepare for, and any lab problem found
   - open questions for the owner

## Lessons from past reviews

Independent reviews of the first ten units kept finding these. Avoid them while writing; it's cheaper than fixing them later.

- **Word kept text by the method, never the result.** Without answer access, a teacher still sees every stage's `teach`, `students`, `expect`, `ask` and `ifWrong`, the activity except its answers, all of `homework` except the review answers, `resources` except challenge answers, and `foundation`. So:
  - `expect` and `ifWrong` describe the student's working and what to ask next: "ask whether x is the length the question asks for", not "ask whether 16 is CD".
  - `followup` names the item to redo, not the mistake it traps.
  - `investigate` questions and resource notes don't say which cards fail or what kind of object the answer is.
- **A check must test something not on the board.** If the answer is in a table or example the teacher just showed, use a new context, or say to cover it first. Exit questions don't repeat a check, a guided example or an activity card.
- **Use the lab's labels from the first lesson that needs them:** its angle numbers, point order and symbols. Check which lab lesson uses them first.
- **No number does two jobs in a plan.** An example's result isn't also a practice, check or exit answer.
- **Solve your equations and compare the steps with the lab's,** not only the expressions: two different equations can reduce to the same step.
- **Given values match the figure:** an angle that looks acute is given an acute measure. Letters reused from a figure keep the figure's positions.
- **Seven minutes is one idea, one worked example and one check.** Anything more goes to guided practice.
- **Lab vocabulary goes in `homework.assign`** as a "Words in the lab" line, so students have it at home. The two-minute launch only points to it.
- **In figures,** label angles with text in each sector (several arcs at one vertex merge into a circle) and keep labels off lines.
- **Reports paraphrase, never quote, a leaked line.** Quoting it puts the answer back in a public file.

## Planning several units at once

- One helper per unit. Each writes only its own plans file, its own `checks/u<n>.mjs` and its own unit report.
- Helpers **don't** run the build, change another unit's file (including moving a topic's old plan out of it), edit the kit, or commit. They list any old plan to retire.
- The main session then retires old plans, builds once, and runs check-site, the scans and the renders for every unit.
- Each unit keeps its own Gate P, even when they're presented together.

## Output

- The unit's plans in `private-content/lesson-plans/<course>/u<n>-<unit-slug>.mjs` (status review) and their check script.
- The rebuilt Teacher Curriculum pages (generated, public parts only).
- The unit report.
- **In chat:** the unit, each topic's lesson and homework in one line, what changed from any old plans, and open questions. Ask the owner to approve the drafts (**Gate P**).

## Gate P

After the owner approves the drafts by name ("approve the Unit 1 plans"), record it in the report's frontmatter (`status: approved`, `approved_on`, `approval_note` quoting them). The plans stay in review; the next step is `review-mathlete-lesson-plans <course> unit <n>`. Never review or publish your own plans from this skill.

## Researching the evidence (only when it's missing)

The evidence is shared by every course and sport, so it's researched once and reused.

- Prefer Tier A: syntheses and practice guides that rate their evidence (IES What Works Clearinghouse practice guides, the EEF guidance reports, peer-reviewed meta-analyses and reviews). Tier B: widely cited peer-reviewed papers and professional standards bodies (NCTM, NSTA).
- Open every source and record the exact recommendation, where it appears (page or section), its evidence rating, and the date accessed, as `curriculum/source-guidelines.md` describes.
- Never cite a finding you haven't opened, and never strengthen it: "moderate evidence" stays moderate. Anything you couldn't verify goes in a "not verified" list.
- Then update `framework.md` so each principle cites the rows it rests on.
