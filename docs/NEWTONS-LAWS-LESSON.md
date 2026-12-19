# Newton's Laws of Motion lesson (Mathlete MTB)

Built from `lesson-specifications/approved/physics/NewtonPhysicsLesson.md`, phases 1–5 plus most of phase 6.
It lives at `learning-lab/newtons-laws/` and is the lesson for **Classes →
Physics → Trail Physics → Unit 3 → Module 7**. It's public (no account
needed); a signed-in student's answers are saved to their account.

The module's status in `content/classes/physics.mjs` is `review`, so the
module page says "Lesson in review". To publish it, set
`status: 'published'` on `newtons-laws` and run `node scripts/build-classes.mjs`.

It runs in the shared [lesson kit](LESSON-KIT.md) (`learning-lab/lesson-kit/`),
which draws the sections and keeps progress. This folder holds the
content, the physics and the interactives. Only `index.html` and `main.js`
touch the site. Styles are scoped under `.lsn`.

## What's in it

| Section | What students do |
|---|---|
| Overview | The opening questions, the 7 sections with time and progress, the level picker, the 14 objectives, the mastery criteria. |
| 1. What are forces? | Force and its unit, the force types on a bike, mass vs. weight (W = mg), net force, balanced vs. unbalanced. **Identify the forces:** tick forces and give directions, and the free-body diagram draws itself. |
| 2. First law | Inertia, the five MTB cases, "why does the bike slow down when I stop pedalling?". **Inertia experiment:** predict, then race a 60 kg and a 100 kg rider under the same push. **Rock garden (video):** racers ride head-on through a Fort William rock garden; students watch a helmet, then a front wheel, at normal, half or quarter speed, predict which moves more, and unlock the first-law explanation (plus sprung vs. unsprung mass at Engineer level). |
| 3. Second law | F_net = ma, the three relationships, worked corner-exit and braking examples, climbing. **What makes you accelerate?** Mass and force sliders, a live graph, experiments A, B and C. |
| 4. Third law | Action-reaction pairs on different objects, five MTB cases, the "do they cancel?" misconception. **Who pushes who?** An animated tire with the pair, pedalling or landing. |
| 5. Free-body diagrams | The force table, internal vs. external forces, flat and climb diagrams, mg sin θ and mg cos θ. **Diagram builder:** flat, climb, braking and downhill, each followed by "which way is the net force?". |
| 6. MTB Force Lab | Flat, uphill and braking presets; mass 45–120 kg, traction 0–350 N, braking 0–300 N, resistance 0–120 N, angle −10° to +15°. An animated rider (leans with acceleration), live outputs and working, a to-scale free-body diagram, a speed-time trace, the tire-ground pair with an on-tire / on-ground toggle, graph A (a vs. F) and graph B (a vs. m, click to set the mass), saved experiments, and the three experiments from PRD 9.5. |
| 7. Check and final challenge | The PRD's 8 questions (Q8 takes written working); retakes are new rounds. **Can you accelerate uphill?** Build the diagram, calculate Fg∥, F_net and a, verify against the Force Lab model, then claim–evidence–reasoning. The mastery panel shows the 4 criteria and what to review. |

**Levels (PRD 11).** Explore, Apply and Engineer all show the same lesson.
Each section has "In plain words" (Explore) and "Go deeper" (Engineer)
panels; the chosen level decides which start open.

**Mastery (PRD 13).** All four criteria must be met:
1. At least 7 of 8 right first try in one round of the knowledge check.
2. The final challenge's diagram and calculation, both done without the
   solution shown.
3. An action-reaction pair identified correctly.
4. A free-body diagram with its net-force direction right.

## The physics

`logic/physics.js`, SI units throughout:
- W = mg
- F_net = F_traction − F_braking − F_resistance − mg sin θ
- a = F_net ÷ m (never divides by zero)
- N = mg cos θ

The ride advances in fixed 1/60 s steps, so it's deterministic. A stopped
rider stays put rather than rolling backward, and speed is capped at
25 m/s. Each ride starts at 18 km/h.

## Saving progress

- **On the student's device** (localStorage `mathlete-newtons-laws:v1`):
  sections, every answer with its attempts and hints, written working,
  saved experiments, the level and time spent.
- **Signed in:** each answer is also recorded as `newtons-laws:<id>`, with
  36 kinds. The question kinds are registered by `supabase/curriculum.sql`
  under the `forces-motion` skill and linked to Module 7's skills.
  Knowledge-check rounds and free-body scenarios send a question key, so a
  retake counts as a new first try. Finishing every section closes the
  session with the mastery result.

