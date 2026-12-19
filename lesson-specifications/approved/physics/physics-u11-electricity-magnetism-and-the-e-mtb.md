---
slug: physics-u11-electricity-magnetism-and-the-e-mtb
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-18
approval_note: 'Gate B in chat: "approve the End of Line spec for Physics Unit 11". Approved as written; the open questions keep their drafted defaults (Tarnwell Cycles, the T-36, Dele Okoro, Tomas Ferrand, the Sign-Off Sheet and badges; the brief''s model numbers with the 2.0 pC / 3.0 pC grains, and the new coil, back-emf and gun-tip values; the paint-shop opening and the speed-sensor card framed only as why the signal must be honest; three levels with the Engineer challenge; lesson-kit electric.js shared with the Ski Unit 11 plan, with mΩ accepted; home topic phys1.electrical-power; a 12-item final passing at 10). Video spaces: none of the six Unit 11 topic-page spaces held a video on 2026-12-18 (live count 0), so they move into the lab.'
previous: curriculum/mtb-research/physics-u11-electricity-magnetism-and-the-e-mtb.md
lab_id: end-of-line
---

# Lesson specification: End of Line

**Mathlete MTB · Physics · Unit 11: Electricity, Magnetism, and the E-MTB**

> Built from the approved research brief (`previous` above). Gate A was given on 2026-12-18: "approve End of Line for Physics Unit 11". The brief's recommended concept, **End of Line** (candidate 1), is the one authored here. The owner didn't answer the brief's open questions, so this spec uses the brief's defaults and lists each one again for Gate B.
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md`, `curriculum/teaching-framework.md`, the physics rules in `product-specs/physicsCourseBlueprint.md` §3, and the MTB limits in `curriculum/mtb-research/README.md`: no riding, bike setup, trail-building or training advice.
> - **Not repair, not modification.** Nothing in this lab tells anyone how to open, build, rewire, charge differently, or change an e-bike battery, charger, motor or speed sensor. Packs and circuits are on-screen models; charging appears only as average powers worked from published times (brief §10, disclaimer 2).
> - **The speed sensor is about honesty only.** The lab explains why the motor must know the true speed (the legal cut-off, F27) and why a maker's system reacts to a manipulated signal (F25). It never says how a signal could be faked, where a magnet or sensor sits, or how any limit could be changed (brief §10, disclaimer 3; B8).
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F44). F39–F40 (the runner-up's night races) aren't used.
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B; see "Open questions" at the end):
> - **A factory line, one bike, six stations.** *Tarnwell Cycles* (fictional e-MTB maker) is building the first **Tarnwell T-36**, a fictional e-MTB. The student is the line's **electrical test engineer**, signing off the bike's electrical system before it ships. **Dele Okoro** (fictional; they/them), the line lead, asks the questions; **Tomas Ferrand** (fictional; he/him) runs the paint booth in Lesson 1. The student fills in the bike's **Sign-Off Sheet**. The central question is the brief's: *where does an e-MTB's energy go, from the charge in its cells to the magnets in its motor, and what limits it at every step?*
> - **The stations follow the energy and the course map's order:** Paint Booth (charge and fields) → The Harness (current, resistance, Ohm's law) → Pack Room (series, parallel, the pack) → Power Budget (power and energy) → Motor Bench (magnetism, motors, generators) → Radio Check (electromagnetic waves). One model bike runs through all six: its 10S5P pack, its main cable, its 250 W motor, its climb, its descent, its wheel and its radios.
> - **Three levels, like Frame by Frame.** Unit 2's Addendum 1 built a level switch into the kit's mission shell (`missions.js`: `levels`, `levelBlock`, and `optional` missions). This unit uses it from the start: **Explore, Apply and Engineer** (stored as beginner, intermediate, advanced; default Apply). The level changes only which extra panels start open, never the core lesson, its badges or the final. Each lesson has an "In plain words" panel (open at Explore), a "Go deeper" panel and a 3-item **Engineer bench** (open at Engineer, optional at every level), and the unit ends with an optional **Engineer challenge: Line Change** (the T-36 XL, 8 graded parts and a written note). Open question 5 offers to drop the Engineer content to shorten the build.
> - **Number answers are accepted within ±1% (at least ±0.01)** in any unit of the right kind, and the prompt asks for three significant figures. **Every key is at least 1 in the unit its box asks for** (nN, mΩ, mV, mA, μT, μeV, THz, cm …), so the ±0.01 floor never swallows a wrong answer (A10 checks every key). Four conversion items must be typed in the unit asked for (B2: `only`). Percentages, counts and powers of ten are plain numbers with their unit named.
> - **The final has 12 items, two per lesson. Pass: 10 of 12** on the first try (83%). It covers 12 of the unit's 23 skills, one per item.
> - **Shared with Mathlete Ski's Unit 11.** Beacon Bench's approved spec (`approved/physics/ski-physics-u11-electricity-and-magnetism.md`, not built yet) defines the kit's first electricity module, `lesson-kit/electric.js`, and the new units in `quantity.js`. This spec uses that API unchanged and lists only what it adds (B2). Whichever lab is built first creates the module.
> - **Numbers this spec changes or adds** (all labelled model values; A10 has the full list):
>   - The brief's two powder grains of 1.0 pC each become **2.0 and 3.0 pC**: with 1.0 pC each the force is 8.99 nN, the same digits as k, so a student copying k would be marked right.
>   - A model coil for the motor (50 turns, 20 cm², 0.80 T, 15 A), a model generator coil (200 turns, 2.0 × 10⁻³ m², 0.25 T, 40 rad/s), a model back-emf case (36 V supply, 32 V back emf, 0.50 Ω), a model field near the gun tip (2.0 × 10⁵ N/C), and every practice range and final-round number.
>   - The brief's other classroom numbers are recomputed in A10 and all agree.
> - **Carried over from earlier reviews** (Hot Rotor, Good Vibrations, Beacon Bench): guided items use different numbers from the worked examples; no final round repeats a worked example; no bench shows a number a question asks for until that question is answered; no hint prints its own answer and no answer equals a number in its prompt; every choice item gives feedback on every wrong option with its own words; no model assumption code (A1, A2 …) appears in student text; "an" before 8, 11, 18 and 80; no lesson route is a shell route.

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete MTB (`mtb`) |
| Course | Physics (`phys1`) |
| Unit | 11: Electricity, Magnetism, and the E-MTB |
| Lessons | 1. Paint Booth (`phys1.electric-charge-and-field`) · 2. The Harness (`phys1.ohms-law`) · 3. Pack Room (`phys1.circuits`) · 4. Power Budget (`phys1.electrical-power`) · 5. Motor Bench (`phys1.magnetism-and-induction`) · 6. Radio Check (`phys1.electromagnetic-waves`) · optional Engineer challenge: Line Change |
| Module name | **End of Line.** Lab id `end-of-line`. Checked 2026-12-18: no file in `content/`, `learning-lab/`, `scripts/`, `docs/`, `curriculum/`, `lesson-specifications/` or `product-specs/` uses "end-of-line", "End of Line" (outside this unit's brief), "Tarnwell", "T-36", "Okoro", "Ferrand", "Sign-Off Sheet", "Line Certified", "Paint Booth", "Pack Room", "Power Budget", "Motor Bench", "Radio Check" or "Line Change". ("Juno", "Ines" and "Bram" are already used in other labs and were avoided.) A web search for "Tarnwell" with bikes, cycles or e-bike found no brand (2026-12-18). |
| Student role | **Electrical test engineer** at Tarnwell Cycles' assembly line (fictional). **Dele Okoro** (fictional; they/them), the line lead, asks the questions. **Tomas Ferrand** (fictional; he/him) runs the paint booth (Lesson 1). |
| The bike | The **Tarnwell T-36** (fictional): a 36 V, 10S5P pack of model cells (756 Wh), a mid-drive motor rated at 250 W with a model 600 W peak, a 1.0 m copper main cable, a spoke-magnet speed sensor, a phone app link, GPS and a headlight |
| The data | OpenStax's laws of charge, fields, circuits, magnetism, induction and light (F1, F5–F9, F12–F16, F20–F22, F30–F32, F37, F38); powder coating (F2–F4, F33); one real cell and one real pack (F10, F11); real batteries and charging times (F17–F19); the brushless mid-drive (F23); a magazine's regeneration claim (F24); a maker's speed-signal fault (F25); a speed sensor's wheel chart (F26); the EU and US limits (F27, F28); UL 2849's tests (F29); a hub dynamo (F34); Bluetooth and GPS (F35, F36); careers (F33, F42–F44) |
| Artifact | **Sign-Off Sheet:** a one-page electrical sign-off for the T-36 from the student's saved answers (A9), plus an Engineer page when the challenge is done |
| Estimated time | Lessons 1–4 and 6 about 35 minutes each, Lesson 5 about 45, the final 20 and the Sign-Off Sheet 10: **about 4 hours**. Add about 1½ hours for the six Engineer benches (about 10 minutes each) and the challenge (about 25) |
| Levels | **Explore · Apply · Engineer** (stored as beginner, intermediate, advanced). A level switch on the shell; default Apply (A6, B3) |

## A2. Standards and learning objectives

**What was confirmed, and where.** No standards page was re-opened for this spec. Each code below was read on its official page for an approved spec, as noted; where only a unit is confirmed, the topic level is marked unverified.
- **AP Physics 2** course page (https://apcentral.collegeboard.org/courses/ap-physics-2/course), as read for Beacon Bench (Ski Unit 11) on 2026-12-17: Unit 10 Electric Force, Field, and Potential; Unit 11 Electric Circuits; Unit 12 Magnetism and Electromagnetism; Unit 14 Waves, Sound, and Physical Optics; Unit 15 Modern Physics. Cited by unit; topic numbers unverified.
- **NGSS**, as read for Beacon Bench (2026-12-17) and the MTB Unit 6 and 10 specs:
  - [HS-PS2-4](https://www.nextgenscience.org/pe/hs-ps2-4-motion-and-stability-forces-and-interactions): Coulomb's law between two objects (boundary: "systems with two objects"). Lesson 1's two grains fit it; the Engineer bench's three-grain item goes past it and is tagged Engineer only.
  - [HS-PS2-5](https://www.nextgenscience.org/pe/hs-ps2-5-motion-and-stability-forces-and-interactions): a current produces a magnetic field and a changing field produces a current. Lesson 5's benches are simulated investigations: they support the PE, they don't replace a hands-on one.
  - [HS-PS3-5](https://www.nextgenscience.org/topic-arrangement/hsenergy): two objects interacting through electric or magnetic fields. Lessons 1 and 5.
  - [HS-PS4-1](https://www.nextgenscience.org/pe/hs-ps4-1-waves-and-their-applications-technologies-information-transfer): frequency, wavelength and speed, including electromagnetic radiation. Lesson 6.
  - [HS-PS4-3](https://www.nextgenscience.org/topic-arrangement/hswaves-and-electromagnetic-radiation): wave and particle models of electromagnetic radiation. Its boundary says assessment "does not include using quantum theory". **E = hf goes past that boundary**, so the photon-energy items are benchmarked to AP Physics 2 Unit 15 (unit level; topic unverified), and the NGSS link covers only the "which model is more useful" reasoning.
  - [HS-PS4-5](https://www.nextgenscience.org/topic-arrangement/hswaves-and-electromagnetic-radiation): how devices use waves to carry information and energy (qualitative). Lesson 6, `em-devices`.
- **Common Core:** [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) (rearranging formulas; read 2026-12-08 for Frame by Frame) and HSN-Q.A.1 (units; "quoted via NGSS", as in the Unit 7 and 10 specs).

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `phys1.electric-charge-and-field.charge` | I can explain why charged powder is pulled to a grounded frame, and count the electrons in a small charge. | AP Physics 2 Unit 10; [HS-PS3-5](https://www.nextgenscience.org/topic-arrangement/hsenergy) |
| 1 | `phys1.electric-charge-and-field.coulombs-law` | I can use F = kq₁q₂/r² for two charged grains, and say what happens when the distance or a charge changes. | AP Physics 2 Unit 10; [HS-PS2-4](https://www.nextgenscience.org/pe/hs-ps2-4-motion-and-stability-forces-and-interactions) |
| 1 | `phys1.electric-charge-and-field.electric-field` | I can find a field from E = kQ/r² and E = F/q, and read field lines between the gun and the frame. | AP Physics 2 Unit 10; [HS-PS3-5](https://www.nextgenscience.org/topic-arrangement/hsenergy) |
| 1 | `phys1.electric-charge-and-field.potential-difference` | I can use ΔPE = qΔV: a 36 V pack gives every coulomb 36 J. | AP Physics 2 Unit 10; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 2 | `phys1.ohms-law.current` | I can find a current from I = Q/t, and turn a pack's amp-hours into coulombs. | AP Physics 2 Unit 11 |
| 2 | `phys1.ohms-law.ohms-law` | I can use V = IR to find V, I or R, and recognize an ohmic resistor from its graph. | AP Physics 2 Unit 11; [HSA-CED.A.4](https://www.thecorestandards.org/Math/Content/HSA/CED/) |
| 2 | `phys1.ohms-law.resistance` | I can use R = ρL/A to explain why the main cable is short, thick and copper. | AP Physics 2 Unit 11 |
| 3 | `phys1.circuits.series` | I can find the current and each voltage in a series circuit. | AP Physics 2 Unit 11 |
| 3 | `phys1.circuits.parallel` | I can find each branch current and the total in a parallel circuit, including the strings of a pack. | AP Physics 2 Unit 11 |
| 3 | `phys1.circuits.equivalent-resistance` | I can combine resistors in series, in parallel, and both. | AP Physics 2 Unit 11 |
| 3 | `phys1.circuits.battery-pack` | I can find a pack's voltage, capacity, energy and internal resistance from its cells, and its terminal voltage under load. | AP Physics 2 Unit 11 |
| 4 | `phys1.electrical-power.electric-power` | I can use P = IV and P = I²R to find the motor's current and the heat in the pack and the cable. | AP Physics 2 Unit 11 |
| 4 | `phys1.electrical-power.watt-hours` | I can convert between Wh, Ah, kWh and J, and find an average charging power. | AP Physics 2 Unit 11; HSN-Q.A.1 (quoted via NGSS) |
| 4 | `phys1.electrical-power.range` | I can estimate a range or a run time from battery energy and a model energy use. | AP Physics 2 Unit 11 |
| 4 | `phys1.electrical-power.motor-climb` | I can find the electrical power the motor needs for its share of a climb, given an efficiency. | AP Physics 2 Unit 11; AP Physics 1 Unit 3 (work, energy and power: the blueprint's list) |
| 5 | `phys1.magnetism-and-induction.magnetic-field` | I can find the field around the main cable from B = μ₀I/2πr, and turn a wheel magnet's pulses into a speed. | AP Physics 2 Unit 12; [HS-PS2-5](https://www.nextgenscience.org/pe/hs-ps2-5-motion-and-stability-forces-and-interactions) |
| 5 | `phys1.magnetism-and-induction.motor-principle` | I can use F = IlB sin θ and τ = NIAB sin θ, and explain how switching the current keeps a motor turning. | AP Physics 2 Unit 12 |
| 5 | `phys1.magnetism-and-induction.induction` | I can use Faraday's law, explain Lenz's law, and explain back emf. | AP Physics 2 Unit 12; [HS-PS2-5](https://www.nextgenscience.org/pe/hs-ps2-5-motion-and-stability-forces-and-interactions) |
| 5 | `phys1.magnetism-and-induction.generators` | I can find a generator's peak emf, work out a dynamo's current, and test the claim that an e-MTB recharges on the descent. | AP Physics 2 Unit 12 |
| 6 | `phys1.electromagnetic-waves.spectrum` | I can place Bluetooth, GPS and a headlight on the electromagnetic spectrum. | AP Physics 2 Unit 14; [HS-PS4-1](https://www.nextgenscience.org/pe/hs-ps4-1-waves-and-their-applications-technologies-information-transfer) |
| 6 | `phys1.electromagnetic-waves.em-wave-speed` | I can use c = fλ for radio and light. | AP Physics 2 Unit 14; [HS-PS4-1](https://www.nextgenscience.org/pe/hs-ps4-1-waves-and-their-applications-technologies-information-transfer) |
| 6 | `phys1.electromagnetic-waves.wave-particle` | I can use E = hf for a photon, and say when the wave model or the particle model is more useful. | AP Physics 2 Unit 15 (unit level; topic unverified); [HS-PS4-3](https://www.nextgenscience.org/topic-arrangement/hswaves-and-electromagnetic-radiation) (the model choice only) |
| 6 | `phys1.electromagnetic-waves.em-devices` | I can explain how the bike's radio link, GPS and headlight use electromagnetic waves to carry information or energy. | AP Physics 2 Unit 14; [HS-PS4-5](https://www.nextgenscience.org/topic-arrangement/hswaves-and-electromagnetic-radiation) |

All 23 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How End of Line helps a student who lacks it |
|---|---|---|
| Scientific notation and metric prefixes (n, μ, m, k, M, G, T) | Physics Unit 1 (`phys1.scientific-measurement`); Algebra 1 Unit 6 (Project Evolve) | A **prefix card** on every workbench ("1 pC = 10⁻¹² C · 1 nN = 10⁻⁹ N · 1 mΩ = 0.001 Ω · 1 μT = 10⁻⁶ T · 1 GHz = 10⁹ Hz · 1 THz = 10¹² Hz"), and a named trap with its own feedback wherever a prefix can slip. |
| Inverse-square reasoning | Physics Unit 6 (Speed by Design, gravitation) | Lesson 1 opens with "double the distance, a quarter of the force", and the paint bench shows it. |
| Rearranging a formula | Physics Unit 1 | Each worked example writes the formula, then the rearranged form, then substitutes. |
| Work, power and efficiency; climbing power m·g·v·sin θ with θ = tan⁻¹(grade) | Physics Unit 4 (Speed Without Pedals); Unit 7 (Assist Mode, the 25% grade) | Lesson 4 works the 15% grade one step at a time: θ = tan⁻¹ 0.15, then sin θ. |
| Turns per second from speed and circumference | Physics Units 6 and 7; Geometry Unit 7 (Wheel Bench) | Lesson 5's sensor card draws one wheel turn as one pulse. |
| Waves and v = fλ | Physics Unit 10 (Good Vibrations) | Lesson 6 restates v = fλ as c = fλ, with Good Vibrations' spoke as the reminder. |
| The EU 250 W / 25 km/h limit | Physics Unit 7 (Assist Mode) | Lesson 4 and 5 restate it from F27; nothing from Assist Mode's torque round is recalculated. |

## A4. Real-world sport context

**The scenario.** Tarnwell Cycles (fictional) is building its first e-MTB, the T-36. Dele Okoro (fictional; they/them), the line lead, hands the student a blank Sign-Off Sheet: *"Six stations, one bike. Paint, harness, pack, power, motor, radio. At each one I want the physics behind the number, from the charge in the cells to the magnets in the motor. Nothing ships until you've signed every box."*

**What's real (from the brief):**
- **The physics** (OpenStax *College Physics 2e*, cited, never copied):
  - "like charges repel, unlike charges attract" (F1); Coulomb's law F = k|q₁q₂|/r², k = 8.99 × 10⁹ N·m²/C², e = 1.60 × 10⁻¹⁹ C, and Example 18.1's electron and proton 0.530 × 10⁻¹⁰ m apart, 8.19 × 10⁻⁸ N (F5)
  - E = F/q in N/C; E = kQ/r² for a point charge, independent of the test charge (F6); field lines point away from positive and toward negative, are closer where the field is stronger, and never cross (F7)
  - ΔV = ΔPE/q; 1 V = 1 J/C; "Voltage is the energy per unit charge"; two 12 V batteries that move different amounts of charge; 1 eV = 1.60 × 10⁻¹⁹ J (F8)
  - I = ΔQ/Δt, "an ampere is one coulomb per second", Example 20.1's 720 C in 4.00 s = 180 A (F9)
  - V = IR, ohmic materials (F12); R = ρL/A, resistivity rises with temperature; copper 1.72 × 10⁻⁸ Ω·m, aluminum 2.65 × 10⁻⁸ Ω·m (F13)
  - series and parallel rules and Examples 21.1–21.2 (12.0 V; 1.00, 6.00, 13.0 Ω: 20.0 Ω and 0.600 A in series, 0.804 Ω in parallel) (F14); emf, terminal voltage V = emf − Ir; in series emfs and internal resistances add, identical cells in parallel keep their emf and lower the internal resistance (F15)
  - P = IV, P = V²/R, P = I²R; 1 kW·h = 3.6 × 10⁶ J (F16)
  - F = IlB sin θ, 1 T = 1 N/(A·m), Example 22.4: 1.50 T, 0.0500 m, 20.0 A → 1.50 N (F20); τ = NIAB sin θ, and a DC motor reverses its current so the torque keeps one direction (F21); B = μ₀I/(2πr), μ₀ = 4π × 10⁻⁷ T·m/A, RHR-2 (F22)
  - Faraday's law emf = −N ΔΦ/Δt, Φ = BA cos θ, Lenz's law, Example 23.1 (a loop of radius 6.00 cm, B cos θ from 0.0500 to 0.250 T in 0.100 s → 22.6 mV) (F30); a generator's peak emf₀ = NABω and "a motor becomes a generator when its shaft rotates", Example 23.4 (200 turns, 5.00 cm radius, 1.25 T, ω ≈ 104.7 rad/s → about 206 V) (F31); back emf "is proportional to the motor's angular velocity", and a motor draws more current when it first comes on (F32)
  - c = fλ, c = 3.00 × 10⁸ m/s; the spectrum's order; visible light from 400 to 750 nm; microwave ovens 2.45 GHz; mobile phones about 1.9 GHz (F37); E = hf, h = 4.14 × 10⁻¹⁵ eV·s, visible photons 1.63 to 3.26 eV (F38)
- **The paint booth:** a powder-coating gun charges the powder, and grounded parts on a conveyor create the field that attracts it (F2); a gun manual's start-up step checks that conductive parts within 5 m are grounded (F3); one manual gun's output rating is 100 kV, 100 µA, from a negative power supply (F4), a maximum rating, not a typical setting; "Electrostatic Powder Coating Tech" is a real job title (F33).
- **The cells and packs:** a real 21700 cell rated 3.6 V nominal, 4.2 Ah, 70 g max (F10); a real e-bike pack built 10S4P from 18650 cells: 36 V, 13.4 Ah, 480 Wh, 18 A maximum continuous discharge (F11); integrated e-bike batteries of about 360–800 Wh (F17); UL 2849 tests a pack's charging, water, vibration and an overcharge to 110% of its maximum voltage, and counts fire, rupture, leakage or shock hazard as failure (F29). No maker is named in the lab.
- **Charging:** one maker's 750 Wh battery takes about 6 hours on its 4 A charger (F17); a trail-centre station filled a 500 Wh battery in 3 hours and half of it in 1 hour (F19); a trail centre installed 16 free charging points (F18). Used only as average powers; no charging instructions.
- **The motor:** the mid-drive's permanent magnets sit in its centre, electromagnets surround them, and transistors switch their polarity; "Brushless electric motors convert the battery's energy to pedalling assistance" (F23). A magazine says "Mid-drive motors aren't dynamos" and puts the recharging potential of a hub motor "in single digit percentages" (F24): the lab treats this as a claim to test.
- **The limits:** EU Regulation 168/2013 leaves out of type-approval pedal-assist cycles with a motor of at most 250 W maximum continuous rated power whose output is cut off when the cyclist stops pedalling and before 25 km/h (F27); the US federal definition: a motor under 750 W and a motor-only top speed under 20 mph (F28).
- **The speed signal:** one maker's system, when it detects speed-signal manipulation, goes into a limp-home mode with reduced output (F25). A speed sensor's wheel chart lists 2,326 mm for a 29 × 2.3 tire (F26).
- **The generator on a bike:** hub dynamos for thru-axles, rated "6 Volt / 3 Watts", "Originally developed for … mountain bikes" (F34).
- **The radios:** Bluetooth LE uses 40 channels 2 MHz apart from 2.402 to 2.480 GHz, and hops between them (F35); GPS satellites transmit at 1575.42 MHz (F36).
- **Context only:** UCI E-Enduro has scheduled battery changes and timed technical climbs (F41), one line in Lesson 4.

**Modeling assumptions (the brief's, with this spec's values):**
- **A1:** powder grains and the gun's tip are point charges with model charges (2.0 and 3.0 pC; a field of 2.0 × 10⁵ N/C near the tip). The frame is a grounded conductor drawn with field lines.
- **A2:** the T-36's pack uses a **model cell** with a real cell's ratings: 3.6 V, 4.2 Ah, 70 g (F10). Its 3.6 V is treated as the cell's emf.
- **A3:** the pack is **10S5P**: 36 V, 21 Ah, 756 Wh, 75,600 C, 2.72 MJ, 50 cells, 3.5 kg of cells.
- **A4:** each cell has a **model internal resistance** of 0.020 Ω, so the pack's is 0.040 Ω.
- **A5:** the **main cable** is copper, 1.0 m of conductor (out and back), 2.5 mm² (thick) or 0.5 mm² (thin), model values; connectors ignored.
- **A6:** the motor's **rated 250 W** (the EU line, F27) and a **model peak draw of 600 W**: the cells' 36 V drives 16.7 A.
- **A7:** **the climb:** rider and bike 100 kg (model) at 3.0 m/s up a 15% grade; drag and rolling left out; the motor supplies 250 W of it.
- **A8:** **motor efficiency** 80% (model; no source opened).
- **A9:** **range** uses a model 20 Wh/km: one estimate, not a log.
- **A10:** **the regeneration ceiling** is a descent's height energy, m·g·h, with every loss ignored.
- **A11:** **the speed sensor:** one magnet pulse per wheel turn; speed = circumference ÷ time between pulses. The sensor's electronics aren't described.
- **A12:** **the radio check:** c = 3.00 × 10⁸ m/s in air; Bluetooth at a model mid-band 2.44 GHz; a model blue LED at 450 nm.
- **A13:** **the dynamo:** 6 V and 3 W into a lamp modelled as a fixed resistor.
- **This spec's models** (labelled "model coil" on screen; not any motor's or dynamo's real design): a motor coil of 50 turns, 20 cm², 0.80 T, 15 A, one side 5.0 cm in the field; a generator coil of 200 turns, 2.0 × 10⁻³ m², 0.25 T, 40 rad/s; a back-emf case of a 36 V supply, 32 V of back emf at running speed and a 0.50 Ω winding; a 100-turn test coil whose flux changes by 4.0 × 10⁻⁵ Wb in 0.010 s.
- **Also:** g = 9.8 m/s² (the kit's value).

**Careers** (brief §8, O*NET), named on the completion screen and the Sign-Off Sheet:
- **Electrical engineers** design and test electrical equipment, including other makers' products (F42). This is the student's role.
- **Electrical and electronic engineering technologists and technicians** set up test equipment and test circuitry to engineering instructions (F43).
- **Coating, painting and spraying machine operators**, including the "Electrostatic Powder Coating Tech" (F33). This is Tomas's job.
- **Bicycle repairers** "Repair and service bicycles" (F44): the people a rider goes to with an electrical fault.

**Fictional elements:** Tarnwell Cycles, the T-36 and T-36 XL, Dele Okoro, Tomas Ferrand, the line and its stations, the Sign-Off Sheet, every grain charge, cell, pack, cable, coil, motor, efficiency, climb, descent and radio value, and every final-round number.

**Disclaimers** (the brief's §10, word for word; B6):
1. "The company, its people and its bike are fictional. Cell, pack, cable, motor and charging figures are model values for physics, not measurements of any product or recommended settings."
2. "Never open, rebuild, rewire or modify an e-bike battery, charger, motor or speed sensor. Lithium-ion packs can cause fires and electric shock. Charging and battery care follow the maker's instructions, and repairs belong to a trained dealer or mechanic."
3. "E-bike motors are limited by law (for example 250 W and 25 km/h in the EU). This lab explains why the speed signal matters. It gives no information on changing or getting round those limits, and tampering with a speed sensor is against the rules in many places and can be dangerous."
4. "The 100 kV powder gun is industrial equipment operated by trained staff. The numbers are physics, not instructions."
5. "Range, climbing and charging numbers are models, not predictions for any bike or ride."

Plus the MTB limits (brief §10.6): no riding, bike setup, trail-building or training advice; lightning and weather aren't part of this lab.

## A5. The central model

**The T-36** (A2–A13; g = 9.8 m/s²):

| Part | Model |
|---|---|
| Cell | 3.6 V, 4.2 Ah, 70 g, internal resistance 0.020 Ω |
| Pack | 10S5P: 50 cells |
| Main cable | copper, ρ = 1.72 × 10⁻⁸ Ω·m, 1.0 m; 2.5 mm² (thick) or 0.5 mm² (thin) |
| Motor | rated 250 W (F27); model peak draw 600 W; model efficiency 80% |
| Climb | 100 kg, 3.0 m/s, 15% grade |
| Descent | 300 m of height |
| Wheel | 2.326 m circumference (F26); one magnet pulse per turn |
| Radios and light | Bluetooth 2.402–2.480 GHz, model 2.44 GHz (F35); GPS 1575.42 MHz (F36); LED 450 nm (model) |
| Dynamo | 6 V, 3 W (F34) |

**The formulas:**

| Quantity | Formula |
|---|---|
| Coulomb's law (F5) | F = k q₁q₂ ÷ r² |
| Field (F6) | E = kQ ÷ r²; E = F ÷ q |
| Potential difference (F8) | energy = qΔV |
| Current (F9) | I = Q ÷ t; 1 Ah = 3,600 C |
| Ohm's law (F12) | V = IR |
| Resistance (F13) | R = ρL ÷ A |
| Series, parallel (F14) | R_s = R₁ + R₂ + …; 1/R_p = 1/R₁ + 1/R₂ + … |
| Pack (F15) | V = S × cell V; Ah = P × cell Ah; Wh = V × Ah; r = S × r_cell ÷ P; terminal V = emf − Ir |
| Power (F16) | P = IV = I²R = V²/R; 1 Wh = 3,600 J; 1 kWh = 3.6 × 10⁶ J |
| Range, run time (A9) | km = Wh ÷ (Wh/km); h = Wh ÷ W |
| Climb (A7) | P = m·g·v·sin θ, θ = tan⁻¹(grade); electrical = mechanical ÷ efficiency |
| Field round a wire (F22) | B = μ₀I ÷ (2πr) |
| Force, torque (F20, F21) | F = IlB sin θ; τ = NIAB sin θ |
| Faraday (F30) | emf = N ΔΦ ÷ Δt (its size) |
| Generator (F31) | emf₀ = NABω |
| Back emf (F32) | I = (V − emf_back) ÷ R |
| Speed sensor (A11) | pulses per second = v ÷ circumference |
| Regeneration ceiling (A10) | E = m·g·h |
| Light (F37, F38) | c = fλ; E = hf (eV) |

**The Sign-Off Sheet's numbers** (A10 recomputes each):

| Station | Result |
|---|---|
| Paint | grains of 2.0 and 3.0 pC, 1.0 mm apart: **53.9 nN** (repel); at 2.0 mm **13.5 nN**; the 3.0 pC grain's field at 1.0 mm **27.0 kN/C** |
| Harness | the pack's 21 Ah = **75,600 C**; thick cable **6.88 mΩ**, thin **34.4 mΩ**; drop in the thick cable at peak **115 mV** |
| Pack | **36 V, 21 Ah, 756 Wh, 3.5 kg** of cells; internal resistance **40 mΩ**; at peak, **35.3 V** at the terminals and **3.33 A** per string; the real pack checks: 36 × 13.4 = **482 Wh** ("480 Wh") and **3.35 Ah** per cell |
| Power | rated **6.94 A**, peak **16.7 A**; heat at peak: pack **11.1 W**, thick cable **1.91 W**, thin **9.56 W**; **2.72 MJ**; range **37.8 km** at 20 Wh/km; the climb **436 W** in all, rider **186 W**, motor **312.5 W** electrical, **8.68 A**; charging averages **125 W**, **167 W**, **250 W** in the first hour |
| Motor | cable field **333 μT** at 1.0 cm; sensor at 25 km/h **2.99 pulses per second**, one every **335 ms**; model coil **600 mN** per side, **1.20 N·m**; back-emf current **8.0 A**; test coil **400 mV**; generator **4.00 V** peak; dynamo **500 mA** and **12 Ω**; regeneration ceiling **81.7 Wh**, **10.8%** of the pack |
| Radio | Bluetooth **12.3 cm**; GPS **19.0 cm**; LED **667 THz**, **2.76 eV** per photon; a Bluetooth photon **10.1 μeV**; **40** channels |

**What's physically meaningful:**
- charge sets the force between grains, and the field carries it from the gun to the frame
- a volt is a joule per coulomb, so the pack's energy is its charge times its voltage
- cells in series add voltage, in parallel add capacity and lower resistance
- current through any resistance turns some energy into heat, going as I²
- a current makes a magnetic field and feels a force in one, which is how the motor turns
- a turning coil in a field makes an emf, so every motor is also a generator, and its back emf limits its current
- radio, GPS and light are one kind of wave at very different frequencies, and their photons carry very different energies

**What the model leaves out** (said beside the benches): cell voltage changing with charge, temperature and age; connectors and the controller; the controller's current limits; real motors' many coils and changing fields; drag and rolling resistance on the climb; every loss on the descent; the sensor's electronics; air's effect on c; real LED spectra.

## A6. Lessons: progressive teaching sequence

**In every lesson:**
- "In plain words" (open at Explore) comes right after the objectives; "Go deeper" (open at Engineer) right after the worked examples.
- The **Engineer bench** (optional, about 10 minutes) comes after independent practice and before the badge: a folded card titled "Engineer bench (optional)" with its item count.
- One **video space** (B5) sits after the lesson's named workbench card.
- Each lesson ends with a written reflection, saved for the tutor and printed on the Sign-Off Sheet.

### Lesson 1: Paint Booth (`phys1.electric-charge-and-field`)

1. **Hook:** "The T-36's frame rides the conveyor into the booth. Tomas aims the powder gun, and a cloud of powder curves through the air and wraps onto the frame. 'The gun charges the powder, and the frame is grounded,' Tomas says. 'The rest is physics.' Dele hands you the gun's rating plate: 100 kV, 100 µA, negative (one real gun's maximum, F4). 'What's pulling that powder?'"
2. **Objectives:** `charge`, `coulombs-law`, `electric-field`, `potential-difference`.
3. **In plain words (Explore):** charge comes in two kinds, + and −; like charges push apart and unlike pull together; a field is the push or pull a charge would feel at each point; a volt is a joule for every coulomb. **Key words:** charge, coulomb, electron, field, field line, ground, potential difference, volt.
4. **Concepts and explanations:**
   - **Charge** (F1, F2, F5).
     - *Simple:* the gun puts negative charge on the powder (F4). The frame is connected to the ground (F2, F3), so charge in it can shift: its near side ends up opposite to the powder, and unlike charges attract (F1).
     - *Advanced:* charge comes in lumps of e = 1.60 × 10⁻¹⁹ C (F5), so a grain carrying 3.0 pC has gained about 18.8 million extra electrons.
     - *Common errors:* `like-attract`, `magnet-for-charge`, `gravity-for-electric`, `power-slip`.
   - **Coulomb's law** (F5).
     - *Simple:* F = k q₁q₂ ÷ r². Charges in coulombs, distance in metres.
     - *Advanced:* the force goes as 1/r²: double the distance, a quarter of the force. Double one charge, double the force. OpenStax's electron and proton (Example 18.1) feel 8.19 × 10⁻⁸ N.
     - *Common errors:* `forgot-square`, `mm-not-m`, `linear-distance`, `squared-charge`, `k-for-f`.
   - **Electric field** (F6, F7).
     - *Simple:* E = F ÷ q, in N/C: the force on each coulomb placed there. Around one small charge, E = kQ ÷ r².
     - *Advanced:* field lines start on + and end on −, bunch up where the field is strong, and never cross (F7). From the negative gun tip to the grounded frame, they point toward the tip.
     - *Common errors:* `field-direction`, `field-strength`, `kilo-slip`, `divided`.
   - **Potential difference** (F8).
     - *Simple:* a volt is a joule per coulomb, so energy = charge × voltage. A 36 V pack gives every coulomb that passes through it 36 J.
     - *Advanced:* a single electron crossing 100 kV gains 100 keV = 1.60 × 10⁻¹⁴ J (1 eV = 1.60 × 10⁻¹⁹ J, F8). Two 12 V batteries can move very different amounts of charge (F8): voltage is energy per coulomb, not the total.
     - *Common errors:* `volt-for-amp`, `voltage-is-energy`, `charge-ignored`, `divided`.
   - **The booth is industrial equipment** (disclaimer 4): Tomas is trained; the lab's numbers are physics, not instructions.
5. **Predict first:** "Tomas moves two charged grains twice as far apart. The push between them becomes… half / a quarter / the same / twice." Revealed on the paint bench.
6. **Worked examples: different numbers.**
   - **Coulomb (OpenStax Example 18.1, F5):** an electron and a proton 0.530 × 10⁻¹⁰ m apart: 8.99 × 10⁹ × (1.60 × 10⁻¹⁹)² ÷ (0.530 × 10⁻¹⁰)² = **8.19 × 10⁻⁸ N**, attractive.
   - **Field:** a 2.0 pC grain at 2.0 mm: 8.99 × 10⁹ × 2.0 × 10⁻¹² ÷ (2.0 × 10⁻³)² = **4.50 kN/C**.
   - **Energy:** 5.0 C through a 3.6 V cell: 5.0 × 3.6 = **18 J**.
7. **Go deeper (Engineer):** forces from two charges add as vectors along the line (superposition); between two like charges there's a point where their fields cancel, found by setting kQ₁/x² = kQ₂/(d − x)²; the gun's 100 µA is a current, a flow of electrons each second (preview of Lesson 2).
8. **Interactive activity: the paint bench.**
   - Two grains on a line: charges 1–5 pC (steps of 1, + or −) and distance 0.5–3.0 mm. Force arrows scaled by size and labelled "repel" or "attract" in words; no value printed.
   - A **booth view**: the gun tip (−), a grounded frame tube, field lines drawn from the model, and a probe the student moves by drag or arrow keys, with an arrow for the field there.
   - **Discovery:** double the distance and the arrows shrink to a quarter; flip a sign and they turn round; the lines crowd near the tip.
9. **Guided practice:** `pt-gun-charge`, `pt-like`, `pt-electrons`, `pt-force`, `pt-double`, `pt-charge-double`, `pt-field-calc`, `pt-field-force`, `pt-field-lines`, `pt-field-dir`, `pt-volt-def`, `pt-energy`, `pt-big-energy`, `pt-electron`, `pt-write` (A7).
10. **Knowledge check:** `kc-pt-1`, `kc-pt-2`, `kc-pt-3`, `kc-pt-4`.
11. **Independent practice:** **"Grain table"** (`p-pt-force`): 1, 2 or 3 pC × 1, 2 or 4 pC × 0.5–2.0 mm (steps of 0.5): the force in nN. 36 items.
12. **Engineer bench:** `e-pt-net`, `e-pt-zero`, `e-pt-gun-electrons`.
13. **Completion:** badge **Field Reader**.

### Lesson 2: The Harness (`phys1.ohms-law`)

1. **Hook:** "At the harness station, Dele holds up two cables: one fat, one thin. 'The main cable carries everything from the pack to the motor. At full power that's a lot of charge every second. Which one do we fit, and why?'"
2. **Objectives:** `current`, `ohms-law`, `resistance`.
3. **In plain words (Explore):** current is charge per second (amps); resistance is how hard it is to push current through something (ohms); voltage pushes, resistance resists, current flows; longer and thinner wires resist more. **Key words:** current, ampere, amp-hour, resistance, ohm, resistivity, ohmic.
4. **Concepts and explanations:**
   - **Current** (F9).
     - *Simple:* I = Q ÷ t: one amp is one coulomb every second.
     - *Advanced:* an amp-hour is one amp for an hour: 3,600 C. The pack's 21 Ah is 75,600 C, the same charge Lesson 1 multiplied by 36 V.
     - *Common errors:* `multiplied`, `inverted-ratio`, `minutes-not-hours`.
   - **Ohm's law** (F12).
     - *Simple:* V = IR. Rearranged: I = V ÷ R and R = V ÷ I. One ohm is one volt per amp.
     - *Advanced:* materials that obey it are "ohmic" (F12): their V–I graph is a straight line through the origin.
     - *Common errors:* `multiplied`, `inverted-ratio`, `milli-slip`, `ohmic-mixup`.
   - **Resistance** (F13).
     - *Simple:* R = ρL ÷ A: longer wire, more resistance; thicker wire, less. Copper's ρ is 1.72 × 10⁻⁸ Ω·m.
     - *Advanced:* the area must be in m² (2.5 mm² = 2.5 × 10⁻⁶ m²). Aluminum's ρ is higher (2.65 × 10⁻⁸ Ω·m). A metal's resistivity rises as it heats up (F13), so a hot cable resists more.
     - *Common errors:* `mm2-not-m2`, `inverse-area`, `inverse-length`, `squared-length`, `hot-is-lower`.
5. **Predict first:** "The thin cable has one fifth of the thick one's area. Its resistance is… one fifth / the same / five times / twenty-five times." Revealed on the harness bench.
6. **Worked examples: different numbers.**
   - **Current (OpenStax Example 20.1, F9):** 720 C in 4.00 s: **180 A**.
   - **Ohm's law:** 24 V across 5.0 Ω: **4.8 A**.
   - **Resistance:** aluminum wire, 2.0 m long, 1.0 mm²: 2.65 × 10⁻⁸ × 2.0 ÷ (1.0 × 10⁻⁶) = **0.0530 Ω = 53.0 mΩ**.
7. **Go deeper (Engineer):** to match copper's resistance with aluminum, the area scales by ρ_Al ÷ ρ_Cu; a voltage drop is often judged as a share of the supply; charge moved over a climb is current × time, in amp-hours.
8. **Interactive activity: the harness bench.**
   - A cable on a test rig. Controls: material (copper / aluminum), length 0.5–2.0 m, area 0.5–4.0 mm², current 2–20 A. A voltmeter needle across the cable and a heat glow along it; no value printed until its question is answered (B3).
   - A **V–I tester**: the student takes readings on a model resistor and a "mystery part"; points appear on a V–I plot. The resistor's points line up through the origin.
   - **Discovery:** double the length, double the drop; a fifth of the area, five times; aluminum more than copper.
9. **Guided practice:** `hn-current-def`, `hn-current`, `hn-ah-c`, `hn-time`, `hn-ohm-i`, `hn-ohm-r`, `hn-ohmic`, `hn-res-thick`, `hn-ohm-v`, `hn-res-thin`, `hn-res-why`, `hn-res-al`, `hn-res-hot`, `hn-res-long`, `hn-write` (A7).
10. **Knowledge check:** `kc-hn-1`, `kc-hn-2`, `kc-hn-3`, `kc-hn-4`.
11. **Independent practice:** **"Load table"** (`p-hn-ohm`): 12, 24, 36 or 48 V × 2, 3, 4, 6, 8 or 12 Ω: the current. 24 items.
12. **Engineer bench:** `e-hn-al-area`, `e-hn-drop-pct`, `e-hn-climb-ah`.
13. **Completion:** badge **Harness Tester**.

### Lesson 3: Pack Room (`phys1.circuits`)

1. **Hook:** "The pack room smells of new plastic. Fifty cells sit in a tray. Dele slides over a real pack maker's data sheet: '10S4P, 36 V, 13.4 Ah, 480 Wh' (F11). 'Ours is 10S5P. What does that string of letters mean, and what does it give us?'"
2. **Objectives:** `series`, `parallel`, `equivalent-resistance`, `battery-pack`.
3. **In plain words (Explore):** in series, one path: the same current through everything, and the voltages add; in parallel, side by side: the same voltage across each, and the currents add; "10S5P" means 10 cells in series, and 5 of those strings side by side. **Key words:** series, parallel, equivalent resistance, string, emf, internal resistance, terminal voltage.
4. **Concepts and explanations:**
   - **Series** (F14).
     - *Simple:* R_s = R₁ + R₂ + …, and the same current flows through each part. The supply's voltage is shared in proportion to resistance.
     - *Common errors:* `parallel-for-series`, `sum-currents`, `full-voltage`, `wrong-resistor`, `one-resistor`.
   - **Parallel** (F14).
     - *Simple:* each branch gets the full voltage, and the branch currents add.
     - *Advanced:* 1/R_p = 1/R₁ + 1/R₂ + …, and R_p is smaller than the smallest branch (F14): adding a branch always lowers it.
     - *Common errors:* `series-for-parallel`, `forgot-invert`, `wrong-branch`, `total-for-branch`, `one-branch`.
   - **The pack** (F10, F11, F15).
     - *Simple:* cells in series add their voltage: 10 × 3.6 V. Strings in parallel add their amp-hours: 5 × 4.2 Ah. Energy = volts × amp-hours.
     - *Advanced:* a cell isn't a perfect source. In series, the internal resistances add; in parallel, they're reduced (F15): r = 10 × 0.020 ÷ 5. Under load, the terminal voltage sags: V = emf − Ir. The heat I²r stays in the pack (Lesson 4).
     - *Common errors:* `all-cells`, `forgot-series`, `forgot-parallel`, `added-sp`, `all-series`, `added-sag`, `sag-for-v`, `series-splits-current`, `g-not-kg`.
   - **Real world (context):** UL 2849 tests a pack by charging and discharging it while monitoring voltage, current and temperature, and by overcharging it to 110% of its maximum voltage; fire, rupture, leakage or shock hazard is a fail (F29). Disclaimer 2 sits beside it.
5. **Predict first:** "Dele swaps the 5 parallel strings for 4 (a 10S4P pack of the same cells). The pack's voltage… drops / stays 36 V / rises. Its amp-hours… drop / stay / rise." Revealed on the pack builder.
6. **Worked examples: different numbers.**
   - **Series and parallel (OpenStax Examples 21.1–21.2, F14):** 12.0 V across 1.00, 6.00 and 13.0 Ω: in series **20.0 Ω**, **0.600 A**; in parallel **0.804 Ω**.
   - **A pack:** 13S3P of the model cell: 13 × 3.6 = **46.8 V**, 3 × 4.2 = **12.6 Ah**, 46.8 × 12.6 = **590 Wh**.
   - **Terminal voltage:** a 12 V source with 0.10 Ω inside, at 10 A: 12 − 10 × 0.10 = **11 V**.
7. **Go deeper (Engineer):** a mixed network: combine the series part first, then the parallel; fewer parallel strings means more internal resistance and more sag; at the terminals the pack delivers emf × I minus the I²r it keeps as heat.
8. **Interactive activity: the pack builder and the network board.**
   - **Pack builder:** a grid of model cells; the student sets S (1–14) and P (1–6) with buttons or arrow keys. Labelled meters show the pack's V, Ah, Wh, mass and internal resistance, unlocked as their questions are answered (B3). A load switch (off / rated / peak) shows the terminal voltage sagging as a needle.
   - **Network board:** two or three resistors (2–40 Ω), with a series / parallel / mixed switch, on a 36 V supply; current arrows and voltage bars on each part.
   - **Discovery:** S sets volts, P sets amp-hours, both set energy; more P, less sag; parallel always comes out below the smallest branch.
9. **Guided practice:** `pk-real-wh`, `pk-real-cell`, `pk-v`, `pk-ah`, `pk-wh`, `pk-mass`, `pk-ser-req`, `pk-ser-i`, `pk-ser-v`, `pk-par-req`, `pk-par-v`, `pk-par-i`, `pk-par-total`, `pk-smaller`, `pk-int-r`, `pk-sag`, `pk-cell-i`, `pk-write` (A7).
10. **Knowledge check:** `kc-pk-1`, `kc-pk-2`, `kc-pk-3`, `kc-pk-4`.
11. **Independent practice:** **"Pack table"** (`p-pk-pack`): S = 7, 10, 13 or 14 × P = 2–6, model cells: the pack's energy in Wh. 20 items.
12. **Engineer bench:** `e-pk-mixed`, `e-pk-sag4p`, `e-pk-terminal-power`.
13. **Completion:** badge **Pack Builder**.

### Lesson 4: Power Budget (`phys1.electrical-power`)

1. **Hook:** "Dele pins a sheet to the wall: POWER BUDGET. 'The law says the motor's rated power is 250 W at most (F27). Our motor can draw 600 W for a moment. Where does all that power go, how long does the pack last, and how much of a climb is the motor really doing?'"
2. **Objectives:** `electric-power`, `watt-hours`, `range`, `motor-climb`.
3. **In plain words (Explore):** power is energy per second (watts); P = IV; a watt-hour is a watt for an hour; current through a resistance always makes some heat; a motor turns electrical power into mechanical power, losing some on the way. **Key words:** power, watt, watt-hour, kilowatt-hour, efficiency, rated power, peak power.
4. **Concepts and explanations:**
   - **Power** (F16).
     - *Simple:* P = IV, so I = P ÷ V: at the rated 250 W the motor draws 6.94 A from 36 V.
     - *Advanced:* in a resistance, P = I²R. The pack's 0.040 Ω and the cable's milliohms turn some of the power into heat, and it goes as the current squared: three times the current, nine times the heat. "Rated continuous" and "peak" are different numbers (F27; Assist Mode).
     - *Common errors:* `multiplied`, `inverted-ratio`, `forgot-square`, `divided`, `milli-slip`, `inverse-area`, `heat-vanishes`.
   - **Energy units** (F16, F17).
     - *Simple:* Wh = V × Ah; 1 Wh = 3,600 J; 1 kWh = 3.6 × 10⁶ J. Real e-bike batteries hold about 360–800 Wh (F17).
     - *Common errors:* `minutes-not-hours`, `kilo-slip`, `divided`.
   - **Range and run time** (A9).
     - *Simple:* distance = energy ÷ energy per km; time = energy ÷ power.
     - *Advanced:* 20 Wh/km is a model use rate. A real ride's use changes with the ground, the rider and the assist level, so the answer is one estimate, not a prediction (disclaimer 5).
     - *Common errors:* `multiplied`, `peak-for-rated`, `range-is-fixed`.
   - **The motor on a climb** (A7, A8; Units 4 and 7).
     - *Simple:* lifting the bike and rider up a grade takes P = m·g·v·sin θ, with θ = tan⁻¹(grade). The motor supplies 250 W of it and the rider the rest.
     - *Advanced:* the motor is 80% efficient (model), so the pack must give 250 ÷ 0.80 = 312.5 W of electrical power: more than the motor delivers. Efficiency divides; it never multiplies the input.
     - *Common errors:* `tan-for-sin`, `forgot-grade`, `efficiency-backwards`, `forgot-efficiency`, `added`.
   - **Charging, as average powers** (F17, F19): 750 Wh in about 6 hours on a 4 A charger; 500 Wh full in 3 hours, half in the first hour. These are averages into the battery's rated energy, ignoring charger losses. Charging itself follows the maker's instructions (disclaimer 2).
   - **Context:** trail centres have added e-bike charging (F18, F19), and E-Enduro races schedule battery changes (F41). Named as context only.
5. **Predict first:** "At peak, the motor draws about 2.4 times the rated current. The heat in the pack is… 2.4 times / about 6 times / the same." Revealed on the power board.
6. **Worked examples: different numbers.**
   - **Current from power:** 500 W at 48 V: **10.4 A**.
   - **Heat:** 10 A through 0.050 Ω: 10² × 0.050 = **5.0 W**.
   - **Energy:** 500 Wh × 3,600 = **1.8 MJ**.
   - **Range:** 500 Wh at 25 Wh/km: **20 km**.
   - **Efficiency:** 220 W out at 80%: 220 ÷ 0.80 = **275 W** in.
7. **Go deeper (Engineer):** a climb's energy is power × time; time comes from the distance along the slope (height ÷ sin θ) at the climbing speed; losses as a share of the power drawn.
8. **Interactive activity: the power board.**
   - **Power flow bar:** the pack's power split into "to the motor", "heat in the pack" and "heat in the cable", at rated or peak draw, thick or thin cable; bar lengths from the model, values unlocked as answered (B3).
   - **Climb strip:** a side view of the T-36 on a grade (5–20%), speed 1.0–4.0 m/s, motor share (0–250 W). Arrows for the climb's total power, the rider's share and the motor's; the electrical input shown as a longer arrow ("80% efficient, model").
   - **Battery gauge:** draining on a distance axis at 10–30 Wh/km (model), "model estimate" written on it.
   - **Discovery:** heat grows with current squared; the pack always gives more than the motor delivers; the gauge is only as good as its Wh/km.
9. **Guided practice:** `pw-rated-i`, `pw-peak-i`, `pw-pack-heat`, `pw-cable-thick`, `pw-cable-thin`, `pw-where`, `pw-wh-j`, `pw-kwh`, `pw-ah`, `pw-range`, `pw-range-why`, `pw-runtime`, `pw-climb-mech`, `pw-rider`, `pw-motor-elec`, `pw-motor-i`, `pw-charge-750`, `pw-charge-500`, `pw-charge-fast`, `pw-write` (A7).
10. **Knowledge check:** `kc-pw-1`, `kc-pw-2`, `kc-pw-3`, `kc-pw-4`.
11. **Independent practice:** **"Draw table"** (`p-pw-current`): 150, 250, 350, 500, 600 or 750 W × 24, 36 or 48 V: the current. 18 items.
12. **Engineer bench:** `e-pw-climb-wh`, `e-pw-climbs`, `e-pw-loss-pct`.
13. **Completion:** badge **Power Budgeter**.

### Lesson 5: Motor Bench (`phys1.magnetism-and-induction`)

1. **Hook:** "On the motor bench, Dele spins the T-36's back wheel by hand, and the speed reading on the display climbs. 'A magnet on a spoke just told the motor how fast we're going. Inside the motor, magnets and coils turn current into torque. And people keep asking me if it charges itself on the way down.' The bench has a compass, a test coil and a magnet."
2. **Objectives:** `magnetic-field`, `motor-principle`, `induction`, `generators`.
3. **In plain words (Explore):** a current makes a magnetic field round it; a current in a magnetic field feels a force; moving a magnet near a coil makes a voltage; a motor turned by hand becomes a generator. **Key words:** magnetic field, tesla, flux, induction, emf, back emf, generator, dynamo, brushless.
4. **Concepts and explanations:**
   - **The field round a current** (F22).
     - *Simple:* the main cable's current makes circles of magnetic field round it. B = μ₀I ÷ (2πr): twice as far, half the field. Point your right thumb along the current: your fingers curl the way the field goes (RHR-2).
     - *Common errors:* `forgot-2pi`, `cm-not-m`, `inverse-square`, `field-lines-radial`.
   - **The speed signal** (F25–F27; A11).
     - *Simple:* a magnet on a spoke passes the sensor once per wheel turn. Pulses per second = speed ÷ circumference. At 25 km/h on a 2.326 m wheel (F26), that's about 3 pulses a second.
     - *Advanced:* the EU rule says the motor's assistance must be reduced and cut off before 25 km/h (F27). The motor only knows the speed from those pulses, so the signal has to be honest. That is why one maker's system, when it detects a manipulated speed signal, drops into a limp-home mode with reduced output (F25). The lab says nothing more about how the sensor works or how any signal could be changed (disclaimer 3).
     - *Common errors:* `kmh-not-ms`, `multiplied`, `same-value`, `not-the-reason`.
   - **The motor principle** (F20, F21, F23).
     - *Simple:* a wire carrying current across a magnetic field is pushed sideways: F = IlB sin θ. In a coil, the two sides are pushed opposite ways, which makes a torque: τ = NIAB sin θ.
     - *Advanced:* left alone, the coil would swing to a stop. A DC motor reverses the current each half turn so the torque keeps one direction (F21). The e-MTB's brushless mid-drive does the switching with transistors, changing the polarity of electromagnets round permanent magnets (F23).
     - *Common errors:* `divided`, `cm-not-m`, `cos-for-sin`, `cm2-not-m2`, `forgot-turns`, `brushed-for-brushless`, `no-switching`.
   - **Induction** (F30, F32).
     - *Simple:* a changing magnetic flux through a coil makes an emf of size N ΔΦ ÷ Δt. No change, no emf.
     - *Advanced:* Lenz's law: the induced current opposes the change that made it (F30). A spinning motor is also a generator, so it makes a back emf that opposes the supply and grows with speed (F32): I = (V − emf_back) ÷ R. Starting from rest there's no back emf yet, so a motor draws more current at first (F32).
     - *Common errors:* `forgot-turns`, `multiplied`, `still-magnet`, `lenz-reversed`, `forgot-back-emf`, `added-emf`.
   - **Generators, the dynamo and the claim** (F24, F31, F34; A10).
     - *Simple:* a coil turning in a field makes an emf that peaks at NABω (F31): turn it twice as fast, twice the peak. A hub dynamo rated 6 V and 3 W (F34) lights a lamp this way.
     - *Advanced:* the claim check. Even with no losses at all, the most a descent could give back is its height energy, m·g·h. For 100 kg and 300 m that's 81.7 Wh, about 11% of the pack. Brakes, air, rolling and the motor's and battery's own losses take much of it, and a mid-drive sits behind the freehub, which F24 says isn't a dynamo. So a real return is far smaller, which fits F24's "single digit percentages".
     - *Common errors:* `forgot-omega`, `f-for-omega`, `multiplied`, `inverted-ratio`, `forgot-square`, `joules-for-wh`, `forgot-g`, `forgot-100`, `ratio-upside-down`, `free-energy`.
5. **Predict first:** "Dele pushes a magnet into the test coil, then holds it still inside. While it's still, the meter reads… the same as while moving / zero / its biggest." Revealed on the coil bench.
6. **Worked examples: different numbers.**
   - **Force (OpenStax Example 22.4, F20):** 20.0 A, 0.0500 m, 1.50 T, at 90°: **1.50 N**.
   - **Field round a wire:** 10 A at 2.0 cm: 2 × 10⁻⁷ × 10 ÷ 0.020 = **100 μT**.
   - **Faraday (OpenStax Example 23.1, F30):** a loop of radius 6.00 cm, B cos θ from 0.0500 to 0.250 T in 0.100 s: **22.6 mV**.
   - **Generator (OpenStax Example 23.4, F31):** 200 turns, radius 5.00 cm, 1.25 T, ω ≈ 104.7 rad/s: about **206 V** peak.
7. **Go deeper (Engineer):** two wires carrying opposite currents (out and back) have fields that add between them and nearly cancel far away; how big a share would reach the pack if some fraction of the ceiling were recovered; the US 20 mph line (F28) as pulses per second.
8. **Interactive activity: four benches.**
   - **Cable bench:** a cable seen end-on; current 0–20 A and distance 0.5–4 cm; field circles drawn with spacing from the model, and a compass needle that turns. Values unlocked as answered.
   - **Wheel bench:** the T-36's back wheel turning at 5–30 km/h; a pulse strip ticks once per turn, with the 25 km/h line marked "assistance must be cut off before here (EU, F27)". The strip draws pulses only from the model; no sensor hardware is drawn beyond a labelled box.
   - **Motor bench:** a single model coil between two magnets, current 0–20 A, with a "switch the current each half turn" toggle. With switching off, the coil rocks to a stop; on, it keeps turning. Force arrows on each side.
   - **Coil bench and generator:** a magnet pushed in or pulled out of a test coil (turns 50–400; slow / medium / fast) with a centre-zero meter; then the coil spun in a field (ω 10–80 rad/s) with a sine trace of its emf, gridlines, no values.
   - **Descent board:** the 300 m descent's height energy as a full bar, then losses peeled off as labelled shapes ("brakes", "air", "rolling", "motor and battery"), with the sizes "illustrative" and only the ceiling computed.
   - **Discovery:** fields fall as 1/r; switching keeps the motor turning; faster change, bigger emf; the descent's ceiling is small next to the pack.
9. **Guided practice:** `mt-rhr`, `mt-cable-b`, `mt-cable-2cm`, `mt-sensor-hz`, `mt-sensor-t`, `mt-honest`, `mt-force`, `mt-force-angle`, `mt-torque`, `mt-switch`, `mt-brushless`, `mt-faraday`, `mt-faraday-slow`, `mt-lenz`, `mt-backemf`, `mt-start`, `mt-gen-peak`, `mt-gen-double`, `mt-dynamo-i`, `mt-dynamo-r`, `mt-regen-wh`, `mt-regen-pct`, `mt-regen-claim`, `mt-write` (A7).
10. **Knowledge check:** `kc-mt-1`, `kc-mt-2`, `kc-mt-3`, `kc-mt-4`.
11. **Independent practice:** **"Cable table"** (`p-mt-wire`): 5, 10, 15 or 20 A × 0.5, 1, 2 or 4 cm: the field in μT. 16 items.
12. **Engineer bench:** `e-mt-pair`, `e-mt-regen40`, `e-mt-us`.
13. **Completion:** badge **Motor Mind**.

### Lesson 6: Radio Check (`phys1.electromagnetic-waves`)

1. **Hook:** "Last station. Dele pairs a phone with the T-36, the display finds the satellites, and the headlight comes on. 'Three signals, one kind of wave. Bluetooth, GPS and light all travel at the same speed. So what's different about them?'"
2. **Objectives:** `spectrum`, `em-wave-speed`, `wave-particle`, `em-devices`.
3. **In plain words (Explore):** radio, microwaves, light and X-rays are all electromagnetic waves; they all travel at c = 3.00 × 10⁸ m/s; higher frequency means shorter wavelength; light also comes in packets called photons, and higher frequency means more energy per photon. **Key words:** spectrum, frequency, wavelength, photon, electron-volt, channel, frequency hopping.
4. **Concepts and explanations:**
   - **The spectrum** (F37).
     - *Simple:* in order of rising frequency: radio, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays. Bluetooth's 2.4 GHz sits with microwave ovens' 2.45 GHz; visible light runs from 400 to 750 nm.
     - *Common errors:* `spectrum-order`, `wavelength-for-frequency`.
   - **Wave speed** (F37).
     - *Simple:* c = fλ, so λ = c ÷ f. Convert GHz and MHz to Hz, and nm to m, first.
     - *Advanced:* every electromagnetic wave has the same c; only f and λ differ.
     - *Common errors:* `ghz-not-hz`, `mhz-not-hz`, `nm-not-m`, `inverted-ratio`, `speed-depends-on-f`.
   - **Wave or particle** (F38).
     - *Simple:* a photon carries E = hf; with h = 4.14 × 10⁻¹⁵ eV·s the answer is in electron-volts. Visible photons carry 1.63 to 3.26 eV (F38).
     - *Advanced:* the wave model explains a signal's wavelength and how it spreads; the particle model explains energy arriving in lumps. A radio photon carries a few millionths of an eV, so for the bike's radios the wave model is the useful one; for the LED's light, photons matter.
     - *Common errors:* `thz-not-hz`, `divided`, `micro-slip`, `red-more-energy`, `model-mixup`.
   - **Devices** (F35, F36).
     - *Simple:* the phone link uses Bluetooth LE's 40 channels, 2 MHz apart, and hops between them (F35); GPS satellites transmit at 1575.42 MHz (F36); the headlight sends energy as visible light.
     - *Common errors:* `fencepost`, `energy-for-information`.
5. **Predict first:** "Which reaches you first from the same distance: the headlight's light, the phone's Bluetooth signal, or neither, they arrive together?" Revealed on the spectrum strip.
6. **Worked examples: different numbers.**
   - **Wavelength:** a mobile phone at about 1.9 GHz (F37): 3.00 × 10⁸ ÷ 1.9 × 10⁹ = **15.8 cm**.
   - **Light:** 600 nm: f = 3.00 × 10⁸ ÷ 600 × 10⁻⁹ = **500 THz**; E = 4.14 × 10⁻¹⁵ × 5.00 × 10¹⁴ = **2.07 eV**.
7. **Go deeper (Engineer):** the number of photons a light sends each second is its power ÷ the energy of one photon (in joules); the band's highest and lowest channels have slightly different wavelengths; frequency ratios across the spectrum.
8. **Interactive activity: the spectrum strip and the radio check.**
   - **Spectrum strip:** a log-scale frequency slider from 100 MHz to 1,000 THz, with markers for GPS, Bluetooth, the microwave oven, the phone, red and blue light. A drawn wave whose wavelength changes as the slider moves, labelled with the band's name; λ and the photon's energy shown only once their questions are answered (B3).
   - **Radio check list:** three tiles (phone link, GPS, headlight). For each, the student picks "carries information" or "carries energy" and the band; a ✓ or ✗ in words.
   - **Discovery:** same speed, very different wavelengths; photon energy climbs with frequency.
9. **Guided practice:** `rd-order`, `rd-band`, `rd-ble-lambda`, `rd-gps-lambda`, `rd-led-f`, `rd-same-speed`, `rd-photon`, `rd-in-range`, `rd-red-blue`, `rd-which-model`, `rd-ble-photon`, `rd-channels`, `rd-hop`, `rd-gps-device`, `rd-energy-device`, `rd-write` (A7).
10. **Knowledge check:** `kc-rd-1`, `kc-rd-2`, `kc-rd-3`, `kc-rd-4`.
11. **Independent practice:** **"Band table"** (`p-rd-lambda`): 0.5, 0.9, 1.2, 1.5, 1.8, 2.0, 2.4, 2.5, 3.0, 5.0 or 5.8 GHz: the wavelength in cm. 11 items.
12. **Engineer bench:** `e-rd-photons`, `e-rd-band-mm`, `e-rd-ratio`.
13. **Completion:** badge **Signal Checker**, then the final.

### The Engineer challenge: Line Change (optional, after Lesson 6, before the final)

1. **Hook:** "Dele drops a change request on your desk: the **T-36 XL**, the same bike with a 10S6P pack of the same model cells. 'Marketing loves a bigger number. Before we change the line, I want the whole electrical story of the XL, station by station.'"
2. **Given on screen** (all model values): the XL's pack is 10S6P of the model cell (3.6 V, 4.2 Ah, 70 g, 0.020 Ω); the extra 10 cells add 0.70 kg, so the bike and rider weigh 100.7 kg; the motor and its 600 W peak and 250 W share are unchanged; the climb, the 20 Wh/km use rate and the 300 m descent are unchanged; the charging rate is the trail-centre station's average from Lesson 4 (500 Wh in 3 h, F19).
3. **Parts:** `ch-wh`, `ch-r`, `ch-sag`, `ch-heat`, `ch-rider`, `ch-range`, `ch-charge`, `ch-regen`, then `ch-write`.
4. **Completion:** with all six Engineer benches, badge **Line Engineer**.

## A7. Question bank (every question)

- **Number answers with a unit** are accepted within ±1% (at least ±0.01) in any unit of the right kind (B2 lists the units). The key's unit is the one in the "Answer" column, and the window applies in it. The prompt asks for three significant figures where the answer isn't exact.
- **"Number" items** are plain numbers with their unit named beside the box: counts, percentages ("%"), "million", "× 10¹⁴ per second" and the like.
- **`only` items** (`hn-ah-c`: C or kC; `pw-wh-j`: J, kJ or MJ; `pw-kwh`: kWh; `mt-regen-wh`: Wh or kWh): a unit of the right kind but not on the list gets "Give it in {unit}." and isn't counted as a try (B2).
- **Missing units** get "Add the unit (for example V)." and aren't counted. **A unit of the wrong kind** is wrong, code `wrong-unit` (6.94 W for a current).
- **Rounded model values:** where a prompt shows a rounded value (16.7 A, 6.88 mΩ, 312.5 W, 667 THz), the key is computed from the exact model, and A10 checks the shown value gives a key inside the exact key's window.
- **Choice items:** options are shuffled; the right one is listed first here. Every wrong option has its own feedback (after "·"; its code in brackets). Each has exactly one right option (A10.3).
- Every prompt citing a real number names its source on screen ("OpenStax", "one pack maker's data sheet", "the EU rule"). No maker is named.
- Levels: **Explore**, **Apply**, **Engineer** (core items tagged Engineer stay required for everyone; the tag shows difficulty only).

### Lesson 1: Paint Booth

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `pt-gun-charge` | charge | Explore | choice | The gun gives the powder a negative charge (F4), and the frame is grounded (F2). Why is a powder grain pulled onto the frame? | Charge in the grounded frame shifts so its near side is opposite to the grain, and unlike charges attract. | 1. What sign is the grain? 2. What can a grounded conductor's charge do? 3. Opposites attract (F1). | The grounded frame's near side takes the opposite charge, and unlike charges attract (F1, F2). | The frame is magnetic · "Powder coating uses charge, not magnetism. The frame is grounded, not magnetized." [`magnet-for-charge`] / Like charges attract · "Like charges repel (F1)." [`like-attract`] / Gravity pulls it down onto the frame · "Gravity pulls down, but the powder curves sideways onto the frame. That's the electric force." [`gravity-for-electric`] |
| `pt-like` | charge | Explore | choice | Two powder grains, both negative, drift close in the booth. They… | push each other apart | 1. Same sign or opposite? 2. F1. 3. Same sign… | Like charges repel (F1). | pull together · "That's for unlike charges." [`like-attract`] / feel no force, as they're the same · "Same sign still pushes: apart." [`no-force`] / stick only if they touch · "The force acts across a gap." [`no-force`] |
| `pt-electrons` | charge | Apply | number (million) | A grain carries 3.0 pC of extra negative charge. Each electron carries 1.60 × 10⁻¹⁹ C (F5). How many extra electrons, in millions? | 18.8 (18.75) | 1. Count = charge ÷ charge per electron. 2. 3.0 pC = 3.0 × 10⁻¹² C. 3. Divide, then ÷ 10⁶. | 3.0 × 10⁻¹² ÷ 1.60 × 10⁻¹⁹ = 1.875 × 10⁷ = 18.75 million. | 1.88 → `power-slip` → "Check the power of ten: 10⁷ is ten million." · (multiplying gives a tiny number) → `multiplied` → "Divide the charge by one electron's charge." |
| `pt-force` | coulombs-law | Explore | quantity | Two grains, 2.0 pC and 3.0 pC, are 1.0 mm apart. The force between them, F = kq₁q₂/r², in nN (k = 8.99 × 10⁹ N·m²/C²)? | 53.9 nN | 1. Charges in C, distance in m. 2. q₁q₂ = 6.0 × 10⁻²⁴ C²; r² = 1.0 × 10⁻⁶ m². 3. Multiply by k, divide by r². | 8.99 × 10⁹ × 6.0 × 10⁻²⁴ ÷ 1.0 × 10⁻⁶ = 5.39 × 10⁻⁸ N = 53.9 nN, repelling. | 0.0539 nN → `forgot-square` → "Square the distance." · 5.39 × 10⁻⁵ nN → `mm-not-m` → "Use metres: 1.0 mm = 1.0 × 10⁻³ m." · 8.99 nN → `k-for-f` → "That's k's digits. Multiply by the charges and divide by r²." |
| `pt-double` | coulombs-law | Apply | quantity | The same two grains, now 2.0 mm apart. The force, in nN? | 13.5 nN | 1. How does F depend on r? 2. r doubled → r² is four times. 3. 53.9 ÷ 4. | 53.9 ÷ 4 = 13.5 nN. | 27.0 nN → `linear-distance` → "F goes as 1/r²: twice as far is a quarter, not a half." · 53.9 nN → `same-value` → "The distance changed: work it through." |
| `pt-charge-double` | coulombs-law | Explore | choice | Tomas doubles the charge on one grain only. The force between the two grains… | doubles | 1. Where is q₁ in the formula? 2. Is it squared? 3. No. | F is proportional to q₁: double it, double F. | four times · "Only r is squared." [`squared-charge`] / halves · "More charge, more force." [`inverted-ratio`] / stays the same · "Charge is in the formula." [`same-value`] |
| `pt-field-calc` | electric-field | Apply | quantity | The field of the 3.0 pC grain 1.0 mm away, E = kQ/r², in kN/C? | 27.0 kN/C | 1. Q = 3.0 × 10⁻¹² C. 2. r² = 1.0 × 10⁻⁶ m². 3. kQ ÷ r², then ÷ 1000. | 8.99 × 10⁹ × 3.0 × 10⁻¹² ÷ 1.0 × 10⁻⁶ = 26,970 N/C = 27.0 kN/C. | 0.0270 kN/C → `forgot-square` · 26,970 kN/C → `kilo-slip` → "26,970 N/C is 27.0 kN/C." |
| `pt-field-force` | electric-field | Apply | quantity | Near the gun tip the model field is 2.0 × 10⁵ N/C. The force on the 2.0 pC grain there, F = qE, in nN? | 400 nN | 1. F = qE. 2. q = 2.0 × 10⁻¹² C. 3. × 2.0 × 10⁵. | 4.0 × 10⁻⁷ N = 400 nN. | 0.400 nN → `kilo-slip` → "4.0 × 10⁻⁷ N is 400 × 10⁻⁹ N." · (E ÷ q) → `divided` → "Force is charge × field." |
| `pt-field-lines` | electric-field | Explore | choice | Between the gun tip and the frame, the field lines are bunched most tightly near the tip. There the field is… | strongest | 1. What does line spacing show? 2. F7. 3. Closer lines… | Field strength is shown by how close the lines are (F7). | weakest · "Close lines mean a strong field." [`field-strength`] / zero · "Lines are there, so there's a field." [`field-strength`] / the same everywhere · "The spacing changes, so the strength does." [`field-strength`] |
| `pt-field-dir` | electric-field | Apply | choice | The gun tip is negative (F4). Which way do the field lines between the tip and the grounded frame point? | toward the gun tip | 1. Field lines point toward… 2. …negative charge (F7). 3. The tip is negative. | Lines point toward negative charge, so toward the tip. | away from the tip · "That's for a positive tip." [`field-direction`] / round in circles · "That's a magnetic field round a current (Lesson 5)." [`field-direction`] / both ways at once · "Field lines never cross, and each has one direction (F7)." [`field-direction`] |
| `pt-volt-def` | potential-difference | Explore | choice | The pack is 36 V. That means… | every coulomb that passes through it gains 36 J | 1. What's a volt? 2. 1 V = 1 J/C (F8). 3. Per coulomb. | Voltage is energy per unit charge (F8). | 36 coulombs flow each second · "That's a current, in amps." [`volt-for-amp`] / it stores 36 J in total · "That's per coulomb, not the total: the total depends on how much charge moves." [`voltage-is-energy`] / it pushes with 36 N · "A volt isn't a force." [`voltage-is-energy`] |
| `pt-energy` | potential-difference | Explore | quantity | 2.5 C passes through the 36 V pack. Energy given to it, in J? | 90 J | 1. Energy = qΔV. 2. q = 2.5 C. 3. 2.5 × 36. | 90 J. | 14.4 J → `divided` → "Multiply charge by voltage." · 36 J → `same-value` → "That's for one coulomb." |
| `pt-big-energy` | potential-difference | Apply | quantity | 40,000 C passes through the pack's 36 V. Energy, in MJ? | 1.44 MJ | 1. qΔV. 2. 40,000 × 36 in J. 3. ÷ 10⁶. | 1,440,000 J = 1.44 MJ. | 1,440 MJ → `kilo-slip` → "1,440,000 J is 1.44 MJ." · (40,000 ÷ 36) → `divided` |
| `pt-electron` | potential-difference | Apply | choice | One electron crosses the gun's full 100 kV (F4). The energy it gains is… | 100 keV = 1.60 × 10⁻¹⁴ J | 1. Energy = qΔV. 2. q = 1.60 × 10⁻¹⁹ C. 3. × 10⁵ V. | 1.60 × 10⁻¹⁹ × 1.00 × 10⁵ = 1.60 × 10⁻¹⁴ J, which is 100 keV (1 eV = 1.60 × 10⁻¹⁹ J, F8). | 100,000 J · "That treats the charge as 1 C. An electron's charge is tiny." [`charge-ignored`] / 1.60 × 10⁻²⁴ J · "100 kV is 10⁵ V, not 10⁻⁵." [`kilo-slip`] / 6.25 × 10²³ J · "Multiply, don't divide." [`divided`] |
| `pt-write` | electric-field | Apply | written | Tomas asks: "Why does the frame have to be grounded? What would happen to the powder if it weren't?" Answer with charges and field lines. | (written; saved) | 1. What sign does powder landing on an ungrounded frame bring? 2. What happens to like charges? 3. Where do the field lines go? | A good answer says that grounding lets the frame's charge shift so it attracts the powder; an ungrounded frame would build up the powder's own charge and start repelling new powder, and the field lines would no longer end on it. | — |
| `kc-pt-1` | coulombs-law | Apply | quantity | Grains of 5.0 pC and 2.0 pC, 2.0 mm apart. Force, in nN? | 22.5 nN | 1. kq₁q₂/r². 2. r² = 4.0 × 10⁻⁶ m². 3. — | 22.5 nN. | 0.0450 nN → `forgot-square` |
| `kc-pt-2` | charge | Explore | choice | A negative grain and a positive grain are near each other. They… | pull together | 1. Same or opposite? 2. — 3. — | Unlike charges attract (F1). | push apart · [`like-attract`] / feel nothing · [`no-force`] / spin round each other · "Charges push or pull along the line between them." [`no-force`] |
| `kc-pt-3` | electric-field | Apply | quantity | A 3.0 pC grain feels 9.0 × 10⁻⁷ N. The field there, E = F/q, in kN/C? | 300 kN/C | 1. E = F ÷ q. 2. — 3. — | 3.0 × 10⁵ N/C = 300 kN/C. | (F × q) → `multiplied` |
| `kc-pt-4` | potential-difference | Explore | quantity | 4.0 C passes through one 3.6 V cell. Energy, in J? | 14.4 J | 1. qΔV. 2. — 3. — | 14.4 J. | 0.9 J → `divided` |

### Lesson 2: The Harness

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `hn-current-def` | current | Explore | choice | One ampere means… | one coulomb of charge passing each second | 1. I = Q ÷ t. 2. Units: C ÷ s. 3. F9. | "An ampere is one coulomb per second" (F9). | one joule per coulomb · "That's a volt." [`volt-for-amp`] / one coulomb stored · "Current is a flow per second." [`volt-for-amp`] / one ohm per volt · "Check Ohm's law: A = V ÷ Ω." [`ohmic-mixup`] |
| `hn-current` | current | Explore | quantity | On the test rig, 90 C passes through the cable in 6.0 s. Current? | 15 A | 1. I = Q ÷ t. 2. Charge ÷ time. 3. 90 ÷ 6.0. | 15 A. | 540 A → `multiplied` → "Divide charge by time." · 0.0667 A → `inverted-ratio` → "Charge on top." |
| `hn-ah-c` | current | Apply | quantity (only C, kC) | The pack holds 21 Ah. How many coulombs is that? | 75,600 C | 1. An amp-hour is 1 A for 1 hour. 2. 1 hour = 3,600 s. 3. 21 × 3,600. | 21 × 3,600 = 75,600 C. | 1,260 C → `minutes-not-hours` → "An hour is 3,600 s, not 60." · 21 C → `same-value` → "Ah isn't C: multiply by 3,600." |
| `hn-time` | current | Apply | quantity | At a steady 10.5 A, how long would 75,600 C take to flow, in hours? | 2.00 h | 1. t = Q ÷ I. 2. In seconds first. 3. Then ÷ 3,600. | 7,200 s = 2.00 h (120 min also accepted). | 220 h → `multiplied` · (I ÷ Q) → `inverted-ratio` |
| `hn-ohm-i` | ohms-law | Explore | quantity | Dele puts the pack's 36 V across an 18 Ω test load. Current? | 2.0 A | 1. V = IR. 2. I = V ÷ R. 3. 36 ÷ 18. | 2.0 A. | 648 A → `multiplied` · 0.50 A → `inverted-ratio` → "V on top: I = V ÷ R." |
| `hn-ohm-r` | ohms-law | Apply | quantity | A test heater draws 1.5 A from 12 V. Its resistance? | 8.0 Ω | 1. R = V ÷ I. 2. — 3. 12 ÷ 1.5. | 8.0 Ω. | 18 Ω → `multiplied` · 0.125 Ω → `inverted-ratio` |
| `hn-ohmic` | ohms-law | Apply | choice | On the V–I tester, which graph shows an ohmic resistor (F12)? | a straight line through the origin | 1. Ohmic: V = IR with R fixed. 2. V ∝ I. 3. Through zero. | A fixed R gives V proportional to I: a straight line through the origin. | a curve that bends upward · "That's a part whose resistance changes." [`ohmic-mixup`] / a flat line · "That's the same V for every I." [`ohmic-mixup`] / a straight line that starts at 2 V · "At zero current an ohmic resistor has zero voltage." [`ohmic-mixup`] |
| `hn-res-thick` | resistance | Apply | quantity | The thick main cable: copper (1.72 × 10⁻⁸ Ω·m), 1.0 m, 2.5 mm². Its resistance, R = ρL/A, in mΩ? | 6.88 mΩ | 1. A in m²: 2.5 mm² = 2.5 × 10⁻⁶ m². 2. ρL ÷ A. 3. Then × 1000 for mΩ. | 1.72 × 10⁻⁸ × 1.0 ÷ 2.5 × 10⁻⁶ = 0.00688 Ω = 6.88 mΩ. | 6.88 × 10⁻⁶ mΩ → `mm2-not-m2` → "Convert mm² to m²: × 10⁻⁶." · (ρA ÷ L) → `inverted-ratio` |
| `hn-ohm-v` | ohms-law | Apply | quantity | At the 600 W peak the cable carries 16.7 A (model). Through the thick cable's 6.88 mΩ, the voltage drop in mV? | 115 mV | 1. V = IR. 2. R in ohms: 0.00688 Ω. 3. Then in mV. | 16.67 × 0.00688 = 0.115 V = 115 mV. | 114,700 mV → `milli-slip` → "6.88 mΩ is 0.00688 Ω." · (I ÷ R) → `divided` |
| `hn-res-thin` | resistance | Apply | quantity | The thin cable: the same copper and length, 0.5 mm². Resistance, in mΩ? | 34.4 mΩ | 1. Same ρ and L. 2. A is a fifth as big. 3. ρL ÷ (0.5 × 10⁻⁶). | 34.4 mΩ: five times the thick one. | 1.38 mΩ → `inverse-area` → "Less area, more resistance." · 6.88 mΩ → `same-value` |
| `hn-res-why` | resistance | Explore | choice | Which cable has the most resistance? | a long, thin one | 1. R = ρL ÷ A. 2. L on top, A below. 3. Long and thin. | Longer adds resistance; thinner adds resistance (F13). | a short, thick one · "That's the least." [`inverse-area`] / a long, thick one · "Thickness lowers it." [`inverse-area`] / they're all the same if they're copper · "Length and area count too." [`inverse-length`] |
| `hn-res-al` | resistance | Apply | quantity | An aluminum cable the same size (1.0 m, 2.5 mm²), ρ = 2.65 × 10⁻⁸ Ω·m. Resistance, in mΩ? | 10.6 mΩ | 1. Same formula. 2. New ρ. 3. 2.65 × 10⁻⁸ × 1.0 ÷ 2.5 × 10⁻⁶. | 10.6 mΩ. | 6.88 mΩ → `same-value` → "Aluminum's resistivity is higher." · 1.06 × 10⁻⁵ mΩ → `mm2-not-m2` |
| `hn-res-hot` | resistance | Explore | choice | After a long climb the copper cable is warm. Its resistance is… | a little higher | 1. What does heat do to metals' resistivity? 2. F13. 3. Rises. | Metals' resistivity rises with temperature (F13). | a little lower · "For metals it rises." [`hot-is-lower`] / the same · "Resistivity depends on temperature." [`hot-is-lower`] / zero · "Only superconductors reach zero, and they're very cold." [`hot-is-lower`] |
| `hn-res-long` | resistance | Explore | quantity | A longer T-36 frame needs 2.0 m of thick cable. Resistance, in mΩ? | 13.8 mΩ | 1. R ∝ L. 2. Twice the length. 3. 2 × 6.88. | 13.8 mΩ. | 3.44 mΩ → `inverse-length` → "Longer means more." · 27.5 mΩ → `squared-length` → "L isn't squared." |
| `hn-write` | resistance | Apply | written | Dele: "Why do we fit the thick cable and keep it short? Use your two resistances." | (written; saved) | 1. Compare 6.88 and 34.4 mΩ. 2. What does resistance do to the voltage at the motor? 3. And to heat (Lesson 4)? | A good answer says the thick cable has a fifth of the resistance, so less voltage is lost on the way to the motor and less energy turns to heat; shorter would lower it further. | — |
| `kc-hn-1` | current | Explore | quantity | 300 C in 25 s. Current? | 12 A | 1. Q ÷ t. 2. — 3. — | 12 A. | 7,500 A → `multiplied` |
| `kc-hn-2` | ohms-law | Explore | quantity | 2.5 A through 12 Ω. Voltage? | 30 V | 1. V = IR. 2. — 3. — | 30 V. | 4.8 V → `divided` |
| `kc-hn-3` | resistance | Apply | choice | The same copper cable with half the area has… | twice the resistance | 1. R ∝ 1/A. 2. — 3. — | Half the area, twice the resistance. | half the resistance · [`inverse-area`] / four times · "A isn't squared in R = ρL/A." [`squared-length`] / the same · [`same-value`] |
| `kc-hn-4` | ohms-law | Apply | quantity | 24 V drives 0.50 A through a part. Resistance? | 48 Ω | 1. V ÷ I. 2. — 3. — | 48 Ω. | 12 Ω → `multiplied` |

### Lesson 3: Pack Room

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `pk-real-wh` | battery-pack | Explore | quantity | One pack maker's data sheet: 36 V and 13.4 Ah (F11). Energy, Wh = V × Ah? | 482 Wh (480 accepted) | 1. Multiply volts by amp-hours. 2. — 3. 36 × 13.4. | 482 Wh, which the sheet rounds to 480 Wh (F11). | 0.372 Wh → `divided` · 49.4 Wh → `added` → "Multiply, don't add." |
| `pk-real-cell` | battery-pack | Apply | quantity | That pack is 10S4P (F11). How many amp-hours does each cell give? | 3.35 Ah | 1. Which number, S or P, splits the Ah? 2. Parallel strings share it. 3. 13.4 ÷ 4. | 3.35 Ah per cell (3,350 mAh accepted). | 53.6 Ah → `multiplied` · 1.34 Ah → `series-for-parallel` → "Series cells don't add Ah: divide by P." |
| `pk-v` | battery-pack | Explore | quantity | Ten model cells in series, each 3.6 V. The string's voltage? | 36 V | 1. In series, voltages add. 2. Ten of them. 3. 10 × 3.6. | 36 V. | 3.6 V → `parallel-for-series` → "In series the voltages add." · 180 V → `all-cells` → "Only the 10 in series add volts." |
| `pk-ah` | battery-pack | Explore | quantity | Five such strings in parallel, each cell 4.2 Ah. The pack's capacity? | 21 Ah | 1. In parallel, Ah adds. 2. Five strings. 3. 5 × 4.2. | 21 Ah. | 4.2 Ah → `series-for-parallel` · 210 Ah → `all-cells` |
| `pk-wh` | battery-pack | Apply | quantity | The T-36's pack: 36 V and 21 Ah. Energy? | 756 Wh | 1. Wh = V × Ah. 2. — 3. 36 × 21. | 756 Wh: beside real 750 Wh batteries (F17). | 75.6 Wh → `forgot-series` → "Use the pack's 36 V, not one cell's." · 151 Wh → `forgot-parallel` → "Use the pack's 21 Ah." |
| `pk-mass` | battery-pack | Explore | quantity | 50 model cells at 70 g each (F10). Mass of the cells, in kg? | 3.5 kg | 1. 50 × 70 g. 2. In kg. 3. ÷ 1000. | 3,500 g = 3.5 kg. | 0.70 kg → `forgot-parallel` → "All 50 cells count for mass." · 3,500 kg → `g-not-kg` |
| `pk-ser-req` | equivalent-resistance | Explore | quantity | Network board: 4.0 Ω and 8.0 Ω in series. Equivalent resistance? | 12 Ω | 1. Series: add. 2. — 3. 4.0 + 8.0. | 12 Ω. | 2.67 Ω → `parallel-for-series` → "That's the parallel rule." |
| `pk-ser-i` | series | Explore | quantity | Those two in series across 36 V. Current? | 3.0 A | 1. One path: I = V ÷ R_s. 2. R_s = 12 Ω. 3. 36 ÷ 12. | 3.0 A through both. | 13.5 A → `sum-currents` → "In series there's one current, not one per resistor." · 9.0 A → `one-resistor` → "Use the total resistance." |
| `pk-ser-v` | series | Apply | quantity | Across the 8.0 Ω, the voltage? | 24 V | 1. Same current through each: 3.0 A. 2. V = IR. 3. 3.0 × 8.0. | 24 V (and 12 V across the 4.0 Ω: 36 V in all). | 36 V → `full-voltage` → "In series the voltage is shared." · 12 V → `wrong-resistor` |
| `pk-par-req` | equivalent-resistance | Apply | quantity | 12 Ω and 6.0 Ω in parallel. Equivalent resistance? | 4.0 Ω | 1. 1/R_p = 1/12 + 1/6. 2. = 0.25 per ohm. 3. Flip it. | 4.0 Ω: below the smallest branch (F14). | 18 Ω → `series-for-parallel` · 0.25 Ω → `forgot-invert` → "That's 1/R_p. Flip it." |
| `pk-par-v` | parallel | Explore | choice | The two parallel branches on 36 V. The voltage across the 12 Ω branch is… | 36 V, the full supply | 1. Parallel branches connect to the same two points. 2. F14. 3. Full voltage. | Each parallel branch gets the full source voltage (F14). | 18 V, half · "Sharing is for series." [`full-voltage`] / 12 V · "That's its resistance, not its voltage." [`ohmic-mixup`] / 24 V · "Each branch gets all of it." [`full-voltage`] |
| `pk-par-i` | parallel | Apply | quantity | The current through the 12 Ω branch? | 3.0 A | 1. Full 36 V across it. 2. I = V ÷ R. 3. 36 ÷ 12. | 3.0 A (and 6.0 A through the 6.0 Ω branch). | 6.0 A → `wrong-branch` → "That's the 6.0 Ω branch." · 9.0 A → `total-for-branch` → "That's the total." |
| `pk-par-total` | parallel | Apply | quantity | The total current from the supply? | 9.0 A | 1. Branch currents add. 2. Find the 6.0 Ω branch's current too. 3. 3.0 + 6.0, or 36 ÷ 4.0. | 9.0 A. | 2.0 A → `series-for-parallel` · 6.0 A → `one-branch` |
| `pk-smaller` | equivalent-resistance | Explore | choice | Dele adds a third resistor in parallel. The equivalent resistance… | goes down | 1. More paths for the current. 2. F14. 3. Smaller than the smallest. | Every new parallel branch lowers R_p (F14). | goes up · "That's adding in series." [`series-for-parallel`] / stays the same · [`same-value`] / becomes the new resistor's value · [`one-branch`] |
| `pk-int-r` | battery-pack | Apply | quantity | Each cell has 0.020 Ω inside (model). The pack's internal resistance, 10S5P, in mΩ? | 40 mΩ | 1. In series, resistances add. 2. In parallel, they're reduced (F15). 3. 10 × 0.020 ÷ 5. | 0.040 Ω = 40 mΩ. | 1,000 mΩ → `all-series` → "Only 10 are in series; the 5 strings are in parallel." · 200 mΩ → `forgot-parallel` → "Five strings side by side lower it: ÷ 5." · 10 mΩ → `inverted-ratio` |
| `pk-sag` | battery-pack | Engineer | quantity | At the 16.7 A peak, the pack's 36 V emf and 0.040 Ω inside. Terminal voltage, V = emf − Ir? | 35.3 V | 1. Ir first. 2. 16.7 × 0.040 = 0.667 V. 3. Subtract. | 36 − 0.667 = 35.3 V. | 36.7 V → `added-sag` → "Inside resistance lowers the voltage." · 0.667 V → `sag-for-v` → "That's the drop. Subtract it from 36." |
| `pk-cell-i` | parallel | Apply | quantity | At the 16.7 A peak, how much flows through each of the 5 strings? | 3.33 A | 1. Identical parallel strings share equally. 2. Five of them. 3. 16.7 ÷ 5. | 3.33 A per string, and through each cell in it. | 1.67 A → `series-splits-current` → "Cells in series carry the same current: divide by the strings." · 0.333 A → `all-cells` |
| `pk-write` | battery-pack | Apply | written | Dele: "Why 10 in series and 5 in parallel? What does each number buy us?" | (written; saved) | 1. What did S set? 2. What did P set? 3. And the internal resistance? | A good answer: S = 10 sets the 36 V; P = 5 sets the 21 Ah, so 756 Wh; more strings also lower the internal resistance, so less sag and heat. | — |
| `kc-pk-1` | equivalent-resistance | Explore | quantity | 6.0 Ω and 9.0 Ω in series. Equivalent? | 15 Ω | 1. Add. 2. — 3. — | 15 Ω. | 3.6 Ω → `parallel-for-series` |
| `kc-pk-2` | equivalent-resistance | Apply | quantity | 10 Ω and 15 Ω in parallel. Equivalent? | 6.0 Ω | 1. 1/R_p = 1/10 + 1/15. 2. — 3. Flip. | 6.0 Ω. | 25 Ω → `series-for-parallel` |
| `kc-pk-3` | battery-pack | Explore | quantity | 14 model cells in series. Voltage? | 50.4 V | 1. Add. 2. — 3. — | 50.4 V. | 3.6 V → `parallel-for-series` |
| `kc-pk-4` | parallel | Apply | choice | A parallel branch is added across the same supply. The total current from the supply… | increases | 1. Each branch draws its own current. 2. They add. 3. — | One more branch, one more current to add. | decreases · [`series-for-parallel`] / stays the same · [`same-value`] / drops to zero in the old branches · "The old branches still have the full voltage." [`full-voltage`] |

### Lesson 4: Power Budget

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `pw-rated-i` | electric-power | Explore | quantity | The motor's rated 250 W (F27) from the 36 V pack. Current? | 6.94 A | 1. P = IV. 2. I = P ÷ V. 3. 250 ÷ 36. | 6.94 A. | 9,000 A → `multiplied` · 0.144 A → `inverted-ratio` |
| `pw-peak-i` | electric-power | Explore | quantity | The model 600 W peak from 36 V. Current? | 16.7 A | 1. Same method. 2. — 3. 600 ÷ 36. | 16.7 A. | 21,600 A → `multiplied` · 0.06 A → `inverted-ratio` |
| `pw-pack-heat` | electric-power | Apply | quantity | At the 16.7 A peak, the heat made inside the pack's 0.040 Ω, P = I²R? | 11.1 W | 1. Square the current. 2. 16.7² ≈ 278. 3. × 0.040. | 11.1 W. | 0.667 W → `forgot-square` → "Square the current." · 6,944 W → `divided` |
| `pw-cable-thick` | electric-power | Apply | quantity | At 16.7 A, the heat in the thick cable's 6.88 mΩ? | 1.91 W | 1. I²R with R in ohms. 2. 0.00688 Ω. 3. 278 × 0.00688. | 1.91 W. | 1,911 W → `milli-slip` → "6.88 mΩ is 0.00688 Ω." · 115 W → `forgot-square` |
| `pw-cable-thin` | electric-power | Apply | quantity | The same current in the thin cable's 34.4 mΩ? | 9.56 W | 1. Same method. 2. Five times the R. 3. — | 9.56 W: five times the heat, in a cable a fifth as thick. | 1.91 W → `same-value` · 0.382 W → `inverse-area` |
| `pw-where` | electric-power | Explore | choice | Where does the I²R power in the cable go? | it heats the cable | 1. What does F16 say about heating? 2. Energy isn't lost. 3. It warms the wire. | Power through a resistance becomes heat (F16). | it charges the battery · "It flows away from the pack." [`heat-vanishes`] / it disappears · "Energy doesn't vanish: it becomes heat." [`heat-vanishes`] / it turns the motor · "That's the motor's share, not the cable's." [`heat-vanishes`] |
| `pw-wh-j` | watt-hours | Apply | quantity (only J, kJ, MJ) | The pack's 756 Wh in joules, in MJ? | 2.72 MJ | 1. 1 Wh = 3,600 J. 2. 756 × 3,600. 3. ÷ 10⁶. | 2,721,600 J = 2.72 MJ. | 0.0454 MJ → `minutes-not-hours` · 0.21 MJ → `divided` |
| `pw-kwh` | watt-hours | Apply | quantity (only kWh) | Charging the pack from empty to full on each of 10 days. Energy in kWh (charger losses ignored)? | 7.56 kWh | 1. 10 × 756 Wh. 2. 1 kWh = 1,000 Wh. 3. ÷ 1000. | 7,560 Wh = 7.56 kWh. | 7,560 kWh → `kilo-slip` · 0.756 kWh → `one-day` → "That's one day." |
| `pw-ah` | watt-hours | Apply | quantity | A model 36 V battery holds 500 Wh. Its capacity, in Ah? | 13.9 Ah | 1. Wh = V × Ah. 2. Ah = Wh ÷ V. 3. 500 ÷ 36. | 13.9 Ah. | 18,000 Ah → `multiplied` · 0.072 Ah → `inverted-ratio` |
| `pw-range` | range | Apply | quantity | At a model use of 20 Wh/km, how far could 756 Wh go? | 37.8 km | 1. Distance = energy ÷ energy per km. 2. — 3. 756 ÷ 20. | 37.8 km, one model estimate. | 15,120 km → `multiplied` · 0.0265 km → `inverted-ratio` |
| `pw-range-why` | range | Explore | choice | Why is 37.8 km only an estimate? | Real energy use per km changes with the ground, the rider and the assist level; 20 Wh/km is a model value. | 1. Where did 20 Wh/km come from? 2. Is every ride the same? 3. — | The answer is only as good as its use rate (disclaimer 5). | Because the pack loses charge sitting still · "Maybe, but that's not why this estimate is rough." [`range-is-fixed`] / Because 756 Wh is a guess · "756 Wh is the model pack's energy." [`range-is-fixed`] / It isn't: every T-36 goes exactly 37.8 km · "The use rate changes from ride to ride." [`range-is-fixed`] |
| `pw-runtime` | range | Apply | quantity | If the motor drew a steady 250 W (model), how long would 756 Wh last, in hours? | 3.02 h | 1. Time = energy ÷ power. 2. — 3. 756 ÷ 250. | 3.02 h. | 189,000 h → `multiplied` · 1.26 h → `peak-for-rated` → "Use 250 W, not the peak." |
| `pw-climb-mech` | motor-climb | Apply | quantity | 100 kg of rider and bike climb at 3.0 m/s up a 15% grade. Power to lift them, P = m·g·v·sin θ (θ = tan⁻¹ 0.15)? | 436 W | 1. θ = tan⁻¹ 0.15 ≈ 8.53°. 2. sin θ ≈ 0.148. 3. 100 × 9.8 × 3.0 × 0.148. | 436 W. | 441 W → `tan-for-sin` → "15% is tan θ; you need sin θ." · 2,940 W → `forgot-grade` → "Only the climbing part counts: × sin θ." |
| `pw-rider` | motor-climb | Explore | quantity | The motor gives 250 W of that. The rider's share? | 186 W | 1. Total − motor. 2. — 3. 436 − 250. | 186 W. | 436 W → `same-value` · 686 W → `added` |
| `pw-motor-elec` | motor-climb | Apply | quantity | The motor is 80% efficient (model). Electrical power for its 250 W? | 312.5 W | 1. Out = efficiency × in. 2. In = out ÷ efficiency. 3. 250 ÷ 0.80. | 312.5 W. | 200 W → `efficiency-backwards` → "The input is bigger than the output." · 250 W → `same-value` |
| `pw-motor-i` | motor-climb | Engineer | quantity | That 312.5 W from the 36 V pack. Current? | 8.68 A | 1. I = P ÷ V. 2. Use the electrical power. 3. 312.5 ÷ 36. | 8.68 A. | 6.94 A → `forgot-efficiency` → "Use the 312.5 W the pack gives, not the 250 W the motor delivers." · 11,250 A → `multiplied` |
| `pw-charge-750` | watt-hours | Explore | quantity | One maker's 750 Wh battery takes about 6 hours on its 4 A charger (F17). Average charging power? | 125 W | 1. Power = energy ÷ time. 2. — 3. 750 ÷ 6. | 125 W on average (charger losses ignored). | 4,500 W → `multiplied` · 0.008 W → `inverted-ratio` |
| `pw-charge-500` | watt-hours | Apply | quantity | A trail-centre station filled a 500 Wh battery in 3 hours (F19). Average power? | 167 W | 1. — 2. — 3. 500 ÷ 3. | 167 W. | 1,500 W → `multiplied` · 83.3 W → `wrong-time` |
| `pw-charge-fast` | watt-hours | Apply | quantity | The same station gave it 50% in the first hour (F19). Average power in that hour? | 250 W | 1. 50% of 500 Wh. 2. In 1 hour. 3. 250 ÷ 1. | 250 W: faster than the 3-hour average. | 167 W → `average-for-first` → "That's the whole 3 hours." · 500 W → `whole-battery` → "Only half went in." |
| `pw-write` | motor-climb | Apply | written | Dele: "The climb needs 436 W but the motor gives 250 W, and the pack gives 312.5 W. Explain all three numbers." | (written; saved) | 1. Who supplies the rest? 2. Why does the pack give more than 250? 3. Where does the difference go? | A good answer: the rider makes up 186 W; the pack gives 312.5 W because the motor is 80% efficient (model), and the other 62.5 W becomes heat. | — |
| `kc-pw-1` | electric-power | Explore | quantity | 2.0 A through 6.0 Ω. Power, I²R? | 24 W | 1. Square I. 2. — 3. — | 24 W. | 12 W → `forgot-square` |
| `kc-pw-2` | watt-hours | Explore | quantity | 2.5 Wh in kJ? | 9.0 kJ | 1. × 3,600. 2. — 3. — | 9,000 J = 9.0 kJ. | 0.15 kJ → `minutes-not-hours` |
| `kc-pw-3` | range | Explore | quantity | 600 Wh at 15 Wh/km (model). Range? | 40 km | 1. Wh ÷ Wh/km. 2. — 3. — | 40 km. | 9,000 km → `multiplied` |
| `kc-pw-4` | motor-climb | Apply | quantity | A motor gives 180 W at 75% efficiency. Electrical input? | 240 W | 1. ÷ efficiency. 2. — 3. — | 240 W. | 135 W → `efficiency-backwards` |

### Lesson 5: Motor Bench

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `mt-rhr` | magnetic-field | Explore | choice | Seen end-on, the magnetic field round the straight main cable forms… | circles round the cable | 1. Right thumb along the current. 2. Fingers curl… 3. …round it (F22). | Circles centred on the wire (RHR-2, F22). | straight lines pointing away from the cable · "That's the electric field of a charge." [`field-lines-radial`] / straight lines along the cable · "The field curls round it." [`field-lines-radial`] / nothing, copper isn't magnetic · "The current makes the field, not the metal." [`magnet-for-charge`] |
| `mt-cable-b` | magnetic-field | Apply | quantity | The cable carries 16.7 A at peak. The field 1.0 cm away, B = μ₀I/2πr (μ₀ = 4π × 10⁻⁷ T·m/A), in μT? | 333 μT | 1. r in m: 0.010 m. 2. μ₀ ÷ 2π = 2 × 10⁻⁷. 3. 2 × 10⁻⁷ × 16.7 ÷ 0.010, then in μT. | 3.33 × 10⁻⁴ T = 333 μT. | 2,094 μT → `forgot-2pi` · 3.33 μT → `cm-not-m` → "1.0 cm is 0.010 m." |
| `mt-cable-2cm` | magnetic-field | Apply | quantity | And 2.0 cm away? | 167 μT | 1. B ∝ 1/r. 2. Twice as far. 3. Half. | 167 μT. | 83.3 μT → `inverse-square` → "A wire's field goes as 1/r, not 1/r²." · 333 μT → `same-value` |
| `mt-sensor-hz` | magnetic-field | Apply | quantity | A spoke magnet passes the sensor once per wheel turn. The wheel's circumference is 2.326 m (F26). At 25 km/h, the EU cut-off speed (F27), how many pulses per second? | 2.99 Hz | 1. 25 km/h in m/s: ÷ 3.6. 2. Turns per second = speed ÷ circumference. 3. 6.94 ÷ 2.326. | 2.99 pulses per second. | 10.7 Hz → `kmh-not-ms` → "Change km/h to m/s first." · 16.2 Hz → `multiplied` |
| `mt-sensor-t` | magnetic-field | Apply | quantity | At that speed, the time between pulses, in ms? | 335 ms | 1. Time = 1 ÷ rate. 2. — 3. 1 ÷ 2.99 s, in ms. | 0.335 s = 335 ms. | 2.99 ms → `same-value` · 93.0 ms → `kmh-not-ms` |
| `mt-honest` | magnetic-field | Explore | choice | One maker's system goes into a limp-home mode with reduced output when it detects that the speed signal has been manipulated (F25). Why does the signal matter so much? | The motor must cut out before 25 km/h (F27), and the pulses are how it knows the speed; a false signal could let it assist past the legal limit. | 1. What does the law say about 25 km/h? 2. How does the motor know the speed? 3. Put them together. | Assistance is tied to the true speed, so the signal must be honest (F25, F27). | To save the battery · "Reduced output does save energy, but the reason is the legal cut-off." [`not-the-reason`] / Because the magnet wears out · "This is about a manipulated signal, not wear." [`not-the-reason`] / So the rider pedals harder for exercise · "It's about the speed limit for the motor." [`not-the-reason`] |
| `mt-force` | motor-principle | Apply | quantity | One side of the model coil: 5.0 cm of wire in a 0.80 T field, carrying 15 A, at 90°. Force, F = IlB, in mN? | 600 mN | 1. l in m: 0.050 m. 2. I × l × B. 3. Then in mN. | 15 × 0.050 × 0.80 = 0.60 N = 600 mN. | 937.5 mN → `divided` · 60,000 mN → `cm-not-m` |
| `mt-force-angle` | motor-principle | Apply | quantity | The same wire at 30° to the field. Force, in mN? | 300 mN | 1. F = IlB sin θ. 2. sin 30° = 0.5. 3. 600 × 0.5. | 300 mN. | 520 mN → `cos-for-sin` → "It's sin θ." · 600 mN → `same-value` |
| `mt-torque` | motor-principle | Engineer | quantity | The model coil: 50 turns, 20 cm², 0.80 T, 15 A, at its best angle. Torque, τ = NIAB? | 1.20 N·m | 1. A in m²: 20 cm² = 2.0 × 10⁻³ m². 2. N × I × A × B. 3. 50 × 15 × 0.0020 × 0.80. | 1.20 N·m. | 12,000 N·m → `cm2-not-m2` → "1 cm² = 10⁻⁴ m²." · 0.024 N·m → `forgot-turns` → "× N for 50 turns." |
| `mt-switch` | motor-principle | Apply | choice | On the motor bench with switching off, the coil swings and stops. Why must a motor switch its current (F21)? | so the torque keeps pushing the same way as the coil turns past each half turn | 1. What happens to the torque past the halfway point? 2. It would reverse. 3. Flip the current to flip it back. | Reversing the current keeps the torque in one direction (F21). | to save energy · "Without switching it doesn't turn at all." [`no-switching`] / to make the magnets stronger · "The magnets stay the same." [`no-switching`] / it doesn't need to; it turns anyway · "Try the bench: it stops." [`no-switching`] |
| `mt-brushless` | motor-principle | Explore | choice | In the e-MTB's brushless mid-drive, what switches the electromagnets' polarity (F23)? | transistors | 1. F23 names it. 2. Not brushes. 3. Electronic switches. | "Transistors manipulate the polarity of these electromagnets" (F23). | carbon brushes · "That's a brushed motor; this one is brushless." [`brushed-for-brushless`] / the rider's pedalling · "The pedals turn the cranks, not the switching." [`brushed-for-brushless`] / the permanent magnets flip on their own · "Permanent magnets keep their poles." [`brushed-for-brushless`] |
| `mt-faraday` | induction | Apply | quantity | A magnet pushed into a 100-turn test coil changes the flux through it by 4.0 × 10⁻⁵ Wb in 0.010 s. The emf, in mV? | 400 mV | 1. emf = N ΔΦ ÷ Δt (its size). 2. ΔΦ ÷ Δt = 4.0 × 10⁻³ V. 3. × 100, then in mV. | 0.40 V = 400 mV. | 4.0 mV → `forgot-turns` → "Every turn adds: × N." · 0.04 mV → `multiplied` → "Divide by the time." |
| `mt-faraday-slow` | induction | Explore | choice | The same magnet pushed in twice as slowly. The emf is… | half as big | 1. Δt is doubled. 2. Δt is below the line. 3. Half. | The same ΔΦ over twice the time: half the emf. | twice as big · [`inverted-ratio`] / the same · "The rate of change matters." [`same-value`] / zero · "It still changes, just slower." [`still-magnet`] |
| `mt-lenz` | induction | Apply | choice | As the magnet's north pole is pushed into the coil, the coil's induced current makes a field that… | pushes back against the incoming north pole | 1. Lenz's law (F30). 2. It opposes the change. 3. The change is "more north coming in". | Induction opposes the change in flux (F30). | pulls the magnet in faster · "That would make energy from nothing." [`lenz-reversed`] / has no direction · "It always opposes the change." [`lenz-reversed`] / only appears once the magnet stops · "A still magnet makes no emf." [`still-magnet`] |
| `mt-backemf` | induction | Engineer | quantity | Model motor: a 36 V supply, 32 V of back emf at running speed, a 0.50 Ω winding. Current, I = (V − emf_back) ÷ R? | 8.0 A | 1. The back emf opposes the supply. 2. 36 − 32 = 4 V. 3. ÷ 0.50. | 8.0 A. | 72 A → `forgot-back-emf` → "That's at a standstill, with no back emf." · 136 A → `added-emf` → "Back emf opposes: subtract." |
| `mt-start` | induction | Apply | choice | Why does a motor draw the most current just as it starts (F32)? | it isn't turning yet, so there's no back emf to oppose the supply | 1. Back emf grows with… 2. …speed (F32). 3. At rest? | At rest the back emf is zero (F32). | the magnets are cold · "Temperature isn't the reason." [`forgot-back-emf`] / the battery pushes harder at first · "The supply is the same; the opposition is missing." [`forgot-back-emf`] / it doesn't: current is always the same · "F32: it draws more at first." [`same-value`] |
| `mt-gen-peak` | generators | Apply | quantity | A model generator coil: 200 turns, 2.0 × 10⁻³ m², 0.25 T, turning at 40 rad/s. Peak emf, emf₀ = NABω? | 4.00 V | 1. Multiply all four. 2. 200 × 0.0020 × 0.25 = 0.10. 3. × 40. | 4.00 V. | 0.10 V → `forgot-omega` → "Include ω." · 0.637 V → `f-for-omega` → "Use ω in rad/s, not turns per second." |
| `mt-gen-double` | generators | Explore | choice | The same coil turned twice as fast. Its peak emf… | doubles | 1. emf₀ = NABω. 2. ω doubled. 3. — | Proportional to ω (F31). | quadruples · "ω isn't squared." [`squared-charge`] / stays the same · [`same-value`] / halves · [`inverted-ratio`] |
| `mt-dynamo-i` | generators | Explore | quantity | A hub dynamo is rated 6 V, 3 W (F34). The current it gives at its rating, in mA? | 500 mA | 1. I = P ÷ V. 2. 3 ÷ 6 A. 3. In mA. | 0.5 A = 500 mA. | 18,000 mA → `multiplied` · 2,000 mA → `inverted-ratio` |
| `mt-dynamo-r` | generators | Apply | quantity | Model the lamp as a fixed resistor. Its resistance, R = V²/P? | 12 Ω | 1. P = V² ÷ R. 2. R = V² ÷ P. 3. 36 ÷ 3. | 12 Ω. | 2.0 Ω → `forgot-square` · 0.0833 Ω → `inverted-ratio` |
| `mt-regen-wh` | generators | Apply | quantity (only Wh, kWh) | The claim check. 100 kg drops 300 m on a descent. The most energy it could ever give back, m·g·h, with no losses at all, in Wh? | 81.7 Wh | 1. m·g·h in J. 2. 100 × 9.8 × 300. 3. ÷ 3,600. | 294,000 J = 81.7 Wh. | 294,000 Wh → `joules-for-wh` → "That's joules. ÷ 3,600 for Wh." · 8.33 Wh → `forgot-g` |
| `mt-regen-pct` | generators | Apply | number (%) | That 81.7 Wh as a percentage of the 756 Wh pack? | 10.8 | 1. Share = part ÷ whole. 2. 81.7 ÷ 756. 3. × 100. | 10.8%: and that's before any loss. | 0.108 → `forgot-100` · 9.26 → `ratio-upside-down` |
| `mt-regen-claim` | generators | Apply | choice | A magazine says "Mid-drive motors aren't dynamos" and puts a hub motor's recharging potential "in single digit percentages" (F24). What do your numbers say? | Even with no losses, a 300 m descent could give back only about 11% of the pack; brakes, air, rolling and the motor's and battery's losses take much of that, so single digits is believable. | 1. What's the most it could be? 2. What takes energy on the way down? 3. Compare with F24. | The ceiling is 10.8%; real recovery is far less, which fits F24. | The descent could refill the pack · "The ceiling is under 11%." [`free-energy`] / The descent gives back exactly 10.8% · "That's the most, with every loss ignored." [`free-energy`] / A mid-drive recharges fully if you pedal backwards · "Nothing in the sources says so." [`free-energy`] |
| `mt-write` | generators | Apply | written | A friend says: "My e-bike recharges itself on the way down, so the battery never runs out." Reply with your numbers. | (written; saved) | 1. Your ceiling. 2. The losses. 3. F24. | A good answer gives the 81.7 Wh ceiling (10.8% of 756 Wh), says real recovery is far smaller, and that F24 says mid-drives aren't dynamos. | — |
| `kc-mt-1` | magnetic-field | Apply | quantity | 20 A in a straight wire. The field 5.0 cm away, in μT? | 80 μT | 1. μ₀I ÷ 2πr. 2. r = 0.050 m. 3. — | 80 μT. | 503 μT → `forgot-2pi` |
| `kc-mt-2` | motor-principle | Apply | quantity | 8.0 A in 0.10 m of wire across a 0.50 T field, at 90°. Force, in mN? | 400 mN | 1. IlB. 2. — 3. — | 0.40 N = 400 mN. | 1,600 mN → `divided` |
| `kc-mt-3` | induction | Explore | choice | A magnet held still inside a coil. The emf is… | zero | 1. Is the flux changing? 2. — 3. — | No change in flux, no emf (F30). | its biggest · [`still-magnet`] / steady and positive · [`still-magnet`] / growing · [`still-magnet`] |
| `kc-mt-4` | generators | Explore | choice | Turn an electric motor's shaft with an outside force, and it becomes… | a generator | 1. F31. 2. — 3. — | "a motor becomes a generator when its shaft rotates" (F31). | a magnet · [`brushed-for-brushless`] / a resistor · [`free-energy`] / nothing: it only works one way · "Motors and generators are the same machine run both ways." [`free-energy`] |

### Lesson 6: Radio Check

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `rd-order` | spectrum | Explore | choice | Order these from lowest to highest frequency: the headlight's visible light, Bluetooth, X-rays. | Bluetooth, visible light, X-rays | 1. F37's order. 2. Radio and microwaves are lowest. 3. X-rays near the top. | Microwaves, then visible light, then X-rays (F37). | visible light, Bluetooth, X-rays · "Bluetooth's microwaves are far below light." [`spectrum-order`] / X-rays, visible light, Bluetooth · "That's highest to lowest." [`spectrum-order`] / they're all the same frequency · "Same speed, different frequencies." [`speed-depends-on-f`] |
| `rd-band` | spectrum | Explore | choice | Bluetooth's band, 2.402–2.480 GHz (F35), is in which part of the spectrum? | microwaves (next to microwave ovens' 2.45 GHz, F37) | 1. Compare with F37's examples. 2. Ovens use 2.45 GHz. 3. — | Microwaves. | visible light · "Visible light is hundreds of THz." [`spectrum-order`] / X-rays · [`spectrum-order`] / sound · "Bluetooth is electromagnetic, not sound." [`spectrum-order`] |
| `rd-ble-lambda` | em-wave-speed | Apply | quantity | The model Bluetooth frequency is 2.44 GHz. Wavelength, λ = c ÷ f, in cm? | 12.3 cm | 1. f in Hz: 2.44 × 10⁹. 2. 3.00 × 10⁸ ÷ 2.44 × 10⁹ m. 3. In cm. | 0.123 m = 12.3 cm. | 1.23 × 10¹⁰ cm → `ghz-not-hz` → "2.44 GHz = 2.44 × 10⁹ Hz." · 813 cm → `inverted-ratio` |
| `rd-gps-lambda` | em-wave-speed | Apply | quantity | GPS L1 at 1575.42 MHz (F36). Wavelength, in cm? | 19.0 cm | 1. MHz → Hz. 2. c ÷ f. 3. In cm. | 0.190 m = 19.0 cm. | 1.90 × 10⁷ cm → `mhz-not-hz` · 525 cm → `inverted-ratio` |
| `rd-led-f` | em-wave-speed | Apply | quantity | The model headlight LED is blue, 450 nm. Its frequency, in THz? | 667 THz | 1. λ in m: 450 × 10⁻⁹. 2. f = c ÷ λ. 3. In THz (10¹²). | 6.67 × 10¹⁴ Hz = 667 THz (6.67e14 Hz accepted). | 6.67 × 10⁻⁷ THz → `nm-not-m` → "450 nm = 4.50 × 10⁻⁷ m." · (λ ÷ c) → `inverted-ratio` |
| `rd-same-speed` | em-wave-speed | Explore | choice | The headlight's light and the phone's Bluetooth signal set off together over the same distance. Which arrives first? | they arrive together: both travel at c | 1. Both are electromagnetic waves. 2. F37: one speed, c. 3. — | Every electromagnetic wave travels at c (F37). | the light, because it has a higher frequency · "Frequency doesn't change the speed." [`speed-depends-on-f`] / the radio signal, because it's longer · [`speed-depends-on-f`] / the light, because radio needs air · "Both are electromagnetic; neither needs air." [`speed-depends-on-f`] |
| `rd-photon` | wave-particle | Apply | quantity | One photon of the 450 nm LED, at 667 THz. Its energy, E = hf (h = 4.14 × 10⁻¹⁵ eV·s), in eV? | 2.76 eV | 1. f in Hz: 6.67 × 10¹⁴. 2. h × f. 3. — | 2.76 eV. | 2.76 × 10⁻¹² eV → `thz-not-hz` → "Use f in Hz." · (h ÷ f) → `divided` |
| `rd-in-range` | wave-particle | Explore | choice | Visible photons carry 1.63 to 3.26 eV (F38). Where does the LED's 2.76 eV sit? | inside the range, toward the high-energy (blue) end | 1. Compare 2.76 with both ends. 2. — 3. — | Inside, nearer the blue end. | below the visible range · [`red-more-energy`] / above it, in the ultraviolet · "3.26 eV is the top; 2.76 is under it." [`red-more-energy`] / exactly in the middle · "The middle is about 2.45 eV." [`red-more-energy`] |
| `rd-red-blue` | wave-particle | Apply | choice | Which photon carries more energy: red light at 700 nm or blue at 450 nm? | blue | 1. E = hf. 2. Shorter λ → higher f. 3. — | Blue: higher frequency, more energy per photon. | red · "Longer wavelength means lower frequency, less energy." [`red-more-energy`] / the same · [`same-value`] / it depends on how bright · "Brightness is how many photons, not each one's energy." [`model-mixup`] |
| `rd-which-model` | wave-particle | Apply | choice | Which statement is right? | The wave model is the useful one for the bike's radios (wavelengths of centimetres); the photon model matters for the LED's light. | 1. What did c = fλ describe? 2. What did E = hf describe? 3. How big is a radio photon's energy? | Both are models of the same thing; each is more useful in some situations (HS-PS4-3). | Light is only a wave, never a particle · "E = hf treats it as photons (F38)." [`model-mixup`] / Radio is a particle and light is a wave · "Both are both; usefulness differs." [`model-mixup`] / Photons only exist for X-rays · "Every EM wave comes as photons; radio's are just tiny." [`model-mixup`] |
| `rd-ble-photon` | wave-particle | Engineer | quantity | One Bluetooth photon at 2.44 GHz. Its energy, in μeV? | 10.1 μeV | 1. E = hf with f in Hz. 2. 4.14 × 10⁻¹⁵ × 2.44 × 10⁹ eV. 3. × 10⁶ for μeV. | 1.01 × 10⁻⁵ eV = 10.1 μeV: about 270,000 times less than a blue photon. | 1.01 × 10⁻⁸ μeV → `ghz-not-hz` · 0.0101 μeV → `micro-slip` |
| `rd-channels` | em-devices | Apply | number (channels) | Bluetooth LE's channels run from 2.402 GHz to 2.480 GHz, 2 MHz apart (F35). How many channels, counting both ends? | 40 | 1. Span ÷ spacing = gaps. 2. 78 MHz ÷ 2 MHz. 3. Channels = gaps + 1. | 39 gaps, 40 channels (F35). | 39 → `fencepost` → "Count both ends: gaps + 1." |
| `rd-hop` | em-devices | Explore | choice | Bluetooth LE uses frequency hopping (F35). That means the link… | keeps switching between channels over time | 1. Many channels. 2. "Hopping". 3. — | It moves between its channels (F35). | sends on all 40 at once · [`energy-for-information`] / gets faster as it hops · [`speed-depends-on-f`] / turns into visible light · [`spectrum-order`] |
| `rd-gps-device` | em-devices | Explore | choice | What does the T-36's GPS receive? | radio signals sent by satellites at 1575.42 MHz (F36) | 1. F36. 2. — 3. — | Satellite radio signals (F36). | light from the satellites · "GPS is radio, not light." [`spectrum-order`] / signals sent by the phone · "That's Bluetooth." [`energy-for-information`] / magnetic pulses from the wheel · "That's the speed sensor." [`energy-for-information`] |
| `rd-energy-device` | em-devices | Apply | choice | Which of the T-36's three uses electromagnetic waves mainly to carry energy rather than information? | the headlight | 1. Which one is there to light the trail? 2. — 3. — | The headlight sends energy as light; the radios carry data. | the phone link · [`energy-for-information`] / GPS · [`energy-for-information`] / none of them · [`energy-for-information`] |
| `rd-write` | em-devices | Apply | written | Dele: "Explain to a customer how the T-36 talks to their phone, finds itself on a map and lights the trail: one kind of wave, three jobs." | (written; saved) | 1. Three frequencies. 2. Same speed. 3. Information or energy? | A good answer names the three bands and frequencies, says all travel at c, and says the radios carry information while the light carries energy. | — |
| `kc-rd-1` | em-wave-speed | Apply | quantity | A 900 MHz radio signal. Wavelength, in cm? | 33.3 cm | 1. c ÷ f. 2. — 3. — | 33.3 cm. | 3.33 × 10⁷ cm → `mhz-not-hz` |
| `kc-rd-2` | spectrum | Explore | choice | Which has the longest wavelength? | radio | 1. Lowest frequency… 2. — 3. — | Radio (F37). | visible light · [`spectrum-order`] / X-rays · [`spectrum-order`] / ultraviolet · [`spectrum-order`] |
| `kc-rd-3` | wave-particle | Apply | quantity | A 500 nm photon. Energy, in eV? | 2.48 eV | 1. f = c ÷ λ. 2. E = hf. 3. — | f = 6.0 × 10¹⁴ Hz; 2.48 eV. | 2.48 × 10⁻¹² eV → `thz-not-hz` |
| `kc-rd-4` | em-devices | Explore | choice | Which of these uses an electromagnetic wave to carry information? | the phone link | 1. — 2. — 3. — | Bluetooth carries data (F35). | the headlight · [`energy-for-information`] / the brake rotor · "That's not electromagnetic." [`energy-for-information`] / the frame's paint · [`energy-for-information`] |

### Independent practice sheets

| Sheet | Lesson | Skill | Space | Count | Answer | Traps |
|---|---|---|---|---|---|---|
| `p-pt-force` | 1 | coulombs-law | q₁ 1, 2, 3 pC × q₂ 1, 2, 4 pC × r 0.5–2.0 mm (0.5) | 36 | kq₁q₂/r² (nN) | ÷ r → `forgot-square` · r left in mm → `mm-not-m` |
| `p-hn-ohm` | 2 | ohms-law | V 12, 24, 36, 48 × R 2, 3, 4, 6, 8, 12 Ω | 24 | V ÷ R (A) | V × R → `multiplied` · R ÷ V → `inverted-ratio` (dropped where V = R) |
| `p-pk-pack` | 3 | battery-pack | S 7, 10, 13, 14 × P 2–6 (model cell) | 20 | 3.6S × 4.2P (Wh) | no P → `forgot-parallel` · no S → `forgot-series` · 3.6 × 4.2 × (S + P) → `added-sp` |
| `p-pw-current` | 4 | electric-power | P 150, 250, 350, 500, 600, 750 W × V 24, 36, 48 | 18 | P ÷ V (A) | P × V → `multiplied` · V ÷ P → `inverted-ratio` |
| `p-mt-wire` | 5 | magnetic-field | I 5, 10, 15, 20 A × r 0.5, 1, 2, 4 cm | 16 | μ₀I/2πr (μT) | no 2π → `forgot-2pi` · r in cm → `cm-not-m` |
| `p-rd-lambda` | 6 | em-wave-speed | f 0.5, 0.9, 1.2, 1.5, 1.8, 2.0, 2.4, 2.5, 3.0, 5.0, 5.8 GHz | 11 | c ÷ f (cm) | f in GHz → `ghz-not-hz` · f ÷ c → `inverted-ratio` |

### Engineer benches (optional)

The rules above apply. These never count toward a badge, the final or **Line Certified**.

| ID | Lesson | Skill | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps |
|---|---|---|---|---|---|---|---|---|
| `e-pt-net` | 1 | coulombs-law | quantity | Grain A (+2.0 pC) at 0 mm and grain B (+2.0 pC) at 2.0 mm. A test grain (+1.0 pC) at 0.5 mm. Net force on it, in nN? | 63.9 nN, away from A | 1. Find each force separately. 2. From A: r = 0.5 mm; from B: r = 1.5 mm. 3. They point opposite ways: subtract. | 71.9 − 7.99 = 63.9 nN, toward B. | 79.9 nN → `added-opposing` → "The two pushes point opposite ways." · 71.9 nN → `one-neighbour` → "B pushes too." |
| `e-pt-zero` | 1 | electric-field | quantity | +1.0 pC and +4.0 pC grains 3.0 mm apart. How far from the 1.0 pC grain is the field zero, in mm? | 1.00 mm | 1. Set kQ₁/x² = kQ₂/(3 − x)². 2. (3 − x)/x = √4 = 2. 3. Solve. | x = 1.00 mm. | 0.600 mm → `forgot-root` → "Take the square root of the charge ratio." · 2.00 mm → `wrong-side` → "Measure from the smaller charge." |
| `e-pt-gun-electrons` | 1 | charge | number (× 10¹⁴ per second) | The gun's rating is 100 µA (F4). How many electrons leave each second? | 6.25 | 1. 1 A = 1 C/s (F9). 2. 1.00 × 10⁻⁴ C each second. 3. ÷ 1.60 × 10⁻¹⁹. | 6.25 × 10¹⁴ electrons per second. | (100 kV used) → `volt-for-amp` → "Use the current, 100 µA." |
| `e-hn-al-area` | 2 | resistance | quantity | What area of aluminum cable, 1.0 m long, has the same resistance as the 2.5 mm² copper one, in mm²? | 3.85 mm² | 1. Same R means ρ/A equal. 2. A_Al = A_Cu × ρ_Al ÷ ρ_Cu. 3. 2.5 × 2.65 ÷ 1.72. | 3.85 mm². | 1.62 mm² → `inverted-ratio` · 2.5 mm² → `same-value` |
| `e-hn-drop-pct` | 2 | ohms-law | number (%) | At the 16.7 A peak, the thin cable's voltage drop as a percentage of 36 V? | 1.59 | 1. V = IR with 34.4 mΩ. 2. 0.573 V. 3. ÷ 36 × 100. | 1.59%. | 0.0159 → `forgot-100` · 0.319 → `wrong-cable` |
| `e-hn-climb-ah` | 2 | current | quantity | On a 40-minute climb the pack supplies a steady 8.68 A (Lesson 4). Charge used, in Ah? | 5.79 Ah | 1. Q = It. 2. Time in hours: 40 ÷ 60. 3. 8.68 × 0.667. | 5.79 Ah. | 347 Ah → `minutes-not-hours` · 4.63 Ah → `forgot-efficiency` → "Use the pack's 8.68 A, not the 6.94 A rated current." |
| `e-pk-mixed` | 3 | equivalent-resistance | quantity | 4.0 Ω and 8.0 Ω in series, and that pair in parallel with 36 Ω. Equivalent? | 9.0 Ω | 1. Combine the series pair first. 2. Then put it in parallel with 36 Ω. 3. 1/R = 1/12 + 1/36. | 9.0 Ω. | 48 Ω → `all-series` · 10.5 Ω → `wrong-grouping` → "Only the 8.0 Ω isn't in parallel with the 36 Ω: the series pair is." |
| `e-pk-sag4p` | 3 | battery-pack | quantity | A 10S4P pack of the same cells at the 16.7 A peak. Voltage sag, in mV? | 833 mV | 1. r = 10 × 0.020 ÷ 4. 2. 0.050 Ω. 3. I × r. | 0.833 V = 833 mV: a quarter more than 10S5P's 667 mV. | 667 mV → `same-value` · 133 mV → `inverted-ratio` |
| `e-pk-terminal-power` | 3 | battery-pack | quantity | At the peak, the power the T-36's pack delivers at its terminals, V_terminal × I? | 589 W | 1. 35.33 V. 2. × 16.67 A. 3. Or 600 − 11.1. | 588.9 W: the cells' 600 W minus the 11.1 W kept as heat. | 611 W → `added-loss` · 11.1 W → `loss-for-delivered` |
| `e-pw-climb-wh` | 4 | motor-climb | quantity | The 15% climb rises 300 m at 3.0 m/s. Electrical energy the motor uses (312.5 W), in Wh? | 58.5 Wh | 1. Distance along the slope = 300 ÷ sin θ. 2. Time = distance ÷ 3.0. 3. Energy = 312.5 × time, ÷ 3,600. | 2,022 m, 674 s, 58.5 Wh. | 46.8 Wh → `forgot-efficiency` · 57.9 Wh → `horizontal-for-slope` → "Use the distance along the slope, 300 ÷ sin θ." |
| `e-pw-climbs` | 4 | range | number (climbs) | How many full such climbs could the 756 Wh pack power (motor share only, model)? | 12 | 1. 756 ÷ 58.5. 2. 12.9. 3. Full climbs only. | 12 full climbs. | 13 → `rounded-up` → "The 13th wouldn't finish." |
| `e-pw-loss-pct` | 4 | electric-power | number (%) | At the peak, the pack's heat plus the thick cable's heat as a percentage of 600 W? | 2.17 | 1. 11.1 + 1.91. 2. ÷ 600. 3. × 100. | 2.17%. | 1.85 → `forgot-cable` · 3.44 → `wrong-cable` |
| `e-mt-pair` | 5 | magnetic-field | quantity | The out and back cables run 1.0 cm apart with 16.7 A each, in opposite directions. Field midway between them, in μT? | 1,330 μT | 1. Each wire is 0.50 cm away. 2. Each gives 667 μT. 3. Between opposite currents the fields point the same way. | 1,333 μT; far away they nearly cancel. | ~0 → `cancel-everywhere` → "They cancel far away, not between." · 667 μT → `one-wire` |
| `e-mt-regen40` | 5 | generators | number (%) | Suppose 40% of the 81.7 Wh ceiling reached the pack (a generous model value). What percentage of the 756 Wh pack is that? | 4.32 | 1. 0.40 × 81.7. 2. ÷ 756. 3. × 100. | 32.7 Wh, 4.32%. | 10.8 → `forgot-losses` · 40 → `share-for-pack` |
| `e-mt-us` | 5 | magnetic-field | quantity | The US definition uses a motor-only top speed under 20 mph (F28). Pulses per second at 20 mph (1 mph = 0.44704 m/s) on the 2.326 m wheel? | 3.84 Hz | 1. 20 mph in m/s. 2. 8.94 m/s. 3. ÷ 2.326. | 3.84 pulses per second. | 8.60 Hz → `mph-not-ms` · 2.39 Hz → `kmh-for-mph` → "That's 20 km/h." |
| `e-rd-photons` | 6 | wave-particle | number (× 10¹⁸ per second) | A model headlight puts out 1.0 W of 450 nm light. Photons per second (1 eV = 1.60 × 10⁻¹⁹ J)? | 2.26 | 1. One photon: 2.76 eV in J. 2. 4.42 × 10⁻¹⁹ J. 3. 1.0 ÷ that. | 2.26 × 10¹⁸ photons per second. | (÷ 2.76 without converting) → `ev-not-j` · (multiplied) → `inverted-ratio` |
| `e-rd-band-mm` | 6 | em-wave-speed | quantity | The wavelength at Bluetooth's lowest channel (2.402 GHz) minus at its highest (2.480 GHz), in mm? | 3.93 mm | 1. Two wavelengths. 2. 124.9 mm and 121.0 mm. 3. Subtract. | 3.93 mm. | 0.393 mm → `cm-for-mm` · 3,846 mm → `lambda-of-difference` → "Find each wavelength, then subtract." |
| `e-rd-ratio` | 6 | spectrum | number (× 10⁵) | How many times higher is the LED's frequency than Bluetooth's 2.44 GHz? | 2.73 | 1. 6.67 × 10¹⁴ ÷ 2.44 × 10⁹. 2. — 3. — | 2.73 × 10⁵ times (and so is the photon energy). | 27.3 → `power-slip` · 0.366 → `inverted-ratio` |

### The Engineer challenge: Line Change (optional)

| ID | Skill | Type | Prompt | Answer | Hints 1 → 3 | Traps |
|---|---|---|---|---|---|---|
| `ch-wh` | battery-pack | quantity | The XL's 10S6P pack. Energy? | 907 Wh | 1. 36 V. 2. 6 × 4.2 = 25.2 Ah. 3. Multiply. | 756 → `same-value` · 151 → `forgot-parallel` |
| `ch-r` | battery-pack | quantity | Its internal resistance, in mΩ? | 33.3 mΩ | 1. 10 × 0.020. 2. ÷ 6. 3. In mΩ. | 40 → `same-value` · 12 → `inverted-ratio` |
| `ch-sag` | battery-pack | quantity | Sag at the 16.7 A peak, in mV? | 556 mV | 1. I × r. 2. — 3. — | 667 → `same-value` |
| `ch-heat` | electric-power | quantity | Heat in the pack at the peak? | 9.26 W | 1. I²r. 2. — 3. — | 11.1 → `same-value` · 0.556 → `forgot-square` |
| `ch-rider` | motor-climb | quantity | 100.7 kg on the same climb (3.0 m/s, 15%), motor still 250 W. The rider's share? | 189 W | 1. Total climb power with the new mass. 2. 439.2 W. 3. − 250. | 186 → `same-mass` · 439 → `forgot-motor` |
| `ch-range` | range | quantity | Range at the model 20 Wh/km? | 45.4 km | 1. 907.2 ÷ 20. 2. — 3. — | 37.8 → `same-value` · 18,100 → `multiplied` |
| `ch-charge` | watt-hours | quantity | At the station's average 167 W (Lesson 4, F19), time to fill the XL from empty, in hours? | 5.44 h | 1. Time = energy ÷ power. 2. 907.2 ÷ 166.7. 3. — | 7.26 → `wrong-rate` → "Use the station's 167 W." · 0.184 → `inverted-ratio` |
| `ch-regen` | generators | number (%) | The 300 m descent's ceiling for 100.7 kg, as a percentage of the XL's pack? | 9.07 | 1. m·g·h in Wh: 82.2 Wh. 2. ÷ 907.2. 3. × 100. | 10.8 → `same-value` · 0.0907 → `forgot-100` |
| `ch-write` | battery-pack | written | Dele: "Should we change the line to the XL? Give me the trade-offs with numbers." | (written; saved) | 1. What grows? 2. What shrinks? 3. What barely changes? | — |

`ch-write`'s sample answer: more range (45.4 vs 37.8 km) and less sag and heat (556 mV and 9.26 W vs 667 mV and 11.1 W), against 0.70 kg more to carry (3 W more from the rider on the climb) and a longer charge (5.44 h); the descent's share drops slightly. It ends: "This is a physics comparison of two model packs, not a recommendation for any real bike."

### Final certification (12 items; four rounds, A to D, the same items with new numbers)

| ID | Lesson | Skill | Level | Prompt (round numbers in braces) | Answer | Traps |
|---|---|---|---|---|---|---|
| `f-pt-force` | 1 | `coulombs-law` | Apply | Grains of {q₁} pC and {q₂} pC, {r} mm apart. Force, in nN? | {kq₁q₂/r²} nN | ÷ r → `forgot-square` · × r → `linear-distance` |
| `f-pt-energy` | 1 | `potential-difference` | Explore | {q} C passes through {V} V. Energy? | {qV} J | V ÷ q → `divided` · q + V → `added` |
| `f-hn-ohm` | 2 | `ohms-law` | Explore | {V} V across {R} Ω. Current? | {V ÷ R} A | V × R → `multiplied` · R ÷ V → `inverted-ratio` |
| `f-hn-res` | 2 | `resistance` | Apply | Copper, {L} m, {A} mm². Resistance, in mΩ? | {ρL/A} mΩ | ρA ÷ L → `inverted-ratio` · A left in mm² → `mm2-not-m2` |
| `f-pk-eq` | 3 | `equivalent-resistance` | Apply | {R₁} Ω and {R₂} Ω in parallel. Equivalent? | {R₁R₂/(R₁ + R₂)} Ω | R₁ + R₂ → `series-for-parallel` · 1/R₁ + 1/R₂ → `forgot-invert` |
| `f-pk-pack` | 3 | `battery-pack` | Apply | A {S}S{P}P pack of model cells (3.6 V, 4.2 Ah). Energy? | {3.6S × 4.2P} Wh | no P → `forgot-parallel` · S + P → `added-sp` |
| `f-pw-current` | 4 | `electric-power` | Explore | {P} W from {V} V. Current? | {P ÷ V} A | P × V → `multiplied` · V ÷ P → `inverted-ratio` |
| `f-pw-climb` | 4 | `motor-climb` | Apply | A motor delivers {P_out} W at {e}% efficiency (model). Electrical power in? | {P_out ÷ e} W | P_out × e → `efficiency-backwards` · P_out → `same-value` |
| `f-mt-field` | 5 | `magnetic-field` | Apply | {I} A in a straight wire. Field {r} cm away, in μT? | {μ₀I/2πr} μT | no 2π → `forgot-2pi` · r in cm → `cm-not-m` |
| `f-mt-emf` | 5 | `induction` | Apply | A {N}-turn coil's flux changes by {ΔΦ} μWb in {Δt} ms. Emf, in mV? | {NΔΦ/Δt} mV | N = 1 → `forgot-turns` · × Δt → `multiplied` |
| `f-rd-lambda` | 6 | `em-wave-speed` | Apply | A signal at {f}. Wavelength, in cm? | {c ÷ f} cm | f ÷ c → `inverted-ratio` · the value in m typed as cm → `m-for-cm` |
| `f-rd-photon` | 6 | `wave-particle` | Engineer | A photon of {λ} nm light. Energy, in eV? | {hc/λ} eV | f in THz → `thz-not-hz` · h × λ → `wavelength-for-f` |

**The rounds** (A10 computes every answer):

| ID | A | B | C | D |
|---|---|---|---|---|
| `f-pt-force` | 4 & 3 pC, 1.5 mm → 48.0 nN | 2 & 5, 2.5 → 14.4 | 6 & 1, 1.2 → 37.5 | 3 & 3, 2.0 → 20.2 |
| `f-pt-energy` | 3.0 C, 36 V → 108 J | 5.0, 48 → 240 | 12, 3.6 → 43.2 | 2.0, 42 → 84 |
| `f-hn-ohm` | 36 V, 9.0 Ω → 4.0 A | 48, 16 → 3.0 | 24, 3.2 → 7.5 | 12, 1.5 → 8.0 |
| `f-hn-res` | 2.0 m, 1.5 mm² → 22.9 mΩ | 0.80, 4.0 → 3.44 | 1.2, 0.75 → 27.5 | 3.0, 2.5 → 20.6 |
| `f-pk-eq` | 10 ∥ 40 → 8.0 Ω | 12 ∥ 4.0 → 3.0 | 45 ∥ 30 → 18 | 14 ∥ 35 → 10 |
| `f-pk-pack` | 13S4P → 786 Wh | 7S3P → 318 | 14S5P → 1,060 | 10S3P → 454 |
| `f-pw-current` | 500 W, 36 V → 13.9 A | 350, 48 → 7.29 | 720, 36 → 20.0 | 450, 24 → 18.8 |
| `f-pw-climb` | 300 W, 80% → 375 W | 240, 75% → 320 | 180, 90% → 200 | 270, 85% → 318 |
| `f-mt-field` | 12 A, 1.5 cm → 160 μT | 25, 2.0 → 250 | 8.0, 0.80 → 200 | 30, 4.0 → 150 |
| `f-mt-emf` | 50, 60 μWb, 20 ms → 150 mV | 200, 15, 10 → 300 | 120, 25, 15 → 200 | 80, 45, 30 → 120 |
| `f-rd-lambda` | 868 MHz → 34.6 cm | 5.8 GHz → 5.17 | 1.2 GHz → 25.0 | 3.5 GHz → 8.57 |
| `f-rd-photon` | 620 nm → 2.00 eV | 410 → 3.03 | 530 → 2.34 | 700 → 1.77 |

`pt-write`, `hn-write`, `pk-write`, `pw-write`, `mt-write` and `rd-write` are the unit's written answers, kept for the Sign-Off Sheet.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `same-value` | Repeats a given or earlier number | every lesson, final, challenge | "Something changed: work it through." |
| `multiplied` / `divided` / `inverted-ratio` / `ratio-upside-down` / `added` | Combines the numbers the wrong way | every lesson, final | "Check the formula: which goes on top?" |
| `power-slip` / `kilo-slip` / `milli-slip` / `micro-slip` / `mm-not-m` / `cm-not-m` / `mm2-not-m2` / `cm2-not-m2` / `ghz-not-hz` / `mhz-not-hz` / `thz-not-hz` / `nm-not-m` / `minutes-not-hours` / `g-not-kg` / `m-for-cm` / `cm-for-mm` | Prefix and unit slips | every lesson, final | "Convert first: see the prefix card." |
| `like-attract` / `no-force` / `magnet-for-charge` / `gravity-for-electric` | Charge slips | L1 | "Like charges repel, unlike attract; it's electric, not magnetic or gravity." |
| `forgot-square` / `linear-distance` / `squared-charge` / `k-for-f` | Coulomb's law slips | L1, L4, L5, final | "F = kq₁q₂ ÷ r²: square the distance, not the charges." |
| `field-direction` / `field-strength` / `field-lines-radial` | Field-line slips | L1, L5 | "Lines point toward negative; closer means stronger; a current's field circles it." |
| `volt-for-amp` / `voltage-is-energy` / `charge-ignored` | Potential-difference slips | L1, L2 | "A volt is a joule per coulomb: energy = qV." |
| `ohmic-mixup` | Misreads Ohm's law or the V–I graph | L2, L3 | "Ohmic: a straight V–I line through the origin; R = V ÷ I." |
| `inverse-area` / `inverse-length` / `squared-length` / `hot-is-lower` | Resistance slips | L2, L4 | "R = ρL ÷ A: longer, more; thicker, less; hotter metal, more." |
| `parallel-for-series` / `series-for-parallel` / `forgot-invert` / `sum-currents` / `one-resistor` / `full-voltage` / `wrong-resistor` / `wrong-branch` / `total-for-branch` / `one-branch` / `wrong-grouping` / `all-series` | Series and parallel slips | L3, final | "Series: add R, one current, shared voltage. Parallel: add 1/R and flip, full voltage, currents add." |
| `all-cells` / `forgot-series` / `forgot-parallel` / `added-sp` / `series-splits-current` / `added-sag` / `sag-for-v` / `added-loss` / `loss-for-delivered` | Pack slips | L3, final, challenge | "S sets volts, P sets amp-hours; r = S × r_cell ÷ P; terminal V = emf − Ir." |
| `heat-vanishes` / `forgot-cable` / `wrong-cable` | Heat slips | L4 | "I²R becomes heat in that part." |
| `one-day` / `wrong-time` / `average-for-first` / `whole-battery` / `wrong-rate` | Charging-power slips | L4, challenge | "Average power = energy added ÷ time taken." |
| `range-is-fixed` / `peak-for-rated` / `rounded-up` | Range slips | L4 | "A range is energy ÷ a model use rate: one estimate." |
| `tan-for-sin` / `forgot-grade` / `efficiency-backwards` / `forgot-efficiency` / `horizontal-for-slope` / `same-mass` / `forgot-motor` | Climb slips | L4, final, challenge | "P = mgv sin θ with θ = tan⁻¹ grade; input = output ÷ efficiency." |
| `forgot-2pi` / `inverse-square` / `one-wire` / `cancel-everywhere` | Wire-field slips | L5, final | "B = μ₀I ÷ 2πr: 1/r, and fields from two wires add as arrows." |
| `kmh-not-ms` / `mph-not-ms` / `kmh-for-mph` / `not-the-reason` | Speed-signal slips | L5 | "Pulses per second = speed in m/s ÷ circumference; the signal matters because of the legal cut-off." |
| `cos-for-sin` / `forgot-turns` / `no-switching` / `brushed-for-brushless` | Motor slips | L5, final | "F = IlB sin θ; τ = NIAB sin θ; the current must switch each half turn." |
| `still-magnet` / `lenz-reversed` / `forgot-back-emf` / `added-emf` | Induction slips | L5 | "Only a changing flux makes an emf; it opposes the change; back emf subtracts from the supply." |
| `forgot-omega` / `f-for-omega` / `joules-for-wh` / `forgot-g` / `forgot-100` / `free-energy` / `forgot-losses` / `share-for-pack` | Generator and regeneration slips | L5, challenge | "emf₀ = NABω; the descent's m·g·h is a ceiling, before any loss." |
| `spectrum-order` / `speed-depends-on-f` / `fencepost` / `energy-for-information` / `lambda-of-difference` | Spectrum and device slips | L6 | "All EM waves go at c; order by frequency; channels = gaps + 1." |
| `red-more-energy` / `model-mixup` / `ev-not-j` / `wavelength-for-f` | Photon slips | L6, final | "E = hf: higher frequency, more energy per photon; brightness is how many." |
| `forgot-root` / `wrong-side` / `added-opposing` / `one-neighbour` | Superposition slips (Engineer) | L1 bench | "Find each charge's effect, then add with directions." |
| `wrong-unit` | Types a unit of the wrong kind | every quantity item | "That's a unit of {kind}. This answer is {kind}." |
| `no-unit` / `other-unit` | No unit, or a right-kind unit not asked for (explained, not counted) | quantity items; `only` items | "Add the unit (for example V)." / "Give it in {unit}." |

## A9. Assessment and mastery

- **Final certification:** 12 questions, 2 per lesson, as listed in A7.
  - Four rounds, A to D, with new numbers. A student who fails a round gets the next.
  - **Pass: 10 of 12** right on the first try (83%), without the solution shown. The same at every level.
  - No final answer sits inside the window of a same-kind answer from its own lesson, no two same-kind answers in a round share a window, no round repeats a worked example, and no key equals its kind's example under the box (A10).
  - The final covers all six topics and 12 of the 23 skills. The other 11 are tracked in their lessons: `charge` (`pt-gun-charge`, `pt-like`, `pt-electrons`, `kc-pt-2`), `electric-field` (`pt-field-calc`, `pt-field-force`, `pt-field-lines`, `pt-field-dir`, `kc-pt-3`), `current` (`hn-current`, `hn-ah-c`, `hn-time`, `kc-hn-1`), `series` (`pk-ser-i`, `pk-ser-v`), `parallel` (`pk-par-v`, `pk-par-i`, `pk-par-total`, `pk-cell-i`, `kc-pk-4`), `watt-hours` (`pw-wh-j`, `pw-kwh`, `pw-ah`, `pw-charge-*`, `kc-pw-2`), `range` (`pw-range`, `pw-runtime`, `kc-pw-3`), `motor-principle` (`mt-force`, `mt-force-angle`, `mt-torque`, `kc-mt-2`), `generators` (`mt-gen-peak`, `mt-dynamo-*`, `mt-regen-*`), `spectrum` (`rd-order`, `rd-band`, `kc-rd-2`), `em-devices` (`rd-channels`, `rd-hop`, `rd-gps-device`, `rd-energy-device`, `kc-rd-4`).
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge: **Field Reader**, **Harness Tester**, **Pack Builder**, **Power Budgeter**, **Motor Mind**, **Signal Checker**)
  - the unit is complete when all six badges are earned and the final is passed (**Line Certified**)
  - **Engineer (optional):** each bench is complete when all three items are right (any number of tries); the challenge when all 8 graded parts are right and `ch-write` is saved; **Line Engineer** needs all six benches and the challenge, at any level. Engineer work never blocks or lowers a core result.
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Sign-Off Sheet.** One printable Letter page in black, from saved work with no recalculation:
  - **The bike and the question,** with disclaimers 1 and 5
  - **Paint:** the grains' force and the field (`pt-force`, `pt-double`, `pt-field-calc`), with disclaimer 4
  - **Harness:** 75,600 C (`hn-ah-c`), the two cables (`hn-res-thick`, `hn-res-thin`) and the drop (`hn-ohm-v`)
  - **Pack:** V, Ah, Wh, mass, internal resistance and terminal voltage (`pk-v`, `pk-ah`, `pk-wh`, `pk-mass`, `pk-int-r`, `pk-sag`), with disclaimer 2
  - **Power budget:** rated and peak currents, the three heats, the climb and the motor's input, the range and the charging averages (`pw-*`), with disclaimer 5
  - **Motor:** the cable's field, the speed signal at 25 km/h, the coil's torque, the dynamo and the claim check (`mt-cable-b`, `mt-sensor-hz`, `mt-torque`, `mt-dynamo-i`, `mt-regen-wh`, `mt-regen-pct`), with disclaimer 3
  - **Radio:** the three wavelengths and the photon energy (`rd-ble-lambda`, `rd-gps-lambda`, `rd-led-f`, `rd-photon`)
  - **The engineer's notes:** the six written answers
  - **Careers:** the four O*NET occupations (A4)
  - **Sources:** the F-numbers cited
  - **Engineer page** (a second page, printed only when the challenge is done): the six benches' answers and the T-36 vs T-36 XL table from `ch-*`, with `ch-write`.

## A10. Answer keys (verified)

Every value in this spec was computed by the script in A10.1, run on 2026-12-18. The script:
- takes g from the kit's `kinematics.js` (`G` = 9.8), θ = tan⁻¹(grade) from `circular.js` (`bankAngleOfGrade`, as Assist Mode), and the answer window from `quantity.js` (`windowOf`: ±1%, at least ±0.01)
- writes every electrical formula out itself, independently of `electric.js` (B2), so the implementer's tests can compare the two
- computes every key in A7, every practice sheet, every Engineer item, the challenge and every final round, each in the unit its prompt asks for

```
# both scripts are in the session scratchpad (/private/tmp/claude-501/s/105793505876/scratchpad); A10.1 is the key script in full
export PATH=~/.nvm/versions/node/v20.20.2/bin:$PATH
node end-of-line-keys.mjs "$PWD"           # run from the repository root; exit 0
Checks: 2803 passed, 0 failed.
node end-of-line-keys.mjs "$PWD" --show    # also prints the model, every key and trap, the sheets and the rounds (A10.2)
node end-of-line-keys.mjs "$PWD" --show > eol-out.txt
node end-of-line-choices.mjs lesson-specifications/drafts/physics-u11-electricity-magnetism-and-the-e-mtb.md end-of-line-keys.mjs eol-out.txt   # A10.3; exit 0
```

**The script checks:**
- **The model:** the pack is 36 V, 21 Ah, 756 Wh, 75,600 C, 2.72 MJ, 50 cells, 3.5 kg and 0.040 Ω; the real pack's 36 × 13.4 is inside 480 Wh's window (F11); 756 Wh sits inside real batteries' 360–800 Wh (F17); the peak current is under the real pack's 18 A continuous rating (context only); the climb is 436 W and the motor's 250 W share is below it; at the peak, emf × I equals terminal power plus I²r (energy is conserved); the regeneration ceiling is 10.8% of the pack; the LED's photon is inside 1.63–3.26 eV and 450 nm inside 400–750 nm; Bluetooth's band gives 40 channels; OpenStax's Examples 18.1, 20.1, 21.1–21.2, 22.4, 23.1 and 23.4 come out as published.
- **Every number answer:** its value, that it's at least 1 in its unit, that its three-figure rounding lands in its window, that every trap is outside it, and that no key equals its kind's example under the answer box (the kit's examples, and the new kinds' proposed examples in B2).
- **The skills:** all 23 are practised in the core, each item's skill belongs to its lesson's topic, the ids are unique and lowercase, and none is a shell route.
- **Worked examples:** none is inside the window of a same-kind bank answer in its lesson, nor of any final round.
- **The practice spaces:** all six counts (at least 10), every value finite and at least 1, every rounding in its window, no trap in its window.
- **Every final round:** 12 items, 2 per lesson, 12 distinct skills; traps outside; no worked example repeated; no final answer in the window of a same-kind answer of its own lesson; no two same-kind answers in a round sharing a window.
- **The brief's classroom numbers** (§6), recomputed: all 27 agree within 0.6%.

**Corrections and changes to the brief's numbers:**

| Brief | Spec uses | Why |
|---|---|---|
| Two grains of 1.0 pC each, 1.0 mm apart: F = 8.99 × 10⁻⁹ N | **2.0 and 3.0 pC**, 1.0 mm: **53.9 nN** | The brief's arithmetic is right, but 8.99 nN has the same digits as k = 8.99 × 10⁹, which is in the prompt, so a student copying k would be marked right (the Good Vibrations review's I2 problem). Not an error in the brief; a change for the answer checker. |
| "One electron's charge through 100 kV gains 100 keV = 1.60 × 10⁻¹⁴ J" | used as a choice item (`pt-electron`) | as a typed answer, "100 keV" repeats the prompt's 100 kV, and 1.60 × 10⁻¹⁴ J is below the ±0.01 floor in joules |
| "A model grain's charge through a stated potential difference: spec chooses" | 2.5 C, 4.0 C, 5.0 C and 40,000 C through the pack or a cell | coulomb-sized charges give clean energies; grain-sized ones would need nJ |
| Under load: "16.7 A … voltage sag ≈ 0.67 V, heat in the pack ≈ 11.1 W" | the same, read as the cells' emf driving 16.7 A (600 W ÷ 36 V); terminal voltage 35.3 V; 588.9 W at the terminals | makes the energy check exact: the cells' 600 W = 588.9 W delivered + 11.1 W heat (`e-pk-terminal-power`) |
| Charging: 125 W, 167 W, 250 W | the same, labelled averages into the battery's rated energy, charger losses ignored | F17 doesn't give the battery's voltage, so no current is computed from its 4 A charger |
| (none) | the model coils, back-emf case and gun-tip field (A4 "This spec's models") | the brief gives formulas but no coil numbers for `motor-principle`, `induction` and `generators`; all labelled "model coil" |
| (none) | final-round, practice and Engineer numbers | model values |

All the brief's other proposed numbers (§6) are used as given and agree with the script.

**Items checked by review rather than the script:** the written items' samples, and the wording of each choice option (A10.3 checks that each has one right answer and three distinct wrong options).

### A10.1 The script

```js
// Answer keys for the Physics Unit 11 spec (physics-u11-electricity-magnetism-and-the-e-mtb, "End of Line").
// Run from the repository root:  node <path>/end-of-line-keys.mjs "$PWD" [--show]
// Uses the kit's kinematics.js (G = 9.8), circular.js (bankAngleOfGrade: θ = tan⁻¹ grade, as Assist Mode) and quantity.js
// (windowOf: ±1%, at least ±0.01). Every electrical formula is written out here, independently of the kit module the spec
// asks for (B2: lesson-kit/electric.js), so the implementer's tests can compare the two. Every key is in the unit its prompt
// asks for (nN, mΩ, μT, mV, cm …), so the window applies in that unit, and every number key is at least 1 in that unit.
const root = process.argv[2] || process.cwd();
const K = await import(root + '/learning-lab/lesson-kit/kinematics.js');
const C = await import(root + '/learning-lab/lesson-kit/circular.js');
const Qk = await import(root + '/learning-lab/lesson-kit/quantity.js');
const g = K.G;                                                         // 9.8 m/s²
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL  ' + name + (detail !== undefined ? '  -> ' + JSON.stringify(detail) : '')); };
const win = Qk.windowOf;
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const show = x => Number(x.toPrecision(4));
const VERBOSE = process.argv.includes('--show');
const sind = d => Math.sin(d * Math.PI / 180);

