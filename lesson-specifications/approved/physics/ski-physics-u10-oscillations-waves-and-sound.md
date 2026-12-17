---
slug: ski-physics-u10-oscillations-waves-and-sound
sport: ski
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate B): "I approve on both", in answer to the summary of all 11 Ski Physics specs that asked to approve them "with the five cross-unit fixes above and the recommended defaults", and the Soft Landings addendum. Approved with: the five cross-unit fixes (Tabletop 4 ramp from Unit 2 in Unit 1; Unit 11 lift load within Unit 7''s 300 kW; skier masses labelled per person in cinder-peak.md; Rhea renamed Halvorsen; Unit 12 uses Unit 1''s uncertainty.js names), video spaces in Ski labs, planned Ski Lab tools kept separate, the proposed Ski wording and hooks, the proposed cinder-peak.md rows and kit additions, finals as drafted, and every other open question at its drafted default.'
previous: curriculum/ski-research/ski-physics-u10-oscillations-waves-and-sound.md
lab: chatter
---

# Lesson specification: Chatter

**Mathlete Ski · Physics · Unit 10: Oscillations, Waves, and Sound**

> Built from the approved research brief (`previous` above). Gate A was approved 2026-12-17 ("approve all 11 concepts, use Cinder Peak"): the brief's recommended concept, **Chatter: a ski vibration test day**, set at Cinder Peak (`curriculum/ski-research/cinder-peak.md`).
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md`, `curriculum/teaching-framework.md`, the physics rules in `product-specs/physicsCourseBlueprint.md` §3, and the Ski limits in `curriculum/ski-research/README.md`: no terrain or snow-safety decisions, no equipment settings (no DIN, wax, tuning, flex ratings or ski choice), no speed or technique advice.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F28 as used; F29–F31 are listed in A11). Every simplification cites an assumption (A1–A9).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Gate B consistency fix (2026-12-17): the haul rope's tension now comes from Unit 7 (120 kN slack side), replacing 75 kN.**
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **One test day at Cinder Peak.** The student is the **vibration analyst** for the Cinder Peak workshop (cinder-peak.md: "The workshop", the test bench for ski vibration). **Pip Moreau** (fictional; they/them), the workshop test technician, runs the bench and asks the questions in Lessons 1, 2 and 4. **Sol Varga** (fictional; they/them), the lift maintenance lead, joins for Lesson 3 on the **Park Chair**'s haul rope. "The crew's test skier" (unnamed) skis the ripples in Lesson 2. The artifact is the **Vibration Report**. The workshop is the resort's own, so no fictional ski brand is needed and none is named.
> - **Two fictional test skis, one model.** **Ski A** and **Ski B** share the same model forebody (a 2,800 N/m tip spring and a 0.50 kg effective mass, A1, A2), so both swing at about 11.9 Hz. They differ only in damping: Ski A's swing halves every 0.40 s and Ski B's every 0.20 s (model values, rounded from one study's measurements of a real ski with and without a vibration absorber, F14). Neither is a product, and no damping technology is named.
> - **The lessons follow the course map's order:** Flex Bench (springs and SHM) → Ripples (damping and resonance) → Haul Rope (waves) → Mountain Sounds (sound). It's also the day's order: the bench, the snow, the lift, the base area.
> - **The haul rope stays in for waves** (the brief's default; the owner's instruction for this spec). It is used only as a stretched string: v = √(T/μ), standing waves between two towers, interference. No cable speed, capacity or tower profile (Lift Line's maths). The lift is stopped for the lesson.
> - **The Blue Chair report (F23) gives rope data only.** Its 29 mm rope and its 34,000 lb total tension appear as context for the model rope's size and tension. No incident is mentioned anywhere in the lab (F24 is not used).
> - **The 1994 ski modes (F19) are used only as the brief records them** and labelled "measured (1994)". The brief read them from a scrambled OCR layer, so open question 2 asks for the scan to be re-read before building. Three items depend on them (`rw-beam`, `ms-hear`, `ms-lambda`); A10's script takes them as one constant, so a correction is a one-line change.
> - **Sound speed:** 343 m/s in the warm workshop (20 °C) and 331 m/s outdoors (0 °C), both F9's values (A7). Worked examples use a different speed or frequency from the items that follow.
> - **The Park Chair's shared numbers** (cinder-peak.md, owned by U7) are reused unchanged: its rope speed, 5.0 m/s, sets the rhythm of chairs passing a tower (`ms-chairs`). The bullwheel (r = 2.5 m) isn't needed. The rope's diameter, mass per metre, tension and the tower span are this unit's own model values (A5); cinder-peak.md has no rope values yet (B9 proposes adding them).
> - **Number answers are accepted within ±1% (at least ±0.01)** in any unit of the right kind. Small lengths are asked in mm or cm, short times in ms, and decay as a percentage, so the ±0.01 floor never exceeds 2.5% of a key (A10 checks it). The release energy at 2.5 mm (8.75 mJ) is too small for the kit's energy window, so the energy items use a deeper 20 mm flex (a model value).
> - **The final has 12 items, three per lesson. Pass: 10 of 12** on the first try (83%). It covers 12 of the 18 skills.
> - **Carried over from the Soft Landings and Good Vibrations reviews:** worked examples use different numbers from the guided items that follow; no bench or readout prints a number a question asks for (B3 lists what each may show); no hint prints its own answer; every comparative claim in a prompt was checked numerically (A10); "an" before 8, 11 and 18 in every prompt and generated sheet; every choice item has exactly one right option and feedback on every wrong one.
> - **One kit addition:** amplitude half-life decay in `lesson-kit/waves.js` (B2). No `quantity.js` change.

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete Ski (`ski`) |
| Course | Physics (`phys1`) |
| Unit | 10: Oscillations, Waves, and Sound |
| Lessons | 1. Flex Bench (`phys1.oscillations`) · 2. Ripples (`phys1.damping-and-resonance`) · 3. Haul Rope (`phys1.waves`) · 4. Mountain Sounds (`phys1.sound`) |
| Module name | **Chatter.** Lab id `chatter`. Checked 2026-12-17: no lab, lesson or file in `content/`, `learning-lab/`, `scripts/`, `docs/`, `lesson-specifications/` or `curriculum/lesson-library/` uses the id `chatter` or the names "Flex Bench", "Ripples" (as a lesson), "Haul Rope" (as a lesson), "Mountain Sounds", "Vibration Report", "Vibration Analyst", "Flex Tester", "Chatter Spotter", "Rope Reader" or "Sound Mapper". The word "chatter" appears only in an MTB riding page's text ("Don't pedal through the chatter") and in the course map's Ski hook; neither is a lab. Pip Moreau and Sol Varga appear only in `cinder-peak.md`. |
| Student role | Vibration analyst at the **Cinder Peak workshop** (fictional). **Pip Moreau** (fictional; they/them), the workshop test technician, asks the questions. **Sol Varga** (fictional; they/them), lift maintenance lead, joins for the haul rope. The test skier is "the crew's test skier". |
| The data | OpenStax's laws of oscillations, waves and sound (F1–F11); a published ski vibration test method and its measurements (F12–F15); an on-snow vibration study (F16, F17); 1994 modal tests of skis (F18, F19); a hauling-rope data sheet (F26); one chairlift's published rope data (F23); measured noise of mountain machines (F28) |
| Artifact | **Vibration Report:** a one-page test record from the student's saved answers (A9) |
| Estimated time | About 35 minutes per lesson (4 lessons), 20 minutes for the final and 10 for the Vibration Report: about 3 hours |
| Levels | Foundation · Application · Challenge (stored as beginner, intermediate, advanced) |

## A2. Standards and learning objectives

**What was confirmed, and where:**
- **AP Physics 1** course page (https://apcentral.collegeboard.org/courses/ap-physics-1/course): "Unit 7: Oscillations", 5%–8% of the multiple-choice section. **AP Physics 2** course page (https://apcentral.collegeboard.org/courses/ap-physics-2/course): "Unit 14: Waves, Sound, and Physical Optics", 12%–15%. Both cited by unit, with no topic numbers.
- **NGSS HS-PS4-1** (https://www.nextgenscience.org/pe/hs-ps4-1-waves-and-their-applications-technologies-information-transfer): "Use mathematical representations to support a claim regarding relationships among the frequency, wavelength, and speed of waves traveling in various media." Its assessment boundary: "Assessment is limited to algebraic relationships and describing those relationships qualitatively."
- **Common Core HSN.Q.A.1**, as quoted on the NGSS HS-PS3-1 page; marked "quoted via NGSS".
- **How these were confirmed:** all four were read on their official pages on 2026-12-14 for Good Vibrations, the MTB lab for the same unit (approved spec A2). They were **not re-read for this spec** (no web access was used at this stage); open question 7 asks whether a re-read is wanted before Gate B.
- **Unverified:** a Common Core function standard for the half-life model (exponential decay, the HSF-LE cluster). No code is cited for it.

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `phys1.oscillations.restoring-force` | I can use Hooke's law to find the force a bent ski tip pushes back with, and say which way it points. | AP Physics 1 Unit 7 |
| 1 | `phys1.oscillations.spring-rate` | I can find a spring rate from a force and a deflection, and a static deflection from a hanging weight. | AP Physics 1 Unit 7; HSN.Q.A.1 (quoted via NGSS) |
| 1 | `phys1.oscillations.period-frequency` | I can calculate the period and frequency of a spring and mass, find a frequency from a timed count of swings, and explain why neither depends on how far the tip was bent. | AP Physics 1 Unit 7 |
| 1 | `phys1.oscillations.shm-graphs` | I can read position, velocity and acceleration graphs of a swinging tip, and find its position at a given time. | AP Physics 1 Unit 7 |
| 1 | `phys1.oscillations.energy-in-shm` | I can track spring and kinetic energy through a swing, and find the top speed from the energy. | AP Physics 1 Unit 7 |
| 2 | `phys1.damping-and-resonance.damping` | I can describe how damping takes energy out of each swing, and use a half-life to find what's left after a time. | AP Physics 1 Unit 7; exponential model (HSF-LE): unverified |
| 2 | `phys1.damping-and-resonance.damping-types` | I can tell underdamped, critically damped and overdamped motion apart from their graphs. | AP Physics 1 Unit 7 |
| 2 | `phys1.damping-and-resonance.driving-frequency` | I can find how often evenly spaced ripples push a ski, from its speed and the spacing. | AP Physics 1 Unit 7; [HS-PS4-1](https://www.nextgenscience.org/pe/hs-ps4-1-waves-and-their-applications-technologies-information-transfer) |
| 2 | `phys1.damping-and-resonance.resonance` | I can explain resonance and find the speed at which the ripples match the ski's natural frequency. | AP Physics 1 Unit 7 |
| 3 | `phys1.waves.wave-properties` | I can identify a wave's wavelength, frequency, amplitude and period. | AP Physics 2 Unit 14 |
| 3 | `phys1.waves.wave-speed` | I can use v = fλ and T = 1/f, and find a wave's speed on a rope from its tension and mass per metre. | AP Physics 2 Unit 14; HS-PS4-1 |
| 3 | `phys1.waves.wave-types` | I can tell transverse and longitudinal waves apart, and explain that a wave carries a disturbance, not the rope itself. | AP Physics 2 Unit 14 |
| 3 | `phys1.waves.interference` | I can predict the result when two pulses meet in step or out of step. | AP Physics 2 Unit 14 |
| 3 | `phys1.waves.standing-waves` | I can describe the standing waves on a rope between two towers, their nodes and antinodes and their frequencies, and compare them with a ski's measured modes. | AP Physics 2 Unit 14; HS-PS4-1 |
| 4 | `phys1.sound.sound-waves` | I can describe sound as a longitudinal pressure wave, say which of a ski's vibrations people can hear, and find a sound's wavelength in warm and cold air. | AP Physics 2 Unit 14; HS-PS4-1 |
| 4 | `phys1.sound.pitch-frequency` | I can find a frequency from a repeating event, and tell a pitch from a rhythm. | AP Physics 2 Unit 14 |
| 4 | `phys1.sound.decibels` | I can use the decibel scale to compare the sounds of mountain machines. | AP Physics 2 Unit 14 |
| 4 | `phys1.sound.doppler` | I can explain and calculate the Doppler shift of a passing snowmobile. | AP Physics 2 Unit 14 |

All 18 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Chatter helps a student who lacks it |
|---|---|---|
| Weight, W = mg | Physics Unit 3 (`phys1.newtons-laws`) | Lesson 1 works mg for the 2.0 kg test weight before the deflection. |
| Kinetic energy, ½mv², and stored (spring) energy | Physics Unit 4 (`phys1.work-and-energy`; MTB lab Speed Without Pedals) | Lesson 1 recaps ½mv² beside ½kx² on the flex bench's energy strip. |
| Radians on a calculator | Physics Unit 6 (`phys1.rotational-kinematics`; MTB lab Speed by Design) | Lesson 1 says to set the calculator to radians, and a trap catches degrees. |
| Halving again and again; powers like 0.5³ | Algebra 1 (exponents; Project Evolve) and Algebra 2 (exponential models; Suspension & Systems Lab) | Lesson 2 draws the half-life as a staircase of halvings before the formula 0.5^(t/t½). |
| Logarithms, log₁₀ | Algebra 2 (Suspension & Systems Lab) | Lesson 4 explains "log₁₀ counts the powers of ten" before the decibel formula. |
| Square roots and unit conversions (mm, cm, ms, kN) | Algebra 1; Physics Unit 1 (`phys1.units-and-measurement`) | Each lesson's workbench shows the conversion once ("10.0 mm = 0.0100 m"), and traps catch the missed one. |
| The Park Chair (rope speed 5.0 m/s) | Ski Physics Unit 7 (no Ski lab yet) | Lesson 4 states the rope speed where it's used; nothing else from Unit 7 is needed. |

## A4. Real-world sport context

**The scenario.** It's test day at the Cinder Peak workshop (fictional). Pip Moreau (fictional; they/them) has two test skis on the bench, Ski A and Ski B, and one question from the crew: *"On hard snow, Ski A chatters and Ski B stays calm. Why does a ski shake at all, when does the snow make it shake hardest, and what can we hear and measure of it?"* The student clamps a ski and times its swings, measures how fast each ski's swing dies away, finds the ripple speeds that set it shaking, follows a wave along the Park Chair's haul rope with Sol Varga (fictional; they/them), and ends at the base area with the mountain's sounds. The Vibration Report is the answer.

**What's real (from the brief):**
- **The physics** (OpenStax *College Physics 2e*, cited, never copied):
  - Hooke's law F = −kx, with k in N/m; "the larger the force constant, the greater the restoring force, and the stiffer the system" (F1).
  - A spring and mass: T = 2π√(m/k) and f = (1/2π)√(k/m); "neither T nor f has any dependence on amplitude"; x(t) = X cos(2πt/T), with v_max = X√(k/m) and a(t) = −(kX/m) cos(2πt/T) (F2). Energy: ½mv² + ½kx² = ½kX² (F3).
  - Underdamped systems "overshoot and cross over one or more times"; critically damped return "as quickly as possible to its equilibrium position"; overdamped "will reach equilibrium over a longer period of time" (F4).
  - Natural frequency, driving and resonance; "the less the damping, the narrower the resonance", and the greatest response comes "for the least amount of damping" (F5).
  - v_w = fλ "holds for all types of waves"; transverse waves are disturbed "perpendicular to the direction of propagation", longitudinal "parallel" (F6).
  - Pure destructive interference gives zero amplitude; nodes and antinodes; on a string fixed at both ends λ₁ = 2L, f₁ = v_w/2L, and the harmonics are multiples of f₁; "The greater the tension, the greater v_w is and the higher the frequencies." (F7)
  - Sound moves out "as longitudinal pressure waves" (F8); it travels at 331 m/s at 0 °C and 343 m/s at 20.0 °C; people hear "20 to 20,000 Hz"; "Perception of frequency is called pitch." (F9)
  - β = 10 log₁₀(I/I₀), I₀ = 10⁻¹² W/m²; twice the intensity is about +3 dB and ten times +10 dB; normal conversation is about 60 dB (F10).
  - A moving source: f_obs = f_s · v_w/(v_w ∓ v_s), minus when it approaches; OpenStax's example, a 150 Hz horn at 35.0 m/s with sound at 340 m/s, is heard at 167 Hz approaching and 136 Hz going away (F11).
- **How skis are tested** (Schwanitz et al. 2018, F12–F15): following ISO 6267, the ski's rear is clamped and the shovel left free; "Free oscillations of the ski after release from 2.5 mm deflection were recorded", and the frequency was "retrieved from the time interval between 30 oscillations" (F12). On one ski model, the first natural frequency was 11.39 Hz with a vibration absorber active and 12.02 Hz inactive, and the half-life of the free oscillation was 0.204 s with it active and 0.399 s inactive (F13, F14). The first bending mode lies at "(10 to 15 Hz)", and "Control is limited if vibrations lead to a reduced effective length of the edge in contact with the snow" (F15). Named as research, never as a product claim; the absorber isn't named in the lab.
- **Vibration on snow** (Supej et al. 2018, F16, F17): eight highly skilled ski instructors carried accelerometers sampling at 5 kHz (F17). The vibration they felt was strongest between 1.5 and 8 Hz across all forms of skiing, and a second band of about 8.5–35 Hz appeared only with skidding techniques (F16). Mean speeds ranged from 4.8 m/s (snow-plow swinging) to 13.3 m/s (carved turns) (F17): context for the model's ripple speeds, never targets. The paper's health discussion isn't used.
- **A ski's own standing waves** (Rice et al. 1994, F18, F19): a ski clamped between the toe and heel pieces was struck with an instrumented hammer at 31 points, and software gave each mode's frequency and shape (F18). A slalom ski's first four modes measured 10.880, 40.806, 99.104 and 188.549 Hz (left ski) (F19; read from an OCR layer, open question 2). Skis from the same mould cross-matched differed by "over a ten percent difference" (F19).
- **Haul ropes** (F26, F23): one maker's data sheet lists passenger hauling ropes of 28 mm at 276 kg per 100 m and 30 mm at 317 kg per 100 m ("approximate values") (F26). One real fixed-grip chairlift's published data gives a 29 mm haul rope and a total tension of 34,000 lb (about 151 kN) (F23). No maker or lift is named in the lab.
- **Mountain noise** (F28): at one ski resort, snowmaking machines measured 83–116 dBA, grooming machines 74–78 dBA, and chairlift equipment 75–81 dBA. The thesis gives no measurement distance, so the lab compares them only as ranges (A9).
- Named studies and organizations are context, never affiliation.

**Modeling assumptions (from the brief, A1–A9, with the spec's values):**
- **A1:** the ski's forebody, clamped at the binding, acts as one linear spring at the tip: model k = 2,800 N/m. The lab says real skis aren't one spring, and that k here is a model value, not a flex rating.
- **A2:** the vibrating part is one model effective mass, 0.50 kg, chosen so the model frequency (11.9 Hz) lands inside the measured 11.39–12.02 Hz (F13) and 10–15 Hz (F15). Ski A and Ski B share k and m (a spec simplification: the research absorber also lowered the frequency by about 5%, F13, which the model leaves out).
- **A3:** damping is an amplitude half-life: A(t) = A₀ · 0.5^(t/t½). Ski A: 0.40 s; Ski B: 0.20 s (model values, rounded from F14). Damping types (F4) are shown with model curves.
- **A4:** evenly spaced snow ripples d apart, crossed at a steady v, drive the ski at f = v/d. Spacings 0.50 m and 1.0 m (and others in items) are model values. Real snow isn't evenly spaced, and F16 shows real on-snow vibration spread over wide bands.
- **A5:** the ski's modes are read from the published table (F19), not calculated; nodes on the beam are drawn as model positions.
- **A6:** the Park Chair's haul rope between two towers is a uniform string fixed at both ends, v = √(T/μ): model tension 120 kN, μ = 3.17 kg/m (F26's 30 mm row), a model tower span of 100 m. Sag, sheaves, chairs and the rope's own running motion are ignored; the lift is stopped for the lesson. The 120 kN is the Park Chair's slack-side tension from Unit 7 (its spec, B11: 180 kN tight side, 120 kN slack side), used because the lesson's span is on the returning side; the 180 kN tight side is the what-if (`rw-tight`). Both are model values; F23's 151 kN total for one real lift is context only.
- **A7:** sound travels at 343 m/s in the 20 °C workshop and 331 m/s outdoors at 0 °C (both F9), in still air.
- **A8:** the snowmobile passes in a straight line in still air at a model 15 m/s with a model 200 Hz engine note.
- **A9:** two equal machines double the intensity (+3 dB); F28's ranges are compared as ranges only.
- **Also (spec model values):** g = 9.8 m/s²; the bench's test weight 2.0 kg; a deeper 20 mm flex for the energy items; a heavier 0.72 kg forebody for one "what if"; chairs 20 m apart on the Park Chair; one groomer's sound at the listener 5.0 × 10⁻⁵ W/m² (77.0 dB, inside F28's 74–78 dBA range); ten equal snow guns at 90 dB each; fine ripples 0.040 m apart.

**Careers** (brief §8):
- **Mechanical engineering technologists and technicians** "Test machines, components, materials, or products to determine characteristics such as performance" and "Analyze test results in relation to design or rated specifications and test objectives" (F30). This is the student's kind of work.
- **Ski lift operator** is an O*NET sample title under Amusement and Recreation Attendants, who "Provide assistance to patrons entering or exiting amusement rides, boats, or ski lifts" (F31). Context for Lesson 3.
- Named once, on the completion screen and on the Vibration Report. Sol Varga's "lift maintenance lead" is a fictional role; the brief found no source for lift maintenance careers (brief §11).

**Fictional elements:** Cinder Peak, its workshop, the Park Chair, Pip Moreau, Sol Varga, the test skier, Ski A and Ski B, every spring rate, mass, deflection, half-life used for the test skis, ripple spacing, speed, rope tension, tower span, chair spacing, machine intensity and engine note, and every final-round number.

**Disclaimers** (the brief's §10 and §7, word for word, with the §7 label adapted to Cinder Peak as `cinder-peak.md` requires; B6):
1. "This lesson is physics, not equipment advice. Spring rates, damping and frequencies here are model or research values. They aren't ratings of any ski, and nothing here tells you which ski to choose or how to tune one."
2. "Bindings, tuning and any adjustment to skis belong to a qualified technician."
3. "Speeds over the snow are model values for the physics, not riding advice or targets."
4. "Lifts are designed, inspected and run by trained crews to safety standards. This lesson uses a lift rope only as a stretched string; it says nothing about whether any lift is safe."
5. "Sound levels are given for context. This isn't hearing-health advice."
6. "Cinder Peak, its workshop, its skis and its people are made up for this lesson. Spring rates, masses, snow spacings and rope tensions are model values for physics. Frequencies and half-lives marked 'measured' come from published research on real skis."
7. A model note (the physics rules' "stated model"): "The model treats the ski's tip as one spring and one mass, the snow's ripples as evenly spaced, and the haul rope as a uniform string between two towers, with no sag, sheaves or chairs. Real skis, snow and ropes are messier."

## A5. The central model

**The test ski on the bench** (A1, A2): the forebody, clamped at the binding, is a 2,800 N/m spring at the tip carrying a 0.50 kg effective mass; released from 2.5 mm (F12). **Ski A** loses half its swing every 0.40 s; **Ski B** every 0.20 s (A3).

**On the snow** (A4): ripples 0.50 m or 1.0 m apart. **The Park Chair's haul rope** (A6): 120 kN (Unit 7's slack side), 3.17 kg/m, towers 100 m apart; stopped for the lesson; when running it moves at 5.0 m/s (shared number), with chairs 20 m apart (model). **The air** (A7): 343 m/s in the workshop, 331 m/s outdoors.

**The formulas:**

| Quantity | Formula |
|---|---|
| Restoring force (F1) | F = −kx (size kx, pointing back toward the rest position) |
| Spring rate | k = F ÷ x |
| Static deflection | x₀ = mg ÷ k |
| Period and frequency (F2) | T = 2π√(m/k); f = 1/T = (1/2π)√(k/m) |
| Frequency from a timed count (F12) | f = swings ÷ time |
| Position in a swing (F2) | x(t) = X cos(2πt/T), calculator in radians |
| Largest acceleration (F2) | a_max = kX ÷ m |
| Energy (F3) | E = ½kX²; v_max = X√(k/m); kinetic at x = ½k(X² − x²) |
| Damping as a half-life (A3) | A(t) = A₀ × 0.5^(t/t½); share kept per swing = 0.5^(T/t½); swings per half-life = t½ ÷ T; energy share = (amplitude share)² |
| Driving frequency (A4) | f_drive = v ÷ d; time between ripples = d ÷ v |
| Resonance speed | v = f_natural × d |
| Waves (F6) | v = fλ; T = 1/f |
| Wave speed on a rope (A6) | v = √(T ÷ μ) |
| Standing waves (F7) | λₙ = 2L ÷ n; fₙ = n × v ÷ 2L; n + 1 nodes, counting both towers |
| Interference (F7) | in step: heights add; out of step: they subtract |
| Decibels (F10) | β = 10 log₁₀(I ÷ I₀), I₀ = 10⁻¹² W/m² |
| Doppler, moving source (F11) | f = f_s × v_w ÷ (v_w − v_s) approaching; ÷ (v_w + v_s) going away |

**The Vibration Report's numbers** (A10 recomputes each):

| Check | Result |
|---|---|
| Spring | 28.0 N bends the tip 10.0 mm: **2,800 N/m**; the 2.0 kg test weight deflects it **7.00 mm**; at the 2.5 mm release it pushes back with **7.00 N** |
| Rhythm | T = **84.0 ms** (83.96), f = **11.9 Hz** (11.91), inside the measured 11.39–12.02 Hz (F13); 30 swings take **2.52 s**; a heavier 0.72 kg forebody: **9.93 Hz** |
| A swing | from the 2.5 mm release, 10.0 ms later: **1.83 mm**; largest acceleration **14.0 m/s²**. With the deeper 20 mm flex: **0.560 J** stored, top speed **1.50 m/s**, **0.420 J** of motion halfway out |
| Damping | Ski A after 0.80 s: **0.625 mm** (a quarter); Ski B after 0.80 s: **6.25%** of its swing; Ski A to an eighth: **1.20 s**; **4.76** swings per half-life; Ski A keeps **86.5%** of its amplitude each swing; after one amplitude half-life, **25%** of the energy is left |
| The ripples | 0.50 m apart at 5.0 m/s: **10.0 Hz**, **100 ms** apart; resonance at **5.95 m/s** over 0.50 m and **11.9 m/s** over 1.0 m (both inside F17's 4.8–13.3 m/s, context only); the heavier forebody: **4.96 m/s** |
| The rope | μ = **3.17 kg/m**; v = **195 m/s** (194.6); λ₁ = **200 m**; f₁ = **0.973 Hz**, period **1.03 s**; f₃ = **2.92 Hz**; a pulse reaches the next tower in **0.514 s** (the round trip is exactly the fundamental's period); on the 180 kN tight side, f₁ = **1.19 Hz** (√1.5 ≈ 1.22 times) |
| The ski as a beam | measured modes 10.880 : 40.806 : 99.104 : 188.549 Hz (F19) = 1 : **3.75** : 9.11 : 17.33; a string would be 1 : 2 : 3 : 4 |
| Sound | mode 3 (99.1 Hz) in the workshop: **3.46 m**; outdoors: **3.34 m**; mode 1 (10.9 Hz) is below hearing, modes 2–4 inside it (F9); fine ripples 0.040 m apart at 8.0 m/s: **200 Hz**; chairs past a tower every **4.00 s** (a rhythm, not a pitch) |
| Decibels | one groomer **77.0 dB**; two **80.0 dB**; ten 90 dB snow guns **100 dB**; 116 vs 76 dBA (F28): **10,000** times the intensity |
| The snowmobile at 15 m/s (200 Hz) | approaching **209 Hz** (209.5); going away **191 Hz** (191.3) |

**What's physically meaningful:** the restoring force always points back toward the rest position; T and f don't depend on how far the tip was bent; a heavier forebody swings more slowly and a stiffer one faster, each by a square root; with damping, each half-life halves the swing, so it never quite reaches zero, and the energy halves in half the time because it goes as the amplitude squared; resonance is the speed where the ripples' frequency meets the ski's; a tighter rope carries waves faster and its notes rise by the square root of the tension; a rope's harmonics are whole-number multiples, a ski's modes aren't; a sound's wavelength is shorter in cold air; a sound comes in higher as its source approaches and lower as it leaves.

**What the model leaves out** (said beside the benches): the ski's real stiffness profile and its twisting (torsional) modes, the boot and binding, the snow's own give, uneven ripples, the absorber's small frequency shift (F13), the haul rope's sag, sheaves, chairs and running motion, wind, and how loudness falls with distance.

## A6. Lessons: progressive teaching sequence

Every lesson ends with a written reflection, saved for the tutor and printed on the Vibration Report. Disclaimer 1 is on every lesson.

### Lesson 1: Flex Bench (`phys1.oscillations`)

1. **Hook:** "Pip clamps Ski A behind the binding, presses the tip down 2.5 mm and lets go. The tip blurs. 'That's the standard test: release from 2.5 mm and time 30 swings (F12). Before we go out on the snow, I want to know how stiff this tip is, how fast it swings, and where its energy goes.'"
2. **Objectives:** `restoring-force`, `spring-rate`, `period-frequency`, `shm-graphs`, `energy-in-shm`.
3. **Concepts and explanations:**
   - **Hooke's law** (F1).
     - *Simple:* bend the tip by x and it pushes back with F = kx. k, the spring rate, is the force per metre of bend, in N/m.
     - *Advanced:* the minus in F = −kx says the force points the other way from the bend. That's what makes it a **restoring** force. Here k is a model value for the tip (A1), not a flex rating: real skis aren't one spring.
     - *Common errors:* `mm-not-m`, `divided`, `same-direction`.
   - **Spring rate and static deflection.**
     - *Simple:* k = F ÷ x. Hang a weight on the tip and it sinks until kx = mg.
     - *Advanced:* the deflection x₀ = mg ÷ k. Convert mm to m before dividing, and use the weight in newtons, not the mass.
     - *Common errors:* `multiplied`, `forgot-g`, `inverted-ratio`, `mm-not-m`.
   - **Period and frequency** (F2, F12).
     - *Simple:* T = 2π√(m/k) is the time for one swing, and f = 1/T swings per second. The test counts 30 swings and divides: f = 30 ÷ time.
     - *Advanced:* the amplitude isn't in the formula, so a 2.5 mm release and a 5 mm release swing at the same rate (F2). Mass and stiffness change it only through a square root: 1.44 times the mass is 1.2 times the period. Real skis measure about 10–15 Hz (F15); one ski measured 11.39–12.02 Hz (F13).
     - *Common errors:* `forgot-2pi`, `forgot-root`, `inverted-ratio`, `omega-for-f`, `ms-not-s`, `count-for-f`, `linear-mass`, `amp-changes-period`.
   - **The graphs** (F2).
     - *Simple:* position follows a cosine, x = X cos(2πt/T). Speed is greatest through the middle; acceleration is greatest at the ends, pointing back to the middle.
     - *Advanced:* a_max = kX ÷ m, from F = ma at the end of the swing. The cosine needs the calculator in radians.
     - *Common errors:* `degrees-mode`, `sin-for-cos`, `graph-mixup`, `force-for-a`.
   - **Energy** (F3).
     - *Simple:* at the ends, all the energy is in the bent ski (½kX²); in the middle, it's all motion (½mv²).
     - *Advanced:* ½kX² = ½mv_max² gives v_max = X√(k/m). Halfway out, the bend holds a quarter of the energy, because x is squared. (The 2.5 mm release stores only 8.75 mJ, so the bench uses a deeper 20 mm flex for energy: a model value.)
     - *Common errors:* `forgot-half`, `forgot-square`, `forgot-root`, `pe-for-ke`, `linear-energy`.
4. **Predict first:** "Pip releases the tip from 5 mm instead of 2.5 mm. Each swing now takes… twice as long / the same time / half as long." Revealed on the flex bench.
5. **Worked examples: a stiffer sample forebody, different numbers.**
   - **Spring rate:** 45 N bends the sample's tip 15.0 mm (0.0150 m): k = 45 ÷ 0.0150 = **3,000 N/m**.
   - **Force:** the same sample bent 12 mm pushes back with 3,000 × 0.012 = **36 N**, upward, toward rest.
   - **Period:** a 0.60 kg forebody on 3,000 N/m: T = 2π√(0.60 ÷ 3,000) = 2π × 0.01414 = 0.0889 s = **88.9 ms**; f = **11.3 Hz**, inside the measured range (F15).
   - **Energy:** the sample bent 15 mm stores ½ × 3,000 × 0.015² = **0.338 J**.
   - **In context:** a stiffer tip pushes back harder and swings faster, but only by a square root.
6. **Interactive activity: the flex bench.**
   - A ski forebody clamped behind the binding, side on. Controls: tip spring rate (2,000–4,000 N/m, "model"), forebody mass (0.30–0.80 kg, "model"), release depth (1.0–5.0 mm). "Release" (button or Space). The swing plays slowed down 20 times and says so.
   - "Time 30 swings": a stopwatch counts 30 swings and stops; it shows the time to 0.01 s (a measurement, as in F12; no frequency or period is printed).
   - Three stacked traces draw as it swings: position, velocity, acceleration, with gridlines and no values. An energy strip (bend and motion) changes shares as it moves.
   - A "test weight" view: the 2.0 kg weight hangs on the tip beside a ruler with ticks every 5 mm and no value printed.
   - **Discovery:** a deeper release makes taller traces with the same spacing; more mass spreads them; a stiffer tip squeezes them together; the stopwatch time for 30 swings doesn't change with the release.
7. **Guided practice:** `fl-restore`, `fl-force`, `fl-sign`, `fl-k`, `fl-sag`, `fl-weight-k`, `fl-period`, `fl-freq`, `fl-30`, `fl-compare`, `fl-amp`, `fl-heavier`, `fl-x-t`, `fl-graph-v`, `fl-graph-a`, `fl-amax`, `fl-energy`, `fl-vmax`, `fl-ke-mid`, `fl-write` (A7).
8. **Knowledge check:** `kc-fl-1`, `kc-fl-2`, `kc-fl-3`, `kc-fl-4`.
9. **Independent practice:** **"Rhythm table"** (`p-fl-period`): forebody 0.30–0.80 kg (steps of 0.10) × tip spring 2,000–4,000 N/m (steps of 500): the period in ms. 30 sheets.
10. **Completion:** badge **Flex Tester**.

### Lesson 2: Ripples (`phys1.damping-and-resonance`)

1. **Hook:** "Pip releases Ski A and Ski B side by side. Ski A rings on; Ski B goes quiet much sooner. Then the crew's test skier comes in from the hard snow: 'Ski A chatters over the ripples at one speed. Slower, it's fine. Faster, it's fine. Ski B hardly chatters at all.' Pip: 'Two questions. How fast does each ski's swing die away? And which speed sets it off?'"
2. **Objectives:** `damping`, `damping-types`, `driving-frequency`, `resonance`.
3. **Concepts and explanations:**
   - **Damping** (F4, F14).
     - *Simple:* without damping, a released ski would swing forever. Damping takes energy out of each swing, so the vibration dies away.
     - *Advanced:* the research measures damping as a **half-life**: the time for the swing's size to halve (F14: 0.399 s without an absorber, 0.204 s with it, on one ski). Each half-life halves what's left, so A = A₀ × 0.5^(t/t½), and the swing never quite reaches zero. Energy goes as amplitude², so after one amplitude half-life only a quarter of the energy is left.
     - *Common errors:* `damping-is-spring`, `damping-changes-f`, `one-step`, `all-gone`, `off-by-one`, `linear-halflife`, `per-swing-half`, `linear-share`, `energy-for-amplitude`.
   - **Three kinds of damping** (F4).
     - *Simple:* underdamped overshoots and crosses the middle again and again; critically damped comes back as fast as possible; overdamped creeps back slowly.
     - *Advanced:* a ski is lightly underdamped: Ski A makes about 4.8 full swings (each crossing the middle twice) before its swing halves. No ski is set to any type in the lab.
     - *Common errors:* `type-mixup`.
   - **Driving frequency** (A4).
     - *Simple:* ripples d metres apart crossed at v metres per second arrive v ÷ d times a second.
     - *Advanced:* the time between ripples is d ÷ v, the driving period. Convert cm to m first.
     - *Common errors:* `inverted-ratio`, `cm-not-m`, `multiplied`, `s-not-ms`.
   - **Resonance** (F5).
     - *Simple:* when the ripples arrive at the ski's own frequency, each one pushes at just the right moment and the swing builds up.
     - *Advanced:* resonance happens at v = f_natural × d. A heavier forebody lowers f_natural (by a square root), so resonance moves to a lower speed. "The less the damping, the narrower the resonance" (F5): Ski B's peak is lower and wider than Ski A's.
     - *Real snow* (F16, A4): on real snow the shaking skiers feel is spread over wide bands (strongest at 1.5–8 Hz; a band of about 8.5–35 Hz with skidding), because real ripples aren't evenly spaced. The model shows one mechanism, not the whole story. The speeds here are model values (disclaimer 3).
     - *Common errors:* `omega-for-f`, `linear-mass`, `faster-is-worse`, `half-match`, `damping-removes-resonance`, `model-is-wrong`.
4. **Predict first:** "Ripples 1.0 m apart. Which speed makes the model ski shake hardest: 6, 9, 12 or 15 m/s?" Revealed on the ripple bench.
5. **Worked examples: different numbers.**
   - **Half-life:** a swing of 3.0 mm with a 0.30 s half-life, after 0.90 s: 0.90 ÷ 0.30 = 3 half-lives, 3.0 × 0.5³ = **0.375 mm**.
   - **Driving frequency:** ripples 0.40 m apart at 8.0 m/s: 8.0 ÷ 0.40 = **20 Hz**.
   - **Resonance speed:** a ski at 10.0 Hz over ripples 0.70 m apart: 10.0 × 0.70 = **7.0 m/s**.
   - **In context:** the half-life says how fast a ski goes quiet; the match of frequencies says when the snow keeps it ringing.
6. **Interactive activity: the damping bench and the ripple bench.**
   - **Damping bench:** Ski A or Ski B released from 2.5 mm. The decaying trace draws with its dashed envelope and a vertical gridline every half-life; no amplitudes or times are printed. A "three dampers" view shows three unlabelled traces (under-, critically and over-damped, model curves) for the student to match.
   - **Ripple bench:** a side view of a ski running over evenly spaced ripples. Controls: speed (3.0–14.0 m/s, step 0.1, "model"), ripple spacing (0.25–1.00 m), and the ski (A or B). A live trace of the tip's swing, and a **resonance curve** beside it: swing size against speed for the chosen ski, a "model shape", with a dot at the current speed. Axis ticks every 2 m/s; no driving frequency, peak speed or value is printed.
   - **Discovery:** the peak sits where the ripples' rhythm matches the ski's 11.9 Hz; closer ripples move it to a lower speed; Ski B's peak is lower and wider.
7. **Guided practice:** `rp-damp-what`, `rp-no-damp`, `rp-half`, `rp-half-b`, `rp-time-eighth`, `rp-swings`, `rp-per-swing`, `rp-energy-half`, `rp-compare`, `rp-type-under`, `rp-type-crit`, `rp-type-over`, `rp-drive`, `rp-gap-time`, `rp-drive-cm`, `rp-res-speed`, `rp-res-which`, `rp-res-spacing`, `rp-res-damp`, `rp-res-heavier`, `rp-real`, `rp-write` (A7).
8. **Knowledge check:** `kc-rp-1`, `kc-rp-2`, `kc-rp-3`, `kc-rp-4`.
9. **Independent practice:**
   - **"Ripple table"** (`p-rp-drive`): spacing 0.25–1.00 m (steps of 0.25) × speed 4–13 m/s (steps of 1): the driving frequency. 40 sheets.
   - **"Decay table"** (`p-rp-half`): a release of 3.2, 4.0, 4.8 or 6.4 mm (model) × a half-life of 0.20, 0.25 or 0.40 s × 1, 2 or 3 half-lives: the amplitude left, in mm. 36 sheets.
10. **Completion:** badge **Chatter Spotter**.

### Lesson 3: Haul Rope (`phys1.waves`)

1. **Hook:** "Sol Varga has the Park Chair stopped for its morning inspection. For the lesson, they give the haul rope a sharp tug beside a tower, and a bump runs up the rope to the next tower and back. 'A haul rope is a heavy steel string,' says Sol. 'Same physics as a guitar. And Pip says a ski rings too, but not like a string. Let's find out why.'" (Disclaimer 4 sits under the hook. Only trained crews work on lifts.)
2. **Objectives:** `wave-properties`, `wave-speed`, `wave-types`, `interference`, `standing-waves`.
3. **Concepts and explanations:**
   - **Wave words** (F6).
     - *Simple:* wavelength λ is crest to crest; amplitude is the middle to a crest; frequency f is waves per second; the period T = 1/f.
     - *Advanced:* in the model, the speed on the rope is set by its tension and mass per metre (A6), so a bigger tug makes a taller bump, not a faster one.
     - *Common errors:* `amp-for-lambda`, `amp-changes-speed`, `same-value`.
   - **Two kinds** (F6, F8).
     - *Simple:* in a transverse wave the material moves across the wave's direction (the tugged rope); in a longitudinal wave it moves along it (sound in air).
     - *Advanced:* each bit of rope moves sideways and back; what travels to the next tower is the disturbance. (When the lift runs, the rope itself moves at 5.0 m/s; the bump runs along it about 39 times faster.)
     - *Common errors:* `type-mixup`, `material-travels`.
   - **Wave speed** (F6, F7, A6).
     - *Simple:* v = fλ for every kind of wave.
     - *Advanced:* on a rope, v = √(T ÷ μ): tension in newtons, mass per metre in kg/m. A maker lists rope mass per 100 m (F26), so divide by 100 first. Twice the tension is √2 times the speed.
     - *Common errors:* `divided`, `inverted-ratio`, `forgot-root`, `kn-not-n`, `per-100`, `round-trip`.
   - **Standing waves** (F7).
     - *Simple:* a wave runs to a tower, reflects, and overlaps itself into a pattern that stays put. The towers can't move (nodes); the middle swings most (an antinode).
     - *Advanced:* the longest fit is half a wavelength, λ₁ = 2L, so f₁ = v ÷ 2L. Then f₂ = 2f₁, f₃ = 3f₁; the n-th has n + 1 nodes counting both towers. "The greater the tension, the greater v_w is and the higher the frequencies" (F7). The rope's f₁ is the time for a bump to run to the next tower and back, turned upside down.
     - *Common errors:* `half-wave`, `forgot-2`, `wrong-harmonic`, `forgot-end`, `linear-tension`.
   - **A ski is a beam, not a string** (F18, F19, A5).
     - *Simple:* a struck ski also rings in standing waves (its modes), with nodes the modal test finds (F18).
     - *Advanced:* a slalom ski's measured modes, 10.880, 40.806, 99.104 and 188.549 Hz (F19), are 1 : 3.75 : 9.11 : 17.33, not 1 : 2 : 3 : 4. A stiff beam's modes aren't whole-number multiples; beam theory, beyond this course, explains why. Skis from the same mould can differ by over ten percent (F19), so these are one ski's numbers, not a rule.
     - *Common errors:* `string-harmonics`, `difference-for-ratio`.
   - **Interference** (F7).
     - *Simple:* where two pulses meet, their heights add. In step (crest on crest), they add; out of step (crest on trough), they subtract.
     - *Advanced:* two equal pulses exactly out of step cancel to zero for an instant (F7).
     - *Common errors:* `added`, `subtracted`.
4. **Predict first:** "Sol switches from the slack side (120 kN) to the tight side (180 kN), 1.5 times the tension. The rope's lowest note goes… 1.5 times as high / about 1.2 times as high / the same." Revealed on the rope bench.
5. **Worked examples: different numbers.**
   - **v = fλ:** a wave at 2.0 Hz with λ = 40 m: **80 m/s**.
   - **Speed on a rope:** 20 kN (20,000 N) on a 2.0 kg/m rope: √(10,000) = **100 m/s**.
   - **Standing wave:** a 60 m span with waves at 150 m/s: λ₁ = 120 m, f₁ = 150 ÷ 120 = **1.25 Hz**.
   - **In context:** a haul rope's notes are far below hearing; you'd see them as slow swings, not hear them.
6. **Interactive activity: the rope bench.**
   - The stopped Park Chair's haul rope between two towers, side on, chairs not drawn. Controls: tension (40–200 kN, "model"), span (60–120 m, "model"), harmonic (1st, 2nd, 3rd), and "Tug" (button or Space) to send one bump that runs and reflects. The standing wave swings at its real rate (about 1 Hz), with nodes marked by dots and antinodes by rings; no speed or frequency is printed.
   - **Interference strip:** two bumps run toward each other. The student sets each one's height (1–8 cm, crest or trough) and presses "Send"; where they overlap, the sum is drawn. Gridlines every 1 cm, no values.
   - **Beam panel:** the four measured ski modes (F19), labelled "measured (1994)", as dots on a frequency line beside where a string's 2f₁, 3f₁, 4f₁ would sit (marks only, no numbers).
   - **Discovery:** twice the tension, not twice the note; a longer span, a lower note; crest on trough subtracts; the ski's modes run away from the string's marks.
7. **Guided practice:** `rw-parts`, `rw-amp`, `rw-type-rope`, `rw-type-sound`, `rw-carry`, `rw-speed-fl`, `rw-mu`, `rw-string-v`, `rw-trip`, `rw-lambda1`, `rw-f1`, `rw-period`, `rw-f3`, `rw-nodes`, `rw-tight`, `rw-con`, `rw-des`, `rw-cancel`, `rw-beam`, `rw-beam-string`, `rw-write` (A7).
8. **Knowledge check:** `kc-rw-1`, `kc-rw-2`, `kc-rw-3`, `kc-rw-4`.
9. **Independent practice:** **"Rope table"** (`p-rw-f1`): span 60–120 m (steps of 20) × tension 40–100 kN (steps of 20) × 2.76 or 3.17 kg/m (F26's 28 and 30 mm rows): the fundamental. 32 sheets.
10. **Completion:** badge **Rope Reader**.

### Lesson 4: Mountain Sounds (`phys1.sound`)

1. **Hook:** "Back in the workshop, Pip taps Ski A and it rings. Outside, a groomer starts up, the snow guns hiss on the far run, and a snowmobile heads toward the base area and past. 'The ski's ring, the machines, that snowmobile: let's put numbers on all of them.'"
2. **Objectives:** `sound-waves`, `pitch-frequency`, `decibels`, `doppler`.
3. **Concepts and explanations:**
   - **Sound** (F8, F9).
     - *Simple:* sound is a longitudinal pressure wave: squeezed and stretched air passed along. It travels at 343 m/s in 20 °C air and 331 m/s at 0 °C.
     - *Advanced:* v = fλ again: λ = v ÷ f, so the same note has a shorter wavelength in cold air. People hear from about 20 to 20,000 Hz (F9): the ski's first mode (about 11 Hz) is a shake you can feel, not a note; its higher modes ring in the hearing range.
     - *Common errors:* `type-mixup`, `inverted-ratio`, `multiplied`, `warm-speed`.
   - **Pitch from a repeating event** (F9).
     - *Simple:* anything that repeats f times a second makes a sound of frequency f, if f is in the hearing range. Pitch is how we hear frequency (F9).
     - *Advanced:* ripples d apart at speed v repeat v ÷ d times a second: very fine ripples make a buzz you can hear; chairs passing a tower every few seconds make a rhythm of clunks, not a pitch.
     - *Common errors:* `inverted-ratio`, `multiplied`, `cm-not-m`, `below-hearing`.
   - **Decibels** (F10, F28).
     - *Simple:* β = 10 log₁₀(I ÷ I₀). Every ×10 in intensity adds 10 dB; doubling adds about 3 dB.
     - *Advanced:* two equal groomers aren't twice the decibels: they're twice the intensity, +3 dB (A9). A 40 dB gap is ×10,000, not ×40.
     - *Context only:* at one resort, snowmaking machines measured 83–116 dBA, grooming machines 74–78 dBA and chairlift equipment 75–81 dBA (F28); normal conversation is about 60 dB (F10). Disclaimer 5 sits beside every sound level.
     - *Common errors:* `forgot-10`, `added-db`, `linear-db`, `ratio-of-db`.
   - **The Doppler effect** (F11).
     - *Simple:* a source coming toward you squeezes its waves together, so you hear a higher pitch; going away, they spread out and the pitch drops.
     - *Advanced:* f = f_s × 331 ÷ (331 − v_s) approaching, ÷ (331 + v_s) going away, outdoors. The driver hears no change: the shift is between a moving source and a listener at rest.
     - *Common errors:* `doppler-reversed`, `same-value`.
4. **Predict first:** "The snowmobile heads toward you and past. The engine note you hear is… the same all the way / higher as it comes, lower as it goes / lower as it comes, higher as it goes." Revealed on the pass bench.
5. **Worked examples: different numbers.**
   - **Wavelength:** a 662 Hz tone outdoors (331 m/s): 331 ÷ 662 = **0.500 m**.
   - **Pitch:** ripples 0.050 m apart at 6.0 m/s: 6.0 ÷ 0.050 = **120 Hz**, a low buzz.
   - **Decibels:** I = 1.0 × 10⁻⁷ W/m²: 10 log₁₀(10⁵) = **50 dB**.
   - **Doppler:** OpenStax's own example (F11): a 150 Hz horn at 35.0 m/s, with sound at 340 m/s: **167 Hz** coming, **136 Hz** going.
6. **Interactive activity: the ring bench, the sound meter and the pass bench.**
   - **Ring bench:** Ski A on the bench, "Tap" (button or Space). Its four measured modes (F19, labelled "measured (1994)") light up on a frequency line, low to high. The hearing band (20–20,000 Hz) is drawn only after `ms-hear` is answered. "Hear it" (optional, B3) plays modes 2–4 as short, quiet tones.
   - **Sound meter:** add groomers (1–4) or snow guns (1–10) and watch a dB bar rise by 3 dB, then 10 dB; ticks every 10 dB, no number printed. F28's three measured ranges are shaded bands, labelled with their machines and "measured at one resort (dBA)", with disclaimer 5.
   - **Pass bench:** a top view of the snowmobile passing a listener. Wavefronts drawn as circles spread from the engine, bunched ahead and spread behind; a pitch line drops as it passes. Speed control 0–20 m/s ("model"); no frequencies printed. "Hear it" (optional) plays a short falling tone.
   - **Discovery:** the ski's swing is felt, its higher modes heard; doubling the machines adds a little, not double; the pitch drops as the snowmobile passes.
7. **Guided practice:** `ms-long`, `ms-hear`, `ms-lambda`, `ms-lambda-cold`, `ms-bench-pitch`, `ms-ripple-pitch`, `ms-chairs`, `ms-chairs-hear`, `ms-db`, `ms-db-two`, `ms-db-ten`, `ms-db-ratio`, `ms-dop-app`, `ms-dop-rec`, `ms-dop-why`, `ms-dop-rider`, `ms-write` (A7).
8. **Knowledge check:** `kc-ms-1`, `kc-ms-2`, `kc-ms-3`, `kc-ms-4`.
9. **Independent practice:** **"Pass table"** (`p-ms-dop`): an engine note of 150–300 Hz (steps of 50) × a speed of 5–25 m/s (steps of 5) × coming or going, outdoors (331 m/s): the heard frequency. 40 sheets.
10. **Completion:** badge **Sound Mapper**, then the final.

## A7. Question bank (every question)

- **Number answers with a unit** are accepted within ±1% (at least ±0.01) in any unit of the right kind: N and kN force; N/m, N/mm and kN/m stiffness; m, cm and mm length; s and ms time; Hz, rev/s and rpm frequency; m/s and km/h velocity; m/s² acceleration; J and kJ energy. The key's unit is the one in the "Answer" column, and the window applies in it: small lengths are keyed in mm or cm and short times in ms, so the ±0.01 floor stays at most 2.5% of every key (A10). The prompt asks for three significant figures where the answer isn't exact.
- **"Number" items** are plain numbers with their unit named in the prompt and beside the box: percentages, swings, kg per metre, nodes, decibels and "times".
- **Missing units** get "Add the unit (for example Hz)." and aren't counted as a try. **A unit of the wrong kind** is wrong, with code `wrong-unit` (84.0 ms for a frequency).
- **Rounded model values:** where a prompt shows a rounded value (84.0 ms, 11.9 Hz, 9.93 Hz, 194.6 m/s, 0.973 Hz, 99.1 Hz), the key is computed from the value shown, and A10 checks it's inside the exact key's window.
- Every drawing an item refers to is on screen with it. Choice options are shuffled; the right one is listed first here, and each wrong option has its own feedback (shown after "·" where it differs from the code's general feedback in A8).
- Every prompt citing a real number names its source on screen ("the 2018 study", "the 1994 tests", "one maker's data sheet", "one resort's measurements", "OpenStax").

### Lesson 1: Flex Bench

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `fl-restore` | restoring-force | Foundation | choice | Pip presses the tip down and holds it. The ski's force on Pip's hand points… | up, back toward where the tip rests | 1. Which way did the tip move? 2. Does a bent ski push with you or against you? 3. Back toward rest. | A restoring force points back toward the rest position (F1). | down, the way Pip pushed it · "A bent tip pushes back against the bend." / along the ski, toward the binding / there's no force until the tip moves → `same-direction` |
| `fl-force` | restoring-force | Foundation | quantity | The model tip spring is 2,800 N/m. Pressed down 2.5 mm, the release depth (F12), how hard does it push back? | 7.00 N | 1. F = kx. 2. x in metres: 0.0025 m. 3. 2,800 × 0.0025. | 7.00 N, upward. | 7,000 N → `mm-not-m` → "Millimetres to metres first: 2.5 mm = 0.0025 m." · 1,120,000 N → `divided` → "Force is k × x, not k ÷ x." |
| `fl-sign` | restoring-force | Application | choice | Why is there a minus sign in F = −kx (OpenStax)? | the force points opposite to the bend | 1. Compare the directions. 2. Bend down… 3. …push up. | The minus says "the other way": it's what makes the force restoring (F1). | the ski loses energy as it bends / the force gets smaller over time / k is negative for soft skis → `same-direction` |
| `fl-k` | spring-rate | Foundation | quantity | On the bench, a 28.0 N push bends the test ski's tip 10.0 mm. Its spring rate? | 2,800 N/m (2.80 N/mm) | 1. k = F ÷ x. 2. 10.0 mm = 0.0100 m. 3. 28.0 ÷ 0.0100. | 2,800 N/m: a model value for the tip, not a flex rating (disclaimer 1). | 0.28 N/m → `multiplied` → "k is force ÷ bend." · 2.8 N/m → `mm-not-m` → "28.0 ÷ 10.0 is in N per mm: write N/mm, or use metres." |
| `fl-sag` | spring-rate | Application | quantity | Pip hangs the 2.0 kg test weight on the tip (g = 9.8 m/s²). How far does the tip sink, in mm? | 7.00 mm | 1. At rest, kx = mg. 2. x = mg ÷ k. 3. 2.0 × 9.8 ÷ 2,800, in metres. | 0.00700 m = 7.00 mm. | 0.714 mm → `forgot-g` → "Weight is mg: × 9.8." · 143 mm → `inverted-ratio` → "x = mg ÷ k, not k ÷ mg." |
| `fl-weight-k` | spring-rate | Challenge | quantity | A 1.5 kg weight deflects a sample tip 5.0 mm. Its spring rate? | 2,940 N/m | 1. The weight is the force: mg. 2. 1.5 × 9.8 = 14.7 N. 3. ÷ 0.0050 m. | 14.7 ÷ 0.0050 = 2,940 N/m. | 300 N/m → `forgot-g` → "The force is the weight in newtons, mg." · 2.94 N/m → `mm-not-m` |
| `fl-period` | period-frequency | Application | quantity | 0.50 kg on 2,800 N/m. Period of one swing, T = 2π√(m/k), in ms? | 84.0 ms (83.96) | 1. m ÷ k first. 2. Take the square root, then × 2π. 3. × 1,000 for ms. | 2π√(0.50 ÷ 2,800) = 0.0840 s = 84.0 ms. | 13.4 ms → `forgot-2pi` → "Don't forget the 2π." · 470,000 ms → `inverted-ratio` → "m on top, k below." · 1.12 ms → `forgot-root` |
| `fl-freq` | period-frequency | Foundation | quantity | T = 84.0 ms. The frequency? | 11.9 Hz | 1. f = 1/T. 2. T in seconds: 0.0840 s. 3. 1 ÷ 0.0840. | 11.9 Hz. | 74.8 Hz → `omega-for-f` → "That's √(k/m), in radians per second. Divide by 2π, or use 1/T." · 0.0119 Hz → `ms-not-s` → "Convert 84.0 ms to 0.0840 s first." |
| `fl-30` | period-frequency | Foundation | quantity | Pip times 30 swings, the test's method (F12): the stopwatch reads 2.52 s. The frequency? | 11.9 Hz | 1. Frequency is swings per second. 2. Swings ÷ seconds. 3. 30 ÷ 2.52. | 11.9 Hz, the same as the formula gives. | 0.084 Hz → `inverted-ratio` → "That's seconds per swing, the period. Flip it." · 30 Hz → `count-for-f` → "30 is the count. Divide it by the time." |
| `fl-compare` | period-frequency | Application | choice | The model ski swings at 11.9 Hz. One real ski measured 11.39–12.02 Hz in the 2018 study (F13), and first modes lie at 10–15 Hz (F15). The model's number is… | inside the range measured on real skis, so the model's numbers are realistic | 1. Is 11.9 between 11.39 and 12.02? 2. Is it between 10 and 15? 3. What does that say about the model? | Inside both ranges: the model was built to match real proportions (A2). It doesn't make the workshop's ski the research ski. | proof that the workshop's ski is the same ski as the research ski · "Matching a range doesn't make two skis the same; ours is a model (disclaimer 6)." → `model-is-product` · far too high for a ski / meaningless, because real skis can't be measured → `misread-range` |
| `fl-amp` | period-frequency | Foundation | choice | Pip releases from 5 mm instead of 2.5 mm. Each swing now takes… | the same time | 1. What's in T = 2π√(m/k)? 2. Is the release depth in it? 3. No. | The period doesn't depend on amplitude (F2). | twice as long · "A deeper release makes a bigger swing, not a slower one." / half as long / four times as long → `amp-changes-period` |
| `fl-heavier` | period-frequency | Challenge | quantity | A what-if: a heavier forebody model of 0.72 kg on the same 2,800 N/m. New frequency? | 9.93 Hz | 1. f = (1/2π)√(k/m). 2. k ÷ m = 3,889. 3. √ then ÷ 2π. | 9.93 Hz: 1.44 times the mass, 1.2 times slower, not 1.44. | 8.27 Hz → `linear-mass` → "Mass is under a square root." · 11.9 Hz → `same-value` → "The mass changed: work it through." |
| `fl-x-t` | shm-graphs | Challenge | quantity | Released from 2.5 mm (x = X at t = 0), T = 84.0 ms. Where is the tip 10.0 ms later, x = X cos(2πt/T)? In mm. | 1.83 mm | 1. 2π × 10.0 ÷ 84.0. 2. That's 0.748 radians. 3. 2.5 × cos(0.748), in radians. | 1.83 mm, still on its way back up toward the middle. | 2.50 mm → `degrees-mode` → "Set the calculator to radians." · 1.70 mm → `sin-for-cos` → "Starting from the end of the swing is a cosine." |
| `fl-graph-v` | shm-graphs | Foundation | choice | On the position trace, where is the tip moving fastest? | where the trace crosses the middle line | 1. Fastest = steepest. 2. Where is the trace steepest? 3. At the middle. | Speed is greatest passing through the rest position (F2). | at the top and bottom of the trace · "There it stops for an instant to turn round." / halfway up / it's the same everywhere → `graph-mixup` |
| `fl-graph-a` | shm-graphs | Application | choice | At the lowest point of the swing, the tip's acceleration is… | largest, pointing back up toward the middle | 1. Where is the bend force biggest? 2. F = ma. 3. Which way does it point? | At the ends the force, and so the acceleration, is largest and restoring. | zero, because the tip stops for an instant · "It stops for an instant, but the force is at its biggest." / largest, pointing down / smallest → `graph-mixup` |
| `fl-amax` | shm-graphs | Application | quantity | The 2.5 mm release, 2,800 N/m, 0.50 kg. The largest acceleration, kX ÷ m? | 14.0 m/s² | 1. The force at the end: kX. 2. a = F ÷ m. 3. 7.00 N ÷ 0.50 kg. | 14.0 m/s², about 1.4 times g. | 7.00 m/s² → `force-for-a` → "That's the force in newtons. Divide by the mass." · 0.0714 m/s² → `inverted-ratio` |
| `fl-energy` | energy-in-shm | Foundation | quantity | For a bigger swing, Pip bends the tip 20 mm (model). Energy stored in the bend, ½kX²? | 0.560 J | 1. ½kX². 2. 20 mm = 0.020 m; square it. 3. 0.5 × 2,800 × 0.0004. | 0.560 J. | 1.12 J → `forgot-half` → "½kX² has a ½." · 28.0 J → `forgot-square` → "Square the 0.020." · 560,000 J → `mm-not-m` |
| `fl-vmax` | energy-in-shm | Application | quantity | All 0.560 J becomes motion at the middle. The top speed, X√(k/m)? | 1.50 m/s | 1. ½kX² = ½mv². 2. √(k/m) = √5,600. 3. 0.020 × 74.8. | 1.50 m/s. | 112 m/s → `forgot-root` → "Take the square root of k/m." · 1.06 m/s → `forgot-half` → "From ½mv² = 0.560 J, v² = 2 × 0.560 ÷ 0.50." |
| `fl-ke-mid` | energy-in-shm | Challenge | quantity | Halfway out (x = 10 mm) on that 20 mm swing, how much of the 0.560 J is motion? | 0.420 J | 1. Bend energy at x: ½kx². 2. ½ × 2,800 × 0.010². 3. The rest is motion. | 0.560 − 0.140 = 0.420 J. | 0.140 J → `pe-for-ke` → "That's what the bend holds. The rest is motion." · 0.280 J → `linear-energy` → "Energy goes with x², not x." |
| `fl-write` | period-frequency | Application | written | Pip asks: "If I bend the tip twice as far, does it swing faster? And does that change the 30-swing timing?" Answer with your numbers. | (written; saved) | 1. What's in T = 2π√(m/k)? 2. What changes with a deeper bend? 3. What would change T? | A good answer says T stays 84.0 ms and 30 swings still take about 2.52 s; the swing gets taller and stores more energy; only m or k change the rhythm. | — |
| `kc-fl-1` | restoring-force | Foundation | quantity | 3,200 N/m bent 0.015 m. Force? | 48.0 N | 1. kx. 2. 3,200 × 0.015. 3. In N. | 48.0 N. | 213,000 N → `divided` |
| `kc-fl-2` | period-frequency | Application | quantity | 0.40 kg on 2,500 N/m. Period, in ms? | 79.5 ms | 1. 2π√(m/k). 2. √(0.40 ÷ 2,500). 3. × 2π, then × 1,000. | 79.5 ms. | 12.6 ms → `forgot-2pi` |
| `kc-fl-3` | energy-in-shm | Foundation | choice | As the tip passes through the middle of a swing, its energy is… | all motion (kinetic) | 1. Is the ski bent there? 2. Is it moving? 3. Fastest. | At the middle the bend holds none, so it's all kinetic (F3). | all in the bent ski / zero → `pe-for-ke` · split half and half → `linear-energy` |
| `kc-fl-4` | period-frequency | Foundation | quantity | 30 swings take 2.40 s. Frequency? | 12.5 Hz | 1. Swings ÷ seconds. 2. 30 ÷ 2.40. 3. In Hz. | 12.5 Hz. | 0.080 Hz → `inverted-ratio` · 30 Hz → `count-for-f` |

### Lesson 2: Ripples

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `rp-damp-what` | damping | Foundation | choice | What does damping do to a ski's swing? | takes energy out of each swing, so the vibration dies away | 1. Without it? 2. Where does the energy go? 3. Out, as heat. | Damping removes energy each swing (F4). | makes the ski stiffer · "That's the spring's job, k." / adds energy to each swing → `damping-is-spring` · changes how fast it swings, and nothing else → `damping-changes-f` |
| `rp-no-damp` | damping | Foundation | choice | In the model with no damping at all, a released tip would… | keep swinging forever | 1. Where could its energy go? 2. Nowhere. 3. So… | With no energy taken out, the swing never ends. | stop after one swing / stop at once / slowly bend down and stay there → `damping-is-spring` |
| `rp-half` | damping | Foundation | quantity | Ski A's swing halves every 0.40 s (model, rounded from the 2018 study's 0.399 s, F14). Released from 2.5 mm, how big is its swing after 0.80 s, in mm? | 0.625 mm | 1. How many half-lives in 0.80 s? 2. Two. 3. Halve 2.5 mm, then halve again. | 2.5 × 0.5² = 0.625 mm: a quarter. | 1.25 mm → `one-step` → "That's after one half-life. 0.80 s is two." · 0 mm → `all-gone` → "Each half-life halves what's left; it never quite reaches zero." |
| `rp-half-b` | damping | Application | number | Ski B's swing halves every 0.20 s (model). What percentage of its starting swing is left after 0.80 s? | 6.25 | 1. Half-lives in 0.80 s: 0.80 ÷ 0.20. 2. Four. 3. 0.5⁴ × 100. | 6.25%: Ski A still has 25% at the same moment. | 25 → `wrong-ski` → "That's Ski A's. Ski B's half-life is 0.20 s." · 50 → `one-step` · 12.5 → `off-by-one` → "Count again: 0.80 ÷ 0.20 = 4 half-lives." |
| `rp-time-eighth` | damping | Application | quantity | How long until Ski A's swing is an eighth of where it started? | 1.20 s | 1. ½ × ½ × ½ = ⅛. 2. Three half-lives. 3. 3 × 0.40 s. | 1.20 s. | 3.20 s → `linear-halflife` → "An eighth is three halvings, not eight half-lives." · 0.80 s → `off-by-one` |
| `rp-swings` | damping | Application | number | Ski A swings once every 84.0 ms. How many swings fit in one 0.40 s half-life? | 4.76 | 1. Half-life ÷ period. 2. Both in seconds. 3. 0.40 ÷ 0.0840. | 4.76 swings: Ski A crosses the middle many times before halving, so it's lightly underdamped. | 0.21 → `inverted-ratio` → "Divide the half-life by the period." |
| `rp-per-swing` | damping | Challenge | number | What percentage of its amplitude does Ski A keep from one swing to the next? (Each swing is 0.0840 s of the 0.40 s half-life.) | 86.5 | 1. One swing is 0.0840 ÷ 0.40 of a half-life. 2. 0.5^(0.0840 ÷ 0.40). 3. × 100. | 0.5^0.21 = 0.865: 86.5% kept each swing. | 50 → `per-swing-half` → "It halves every half-life, not every swing." · 89.5 → `linear-share` → "The decay multiplies; it doesn't lose equal slices." |
| `rp-energy-half` | damping | Challenge | number | After one amplitude half-life, what percentage of the swing's energy is left? | 25 | 1. Energy goes as amplitude² (F3). 2. The amplitude is × 0.5. 3. Square it. | 0.5² = 25%. | 50 → `energy-for-amplitude` → "That's the amplitude. Energy goes as its square." · 70.7 → `root-not-square` → "Square the 0.5; don't take its root." |
| `rp-compare` | damping | Foundation | choice | Ski B's half-life (0.20 s) is half of Ski A's (0.40 s). So Ski B… | takes half as long to lose the same share of its swing | 1. What does a half-life measure? 2. Time to halve. 3. Shorter half-life… | Ski B reaches any share in half the time: it goes quiet faster. | swings at half the frequency · "Both skis share k and m in the model, so both swing at 11.9 Hz." → `damping-changes-f` · swings twice as far / is twice as stiff → `damping-is-spring` |
| `rp-type-under` | damping-types | Foundation | choice | Trace 1 overshoots the middle again and again, each swing smaller. It's… | underdamped | 1. Does it overshoot? 2. More than once? 3. Light damping. | Underdamped (F4), like both test skis. | critically damped / overdamped · undamped · "An undamped swing wouldn't shrink." → `type-mixup` |
| `rp-type-crit` | damping-types | Application | choice | Trace 2 returns to the middle as fast as possible (OpenStax's words). It's… | critically damped | 1. Fastest return. 2. F4's phrase. 3. … | Critically damped (F4). | underdamped / overdamped · "Overdamped is slower." / undamped → `type-mixup` |
| `rp-type-over` | damping-types | Foundation | choice | Trace 3 creeps back slowly and never overshoots. It's… | overdamped | 1. No overshoot. 2. Slow. 3. Too much damping. | Overdamped (F4). | underdamped / critically damped · "Critical is the fastest return; this is slower." / undamped → `type-mixup` |
| `rp-drive` | driving-frequency | Foundation | quantity | Ripples 0.50 m apart, crossed at 5.0 m/s (model). How often does the ski hit one? | 10.0 Hz | 1. Ripples per second. 2. Metres per second ÷ metres per ripple. 3. 5.0 ÷ 0.50. | 10.0 Hz. | 0.100 Hz → `inverted-ratio` → "That's seconds per ripple. Flip it." · 2.50 Hz → `multiplied` |
| `rp-gap-time` | driving-frequency | Foundation | quantity | At 5.0 m/s over the 0.50 m ripples, the time from one ripple to the next, in ms? | 100 ms | 1. Time = distance ÷ speed. 2. 0.50 ÷ 5.0 in seconds. 3. × 1,000. | 0.100 s = 100 ms, the driving period. | 10,000 ms → `inverted-ratio` · 0.1 ms → `s-not-ms` → "0.100 s is 100 ms." |
| `rp-drive-cm` | driving-frequency | Application | quantity | Ripples 80 cm apart at 10 m/s. Driving frequency? | 12.5 Hz | 1. cm to m: 0.80 m. 2. v ÷ d. 3. 10 ÷ 0.80. | 12.5 Hz. | 0.125 Hz → `cm-not-m` → "Use 0.80 m." · 8.0 Hz → `multiplied` |
| `rp-res-speed` | resonance | Application | quantity | The test ski's natural frequency is 11.9 Hz. Over the 0.50 m ripples, at what speed do the ripples match it? | 5.95 m/s | 1. f_drive = v ÷ d. 2. So v = f × d. 3. 11.9 × 0.50. | 5.95 m/s, a model speed (disclaimer 3). | 0.0420 m/s → `inverted-ratio` · 37.4 m/s → `omega-for-f` → "Use f in hertz, not 2πf." · 23.8 m/s → `divided` |
| `rp-res-which` | resonance | Foundation | choice | Over ripples 1.0 m apart, which speed shakes the model ski hardest? | 12 m/s | 1. Which speed makes about 11.9 ripples a second? 2. v ÷ 1.0 m. 3. Match it. | 12 m/s puts the ripples at the ski's own 11.9 Hz (F5). | 6.0 m/s · "That's 6 ripples a second: half the ski's frequency." → `half-match` · 9.0 m/s / 15 m/s · "Faster isn't always worse: it's the match that matters." → `faster-is-worse` |
| `rp-res-spacing` | resonance | Application | quantity | At 9.5 m/s, what ripple spacing would hit the ski's 11.9 Hz? | 0.798 m | 1. d = v ÷ f. 2. 9.5 ÷ 11.9. 3. In metres. | 0.798 m. | 113 m → `multiplied` · 1.25 m → `inverted-ratio` |
| `rp-res-damp` | resonance | Application | choice | Ski B has more damping than Ski A. On the resonance curve, Ski B's peak is… | lower and wider | 1. F5: less damping, narrower. 2. Greatest response for the least damping. 3. So more damping… | "The less the damping, the narrower the resonance" (F5), and the biggest response comes with the least damping. | taller and narrower / gone at every speed → `damping-removes-resonance` · moved to a much higher speed · "Damping changes the peak's height and width, not where it sits (much)." → `damping-changes-f` |
| `rp-res-heavier` | resonance | Challenge | quantity | The heavier 0.72 kg forebody swings at 9.93 Hz. Over the 0.50 m ripples, its resonance speed? | 4.96 m/s (4.965) | 1. v = f × d. 2. 9.93 × 0.50. 3. In m/s. | 4.96 m/s: a heavier forebody resonates at a lower speed. | 4.13 m/s → `linear-mass` → "The frequency already includes the square root; just multiply by d." · 5.95 m/s → `same-value` |
| `rp-real` | resonance | Application | choice | On real snow, the 2018 study found the shaking skiers felt was strongest between 1.5 and 8 Hz, with another band of about 8.5–35 Hz when skidding (F16). What does that say about the ripple model? | real snow and real skiing shake the ski at many frequencies at once, so evenly spaced ripples are one simplified piece of the story | 1. Are real ripples evenly spaced? 2. One spacing, one frequency. 3. Many spacings… | The model shows one mechanism (A4). Real snow drives a spread of frequencies. | the physics of resonance is wrong for skis / skis can never resonate on snow → `model-is-wrong` → "Resonance is real physics (F5); the model just simplifies the snow." · the skiers in the study were skiing too slowly → `speed-advice` → "The lesson isn't about how fast to ski; it's about what drives a vibration." |
| `rp-write` | resonance | Application | written | The test skier says Ski A chatters over the 0.50 m ripples at one speed and not slower or faster, and Ski B hardly chatters. Explain it with your numbers. | (written; saved) | 1. The ripples' frequency. 2. The ski's. 3. The match, and the half-lives. | A good answer names the driving frequency, the natural frequency and resonance near 5.95 m/s, says Ski B's shorter half-life makes its peak lower and wider, and says the speeds are model values, not advice. | — |
| `kc-rp-1` | damping-types | Foundation | choice | Which returns to rest fastest? | critically damped | 1. "As quickly as possible". 2. F4. 3. … | Critically damped (F4). | underdamped / overdamped / undamped → `type-mixup` |
| `kc-rp-2` | driving-frequency | Foundation | quantity | Ripples 0.60 m apart at 7.2 m/s. Driving frequency? | 12.0 Hz | 1. v ÷ d. 2. 7.2 ÷ 0.60. 3. In Hz. | 12.0 Hz. | 0.0833 Hz → `inverted-ratio` |
| `kc-rp-3` | damping | Foundation | quantity | A 4.0 mm swing with a 0.25 s half-life. After 0.50 s, in mm? | 1.00 mm | 1. Two half-lives. 2. Halve twice. 3. 4.0 × 0.5². | 1.00 mm. | 2.00 mm → `one-step` · 0 → `all-gone` |
| `kc-rp-4` | resonance | Foundation | choice | Resonance happens when… | the driving frequency matches the natural frequency | 1. Two frequencies. 2. Which two? 3. Equal. | Matching frequencies (F5). | the ripples are as big as possible / the speed is as high as possible → `faster-is-worse` · the ski has no damping at all → `damping-removes-resonance` |

### Lesson 3: Haul Rope

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `rw-parts` | wave-properties | Foundation | choice | On the drawn rope wave, the distance from one crest to the next is the… | wavelength | 1. Crest to crest. 2. A length. 3. λ. | Wavelength (F6). | amplitude · "Amplitude is middle to crest." / frequency / period → `amp-for-lambda` |
| `rw-amp` | wave-properties | Application | choice | Sol tugs harder: a taller bump. Does it run along the rope faster? | no: in the model, v = √(T ÷ μ) has no amplitude in it | 1. What sets the speed on a rope? 2. Tension and mass per metre. 3. Not the bump's height. | The model's speed depends only on T and μ (A6). | yes, twice as fast / yes, a little faster / it doesn't move at all → `amp-changes-speed` |
| `rw-type-rope` | wave-types | Foundation | choice | The rope moves up and down while the bump runs along it. That's a… | transverse wave | 1. Which way does the rope move? 2. Across the wave's path. 3. Transverse. | Transverse (F6). | longitudinal wave / a sound wave / not a wave at all → `type-mixup` |
| `rw-type-sound` | wave-types | Foundation | choice | The thud of the tug reaches your ear through the air as a… | longitudinal wave | 1. Which way does the air move? 2. Back and forth along the path. 3. Longitudinal. | Sound in air is longitudinal (F8). | transverse wave / a standing wave / a pulse on the rope → `type-mixup` |
| `rw-carry` | wave-types | Application | choice | The bump reaches the next tower in well under a second. Did the rope itself travel to the tower? | no: each bit of rope moves sideways and back; the disturbance is what travels along | 1. Which way does each bit of rope move? 2. Across (F6). 3. So what travels? | A wave moves a disturbance along; the material only moves across and back. | yes: the rope runs to the next tower with the pulse / yes, but only the rope's surface / no: nothing travels, the pulse stays at the tower → `material-travels` |
| `rw-speed-fl` | wave-speed | Foundation | quantity | Sol sees waves at 0.80 Hz with crests 190 m apart. Their speed? | 152 m/s | 1. v = fλ. 2. — 3. 0.80 × 190. | 152 m/s. | 238 m/s → `inverted-ratio` → "λ ÷ f isn't a speed. Multiply." · 0.00421 m/s → `divided` |
| `rw-mu` | wave-speed | Foundation | number | One maker's data sheet lists a 30 mm hauling rope at 317 kg per 100 m (F26). Its mass per metre, in kg/m? | 3.17 | 1. Per metre, not per 100 m. 2. ÷ 100. 3. 317 ÷ 100. | 3.17 kg/m. | 317 → `per-100` → "That's per 100 m. Divide by 100." · 0.315 → `inverted-ratio` |
| `rw-string-v` | wave-speed | Application | quantity | The Park Chair's rope on its slack side: 120 kN of tension (model, Unit 7) and 3.17 kg/m. Wave speed, v = √(T ÷ μ)? | 195 m/s (194.6) | 1. 120 kN = 120,000 N. 2. 120,000 ÷ 3.17. 3. Square root. | 194.6 m/s. | 37,900 m/s → `forgot-root` · 6.15 m/s → `kn-not-n` → "Use newtons: 120 kN = 120,000 N." · 0.00514 m/s → `inverted-ratio` |
| `rw-trip` | wave-speed | Application | quantity | At 194.6 m/s, how long does the bump take to reach the next tower, 100 m away? | 0.514 s | 1. Time = distance ÷ speed. 2. 100 ÷ 194.6. 3. In s. | 0.514 s. | 1.03 s → `round-trip` → "That's there and back. One way only." · 19,500 s → `multiplied` |
| `rw-lambda1` | standing-waves | Foundation | quantity | The towers are 100 m apart. The longest standing wave fits half a wavelength between them. λ₁? | 200 m | 1. The span is λ ÷ 2. 2. λ = 2L. 3. 2 × 100. | 200 m. | 100 m → `half-wave` → "The span holds half a wavelength." |
| `rw-f1` | standing-waves | Application | quantity | v = 194.6 m/s, span 100 m. The rope's fundamental, f₁ = v ÷ 2L? | 0.973 Hz | 1. f = v ÷ λ. 2. λ₁ = 200 m. 3. 194.6 ÷ 200. | 0.973 Hz: far below hearing; you'd see it as a slow swing. | 1.95 Hz → `forgot-2` → "Divide by 2L, not L." · 1.03 Hz → `inverted-ratio` |
| `rw-period` | wave-properties | Foundation | quantity | f₁ = 0.973 Hz. The period of that swing? | 1.03 s (1.028) | 1. T = 1/f. 2. 1 ÷ 0.973. 3. In s. | 1.03 s: the same as the bump's round trip, tower to tower and back. | 0.973 s → `same-value` → "T is 1 ÷ f." |
| `rw-f3` | standing-waves | Application | quantity | f₁ = 0.9728 Hz. The third harmonic? | 2.92 Hz (2.918) | 1. fₙ = n × f₁. 2. n = 3. 3. 3 × 0.9728. | 2.92 Hz. | 1.95 Hz → `wrong-harmonic` → "That's the second." · 0.973 Hz → `same-value` |
| `rw-nodes` | standing-waves | Application | number | The bench shows harmonics 1–3. How many nodes would the 4th harmonic have, counting both towers? | 5 | 1. Draw four loops. 2. A node between each pair, and one at each tower. 3. Count. | 5 nodes (n + 1). | 4 / 3 → `forgot-end` → "The towers are nodes too." |
| `rw-tight` | standing-waves | Challenge | quantity | Sol's what-if: the same 100 m span on the tight side, at 180 kN (Unit 7's model value), 1.5 times the slack side's 120 kN. The new fundamental? | 1.19 Hz (1.191) | 1. New v = √(180,000 ÷ 3.17). 2. 238.3 m/s. 3. ÷ 200 m. | 1.19 Hz: √1.5 ≈ 1.22 times higher, not 1.5 (F7: more tension, higher frequencies). | 1.46 Hz → `linear-tension` → "Frequency rises as the square root of tension." · 0.973 Hz → `same-value` |
| `rw-con` | interference | Foundation | quantity | Two bumps, 6.0 cm and 4.0 cm, meet crest on crest. Height where they overlap, in cm? | 10.0 cm | 1. In step: add. 2. — 3. 6.0 + 4.0. | 10.0 cm, constructive (F7). | 2.0 cm → `subtracted` |
| `rw-des` | interference | Application | quantity | The same bumps meet crest on trough. Height where they overlap, in cm? | 2.0 cm | 1. Out of step: subtract. 2. — 3. 6.0 − 4.0. | 2.0 cm, destructive (F7). | 10.0 cm → `added` → "Crest on trough: they pull opposite ways." |
| `rw-cancel` | interference | Foundation | choice | Two equal bumps meet exactly out of step. Where they overlap… | they cancel to zero | 1. Equal sizes. 2. Opposite directions. 3. Subtract. | Pure destructive interference gives zero (F7). | they double / the bigger one wins / they bounce off each other → `added` |
| `rw-beam` | standing-waves | Application | number | The 1994 tests measured a slalom ski's first two modes at 10.880 Hz and 40.806 Hz (F19). How many times the first is the second? | 3.75 | 1. "How many times" divides. 2. Second ÷ first. 3. 40.806 ÷ 10.880. | 3.75: a string's second harmonic would be exactly 2. | 2 → `string-harmonics` → "That's a string. Divide the measured numbers." · 29.9 → `difference-for-ratio` → "'How many times' divides." · 0.267 → `inverted-ratio` |
| `rw-beam-string` | standing-waves | Foundation | choice | A string's modes go 1 : 2 : 3 : 4. The ski's measured modes go 1 : 3.75 : 9.11 : 17.33 (F19). So… | a ski is a beam, not a string: its modes aren't whole-number multiples of the first | 1. Are 3.75 and 9.11 whole numbers? 2. A stiff beam isn't a string. 3. … | A ski's modes are standing waves on a stiff beam, which don't follow the string's pattern (A5). | the 1994 measurements must be wrong / a ski has no standing waves / the ski's second mode is its second harmonic, 2 × f₁ → `string-harmonics` |
| `rw-write` | standing-waves | Application | written | Sol asks: "Why does the haul rope have a 'note' nobody can hear, and why doesn't a ski ring like a guitar string?" | (written; saved) | 1. f₁ = v ÷ 2L, and the hearing range. 2. The ski's ratios. 3. String vs beam. | A good answer gives 0.973 Hz (below 20 Hz), explains f₁ = v ÷ 2L, and uses 3.75 vs 2 to say a ski's modes aren't harmonics. | — |
| `kc-rw-1` | wave-speed | Foundation | quantity | 0.60 Hz with λ = 250 m. Speed? | 150 m/s | 1. fλ. 2. 0.60 × 250. 3. m/s. | 150 m/s. | 417 m/s → `inverted-ratio` |
| `kc-rw-2` | wave-types | Foundation | choice | In a longitudinal wave, the material moves… | back and forth along the wave's direction | 1. "Longitudinal": along. 2. — 3. — | Parallel to the direction of travel (F6). | across the wave's direction / in circles / not at all → `type-mixup` |
| `kc-rw-3` | standing-waves | Application | quantity | A span of 80 m with waves at 160 m/s. Fundamental? | 1.00 Hz | 1. v ÷ 2L. 2. 2L = 160 m. 3. 160 ÷ 160. | 1.00 Hz. | 2.00 Hz → `forgot-2` |
| `kc-rw-4` | interference | Foundation | choice | Crest meets crest. That's… | constructive interference | 1. In step. 2. They add. 3. — | Constructive (F7). | destructive interference / a node / a standing wave → `subtracted` |

### Lesson 4: Mountain Sounds

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `ms-long` | sound-waves | Foundation | choice | The ski's ring reaches you as… | a longitudinal pressure wave in the air | 1. What carries it? 2. Squeezes and stretches. 3. Along the path. | Compressions and rarefactions moving out as longitudinal pressure waves (F8). | a transverse wave in the air / tiny bits of the ski flying to your ear / light → `type-mixup` |
| `ms-hear` | sound-waves | Application | multi | The 1994 tests measured a slalom ski's modes at 10.9, 40.8, 99.1 and 188.5 Hz (F19). People hear about 20–20,000 Hz (F9). Tick every mode you could hear. | mode 2, 40.8 Hz; mode 3, 99.1 Hz; mode 4, 188.5 Hz | 1. Compare each with 20 Hz. 2. Which is below it? 3. The rest are in range. | Modes 2–4. Mode 1 is a shake you feel, not a note. | all four ticked → `below-hearing` → "10.9 Hz is below 20 Hz." · only mode 1 → `below-hearing` (set traps) |
| `ms-lambda` | sound-waves | Application | quantity | In the 20 °C workshop (343 m/s, F9), what's the wavelength of the ski's 99.1 Hz mode? | 3.46 m | 1. λ = v ÷ f. 2. — 3. 343 ÷ 99.1. | 3.46 m. | 0.289 m → `inverted-ratio` · 34,000 m → `multiplied` |
| `ms-lambda-cold` | sound-waves | Challenge | quantity | The same 99.1 Hz outdoors at 0 °C (331 m/s, F9)? | 3.34 m | 1. Same formula. 2. Cold air: 331 m/s. 3. 331 ÷ 99.1. | 3.34 m: same pitch, shorter wavelength in cold air. | 3.46 m → `warm-speed` → "Outdoors it's 0 °C: use 331 m/s." · 0.299 m → `inverted-ratio` |
| `ms-bench-pitch` | pitch-frequency | Foundation | choice | On the bench, Ski A's tip swings 11.9 times a second. Is that a pitch you can hear? | no: 11.9 times a second is below the 20 Hz people can hear, so it's a shake, not a note | 1. What's the lowest pitch people hear? 2. 20 Hz (F9). 3. Compare. | Below 20 Hz: felt, not heard. | yes, as a low hum / yes, but only in the cold / no, because a ski makes no sound at all → `below-hearing` |
| `ms-ripple-pitch` | pitch-frequency | Application | quantity | Very fine ripples 0.040 m apart (model), crossed at 8.0 m/s. How many times a second do they hit the ski? | 200 Hz | 1. Ripples per second. 2. v ÷ d. 3. 8.0 ÷ 0.040. | 200 Hz: inside the hearing range, so it's a buzz you hear. | 0.005 Hz → `inverted-ratio` · 0.32 Hz → `multiplied` · 2.0 Hz → `cm-not-m` → "0.040 m is 4.0 cm; use metres." |
| `ms-chairs` | pitch-frequency | Application | quantity | Running, the Park Chair's rope moves at 5.0 m/s (Cinder Peak's lift room), and its chairs are 20 m apart (model). How many seconds between chairs passing a tower? | 4.00 s | 1. Time = distance ÷ speed. 2. 20 ÷ 5.0. 3. In s. | 4.00 s between clunks: 0.25 a second. | 0.25 s → `inverted-ratio` → "That's clunks per second. Seconds between them is d ÷ v." · 100 s → `multiplied` |
| `ms-chairs-hear` | pitch-frequency | Foundation | choice | A clunk every 4.00 s, 0.25 times a second. At the tower you hear… | separate clunks, a rhythm, not a pitch | 1. Is 0.25 Hz above 20 Hz? 2. No. 3. So each clunk is heard on its own. | A repeating event becomes a pitch only above about 20 Hz (F9). | a low note / a high whine · nothing, because 0.25 Hz is silent · "Each clunk is a sound; their repeat rate is just too slow to be a pitch." → `below-hearing` |
| `ms-db` | decibels | Application | number | One groomer's sound reaches the listener at 5.0 × 10⁻⁵ W/m² (model). Its level, β = 10 log₁₀(I ÷ 10⁻¹²), in dB? | 77.0 | 1. I ÷ I₀ = 5.0 × 10⁷. 2. log₁₀ of that is 7.70. 3. × 10. | 77.0 dB, inside the 74–78 dBA one resort measured for grooming machines (F28). | 7.70 → `forgot-10` · −77.0 → `inverted-ratio` |
| `ms-db-two` | decibels | Challenge | number | Two equal groomers together, each 77.0 dB. The level now, in dB? | 80.0 | 1. Intensities add: × 2. 2. × 2 adds about 3 dB (F10). 3. 10 log₁₀(1.0 × 10⁸). | 80.0 dB. | 154 → `added-db` → "Decibels don't add. Intensities do." · 77.0 → `same-value` |
| `ms-db-ten` | decibels | Application | number | Ten equal snow guns, each 90 dB at the listener (model). The level, in dB? | 100 | 1. Intensity × 10. 2. × 10 adds 10 dB (F10). 3. — | 100 dB. | 900 → `added-db` · 90 → `same-value` |
| `ms-db-ratio` | decibels | Challenge | number | At one resort the loudest snowmaking machine measured 116 dBA and a groomer about 76 dBA (F28). How many times the intensity is the louder? | 10,000 | 1. A 40 dB gap. 2. Every 10 dB is × 10. 3. × 10 four times. | 10⁴ = 10,000 times. | 40 → `linear-db` → "A dB gap isn't a ratio; each 10 dB is × 10." · 1.53 → `ratio-of-db` → "Compare intensities, not decibel numbers." |
| `ms-dop-app` | doppler | Application | quantity | A snowmobile's engine note is 200 Hz (model). It heads toward you at 15 m/s (model) outdoors (331 m/s). What do you hear? f × 331 ÷ (331 − 15) | 209 Hz (209.5) | 1. Approaching: higher. 2. 331 − 15 = 316. 3. 200 × 331 ÷ 316. | 209.5 Hz. | 191 Hz → `doppler-reversed` → "Coming toward you: higher, so subtract in the bottom." · 200 Hz → `same-value` |
| `ms-dop-rec` | doppler | Application | quantity | And as it goes away at 15 m/s? | 191 Hz (191.3) | 1. Going away: lower. 2. 331 + 15. 3. 200 × 331 ÷ 346. | 191.3 Hz. | 209 Hz → `doppler-reversed` · 200 Hz → `same-value` |
| `ms-dop-why` | doppler | Foundation | choice | Why is the note higher as the snowmobile comes toward you? | each wave starts a little closer, so the waves bunch up ahead of it | 1. It moves between waves. 2. The next wave starts nearer you. 3. Shorter wavelength, higher f. | The source's motion squeezes the waves ahead (F11). | the engine speeds up as it comes / sound travels faster toward you / the cold air gets thinner → `doppler-reversed` |
| `ms-dop-rider` | doppler | Challenge | choice | What does the driver hear from their own engine as they ride? | no shift: the driver moves with the engine | 1. Does the distance to the engine change? 2. No. 3. So… | Only motion between source and listener shifts the pitch. | higher the whole time / lower the whole time / higher, then lower → `doppler-reversed` |
| `ms-write` | doppler | Application | written | For the Vibration Report: which of today's vibrations could you hear, and which only feel or see? Then describe the snowmobile's pass with your numbers. | (written; saved) | 1. Compare each with 20 Hz. 2. The ski's modes, the rope, the chairs. 3. 209 then 191 Hz. | A good answer sorts the swing (11.9 Hz), the rope (0.973 Hz) and the chairs (0.25 Hz) as below hearing, modes 2–4 and the ripple buzz as heard, and gives 209 → 191 Hz with the reason. | — |
| `kc-ms-1` | sound-waves | Foundation | choice | Sound in air is a… | longitudinal wave | 1. Squeezes along the path. 2. — 3. — | Longitudinal (F8). | transverse wave / standing wave / ray of light → `type-mixup` |
| `kc-ms-2` | sound-waves | Foundation | quantity | A 165.5 Hz note outdoors (331 m/s). Wavelength? | 2.00 m | 1. λ = v ÷ f. 2. — 3. 331 ÷ 165.5. | 2.00 m. | 0.500 m → `inverted-ratio` |
| `kc-ms-3` | decibels | Application | number | A 65 dB sound, made 1,000 times as intense. New level? | 95 | 1. × 10 → +10 dB. 2. × 1,000 → +30 dB. 3. — | 95 dB. | 1,065 → `linear-db` → "× 1,000 isn't + 1,000 dB." · 65,000 → `added-db` |
| `kc-ms-4` | doppler | Foundation | choice | A snowmobile moving away from you: the pitch you hear is… | lower than the engine's own | 1. Waves spread out behind. 2. Longer λ. 3. Lower f. | Lower (F11). | higher / the same / silent → `doppler-reversed` |

### Independent practice sheets

| Sheet | Lesson | Skill | Space | Count | Answer | Traps |
|---|---|---|---|---|---|---|
| `p-fl-period` | 1 | period-frequency | m 0.30–0.80 kg (0.10) × k 2,000–4,000 N/m (500) | 30 | 2π√(m/k), in ms | √(m/k) → `forgot-2pi` · 2π√(k/m) → `inverted-ratio` |
| `p-rp-drive` | 2 | driving-frequency | d 0.25–1.00 m (0.25) × v 4–13 m/s (1) | 40 | v ÷ d (Hz) | d ÷ v → `inverted-ratio` · d × v → `multiplied` (each dropped where it equals the key, as at d = 1.00 m) |
| `p-rp-half` | 2 | damping | A₀ 3.2, 4.0, 4.8, 6.4 mm × t½ 0.20, 0.25, 0.40 s × 1–3 half-lives | 36 | A₀ × 0.5ⁿ (mm) | one half-life → `one-step` · zero → `all-gone` |
| `p-rw-f1` | 3 | standing-waves | L 60–120 m (20) × T 40–100 kN (20) × μ 2.76, 3.17 kg/m (F26) | 32 | √(T/μ) ÷ 2L (Hz) | ÷ L → `forgot-2` · T in kN → `kn-not-n` |
| `p-ms-dop` | 4 | doppler | f 150–300 Hz (50) × v 5–25 m/s (5) × coming, going; 331 m/s | 40 | f × 331 ÷ (331 ∓ v) (Hz) | the other sign → `doppler-reversed` · f → `same-value` |

Every sheet prompt uses "an" before 8, 11 and 18 where a number follows an article (none of the templates puts one there; the implementer's test checks the rendered prompts).

### Final certification (12 items; four rounds, A to D, the same items with new numbers)

| ID | Lesson | Skill | Level | Prompt (round numbers in braces) | Answer | Traps |
|---|---|---|---|---|---|---|
| `f-fl-k` | 1 | `spring-rate` | Foundation | A {F} N push bends a ski tip {x} mm. Spring rate? | {F ÷ x} N/m | F × x → `multiplied` · F ÷ (x in mm) as N/m → `mm-not-m` |
| `f-fl-freq` | 1 | `period-frequency` | Application | A forebody of {m} kg on {k} N/m. Frequency? | {(1/2π)√(k/m)} Hz | √(k/m) → `omega-for-f` · the period → `period-for-f` |
| `f-fl-energy` | 1 | `energy-in-shm` | Application | A {k} N/m tip bent {X} mm. Energy stored? | {½kX²} J | no ½ → `forgot-half` · X not squared → `forgot-square` |
| `f-rp-half` | 2 | `damping` | Application | Released from {A₀} mm, half-life {t½} s. Amplitude after {t} s, in mm? | {A₀ × 0.5^(t/t½)} mm | one half-life → `one-step` · 0 → `all-gone` |
| `f-rp-drive` | 2 | `driving-frequency` | Foundation | Ripples {d} m apart, crossed at {v} m/s. Driving frequency? | {v ÷ d} Hz | d ÷ v → `inverted-ratio` · d × v → `multiplied` |
| `f-rp-res` | 2 | `resonance` | Application | The ski's first mode is {f} Hz; ripples {d} m apart. Resonance speed? | {f × d} m/s | d ÷ f → `inverted-ratio` · f ÷ d → `divided` · 2πf × d → `omega-for-f` |
| `f-rw-speed` | 3 | `wave-speed` | Application | A rope at {T} kN with {μ} kg/m. Wave speed? | {√(T/μ)} m/s | no root → `forgot-root` · T in kN → `kn-not-n` |
| `f-rw-f1` | 3 | `standing-waves` | Challenge | A span of {L} m between towers; waves at {v} m/s. Fundamental? | {v ÷ 2L} Hz | ÷ L → `forgot-2` · 2L ÷ v → `inverted-ratio` |
| `f-rw-interf` | 3 | `interference` | Foundation | Pulses of {a} cm and {b} cm meet {in step / out of step}. Height where they overlap, in cm? | {a + b or a − b} cm | the other one → `subtracted` / `added` |
| `f-ms-lambda` | 4 | `sound-waves` | Foundation | A sound at {f} Hz outdoors (331 m/s). Wavelength? | {331 ÷ f} m | f ÷ 331 → `inverted-ratio` · 331 × f → `multiplied` |
| `f-ms-db` | 4 | `decibels` | Application | A sound of {I} W/m² at the listener. Level, in dB? (number) | {10 log₁₀(I ÷ 10⁻¹²)} | no × 10 → `forgot-10` · I₀ ÷ I → `inverted-ratio` |
| `f-ms-dop` | 4 | `doppler` | Challenge | A {f} Hz engine note, {v} m/s, {coming toward you / going away}; sound at 331 m/s. Heard frequency? | {f × 331 ÷ (331 ∓ v)} Hz | the other sign → `doppler-reversed` · f → `same-value` |

**The rounds** (A10 computes every answer):

| ID | A | B | C | D |
|---|---|---|---|---|
| `f-fl-k` | 39 N, 12 mm → 3,250 | 33, 15 → 2,200 | 52, 20 → 2,600 | 27, 7.5 → 3,600 |
| `f-fl-freq` | 0.40 kg, 3,600 → 15.1 Hz | 0.80, 2,000 → 7.96 | 0.36, 1,600 → 10.6 | 0.25, 2,500 → 15.9 |
| `f-fl-energy` | 3,200, 25 mm → 1.00 J | 2,500, 30 → 1.13 (1.125) | 4,000, 18 → 0.648 | 2,000, 35 → 1.23 (1.225) |
| `f-rp-half` | 3.2 mm, 0.25 s, 0.75 s → 0.400 mm | 4.0, 0.40, 1.20 → 0.500 | 2.4, 0.30, 0.60 → 0.600 | 7.2, 0.25, 1.00 → 0.450 |
| `f-rp-drive` | 0.40 m, 7.0 m/s → 17.5 Hz | 0.60, 8.4 → 14.0 | 0.25, 4.5 → 18.0 | 1.20, 10.8 → 9.00 |
| `f-rp-res` | 12.0 Hz, 0.80 m → 9.60 m/s | 10.5, 0.60 → 6.30 | 13.0, 0.50 → 6.50 | 11.0, 0.90 → 9.90 |
| `f-rw-speed` | 60 kN, 2.76 → 147 m/s (147.4) | 90, 3.17 → 168 (168.5) | 48, 3.00 → 126 (126.5) | 100, 4.00 → 158 (158.1) |
| `f-rw-f1` | 90 m, 150 m/s → 0.833 Hz | 120, 180 → 0.750 | 75, 135 → 0.900 | 50, 140 → 1.40 |
| `f-rw-interf` | 5.0 + 3.0, in step → 8.0 cm | 7.0, 2.5, out → 4.5 | 4.5, 4.0, in → 8.5 | 6.0, 3.5, out → 2.5 |
| `f-ms-lambda` | 220 Hz → 1.50 m (1.505) | 150 → 2.21 | 82.75 → 4.00 | 300 → 1.10 |
| `f-ms-db` | 3.0 × 10⁻⁶ W/m² → 64.8 | 1.5 × 10⁻⁵ → 71.8 | 2.0 × 10⁻⁴ → 83.0 | 6.0 × 10⁻⁷ → 57.8 |
| `f-ms-dop` | 180 Hz, 12 m/s, coming → 187 Hz (186.8) | 240, 20, going → 226 | 150, 18, coming → 159 (158.6) | 260, 14, going → 249 (249.4) |

`fl-write`, `rp-write`, `rw-write` and `ms-write` are the unit's written answers, kept for the Vibration Report.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `same-value` | Repeats a given or earlier number | every lesson, final | "Something changed: work it through." |
| `same-direction` | Thinks a bent ski's force points the way it was pushed | L1 | "A bent tip pushes back against the bend." |
| `mm-not-m` / `cm-not-m` / `ms-not-s` / `s-not-ms` / `kn-not-n` / `per-100` | Unit slips: mm, cm, ms, kN or "per 100 m" used where the formula needs m, s, N or per metre | L1–L4, final | "Convert first: mm → m, ms → s, kN → N, per 100 m → per metre (or write the unit you used)." |
| `divided` / `multiplied` / `inverted-ratio` | Divides or multiplies the wrong way | every lesson, final | "Check the formula: which goes on top?" |
| `forgot-g` | Uses a mass where the weight (mg) is needed | L1 | "Weight is mg, in newtons." |
| `forgot-2pi` / `forgot-root` / `omega-for-f` / `period-for-f` | Period and frequency slips | L1, L2, final | "T = 2π√(m/k); f = 1/T, in hertz, not √(k/m)." |
| `count-for-f` | Gives the count of swings as the frequency | L1 | "Divide the count by the time." |
| `amp-changes-period` / `linear-mass` | Thinks the release depth changes the period, or mass scales it directly | L1, L2 | "Amplitude isn't in T; m is under a square root." |
| `model-is-product` / `misread-range` | Treats a model match as a product claim, or misreads a measured range | L1 | "A model inside a measured range is realistic, not the same ski." |
| `degrees-mode` / `sin-for-cos` / `graph-mixup` / `force-for-a` | SHM graph slips | L1 | "Radians; start at the end with a cosine; fastest in the middle, biggest acceleration at the ends; a = F ÷ m." |
| `forgot-half` / `forgot-square` / `pe-for-ke` / `linear-energy` | Energy slips | L1, final | "E = ½kX²; at x the bend holds ½kx², the rest is motion." |
| `damping-is-spring` / `damping-changes-f` | Confuses damping with stiffness, or thinks it sets the frequency | L2 | "Damping takes energy out; k and m set the rhythm." |
| `one-step` / `off-by-one` / `all-gone` / `linear-halflife` | Half-life counting slips | L2, final | "Count the half-lives (t ÷ t½) and halve that many times. It never reaches zero." |
| `per-swing-half` / `linear-share` / `energy-for-amplitude` / `root-not-square` | Half-life share slips | L2 | "Share kept = 0.5^(time ÷ half-life); energy share = amplitude share squared." |
| `wrong-ski` | Uses the other ski's half-life | L2 | "Ski A: 0.40 s. Ski B: 0.20 s." |
| `type-mixup` | Mixes up damping types, or wave types | L2, L3, L4 | "Overshoot: under. Fastest: critical. Slow: over. Across: transverse. Along: longitudinal." |
| `faster-is-worse` / `half-match` / `damping-removes-resonance` / `model-is-wrong` / `speed-advice` | Resonance slips | L2 | "It's the match of frequencies; damping lowers and widens the peak; the model simplifies the snow, and the speeds aren't advice." |
| `amp-for-lambda` / `amp-changes-speed` / `material-travels` / `round-trip` | Wave-property slips | L3 | "Amplitude is height, not length, and doesn't change the speed; the disturbance travels, not the rope; one way is half the round trip." |
| `half-wave` / `forgot-2` / `wrong-harmonic` / `forgot-end` / `linear-tension` | Standing-wave slips | L3, final | "λ₁ = 2L; fₙ = n × v ÷ 2L; count the towers; f goes as √tension." |
| `string-harmonics` / `difference-for-ratio` | Expects a ski's modes to be harmonics, or subtracts for a ratio | L3 | "A beam's modes aren't whole-number multiples; 'how many times' divides." |
| `added` / `subtracted` | Interference slips | L3, final | "In step: add. Out of step: subtract." |
| `warm-speed` | Uses 343 m/s outdoors | L4 | "Outdoors at 0 °C, sound travels at 331 m/s." |
| `below-hearing` | Thinks anything that repeats is a pitch, or misses the 20 Hz limit | L4 | "A repeat becomes a pitch only above about 20 Hz (F9)." |
| `forgot-10` / `added-db` / `linear-db` / `ratio-of-db` | Decibel slips | L4, final | "β = 10 log₁₀(I ÷ I₀); intensities add, decibels don't; +10 dB is × 10." |
| `doppler-reversed` | Gets the Doppler direction backwards | L4, final | "Coming: higher (331 − v below). Going: lower (331 + v below)." |
| `wrong-unit` | Types a unit of the wrong kind | every quantity item | "That's a unit of {kind}. This answer is {kind}." |
| `no-unit` | Types no unit (explained, not counted) | every quantity item | "Add the unit (for example Hz)." |

## A9. Assessment and mastery

- **Final certification:** 12 questions, 3 per lesson, as listed in A7.
  - Four rounds, A to D, with new numbers. A student who fails a round gets the next.
  - **Pass: 10 of 12** right on the first try (83%), without the solution shown.
  - No final answer sits inside the window of a same-kind answer from its own lesson, no two same-kind answers in a round share a window, no final answer equals one of its lesson's worked examples, and no prompt puts "a" before 8, 11 or 18 (A10).
  - The final covers all four topics and 12 of the 18 skills. Not in it: `restoring-force`, `shm-graphs`, `damping-types`, `wave-properties`, `wave-types` and `pitch-frequency`, which their lessons track (`fl-restore`, `fl-force`, `fl-sign`, `kc-fl-1`; `fl-x-t`, `fl-graph-v`, `fl-graph-a`, `fl-amax`; `rp-type-under`, `rp-type-crit`, `rp-type-over`, `kc-rp-1`; `rw-parts`, `rw-amp`, `rw-period`; `rw-type-rope`, `rw-type-sound`, `rw-carry`, `kc-rw-2`; `ms-bench-pitch`, `ms-ripple-pitch`, `ms-chairs`, `ms-chairs-hear`). Good Vibrations left out `sound-waves` instead of `pitch-frequency`; here `pitch-frequency`'s formula (v ÷ d) is already in the final as `f-rp-drive`.
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all four badges are earned and the final is passed (**Vibration Analyst**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Vibration Report.** One printable Letter page in black, from saved work with no recalculation:
  - **The test and the question,** with disclaimers 1 and 6
  - **The ski on the bench:** spring rate and deflection (`fl-k`, `fl-sag`), period and frequency (`fl-period`, `fl-freq`, `fl-30`), the 20 mm swing's energy and top speed (`fl-energy`, `fl-vmax`), with disclaimers 1 and 2
  - **Ski A vs Ski B:** the decay (`rp-half`, `rp-half-b`, `rp-time-eighth`, `rp-per-swing`), the ripples (`rp-drive`, `rp-res-speed`, `rp-res-heavier`), with disclaimer 3
  - **The haul rope:** wave speed and notes (`rw-string-v`, `rw-f1`, `rw-tight`), and the ski as a beam (`rw-beam`), with disclaimer 4
  - **Mountain sounds:** the ring's wavelength (`ms-lambda`, `ms-lambda-cold`), the groomers (`ms-db`, `ms-db-two`), the snowmobile's pass (`ms-dop-app`, `ms-dop-rec`), with disclaimer 5
  - **The analyst's notes:** the four written answers
  - **Careers:** the two O*NET occupations (A4)
  - **Sources:** the F-numbers cited, as in A11

## A10. Answer keys (verified)

Every value in this spec was computed by the script in A10.1, run on 2026-12-17 (re-run after the Gate B consistency fix). The script:
- takes the spring, SHM, driving, wave, decibel and Doppler formulas from the kit's `waves.js`, g from `kinematics.js` (`G` = 9.8), and the answer window from `quantity.js` (`windowOf`: ±1%, at least ±0.01)
- writes the planned kit addition (amplitude half-life decay, B2) as a scratch object `HL` with the names B2 gives, so the implementer's tests can compare the kit version with it
- writes the main formulas out once more and checks the kit agrees
- computes every key in A7, every practice sheet and every final round, each in the unit its prompt asks for

```
node chatter-keys.mjs "$PWD"          # run from the repository root; exit 0
Checks: 2403 passed, 0 failed.
```

**The script checks:**
- **The model:** f ≈ 11.91 Hz, inside one ski's measured 11.39–12.02 Hz (F13) and 10–15 Hz (F15); 30 swings ≈ 2.52 s; mode 1 below hearing and modes 2–4 inside it (F9, F19); the model half-lives round F14's measurements; both resonance speeds (5.95 and 11.9 m/s) inside F17's 4.8–13.3 m/s (context only); 120 and 180 kN (Unit 7's slack and tight sides) the same order as F23's 151 kN total (context only); the rope's round trip equals the fundamental's period; the groomer's 77.0 dB inside F28's 74–78 dBA; the release energy (8.75 mJ) is too small for the energy window, so energy items use the 20 mm flex.
- **Every number answer:** its value, that its three-figure rounding lands in its window, that every trap is outside it, that the window is at most 2.5% of the key, that each key computed from a shown rounded value is inside the exact key's window, and that no key is its kind's example under the answer box (KIND_EXAMPLES, compared in SI units).
- **Every choice:** exactly one right option (the `multi` item: at least one right and one wrong), distinct options, a code on every wrong option; and the physics behind the right answers (the period has no amplitude in it; 12 m/s is the option nearest the 1.0 m resonance and within 1% of it; 6.0 m/s drives at half the ski's frequency; Ski B reaches any share in half Ski A's time; only mode 1 is below 20 Hz; 11.9 Hz and 0.25 Hz are below 20 Hz; the ski's mode ratios are not 2, 3, 4).
- **The skills:** all 18 are practised, each item's skill belongs to its lesson's topic, the ids are unique and lowercase, and none is a shell route.
- **Worked examples:** no guided or check key, and no final answer, equals a worked-example value from its own lesson. F11's example comes out at 167 and 136 Hz.
- **The practice spaces:** all five counts (at least 10), distinct prompts, every value finite and positive, every rounding in its window, every trap outside it, no key its kind's example.
- **Every final round:** 12 items, 3 per lesson, 12 distinct skills; traps outside; window at most 2.5%; "an" before 8, 11 and 18 in the rendered prompts; no final answer in the window of a same-kind answer of its own lesson; no two same-kind answers in a round sharing a window.

**The brief's proposed classroom numbers (brief §6), recomputed:** all agree. f ≈ 11.9 Hz, T ≈ 0.084 s, 30 swings ≈ 2.52 s; 28 N at 10 mm; 0.00875 J and 0.187 m/s at the 2.5 mm release; 0.442 mm and 0.078 mm after 1 s; 4.76 and 2.38 swings per half-life; resonance at 5.95 and 11.9 m/s; rope 153.8 m/s, f₁ 0.769 Hz, λ₁ 200 m at the brief's 75 kN (218 m/s and 1.09 Hz at 151 kN), since replaced by Unit 7's tensions (below); mode ratios 1 : 3.75 : 9.11 : 17.33; wavelengths at 343 m/s 31.5, 8.41, 3.46, 1.82 m; 40 dB = 10,000×; Doppler at 343 m/s 209.1 and 191.6 Hz.

**Numbers the spec adds or changes:**

| Brief | Spec uses | Why |
|---|---|---|
| Release from 2.5 mm: energy 0.00875 J, v_max 0.187 m/s | kept as the test's release (forces, graphs, a_max); the energy items use a deeper **20 mm** flex (0.560 J, 1.50 m/s) | 8.75 mJ can't be typed with the kit's units ("mJ" reads as megajoules) and its ±0.01 J floor would be over 100% of it; 0.187 m/s has a 5% window |
| Half-lives 0.40 s and 0.20 s | kept, as **Ski A** and **Ski B** (model values rounded from F14), with decay asked in mm and % | keeps every window under 2.5% |
| "After 1 s: 0.44 mm vs 0.078 mm" | after **0.80 s**: 0.625 mm (Ski A) and 6.25% (Ski B) | whole numbers of half-lives for the guided items; 0.078 mm has a 13% window |
| Doppler at 343 m/s: 209.1 / 191.6 Hz | outdoors at **331 m/s**: 209.5 / 191.3 Hz | A7: ski hills are cold; 343 m/s is kept for the warm workshop |
| Tension "75 kN; with 151 kN: 1.09 Hz" | **120 kN** (Unit 7's slack side): 194.6 m/s, f₁ 0.973 Hz; the what-if is Unit 7's **180 kN** tight side (238.3 m/s, 1.19 Hz) | Gate B consistency fix (2026-12-17): the Park Chair belongs to Unit 7, which sets 180 kN tight and 120 kN slack (its B11); the span is on the returning side; 1.5 times the tension gives √1.5 ≈ 1.22 times the frequency |
| (none) | test weight 2.0 kg (7.00 mm); a 0.72 kg heavier forebody (9.93 Hz); ripples 0.50 m at 5.0 m/s (10.0 Hz) and 80 cm at 10 m/s; chairs 20 m apart (4.00 s at the shared 5.0 m/s rope speed); fine ripples 0.040 m (200 Hz); one groomer at 5.0 × 10⁻⁵ W/m² (77.0 dB); ten snow guns at 90 dB; a 200 Hz snowmobile at 15 m/s (the brief's, A8) | model values for the items |
| (none) | final-round and practice-sheet numbers | model values |

**Items checked by review rather than the script:** the written items, the hints (that none prints its own answer) and the wording of the choice options as named misconceptions.

### A10.1 The script

Saved as `chatter-keys.mjs` (the implementer copies it into `scripts/` as the seed of `test-chatter.mjs`, replacing `HL` with the kit's new functions and keeping a check that the two agree).

```js
// Answer keys for the Ski Physics Unit 10 spec (ski-physics-u10-oscillations-waves-and-sound, "Chatter").
// Run from the repository root:  node <path>/chatter-keys.mjs "$PWD" [--show]
// Uses the kit's waves.js (springs, SHM, driving frequency, waves, decibels, Doppler), kinematics.js (G = 9.8) and
// quantity.js (windowOf: ±1%, at least ±0.01; KIND_EXAMPLES). The planned kit addition (amplitude half-life decay,
// spec B2) is written here as a scratch function, HL, with the names the spec gives it; the implementer moves it into
// waves.js and its test compares the two. Every formula is also written out directly once and compared with the kit.
// Every key is in the unit its prompt asks for (mm for small lengths, ms for short times, cm for rope pulses), so the
// window applies in that unit.
const root = process.argv[2] || process.cwd();
const W = await import(root + '/learning-lab/lesson-kit/waves.js');
const K = await import(root + '/learning-lab/lesson-kit/kinematics.js');
const Qk = await import(root + '/learning-lab/lesson-kit/quantity.js');
const g = K.G;                                                   // 9.8
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL  ' + name + (detail !== undefined ? '  -> ' + JSON.stringify(detail) : '')); };
const win = Qk.windowOf;
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const show = x => Number(x.toPrecision(4));
const VERBOSE = process.argv.includes('--show');
const TWO_PI = 2 * Math.PI;
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t * Math.max(1, Math.abs(b));

