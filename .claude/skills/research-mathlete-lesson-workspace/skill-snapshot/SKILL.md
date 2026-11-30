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
  - `proposed`: ask whether to revise it.
  - `rejected`: start a new brief with a `-v2` suffix and keep the old one.
- **Already covered:** if the course map shows the unit already covered by a live lab, say so and ask whether to continue.

## Workflow

1. **Scope.** Copy the unit's topics, ids and every skill from the course map into §1 of the brief. The application must *require* those skills.
2. **Avoid repeats.** List the used concepts close to this unit (§2).
3. **Generate at least five candidates** across different parts of MTB: trail building, bike design and fit, racing, coaching and data, parks and events, the industry and careers. They must be different from each other and from §2.
4. **Research each candidate with real sources** (use web search and fetch). For each, find Tier A/B grounding or record "none found". Record every claim with its source, where it appears, the access date and its scope. Never invent statistics, events, careers, specifications or mathematical relationships. If a real relationship isn't documented, it can only be a labelled modeling assumption.
5. **Score and choose.** Score fit on: the math is necessary, real grounding exists, low repetition, engaging for students, feasible as an interactive. Recommend one, and say why the others were set aside.
6. **Complete the brief for the chosen application:**
   - verified facts (F1…)
   - modeling assumptions (A1…), each tied to the facts it rests on, plus the proposed classroom numbers
   - fictional elements and their labels
   - careers and events, with sources
   - the disclaimers
   - open questions
7. **Self-check before handing over:**
   - Every fact has a working link and a tier.
   - No fact rests on a Tier C source.
   - No assumption is worded as a fact.
   - At least five candidates are listed.
   - Every topic skill is addressed.
   - No template placeholder remains.

## Output

- **Exactly one file:** `curriculum/mtb-research/<slug>.md`, from the template, with `stage: research` and `status: proposed`.
- **Then, in chat, tell the owner:** the recommended concept in two or three sentences, the runner-up, any sources that couldn't be verified, and the open questions. Ask them to approve a concept (Gate A).

## Gate A

Follow the approval rules in `curriculum/workflow.md`. Only after an explicit approval naming the concept (or a choice of another candidate):
- set `status: approved`, `approved_by: owner`, `approved_on`, and an `approval_note` quoting the owner
- if they chose a different candidate, finish its sections first

Then say the next step is `author-mathlete-lesson`. Never author the spec in this skill.