// ---------------- facts (brief F#) ----------------
const kC = 8.99e9;            // N·m²/C² (F5)
const E_CH = 1.60e-19;        // C, electron charge magnitude (F5); also 1 eV = 1.60e-19 J (F8)
const MU0 = 4 * Math.PI * 1e-7; // T·m/A (F22)
const C_LIGHT = 3.00e8;       // m/s (F37)
const H_EV = 4.14e-15;        // eV·s (F38)
const RHO_CU = 1.72e-8, RHO_AL = 2.65e-8;   // Ω·m at 20 °C (F13)
const GUN_V = 100e3, GUN_I = 100e-6;        // the gun's output rating (F4)
const CELL_V = 3.6, CELL_AH = 4.2, CELL_G = 70;   // a real cell's ratings, used as the model cell (F10, A2)
const REAL = { V: 36, Ah: 13.4, Wh: 480, P: 4 };  // a real 10S4P pack (F11)
const RATED_W = 250;          // EU rated continuous (F27)
const CUT_KMH = 25;           // EU cut-off (F27)
const US_MPH = 20;            // US definition (F28)
const CIRC = 2.326;           // m, 29 × 2.3 (F26)
const DYN_V = 6, DYN_W = 3;   // hub dynamo rating (F34)
const BLE_LO = 2.402e9, BLE_HI = 2.480e9, BLE_STEP = 2e6;   // (F35)
const GPS_L1 = 1575.42e6;     // (F36)

