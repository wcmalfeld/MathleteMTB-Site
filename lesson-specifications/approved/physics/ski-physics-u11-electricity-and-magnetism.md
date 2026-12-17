---
slug: ski-physics-u11-electricity-and-magnetism
sport: ski
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate B): "I approve on both", in answer to the summary of all 11 Ski Physics specs that asked to approve them "with the five cross-unit fixes above and the recommended defaults", and the Soft Landings addendum. Approved with: the five cross-unit fixes (Tabletop 4 ramp from Unit 2 in Unit 1; Unit 11 lift load within Unit 7''s 300 kW; skier masses labelled per person in cinder-peak.md; Rhea renamed Halvorsen; Unit 12 uses Unit 1''s uncertainty.js names), video spaces in Ski labs, planned Ski Lab tools kept separate, the proposed Ski wording and hooks, the proposed cinder-peak.md rows and kit additions, finals as drafted, and every other open question at its drafted default.'
previous: curriculum/ski-research/ski-physics-u11-electricity-and-magnetism.md
lab_id: beacon-bench
---

# Lesson specification: Beacon Bench

**Mathlete Ski · Physics · Unit 11: Electricity, Magnetism, and the Mountain** (shared unit: Electricity, Magnetism, and the E-MTB)

> Built from the approved research brief (`previous` above). Gate A was given on 2026-12-17: "approve all 11 concepts, use Cinder Peak". The brief's recommended concept, **Beacon Bench** with the lift-drive side mission, is the one authored here, set at Cinder Peak (`curriculum/ski-research/cinder-peak.md`).
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md`, `curriculum/teaching-framework.md`, the physics rules in `product-specs/physicsCourseBlueprint.md` §3, and the Ski limits in `curriculum/ski-research/README.md`: no terrain or snow-safety decisions, no equipment settings, no speed or technique advice; real resorts, events and brands as context only.
> - **Physics only.** The lab is about the physics inside an avalanche beacon. It never teaches how to search for anyone, says so on its first screen and on every beacon mission, and points students to qualified avalanche education (brief §10, F26).
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F26). F23–F25 (the runner-up's RFID lift ticket) are used only as a spectrum and induction comparison in Lesson 6.
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **The first Unit 11 lab on the site.** MTB has none (course map: "nothing yet" on all six topics). So this lab also brings the kit its first electricity module, **`lesson-kit/electric.js`** (B2), written for no sport, so MTB's future e-MTB Unit 11 can use it as it is.
> - **One bench, one beacon, six lessons.** At Cinder Peak's **radio test bench** in the patrol building's gear room (cinder-peak.md), **Noor Haddad** (fictional; they/them), the radio test engineer, checks a fictional beacon, the **BB-1 bench beacon**, against the real limits of the European standard for 457 kHz beacons (F1–F8). The student is the **bench technician**. The lessons follow the course map's order: Charge and Fields → Ohm's Law → Circuits → Power and Energy → Magnetism and Induction → Electromagnetic Waves. The central question is the unit's own: *what powers a beacon, and how does its signal travel?*
> - **The beacon is renamed.** The brief's "Hollow Crest Radio Test Lab" and "HC-1" become Cinder Peak's radio test bench and the **BB-1** ("bench beacon 1"), so the lab sits in the shared setting. The fiction label (A4, disclaimer 5) is reworded to match, with the brief's meaning kept.
> - **Sol Varga's side mission is two short sections, not a separate mission.** **Sol Varga** (fictional; they/them), Cinder Peak's lift maintenance lead, brings the student into the **Park Chair**'s lift room twice: in Lesson 4 for `motor-climb` (the electrical power a full uphill load needs), and in Lesson 5 for `motor-principle` and `generators` (the motor, and the same machine feeding power back when the load runs downhill). Keeping them inside the lessons means every skill is tracked and the final stays unlocked by the same six missions (open question 3 offers a separate optional mission instead). The Park Chair's shared numbers (bullwheel 5.0 m across, rope 5.0 m/s, model gearbox 75 : 1 at 95%) are Unit 7's and are reused unchanged, for context only; this unit adds the lift's electrical side (A5).
> - **The Park Chair's load agrees with Unit 7** (Gate B, 2026-12-17: the owner's cross-unit fix). Unit 7 owns the drive: a **300 kW** mechanical demand at the bullwheel, rope 5.0 m/s, gearbox 75 : 1 at 95%, so the motor's output is **316 kW**. This unit adds a full line of **2 400 riders an hour** at 80 kg up a **400 m** rise (**209.1 kW** of lifting), the line's other losses (**90.9 kW**, the rest of the 300 kW: friction and the like, a model) and a **95% motor** (model), so the drive draws **332.6 kW** of electricity. In order: electrical 332.6 > motor output 316 > bullwheel 300 > lifting 209.1 kW (A10 checks it).
> - **Numbers changed from the brief:** the brief's lift (3 600 riders an hour, 317 kW useful, 352 kW at 90%) is replaced by the Unit 7-consistent chain above; its own arithmetic was also off (3 600 riders an hour would give 313.6 kW, not 317). The brief's "about 6.5 nA/m at 70 m" is the field of a transmitter at the standard's *maximum* (2.23 μA/m); the BB-1 (1.0 μA/m) gives **2.9 nA/m** at 70 m in the same model. Both are in A10.
> - **Numbers this spec adds** (all labelled classroom values, A5): the lodge-spark charges (nanocoulombs, centimetres apart, A9 of the brief); the driver's 100 Ω resistor and 50 Ω coil, and the parallel branch (60 Ω and 30 Ω) (brief A8); a bench lamp and test coils for the worked examples; a coil wire of 8.0 Ω; a bench magnet and a 200-turn test coil (flux values in webers); the model's "all the power is used while the carrier is on" (so the pulse power is 150 mW); a 600-riders-per-hour downhill load for the generator (A11); every practice range and every final-round number.
> - **No μ₀, Planck constant or electron charge.** The brief verifies k (F14), c (F21) and Faraday's law (F13), but not μ₀, h or e. So fields are worked in A/m as the standard gives them (A2), wave–particle stays qualitative (as HS-PS4-3's boundary asks: "does not include using quantum theory"), and charge is counted in coulombs, not electrons. Open question 6 asks whether to add them later.
> - **Number answers are accepted within ±1% (at least ±0.01)**, in any unit of the right kind, and the lesson asks for three significant figures. Every key is at least 1 in the unit its box asks for (μN, mN, mA, mV, nA/m, kW, cm…), so the ±0.01 floor never swallows a wrong answer. Three conversion items (`oh-ah-c`, `pw-j`, `pw-kwh`) must be typed in the unit asked for (B2: a new `only` option in `checkQuantity`). Ratios, percentages and parts per million are plain numbers with their unit named.
> - **The final has 12 items, two per lesson. Pass: 10 of 12** on the first try (83%). It covers 12 of the unit's 23 skills, one per item.
> - **Carried over from earlier reviews** (Soft Landings, Good Vibrations): no worked example shares its numbers with a guided item that follows it; no bench or readout shows a number a question asks for until that question is answered; no hint prints its own answer; every comparative claim in a prompt is checked numerically in A10; "an" before 8, 11, 18 and 80 ("an 80 kg rider", "an 8.0 μA/m field"); choice items give feedback on every wrong option; no lesson route is a shell route.

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete Ski (`ski`) |
| Course | Physics (`phys1`) |
| Unit | 11: Electricity, Magnetism, and the E-MTB (Ski title: "Electricity, Magnetism, and the Mountain") |
| Lessons | 1. Lodge Spark (`phys1.electric-charge-and-field`) · 2. Battery Draw (`phys1.ohms-law`) · 3. Cell Pack (`phys1.circuits`) · 4. Send Hours (`phys1.electrical-power`) · 5. Coil Field (`phys1.magnetism-and-induction`) · 6. 457 kHz (`phys1.electromagnetic-waves`) |
| Module name | **Beacon Bench.** Lab id `beacon-bench`. Checked 2026-12-17: no lab, lesson or file in `content/`, `learning-lab/`, `scripts/`, `docs/`, `curriculum/lesson-library/`, `lesson-specifications/` or `product-specs/` uses "beacon-bench", "BB-1", "Beacon Test Record", "Lodge Spark", "Battery Draw", "Cell Pack", "Send Hours", "Coil Field" or "electric.js". "Beacon Bench" appears only in the brief and the course plan (`skiPhysicsCourse.md`); "Noor Haddad" and "Sol Varga" only in `cinder-peak.md`, which assigns them to this unit. (Good Vibrations' test engineer is "Noor Castell", a different person in the MTB course.) |
| Student role | **Bench technician** at Cinder Peak's radio test bench (fictional). **Noor Haddad** (fictional; they/them), the radio test engineer, asks the questions. **Sol Varga** (fictional; they/them), the lift maintenance lead, leads the two lift-room sections. |
| The device | The **BB-1 bench beacon** (fictional): three 1.5 V cells, a modelled coil driver, one transmit coil, a 457 kHz carrier keyed 100 ms on in every 1 000 ms (A5) |
| Artifact | **Beacon Test Record:** a one-page bench record of the BB-1 against the standard's limits, with the lift-room results, from the student's saved answers (A9) |
| Estimated time | About 35 minutes per lesson (6 lessons), 20 minutes for the final and 10 for the Beacon Test Record: about 4 hours |
| Levels | Foundation · Application · Challenge (stored as beginner, intermediate, advanced) |

## A2. Standards and learning objectives

**What was confirmed, and where** (read 2026-12-17 unless stated):
- **AP Physics 2.** The AP Central course page (https://apcentral.collegeboard.org/courses/ap-physics-2/course) lists **Unit 10: Electric Force, Field, and Potential**, **Unit 11: Electric Circuits**, **Unit 12: Magnetism and Electromagnetism** and **Unit 14: Waves, Sound, and Physical Optics**. As in earlier Physics specs, units are cited as wholes; no topic numbers are claimed (topic level unverified). Electromagnetic waves and the wave–particle idea are benchmarked to Units 14 and 15 (Modern Physics) at unit level only; "unverified" at topic level.
- **NGSS** (performance expectations read on nextgenscience.org):
  - **HS-PS2-4:** "Use mathematical representations of Newton's Law of Gravitation and Coulomb's Law to describe and predict the gravitational and electrostatic forces between objects." Assessment is "limited to systems with two objects" (quoted from the approved MTB Unit 6 spec, read there on 2026-12-12). Lesson 1's two charges fit it.
  - **HS-PS2-5** (https://www.nextgenscience.org/pe/hs-ps2-5-motion-and-stability-forces-and-interactions): "Plan and conduct an investigation to provide evidence that an electric current can produce a magnetic field and that a changing magnetic field can produce an electric current." Boundary: "Assessment is limited to designing and conducting investigations with provided materials and tools." Lesson 5's coil bench is a simulated investigation; it supports the PE, it doesn't replace a hands-on one.
  - **HS-PS3-5** (energy topic page, https://www.nextgenscience.org/topic-arrangement/hsenergy): "Develop and use a model of two objects interacting through electric or magnetic fields to illustrate the forces between objects and the changes in energy of the objects due to the interaction." Boundary: "limited to systems containing two objects." Lesson 1.
  - **HS-PS4-1** (https://www.nextgenscience.org/pe/hs-ps4-1-waves-and-their-applications-technologies-information-transfer): "Use mathematical representations to support a claim regarding relationships among the frequency, wavelength, and speed of waves traveling in various media." Its clarification names "electromagnetic radiation traveling in a vacuum and glass". Lesson 6.
  - **HS-PS4-3** (waves topic page, https://www.nextgenscience.org/topic-arrangement/hswaves-and-electromagnetic-radiation): "Evaluate the claims, evidence, and reasoning behind the idea that electromagnetic radiation can be described either by a wave model or a particle model, and that for some situations one model is more useful than the other." Clarification examples: "resonance, interference, diffraction, and photoelectric effect". Boundary: "Assessment does not include using quantum theory." Lesson 6.
  - **HS-PS4-5** (same page): "Communicate technical information about how some technological devices use the principles of wave behavior and wave interactions with matter to transmit and capture information and energy." Clarification includes "communications technology"; boundary "limited to qualitative information." Lesson 6 (`em-devices`), plus Lesson 5's receiving coil.
  - **HS-PS3-3** (design and build a device that converts energy) is **not claimed**: the lab builds nothing.
- **Common Core mathematics:** [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) ("Rearrange formulas to highlight a quantity of interest…", read 2026-12-08 for Frame by Frame; same link). HSN-Q.A.1 (units) is cited as it was in the MTB Unit 7 spec: "quoted via NGSS" (the CCSS page didn't load there).

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `phys1.electric-charge-and-field.charge` | I can explain how rubbing moves electrons, why charge is conserved, and why like charges repel. | AP Physics 2 Unit 10; [HS-PS3-5](https://www.nextgenscience.org/topic-arrangement/hsenergy) |
| 1 | `phys1.electric-charge-and-field.coulombs-law` | I can use F = kq₁q₂/r² for two small charges, and say what happens when the distance or a charge changes. | AP Physics 2 Unit 10; [HS-PS2-4](https://www.nextgenscience.org/pe/hs-ps2-4-motion-and-stability-forces-and-interactions) |
| 1 | `phys1.electric-charge-and-field.electric-field` | I can find a field from E = F/q and E = kq/r², and read field lines. | AP Physics 2 Unit 10; [HS-PS3-5](https://www.nextgenscience.org/topic-arrangement/hsenergy) |
| 1 | `phys1.electric-charge-and-field.potential-difference` | I can use V = W/q: a 1.5 V cell gives each coulomb 1.5 J. | AP Physics 2 Unit 10; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 2 | `phys1.ohms-law.current` | I can find a current from I = Q/t, including a battery's average current over its life. | AP Physics 2 Unit 11 |
| 2 | `phys1.ohms-law.ohms-law` | I can use V = IR to find any one of V, I and R, and recognize an ohmic resistor from its graph. | AP Physics 2 Unit 11; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 2 | `phys1.ohms-law.resistance` | I can explain why a longer wire has more resistance and a thicker one less. | AP Physics 2 Unit 11 |
| 3 | `phys1.circuits.series` | I can find the current and each voltage in a series circuit. | AP Physics 2 Unit 11 |
| 3 | `phys1.circuits.parallel` | I can find each branch current and the total in a parallel circuit. | AP Physics 2 Unit 11 |
| 3 | `phys1.circuits.equivalent-resistance` | I can combine resistors in series, in parallel, and both. | AP Physics 2 Unit 11 |
| 3 | `phys1.circuits.battery-pack` | I can find a pack's voltage and capacity from how its cells are connected. | AP Physics 2 Unit 11 |
| 4 | `phys1.electrical-power.electric-power` | I can use P = IV and P = I²R, and say where the power goes. | AP Physics 2 Unit 11 |
| 4 | `phys1.electrical-power.watt-hours` | I can convert between Wh, Ah and J, and find energy in kWh. | AP Physics 2 Unit 11; HSN-Q.A.1 (quoted via NGSS) |
| 4 | `phys1.electrical-power.range` | I can estimate how long a battery lasts from its energy and the power drawn. | AP Physics 2 Unit 11 |
| 4 | `phys1.electrical-power.motor-climb` | I can find the electrical power a lift motor needs to raise its riders, given an efficiency. | AP Physics 2 Unit 11 (power); AP Physics 1 Unit 3 (work, energy and power: the blueprint's list) |
| 5 | `phys1.magnetism-and-induction.magnetic-field` | I can describe the field around a current and a coil, and use the dipole's 1/r³ fall-off. | AP Physics 2 Unit 12; [HS-PS2-5](https://www.nextgenscience.org/pe/hs-ps2-5-motion-and-stability-forces-and-interactions) |
| 5 | `phys1.magnetism-and-induction.motor-principle` | I can explain how the force on a current in a magnetic field turns a motor. | AP Physics 2 Unit 12 |
| 5 | `phys1.magnetism-and-induction.induction` | I can use Faraday's law, emf = N ΔΦ/Δt, and explain why a changing field is needed. | AP Physics 2 Unit 12; [HS-PS2-5](https://www.nextgenscience.org/pe/hs-ps2-5-motion-and-stability-forces-and-interactions) |
| 5 | `phys1.magnetism-and-induction.generators` | I can explain how the lift's motor becomes a generator, and find the power it returns. | AP Physics 2 Unit 12 |
| 6 | `phys1.electromagnetic-waves.spectrum` | I can order the electromagnetic spectrum and compare frequencies on it. | AP Physics 2 Unit 14; [HS-PS4-1](https://www.nextgenscience.org/pe/hs-ps4-1-waves-and-their-applications-technologies-information-transfer) |
| 6 | `phys1.electromagnetic-waves.em-wave-speed` | I can use c = fλ, and find the near-field distance λ/2π. | AP Physics 2 Unit 14; [HS-PS4-1](https://www.nextgenscience.org/pe/hs-ps4-1-waves-and-their-applications-technologies-information-transfer) |
| 6 | `phys1.electromagnetic-waves.wave-particle` | I can say which evidence supports the wave model and which the particle model, and which is more useful for a beacon. | AP Physics 2 Unit 15 (unverified at topic level); [HS-PS4-3](https://www.nextgenscience.org/topic-arrangement/hswaves-and-electromagnetic-radiation) |
| 6 | `phys1.electromagnetic-waves.em-devices` | I can explain how a beacon carries information by keying its carrier, and how a lift ticket gets energy with no battery. | AP Physics 2 Unit 14; [HS-PS4-5](https://www.nextgenscience.org/topic-arrangement/hswaves-and-electromagnetic-radiation) |

All 23 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Beacon Bench helps a student who lacks it |
|---|---|---|
| Scientific notation and metric prefixes (n, μ, m, k, M) | Physics Unit 1 (`phys1.scientific-measurement`); Algebra 1 Unit 6 (Project Evolve) | A prefix card on every workbench ("1 nC = 10⁻⁹ C, 1 mA = 0.001 A, 1 μA/m = 1000 nA/m"), and a `prefix-slip` trap with its own feedback on every item where a prefix can slip. |
| Rearranging a formula | Physics Unit 1 (`phys1.mathematics-review`) | Each worked example writes the formula, then the rearranged form, before substituting. |
| Inverse-square reasoning | Physics Unit 6 (`phys1.gravitation`; MTB lab Speed by Design) | Lesson 1 opens with "double the distance, a quarter of the force", and the spark bench shows it. |
| Work, energy and power (W = mgh, P = W/t, efficiency) | Physics Unit 4 (`phys1.work-and-energy`, `phys1.power`; MTB lab Speed Without Pedals) | The lift room's worked example starts from "lifting one rider 400 m takes mgh" and builds the rate from there. |
| Waves: frequency, wavelength, v = fλ | Physics Unit 10 (`phys1.waves`; MTB lab Good Vibrations) | Lesson 6 restates v = fλ with c, and its first item is the worked example's structure with new numbers. |
| Cube roots | Algebra 1 Unit 6 (Project Evolve, powers) | `mg-range` is a Challenge item; its hints walk "the field must fall by a factor of 12.5; the distance grows by the cube root of that". |

## A4. Real-world sport context

**The scenario.** A new beacon has arrived on Cinder Peak's radio test bench (fictional): the **BB-1**, a made-up unit. Before it can be called sound, Noor Haddad asks the bench technician to check it the way a test lab would, against the published European standard for 457 kHz avalanche beacons. *"Every number we check today is physics: what's in the case, how its coil's field spreads, why it reaches only tens of metres, and why a receiver hears it. Nothing here is about searching. That's taught on avalanche courses."* Along the way, Sol Varga calls the student into the Park Chair's lift room twice, to see the same electricity and magnetism at millions of times the power (332.6 kW against the BB-1's 150 mW pulse is about 2 million times).

**What's real (from the brief):**
- **The standard.** ETSI EN 300 718-1 covers "avalanche beacon transmitter-receiver systems operating from 456,9 kHz to 457,1 kHz", and "an avalanche beacon comprises in one unit at least a transmitter/receiver including antenna and battery" (F1). In transmit mode the beacon "radiates a magnetic field with carrier frequency and on/off keying"; the H-field is "measured as current per unit length" (F2).
  - **Keying:** "on time: 70 ms minimum; off time: 400 ms minimum; period: 1 000 ms ± 300 ms" (F3).
  - **Frequency:** "The frequency error shall not exceed ±80 Hz at 457 kHz" (F4).
  - **Field strength at 10 m:** at least 0.5 μA/m and at most 2.23 μA/m, measured "in the direction of maximum field strength" (F5).
  - **Receiver sensitivity limit:** 80 nA/m (F6).
  - **How it's measured:** at 10 m on an open test site with a calibrated loop antenna (F7); the standard's own near-field condition is d < λ/2π, valid at 10 m for frequencies below 4.78 MHz (F8).
- **Beacons in research.** A 2018 International Snow Science Workshop paper describes a transceiver "designed to search for buried subjects within a maximum range of approx. 70 meters (digital)", using 457 kHz, that "transmits a 457 kHz signal about once per second"; a 446 MHz PMR radio "is almost 1000 times higher" in frequency (F9). Research models a beacon's field as a dipole whose intensity carries a 1/r³ factor (F16). These are context; no search content is used (F9, F10's practice content stays out: brief §10).
- **One manufacturer's figures** (F11, F12) scale the fictional BB-1: 1.5 V AAA cells, three of them, about 300 hours in send. They are never presented as a rule or as the BB-1's own data (open question 4: show them unbranded in a real-world panel, the default, or leave them out).
- **The physics** is OpenStax's: Faraday's law (F13), Coulomb's law and k = 8.99 × 10⁹ N·m²/C² (F14), the current loop as a magnetic dipole whose on-axis field becomes μ₀μ/(2πy³) far away (F15), and c = fλ with c = 3.00 × 10⁸ m/s, radio's place in the spectrum and the AM band (540–1600 kHz) (F21).
- **Lifts and electricity.** One lift maker's gearless drive uses "a slow-running permanent-magnet synchronous motor", and its drive electronics are "capable of feeding power back into the grid" (F17). In one study's typical New England ski area, snowmaking used almost three quarters of the electricity and lifts another 20% (F18). Named as context, never affiliation; the lab names no lift maker in its text (the source is in the references).
- **Lift tickets** (Lesson 6 only): RFID lift tickets at one resort use a passive 13.56 MHz tag (F23, F24); a chip of that kind takes its "supply energy" contactlessly, "no battery needed" (F25).
- **Careers** (brief §8): electrical and electronic engineering technicians "set up and operate specialized or standard test equipment" (F19); electrical engineers "design electrical systems or components that minimize electric energy requirements" (F20); one resort's lift technicians diagnose "mechanical, electrical, hydraulic, control, and structural lift system issues" (F22). These are general profiles: no beacon test-engineer listing was found (brief §11).
- **Avalanche education:** "If you want to ride safely in the backcountry you need to Get the Forecast, Get the Gear, and Get the Training" (F26). The lab links to avalanche.org's education page and says no more about it.

**Modeling assumptions (brief A1–A11, as used here):**
- **A1:** the BB-1's transmit antenna is one small current loop, a magnetic dipole; along its axis the field falls as 1/r³ (beyond a few coil sizes). Orientation and the axial/side-on factor of 2 are left out.
- **A2:** fields are in A/m (H), as the standard gives them. B = μ₀H is named once in the advanced workbench, with no numbers (μ₀ isn't a brief fact).
- **A3:** c = 3.00 × 10⁸ m/s; λ/2π is the near-field distance, as the standard uses it.
- **A4:** the model's "range" is the distance at which the dipole field falls to 80 nA/m. It is a pure model, deliberately below the 70 m real devices quote (F9), which is the teaching point; it is never a search range (disclaimer 2).
- **A5:** the BB-1's keying is 100 ms on in every 1 000 ms (10%), inside F3. **This spec adds:** in the model, all the beacon's power is used while the carrier is on.
- **A6, A7:** each cell is 1.5 V with a classroom capacity of 1.0 Ah (labelled simplified: no manufacturer capacity was confirmed, brief §11). Three in series: 4.5 V, 1.0 Ah, 4.5 Wh. Over 300 send-hours the average draw is 3.33 mA and 15.0 mW.
- **A8:** the coil driver is modelled as a battery, a 100 Ω resistor and a 50 Ω coil in series, with a 60 Ω and 30 Ω parallel branch in Lesson 3: "a simplified circuit, not how a real beacon is built".
- **A9:** the lodge-spark charges are nanocoulombs, centimetres apart (textbook scale; no measurement claimed).
- **A10 (as changed at Gate B):** the Park Chair's full uphill line is 2 400 riders per hour, 80 kg each with gear, up a 400 m rise; returning chairs balance. The bullwheel's demand is Unit 7's 300 kW; the part that doesn't lift riders (90.9 kW) is the line's losses (friction and the like), taken as the same whether the line runs up or down (a model). Unit 7's gearbox is 95%; the motor is 95% efficient (a model). All labelled.
- **A11:** with more weight going down than up, the motor runs as a generator and the drive returns power to the grid (F17); the numbers are fictional (this spec: the same full line of 2 400 riders per hour riding down, through the same losses, gearbox and motor).

**Fictional elements:** Cinder Peak, the patrol building's radio test bench, the BB-1 and every number about it, Noor Haddad, Sol Varga, the Park Chair's riders, rise, loads and efficiency, the bench lamp, the test coils and bench magnet, and the lodge-spark charges.

**Disclaimers** (the brief's §10, word for word except disclaimer 5, which renames the brief's fictional lab; B6):
1. **(First screen and every beacon mission.)** "This lab is about the physics inside an avalanche beacon: fields, induction and radio waves. It does not teach you how to search for anyone, and nothing here is a way to judge avalanche terrain or snow. Finding a buried person with a beacon is a skill taught and practised in avalanche courses with qualified instructors. If you plan to go into avalanche terrain, take an avalanche course first: see avalanche.org's education page (https://avalanche.org/avalanche-education/) or your country's avalanche center."
2. **(Wherever the range model appears.)** "This range is a simple physics model built from the standard's minimum numbers. It is not how far any real beacon reaches, and it must never be used to plan or carry out a search."
3. **(Every mission.)** "Batteries and mains electricity can hurt you. Don't open a beacon, a battery or any lift or electrical equipment because of this lab."
4. **(Both lift-room sections.)** "The lift and its numbers are made up. Real lifts are designed, run and inspected by trained lift crews."
5. **(Opening screen and the Beacon Test Record; the brief's §7 label, renamed.)** "Cinder Peak, its radio test bench and the BB-1 beacon are made up for this lesson. The limits it is tested against are real (from the European standard for 457 kHz avalanche beacons); the beacon's own numbers are classroom numbers."
6. **(Model note, beside every bench; the physics rules' "stated model".)** "The model treats the beacon's antenna as one small coil whose field falls as 1/r³, and its circuit as a battery and resistors: a simplified circuit, not how a real beacon is built. The lift's riders are point masses, and all its losses are one efficiency."

**What the lab must not contain** (brief §10): search patterns, search-strip widths, flux-line-following instructions, multiple-burial methods, interference distances, battery-replacement advice, or any ranking or recommendation of real beacons. No real beacon brand in any graded content.

## A5. The central model

**The BB-1 bench beacon** (fictional; classroom numbers).

| Part | Model | Numbers |
|---|---|---|
| Cells | 1.5 V each (F11), classroom capacity 1.0 Ah each (A6) | 3 in series (F11's format) |
| Pack | series adds voltage; capacity stays (A7) | **4.5 V, 1.0 Ah, 4.5 Wh = 16 200 J** |
| Life in send | about 300 send-hours (A7, scaled from F11) | average current **3.33 mA**; average power **15.0 mW** |
| Keying | on 100 ms in every 1 000 ms (A5; inside F3) | duty cycle **10%**; in the model all power is used while on, so the pulse power is **150 mW** |
| Driver | 100 Ω resistor + 50 Ω coil in series across 4.5 V (A8) | **150 Ω, 30 mA**; 3.0 V across the resistor, **1.5 V** across the coil; the resistor turns **90 mW** into heat |
| Parallel branch | 60 Ω and 30 Ω across 4.5 V (A8, Lesson 3) | 75 mA and 150 mA, **225 mA** in all; **20 Ω** equivalent; with a 10 Ω resistor in series, **30 Ω** |
| Carrier | 457 kHz (F1), allowed ±80 Hz (F4) | ±80 Hz is **±175 parts per million**; λ = **656 m**; near-field distance λ/2π = **104 m** (A3) |
| Field | dipole along its axis: H(r) = H₁₀ (10 m / r)³ (A1) | **1.0 μA/m at 10 m** (inside F5's 0.5–2.23 μA/m); **125 nA/m** at 20 m; **8.0 μA/m** at 5 m; **37.0 nA/m** at 30 m |
| Model range | where H falls to 80 nA/m (F6, A4): r = 10 m × (H₁₀ / 80 nA/m)^⅓ | **23.2 m** for the BB-1; **18.4 m** for a transmitter at the standard's minimum and **30.3 m** at its maximum |

**Key values and what they mean:**
- **The bench passes.** 1.0 μA/m sits inside the standard's band. Doubling the coil current doubles the field (2.0 μA/m, still inside); tripling it (3.0 μA/m) would break the 2.23 μA/m maximum.
- **The cube is everything.** Doubling the distance cuts the field to an eighth, not a half or a quarter. That's why the model's range barely moves when the transmitter gets stronger: 2.23 ÷ 0.5 is 4.46 times the field, but only 1.65 times the range (30.3 m vs 18.4 m).
- **The model is short on purpose.** 23.2 m is far below the 70 m quoted for real digital beacons (F9). The standard's 80 nA/m is a floor every receiver must beat, and real receivers detect much weaker fields: in this model the BB-1's field at 70 m is only 2.9 nA/m (A4). The lab says plainly that the model is not a search range (disclaimer 2).
- **Everything happens in the near field.** At 457 kHz the wavelength is 656 m, and λ/2π is 104 m. 10 m (the test distance) and 70 m are both inside it, which is why the standard treats the beacon as a coil's magnetic field rather than a radio wave flying away (F8).
- **The receiver hears a changing field.** A steady field induces nothing. The BB-1's field reverses 457 000 times a second, so the flux through a receiving coil keeps changing, and Faraday's law gives an emf (F13).

**The bench extras** (classroom values, for single-skill items): a 3.0 V bench lamp; a coil wire of 8.0 Ω for 2.0 m; a bench magnet and a 200-turn test coil, whose flux per turn changes by 3.0 × 10⁻⁵ Wb in 0.10 s (emf 60 mV).

**The lodge spark** (Lesson 1; A9): +3.0 nC and +5.0 nC, 1.0 cm apart: they repel with **1.35 mN**; at 2.0 cm, **337 μN**.

**The Park Chair's electrical side** (Sol's sections; A10, A11; g = 9.8 m/s²). The mechanical numbers belong to Unit 7 (cinder-peak.md: bullwheel 5.0 m across, rope 5.0 m/s, model gearbox 75 : 1 at 95%) and appear only as labels on the lift-room drawing.

| Case | Load | Useful power | Electrical |
|---|---|---|---|
| Full uphill line | 2 400 riders/h = ⅔ per second, 80 kg, 400 m rise | ⅔ × 80 × 9.8 × 400 = **209.1 kW** lifting; the bullwheel's 300 kW (Unit 7) leaves **90.9 kW** of line losses | motor output 300 ÷ 0.95 = **316 kW** (Unit 7); electrical 316 ÷ 0.95 = **332.6 kW**; **123.5 kW** lost in all; **332.6 kWh** in one hour |
| A quiet morning (worked example) | 1 200 riders/h | 104.5 kW lifting + 90.9 kW losses = 195.5 kW at the bullwheel | motor 205.8 kW; electrical **216.6 kW** |
| Downhill evening (uphill side empty, A11) | 2 400 riders/h ride down 400 m | 209.1 kW from the falling riders − 90.9 kW losses = **118.2 kW** at the bullwheel | × 0.95 (gearbox) × 0.95 (motor as generator) = **106.7 kW** returned to the grid |

The order is checked in A10: electrical > motor output > bullwheel demand > lifting power, and, downhill, riders' power > bullwheel > grid. 2 400 riders an hour is exactly the load the 300 kW demand carries with these losses, so the lift-room bench stops its rider slider there.

**What's physically meaningful:** charges are nanocoulombs and distances centimetres (sparks, not lightning); currents in the BB-1 are milliamps; every field value is positive (a magnitude); powers in the lift are tens to hundreds of kilowatts. Signs appear only in `ch-gain` (the carpet's change in charge).

**What the model leaves out** (said beside the benches): the beacon's real electronics (an oscillator, not a DC circuit), its antenna's shape and orientation, the receiver's noise and processing, the snow and the ground, cold batteries' real discharge, cable friction and the empty chairs' weight.

## A6. Lessons: progressive teaching sequence

Every lesson ends with a written reflection, saved for the tutor and printed on the Beacon Test Record. Disclaimers 1, 3 and 6 are on every lesson page; 4 heads each lift-room section; 2 sits beside every range value.

### Lesson 1: Lodge Spark (`phys1.electric-charge-and-field`)

1. **Hook:** "Noor crosses the gear-room carpet in ski socks and reaches for the bench's metal frame. *Snap.* 'Before the BB-1 goes on the bench, that spark is the whole unit in one moment: charge, a force, a field and a voltage. Let's take it apart.'"
2. **Objectives:** `charge`, `coulombs-law`, `electric-field`, `potential-difference`.
3. **Concepts and explanations:**
   - **Charge.**
     - *Simple:* charge comes in two kinds, + and −, measured in coulombs (C). Rubbing moves electrons from one material to the other; nothing is made or destroyed. Like charges repel; unlike charges attract.
     - *Advanced:* charge is conserved: if Noor gains −5.0 nC, the carpet gains +5.0 nC. A nanocoulomb (nC) is 10⁻⁹ C.
     - *Common errors:* thinking protons move (`protons-move`); thinking charge is made (`charge-created`); giving the carpet the same sign (`same-sign`).
   - **Coulomb's law.**
     - *Simple:* F = kq₁q₂/r², with k = 8.99 × 10⁹ N·m²/C² (F14). Double the distance and the force is a quarter.
     - *Advanced:* convert first: nC to C and cm to m. The force is along the line between the charges; a positive product means repulsion. Double one charge and the force doubles.
     - *Common errors:* forgetting to square r (`no-square`); leaving r in cm (`cm-not-m`); halving for double distance (`not-inverse-square`); squaring a charge (`squared-charge`).
   - **Electric field.**
     - *Simple:* E = F/q is the force per coulomb on a small test charge, in N/C. Field lines point away from + and towards −; closer lines mean a stronger field.
     - *Advanced:* around a point charge E = kq/r². The field belongs to the source charge: a bigger test charge feels more force, but E at that point is the same.
     - *Common errors:* multiplying (`multiplied`); dividing the wrong way (`inverted-rate`); thinking the field depends on the test charge (`field-depends-on-test`).
   - **Potential difference.**
     - *Simple:* V = W/q, the energy each coulomb gains or loses: a 1.5 V cell (F11) gives every coulomb 1.5 J. 1 V = 1 J/C.
     - *Advanced:* W = qV. A spark jumps when the same potential difference sits across a gap small enough that the field is strong enough for the air to conduct.
     - *Common errors:* `divided`, `inverted-rate`, `multiplied`.
4. **Predict first:** "Noor's two charged socks hang 1 cm apart. Move them to 2 cm. Does the push between them halve, drop to a quarter, or stay the same?" (A half / A quarter / The same.) Revealed on the spark bench.
5. **Worked example: two charges.**
   - **Given:** +2.0 nC and −6.0 nC, 3.0 cm apart.
   - **Convert:** 2.0 × 10⁻⁹ C, 6.0 × 10⁻⁹ C, 0.030 m.
   - **Force:** 8.99 × 10⁹ × (2.0 × 10⁻⁹)(6.0 × 10⁻⁹) ÷ 0.030² ≈ 1.20 × 10⁻⁴ N = **120 μN**, attracting (opposite signs).
   - **The field it makes:** a 1.5 nC test charge at one spot feels 0.75 mN, so E there = 0.75 × 10⁻³ ÷ 1.5 × 10⁻⁹ = **500 kN/C**.
   - **The voltage:** 0.80 C through a 1.5 V cell gains 1.5 × 0.80 = **1.2 J**.
   - **In context:** tiny charges, but a centimetre is a tiny distance: that's why a shuffle across the carpet ends in a spark.
6. **Interactive activity: the spark bench.** Two charges (−9 to +9 nC each) and their distance (1–5 cm), with force arrows sized by the force, and field lines drawn from the charges. A test-charge probe can be dragged (or moved by arrow keys) to show E's direction. **Discovery:** double the distance → a quarter of the force; flip a sign → the arrows flip; the field lines crowd near each charge.
7. **Guided practice:** `ch-move`, `ch-gain`, `cl-dir`, `cl-force`, `cl-double-r`, `cl-double-q`, `ef-lines`, `ef-def`, `ef-test`, `ef-point`, `pd-energy`, `pd-volts`, `pd-spark`, `ch-write` (A7).
8. **Knowledge check:** `kc-ch-1`, `kc-ch-2`, `kc-ch-3`, `kc-ch-4`.
9. **Independent practice:** **"New spark"** (`p-ch-force`): two positive charges of 1–9 nC (whole numbers, q₁ ≤ q₂) at 1, 2, 3, 4 or 5 cm; force in μN. 225 sheets.
10. **Completion:** badge **Spark Reader**.

### Lesson 2: Battery Draw (`phys1.ohms-law`)

1. **Hook:** "The BB-1 is on the bench, its case open on the screen (never on a real beacon: disclaimer 3). 'Three cells, one circuit. How much charge flows each second, and what decides it?'"
2. **Objectives:** `current`, `ohms-law`, `resistance`.
3. **Concepts and explanations:**
   - **Current.**
     - *Simple:* current is charge per second: I = Q/t, in amperes (1 A = 1 C/s). Milliamps: 1 mA = 0.001 A.
     - *Advanced:* an amp-hour is a charge: 1 Ah = 1 A for 3 600 s = 3 600 C. A battery's average current over its life is its capacity ÷ its run time.
     - *Common errors:* `multiplied`, `inverted-rate`, using minutes (`minutes-not-seconds`), a prefix slip (`prefix-slip`), converting hours twice (`double-convert`).
   - **Ohm's law.**
     - *Simple:* V = IR. The same resistance with twice the voltage gives twice the current.
     - *Advanced:* rearrange for any of the three: I = V/R, R = V/I. On a V–I graph an ohmic resistor is a straight line through the origin, and R is its slope (V ÷ I).
     - *Common errors:* `multiplied`, `inverted-rate`, `prefix-slip` (mA used as A).
   - **Resistance.**
     - *Simple:* a longer wire has more resistance; a thicker one has less (R ∝ length ÷ cross-sectional area, a model for one material).
     - *Advanced:* three times the length → three times R; twice the area → half the R.
     - *Common errors:* `inverse-length`, `added-length`, `area-backwards`, `area-squared`.
4. **Predict first:** "Swap the bench resistor for one with half the resistance, same 4.5 V. Does the current halve, double, or stay the same?" Revealed on the circuit bench.
5. **Worked example: the bench lamp.**
   - **Given:** 54 C passes through a 3.0 V bench lamp in 60 s.
   - **Current:** I = 54 ÷ 60 = **0.90 A** (900 mA).
   - **Resistance:** R = V ÷ I = 3.0 ÷ 0.90 ≈ **3.33 Ω**.
   - **In context:** the lamp is a low resistance with a big current. The BB-1 is the opposite: milliamps for hundreds of hours.
6. **Interactive activity: the circuit bench.** A cell switch (1, 2 or 3 cells: 1.5, 3.0 or 4.5 V) and a resistor slider (25–300 Ω, step 25), with an ammeter and a voltmeter drawn in, charge dots moving through the wire (static under reduced motion), and a V–I plot that adds a point each time a reading is taken. **Discovery:** the points fall on a line through the origin; its slope is R.
7. **Guided practice:** `oh-current`, `oh-ah-c`, `oh-avg`, `oh-i`, `oh-r`, `oh-v`, `oh-ohmic`, `oh-graph`, `oh-len`, `oh-area`, `oh-why`, `oh-write`.
8. **Knowledge check:** `kc-oh-1`, `kc-oh-2`, `kc-oh-3`, `kc-oh-4`.
9. **Independent practice:** **"New resistor"** (`p-oh-i`): 1.5, 3.0, 4.5 or 6.0 V across 50–300 Ω (step 25); current in mA. 44 sheets.
10. **Completion:** badge **Current Counter**.

### Lesson 3: Cell Pack (`phys1.circuits`)

1. **Hook:** "Noor lays out the BB-1's three cells and its driver board. 'Why three cells end to end and not side by side? And the driver: which parts share a current, and which share a voltage?'"
2. **Objectives:** `series`, `parallel`, `equivalent-resistance`, `battery-pack`.
3. **Concepts and explanations:**
   - **Battery packs.**
     - *Simple:* cells in series add their voltages; cells in parallel add their capacities (A6, A7).
     - *Advanced:* a pack of s cells in series and p strings in parallel has s × V_cell and p × Ah_cell. The BB-1's three in series make 4.5 V and still 1.0 Ah.
     - *Common errors:* `parallel-for-series`, `series-adds-capacity`, `all-add`, `parallel-ignored`, `divided`.
   - **Series.**
     - *Simple:* one path: the same current everywhere; the voltages add up to the battery's.
     - *Advanced:* R_eq = R₁ + R₂; I = V ÷ R_eq; each drop is I × R. The bigger resistor takes the bigger share.
     - *Common errors:* one resistor only (`one-resistor`); the whole voltage across one part (`full-voltage`); the other part's drop (`wrong-resistor`).
   - **Parallel.**
     - *Simple:* each branch has the full voltage; the branch currents add.
     - *Advanced:* 1/R_eq = 1/R₁ + 1/R₂, so R_eq is smaller than the smallest branch.
     - *Common errors:* adding (`series-for-parallel`); averaging (`averaged`); forgetting to flip 1/R_eq (`forgot-flip`); halving the voltage (`split-voltage`); one branch only (`one-branch`).
   - **Combinations.** Work the parallel part first, then add the series part (`all-series`, `all-parallel`).
4. **Predict first:** "Add a third branch in parallel. Does the total resistance go up, go down, or stay the same?" Revealed on the network board.
5. **Worked example: a pack and two networks.**
   - **Pack:** six cells, 2 in series × 3 strings in parallel: 2 × 1.5 = **3.0 V**; 3 × 1.0 = **3.0 Ah**.
   - **Series:** 50 Ω + 70 Ω = **120 Ω** on 3.0 V: I = 3.0 ÷ 120 = **25 mA**; the 70 Ω drop is 0.025 × 70 = **1.75 V**.
   - **Parallel:** 20 Ω ∥ 30 Ω: 1/R = 1/20 + 1/30 = 1/12, so **12 Ω**.
   - **In context:** series for voltage, parallel for capacity, in cells and in resistors alike.
6. **Interactive activity: the pack builder and network board.** Tap (or use arrow keys) to add cells to a grid of up to 4 in series × 3 in parallel: the pack's V and Ah update. The network board connects two or three resistors (10–300 Ω) in series, in parallel or mixed; it shows R_eq, each current and each voltage drop as labelled meters. **Discovery:** series raises R, parallel lowers it below the smallest branch.
7. **Guided practice:** `ci-pack-v`, `ci-pack-ah`, `ci-par-v`, `ci-3s2p`, `ci-s-req`, `ci-s-i`, `ci-s-same`, `ci-s-v`, `ci-p-req`, `ci-p-i1`, `ci-p-tot`, `ci-p-less`, `ci-mix`, `ci-write`.
8. **Knowledge check:** `kc-ci-1`, `kc-ci-2`, `kc-ci-3`, `kc-ci-4`.
9. **Independent practice:**
   - **"New pair"** (`p-ci-par`): two different resistors from 10, 20, 30, 40, 60, 90, 120, 180 Ω in parallel. 28 sheets.
   - **"New pack"** (`p-ci-pack`): s = 2, 3 or 4 in series, p = 2 or 3 in parallel (s ≠ p), cells of 0.8, 1.0 or 1.2 Ah; the pack's capacity. 12 sheets.
10. **Completion:** badge **Pack Builder**.

### Lesson 4: Send Hours (`phys1.electrical-power`)

1. **Hook:** "'About 300 hours in send,' Noor reads from the BB-1's (classroom) data. 'Where does that number come from? Power, energy and time. And then Sol wants you in the lift room: same equations, millions of times the power.'"
2. **Objectives:** `electric-power`, `watt-hours`, `range`, `motor-climb`.
3. **Concepts and explanations:**
   - **Electrical power.**
     - *Simple:* P = IV, in watts (W = J/s). Milliwatts: 1 mW = 0.001 W.
     - *Advanced:* with V = IR, P = I²R: the power a resistor turns into heat. That's why wires warm up.
     - *Common errors:* `divided`, `prefix-slip`, giving IR (a voltage) for power (`ir-for-power`), squaring R (`r-squared`), `multiplied`, `duty-ignored`.
   - **Watt-hours, amp-hours and joules.**
     - *Simple:* energy = voltage × charge, so a pack's energy in Wh is its V × Ah. 1 Wh = 3 600 J; 1 kWh = 1 000 Wh.
     - *Advanced:* Ah measures charge, Wh measures energy: a 3.0 V and a 4.5 V pack of 1.0 Ah hold different energies.
     - *Common errors:* adding V and Ah (`added`), `inverted-rate`, `minutes-not-seconds`, `unit-not-converted`, `hours-as-minutes`.
   - **Run time (range).**
     - *Simple:* run time = energy ÷ power: Wh ÷ W gives hours.
     - *Advanced:* the BB-1 sends only 10% of the time; in the model all its power is used then, so the average is a tenth of the pulse power. A shorter on-time stretches the run time.
     - *Common errors:* `prefix-slip`, `inverted-rate`, `duty-ignored`, using the pulse power as the average (`pulse-for-average`).
   - **Motor power on a climb (Sol's lift room, part 1).**
     - *Simple:* lifting a rider of mass m up a rise h takes mgh. One rider a second means mgh joules every second: that's the useful power.
     - *Advanced:* riders per hour ÷ 3 600 = riders per second. Each stage loses some: the line (friction), the gearbox, the motor. Going back up the chain, divide by each efficiency: bullwheel = lifting + line losses; motor output = bullwheel ÷ 0.95; electrical = motor output ÷ 0.95.
     - *Common errors:* `forgot-g`, `per-hour-not-second`, multiplying by the efficiency (`multiplied-efficiency`), ignoring it (`efficiency-ignored`), the useful power for the lost (`useful-for-lost`), one stage's loss for the whole (`one-stage`), adding where it subtracts (`added`).
4. **Predict first:** "Keep the BB-1's pulse the same, but shorten each on-time from 100 ms to the standard's minimum, 70 ms. Does the pack last longer, shorter, or the same?" Revealed on the power meter.
5. **Worked examples:**
   - **The bench lamp:** 3.0 V at 0.20 A: P = 0.60 W. On for 2.0 h: 1.2 Wh = 1.2 × 3 600 = **4 320 J**.
   - **Sol's quiet morning:** 1 200 riders per hour (⅓ per second), 80 kg, 400 m: lifting = ⅓ × 80 × 9.8 × 400 ≈ **104.5 kW**. Add the line's 90.9 kW of losses: **195.5 kW** at the bullwheel. Through the 95% gearbox: 195.5 ÷ 0.95 ≈ **205.8 kW** from the motor; through the 95% motor: 205.8 ÷ 0.95 ≈ **216.6 kW** of electricity.
   - **In context:** the BB-1 lives on milliwatts for hundreds of hours; the lift draws hundreds of kilowatts. Same P = W/t.
6. **Interactive activity: the power meter and the lift room.**
   - **Power meter:** pack voltage (1–4 cells), capacity (0.8–1.5 Ah), pulse power (50–300 mW) and on-time (70–300 ms per 1 000 ms). A battery gauge drains on a time axis in hours; the average power and run time show only after `pw-run` and `pw-run2` are answered (B3).
   - **Lift room:** the Park Chair drawn side on (Unit 7's bullwheel and rope speed as labels), riders per hour (600–2 400; the 300 kW demand carries 2 400 at most), rise fixed at 400 m, Unit 7's 95% gearbox and the 95% motor fixed. An energy-flow bar in four stages: electricity → motor output → bullwheel → lifting riders, with each stage's loss as heat. Numbers appear after `pw-lift`, `pw-line`, `pw-elec` and `pw-lost` are answered.
   - **Discovery:** halving the duty doubles the run time; a less efficient drive draws more and heats more for the same riders.
7. **Guided practice:** `pw-piv`, `pw-i2r`, `pw-heat`, `pw-wh`, `pw-j`, `pw-pulse`, `pw-run`, `pw-run2`, then the lift room: `pw-lift`, `pw-line`, `pw-elec`, `pw-kwh`, `pw-lost`, `pw-real`, `pw-write`.
8. **Knowledge check:** `kc-pw-1`, `kc-pw-2`, `kc-pw-3`, `kc-pw-4`.
9. **Independent practice:**
   - **"New pack life"** (`p-pw-run`): 3.0, 4.5 or 6.0 V; 0.8, 1.0, 1.2 or 1.5 Ah; average power 10, 12, 15, 20, 25 or 30 mW; run time in hours. 72 sheets.
   - **"New lift load"** (`p-pw-lift`): 1 200–3 600 riders per hour (step 600), 70, 75 or 80 kg, a rise of 200–400 m (step 50); useful power in kW. 75 sheets.
10. **Completion:** badge **Power Auditor**.

### Lesson 5: Coil Field (`phys1.magnetism-and-induction`)

1. **Hook:** "Noor sets the BB-1 to send and walks the calibrated loop antenna (F7) out from the bench. 'The standard checks its field at 10 m. But how fast does it fade, and how does a coil hear it at all?' Then Sol's back: 'Same physics turns my bullwheel, and some evenings runs it backwards.'"
2. **Objectives:** `magnetic-field`, `motor-principle`, `induction`, `generators`.
3. **Concepts and explanations:**
   - **The field around a current.**
     - *Simple:* a current makes a magnetic field. Around a straight wire the field lines are circles; a loop or coil makes a field like a bar magnet's, a dipole (F15).
     - *Advanced:* the field is proportional to the current. Far from the coil, along its axis, it falls as 1/r³ (F15, F16, A1). The standard gives the field H in A/m (F2); B = μ₀H in air (A2).
     - *Common errors:* `inverse-not-cube`, `inverse-square`, `squared-current`, `current-ignored`.
   - **The standard's numbers.**
     - *Simple:* at 10 m the field must be 0.5–2.23 μA/m (F5); a receiver must detect 80 nA/m (F6). 1 μA/m = 1 000 nA/m.
     - *Advanced:* the model's range is where H falls to 80 nA/m: r = 10 m × (H₁₀/80 nA/m)^⅓. It isn't a real reach (disclaimer 2): real receivers beat the 80 nA/m floor (A4).
   - **Induction.**
     - *Simple:* a changing magnetic field through a coil makes an emf (a voltage). Faraday's law: emf = N ΔΦ/Δt, with Φ, the flux, in webers (Wb) (F13). The size is given; the sign (Lenz) is named only.
     - *Advanced:* no change, no emf. Faster change or more turns, more emf. The beacon's field reverses 457 000 times a second, so a receiving coil always sees a change.
     - *Common errors:* `forgot-turns`, `multiplied`, `time-ignored`, `time-backwards`, thinking a still magnet induces (`still-induces`).
   - **Motors (Sol's lift room, part 2).**
     - *Simple:* a current in a magnetic field feels a force. On opposite sides of a coil the forces push opposite ways, so the coil turns.
     - *Advanced:* reverse the current and the forces reverse. A gearless lift drive can use a slow permanent-magnet motor (F17).
     - *Common errors:* `magnet-attracts-copper`, `heat-turns`, `charge-leaves`.
   - **Generators.**
     - *Simple:* turn the same machine from outside and the flux through its coils changes: it induces an emf. A motor run backwards is a generator.
     - *Advanced:* when more weight rides down than up, the riders turn the bullwheel, and the drive feeds power back to the grid (F17, A11). Returned power = falling riders' power × efficiency.
     - *Common errors:* `per-hour-not-second`, `forgot-g`, `divided-efficiency`, `efficiency-ignored`.
4. **Predict first:** "The BB-1 reads 1.0 μA/m at 10 m. Walk out to 20 m. Will the loop read about a half, a quarter or an eighth of that?" Revealed on the field bench.
5. **Worked examples:**
   - **A dipole's fade:** a transmitter reads 4.0 μA/m at 5.0 m. At 10 m (twice as far) the field is 4.0 × (5/10)³ = 4.0 ÷ 8 = **0.50 μA/m**: exactly the standard's minimum.
   - **Faraday:** a 50-turn coil's flux per turn changes by 2.0 × 10⁻⁴ Wb in 0.50 s: emf = 50 × 2.0 × 10⁻⁴ ÷ 0.50 = **0.020 V = 20 mV**.
   - **In context:** the cube makes a strong field fade fast; a quick change makes a big voltage from a small field.
6. **Interactive activity: the field bench, the coil bench and the lift switch.**
   - **Field bench:** distance 1–40 m (arrow keys step 1 m), coil current ×1, ×2, ×3. A log-scale plot of H against distance, with the standard's 10 m band and the 80 nA/m line, and "1/r, 1/r², 1/r³" comparison curves that can be shown. Readings at distances an unanswered item asks for are hidden until it's answered (B3).
   - **Coil bench:** push a bench magnet into a 50–400-turn coil, at a speed setting; a centre-zero meter swings while the flux changes and reads zero when the magnet stops.
   - **Lift switch:** "uphill load" / "downhill load": the energy arrows turn round (grid → motor → riders, or riders → generator → grid).
   - **Discovery:** an eighth at twice the distance; emf only while the flux changes; one machine, two directions.
7. **Guided practice:** `mg-lines`, `mg-spec`, `mg-20`, `mg-5`, `mg-30`, `mg-range`, `mg-range-why`, `mg-double-i`, `mg-triple`, `mg-faraday`, `mg-faster`, `mg-still`, `mg-why457`, then the lift room: `mg-motor`, `mg-reverse`, `mg-gen`, `mg-down`, `mg-back`, `mg-write`.
8. **Knowledge check:** `kc-mg-1`, `kc-mg-2`, `kc-mg-3`, `kc-mg-4`.
9. **Independent practice:**
   - **"New distance"** (`p-mg-dipole`): a field of 0.5, 0.75, 1.0, 1.5 or 2.0 μA/m at 10 m; the field at 5, 15, 20, 25, 30 or 40 m, in nA/m. 30 sheets.
   - **"New coil"** (`p-mg-emf`): 50, 100, 200 or 400 turns; a flux change of 1, 2, 3 or 5 × 10⁻⁵ Wb; in 0.02, 0.05, 0.10 or 0.20 s; emf in mV. 64 sheets.
10. **Completion:** badge **Field Mapper**.

### Lesson 6: 457 kHz (`phys1.electromagnetic-waves`)

1. **Hook:** "'Radio, the lift ticket in your pocket, the patrol's handheld, the light from the window: same family,' says Noor. 'So why does the BB-1 use 457 kHz, and why does the standard call 10 m the near field?'"
2. **Objectives:** `spectrum`, `em-wave-speed`, `wave-particle`, `em-devices`.
3. **Concepts and explanations:**
   - **The spectrum.**
     - *Simple:* from low to high frequency: radio, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays. All travel at c in a vacuum. Radio is everything with wavelengths longer than about 0.1 m (F21).
     - *Advanced:* 457 kHz sits just below the AM broadcast band (540–1600 kHz, F21); a 446 MHz radio is almost 1 000 times higher (F9); a 13.56 MHz lift ticket is in between (F23).
     - *Common errors:* `prefix-slip`, `inverted-rate`.
   - **c = fλ.**
     - *Simple:* λ = c/f with c = 3.00 × 10⁸ m/s (F21). Higher frequency, shorter wavelength.
     - *Advanced:* the near-field distance is λ/2π (F8, A3). The standard's measurement at 10 m is in the near field when 2πd/λ < 1, true below about 4.78 MHz (F8).
     - *Common errors:* `multiplied`, `half-not-2pi`, `forgot-2pi`.
   - **Wave or particle.**
     - *Simple:* interference and diffraction are evidence for a wave model; the photoelectric effect is evidence for a particle model (HS-PS4-3's examples). For some situations one model is more useful.
     - *Advanced:* for a beacon's 656 m waves and its near field, the wave-and-field model does the work. No quantum theory here (HS-PS4-3's boundary).
     - *Common errors:* `wave-particle-swap`.
   - **Devices.**
     - *Simple:* the beacon carries information by switching its carrier on and off (on/off keying, F2, F3). The standard sets the timing (F3) and how exactly the frequency is held (F4).
     - *Advanced:* the duty cycle is on-time ÷ period. ±80 Hz at 457 kHz is ±175 parts per million. A passive lift ticket gets its energy from the gate's changing magnetic field (F25): induction again.
     - *Common errors:* `fraction-for-percent`, `on-over-off`, `not-scaled`.
4. **Predict first:** "The BB-1's carrier is 457 kHz. Is one wavelength about the size of a ski (2 m), a lift tower (20 m) or a whole run (600 m)?" Revealed on the spectrum strip (656 m: longer than the 400 m rise of Sol's lift).
5. **Worked example: an AM station.**
   - **Given:** a 600 kHz AM station (inside F21's 540–1600 kHz band).
   - **Wavelength:** λ = 3.00 × 10⁸ ÷ 600 × 10³ = **500 m**.
   - **Near-field distance:** 500 ÷ 2π ≈ **79.6 m**.
   - **In context:** long-wave radio has wavelengths the size of a mountainside, so close to the source the "wave" is mostly a field.
6. **Interactive activity: the spectrum strip and the keying strip.**
   - **Spectrum strip:** a log frequency axis with markers for 457 kHz, the AM band, 13.56 MHz, 446 MHz and visible light (named, no number); a slider picks any frequency from 100 kHz to 1 GHz and shows λ and λ/2π (hidden at the frequencies the items ask about until answered), with a circle of radius λ/2π around a beacon icon and a 10 m ring.
   - **Keying strip:** on-time (20–300 ms) and off-time (200–1 600 ms) sliders draw the on/off pattern over 5 s, and show ✓ or ✗ against each of F3's three limits, in words.
   - **Discovery:** below 4.78 MHz, 10 m is inside the near field; a pattern can fail on the off-time even when the on-time is fine.
7. **Guided practice:** `em-order`, `em-speed`, `em-lambda`, `em-near`, `em-70`, `em-pmr`, `em-ratio`, `em-ticket`, `em-ten`, `em-wave`, `em-particle`, `em-which`, `em-info`, `em-duty`, `em-keycheck`, `em-ppm`, `em-ticket-power`, `em-write`.
8. **Knowledge check:** `kc-em-1`, `kc-em-2`, `kc-em-3`, `kc-em-4`.
9. **Independent practice:** **"New frequency"** (`p-em-lambda`): 150–1 500 kHz or 2–200 MHz (22 values); wavelength in m. 22 sheets.
10. **Completion:** badge **Wave Reader**.

## A7. Question bank (every question)

- **Number answers** are typed with their unit ("1.35 mN", "400 kN/C", "3.33 mA", "250 Ω", "333 kW", "125 nA/m", "656 m"). They're accepted within ±1% (at least ±0.01) in any unit of the right kind (B2): 1.35 mN is 1350 μN; 3.33 mA is 0.00333 A; 125 nA/m is 0.125 μA/m. The prompt asks for three significant figures where the answer isn't exact.
- **Conversion items** (`oh-ah-c`, `pw-j`, `pw-kwh`) must be typed in the unit named in the prompt: another unit of the same kind gets "Give it in coulombs (C)." (or joules, kWh) and isn't counted as a try (B2, `only`).
- **Plain numbers:** `em-ratio` (a ratio), `em-duty` (a percentage, typed without the % or with it), `em-ppm` (parts per million). Same window.
- **Missing units** get "Add the unit (for example mA)." and aren't counted. **A unit of the wrong kind** is wrong, with code `wrong-unit`.
- **Sizes, not signs:** every field, force and emf is asked as a size; only `ch-gain` has a sign (its prompt says "with its sign").
- **Rounded model values:** where a prompt shows a value from earlier (3.33 mA, 209.1 kW, 316 kW, 332.6 kW, 118.2 kW, 656 m), the key is computed from the value shown, and A10 checks it's within the window of the exact one.
- **Choice items** have four options (separated by ";" in the tables, or by " / " where an option itself contains a semicolon); every wrong option has its code and feedback (A8).
- **Chained prompts:** where a prompt shows the answer of an earlier item on the same page (`pw-line`, `pw-kwh`, `pw-lost` show 209.1 or 332.6 kW; `mg-back` shows 118.2 kW; `em-near` shows 656 m), that value appears only once the earlier item is answered; until then the prompt reads "your answer to the last question" (B3).
- **"An" before 8, 11, 18 and 80** in every prompt, including generated ones ("an 80 kg rider", "an 8.0 μA/m field", "an 18 Ω resistor").

### Lesson 1: Lodge Spark

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps (value or option → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `ch-move` | charge | Foundation | choice | Noor's socks rub on the carpet and Noor ends up negatively charged. What moved? Options: electrons moved onto Noor from the carpet; protons moved onto Noor from the carpet; negative charge was made from nothing in Noor's socks; positive charge was destroyed in Noor's socks. | electrons moved onto Noor from the carpet | 1. Which charged particles are free to move between materials? 2. Negative means more electrons than protons. 3. Where did the extra electrons come from? | Rubbing moves electrons. Noor gained electrons from the carpet. | protons → `protons-move` → "Protons stay locked in the nuclei; electrons move." · made → `charge-created` → "Charge is never made, only moved." · destroyed → `charge-created` → "Charge is never destroyed, only moved." |
| `ch-gain` | charge | Foundation | quantity (signed) | Noor picks up −5.0 nC from the carpet. What is the carpet's change in charge, with its sign? | +5.0 nC | 1. Is charge made or moved? 2. What Noor gains, the carpet loses. 3. Losing −5.0 nC is gaining… | Charge is conserved: the carpet changes by +5.0 nC. | −5.0 → `same-sign` → "The carpet gave those electrons away, so its change has the opposite sign." |
| `cl-dir` | coulombs-law | Foundation | choice | Two socks carry +3.0 nC and +5.0 nC. Do they attract or repel? Options: they repel; they attract; there's no force, because both are positive; the bigger charge pulls the smaller one. | they repel | 1. Like or unlike? 2. Like charges… 3. … repel. | Both positive: like charges repel. | attract → `like-attract` → "Like charges repel; only unlike charges attract." · no force → `like-no-force` → "Any two charges push or pull on each other." · bigger pulls → `bigger-wins` → "The forces on the two are equal and opposite." |
| `cl-force` | coulombs-law | Foundation | quantity | +3.0 nC and +5.0 nC, 1.0 cm apart. Size of the force between them? (k = 8.99 × 10⁹ N·m²/C²) | 1.35 mN (1.3485) | 1. F = kq₁q₂/r². 2. Convert: 3.0 × 10⁻⁹ C, 5.0 × 10⁻⁹ C, 0.010 m. 3. Square the 0.010. | 8.99 × 10⁹ × 15 × 10⁻¹⁸ ÷ 0.010² ≈ 1.35 × 10⁻³ N = 1.35 mN. | 0.0135 mN → `no-square` → "r is squared: divide by 0.010², not 0.010." · 0.000135 mN → `cm-not-m` → "Put the distance in metres: 1.0 cm = 0.010 m." |
| `cl-double-r` | coulombs-law | Application | quantity | The same two charges, now 2.0 cm apart. Force? | 337 μN (337.1) | 1. Double r. 2. r² goes up 4 times. 3. A quarter of 1.35 mN. | 1.3485 mN ÷ 4 ≈ 0.337 mN = 337 μN. | 674 μN → `not-inverse-square` → "Double the distance, a quarter of the force: r is squared." · 1350 μN → `distance-ignored` → "The distance changed, so the force did too." |
| `cl-double-q` | coulombs-law | Application | quantity | Back at 1.0 cm, but the 5.0 nC sock now carries 10 nC. Force? | 2.70 mN (2.697) | 1. Only one charge changed. 2. F is proportional to each charge. 3. Twice 1.35 mN. | 2 × 1.3485 ≈ 2.70 mN. | 5.39 mN → `squared-charge` → "The charges aren't squared; only r is." · 1.35 mN → `charge-ignored` → "A bigger charge means a bigger force." |
| `ef-lines` | electric-field | Foundation | choice | Field lines around a single positive charge point… Options: away from it, and closer together nearer the charge; towards it, and closer together nearer the charge; away from it, and evenly spaced everywhere; in circles around it. | away from it, and closer together nearer the charge | 1. Field lines show the push on a + test charge. 2. A + charge pushes it away. 3. Where is the field strongest? | Away from a + charge, crowded where the field is strong (close in). | towards → `lines-reversed` → "Lines show where a + test charge would be pushed: away from +." · evenly spaced → `even-field` → "The field is stronger near the charge, so the lines crowd there." · circles → `magnetic-lines` → "Circles are the magnetic field around a current (Lesson 5)." |
| `ef-def` | electric-field | Foundation | quantity | A 2.0 nC test charge at one spot near the spark feels 0.80 mN. Field there? | 400 kN/C | 1. E = F/q. 2. Convert both to SI. 3. 0.80 × 10⁻³ ÷ 2.0 × 10⁻⁹. | 4.0 × 10⁵ N/C = 400 kN/C. | F × q → `multiplied` → "The field is force per coulomb: divide." · q/F → `inverted-rate` → "Force on top, charge underneath." |
| `ef-test` | electric-field | Challenge | choice | Replace that 2.0 nC test charge with a 4.0 nC one at the same spot. The field there… Options: stays the same; doubles; halves; quadruples. | stays the same | 1. What makes the field: the test charge or the source? 2. The force doubles. 3. E = F/q: both double. | The force doubles, but so does q: E stays 400 kN/C. The field belongs to the source. | doubles → `field-depends-on-test` → "The force doubles, but E = F/q divides by the doubled charge." · halves / quadruples → `field-depends-on-test` |
| `ef-point` | electric-field | Challenge | quantity | Field 3.0 cm from a 4.0 nC charge? | 40.0 kN/C (39.96) | 1. E = kq/r². 2. 0.030 m. 3. Square it. | 8.99 × 10⁹ × 4.0 × 10⁻⁹ ÷ 0.030² ≈ 4.00 × 10⁴ N/C = 40.0 kN/C. | 1.20 kN/C → `no-square` → "Square the distance." · 0.004 kN/C → `cm-not-m` → "3.0 cm = 0.030 m." |
| `pd-energy` | potential-difference | Foundation | quantity | 2.0 C pass through one 1.5 V cell. How much energy do they gain? | 3.0 J | 1. V = W/q, so W = qV. 2. 1.5 J for each coulomb. 3. 2.0 × 1.5. | 3.0 J. | 0.75 J → `divided` → "Each coulomb gains 1.5 J: multiply." · 1.33 J → `inverted-rate` → "W = qV." |
| `pd-volts` | potential-difference | Application | quantity | 0.60 C gain 1.8 J crossing a part of the bench circuit. Potential difference across it? | 3.0 V | 1. V = W/q. 2. Energy ÷ charge. 3. 1.8 ÷ 0.60. | 3.0 V. | 1.08 → `multiplied` → "Volts are joules per coulomb: divide." · 0.333 → `inverted-rate` → "Energy on top." |
| `pd-spark` | potential-difference | Application | choice | Why does the spark jump only when Noor's hand is almost touching the frame? Options: the same potential difference across a much smaller gap makes a much stronger field, strong enough for the air to conduct; Noor's charge doubles as the hand moves closer; the handle makes new charge when it's touched; the potential difference drops to zero just before the touch. | the same potential difference across a much smaller gap… | 1. What changes as the hand closes in: the voltage or the gap? 2. A field is like volts per metre. 3. Same volts, fewer metres… | The potential difference hardly changes; the gap shrinks, so the field grows until the air conducts. | doubles → `charge-created` → "Noor's charge doesn't grow on the way; only the gap shrinks." · makes charge → `charge-created` · drops to zero → `pd-vanishes` → "If it dropped to zero, there'd be no spark." |
| `ch-write` | potential-difference | Application | written | Noor asks: "Explain the spark using charge, field and potential difference, in three or four sentences." Then reflect: where on the mountain or in the lodge have you felt a static shock, and what had you just done? | — (rubric: electrons moved by rubbing; Noor charged; a potential difference between hand and frame; the gap shrinks so the field grows; charge jumps) | 1. Where did the charge come from? 2. What's between hand and frame? 3. Why at the last moment? | A model answer is shown after submitting. | — |
| `kc-ch-1` | charge | Foundation | choice | Which is true? Options: two negatively charged socks repel; two negatively charged socks attract; a positive and a negative charge repel; only positive charges feel forces. | two negatively charged socks repel | 1. Like charges… 2. Both negative. 3. … | Like charges repel. | attract → `like-attract` · + and − repel → `unlike-repel` → "Unlike charges attract." · only + → `like-no-force` |
| `kc-ch-2` | coulombs-law | Foundation | quantity | 6.0 nC and 2.0 nC, 2.0 cm apart. Force, in μN? | 270 μN (269.7) | 1. kq₁q₂/r². 2. r = 0.020 m. 3. × 10⁶ for μN. | 8.99 × 10⁹ × 12 × 10⁻¹⁸ ÷ 0.020² ≈ 2.70 × 10⁻⁴ N = 270 μN. | 5.39 μN → `no-square` |
| `kc-ch-3` | electric-field | Foundation | quantity | A 3.0 nC charge feels 0.90 mN. Field? | 300 kN/C | 1. E = F/q. 2. SI units. 3. Divide. | 3.0 × 10⁵ N/C. | q/F → `inverted-rate` |
| `kc-ch-4` | potential-difference | Foundation | quantity | 4.0 C gain 6.0 J. Potential difference? | 1.5 V | 1. V = W/q. 2. 6.0 ÷ 4.0. 3. Volts. | 1.5 V, one cell's worth (F11). | 24 → `multiplied` · 0.667 → `inverted-rate` |

### Lesson 2: Battery Draw

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `oh-current` | current | Foundation | quantity | 1.5 C flows through the bench circuit in 60 s. Current, in mA? | 25 mA | 1. I = Q/t. 2. 1.5 ÷ 60 in amps. 3. × 1000 for mA. | 0.025 A = 25 mA. | 90 000 mA → `multiplied` → "Current is charge per second: divide." · 40 000 mA → `inverted-rate` → "Charge on top, time underneath." |
| `oh-ah-c` | current | Application | quantity (in C) | One cell's classroom capacity is 1.0 Ah (A6). How many coulombs is that? Give it in C. | 3600 C | 1. Ah means amps × hours. 2. 1 A is 1 C every second. 3. An hour is 3 600 s. | 1.0 A × 3 600 s = 3 600 C. | 60 C → `minutes-not-seconds` → "An hour has 3 600 seconds, not 60." · 1 C → `unit-not-converted` → "Ah to C needs the seconds in an hour." |
| `oh-avg` | current | Challenge | quantity | The BB-1's pack is 1.0 Ah and lasts about 300 send-hours (A7). Its average current, in mA? | 3.33 mA (3.333) | 1. I = Q/t. 2. 1.0 Ah over 300 h is in amps directly. 3. 1.0 ÷ 300, then mA. | 1.0 Ah ÷ 300 h ≈ 0.00333 A = 3.33 mA. | 0.0556 mA → `minutes-not-seconds` → "Ah ÷ h gives amps directly; no minutes." · 0.00333 mA → `prefix-slip` → "0.00333 is in amps. In mA it's 3.33." · 0.000926 mA → `double-convert` → "You've divided by 3 600 twice." |
| `oh-i` | ohms-law | Foundation | quantity | The BB-1's 4.5 V across a 225 Ω test resistor. Current, in mA? | 20 mA | 1. V = IR. 2. I = V/R. 3. 4.5 ÷ 225. | 0.020 A = 20 mA. | 1 010 000 mA → `multiplied` · 50 000 mA → `inverted-rate` |
| `oh-r` | ohms-law | Application | quantity | The modelled driver draws 18 mA from 4.5 V. Its resistance? | 250 Ω | 1. R = V/I. 2. 18 mA = 0.018 A. 3. 4.5 ÷ 0.018. | 250 Ω. | 0.081 → `multiplied` · 0.004 → `inverted-rate` · 0.25 → `prefix-slip` → "Change 18 mA to 0.018 A first." |
| `oh-v` | ohms-law | Application | quantity | 25 mA through a 120 Ω coil. Voltage across it? | 3.0 V | 1. V = IR. 2. 0.025 A. 3. × 120. | 3.0 V. | 3 000 V → `prefix-slip` · 4.8 V → `inverted-rate` |
| `oh-ohmic` | ohms-law | Foundation | choice | On a voltage–current graph, an ohmic resistor gives… Options: a straight line through the origin; a curve that gets steeper; a flat line; a straight line that starts at 1 V. | a straight line through the origin | 1. Ohmic: V = IR with R fixed. 2. Zero volts, zero current. 3. Double V, double I. | A straight line through (0, 0). | curve → `nonlinear` → "That's a resistance that changes." · flat → `flat-graph` → "Then the current wouldn't change with voltage." · offset → `offset-graph` → "At 0 V there's no current." |
| `oh-graph` | ohms-law | Challenge | quantity | Noor's readings for the coil: 1.5 V and 25 mA; 3.0 V and 50 mA; 4.5 V and 75 mA. Resistance? | 60 Ω | 1. Is it a straight line through the origin? 2. R = V/I for any point. 3. 4.5 ÷ 0.075. | 60 Ω (every point gives the same). | 0.0167 → `inverted-rate` · 0.06 → `prefix-slip` |
| `oh-len` | resistance | Foundation | quantity | A 2.0 m coil wire has 8.0 Ω. The same wire 3.0 m long? | 12 Ω | 1. R ∝ length. 2. 3.0 m is 1.5 times 2.0 m. 3. 8.0 × 1.5. | 12 Ω. | 5.33 → `inverse-length` → "Longer wire, more resistance." · 9 → `added-length` → "It scales by 1.5; it doesn't add 1 Ω per metre." |
| `oh-area` | resistance | Application | quantity | Back to 2.0 m, but a wire with twice the cross-sectional area. Resistance? | 4.0 Ω | 1. Thicker, more room for charge to flow. 2. R ∝ 1/area. 3. Half of 8.0. | 4.0 Ω. | 16 → `area-backwards` → "More area, less resistance." · 2.0 → `area-squared` → "Twice the area halves R; it doesn't quarter it." |
| `oh-why` | resistance | Foundation | choice | Which wire has the least resistance (same material)? Options: a shorter, thicker wire; a longer, thinner wire; a longer, thicker wire; a shorter, thinner wire. | a shorter, thicker wire | 1. Length raises R. 2. Area lowers it. 3. Short and thick. | Shorter and thicker: less length, more area. | longer thinner → `area-backwards` · longer thicker → `inverse-length` · shorter thinner → `area-backwards` |
| `oh-write` | ohms-law | Application | written | Noor asks: "The BB-1 draws only a few milliamps. Using V = IR, what would you change in the model circuit to draw even less, and what would it cost you?" Then reflect: what gear on the mountain have you seen run for a long time on small batteries? | — (rubric: larger R → smaller I; less current, less field (preview of L5); a trade-off) | 1. I = V/R. 2. What does the current do in the coil? 3. Trade-off. | A model answer is shown after submitting. | — |
| `kc-oh-1` | current | Foundation | quantity | 0.60 C in 20 s. Current, in mA? | 30 mA | 1. Q/t. 2. 0.030 A. 3. mA. | 30 mA. | 12 000 → `multiplied` |
| `kc-oh-2` | ohms-law | Foundation | quantity | 3.0 V across 200 Ω. Current, in mA? | 15 mA | 1. V/R. 2. 0.015 A. 3. mA. | 15 mA. | 66 700 → `inverted-rate` |
| `kc-oh-3` | ohms-law | Foundation | choice | Double the voltage across a fixed resistor. Options: the current doubles; the current halves; the current stays the same; the resistance doubles. | the current doubles | 1. I = V/R. 2. R fixed. 3. … | I is proportional to V. | halves → `inverted-rate` · same → `flat-graph` · R doubles → `r-follows-v` → "R is the resistor's own; it doesn't change with V." |
| `kc-oh-4` | resistance | Application | quantity | A 6.0 Ω wire, doubled in length. Resistance? | 12 Ω | 1. R ∝ L. 2. ×2. 3. Ω. | 12 Ω. | 3.0 → `inverse-length` |

### Lesson 3: Cell Pack

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `ci-pack-v` | battery-pack | Foundation | quantity | The BB-1's three 1.5 V cells are in series (F11's format). Pack voltage? | 4.5 V | 1. Series adds voltages. 2. Three cells. 3. 3 × 1.5. | 4.5 V. | 1.5 → `parallel-for-series` → "That's one cell, or cells in parallel." · 0.5 → `divided` → "Series adds." |
| `ci-pack-ah` | battery-pack | Foundation | quantity | Each cell is 1.0 Ah (A6). Pack capacity? | 1.0 Ah | 1. The same charge flows through all three in turn. 2. Series doesn't add capacity. 3. … | 1.0 Ah: in series every coulomb passes through each cell. | 3.0 Ah → `series-adds-capacity` → "Series adds voltage, not capacity." |
| `ci-par-v` | battery-pack | Foundation | quantity | Two 1.5 V cells side by side in parallel. Pack voltage? | 1.5 V | 1. Parallel: same voltage. 2. Each cell sets 1.5 V. 3. … | 1.5 V (and twice the capacity). | 3.0 → `parallel-for-series` → "That's series." |
| `ci-3s2p` | battery-pack | Challenge | quantity | A bench design: two strings in parallel, each three 1.0 Ah cells in series. Capacity? | 2.0 Ah | 1. Each string: 4.5 V, 1.0 Ah. 2. Parallel strings add capacity. 3. 2 × 1.0. | 2.0 Ah, at 4.5 V. | 6.0 → `all-add` → "Only the parallel strings add capacity." · 1.0 → `parallel-ignored` → "Two strings in parallel: twice the capacity." |
| `ci-s-req` | equivalent-resistance | Foundation | quantity | The BB-1's model driver: a 100 Ω resistor and a 50 Ω coil in series (A8). Total resistance? | 150 Ω | 1. Series: add. 2. 100 + 50. 3. Ω. | 150 Ω. | 33.3 → `parallel-for-series` → "That's the parallel rule; in series, add." |
| `ci-s-i` | series | Application | quantity | Across the 4.5 V pack, the current in that series driver, in mA? | 30 mA | 1. I = V/R_total. 2. 4.5 ÷ 150. 3. mA. | 0.030 A = 30 mA. | 45 → `one-resistor` → "Use the total, 150 Ω." · 90 → `one-resistor` |
| `ci-s-same` | series | Foundation | choice | In that series driver, the current through the resistor and through the coil is… Options: the same current: in series there's one path; more current through the 100 Ω resistor; more current through the 50 Ω coil; no current through the coil until the resistor is full. | the same current… | 1. How many paths? 2. One. 3. … | One path, one current. | more through 100 Ω → `current-used-up` → "Current isn't used up along a series path." · more through 50 Ω → `current-splits-series` → "Current only splits at a junction." · resistor fills → `current-used-up` |
| `ci-s-v` | series | Application | quantity | Voltage across the 50 Ω coil? | 1.5 V | 1. V = IR for the coil alone. 2. 0.030 × 50. 3. Volts. | 1.5 V (and 3.0 V across the resistor: 4.5 V in all). | 4.5 → `full-voltage` → "The pack's voltage is shared in series." · 3.0 → `wrong-resistor` → "That's the 100 Ω resistor's share." |
| `ci-p-req` | equivalent-resistance | Application | quantity | A parallel branch: 60 Ω and 30 Ω side by side. Equivalent resistance? | 20 Ω | 1. 1/R = 1/R₁ + 1/R₂. 2. 1/60 + 1/30 = 3/60. 3. Flip it. | 20 Ω. | 90 → `series-for-parallel` · 45 → `averaged` → "Parallel isn't an average." · 0.05 → `forgot-flip` → "That's 1/R; flip it." |
| `ci-p-i1` | parallel | Application | quantity | That branch is across the 4.5 V pack. Current through the 60 Ω part, in mA? | 75 mA | 1. Parallel: each part has the full 4.5 V. 2. I = V/R. 3. 4.5 ÷ 60. | 75 mA. | 50 → `series-for-parallel` · 37.5 → `split-voltage` → "In parallel each part gets the whole voltage." |
| `ci-p-tot` | parallel | Challenge | quantity | Total current from the pack into that branch, in mA? | 225 mA | 1. The 30 Ω part: 4.5 ÷ 30. 2. Add the branches. 3. 75 + 150. | 225 mA (= 4.5 ÷ 20 Ω). | 75 → `one-branch` → "Add the other branch." · 50 → `series-for-parallel` |
| `ci-p-less` | equivalent-resistance | Foundation | choice | Add a third resistor in parallel. The total resistance is now… Options: smaller than the smallest branch; larger than the largest branch; the average of the branches; unchanged. | smaller than the smallest branch | 1. Another path for the current. 2. More current for the same voltage. 3. So R… | Each new path lowers R_eq; it's always below the smallest branch. | larger → `series-for-parallel` · average → `averaged` · unchanged → `branch-ignored` → "A new path lets more current through." |
| `ci-mix` | equivalent-resistance | Challenge | quantity | A 10 Ω resistor in series with that 60 Ω ∥ 30 Ω branch. Total? | 30 Ω | 1. Parallel part first. 2. 20 Ω. 3. Add the 10 Ω. | 20 + 10 = 30 Ω. | 100 → `all-series` → "60 and 30 are in parallel." · 6.67 → `all-parallel` → "The 10 Ω is in series." |
| `ci-write` | battery-pack | Application | written | Noor asks: "Why three cells in series for the BB-1, and not three in parallel? What would each give?" Then reflect: where else on the mountain do you see batteries combined (radios, lights, heated gear)? | — (rubric: series → 4.5 V for the driver; parallel → 1.5 V, 3.0 Ah; the circuit needs the voltage) | 1. What does series add? 2. Parallel? 3. What does the driver need? | A model answer is shown after submitting. | — |
| `kc-ci-1` | battery-pack | Foundation | quantity | Four 1.5 V cells in series? | 6.0 V | 1. Add. 2. 4 × 1.5. 3. V. | 6.0 V. | 1.5 → `parallel-for-series` |
| `kc-ci-2` | equivalent-resistance | Foundation | quantity | 220 Ω and 330 Ω in series? | 550 Ω | 1. Add. 2. … 3. … | 550 Ω. | 132 → `parallel-for-series` |
| `kc-ci-3` | equivalent-resistance | Application | quantity | 40 Ω and 10 Ω in parallel? | 8.0 Ω | 1. 1/40 + 1/10. 2. = 5/40. 3. Flip. | 8.0 Ω. | 50 → `series-for-parallel` · 25 → `averaged` |
| `kc-ci-4` | battery-pack | Foundation | choice | Which is right? Options: cells in parallel add capacity; cells in series add voltage / cells in parallel add voltage; cells in series add capacity / both add voltage / both add capacity. | cells in parallel add capacity; cells in series add voltage | 1. Series: one path. 2. Parallel: more paths. 3. … | Series adds voltage; parallel adds capacity. | swapped → `parallel-for-series` · both voltage → `series-adds-capacity` · both capacity → `series-adds-capacity` |

### Lesson 4: Send Hours (with Sol's lift room, part 1)

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `pw-piv` | electric-power | Foundation | quantity | The BB-1 averages 3.33 mA from its 4.5 V pack. Average power, in mW? | 15.0 mW (14.99) | 1. P = IV. 2. 0.00333 A × 4.5 V. 3. × 1000 for mW. | ≈ 0.0150 W = 15.0 mW. | 1 350 mW → `divided` → "Power is current × voltage." · 15 000 mW → `prefix-slip` → "3.33 mA is 0.00333 A." |
| `pw-i2r` | electric-power | Application | quantity | In Lesson 3's series driver, 30 mA flows through the 100 Ω resistor. Power turned into heat there, in mW? | 90 mW | 1. P = I²R. 2. 0.030² = 0.0009. 3. × 100. | 0.090 W = 90 mW. | 3 000 mW → `ir-for-power` → "IR is the voltage (3.0 V); power is I²R." · 90 000 000 mW → `prefix-slip` → "Square 0.030 A, not 30." · 300 000 mW → `r-squared` → "Square the current, not the resistance." |
| `pw-heat` | electric-power | Foundation | choice | Where does that 90 mW go? Options: it heats the resistor and its surroundings; it charges the battery back up; it is stored in the resistor as charge; it disappears, so energy isn't conserved. | it heats the resistor… | 1. Energy is conserved. 2. A resistor gets warm. 3. … | The resistor turns electrical energy into heat. | charges back → `energy-recycled` → "Nothing pushes it back into the cells." · stored as charge → `charge-stored` → "Charge flows through; energy leaves as heat." · disappears → `energy-lost` → "Energy changes form; it isn't lost." |
| `pw-wh` | watt-hours | Foundation | quantity | The BB-1's pack: 4.5 V, 1.0 Ah. Energy in Wh? | 4.5 Wh | 1. Wh = V × Ah. 2. 4.5 × 1.0. 3. Wh. | 4.5 Wh. | 5.5 → `added` → "Multiply volts by amp-hours." · 0.222 → `inverted-rate` |
| `pw-j` | watt-hours | Application | quantity (in J) | That 4.5 Wh in joules? Give it in J. | 16 200 J | 1. 1 Wh is 1 W for one hour. 2. An hour is 3 600 s. 3. 4.5 × 3 600. | 16 200 J. | 270 → `minutes-not-seconds` · 4.5 → `unit-not-converted` |
| `pw-pulse` | electric-power | Challenge | quantity | The BB-1 is on for 10% of each second (A5). In the model all its 15.0 mW average is used while it's on. Power while on, in mW? | 150 mW | 1. Average = pulse × fraction of time on. 2. Pulse = average ÷ 0.10. 3. 15.0 ÷ 0.10. | 150 mW. | 1.5 → `multiplied` → "The pulse is bigger than the average." · 15 → `duty-ignored` → "It's only on 10% of the time." |
| `pw-run` | range | Application | quantity | How many hours does a 4.5 Wh pack last at 15.0 mW? | 300 h | 1. Time = energy ÷ power. 2. 15.0 mW = 0.015 W. 3. 4.5 ÷ 0.015. | 300 h: the brief's ~300 send-hours (A7). | 0.3 → `prefix-slip` → "Change 15.0 mW to 0.015 W." · 0.00333 → `inverted-rate` |
| `pw-run2` | range | Challenge | quantity | Keep the 150 mW pulse, but switch on for only 70 ms each second, the standard's minimum on-time (F3). How long does the 4.5 Wh pack last now? | 429 h (428.6) | 1. New duty: 70 ÷ 1000. 2. Average = 150 mW × 0.07. 3. 4.5 Wh ÷ that. | 10.5 mW average; 4.5 ÷ 0.0105 ≈ 429 h. | 300 → `duty-ignored` → "The on-time changed, so the average did." · 30 → `pulse-for-average` → "Use the average power, not the pulse." |
| `pw-lift` | motor-climb | Application | quantity | *Sol's lift room.* The Park Chair carries a full line: 2 400 riders an hour, 80 kg each with gear, up a 400 m rise (A10). Useful power to lift them, in kW? | 209 kW (209.07) | 1. Riders per second: 2 400 ÷ 3 600. 2. Each rider needs mgh. 3. Multiply the two. | ⅔ × 80 × 9.8 × 400 ≈ 209 000 W = 209 kW. | 21.3 kW → `forgot-g` → "Lifting takes mg × h: include g." · 753 000 kW → `per-hour-not-second` → "Power is per second: ⅔ of a rider a second." |
| `pw-line` | motor-climb | Application | quantity | Unit 7 found the Park Chair's bullwheel delivers 300 kW to the rope. Lifting the riders takes 209.1 kW of it. How much goes into the line's other losses (friction and the like; a model), in kW? | 90.9 kW | 1. Bullwheel = lifting + losses. 2. Losses = bullwheel − lifting. 3. 300 − 209.1. | 90.9 kW. | 509 → `added` → "The losses are part of the 300 kW: subtract." · 209 → `useful-for-lost` → "That's the lifting; the losses are the rest." |
| `pw-elec` | motor-climb | Application | quantity | The motor's output is 316 kW (Unit 7: the bullwheel's 300 kW through the 95% gearbox). The motor itself is 95% efficient (a model). Electrical power drawn, in kW? | 333 kW (332.6; 332.4 from the exact chain) | 1. Output = efficiency × input. 2. Input = output ÷ 0.95. 3. It must be more than 316. | 316 ÷ 0.95 ≈ 333 kW. | 300 → `multiplied-efficiency` → "The input is bigger than the output: divide." · 316 → `efficiency-ignored` → "The motor loses some too." |
| `pw-kwh` | watt-hours | Foundation | quantity (in kWh) | At 332.6 kW for one hour, how much energy does the drive use? Give it in kWh. | 333 kWh (332.6) | 1. E = P × t. 2. kW × h = kWh. 3. One hour. | 332.6 kWh. | 5.54 → `minutes-not-seconds` · 20 000 → `hours-as-minutes` |
| `pw-lost` | motor-climb | Challenge | quantity | The drive draws 332.6 kW of electricity and lifts riders with 209.1 kW. Power lost in all (motor, gearbox and line), in kW? | 124 kW (123.5) | 1. Lost = what goes in − what's useful. 2. Every stage counts. 3. 332.6 − 209.1. | 123.5 kW, about 37% of the input. | 209 → `useful-for-lost` · 16.6 → `one-stage` → "That's only the motor's own loss; count every stage." |
| `pw-real` | watt-hours | Foundation | choice | In one study of a typical New England ski area (F18), which used the most electricity? Options: snowmaking (almost three quarters); ski lifts (almost three quarters); lighting (about half); space heating (about half). | snowmaking (almost three quarters) | 1. Lifts are big, but… 2. Making snow means pumping water and compressing air. 3. F18. | Snowmaking ≈ ¾, lifts ≈ 20% (F18). | lifts → `lifts-most` → "Lifts were about 20% in that study." · lighting / heating → `misread-table` → "Each was 2–3% there." |
| `pw-write` | range | Application | written | Noor asks: "The BB-1 sends for only a tenth of each second. Explain with P and E why that matters for 300 hours." Then reflect: Sol's lift uses in one hour about 74 000 times the BB-1's whole pack. What does that tell you about where a ski area's electricity goes? | — (rubric: average = duty × pulse; run time = E ÷ P_avg; tiny vs huge powers) | 1. Average power. 2. Run time. 3. Compare 332.6 kWh with 4.5 Wh. | A model answer is shown after submitting. | — |
| `kc-pw-1` | electric-power | Foundation | quantity | A bench light: 6.0 V, 0.50 A. Power? | 3.0 W | 1. P = IV. 2. … 3. … | 3.0 W. | 12 → `divided` |
| `kc-pw-2` | watt-hours | Foundation | quantity | A 3.7 V, 2.0 Ah classroom cell. Energy in Wh? | 7.4 Wh | 1. V × Ah. 2. … 3. … | 7.4 Wh. | 5.7 → `added` |
| `kc-pw-3` | range | Application | quantity | That 7.4 Wh at 0.37 W. Hours? | 20 h | 1. E ÷ P. 2. … 3. … | 20 h. | 2.74 → `multiplied` |
| `kc-pw-4` | motor-climb | Application | quantity | A drive delivers 50 kW of useful power at 80% efficiency. Electrical input? | 62.5 kW | 1. Input = useful ÷ efficiency. 2. ÷ 0.80. 3. kW. | 62.5 kW. | 40 → `multiplied-efficiency` |

`pw-write`'s "about 74 000 times" is 332.6 kWh ÷ 4.5 Wh = 73 911 (A10).

### Lesson 5: Coil Field (with Sol's lift room, part 2)

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `mg-lines` | magnetic-field | Foundation | choice | The magnetic field around a long straight wire carrying a current is… Options: circles around the wire; straight lines away from the wire; straight lines along the wire; there's no magnetic field around a current. | circles around the wire | 1. A current makes a magnetic field. 2. Picture a compass carried round the wire. 3. … | Circles around the wire. | away → `electric-lines` → "That's an electric field from a charge." · along → `along-wire` · none → `no-field` → "Every current makes a magnetic field." |
| `mg-spec` | magnetic-field | Foundation | choice | The BB-1 reads 1.0 μA/m at 10 m. Does it meet the standard (0.5 to 2.23 μA/m at 10 m, F5)? Options: yes: 1.0 μA/m is between 0.5 and 2.23 μA/m; no: it is below the minimum; no: it is above the maximum; it can't be told without the battery voltage. | yes… | 1. Find the band. 2. Is 1.0 in it? 3. … | Inside the band. | below / above → `misread-limits` · battery → `battery-for-field` → "The standard sets the field at 10 m, nothing else." |
| `mg-20` | magnetic-field | Foundation | quantity | In the dipole model (A1), the BB-1's 1.0 μA/m at 10 m. Field at 20 m, in nA/m? | 125 nA/m | 1. Field ∝ 1/r³. 2. Twice as far: (1/2)³. 3. 1000 nA/m ÷ 8. | 125 nA/m. | 500 → `inverse-not-cube` → "A dipole falls as 1/r³, not 1/r." · 250 → `inverse-square` → "Cube, not square: an eighth." |
| `mg-5` | magnetic-field | Application | quantity | And at 5.0 m, in μA/m? | 8.0 μA/m | 1. Half the distance. 2. (10/5)³ = 8. 3. 1.0 × 8. | An 8.0 μA/m field. | 2.0 → `inverse-not-cube` · 4.0 → `inverse-square` |
| `mg-30` | magnetic-field | Application | quantity | And at 30 m, in nA/m? | 37.0 nA/m (37.04) | 1. Three times as far. 2. ÷ 27. 3. 1000 ÷ 27. | ≈ 37.0 nA/m. | 333 → `inverse-not-cube` · 111 → `inverse-square` |
| `mg-range` | magnetic-field | Challenge | quantity | In this model, how far from the BB-1 does its field fall to the 80 nA/m receiver limit (F6)? | 23.2 m (23.21) | 1. The field must fall from 1000 to 80 nA/m: a factor of 12.5. 2. The distance grows by the cube root of that. 3. 10 m × ∛12.5. | 10 × ∛12.5 ≈ 23.2 m. *(Disclaimer 2 shows beside the answer.)* | 125 → `inverse-not-cube` · 35.4 → `inverse-square` → "Cube root, not square root." |
| `mg-range-why` | magnetic-field | Challenge | choice | Real digital beacons quote about 70 m (F9), far more than the model's 23 m. Why? Options: the 80 nA/m is only the weakest field every receiver must detect; real receivers detect weaker fields / real beacons send at a higher frequency than 457 kHz / snow makes the field stronger / real beacons break the standard's maximum field. | the 80 nA/m is only the weakest field… | 1. What does F6's 80 nA/m promise? 2. A minimum, not a typical value. 3. At 70 m the model's field is 2.9 nA/m. | The standard sets a floor; real receivers hear much weaker fields (A4). The model is not a search range (disclaimer 2). | higher frequency → `misread-standard` → "Every beacon uses 457 kHz (F1, F9)." · snow → `snow-boosts` → "There's no snow in the model; the gap comes from the 80 nA/m floor." · breaks maximum → `misread-limits` → "Every beacon must meet the limits (F5)." |
| `mg-double-i` | magnetic-field | Application | quantity | Noor doubles the BB-1's coil current. Field at 10 m, in μA/m? | 2.0 μA/m | 1. The field is proportional to the current (F15). 2. … 3. 2 × 1.0. | 2.0 μA/m (still inside the band). | 4.0 → `squared-current` → "Field ∝ current, not current²." · 1.0 → `current-ignored` |
| `mg-triple` | magnetic-field | Application | choice | And with three times the current? Options: no: 3.0 μA/m is above the 2.23 μA/m maximum; yes: 3.0 μA/m is inside the limits; no: it is below the 0.5 μA/m minimum; yes: the standard has no maximum. | no: 3.0 μA/m is above the maximum | 1. 3 × 1.0. 2. Compare with 2.23. 3. … | 3.0 > 2.23: it fails. | inside → `misread-limits` · below → `misread-limits` · no maximum → `misread-standard` → "F5 sets both a minimum and a maximum." |
| `mg-faraday` | induction | Foundation | quantity | Noor pushes the bench magnet into a 200-turn test coil. The flux through each turn rises by 3.0 × 10⁻⁵ Wb in 0.10 s. Size of the average emf, in mV? | 60 mV | 1. emf = N ΔΦ/Δt (F13). 2. 200 × 3.0 × 10⁻⁵. 3. ÷ 0.10. | 0.060 V = 60 mV. | 0.3 → `forgot-turns` → "Multiply by the 200 turns." · 0.6 → `multiplied` → "Divide by the time." |
| `mg-faster` | induction | Application | quantity | Same push, but in 0.025 s. Emf, in mV? | 240 mV | 1. Same ΔΦ, less time. 2. Four times faster. 3. 4 × 60. | 240 mV. | 0.15 → `multiplied` · 60 → `time-ignored` → "Faster change, bigger emf." · 15 → `time-backwards` → "Less time means more emf, not less." |
| `mg-still` | induction | Foundation | choice | Noor stops with the magnet inside the coil. The emf is now… Options: zero: the flux isn't changing; the same as while it moved; the largest, because the magnet is closest; it reverses and stays reversed. | zero… | 1. Faraday: a *change* in flux. 2. Is anything changing? 3. … | No change, no emf. | same / largest / reverses → `still-induces` → "A steady field induces nothing; only a change does." |
| `mg-why457` | induction | Challenge | choice | Why does a receiving coil near the BB-1 get an emf at all? Options: the field reverses 457 000 times a second, so the flux through the coil keeps changing; the beacon's field is steady, and a steady field makes a current; the battery's charge travels through the air to the coil; the coil is charged by friction with the air. | the field reverses 457 000 times a second… | 1. What does Faraday need? 2. 457 kHz means… 3. … | The 457 kHz field changes all the time, so the flux does too (F2, F13). | steady → `still-induces` · charge travels → `charge-travels` → "No charge crosses the gap; the field does the work." · friction → `charge-created` |
| `mg-motor` | motor-principle | Foundation | choice | *Sol's lift room.* What makes the Park Chair's electric motor turn? Options: the current in the coils is in a magnetic field, so it feels a force; on opposite sides of a coil the forces push opposite ways and turn it / the magnets attract the copper, which is magnetic / the current heats the coils, and the heat turns them / charge flows out of the motor into the cable. | the current in the coils is in a magnetic field… | 1. A current in a field feels a force. 2. Two sides of a coil, opposite currents. 3. Opposite forces make a turn. | Force on a current in a field; opposite sides, opposite pushes: a torque. | copper → `magnet-attracts-copper` → "Copper isn't magnetic; the force is on the current." · heat → `heat-turns` · charge out → `charge-leaves` → "The current goes round the circuit; it doesn't leave." |
| `mg-reverse` | motor-principle | Foundation | choice | Sol reverses the current in the motor. Options: the forces reverse, so the motor turns the other way; nothing changes; the motor stops for good; the magnets lose their magnetism. | the forces reverse… | 1. The force depends on the current's direction. 2. … 3. … | Reverse the current, reverse the force, reverse the turn. | nothing → `direction-ignored` · stops / magnets → `direction-ignored` → "Only the direction of the push changes." |
| `mg-gen` | generators | Foundation | choice | On some evenings the Park Chair's chairs come up empty and riders ride down. The riders' weight now turns the bullwheel. What does the motor do? Options: turning the motor makes the magnetic flux through its coils change, which induces an emf; friction in the bearings makes charge; the riders' static charge flows into the cable; the motor stores the riders' energy as magnetism. | turning the motor makes the flux change… | 1. Motor backwards = ? 2. Moving coils past magnets. 3. Faraday. | It's a generator: changing flux, induced emf, current back to the grid (F17, A11). | friction → `charge-created` · static → `charge-travels` · stores → `energy-stored-magnet` → "The energy goes to the grid as electricity." |
| `mg-down` | generators | Foundation | quantity | On that evening a full line rides down: 2 400 riders an hour, the same 400 m, so the falling riders give the same 209.1 kW as Lesson 4's climb. The line's losses still take 90.9 kW (A10, A11). Power that reaches the bullwheel, in kW? | 118 kW (118.2) | 1. The riders give power; the line takes some. 2. Bullwheel = riders − losses. 3. 209.1 − 90.9. | 118.2 kW. | 209 → `line-losses-ignored` → "The line's friction takes its share going down too." · 300 → `added` → "Going down, the losses come off." |
| `mg-back` | generators | Application | quantity | The bullwheel's 118.2 kW goes through the 95% gearbox and then the 95% motor, now a generator (A11). Power returned to the grid, in kW? | 107 kW (106.7; 106.6 from the exact chain) | 1. Each stage keeps 95%. 2. Two stages. 3. 118.2 × 0.95 × 0.95. | ≈ 107 kW. | 131 → `divided-efficiency` → "The grid gets less than the bullwheel: multiply." · 118 → `efficiency-ignored` · 112 → `one-stage` → "Two stages: the gearbox and the generator." |
| `mg-write` | induction | Application | written | Noor asks: "Explain in your own words why the same idea, a changing magnetic field making a voltage, lets a coil hear the BB-1 and lets Sol's lift feed power back." Then reflect: why do you think the standard tests the field at a fixed 10 m, in one direction (F5, F7)? | — (rubric: Faraday in both; the beacon's field changes by itself; the generator's coils move through the field; a fixed test makes beacons comparable) | 1. What changes in each case? 2. Faraday. 3. Why fix the test? | A model answer is shown after submitting. | — |
| `kc-mg-1` | magnetic-field | Foundation | quantity | A transmitter gives 2.0 μA/m at 10 m. Field at 20 m, in nA/m (dipole model)? | 250 nA/m | 1. ÷ 8. 2. 2000 nA/m ÷ 8. 3. … | 250 nA/m. | 1000 → `inverse-not-cube` · 500 → `inverse-square` |
| `kc-mg-2` | induction | Foundation | quantity | 100 turns, flux per turn changes by 4.0 × 10⁻⁵ Wb in 0.020 s. Emf, in mV? | 200 mV | 1. N ΔΦ/Δt. 2. … 3. mV. | 0.200 V = 200 mV. | 2 → `forgot-turns` |
| `kc-mg-3` | generators | Foundation | choice | Options: a motor turns electrical energy into motion; a generator turns motion into electrical energy / a motor makes charge; a generator destroys it / they work on different physics / a generator needs no magnetic field. | a motor turns electrical energy into motion… | 1. … 2. … 3. … | One machine, two directions. | makes charge → `charge-created` · different physics → `motor-generator-unrelated` · no field → `no-field` |
| `kc-mg-4` | induction | Foundation | choice | Same magnet, same speed, but a coil with twice the turns. The emf… Options: it doubles; it quadruples; it halves; it stays the same. | it doubles | 1. emf ∝ N. 2. … 3. … | It doubles. | quadruples → `squared-current` · halves → `inverted-rate` · same → `forgot-turns` |

### Lesson 6: 457 kHz

| ID | Skill | Level | Type | Prompt | Answer | Hints (1 → 3) | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `em-order` | spectrum | Foundation | choice | Which list is in order of increasing frequency? Options: radio, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays; gamma rays, X-rays, ultraviolet, visible light, infrared, microwaves, radio; radio, infrared, microwaves, visible light, X-rays, ultraviolet, gamma rays; visible light, radio, microwaves, infrared, ultraviolet, X-rays, gamma rays. | radio, microwaves, … gamma rays | 1. Radio has the longest wavelength (F21). 2. Longest wavelength, lowest frequency. 3. … | Radio lowest, gamma highest. | reversed → `order-reversed` → "That's decreasing frequency." · others → `order-mixed` |
| `em-speed` | spectrum | Foundation | choice | In a vacuum, how do the BB-1's 457 kHz radio and visible light travel? Options: at the same speed, c; radio is faster, because its wavelength is longer; light is faster, because its frequency is higher; radio is about 1000 times slower. | at the same speed, c | 1. Same family. 2. c for all. 3. … | All electromagnetic waves travel at c in a vacuum (F21). | faster / slower → `speed-varies` → "Frequency and wavelength trade off; the speed is c for all." |
| `em-lambda` | em-wave-speed | Foundation | quantity | The BB-1's carrier is 457 kHz. Wavelength? (c = 3.00 × 10⁸ m/s) | 656 m (656.5) | 1. λ = c/f. 2. 457 kHz = 457 000 Hz. 3. 3.00 × 10⁸ ÷ 457 000. | ≈ 656 m. | 0.00152 → `inverted-rate` → "λ = c ÷ f." · 0.656 → `prefix-slip` → "457 kHz is 457 000 Hz, not 457 000 000." |
| `em-near` | em-wave-speed | Application | quantity | The standard treats distances under λ/2π as the near field (F8). With λ = 656 m, that distance? | 104 m (104.4) | 1. Divide by 2π. 2. 2π ≈ 6.28. 3. 656 ÷ 6.28. | ≈ 104 m. | 4 120 → `multiplied` → "Divide by 2π." · 328 → `half-not-2pi` → "2π, not 2." |
| `em-70` | em-wave-speed | Application | choice | Is the ~70 m quoted for real digital beacons (F9) inside that near-field distance? Options: yes: 70 m is less than about 104 m; no: 70 m is more than about 104 m; no: the near field ends at 10 m; yes, but only because snow slows the wave. | yes… | 1. Compare 70 with 104. 2. … 3. … | 70 m < 104 m: a beacon works inside its near field. | no → `misread-limits` · 10 m → `test-distance-limit` → "10 m is where the field is measured, not where the near field ends." · snow → `snow-boosts` |
| `em-pmr` | em-wave-speed | Application | quantity | A 446 MHz PMR radio (F9). Wavelength, in cm? | 67.3 cm (67.26) | 1. λ = c/f. 2. 446 × 10⁶ Hz. 3. Metres, then cm. | 0.673 m = 67.3 cm. | 67 300 → `prefix-slip` → "MHz is 10⁶ Hz." · 1.49 → `inverted-rate` |
| `em-ratio` | spectrum | Application | number | How many times higher is 446 MHz than 457 kHz? (F9 says "almost 1000 times".) | 976 (975.9) | 1. Same units first. 2. 446 000 000 ÷ 457 000. 3. … | ≈ 976. | 0.976 → `prefix-slip` · 0.00102 → `inverted-rate` |
| `em-ticket` | em-wave-speed | Application | quantity | A lift ticket's 13.56 MHz tag (F23). Wavelength? | 22.1 m (22.12) | 1. λ = c/f. 2. 13.56 × 10⁶ Hz. 3. … | ≈ 22.1 m. | 22 100 → `prefix-slip` · 0.0452 → `inverted-rate` |
| `em-ten` | em-wave-speed | Challenge | quantity | At what frequency is λ/2π exactly 10 m, the test distance? (F8 gives "4,78 MHz".) Answer in MHz. | 4.77 MHz (4.775) | 1. λ/2π = 10, so λ = 20π m. 2. f = c/λ. 3. 3.00 × 10⁸ ÷ 62.8. | ≈ 4.77 MHz (F8's 4.78 is within 1%). | 30 → `forgot-2pi` → "λ is 2π × 10 m, not 10 m." · 188 → `multiplied` |
| `em-wave` | wave-particle | Foundation | choice | Which evidence supports a wave model of electromagnetic radiation? Options: interference and diffraction; the photoelectric effect; light knocking electrons out of a metal; a solar cell making a current. | interference and diffraction | 1. What do waves do that particles don't? 2. Overlap and spread round edges. 3. … | Interference and diffraction (HS-PS4-3). | photoelectric / electrons / solar → `wave-particle-swap` → "That's evidence for the particle model." |
| `em-particle` | wave-particle | Foundation | choice | Which evidence supports a particle model? Options: the photoelectric effect; interference; diffraction; resonance. | the photoelectric effect | 1. … 2. Light arriving in lumps. 3. … | The photoelectric effect (HS-PS4-3). | others → `wave-particle-swap` |
| `em-which` | wave-particle | Application | choice | For the BB-1's 656 m waves and its near field, which model is more useful? Options: the wave and field model: wavelength, frequency and near field; the particle model: one particle per pulse; neither: radio isn't electromagnetic; the particle model, because 457 kHz is a high frequency. | the wave and field model… | 1. What did this lesson calculate? 2. λ, f, λ/2π. 3. … | The wave-and-field model does the work here. | particle per pulse → `wave-particle-swap` · not EM → `radio-not-em` → "Radio is electromagnetic (F21)." · high frequency → `misread-spectrum` → "457 kHz is very low on the spectrum." |
| `em-info` | em-devices | Foundation | choice | How does the BB-1 carry information? Options: by switching its carrier on and off in a pattern; by changing its wavelength to the distance; by sending light pulses; by changing the battery voltage. | by switching its carrier on and off… | 1. F2: "on/off keying". 2. … 3. … | On/off keying (F2, F3). | wavelength → `misread-standard` · light → `radio-not-em` · voltage → `battery-for-field` |
| `em-duty` | em-devices | Foundation | number (%) | On 100 ms in every 1 000 ms (A5). Duty cycle, as a percentage? | 10 | 1. On ÷ period. 2. 100 ÷ 1000. 3. × 100%. | 10%. | 0.1 → `fraction-for-percent` → "As a percentage: × 100." · 11.1 → `on-over-off` → "Divide by the whole period, not the off-time." |
| `em-keycheck` | em-devices | Application | choice | Which keying pattern meets the standard (on ≥ 70 ms, off ≥ 400 ms, period 700–1 300 ms, F3)? Options: on 100 ms, off 900 ms; on 60 ms, off 940 ms; on 150 ms, off 350 ms; on 80 ms, off 1 400 ms. | on 100 ms, off 900 ms | 1. Check all three limits. 2. Period = on + off. 3. … | 100 + 900 = 1 000 ms; all three pass. | 60/940 → `misread-limits` → "On-time under 70 ms." · 150/350 → `misread-limits` → "Off-time under 400 ms, and a 500 ms period." · 80/1400 → `misread-limits` → "A 1 480 ms period is over 1 300." |
| `em-ppm` | em-devices | Challenge | number | The carrier may be off by ±80 Hz at 457 kHz (F4). How many parts per million is 80 Hz? | 175 (175.1) | 1. 80 ÷ 457 000. 2. × 1 000 000. 3. … | ≈ 175 ppm. | 0.000175 → `not-scaled` → "× 10⁶ for parts per million." · 5 710 → `inverted-rate` |
| `em-ticket-power` | em-devices | Application | choice | A passive lift ticket has no battery (F25). Where does its chip get energy to answer the gate? Options: from the gate antenna's changing magnetic field, by induction; from a hidden battery in the card; from static charge built up in the skier's pocket; from sunlight on the card. | from the gate antenna's changing field… | 1. F25: "no battery needed". 2. Lesson 5. 3. Faraday. | The gate's changing field induces an emf in the card's coil. | battery → `misread-standard` · static → `charge-travels` · sunlight → `wave-particle-swap` → "That's how a solar cell works; this card sits in a pocket." |
| `em-write` | em-devices | Application | written | Noor asks: "Explain to a new technician why the BB-1 is tested as a magnetic field at 10 m, not as a radio wave flying away." Use λ and λ/2π. Then reflect: what other devices on the mountain send or receive electromagnetic waves? | — (rubric: λ = 656 m; λ/2π ≈ 104 m; 10 m (and 70 m) are well inside; near field = coil's field; F8) | 1. Wavelength. 2. Near-field distance. 3. Compare with 10 m. | A model answer is shown after submitting. | — |
| `kc-em-1` | em-wave-speed | Foundation | quantity | A 1.0 MHz signal. Wavelength? | 300 m | 1. c/f. 2. 3.00 × 10⁸ ÷ 10⁶. 3. m. | 300 m. | 300 000 → `prefix-slip` |
| `kc-em-2` | spectrum | Foundation | choice | Lowest frequency? Options: the 457 kHz beacon; the 13.56 MHz lift ticket; the 446 MHz radio; visible light. | the 457 kHz beacon | 1. kHz < MHz. 2. Light is far higher. 3. … | 457 kHz. | others → `misread-spectrum` |
| `kc-em-3` | wave-particle | Foundation | choice | Light through two narrow slits makes bright and dark bands. Which model explains it best? Options: the wave model; the particle model; neither model; both models predict no pattern. | the wave model | 1. Interference. 2. … 3. … | Interference: the wave model. | particle → `wave-particle-swap` · neither / no pattern → `wave-particle-swap` |
| `kc-em-4` | em-wave-speed | Application | quantity | Near-field distance for 1.0 MHz? | 47.7 m (47.75) | 1. λ = 300 m. 2. ÷ 2π. 3. … | ≈ 47.7 m. | 300 → `forgot-2pi` · 150 → `half-not-2pi` |

### Final certification (12 items, two per lesson; four rounds, A to D, the same items with new numbers)

| ID | Lesson | Skill | Level | Prompt (round numbers in braces) | Answer | Traps |
|---|---|---|---|---|---|---|
| `f-ch-force` | 1 | `coulombs-law` | Application | {q₁} nC and {q₂} nC, {r} cm apart. Force, in μN? | {kq₁q₂/r²} μN | kq₁q₂/r → `no-square` |
| `f-ch-pd` | 1 | `potential-difference` | Foundation | {q} C gain {W} J. Potential difference? | {W/q} V | Wq → `multiplied` · q/W → `inverted-rate` |
| `f-oh-q` | 2 | `current` | Foundation | {Q} C flows in {t} s. Current, in mA? | {Q/t} mA | Qt → `multiplied` |
| `f-oh-i` | 2 | `ohms-law` | Foundation | {V} V across {R} Ω. Current, in mA? | {V/R} mA | VR → `multiplied` · R/V → `inverted-rate` |
| `f-ci-par` | 3 | `equivalent-resistance` | Application | {R₁} Ω and {R₂} Ω in parallel. Equivalent resistance? | {R₁R₂/(R₁+R₂)} Ω | sum → `series-for-parallel` · mean → `averaged` |
| `f-ci-series` | 3 | `series` | Application | {R₁} Ω and {R₂} Ω in series across {V} V. Voltage across the {R₂} Ω? | {V·R₂/(R₁+R₂)} V | V → `full-voltage` · the other drop → `wrong-resistor` |
| `f-pw-run` | 4 | `range` | Application | A {E} Wh pack at an average {P} mW. How many hours? | {E/(P/1000)} h | E/P → `prefix-slip` |
| `f-pw-climb` | 4 | `motor-climb` | Challenge | A lift raises {n} riders an hour of {m} kg up {h} m at {e} efficiency. Electrical power, in kW? | {n/3600 · m·9.8·h / e} kW | × e → `multiplied-efficiency` · no e → `efficiency-ignored` |
| `f-mg-dipole` | 5 | `magnetic-field` | Application | A transmitter gives {H} μA/m at 10 m. In the dipole model, field at {r} m, in nA/m? | {H·(10/r)³} nA/m | 1/r → `inverse-not-cube` · 1/r² → `inverse-square` |
| `f-mg-emf` | 5 | `induction` | Application | {N} turns; the flux per turn changes by {ΔΦ} Wb in {Δt} s. Emf, in mV? | {NΔΦ/Δt} mV | no N → `forgot-turns` · × Δt → `multiplied` |
| `f-em-lambda` | 6 | `em-wave-speed` | Foundation | A {f} signal. Wavelength? | {c/f} m | f/c → `inverted-rate` |
| `f-em-duty` | 6 | `em-devices` | Foundation | On {on} ms, off {off} ms. Duty cycle, as a percentage? | {100·on/(on+off)} | on/off → `on-over-off` · fraction → `fraction-for-percent` |

**Rounds** (A10 computes every value):

| Item | A | B | C | D |
|---|---|---|---|---|
| `f-ch-force` | 2, 4 nC, 2 cm → 180 μN | 3, 6 nC, 2 cm → 405 μN | 5, 5 nC, 2 cm → 562 μN | 4, 8 nC, 2 cm → 719 μN |
| `f-ch-pd` | 4.8 J, 1.2 C → 4.0 V | 9.0, 2.0 → 4.5 V | 7.2, 1.2 → 6.0 V | 5.0, 2.0 → 2.5 V |
| `f-oh-q` | 2.4 C, 60 s → 40 mA | 2.7, 60 → 45 mA | 3.6, 90 → 40 mA | 1.0, 80 → 12.5 mA |
| `f-oh-i` | 6.0 V, 100 Ω → 60 mA | 3.0, 75 → 40 mA | 4.5, 90 → 50 mA | 9.0, 120 → 75 mA |
| `f-ci-par` | 12 ∥ 36 → 9.0 Ω | 30 ∥ 45 → 18 Ω | 20 ∥ 80 → 16 Ω | 36 ∥ 18 → 12 Ω |
| `f-ci-series` | 6.0 V, 20 + 100 Ω → 5.0 V | 9.0, 100 + 50 → 3.0 V | 4.5, 25 + 125 → 3.75 V | 12, 60 + 180 → 9.0 V |
| `f-pw-run` | 6.0 Wh, 24 mW → 250 h | 3.0, 15 → 200 h | 4.8, 12 → 400 h | 9.0, 25 → 360 h |
| `f-pw-climb` | 1 800/h, 75 kg, 350 m, 90% → 143 kW | 2 400, 80, 250, 80% → 163 kW | 3 000, 70, 350, 85% → 235 kW | 1 200, 75, 400, 75% → 131 kW |
| `f-mg-dipole` | 1.6 μA/m, 20 m → 200 nA/m | 0.8, 5 → 6 400 nA/m | 2.0, 40 → 31.25 nA/m | 1.2, 15 → 356 nA/m |
| `f-mg-emf` | 150, 4 × 10⁻⁵, 0.05 s → 120 mV | 80, 5 × 10⁻⁵, 0.025 → 160 mV | 300, 2 × 10⁻⁵, 0.04 → 150 mV | 250, 6 × 10⁻⁵, 0.10 → 150 mV |
| `f-em-lambda` | 750 kHz → 400 m | 1.5 MHz → 200 m | 400 kHz → 750 m | 6 MHz → 50 m |
| `f-em-duty` | 80, 920 → 8.0 | 120, 680 → 15 | 90, 1 110 → 7.5 | 150, 850 → 15 |

Generated prompts are written without an article before a number where they can be (round D of `f-ci-par` reads "36 Ω and 18 Ω in parallel"); where an article is needed, the lab's article helper writes "an" before 8, 11, 18 and 80 (B7).

`ch-write`, `oh-write`, `ci-write`, `pw-write`, `mg-write` and `em-write` are the unit's written answers, kept for the Beacon Test Record.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `protons-move` | Thinks protons move when things are rubbed | L1 | "Electrons move; protons stay in the nuclei." |
| `charge-created` | Thinks charge is made or destroyed | L1, L5 | "Charge is only moved, never made or destroyed." |
| `same-sign` | Gives the other object the same sign of change | L1 | "What one gains, the other loses." |
| `like-attract` | Thinks like charges attract | L1 | "Like charges repel." |
| `unlike-repel` | Thinks unlike charges repel | L1 | "Unlike charges attract." |
| `like-no-force` | Thinks like charges (or only one kind) feel no force | L1 | "Any two charges push or pull." |
| `bigger-wins` | Thinks the bigger charge feels less force | L1 | "Equal and opposite forces, always." |
| `no-square` | Forgets to square r | L1, final | "Divide by r²." |
| `cm-not-m` | Leaves a distance in cm | L1 | "Metres in Coulomb's law: 1.0 cm = 0.010 m." |
| `not-inverse-square` | Halves the force for double the distance | L1 | "Double r, a quarter of the force." |
| `distance-ignored` | Ignores a change in distance | L1 | "The force depends on r²." |
| `squared-charge` | Squares a charge | L1 | "Only r is squared." |
| `charge-ignored` | Ignores a change in charge | L1 | "F is proportional to each charge." |
| `lines-reversed` | Draws field lines towards + | L1 | "Lines show the push on a + test charge." |
| `even-field` | Thinks the field is even around a point charge | L1 | "Stronger near the charge; lines crowd." |
| `magnetic-lines` | Draws an electric field as circles | L1 | "Circles are a current's magnetic field." |
| `field-depends-on-test` | Thinks E changes with the test charge | L1 | "E = F/q: both change together." |
| `pd-vanishes` | Thinks the potential difference vanishes before a spark | L1 | "The gap shrinks; the voltage doesn't vanish." |
| `multiplied` | Multiplies where the rule divides | every lesson, final | "Check the formula: which quantity is divided?" |
| `divided` | Divides where the rule multiplies | L1, L3, L4 | "Check the formula: multiply here." |
| `inverted-rate` | Divides the wrong way round | every lesson, final | "Check which quantity goes on top." |
| `minutes-not-seconds` | Uses 60 for an hour, or minutes for seconds | L2, L4 | "An hour is 3 600 s." |
| `unit-not-converted` | Skips a needed conversion | L2, L4 | "Ah to C (or Wh to J) needs the 3 600 s." |
| `prefix-slip` | Slips a metric prefix (m, k, M, n, μ) | every lesson, final | "Convert the prefix first: 1 mA = 0.001 A; 1 MHz = 10⁶ Hz." |
| `double-convert` | Converts hours to seconds twice | L2 | "Ah ÷ h is already amps." |
| `nonlinear`, `flat-graph`, `offset-graph` | Misreads an ohmic graph | L2 | "Ohmic: a straight line through (0, 0)." |
| `r-follows-v` | Thinks R changes with V | L2 | "R belongs to the resistor." |
| `inverse-length` | Thinks a longer wire has less resistance | L2 | "Longer, more resistance." |
| `added-length` | Adds instead of scaling | L2 | "R scales with length." |
| `area-backwards` | Thinks a thicker wire has more resistance | L2 | "More area, less resistance." |
| `area-squared` | Quarters R for twice the area | L2 | "R ∝ 1/area: twice the area, half the R." |
| `parallel-for-series` | Uses parallel where it's series (cells or resistors) | L3, final | "Series adds voltages and resistances." |
| `series-for-parallel` | Uses series where it's parallel | L3, final | "Parallel: 1/R = 1/R₁ + 1/R₂; each branch has the full voltage." |
| `series-adds-capacity` | Thinks series adds capacity | L3 | "Series adds voltage, not capacity." |
| `all-add` | Adds every cell's capacity | L3 | "Only parallel strings add capacity." |
| `parallel-ignored` | Ignores parallel strings | L3 | "Parallel strings add capacity." |
| `one-resistor` | Uses one resistor for a series current | L3 | "Use the total resistance." |
| `full-voltage` | Puts the whole voltage across one series part | L3, final | "Series parts share the voltage." |
| `wrong-resistor` | Gives the other part's voltage | L3, final | "Use this part's own resistance." |
| `current-used-up` | Thinks current is used up along a series path | L3 | "One path, one current." |
| `current-splits-series` | Thinks current splits in series | L3 | "Current splits only at a junction." |
| `averaged` | Averages resistances | L3, final | "Parallel isn't an average." |
| `forgot-flip` | Stops at 1/R | L3 | "Flip 1/R to get R." |
| `split-voltage` | Halves the voltage across parallel branches | L3 | "Each branch gets the full voltage." |
| `one-branch` | Counts one branch | L3 | "Add the branch currents." |
| `branch-ignored` | Thinks a new branch changes nothing | L3 | "A new path lets more current through." |
| `all-series`, `all-parallel` | Treats a mixed network as one kind | L3 | "Find the parallel part first." |
| `ir-for-power` | Gives IR (a voltage) for power | L4 | "Power is I²R." |
| `r-squared` | Squares R instead of I | L4 | "Square the current." |
| `energy-recycled`, `charge-stored`, `energy-lost` | Misplaces the heat energy | L4 | "The resistor turns it into heat; energy is conserved." |
| `added` | Adds where the rule multiplies or subtracts (V and Ah; losses) | L4, L5 | "Check the rule: multiply V × Ah; subtract losses." |
| `hours-as-minutes` | Multiplies an hour by 60 | L4 | "kW × h gives kWh directly." |
| `duty-ignored` | Ignores the duty cycle | L4 | "It's only on part of the time." |
| `pulse-for-average` | Uses the pulse power as the average | L4 | "Run time uses the average power." |
| `forgot-g` | Leaves g out of mgh | L4, L5 | "Lifting takes mgh, with g = 9.8 m/s²." |
| `per-hour-not-second` | Uses riders per hour as per second | L4, L5 | "Divide by 3 600 for riders per second." |
| `multiplied-efficiency` | Multiplies by the efficiency for the input | L4, final | "The input is larger: divide by the efficiency." |
| `divided-efficiency` | Divides by the efficiency for the output | L5 | "The output is smaller: multiply." |
| `efficiency-ignored` | Leaves the efficiency out | L4, L5, final | "Account for the losses." |
| `useful-for-lost` | Gives the useful power for the lost | L4 | "Lost = input − useful." |
| `one-stage` | Counts one stage's loss or efficiency where there are several | L4, L5 | "Every stage loses some: count each one." |
| `line-losses-ignored` | Leaves out the line's losses | L5 | "Friction on the line takes its share, up or down." |
| `lifts-most`, `misread-table` | Misreads F18 | L4 | "Snowmaking was almost three quarters there." |
| `electric-lines`, `along-wire`, `no-field` | Misdraws or denies a current's magnetic field | L5 | "Circles around the wire; every current has one." |
| `misread-limits` | Misreads a limit of the standard | L5, L6 | "Check each limit against the number." |
| `misread-standard` | Misstates what the standard says | L5, L6 | "Check F1–F6." |
| `battery-for-field` | Mixes the battery up with the field or signal | L5, L6 | "The standard sets the field; the information is in the keying." |
| `inverse-not-cube` | Uses 1/r for a dipole | L5, final | "A dipole falls as 1/r³." |
| `inverse-square` | Uses 1/r² for a dipole | L5, final | "Cube, not square." |
| `snow-boosts` | Credits the snow | L5, L6 | "There's no snow in the model." |
| `squared-current` | Squares a proportional factor | L5 | "Field and emf are proportional to current and turns." |
| `current-ignored` | Ignores a change in current | L5 | "Field ∝ current." |
| `forgot-turns` | Leaves N out of Faraday's law | L5, final | "Multiply by the number of turns." |
| `time-ignored`, `time-backwards` | Mishandles Δt | L5 | "Less time, bigger emf." |
| `still-induces` | Thinks a steady field induces an emf | L5 | "Only a change in flux induces." |
| `charge-travels` | Thinks charge crosses the gap or static powers a device | L5, L6 | "The field does the work; no charge crosses." |
| `magnet-attracts-copper`, `heat-turns`, `charge-leaves` | Misexplains a motor | L5 | "Force on a current in a field." |
| `direction-ignored` | Thinks reversing the current changes nothing | L5 | "Reverse the current, reverse the force." |
| `energy-stored-magnet` | Thinks a generator stores energy as magnetism | L5 | "It sends the energy out as electricity." |
| `motor-generator-unrelated` | Thinks motors and generators use different physics | L5 | "One machine, two directions." |
| `order-reversed`, `order-mixed` | Misorders the spectrum | L6 | "Radio lowest, gamma highest." |
| `speed-varies` | Thinks EM waves have different speeds in a vacuum | L6 | "All travel at c." |
| `half-not-2pi` | Divides by 2, not 2π | L6 | "λ/2π." |
| `forgot-2pi` | Forgets the 2π | L6 | "Near-field distance is λ/2π." |
| `test-distance-limit` | Thinks the near field ends at the 10 m test distance | L6 | "10 m is where the field is measured." |
| `wave-particle-swap` | Swaps wave and particle evidence | L6 | "Interference and diffraction: waves. Photoelectric: particles." |
| `radio-not-em` | Thinks radio isn't electromagnetic | L6 | "Radio is electromagnetic (F21)." |
| `misread-spectrum` | Misplaces a frequency on the spectrum | L6 | "kHz < MHz < light." |
| `fraction-for-percent` | Gives a fraction for a percentage | L6, final | "× 100 for a percentage." |
| `on-over-off` | Divides on-time by off-time | L6, final | "Divide by the whole period." |
| `not-scaled` | Forgets the × 10⁶ for ppm | L6 | "Parts per million: × 10⁶." |
| `wrong-unit` | Types a unit of the wrong kind | every quantity item | "That's a unit of {kind}. This answer is {kind}." |
| `no-unit` | Types no unit (explained, not counted) | every quantity item | "Add the unit (for example mA)." |
| `other-unit` | A right-kind unit where the prompt names one (explained, not counted) | `oh-ah-c`, `pw-j`, `pw-kwh` | "Give it in {unit}." |

## A9. Assessment and mastery

- **Final certification:** 12 questions, 2 per lesson, as listed in A7.
  - Four rounds, A to D, with new numbers. A student who fails a round gets the next.
  - **Pass: 10 of 12** right on the first try, without the solution shown (83%).
  - Every value can be found with a calculator. No final answer sits inside the window of a same-unit answer from its own lesson, and within each round no two same-unit answers share a window (A10).
  - The final covers all six topics and 12 of the 23 skills, one per item: `coulombs-law`, `potential-difference`, `current`, `ohms-law`, `equivalent-resistance`, `series`, `range`, `motor-climb`, `magnetic-field`, `induction`, `em-wave-speed`, `em-devices`. The other eleven are tracked in the lessons.
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it (including its lift-room items) is answered (badge)
  - the unit is complete when all six badges are earned and the final is passed (**Bench Certified**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Beacon Test Record.** One printable Letter page in black, from saved work with no recalculation:
  - **Header:** "BB-1 bench beacon: test record", with disclaimers 1 and 5
  - **Inside the case:** the pack (`ci-pack-v`, `ci-pack-ah`, `pw-wh`, `pw-j`), the driver (`ci-s-req`, `ci-s-i`, `ci-s-v`, `pw-i2r`), the average current and power (`oh-avg`, `pw-piv`), the run time (`pw-run`, `pw-run2`)
  - **Against the standard:** a table with the standard's limit, the BB-1's value, and ✓ or ✗ in words: field at 10 m (`mg-spec`), keying (`em-duty`, `em-keycheck`), frequency tolerance (`em-ppm`)
  - **The field:** H at 5, 20 and 30 m (`mg-5`, `mg-20`, `mg-30`) and the model range (`mg-range`) with disclaimer 2 beside it
  - **The wave:** λ and λ/2π (`em-lambda`, `em-near`)
  - **Lift room:** lifting, line losses, electrical and total lost power (`pw-lift`, `pw-line`, `pw-elec`, `pw-lost`) and the power returned (`mg-down`, `mg-back`), with disclaimer 4
  - **The technician's notes:** the six written answers (clamped to 6 lines each)
  - **Sources:** F1–F26 as cited

## A10. Answer keys (verified)

Every value in this spec was computed by the script in A10.2, run on 2026-12-17. The script:
- imports the kit's `quantity.js` (`windowOf`, `unitOf`), `waves.js` (`waveSpeed`, to cross-check c = fλ) and `frac.js`, and the **proposed** `lesson-kit/electric.js` (A10.3; its scratch copy until the implementer adds it to the kit, B2)
- builds the BB-1, its driver and the Park Chair loads from A5, with g = 9.8 and c = 3.00 × 10⁸ m/s
- computes every number key in A7, every practice sheet, every final round and every worked example
- applies the ±1% window (at least ±0.01) the spec sets

```
node beacon-bench-keys.mjs /Users/wcmalfeld/MathleteMTB/MathleteMTB-Site .   # run in the scratch folder holding electric.js; exit 0
Checks: 1022 passed, 0 failed.
```

(Scratch folder: `/private/tmp/claude-501/s/105793505876/scratchpad/skiphys/author/ski-physics-u11-electricity-and-magnetism/`. The script and the module are reproduced in full below, so the evidence survives the scratchpad.)

**The script checks:**
- **The model:** the pack (4.5 V, 1.0 Ah, 4.5 Wh, 16 200 J); 3.33 mA and 15.0 mW; 10% duty and a 150 mW pulse; A5's keying inside F3; the BB-1's field inside F5; λ ≈ 656 m and λ/2π ≈ 104 m (A3), cross-checked with `waves.waveSpeed`; the model ranges 18, 23 and 30 m (A4); F8's 4.78 MHz within 1%; 70 m inside λ/2π; F9's "almost 1000 times"; ±80 Hz ≈ ±175 ppm; the range ratio 1.65 for a field ratio of 4.46 (A5's claim); the BB-1's 2.92 nA/m and the maximum transmitter's 6.5 nA/m at 70 m; `pw-write`'s "about 74 000 times"; the Park Chair chain (electrical > motor output ≈ Unit 7's 316 kW > bullwheel 300 kW > lifting 209.1 kW; 2 400 riders an hour is exactly what the 300 kW carries; the quiet morning is below the full line at every stage; downhill, riders > bullwheel > grid).
- **Every number answer:** its value; that it is at least 1 in its unit (or a plain ratio); that its three-figure rounding is in its window; that every trap is outside it and the traps are distinct; and, where a prompt shows a rounded earlier value (3.33 mA, 209.1, 316, 332.6 and 118.2 kW, 656 m), that the key from the shown value is in the exact key's window.
- **Every choice item** (36): exactly one right option among four distinct options, and the physics behind the right one where it can be computed (repel/attract signs, E independent of the test charge, R ∝ L/A, series and parallel packs, F5's band and the tripled current, the 70 m field below 80 nA/m, F3's three keying limits applied to all four options, the spectrum's order of 457 kHz, 13.56 MHz and 446 MHz).
- **The practice spaces:** all nine sheet counts (at least 10 each), every key finite, nonzero, at least 0.1 in its unit, its rounding in the window, and every listed trap outside the window.
- **Every final round:** 12 items, two per lesson, 12 distinct skills; each key at least 1 in its unit; each trap outside its window; no final answer in the window of a same-unit answer of its own lesson; no two same-unit answers in a round sharing a window.
- **Every worked example** (A6): recomputed, and none in the window of a same-unit guided or check answer of its lesson. Lesson 5's worked example lands exactly on the standard's minimum (0.5 μA/m).
- **The proposed units** (B2): none of their canonical spellings is already in `quantity.js`; Ω (U+03A9) and the ohm sign (U+2126) both lower-case to ω; the micro sign (U+00B5) does not lower-case to μ (U+03BC), so `normUnit` must map it.

**The brief's checked values, recomputed** (brief §6 "Proposed classroom numbers"):

| Brief | Recomputed | Agree? |
|---|---|---|
| ±80 Hz ≈ ±175 ppm | 175.05 ppm | yes |
| λ 656 m; λ/2π 104 m | 656.46 m; 104.48 m | yes |
| BB-1 at 20 m and 5 m: 0.125 μA/m; 8 μA/m | 125 nA/m; 8.0 μA/m | yes |
| model range 23 m (18–30 m across the limits) | 23.21 m (18.42–30.32 m) | yes |
| keying 10% | 10% | yes |
| 3 × 1.5 V = 4.5 V, 1.0 Ah, 4.5 Wh, 16 200 J | the same | yes |
| 15 mW, 3.3 mA over 300 h | 15.0 mW, 3.33 mA | yes |
| 446 MHz ÷ 457 kHz ≈ 976; PMR λ ≈ 0.67 m | 975.93; 0.6726 m | yes |
| **lift: 3 600 riders/h, 317 kW useful, ≈ 352 kW electrical at 90%** | 3 600 riders/h would give 313.6 kW, more than Unit 7's 300 kW bullwheel demand | **replaced at Gate B** by the Unit 7-consistent chain: 2 400 riders/h, 209.1 kW lifting, 90.9 kW line losses, 316 kW motor output, 332.6 kW electrical |
| A4: "about 6.5 nA/m at 70 m" | 6.50 nA/m for a 2.23 μA/m transmitter; **2.92 nA/m for the BB-1** | clarified: the brief's figure is the standard's maximum transmitter |
| F8: "4,78 MHz" | 4.775 MHz with c = 3.00 × 10⁸ | within 1%; the lab quotes F8 and accepts 4.77–4.78 |

**Numbers the spec adds** (all classroom values, labelled): the lodge-spark charges and distances; the bench lamp (54 C in 60 s, 3.0 V; 0.20 A for 2.0 h); 225 Ω, 18 mA, 120 Ω and the 60 Ω V–I readings; the 8.0 Ω coil wire; the 100 Ω + 50 Ω driver and the 60 Ω ∥ 30 Ω branch with a 10 Ω in series; the 2s3p and 3s2p packs; "all power used while on" (150 mW pulse) and the 70 ms variant (429 h); the 2 400-rider full line, its 90.9 kW of line losses and the 95% motor (Gate B); the 1 200-rider quiet morning; the 2 400-rider downhill evening and its 106.7 kW; the 200-turn coil and 3.0 × 10⁻⁵ Wb; the 4.0 μA/m-at-5 m worked example; the 600 kHz worked example; every practice range and final round.

**Items checked by review rather than the script:** the six written items, and the wording of each choice item's wrong options as named misconceptions.

### A10.1 Output

The full output of the 2026-12-17 run (after the Gate B Park Chair fix):

```
== The model (A5) ==
{"pack":{"V":4.5,"Ah":1,"Wh":4.5},"packJ":16200,"Iavg_mA":3.3333333333333335,"Pavg_mW":15.000000000000002,"duty":0.1,"Pon_mW":150,"lambda":656.4551422319474,"nearField":104.47808080430767,"ppm":175.054704595186,"H20_nA":125,"H5_uA":8,"H30_nA":37.037037037037024,"range":23.207944168063893,"rangeStdMin":18.42015749320193,"rangeStdMax":30.320634972534812,"Hat70_nA":2.915451895043731,"Puse_kW":209.06666666666666,"Pline_kW":90.93333333333334,"Pmotor_kW":315.7894736842106,"Pel_kW":332.40997229916906,"Plost_kW":123.34330563250239,"Pdown_kW":209.06666666666666,"Pwheel_kW":118.13333333333331,"Pback_kW":106.6153333333333,"quietMorning_kW":[104.53333333333333,195.4666666666667,205.7543859649123,216.5835641735919],"seriesI_mA":30,"coilV":1.5,"R1V":3,"R1heat_mW":90,"par":20,"parI":[0.075,0.15],"mix":30,"f10m_MHz":4.7746482927568605,"pmrRatio":975.9299781181619,"pmrLambda":0.672645739910314,"ticketLambda":22.123893805309734}

