---
slug: ski-physics-u5-momentum-and-collisions
sport: ski
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-11
approval_note: "approve soft landings" (owner, 2026-12-11)
---

# Research brief: Mathlete Ski, Physics Unit 5, Momentum, Impulse, and Collisions

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/ski-research/README.md` (areas, source examples and limits). Written 2026-12-10 as the pilot of the Ski Physics course (`product-specs/skiPhysicsCourse.md`: park and freeride first, owner's request of 2026-12-10).

## 1. Scope

- **Course and unit:** Physics, Unit 5: Momentum, Impulse, and Collisions (`curriculum/course-map/physics.md`). The unit's question for Ski is "Why are some landings so much harder than others, and how does safety engineering soften them?"
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Momentum and Impulse (`phys1.momentum-and-collisions`) | momentum (with its direction); impulse, J = FΔt = Δp; momentum-vs-energy |
| Impact Time and Force (`phys1.impulse-and-force`) | interaction-time; average-force from Δp and Δt; force-time-graphs (impulse as area); landing-slope (why landing on a downslope is softer than landing to flat) |
| Conservation of Momentum (`phys1.conservation-of-momentum`) | conservation; collision-types (elastic and inelastic, KE lost); two-d (components) |
| Center of Mass (`phys1.center-of-mass`) | find-com (two-part system); com-motion; com-in-air (moving your body in the air can't change the path of the center of mass) |

- **Already covered in this sport by:** nothing yet. Ski joined the Physics course on 2026-12-10. MTB has no Unit 5 lab either (the course map shows "—").

## 2. Scenarios to avoid

- **Ski used concepts** (`ski-research/used-concepts.md`): Carve Lab (sidecut, carved-turn forces) and Lift Line (chairlift profile and capacity). Neither is close to this unit. The planned Ski Lab tool **"Kicker Air Time"** (Slope Physics) is close to the flight part of a jump. This brief uses the flight only to find the landing velocity, and centres on the impact. The owner may still want the two kept distinct (§11).
- **MTB:** the MTB Physics U2 brief (`mtb-research/physics-u2-kinematics.md`) listed "Soft Landings" (equivalent fall height) as its runner-up and suggested it for MTB's Unit 5. That research is about **snow terrain-park jumps**, so skiing is its native home. If Ski takes it here, MTB's Unit 5 should take a different angle (§11). MTB's three jump labs (Jump Lab, Jump Trajectory Lab, Frame by Frame) are about the *flight*; this one is about the *landing impact*, a different question.

## 3. Candidate applications (at least five)

Candidate 1 comes from the "Not yet used" list (terrain-park feature design).

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 | Repetition risk |
|---|---|---|---|---|---|
| 1 | **Soft Landings:** a park crew's impact analyst compares a tabletop's flat deck, its knuckle and its landing slope. For each, they find the landing velocity, split it into parts along and perpendicular to the snow, and compute the equivalent fall height (EFH) and the impulse and average force. Then they explain why a shaped landing keeps impacts gentle. | 6 terrain parks | all four topics: Δp and J, average force, F–t area, landing slope, COM path in the air (spins don't change it); a gentle low-speed collision on the run-out for conservation | Tier A/B: Petrone et al. (constant-EFH jump, built and measured); Löfquist & Björklund 2020 (measured landing forces) | Not on the Ski list. Close to the planned "Kicker Air Time" tool (flight) and to MTB's runner-up idea |
| 2 | **Slope Collisions:** a ski-patrol analyst reconstructs a low-speed bump between two skiers on a cat track (1D, then 2D by components), finds the kinetic energy lost, and uses a crash-test study to explain why speed matters | 3 mountain operations | conservation, collision types, 2D, momentum vs KE, impulse | Tier A: Muser et al. 2009 (crash-test dummies, 30 and 50 km/h) | Not used; tone risk (injury) |
| 3 | **Race Nets:** the energy a racing safety net must absorb, its stopping distance and the average force on a racer | 4 racing | impulse, average force, interaction time, KE | Weak: the FIS safety-material PDF couldn't be read; the university test paper returned 403 | Not used |
| 4 | **Airbag Landings:** a freestyle training airbag spreads the stop over more time | 6 terrain parks / 8 industry | interaction time, average force, F–t graphs | Tier A abstract (2018 simulation of over-jumping airbags, *J Sci Med Sport*); facility claims only (Tier B) | Not used; overlaps #1 |
| 5 | **Helmet Drop Tests:** impulse and peak acceleration in a helmet test | 2 equipment | impulse, average force, F–t graphs | Standards are paywalled (EN 1077, ASTM F2040), and it borders on "equipment ratings" advice | Not used; limits risk |

**Scores**

| # | Math is necessary | Real grounding | Low repetition | Engaging | Feasible | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 5 | 4 | 5 | 5 | **24** |
| 2 | 4 | 4 | 5 | 3 | 4 | **20** |
| 3 | 4 | 2 | 5 | 4 | 4 | 19 |
| 4 | 4 | 3 | 4 | 5 | 3 | 19 |
| 5 | 4 | 2 | 4 | 3 | 4 | 17 |

**Pass 2:** candidates 1 and 2.

Why the others were set aside:
- **#3:** neither the FIS document nor the test paper could be read, so no number could be confirmed.
- **#4:** grounded only in a simulation abstract and facility claims, and it's the same physics as #1 with less to measure. It could be a short real-world panel inside #1.
- **#5:** standards are paywalled, and helmet ratings are equipment advice the Ski limits rule out.

## 4. Recommended application

**Soft Landings.** The student joins the park crew of a fictional resort's terrain park as its impact analyst. The central question is the unit's own: *why is landing on a jump's sloped landing so much softer than overshooting it onto the flat below, when the takeoff speed is only a little higher?*

- **Momentum and Impulse:** the student finds the skier's momentum vector at landing and splits it into a part along the slope and a part into it.
- **Impact Time and Force:** only the part into the snow has to be stopped. From it they get the equivalent fall height (F2, F3), the impulse, the average force over a modelled impact time, and the area under a force–time graph. They compare landings on the deck, on the slope and on the flat beyond it.
- **Conservation of Momentum:** a low-speed bump between a skier and a crew member's sled on the flat run-out. Conservation in 1D, then 2D, and the kinetic energy lost.
- **Center of Mass:** a skier spinning off the kicker. The center of mass of the skier and skis follows one parabola however they twist (F11–F14 give real landing context).

It's the strongest option because real, readable, peer-reviewed engineering stands behind it (F1–F10). The physics is exactly the `landing-slope` skill. And it gives students a professional reason to care: park designers really work this way.

## 5. Verified facts

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | Equivalent fall height is "the kinetic energy associated with the landing velocity component perpendicular to the landing surface divided by mg" | Petrone N., Cognolato M., McNeil J.A., Hubbard M., *Designing, Building, Measuring and Testing a Constant Equivalent Fall Height Terrain Park Jump*, arXiv:1611.04448 (2016), https://arxiv.org/abs/1611.04448 (read at https://ar5iv.labs.arxiv.org/html/1611.04448) | B (preprint; journal version in §11) | Sec. I, Introduction | 2026-12-10 | definition |
| F2 | EFH is "the distance h the jumper would need to fall vertically onto a horizontal surface to experience the same impulse" | same source as F1 | B | Sec. III | 2026-12-10 | definition |
| F3 | h = Δv⊥² / (2g), with g the acceleration of gravity | same source as F1 | B | Sec. III | 2026-12-10 | the formula the lab uses |
| F4 | The team designed "a medium-sized constant EFH jump of about 14 m (horizontal) length, with a takeoff angle of 10∘ and a constant EFH of 0.5 m" | same source as F1 | B | Sec. II.A | 2026-12-10 | one research jump |
| F5 | The site had "an approximately constant parent slope of 17∘"; a 30° landing angle was "assumed to be the practical limit for the snowcat" | same source as F1 | B | Sec. II.A | 2026-12-10 | this site and this build |
| F6 | The jump "was sited on the Antelao pitch at the San Vito ski resort in San Vito di Cadore, Italy", built from about 100 m³ of snow | same source as F1 | B | Sec. II.B | 2026-12-10 | context only |
| F7 | Measured EFH over 15 runs ranged from 0.33 m to 0.65 m, for landing distances from 1.4 m to 12.6 m | same source as F1 | B | Table I, Sec. IV | 2026-12-10 | this jump's tests |
| F8 | "The average magnitude of the deviation of the experimental from the theoretically predicted EFH values is 0.17 m." | same source as F1 | B | Sec. IV | 2026-12-10 | |
| F9 | The paper cites Minetti et al.: "the maximum normal component that a rider's legs can absorb is only 1.5 m" | same source as F1 | B | Sec. I | 2026-12-10 | a cited figure; the original Minetti paper wasn't read |
| F10 | "Values of EFH between 3-10 m have been found" in cases "in which severe SCI injuries have resulted" | same source as F1 | B | Sec. V | 2026-12-10 | context for why EFH matters; use gently (§10) |
| F11 | Measured landing force on a big-air jump: "1446 ± 367 N (2.04 ± 0.46 times body mass) for the 180 jump"; summary: "roughly twice the slopestyle skier's body mass" | Löfquist I., Björklund G., "What Magnitude of Force is a Slopestyle Skier Exposed to When Landing a Big Air Jump?", *Int J Exerc Sci* 13(1):1563–1573 (2020), https://pmc.ncbi.nlm.nih.gov/articles/PMC7745909 | A | Abstract | 2026-12-10 | ten male freeskiers; one jump |
| F12 | Forces were measured with pressure insoles; the ten skiers' body mass was 72.5 ± 8.6 kg | same source as F11 | A | Abstract; Methods (Kinetics) | 2026-12-10 | |
| F13 | The big-air jump was a tabletop with "a distance of 14 m from the kicker to the knuckle" | same source as F11 | A | Methods (Big air jump) | 2026-12-10 | |
| F14 | Air time: the athletes "had just below 2 seconds in the present study" | same source as F11 | A | Discussion | 2026-12-10 | |
| F15 | Switch 180: "1409 ± 257 N (1.99 ± 0.28 times body mass)"; no significant difference from the 180 (p = 0.582) | same source as F11 | A | Abstract; Results | 2026-12-10 | |
| F16 | Levy D., Hubbard M., McNeil J.A., Swedberg A., "A design rationale for safer terrain park jumps that limit equivalent fall height", *Sports Engineering* 18(4):227–239 (2015) | cited as ref. 11 in the source of F11 (https://pmc.ncbi.nlm.nih.gov/articles/PMC7745909) | A (citation) | References | 2026-12-10 | the citation only; the article itself wasn't read (paywall redirect) |
| F17 (runner-up) | Crash-test dummies were used in a 90° skier-to-skier collision; "The experiments were performed at 30 and 50 km/h." | Muser M.H., Schmitt K.-U., Lanz C., Walz F.H., "Experimentelle Bestimmung biomechanischer Belastungen bei Skifahrer-Kollisionen" (Experimental Analysis of Biomechanical Loading of Skiing Collisions), *Sportmedizin* 60(10) (2009), https://www.germanjournalsportsmedicine.com/archive/archive-2009/heft-10/experimentelle-bestimmung-biomechanischer-belastungen-bei-skifahrer-kollisionen/ | A | Summary; Methods | 2026-12-10 | three tests only, per the authors |
| F18 (runner-up) | "a collision at 30 km/h can result in a significant head injury risk even if a helmet is worn" | same source as F17 | A | Summary | 2026-12-10 | small sample; one configuration |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The skier is a point mass at their center of mass; landing severity depends only on the velocity component perpendicular to the snow | body flexion, skis, snow give | The research defines EFH exactly this way | F1–F3 |
| A2 | No air drag in flight; g = 9.8 m/s² | real flight | Course rule; the jumps are short | blueprint §3 |
| A3 | Snow friction along the landing is ignored for EFH | the small along-slope loss | The paper found friction (μ ≈ 0.06) caused only about a 12% overestimate | F1 source, Sec. IV (read, but not in the F table: see §11) |
| A4 | The impact force is replaced by its average over a modelled impact time Δt, labelled simplified | a real force–time curve | Lets students use J = FΔt; the force–time graph mission shows the real-curve idea as an area | F11 for scale |
| A5 | The fictional park's tabletop is two straight lines (a flat deck, then a straight landing slope) | real shaped profiles | The paper contrasts its design with exactly this standard tabletop | F1 source, Sec. I |
| A6 | Collisions on the run-out are at walking or sledding speeds, between a skier and a sled, never skier-to-skier at speed | crash physics | Keeps the tone safe; real collision research (F17–F18) is context only | F17, F18 |

**Proposed classroom numbers** (nice values that keep the research's proportions; the author recomputes every one in A10):

| Quantity | Value | Basis |
|---|---|---|
| skier mass | 70 kg, plus 5 kg of skis and boots | near F12's mean body mass |
| takeoff | 20°, at 8–12 m/s | a steeper lip than F4's 10°, so the slider shows all three zones |
| tabletop | a 6 m flat deck, then a 30° landing slope dropping 4 m, then flat | slope as F5's practical limit |
| design EFH | 0.5 m | F4 |
| impact time | 0.25 s (labelled simplified) | not from a verified source: see §11 |

Checked while writing (Node, no drag, point mass): 8 m/s lands on the deck at x ≈ 4.2 m (EFH ≈ 0.38 m); 9 m/s on the deck (≈ 0.48 m); 10 m/s on the slope at x ≈ 11.6 m (≈ 0.40 m); 11 m/s overshoots onto the flat at x ≈ 14.1 m (≈ 4.7 m), rising to ≈ 5.0 m at 13 m/s. A small change in speed past the slope multiplies the impact, which is the lesson's central idea, and puts the overshoot EFH in the range F10 links to injuries. The author recomputes these in A10.

## 7. Fictional elements

- **The resort and park:** "Cinder Peak Terrain Park" at a fictional resort, labelled: "Cinder Peak and its park are made up for this lesson. The numbers are classroom numbers based on published terrain-park research, not measurements of a real jump."
- **The crew lead:** a park crew lead with a neutral name (they/them).
- **The jump profiles, run data and force–time traces:** generated from the model, labelled simulated.

## 8. Careers

None verified yet. The two candidates (terrain-park crew and park manager; bioengineers who study impacts) are in §11.

## 9. Events and industry examples

- The constant-EFH research jump at San Vito di Cadore, Italy (F4–F8), as an example of engineers designing a softer landing. Named as context, never as affiliation.
- Big-air and slopestyle as disciplines whose landing forces researchers have measured (F11–F15).

## 10. Required disclaimers

- **On every mission and the artifact:** "This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Never test a landing, a speed or a trick because of a calculation here."
- **Where impact numbers appear:** "Equivalent fall height compares how hard landings are. The research values here describe specific jumps in specific studies; they aren't a measure of what's safe for you."
- **Fiction label:** see §7.
- Sensitive topic: F10 (spinal injuries) is context for why engineers care. The lesson mentions it once, calmly, without graphic detail.

## 11. Open questions for the owner

1. **Pick the concept (Gate A):** Soft Landings (recommended) or Slope Collisions.
2. **Kicker Air Time:** this lab computes flight only as a step to the landing. Keep the planned Ski Lab tool "Kicker Air Time" separate, or let this lab stand in for it?
3. **MTB's Unit 5:** if Ski takes EFH, MTB's Unit 5 needs another angle (for example, crash physics with pads and helmets kept to impulse only). Is that OK?
4. **Not verified:**
   - **Journal version of F1–F10:** search results show *Sports Engineering* (2017), DOI 10.1007/s12283-017-0253-y. The page wasn't opened, so the brief cites the arXiv preprint.
   - **The friction figure behind A3** (μ ≈ 0.06, about 12% over-estimate): read in the paper's Sec. IV, but taken from the fetch summary, not quoted. Re-check before the spec uses it.
   - **The Swiss Council for Accident Prevention (bfu) recommending EFH below 1.5 m** for basic jumps: seen only in a search snippet of an engrXiv preprint (Moore et al.), not read.
   - **An impact time of 0.20–0.30 s:** it appeared only in an unreliable fetch summary, so the classroom 0.25 s is labelled simplified.
   - **Levy et al. 2015, the article itself:** paywalled; only its citation (F16) is recorded.
   - **The FIS safety-material list (A- and B-nets):** the PDF couldn't be decoded.
   - **The Padova safety-net test paper:** returned 403.
   - **Careers:** a terrain-park crew listing (Aspen Skiing Company, SmartRecruiters) and a Vail Resorts lead-crew listing were seen only as search snippets. The O*NET Bioengineers and Biomedical Engineers profile (17-2031.00) wasn't opened. Both need a full read before §8.