// ---------------- model values (A#, and this spec) ----------------
const S = 10, P = 5;                          // 10S5P (A3)
const R_CELL = 0.020;                         // Ω (A4)
const L_CABLE = 1.0, A_THICK = 2.5e-6, A_THIN = 0.5e-6;   // m, m² (A5)
const PEAK_W = 600;                           // W (A6)
const M_RIDE = 100, V_CLIMB = 3.0, GRADE = 0.15, EFF = 0.80;   // (A7, A8)
const WH_PER_KM = 20;                         // (A9)
const DESCENT = 300;                          // m (A10)
const Q1 = 2.0e-12, Q2 = 3.0e-12, R_GRAIN = 1.0e-3;   // spec: grains of 2.0 and 3.0 pC, 1.0 mm apart (A1)
const E_TIP = 2.0e5;                          // N/C, model field near the gun tip (spec)
const COIL = { N: 50, A: 20e-4, B: 0.80, side: 0.050 };   // model motor coil (spec)
const I_COIL = 15;                            // A (spec)
const GEN = { N: 200, A: 2.0e-3, B: 0.25, w: 40 };       // model generator coil (spec)
const BACK = { V: 36, emf: 32, R: 0.50 };     // model back-emf case (spec)
const LED_NM = 450, BLE_MID = 2.44e9;         // (A12)

