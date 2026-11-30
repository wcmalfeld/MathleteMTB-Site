# Review rubric

The categories and pass criteria for reviewing a lesson. The `review-mathlete-lesson` skill uses this to rate each category **PASS**, **NEEDS REVISION** or **FAIL**. The rubric is here rather than in the skill so it can also be used to self-check specs and implementations.

**Ratings:**
- **PASS:** every criterion below is met, with evidence.
- **NEEDS REVISION:** fixable problems that don't make the lesson wrong or misleading (for example, a missing hint or a weak distractor).
- **FAIL:** a student would learn something false, be misled about the real world, be unable to finish, or be excluded. Also FAIL when the evidence needed to judge is missing.

**Overall verdict:** FAIL if any category fails. Otherwise NEEDS REVISION if any category needs revision. Otherwise PASS.

## 1. Mathematical accuracy

- Every number in the spec's answer keys, worked examples, practice generators and certification rounds is recomputed independently, with the commands shown.
- Exact values are kept until display. Rounding rules are stated and applied consistently.
- Units are consistent and conversions are correct.
- Models are equivalent where they claim to be (for example, the three forms of a quadratic agree).
- Domains are respected; solutions outside them are discarded with an explanation.

## 2. Answer keys and checking

- Each multiple-choice question has exactly one correct option, and every distractor is really wrong.
- No trap value equals a correct answer.
- Equivalent forms are accepted: fractions and decimals, factor order, units where stated.
- Every answer the lab checks comes from its model, not a typed-in value.
- Hints don't give away the answer before the third.
- Solutions are held back until two tries.

## 3. Instructional quality

Checked against `teaching-framework.md`:
- Each lesson has a hook, objectives, an explanation, a predict-first step, a worked example, an interactive, guided practice, a knowledge check, independent practice and completion.
- Difficulty rises, and students practise procedures, not only concepts.
- Feedback names the specific misconception.
- The final assessment covers every topic, and its pass mark is stated.

## 4. Sport authenticity and honesty

Checked against `mathlete-philosophy.md` → Honesty:
- Every real-world claim traces to the approved research brief and its sources.
- Verified facts and modeling assumptions are labelled as such.
- Fictional data and organizations are labelled, and no real brand or person is presented as fictional.
- The required disclaimers are visible to students.
- There is no riding, skiing, setup, construction, training, medical or diagnostic advice, and nothing that reads as a decision about real terrain or conditions.
- The scenario doesn't repeat one in the sport's `<sport>-research/used-concepts.md` without a stated reason.

## 5. Curriculum alignment

- Every skill of every topic in the unit (from `course-map/`) is practised and tracked, and the question kinds map to those skills.
- Cited standards are real, linked and relevant.
- Prerequisites match what earlier units teach.

## 6. Functionality

- The lab's unit tests, `check-site.mjs` and the offline suites pass (actual output recorded).
- Each topic page opens its own lesson.
- Progress persists across a reload.
- The final certifies at the pass mark, and the artifact and report render.
- No console errors, and no null, NaN or undefined text on any page.

## 7. Accessibility

Checked against `teaching-framework.md` §5:
- Everything works by keyboard, including graphs, with visible focus and labelled controls.
- Colour is never the only signal.
- Feedback is announced, and charts have descriptions and an alternative table.
- Reduced motion is respected.
- 390 px wide with no sideways scroll; touch targets are at least 44 px.

## 8. Student experience

- The story and role hold together, and the student makes something.
- Instructions are clear at the target reading level.
- Pacing fits the stated minutes, and nothing is a dead end.
- The visual design is consistent with the site and readable on a phone.
- It's encouraging, with no shaming language.
