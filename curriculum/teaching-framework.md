# Teaching framework

How a Mathlete lesson is structured. This is the pattern every Algebra 1 and Algebra 2 lab follows, and specs should be written to it (`lesson-specifications/templates/lesson-spec-template.md`). The philosophy behind it is in `mathlete-philosophy.md`.

## 1. One story, one role, one artifact

- **A role:** the student is somebody in the sport's world: junior pump-track designer, race intelligence analyst, frame-protection designer, bike-park operator (and, for Mathlete Ski, roles on the mountain or in the ski industry). The role is fictional; the kind of work is real (see the sport's `<sport>-research/`).
- **One continuous project:** a unit is one project, not a set of worksheets.
  - One central model runs through every lesson. For example, Pump Track Architect's roller h(x) = −(1/24)x² + (1/2)x runs through all five lessons, and the Split Report's practice laps through three.
  - Students should recognize it and build on it.
- **A thing they make:** each unit ends in an artifact the student keeps, printable where it makes sense: a design spec, a race report, a film plan, a bike-park blueprint.

## 2. The unit shape

| Part | What it is |
|---|---|
| Opening | The role, the stakes, a short brief from a fictional character, original art. |
| Board (hub) | The project's home: identity, progress, badges, a career spotlight, the references, the tutor panel. |
| Missions or lessons | One per curriculum topic. Each topic page opens its own mission (a route like `#crest`), and progress carries between them. |
| Final certification | 10–14 new questions across every topic, in rounds with new numbers. Pass at about 80% right without the solution shown (for example 10 of 12). |
| Extension | The artifact, built from the student's own saved work. They never redo calculations. |
| Report | Accuracy by topic, slips by misconception group, written work, and buttons to revisit. |

## 3. Inside a mission

In order:

1. **Hook and objectives.** The scenario and its question ("Where's the top of the roller?"), plus the learning objectives in plain words.
2. **Math Workbench.** For each key idea, a simple view (definition, plain words, formula, symbols, example, context) and an advanced view (worked calculation, steps, properties, common mistakes).
3. **Predict first.** Before a reveal, the student commits to a prediction ("Will the line cross the roller?"). Predictions aren't marked.
4. **Worked example.** The spec's example, step by step, ending with what it means in context.
5. **Interactive.** Something to manipulate: sliders, taps, typed values, dragging as an extra (never required). Every number on screen comes from the model, and the drawing never decides a result.
6. **Guided questions.** Mixed types, rising in difficulty.
7. **Knowledge check.** 3–5 questions on the mission's objectives.
8. **Independent practice.** A generated set with new numbers (a "New … sheet" button), counted as new questions.
9. **Completion.** A badge when every question in the mission (including the practice) is answered.

## 4. Questions

- **Types:**
  - multiple choice, and tick-all-that-apply
  - one number, or several numbers
  - typed algebra: expressions, equations, inequalities, intervals, monomials, scientific notation, factored form
  - graphing: plot points, draw a line, build a curve that's graded on its features
  - written answers: saved for the tutor, not marked, with a sample to compare against
- **Every question has:**
  - an id (its "kind", lowercase) and the ideas it practises, mapped to curriculum skills
  - a level: beginner, intermediate or advanced (shown as Trailhead, Singletrack or Black Diamond in Pump Track Architect)
  - three progressive hints, each giving a little more
  - a worked solution, offered only after two tries or all the hints (tutors can allow it any time)
  - anticipated wrong answers ("traps"), each with a misconception code and feedback naming the mistake
- **Feedback teaches.**
  - A wrong answer says what went wrong and why, never just "try again".
  - A right answer says why it's right.
  - Unreadable input is explained and not counted as an attempt.
  - Decimal and exact forms are both accepted where both make sense.
- **Answers are computed.** No answer is typed into the code: it comes from the model through the kit's engines. Tests recompute every number in the spec, every practice set and every certification round, and check that no trap equals an answer.
- **No AI grading, no mastery claims.** Show practice, first tries, hints and slips.

## 5. Accessibility and layout

- **Keyboard:** everything works by keyboard (graphs too: arrow keys and Enter).
- **Labels and focus:** every control is labelled, and focus is visible.
- **Colour:** never the only signal; use shape, dash, ✓ or ±, and words.
- **Feedback:** announced (`aria-live`).
- **Charts:** have screen-reader descriptions and an alternative table.
- **Reduced motion:** respected; there's no autoplay, and animations jump to the end.
- **Phone width:** works at 390 px with no sideways scroll; touch targets ≥ 44 px.

## 6. Honesty in every lesson

Each lab states, where students see it:
- which numbers are fictional
- what the model simplifies
- that it isn't professional advice (riding, setup, construction or training)
- that real organizations are named as context, not affiliation

check-site enforces each lab's disclaimers, so they can't quietly disappear.

## 7. Progress, XP and tutors

- **Tracking:** answers go to the student's account (when signed in) as `<gameId>:<kind>`, mapped to curriculum skills. Generated numbers get a question key so they count as new questions.
- **Rewards:** passing the certification earns lab XP through the existing rewards system, and the final counts as an assessment. There's no second XP system and no unlimited XP from repeats.
- **Tutor mode:** turns prediction steps and hints on or off, allows solutions any time, jumps to any activity, and lists written work and incorrect responses to revisit.