// ---------------- the planned kit addition (B2): amplitude half-life decay, written here until it's in waves.js ----------------
const HL = {
  amplitudeAfterTime: (A0, tHalf, t) => A0 * 0.5 ** (t / tHalf),        // A(t) = A₀ · 0.5^(t / t½)
  shareLeft: (tHalf, t) => 0.5 ** (t / tHalf),                          // A(t) ÷ A₀
  halfLivesIn: (tHalf, t) => t / tHalf,
  timeToShare: (tHalf, share) => tHalf * Math.log2(1 / share),           // when A ÷ A₀ = share
  keptPerCycle: (tHalf, T) => 0.5 ** (T / tHalf),                       // amplitude kept from one swing to the next
  cyclesPerHalfLife: (tHalf, T) => tHalf / T,
  energyShareLeft: (tHalf, t) => (0.5 ** (t / tHalf)) ** 2,             // energy goes as amplitude²
  halfLifeFrom: (A0, A, t) => t * Math.LN2 / Math.log(A0 / A)           // inverse, for the bench's trace check
};
ok('HL: two half-lives leave a quarter', near(HL.shareLeft(0.4, 0.8), 0.25));
ok('HL: halfLifeFrom inverts amplitudeAfterTime', near(HL.halfLifeFrom(2.5, HL.amplitudeAfterTime(2.5, 0.37, 1.1), 1.1), 0.37));
ok('HL: timeToShare inverts shareLeft', near(HL.shareLeft(0.4, HL.timeToShare(0.4, 0.125)), 0.125));
ok('HL: energy half-life is half the amplitude half-life', near(HL.energyShareLeft(0.4, 0.2), 0.5));

