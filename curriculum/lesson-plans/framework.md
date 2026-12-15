# The Mathlete lesson plan standard (format 2)

Each topic gets one **50-minute class lesson**. After it, students do **that topic's lesson in the course lab as homework**. The class lesson teaches; the lab is spaced, feedback-rich practice in the sport's setting.

This file turns the evidence in [`research.md`](research.md) into rules. Each principle cites its rows (R#), and `content/teacher-curriculum/schema.mjs` (`checkFormat2`) enforces the rules a machine can check. [`rubric.md`](rubric.md) is how plans are reviewed against them. The plan format itself (fields, markup, graphs) is in `docs/TEACHER-CURRICULUM.md`.

## Principles

| # | Principle | What it means in a plan | Evidence |
|---|---|---|---|
| P1 | **Open with retrieval, not new content.** | A warm-up of 3–5 short recall questions on *earlier* topics, answered by every student without notes, with the answers given straight after. | R14 (strong), R17, R27, R48 |
| P2 | **Space and mix.** | The warm-up and the homework's next-day review reach back to earlier topics and units, not only yesterday's. Each warm-up item records where it comes from. | R8, R26, R28, R34 |
| P3 | **Small steps, each practised.** | New material comes in two or three chunks, and students practise after each chunk, not after a long explanation. | R18, R21, R40 |
| P4 | **Worked examples that fade.** | Guided practice goes from *model* (the teacher thinks aloud through a full solution), to *together* (the class supplies the later steps), to *try* (students alone, then compare). Include a correct-vs-incorrect solved problem where a common error exists. | R1, R2, R4, R9, R10, R20, R38, R39, R44 |
| P5 | **Check everyone's understanding, then act on it.** | At least two checks for understanding inside the teaching, each answered by *every* student (mini whiteboards, written answers, a vote), with wait time. Each says what to do if many miss it. Never "Any questions?" | R19, R22, R31, R32, R33 |
| P6 | **Ask why, not just what.** | Stages include deep questions: why a step works, whether a strategy always works, which of two methods is better here. | R3, R6, R16, R30 |
| P7 | **Concept before procedure, with linked representations.** | Each idea is shown in at least two connected forms (graph, table, equation, words, the sport's picture), and the procedure grows out of the meaning. | R5, R11, R12, R29, R30, R43 |
| P8 | **Aim for about 80% success in practice.** | Independent practice starts where guided practice ended and climbs. Most students should get most items right; the challenge items are the stretch. | R23, R25 |
| P9 | **Name the misconceptions in advance.** | The plan lists the likely errors with a response for each, and builds at least one into an example or a check. | R2, R42, R47 |
| P10 | **Exit with evidence.** | A 3–5 question exit ticket on the objectives, used to plan the next lesson. | R15, R31, R34 |
| P11 | **Homework is practice of what was taught.** | The homework (the lab lesson) covers the same material as the class lesson, and the lesson teaches everything it needs. Keep it to about 15–35 minutes; the total load matters (R37). | R25, R36, R37 |
| P12 | **Feedback the next day.** | The next lesson opens by using the homework: 2–4 review questions drawn from the lab, and what to reteach if they're missed. | R17, R35, R42 |

**Honesty about strength:** P4 and P6 rest partly on recommendations an IES guide rates "minimal" (R1–R5, R7), but the CESE review (R38) and Pashler (R9, R10, moderate) back worked examples and fading independently. P1, P2 and P6 have the strongest ratings in this evidence base (R14, R16 strong). Say so when explaining a plan; don't overstate.

## The 50 minutes

A typical shape. Stage names and minutes can vary with the topic, but the stages must total 50 and keep this order of purposes.

| Minutes | Stage | Principles | Plan fields |
|---|---|---|---|
| 5 | **Warm-up:** retrieval, answers straight after | P1, P2 | `warmup`, first stage |
| 5 | **Launch:** the hook in the sport, a pre-question or prediction, the objective | P7, R13 | stage with `ask` |
| 12 | **Teach in small steps:** chunk 1, then a check; chunk 2, then a check | P3, P5, P6, P7 | stages with `check` |
| 10 | **Guided practice:** model → together → try | P4 | `guided` with `phase` |
| 8–10 | **Class activity or independent practice:** hands-on, a problem, or the start of the practice set | P8 | `activity`, `practice` |
| 5 | **Exit ticket and homework launch:** show where the lab lesson starts | P10, P11 | `exit`, `homework` |

The **class activity** (`activity.kind`: `classroom` or `problem`) is short and done without the lab, for example a gradient walk on paper, sorting cards, or a whiteboard debate. The lab itself is not done in class, so that the homework is a fresh application.

A topic too big for 50 minutes is split across two days only by the owner's decision. Note it in the unit report.

## The homework-lab contract

The lab lesson for the topic (`content/classes/activities.mjs`, `stages[topicId]`) is the homework. The plan must:

1. **Name it:** `homework.lab` is a live course lab on this topic. The page links it at the topic's lesson.
2. **Teach what it assumes:** `homework.before` lists every idea, notation and vocabulary word the lab's lesson uses, each one taught or retrieved in class. Check them against the lab's spec (A6, A7) and its questions in code, not memory.
3. **Not pre-empt it:** the class doesn't work the lab's own numbers or scenario.
4. **Fit the time:** `homework.minutes` is a realistic estimate for that lab lesson, from its spec's time or its question count.
5. **Close the loop:** `homework.review` holds 2–4 next-day questions drawn from what the lab practised, and `homework.followup` says what the next lesson does with them (P12).
6. **Say why:** `homework.why` tells students how the lab follows the lesson.

If the lab can't be prepared for in one lesson (it needs a later topic, say), don't paper over it: report it in the unit report for the lab workflow to fix.

## The sport in the plan

The MTB connection follows [`../mathlete-philosophy.md`](../mathlete-philosophy.md): real where it's real, labelled where it's simplified or made up. A plan uses only facts already verified in the lab's research brief. Not every problem is a sport problem: under 60% of practice is MTB-themed (schema rule), so the math stands on its own.

## What stays the same as format 1

Objectives, the essential question, the mathematical foundation, the MTB connection, independent practice (concept → standard → mtb → challenge), the exit ticket, teacher resources (misconceptions, differentiation, challenge), the print and worksheet modes, and the answer-key privacy rules.
