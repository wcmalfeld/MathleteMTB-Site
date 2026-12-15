# Lesson plan review rubric

`review-mathlete-lesson-plans` rates each unit's plans on these eight categories: **PASS**, **NEEDS REVISION** or **FAIL**, each with evidence. The principles (P#) are in [`framework.md`](framework.md).

| # | Category | PASS means | FAIL means |
|---|---|---|---|
| 1 | **Mathematical accuracy** | Every answer (warm-up, checks, guided, practice, exit, homework review, challenge) is recomputed independently and matches; notation is correct and consistent. | Any wrong answer or wrong math in a teacher-facing explanation. |
| 2 | **Evidence alignment** | Each plan meets P1–P12: retrieval warm-up from earlier topics, small steps, fading examples, at least two all-student checks with a response, why-questions, linked representations, misconceptions used, an exit ticket. | A plan that skips a principle the schema doesn't catch (e.g. a check that is really "any questions?", or a warm-up on today's content). |
| 3 | **Lab fit (homework)** | The homework is the topic's lab lesson. Everything in `homework.before` is taught or retrieved in class, and it matches what the lab really asks (checked in the lab's spec *and* code). The class doesn't redo the lab's numbers. The minutes are realistic. | A student who followed the lesson would meet something in the lab they weren't taught, or the homework is the wrong lesson. |
| 4 | **Timing and pacing** | The stages add to 50 and each fits what's in it (count the questions and examples). Practice starts around an 80% success level and climbs (P8). | A stage that can't be done in its minutes, or practice that starts at the hard end. |
| 5 | **Curriculum and standards** | Objectives cover the topic's skills in the course map. Standards codes exist and fit. Warm-up sources (`from`) are real earlier topics. Units connect in order. | A topic skill not taught, or a standard that doesn't apply. |
| 6 | **Sport authenticity and honesty** | Every real-world claim is in the lab's research brief. Simplified or invented numbers are labelled. Under 60% of practice is MTB-themed. No real brand appears as a fictional one. | An unsourced claim stated as fact. |
| 7 | **Access and differentiation** | Support, extension and language support are concrete for this topic. Vocabulary is defined before use. Figures carry text alternatives. | Generic differentiation ("give extra help") or vocabulary used before it's taught. |
| 8 | **Technical and privacy** | The build passes, check-site passes, plans render at desktop and phone widths, the public page and `lessons.json` hold no answers, the SQL strips every answer field, and the unit report has no answers. | An answer reachable without a verified teacher login, or a build failure. |

**Overall verdict:**
- **PASS:** every category passes.
- **NEEDS REVISION:** no FAIL, and at least one NEEDS REVISION.
- **FAIL:** any category fails.

**Findings:**
- Rank them **blocker**, **important** or **nit**.
- Give each a plan id and field, a concrete case (what a teacher or student would hit), and a suggested fix.
- Never put an answer in the report: say "practice[4] answer is wrong (recomputed in the check script)", not the value.