// ---------------- facts (brief F#) ----------------
const V_WARM = W.SPEED_OF_SOUND_20C;                             // 343 m/s at 20 °C (F9): the workshop
const V_COLD = 331;                                              // 331 m/s at 0 °C (F9): outdoors on the hill (A7)
const I0 = W.I0;                                                 // 1e-12 W/m² (F10)
const RELEASE = 0.0025;                                          // m: release from 2.5 mm (F12)
const SWINGS = 30;                                               // frequency from 30 oscillations (F12)
const MEAS_F1 = [11.39, 12.02];                                  // Hz, one ski, absorber active / inactive (F13)
const RANGE_F1 = [10, 15];                                       // Hz, first bending mode (F15)
const MEAS_HL = [0.204, 0.399];                                  // s, half-life with / without the absorber (F14)
const MODES = [10.880, 40.806, 99.104, 188.549];                 // Hz, 1994 slalom ski, left ski, modes 1–4 (F19; OCR: re-read the scan)
const HEAR = [20, 20000];                                        // Hz (F9)
const SPEEDS_F17 = [4.8, 13.3];                                  // m/s, mean speeds in one study (F17): context only
const ROPE_30 = 317 / 100;                                       // kg/m, 30 mm hauling rope, "approximate values" (F26)
const ROPE_28 = 276 / 100;                                       // kg/m, 28 mm (F26)
const DBA = { snowmaking: [83, 116], grooming: [74, 78], chairlift: [75, 81] };   // dBA ranges (F28)
const BLUE_TOTAL_N = 34000 * 4.4482216;                          // 34,000 lb total tension (F23) in N

