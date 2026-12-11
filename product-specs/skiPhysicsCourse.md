---
title: Mathlete Ski Physics: course plan
status: proposed (owner to approve)
written: 2026-12-10
owner_request: "begin researching and implementing for mathlete Ski's physics course. Go deep into the park and freeride ski realm first and branch out from there. I want it to be like the physics course we have for the MTB side but unique to the world of skiing." (2026-12-10)
builds_on: product-specs/physicsCourseBlueprint.md (approved 2026-12-08), product-specs/multiSportPlatform.md (approved 2026-11-29)
---

# Mathlete Ski Physics: course plan

Mathlete Ski gets the same Physics course as Mathlete MTB: the same 12 units, 55 topics and 216 skill ids, so a student's progress counts on either side. What's Ski's own is every scenario, every lab and the wording students read. This plan says what's already done, what each unit's signature lab could be, and in what order to research and build them, starting in the terrain park and the freeride world.

## 1. Already done (2026-12-10, uncommitted)

| Piece | Where |
|---|---|
| Ski offers Physics (`phys1`) | `content/sports.mjs` |
| Ski course copy: card, description, intro and a line drawing (the course has no photo cover yet) | `content/classes/physics.mjs` `sports.ski` (MTB's copy moved, unchanged, into `sports.mtb`; the top-level copy is now neutral) |
| Ski hooks for all 55 topics: classroom scenarios only, no facts or advice | `content/classes/sport-hooks.mjs` |
| **New:** a sport's own wording for shared units, topics and skills. Ski's Physics has 12 unit questions, 23 topic titles or descriptions, and 24 skills reworded away from the bike ("Gears and Drivetrains" becomes "Gearboxes and Lift Drives"). The ids are unchanged. | `content/classes/sport-text.mjs`, merged in `model.mjs`, applied only on Ski pages by `build-classes.mjs` (`localize`) |
| 56 new pages: Ski Physics at `ski/classes/physics/`; the Ski Courses page reads "Math and Physics Curriculum" | generated |
| Physics labs' back links accept `ski/classes/…` (Intro to Physics, Newton's Laws, Berm Lab) | their `main.js` |
| Tests: `test-sports` 57/57 (new checks: Ski wording, no bike words left on Ski Physics), check-site 685/685, all offline suites | |

