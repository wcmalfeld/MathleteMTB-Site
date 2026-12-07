# Fresh start

Every lab has a **Fresh start** button. It asks first. If the student agrees, it clears everything the lab saved in this browser and opens the lab again at its start page. That covers every answer, the hints and solutions they've seen, the answer summaries and feedback, written work, experiments, settings and the final challenge. (Owner request, 2026-12-07.)

## Where it is

| Labs | Where | How |
|---|---|---|
| The 24 mission-shell labs (Algebra 1, Algebra 2, Geometry) | Top bar on every page, between the progress meter and Exit. It is also at the foot of the Report, where "Start the lab over" used to be. | `lesson-kit/missions.js` |
| Kit lessons (Intro to Physics, Newton's Laws) | Top bar, where "Start over" was | `lesson-kit/lesson.js` |
| Berm Lab, Carve Lab, Jump Trajectory Lab | Top bar, where "Start over" or "Restart" was | each lab's own shell |
| Jump Lab, Gear Ratio Lab, Strava Showdown, Trail Builder (older single-page labs) | Header | `js/fresh-start.js`, using a `data-fresh-start` button that names its saved keys |

**Look:** the button is meant to stand out. The first quiet grey version was hard to find, so it now has a ↺ icon, a 40px height, an outline in the lab's accent colour (orange for MTB, ice blue for Ski) and a light tint of that colour. It fills with the accent colour on hover or keyboard focus. The CSS cache versions were bumped (lesson-kit.css v3, missions.css v7, and Berm, Carve and Jump Trajectory's own stylesheets) so browsers pick up the new look.

All of them ask the same question, built by `lesson-kit/fresh-start.js` (`confirmFreshStart`). The older pages use the same wording through `js/fresh-start.js`.

## What it does and doesn't clear

- **Cleared:** the lab's saved progress in this browser. For kit labs that is `progress.reset()` on the `mathlete-<id>:v1:guest` record. For the older pages it is only the keys listed on the button, followed by a reload. Nothing else in the browser is touched.
- **Kept:** answers already sent to a signed-in student's account, which tutors' reports and rewards (XP, badges) rely on. On a fresh start, the lab's `main.js` (`onReset`) ends the current account session as not completed. The server never un-completes a finished session and keeps its metrics. The next answers then start a new session.
- **Dream Line Goes Pro** reads the Unit 1 park from the Dream Line Project. A fresh start of the Dream Line Project therefore resets the park that Unit 2 shows.

## Checks

- `scripts/check-site.mjs` has 5 "Fresh start" rules:
  - every lab page offers it
  - every shell asks first, resets and calls `onReset`, and none of the old wording is left
  - the mission shell's top bar includes it
  - every `main.js` ends its session on a fresh start
  - `js/fresh-start.js` only removes the keys it is given
- Browser run-through (scratchpad `e2e/fresh-start.mjs`, 46 checks), run twice:
  - In Uplift: two hints and a wrong answer, then Cancel (nothing changes) and Fresh start (the question is blank, the board says "Not started", the old session is ended, the next answers get a new session).
  - On every one of the 34 lab pages: seeded answers and hints are kept on Cancel and cleared on Fresh start.
  - At 390 px the button fits with no sideways scroll.