// ---------------- model values (A#) ----------------
const K_TIP = 2800;          // N/m, the test ski's forebody as one spring at the tip (A1)
const M_EFF = 0.50;          // kg, its effective vibrating mass (A2)
const X_BIG = 0.020;         // m, a deeper 20 mm flex for the energy items (model)
const M_HEAVY = 0.72;        // kg, a heavier forebody model
const TEST_W = 2.0;          // kg, the bench's test weight hung on the tip
const HL_A = 0.40, HL_B = 0.20;   // s, Ski A and Ski B amplitude half-lives (model values rounded from F14's research)
const D1 = 0.50, D2 = 1.0;   // m, ripple spacings (A4)
const T_ROPE = 120000;       // N, the Park Chair haul rope's model tension: Unit 7's slack side (A6, Gate B fix 2026-12-17)
const T_TIGHT = 180000;      // N, Unit 7's tight side (U7 spec B11): the what-if
const MU = ROPE_30;          // kg/m (F26, 30 mm row)
const SPAN = 100;            // m, tower to tower (model)
const ROPE_SPEED = 5.0;      // m/s, the Park Chair's rope speed (Cinder Peak shared number, owned by U7): not used in a key
const CHAIR_GAP = 20;        // m, chairs 20 m apart (model)
const I_GROOMER = 5.0e-5;    // W/m², one groomer at the listener (model)
const SNOWMOBILE = { f: 200, v: 15 };   // Hz, m/s (A8, model)