// ---------------- formulas ----------------
const coulomb = (q1, q2, r) => kC * q1 * q2 / (r * r);          // F5
const fieldPoint = (q, r) => kC * q / (r * r);                  // F6
const energyQV = (q, V) => q * V;                               // F8
const currentQt = (Q, t) => Q / t;                              // F9
const ahToC = Ah => Ah * 3600;
const ohmI = (V, R) => V / R, ohmV = (I, R) => I * R, ohmR = (V, I) => V / I;   // F12
const wireR = (rho, L, A) => rho * L / A;                       // F13
const series = (...R) => R.reduce((s, r) => s + r, 0);          // F14
const parallel = (...R) => 1 / R.reduce((s, r) => s + 1 / r, 0);
const packOf = (s, p) => ({ V: CELL_V * s, Ah: CELL_AH * p, Wh: CELL_V * s * CELL_AH * p, cells: s * p, kg: s * p * CELL_G / 1000, r: R_CELL * s / p });   // F15 (r)
const terminal = (emf, I, r) => emf - I * r;                    // F15
const pIV = (I, V) => I * V, pI2R = (I, R) => I * I * R, pV2R = (V, R) => V * V / R;   // F16
const whToJ = Wh => Wh * 3600;
const climbPower = (m, v, grade) => m * g * v * sind(C.bankAngleOfGrade(grade));      // U4/U7 method, θ = tan⁻¹ grade
const wireB = (I, r) => MU0 * I / (2 * Math.PI * r);            // F22
const wireF = (I, L, B, deg = 90) => I * L * B * sind(deg);    // F20
const coilTorque = (N, I, A, B, deg = 90) => N * I * A * B * sind(deg);   // F21
const faraday = (N, dPhi, dt) => N * dPhi / dt;                 // F30 (size)
const genPeak = (N, A, B, w) => N * A * B * w;                  // F31
const motorI = (V, emf, R) => (V - emf) / R;                    // F32 (back emf opposes the supply)
const lambda = f => C_LIGHT / f;                                // F37
const freqOf = lam => C_LIGHT / lam;
const photonEv = f => H_EV * f;                                 // F38
const pulseHz = (v, circ) => v / circ;                          // A11
const kmh = x => x / 3.6, mph = x => x * 0.44704;