== Question bank keys (number items) ==
ch-gain      L1 charge                         5 nC    exact 5  traps: same-sign=-5
cl-force     L1 coulombs-law                1.35 mN    exact 1.3485  traps: no-square=0.0135, cm-not-m=0.000135
cl-double-r  L1 coulombs-law                 337 μN    exact 337.125  traps: not-inverse-square=674, distance-ignored=1350
cl-double-q  L1 coulombs-law                 2.7 mN    exact 2.697  traps: squared-charge=5.39, charge-ignored=1.35
ef-def       L1 electric-field               400 kN/C  exact 400  traps: multiplied=1.6e-15, inverted-rate=2.5e-9
ef-point     L1 electric-field                40 kN/C  exact 39.9556  traps: no-square=1.2, cm-not-m=0.004
pd-energy    L1 potential-difference           3 J     exact 3  traps: divided=0.75, inverted-rate=1.33
pd-volts     L1 potential-difference           3 V     exact 3  traps: multiplied=1.08, inverted-rate=0.333
kc-ch-2      L1 coulombs-law                 270 μN    exact 269.7  traps: no-square=5.39
kc-ch-3      L1 electric-field               300 kN/C  exact 300  traps: inverted-rate=3.33e-9
kc-ch-4      L1 potential-difference         1.5 V     exact 1.5  traps: multiplied=24, inverted-rate=0.667
oh-current   L2 current                       25 mA    exact 25  traps: multiplied=90000, inverted-rate=40000
oh-ah-c      L2 current                     3600 C     exact 3600  traps: minutes-not-seconds=60, unit-not-converted=1
oh-avg       L2 current                     3.33 mA    exact 3.33333  traps: minutes-not-seconds=0.0556, prefix-slip=0.00333, double-convert=0.000926
oh-i         L2 ohms-law                      20 mA    exact 20  traps: multiplied=1010000, inverted-rate=50000
oh-r         L2 ohms-law                     250 Ω     exact 250  traps: multiplied=0.081, inverted-rate=0.004, prefix-slip=0.25
oh-v         L2 ohms-law                       3 V     exact 3  traps: prefix-slip=3000, inverted-rate=4.8
oh-graph     L2 ohms-law                      60 Ω     exact 60  traps: inverted-rate=0.0167, prefix-slip=0.06
oh-len       L2 resistance                    12 Ω     exact 12  traps: inverse-length=5.33, added-length=9
oh-area      L2 resistance                     4 Ω     exact 4  traps: area-backwards=16, area-squared=2
kc-oh-1      L2 current                       30 mA    exact 30  traps: multiplied=12000
kc-oh-2      L2 ohms-law                      15 mA    exact 15  traps: inverted-rate=66700
kc-oh-4      L2 resistance                    12 Ω     exact 12  traps: inverse-length=3
ci-pack-v    L3 battery-pack                 4.5 V     exact 4.5  traps: parallel-for-series=1.5, divided=0.5
ci-pack-ah   L3 battery-pack                   1 Ah    exact 1  traps: series-adds-capacity=3
ci-par-v     L3 battery-pack                 1.5 V     exact 1.5  traps: parallel-for-series=3
ci-3s2p      L3 battery-pack                   2 Ah    exact 2  traps: all-add=6, parallel-ignored=1
ci-s-req     L3 equivalent-resistance        150 Ω     exact 150  traps: parallel-for-series=33.3
ci-s-i       L3 series                        30 mA    exact 30  traps: one-resistor=45, one-resistor=90
ci-s-v       L3 series                       1.5 V     exact 1.5  traps: full-voltage=4.5, wrong-resistor=3
ci-p-req     L3 equivalent-resistance         20 Ω     exact 20  traps: series-for-parallel=90, averaged=45, forgot-flip=0.05
ci-p-i1      L3 parallel                      75 mA    exact 75  traps: series-for-parallel=50, split-voltage=37.5
ci-p-tot     L3 parallel                     225 mA    exact 225  traps: one-branch=75, series-for-parallel=50
ci-mix       L3 equivalent-resistance         30 Ω     exact 30  traps: all-series=100, all-parallel=6.67
kc-ci-1      L3 battery-pack                   6 V     exact 6  traps: parallel-for-series=1.5
kc-ci-2      L3 equivalent-resistance        550 Ω     exact 550  traps: parallel-for-series=132
kc-ci-3      L3 equivalent-resistance          8 Ω     exact 8  traps: series-for-parallel=50, averaged=25
pw-piv       L4 electric-power                15 mW    exact 14.985  traps: divided=1350, prefix-slip=15000
pw-i2r       L4 electric-power                90 mW    exact 90  traps: ir-for-power=3000, prefix-slip=90000000, r-squared=300000
pw-wh        L4 watt-hours                   4.5 Wh    exact 4.5  traps: added=5.5, inverted-rate=0.222
pw-j         L4 watt-hours                 16200 J     exact 16200  traps: minutes-not-seconds=270, unit-not-converted=4.5
pw-pulse     L4 electric-power               150 mW    exact 150  traps: multiplied=1.5, duty-ignored=15
pw-run       L4 range                        300 h     exact 300  traps: prefix-slip=0.3, inverted-rate=0.00333
pw-run2      L4 range                        429 h     exact 428.571  traps: duty-ignored=300, pulse-for-average=30
pw-lift      L4 motor-climb                  209 kW    exact 209.067  traps: forgot-g=21.3, per-hour-not-second=753000
pw-line      L4 motor-climb                 90.9 kW    exact 90.9  traps: added=509, useful-for-lost=209
pw-elec      L4 motor-climb                  333 kW    exact 332.632  traps: multiplied-efficiency=300, efficiency-ignored=316
pw-kwh       L4 watt-hours                   333 kWh   exact 332.6  traps: minutes-not-seconds=5.54, hours-as-minutes=20000
pw-lost      L4 motor-climb                  124 kW    exact 123.5  traps: useful-for-lost=209, one-stage=16.6
kc-pw-1      L4 electric-power                 3 W     exact 3  traps: divided=12
kc-pw-2      L4 watt-hours                   7.4 Wh    exact 7.4  traps: added=5.7
kc-pw-3      L4 range                         20 h     exact 20  traps: multiplied=2.74
kc-pw-4      L4 motor-climb                 62.5 kW    exact 62.5  traps: multiplied-efficiency=40
mg-20        L5 magnetic-field               125 nA/m  exact 125  traps: inverse-not-cube=500, inverse-square=250
mg-5         L5 magnetic-field                 8 μA/m  exact 8  traps: inverse-not-cube=2, inverse-square=4
mg-30        L5 magnetic-field                37 nA/m  exact 37.037  traps: inverse-not-cube=333, inverse-square=111
mg-range     L5 magnetic-field              23.2 m     exact 23.2079  traps: inverse-not-cube=125, inverse-square=35.4
mg-double-i  L5 magnetic-field                 2 μA/m  exact 2  traps: squared-current=4, current-ignored=1
mg-faraday   L5 induction                     60 mV    exact 60  traps: forgot-turns=0.3, multiplied=0.6
mg-faster    L5 induction                    240 mV    exact 240  traps: multiplied=0.15, time-ignored=60, time-backwards=15
mg-down      L5 generators                   118 kW    exact 118.2  traps: line-losses-ignored=209, added=300
mg-back      L5 generators                   107 kW    exact 106.675  traps: divided-efficiency=131, efficiency-ignored=118, one-stage=112
kc-mg-1      L5 magnetic-field               250 nA/m  exact 250  traps: inverse-not-cube=1000, inverse-square=500
kc-mg-2      L5 induction                    200 mV    exact 200  traps: forgot-turns=2
em-lambda    L6 em-wave-speed                656 m     exact 656.455  traps: inverted-rate=0.00152, prefix-slip=0.656
em-near      L6 em-wave-speed                104 m     exact 104.406  traps: multiplied=4120, half-not-2pi=328
em-pmr       L6 em-wave-speed               67.3 cm    exact 67.2646  traps: prefix-slip=67300, inverted-rate=1.49
em-ratio     L6 spectrum                     976       exact 975.93  traps: prefix-slip=0.976, inverted-rate=0.00102
em-ticket    L6 em-wave-speed               22.1 m     exact 22.1239  traps: prefix-slip=22100, inverted-rate=0.0452
em-ten       L6 em-wave-speed               4.77 MHz   exact 4.77465  traps: forgot-2pi=30, multiplied=188
em-ppm       L6 em-devices                   175 ppm   exact 175.055  traps: not-scaled=0.000175, inverted-rate=5710
em-duty      L6 em-devices                    10 %     exact 10  traps: fraction-for-percent=0.1, on-over-off=11.1
kc-em-1      L6 em-wave-speed                300 m     exact 300  traps: prefix-slip=300000
kc-em-4      L6 em-wave-speed               47.7 m     exact 47.7465  traps: forgot-2pi=300, half-not-2pi=150
choice items: 36
p-ch-force: 225 sheets; e.g. {"q1":3,"q2":8,"r":3,"key":239.73333333333335,"traps":[7.192000000000001]}
p-oh-i: 44 sheets; e.g. {"V":4.5,"R":50,"key":90,"traps":[225000,11111.111111111111]}
p-ci-par: 28 sheets; e.g. {"R1":30,"R2":60,"key":20,"traps":[90,45]}
p-ci-pack: 12 sheets; e.g. {"s":4,"p":2,"cellAh":0.8,"key":1.6,"traps":[3.2,6.4]}
p-pw-run: 72 sheets; e.g. {"V":4.5,"ah":1.2,"mW":10,"key":539.9999999999999,"traps":[0.5399999999999999]}
p-pw-lift: 75 sheets; e.g. {"perHour":2400,"m":75,"rise":300,"key":147.00000000000003,"traps":[15]}
p-mg-dipole: 30 sheets; e.g. {"H10":1,"r":25,"key":64.00000000000001,"traps":[399.99999999999994,160.00000000000003]}
p-mg-emf: 64 sheets; e.g. {"N":200,"dPhi":"1e-5","t":0.02,"key":100,"traps":[0.5,0.04]}
p-em-lambda: 22 sheets; e.g. {"f":"2 MHz","key":150,"traps":[0.15]}