// ---------------- formulas written out (A5), compared with the kit once ----------------
const fNat = (m, k) => Math.sqrt(k / m) / TWO_PI;
const Tnat = (m, k) => TWO_PI * Math.sqrt(m / k);
const vRope = (T, mu) => Math.sqrt(T / mu);
const fH = (n, v, L) => n * v / (2 * L);
const dB = I => 10 * Math.log10(I / I0);
const dop = (f, vs, app, vw) => f * vw / (app ? vw - vs : vw + vs);
ok('kit period = 2π√(m/k)', near(W.period(M_EFF, K_TIP), Tnat(M_EFF, K_TIP)));
ok('kit frequency = (1/2π)√(k/m)', near(W.frequency(M_EFF, K_TIP), fNat(M_EFF, K_TIP)));
ok('kit stringWaveSpeed = √(T/μ)', near(W.stringWaveSpeed(T_ROPE, MU), vRope(T_ROPE, MU)));
ok('kit harmonicFrequency', near(W.harmonicFrequency(3, 150, SPAN), fH(3, 150, SPAN)));
ok('kit decibels', near(W.decibels(I_GROOMER), dB(I_GROOMER)));
ok('kit dopplerSource with vw = 331', near(W.dopplerSource(200, 15, true, V_COLD), dop(200, 15, true, V_COLD)));

// ---------------- the model's numbers (A5) ----------------
const F0 = W.frequency(M_EFF, K_TIP), T0 = W.period(M_EFF, K_TIP), OM = W.angularFrequency(M_EFF, K_TIP);
const T0ms = T0 * 1000;
const T30 = SWINGS * T0;
const SAG_MM = W.staticCompression(TEST_W, K_TIP, g) * 1000;
const F_REL = -W.springForce(K_TIP, RELEASE);
const A_REL = W.maxAcceleration(K_TIP, RELEASE, M_EFF);
const E_BIG = W.springEnergy(K_TIP, X_BIG), V_BIG = W.maxSpeed(X_BIG, K_TIP, M_EFF), KE_MID = W.kineticAt(K_TIP, X_BIG, X_BIG / 2);
const F_HEAVY = W.frequency(M_HEAVY, K_TIP);
const VRES1 = W.resonanceSpeed(F0, D1), VRES2 = W.resonanceSpeed(F0, D2);
const V_R = W.stringWaveSpeed(T_ROPE, MU), F1R = W.harmonicFrequency(1, V_R, SPAN), L1R = W.harmonicWavelength(1, SPAN);
const KEEP_A = HL.keptPerCycle(HL_A, T0), KEEP_B = HL.keptPerCycle(HL_B, T0);

console.log('== The model (A5) ==');
console.log(JSON.stringify({
  F0: show(F0), T0ms: show(T0ms), omega: show(OM), T30: show(T30), sagMM: show(SAG_MM), F_release: show(F_REL), a_release: show(A_REL),
  E_release_J: W.springEnergy(K_TIP, RELEASE), vmax_release: show(W.maxSpeed(RELEASE, K_TIP, M_EFF)),
  E_big: show(E_BIG), V_big: show(V_BIG), a_big: show(W.maxAcceleration(K_TIP, X_BIG, M_EFF)), KE_mid: show(KE_MID), F_heavy: show(F_HEAVY),
  swingsPerHL_A: show(HL.cyclesPerHalfLife(HL_A, T0)), swingsPerHL_B: show(HL.cyclesPerHalfLife(HL_B, T0)), keepA: show(KEEP_A), keepB: show(KEEP_B),
  A_at_1s: [show(HL.amplitudeAfterTime(2.5, HL_A, 1)), show(HL.amplitudeAfterTime(2.5, HL_B, 1))],
  vres_050: show(VRES1), vres_100: show(VRES2), vRope: show(V_R), f1: show(F1R), lambda1: L1R, f2: show(2 * F1R), f3: show(3 * F1R),
  T1: show(1 / F1R), trip: show(SPAN / V_R), ropeOverRunning: show(V_R / ROPE_SPEED), f1_180kN: show(W.harmonicFrequency(1, W.stringWaveSpeed(T_TIGHT, MU), SPAN)), v_180kN: show(W.stringWaveSpeed(T_TIGHT, MU)),
  modeRatios: MODES.map(f => show(f / MODES[0])), modeLambdaWarm: MODES.map(f => show(V_WARM / f)), modeLambdaCold: MODES.map(f => show(V_COLD / f)),
  groomer_dB: show(dB(I_GROOMER)), chairs_Hz: ROPE_SPEED / CHAIR_GAP, snowmobile: [show(dop(200, 15, true, V_COLD)), show(dop(200, 15, false, V_COLD))],
  blueTotal_kN: show(BLUE_TOTAL_N / 1000)
}));

ok('model: f inside the measured first-mode range for one ski, 11.39–12.02 Hz (F13)', F0 > MEAS_F1[0] && F0 < MEAS_F1[1], F0);
ok('model: f inside 10–15 Hz (F15)', F0 > RANGE_F1[0] && F0 < RANGE_F1[1]);
ok('model: 30 swings take about 2.52 s', near(sig3(T30), 2.52), T30);
ok('model: the first mode is below hearing, modes 2–4 inside (F9, F19)', MODES[0] < HEAR[0] && MODES.slice(1).every(f => f > HEAR[0] && f < HEAR[1]));
ok('model: model half-lives round F14 (0.399 → 0.40, 0.204 → 0.20)', Math.abs(HL_A - MEAS_HL[1]) < 0.005 && Math.abs(HL_B - MEAS_HL[0]) < 0.005);
ok('model: resonance speeds over 0.50 and 1.0 m ripples inside F17 4.8–13.3 m/s (context)', [VRES1, VRES2].every(v => v > SPEEDS_F17[0] && v < SPEEDS_F17[1]), [VRES1, VRES2]);
ok('model: the heavier forebody is still inside 10–15 Hz? (it is not: 9.92 Hz, labelled a what-if)', F_HEAVY < RANGE_F1[0], F_HEAVY);
ok('model: 120 and 180 kN are the same order as one real lift\'s 151 kN total (F23)', T_ROPE / BLUE_TOTAL_N > 0.5 && T_TIGHT / BLUE_TOTAL_N < 2);
ok('model: tight side is 1.5 × slack side, so f₁ rises by √1.5 ≈ 1.22', near(W.harmonicFrequency(1, W.stringWaveSpeed(T_TIGHT, MU), SPAN) / F1R, Math.sqrt(1.5)));
ok('model: the round trip tower-to-tower-and-back equals the fundamental period', near(2 * SPAN / V_R, 1 / F1R));
ok('model: groomer level inside F28\'s 74–78 dBA range (compared as a range only, A9)', dB(I_GROOMER) > DBA.grooming[0] && dB(I_GROOMER) < DBA.grooming[1]);
ok('model: chair clunks (0.25 Hz) below hearing; ripple pitch 200 Hz inside', ROPE_SPEED / CHAIR_GAP < 20 && 8.0 / 0.040 > 20);
ok('model: rope f1 below hearing (0.97 Hz)', F1R < 20);
ok('model: the release energy is tiny (8.75 mJ), so energy items use the 20 mm flex', near(W.springEnergy(K_TIP, RELEASE), 0.00875));

// ---------------- the question bank (A7) ----------------
// q(id, lesson, skill, kind, key, unit, traps, exact?)   kind: a quantity.js kind, or 'number' (unit named in the prompt)
const Q = [];
const q = (id, L, skill, kind, key, unit, traps = [], exact) => Q.push({ id, L, skill, kind, key, unit, traps, exact });
const CH = [];
// ch(id, lesson, skill, options): options [[text, correct, code]]
const ch = (id, L, skill, options) => { CH.push({ id, L, skill, options }); Q.push({ id, L, skill, kind: 'choice' }); };
const wr = (id, L, skill) => Q.push({ id, L, skill, kind: 'written' });

// Displayed (rounded) values the prompts show
const D = { T0ms: 84.0, F0: 11.9, F0b: 11.91, V_R: 194.6, F1R: 0.973, F1R4: 0.9728, F_HEAVY: 9.93 };

// Lesson 1: Flex Bench (phys1.oscillations)
ch('fl-restore', 1, 'restoring-force', [['up, back toward where the tip rests', true], ['down, the way Pip pushed it', false, 'same-direction'], ['along the ski, toward the binding', false, 'same-direction'], ['there is no force until the tip moves', false, 'same-direction']]);
q('fl-force', 1, 'restoring-force', 'force', K_TIP * RELEASE, 'N', [[K_TIP * 2.5, 'mm-not-m'], [K_TIP / RELEASE, 'divided']]);
ch('fl-sign', 1, 'restoring-force', [['the force points opposite to the bend', true], ['the ski loses energy as it bends', false, 'same-direction'], ['the force gets smaller over time', false, 'same-direction'], ['k is negative for soft skis', false, 'same-direction']]);
q('fl-k', 1, 'spring-rate', 'stiffness', 28.0 / 0.0100, 'N/m', [[28.0 * 0.0100, 'multiplied'], [28.0 / 10.0, 'mm-not-m']]);
q('fl-sag', 1, 'spring-rate', 'length', SAG_MM, 'mm', [[TEST_W / K_TIP * 1000, 'forgot-g'], [K_TIP / (TEST_W * g), 'inverted-ratio']]);
q('fl-weight-k', 1, 'spring-rate', 'stiffness', 1.5 * g / 0.0050, 'N/m', [[1.5 / 0.0050, 'forgot-g'], [1.5 * g / 5.0, 'mm-not-m']]);
q('fl-period', 1, 'period-frequency', 'time', T0ms, 'ms', [[Math.sqrt(M_EFF / K_TIP) * 1000, 'forgot-2pi'], [TWO_PI * Math.sqrt(K_TIP / M_EFF) * 1000, 'inverted-ratio'], [TWO_PI * (M_EFF / K_TIP) * 1000, 'forgot-root']]);
q('fl-freq', 1, 'period-frequency', 'frequency', 1 / (D.T0ms / 1000), 'Hz', [[OM, 'omega-for-f'], [1 / D.T0ms, 'ms-not-s']], F0);
q('fl-30', 1, 'period-frequency', 'frequency', SWINGS / 2.52, 'Hz', [[2.52 / SWINGS, 'inverted-ratio'], [SWINGS, 'count-for-f']], F0);
ch('fl-compare', 1, 'period-frequency', [['inside the range measured on real skis, so the model\'s numbers are realistic', true], ['proof that the workshop\'s ski is the same ski as the research ski', false, 'model-is-product'], ['far too high for a ski', false, 'misread-range'], ['meaningless, because real skis can\'t be measured', false, 'misread-range']]);
ch('fl-amp', 1, 'period-frequency', [['the same time', true], ['twice as long', false, 'amp-changes-period'], ['half as long', false, 'amp-changes-period'], ['four times as long', false, 'amp-changes-period']]);
q('fl-heavier', 1, 'period-frequency', 'frequency', W.frequency(M_HEAVY, K_TIP), 'Hz', [[F0 / 1.44, 'linear-mass'], [F0, 'same-value']]);
q('fl-x-t', 1, 'shm-graphs', 'length', W.positionAt(2.5, D.T0ms / 1000, 0.010), 'mm', [[2.5 * Math.cos(TWO_PI * 10 / D.T0ms * Math.PI / 180), 'degrees-mode'], [2.5 * Math.sin(TWO_PI * 10 / D.T0ms), 'sin-for-cos']], W.positionAt(2.5, T0, 0.010));
ch('fl-graph-v', 1, 'shm-graphs', [['where the trace crosses the middle line', true], ['at the top and bottom of the trace', false, 'graph-mixup'], ['halfway up', false, 'graph-mixup'], ['it\'s the same everywhere', false, 'graph-mixup']]);
ch('fl-graph-a', 1, 'shm-graphs', [['largest, pointing back up toward the middle', true], ['zero, because the tip stops for an instant', false, 'graph-mixup'], ['largest, pointing down', false, 'graph-mixup'], ['smallest', false, 'graph-mixup']]);
q('fl-amax', 1, 'shm-graphs', 'acceleration', A_REL, 'm/s²', [[F_REL, 'force-for-a'], [M_EFF / (K_TIP * RELEASE), 'inverted-ratio']]);
q('fl-energy', 1, 'energy-in-shm', 'energy', E_BIG, 'J', [[2 * E_BIG, 'forgot-half'], [0.5 * K_TIP * X_BIG, 'forgot-square'], [0.5 * K_TIP * 20 * 20, 'mm-not-m']]);
q('fl-vmax', 1, 'energy-in-shm', 'velocity', V_BIG, 'm/s', [[X_BIG * K_TIP / M_EFF, 'forgot-root'], [Math.sqrt(E_BIG / M_EFF), 'forgot-half']]);
q('fl-ke-mid', 1, 'energy-in-shm', 'energy', KE_MID, 'J', [[W.springEnergy(K_TIP, X_BIG / 2), 'pe-for-ke'], [E_BIG / 2, 'linear-energy']]);
wr('fl-write', 1, 'period-frequency');
q('kc-fl-1', 1, 'restoring-force', 'force', 3200 * 0.015, 'N', [[3200 / 0.015, 'divided']]);
q('kc-fl-2', 1, 'period-frequency', 'time', W.period(0.40, 2500) * 1000, 'ms', [[Math.sqrt(0.40 / 2500) * 1000, 'forgot-2pi']]);
ch('kc-fl-3', 1, 'energy-in-shm', [['all motion (kinetic)', true], ['all in the bent ski', false, 'pe-for-ke'], ['zero', false, 'pe-for-ke'], ['split half and half', false, 'linear-energy']]);
q('kc-fl-4', 1, 'period-frequency', 'frequency', 30 / 2.40, 'Hz', [[2.40 / 30, 'inverted-ratio'], [30, 'count-for-f']]);