// ---------------- the model's numbers ----------------
const PACK = packOf(S, P);
const I_PEAK = PEAK_W / PACK.V, I_RATED = RATED_W / PACK.V;
const R_THICK = wireR(RHO_CU, L_CABLE, A_THICK), R_THIN = wireR(RHO_CU, L_CABLE, A_THIN);
const P_CLIMB = climbPower(M_RIDE, V_CLIMB, GRADE), P_ELEC = RATED_W / EFF, I_CLIMB = P_ELEC / PACK.V;
const E_DESC_J = M_RIDE * g * DESCENT, E_DESC_WH = E_DESC_J / 3600;
const F_PULSE = pulseHz(kmh(CUT_KMH), CIRC);
const F_LED = freqOf(LED_NM * 1e-9), EV_LED = photonEv(F_LED);

ok('model: pack 36 V, 21 Ah, 756 Wh, 50 cells, 3.5 kg', PACK.V === 36 && Math.abs(PACK.Ah - 21) < 1e-9 && Math.abs(PACK.Wh - 756) < 1e-9 && PACK.cells === 50 && Math.abs(PACK.kg - 3.5) < 1e-9);
ok('model: pack charge 75,600 C', Math.abs(ahToC(PACK.Ah) - 75600) < 1e-6);
ok('model: pack energy 2.72 MJ', Math.abs(whToJ(PACK.Wh) - 2.7216e6) < 1);
ok('model: pack internal resistance 0.040 Ω', Math.abs(PACK.r - 0.040) < 1e-12);
ok('model: the real pack agrees: 36 × 13.4 ≈ 480 Wh (F11)', inWin(REAL.V * REAL.Ah, REAL.Wh));
ok('model: peak current under the real pack\'s 18 A continuous rating (F11, context)', I_PEAK < 18);
ok('model: 756 Wh beside real 360–800 Wh batteries (F17)', PACK.Wh >= 360 && PACK.Wh <= 800);
ok('model: climb 436 W in all, motor share 250 W below it', Math.abs(P_CLIMB - 436.1) < 0.1 && RATED_W < P_CLIMB);
ok('model: energy check at peak: emf·I = terminal·I + I²r', Math.abs(PACK.V * I_PEAK - (terminal(PACK.V, I_PEAK, PACK.r) * I_PEAK + pI2R(I_PEAK, PACK.r))) < 1e-9);
ok('model: regeneration ceiling ≈ 11% of the pack', Math.abs(E_DESC_WH / PACK.Wh * 100 - 10.8) < 0.05);
ok('model: LED photon inside the visible 1.63–3.26 eV (F38)', EV_LED > 1.63 && EV_LED < 3.26);
ok('model: 450 nm inside visible 400–750 nm (F37)', LED_NM > 400 && LED_NM < 750);
ok('model: BLE has 40 channels 2 MHz apart (F35)', Math.round((BLE_HI - BLE_LO) / BLE_STEP) + 1 === 40);
ok('model: BLE mid-band inside the band', BLE_MID > BLE_LO && BLE_MID < BLE_HI);
ok('model: OpenStax Ex 18.1, 8.19e-8 N (F5)', Math.abs(coulomb(E_CH, E_CH, 0.530e-10) - 8.19e-8) < 0.01e-8);
ok('model: OpenStax Ex 22.4, 1.50 N (F20)', Math.abs(wireF(20.0, 0.0500, 1.50) - 1.50) < 1e-9);
ok('model: OpenStax Ex 23.1, 22.6 mV (F30)', Math.abs(faraday(1, (0.250 - 0.0500) * Math.PI * 0.0600 ** 2, 0.100) * 1000 - 22.6) < 0.05);
ok('model: OpenStax Ex 23.4, about 206 V (F31)', Math.abs(genPeak(200, Math.PI * 0.0500 ** 2, 1.25, 104.7) - 206) < 0.5);
ok('model: OpenStax Ex 21.1–21.2 (F14)', Math.abs(series(1, 6, 13) - 20) < 1e-9 && Math.abs(12 / 20 - 0.6) < 1e-9 && Math.abs(parallel(1, 6, 13) - 0.804) < 0.001);
ok('model: OpenStax Ex 20.1, 180 A (F9)', currentQt(720, 4.00) === 180);
ok('model: the motor torque is a model coil, under the 85 N·m crank figure of U7', coilTorque(COIL.N, I_COIL, COIL.A, COIL.B) < 85);

// ---------------- the question bank (A7) ----------------
// kind: a quantity kind (with the unit the box asks in) or 'number'; key in that unit; traps in that unit.
const Q = [];
const q = (id, lesson, skill, kind, unit, key, traps = []) => Q.push({ id, lesson, skill, kind, unit, key, traps });
const ch = (id, lesson, skill, opts = 4) => Q.push({ id, lesson, skill, kind: 'choice', opts });
const wr = (id, lesson, skill) => Q.push({ id, lesson, skill, kind: 'written' });
const nN = F => F * 1e9, mOhm = R => R * 1e3, uT = B => B * 1e6, mV = V => V * 1e3;

// Lesson 1: Paint Booth (electric-charge-and-field)
ch('pt-gun-charge', 1, 'charge');
ch('pt-like', 1, 'charge');
q('pt-electrons', 1, 'charge', 'number', 'million', Q2 / E_CH / 1e6, [[Q2 * E_CH * 1e6, 'multiplied'], [Q2 / E_CH / 1e7, 'power-slip']]);
q('pt-force', 1, 'coulombs-law', 'force', 'nN', nN(coulomb(Q1, Q2, R_GRAIN)), [[nN(kC * Q1 * Q2 / R_GRAIN), 'forgot-square'], [nN(kC * Q1 * Q2 / 1), 'mm-not-m'], [8.99, 'k-for-f']]);
q('pt-double', 1, 'coulombs-law', 'force', 'nN', nN(coulomb(Q1, Q2, 2 * R_GRAIN)), [[nN(coulomb(Q1, Q2, R_GRAIN)) / 2, 'linear-distance'], [nN(coulomb(Q1, Q2, R_GRAIN)), 'same-value']]);
ch('pt-charge-double', 1, 'coulombs-law');
q('pt-field-calc', 1, 'electric-field', 'electric field', 'kN/C', fieldPoint(Q2, R_GRAIN) / 1e3, [[kC * Q2 / R_GRAIN / 1e3, 'forgot-square'], [fieldPoint(Q2, R_GRAIN), 'kilo-slip']]);
q('pt-field-force', 1, 'electric-field', 'force', 'nN', nN(Q1 * E_TIP), [[nN(E_TIP / Q1), 'divided'], [nN(Q1 * E_TIP) / 1000, 'kilo-slip']]);
ch('pt-field-lines', 1, 'electric-field');
ch('pt-field-dir', 1, 'electric-field');
ch('pt-volt-def', 1, 'potential-difference');
q('pt-energy', 1, 'potential-difference', 'energy', 'J', energyQV(2.5, 36), [[36 / 2.5, 'divided'], [36, 'same-value']]);
q('pt-big-energy', 1, 'potential-difference', 'energy', 'MJ', energyQV(40000, 36) / 1e6, [[40000 / 36 / 1e6, 'divided'], [energyQV(40000, 36) / 1e3, 'kilo-slip']]);
ch('pt-electron', 1, 'potential-difference');
wr('pt-write', 1, 'electric-field');
q('kc-pt-1', 1, 'coulombs-law', 'force', 'nN', nN(coulomb(5e-12, 2e-12, 2e-3)), [[nN(kC * 10e-24 / 2e-3), 'forgot-square']]);
ch('kc-pt-2', 1, 'charge');
q('kc-pt-3', 1, 'electric-field', 'electric field', 'kN/C', 9.0e-7 / 3.0e-12 / 1e3, [[9.0e-7 * 3.0e-12, 'multiplied']]);
q('kc-pt-4', 1, 'potential-difference', 'energy', 'J', energyQV(4.0, 3.6), [[3.6 / 4.0, 'divided']]);

