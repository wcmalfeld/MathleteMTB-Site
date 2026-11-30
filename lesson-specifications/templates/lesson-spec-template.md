---
slug: <slug>   # <course>-u<n>-<unit-slug> for MTB; <sport>-<course>-u<n>-<unit-slug> for another sport
sport: <sport id from content/sports.mjs>
stage: spec
status: draft
approved_by:
approved_on:
approval_note:
previous: curriculum/<sport>-research/<slug>.md
---

# Lesson specification: <Module name>

**<Course> · Unit <n>: <Unit title>**

> Built from the approved research brief (`previous` above). Follow `curriculum/mathlete-philosophy.md` and `curriculum/teaching-framework.md`. Every number must be computed and checked (§A10). Real-world claims may only come from the brief's verified facts (cite them by ID: F1, F2…).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Course | <Algebra 1 / Algebra 2 / Geometry / Precalculus / Trail Physics> (`<course id>`) |
| Unit | <n>: <exact unit title> |
| Lessons | one per topic: <topic title> (`<topic id>`), … |
| Module name | <unique: check `curriculum/lesson-library/index.md`> |
| Student role | <…> |
| Estimated time | <per lesson and total> |
| Levels | Beginner (Trailhead) · Intermediate (Singletrack) · Advanced (Black Diamond) |

## A2. Standards and learning objectives

| Lesson | Skill id (from the course map) | Objective (student-facing) | Standard (code and link, verified) |
|---|---|---|---|

Every skill of every topic must appear. If a standard can't be confirmed from the official source, write "unverified" rather than guessing.

## A3. Prerequisite knowledge

What students need first, each linked to the course-map topic that teaches it, and how the lesson helps students who lack it.

## A4. Real-world sport context

The scenario and stakes, using the brief's verified facts (F#) and modeling assumptions (A#), each labelled. List the fictional elements and the disclaimers (word for word).

## A5. The central model

The equations or data, units, domain and key features (all computed), and what is physically meaningful.

## A6. Lessons: progressive teaching sequence

Repeat for each lesson:

### Lesson <n>: <title> (`<topic id>`)

1. **Hook:** the scenario and its question.
2. **Objectives:** the skills from A2.
3. **Concepts and explanations:** each key idea in simple and advanced form (for the Math Workbench), including common errors.
4. **Predict-first moment:** the prediction and its options.
5. **Worked example(s):** every step, ending with the meaning in context.
6. **Interactive activity:** what the student explores and what they should discover (educational intent; the software details go in B3).
7. **Guided practice:** questions in order of difficulty (full detail in A7).
8. **Knowledge check:** 3–5 questions.
9. **Independent practice:** what varies between generated sets.
10. **Completion:** what earns the badge, and the badge name.

## A7. Question bank (every question)

| ID | Lesson | Level | Type | Prompt | Answer (exact) | Accepted forms | Hints (1 → 3) | Solution | Traps (value → misconception code → feedback) |
|---|---|---|---|---|---|---|---|---|---|

The types are those in `teaching-framework.md` §4. IDs are lowercase, unique and stable.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|

## A9. Assessment and mastery

- **Final certification:** the number of questions per topic, the rounds, how each round's numbers vary, and the pass mark (about 80%, first try without the solution shown).
- **Mastery:** what counts as completing each lesson and the unit.
- **The artifact:** what it shows from the student's own work.

## A10. Answer keys (verified)

| Item | Value | How it was computed (command or working) |
|---|---|---|

Include every practice set and certification round, and record any correction made to the research numbers.

## A11. Sources

The brief's verified facts used here (F#), with their links, plus any standards links.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- The lab id and route (`learning-lab/<id>/`)
- The home topic
- Each topic → its lesson route
- Any activity it replaces on topic pages (which is kept live with `listed: false`)

## B2. Reuse

The existing kit engines and components to use (from `CLAUDE.md` and `docs/`), and anything genuinely new. New shared math goes in `learning-lab/lesson-kit/`.

## B3. Interactive activity requirements

For each interactive:
- controls, and the keyboard alternative
- what updates live
- what must be computed from the model (and never faked)
- presets
- any graded behaviour and how it's checked
- the reduced-motion behaviour

## B4. Progress, XP and reporting

Question kinds → skills, practice keys, the final's ids, the reward rows, and the report's statistics. Uses the existing systems only.

## B5. Visual and accessibility requirements

Palette, art (original, or photos with licensing noted), and anything beyond the framework's checklist.

## B6. Disclaimers to enforce

The exact strings that `scripts/check-site.mjs` must check for.

## B7. Acceptance criteria

A numbered list the reviewer will check, covering math, content, functionality, accessibility and performance at 390 px.

## B8. Non-goals

What this must not become or imply.