// Lesson 2: Ripples (phys1.damping-and-resonance)
ch('rp-damp-what', 2, 'damping', [['takes energy out of each swing, so the vibration dies away', true], ['makes the ski stiffer', false, 'damping-is-spring'], ['changes how fast it swings, and nothing else', false, 'damping-changes-f'], ['adds energy to each swing', false, 'damping-is-spring']]);
ch('rp-no-damp', 2, 'damping', [['keep swinging forever', true], ['stop after one swing', false, 'damping-is-spring'], ['stop at once', false, 'damping-is-spring'], ['slowly bend down and stay there', false, 'damping-is-spring']]);
q('rp-half', 2, 'damping', 'length', HL.amplitudeAfterTime(2.5, HL_A, 0.80), 'mm', [[2.5 / 2, 'one-step'], [0, 'all-gone']]);
q('rp-half-b', 2, 'damping', 'number', HL.shareLeft(HL_B, 0.80) * 100, '%', [[HL.shareLeft(HL_A, 0.80) * 100, 'wrong-ski'], [50, 'one-step'], [12.5, 'off-by-one']]);
q('rp-time-eighth', 2, 'damping', 'time', HL.timeToShare(HL_A, 1 / 8), 's', [[HL_A * 8, 'linear-halflife'], [HL_A * 2, 'off-by-one']]);
q('rp-swings', 2, 'damping', 'number', HL.cyclesPerHalfLife(HL_A, D.T0ms / 1000), 'swings', [[D.T0ms / 1000 / HL_A, 'inverted-ratio']], HL.cyclesPerHalfLife(HL_A, T0));
q('rp-per-swing', 2, 'damping', 'number', HL.keptPerCycle(HL_A, D.T0ms / 1000) * 100, '%', [[50, 'per-swing-half'], [(1 - 0.5 / HL.cyclesPerHalfLife(HL_A, D.T0ms / 1000)) * 100, 'linear-share']], KEEP_A * 100);
q('rp-energy-half', 2, 'damping', 'number', HL.energyShareLeft(HL_A, HL_A) * 100, '%', [[50, 'energy-for-amplitude'], [70.7, 'root-not-square']]);
ch('rp-compare', 2, 'damping', [['takes half as long to lose the same share of its swing', true], ['swings at half the frequency', false, 'damping-changes-f'], ['swings twice as far', false, 'damping-is-spring'], ['is twice as stiff', false, 'damping-is-spring']]);
ch('rp-type-under', 2, 'damping-types', [['underdamped', true], ['critically damped', false, 'type-mixup'], ['overdamped', false, 'type-mixup'], ['undamped', false, 'type-mixup']]);
ch('rp-type-crit', 2, 'damping-types', [['critically damped', true], ['underdamped', false, 'type-mixup'], ['overdamped', false, 'type-mixup'], ['undamped', false, 'type-mixup']]);
ch('rp-type-over', 2, 'damping-types', [['overdamped', true], ['underdamped', false, 'type-mixup'], ['critically damped', false, 'type-mixup'], ['undamped', false, 'type-mixup']]);
q('rp-drive', 2, 'driving-frequency', 'frequency', W.drivingFrequency(5.0, D1), 'Hz', [[D1 / 5.0, 'inverted-ratio'], [5.0 * D1, 'multiplied']]);
q('rp-gap-time', 2, 'driving-frequency', 'time', W.drivingPeriod(5.0, D1) * 1000, 'ms', [[5.0 / D1 * 1000, 'inverted-ratio'], [W.drivingPeriod(5.0, D1), 's-not-ms']]);
q('rp-drive-cm', 2, 'driving-frequency', 'frequency', W.drivingFrequency(10, 0.80), 'Hz', [[10 / 80, 'cm-not-m'], [10 * 0.80, 'multiplied']]);
q('rp-res-speed', 2, 'resonance', 'velocity', W.resonanceSpeed(D.F0, D1), 'm/s', [[D1 / D.F0, 'inverted-ratio'], [OM * D1, 'omega-for-f'], [D.F0 / D1, 'divided']], VRES1);
ch('rp-res-which', 2, 'resonance', [['12 m/s', true], ['6.0 m/s', false, 'half-match'], ['9.0 m/s', false, 'faster-is-worse'], ['15 m/s', false, 'faster-is-worse']]);
q('rp-res-spacing', 2, 'resonance', 'length', 9.5 / D.F0, 'm', [[9.5 * D.F0, 'multiplied'], [D.F0 / 9.5, 'inverted-ratio']], 9.5 / F0);
ch('rp-res-damp', 2, 'resonance', [['lower and wider', true], ['taller and narrower', false, 'damping-removes-resonance'], ['moved to a much higher speed', false, 'damping-changes-f'], ['gone at every speed', false, 'damping-removes-resonance']]);
q('rp-res-heavier', 2, 'resonance', 'velocity', W.resonanceSpeed(D.F_HEAVY, D1), 'm/s', [[VRES1 / 1.44, 'linear-mass'], [W.resonanceSpeed(D.F0, D1), 'same-value']], W.resonanceSpeed(F_HEAVY, D1));
ch('rp-real', 2, 'resonance', [['real snow and real skiing shake the ski at many frequencies at once, so evenly spaced ripples are one simplified piece of the story', true], ['the physics of resonance is wrong for skis', false, 'model-is-wrong'], ['skis can never resonate on snow', false, 'model-is-wrong'], ['the skiers in the study were skiing too slowly', false, 'speed-advice']]);
wr('rp-write', 2, 'resonance');
ch('kc-rp-1', 2, 'damping-types', [['critically damped', true], ['underdamped', false, 'type-mixup'], ['overdamped', false, 'type-mixup'], ['undamped', false, 'type-mixup']]);
q('kc-rp-2', 2, 'driving-frequency', 'frequency', W.drivingFrequency(7.2, 0.60), 'Hz', [[0.60 / 7.2, 'inverted-ratio']]);
q('kc-rp-3', 2, 'damping', 'length', HL.amplitudeAfterTime(4.0, 0.25, 0.50), 'mm', [[2.0, 'one-step'], [0, 'all-gone']]);
ch('kc-rp-4', 2, 'resonance', [['the driving frequency matches the natural frequency', true], ['the ripples are as big as possible', false, 'faster-is-worse'], ['the speed is as high as possible', false, 'faster-is-worse'], ['the ski has no damping at all', false, 'damping-removes-resonance']]);

// Lesson 3: Haul Rope (phys1.waves)
ch('rw-parts', 3, 'wave-properties', [['wavelength', true], ['amplitude', false, 'amp-for-lambda'], ['frequency', false, 'amp-for-lambda'], ['period', false, 'amp-for-lambda']]);
ch('rw-amp', 3, 'wave-properties', [['no: in the model, v = √(T ÷ μ) has no amplitude in it', true], ['yes, twice as fast', false, 'amp-changes-speed'], ['yes, a little faster', false, 'amp-changes-speed'], ['it doesn\'t move at all', false, 'amp-changes-speed']]);
q('rw-mu', 3, 'wave-speed', 'number', ROPE_30, 'kg/m', [[317, 'per-100'], [100 / 317, 'inverted-ratio']]);
q('rw-period', 3, 'wave-properties', 'time', 1 / D.F1R, 's', [[D.F1R, 'same-value']], 1 / F1R);
ch('rw-type-rope', 3, 'wave-types', [['transverse', true], ['longitudinal', false, 'type-mixup'], ['a sound wave', false, 'type-mixup'], ['not a wave at all', false, 'type-mixup']]);
ch('rw-type-sound', 3, 'wave-types', [['longitudinal', true], ['transverse', false, 'type-mixup'], ['a standing wave', false, 'type-mixup'], ['a pulse on the rope', false, 'type-mixup']]);
ch('rw-carry', 3, 'wave-types', [['no: each bit of rope moves sideways and back; the disturbance is what travels along', true], ['yes: the rope runs to the next tower with the pulse', false, 'material-travels'], ['yes, but only the rope\'s surface', false, 'material-travels'], ['no: nothing travels, the pulse stays at the tower', false, 'material-travels']]);
q('rw-speed-fl', 3, 'wave-speed', 'velocity', W.waveSpeed(0.80, 190), 'm/s', [[190 / 0.80, 'inverted-ratio'], [0.80 / 190, 'divided']]);
q('rw-string-v', 3, 'wave-speed', 'velocity', V_R, 'm/s', [[T_ROPE / MU, 'forgot-root'], [Math.sqrt(T_ROPE / 1000 / MU), 'kn-not-n'], [Math.sqrt(MU / T_ROPE), 'inverted-ratio']]);
q('rw-trip', 3, 'wave-speed', 'time', SPAN / D.V_R, 's', [[2 * SPAN / D.V_R, 'round-trip'], [SPAN * D.V_R, 'multiplied']], SPAN / V_R);
q('rw-lambda1', 3, 'standing-waves', 'length', L1R, 'm', [[SPAN, 'half-wave']]);
q('rw-f1', 3, 'standing-waves', 'frequency', D.V_R / (2 * SPAN), 'Hz', [[D.V_R / SPAN, 'forgot-2'], [2 * SPAN / D.V_R, 'inverted-ratio']], F1R);
q('rw-f3', 3, 'standing-waves', 'frequency', 3 * D.F1R4, 'Hz', [[2 * D.F1R4, 'wrong-harmonic'], [D.F1R4, 'same-value']], 3 * F1R);
q('rw-nodes', 3, 'standing-waves', 'number', W.nodeCount(4), 'nodes', [[4, 'forgot-end'], [3, 'forgot-end']]);
q('rw-tight', 3, 'standing-waves', 'frequency', W.harmonicFrequency(1, W.stringWaveSpeed(T_TIGHT, MU), SPAN), 'Hz', [[(T_TIGHT / T_ROPE) * F1R, 'linear-tension'], [F1R, 'same-value']]);
q('rw-con', 3, 'interference', 'length', W.superpose(6.0, 4.0), 'cm', [[6.0 - 4.0, 'subtracted']]);
q('rw-des', 3, 'interference', 'length', W.superpose(6.0, -4.0), 'cm', [[6.0 + 4.0, 'added']]);
ch('rw-cancel', 3, 'interference', [['they cancel to zero', true], ['they double', false, 'added'], ['the bigger one wins', false, 'added'], ['they bounce off each other', false, 'added']]);
q('rw-beam', 3, 'standing-waves', 'number', MODES[1] / MODES[0], 'times', [[2, 'string-harmonics'], [MODES[1] - MODES[0], 'difference-for-ratio'], [MODES[0] / MODES[1], 'inverted-ratio']]);
ch('rw-beam-string', 3, 'standing-waves', [['a ski is a beam, not a string: its modes aren\'t whole-number multiples of the first', true], ['the 1994 measurements must be wrong', false, 'string-harmonics'], ['a ski has no standing waves', false, 'string-harmonics'], ['the ski\'s second mode is its second harmonic, 2 × f₁', false, 'string-harmonics']]);
wr('rw-write', 3, 'standing-waves');
q('kc-rw-1', 3, 'wave-speed', 'velocity', W.waveSpeed(0.60, 250), 'm/s', [[250 / 0.60, 'inverted-ratio']]);
ch('kc-rw-2', 3, 'wave-types', [['back and forth along the wave\'s direction', true], ['across the wave\'s direction', false, 'type-mixup'], ['in circles', false, 'type-mixup'], ['not at all', false, 'type-mixup']]);
q('kc-rw-3', 3, 'standing-waves', 'frequency', W.harmonicFrequency(1, 160, 80), 'Hz', [[160 / 80, 'forgot-2']]);
ch('kc-rw-4', 3, 'interference', [['constructive interference', true], ['destructive interference', false, 'subtracted'], ['a node', false, 'subtracted'], ['a standing wave', false, 'subtracted']]);

// Lesson 4: Mountain Sounds (phys1.sound)
ch('ms-long', 4, 'sound-waves', [['a longitudinal pressure wave in the air', true], ['a transverse wave in the air', false, 'type-mixup'], ['tiny bits of the ski flying to your ear', false, 'type-mixup'], ['light', false, 'type-mixup']]);
CH.push({ id: 'ms-hear', L: 4, skill: 'sound-waves', multi: true, options: [['mode 1, 10.9 Hz', false], ['mode 2, 40.8 Hz', true], ['mode 3, 99.1 Hz', true], ['mode 4, 188.5 Hz', true]] });
Q.push({ id: 'ms-hear', L: 4, skill: 'sound-waves', kind: 'multi' });
q('ms-lambda', 4, 'sound-waves', 'length', V_WARM / 99.1, 'm', [[99.1 / V_WARM, 'inverted-ratio'], [V_WARM * 99.1, 'multiplied']], V_WARM / MODES[2]);
q('ms-lambda-cold', 4, 'sound-waves', 'length', V_COLD / 99.1, 'm', [[V_WARM / 99.1, 'warm-speed'], [99.1 / V_COLD, 'inverted-ratio']], V_COLD / MODES[2]);
ch('ms-bench-pitch', 4, 'pitch-frequency', [['no: 11.9 times a second is below the 20 Hz people can hear, so it\'s a shake, not a note', true], ['yes, as a low hum', false, 'below-hearing'], ['yes, but only in the cold', false, 'below-hearing'], ['no, because a ski makes no sound at all', false, 'below-hearing']]);
q('ms-ripple-pitch', 4, 'pitch-frequency', 'frequency', W.drivingFrequency(8.0, 0.040), 'Hz', [[0.040 / 8.0, 'inverted-ratio'], [8.0 * 0.040, 'multiplied'], [8.0 / 4.0, 'cm-not-m']]);
q('ms-chairs', 4, 'pitch-frequency', 'time', W.drivingPeriod(ROPE_SPEED, CHAIR_GAP), 's', [[ROPE_SPEED / CHAIR_GAP, 'inverted-ratio'], [ROPE_SPEED * CHAIR_GAP, 'multiplied']]);
ch('ms-chairs-hear', 4, 'pitch-frequency', [['separate clunks, a rhythm, not a pitch', true], ['a low note', false, 'below-hearing'], ['a high whine', false, 'below-hearing'], ['nothing, because 0.25 Hz is silent', false, 'below-hearing']]);
q('ms-db', 4, 'decibels', 'number', dB(I_GROOMER), 'dB', [[Math.log10(I_GROOMER / I0), 'forgot-10'], [10 * Math.log10(I0 / I_GROOMER), 'inverted-ratio']]);
q('ms-db-two', 4, 'decibels', 'number', dB(2 * I_GROOMER), 'dB', [[2 * dB(I_GROOMER), 'added-db'], [dB(I_GROOMER), 'same-value']], dB(2 * I_GROOMER));
q('ms-db-ten', 4, 'decibels', 'number', 90 + 10 * Math.log10(10), 'dB', [[900, 'added-db'], [90, 'same-value']]);
q('ms-db-ratio', 4, 'decibels', 'number', 10 ** ((116 - 76) / 10), 'times', [[116 - 76, 'linear-db'], [116 / 76, 'ratio-of-db']]);
q('ms-dop-app', 4, 'doppler', 'frequency', dop(SNOWMOBILE.f, SNOWMOBILE.v, true, V_COLD), 'Hz', [[dop(SNOWMOBILE.f, SNOWMOBILE.v, false, V_COLD), 'doppler-reversed'], [SNOWMOBILE.f, 'same-value']]);
q('ms-dop-rec', 4, 'doppler', 'frequency', dop(SNOWMOBILE.f, SNOWMOBILE.v, false, V_COLD), 'Hz', [[dop(SNOWMOBILE.f, SNOWMOBILE.v, true, V_COLD), 'doppler-reversed'], [SNOWMOBILE.f, 'same-value']]);
ch('ms-dop-why', 4, 'doppler', [['each wave starts a little closer, so the waves bunch up ahead of it', true], ['the engine speeds up as it comes', false, 'doppler-reversed'], ['sound travels faster toward you', false, 'doppler-reversed'], ['the cold air gets thinner', false, 'doppler-reversed']]);
ch('ms-dop-rider', 4, 'doppler', [['no shift: the driver moves with the engine', true], ['higher the whole time', false, 'doppler-reversed'], ['lower the whole time', false, 'doppler-reversed'], ['higher, then lower', false, 'doppler-reversed']]);
wr('ms-write', 4, 'doppler');
ch('kc-ms-1', 4, 'sound-waves', [['longitudinal wave', true], ['transverse wave', false, 'type-mixup'], ['standing wave', false, 'type-mixup'], ['ray of light', false, 'type-mixup']]);
q('kc-ms-2', 4, 'sound-waves', 'length', V_COLD / 165.5, 'm', [[165.5 / V_COLD, 'inverted-ratio']]);
q('kc-ms-3', 4, 'decibels', 'number', 65 + 10 * Math.log10(1000), 'dB', [[65 + 1000, 'linear-db'], [65 * 1000, 'added-db']]);
ch('kc-ms-4', 4, 'doppler', [['lower than the engine\'s own', true], ['higher', false, 'doppler-reversed'], ['the same', false, 'doppler-reversed'], ['silent', false, 'doppler-reversed']]);

// ---------------- checks on the bank ----------------
const LESSON_SKILLS = {
  1: ['restoring-force', 'spring-rate', 'period-frequency', 'shm-graphs', 'energy-in-shm'],
  2: ['damping', 'damping-types', 'driving-frequency', 'resonance'],
  3: ['wave-properties', 'wave-speed', 'wave-types', 'interference', 'standing-waves'],
  4: ['sound-waves', 'pitch-frequency', 'decibels', 'doppler']
};
const ALL = Object.values(LESSON_SKILLS).flat();
ok('18 skills', ALL.length === 18);
for (const s of ALL) ok('skill practised in the bank: ' + s, Q.some(i => i.skill === s));
const SHELL = ['start', 'board', 'missions', 'final', 'extension', 'report'];
const seen = new Set();
const SI = { N: 1, 'N/m': 1, mm: 0.001, m: 1, cm: 0.01, ms: 0.001, s: 1, Hz: 1, 'm/s': 1, 'm/s²': 1, J: 1 };
const toSI = it => it.key * (SI[it.unit] ?? 1);
for (const it of Q) {
  ok('id unique: ' + it.id, !seen.has(it.id)); seen.add(it.id);
  ok('id lowercase: ' + it.id, /^[a-z0-9-]+$/.test(it.id));
  ok('id not a shell route: ' + it.id, !SHELL.includes(it.id));
  ok('skill belongs to its lesson: ' + it.id, LESSON_SKILLS[it.L].includes(it.skill));
  if (it.key === undefined) continue;
  ok('key finite, nonzero: ' + it.id, Number.isFinite(it.key) && it.key !== 0);
  ok('3-figure rounding in window: ' + it.id, inWin(sig3(it.key), it.key), [sig3(it.key), it.key]);
  for (const [t, code] of it.traps) ok(`trap outside window: ${it.id} ${code}`, !inWin(t, it.key), [t, it.key]);
  const codes = it.traps.map(t => t[1]);
  if (it.exact !== undefined) ok('key from the shown value is inside the exact key\'s window: ' + it.id, inWin(it.key, it.exact), [it.key, it.exact]);
}
// window sanity: no key whose ±0.01 floor is wider than 2.5% of it (the reason for mm, ms and %)
for (const it of Q) if (it.key !== undefined) ok('window at most 2.5% of the key: ' + it.id, win(it.key) <= 0.025 * Math.abs(it.key) + 1e-12, [it.key, win(it.key)]);
// choices: exactly one right option (multi: at least one right and one wrong), distinct options, every wrong option coded
for (const c of CH) {
  const right = c.options.filter(o => o[1]).length;
  ok('choice has exactly one right option: ' + c.id, c.multi ? right >= 1 && right < c.options.length : right === 1, right);
  ok('choice options distinct: ' + c.id, new Set(c.options.map(o => o[0])).size === c.options.length);
  if (!c.multi) ok('every wrong option has a code: ' + c.id, c.options.filter(o => !o[1]).every(o => o[2]));
}
// the physics behind some choice answers
ok('fl-compare: 11.9 Hz inside 11.39–12.02 Hz (F13) and 10–15 Hz (F15)', F0 > 11.39 && F0 < 12.02);
ok('fl-amp: the period has no amplitude in it', near(W.period(M_EFF, K_TIP), Tnat(M_EFF, K_TIP)));
ok('rp-compare: half the half-life loses amplitude twice as fast (same share in half the time)', near(HL.shareLeft(HL_B, 0.2), HL.shareLeft(HL_A, 0.4)));
ok('rp-res-which: over 1.0 m ripples, 12 m/s is the option closest to resonance (11.9 m/s)', [6, 9, 12, 15].reduce((b, v) => Math.abs(v - VRES2) < Math.abs(b - VRES2) ? v : b) === 12);
ok('rp-res-which: 12 m/s gives a driving frequency within 1% of f', Math.abs(12 / D2 - F0) / F0 < 0.01, 12 / D2);
ok('rp-res-which: the 6.0 m/s option drives at half the ski\'s frequency, not at it', Math.abs(6 / D2 - F0 / 2) < 0.1);
ok('ms-hear: only mode 1 is below 20 Hz', MODES.filter(f => f < 20).length === 1);
ok('ms-bench-pitch: 11.9 Hz is below 20 Hz', F0 < 20);
ok('ms-chairs-hear: 0.25 Hz is below 20 Hz', ROPE_SPEED / CHAIR_GAP < 20);
ok('rw-beam-string: the ski\'s mode ratios are not 2, 3, 4', MODES.slice(1).every((f, i) => Math.abs(f / MODES[0] - (i + 2)) > 0.5));
ok('rw-amp: wave speed has no amplitude term (the kit takes T and μ only)', W.stringWaveSpeed.length === 2);

// the kit's KIND_EXAMPLES (shown under every answer box) must not sit in any key's window, compared in SI
const EXS = { force: 837, stiffness: 70000, length: 6.10, time: 0.40, frequency: 2.4, velocity: 7.5, acceleration: 2.5, energy: 216, mass: 75 };
for (const it of Q) if (EXS[it.kind] !== undefined) {
  const a = toSI(it), wSI = win(it.key) * (SI[it.unit] ?? 1);
  ok('key is not its kind\'s example: ' + it.id, Math.abs(EXS[it.kind] - a) > wSI, [EXS[it.kind], a]);
}

// ---------------- worked examples (A6): different numbers from the guided items ----------------
const WE = {
  'L1 force: the 3,000 N/m sample bent 12 mm': 3000 * 0.012,
  'L1 spring rate: 45 N at 15.0 mm': 45 / 0.015,
  'L1 period (ms): 0.60 kg on 3,000 N/m': W.period(0.60, 3000) * 1000,
  'L1 frequency': W.frequency(0.60, 3000),
  'L1 energy: 3,000 N/m bent 15 mm': W.springEnergy(3000, 0.015),
  'L2 half-life: 3.0 mm, 0.30 s, after 0.90 s (mm)': HL.amplitudeAfterTime(3.0, 0.30, 0.90),
  'L2 driving: 0.40 m at 8.0 m/s': W.drivingFrequency(8.0, 0.40),
  'L2 resonance: 10.0 Hz over 0.70 m': W.resonanceSpeed(10.0, 0.70),
  'L3 v = fλ: 2.0 Hz, 40 m': W.waveSpeed(2.0, 40),
  'L3 rope: 20 kN on 2.0 kg/m': W.stringWaveSpeed(20000, 2.0),
  'L3 standing: 60 m span, 150 m/s': W.harmonicFrequency(1, 150, 60),
  'L4 wavelength: 662 Hz at 331 m/s': V_COLD / 662,
  'L4 pitch: 0.050 m ripples at 6.0 m/s': W.drivingFrequency(6.0, 0.050),
  'L4 decibels: 1.0e-7 W/m²': dB(1e-7),
  'L4 Doppler (F11): 150 Hz, 35.0 m/s, 340 m/s, coming': dop(150, 35, true, 340),
  'L4 Doppler (F11): going': dop(150, 35, false, 340)
};
console.log('\n== Worked examples ==');
for (const [k, v] of Object.entries(WE)) console.log(k.padEnd(52), show(v));
ok('F11 Doppler example: 167 Hz and 136 Hz', Math.round(dop(150, 35, true, 340)) === 167 && Math.round(dop(150, 35, false, 340)) === 136);
const weVals = Object.values(WE);
const weOf = L => Object.entries(WE).filter(([k]) => k.startsWith('L' + L)).map(([, v]) => v);
for (const it of Q) if (it.key !== undefined) ok('guided/check key is not one of its lesson\'s worked-example values: ' + it.id, !weOf(it.L).some(v => inWin(v, it.key)), it.key);

// ---------------- print the bank ----------------
console.log('\n== Question bank keys ==');
for (const it of Q) if (it.key !== undefined) console.log(it.id.padEnd(16), String(show(it.key)).padEnd(10), (it.unit || '').padEnd(6), '3sf ' + sig3(it.key), ' traps: ' + it.traps.map(t => `${show(t[0])}→${t[1]}`).join(' · '));

// ---------------- practice sheets ----------------
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(Math.round(x * 1000) / 1000); return r; };
const sheets = {};
sheets['p-fl-period'] = [];      // L1: period in ms
for (const m of range(0.30, 0.80, 0.10)) for (const k of range(2000, 4000, 500))
  sheets['p-fl-period'].push({ ask: `${m} kg on ${k} N/m`, key: W.period(m, k) * 1000, unit: 'ms', traps: [[Math.sqrt(m / k) * 1000, 'forgot-2pi'], [TWO_PI * Math.sqrt(k / m) * 1000, 'inverted-ratio']] });
sheets['p-rp-drive'] = [];       // L2: driving frequency
for (const d of range(0.25, 1.0, 0.25)) for (const v of range(4, 13, 1))
  sheets['p-rp-drive'].push({ ask: `${d} m apart at ${v} m/s`, key: W.drivingFrequency(v, d), unit: 'Hz', traps: [[d / v, 'inverted-ratio'], [d * v, 'multiplied']].filter(([t]) => !inWin(t, v / d)) });
sheets['p-rp-half'] = [];        // L2: amplitude after n half-lives
for (const A0 of [3.2, 4.0, 4.8, 6.4]) for (const th of [0.20, 0.25, 0.40]) for (const n of [1, 2, 3])
  sheets['p-rp-half'].push({ ask: `${A0} mm, half-life ${th} s, after ${show(n * th)} s`, key: HL.amplitudeAfterTime(A0, th, n * th), unit: 'mm', traps: n === 1 ? [[0, 'all-gone']] : [[A0 / 2, 'one-step'], [Math.max(0, A0 - n * A0 / 2), 'all-gone']] });
sheets['p-rw-f1'] = [];          // L3: rope fundamental
for (const L of range(60, 120, 20)) for (const T of range(40000, 100000, 20000)) for (const mu of [ROPE_28, ROPE_30])
  sheets['p-rw-f1'].push({ ask: `span ${L} m, ${T / 1000} kN, ${mu} kg/m`, key: W.harmonicFrequency(1, W.stringWaveSpeed(T, mu), L), unit: 'Hz', traps: [[W.stringWaveSpeed(T, mu) / L, 'forgot-2'], [W.stringWaveSpeed(T / 1000, mu) / (2 * L), 'kn-not-n']] });
sheets['p-ms-dop'] = [];         // L4: Doppler at 331 m/s
for (const f of range(150, 300, 50)) for (const v of range(5, 25, 5)) for (const app of [true, false])
  sheets['p-ms-dop'].push({ ask: `${f} Hz, ${v} m/s, ${app ? 'coming' : 'going'}`, key: dop(f, v, app, V_COLD), unit: 'Hz', traps: [[dop(f, v, !app, V_COLD), 'doppler-reversed'], [f, 'same-value']] });
console.log('\n== Practice sheets ==');
for (const [name, items] of Object.entries(sheets)) {
  ok('sheet count >= 10: ' + name, items.length >= 10, items.length);
  const keys = new Set(items.map(i => i.ask));
  ok('sheet prompts distinct: ' + name, keys.size === items.length);
  let minWinShare = 1, maxWinShare = 0;
  for (const it of items) {
    ok(`sheet value finite and positive: ${name} ${it.ask}`, Number.isFinite(it.key) && it.key > 0);
    ok(`sheet 3-figure rounding in window: ${name} ${it.ask}`, inWin(sig3(it.key), it.key));
    for (const [t, c] of it.traps) ok(`sheet trap outside window: ${name} ${it.ask} ${c}`, !inWin(t, it.key), [t, it.key]);
    const s = win(it.key) / it.key; minWinShare = Math.min(minWinShare, s); maxWinShare = Math.max(maxWinShare, s);
    if (EXS[{ ms: 'time', Hz: 'frequency', mm: 'length' }[it.unit]] !== undefined) {
      const kind = { ms: 'time', Hz: 'frequency', mm: 'length' }[it.unit], a = it.key * (SI[it.unit] ?? 1), wSI = win(it.key) * (SI[it.unit] ?? 1);
      ok(`sheet key not the kind example: ${name} ${it.ask}`, Math.abs(EXS[kind] - a) > wSI, [EXS[kind], a]);
    }
  }
  const vals = items.map(i => i.key);
  console.log(name.padEnd(12), 'count', String(items.length).padEnd(4), 'range', show(Math.min(...vals)), '–', show(Math.max(...vals)), items[0].unit, ' window share', (minWinShare * 100).toFixed(2) + '%–' + (maxWinShare * 100).toFixed(2) + '%');
}

