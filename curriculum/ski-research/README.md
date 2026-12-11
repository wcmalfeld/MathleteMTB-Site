# Ski research (Mathlete Ski)

The research folder for skiing (sport id `ski`, `content/sports.mjs`). `research-mathlete-lesson` reads it when researching a Mathlete Ski lesson.

| File | What it is |
|---|---|
| `<slug>.md` | Research briefs, one per unit, written by `research-mathlete-lesson` from `../../lesson-specifications/templates/research-brief-template.md`. Status is `proposed`, then `approved` (Gate A) or `rejected`. Ski slugs start with the sport: `ski-<course>-u<n>-<unit-slug>`, e.g. `ski-algebra-1-u3-linear-relationships`. |
| `used-concepts.md` | Scenarios existing Ski labs already use, and the Ski Lab tools already planned. Check it before proposing one; add a row when a lab ships. |
| `sources.md` | **Generated:** every source the live Ski course labs cite (`node scripts/build-knowledge-base.mjs`) |

The source rules for every sport are in `../source-guidelines.md`. The honesty rules come from `../mathlete-philosophy.md` → Honesty about the real world.

**Which courses Ski offers:** only those listed in `content/sports.mjs` (`courses`): Algebra 1, Algebra 2, Geometry, Precalculus and, since 2026-12-10, Physics (the same 12 units and skill ids as MTB's; plan in `../../product-specs/skiPhysicsCourse.md`, park and freeride first). Every unit is laid out at `ski/classes/`. Each topic's Ski connection is in `content/classes/sport-hooks.mjs`: a classroom scenario only, never a sourced fact. Where the shared wording is about the bike, Ski's own unit, topic and skill wording is in `content/classes/sport-text.mjs`. A lab's real-world facts come from its research brief. Physics slugs: `ski-physics-u<n>-<unit-slug>`.

**Coverage:** a unit counts as covered for Ski only when a *Ski* activity teaches it (`sport: 'ski'` in `content/classes/activities.mjs`). The course map lists coverage per sport. Mountain biking labs for the same unit are context for a Ski brief, not a reason to stop.

## Areas of skiing

The variety rule (research brief §3) needs candidates from at least four of these:

1. snow and mountain science (snowpack, snowfall, temperature and weather data)
2. ski and equipment design (skis, sidecut, boots, bindings, wax)
3. mountain operations (lifts, grooming, snowmaking, trail ratings and maps)
4. racing and events (alpine, freestyle and Nordic competition, timing and scoring)
5. technique and coaching data (turns, speed, edge angles, training data)
6. terrain parks and freestyle (jumps, features, landings)
7. navigation and the outdoors (maps, slope angle, backcountry planning as context only)
8. the industry and careers (resort economics, patrol, instruction, manufacturing)

## Ski sources by tier (examples)

- **Tier A:** FIS rules and course specifications; national governing bodies (for example U.S. Ski & Snowboard); national weather and snow agencies (for example NOAA and USDA NRCS SNOTEL data); public land agencies' ski-area plans and permits; avalanche centers' published scales and education material; standards bodies (ISO standards for bindings and equipment, cited, not interpreted); peer-reviewed research.
- **Tier B:** manufacturers' published technical documents (a figure is that product's, never a general rule); industry associations' published reports (for example the National Ski Areas Association); resorts' own published operational facts (lift lengths, trail counts) as one resort's figures; established ski trade press; official job listings (patrol, instruction, lift operations).

## Limits specific to Ski

These come on top of `../source-guidelines.md` → Things never to do:

- **No terrain or conditions decisions.** Never present a model as a way to judge whether a slope, snowpack or weather is safe. Avalanche and backcountry material is context only, and any lesson touching it points students to qualified avalanche education.
- **No equipment settings.** Never give binding release settings (DIN), boot fit, wax or tuning advice. Where a lesson's numbers look like settings, it says they aren't recommendations, and that bindings are set by a qualified technician.
- **No speed or technique advice.** Speeds and forces are modeled, not targets.
- **Real resorts are context.** A real resort's published figures are that resort's; a lesson's resort is fictional and labelled so.