// Lesson 2: The Harness (ohms-law)
ch('hn-current-def', 2, 'current');
q('hn-current', 2, 'current', 'current', 'A', currentQt(90, 6.0), [[90 * 6.0, 'multiplied'], [6.0 / 90, 'inverted-ratio']]);
q('hn-ah-c', 2, 'current', 'charge', 'C', ahToC(PACK.Ah), [[PACK.Ah * 60, 'minutes-not-hours'], [PACK.Ah, 'same-value']]);
q('hn-time', 2, 'current', 'time', 'h', ahToC(PACK.Ah) / 10.5 / 3600, [[ahToC(PACK.Ah) * 10.5 / 3600, 'multiplied'], [10.5 / ahToC(PACK.Ah) / 3600, 'inverted-ratio']]);
q('hn-ohm-i', 2, 'ohms-law', 'current', 'A', ohmI(36, 18), [[36 * 18, 'multiplied'], [18 / 36, 'inverted-ratio']]);
q('hn-ohm-r', 2, 'ohms-law', 'resistance', 'Ω', ohmR(12, 1.5), [[12 * 1.5, 'multiplied'], [1.5 / 12, 'inverted-ratio']]);
ch('hn-ohmic', 2, 'ohms-law');
q('hn-res-thick', 2, 'resistance', 'resistance', 'mΩ', mOhm(R_THICK), [[mOhm(RHO_CU * L_CABLE / 2.5), 'mm2-not-m2'], [mOhm(RHO_CU * A_THICK / L_CABLE) , 'inverted-ratio']]);
q('hn-ohm-v', 2, 'ohms-law', 'voltage', 'mV', mV(ohmV(I_PEAK, R_THICK)), [[mV(I_PEAK / R_THICK), 'divided'], [mV(I_PEAK * mOhm(R_THICK)), 'milli-slip']]);
q('hn-res-thin', 2, 'resistance', 'resistance', 'mΩ', mOhm(R_THIN), [[mOhm(R_THICK) / 5, 'inverse-area'], [mOhm(R_THICK), 'same-value']]);
ch('hn-res-why', 2, 'resistance');
q('hn-res-al', 2, 'resistance', 'resistance', 'mΩ', mOhm(wireR(RHO_AL, L_CABLE, A_THICK)), [[mOhm(R_THICK), 'same-value'], [mOhm(RHO_AL * L_CABLE / 2.5), 'mm2-not-m2']]);
ch('hn-res-hot', 2, 'resistance');
q('hn-res-long', 2, 'resistance', 'resistance', 'mΩ', mOhm(wireR(RHO_CU, 2.0, A_THICK)), [[mOhm(R_THICK) / 2, 'inverse-length'], [mOhm(R_THICK) * 4, 'squared-length']]);
wr('hn-write', 2, 'resistance');
q('kc-hn-1', 2, 'current', 'current', 'A', currentQt(300, 25), [[300 * 25, 'multiplied']]);
q('kc-hn-2', 2, 'ohms-law', 'voltage', 'V', ohmV(2.5, 12), [[12 / 2.5, 'divided']]);
ch('kc-hn-3', 2, 'resistance');
q('kc-hn-4', 2, 'ohms-law', 'resistance', 'Ω', ohmR(24, 0.50), [[24 * 0.50, 'multiplied']]);

// Lesson 3: Pack Room (circuits)
q('pk-real-wh', 3, 'battery-pack', 'energy', 'Wh', REAL.V * REAL.Ah, [[REAL.Ah / REAL.V, 'divided'], [REAL.V + REAL.Ah, 'added']]);
q('pk-real-cell', 3, 'battery-pack', 'charge', 'Ah', REAL.Ah / REAL.P, [[REAL.Ah * REAL.P, 'multiplied'], [REAL.Ah / 10, 'series-for-parallel']]);
q('pk-v', 3, 'battery-pack', 'voltage', 'V', PACK.V, [[CELL_V, 'parallel-for-series'], [CELL_V * 50, 'all-cells']]);
q('pk-ah', 3, 'battery-pack', 'charge', 'Ah', PACK.Ah, [[CELL_AH, 'series-for-parallel'], [CELL_AH * 50, 'all-cells']]);
q('pk-wh', 3, 'battery-pack', 'energy', 'Wh', PACK.Wh, [[CELL_V * PACK.Ah, 'forgot-series'], [PACK.V * CELL_AH, 'forgot-parallel']]);
q('pk-mass', 3, 'battery-pack', 'mass', 'kg', PACK.kg, [[S * CELL_G / 1000, 'forgot-parallel'], [PACK.kg * 1000, 'g-not-kg']]);
q('pk-ser-req', 3, 'equivalent-resistance', 'resistance', 'Ω', series(4.0, 8.0), [[parallel(4.0, 8.0), 'parallel-for-series']]);
q('pk-ser-i', 3, 'series', 'current', 'A', 36 / series(4.0, 8.0), [[36 / 4 + 36 / 8, 'sum-currents'], [36 / 4, 'one-resistor']]);
q('pk-ser-v', 3, 'series', 'voltage', 'V', 36 / series(4.0, 8.0) * 8.0, [[36, 'full-voltage'], [36 / series(4.0, 8.0) * 4.0, 'wrong-resistor']]);
q('pk-par-req', 3, 'equivalent-resistance', 'resistance', 'Ω', parallel(12, 6.0), [[series(12, 6.0), 'series-for-parallel'], [1 / 12 + 1 / 6, 'forgot-invert']]);
ch('pk-par-v', 3, 'parallel');
q('pk-par-i', 3, 'parallel', 'current', 'A', 36 / 12, [[36 / 6.0, 'wrong-branch'], [36 / parallel(12, 6), 'total-for-branch']]);
q('pk-par-total', 3, 'parallel', 'current', 'A', 36 / 12 + 36 / 6.0, [[36 / series(12, 6), 'series-for-parallel'], [36 / 6.0, 'one-branch']]);
ch('pk-smaller', 3, 'equivalent-resistance');
q('pk-int-r', 3, 'battery-pack', 'resistance', 'mΩ', mOhm(PACK.r), [[mOhm(R_CELL * 50), 'all-series'], [mOhm(R_CELL * S), 'forgot-parallel'], [mOhm(R_CELL * P / S), 'inverted-ratio']]);
q('pk-sag', 3, 'battery-pack', 'voltage', 'V', terminal(PACK.V, I_PEAK, PACK.r), [[PACK.V + I_PEAK * PACK.r, 'added-sag'], [I_PEAK * PACK.r, 'sag-for-v']]);
q('pk-cell-i', 3, 'parallel', 'current', 'A', I_PEAK / P, [[I_PEAK / S, 'series-splits-current'], [I_PEAK / 50, 'all-cells']]);
wr('pk-write', 3, 'battery-pack');
q('kc-pk-1', 3, 'equivalent-resistance', 'resistance', 'Ω', series(6.0, 9.0), [[parallel(6.0, 9.0), 'parallel-for-series']]);
q('kc-pk-2', 3, 'equivalent-resistance', 'resistance', 'Ω', parallel(10, 15), [[series(10, 15), 'series-for-parallel']]);
q('kc-pk-3', 3, 'battery-pack', 'voltage', 'V', CELL_V * 14, [[CELL_V, 'parallel-for-series']]);
ch('kc-pk-4', 3, 'parallel');

// Lesson 4: Power Budget (electrical-power)
q('pw-rated-i', 4, 'electric-power', 'current', 'A', I_RATED, [[RATED_W * PACK.V, 'multiplied'], [PACK.V / RATED_W, 'inverted-ratio']]);
q('pw-peak-i', 4, 'electric-power', 'current', 'A', I_PEAK, [[PEAK_W * PACK.V, 'multiplied'], [PACK.V / PEAK_W, 'inverted-ratio']]);
q('pw-pack-heat', 4, 'electric-power', 'power', 'W', pI2R(I_PEAK, PACK.r), [[I_PEAK * PACK.r, 'forgot-square'], [I_PEAK * I_PEAK / PACK.r, 'divided']]);
q('pw-cable-thick', 4, 'electric-power', 'power', 'W', pI2R(I_PEAK, R_THICK), [[I_PEAK * R_THICK * 1000, 'forgot-square'], [pI2R(I_PEAK, R_THICK) * 1000, 'milli-slip']]);
q('pw-cable-thin', 4, 'electric-power', 'power', 'W', pI2R(I_PEAK, R_THIN), [[pI2R(I_PEAK, R_THICK), 'same-value'], [pI2R(I_PEAK, R_THICK) / 5, 'inverse-area']]);
ch('pw-where', 4, 'electric-power');
q('pw-wh-j', 4, 'watt-hours', 'energy', 'MJ', whToJ(PACK.Wh) / 1e6, [[PACK.Wh * 60 / 1e6, 'minutes-not-hours'], [PACK.Wh / 3600 / 1e6 * 1e6, 'divided']]);
q('pw-kwh', 4, 'watt-hours', 'energy', 'kWh', PACK.Wh * 10 / 1000, [[PACK.Wh * 10, 'kilo-slip'], [PACK.Wh / 1000, 'one-day']]);
q('pw-ah', 4, 'watt-hours', 'charge', 'Ah', 500 / 36, [[500 * 36, 'multiplied'], [36 / 500, 'inverted-ratio']]);
q('pw-range', 4, 'range', 'length', 'km', PACK.Wh / WH_PER_KM, [[PACK.Wh * WH_PER_KM, 'multiplied'], [WH_PER_KM / PACK.Wh, 'inverted-ratio']]);
ch('pw-range-why', 4, 'range');
q('pw-runtime', 4, 'range', 'time', 'h', PACK.Wh / RATED_W, [[PACK.Wh * RATED_W, 'multiplied'], [PACK.Wh / PEAK_W, 'peak-for-rated']]);
q('pw-climb-mech', 4, 'motor-climb', 'power', 'W', P_CLIMB, [[M_RIDE * g * V_CLIMB * GRADE, 'tan-for-sin'], [M_RIDE * g * V_CLIMB, 'forgot-grade']]);
q('pw-rider', 4, 'motor-climb', 'power', 'W', P_CLIMB - RATED_W, [[P_CLIMB, 'same-value'], [P_CLIMB + RATED_W, 'added']]);
q('pw-motor-elec', 4, 'motor-climb', 'power', 'W', P_ELEC, [[RATED_W * EFF, 'efficiency-backwards'], [RATED_W, 'same-value']]);
q('pw-motor-i', 4, 'motor-climb', 'current', 'A', I_CLIMB, [[I_RATED, 'forgot-efficiency'], [P_ELEC * PACK.V, 'multiplied']]);
q('pw-charge-750', 4, 'watt-hours', 'power', 'W', 750 / 6, [[750 * 6, 'multiplied'], [6 / 750, 'inverted-ratio']]);
q('pw-charge-500', 4, 'watt-hours', 'power', 'W', 500 / 3, [[500 * 3, 'multiplied'], [500 / 6, 'wrong-time']]);
q('pw-charge-fast', 4, 'watt-hours', 'power', 'W', 250 / 1, [[500 / 3, 'average-for-first'], [500, 'whole-battery']]);
wr('pw-write', 4, 'motor-climb');
q('kc-pw-1', 4, 'electric-power', 'power', 'W', pI2R(2.0, 6.0), [[2.0 * 6.0, 'forgot-square']]);
q('kc-pw-2', 4, 'watt-hours', 'energy', 'kJ', whToJ(2.5) / 1000, [[2.5 * 60 / 1000, 'minutes-not-hours']]);
q('kc-pw-3', 4, 'range', 'length', 'km', 600 / 15, [[600 * 15, 'multiplied']]);
q('kc-pw-4', 4, 'motor-climb', 'power', 'W', 180 / 0.75, [[180 * 0.75, 'efficiency-backwards']]);

// Lesson 5: Motor Bench (magnetism-and-induction)
ch('mt-rhr', 5, 'magnetic-field');
q('mt-cable-b', 5, 'magnetic-field', 'magnetic field', 'μT', uT(wireB(I_PEAK, 0.010)), [[uT(MU0 * I_PEAK / 0.010), 'forgot-2pi'], [uT(wireB(I_PEAK, 1.0)), 'cm-not-m']]);
q('mt-cable-2cm', 5, 'magnetic-field', 'magnetic field', 'μT', uT(wireB(I_PEAK, 0.020)), [[uT(wireB(I_PEAK, 0.010)) / 4, 'inverse-square'], [uT(wireB(I_PEAK, 0.010)), 'same-value']]);
q('mt-sensor-hz', 5, 'magnetic-field', 'frequency', 'Hz', F_PULSE, [[CUT_KMH / CIRC, 'kmh-not-ms'], [kmh(CUT_KMH) * CIRC, 'multiplied']]);
q('mt-sensor-t', 5, 'magnetic-field', 'time', 'ms', 1000 / F_PULSE, [[F_PULSE * 1000 / 1000, 'same-value'], [1000 * CIRC / CUT_KMH, 'kmh-not-ms']]);
ch('mt-honest', 5, 'magnetic-field');
q('mt-force', 5, 'motor-principle', 'force', 'mN', wireF(I_COIL, COIL.side, COIL.B) * 1000, [[I_COIL * COIL.side / COIL.B * 1000, 'divided'], [I_COIL * 5.0 * COIL.B * 1000, 'cm-not-m']]);
q('mt-force-angle', 5, 'motor-principle', 'force', 'mN', wireF(I_COIL, COIL.side, COIL.B, 30) * 1000, [[I_COIL * COIL.side * COIL.B * Math.cos(Math.PI / 6) * 1000, 'cos-for-sin'], [wireF(I_COIL, COIL.side, COIL.B) * 1000, 'same-value']]);
q('mt-torque', 5, 'motor-principle', 'torque', 'N·m', coilTorque(COIL.N, I_COIL, COIL.A, COIL.B), [[coilTorque(COIL.N, I_COIL, 20, COIL.B), 'cm2-not-m2'], [coilTorque(1, I_COIL, COIL.A, COIL.B), 'forgot-turns']]);
ch('mt-switch', 5, 'motor-principle');
ch('mt-brushless', 5, 'motor-principle');
q('mt-faraday', 5, 'induction', 'voltage', 'mV', mV(faraday(100, 4.0e-5, 0.010)), [[mV(faraday(1, 4.0e-5, 0.010)), 'forgot-turns'], [mV(100 * 4.0e-5 * 0.010), 'multiplied']]);
ch('mt-faraday-slow', 5, 'induction');
ch('mt-lenz', 5, 'induction');
q('mt-backemf', 5, 'induction', 'current', 'A', motorI(BACK.V, BACK.emf, BACK.R), [[BACK.V / BACK.R, 'forgot-back-emf'], [(BACK.V + BACK.emf) / BACK.R, 'added-emf']]);
ch('mt-start', 5, 'induction');
q('mt-gen-peak', 5, 'generators', 'voltage', 'V', genPeak(GEN.N, GEN.A, GEN.B, GEN.w), [[genPeak(GEN.N, GEN.A, GEN.B, 1), 'forgot-omega'], [genPeak(GEN.N, GEN.A, GEN.B, GEN.w / (2 * Math.PI)), 'f-for-omega']]);
ch('mt-gen-double', 5, 'generators');
q('mt-dynamo-i', 5, 'generators', 'current', 'mA', DYN_W / DYN_V * 1000, [[DYN_W * DYN_V * 1000, 'multiplied'], [DYN_V / DYN_W * 1000, 'inverted-ratio']]);
q('mt-dynamo-r', 5, 'generators', 'resistance', 'Ω', DYN_V ** 2 / DYN_W, [[DYN_V / DYN_W, 'forgot-square'], [DYN_W / DYN_V ** 2, 'inverted-ratio']]);
q('mt-regen-wh', 5, 'generators', 'energy', 'Wh', E_DESC_WH, [[E_DESC_J, 'joules-for-wh'], [M_RIDE * DESCENT / 3600, 'forgot-g']]);
q('mt-regen-pct', 5, 'generators', 'number', '%', E_DESC_WH / PACK.Wh * 100, [[E_DESC_WH / PACK.Wh, 'forgot-100'], [PACK.Wh / E_DESC_WH, 'ratio-upside-down']]);
ch('mt-regen-claim', 5, 'generators');
wr('mt-write', 5, 'generators');
q('kc-mt-1', 5, 'magnetic-field', 'magnetic field', 'μT', uT(wireB(20, 0.050)), [[uT(MU0 * 20 / 0.050), 'forgot-2pi']]);
q('kc-mt-2', 5, 'motor-principle', 'force', 'mN', wireF(8.0, 0.10, 0.50) * 1000, [[8.0 * 0.10 / 0.50 * 1000, 'divided']]);
ch('kc-mt-3', 5, 'induction');
ch('kc-mt-4', 5, 'generators');

// Lesson 6: Radio Check (electromagnetic-waves)
ch('rd-order', 6, 'spectrum');
ch('rd-band', 6, 'spectrum');
q('rd-ble-lambda', 6, 'em-wave-speed', 'length', 'cm', lambda(BLE_MID) * 100, [[C_LIGHT / 2.44 * 100, 'ghz-not-hz'], [BLE_MID / C_LIGHT * 100, 'inverted-ratio']]);
q('rd-gps-lambda', 6, 'em-wave-speed', 'length', 'cm', lambda(GPS_L1) * 100, [[C_LIGHT / 1575.42 * 100, 'mhz-not-hz'], [GPS_L1 / C_LIGHT * 100, 'inverted-ratio']]);
q('rd-led-f', 6, 'em-wave-speed', 'frequency', 'THz', F_LED / 1e12, [[C_LIGHT / LED_NM / 1e12, 'nm-not-m'], [LED_NM * 1e-9 / C_LIGHT / 1e12, 'inverted-ratio']]);
ch('rd-same-speed', 6, 'em-wave-speed');
q('rd-photon', 6, 'wave-particle', 'energy', 'eV', EV_LED, [[H_EV * F_LED / 1e12, 'thz-not-hz'], [H_EV / F_LED, 'divided']]);
ch('rd-in-range', 6, 'wave-particle');
ch('rd-red-blue', 6, 'wave-particle');
ch('rd-which-model', 6, 'wave-particle');
q('rd-ble-photon', 6, 'wave-particle', 'energy', 'μeV', photonEv(BLE_MID) * 1e6, [[photonEv(2.44) * 1e6, 'ghz-not-hz'], [photonEv(BLE_MID) * 1e3, 'micro-slip']]);
q('rd-channels', 6, 'em-devices', 'number', 'channels', Math.round((BLE_HI - BLE_LO) / BLE_STEP) + 1, [[(BLE_HI - BLE_LO) / BLE_STEP, 'fencepost']]);
ch('rd-hop', 6, 'em-devices');
ch('rd-gps-device', 6, 'em-devices');
ch('rd-energy-device', 6, 'em-devices');
wr('rd-write', 6, 'em-devices');
q('kc-rd-1', 6, 'em-wave-speed', 'length', 'cm', lambda(900e6) * 100, [[C_LIGHT / 900 * 100, 'mhz-not-hz']]);
ch('kc-rd-2', 6, 'spectrum');
q('kc-rd-3', 6, 'wave-particle', 'energy', 'eV', photonEv(freqOf(500e-9)), [[photonEv(freqOf(500e-9)) / 1e12, 'thz-not-hz']]);
ch('kc-rd-4', 6, 'em-devices');

// ---------------- Engineer benches (optional) and the Engineer challenge ----------------
const E = [];
const e = (id, lesson, skill, kind, unit, key, traps = []) => E.push({ id, lesson, skill, kind, unit, key, traps });
// L1
{ const qa = 2.0e-12, qt = 1.0e-12, xA = 0, xB = 2.0e-3, x = 0.5e-3;
  const net = coulomb(qa, qt, x - xA) - coulomb(qa, qt, xB - x);
  e('e-pt-net', 1, 'coulombs-law', 'force', 'nN', nN(net), [[nN(coulomb(qa, qt, x - xA) + coulomb(qa, qt, xB - x)), 'added-opposing'], [nN(coulomb(qa, qt, x - xA)), 'one-neighbour']]); }
{ // E = 0 between +1 pC and +4 pC, 3.0 mm apart: x²/(3−x)² = 1/4 → x = 1.0 mm from the 1 pC grain
  const d = 3.0, ratio = 4; const x = d / (1 + Math.sqrt(ratio));
  ok('e-pt-zero: fields cancel', Math.abs(fieldPoint(1e-12, x * 1e-3) - fieldPoint(4e-12, (d - x) * 1e-3)) < 1e-6);
  e('e-pt-zero', 1, 'electric-field', 'length', 'mm', x, [[d / (1 + ratio), 'forgot-root'], [d - x, 'wrong-side']]); }
e('e-pt-gun-electrons', 1, 'charge', 'number', '× 10¹⁴ per second', GUN_I / E_CH / 1e14, [[GUN_I * E_CH, 'multiplied'], [GUN_V / E_CH / 1e14, 'volt-for-amp']]);
// L2
e('e-hn-al-area', 2, 'resistance', 'area', 'mm²', A_THICK * RHO_AL / RHO_CU * 1e6, [[A_THICK * RHO_CU / RHO_AL * 1e6, 'inverted-ratio'], [2.5, 'same-value']]);
e('e-hn-drop-pct', 2, 'ohms-law', 'number', '%', ohmV(I_PEAK, R_THIN) / PACK.V * 100, [[ohmV(I_PEAK, R_THIN) / PACK.V, 'forgot-100'], [ohmV(I_PEAK, R_THICK) / PACK.V * 100, 'wrong-cable']]);
e('e-hn-climb-ah', 2, 'current', 'charge', 'Ah', I_CLIMB * 40 / 60, [[I_CLIMB * 40, 'minutes-not-hours'], [I_RATED * 40 / 60, 'forgot-efficiency']]);
// L3
e('e-pk-mixed', 3, 'equivalent-resistance', 'resistance', 'Ω', parallel(series(4.0, 8.0), 36), [[series(4.0, 8.0, 36), 'all-series'], [series(4.0, parallel(8.0, 36)), 'wrong-grouping']]);
{ const p4 = packOf(10, 4); e('e-pk-sag4p', 3, 'battery-pack', 'voltage', 'mV', mV(I_PEAK * p4.r), [[mV(I_PEAK * PACK.r), 'same-value'], [mV(I_PEAK * R_CELL * 4 / 10), 'inverted-ratio']]); }
e('e-pk-terminal-power', 3, 'battery-pack', 'power', 'W', terminal(PACK.V, I_PEAK, PACK.r) * I_PEAK, [[PEAK_W + pI2R(I_PEAK, PACK.r), 'added-loss'], [pI2R(I_PEAK, PACK.r), 'loss-for-delivered']]);
// L4
const CLIMB_H = 300, SLOPE_LEN = CLIMB_H / sind(C.bankAngleOfGrade(GRADE)), CLIMB_T = SLOPE_LEN / V_CLIMB, CLIMB_WH = P_ELEC * CLIMB_T / 3600;
e('e-pw-climb-wh', 4, 'motor-climb', 'energy', 'Wh', CLIMB_WH, [[RATED_W * CLIMB_T / 3600, 'forgot-efficiency'], [P_ELEC * (CLIMB_H / GRADE / V_CLIMB) / 3600, 'horizontal-for-slope']]);
e('e-pw-climbs', 4, 'range', 'number', 'climbs', Math.floor(PACK.Wh / CLIMB_WH), [[Math.ceil(PACK.Wh / CLIMB_WH), 'rounded-up']]);
e('e-pw-loss-pct', 4, 'electric-power', 'number', '%', (pI2R(I_PEAK, PACK.r) + pI2R(I_PEAK, R_THICK)) / PEAK_W * 100, [[pI2R(I_PEAK, PACK.r) / PEAK_W * 100, 'forgot-cable'], [(pI2R(I_PEAK, PACK.r) + pI2R(I_PEAK, R_THIN)) / PEAK_W * 100, 'wrong-cable']]);
// L5
e('e-mt-pair', 5, 'magnetic-field', 'magnetic field', 'μT', 2 * uT(wireB(I_PEAK, 0.005)), [[0.001, 'cancel-everywhere'], [uT(wireB(I_PEAK, 0.005)), 'one-wire']]);
e('e-mt-regen40', 5, 'generators', 'number', '%', 0.40 * E_DESC_WH / PACK.Wh * 100, [[E_DESC_WH / PACK.Wh * 100, 'forgot-losses'], [0.40 * 100, 'share-for-pack']]);
e('e-mt-us', 5, 'magnetic-field', 'frequency', 'Hz', pulseHz(mph(US_MPH), CIRC), [[US_MPH / CIRC, 'mph-not-ms'], [pulseHz(kmh(US_MPH), CIRC), 'kmh-for-mph']]);
// L6
e('e-rd-photons', 6, 'wave-particle', 'number', '× 10¹⁸ per second', 1.0 / (EV_LED * E_CH) / 1e18, [[1.0 / EV_LED / 1e18, 'ev-not-j'], [EV_LED * E_CH * 1e18, 'inverted-ratio']]);
e('e-rd-band-mm', 6, 'em-wave-speed', 'length', 'mm', (lambda(BLE_LO) - lambda(BLE_HI)) * 1000, [[(lambda(BLE_LO) - lambda(BLE_HI)) * 100, 'cm-for-mm'], [lambda(BLE_HI - BLE_LO) * 1000, 'lambda-of-difference']]);
e('e-rd-ratio', 6, 'spectrum', 'number', '× 10⁵', F_LED / BLE_MID / 1e5, [[BLE_MID / F_LED * 1e5, 'inverted-ratio'], [F_LED / BLE_MID / 1e4, 'power-slip']]);
// the challenge: the T-36 XL (10S6P)
const XL = packOf(10, 6), M_XL = M_RIDE + (XL.kg - PACK.kg);
const XL_CLIMB = climbPower(M_XL, V_CLIMB, GRADE), XL_DESC_WH = M_XL * g * DESCENT / 3600;
e('ch-wh', 7, 'battery-pack', 'energy', 'Wh', XL.Wh, [[PACK.Wh, 'same-value'], [CELL_V * 10 * CELL_AH, 'forgot-parallel']]);
e('ch-r', 7, 'battery-pack', 'resistance', 'mΩ', mOhm(XL.r), [[mOhm(PACK.r), 'same-value'], [mOhm(R_CELL * 6 / 10), 'inverted-ratio']]);
e('ch-sag', 7, 'battery-pack', 'voltage', 'mV', mV(I_PEAK * XL.r), [[mV(I_PEAK * PACK.r), 'same-value']]);
e('ch-heat', 7, 'electric-power', 'power', 'W', pI2R(I_PEAK, XL.r), [[pI2R(I_PEAK, PACK.r), 'same-value'], [I_PEAK * XL.r, 'forgot-square']]);
e('ch-rider', 7, 'motor-climb', 'power', 'W', XL_CLIMB - RATED_W, [[P_CLIMB - RATED_W, 'same-mass'], [XL_CLIMB, 'forgot-motor']]);
e('ch-range', 7, 'range', 'length', 'km', XL.Wh / WH_PER_KM, [[PACK.Wh / WH_PER_KM, 'same-value'], [XL.Wh * WH_PER_KM, 'multiplied']]);
e('ch-charge', 7, 'watt-hours', 'time', 'h', XL.Wh / (500 / 3), [[XL.Wh / 125, 'wrong-rate'], [(500 / 3) / XL.Wh, 'inverted-ratio']]);
e('ch-regen', 7, 'generators', 'number', '%', XL_DESC_WH / XL.Wh * 100, [[E_DESC_WH / PACK.Wh * 100, 'same-value'], [XL_DESC_WH / XL.Wh, 'forgot-100']]);
ok('challenge: XL pack heavier by 0.70 kg', Math.abs(XL.kg - PACK.kg - 0.70) < 1e-9);

// ---------------- checks on every keyed item ----------------
const LESSON_TOPIC = { 1: ['charge', 'coulombs-law', 'electric-field', 'potential-difference'], 2: ['current', 'ohms-law', 'resistance'], 3: ['series', 'parallel', 'equivalent-resistance', 'battery-pack'], 4: ['electric-power', 'watt-hours', 'range', 'motor-climb'], 5: ['magnetic-field', 'motor-principle', 'induction', 'generators'], 6: ['spectrum', 'em-wave-speed', 'wave-particle', 'em-devices'] };
const ALL_SKILLS = Object.values(LESSON_TOPIC).flat();
ok('23 skills', ALL_SKILLS.length === 23);
for (const s of ALL_SKILLS) ok('skill practised in the core: ' + s, Q.some(i => i.skill === s));
const SHELL = ['start', 'board', 'missions', 'final', 'extension', 'report'];
const ids = new Set();
for (const it of [...Q, ...E]) {
  ok('id unique: ' + it.id, !ids.has(it.id)); ids.add(it.id);
  ok('id lowercase: ' + it.id, /^[a-z0-9-]+$/.test(it.id));
  if (it.lesson <= 6) ok('skill in lesson topic: ' + it.id, LESSON_TOPIC[it.lesson].includes(it.skill));
  else ok('challenge skill is a unit skill: ' + it.id, ALL_SKILLS.includes(it.skill));
  ok('not a shell route: ' + it.id, !SHELL.includes(it.id));
  if (it.key === undefined) continue;
  ok('finite key: ' + it.id, Number.isFinite(it.key) && it.key > 0, it.key);
  ok('key at least 1 in its unit: ' + it.id, it.key >= 1 - 1e-9, it.key);
  ok('3-figure rounding in window: ' + it.id, inWin(sig3(it.key), it.key), [sig3(it.key), it.key]);
  for (const [t, code] of it.traps) ok('trap outside window: ' + it.id + ' ' + code, !inWin(t, it.key), [t, it.key]);
}
// choice items: every one is written in A7 with exactly one right option (checked by end-of-line-choices.mjs, A10.3)
// kit examples under answer boxes (quantity.js KIND_EXAMPLES, and the new kinds proposed in B2), in the unit noted
const EXAMPLES = { force: [[837, 'N']], energy: [[216, 'J']], power: [[157, 'W']], frequency: [[2.4, 'Hz']], time: [[0.40, 's']], length: [[6.10, 'm']], mass: [[75, 'kg']], torque: [[92.0, 'N·m']], area: [[15.0, 'cm²']],
  voltage: [[6.0, 'V']], current: [[0.012, 'A']], resistance: [[47, 'Ω']], charge: [[2.5e-9, 'C']], 'electric field': [[250e3, 'N/C']], 'magnetic field': [[48e-6, 'T']] };
const TO_SI = { nN: 1e-9, mN: 1e-3, N: 1, J: 1, kJ: 1e3, MJ: 1e6, Wh: 3600, kWh: 3.6e6, eV: E_CH, 'μeV': E_CH * 1e-6, W: 1, Hz: 1, THz: 1e12, s: 1, ms: 1e-3, h: 3600, m: 1, cm: 0.01, mm: 1e-3, km: 1000, kg: 1, 'N·m': 1, 'mm²': 1e-6, 'cm²': 1e-4,
  V: 1, mV: 1e-3, A: 1, mA: 1e-3, 'Ω': 1, 'mΩ': 1e-3, C: 1, Ah: 3600, 'N/C': 1, 'kN/C': 1e3, T: 1, 'μT': 1e-6 };
// compared in b's unit (b is the keyed item whose box applies): a in that unit sits in b's window, or b in a's window
const sameUnitWin = (a, ua, b, ub) => { const aB = a * TO_SI[ua] / TO_SI[ub]; return inWin(aB, b) || inWin(b, aB); };
for (const it of [...Q, ...E]) if (it.key !== undefined && EXAMPLES[it.kind]) for (const [v, u] of EXAMPLES[it.kind]) {
  ok('key is not its kind example: ' + it.id, !sameUnitWin(v, u, it.key, it.unit), [it.key, it.unit, v, u]);
}
for (const it of [...Q, ...E]) if (it.unit && !['number'].includes(it.kind)) ok('unit known: ' + it.id + ' ' + it.unit, TO_SI[it.unit] !== undefined);

// ---------------- worked examples (A6): none may repeat a bank answer of its lesson, nor a final round ----------------
const WORKED = [
  ['L1 Coulomb, OpenStax Ex 18.1', 1, 'force', coulomb(E_CH, E_CH, 0.530e-10), 'N'],
  ['L1 field of 2.0 pC at 2.0 mm', 1, 'electric field', fieldPoint(2e-12, 2e-3) / 1e3, 'kN/C'],
  ['L1 5.0 C through 3.6 V', 1, 'energy', energyQV(5.0, 3.6), 'J'],
  ['L2 OpenStax Ex 20.1', 2, 'current', currentQt(720, 4.00), 'A'],
  ['L2 24 V across 5.0 Ω', 2, 'current', ohmI(24, 5.0), 'A'],
  ['L2 aluminium 2.0 m, 1.0 mm²', 2, 'resistance', mOhm(wireR(RHO_AL, 2.0, 1.0e-6)), 'mΩ'],
  ['L3 OpenStax Ex 21.1 series', 3, 'resistance', series(1, 6, 13), 'Ω'],
  ['L3 OpenStax Ex 21.2 parallel', 3, 'resistance', parallel(1, 6, 13), 'Ω'],
  ['L3 13S3P volts', 3, 'voltage', CELL_V * 13, 'V'],
  ['L3 13S3P Ah', 3, 'charge', CELL_AH * 3, 'Ah'],
  ['L3 13S3P Wh', 3, 'energy', CELL_V * 13 * CELL_AH * 3, 'Wh'],
  ['L3 12 V, 0.10 Ω at 10 A', 3, 'voltage', terminal(12, 10, 0.10), 'V'],
  ['L4 500 W at 48 V', 4, 'current', 500 / 48, 'A'],
  ['L4 10 A in 0.050 Ω', 4, 'power', pI2R(10, 0.050), 'W'],
  ['L4 500 Wh in MJ', 4, 'energy', whToJ(500) / 1e6, 'MJ'],
  ['L4 500 Wh at 25 Wh/km', 4, 'length', 500 / 25, 'km'],
  ['L4 220 W at 80%', 4, 'power', 220 / 0.80, 'W'],
  ['L5 OpenStax Ex 22.4', 5, 'force', wireF(20.0, 0.0500, 1.50) * 1000, 'mN'],
  ['L5 10 A at 2.0 cm', 5, 'magnetic field', uT(wireB(10, 0.020)), 'μT'],
  ['L5 OpenStax Ex 23.1', 5, 'voltage', faraday(1, (0.250 - 0.0500) * Math.PI * 0.0600 ** 2, 0.100) * 1000, 'mV'],
  ['L5 OpenStax Ex 23.4', 5, 'voltage', genPeak(200, Math.PI * 0.0500 ** 2, 1.25, 104.7), 'V'],
  ['L6 phone 1.9 GHz (F37)', 6, 'length', lambda(1.9e9) * 100, 'cm'],
  ['L6 600 nm frequency', 6, 'frequency', freqOf(600e-9) / 1e12, 'THz'],
  ['L6 600 nm photon', 6, 'energy', photonEv(freqOf(600e-9)), 'eV'],
];
for (const [label, lesson, kind, val, unit] of WORKED)
  for (const it of Q.filter(i => i.lesson === lesson && i.kind === kind && i.key !== undefined))
    ok(`worked "${label}" differs from ${it.id}`, !sameUnitWin(val, unit, it.key, it.unit), [val, unit, it.key, it.unit]);

// ---------------- practice sheets ----------------
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(Math.round(x * 1000) / 1000); return r; };
const sheets = {};
sheets['p-pt-force'] = [];
for (const a of [1, 2, 3]) for (const b of [1, 2, 4]) for (const r of [0.5, 1.0, 1.5, 2.0])
  sheets['p-pt-force'].push({ ask: `${a} pC & ${b} pC, ${r} mm`, unit: 'nN', key: nN(coulomb(a * 1e-12, b * 1e-12, r * 1e-3)), traps: [[nN(kC * a * b * 1e-24 / (r * 1e-3)), 'forgot-square'], [nN(kC * a * b * 1e-24 / (r * r)), 'mm-not-m']] });
