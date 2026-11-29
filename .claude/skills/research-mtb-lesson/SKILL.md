---
name: research-mtb-lesson
description: Stage 1 of the Mathlete lesson workflow. Research authentic mountain-biking applications for one course unit (real industry examples, events, careers and credible sources), evaluate at least five candidate applications, recommend the strongest, and write a sourced research brief with verified facts kept separate from modeling assumptions. Use when asked to research, find or propose an MTB application or lesson idea for a Mathlete topic or unit. Does not write lesson specs or code.
argument-hint: <course> unit <n> (e.g. "geometry unit 1")
---

# Research an MTB lesson (stage 1)

**Job:** find the real-world MTB application for one unit, and prove it with sources.
**Boundaries:** no lesson design, no question writing, no code. Stop at a research brief and wait for the owner to approve a concept.

## Read first

- `curriculum/workflow.md`: stages, gates, slugs, frontmatter, evidence rules.
- `curriculum/mtb-research/source-guidelines.md`: source tiers, how to record a source, facts vs assumptions vs fiction.
- `curriculum/mathlete-philosophy.md`: Honesty about the real world.
- `curriculum/course-map/<course>.md`: the unit's topics, skills and current coverage.
- `curriculum/mtb-research/used-concepts.md` and `curriculum/lesson-library/index.md`: what's already used.
- `curriculum/mtb-research/sources.md`: sources already cited (reuse them where they fit).
- Template: `lesson-specifications/templates/research-brief-template.md`.

## Inputs (ask for any that are missing)

- **Required:** the course and the unit (number or title).
- **Optional:** the owner's own ideas or constraints, or a scenario to avoid.

## Before starting: don't repeat work

- **Existing brief:** if `curriculum/mtb-research/<slug>.md` exists:
  - `approved`: stop and point to it. The next step is authoring.
  - `proposed`: show the owner its recommendation and ask whether to revise it, keep it, or start over. Don't write a second brief alongside it.
  - `rejected`: start a new brief with a `-v2` suffix and keep the old one.
- **Already covered:** if the course map shows the unit already covered by a live lab, say so and ask whether to continue.

## Workflow

1. **Scope.** Copy the unit's topics, ids and every skill from the course map into §1 of the brief. The application must *require* those skills.
2. **Avoid repeats.** List the used concepts close to this unit (§2).
3. **Generate at least five candidates from at least four different areas of mountain biking.** At least one must come from the "Not yet used" list in `used-concepts.md`. The areas are listed in the template's §3.
   Why: left alone, research converges on the most obvious idea for a topic, and the same few scenarios get recycled across courses. Spread is what makes the choice meaningful.
4. **Pass 1: a quick check of every candidate.** One or two searches each, enough to record whether real grounding exists and its tier (or "none found"). Don't read deeply yet.
   Why: deep-sourcing five ideas when four will be set aside is most of the cost of a brief.
5. **Score openly.** Fill the template's score table: five criteria, 1–5 each, plus the total, using the scoring guide. One line per set-aside candidate saying why. The owner should be able to see exactly why the winner won, and overrule a score they disagree with.
6. **Pass 2: deep sourcing for the top two only.** Use web search and fetch. Record every claim with its own URL, where it appears, the access date and its scope (`source-guidelines.md`).
   - Never invent statistics, events, careers, specifications or mathematical relationships. A relationship that isn't documented can only be a labelled modeling assumption.
   - Sourcing the runner-up too means that if the owner prefers it, the brief can be finished without starting over.
7. **Complete the brief for the top-scoring application:**
   - verified facts (F1…)
   - modeling assumptions (A1…), each tied to the facts it rests on, plus the proposed classroom numbers
   - fictional elements and their labels
   - careers and events, with sources
   - the disclaimers
   - open questions
8. **Keep unverified things out of the tables.** A fact you couldn't confirm, a career without an official profile or listing, or a number found only on a forum goes in §11, marked **not verified**. This applies to facts the owner supplies too: they're welcome as leads, but they go in the fact table only once a Tier A or B source confirms them.
   Why: the authoring stage builds only on the tables and treats everything in them as checked.
9. **Self-check before handing over:**
   - Every fact row has its own working link (or "same source as F#" for the same page) and a tier.
   - Nothing in the fact or career tables rests on a Tier C source or is unverified.
   - No assumption is worded as a fact.
   - There are at least five candidates from at least four areas, one of them not yet used.
   - Every candidate is scored on all five criteria.
   - Every topic skill is addressed.
   - No template placeholder remains.

## Output

- **Exactly one file:** `curriculum/mtb-research/<slug>.md`, from the template, with `stage: research` and `status: proposed`.
- **Then, in chat, tell the owner:** the recommended concept in two or three sentences, the runner-up, any sources that couldn't be verified, and the open questions. Ask them to approve a concept (Gate A).

## Gate A

Follow the approval rules in `curriculum/workflow.md`. Only after an explicit approval naming the concept (or a choice of another candidate):
- edit the existing brief's frontmatter: `status: approved`, `approved_by: owner`, `approved_on: <today, YYYY-MM-DD>`, and an `approval_note` quoting the owner's words
- if they chose the runner-up, finish its sections first from its pass-2 sources
- change nothing else in the file

Then say the next step is `author-mathlete-lesson`. Never author the spec in this skill.