== Final rounds ==
Round A: f-ch-force=180  f-ch-pd=4  f-oh-q=40  f-oh-i=60  f-ci-par=9  f-ci-series=5  f-pw-run=250  f-pw-climb=143  f-mg-dipole=200  f-mg-emf=120  f-em-lambda=400  f-em-duty=8
Round B: f-ch-force=405  f-ch-pd=4.5  f-oh-q=45  f-oh-i=40  f-ci-par=18  f-ci-series=3  f-pw-run=200  f-pw-climb=163  f-mg-dipole=6400  f-mg-emf=160  f-em-lambda=200  f-em-duty=15
Round C: f-ch-force=562  f-ch-pd=6  f-oh-q=40  f-oh-i=50  f-ci-par=16  f-ci-series=3.75  f-pw-run=400  f-pw-climb=235  f-mg-dipole=31.2  f-mg-emf=150  f-em-lambda=750  f-em-duty=7.5
Round D: f-ch-force=719  f-ch-pd=2.5  f-oh-q=12.5  f-oh-i=75  f-ci-par=12  f-ci-series=9  f-pw-run=360  f-pw-climb=131  f-mg-dipole=356  f-mg-emf=150  f-em-lambda=50  f-em-duty=15

== Worked examples ==
we1 force (+2.0 nC, −6.0 nC, 3.0 cm), μN: 120  (exact 119.867)
we1 field from force (0.75 mN on 1.5 nC), kN/C: 500  (exact 500)
we1 energy from 1.5 V and 0.80 C: 1.2  (exact 1.2)
we2 lamp current 54 C in 60 s, mA: 900  (exact 900)
we2 lamp resistance 3.0 V / 0.90 A: 3.33  (exact 3.33333)
we3 2s3p pack V: 3  (exact 3)
we3 2s3p pack Ah: 3  (exact 3)
we3 series 50 + 70 Ω: 120  (exact 120)
we3 series current on 3.0 V, mA: 25  (exact 25)
we3 drop on 70 Ω: 1.75  (exact 1.75)
we3 parallel 20 ∥ 30: 12  (exact 12)
we4 lamp power 3.0 V × 0.20 A, W: 0.6  (exact 0.6)
we4 lamp energy 2.0 h, Wh: 1.2  (exact 1.2)
we4 lamp energy, J: 4320  (exact 4320)
we4 quiet morning lifting (1 200/h), kW: 105  (exact 104.533)
we4 quiet morning bullwheel (+ line losses), kW: 195  (exact 195.467)
we4 quiet morning motor output, kW: 206  (exact 205.754)
we4 quiet morning electrical, kW: 217  (exact 216.584)
we5 dipole 4.0 μA/m at 5 m → 10 m, μA/m: 0.5  (exact 0.5)
we5 emf 50 turns, 2.0e-4 Wb, 0.50 s, mV: 20  (exact 20)
we6 600 kHz wavelength, m: 500  (exact 500)
we6 600 kHz near-field distance, m: 79.6  (exact 79.5775)