sheets['p-hn-ohm'] = [];
for (const V of [12, 24, 36, 48]) for (const R of [2, 3, 4, 6, 8, 12])
  sheets['p-hn-ohm'].push({ ask: `${V} V across ${R} Ω`, unit: 'A', key: ohmI(V, R), traps: [[V * R, 'multiplied'], ...(V === R ? [] : [[R / V, 'inverted-ratio']])] });
sheets['p-pk-pack'] = [];
for (const s of [7, 10, 13, 14]) for (const p of [2, 3, 4, 5, 6]) {
  const pk = packOf(s, p);
  sheets['p-pk-pack'].push({ ask: `${s}S${p}P`, unit: 'Wh', key: pk.Wh, traps: [[CELL_V * s * CELL_AH, 'forgot-parallel'], [CELL_V * CELL_AH * p, 'forgot-series'], [CELL_V * CELL_AH * (s + p), 'added-sp']] });
}
sheets['p-pw-current'] = [];
for (const Pw of [150, 250, 350, 500, 600, 750]) for (const V of [24, 36, 48])
  sheets['p-pw-current'].push({ ask: `${Pw} W at ${V} V`, unit: 'A', key: Pw / V, traps: [[Pw * V, 'multiplied'], [V / Pw, 'inverted-ratio']] });
sheets['p-mt-wire'] = [];
for (const I of [5, 10, 15, 20]) for (const r of [0.5, 1, 2, 4])
  sheets['p-mt-wire'].push({ ask: `${I} A at ${r} cm`, unit: 'μT', key: uT(wireB(I, r / 100)), traps: [[uT(MU0 * I / (r / 100)), 'forgot-2pi'], [uT(wireB(I, r)), 'cm-not-m']] });
sheets['p-rd-lambda'] = [];
for (const f of [0.5, 0.9, 1.2, 1.5, 1.8, 2.0, 2.4, 2.5, 3.0, 5.0, 5.8])
  sheets['p-rd-lambda'].push({ ask: `${f} GHz`, unit: 'cm', key: lambda(f * 1e9) * 100, traps: [[C_LIGHT / f * 100, 'ghz-not-hz'], [f * 1e9 / C_LIGHT * 100, 'inverted-ratio']] });
for (const [name, items] of Object.entries(sheets)) {
  ok('sheet count >= 10: ' + name, items.length >= 10, items.length);
  for (const it of items) {
    ok(name + ' finite: ' + it.ask, Number.isFinite(it.key) && it.key > 0, it.key);
    ok(name + ' at least 1: ' + it.ask, it.key >= 1 - 1e-9, it.key);
    ok(name + ' rounding in window: ' + it.ask, inWin(sig3(it.key), it.key));
    for (const [t, code] of it.traps) ok(name + ' trap outside: ' + it.ask + ' ' + code, !inWin(t, it.key), [t, it.key]);
  }
}

// ---------------- final rounds ----------------
const F = [
  ['f-pt-force', 1, 'coulombs-law', 'force', 'nN', [[4, 3, 1.5], [2, 5, 2.5], [6, 1, 1.2], [3, 3, 2.0]].map(([a, b, r]) => ({ given: `${a} pC & ${b} pC, ${r} mm`, key: nN(coulomb(a * 1e-12, b * 1e-12, r * 1e-3)), traps: [[nN(kC * a * b * 1e-24 / (r * 1e-3)), 'forgot-square'], [nN(coulomb(a * 1e-12, b * 1e-12, r * 1e-3)) * r, 'linear-distance']] }))],
  ['f-pt-energy', 1, 'potential-difference', 'energy', 'J', [[3.0, 36], [5.0, 48], [12, 3.6], [2.0, 42]].map(([qq, V]) => ({ given: `${qq} C through ${V} V`, key: energyQV(qq, V), traps: [[V / qq, 'divided'], [qq + V, 'added']] }))],
  ['f-hn-ohm', 2, 'ohms-law', 'current', 'A', [[36, 9.0], [48, 16], [24, 3.2], [12, 1.5]].map(([V, R]) => ({ given: `${V} V across ${R} Ω`, key: ohmI(V, R), traps: [[V * R, 'multiplied'], [R / V, 'inverted-ratio']] }))],
  ['f-hn-res', 2, 'resistance', 'resistance', 'mΩ', [[2.0, 1.5], [0.80, 4.0], [1.2, 0.75], [3.0, 2.5]].map(([L, Amm]) => ({ given: `copper ${L} m, ${Amm} mm²`, key: mOhm(wireR(RHO_CU, L, Amm * 1e-6)), traps: [[mOhm(RHO_CU * Amm * 1e-6 / L) + 0, 'inverted-ratio'], [mOhm(RHO_CU * L / Amm), 'mm2-not-m2']] }))],
  ['f-pk-eq', 3, 'equivalent-resistance', 'resistance', 'Ω', [[10, 40], [12, 4.0], [45, 30], [14, 35]].map(([a, b]) => ({ given: `${a} Ω ∥ ${b} Ω`, key: parallel(a, b), traps: [[series(a, b), 'series-for-parallel'], [1 / a + 1 / b, 'forgot-invert']] }))],
  ['f-pk-pack', 3, 'battery-pack', 'energy', 'Wh', [[13, 4], [7, 3], [14, 5], [10, 3]].map(([s, p]) => ({ given: `${s}S${p}P`, key: packOf(s, p).Wh, traps: [[CELL_V * s * CELL_AH, 'forgot-parallel'], [CELL_V * CELL_AH * (s + p), 'added-sp']] }))],
  ['f-pw-current', 4, 'electric-power', 'current', 'A', [[500, 36], [350, 48], [720, 36], [450, 24]].map(([Pw, V]) => ({ given: `${Pw} W at ${V} V`, key: Pw / V, traps: [[Pw * V, 'multiplied'], [V / Pw, 'inverted-ratio']] }))],
  ['f-pw-climb', 4, 'motor-climb', 'power', 'W', [[300, 0.80], [240, 0.75], [180, 0.90], [270, 0.85]].map(([Pm, ef]) => ({ given: `${Pm} W out at ${Math.round(ef * 100)}%`, key: Pm / ef, traps: [[Pm * ef, 'efficiency-backwards'], [Pm, 'same-value']] }))],
  ['f-mt-field', 5, 'magnetic-field', 'magnetic field', 'μT', [[12, 1.5], [25, 2.0], [8.0, 0.80], [30, 4.0]].map(([I, r]) => ({ given: `${I} A at ${r} cm`, key: uT(wireB(I, r / 100)), traps: [[uT(MU0 * I / (r / 100)), 'forgot-2pi'], [uT(wireB(I, r)), 'cm-not-m']] }))],
  ['f-mt-emf', 5, 'induction', 'voltage', 'mV', [[50, 60, 20], [200, 15, 10], [120, 25, 15], [80, 45, 30]].map(([N, phi, ms]) => ({ given: `${N} turns, ${phi} μWb in ${ms} ms`, key: mV(faraday(N, phi * 1e-6, ms * 1e-3)), traps: [[mV(faraday(1, phi * 1e-6, ms * 1e-3)), 'forgot-turns'], [mV(N * phi * 1e-6 * ms * 1e-3) + 0.0001, 'multiplied']] }))],
  ['f-rd-lambda', 6, 'em-wave-speed', 'length', 'cm', [[868e6, '868 MHz'], [5.8e9, '5.8 GHz'], [1.2e9, '1.2 GHz'], [3.5e9, '3.5 GHz']].map(([f, lab]) => ({ given: lab, key: lambda(f) * 100, traps: [[f / C_LIGHT * 100, 'inverted-ratio'], [lambda(f), 'm-for-cm']] }))],
  ['f-rd-photon', 6, 'wave-particle', 'energy', 'eV', [620, 410, 530, 700].map(nm => ({ given: `${nm} nm`, key: photonEv(freqOf(nm * 1e-9)), traps: [[photonEv(freqOf(nm * 1e-9)) / 1e12, 'thz-not-hz'], [H_EV * nm, 'wavelength-for-f']] }))],
];
ok('final: 12 items, 2 per lesson', F.length === 12 && [1, 2, 3, 4, 5, 6].every(l => F.filter(f => f[1] === l).length === 2));
ok('final: 12 distinct skills', new Set(F.map(f => f[2])).size === 12);
for (let r = 0; r < 4; r++) {
  const round = F.map(([id, lesson, skill, kind, unit, rows]) => ({ id, lesson, skill, kind, unit, ...rows[r] }));
  for (const it of round) {
    const R = 'ABCD'[r];
    ok(`round ${R} ${it.id} finite and ≥ 1`, Number.isFinite(it.key) && it.key >= 1, it.key);
    ok(`round ${R} ${it.id} rounding`, inWin(sig3(it.key), it.key));
    for (const [t, code] of it.traps) ok(`round ${R} ${it.id} trap ${code}`, !inWin(t, it.key), [t, it.key]);
    for (const [label, , kind, val, unit] of WORKED) if (kind === it.kind) ok(`round ${R} ${it.id} not worked "${label}"`, !sameUnitWin(val, unit, it.key, it.unit), [val, it.key]);
    for (const other of Q.filter(o => o.lesson === it.lesson && o.kind === it.kind && o.key !== undefined))
      ok(`round ${R} ${it.id} not in window of ${other.id}`, !sameUnitWin(it.key, it.unit, other.key, other.unit), [it.key, other.key]);
    if (EXAMPLES[it.kind]) for (const [v, u] of EXAMPLES[it.kind]) ok(`round ${R} ${it.id} not the kind example`, !sameUnitWin(v, u, it.key, it.unit));
  }
  for (const a of round) for (const b of round) if (a !== b && a.kind === b.kind) ok(`round ${'ABCD'[r]} ${a.id} vs ${b.id} apart`, !sameUnitWin(a.key, a.unit, b.key, b.unit), [a.key, b.key]);
}

// ---------------- the brief's proposed classroom numbers, recomputed (§6) ----------------
const BRIEF = [
  ['grains 1.0 pC each at 1.0 mm: 8.99e-9 N', coulomb(1e-12, 1e-12, 1e-3), 8.99e-9],
  ['electron through 100 kV: 1.60e-14 J', E_CH * GUN_V, 1.60e-14],
  ['pack 2.72 MJ', whToJ(PACK.Wh), 2.72e6],
  ['peak 16.7 A', I_PEAK, 16.7], ['sag 0.67 V', I_PEAK * PACK.r, 0.667], ['pack heat 11.1 W', pI2R(I_PEAK, PACK.r), 11.1],
  ['cable 6.88 mΩ', R_THICK, 6.88e-3], ['cable 1.9 W', pI2R(I_PEAK, R_THICK), 1.91], ['thin 34.4 mΩ', R_THIN, 34.4e-3], ['thin 9.6 W', pI2R(I_PEAK, R_THIN), 9.56],
  ['climb about 436 W', P_CLIMB, 436], ['312.5 W electrical', P_ELEC, 312.5], ['about 8.7 A', I_CLIMB, 8.68],
  ['125 W', 750 / 6, 125], ['167 W', 500 / 3, 167], ['250 W', 250, 250],
  ['B = 3.3e-4 T at 1.0 cm', wireB(I_PEAK, 0.01), 3.33e-4],
  ['2.99 pulses per second', F_PULSE, 2.99], ['0.335 s', 1 / F_PULSE, 0.335],
  ['81.7 Wh', E_DESC_WH, 81.7], ['about 11%', E_DESC_WH / PACK.Wh * 100, 10.8],
  ['0.5 A', DYN_W / DYN_V, 0.5], ['12 Ω', DYN_V ** 2 / DYN_W, 12],
  ['12.3 cm', lambda(BLE_MID) * 100, 12.3], ['19.0 cm', lambda(GPS_L1) * 100, 19.0], ['6.67e14 Hz', F_LED, 6.67e14], ['2.76 eV', EV_LED, 2.76],
];
for (const [label, x, b] of BRIEF) ok('brief number agrees: ' + label, Math.abs(x - b) <= Math.abs(b) * 0.006, [x, b]);