## Setup

Re-run `supabase/curriculum.sql`, then `supabase/catalog.sql`, in the
Supabase SQL Editor. Until then the lesson works, but signed-in answers
aren't saved.

## The rock-garden video (added 2026-12-10)

- **Clip:** `learning-lab/newtons-laws/assets/rock-garden.mp4` is the first 14.15 s of the owner's
  `assets/videos/FortWilliam_RockG_ASMR_sq1.mov`, made with `avconvert -p Preset960x540 --duration 14.15`.
  It is 540 × 960 portrait, 11.5 MB, with sound.
- **Source file:** the 68 MB original must never be committed.
- **Poster:** `rock-garden-poster.jpg` is its first frame.
- **Data and component:** the data is `ROCK_GARDEN` in `logic/lesson.js`, and the component is `rockGarden` in `components/activities.js`.
- **Behaviour:** it's ungraded and not saved, so there are no new question kinds and no SQL. It starts muted at half speed and only plays when the student presses Play.
- **Why Section 2:** the head-on shots show the wheels following every rock while the riders' heads stay steady, which is inertia.
  The curriculum's other natural home is Unit 10 (Springs; Damping and Resonance), but nothing is built there yet, so reuse the clip there later.
  Pumping isn't clearly visible in the head-on shots, so the clip isn't used for it.
- **Sources (accessed 2026-12-10):**
  - Canyon's MTB riding-position guide, for "let the bike move beneath a steady upper body" in rock gardens:
    https://www.canyon.com/en-us/blog-content/mountain-bike-news/mtb-riding-position/b08012025.html
  - bike-components' suspension explainer, for sprung and unsprung mass:
    https://www.bike-components.de/blog/en/2022/05/how-does-suspension-on-a-mountain-bike-work-springs-and-shocks-explained
  - iXS Downhill Cup's Fort William preview, for the race as context:
    https://www.ixsdownhillcup.com/en/preview-fort-william
- **Rights, still open:** the racers are identifiable, and brands are visible (iXS, Commencal, Fox, team kits).

## The photos (2026-12-16)

The owner chose five photos and a unit cover from the Newton's Laws photo pack ("add your picks to both labs and use those covers").

| Where | Photo | Credit |
|---|---|---|
| Section 1, forces | a racer in a rutted corner | Sumpu, CC BY-SA 4.0 |
| Section 2, first law | a racer dropping off roots | Hugo LUC, CC BY-SA 4.0 |
| Section 3, second law | leaving the start hut | Wikichops, CC BY-SA 4.0 |
| Section 4, third law | tires throwing dirt | Hugo LUC, CC BY-SA 4.0 |
| Section 5, free-body diagrams | a steep slope from above | Hugo LUC, CC BY-SA 4.0 |
| Unit 3 card on the Physics page | a no-hander at Crankworx Rotorua, New Zealand (replaced the Mégavalanche mass start, 2026-12-16) | XPinger (Chris Sutton), CC BY-SA 2.0, cropped; the rider's helmet carries a sponsor's graphic: the licence covers the photo, not the trademark |

- **Code and files:** `components/photos.js`, placed with `{ t: 'visual', id: 'photo-…' }` blocks in `logic/lesson.js`; `assets/photos/Physics/newtons-laws/` (web-sized, no metadata).
- **Credits** are under each caption, because this lesson has no references list, and on the unit card for the cover.
- Sponsor logos show on the racers and the start hut. The licences don't clear those trademarks: the photos are captioned as real races, never as anything of the lab's.

## Tests

- `node scripts/test-newtons-laws.mjs` runs 97 checks (5 for the rock-garden video): the PRD's worked
  examples, the model, the ride, every answer, traps, free-body grading,
  progress, retakes and mastery.
- `node scripts/check-site.mjs` covers scoping, independence, that the kinds
  match curriculum.sql, and the Module 7 link.

## Not built (yet)

- **Tutor review screen and assigning the lesson:** these come with classes
  and assignments. Tutors already see the answers, including working and
  explanations, in a student's attempt history.
- **Saved experiments across devices:** they're kept in one browser.
- **Drag-and-drop vectors:** the PRD calls this a later enhancement; v1 uses
  tick-and-choose arrows.

## Naming (2026-12-18)

Plain curriculum names (owner rule): the lesson keeps its name, Newton’s Laws of Motion; ids (including the `force-lab` section id) are unchanged.

- Section 6: "The MTB Force Lab" → **Force Simulator** (also in the page description and the final challenge's check button).
- "Next up: Berm Lab" → "Next up: the Banked Turns Lab".