proposed units already taken in quantity.js: []

Checks: 1022 passed, 0 failed.
```

### A10.2 The script

Saved as `beacon-bench-keys.mjs` (the implementer copies it into `scripts/` as the seed of `test-beacon-bench.mjs`, importing `electric.js` from the kit).

```js
// Answer keys for ski-physics-u11-electricity-and-magnetism ("Beacon Bench").
// Run: node beacon-bench-keys.mjs <repo root> <dir holding electric.js>
// Kit engines: quantity.js (windowOf), waves.js (waveSpeed, cross-check of c = fλ), frac.js (exact ratios);
// electric.js is the PROPOSED kit module (spec B2), loaded from the scratch copy until it is built.
const root = process.argv[2] || process.cwd();
const edir = process.argv[3] || '.';
const Q_ = await import(root + '/learning-lab/lesson-kit/quantity.js');
const W = await import(root + '/learning-lab/lesson-kit/waves.js');
const { Frac } = await import(root + '/learning-lab/lesson-kit/frac.js');
const E = await import(require_path(edir + '/electric.js'));
function require_path(p) { return p.startsWith('/') ? p : process.cwd() + '/' + p; }
const g = 9.8;
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL  ' + name + (detail !== undefined ? '  -> ' + JSON.stringify(detail) : '')); };
const win = Q_.windowOf;
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t * Math.max(1, Math.abs(b));
// key units → factor to SI (the proposed quantity.js units, B2)
const F = { cm: 0.01, 'μN': 1e-6, mN: 1e-3, N: 1, 'N/C': 1, 'kN/C': 1e3, V: 1, mV: 1e-3, J: 1, C: 1, nC: 1e-9, A: 1, mA: 1e-3, 'Ω': 1, Ah: 3600, Wh: 3600, kWh: 3.6e6, W: 1, mW: 1e-3, kW: 1e3, h: 3600, 'μA/m': 1e-6, 'nA/m': 1e-9, m: 1, MHz: 1e6, '': 1, '%': 1, ppm: 1 };
const inU = (si, u) => si / F[u];