if (VERBOSE) {
  console.log('MODEL');
  for (const [k, v] of Object.entries({ PACK_V: PACK.V, PACK_AH: PACK.Ah, PACK_WH: PACK.Wh, PACK_C: ahToC(PACK.Ah), PACK_J: whToJ(PACK.Wh), PACK_KG: PACK.kg, PACK_R: PACK.r, I_PEAK, I_RATED, V_TERM: terminal(PACK.V, I_PEAK, PACK.r), R_THICK, R_THIN, P_CLIMB, P_ELEC, I_CLIMB, E_DESC_J, E_DESC_WH, F_PULSE, F_LED, EV_LED, B_CABLE: wireB(I_PEAK, 0.01), TORQUE: coilTorque(COIL.N, I_COIL, COIL.A, COIL.B), GEN_PEAK: genPeak(GEN.N, GEN.A, GEN.B, GEN.w), SLOPE_LEN, CLIMB_T, CLIMB_WH, XL_WH: XL.Wh, XL_R: XL.r, XL_KG: XL.kg, M_XL, XL_CLIMB, XL_DESC_WH })) console.log('  ' + k + ' = ' + show(v));
  console.log('BANK');
  for (const it of Q) if (it.key !== undefined) console.log(`  ${it.id}  ${show(it.key)} ${it.unit}  (3 s.f. ${sig3(it.key)})` + (it.traps.length ? '  traps: ' + it.traps.map(([t, c]) => `${show(t)} ${c}`).join(' · ') : ''));
  console.log('ENGINEER');
  for (const it of E) console.log(`  ${it.id}  ${show(it.key)} ${it.unit}` + (it.traps.length ? '  traps: ' + it.traps.map(([t, c]) => `${show(t)} ${c}`).join(' · ') : ''));
  console.log('WORKED');
  for (const [label, , , v, u] of WORKED) console.log(`  ${label} -> ${show(v)} ${u}`);
  console.log('SHEETS');
  for (const [n, items] of Object.entries(sheets)) console.log(`  ${n}: ${items.length} items; first ${items[0].ask} = ${show(items[0].key)} ${items[0].unit}; last ${items.at(-1).ask} = ${show(items.at(-1).key)} ${items.at(-1).unit}`);
  console.log('FINAL');
  for (const [id, , , , unit, rows] of F) console.log(`  ${id}: ` + rows.map((x, r) => `${'ABCD'[r]} ${x.given} -> ${show(x.key)} ${unit}`).join(' | '));
  console.log(`COUNTS  bank ${Q.length} (keyed ${Q.filter(i => i.key !== undefined).length}, choice ${Q.filter(i => i.kind === 'choice').length}, written ${Q.filter(i => i.kind === 'written').length}) · engineer ${E.length}`);
}
console.log(`Checks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
```

### A10.2 The script's output

Run with `--show`:

```
MODEL
  PACK_V = 36
  PACK_AH = 21
  PACK_WH = 756
  PACK_C = 75600
  PACK_J = 2722000
  PACK_KG = 3.5
  PACK_R = 0.04
  I_PEAK = 16.67
  I_RATED = 6.944
  V_TERM = 35.33
  R_THICK = 0.00688
  R_THIN = 0.0344
  P_CLIMB = 436.1
  P_ELEC = 312.5
  I_CLIMB = 8.681
  E_DESC_J = 294000
  E_DESC_WH = 81.67
  F_PULSE = 2.986
  F_LED = 666700000000000
  EV_LED = 2.76
  B_CABLE = 0.0003333
  TORQUE = 1.2
  GEN_PEAK = 4
  SLOPE_LEN = 2022
  CLIMB_T = 674.1
  CLIMB_WH = 58.52
  XL_WH = 907.2
  XL_R = 0.03333
  XL_KG = 4.2
  M_XL = 100.7
  XL_CLIMB = 439.2
  XL_DESC_WH = 82.24
BANK
  pt-electrons  18.75 million  (3 s.f. 18.8)  traps: 4.8e-25 multiplied · 1.875 power-slip
  pt-force  53.94 nN  (3 s.f. 53.9)  traps: 0.05394 forgot-square · 0.00005394 mm-not-m · 8.99 k-for-f
  pt-double  13.49 nN  (3 s.f. 13.5)  traps: 26.97 linear-distance · 53.94 same-value
  pt-field-calc  26.97 kN/C  (3 s.f. 27)  traps: 0.02697 forgot-square · 26970 kilo-slip
  pt-field-force  400 nN  (3 s.f. 400)  traps: 1e+26 divided · 0.4 kilo-slip
  pt-energy  90 J  (3 s.f. 90)  traps: 14.4 divided · 36 same-value
  pt-big-energy  1.44 MJ  (3 s.f. 1.44)  traps: 0.001111 divided · 1440 kilo-slip
  kc-pt-1  22.47 nN  (3 s.f. 22.5)  traps: 0.04495 forgot-square
  kc-pt-3  300 kN/C  (3 s.f. 300)  traps: 2.7e-18 multiplied
  kc-pt-4  14.4 J  (3 s.f. 14.4)  traps: 0.9 divided
  hn-current  15 A  (3 s.f. 15)  traps: 540 multiplied · 0.06667 inverted-ratio
  hn-ah-c  75600 C  (3 s.f. 75600)  traps: 1260 minutes-not-hours · 21 same-value
  hn-time  2 h  (3 s.f. 2)  traps: 220.5 multiplied · 3.858e-8 inverted-ratio
  hn-ohm-i  2 A  (3 s.f. 2)  traps: 648 multiplied · 0.5 inverted-ratio
  hn-ohm-r  8 Ω  (3 s.f. 8)  traps: 18 multiplied · 0.125 inverted-ratio
  hn-res-thick  6.88 mΩ  (3 s.f. 6.88)  traps: 0.00000688 mm2-not-m2 · 4.3e-11 inverted-ratio
  hn-ohm-v  114.7 mV  (3 s.f. 115)  traps: 2422000 divided · 114700 milli-slip
  hn-res-thin  34.4 mΩ  (3 s.f. 34.4)  traps: 1.376 inverse-area · 6.88 same-value
  hn-res-al  10.6 mΩ  (3 s.f. 10.6)  traps: 6.88 same-value · 0.0000106 mm2-not-m2
  hn-res-long  13.76 mΩ  (3 s.f. 13.8)  traps: 3.44 inverse-length · 27.52 squared-length
  kc-hn-1  12 A  (3 s.f. 12)  traps: 7500 multiplied
  kc-hn-2  30 V  (3 s.f. 30)  traps: 4.8 divided
  kc-hn-4  48 Ω  (3 s.f. 48)  traps: 12 multiplied
  pk-real-wh  482.4 Wh  (3 s.f. 482)  traps: 0.3722 divided · 49.4 added
  pk-real-cell  3.35 Ah  (3 s.f. 3.35)  traps: 53.6 multiplied · 1.34 series-for-parallel
  pk-v  36 V  (3 s.f. 36)  traps: 3.6 parallel-for-series · 180 all-cells
  pk-ah  21 Ah  (3 s.f. 21)  traps: 4.2 series-for-parallel · 210 all-cells
  pk-wh  756 Wh  (3 s.f. 756)  traps: 75.6 forgot-series · 151.2 forgot-parallel
  pk-mass  3.5 kg  (3 s.f. 3.5)  traps: 0.7 forgot-parallel · 3500 g-not-kg
  pk-ser-req  12 Ω  (3 s.f. 12)  traps: 2.667 parallel-for-series
  pk-ser-i  3 A  (3 s.f. 3)  traps: 13.5 sum-currents · 9 one-resistor
  pk-ser-v  24 V  (3 s.f. 24)  traps: 36 full-voltage · 12 wrong-resistor
  pk-par-req  4 Ω  (3 s.f. 4)  traps: 18 series-for-parallel · 0.25 forgot-invert
  pk-par-i  3 A  (3 s.f. 3)  traps: 6 wrong-branch · 9 total-for-branch
  pk-par-total  9 A  (3 s.f. 9)  traps: 2 series-for-parallel · 6 one-branch
  pk-int-r  40 mΩ  (3 s.f. 40)  traps: 1000 all-series · 200 forgot-parallel · 10 inverted-ratio
  pk-sag  35.33 V  (3 s.f. 35.3)  traps: 36.67 added-sag · 0.6667 sag-for-v
  pk-cell-i  3.333 A  (3 s.f. 3.33)  traps: 1.667 series-splits-current · 0.3333 all-cells
  kc-pk-1  15 Ω  (3 s.f. 15)  traps: 3.6 parallel-for-series
  kc-pk-2  6 Ω  (3 s.f. 6)  traps: 25 series-for-parallel
  kc-pk-3  50.4 V  (3 s.f. 50.4)  traps: 3.6 parallel-for-series
  pw-rated-i  6.944 A  (3 s.f. 6.94)  traps: 9000 multiplied · 0.144 inverted-ratio
  pw-peak-i  16.67 A  (3 s.f. 16.7)  traps: 21600 multiplied · 0.06 inverted-ratio
  pw-pack-heat  11.11 W  (3 s.f. 11.1)  traps: 0.6667 forgot-square · 6944 divided
  pw-cable-thick  1.911 W  (3 s.f. 1.91)  traps: 114.7 forgot-square · 1911 milli-slip
  pw-cable-thin  9.556 W  (3 s.f. 9.56)  traps: 1.911 same-value · 0.3822 inverse-area
  pw-wh-j  2.722 MJ  (3 s.f. 2.72)  traps: 0.04536 minutes-not-hours · 0.21 divided
  pw-kwh  7.56 kWh  (3 s.f. 7.56)  traps: 7560 kilo-slip · 0.756 one-day
  pw-ah  13.89 Ah  (3 s.f. 13.9)  traps: 18000 multiplied · 0.072 inverted-ratio
  pw-range  37.8 km  (3 s.f. 37.8)  traps: 15120 multiplied · 0.02646 inverted-ratio
  pw-runtime  3.024 h  (3 s.f. 3.02)  traps: 189000 multiplied · 1.26 peak-for-rated
  pw-climb-mech  436.1 W  (3 s.f. 436)  traps: 441 tan-for-sin · 2940 forgot-grade
  pw-rider  186.1 W  (3 s.f. 186)  traps: 436.1 same-value · 686.1 added
  pw-motor-elec  312.5 W  (3 s.f. 313)  traps: 200 efficiency-backwards · 250 same-value
  pw-motor-i  8.681 A  (3 s.f. 8.68)  traps: 6.944 forgot-efficiency · 11250 multiplied
  pw-charge-750  125 W  (3 s.f. 125)  traps: 4500 multiplied · 0.008 inverted-ratio
  pw-charge-500  166.7 W  (3 s.f. 167)  traps: 1500 multiplied · 83.33 wrong-time
  pw-charge-fast  250 W  (3 s.f. 250)  traps: 166.7 average-for-first · 500 whole-battery
  kc-pw-1  24 W  (3 s.f. 24)  traps: 12 forgot-square
  kc-pw-2  9 kJ  (3 s.f. 9)  traps: 0.15 minutes-not-hours
  kc-pw-3  40 km  (3 s.f. 40)  traps: 9000 multiplied
  kc-pw-4  240 W  (3 s.f. 240)  traps: 135 efficiency-backwards
  mt-cable-b  333.3 μT  (3 s.f. 333)  traps: 2094 forgot-2pi · 3.333 cm-not-m
  mt-cable-2cm  166.7 μT  (3 s.f. 167)  traps: 83.33 inverse-square · 333.3 same-value
  mt-sensor-hz  2.986 Hz  (3 s.f. 2.99)  traps: 10.75 kmh-not-ms · 16.15 multiplied
  mt-sensor-t  334.9 ms  (3 s.f. 335)  traps: 2.986 same-value · 93.04 kmh-not-ms
  mt-force  600 mN  (3 s.f. 600)  traps: 937.5 divided · 60000 cm-not-m
  mt-force-angle  300 mN  (3 s.f. 300)  traps: 519.6 cos-for-sin · 600 same-value
  mt-torque  1.2 N·m  (3 s.f. 1.2)  traps: 12000 cm2-not-m2 · 0.024 forgot-turns
  mt-faraday  400 mV  (3 s.f. 400)  traps: 4 forgot-turns · 0.04 multiplied
  mt-backemf  8 A  (3 s.f. 8)  traps: 72 forgot-back-emf · 136 added-emf
  mt-gen-peak  4 V  (3 s.f. 4)  traps: 0.1 forgot-omega · 0.6366 f-for-omega
  mt-dynamo-i  500 mA  (3 s.f. 500)  traps: 18000 multiplied · 2000 inverted-ratio
  mt-dynamo-r  12 Ω  (3 s.f. 12)  traps: 2 forgot-square · 0.08333 inverted-ratio
  mt-regen-wh  81.67 Wh  (3 s.f. 81.7)  traps: 294000 joules-for-wh · 8.333 forgot-g
  mt-regen-pct  10.8 %  (3 s.f. 10.8)  traps: 0.108 forgot-100 · 9.257 ratio-upside-down
  kc-mt-1  80 μT  (3 s.f. 80)  traps: 502.7 forgot-2pi
  kc-mt-2  400 mN  (3 s.f. 400)  traps: 1600 divided
  rd-ble-lambda  12.3 cm  (3 s.f. 12.3)  traps: 12300000000 ghz-not-hz · 813.3 inverted-ratio
  rd-gps-lambda  19.04 cm  (3 s.f. 19)  traps: 19040000 mhz-not-hz · 525.1 inverted-ratio
  rd-led-f  666.7 THz  (3 s.f. 667)  traps: 6.667e-7 nm-not-m · 1.5e-27 inverted-ratio
  rd-photon  2.76 eV  (3 s.f. 2.76)  traps: 2.76e-12 thz-not-hz · 6.21e-30 divided
  rd-ble-photon  10.1 μeV  (3 s.f. 10.1)  traps: 1.01e-8 ghz-not-hz · 0.0101 micro-slip
  rd-channels  40 channels  (3 s.f. 40)  traps: 39 fencepost
  kc-rd-1  33.33 cm  (3 s.f. 33.3)  traps: 33330000 mhz-not-hz
  kc-rd-3  2.484 eV  (3 s.f. 2.48)  traps: 2.484e-12 thz-not-hz
ENGINEER
  e-pt-net  63.93 nN  traps: 79.91 added-opposing · 71.92 one-neighbour
  e-pt-zero  1 mm  traps: 0.6 forgot-root · 2 wrong-side
  e-pt-gun-electrons  6.25 × 10¹⁴ per second  traps: 1.6e-23 multiplied · 6250000000 volt-for-amp
  e-hn-al-area  3.852 mm²  traps: 1.623 inverted-ratio · 2.5 same-value
  e-hn-drop-pct  1.593 %  traps: 0.01593 forgot-100 · 0.3185 wrong-cable
  e-hn-climb-ah  5.787 Ah  traps: 347.2 minutes-not-hours · 4.63 forgot-efficiency
  e-pk-mixed  9 Ω  traps: 48 all-series · 10.55 wrong-grouping
  e-pk-sag4p  833.3 mV  traps: 666.7 same-value · 133.3 inverted-ratio
  e-pk-terminal-power  588.9 W  traps: 611.1 added-loss · 11.11 loss-for-delivered
  e-pw-climb-wh  58.52 Wh  traps: 46.81 forgot-efficiency · 57.87 horizontal-for-slope
  e-pw-climbs  12 climbs  traps: 13 rounded-up
  e-pw-loss-pct  2.17 %  traps: 1.852 forgot-cable · 3.444 wrong-cable
  e-mt-pair  1333 μT  traps: 0.001 cancel-everywhere · 666.7 one-wire
  e-mt-regen40  4.321 %  traps: 10.8 forgot-losses · 40 share-for-pack
  e-mt-us  3.844 Hz  traps: 8.598 mph-not-ms · 2.388 kmh-for-mph
  e-rd-photons  2.264 × 10¹⁸ per second  traps: 3.623e-19 ev-not-j · 0.4416 inverted-ratio
  e-rd-band-mm  3.928 mm  traps: 0.3928 cm-for-mm · 3846 lambda-of-difference
  e-rd-ratio  2.732 × 10⁵  traps: 0.366 inverted-ratio · 27.32 power-slip
  ch-wh  907.2 Wh  traps: 756 same-value · 151.2 forgot-parallel
  ch-r  33.33 mΩ  traps: 40 same-value · 12 inverted-ratio
  ch-sag  555.6 mV  traps: 666.7 same-value
  ch-heat  9.259 W  traps: 11.11 same-value · 0.5556 forgot-square
  ch-rider  189.2 W  traps: 186.1 same-mass · 439.2 forgot-motor
  ch-range  45.36 km  traps: 37.8 same-value · 18140 multiplied
  ch-charge  5.443 h  traps: 7.258 wrong-rate · 0.1837 inverted-ratio
  ch-regen  9.065 %  traps: 10.8 same-value · 0.09065 forgot-100
WORKED
  L1 Coulomb, OpenStax Ex 18.1 -> 8.193e-8 N
  L1 field of 2.0 pC at 2.0 mm -> 4.495 kN/C
  L1 5.0 C through 3.6 V -> 18 J
  L2 OpenStax Ex 20.1 -> 180 A
  L2 24 V across 5.0 Ω -> 4.8 A
  L2 aluminium 2.0 m, 1.0 mm² -> 53 mΩ
  L3 OpenStax Ex 21.1 series -> 20 Ω
  L3 OpenStax Ex 21.2 parallel -> 0.8041 Ω
  L3 13S3P volts -> 46.8 V
  L3 13S3P Ah -> 12.6 Ah
  L3 13S3P Wh -> 589.7 Wh
  L3 12 V, 0.10 Ω at 10 A -> 11 V
  L4 500 W at 48 V -> 10.42 A
  L4 10 A in 0.050 Ω -> 5 W
  L4 500 Wh in MJ -> 1.8 MJ
  L4 500 Wh at 25 Wh/km -> 20 km
  L4 220 W at 80% -> 275 W
  L5 OpenStax Ex 22.4 -> 1500 mN
  L5 10 A at 2.0 cm -> 100 μT
  L5 OpenStax Ex 23.1 -> 22.62 mV
  L5 OpenStax Ex 23.4 -> 205.6 V
  L6 phone 1.9 GHz (F37) -> 15.79 cm
  L6 600 nm frequency -> 500 THz
  L6 600 nm photon -> 2.07 eV
SHEETS
  p-pt-force: 36 items; first 1 pC & 1 pC, 0.5 mm = 35.96 nN; last 3 pC & 4 pC, 2 mm = 26.97 nN
  p-hn-ohm: 24 items; first 12 V across 2 Ω = 6 A; last 48 V across 12 Ω = 4 A
  p-pk-pack: 20 items; first 7S2P = 211.7 Wh; last 14S6P = 1270 Wh
  p-pw-current: 18 items; first 150 W at 24 V = 6.25 A; last 750 W at 48 V = 15.63 A
  p-mt-wire: 16 items; first 5 A at 0.5 cm = 200 μT; last 20 A at 4 cm = 100 μT
  p-rd-lambda: 11 items; first 0.5 GHz = 60 cm; last 5.8 GHz = 5.172 cm
FINAL
  f-pt-force: A 4 pC & 3 pC, 1.5 mm -> 47.95 nN | B 2 pC & 5 pC, 2.5 mm -> 14.38 nN | C 6 pC & 1 pC, 1.2 mm -> 37.46 nN | D 3 pC & 3 pC, 2 mm -> 20.23 nN
  f-pt-energy: A 3 C through 36 V -> 108 J | B 5 C through 48 V -> 240 J | C 12 C through 3.6 V -> 43.2 J | D 2 C through 42 V -> 84 J
  f-hn-ohm: A 36 V across 9 Ω -> 4 A | B 48 V across 16 Ω -> 3 A | C 24 V across 3.2 Ω -> 7.5 A | D 12 V across 1.5 Ω -> 8 A
  f-hn-res: A copper 2 m, 1.5 mm² -> 22.93 mΩ | B copper 0.8 m, 4 mm² -> 3.44 mΩ | C copper 1.2 m, 0.75 mm² -> 27.52 mΩ | D copper 3 m, 2.5 mm² -> 20.64 mΩ
  f-pk-eq: A 10 Ω ∥ 40 Ω -> 8 Ω | B 12 Ω ∥ 4 Ω -> 3 Ω | C 45 Ω ∥ 30 Ω -> 18 Ω | D 14 Ω ∥ 35 Ω -> 10 Ω
  f-pk-pack: A 13S4P -> 786.2 Wh | B 7S3P -> 317.5 Wh | C 14S5P -> 1058 Wh | D 10S3P -> 453.6 Wh
  f-pw-current: A 500 W at 36 V -> 13.89 A | B 350 W at 48 V -> 7.292 A | C 720 W at 36 V -> 20 A | D 450 W at 24 V -> 18.75 A
  f-pw-climb: A 300 W out at 80% -> 375 W | B 240 W out at 75% -> 320 W | C 180 W out at 90% -> 200 W | D 270 W out at 85% -> 317.6 W
  f-mt-field: A 12 A at 1.5 cm -> 160 μT | B 25 A at 2 cm -> 250 μT | C 8 A at 0.8 cm -> 200 μT | D 30 A at 4 cm -> 150 μT
  f-mt-emf: A 50 turns, 60 μWb in 20 ms -> 150 mV | B 200 turns, 15 μWb in 10 ms -> 300 mV | C 120 turns, 25 μWb in 15 ms -> 200 mV | D 80 turns, 45 μWb in 30 ms -> 120 mV
  f-rd-lambda: A 868 MHz -> 34.56 cm | B 5.8 GHz -> 5.172 cm | C 1.2 GHz -> 25 cm | D 3.5 GHz -> 8.571 cm
  f-rd-photon: A 620 nm -> 2.003 eV | B 410 nm -> 3.029 eV | C 530 nm -> 2.343 eV | D 700 nm -> 1.774 eV
COUNTS  bank 132 (keyed 86, choice 40, written 6) · engineer 26
Checks: 2803 passed, 0 failed.
```

### A10.3 The choice check

`end-of-line-choices.mjs` (scratchpad, beside the key script) reads this spec's A7 tables with the key script and its output, and checks:
- every id in the script (keyed, choice, written, Engineer, challenge, final) has an A7 row, and no id repeats except in the final rounds table
- every `choice` row has one answer and exactly three wrong options separated by " / ", each with its own feedback and a code, distinct and none equal to the answer (40 rows)
- every keyed answer in A7 agrees with the script's key (112: 86 core, 18 Engineer bench, 8 challenge)
- for every number item in the lessons and benches, hints 1 and 2 don't print the answer, and the prompt doesn't contain it

```
A7 rows 177, choice rows 40. Checks: 943 passed, 0 failed.
```

## A11. Sources

The brief's verified facts used here (accessed 2026-12-18 unless shown):

| # | Used for | Source |
|---|---|---|
| F1 | like and unlike charges (L1) | OpenStax, *College Physics 2e*, §18.3: https://openstax.org/books/college-physics-2e/pages/18-3-coulombs-law |
| F2 | the gun charges the powder; grounded parts create the field (L1) | "Powder Application", PPG: https://www.ppg.com/en-US/industrial-powder/about-powder/powder-application (no brand named in the lab) |
| F3 | grounding checked at start-up (L1) | Gema PG 2-A manual: https://www.gemapowdercoating.com/fileadmin/documents/User_Manuals/English/Guns/Automatic_Guns/PG2-AX-en.pdf |
| F4 | 100 kV, 100 µA, negative (L1) | Nordson Encore LT manual: https://emanuals.nordson.com/finishing/files/Powder/1626659.pdf |
| F5 | Coulomb's law, k, e, Example 18.1 (L1) | as F1 |
| F6 | E = F/q, E = kQ/r² (L1) | OpenStax §18.4: https://openstax.org/books/college-physics-2e/pages/18-4-electric-field-concept-of-a-field-revisited |
| F7 | field lines (L1) | OpenStax §18.5: https://openstax.org/books/college-physics-2e/pages/18-5-electric-field-lines-multiple-charges |
| F8 | voltage as energy per charge; eV (L1) | OpenStax §19.1: https://openstax.org/books/college-physics-2e/pages/19-1-electric-potential-energy-potential-difference |
| F9 | current; Example 20.1 (L2) | OpenStax §20.1: https://openstax.org/books/college-physics-2e/pages/20-1-current |
| F10 | the model cell's ratings (L3) | Molicel INR-21700-P42A: https://www.molicel.com/product/inr-21700-p42a/ (no brand named) |
| F11 | a real 10S4P pack (L3) | BMZ CONGER data sheet: https://bmz-group.com/media/attachments/2025/06/23/bmz-conger-data-sheet_en.pdf (no brand named) |
| F12 | Ohm's law (L2) | OpenStax §20.2: https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits |
| F13 | resistivity (L2) | OpenStax §20.3: https://openstax.org/books/college-physics-2e/pages/20-3-resistance-and-resistivity |
| F14 | series and parallel (L3) | OpenStax §21.1: https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel |
| F15 | emf, internal resistance (L3) | OpenStax §21.2: https://openstax.org/books/college-physics-2e/pages/21-2-electromotive-force-terminal-voltage |
| F16 | electrical power and kWh (L4) | OpenStax §20.4: https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy |
| F17 | real batteries' Wh; a 6-hour charge (L3, L4) | Bosch eBike Systems: https://www.bosch-ebike.com/en/products/batteries/powertube-compacttube (no brand named) |
| F18 | trail-centre charging points (L4, context) | *mbr*, 19 July 2023: https://www.mbr.co.uk/news/electric-bike-charging-points-installed-at-coed-y-brenin-trail-centre-428346 |
| F19 | a station's 3-hour and 1-hour figures (L4, challenge) | *E-MOUNTAINBIKE*, 24 Feb 2019: https://ebike-mtb.com/en/bosch-powerstation-uk/ |
| F20 | F = IlB sin θ; Example 22.4 (L5) | OpenStax §22.7: https://openstax.org/books/college-physics-2e/pages/22-7-magnetic-force-on-a-current-carrying-conductor |
| F21 | torque on a coil; switching (L5) | OpenStax §22.8: https://openstax.org/books/college-physics-2e/pages/22-8-torque-on-a-current-loop-motors-and-meters |
| F22 | B round a wire; μ₀ (L5) | OpenStax §22.9: https://openstax.org/books/college-physics-2e/pages/22-9-magnetic-fields-produced-by-currents-amperes-law |
| F23 | the brushless mid-drive (L5) | *Cyclingnews*, 14 June 2021: https://www.cyclingnews.com/features/how-do-electric-bikes-work |
| F24 | the regeneration claim (L5) | *Cyclingnews*, updated 27 June 2022: https://www.cyclingnews.com/features/do-electric-bikes-charge-when-you-pedal |
| F25 | speed-signal manipulation → limp-home (L5) | Bosch eBike Systems Help Center, error 524001: https://www.bosch-ebike.com/en/help-center/error/524001 (no brand named) |
| F26 | 2,326 mm circumference (L5) | Garmin Edge 830 manual (reused 2026-12-12): https://www8.garmin.com/manuals/webhelp/edge830/EN-US/GUID-DB0BC20A-DADF-41EB-A61C-14BEC158B43C.html |
| F27 | the EU 250 W / 25 km/h rule (L4, L5) | Regulation (EU) No 168/2013, Art. 2(2)(h) (reused 2026-12-12): https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32013R0168 |
| F28 | the US definition (L5 bench) | 15 U.S.C. § 2085(b): https://www.law.cornell.edu/uscode/text/15/2085 |
| F29 | UL 2849's tests (L3, context) | UL Standards & Engagement: https://ulse.org/news/ul-standards-engagement-e-scooter-e-bike-battery-fires-how-ul-2849-addresses-risk-electrical-shock/ |
| F30 | Faraday and Lenz; Example 23.1 (L5) | OpenStax §23.2: https://openstax.org/books/college-physics-2e/pages/23-2-faradays-law-of-induction-lenzs-law |
| F31 | generators; Example 23.4 (L5) | OpenStax §23.5: https://openstax.org/books/college-physics-2e/pages/23-5-electric-generators |
| F32 | back emf (L5) | OpenStax §23.6: https://openstax.org/books/college-physics-2e/pages/23-6-back-emf |
| F33 | powder-coating careers (L1, careers) | O*NET 51-9124.00: https://www.onetonline.org/link/summary/51-9124.00 |
| F34 | the 6 V / 3 W hub dynamo (L5) | SON hub dynamos: https://nabendynamo.de/en/products/hub-dynamos/for-thru-axles/ (no brand named) |
| F35 | Bluetooth LE's band and channels (L6) | Bluetooth SIG: https://www.bluetooth.com/learn-about-bluetooth/tech-overview/ |
| F36 | GPS L1 (L6) | GPS SPS Performance Standard, 5th ed.: https://www.gps.gov/sites/default/files/2025-07/2020-SPS-performance-standard.pdf |
| F37 | c = fλ, the spectrum (L6) | OpenStax §24.3: https://openstax.org/books/college-physics-2e/pages/24-3-the-electromagnetic-spectrum |
| F38 | E = hf, visible photons' eV (L6) | OpenStax §29.3: https://openstax.org/books/college-physics-2e/pages/29-3-photon-energies-and-the-electromagnetic-spectrum |
| F41 | E-Enduro battery changes (L4, context) | UCI MTB World Series: https://www.ucimtbworldseries.com/news/what-is-e-enduro |
| F42–F44 | careers | O*NET [17-2071.00](https://www.onetonline.org/link/summary/17-2071.00), [17-3023.00](https://www.onetonline.org/link/summary/17-3023.00), [49-3091.00](https://www.onetonline.org/link/summary/49-3091.00) (F44 reused 2026-12-04) |

**Standards:** as listed in A2, read for earlier approved specs on the dates there; not re-read for this spec.

**Reference text for the lab's `REFS`:** OpenStax *College Physics 2e*, chapters 18–24 and 29, cited only (CC BY-NC-SA 4.0: no text or figures copied). Maker pages (F2–F4, F10, F11, F17, F23, F25, F34) are listed as sources with their links, never named in prompts or graded text.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab:** id `end-of-line`, route `learning-lab/end-of-line/`, on the kit's mission shell (`mountMissions`) with `levels` (Explore, Apply, Engineer; default Apply) and one `optional: true` mission (the challenge). Root class `.eol`. MTB styling.
- **Sport:** MTB (no `sport` field). Listed first on the six MTB Physics Unit 11 topic pages, and the Unit 11 card on the Physics course page. Mathlete Ski's Beacon Bench, when built, stays first on the Ski pages and appears under "Also in Skiing" on the MTB ones (and End of Line under "Also in MTB" on the Ski ones), as the existing cross-sport listing does.
- **Home topic:** `phys1.electrical-power` (the power budget is the unit's centre: open question 7 offers `phys1.electric-charge-and-field` instead).
- **Each topic → its lesson route** (none is a shell route: `start`, `board`, `missions`, `final`, `extension`, `report`):

| Topic | Route |
|---|---|
| `phys1.electric-charge-and-field` | `learning-lab/end-of-line/#paint` |
| `phys1.ohms-law` | `#harness` |
| `phys1.circuits` | `#pack` |
| `phys1.electrical-power` | `#power` |
| `phys1.magnetism-and-induction` | `#motor` |
| `phys1.electromagnetic-waves` | `#radio` |
| (Engineer challenge, optional) | `#xl` |

- **Topic hooks:** unchanged.
- **Assist Mode and Cycle Count:** unchanged; End of Line's references point to Assist Mode for torque and the legal limits.

## B2. Reuse

- **The kit, as it is:** the mission shell (`missions.js`) with `levels`, `levelBlock` and `optional` missions (Frame by Frame's pattern); `ask.js` question types (quantity, number, choice, written), hints, practice sheets, the final, the artifact and the report; `kinematics.js` (`G`); `circular.js` (`bankAngleOfGrade`); `waves.js` (`waveSpeed`, as a c = fλ cross-check); `plot.js` (the V–I plot; the spectrum strip's log axis); `controls.js`; `dom.js` (`el()`, `svg()`); the floating calculator; Lock In; Fresh start.
- **`lesson-kit/electric.js`** (pure; no DOM; names no lab or sport; its own `scripts/test-electric.mjs`):
  - **If Beacon Bench hasn't been built yet,** this build creates it with the exact API of Beacon Bench's spec (B2 and its A10.3 scratch copy), and Beacon Bench later uses it unchanged.
  - **Either way, End of Line adds** (all general, named for no lab):
    - constants `MU_0` (4π × 10⁻⁷, F22), `E_CHARGE` (1.60 × 10⁻¹⁹, F5), `H_EV` (4.14 × 10⁻¹⁵ eV·s, F38), `RESISTIVITY` `{ copper: 1.72e-8, aluminum: 2.65e-8 }` (F13)
    - `wireResistance(rho, L, A)`, `packInternalResistance(rCell, s, p)`, `terminalVoltage(emf, I, r)` (and `pack()` gains `r` when given `rCell`, without changing its current fields)
    - `wireField(I, r)`, `wireForce(I, L, B, deg = 90)`, `coilTorque(N, I, A, B, deg = 90)`, `generatorPeakEmf(N, A, B, omega)`, `motorCurrent(V, backEmf, R)`
    - `photonEnergyEv(f)`, `pulseRate(v, circumference)`, `heightEnergy(m, h, g)`
  - The climb's power uses `circular.bankAngleOfGrade` and m·g·v·sin θ in the lab's `logic/model.js` (Assist Mode's method), not a new kit function.
  - `test-electric.mjs` adds: the 10S5P pack (36 V, 21 Ah, 756 Wh, 0.040 Ω); terminal voltage at 16.7 A; OpenStax Examples 21.1–21.2, 22.4, 23.1 and 23.4; P = IV = I²R = V²/R on one resistor; `wireField(16.67, 0.01)` ≈ 3.33 × 10⁻⁴ T.
- **`quantity.js` gains units.** Beacon Bench's approved table (voltage, current, resistance, charge with Ah and mAh, Wh and kWh, mW, kHz and MHz, hours, A/m, N/C and V/m, mN and μN, Wb; µ → μ; the `only` option) is used as it is. **End of Line adds:**

| Kind | Units and factor to SI | Notes |
|---|---|---|
| force (exists) | `nn` 10⁻⁹, `nanonewton(s)` | nN; nothing else spells `nn` |
| resistance | **`mω`, `mohm`, `milliohm(s)` 10⁻³** | **A change to Beacon Bench's table**, which accepts neither mΩ nor MΩ because they lower-case alike. End of Line needs milliohms (the cables, the pack); megaohms are never asked in either lab, so `mω` reads as milliohm. Document it beside the table. Open question 6. |
| charge | `kc` 10³ | kC (`hn-ah-c` accepts 75.6 kC) |
| magnetic field (B, new kind) | `t` 1, `mt` 10⁻³, `μt`/`ut` 10⁻⁶, `tesla(s)` | separate from Beacon Bench's magnetic field strength H (A/m). `t` isn't used today. Example: "a magnetic field, e.g. 48 μT" (A10 checks no key equals it) |
| energy (exists) | `ev` 1.60 × 10⁻¹⁹, `kev` 1.60 × 10⁻¹⁶, `μev`/`uev` 1.60 × 10⁻²⁵, `electronvolt(s)` | MeV isn't accepted (`mev` would be ambiguous) |
| frequency (exists) | `ghz` 10⁹, `thz` 10¹², `gigahertz`, `terahertz` | |
| area (exists) | (mm² exists) | `e-hn-al-area` |
| current | (Beacon Bench's `ma`) | `mt-dynamo-i` in mA |

  - **Known clash, left as it is:** `j/c` is already a heat capacity (J/°C, Hot Rotor). A student typing "36 J/C" for a voltage would get `wrong-unit` with a heat-capacity message; no End of Line item asks a voltage in J/C, and its voltage boxes show "a voltage, e.g. 6.0 V". The implementer adds a check that the message is reasonable, or leaves it; recorded either way.
  - `nm` stays N·m (an energy), as today: no End of Line answer is typed in nanometres (wavelengths of light are given in prompts, and asked as THz or eV).
  - `KIND_EXAMPLES` for the new kind: "a magnetic field, e.g. 48 μT". `SHOW` adds nN, mΩ, kC, T, mT, μT, eV, keV, μeV, GHz, THz.
  - The implementer runs `unitOf` on every new spelling against the old table and records that none resolves to two kinds; `test-quantity.mjs` gains the conversions in B7 #3.
- **`only`** (Beacon Bench's option): `hn-ah-c` (C, kC), `pw-wh-j` (J, kJ, MJ), `pw-kwh` (kWh), `mt-regen-wh` (Wh, kWh).
- **Lab-only logic (`logic/`):** the T-36's numbers, the model coils, the XL, the question bank, the unlock table (B3), the video-space entries.
- **Reference labs:** Frame by Frame (levels, Engineer benches, the optional challenge), Good Vibrations and Hot Rotor (a mission-shell physics lab with its own kit module), Assist Mode (the grade method).

## B3. Interactive activity requirements

| Interactive | Controls (and keyboard) | Live updates | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| **Paint bench** (L1) | two grains 1–5 pC, + or −; distance 0.5–3.0 mm (sliders, arrow keys); booth probe (drag or arrow keys) | force arrows sized by the force and labelled "repel"/"attract" in words; field lines from the gun tip to the frame; the probe's arrow | `electric.coulombForce`, `pointChargeField` | 2 & 3 pC at 1.0 mm; at 2.0 mm; opposite signs | no | static arrows and lines |
| **Harness bench** (L2) | copper / aluminum; length 0.5–2.0 m; area 0.5–4.0 mm²; current 2–20 A; V–I tester "take a reading" | a voltmeter needle; a heat glow; V–I points | `wireResistance`, `ohmVoltage` | thick; thin; aluminum | no | glow drawn at its level, no pulse |
| **Pack builder and network board** (L3) | S 1–14 and P 1–6 (buttons, arrow keys); load off / rated / peak; 2–3 resistors 2–40 Ω; series / parallel / mixed | labelled meters for V, Ah, Wh, kg, r; a terminal-voltage needle; current arrows and voltage bars | `pack`, `packInternalResistance`, `terminalVoltage`, `series`, `parallel` | 10S5P; 10S4P; 4 + 8 Ω; 12 ∥ 6 Ω | no | static |
| **Power board** (L4) | draw rated / peak; cable thick / thin; grade 5–20%; speed 1.0–4.0 m/s; motor share 0–250 W; use 10–30 Wh/km | a three-part power bar; climb arrows; electrical-input arrow; a battery gauge on a distance axis | `powerIV`, `powerI2R`, `inputPower`, `bankAngleOfGrade` | the T-36's climb; flat | no | gauge at its end state |
| **Motor Bench** (L5): cable, wheel, motor, coil and generator, descent | current 0–20 A, distance 0.5–4 cm; wheel 5–30 km/h; coil current 0–20 A with "switch each half turn"; magnet in / out, turns 50–400, slow / medium / fast; generator ω 10–80 rad/s | field circles and a compass; a pulse strip with the 25 km/h line; the coil turning or rocking to rest; a centre-zero meter; an emf sine trace; the descent bar with illustrative loss shapes | `wireField`, `pulseRate`, `wireForce`, `coilTorque`, `faradayEmf`, `generatorPeakEmf`, `heightEnergy` | the T-36's peak; 25 km/h; switching off; 200 turns fast | no | the trace drawn whole; the coil shown at two positions; the meter at its peak |
| **Spectrum strip and radio check** (L6) | log frequency slider 100 MHz–1,000 THz (arrow keys jump between markers); three device tiles with two choices each | a drawn wave and its band name; ✓/✗ in words on the tiles | `wavelength`, `photonEnergyEv` | GPS; Bluetooth; blue LED | the tiles only (not tracked) | static wave |
| **Line Change** (challenge) | none beyond the answer boxes; a side-by-side T-36 / XL table that fills as parts are answered | the table | the same functions | — | the 8 parts | static |

- **No number before its question** (Beacon Bench's rule). A bench shows a value that an unanswered guided or check item of that lesson asks for only after the item is answered; until then the readout says "answer the question to unlock this reading". In particular: the paint bench at 2 & 3 pC, 1.0 and 2.0 mm, and the 3.0 pC field at 1.0 mm; the harness bench's thick, thin, aluminum and 2.0 m resistances and the 16.7 A drop; the pack builder's 36 V, 21 Ah, 756 Wh, 3.5 kg, 40 mΩ, 35.3 V and 3.33 A, and 10S4P's real-pack 482 Wh and 3.35 Ah; the network board's 12 Ω, 3.0 A, 24 V, 4.0 Ω, 6.0 A and 9.0 A; the power board's 6.94 and 16.7 A, the three heats, 436, 186, 312.5 W and 8.68 A, 37.8 km and 3.02 h; the motor bench's 333 and 167 μT, 2.99 Hz and 335 ms, 600 and 300 mN, 1.20 N·m, 400 mV, 8.0 A, 4.00 V, 81.7 Wh and 10.8%; the spectrum strip's 12.3 cm, 19.0 cm, 667 THz, 2.76 eV and 10.1 μeV. Presets never reproduce an unanswered item. The unlock rules live in one table in `logic/model.js`; the tests check each.
- **The wheel bench** draws a wheel, a magnet dot and a box labelled "speed sensor" with no shape, mounting, gap or wiring, and its pulse strip is computed only from the true model speed. It has no control that changes the signal.
- Every drawing comes from the model, and no drawing decides a result. Each bench states its model beside it, e.g. "Model cell 3.6 V, 4.2 Ah, 0.020 Ω · DC circuit · connectors and controller left out · g = 9.8 m/s²"; the descent board: "Ceiling only: m·g·h. The loss shapes are illustrative, not computed."

## B4. Progress, XP and reporting

- **Question kinds** (`end-of-line:<kind>`, lowercase): every id in A7 (core 132: 86 with number keys, 40 choices, 6 written), the six practice kinds, the 18 Engineer bench ids, the 9 challenge ids and the 12 final ids.
- **Skills:** each kind maps to the full skill id of its A7 "Skill" column (`phys1.<topic>.<skill>`). Practice kinds: `p-pt-force` → coulombs-law; `p-hn-ohm` → ohms-law; `p-pk-pack` → battery-pack; `p-pw-current` → electric-power; `p-mt-wire` → magnetic-field; `p-rd-lambda` → em-wave-speed.
- **Practice keys:** generated sheets get a question key (their numbers), so new numbers count as new questions.
- **Optional work** (Engineer benches, the challenge) is recorded like any item but never counts toward a lesson badge, the final or Line Certified, and an unanswered Engineer item isn't shown as missing on the core checklist. The tutor panel shows the student's level and an "Engineer" group.
- **`content/classes/activities.mjs`:** an `END_OF_LINE` map and the activity entry (type `lab`, status `live`, access `public`, home `phys1.electrical-power`, route, summary, objectives, stages for the six routes, minutes '4 hours (6 lessons)', tracking `{ gameId: 'end-of-line', questions: END_OF_LINE }`). Then `build-classes.mjs`, `build-catalog.mjs` and `build-mistakes.mjs` (every A8 code gets its plain name).
- **`supabase/rewards.sql`:** a `reward_activities` row for `end-of-line` ('End of Line', 'lab', 'phys1'), and `('end-of-line.final', 'end-of-line', 'End of Line: Line Certified', array[the 12 final ids])` in `reward_assessments`. Line Engineer is a lab badge; add it where badges are configured.
- **SQL for the owner to re-run** after the build: `supabase/curriculum.sql`, `supabase/catalog.sql`, `supabase/rewards.sql`, `supabase/mistakes.sql`.
- **`scripts/check-site.mjs`:** the `LABS` entry (`course: 'phys1'`), the B6 strings and their placements, the six topic → lesson links, the kit-coupling list (and `electric.js` in the kit's no-lab-names check), the brand and speed-sensor word checks (B6), and the video-space rule.
- **Knowledge base:** `build-knowledge-base.mjs`, and a row in `curriculum/mtb-research/used-concepts.md` (an e-MTB's electrical system on a factory line: powder coating as charge and fields, the main cable's resistance, a 10S5P pack as series and parallel with internal resistance, a power budget with heat, a climb and charging averages, the cable's field, the speed signal's honesty, a model motor and generator, the regeneration ceiling, and the radios and headlight on the spectrum).
- **The report:** accuracy by lesson, slips by misconception (grouped as A8), the written answers, the level, the Engineer group, and buttons to revisit.

## B5. Visual and accessibility requirements

- **Palette:** the site's dark lab palette. Attract/repel, series/parallel, information/energy and ✓/✗ always carry words or shapes, never colour alone.
- **Art:** original line drawings only: a conveyor and booth with a gun outline (no real gun's shape or markings), a cable on a test rig, a tray of plain cylinders as cells (no cell or pack maker's look), a fictional e-MTB side view labelled "Tarnwell T-36 (fictional)", a coil between two magnets, a wheel with a magnet dot and a plain "speed sensor" box, a phone, satellites and a headlight as icons. No photos, so no licensing question. No real brand's colours, logos or shapes.
- **Graphs:** the V–I plot and the spectrum strip's log axis by `plot.js`, with axis labels and units, a screen-reader description and a data-table alternative. The log axis is labelled in words ("each step is ten times").
- **Units in answer boxes:** each quantity box shows its kind (e.g. "a resistance, e.g. 47 Ω") and the prompt names the unit wanted wherever a prefix matters ("in nN", "in mΩ", "in μT").
- **The prefix card** (A3) is on every workbench and reachable by keyboard.
- **Levels:** the Level control and "Pick your level" card as in Frame by Frame; level panels are `<details>`, keyboard-operable.
- Everything else per `teaching-framework.md` §5: keyboard, labels, `aria-live` feedback, reduced motion, 390 px with no sideways scroll (wide drawings scroll inside their own box with a visible cue), 44 px targets, drawing labels at least 13 px at 390 px; each bench has a text description.
- **Video spaces** (`docs/VIDEO-SPACES.md`): seven, added to `learning-lab/video-spaces/spaces.js` with `lab('electricity-and-magnetism', 'end-of-line', […])` and `onPage: videoSpaces('end-of-line')` in `main.js`; the stylesheet in `index.html`. None shows charging, opening a battery, a sensor's mounting or anything about speed limits.

| Route | After | Title | Watch for (students) | Film idea (owner only) |
|---|---|---|---|---|
| `paint` | the charge card | Static you can see | What gets charged, and what is it attracted to? | A rider's jacket or a balloon picking up dust or hair after rubbing; or any clip of static attraction. |
| `harness` | the resistance card | Where the current goes | Which parts of the bike are joined by cables, and which cable carries the most? | Close up of an e-MTB's display and cables as the rider switches the bike on, with no panels opened. |
| `pack` | the pack card | One battery, many parts | If the light is switched off, does the motor still work? What does that tell you about how they're connected? | An e-MTB with its light and display on, the light switched off and on (the existing topic space's idea). |
| `power` | the motor-climb card | Power on a climb | Which run needs more power from the battery? How can you tell from the display? | The same climb in a low assist mode and a high one, with the display in view (the existing topic space's idea). |
| `motor` | the motor-principle card | The motor takes over | When does the motor start helping? What has to happen first? | Close up on the cranks and motor as a rider starts on a climb (the existing topic space's idea). |
| `radio` | the em-devices card | Signals without wires | What is sending a signal here, and what is receiving it? | A rider pairing a sensor or a phone with a bike computer, or riding at dusk with lights on (the existing topic space's idea). |
| `xl` | the challenge's given data | Two bikes, one climb | What's different about the two runs, and what would a bigger battery change? | Two riders on e-MTBs on the same climb, side by side. |

  The six `phys1.*` topic-page spaces for Unit 11 move into the lab, as `docs/VIDEO-SPACES.md` says. Space ids are permanent and store their video, so **before removing them the implementer asks the owner whether any of the six holds a video**; a filled one stays on its topic page (or its video is re-uploaded to the lab's space by the owner). Beacon Bench's six Ski spaces are unaffected. check-site's per-unit rule must pass with the lab's spaces.

## B6. Disclaimers to enforce

check-site must find all five strings, word for word, in the lab (straight apostrophes):
1. "The company, its people and its bike are fictional. Cell, pack, cable, motor and charging figures are model values for physics, not measurements of any product or recommended settings."
2. "Never open, rebuild, rewire or modify an e-bike battery, charger, motor or speed sensor. Lithium-ion packs can cause fires and electric shock. Charging and battery care follow the maker's instructions, and repairs belong to a trained dealer or mechanic."
3. "E-bike motors are limited by law (for example 250 W and 25 km/h in the EU). This lab explains why the speed signal matters. It gives no information on changing or getting round those limits, and tampering with a speed sensor is against the rules in many places and can be dangerous."
4. "The 100 kV powder gun is industrial equipment operated by trained staff. The numbers are physics, not instructions."
5. "Range, climbing and charging numbers are models, not predictions for any bike or ride."

**Where:**
- Disclaimer 1: the opening screen, the board and the Sign-Off Sheet.
- Disclaimer 2: the opening screen, every lesson page (Lessons 2–4 beside the pack and charging items), the pack builder and the Sign-Off Sheet.
- Disclaimer 3: Lesson 5 (above the speed-signal card, beside `mt-honest` and the wheel bench) and the Sign-Off Sheet.
- Disclaimer 4: Lesson 1 (the hook and the paint bench) and the Sign-Off Sheet.
- Disclaimer 5: Lesson 4 (the power board, beside `pw-range`, `pw-runtime` and the charging items), the challenge and the Sign-Off Sheet.

**Also enforced:**
- **No brand** in `logic/questions.js`, `logic/workbench.js`, any prompt or any drawing label: check-site fails if "Bosch", "PowerTube", "Molicel", "BMZ", "CONGER", "Nordson", "Encore", "Gema", "PPG", "SON", "Schmidt", "Garmin", "Shimano" or "Cyclingnews" appears outside the lab's `REFS`.
- **No speed-limit workaround words:** none of "tuning kit", "chip", "derestrict", "unlock the limit", "bypass", "remove the limit", "dongle", "fool the sensor", "move the magnet", "sensor gap" appears anywhere in the lab.

## B7. Acceptance criteria

1. Every A10 value is recomputed by `scripts/test-end-of-line.mjs` from the lab's model through `electric.js` (and `waves.js` for the c = fλ cross-check), and matches the A10.1 script's independent formulas.
2. `lesson-kit/electric.js` exists with Beacon Bench's API plus B2's additions, is pure, names no lab or sport, and `scripts/test-electric.mjs` passes (the B2 cases included).
3. `quantity.js` accepts every new unit in B2 and converts it: 53.9 nN is 0.0539 μN; 6.88 mΩ is 0.00688 Ω; 75.6 kC is 75,600 C; 333 μT is 0.333 mT; 2.76 eV is 4.42 × 10⁻¹⁹ J; 667 THz is 6.67 × 10¹⁴ Hz; 500 mA is 0.5 A. "8.68 W" for a current is `wrong-unit`; "21 Ah" for `hn-ah-c` is `other-unit`; every existing unit still parses as before (its test file passes, including a check that no spelling resolves to two kinds).
4. Every question in every lesson, practice sheet, Engineer bench, the challenge and every final round is well formed: it accepts its own answer (with its unit, and at its three-figure rounding), rejects every trap with the right code, and no trap sits in the answer's window. Every choice item has one right option and three wrong ones, each with its own feedback.
5. All 23 unit skills are tracked: `questionKinds()` covers every skill in A2, and `activities.mjs` maps every kind.
6. The six MTB topic pages link to the six routes with End of Line first; the Physics course page's Unit 11 card is End of Line.
7. No bench, readout, preset, worked example or chained prompt shows a number an unanswered item asks for (B3's unlock table, tested); no hint prints its own answer; no answer equals a number in its own prompt.
8. The level switch works as in Frame by Frame: Explore opens "In plain words", Engineer opens "Go deeper" and the bench; the core lesson, badges and final are the same at every level; the challenge is optional and listed after Lesson 6.
9. The five disclaimers appear where B6 says, and check-site enforces them; the brand and workaround-word checks pass; the wheel bench has no control that changes the speed signal.
10. The final: 12 items, four rounds with A7's numbers, pass at 10 of 12 first tries; the `end-of-line.final` row lists the 12 ids.
11. Every generated prompt uses "an" before 8, 11, 18 and 80 where it has an article (a test sweeps every sheet and round).
12. The Sign-Off Sheet prints on one Letter page in black from saved answers, with no recalculation, with disclaimers 1–5; the Engineer page prints only when the challenge is done.
13. Seven video spaces are in `spaces.js` for `end-of-line`; `test-video-spaces.mjs` and check-site's video rule pass; the topic-page spaces are handled as B5 says.
14. `node scripts/check-site.mjs` and every offline suite pass, including `test-quantity`, `test-electric` and `test-video-spaces`.
15. Accessibility: every interactive works by keyboard; graphs have descriptions and tables; feedback is announced; reduced motion shows static frames; no sideways page scroll at 390 px; touch targets ≥ 44 px.

## B8. Non-goals

- **Not repair, modification or charging instructions:** no opening, building, rewiring or servicing of any battery, charger, motor, cable or sensor; no charging procedure or battery-care advice (disclaimer 2). Packs and circuits are on-screen models.
- **Not a way round the law:** nothing on how a speed sensor works inside, where it or its magnet sits, sensor gaps, signals that could be changed, or any device or setting that changes assistance (disclaimer 3). The only speed-signal content is pulses → speed and why the signal must be honest.
- **Not riding, setup or buying advice:** no assist modes to use, no range planning for a real ride, no battery or motor recommendations (disclaimer 5). The XL comparison is physics, not a product choice.
- **Not industrial instruction:** no powder-coating settings or procedures (disclaimer 4).
- **Not a product review:** no maker named, ranked or pictured.
- **Not Cycle Count or Assist Mode:** no capacity fade or charge-cycle logs; no crank torque, gearing or pitch-over.
- **Not weather or lightning** (brief §10.6), and nothing from the runner-up's night races (F39, F40).
- **No mains electricity, AC theory (rms), capacitors, transformers or quantum theory beyond E = hf.**

---

## Open questions for the owner (Gate B)

1. **The names:** End of Line (lab id `end-of-line`), Tarnwell Cycles and the T-36 (a new fictional maker, the brief's default), Dele Okoro (they/them) and Tomas Ferrand (he/him), the **Sign-Off Sheet**, the badges (Field Reader, Harness Tester, Pack Builder, Power Budgeter, Motor Mind, Signal Checker), **Line Certified** and **Line Engineer**. OK? (The brief also offered continuing Halden Test Works or Ardoise Racing.)
2. **The brief's model numbers** (its open question 3), used as given: 10S5P of 3.6 V / 4.2 Ah cells; 0.020 Ω per cell; 2.5 and 0.5 mm² cable; 600 W peak; 100 kg, 3.0 m/s, 15%; 80% efficiency; a 300 m descent. All recompute correctly (A10). **One change:** the powder grains become 2.0 and 3.0 pC (53.9 nN), because the brief's 1.0 pC pair gives 8.99 nN, the same digits as k in the prompt. OK?
3. **New model numbers** this spec adds: the motor coil (50 turns, 20 cm², 0.80 T, 15 A), the generator coil (200 turns, 2.0 × 10⁻³ m², 0.25 T, 40 rad/s), the back-emf case (36 V, 32 V, 0.50 Ω), the test coil (100 turns, 4.0 × 10⁻⁵ Wb in 0.010 s), the gun-tip field (2.0 × 10⁵ N/C) and the 20 Wh/km use rate. OK?
4. **The paint-shop opening** (brief Q4) is kept, and **the speed-sensor mission** (brief Q5) is kept inside Lesson 5 as one card, two pulse items, one "why it must be honest" item and one optional US-limit pulse item, with disclaimer 3 and the workaround-word check. Keep both, or drop the speed signal entirely?
5. **Levels and Engineer work:** three levels (Explore, Apply, Engineer, default Apply), 18 optional Engineer bench items and the optional Line Change challenge (about 1½ hours more). Keep, cut the challenge only, or build the core without levels (like Good Vibrations)?
6. **The kit plan** (brief Q6): share Beacon Bench's `electric.js` and unit table, plus End of Line's additions (B2). One change to Beacon Bench's approved table: **mΩ is accepted (as milliohm)**, since this lab's cables and pack need it and neither lab asks for megaohms. OK?
7. **The home topic:** `phys1.electrical-power` (default) or `phys1.electric-charge-and-field` (the first lesson)?
8. **Final coverage:** 12 items cover 12 of 23 skills (two per lesson), passing at 10. Or a 14-item final passing at 12 (86%) to reach 14 skills?
9. **Video spaces:** seven (one per lesson plus the challenge). The six Unit 11 topic-page spaces move into the lab; if any already holds a video, say which, and it stays on its topic page.