// ---------------- the final: 12 items, four rounds ----------------
const R = ['A', 'B', 'C', 'D'];
const FIN = {
  'f-fl-k': { L: 1, skill: 'spring-rate', unit: 'N/m', kind: 'stiffness', rounds: [[39, 12], [33, 15], [52, 20], [27, 7.5]],
    key: ([F, x]) => F / (x / 1000), traps: ([F, x]) => [[F * x / 1000, 'multiplied'], [F / x, 'mm-not-m']], prompt: ([F, x]) => `A ${F} N push bends a ski tip ${x} mm. Spring rate?` },
  'f-fl-freq': { L: 1, skill: 'period-frequency', unit: 'Hz', kind: 'frequency', rounds: [[0.40, 3600], [0.80, 2000], [0.36, 1600], [0.25, 2500]],
    key: ([m, k]) => W.frequency(m, k), traps: ([m, k]) => [[W.angularFrequency(m, k), 'omega-for-f'], [W.period(m, k), 'period-for-f']], prompt: ([m, k]) => `A forebody of ${m} kg on ${k} N/m. Frequency?` },
  'f-fl-energy': { L: 1, skill: 'energy-in-shm', unit: 'J', kind: 'energy', rounds: [[3200, 25], [2500, 30], [4000, 18], [2000, 35]],
    key: ([k, X]) => W.springEnergy(k, X / 1000), traps: ([k, X]) => [[k * (X / 1000) ** 2, 'forgot-half'], [0.5 * k * X / 1000, 'forgot-square']], prompt: ([k, X]) => `A ${k} N/m tip bent ${X} mm. Energy stored?` },
  'f-rp-half': { L: 2, skill: 'damping', unit: 'mm', kind: 'length', rounds: [[3.2, 0.25, 0.75], [4.0, 0.40, 1.20], [2.4, 0.30, 0.60], [7.2, 0.25, 1.00]],
    key: ([A0, th, t]) => HL.amplitudeAfterTime(A0, th, t), traps: ([A0, th, t]) => [[A0 / 2, 'one-step'], [0, 'all-gone']], prompt: ([A0, th, t]) => `Released from ${A0} mm, half-life ${th} s. Amplitude after ${t} s, in mm?` },
  'f-rp-drive': { L: 2, skill: 'driving-frequency', unit: 'Hz', kind: 'frequency', rounds: [[0.40, 7.0], [0.60, 8.4], [0.25, 4.5], [1.20, 10.8]],
    key: ([d, v]) => v / d, traps: ([d, v]) => [[d / v, 'inverted-ratio'], [d * v, 'multiplied']], prompt: ([d, v]) => `Ripples ${d} m apart, crossed at ${v} m/s. Driving frequency?` },
  'f-rp-res': { L: 2, skill: 'resonance', unit: 'm/s', kind: 'velocity', rounds: [[12.0, 0.80], [10.5, 0.60], [13.0, 0.50], [11.0, 0.90]],
    key: ([f, d]) => f * d, traps: ([f, d]) => [[d / f, 'inverted-ratio'], [f / d, 'divided'], [TWO_PI * f * d, 'omega-for-f']], prompt: ([f, d]) => `The ski's first mode is ${f} Hz; ripples ${d} m apart. Resonance speed?` },
  'f-rw-speed': { L: 3, skill: 'wave-speed', unit: 'm/s', kind: 'velocity', rounds: [[60, ROPE_28], [90, ROPE_30], [48, 3.00], [100, 4.00]],
    key: ([T, mu]) => Math.sqrt(T * 1000 / mu), traps: ([T, mu]) => [[T * 1000 / mu, 'forgot-root'], [Math.sqrt(T / mu), 'kn-not-n']], prompt: ([T, mu]) => `A rope at ${T} kN with ${mu} kg/m. Wave speed?` },
  'f-rw-f1': { L: 3, skill: 'standing-waves', unit: 'Hz', kind: 'frequency', rounds: [[90, 150], [120, 180], [75, 135], [50, 140]],
    key: ([L, v]) => v / (2 * L), traps: ([L, v]) => [[v / L, 'forgot-2'], [2 * L / v, 'inverted-ratio']], prompt: ([L, v]) => `A span of ${L} m between towers; waves at ${v} m/s. Fundamental?` },
  'f-rw-interf': { L: 3, skill: 'interference', unit: 'cm', kind: 'length', rounds: [[5.0, 3.0, true], [7.0, 2.5, false], [4.5, 4.0, true], [6.0, 3.5, false]],
    key: ([a, b, inStep]) => inStep ? a + b : a - b, traps: ([a, b, inStep]) => [[inStep ? a - b : a + b, inStep ? 'subtracted' : 'added']], prompt: ([a, b, s]) => `Pulses of ${a} cm and ${b} cm meet ${s ? 'in step' : 'out of step'}. Height where they overlap, in cm?` },
  'f-ms-lambda': { L: 4, skill: 'sound-waves', unit: 'm', kind: 'length', rounds: [[220], [150], [82.75], [300]],
    key: ([f]) => V_COLD / f, traps: ([f]) => [[f / V_COLD, 'inverted-ratio'], [V_COLD * f, 'multiplied']], prompt: ([f]) => `A sound at ${f} Hz outdoors (331 m/s). Wavelength?` },
  'f-ms-db': { L: 4, skill: 'decibels', unit: 'dB', kind: 'number', rounds: [[3.0e-6], [1.5e-5], [2.0e-4], [6.0e-7]],
    key: ([I]) => dB(I), traps: ([I]) => [[Math.log10(I / I0), 'forgot-10'], [10 * Math.log10(I0 / I), 'inverted-ratio']], prompt: ([I]) => `A sound of ${I} W/m² at the listener. Level, in dB?` },
  'f-ms-dop': { L: 4, skill: 'doppler', unit: 'Hz', kind: 'frequency', rounds: [[180, 12, true], [240, 20, false], [150, 18, true], [260, 14, false]],
    key: ([f, v, a]) => dop(f, v, a, V_COLD), traps: ([f, v, a]) => [[dop(f, v, !a, V_COLD), 'doppler-reversed'], [f, 'same-value']], prompt: ([f, v, a]) => `A ${f} Hz engine note, ${v} m/s, ${a ? 'coming toward you' : 'going away'}; sound at 331 m/s. Heard frequency?` }
};
const finIds = Object.keys(FIN);
ok('final has 12 items', finIds.length === 12);
for (const L of [1, 2, 3, 4]) ok('final: 3 items for lesson ' + L, finIds.filter(id => FIN[id].L === L).length === 3);
ok('final: 12 distinct skills', new Set(finIds.map(id => FIN[id].skill)).size === 12);
const anBad2 = /\b[Aa] (8\d*|11|18)\b/;   // "a 8…", "a 80…", "a 11", "a 18": these need "an"
const unitSI = u => SI[u] ?? 1;
console.log('\n== Final rounds ==');
for (const id of finIds) {
  const F = FIN[id];
  const line = [];
  F.rounds.forEach((r, i) => {
    const key = F.key(r), tr = F.traps(r);
    line.push(`${R[i]}: ${JSON.stringify(r)} → ${show(key)}`);
    ok(`final ${id} ${R[i]}: finite positive`, Number.isFinite(key) && key > 0);
    ok(`final ${id} ${R[i]}: 3-figure rounding in window`, inWin(sig3(key), key));
    ok(`final ${id} ${R[i]}: window at most 2.5%`, win(key) <= 0.025 * key + 1e-12, [key]);
    for (const [t, c] of tr) ok(`final ${id} ${R[i]}: trap ${c} outside window`, !inWin(t, key), [t, key]);
    const p = F.prompt(r);
    ok(`final ${id} ${R[i]}: "an" before 8, 11, 18 ("${p}")`, !anBad2.test(p));
    // no final answer in the window of a same-kind answer of its own lesson
    for (const it of Q.filter(x => x.L === F.L && x.key !== undefined && x.kind === F.kind)) {
      const a = key * unitSI(F.unit), b = toSI(it);
      ok(`final ${id} ${R[i]}: not in the window of lesson key ${it.id}`, Math.abs(a - b) > Math.max(win(key) * unitSI(F.unit), win(it.key) * unitSI(it.unit)), [a, b]);
    }
    // no final answer equals a worked example
    ok(`final ${id} ${R[i]}: not one of its lesson's worked-example values`, !weOf(F.L).some(v => inWin(v, key)), key);
    // not the kind example
    if (EXS[F.kind] !== undefined) ok(`final ${id} ${R[i]}: not its kind's example`, Math.abs(EXS[F.kind] - key * unitSI(F.unit)) > win(key) * unitSI(F.unit));
  });
  console.log(id.padEnd(12), line.join(' | '), F.unit);
}
// no two same-kind answers in one round share a window
for (let i = 0; i < 4; i++) {
  const items = finIds.map(id => ({ id, kind: FIN[id].kind, si: FIN[id].key(FIN[id].rounds[i]) * unitSI(FIN[id].unit), w: win(FIN[id].key(FIN[id].rounds[i])) * unitSI(FIN[id].unit) }));
  for (let a = 0; a < items.length; a++) for (let b = a + 1; b < items.length; b++) if (items[a].kind === items[b].kind)
    ok(`round ${R[i]}: ${items[a].id} and ${items[b].id} don't share a window`, Math.abs(items[a].si - items[b].si) > Math.max(items[a].w, items[b].w), [items[a].si, items[b].si]);
}
// three extra clean rounds were asked for: rounds B–D beyond A; the A10 table prints all four.
// prompts in the bank that start with a number after "a"
const bankPrompts = ['An 80 cm ripple spacing', 'A 0.72 kg forebody', 'An 11.0 Hz mode'];
for (const p of bankPrompts) ok('article check sample: ' + p, !anBad2.test(p));
ok('article check catches "a 80"', anBad2.test('a 80 kg skier') && anBad2.test('A 11 Hz') && anBad2.test('a 18 mm'));

// ---------------- the brief's proposed classroom numbers, recomputed (brief §6) ----------------
console.log('\n== Brief §6, recomputed ==');
const B = [
  ['f ≈ 11.9 Hz, T ≈ 0.084 s; 30 swings ≈ 2.52 s', `${show(F0)} Hz, ${show(T0)} s, ${show(T30)} s`],
  ['tip force at 10 mm 28 N', `${K_TIP * 0.010} N`],
  ['release 2.5 mm: energy ≈ 0.00875 J; v_max ≈ 0.187 m/s', `${show(W.springEnergy(K_TIP, RELEASE))} J, ${show(W.maxSpeed(RELEASE, K_TIP, M_EFF))} m/s`],
  ['after 1 s: 0.44 mm vs 0.078 mm', `${show(HL.amplitudeAfterTime(2.5, HL_A, 1))} mm, ${show(HL.amplitudeAfterTime(2.5, HL_B, 1))} mm`],
  ['≈ 4.8 vs ≈ 2.4 swings per half-life', `${show(HL.cyclesPerHalfLife(HL_A, T0))}, ${show(HL.cyclesPerHalfLife(HL_B, T0))}`],
  ['resonance near 6.0 m/s (0.5 m) and 11.9 m/s (1.0 m)', `${show(VRES1)} m/s, ${show(VRES2)} m/s`],
  ['brief 75 kN: rope v ≈ 154 m/s; f₁ ≈ 0.77 Hz, λ₁ = 200 m', `${show(W.stringWaveSpeed(75000, MU))} m/s, ${show(W.harmonicFrequency(1, W.stringWaveSpeed(75000, MU), SPAN))} Hz, ${L1R} m`],
  ['spec (Gate B fix) 120 kN, Unit 7 slack side: ', `${show(V_R)} m/s, ${show(F1R)} Hz, ${L1R} m`],
  ['spec what-if 180 kN, Unit 7 tight side: ', `${show(W.stringWaveSpeed(T_TIGHT, MU))} m/s, ${show(W.harmonicFrequency(1, W.stringWaveSpeed(T_TIGHT, MU), SPAN))} Hz`],
  ['T = 151 kN: v ≈ 218 m/s, f₁ ≈ 1.09 Hz', `${show(W.stringWaveSpeed(151000, MU))} m/s, ${show(W.harmonicFrequency(1, W.stringWaveSpeed(151000, MU), SPAN))} Hz`],
  ['ratios 1 : 3.75 : 9.11 : 17.33', MODES.map(f => show(f / MODES[0])).join(' : ')],
  ['λ in air at 343 m/s ≈ 31.5, 8.41, 3.46, 1.82 m', MODES.map(f => show(V_WARM / f)).join(', ')],
  ['116 vs 76 dBA: 10,000×', `${10 ** (40 / 10)}`],
  ['Doppler 200 Hz at 15 m/s, 343 m/s: ≈ 209.1 / 191.6 Hz', `${show(dop(200, 15, true, V_WARM))} / ${show(dop(200, 15, false, V_WARM))} Hz`],
  ['spec uses 331 m/s outdoors (A7): ', `${show(dop(200, 15, true, V_COLD))} / ${show(dop(200, 15, false, V_COLD))} Hz`]
];
for (const [b, r] of B) console.log(b.padEnd(56), '→', r);
ok('brief: release energy 0.00875 J', near(W.springEnergy(K_TIP, RELEASE), 0.00875));
ok('brief: v_max ≈ 0.187 m/s', Math.abs(W.maxSpeed(RELEASE, K_TIP, M_EFF) - 0.187) < 0.001);
ok('brief: 0.44 mm and 0.078 mm after 1 s', Math.abs(HL.amplitudeAfterTime(2.5, HL_A, 1) - 0.442) < 0.001 && Math.abs(HL.amplitudeAfterTime(2.5, HL_B, 1) - 0.078) < 0.001);
ok('brief: v ≈ 154 m/s, f1 ≈ 0.77 Hz at 75 kN', Math.abs(W.stringWaveSpeed(75000, MU) - 153.8) < 0.1 && Math.abs(W.harmonicFrequency(1, W.stringWaveSpeed(75000, MU), SPAN) - 0.769) < 0.001);
ok('Gate B fix: 120 kN gives v ≈ 194.6 m/s', Math.abs(V_R - 194.6) < 0.05);
ok('brief: Doppler at 343 m/s 209.1 / 191.6', Math.abs(dop(200, 15, true, V_WARM) - 209.1) < 0.05 && Math.abs(dop(200, 15, false, V_WARM) - 191.6) < 0.05);