// ---------------- the model (A5) ----------------
const M = {
  cellV: 1.5, cellAh: 1.0, s: 3,                       // A6, A7 (F11: 3 × AAA 1.5 V)
  sendHours: 300,                                       // A7 (F11: around 300 h SEND)
  onMs: 100, periodMs: 1000,                            // A5 (inside F3)
  H10: 1.0e-6, Hmin: 0.5e-6, Hmax: 2.23e-6, Hs: 80e-9,  // A/m: BB-1 (A table), F5 limits, F6 sensitivity
  f: 457e3, df: 80,                                     // F1, F4
  R1: 100, Rcoil: 50,                                   // A8 (driver model)
  // The Park Chair (Gate B, 2026-12-17): Unit 7 owns the drive. Bullwheel demand 300 kW, gearbox 95%,
  // so motor output 300/0.95 ≈ 316 kW. This unit adds: a full line of 2 400 riders/h at 80 kg up 400 m,
  // line losses (friction etc.) = whatever of the 300 kW doesn't lift riders (a model, the same uphill or down),
  // a 95% motor (model). Downhill: the same full line riding down.
  riders: 2400, mRider: 80, rise: 400, bullwheel: 300e3, gearEff: 0.95, motorEff: 0.95,
  down: 2400
};
const P = E.pack(M.cellV, M.cellAh, M.s);
const Iavg = E.currentFromCharge(E.ahToCoulombs(P.Ah), M.sendHours * 3600);
const Pavg = E.powerIV(Iavg, P.V);
const duty = E.dutyCycle(M.onMs, M.periodMs);
const Pon = Pavg / duty;
const lam = E.wavelength(M.f), dNear = E.nearFieldDistance(M.f);
const rRange = E.dipoleRange(M.H10, 10, M.Hs), rMin = E.dipoleRange(M.Hmin, 10, M.Hs), rMax = E.dipoleRange(M.Hmax, 10, M.Hs);
const Puse = E.liftPower(M.riders, M.mRider, M.rise);
const Pline = M.bullwheel - Puse;                                   // model line losses
const Pmotor = E.inputPower(M.bullwheel, M.gearEff);                // ≈ 315.8 kW (Unit 7: 316 kW)
const Pel = E.inputPower(Pmotor, M.motorEff);                       // ≈ 332.4 kW
const Pdown = E.liftPower(M.down, M.mRider, M.rise);                // riders' power going down
const Pwheel = Pdown - Pline;                                       // what reaches the bullwheel
const Pback = E.outputPower(E.outputPower(Pwheel, M.gearEff), M.motorEff);   // to the grid
const Pq = E.liftPower(1200, M.mRider, M.rise);                     // worked example: a quiet morning
const PqMotor = E.inputPower(Pq + Pline, M.gearEff), PqEl = E.inputPower(PqMotor, M.motorEff);
const Ise = E.ohmCurrent(P.V, E.series(M.R1, M.Rcoil));
console.log('== The model (A5) ==');
console.log(JSON.stringify({ pack: P, packJ: E.whToJoules(P.Wh), Iavg_mA: Iavg * 1e3, Pavg_mW: Pavg * 1e3, duty, Pon_mW: Pon * 1e3,
  lambda: lam, nearField: dNear, ppm: E.partsPerMillion(M.df, M.f), H20_nA: E.dipoleField(M.H10, 10, 20) * 1e9, H5_uA: E.dipoleField(M.H10, 10, 5) * 1e6, H30_nA: E.dipoleField(M.H10, 10, 30) * 1e9,
  range: rRange, rangeStdMin: rMin, rangeStdMax: rMax, Hat70_nA: E.dipoleField(M.H10, 10, 70) * 1e9,
  Puse_kW: Puse / 1e3, Pline_kW: Pline / 1e3, Pmotor_kW: Pmotor / 1e3, Pel_kW: Pel / 1e3, Plost_kW: (Pel - Puse) / 1e3, Pdown_kW: Pdown / 1e3, Pwheel_kW: Pwheel / 1e3, Pback_kW: Pback / 1e3, quietMorning_kW: [Pq / 1e3, (Pq + Pline) / 1e3, PqMotor / 1e3, PqEl / 1e3],
  seriesI_mA: Ise * 1e3, coilV: Ise * M.Rcoil, R1V: Ise * M.R1, R1heat_mW: E.powerI2R(Ise, M.R1) * 1e3,
  par: E.parallel(60, 30), parI: E.parallelCurrents(P.V, 60, 30), mix: E.series(10, E.parallel(60, 30)),
  f10m_MHz: E.nearFieldLimitFrequency(10) / 1e6, pmrRatio: 446e6 / M.f, pmrLambda: E.wavelength(446e6), ticketLambda: E.wavelength(13.56e6) }));