MTB pages and `supabase/curriculum.sql` are byte-identical. `supabase/catalog.sql` changed by one line (the course's neutral description): **re-run `catalog.sql`**.

Until a unit has a Ski lab, its Ski pages list the MTB lab under "Also in Mountain Biking", the same rule as the math courses.

## 2. What makes Ski Physics its own

The MTB course was built around the bike (drivetrain, hydraulic brakes, suspension, the e-MTB). Ski's physics lives in different places, and the course leans into them:

- **The terrain park:** jumps, landings, halfpipes and spins are some of the most studied problems in sports engineering. Peer-reviewed work exists on landing impact ("equivalent fall height", EFH), safer landing shapes and the mechanics of twisting somersaults.
- **The freeride world:** cliff drops onto steep landings, deep-snow flotation, and the radio physics of the avalanche beacon every freerider carries.
- **The mountain as a machine:** chairlift drives (motor, gearbox, bullwheel, cable), snowcat hydraulics, snowmaking (compressed air, heat and water). These replace the bike's drivetrain and brakes in Units 7–9 and 11.
- **Snow itself:** friction on snow and why skis glide (Unit 3), heat and meltwater under the base (Unit 9).

### Ski rules on top of the physics rules

The MTB blueprint's §3 rules carry over unchanged: units in answers, g = 9.8, tolerance checking, stated models, labelled numbers, no dangerous experiments, not advice. `curriculum/ski-research/README.md` → Limits adds four more:

- **No terrain or snow-safety decisions.** The beacon lab (Unit 11) teaches radio and magnetic-field physics only. It says plainly that finding someone is a skill learned in avalanche courses, and points students to qualified avalanche education.
- **No equipment settings:** no DIN, wax, tuning or boot advice. Wax and friction are physics, never a recommendation.
- **No speed or technique advice.** A modelled spin rate or takeoff speed is a model output, never a target. Park labs say jumps are built and inspected by trained park crews.
- **Real resorts and parks are context.** Each lab's park or resort is fictional and labelled.

## 3. Signature lab per unit (concepts to research, not yet sourced)

Each idea below is a starting candidate for `research-mathlete-lesson`. The brief still has to meet its rules: at least five candidates from four areas, sourcing, and the owner's Gate A. ★ marks park or freeride units, which are researched first.

| Unit | Working concept | Why it's Ski's own | Leads found while planning |
|---|---|---|---|
| 1 Measuring the Mountain | **Park Survey:** measure a terrain-park feature (lengths, angles, uncertainty) from a survey and photos | Park crews survey and shape features | Park-design papers report measured profiles (below) |
| 2 Kinematics ★ | **Landing Zone:** projectile flight onto a *sloped* landing, from takeoff to knuckle to sweet spot to flat bottom | Ski and snowboard jumps land on a slope by design; MTB's Frame by Frame is video of a bike-park run | Petrone et al. (2017); McNeil & Hubbard landing-surface papers |
| 3 Forces | **Glide:** friction on snow, inclines and drag in a tuck | Skis slide on a thin water film; there's research on snow friction | Snow-friction literature (to research) |
| 4 Energy ★ | **Halfpipe:** height above the deck from speed at the bottom, pumping, energy lost to friction | Halfpipe is a park feature MTB doesn't have | FIS halfpipe specifications (to source) |
| 5 Momentum ★ | **Soft Landings:** equivalent fall height, impulse, and why a landing's slope softens an impact; airbag landings | The research subject *is* the snow-park jump | Petrone, Cognolato, McNeil & Hubbard 2017 (Sports Engineering; arXiv 1611.04448); Levy et al. 2015; McNeil et al. 2012 (ASTM STP) |
| 6 Circular Motion | **Banked Slalom:** carved arcs, banked turns, rollers | Banked slalom and ski-cross courses; Carve Lab already covers sidecut, so focus on banks and rollers | FIS ski-cross rules (to source) |
| 7 Rotation ★ | **Spin Theory:** spin rate from airtime, moment of inertia from body shape, conservation of angular momentum; lift drive for torque and gear ratio | Park spins and aerials; chairlift bullwheel drive | Yeadon (Loughborough) aerial twisting papers (2013 J. Biomech.); *The Conversation* explainer (2022) |
| 8 Fluids ★ | **Float:** pressure, density, and why wide skis float in powder; snowcat hydraulics for Pascal | Deep-snow skiing is a freeride signature | Wu et al. porous-media lift model (APS DFD 2005 abstract, to verify); snow-density data |
| 9 Thermal | **Meltwater:** friction heat at the ski base, heat transfer in clothing, compressed air in snowmaking | Snowmaking and ski-base heating | Snow-friction and snowmaking sources (to research) |
| 10 Oscillations | **Chatter:** ski vibration, damping and resonance; a wave on a lift cable | Ski chatter on hard snow | Ski-vibration research (to research) |
| 11 E&M ★ | **Beacon:** a 457 kHz transmitter's magnetic field, induction and radio waves (physics only); lift motors for power | Every freerider carries one | ETSI EN 300 718 (Tier A standard); ISSW 2018 paper on beacon field lines |
| 12 Engineering | **Capstone: Design a Better Terrain-Park Jump** using EFH, projectile motion and energy | The course's park thread ends in a design | Same papers as Units 2 and 5 |

## 4. Order of work

1. **Unit 5 Soft Landings (pilot).** It has the strongest Tier A sources, and it's park physics that's both safety-relevant and honest: the papers *are* about snow-park jumps. It reuses the physics kit (`quantity.js`, `vec.js`, `kinematics.js`). **Research brief written 2026-12-10:** `curriculum/ski-research/ski-physics-u5-momentum-and-collisions.md`.
2. **Unit 7 Spin Theory.** Park rotation. Its brief is next. Research started 2026-12-10:
   - *The Conversation* (Netto, Curtin University, 9 Feb 2022) was read. It supports qualitative claims: rotation is set before takeoff, and tucking or spreading the limbs changes spin rate through the moment of inertia. It gives no numbers.
   - Loughborough's aerial-skiing page (404) and the Yeadon 2013 repository page (403) wouldn't open. Try the journal (*J. Biomech.*) or a library copy.
   - Chairlift drive: no bullwheel diameter or gear ratio found yet. A Doppelmayr brochure (https://www.doppelmayr.com/uploads/tx_vcs/Sesselbahnen2013_ENG-Doppelmayr_03.pdf) and a resort lift-sale listing are leads.
3. **Unit 2 Landing Zone, Unit 4 Halfpipe, Unit 12 capstone.** These complete the park thread.
4. **Unit 8 Float, Unit 11 Beacon.** The freeride thread.
5. **Units 3, 6, 9, 10, 1.** Snow, carving, the mountain as a machine, measurement.

Each unit goes through the four gates: brief → owner approves the concept → spec → owner approves the spec → `/implement-mathlete-lesson` (owner, manual) → review → sign-off.

## 5. What the owner approves here

1. **The plan:** the unit concepts in §3 as research starting points (the briefs still compare five candidates each), and the order in §4.
2. **The Ski wording layer** (`sport-text.mjs`): Ski pages may use their own unit, topic and skill wording over the shared ids. This is a site decision. It's already built, and it's easy to undo.
3. **Ski Physics without a photo cover:** for now it uses the "jump" line drawing. A park or freeride photo of yours would give it a cover, like MTB's.
4. **SQL:** re-run `supabase/catalog.sql`. `curriculum.sql` didn't change, because the skill ids and the default wording are the same.

## Sources found while planning (leads, by tier; each brief re-checks them)

- **Tier A:** Petrone N., Cognolato M., McNeil J.A., Hubbard M. (2017), "Designing, building, measuring, and testing a constant equivalent fall height terrain park jump", *Sports Engineering*: https://link.springer.com/10.1007/s12283-017-0253-y; preprint: https://arxiv.org/abs/1611.04448
- **Tier A:** Levy D., Hubbard M., McNeil J.A., Swedberg A. (2015), "A design rationale for safer terrain park jumps that limit equivalent fall height", *Sports Engineering*: https://link.springer.com/article/10.1007/s12283-015-0182-6
- **Tier A:** ASTM STP symposium papers on terrain-park jump safety (2009, 2012, 2015): https://store.astm.org/stp47480s.html, https://store.astm.org/stp104335.html, https://store.astm.org/stp158220140047.html
- **Tier A:** Yeadon M.R. (2013), "The limits of aerial twisting techniques in the aerials event of freestyle skiing", *Journal of Biomechanics*: https://repository.lboro.ac.uk/articles/journal_contribution/The_limits_of_aerial_twisting_techniques_in_the_aerials_event_of_freestyle_skiing/9624755; Loughborough's freestyle aerial skiing page: https://lboro.ac.uk/microsites/ssehs/biomechanics/aerial-movement/freestyle-aerial-skiing.html
- **Tier A (standard):** ETSI EN 300 718-1 V2.2.1 (2021), avalanche beacons operating at 457 kHz: https://www.etsi.org/deliver/etsi_en/300700_300799/30071801/02.02.01_60/en_30071801v020201p.pdf
- **Tier A (conference):** ISSW 2018 paper O18.4 on avalanche transceivers: https://arc.lib.montana.edu/snow-science/objects/ISSW2018_O18.4.pdf
- **Lead only (conference abstract, to verify):** Wu Q. et al., "Lift mechanics of downhill skiing and snowboarding", APS DFD 2005: https://meetings-archive.aps.org/dfd/2005/am/11
- **Tier C (orientation only, never a fact source):** *The Conversation* on freestyle tricks (2022), Backcountry Magazine on rocker and planing.