console.log(`\nChecks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
```

### A10.2 The script's output (abridged: the model, the worked examples, the keys, the sheets and the rounds)

```
== The model (A5) ==
{"F0":11.91,"T0ms":83.96,"omega":74.83,"T30":2.519,"sagMM":7,"F_release":7,"a_release":14,"E_release_J":0.00875,"vmax_release":0.1871,"E_big":0.56,"V_big":1.497,"a_big":112,"KE_mid":0.42,"F_heavy":9.925,"swingsPerHL_A":4.764,"swingsPerHL_B":2.382,"keepA":0.8646,"keepB":0.7475,"A_at_1s":[0.4419,0.07813],"vres_050":5.955,"vres_100":11.91,"vRope":194.6,"f1":0.9728,"lambda1":200,"f2":1.946,"f3":2.918,"T1":1.028,"trip":0.514,"ropeOverRunning":38.91,"f1_180kN":1.191,"v_180kN":238.3,"modeRatios":[1,3.751,9.109,17.33],"modeLambdaWarm":[31.53,8.406,3.461,1.819],"modeLambdaCold":[30.42,8.112,3.34,1.756],"groomer_dB":76.99,"chairs_Hz":0.25,"snowmobile":[209.5,191.3],"blueTotal_kN":151.2}

== Worked examples ==
L1 force: the 3,000 N/m sample bent 12 mm            36
L1 spring rate: 45 N at 15.0 mm                      3000
L1 period (ms): 0.60 kg on 3,000 N/m                 88.86
L1 frequency                                         11.25
L1 energy: 3,000 N/m bent 15 mm                      0.3375
L2 half-life: 3.0 mm, 0.30 s, after 0.90 s (mm)      0.375
L2 driving: 0.40 m at 8.0 m/s                        20
L2 resonance: 10.0 Hz over 0.70 m                    7
L3 v = fλ: 2.0 Hz, 40 m                              80
L3 rope: 20 kN on 2.0 kg/m                           100
L3 standing: 60 m span, 150 m/s                      1.25
L4 wavelength: 662 Hz at 331 m/s                     0.5
L4 pitch: 0.050 m ripples at 6.0 m/s                 120
L4 decibels: 1.0e-7 W/m²                             50
L4 Doppler (F11): 150 Hz, 35.0 m/s, 340 m/s, coming  167.2
L4 Doppler (F11): going                              136

== Question bank keys ==
fl-force         7          N      3sf 7  traps: 7000→mm-not-m · 1120000→divided
fl-k             2800       N/m    3sf 2800  traps: 0.28→multiplied · 2.8→mm-not-m
fl-sag           7          mm     3sf 7  traps: 0.7143→forgot-g · 142.9→inverted-ratio
fl-weight-k      2940       N/m    3sf 2940  traps: 300→forgot-g · 2.94→mm-not-m
fl-period        83.96      ms     3sf 84  traps: 13.36→forgot-2pi · 470200→inverted-ratio · 1.122→forgot-root
fl-freq          11.9       Hz     3sf 11.9  traps: 74.83→omega-for-f · 0.0119→ms-not-s
fl-30            11.9       Hz     3sf 11.9  traps: 0.084→inverted-ratio · 30→count-for-f
fl-heavier       9.925      Hz     3sf 9.93  traps: 8.271→linear-mass · 11.91→same-value
fl-x-t           1.833      mm     3sf 1.83  traps: 2.5→degrees-mode · 1.7→sin-for-cos
fl-amax          14         m/s²   3sf 14  traps: 7→force-for-a · 0.07143→inverted-ratio
fl-energy        0.56       J      3sf 0.56  traps: 1.12→forgot-half · 28→forgot-square · 560000→mm-not-m
fl-vmax          1.497      m/s    3sf 1.5  traps: 112→forgot-root · 1.058→forgot-half
fl-ke-mid        0.42       J      3sf 0.42  traps: 0.14→pe-for-ke · 0.28→linear-energy
kc-fl-1          48         N      3sf 48  traps: 213300→divided
kc-fl-2          79.48      ms     3sf 79.5  traps: 12.65→forgot-2pi
kc-fl-4          12.5       Hz     3sf 12.5  traps: 0.08→inverted-ratio · 30→count-for-f
rp-half          0.625      mm     3sf 0.625  traps: 1.25→one-step · 0→all-gone
rp-half-b        6.25       %      3sf 6.25  traps: 25→wrong-ski · 50→one-step · 12.5→off-by-one
rp-time-eighth   1.2        s      3sf 1.2  traps: 3.2→linear-halflife · 0.8→off-by-one
rp-swings        4.762      swings 3sf 4.76  traps: 0.21→inverted-ratio
rp-per-swing     86.45      %      3sf 86.5  traps: 50→per-swing-half · 89.5→linear-share
rp-energy-half   25         %      3sf 25  traps: 50→energy-for-amplitude · 70.7→root-not-square
rp-drive         10         Hz     3sf 10  traps: 0.1→inverted-ratio · 2.5→multiplied
rp-gap-time      100        ms     3sf 100  traps: 10000→inverted-ratio · 0.1→s-not-ms
rp-drive-cm      12.5       Hz     3sf 12.5  traps: 0.125→cm-not-m · 8→multiplied
rp-res-speed     5.95       m/s    3sf 5.95  traps: 0.04202→inverted-ratio · 37.42→omega-for-f · 23.8→divided
rp-res-spacing   0.7983     m      3sf 0.798  traps: 113→multiplied · 1.253→inverted-ratio
rp-res-heavier   4.965      m/s    3sf 4.96  traps: 4.135→linear-mass · 5.95→same-value
kc-rp-2          12         Hz     3sf 12  traps: 0.08333→inverted-ratio
kc-rp-3          1          mm     3sf 1  traps: 2→one-step · 0→all-gone
rw-mu            3.17       kg/m   3sf 3.17  traps: 317→per-100 · 0.3155→inverted-ratio
rw-period        1.028      s      3sf 1.03  traps: 0.973→same-value
rw-speed-fl      152        m/s    3sf 152  traps: 237.5→inverted-ratio · 0.004211→divided
rw-string-v      194.6      m/s    3sf 195  traps: 37850→forgot-root · 6.153→kn-not-n · 0.00514→inverted-ratio
rw-trip          0.5139     s      3sf 0.514  traps: 1.028→round-trip · 19460→multiplied
rw-lambda1       200        m      3sf 200  traps: 100→half-wave
rw-f1            0.973      Hz     3sf 0.973  traps: 1.946→forgot-2 · 1.028→inverted-ratio
rw-f3            2.918      Hz     3sf 2.92  traps: 1.946→wrong-harmonic · 0.9728→same-value
rw-nodes         5          nodes  3sf 5  traps: 4→forgot-end · 3→forgot-end
rw-tight         1.191      Hz     3sf 1.19  traps: 1.459→linear-tension · 0.9728→same-value
rw-con           10         cm     3sf 10  traps: 2→subtracted
rw-des           2          cm     3sf 2  traps: 10→added
rw-beam          3.751      times  3sf 3.75  traps: 2→string-harmonics · 29.93→difference-for-ratio · 0.2666→inverted-ratio
kc-rw-1          150        m/s    3sf 150  traps: 416.7→inverted-ratio
kc-rw-3          1          Hz     3sf 1  traps: 2→forgot-2
ms-lambda        3.461      m      3sf 3.46  traps: 0.2889→inverted-ratio · 33990→multiplied
ms-lambda-cold   3.34       m      3sf 3.34  traps: 3.461→warm-speed · 0.2994→inverted-ratio
ms-ripple-pitch  200        Hz     3sf 200  traps: 0.005→inverted-ratio · 0.32→multiplied · 2→cm-not-m
ms-chairs        4          s      3sf 4  traps: 0.25→inverted-ratio · 100→multiplied
ms-db            76.99      dB     3sf 77  traps: 7.699→forgot-10 · -76.99→inverted-ratio
ms-db-two        80         dB     3sf 80  traps: 154→added-db · 76.99→same-value
ms-db-ten        100        dB     3sf 100  traps: 900→added-db · 90→same-value
ms-db-ratio      10000      times  3sf 10000  traps: 40→linear-db · 1.526→ratio-of-db
ms-dop-app       209.5      Hz     3sf 209  traps: 191.3→doppler-reversed · 200→same-value
ms-dop-rec       191.3      Hz     3sf 191  traps: 209.5→doppler-reversed · 200→same-value
kc-ms-2          2          m      3sf 2  traps: 0.5→inverted-ratio
kc-ms-3          95         dB     3sf 95  traps: 1065→linear-db · 65000→added-db

== Practice sheets ==
p-fl-period  count 30   range 54.41 – 125.7 ms  window share 1.00%–1.00%
p-rp-drive   count 40   range 4 – 52 Hz  window share 1.00%–1.00%
p-rp-half    count 36   range 0.4 – 3.2 mm  window share 1.00%–2.50%
p-rw-f1      count 32   range 0.468 – 1.586 Hz  window share 1.00%–2.14%
p-ms-dop     count 40   range 139.5 – 324.5 Hz  window share 1.00%–1.00%

== Final rounds ==
f-fl-k       A: [39,12] → 3250 | B: [33,15] → 2200 | C: [52,20] → 2600 | D: [27,7.5] → 3600 N/m
f-fl-freq    A: [0.4,3600] → 15.1 | B: [0.8,2000] → 7.958 | C: [0.36,1600] → 10.61 | D: [0.25,2500] → 15.92 Hz
f-fl-energy  A: [3200,25] → 1 | B: [2500,30] → 1.125 | C: [4000,18] → 0.648 | D: [2000,35] → 1.225 J
f-rp-half    A: [3.2,0.25,0.75] → 0.4 | B: [4,0.4,1.2] → 0.5 | C: [2.4,0.3,0.6] → 0.6 | D: [7.2,0.25,1] → 0.45 mm
f-rp-drive   A: [0.4,7] → 17.5 | B: [0.6,8.4] → 14 | C: [0.25,4.5] → 18 | D: [1.2,10.8] → 9 Hz
f-rp-res     A: [12,0.8] → 9.6 | B: [10.5,0.6] → 6.3 | C: [13,0.5] → 6.5 | D: [11,0.9] → 9.9 m/s
f-rw-speed   A: [60,2.76] → 147.4 | B: [90,3.17] → 168.5 | C: [48,3] → 126.5 | D: [100,4] → 158.1 m/s
f-rw-f1      A: [90,150] → 0.8333 | B: [120,180] → 0.75 | C: [75,135] → 0.9 | D: [50,140] → 1.4 Hz
f-rw-interf  A: [5,3,true] → 8 | B: [7,2.5,false] → 4.5 | C: [4.5,4,true] → 8.5 | D: [6,3.5,false] → 2.5 cm
f-ms-lambda  A: [220] → 1.505 | B: [150] → 2.207 | C: [82.75] → 4 | D: [300] → 1.103 m
f-ms-db      A: [0.000003] → 64.77 | B: [0.000015] → 71.76 | C: [0.0002] → 83.01 | D: [6e-7] → 57.78 dB
f-ms-dop     A: [180,12,true] → 186.8 | B: [240,20,false] → 226.3 | C: [150,18,true] → 158.6 | D: [260,14,false] → 249.4 Hz

== Brief §6, recomputed ==
f ≈ 11.9 Hz, T ≈ 0.084 s; 30 swings ≈ 2.52 s             → 11.91 Hz, 0.08396 s, 2.519 s
tip force at 10 mm 28 N                                  → 28 N
release 2.5 mm: energy ≈ 0.00875 J; v_max ≈ 0.187 m/s    → 0.00875 J, 0.1871 m/s
after 1 s: 0.44 mm vs 0.078 mm                           → 0.4419 mm, 0.07813 mm
≈ 4.8 vs ≈ 2.4 swings per half-life                      → 4.764, 2.382
resonance near 6.0 m/s (0.5 m) and 11.9 m/s (1.0 m)      → 5.955 m/s, 11.91 m/s
brief 75 kN: rope v ≈ 154 m/s; f₁ ≈ 0.77 Hz, λ₁ = 200 m  → 153.8 m/s, 0.7691 Hz, 200 m
spec (Gate B fix) 120 kN, Unit 7 slack side:             → 194.6 m/s, 0.9728 Hz, 200 m
spec what-if 180 kN, Unit 7 tight side:                  → 238.3 m/s, 1.191 Hz
T = 151 kN: v ≈ 218 m/s, f₁ ≈ 1.09 Hz                    → 218.3 m/s, 1.091 Hz
ratios 1 : 3.75 : 9.11 : 17.33                           → 1 : 3.751 : 9.109 : 17.33
λ in air at 343 m/s ≈ 31.5, 8.41, 3.46, 1.82 m           → 31.53, 8.406, 3.461, 1.819
116 vs 76 dBA: 10,000×                                   → 10000
Doppler 200 Hz at 15 m/s, 343 m/s: ≈ 209.1 / 191.6 Hz    → 209.1 / 191.6 Hz
spec uses 331 m/s outdoors (A7):                         → 209.5 / 191.3 Hz

Checks: 2403 passed, 0 failed.
```

## A11. Sources

The brief's verified facts used here (all accessed 2026-12-16 by the brief):

| # | Used for | Source |
|---|---|---|
| F1–F3 | Hooke's law, SHM, energy (Lesson 1) | OpenStax *College Physics 2e* §16.1, §16.3, §16.5: https://openstax.org/books/college-physics-2e/pages/16-1-hookes-law-stress-and-strain-revisited · https://openstax.org/books/college-physics-2e/pages/16-3-simple-harmonic-motion-a-special-periodic-motion · https://openstax.org/books/college-physics-2e/pages/16-5-energy-and-the-simple-harmonic-oscillator |
| F4, F5 | damping types, resonance (Lesson 2) | §16.7, §16.8: https://openstax.org/books/college-physics-2e/pages/16-7-damped-harmonic-motion · https://openstax.org/books/college-physics-2e/pages/16-8-forced-oscillations-and-resonance |
| F6, F7 | waves, interference, standing waves (Lesson 3) | §16.9, §16.10: https://openstax.org/books/college-physics-2e/pages/16-9-waves · https://openstax.org/books/college-physics-2e/pages/16-10-superposition-and-interference |
| F8–F11 | sound, speed of sound, decibels, Doppler (Lesson 4) | §17.1–§17.4: https://openstax.org/books/college-physics-2e/pages/17-1-sound · https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength · https://openstax.org/books/college-physics-2e/pages/17-3-sound-intensity-and-sound-level · https://openstax.org/books/college-physics-2e/pages/17-4-doppler-effect-and-sonic-booms |
| F12–F15 | the test method, measured frequency and half-life, the 10–15 Hz range (Lessons 1, 2) | Schwanitz et al. 2018, *Proceedings* 2(6):305: https://www.mdpi.com/2504-3900/2/6/305 |
| F16, F17 | vibration bands and speeds on snow (Lesson 2, context) | Supej, Ogrin & Holmberg 2018, *Frontiers in Physiology* 9:204: https://pmc.ncbi.nlm.nih.gov/articles/PMC5854839 |
| F18, F19 | the modal test and a slalom ski's modes (Lessons 3, 4) | Rice, Decker & Shorthill, "Modal Analysis: A Dynamic Ski Test", ISSW 1994, pp. 606–616: https://arc.lib.montana.edu/snow-science/item/1380 |
| F23 | one chairlift's rope diameter and total tension (Lesson 3, context; rope data only) | BC Safety Authority report RPT 5103-00 (Appendix A, Table A-1; Appendix C, Table 1): the brief's link |
| F26 | hauling rope mass per metre (Lesson 3) | ArcelorMittal Wire France data sheet: https://barsandrods.arcelormittal.com/repo/fanny/Passengers_Hauling%20ropes.pdf |
| F28 | measured noise of snowmaking, grooming and lift equipment (Lesson 4) | Radman 2012, CSU thesis: http://hdl.handle.net/10217/68145 |
| F30, F31 | careers | O*NET 17-3027.00: https://www.onetonline.org/link/summary/17-3027.00 · 39-3091.00: https://www.onetonline.org/link/summary/39-3091.00 |

**Not used:** F20 (a maker damping out a GS ski's first mode: from the same scrambled table), F21, F22 (a snowboard study), F24 (the incident's tension and swing findings: the owner asked for rope data only), F25 (gondola cabins), F27 (a named lift's rope), F29 (pendulum, the runner-up's). The brief's unverified items (§11.7) are not used.

**Standards** (read 2026-12-14 for Good Vibrations; not re-read): AP Physics 1 and 2 course pages, NGSS HS-PS4-1, HSN.Q.A.1 via NGSS (links in A2).

**Reference text for the lab's `REFS`:** OpenStax *College Physics 2e*, chapters 16 and 17, with the section links above. The research papers are listed by title and link. **F23 in `REFS`:** see open question 3.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab:** id `chatter`, route `learning-lab/chatter/`, on the kit's mission shell (`mountMissions`). Root class `.cht`. Ski styling (`body.lab--ski`, as Soft Landings and Lift Line).
- **Sport:** `sport: 'ski'` in `activities.mjs`. It's listed first on the four Ski Physics Unit 10 topic pages (`ski/classes/physics/…`), and under "Also in Skiing" on the MTB ones (Good Vibrations stays first there).
- **Home topic:** `phys1.oscillations`.
- **Each topic → its lesson route** (none is a shell route: `start`, `board`, `missions`, `final`, `extension`, `report`):

| Topic | Route |
|---|---|
| `phys1.oscillations` | `learning-lab/chatter/#flex` |
| `phys1.damping-and-resonance` | `#ripples` |
| `phys1.waves` | `#rope` |
| `phys1.sound` | `#sound` |

- **Back link:** `main.js` accepts `?from=ski/classes/…` (check-site tests it).
- **Ski course page:** if the Ski Physics course page shows unit cards, the Unit 10 card becomes Chatter (as Soft Landings did for Unit 5).
- **Nothing else changes:** Good Vibrations, Lift Line and Soft Landings are untouched.

## B2. Reuse

- **The kit, as it is:** the mission shell (`missions.js`), `ask.js` question types (quantity, number, choice, multi, written), hints, practice sheets, the final, the artifact and the report; `waves.js` for every spring, SHM, driving, wave, decibel and Doppler value (`dopplerSource` takes `vw` = 331 outdoors); `drivenAmplitude` for the resonance curve's shape only; `kinematics.js` (`G`); `energybars.js` for the flex bench's energy strip; `plot.js` for traces and the resonance curve; `controls.js`; `dom.js` (`el()`, `svg()`); the floating calculator; Lock In; Fresh start.
- **One kit change: amplitude half-life decay in `lesson-kit/waves.js`** (pure; names no lab; documented in the header's list under "Damping"; tested in `scripts/test-waves.mjs`):
  - `amplitudeAfterTime(A0, tHalf, t)`: A₀ × 0.5^(t/t½)
  - `shareLeft(tHalf, t)`: 0.5^(t/t½)
  - `halfLivesIn(tHalf, t)`: t ÷ t½
  - `timeToShare(tHalf, share)`: t½ × log₂(1/share)
  - `keptPerCycle(tHalf, T)`: 0.5^(T/t½), the amplitude kept from one swing to the next
  - `cyclesPerHalfLife(tHalf, T)`: t½ ÷ T
  - `energyShareLeft(tHalf, t)`: (0.5^(t/t½))²
  - `halfLifeFrom(A0, A, t)`: t × ln 2 ÷ ln(A₀/A), the inverse
  - Each matches A10.1's `HL` to 1e-12 (the lab's test checks it). The existing share-per-cycle damping functions (`energyAfterCycles`, `amplitudeAfterCycles`) stay unchanged.
  - For the resonance curve, the lab converts a half-life to the curve's damping ratio with ζ = ln 2 ÷ (2πf × t½) (Ski A ≈ 0.023, Ski B ≈ 0.046): drawing only, in the lab's `logic/`, never an answer. If the implementer prefers, it can be a ninth kit function, `dampingRatioFromHalfLife(f, tHalf)`.
- **No change to `quantity.js`:** every kind the lab needs exists (force, stiffness, length, time, frequency, velocity, acceleration, energy). The kit's time example ("e.g. 0.40 s") equals Ski A's half-life, a given in several prompts, so the lab shows its own time example, "a time, e.g. 12.5 s", the way Good Vibrations does (`ALT_EXAMPLES`). No key is in that example's window (A10 checks the kit's; the lab's test checks both).
- **Lab-only logic (`logic/`):** the test skis' and the rope's numbers, the question bank, the alternative time example, and the 1994 modes as one constant (open question 2).
- **"Hear it"** (optional, open question 5): reuse Good Vibrations' pattern (Web Audio, press to play, 1 s, quiet, stops at once, muted while Lock In plays, nothing above 2,000 Hz, "Optional. Turn your volume down first."). It's lab code in Good Vibrations, so it's copied into `components/`, not moved into the kit.
- **Reference labs:** Good Vibrations (benches, `waves.js`, "Hear it", `ALT_EXAMPLES`); Soft Landings (Ski styling, the Ski back link, Cinder Peak notes).

## B3. Interactive activity requirements

| Interactive | Controls (and keyboard) | Live updates | Computed from the model | Presets | May show | Must not show | Reduced motion |
|---|---|---|---|---|---|---|---|
| **Flex bench** (L1) | tip spring 2,000–4,000 N/m; forebody 0.30–0.80 kg; release 1.0–5.0 mm (sliders with arrow keys); "Release" (button or Space); "Time 30 swings"; "test weight" view | the tip swinging slowed ×20 (labelled); x, v, a traces with gridlines; energy strip; the stopwatch | `waves.js` | the test ski (2,800 N/m, 0.50 kg, 2.5 mm); heavier forebody; 5 mm release | the slider values; the stopwatch time for 30 swings (to 0.01 s) | any period, frequency, force, deflection, energy or speed; the ruler has ticks every 5 mm and no value | traces drawn at once; the stopwatch shows its result without counting |
| **Damping bench** (L2) | Ski A / Ski B; "Release"; "three dampers" view | the decaying trace, its dashed envelope, a gridline every half-life; three unlabelled traces | `waves.js` + the new half-life functions | Ski A; Ski B; both overlaid | the half-life given for each ski | any amplitude, share or time value | static traces |
| **Ripple bench** (L2) | speed 3.0–14.0 m/s (step 0.1); spacing 0.25–1.00 m; Ski A / B | a ski over ripples; the tip's trace; a resonance curve (labelled "model shape") with a dot at the current speed; axis ticks every 2 m/s | `drivingFrequency`, `frequency`, `drivenAmplitude` (ζ from the half-life) | 0.50 m at 5.0 m/s; 1.0 m at 12 m/s | the slider values | the driving frequency, the peak's speed or any frequency | static curve and trace |
| **Rope bench** (L3) | tension 40–200 kN; span 60–120 m; harmonic 1 / 2 / 3; "Tug"; interference strip: two heights 1–8 cm, crest / trough, "Send"; beam panel | the stopped rope between towers; one bump running and reflecting; the standing wave at its real rate with node dots and antinode rings; two pulses and their sum; the four measured ski modes as dots beside a string's 2f₁, 3f₁, 4f₁ marks | `stringWaveSpeed`, `harmonicFrequency`, `superpose`; the modes from the constant | the Park Chair rope (75 kN, 100 m); 150 kN | the slider values; the modes' frequencies labelled "measured (1994)" (they're givens for `rw-beam`) | wave speed, wavelength, frequency, period, travel time or any sum height; the bench never offers the 4th harmonic (`rw-nodes`) | the standing wave's envelope drawn still; the pulses' before, overlap and after drawn side by side |
| **Ring bench, sound meter and pass bench** (L4) | "Tap"; "Hear it" (optional); groomers 1–4, snow guns 1–10; pass speed 0–20 m/s, "Drive past" (button or Space) | the four modes lighting up on a frequency line; the hearing band (only after `ms-hear` is answered); a dB bar (ticks every 10 dB) with F28's three ranges as labelled bands; wavefronts bunched ahead and spread behind; a pitch line | `decibels`, `dopplerSource` (331 m/s) | Ski A tapped; one groomer; 15 m/s pass | F28's ranges as data, labelled "measured at one resort (dBA)" | any wavelength, dB level, intensity ratio or heard frequency; the hearing band before `ms-hear` | still diagram; the wavefronts drawn once |

- Every drawing is from the model, and no drawing decides a result. Each bench states its model beside it, e.g. "Model tip spring 2,800 N/m and mass 0.50 kg · one spring, one mass · g = 9.8 m/s²", and the ripple and rope benches carry disclaimers 3 and 4.
- **"Hear it":** see B2 and open question 5. Every question can be answered without it, and disclaimer 5 sits beside it.

## B4. Progress, XP and reporting

- **Question kinds** (`chatter:<kind>`, lowercase): every id in A7, the practice kinds `p-fl-period`, `p-rp-drive`, `p-rp-half`, `p-rw-f1`, `p-ms-dop`, and the 12 final ids.
- **Skills:** each kind maps to the full skill id of its A7 "Skill" column (`phys1.<topic>.<skill>`). Practice kinds: `p-fl-period` → period-frequency; `p-rp-drive` → driving-frequency; `p-rp-half` → damping; `p-rw-f1` → standing-waves; `p-ms-dop` → doppler.
- **Practice keys:** generated sheets get a question key (their numbers), so new numbers count as new questions.
- **`content/classes/activities.mjs`:** a `CHATTER` map and the activity entry (type `lab`, status `live`, access `public`, `sport: 'ski'`, home `phys1.oscillations`, route, summary, objectives, stages for the four routes, minutes '3 hours (4 lessons)', tracking `{ gameId: 'chatter', questions: CHATTER }`). Then `build-classes.mjs` and `build-catalog.mjs`.
- **`supabase/rewards.sql`:** a `reward_activities` row for `chatter` ('Chatter', 'lab', 'phys1'), in Soft Landings' form, and `('chatter.final', 'chatter', 'Chatter: Vibration Analyst', array[the 12 final ids])` in `reward_assessments`.
- **`scripts/check-site.mjs`:** the `LABS` entry (`course: 'phys1'`, Ski), the B6 strings, the topic → lesson link check for all four routes (Ski topic pages), the kit-coupling list.
- **Video spaces** (`learning-lab/video-spaces/spaces.js`, `docs/VIDEO-SPACES.md`; open question 6): one space per lesson, so Ski's Unit 10 has its own (Soft Landings has none yet). `main.js` passes `onPage: videoSpaces('chatter')`, and `index.html` loads the stylesheet. Proposed rows (`lab('oscillations-waves-and-sound', 'chatter', [...])`; the `after` ids are the implementer's card ids):

| Id | Route | Title | Watch (students) | Film (owner) |
|---|---|---|---|---|
| `chatter.flex.1` | `flex` | A ski tip let go | Does each swing take about the same time, even as the swings get smaller? | A ski held flat on a bench at the binding, its tip pressed down a little and let go; side on, slow motion if possible. |
| `chatter.ripples.1` | `ripples` | Skis on hard snow | Where do the skis shake most? Is it where the skier is fastest? | A skier on firm, groomed snow, filmed side on, with the skis in frame; no speed is suggested. |
| `chatter.rope.1` | `rope` | A wave along a rope | Does the rope travel along, or only the bump? | A long, heavy rope or cable tied between two posts on the ground, flicked at one end (not a lift: never film on or touch lift equipment). |
| `chatter.sound.1` | `sound` | A machine passing | What happens to the pitch as it passes? | A snowmobile or groomer passing a still camera at a distance, with clear sound and little wind, filmed from a safe place. |

- **`content/classes/sport-text.mjs`** (proposed Ski wording; owner's choice, open question 8; then `build-classes.mjs`):
  - `'phys1.oscillations.spring-rate'`: 'Find a spring rate and a static deflection from force and compression' (the default's "sag" is suspension wording)
  - `'phys1.damping-and-resonance.driving-frequency'`: 'Find a driving frequency from speed and the spacing of ripples in the snow' (the default says "bump spacing")
  - `'phys1.sound.pitch-frequency'`: 'Find a sound’s frequency from a repeating event, such as ripples passing under a ski' (the default says "hub clicks")
  - `'phys1.u.oscillations-waves-and-sound'` desc: 'Why do skis chatter, how does a wave run along a lift’s haul rope, and what can you hear on the mountain?' (the current Ski desc mentions "a carved turn make a sound", which no lesson teaches and the brief has no source for)
  - `'phys1.sound.doppler'` already has Ski wording ("a skier or snowmobile"), which fits.
- **Knowledge base:** `build-knowledge-base.mjs`, and a row in `curriculum/ski-research/used-concepts.md` (ski vibration test: the ski as a spring and mass, half-life damping, ripple resonance; a stopped haul rope as a string; ski modes vs harmonics; mountain machine noise and a snowmobile's Doppler shift), moving "ski length, flex and fit" to used for flex as a vibrating beam only.
- **The report:** accuracy by lesson, slips by misconception (grouped: springs and deflection · period and frequency · graphs and energy · half-life · damping types · resonance · waves · standing waves and the beam · interference · pitch · decibels · Doppler · units), the written answers, and buttons to revisit. Slips appear once, grouped.

## B5. Visual and accessibility requirements

- **Palette:** the site's dark lab palette with the Ski styling. Ski A and Ski B, damping types, harmonics and wavefronts are told apart by line style, markers and labels, never colour alone.
- **Art:** original line drawings: a ski forebody clamped on a bench, a ski over ripples, the stopped Park Chair's rope between two towers (no chairs, no real lift's design), a frequency line, a top view of a snowmobile passing a listener. No photos, no brand names, no ski graphics resembling a real product, so no licensing question.
- **Sound:** "Hear it" is optional and never needed; the lab works fully with sound off.
- **Units in answer boxes:** each quantity box has a visible hint of the expected kind; each number box names its unit beside it ("%", "swings", "kg/m", "nodes", "dB", "times").
- Everything else per `teaching-framework.md` §5: keyboard, labels, `aria-live` feedback, reduced motion, 390 px with no sideways scroll (wide drawings scroll inside their own box), 44 px targets, drawing labels at least 13 px at 390 px; each bench has a text description and each trace a data-table alternative.

## B6. Disclaimers to enforce

check-site must find all seven strings, word for word, in the lab (straight apostrophes, single quotes around 'measured'):
1. "This lesson is physics, not equipment advice. Spring rates, damping and frequencies here are model or research values. They aren't ratings of any ski, and nothing here tells you which ski to choose or how to tune one."
2. "Bindings, tuning and any adjustment to skis belong to a qualified technician."
3. "Speeds over the snow are model values for the physics, not riding advice or targets."
4. "Lifts are designed, inspected and run by trained crews to safety standards. This lesson uses a lift rope only as a stretched string; it says nothing about whether any lift is safe."
5. "Sound levels are given for context. This isn't hearing-health advice."
6. "Cinder Peak, its workshop, its skis and its people are made up for this lesson. Spring rates, masses, snow spacings and rope tensions are model values for physics. Frequencies and half-lives marked 'measured' come from published research on real skis."
7. "The model treats the ski's tip as one spring and one mass, the snow's ripples as evenly spaced, and the haul rope as a uniform string between two towers, with no sag, sheaves or chairs. Real skis, snow and ropes are messier."

**Where:**
- Disclaimer 1: every lesson, the opening screen and the Vibration Report.
- Disclaimer 2: Lessons 1 and 2 (beside the spring rate and the two skis) and the report.
- Disclaimer 3: the ripple bench, every item that states a speed over snow, and the report.
- Disclaimer 4: Lesson 3's hook and rope bench, and the report.
- Disclaimer 5: Lesson 4 (beside the decibel items, the sound meter and every "Hear it"), and the report. Not repeated after every item (Good Vibrations' review, N1).
- Disclaimer 6: the opening screen and the report.
- Disclaimer 7: beside the flex, ripple and rope benches.

## B7. Acceptance criteria

1. Every A10 value is recomputed by `scripts/test-chatter.mjs` from the lab's model through `waves.js`, and matches A10.1's independent formulas, including `HL` against the kit's new half-life functions.
2. Every question in every lesson, practice sheet and final round is well formed: it accepts its own answer (typed with a unit where it has one, and at its three-figure rounding), rejects every trap with the right code, and no trap sits in the answer's window.
3. Units: `fl-k` accepts 2,800 N/m, 2.80 N/mm and 2.80 kN/m; `fl-sag` accepts 7.00 mm, 0.700 cm and 0.00700 m; `fl-period` accepts 84.0 ms and 0.0840 s; `rp-res-speed` accepts 5.95 m/s and 21.4 km/h; `rw-string-v` accepts 195 m/s and 194.6 m/s; `rw-con` accepts 10.0 cm and 0.100 m; "84.0 ms" for `fl-freq` is `wrong-unit`.
4. `waves.js` gains the eight half-life functions with unit tests; every existing kit suite still passes; `quantity.js` is unchanged; the kit names no lab (check-site).
5. All 18 unit skills are tracked: `questionKinds()` covers every skill in A2, and `activities.mjs` maps every kind.
6. The four Ski topic pages link to the four routes with Chatter first; the MTB topic pages list it under "Also in Skiing"; the back link works from `ski/classes/`.
7. No bench shows a number a question asks for (B3's "must not show" column), no hint prints its own answer, and the hearing band appears only after `ms-hear` is answered.
8. The seven disclaimers appear where B6 says, and check-site enforces them. No incident, injury or lift-safety judgement appears anywhere; F23 is used only for its rope data.
9. "Hear it", if built, never plays without a press, stops at once, stays at or under 2,000 Hz, and no item needs it.
10. The final: 12 items, four rounds with A9's numbers, pass at 10 of 12 first tries; the `chatter.final` row lists the 12 ids.
11. The Vibration Report prints on one Letter page in black from saved answers, with no recalculation.
12. No brand, product, ski model or real lift is named in the lab; the research is named only as a source; every prompt citing a real number names its source on screen.
13. Every prompt and generated sheet uses "an" before 8, 11 and 18.
14. The four video spaces (if approved) are in `spaces.js`, and `test-video-spaces` and check-site's "Video spaces" checks pass.
15. `node scripts/check-site.mjs` and every offline suite pass, including `test-sports` and `test-waves`.
16. Accessibility: every interactive works by keyboard; feedback is announced; reduced motion shows static frames; no sideways page scroll at 390 px; touch targets ≥ 44 px; traces have descriptions and tables.

## B8. Non-goals

- **Not equipment advice:** no flex ratings, ski choice, damping products, tuning, wax, DIN or binding settings (disclaimers 1, 2). The 2,800 N/m and the half-lives are model values for physics.
- **Not riding or technique advice:** no speeds to ski or avoid, no advice on chatter, edge control or stance (disclaimer 3). F15's and F16's findings are context only; the study's health discussion isn't used.
- **Not lift safety:** nothing about whether any lift is safe, no incident, no inspection procedure, no climbing or touching lift equipment (disclaimer 4). The haul rope is a stretched string.
- **Not hearing-health advice:** no safe-listening levels or exposure times (disclaimer 5). F28's exposure findings aren't used.
- **Not beam theory:** the ski's modes are measured values (A5); no beam formulas, torsional modes or mode shapes are computed.
- **Not Lift Line:** no cable speed calculations, hourly capacity, tower profile or grade.
- **Not avalanche material:** no infrasound or snowpack content (brief §11.5).
- **No damping coefficient formula, beats, moving listeners or sonic booms:** outside this unit's skills or the brief's facts.

## B9. Proposed changes outside this spec (for the owner; not made here)

- **`curriculum/ski-research/cinder-peak.md`:** add the Park Chair haul rope's model values to the Shared numbers table, owned by U10: 30 mm rope, 3.17 kg/m (F26), model tension 120 kN (the slack side; Unit 7's row already gives 180 kN tight / 120 kN slack, so this row only cross-references it), a model tower span of 100 m, chairs 20 m apart; and Ski A / Ski B to the workshop's row. U11's side mission can then reuse them.
- **`content/classes/sport-text.mjs`:** the four Ski wordings in B4.
- **`learning-lab/video-spaces/spaces.js`:** the four rows in B4, and a line in `docs/VIDEO-SPACES.md` noting that Ski labs now have spaces.
- **`curriculum/ski-research/used-concepts.md`:** the row in B4 (at implementation).

---

## Open questions for the owner (Gate B)

1. **The names:** module **Chatter** (lab id `chatter`); the student as the Cinder Peak workshop's **vibration analyst**, with **Pip Moreau** (workshop test technician, they/them) and **Sol Varga** (lift maintenance lead, they/them) from `cinder-peak.md`; test skis **Ski A** and **Ski B**; lessons **Flex Bench, Ripples, Haul Rope, Mountain Sounds**; badges Flex Tester, Chatter Spotter, Rope Reader, Sound Mapper; final badge **Vibration Analyst**; artifact **Vibration Report**. The brief had the student as the technician and an unnamed engineer asking; `cinder-peak.md` makes Pip the technician, so the student is the analyst. OK?
2. **Re-read the 1994 scan (F19) before building.** The brief read Rice et al.'s Frequency Table 1 from a scrambled OCR layer. The spec uses 10.880, 40.806, 99.104 and 188.549 Hz (left slalom ski) exactly as the brief records them, in `rw-beam` (3.75), `rw-beam-string`, `ms-hear` and `ms-lambda` (99.1 Hz → 3.46 m), the beam panel and the ring bench. Please re-read the table on the scanned PDF (pp. 609–611; https://arc.lib.montana.edu/snow-science/objects/issw-1994-606-616.pdf), or approve sending it back to research. If a value changes, it's one constant in A10.1, and the script re-runs.
3. **F23 in the lab's sources list.** The lab uses only the report's rope data (29 mm, 34,000 lb total), as you asked, and never mentions the incident. But the report's published title, *Blue Chairlift Deropement Investigation Report*, names an incident. Default: cite it in the lab's `REFS` with its full title (honest citation, no discussion). Alternative: drop F23 from the lab entirely (the rope's size then rests on F26 alone, and `rw-tight`'s "close to one real lift's 151 kN" becomes "a model what-if").
4. **The Supej et al. sentence (F16).** The brief's summary says on-snow vibration peaks "were not centered on the ski's own eigenfrequencies (~10–13 Hz and ~40–50 Hz)", but that wording came through a fetch summary and the brief asked for it to be re-quoted at this stage. No web access was used here, so the spec **doesn't use that sentence**; it uses only the Abstract's bands (1.5–8 Hz; 8.5–35 Hz with skidding) in `rp-real` and Lesson 2's concept. Re-quote it later (research) if you'd like it in the lab.
5. **"Hear it":** an optional, quiet, press-to-play tone on the ring bench (modes 2–4) and the pass bench, copied from Good Vibrations. Keep it (default), or leave sound out?
6. **Video spaces:** four spaces, one per lesson (B4). `docs/VIDEO-SPACES.md` says Ski's own lab and topic pages have none so far; this would be the first Ski lab with spaces. Add them (default), or keep Ski labs without spaces for now?
7. **Standards:** AP Physics 1 Unit 7, AP Physics 2 Unit 14, NGSS HS-PS4-1 and HSN.Q.A.1 were confirmed on their official pages on 2026-12-14 for Good Vibrations, not re-read for this spec. Accept that (default), or have them re-read before approval? The half-life row's function standard stays "unverified".
8. **Ski wording** (`sport-text.mjs`, B4): the three skill wordings and the new Unit 10 description. OK?
9. **Model values the spec adds:** the 20 mm flex for energy (the 2.5 mm release stores only 8.75 mJ); Ski A and Ski B at 0.40 and 0.20 s; the 2.0 kg test weight; the 0.72 kg what-if; 120 kN and 180 kN (Unit 7's slack and tight sides, Gate B fix), 100 m spans; chairs 20 m apart; 0.040 m fine ripples; one groomer at 77.0 dB; ten snow guns at 90 dB; a 200 Hz snowmobile at 15 m/s; 331 m/s outdoors and 343 m/s in the workshop. OK?
10. **The final covers 12 of 18 skills** (3 per lesson; pass 10 of 12). It leaves out `pitch-frequency` (its v ÷ d is already in `f-rp-drive`) rather than `sound-waves` as Good Vibrations did. OK?
11. **Cinder Peak's shared numbers (B9):** add the Park Chair rope's values to `cinder-peak.md` with U10 as owner, so U11 reuses them?