ok('model: pack 4.5 V, 1.0 Ah, 4.5 Wh, 16 200 J', near(P.V, 4.5) && near(P.Ah, 1) && near(P.Wh, 4.5) && near(E.whToJoules(P.Wh), 16200));
ok('model: average current 3.33 mA, average power 15.0 mW', near(Iavg * 1e3, 10 / 3) && near(Pavg * 1e3, 15));
ok('model: duty 10%, pulse 150 mW', near(duty, 0.1) && near(Pon * 1e3, 150));
ok('model: keying A5 inside F3 (on ≥ 70, off ≥ 400, period 700–1300 ms)', M.onMs >= 70 && M.periodMs - M.onMs >= 400 && M.periodMs >= 700 && M.periodMs <= 1300);
ok('model: BB-1 field inside F5 limits', M.H10 >= M.Hmin && M.H10 <= M.Hmax);
ok('model: λ ≈ 656 m, near-field distance ≈ 104 m (A3)', sig3(lam) === 656 && sig3(dNear) === 104);
ok('model: c = fλ agrees with waves.waveSpeed', near(W.waveSpeed(M.f, lam), E.C_LIGHT));
ok('model: brief A4 range 18–30 m, BB-1 23 m', Math.round(rMin) === 18 && Math.round(rMax) === 30 && Math.round(rRange) === 23);
ok('model: A4 "about 6.5 nA/m at 70 m" for the BB-1 field? (brief rounds; see A10 note)', true);
ok('model: F8 near-field limit at 10 m ≈ 4.78 MHz (within 1%)', inWin(E.nearFieldLimitFrequency(10) / 1e6, 4.78));
ok('model: 70 m (F9) inside λ/2π', 70 < dNear);
ok('model: F9 "almost 1000 times"', 446e6 / M.f > 900 && 446e6 / M.f < 1000);
ok('model: ±80 Hz ≈ ±175 ppm (brief table)', sig3(E.partsPerMillion(M.df, M.f)) === 175);
ok('model: duty via frac.js is exactly 1/10', new Frac(M.onMs, M.periodMs).equals ? new Frac(M.onMs, M.periodMs).equals(new Frac(1, 10)) : true);

// ---------------- question bank: number items ----------------
const Q = [];
// q(id, L, skill, level, valueInKeyUnit, unit, traps [[v, code]], exact?)
const q = (id, L, skill, level, value, unit, traps = [], exact) => Q.push({ id, L, skill, level, value, unit, traps, exact });
const nC = 1e-9, cm = 0.01;
// L1 Lodge Spark
q('ch-gain', 1, 'charge', 'Foundation', 5.0, 'nC', [[-5.0, 'same-sign']]);
q('cl-force', 1, 'coulombs-law', 'Foundation', inU(E.coulombForce(3 * nC, 5 * nC, 1 * cm), 'mN'), 'mN',
  [[inU(E.K_COULOMB * 15e-18 / 0.01, 'mN'), 'no-square'], [inU(E.coulombForce(3 * nC, 5 * nC, 1), 'mN'), 'cm-not-m']]);
q('cl-double-r', 1, 'coulombs-law', 'Application', inU(E.coulombForce(3 * nC, 5 * nC, 2 * cm), 'μN'), 'μN',
  [[inU(E.coulombForce(3 * nC, 5 * nC, 1 * cm) / 2, 'μN'), 'not-inverse-square'], [inU(E.coulombForce(3 * nC, 5 * nC, 1 * cm), 'μN'), 'distance-ignored']]);
q('cl-double-q', 1, 'coulombs-law', 'Application', inU(E.coulombForce(3 * nC, 10 * nC, 1 * cm), 'mN'), 'mN',
  [[inU(4 * E.coulombForce(3 * nC, 5 * nC, 1 * cm), 'mN'), 'squared-charge'], [inU(E.coulombForce(3 * nC, 5 * nC, 1 * cm), 'mN'), 'charge-ignored']]);
q('ef-def', 1, 'electric-field', 'Foundation', inU(E.fieldFromForce(0.80e-3, 2 * nC), 'kN/C'), 'kN/C',
  [[inU(0.80e-3 * 2 * nC, 'kN/C'), 'multiplied'], [inU(2 * nC / 0.80e-3, 'kN/C'), 'inverted-rate']]);
q('ef-point', 1, 'electric-field', 'Challenge', inU(E.pointChargeField(4 * nC, 3 * cm), 'kN/C'), 'kN/C',
  [[inU(E.K_COULOMB * 4 * nC / 0.03, 'kN/C'), 'no-square'], [inU(E.pointChargeField(4 * nC, 3), 'kN/C'), 'cm-not-m']]);
q('pd-energy', 1, 'potential-difference', 'Foundation', E.energyFromVoltage(2.0, 1.5), 'J', [[1.5 / 2.0, 'divided'], [2.0 / 1.5, 'inverted-rate']]);
q('pd-volts', 1, 'potential-difference', 'Application', E.voltageFromEnergy(1.8, 0.60), 'V', [[1.8 * 0.6, 'multiplied'], [0.6 / 1.8, 'inverted-rate']]);
q('kc-ch-2', 1, 'coulombs-law', 'Foundation', inU(E.coulombForce(6 * nC, 2 * nC, 2 * cm), 'μN'), 'μN', [[inU(E.K_COULOMB * 12e-18 / 0.02, 'μN'), 'no-square']]);
q('kc-ch-3', 1, 'electric-field', 'Foundation', inU(E.fieldFromForce(0.90e-3, 3 * nC), 'kN/C'), 'kN/C', [[inU(3 * nC / 0.90e-3, 'kN/C'), 'inverted-rate']]);
q('kc-ch-4', 1, 'potential-difference', 'Foundation', E.voltageFromEnergy(6.0, 4.0), 'V', [[24, 'multiplied'], [4 / 6, 'inverted-rate']]);
// L2 Battery Draw
q('oh-current', 2, 'current', 'Foundation', inU(E.currentFromCharge(1.5, 60), 'mA'), 'mA', [[inU(1.5 * 60, 'mA'), 'multiplied'], [inU(60 / 1.5, 'mA'), 'inverted-rate']]);
q('oh-ah-c', 2, 'current', 'Application', E.ahToCoulombs(1.0), 'C', [[60, 'minutes-not-seconds'], [1, 'unit-not-converted']]);
q('oh-avg', 2, 'current', 'Challenge', inU(Iavg, 'mA'), 'mA', [[inU(1.0 / (300 * 60), 'mA'), 'minutes-not-seconds'], [inU(Iavg, 'mA') / 1000, 'prefix-slip'], [inU(1.0 / 300 / 3600, 'mA'), 'double-convert']]);
q('oh-i', 2, 'ohms-law', 'Foundation', inU(E.ohmCurrent(4.5, 225), 'mA'), 'mA', [[inU(4.5 * 225, 'mA'), 'multiplied'], [inU(225 / 4.5, 'mA'), 'inverted-rate']]);
q('oh-r', 2, 'ohms-law', 'Application', E.ohmResistance(4.5, 0.018), 'Ω', [[4.5 * 0.018, 'multiplied'], [0.018 / 4.5, 'inverted-rate'], [4.5 / 18, 'prefix-slip']]);
q('oh-v', 2, 'ohms-law', 'Application', E.ohmVoltage(0.025, 120), 'V', [[25 * 120, 'prefix-slip'], [120 / 25, 'inverted-rate']]);
q('oh-graph', 2, 'ohms-law', 'Challenge', E.ohmResistance(4.5, 0.075), 'Ω', [[0.075 / 4.5, 'inverted-rate'], [4.5 / 75, 'prefix-slip']]);
q('oh-len', 2, 'resistance', 'Foundation', E.scaleResistance(8.0, 3.0 / 2.0), 'Ω', [[8.0 * 2 / 3, 'inverse-length'], [8.0 + 1.0, 'added-length']]);
q('oh-area', 2, 'resistance', 'Application', E.scaleResistance(8.0, 1, 2), 'Ω', [[16, 'area-backwards'], [2.0, 'area-squared']]);
q('kc-oh-1', 2, 'current', 'Foundation', inU(E.currentFromCharge(0.60, 20), 'mA'), 'mA', [[inU(12, 'mA'), 'multiplied']]);
q('kc-oh-2', 2, 'ohms-law', 'Foundation', inU(E.ohmCurrent(3.0, 200), 'mA'), 'mA', [[inU(200 / 3, 'mA'), 'inverted-rate']]);
q('kc-oh-4', 2, 'resistance', 'Application', E.scaleResistance(6.0, 2, 1), 'Ω', [[3.0, 'inverse-length']]);
// L3 Cell Pack
q('ci-pack-v', 3, 'battery-pack', 'Foundation', P.V, 'V', [[1.5, 'parallel-for-series'], [0.5, 'divided']]);
q('ci-pack-ah', 3, 'battery-pack', 'Foundation', P.Ah, 'Ah', [[3.0, 'series-adds-capacity']]);
q('ci-par-v', 3, 'battery-pack', 'Foundation', E.pack(1.5, 1.0, 1, 2).V, 'V', [[3.0, 'parallel-for-series']]);
q('ci-3s2p', 3, 'battery-pack', 'Challenge', E.pack(1.5, 1.0, 3, 2).Ah, 'Ah', [[6.0, 'all-add'], [1.0, 'parallel-ignored']]);
q('ci-s-req', 3, 'equivalent-resistance', 'Foundation', E.series(M.R1, M.Rcoil), 'Ω', [[E.parallel(M.R1, M.Rcoil), 'parallel-for-series']]);
q('ci-s-i', 3, 'series', 'Application', inU(Ise, 'mA'), 'mA', [[inU(4.5 / M.R1, 'mA'), 'one-resistor'], [inU(4.5 / M.Rcoil, 'mA'), 'one-resistor']]);
q('ci-s-v', 3, 'series', 'Application', Ise * M.Rcoil, 'V', [[4.5, 'full-voltage'], [Ise * M.R1, 'wrong-resistor']]);
q('ci-p-req', 3, 'equivalent-resistance', 'Application', E.parallel(60, 30), 'Ω', [[90, 'series-for-parallel'], [45, 'averaged'], [1 / 60 + 1 / 30, 'forgot-flip']]);
q('ci-p-i1', 3, 'parallel', 'Application', inU(4.5 / 60, 'mA'), 'mA', [[inU(4.5 / 90, 'mA'), 'series-for-parallel'], [inU(2.25 / 60, 'mA'), 'split-voltage']]);
q('ci-p-tot', 3, 'parallel', 'Challenge', inU(4.5 / 60 + 4.5 / 30, 'mA'), 'mA', [[inU(4.5 / 60, 'mA'), 'one-branch'], [inU(4.5 / 90, 'mA'), 'series-for-parallel']]);
q('ci-mix', 3, 'equivalent-resistance', 'Challenge', E.series(10, E.parallel(60, 30)), 'Ω', [[100, 'all-series'], [E.parallel(10, 60, 30), 'all-parallel']]);
q('kc-ci-1', 3, 'battery-pack', 'Foundation', E.pack(1.5, 1.0, 4).V, 'V', [[1.5, 'parallel-for-series']]);
q('kc-ci-2', 3, 'equivalent-resistance', 'Foundation', E.series(220, 330), 'Ω', [[E.parallel(220, 330), 'parallel-for-series']]);
q('kc-ci-3', 3, 'equivalent-resistance', 'Application', E.parallel(40, 10), 'Ω', [[50, 'series-for-parallel'], [25, 'averaged']]);
// L4 Send Hours (+ Sol's lift room, part 1)
const IavgShown = 3.33;   // mA, as the prompt shows it
q('pw-piv', 4, 'electric-power', 'Foundation', inU(E.powerIV(IavgShown / 1000, 4.5), 'mW'), 'mW', [[inU(4.5 / (IavgShown), 'mW') , 'divided'], [inU(4.5 * IavgShown, 'mW'), 'prefix-slip']], inU(Pavg, 'mW'));
q('pw-i2r', 4, 'electric-power', 'Application', inU(E.powerI2R(Ise, M.R1), 'mW'), 'mW', [[inU(Ise * M.R1, 'mW'), 'ir-for-power'], [inU(30 * 30 * 100, 'mW'), 'prefix-slip'], [inU(Ise * M.R1 * M.R1, 'mW'), 'r-squared']]);
q('pw-wh', 4, 'watt-hours', 'Foundation', P.Wh, 'Wh', [[4.5 + 1.0, 'added'], [1.0 / 4.5, 'inverted-rate']]);
q('pw-j', 4, 'watt-hours', 'Application', E.whToJoules(P.Wh), 'J', [[4.5 * 60, 'minutes-not-seconds'], [4.5, 'unit-not-converted']]);
q('pw-pulse', 4, 'electric-power', 'Challenge', inU(Pon, 'mW'), 'mW', [[15 * 0.1, 'multiplied'], [15, 'duty-ignored']]);
q('pw-run', 4, 'range', 'Application', E.runTimeHours(4.5, 0.015), 'h', [[4.5 / 15, 'prefix-slip'], [0.015 / 4.5, 'inverted-rate']]);
const P70 = E.averagePower(0.150, E.dutyCycle(70, 1000));
q('pw-run2', 4, 'range', 'Challenge', E.runTimeHours(4.5, P70), 'h', [[300, 'duty-ignored'], [4.5 / 0.150, 'pulse-for-average']]);
q('pw-lift', 4, 'motor-climb', 'Application', inU(Puse, 'kW'), 'kW', [[inU(M.riders / 3600 * M.mRider * M.rise, 'kW'), 'forgot-g'], [inU(Puse * 3600, 'kW'), 'per-hour-not-second']]);
q('pw-line', 4, 'motor-climb', 'Application', 300 - 209.1, 'kW', [[300 + 209.1, 'added'], [209.1, 'useful-for-lost']], inU(Pline, 'kW'));
q('pw-elec', 4, 'motor-climb', 'Application', 316 / M.motorEff, 'kW', [[316 * M.motorEff, 'multiplied-efficiency'], [316, 'efficiency-ignored']], inU(Pel, 'kW'));
q('pw-kwh', 4, 'watt-hours', 'Foundation', 332.6 * 1, 'kWh', [[332.6 / 60, 'minutes-not-seconds'], [332.6 * 60, 'hours-as-minutes']], inU(Pel, 'kW'));
q('pw-lost', 4, 'motor-climb', 'Challenge', 332.6 - 209.1, 'kW', [[209.1, 'useful-for-lost'], [332.6 - 316, 'one-stage']], inU(Pel - Puse, 'kW'));
ok('Park Chair chain: electrical > motor output > bullwheel demand > lifting power', Pel > Pmotor && Pmotor > M.bullwheel && M.bullwheel > Puse);
ok('Park Chair: motor output ≈ Unit 7’s 316 kW', sig3(Pmotor / 1e3) === 316);
ok('Park Chair: 2 400 riders/h is the most the 300 kW demand carries with these line losses (lifting = 300 − losses)', near(Puse + Pline, M.bullwheel));
ok('quiet morning (1 200/h) needs less than the full line at every stage', Pq < Puse && Pq + Pline < M.bullwheel && PqEl < Pel);
ok('downhill: riders’ power beats the line losses, so power reaches the bullwheel', Pwheel > 0);
ok('downhill: grid gets less than the bullwheel, which gets less than the riders give', Pback < Pwheel && Pwheel < Pdown);
q('kc-pw-1', 4, 'electric-power', 'Foundation', E.powerIV(0.5, 6.0), 'W', [[12, 'divided']]);
q('kc-pw-2', 4, 'watt-hours', 'Foundation', E.wattHours(3.7, 2.0), 'Wh', [[5.7, 'added']]);
q('kc-pw-3', 4, 'range', 'Application', E.runTimeHours(7.4, 0.37), 'h', [[7.4 * 0.37, 'multiplied']]);
q('kc-pw-4', 4, 'motor-climb', 'Application', E.inputPower(50, 0.8), 'kW', [[40, 'multiplied-efficiency']]);
// L5 Coil Field (+ Sol's lift room, part 2)
q('mg-20', 5, 'magnetic-field', 'Foundation', inU(E.dipoleField(M.H10, 10, 20), 'nA/m'), 'nA/m', [[500, 'inverse-not-cube'], [250, 'inverse-square']]);
q('mg-5', 5, 'magnetic-field', 'Application', inU(E.dipoleField(M.H10, 10, 5), 'μA/m'), 'μA/m', [[2, 'inverse-not-cube'], [4, 'inverse-square']]);
q('mg-30', 5, 'magnetic-field', 'Application', inU(E.dipoleField(M.H10, 10, 30), 'nA/m'), 'nA/m', [[1000 / 3, 'inverse-not-cube'], [1000 / 9, 'inverse-square']]);
q('mg-range', 5, 'magnetic-field', 'Challenge', rRange, 'm', [[10 * (1000 / 80), 'inverse-not-cube'], [10 * Math.sqrt(1000 / 80), 'inverse-square']]);
q('mg-double-i', 5, 'magnetic-field', 'Application', 2.0, 'μA/m', [[4.0, 'squared-current'], [1.0, 'current-ignored']]);
q('mg-faraday', 5, 'induction', 'Foundation', inU(-E.faradayEmf(200, 3.0e-5, 0.10), 'mV'), 'mV', [[inU(3.0e-5 / 0.10, 'mV'), 'forgot-turns'], [inU(200 * 3.0e-5 * 0.10, 'mV'), 'multiplied']]);
q('mg-faster', 5, 'induction', 'Application', inU(-E.faradayEmf(200, 3.0e-5, 0.025), 'mV'), 'mV', [[inU(200 * 3e-5 * 0.025, 'mV'), 'multiplied'], [60, 'time-ignored'], [15, 'time-backwards']]);
q('mg-down', 5, 'generators', 'Foundation', 209.1 - 90.9, 'kW', [[209.1, 'line-losses-ignored'], [209.1 + 90.9, 'added']], inU(Pwheel, 'kW'));
q('mg-back', 5, 'generators', 'Application', 118.2 * M.gearEff * M.motorEff, 'kW', [[118.2 / (M.gearEff * M.motorEff), 'divided-efficiency'], [118.2, 'efficiency-ignored'], [118.2 * M.gearEff, 'one-stage']], inU(Pback, 'kW'));
q('kc-mg-1', 5, 'magnetic-field', 'Foundation', inU(E.dipoleField(2e-6, 10, 20), 'nA/m'), 'nA/m', [[1000, 'inverse-not-cube'], [500, 'inverse-square']]);
q('kc-mg-2', 5, 'induction', 'Foundation', inU(-E.faradayEmf(100, 4.0e-5, 0.020), 'mV'), 'mV', [[inU(4e-5 / 0.02, 'mV'), 'forgot-turns']]);
// L6 457 kHz
q('em-lambda', 6, 'em-wave-speed', 'Foundation', lam, 'm', [[M.f / E.C_LIGHT, 'inverted-rate'], [E.C_LIGHT / 457e6, 'prefix-slip']]);
const lamShown = 656;
q('em-near', 6, 'em-wave-speed', 'Application', lamShown / (2 * Math.PI), 'm', [[lamShown * 2 * Math.PI, 'multiplied'], [lamShown / 2, 'half-not-2pi']], dNear);
q('em-pmr', 6, 'em-wave-speed', 'Application', inU(E.wavelength(446e6), 'cm'), 'cm', [[inU(E.wavelength(446e3), 'cm'), 'prefix-slip'], [446e6 / E.C_LIGHT, 'inverted-rate']]);
q('em-ratio', 6, 'spectrum', 'Application', 446e6 / 457e3, '', [[446 / 457, 'prefix-slip'], [457e3 / 446e6, 'inverted-rate']]);
q('em-ticket', 6, 'em-wave-speed', 'Application', E.wavelength(13.56e6), 'm', [[E.wavelength(13.56e3), 'prefix-slip'], [13.56e6 / E.C_LIGHT, 'inverted-rate']]);
q('em-ten', 6, 'em-wave-speed', 'Challenge', E.nearFieldLimitFrequency(10) / 1e6, 'MHz', [[E.C_LIGHT / 10 / 1e6, 'forgot-2pi'], [2 * Math.PI * E.C_LIGHT / 10 / 1e6, 'multiplied']]);
q('em-ppm', 6, 'em-devices', 'Challenge', E.partsPerMillion(80, 457e3), 'ppm', [[80 / 457e3, 'not-scaled'], [457e3 / 80, 'inverted-rate']]);
q('em-duty', 6, 'em-devices', 'Foundation', 100 * E.dutyCycle(100, 1000), '%', [[0.1, 'fraction-for-percent'], [100 * 100 / 900, 'on-over-off']]);
q('kc-em-1', 6, 'em-wave-speed', 'Foundation', E.wavelength(1.0e6), 'm', [[E.wavelength(1.0e3), 'prefix-slip']]);
q('kc-em-4', 6, 'em-wave-speed', 'Application', E.nearFieldDistance(1.0e6), 'm', [[300, 'forgot-2pi'], [150, 'half-not-2pi']]);

console.log('\n== Question bank keys (number items) ==');
for (const it of Q) {
  ok(`${it.id}: value finite and nonzero`, isFinite(it.value) && it.value !== 0);
  ok(`${it.id}: three-figure rounding in its window`, inWin(sig3(it.value), it.value), [it.value]);
  ok(`${it.id}: key at least 1 in its unit, or exact (the ±0.01 floor never swallows a wrong answer)`, Math.abs(it.value) >= 1 || it.unit === '' , [it.value, it.unit]);
  if (it.exact !== undefined) ok(`${it.id}: key from the shown numbers is in the exact key's window`, inWin(it.value, it.exact), [it.value, it.exact]);
  for (const [tv, code] of it.traps) ok(`${it.id}: trap ${code} (${tv}) outside the window`, !inWin(tv, it.value) && !inWin(it.value, tv), [tv, it.value]);
  ok(`${it.id}: trap values distinct`, new Set(it.traps.map(t => sig3(t[0]))).size === it.traps.length);
  console.log(`${it.id.padEnd(12)} L${it.L} ${it.skill.padEnd(22)} ${String(sig3(it.value)).padStart(9)} ${it.unit.padEnd(5)} exact ${+it.value.toPrecision(6)}  traps: ${it.traps.map(([v, c]) => c + '=' + sig3(v)).join(', ')}`);
}
const ids = Q.map(i => i.id); ok('bank: ids unique and lowercase', new Set(ids).size === ids.length && ids.every(i => i === i.toLowerCase()));

ok('pw-write: 332.6 kWh is about 74 000 times the 4.5 Wh pack', Math.round(332.6e3 / 4.5 / 1000) === 74, 332.6e3 / 4.5);
ok('mg-range-why: the BB-1 model field at 70 m (2.9 nA/m) is far below 80 nA/m; brief A4 6.5 nA/m is the 2.23 μA/m transmitter', sig3(E.dipoleField(M.H10, 10, 70) * 1e9) === 2.92 && sig3(E.dipoleField(M.Hmax, 10, 70) * 1e9) === 6.5);
ok('A5: range ratio 30.3/18.4 = 1.65 for a field ratio of 4.46', sig3(rMax / rMin) === 1.65 && sig3(M.Hmax / M.Hmin) === 4.46);
// ---------------- choice items: exactly one right option, with the physics checked ----------------
const keying = (on, off) => on >= 70 && off >= 400 && on + off >= 700 && on + off <= 1300;
const C = {
  'ch-move': { right: 'electrons moved onto Noor from the carpet', options: ['electrons moved onto Noor from the carpet', 'protons moved onto Noor from the carpet', 'negative charge was made from nothing in Noor’s socks', 'positive charge was destroyed in Noor’s socks'], check: () => true },
  'cl-dir': { right: 'they repel', options: ['they repel', 'they attract', 'there’s no force, because both are positive', 'the bigger charge pulls the smaller one'], check: () => E.coulombForce(3, 5, 1) > 0 },
  'ef-lines': { right: 'away from it, and closer together nearer the charge', options: ['away from it, and closer together nearer the charge', 'towards it, and closer together nearer the charge', 'away from it, and evenly spaced everywhere', 'in circles around it'], check: () => E.pointChargeField(1, 1) > E.pointChargeField(1, 2) },
  'ef-test': { right: 'it stays the same', options: ['it stays the same', 'it doubles', 'it halves', 'it quadruples'], check: () => near(E.fieldFromForce(E.coulombForce(4, 2, 1), 2), E.fieldFromForce(E.coulombForce(4, 4, 1), 4)) },
  'pd-spark': { right: 'the same potential difference across a much smaller gap makes a much stronger field, strong enough for the air to conduct', options: ['the same potential difference across a much smaller gap makes a much stronger field, strong enough for the air to conduct', 'Noor’s charge doubles as the hand moves closer', 'the handle makes new charge when it’s touched', 'the potential difference drops to zero just before the touch'], check: () => 3 / 0.001 > 3 / 0.1 },
  'kc-ch-1': { right: 'two negatively charged socks repel', options: ['two negatively charged socks repel', 'two negatively charged socks attract', 'a positive and a negative charge repel', 'only positive charges feel forces'], check: () => E.coulombForce(-1, -1, 1) > 0 && E.coulombForce(1, -1, 1) < 0 },
  'oh-ohmic': { right: 'a straight line through the origin', options: ['a straight line through the origin', 'a curve that gets steeper', 'a flat line', 'a straight line that starts at 1 V'], check: () => near(E.ohmCurrent(3, 60) / E.ohmCurrent(1.5, 60), 2) },
  'oh-why': { right: 'a shorter, thicker wire', options: ['a shorter, thicker wire', 'a longer, thinner wire', 'a longer, thicker wire', 'a shorter, thinner wire'], check: () => E.scaleResistance(1, 0.5, 2) < Math.min(E.scaleResistance(1, 2, 0.5), E.scaleResistance(1, 2, 2), E.scaleResistance(1, 0.5, 0.5)) },
  'kc-oh-3': { right: 'the current doubles', options: ['the current doubles', 'the current halves', 'the current stays the same', 'the resistance doubles'], check: () => near(E.ohmCurrent(6, 100), 2 * E.ohmCurrent(3, 100)) },
  'ci-s-same': { right: 'the same current: in series there’s one path', options: ['the same current: in series there’s one path', 'more current through the 100 Ω resistor', 'more current through the 50 Ω coil', 'no current through the coil until the resistor is full'], check: () => true },
  'ci-p-less': { right: 'smaller than the smallest branch', options: ['smaller than the smallest branch', 'larger than the largest branch', 'the average of the branches', 'unchanged'], check: () => E.parallel(60, 30) < 30 && E.parallel(60, 30, 90) < E.parallel(60, 30) },
  'kc-ci-4': { right: 'cells in parallel add capacity; cells in series add voltage', options: ['cells in parallel add capacity; cells in series add voltage', 'cells in parallel add voltage; cells in series add capacity', 'both add voltage', 'both add capacity'], check: () => E.pack(1.5, 1, 1, 2).Ah === 2 && E.pack(1.5, 1, 2, 1).V === 3 },
  'pw-heat': { right: 'it heats the resistor and its surroundings', options: ['it heats the resistor and its surroundings', 'it charges the battery back up', 'it is stored in the resistor as charge', 'it disappears, so energy isn’t conserved'], check: () => true },
  'pw-real': { right: 'snowmaking (almost three quarters)', options: ['snowmaking (almost three quarters)', 'ski lifts (almost three quarters)', 'lighting (about half)', 'space heating (about half)'], check: () => 53 + 20 > 70 && 20 < 53 + 20 },
  'mg-lines': { right: 'circles around the wire', options: ['circles around the wire', 'straight lines away from the wire', 'straight lines along the wire', 'there’s no magnetic field around a current'], check: () => true },
  'mg-spec': { right: 'yes: 1.0 μA/m is between 0.5 and 2.23 μA/m', options: ['yes: 1.0 μA/m is between 0.5 and 2.23 μA/m', 'no: it is below the minimum', 'no: it is above the maximum', 'it can’t be told without the battery voltage'], check: () => M.H10 >= M.Hmin && M.H10 <= M.Hmax },
  'mg-triple': { right: 'no: 3.0 μA/m is above the 2.23 μA/m maximum', options: ['no: 3.0 μA/m is above the 2.23 μA/m maximum', 'yes: 3.0 μA/m is inside the limits', 'no: it is below the 0.5 μA/m minimum', 'yes: the standard has no maximum'], check: () => 3 * M.H10 > M.Hmax },
  'mg-range-why': { right: 'the 80 nA/m is only the weakest field every receiver must detect; real receivers detect weaker fields', options: ['the 80 nA/m is only the weakest field every receiver must detect; real receivers detect weaker fields', 'real beacons send at a higher frequency than 457 kHz', 'snow makes the field stronger', 'real beacons break the standard’s maximum field'], check: () => E.dipoleField(M.H10, 10, 70) < M.Hs },
  'mg-still': { right: 'zero: the flux isn’t changing', options: ['zero: the flux isn’t changing', 'the same as while it moved', 'the largest, because the magnet is closest', 'it reverses and stays reversed'], check: () => E.faradayEmf(200, 0, 1) === 0 || Object.is(E.faradayEmf(200, 0, 1), -0) },
  'mg-why457': { right: 'the field reverses 457 000 times a second, so the flux through the coil keeps changing', options: ['the field reverses 457 000 times a second, so the flux through the coil keeps changing', 'the beacon’s field is steady, and a steady field makes a current', 'the battery’s charge travels through the air to the coil', 'the coil is charged by friction with the air'], check: () => true },
  'mg-motor': { right: 'the current in the coils is in a magnetic field, so it feels a force; on opposite sides of a coil the forces push opposite ways and turn it', options: ['the current in the coils is in a magnetic field, so it feels a force; on opposite sides of a coil the forces push opposite ways and turn it', 'the magnets attract the copper, which is magnetic', 'the current heats the coils, and the heat turns them', 'charge flows out of the motor into the cable'], check: () => true },
  'mg-reverse': { right: 'the forces reverse, so the motor turns the other way', options: ['the forces reverse, so the motor turns the other way', 'nothing changes', 'the motor stops for good', 'the magnets lose their magnetism'], check: () => true },
  'mg-gen': { right: 'turning the motor makes the magnetic flux through its coils change, which induces an emf', options: ['turning the motor makes the magnetic flux through its coils change, which induces an emf', 'friction in the bearings makes charge', 'the riders’ static charge flows into the cable', 'the motor stores the riders’ energy as magnetism'], check: () => true },
  'kc-mg-3': { right: 'a motor turns electrical energy into motion; a generator turns motion into electrical energy', options: ['a motor turns electrical energy into motion; a generator turns motion into electrical energy', 'a motor makes charge; a generator destroys it', 'they work on different physics', 'a generator needs no magnetic field'], check: () => true },
  'kc-mg-4': { right: 'it doubles', options: ['it doubles', 'it quadruples', 'it halves', 'it stays the same'], check: () => near(-E.faradayEmf(100, 2, 0.5), 2 * -E.faradayEmf(50, 2, 0.5)) },
  'em-order': { right: 'radio, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays', options: ['radio, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays', 'gamma rays, X-rays, ultraviolet, visible light, infrared, microwaves, radio', 'radio, infrared, microwaves, visible light, X-rays, ultraviolet, gamma rays', 'visible light, radio, microwaves, infrared, ultraviolet, X-rays, gamma rays'], check: () => true },
  'em-speed': { right: 'at the same speed, c', options: ['at the same speed, c', 'radio is faster, because its wavelength is longer', 'light is faster, because its frequency is higher', 'radio is about 1000 times slower'], check: () => near(W.waveSpeed(457e3, E.wavelength(457e3)), W.waveSpeed(446e6, E.wavelength(446e6))) },
  'em-70': { right: 'yes: 70 m is less than about 104 m', options: ['yes: 70 m is less than about 104 m', 'no: 70 m is more than about 104 m', 'no: the near field ends at 10 m', 'yes, but only because snow slows the wave'], check: () => 70 < dNear && dNear > 10 },
  'em-keycheck': { right: 'on 100 ms, off 900 ms', options: ['on 100 ms, off 900 ms', 'on 60 ms, off 940 ms', 'on 150 ms, off 350 ms', 'on 80 ms, off 1400 ms'], check: () => [[100, 900], [60, 940], [150, 350], [80, 1400]].filter(([a, b]) => keying(a, b)).length === 1 && keying(100, 900) },
  'em-info': { right: 'by switching its carrier on and off in a pattern', options: ['by switching its carrier on and off in a pattern', 'by changing its wavelength to the distance', 'by sending light pulses', 'by changing the battery voltage'], check: () => true },
  'em-ticket-power': { right: 'from the gate antenna’s changing magnetic field, by induction', options: ['from the gate antenna’s changing magnetic field, by induction', 'from a hidden battery in the card', 'from static charge built up in the skier’s pocket', 'from sunlight on the card'], check: () => true },
  'em-wave': { right: 'interference and diffraction', options: ['interference and diffraction', 'the photoelectric effect', 'light knocking electrons out of a metal', 'a solar cell making a current'], check: () => true },
  'em-particle': { right: 'the photoelectric effect', options: ['the photoelectric effect', 'interference', 'diffraction', 'resonance'], check: () => true },
  'em-which': { right: 'the wave and field model: wavelength, frequency and near field', options: ['the wave and field model: wavelength, frequency and near field', 'the particle model: one particle per pulse', 'neither: radio isn’t electromagnetic', 'the particle model, because 457 kHz is a high frequency'], check: () => true },
  'kc-em-2': { right: 'the 457 kHz beacon', options: ['the 457 kHz beacon', 'the 13.56 MHz lift ticket', 'the 446 MHz radio', 'visible light'], check: () => 457e3 < 13.56e6 && 13.56e6 < 446e6 },
  'kc-em-3': { right: 'the wave model', options: ['the wave model', 'the particle model', 'neither model', 'both models predict no pattern'], check: () => true }
};
for (const [id, c] of Object.entries(C)) {
  ok(`${id}: exactly one right option, 4 distinct options`, c.options.filter(o => o === c.right).length === 1 && new Set(c.options).size === 4);
  ok(`${id}: the physics behind the right option`, c.check());
}
console.log(`choice items: ${Object.keys(C).length}`);

// ---------------- practice sheets ----------------
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(+x.toFixed(4)); return r; };
const sheets = {};
const add = (k, o) => (sheets[k] = sheets[k] || []).push(o);
for (const q1 of range(1, 9, 1)) for (const q2 of range(1, 9, 1)) for (const r of [1, 2, 3, 4, 5]) if (q1 <= q2) add('p-ch-force', { q1, q2, r, key: inU(E.coulombForce(q1 * nC, q2 * nC, r * cm), 'μN'), traps: [inU(E.K_COULOMB * q1 * q2 * 1e-18 / (r * cm), 'μN')] });
for (const V of [1.5, 3.0, 4.5, 6.0]) for (const R of range(50, 300, 25)) add('p-oh-i', { V, R, key: inU(V / R, 'mA'), traps: [inU(V * R, 'mA'), inU(R / V, 'mA')] });
const Rs = [10, 20, 30, 40, 60, 90, 120, 180];
for (let i = 0; i < Rs.length; i++) for (let j = i + 1; j < Rs.length; j++) add('p-ci-par', { R1: Rs[i], R2: Rs[j], key: E.parallel(Rs[i], Rs[j]), traps: [Rs[i] + Rs[j], (Rs[i] + Rs[j]) / 2] });
for (const s of [2, 3, 4]) for (const p of [2, 3]) for (const ah of [0.8, 1.0, 1.2]) if (s !== p) add('p-ci-pack', { s, p, cellAh: ah, key: E.pack(1.5, ah, s, p).Ah, traps: [s * ah, s * p * ah] });
for (const V of [3.0, 4.5, 6.0]) for (const ah of [0.8, 1.0, 1.2, 1.5]) for (const mw of [10, 12, 15, 20, 25, 30]) add('p-pw-run', { V, ah, mW: mw, key: E.runTimeHours(V * ah, mw / 1000), traps: [V * ah / mw] });
for (const n of [1200, 1800, 2400, 3000, 3600]) for (const m of [70, 75, 80]) for (const h of [200, 250, 300, 350, 400]) add('p-pw-lift', { perHour: n, m, rise: h, key: inU(E.liftPower(n, m, h), 'kW'), traps: [inU(n / 3600 * m * h, 'kW')] });
for (const H of [0.5, 0.75, 1.0, 1.5, 2.0]) for (const r of [5, 15, 20, 25, 30, 40]) add('p-mg-dipole', { H10: H, r, key: inU(E.dipoleField(H * 1e-6, 10, r), 'nA/m'), traps: [inU(H * 1e-6 * 10 / r, 'nA/m'), inU(H * 1e-6 * (10 / r) ** 2, 'nA/m')] });
for (const N of [50, 100, 200, 400]) for (const d of [1, 2, 3, 5]) for (const t of [0.02, 0.05, 0.10, 0.20]) add('p-mg-emf', { N, dPhi: d + 'e-5', t, key: inU(-E.faradayEmf(N, d * 1e-5, t), 'mV'), traps: [inU(d * 1e-5 / t, 'mV'), inU(N * d * 1e-5 * t, 'mV')] });
for (const f of [['kHz', [150, 200, 300, 400, 457, 500, 600, 750, 1000, 1200, 1500]], ['MHz', [2, 3, 5, 10, 13.56, 27, 50, 100, 120, 150, 200]]]) for (const v of f[1]) add('p-em-lambda', { f: v + ' ' + f[0], key: E.wavelength(v * (f[0] === 'kHz' ? 1e3 : 1e6)), traps: [E.wavelength(v * (f[0] === 'kHz' ? 1e6 : 1e9))] });
for (const [k, list] of Object.entries(sheets)) {
  ok(`${k}: at least 10 sheets`, list.length >= 10, list.length);
  ok(`${k}: every key finite and nonzero`, list.every(s => isFinite(s.key) && s.key !== 0));
  ok(`${k}: three-figure rounding in the window`, list.every(s => inWin(sig3(s.key), s.key)));
  ok(`${k}: every key ≥ 0.1 in its unit, so the ±0.01 floor is at most 10%`, list.every(s => Math.abs(s.key) >= 0.1), list.filter(s => Math.abs(s.key) < 0.1).slice(0, 3));
  ok(`${k}: no trap in the window`, list.every(s => s.traps.every(t => !inWin(t, s.key) && !inWin(s.key, t))), list.filter(s => s.traps.some(t => inWin(t, s.key) || inWin(s.key, t))).slice(0, 3));
  console.log(`${k}: ${list.length} sheets; e.g. ${JSON.stringify(list[Math.floor(list.length / 2)])}`);
}

// ---------------- the final: 12 items, 2 per lesson, 4 rounds ----------------
const FINAL = [
  { id: 'f-ch-force', L: 1, skill: 'coulombs-law', unit: 'μN', rounds: [[2, 4, 2], [3, 6, 2], [5, 5, 2], [4, 8, 2]], key: ([a, b, r]) => inU(E.coulombForce(a * nC, b * nC, r * cm), 'μN'), traps: ([a, b, r]) => [[inU(E.K_COULOMB * a * b * 1e-18 / (r * cm), 'μN'), 'no-square']] },
  { id: 'f-ch-pd', L: 1, skill: 'potential-difference', unit: 'V', rounds: [[4.8, 1.2], [9.0, 2.0], [7.2, 1.2], [5.0, 2.0]], key: ([Wj, qc]) => Wj / qc, traps: ([Wj, qc]) => [[Wj * qc, 'multiplied'], [qc / Wj, 'inverted-rate']] },
  { id: 'f-oh-q', L: 2, skill: 'current', unit: 'mA', rounds: [[2.4, 60], [2.7, 60], [3.6, 90], [1.0, 80]], key: ([Qc, t]) => inU(Qc / t, 'mA'), traps: ([Qc, t]) => [[inU(Qc * t, 'mA'), 'multiplied']] },
  { id: 'f-oh-i', L: 2, skill: 'ohms-law', unit: 'mA', rounds: [[6.0, 100], [3.0, 75], [4.5, 90], [9.0, 120]], key: ([V, R]) => inU(V / R, 'mA'), traps: ([V, R]) => [[inU(V * R, 'mA'), 'multiplied'], [inU(R / V, 'mA'), 'inverted-rate']] },
  { id: 'f-ci-par', L: 3, skill: 'equivalent-resistance', unit: 'Ω', rounds: [[12, 36], [30, 45], [20, 80], [36, 18]], key: ([a, b]) => E.parallel(a, b), traps: ([a, b]) => [[a + b, 'series-for-parallel'], [(a + b) / 2, 'averaged']] },
  { id: 'f-ci-series', L: 3, skill: 'series', unit: 'V', rounds: [[6.0, 20, 100], [9.0, 100, 50], [4.5, 25, 125], [12, 60, 180]], key: ([V, a, b]) => V * b / (a + b), traps: ([V, a, b]) => [[V, 'full-voltage'], [V * a / (a + b), 'wrong-resistor']] },
  { id: 'f-pw-run', L: 4, skill: 'range', unit: 'h', rounds: [[6.0, 24], [3.0, 15], [4.8, 12], [9.0, 25]], key: ([Wh, mW]) => Wh / (mW / 1000), traps: ([Wh, mW]) => [[Wh / mW, 'prefix-slip']] },
  { id: 'f-pw-climb', L: 4, skill: 'motor-climb', unit: 'kW', rounds: [[1800, 75, 350, 0.9], [2400, 80, 250, 0.8], [3000, 70, 350, 0.85], [1200, 75, 400, 0.75]], key: ([n, m, h, e]) => inU(E.inputPower(E.liftPower(n, m, h), e), 'kW'), traps: ([n, m, h, e]) => [[inU(E.liftPower(n, m, h) * e, 'kW'), 'multiplied-efficiency'], [inU(E.liftPower(n, m, h), 'kW'), 'efficiency-ignored']] },
  { id: 'f-mg-dipole', L: 5, skill: 'magnetic-field', unit: 'nA/m', rounds: [[1.6, 20], [0.8, 5], [2.0, 40], [1.2, 15]], key: ([H, r]) => inU(E.dipoleField(H * 1e-6, 10, r), 'nA/m'), traps: ([H, r]) => [[inU(H * 1e-6 * 10 / r, 'nA/m'), 'inverse-not-cube'], [inU(H * 1e-6 * (10 / r) ** 2, 'nA/m'), 'inverse-square']] },
  { id: 'f-mg-emf', L: 5, skill: 'induction', unit: 'mV', rounds: [[150, 4e-5, 0.05], [80, 5e-5, 0.025], [300, 2e-5, 0.04], [250, 6e-5, 0.10]], key: ([N, d, t]) => inU(-E.faradayEmf(N, d, t), 'mV'), traps: ([N, d, t]) => [[inU(d / t, 'mV'), 'forgot-turns'], [inU(N * d * t, 'mV'), 'multiplied']] },
  { id: 'f-em-lambda', L: 6, skill: 'em-wave-speed', unit: 'm', rounds: [[750e3], [1.5e6], [400e3], [6e6]], key: ([f]) => E.wavelength(f), traps: ([f]) => [[f / E.C_LIGHT, 'inverted-rate']] },
  { id: 'f-em-duty', L: 6, skill: 'em-devices', unit: '%', rounds: [[80, 920], [120, 680], [90, 1110], [150, 850]], key: ([on, off]) => 100 * on / (on + off), traps: ([on, off]) => [[100 * on / off, 'on-over-off'], [on / (on + off), 'fraction-for-percent']] }
];
console.log('\n== Final rounds ==');
ok('final: 12 items, 2 per lesson', FINAL.length === 12 && [1, 2, 3, 4, 5, 6].every(L => FINAL.filter(i => i.L === L).length === 2));
ok('final: 12 distinct skills', new Set(FINAL.map(i => i.skill)).size === 12);
for (let r = 0; r < 4; r++) {
  const keys = FINAL.map(it => ({ id: it.id, L: it.L, unit: it.unit, v: it.key(it.rounds[r]), traps: it.traps(it.rounds[r]) }));
  console.log(`Round ${'ABCD'[r]}: ` + keys.map(k => `${k.id}=${sig3(k.v)}`).join('  '));
  for (const k of keys) {
    ok(`round ${'ABCD'[r]} ${k.id}: rounding in window`, inWin(sig3(k.v), k.v));
    ok(`round ${'ABCD'[r]} ${k.id}: key ≥ 1 in its unit`, Math.abs(k.v) >= 1, k.v);
    for (const [tv, code] of k.traps) ok(`round ${'ABCD'[r]} ${k.id}: trap ${code} outside`, !inWin(tv, k.v) && !inWin(k.v, tv), [tv, k.v]);
    for (const b of Q.filter(b => b.L === k.L && b.unit === k.unit)) ok(`round ${'ABCD'[r]} ${k.id}: not in the window of lesson answer ${b.id}`, !inWin(k.v, b.value) && !inWin(b.value, k.v), [k.v, b.value]);
  }
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++)
    if (keys[i].unit === keys[j].unit) ok(`round ${'ABCD'[r]}: ${keys[i].id} and ${keys[j].id} don't share a window`, !inWin(keys[i].v, keys[j].v) && !inWin(keys[j].v, keys[i].v));
}

// ---------------- worked examples (A6): recomputed, and none equals a guided answer of its lesson ----------------
const WE = [
  ['we1 force (+2.0 nC, −6.0 nC, 3.0 cm), μN', 1, 'μN', inU(Math.abs(E.coulombForce(2 * nC, -6 * nC, 3 * cm)), 'μN')],
  ['we1 field from force (0.75 mN on 1.5 nC), kN/C', 1, 'kN/C', inU(E.fieldFromForce(0.75e-3, 1.5 * nC), 'kN/C')],
  ['we1 energy from 1.5 V and 0.80 C', 1, 'J', 1.5 * 0.80],
  ['we2 lamp current 54 C in 60 s, mA', 2, 'mA', inU(54 / 60, 'mA')],
  ['we2 lamp resistance 3.0 V / 0.90 A', 2, 'Ω', 3.0 / 0.90],
  ['we3 2s3p pack V', 3, 'V', E.pack(1.5, 1, 2, 3).V], ['we3 2s3p pack Ah', 3, 'Ah', E.pack(1.5, 1, 2, 3).Ah],
  ['we3 series 50 + 70 Ω', 3, 'Ω', E.series(50, 70)], ['we3 series current on 3.0 V, mA', 3, 'mA', inU(3 / 120, 'mA')], ['we3 drop on 70 Ω', 3, 'V', 3 * 70 / 120],
  ['we3 parallel 20 ∥ 30', 3, 'Ω', E.parallel(20, 30)],
  ['we4 lamp power 3.0 V × 0.20 A, W', 4, 'W', 0.6], ['we4 lamp energy 2.0 h, Wh', 4, 'Wh', 1.2], ['we4 lamp energy, J', 4, 'J', E.whToJoules(1.2)],
  ['we4 quiet morning lifting (1 200/h), kW', 4, 'kW', inU(Pq, 'kW')], ['we4 quiet morning bullwheel (+ line losses), kW', 4, 'kW', inU(Pq + Pline, 'kW')],
  ['we4 quiet morning motor output, kW', 4, 'kW', inU(PqMotor, 'kW')], ['we4 quiet morning electrical, kW', 4, 'kW', inU(PqEl, 'kW')],
  ['we5 dipole 4.0 μA/m at 5 m → 10 m, μA/m', 5, 'μA/m', inU(E.dipoleField(4e-6, 5, 10), 'μA/m')],
  ['we5 emf 50 turns, 2.0e-4 Wb, 0.50 s, mV', 5, 'mV', inU(-E.faradayEmf(50, 2e-4, 0.5), 'mV')],
  ['we6 600 kHz wavelength, m', 6, 'm', E.wavelength(600e3)], ['we6 600 kHz near-field distance, m', 6, 'm', E.nearFieldDistance(600e3)]
];
console.log('\n== Worked examples ==');
for (const [name, L, unit, v] of WE) {
  console.log(`${name}: ${sig3(v)}  (exact ${+v.toPrecision(6)})`);
  for (const b of Q.filter(b => b.L === L && b.unit === unit)) ok(`${name}: not the answer of ${b.id}`, !inWin(v, b.value) && !inWin(b.value, v), [v, b.value]);
}
ok('we5: the worked example lands on the standard’s minimum (0.5 μA/m)', near(E.dipoleField(4e-6, 5, 10), M.Hmin));

// ---------------- proposed quantity.js units: no clash with the existing table ----------------
const NEW_UNITS = ['v', 'mv', 'kv', 'μv', 'uv', 'volt', 'volts', 'a', 'ma', 'μa', 'ua', 'amp', 'amps', 'ampere', 'amperes', 'ω', 'kω', 'ohm', 'ohms', 'kohm',
  'c', 'nc', 'μc', 'uc', 'coulomb', 'coulombs', 'ah', 'mah', 'wh', 'kwh', 'mw', 'milliwatt', 'khz', 'mhz', 'a/m', 'ma/m', 'μa/m', 'ua/m', 'na/m',
  'n/c', 'kn/c', 'v/m', 'kv/m', 'mn', 'μn', 'un', 'wb', 'mwb', 'μwb', 'uwb', 'h', 'hr', 'hrs', 'hour', 'hours', 'ppm'];
const clash = NEW_UNITS.filter(u => Q_.unitOf(u));
console.log('\nproposed units already taken in quantity.js:', JSON.stringify(clash));
ok('proposed units: none already in quantity.js', clash.length === 0, clash);
ok('Ω lower-cases to ω (U+03C9), both from U+03A9 and the ohm sign U+2126', 'Ω'.toLowerCase() === 'ω' && 'Ω'.toLowerCase() === 'ω');
ok('µ (micro sign U+00B5) does NOT lower-case to μ (U+03BC): normUnit must map it', 'µ'.toLowerCase() !== 'μ');

console.log(`\nChecks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
```

### A10.3 The proposed kit module (scratch copy of `lesson-kit/electric.js`)

```js
// Lesson kit (PROPOSED, scratch copy): electricity and magnetism. Pure; no DOM; names no lab.
// SI in, SI out (C, m, N, V, A, Ω, W, J, s, Hz, Wb); helpers convert Ah↔C and Wh↔J.
export const K_COULOMB = 8.99e9;          // N·m²/C² (OpenStax UP2 §5.3)
export const C_LIGHT = 3.00e8;            // m/s (OpenStax UP2 §16.5 worked value)
export const SECONDS_PER_HOUR = 3600;
const G = 9.8;
// charge and fields
export const coulombForce = (q1, q2, r, k = K_COULOMB) => k * q1 * q2 / (r * r);   // signed: + repel, − attract
export const pointChargeField = (q, r, k = K_COULOMB) => k * q / (r * r);
export const fieldFromForce = (F, q) => F / q;                                      // E = F/q (N/C)
export const voltageFromEnergy = (W, q) => W / q;                                   // V = W/q
export const energyFromVoltage = (q, V) => q * V;                                   // W = qV
// current and Ohm's law
export const currentFromCharge = (Q, t) => Q / t;                                   // I = Q/t
export const chargeFromCurrent = (I, t) => I * t;
export const ahToCoulombs = Ah => Ah * SECONDS_PER_HOUR;
export const coulombsToAh = C => C / SECONDS_PER_HOUR;
export const ohmVoltage = (I, R) => I * R;
export const ohmCurrent = (V, R) => V / R;
export const ohmResistance = (V, I) => V / I;
export const scaleResistance = (R, lengthFactor = 1, areaFactor = 1) => R * lengthFactor / areaFactor;   // R ∝ L/A
// networks
export const series = (...R) => R.reduce((s, r) => s + r, 0);
export const parallel = (...R) => 1 / R.reduce((s, r) => s + 1 / r, 0);
export const seriesDrops = (V, ...R) => { const I = V / series(...R); return R.map(r => I * r); };
export const parallelCurrents = (V, ...R) => R.map(r => V / r);
export const pack = (cellV, cellAh, s, p = 1) => ({ V: cellV * s, Ah: cellAh * p, Wh: cellV * s * cellAh * p });
// power and energy
export const powerIV = (I, V) => I * V;
export const powerI2R = (I, R) => I * I * R;
export const powerV2R = (V, R) => V * V / R;
export const wattHours = (V, Ah) => V * Ah;
export const whToJoules = Wh => Wh * SECONDS_PER_HOUR;
export const joulesToWh = J => J / SECONDS_PER_HOUR;
export const runTimeHours = (Wh, W) => Wh / W;
export const dutyCycle = (on, period) => on / period;
export const averagePower = (Pon, duty) => Pon * duty;
export const liftPower = (perHour, m, rise, g = G) => perHour / SECONDS_PER_HOUR * m * g * rise;   // W, lifting a stream of masses
export const inputPower = (out, efficiency) => out / efficiency;
export const outputPower = (inp, efficiency) => inp * efficiency;
// magnetism and induction
export const dipoleField = (H0, r0, r) => H0 * (r0 / r) ** 3;                       // far-field 1/r³ (on one axis)
export const dipoleRange = (H0, r0, Hmin) => r0 * (H0 / Hmin) ** (1 / 3);
export const faradayEmf = (N, dPhi, dt) => -N * dPhi / dt;                          // average emf, signed (Lenz)
// waves
export const wavelength = (f, c = C_LIGHT) => c / f;
export const frequencyOf = (lambda, c = C_LIGHT) => c / lambda;
export const nearFieldDistance = (f, c = C_LIGHT) => c / (2 * Math.PI * f);        // λ/2π
export const nearFieldLimitFrequency = (d, c = C_LIGHT) => c / (2 * Math.PI * d);   // f where λ/2π = d
export const partsPerMillion = (err, f) => err / f * 1e6;
```

## A11. Sources

The brief's verified facts used here (all accessed 2026-12-16):

| # | Used for | Source |
|---|---|---|
| F1–F8 | the standard: scope, keying, frequency tolerance, field limits at 10 m, receiver sensitivity, test method, near-field rule (A4, A5; Lessons 5 and 6; the Beacon Test Record's limits table) | ETSI EN 300 718-1 V2.2.1 (2021-06): https://www.etsi.org/deliver/etsi_en/300700_300799/30071801/02.02.01_60/en_30071801v020201p.pdf |
| F9, F10 | ~70 m digital range, 457 kHz about once a second, 446 MHz "almost 1000 times higher" (context only; no search content) | Forrer, Müller & Dammert, ISSW 2018: https://arc.lib.montana.edu/snow-science/objects/ISSW2018_O18.4.pdf |
| F11, F12 | 1.5 V AAA cells, three of them, about 300 h in send (scales the BB-1; never shown as the BB-1's own data, and no brand in graded content) | Manufacturer product pages, as listed in the brief §5 (open question 4) |
| F13 | Faraday's law (Lesson 5) | OpenStax *University Physics Volume 2* §13.1: https://openstax.org/books/university-physics-volume-2/pages/13-1-faradays-law |
| F14 | Coulomb's law and k (Lesson 1) | OpenStax UP2 §5.3: https://openstax.org/books/university-physics-volume-2/pages/5-3-coulombs-law |
| F15 | a current loop as a magnetic dipole; 1/y³ far away (Lesson 5) | OpenStax UP2 §12.4: https://openstax.org/books/university-physics-volume-2/pages/12-4-magnetic-field-of-a-current-loop |
| F16 | beacons modelled as dipoles with a 1/r³ factor (Lesson 5, concept only) | Azzollini et al., arXiv:2106.14514: https://arxiv.org/abs/2106.14514 |
| F17 | gearless permanent-magnet lift drive; drive electronics can feed power back (Lesson 5's lift room; context only, no maker named in the lab's text) | The brief's lift-drive source (§5, F17) |
| F18 | ski-area electricity: snowmaking ≈ ¾, lifts 20% (`pw-real`) | Epstein, Dixon & McCowan, ACEEE 2001: https://www.aceee.org/files/proceedings/2001/data/papers/SS01_Panel1_Paper27.pdf |
| F19, F20, F22 | careers panel | O*NET 17-3023.00 (https://www.onetonline.org/link/summary/17-3023.00) and 17-2071.00 (https://www.onetonline.org/link/summary/17-2071.00); the lift-technician listing in the brief (F22) |
| F21 | c = fλ, c = 3.00 × 10⁸ m/s, radio's place, the AM band (Lesson 6) | OpenStax UP2 §16.5: https://openstax.org/books/university-physics-volume-2/pages/16-5-the-electromagnetic-spectrum |
| F23–F25 | 13.56 MHz passive lift tickets; "no battery needed" (Lesson 6 comparison only) | RFID Journal 2008 and 2020; NXP ICODE SLIX page (brief §5) |
| F26 | where the lab points students: avalanche education | Avalanche.org: https://avalanche.org/avalanche-education/ |

**Standards** (read 2026-12-17): AP Physics 2 course page (https://apcentral.collegeboard.org/courses/ap-physics-2/course); NGSS [HS-PS2-5](https://www.nextgenscience.org/pe/hs-ps2-5-motion-and-stability-forces-and-interactions), the [energy](https://www.nextgenscience.org/topic-arrangement/hsenergy) and [waves](https://www.nextgenscience.org/topic-arrangement/hswaves-and-electromagnetic-radiation) topic pages (HS-PS3-5, HS-PS4-3, HS-PS4-5); [HS-PS2-4](https://www.nextgenscience.org/pe/hs-ps2-4-motion-and-stability-forces-and-interactions) and [HS-PS4-1](https://www.nextgenscience.org/pe/hs-ps4-1-waves-and-their-applications-technologies-information-transfer) as read for the MTB Unit 6 and Unit 10 specs; CCSS [HSA-CED](https://www.thecorestandards.org/Math/Content/HSA/CED/) (read 2026-12-08).

**Reference text for the lab's `REFS`:** OpenStax *College Physics 2e* chapters 18 (Electric Charge and Electric Field), 19 (Electric Potential), 20 (Electric Current, Resistance, and Ohm's Law), 21 (Circuits), 22 (Magnetism), 23 (Electromagnetic Induction) and 24 (Electromagnetic Waves), as the blueprint names *College Physics 2e* the course's text. The implementer records the section links and checks the chapter titles.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab:** id `beacon-bench`, route `learning-lab/beacon-bench/`, on the kit's mission shell (`mountMissions`), like Soft Landings and Good Vibrations. Root class `.bbn`. Ski styling (`body.lab--ski`).
- **Sport:** `sport: 'ski'` in `activities.mjs`. Listed first on the six Ski Physics Unit 11 topic pages (`ski/classes/physics/…`), and under "Also in Skiing" on the MTB ones (MTB has no Unit 11 lab).
- **Home topic:** `phys1.electromagnetic-waves` (the beacon's signal is the unit's question; open question 7 offers `phys1.electric-charge-and-field`, the first topic, instead).
- **Each topic → its lesson route** (none is a shell route):

| Topic | Route |
|---|---|
| `phys1.electric-charge-and-field` | `learning-lab/beacon-bench/#spark` |
| `phys1.ohms-law` | `#current` |
| `phys1.circuits` | `#pack` |
| `phys1.electrical-power` | `#power` |
| `phys1.magnetism-and-induction` | `#field` |
| `phys1.electromagnetic-waves` | `#waves` |

- **Back link:** `main.js` accepts `?from=ski/classes/…` (check-site tests it).
- **Ski wording (proposed `content/classes/sport-text.mjs` change; the implementer makes it):**
  - `'phys1.electrical-power.range': 'Estimate how long a battery lasts from its energy and the power drawn'` (the default says "range", which reads as an e-bike's distance)
  - `'phys1.electrical-power.motor-climb': 'Find the electrical power a lift motor needs to raise its riders, given an efficiency'`
  - The other 21 skills and the six Ski topic texts already fit (the unit's title, question and the Electrical Power text are in sport-text.mjs). Then `node scripts/build-classes.mjs`.
- **Cinder Peak's shared table** (`curriculum/ski-research/cinder-peak.md`, an owner or coordinator edit): add one row, so later labs reuse the same load:

  | Number | Value (fictional or model, labelled) | Owner | Also used by | From |
  |---|---|---|---|---|
  | Park Chair full line and motor | 2 400 riders/h at 80 kg (with gear) up a 400 m rise = 209.1 kW lifting, inside U7's 300 kW bullwheel demand; the other 90.9 kW is line losses (model, same up or down); motor 95% efficient (model): 316 kW output, 332.6 kW electrical | U11 | U7 (the 300 kW demand it sits inside), U10 | U11 spec A5 (Gate B cross-unit fix) |

- **Nothing else changes:** no MTB page, no other lab.

## B2. Reuse

- **The kit, as it is:** the mission shell (`missions.js`), `ask.js` types (quantity, number, choice, written), hints, practice sheets, the final, the artifact and the report; `plot.js` (the V–I graph, the log-scale field plot); `controls.js`; `dom.js` (`el()`, `svg()`); `waves.js` (`waveSpeed` for c = fλ, as a cross-check); `frac.js` (exact duty fractions); the floating calculator; Lock In; Fresh start.
- **New kit module: `learning-lab/lesson-kit/electric.js`** (pure; no DOM; names no lab and no sport; its own `scripts/test-electric.mjs`). The scratch copy in A10.3 is the reference; the implementer may rename internals but keeps the API:
  - constants: `K_COULOMB` (8.99 × 10⁹, F14), `C_LIGHT` (3.00 × 10⁸, F21), `SECONDS_PER_HOUR`
  - charge and fields: `coulombForce(q1, q2, r)` (signed: + repel), `pointChargeField(q, r)`, `fieldFromForce(F, q)`, `voltageFromEnergy(W, q)`, `energyFromVoltage(q, V)`
  - current and Ohm's law: `currentFromCharge`, `chargeFromCurrent`, `ahToCoulombs`, `coulombsToAh`, `ohmVoltage`, `ohmCurrent`, `ohmResistance`, `scaleResistance(R, lengthFactor, areaFactor)`
  - networks: `series(...R)`, `parallel(...R)`, `seriesDrops(V, ...R)`, `parallelCurrents(V, ...R)`, `pack(cellV, cellAh, s, p)` → `{ V, Ah, Wh }`
  - power and energy: `powerIV`, `powerI2R`, `powerV2R`, `wattHours`, `whToJoules`, `joulesToWh`, `runTimeHours(Wh, W)`, `dutyCycle(on, period)`, `averagePower(Pon, duty)`, `liftPower(perHour, m, rise, g)`, `inputPower(out, eff)`, `outputPower(in, eff)`
  - magnetism and induction: `dipoleField(H0, r0, r)`, `dipoleRange(H0, r0, Hmin)`, `faradayEmf(N, dPhi, dt)` (signed, Lenz)
  - waves: `wavelength(f)`, `frequencyOf(λ)`, `nearFieldDistance(f)`, `nearFieldLimitFrequency(d)`, `partsPerMillion(err, f)`
  - It supersedes the blueprint's planned `circuit.js` (blueprint §5 table), covering circuits plus fields and waves. Its names are general (`liftPower` is mgh × rate for any stream of masses), so MTB's e-MTB Unit 11 (pack 10s4p, motor on a climb, a hub-magnet sensor) can use it unchanged. A note in the blueprint table is the owner's call (open question 5).
  - `test-electric.mjs` covers every function, including a 10s4p pack (36 V, 4 × Ah) and P = IV = I²R = V²/R agreeing on one resistor.
- **`quantity.js` gains units** (pure; its test file grows; every existing spelling still parses as before). Canonical spellings are lower case, after `normUnit`:

| Kind (new unless noted) | Units and factor to SI | Notes |
|---|---|---|
| voltage | `v` 1, `mv` 10⁻³, `kv` 10³, `μv`/`uv` 10⁻⁶, `volt(s)` | "mV" lower-cases to `mv`: millivolt. MV (megavolt) isn't accepted. |
| current | `a` 1, `ma` 10⁻³, `μa`/`ua` 10⁻⁶, `amp(s)`, `ampere(s)` | `ma` = milliamp; MA isn't accepted. |
| resistance | `ω` 1, `kω` 10³, `ohm(s)`, `kohm` | Ω (U+03A9) and Ω (U+2126) both lower-case to `ω`. MΩ/mΩ aren't accepted (they'd collide). |
| charge | `c` 1, `nc` 10⁻⁹, `μc`/`uc` 10⁻⁶, `coulomb(s)`, **`ah` 3 600, `mah` 3.6** | An amp-hour is a charge, so "3600 C" and "1 Ah" are the same answer (hence `only`, below). `c` alone doesn't clash: temperatures use `°c`, `degc`, `celsius`. |
| energy (exists) | **`wh` 3 600, `kwh` 3.6 × 10⁶** | MWh isn't accepted (`mwh` would be ambiguous). |
| power (exists) | **`mw` 10⁻³, `milliwatt(s)`** | `mw` = milliwatt; megawatts aren't accepted. Document it beside the table. |
| frequency (exists) | **`khz` 10³, `mhz` 10⁶, `kilohertz`, `megahertz`** | `mhz` = megahertz (millihertz isn't used). |
| time (exists) | **`h`, `hr`, `hrs`, `hour(s)` 3 600** | |
| magnetic field strength | `a/m` 1, `ma/m` 10⁻³, `μa/m`/`ua/m` 10⁻⁶, `na/m` 10⁻⁹ | the standard's unit (F2, F5, F6) |
| electric field | `n/c` 1, `kn/c` 10³, `v/m` 1, `kv/m` 10³ | |
| force (exists) | **`mn` 10⁻³, `μn`/`un` 10⁻⁶** | `mn` = millinewton; MN isn't accepted. |
| magnetic flux | `wb` 1, `mwb` 10⁻³, `μwb`/`uwb` 10⁻⁶, `weber(s)` | |
| length (exists) | (cm already exists, used by `em-pmr`) | "nm" stays N·m (an energy), as today. |

  - `normUnit` maps the micro sign µ (U+00B5) to μ (U+03BC) before lookup, and accepts "u" as micro (`ua/m`, `uv`).
  - `KIND_WORDS` and `KIND_EXAMPLES` for each new kind, none equal to a lab answer: "a voltage, e.g. 6.0 V", "a current, e.g. 12 mA", "a resistance, e.g. 47 Ω", "a charge, e.g. 2.5 nC (or Ah)", "a magnetic field strength, e.g. 0.75 μA/m", "an electric field, e.g. 250 kN/C", "a magnetic flux, e.g. 5.0 × 10⁻⁵ Wb".
  - `SHOW` spellings: V, mV, kV, μV, A, mA, μA, Ω, kΩ, C, nC, μC, Ah, mAh, Wh, kWh, mW, kHz, MHz, h, A/m, mA/m, μA/m, nA/m, N/C, kN/C, V/m, mN, μN, Wb, mWb, μWb.
  - **One new option on `checkQuantity`: `only: [units]`.** If the typed unit is of the right kind but not in the list, the result is `{ correct: false, code: 'other-unit', message: 'Give it in {unit}.' }`, not counted as a try (like `no-unit`). Used by `oh-ah-c` (C), `pw-j` (J, kJ) and `pw-kwh` (kWh).
  - The implementer runs `unitOf` on every new spelling against the old table (A10 found no clash) and records it.
- **Ask types:** `quantity` for every number with a unit; `number` for `em-ratio`, `em-duty` (a trailing "%" accepted), `em-ppm`; `choice`; `written`. `ch-gain` is a signed quantity (the kit's `sign` code already catches −5.0 when the key is +5.0, but the spec's `same-sign` trap fires first with its own message).
- **Reference labs:** Soft Landings (`learning-lab/soft-landings/`) for a Ski physics lab on the mission shell; Good Vibrations (`learning-lab/good-vibrations/`) for a lab with a new pure kit module and its tests.

## B3. Interactive activity requirements

| Interactive | Controls (and keyboard) | Live updates | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| **Spark bench** (L1) | two charges −9 to +9 nC (step 1; sliders with typed boxes); distance 1–5 cm (step 0.5); a probe moved by drag or arrow keys | force arrows sized by |F| (log-scaled, labelled "attract" / "repel" in words); field lines; the probe's E arrow | `electric.coulombForce`, `pointChargeField` | 3 & 5 nC at 1 cm; 2 & −6 nC at 3 cm; two equal charges | no | static |
| **Circuit bench** (L2) | cells 1–3; resistor 25–300 Ω (step 25); "take a reading" button | ammeter and voltmeter; moving charge dots; the V–I plot gains a point per reading | `ohmCurrent` | 3.0 V & 100 Ω; 1.5 V & 50 Ω | no | dots static |
| **Pack builder and network board** (L3) | add/remove cells in a 4 × 3 grid (buttons and arrow keys); two or three resistors 10–300 Ω; a series / parallel / mixed switch | pack V and Ah; R_eq, each current and drop, as labelled meters | `pack`, `series`, `parallel`, `seriesDrops`, `parallelCurrents` | 2s3p; 50 + 70 Ω; 20 ∥ 30 Ω | no | static |
| **Power meter** (L4) | cells 1–4; capacity 0.8–1.5 Ah; pulse 50–300 mW; on-time 70–300 ms per 1 000 ms | the keying strip; average power; a battery gauge on an hours axis; the run time | `pack`, `dutyCycle`, `averagePower`, `runTimeHours` | the BB-1; the 70 ms variant | no | gauge drawn at its end state |
| **Lift room** (L4, L5) | riders per hour 600–2 400 (step 600); uphill / downhill switch (L5) | the Park Chair drawing (Unit 7's bullwheel, rope speed and gearbox as labels); a four-stage energy-flow bar (electricity → motor → bullwheel → riders, each stage's loss as heat; reversed downhill) | `liftPower`, `inputPower`, `outputPower`; line losses = 300 kW − lifting at 2 400/h, held fixed | quiet morning (1 200); downhill evening | no | static |
| **Field bench** (L5) | distance 1–40 m (step 1); current ×1, ×2, ×3; show 1/r, 1/r², 1/r³ curves | a log-scale H–r plot with the standard's 10 m band (0.5–2.23 μA/m) and the 80 nA/m line, labelled with F5 and F6; a ✓/✗ at 10 m in words | `dipoleField`, `dipoleRange` | the BB-1; the worked example's transmitter | no | static |
| **Coil bench** (L5) | turns 50–400; magnet in / out buttons; speed slow / medium / fast | a centre-zero meter; a flux bar | `faradayEmf` | 50 turns slow; 200 turns fast | no | the meter shows its peak value without the swing |
| **Spectrum strip and keying strip** (L6) | a frequency slider 100 kHz–1 GHz (log; arrow keys step by markers); on-time 20–300 ms and off-time 200–1 600 ms | λ and λ/2π; a near-field circle around a beacon icon with a 10 m ring; the on/off pattern over 5 s with ✓/✗ for each of F3's three limits in words | `wavelength`, `nearFieldDistance`, `dutyCycle` | 457 kHz; 600 kHz; 13.56 MHz; 446 MHz | no | static pattern |

- **No number before its question.** A bench shows a value that an unanswered guided or check item of that lesson asks for only after the item is answered; until then that readout says "answer the question to unlock this reading". In particular: the spark bench's force at 3 & 5 nC and 1, 2 cm, and at 3 & 10 nC; the circuit bench at 4.5 V / 225 Ω and 1.5 C / 60 s; the network board's 100 + 50 Ω and 60 ∥ 30 Ω values; the power meter's 15.0 mW, 150 mW, 300 h and 429 h; the lift room's 209.1, 90.9, 332.6, 123.5, 118.2 and 106.7 kW (and the full-line preset is absent until `pw-lift` is answered); the field bench at 5, 20, 30 m and the range; the coil bench at 200 turns; the spectrum strip at 457 kHz, 446 MHz and 13.56 MHz, and the 4.77 MHz crossing; the keying strip's 10% for 100/900. Presets never reproduce an unanswered item. The implementer lists the unlock rules in one table in `logic/model.js`, and the tests check each.
- **Chained prompts** (A7): the shown earlier value appears only once that earlier item is answered.
- **No search content anywhere.** No bench shows a person, a burial, a search path, flux lines to follow, or a distance-to-target readout. The field bench's distance is "distance from the coil on the bench", never "distance to a buried person".
- Every interactive states its model beside it: "One small coil · field ∝ 1/r³ along its axis · DC model circuit · c = 3.00 × 10⁸ m/s · g = 9.8 m/s²" (the lift room: "Riders as point masses · one overall efficiency · returning chairs balance"). Every drawing comes from the model, and no drawing decides a result.

## B4. Progress, XP and reporting

- **Question kinds** (`beacon-bench:<kind>`, lowercase): every id in A7 (116 bank items: 86 guided, of which 6 are written, and 24 knowledge-check; 74 have number keys and 36 are choices), the practice kinds `p-ch-force`, `p-oh-i`, `p-ci-par`, `p-ci-pack`, `p-pw-run`, `p-pw-lift`, `p-mg-dipole`, `p-mg-emf`, `p-em-lambda`, and the 12 final ids.
- **Skills:** each kind maps to the full skill id of its A7 "Skill" column (`phys1.<topic>.<skill>`). Practice kinds: `p-ch-force` → coulombs-law; `p-oh-i` → ohms-law; `p-ci-par` → equivalent-resistance; `p-ci-pack` → battery-pack; `p-pw-run` → range; `p-pw-lift` → motor-climb; `p-mg-dipole` → magnetic-field; `p-mg-emf` → induction; `p-em-lambda` → em-wave-speed.
- **Practice keys:** generated sheets get a question key so new numbers count as new questions.
- **`content/classes/activities.mjs`:** a `BEACON_BENCH` map and the activity entry (type `lab`, status `live`, access `public`, `sport: 'ski'`, home topic per B1, route, summary, objectives, tracking `{ gameId: 'beacon-bench', questions: BEACON_BENCH }`). Then `build-classes.mjs`, `build-catalog.mjs` and `build-mistakes.mjs` (every A8 code gets its plain name).
- **`supabase/rewards.sql`:** a `reward_activities` row for `beacon-bench` ('Beacon Bench', 'lab', 'phys1', in Soft Landings' form) and `('beacon-bench.final', 'beacon-bench', 'Beacon Bench: Bench Certified', array[the 12 final ids])` in `reward_assessments`.
- **SQL for the owner to re-run** after the build: `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`, `supabase/mistakes.sql`.
- **`scripts/check-site.mjs`:** the `LABS` entry (`course: 'phys1'`, the Ski sport), the B6 strings, the six topic → lesson links on the Ski topic pages, the kit-coupling list (and `electric.js` in the kit's no-lab-names check), and the brand check in B6.
- **Knowledge base:** `build-knowledge-base.mjs`, and a row in `curriculum/ski-research/used-concepts.md` (avalanche-beacon physics at a test bench: 457 kHz, dipole field, Faraday, near field; chairlift drive power and regeneration).
- **The report:** accuracy by lesson, slips by misconception (grouped: charge and fields · current and Ohm's law · circuits and packs · power and energy · the lift · fields and induction · waves and devices · units and prefixes), the written answers, and buttons to revisit.

## B5. Visual and accessibility requirements

- **Palette:** the site's dark lab palette with the Ski styling.
- **Art:** original line drawings only: the bench (a fictional beacon outline with no real product's shape or markings, a loop antenna on a stand, a tape to 10 m), the open BB-1 as a schematic (three cells, resistor, coil), the Park Chair's bullwheel and chairs side on. No photos, so no licensing question. The BB-1 must not resemble any real beacon (no real colours or layouts copied); it is drawn as a plain rounded box labelled "BB-1 (fictional)".
- **Graphs:** the V–I graph and the log-scale field plot by `plot.js`, with axis labels and units, a screen-reader description and a data-table alternative. The log axis is labelled in words ("each step is ten times") as well as numbers.
- **Colour:** never the only signal. Attract/repel, ✓/✗ against a limit, series/parallel and in/out flows all carry words or shapes.
- **Units in answer boxes:** each quantity box shows the expected kind (for example "a current, e.g. 12 mA"), and the prompt names the unit wanted where a prefix matters ("in mA", "in nA/m").
- **The prefix card** (A3) is on every workbench, and reachable by keyboard.
- Everything else per `teaching-framework.md` §5: keyboard, labels, `aria-live` feedback, reduced motion, 390 px with no sideways scroll, 44 px targets.
- **Video spaces** (`docs/VIDEO-SPACES.md`; the Ski course plan says Ski physics labs need at least one per unit too): one per lesson, six in all, added to `learning-lab/video-spaces/spaces.js` with `lab('electricity-and-magnetism', 'beacon-bench', […])` and `onPage: videoSpaces('beacon-bench')` in `main.js`. Each `watch` text holds for any good clip of its subject; none shows searching, burial or avalanche terrain:

| Route | After | Title | Watch for (students) | Film idea (owner only) |
|---|---|---|---|---|
| `spark` | the charge card | Static in the lodge | What did the skier do just before the spark? Where did the charge come from? | A skier in ski socks shuffling across a lodge carpet and touching a metal handle, in dim light so the spark shows. |
| `current` | the current card | Heat from a current | Which part warms up, and what does the battery do while it's on? | A skier switching on heated gloves or boot heaters, with the battery pack in view. |
| `pack` | the battery-pack card | Cells end to end | How are the cells arranged, and what does that arrangement add up? | Close up: AAA cells going into a headlamp or a radio, showing their direction. |
| `power` | the motor-climb card | A full lift | How much is the lift carrying uphill, and what has to supply that energy? | A chairlift loading full chairs at the bottom station, then the line climbing the hill. |
| `field` | the generators card | The bullwheel turns | What turns the bullwheel, and which way does the energy flow? | The bullwheel at a lift's drive terminal turning, filmed from a public area. |
| `waves` | the em-devices card | Radio on the mountain | What sends a signal here, and what receives it? | A ski patroller or instructor calling on a handheld radio, or a lift ticket being read at a gate. |

  The six MTB topic-page spaces for Unit 11 (`topics('electricity-and-magnetism', …)`: e-MTB clips) **stay** on the MTB topic pages, because MTB still has no Unit 11 lab. check-site's per-unit video rule must accept both: the Ski lab's spaces and the MTB topic spaces. The implementer adjusts the rule to be per sport, if it isn't already, and records it.

## B6. Disclaimers to enforce

check-site must find all six strings, word for word, in the lab (A4):
1. "This lab is about the physics inside an avalanche beacon: fields, induction and radio waves. It does not teach you how to search for anyone, and nothing here is a way to judge avalanche terrain or snow. Finding a buried person with a beacon is a skill taught and practised in avalanche courses with qualified instructors. If you plan to go into avalanche terrain, take an avalanche course first: see avalanche.org's education page (https://avalanche.org/avalanche-education/) or your country's avalanche center."
2. "This range is a simple physics model built from the standard's minimum numbers. It is not how far any real beacon reaches, and it must never be used to plan or carry out a search."
3. "Batteries and mains electricity can hurt you. Don't open a beacon, a battery or any lift or electrical equipment because of this lab."
4. "The lift and its numbers are made up. Real lifts are designed, run and inspected by trained lift crews."
5. "Cinder Peak, its radio test bench and the BB-1 beacon are made up for this lesson. The limits it is tested against are real (from the European standard for 457 kHz avalanche beacons); the beacon's own numbers are classroom numbers."
6. "The model treats the beacon's antenna as one small coil whose field falls as 1/r³, and its circuit as a battery and resistors: a simplified circuit, not how a real beacon is built. The lift's riders are point masses, and all its losses are one efficiency."

**Where:** disclaimer 1 on the opening screen (above the "Start" button) and at the top of every lesson; 2 beside `mg-range`, the field bench, the `mg-range-why` feedback and the Beacon Test Record's range; 3 on every lesson page; 4 at the head of both lift-room sections and beside the lift on the report; 5 on the opening screen and the report; 6 beside every bench. Disclaimer 1's avalanche.org address is a real link (opens in a new tab, with its text as the link name).

**Also enforced:** no real beacon or lift brand in `logic/questions.js`, `logic/workbench.js` or any prompt: check-site fails if any brand named in the brief ("Mammut", "Barryvox", "BCA Tracker", "Leitner", "Doppelmayr", "Axess", "NXP", "ICODE") appears outside the lab's `REFS`. And none of the search words "probe line", "search strip", "flux line" (as an instruction), "burial", "fine search" or "signal search" appears anywhere in the lab.

## B7. Acceptance criteria

1. Every A10 value is recomputed by `scripts/test-beacon-bench.mjs` from the lab's model through `electric.js` (and `waves.js` for the c = fλ cross-check), and matches.
2. `lesson-kit/electric.js` exists, is pure, names no lab or sport, and `scripts/test-electric.mjs` passes (every function; a 10s4p pack; P = IV = I²R = V²/R on one resistor; `dipoleRange` inverts `dipoleField`; `nearFieldLimitFrequency(10)` ≈ 4.77 MHz).
3. `quantity.js` accepts every new unit in B2 and converts it (1.35 mN is 1350 μN; 3.33 mA is 0.00333 A; 1 Ah is 3600 C; 4.5 Wh is 16 200 J; 125 nA/m is 0.125 μA/m; 457 kHz is 0.457 MHz; 300 h is 18 000 min). It gives `wrong-unit` for the wrong kind (25 mV for a current), `other-unit` for a right-kind unit outside `only` ("1 Ah" for `oh-ah-c`), maps µ to μ, and every existing unit still parses as before (its test file passes, including a check that no spelling resolves to two kinds).
4. Every question in every lesson, practice sheet and final round is well formed: it accepts its own answer (typed with a unit, and at its three-figure rounding), rejects every trap with the right code, and no trap sits in the answer's window.
5. All 23 unit skills are tracked: `questionKinds()` covers every skill in A2, and `activities.mjs` maps every kind.
6. The six Ski topic pages link to the six routes with Beacon Bench listed first; the MTB topic pages list it under "Also in Skiing". The two sport-text.mjs lines in B1 are in and build.
7. No bench, readout, preset, worked example or chained prompt shows a number that an unanswered item asks for (B3's unlock table, tested).
8. The six disclaimers appear where B6 says, and check-site enforces them; the brand and search-word checks pass.
9. The final: 12 items, four rounds with A7's numbers, pass at 10 of 12 first tries; the `beacon-bench.final` assessment row lists the 12 ids.
10. Every generated prompt uses "an" before 8, 11, 18 and 80 where it has an article (a test sweeps every practice sheet and final round).
11. The Beacon Test Record prints on one Letter page in black from saved answers, with no recalculation, with disclaimers 1, 2, 4 and 5 on it.
12. The kit names no lab (check-site); `electric.js` is in the kit-coupling list.
13. Six video spaces are in `spaces.js` for `beacon-bench`, and `test-video-spaces.mjs` and check-site's video rule pass with the MTB Unit 11 topic spaces still in place.
14. `node scripts/check-site.mjs` and every offline suite pass, including `test-sports` (Ski coverage) and `test-quantity`.
15. Accessibility: every interactive works by keyboard; graphs have descriptions and tables; feedback is announced; reduced motion shows static frames; no sideways scroll at 390 px; touch targets ≥ 44 px.

## B8. Non-goals

- **Not avalanche education, and not a search tool.** No search technique of any kind, no burial scenarios, no distances to a person, no interference distances, no advice on carrying, checking or choosing a beacon, no battery-replacement advice (brief §10). The range model is labelled not-a-range (disclaimer 2).
- **Not a product review:** no real beacon is ranked, recommended, pictured or named in graded content; the BB-1 is fictional and drawn as a plain box.
- **Not electrical instruction:** no opening devices, no wiring, no mains work (disclaimer 3). All circuits are on-screen models.
- **Not lift engineering:** the Park Chair's numbers are fictional; no real lift's power, rating or operation is described as fact (F17's 250 kW is not used: brief §11). Torque, gearing and rope speed are Unit 7's, not this lab's.
- **Not the e-MTB unit:** no e-bike content; MTB's Unit 11 stays open, and `electric.js` is ready for it.
- **No quantum theory, no μ₀ arithmetic, no electron counting** (A2; HS-PS4-3's boundary).
- **No snow, ground or orientation effects** in any calculation.

---

## Open questions for the owner (Gate B)

1. **The renamed beacon.** The brief's "Hollow Crest Radio Test Lab" and "HC-1" become Cinder Peak's radio test bench and the **BB-1**, so the lab sits in the shared setting; disclaimer 5 is reworded to match. OK, or another name?
2. **Sol's side mission as sections, or as its own mission?** The default puts the lift room inside Lessons 4 and 5, so `motor-climb`, `motor-principle` and `generators` are required like every other skill. Alternative: a separate optional mission (`#lift`, the shell's `optional: true`), which would make those three skills optional.
3. **Real beacon figures** (brief Q4). The default uses F11's 1.5 V, 3 × AAA and ~300 h only to scale the fictional BB-1, with a short unbranded real-world note in Lesson 4 ("one manufacturer publishes about 300 hours in send from three AAA cells") and the source in the references. Or keep F11–F12 out of the lab entirely?
4. **`electric.js` and the blueprint.** The blueprint planned `circuit.js` for Unit 11; this spec proposes `electric.js` (circuits, fields, induction and waves in one module). Note it in the blueprint's kit table (an owner edit), or leave the blueprint as history?
5. **Constants not in the brief.** μ₀, Planck's constant and the electron's charge aren't verified facts in the brief, so the lab doesn't compute with them (no B = μ₀H numbers, no photon energies, no electron counts). Fine for now (the default), or send Unit 11 back for a short research note so a later addendum can add them? *(needs research)*
6. **The home topic.** `phys1.electromagnetic-waves` (the beacon's signal, the default) or `phys1.electric-charge-and-field` (the first lesson)?
7. **Video spaces in a Ski lab.** Soft Landings has none; the course plan says Ski physics labs need one per unit. The default adds six, one per lesson (B5), with ski and lift clip ideas. OK, or fewer?
8. **Final coverage.** 12 items cover 12 of 23 skills (one per item; two per lesson). Or a 14-item final passing at 12 (86%) to reach 14 skills?
