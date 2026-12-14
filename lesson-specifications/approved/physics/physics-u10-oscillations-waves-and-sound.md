---
slug: physics-u10-oscillations-waves-and-sound
sport: mtb
stage: spec
status: approved
approved_by: owner
approved_on: 2026-12-14
approval_note: 'Gate B in chat: "approve Good Vibrations spec with all defaults". Approved as written, with the lab renamed Good Vibrations (lab id good-vibrations) at the owner''s request; the six open questions keep their drafted defaults (Halden Test Works, Noor Castell, Teo, Test Sheet and Ride Tester; the new model values; the optional "Hear it" tone; lesson-kit/waves.js with no quantity.js change; a 12-item final passing at 10, covering 12 skills; the Unit 10 card).'
previous: curriculum/mtb-research/physics-u10-oscillations-waves-and-sound.md
addendum_1: 'Review fixes approved in chat 2026-12-14: "approve all fixes, delete the orphaned lab pages" (reports/physics-u10-oscillations-waves-and-sound-review.md). The changed text is marked *(Addendum 1)* and listed at the end.'
---

# Lesson specification: Good Vibrations

**Mathlete MTB · Physics · Unit 10: Oscillations, Waves, and Sound**

> Built from the approved research brief (`previous` above). Gate A was given on 2026-12-14: "approve suspension and sound test day, all defaults". The brief's Concept 1 was approved: a suspension and sound test day, with a new fictional test team (not Ardoise Racing), the brief's model numbers and no trail-bell hook.
>
> **Rules:**
> - Follow `curriculum/mathlete-philosophy.md`, `curriculum/teaching-framework.md`, the physics rules in `product-specs/physicsCourseBlueprint.md` §3, and the MTB limits in `curriculum/mtb-research/README.md`: no riding, bike setup (pressures, sag, clicks), trail-building or training advice.
> - Every answer is computed and checked (§A10).
> - Real-world claims come only from the brief's verified facts, cited by ID (F1–F22).
>
> **Part A is the educational content and Part B is the software requirements.** Educators review Part A; the implementer builds both.
>
> **Authoring decisions** (the owner can overrule any at Gate B):
> - **A test day, not a race.** *Halden Test Works* (fictional) runs a test day: bench and trail tests on one bike before it's signed off. The student is the test technician. **Noor Castell** (fictional; they/them), the test engineer, asks the questions, and **Teo** (fictional; he/him) is the test rider. The student fills in the bike's **Test Sheet**. The central question: *why does the bike bounce the way it does, why do some bumps feel worse than others, and what does the bike's sound tell you?*
> - **One bike, one model, four lessons.** The fork's front end is a spring and a mass (40 kg on 10,000 N/m, 160 mm of travel). The same bike's wheel gives the spokes (Lesson 3) and the freehub (Lesson 4). The lessons follow the course map's order: Springs and SHM → Damping and Resonance → Waves → Sound.
> - **The unit has 18 skills.** All 18 appear in A2.
> - **The physics is OpenStax's** (F1–F12), cited and never copied. OpenStax works the spring-and-mass model on a car's suspension (F3, F6), which is where the bike's numbers come in. The real bike data is one study's accelerometers (F13, F14), used as context, and two practices: sag as a share of travel (F15) and spoke tension by ear (F16, F17). No maker is named in the lab (F18, F19).
> - **Sag is physics, not a setting.** Students find the model fork's 24.5% by F15's method and are told plainly it isn't a target. F15's target ranges are setup advice and aren't used (brief §5).
> - **Number answers are accepted within ±1% (at least ±0.01)**, in any unit of the right kind. Small lengths are asked in mm, and the spoke wave's period in ms, so the ±0.01 floor never swallows an answer. Decibels, percentages, node counts and the intensity ratio are plain numbers with their unit named.
> - **No kit quantity kinds change:** force, stiffness, length, time, frequency, velocity, acceleration, energy and angle already exist. One new pure kit module, `lesson-kit/waves.js` (B2).
> - **Numbers this spec adds** (all labelled model values): a 30 mm bounce, a damper that lets each bounce keep 40% of its energy, a 60 kg heavier front, a 15,000 N/m stiffer spring, a spoke of 1,000 N and 0.0250 kg/m, one hub's sound at 1.0 × 10⁻⁶ W/m² at the listener, the passing speed of 10 m/s, and every final-round number.
> - **The final has 12 items, three per lesson. Pass: 10 of 12** on the first try (83%, the nearest whole number to 80%). It covers 12 of the 18 skills.
> - **Carried over from earlier reviews:** guided items use different numbers from the worked examples; no final round repeats a worked example; no bench prints a number a question asks for; no hint prints its own answer; no lesson route is a shell route; choice items give feedback on every wrong option.
> - **Optional sound on the benches.** The spoke and freehub benches have a "Hear it" button that plays a short, quiet tone at the model's frequency. It's off until pressed, never autoplays, and every item can be done without it (B3).

---

# PART A: EDUCATIONAL CONTENT

## A1. Metadata

| Field | Value |
|---|---|
| Sport | Mathlete MTB (`mtb`) |
| Course | Physics (`phys1`) |
| Unit | 10: Oscillations, Waves, and Sound |
| Lessons | 1. Bounce (`phys1.oscillations`) · 2. Bump Run (`phys1.damping-and-resonance`) · 3. Spoke Song (`phys1.waves`) · 4. Freehub (`phys1.sound`) |
| Module name | **Good Vibrations.** Lab id `good-vibrations`. The owner chose the name on 2026-12-14, replacing the draft's "Shakedown". It shares its words with a well-known song title; it uses no lyrics, artwork or band name, and the lab is about vibrations. Checked 2026-12-14: no lab, lesson or file in `content/`, `learning-lab/`, `scripts/`, `docs/` or `curriculum/lesson-library/` uses "good-vibrations", "Good Vibrations", "Halden", "Noor Castell", "Test Sheet", "Ride Tester", "Bump Run" or "Spoke Song". ("Jules Arden" and "Test Technician" are already used elsewhere, so they were avoided.) |
| Student role | Test technician for **Halden Test Works** (fictional). **Noor Castell** (fictional; they/them), the test engineer, asks the questions. **Teo** (fictional; he/him) is the test rider. |
| The data | OpenStax's laws of springs, oscillations, waves and sound (F1–F12); one peer-reviewed MTB vibration study (F13, F14); a magazine's sag method (F15); spoke pitch (F16, F17); freehub engagement (F18, F19) |
| Artifact | **Test Sheet:** a one-page test record from the student's saved answers (A9) |
| Estimated time | About 35 minutes per lesson, 20 minutes for the final and 10 for the Test Sheet: about 3 hours |
| Levels | Foundation · Application · Challenge (stored as beginner, intermediate, advanced) |

## A2. Standards and learning objectives

**What was confirmed, and where** (all read 2026-12-14):
- **AP Physics 1** course page (https://apcentral.collegeboard.org/courses/ap-physics-1/course) lists "Unit 7: Oscillations", 5%–8% of the multiple-choice section. The page gives no topic numbers, so it's cited by unit.
- **AP Physics 2** course page (https://apcentral.collegeboard.org/courses/ap-physics-2/course) lists "Unit 14: Waves, Sound, and Physical Optics", 12%–15%. Cited by unit.
- **NGSS HS-PS4-1** (https://www.nextgenscience.org/pe/hs-ps4-1-waves-and-their-applications-technologies-information-transfer): "Use mathematical representations to support a claim regarding relationships among the frequency, wavelength, and speed of waves traveling in various media." Its clarification names sound waves in air; its assessment boundary: "Assessment is limited to algebraic relationships and describing those relationships qualitatively."
- **Common Core HSN.Q.A.1**, quoted on the NGSS HS-PS3-1 page as read for Unit 7 (2026-12-12); marked "quoted via NGSS".

| Lesson | Skill id | Objective (student-facing) | Standard |
|---|---|---|---|
| 1 | `phys1.oscillations.restoring-force` | I can use Hooke's law to find a spring's restoring force and say which way it points. | AP Physics 1 Unit 7 |
| 1 | `phys1.oscillations.spring-rate` | I can find a spring rate from a force and a compression, and a sag from a mass and a spring rate. | AP Physics 1 Unit 7; HSN.Q.A.1 (quoted via NGSS) |
| 1 | `phys1.oscillations.period-frequency` | I can calculate the period and frequency of a spring and mass, and explain why they don't depend on the size of the bounce. | AP Physics 1 Unit 7 |
| 1 | `phys1.oscillations.shm-graphs` | I can read position, velocity and acceleration graphs of a bounce, and find a position at a given time. | AP Physics 1 Unit 7 |
| 1 | `phys1.oscillations.energy-in-shm` | I can track spring and kinetic energy through a bounce, and find the top speed from the energy. | AP Physics 1 Unit 7 |
| 2 | `phys1.damping-and-resonance.damping` | I can describe how damping takes energy out of each bounce, and find what's left after a few cycles. | AP Physics 1 Unit 7 |
| 2 | `phys1.damping-and-resonance.damping-types` | I can tell underdamped, critically damped and overdamped motion apart from their graphs. | AP Physics 1 Unit 7 |
| 2 | `phys1.damping-and-resonance.driving-frequency` | I can find the frequency at which evenly spaced bumps push the bike, from its speed and the spacing. | AP Physics 1 Unit 7; [HS-PS4-1](https://www.nextgenscience.org/pe/hs-ps4-1-waves-and-their-applications-technologies-information-transfer) |
| 2 | `phys1.damping-and-resonance.resonance` | I can explain resonance and predict the speed at which the bumps match the fork's natural frequency. | AP Physics 1 Unit 7 |
| 3 | `phys1.waves.wave-properties` | I can identify a wave's wavelength, frequency, amplitude and period. | AP Physics 2 Unit 14 |
| 3 | `phys1.waves.wave-speed` | I can use v = fλ and T = 1/f, and find a wave's speed on a spoke from its tension. | AP Physics 2 Unit 14; HS-PS4-1 |
| 3 | `phys1.waves.wave-types` | I can tell transverse and longitudinal waves apart. | AP Physics 2 Unit 14 |
| 3 | `phys1.waves.interference` | I can predict the result when two waves meet in step or out of step. | AP Physics 2 Unit 14 |
| 3 | `phys1.waves.standing-waves` | I can describe a spoke's standing waves, their nodes and antinodes, and find their frequencies. | AP Physics 2 Unit 14; HS-PS4-1 |
| 4 | `phys1.sound.sound-waves` | I can describe sound as a longitudinal pressure wave and find its wavelength in air. | AP Physics 2 Unit 14; HS-PS4-1 |
| 4 | `phys1.sound.pitch-frequency` | I can find a freehub's click frequency from its engagement points and the wheel's speed. | AP Physics 2 Unit 14 |
| 4 | `phys1.sound.decibels` | I can use the decibel scale to compare sound intensities. | AP Physics 2 Unit 14 |
| 4 | `phys1.sound.doppler` | I can explain and calculate the Doppler shift of a passing rider's freehub. | AP Physics 2 Unit 14 |

All 18 skills of the unit appear.

## A3. Prerequisite knowledge

| Needed | Taught in | How Good Vibrations helps a student who lacks it |
|---|---|---|
| Weight, W = mg | Physics Unit 3 (Newton's Laws) | Lesson 1 works mg for the 40 kg front before the sag. |
| Kinetic energy, ½mv², and spring energy as stored energy | Physics Unit 4 (Speed Without Pedals) | Lesson 1 recaps ½mv² beside ½kx² on the bounce bench. |
| Revolutions per second, a wheel's circumference | Physics Units 6 and 7 (Speed by Design, Assist Mode) | Lesson 4 works "distance ÷ circumference = turns" once, with a drawing. |
| Square roots and π on a calculator | Algebra 1; Geometry Unit 7 (Wheel Bench) | Lesson 1 works 2π√(m/k) one step at a time. |
| Cosine of an angle in radians | Physics Unit 6 (Speed by Design, rad/s) | Lesson 1 says to set the calculator to radians, and a trap catches degrees. |
| Logarithms, log₁₀ | Algebra 2 (Suspension & Systems Lab) | Lesson 4 explains "log₁₀ counts the powers of ten" before the decibel formula. |
| Percentages | Algebra 1 | Lesson 1 writes "share × 100" beside the sag. |

## A4. Real-world sport context

**The scenario.** Halden Test Works (fictional) has one bike on the bench for a test day. Noor Castell (fictional; they/them), the test engineer, hands the student a blank Test Sheet: *"Before Teo rides this, I want to know how it moves. How much the fork sinks, how fast it bounces, which bumps set it off, and what the wheel sounds like. Everything from the numbers on the bench."*

**What's real (from the brief):**
- **The physics** (OpenStax *College Physics 2e*, cited, not copied):
  - Hooke's law F = −kx, with k in N/m; "the larger the force constant, the greater the restoring force, and the stiffer the system"; the minus sign means the force opposes the displacement (F1).
  - f = 1/T; 1 Hz is one cycle per second (F2).
  - A spring and mass: T = 2π√(m/k) and f = (1/2π)√(k/m), independent of amplitude; x(t) = X cos(2πt/T), with velocity and acceleration graphs. OpenStax's own example is a car's suspension: 900 kg on k = 6.53 × 10⁴ N/m, f ≈ 1.36 Hz (F3).
  - ½mv² + ½kx² stays constant, = ½kX²; v_max = X√(k/m) (F4).
  - Underdamped, critically damped ("returning as quickly as possible to its equilibrium position") and overdamped motion, with car shock absorbers as the example (F5).
  - Natural frequency, driving frequency and resonance; "the less the damping, the narrower the resonance"; for small oscillations "such as in a car's suspension system… you want heavy damping"; "Speed bumps and gravel roads prove that even a car's suspension system is not immune to resonance." (F6)
  - v = fλ "holds for all types of waves"; transverse and longitudinal waves; amplitude doesn't change a wave's speed (F7).
  - Constructive and destructive interference; standing waves with nodes and antinodes; on a string fixed at both ends λ₁ = 2L, f₁ = v/2L, f₂ = 2f₁, f₃ = 3f₁; "The greater the tension, the greater v_w is and the higher the frequencies." (F8)
  - Sound is a disturbance of matter, with compressions and rarefactions moving out "as longitudinal pressure waves" (F9).
  - Sound travels at 343 m/s at 20.0 °C (331 m/s at 0 °C); people hear about 20–20,000 Hz; "Perception of frequency is called pitch." (F10)
  - β = 10 log₁₀(I/I₀) with I₀ = 10⁻¹² W/m²; doubling the intensity adds 3.0 dB and ×10 adds 10.0 dB; normal conversation is about 60 dB and busy traffic 70 dB (F11).
  - A moving source: f_obs = f_s · v_w/(v_w ∓ v_s), minus when it approaches. OpenStax's worked example: a 150 Hz horn at 35.0 m/s is heard at 167 Hz approaching and 136 Hz going away (F12).
- **The MTB study** (F13, F14): researchers put triaxial accelerometers on a mountain bike and its rider, sampling at 128 Hz, on a cross-country lap. Vibration differed by where it was measured. The 29-inch bike lapped faster than the 26-inch, despite more vibration, with no difference in power or heart rate. Named as the source of the data, never as an affiliation, and never as advice on wheel choice.
- **Sag** (F15): "Sag is how far your mountain bike sinks into its travel under your weight, while static." For a fork, the sag divided by the travel, × 100. The lab uses the method only. Its targets are setup advice and don't appear.
- **Spoke pitch** (F16, F17): "The resulting musical pitch is higher if a spoke is tighter"; the fundamental is F₁ = [1/(2L)]√(T/m); "the fundamental frequency of a spoke increases only as the square root of tension". The same page warns against truing a wheel by matching pitch, and the lab repeats that.
- **Freehubs** (F18, F19): the engagement angle is 360° divided by the number of engagement points ("36 POINTS OF ENGAGEMENT = 10º"); one maker's hubs come "with between 18 and 54 points of engagement"; pawls give "the characteristic clicking sound". No maker is named.

**Modeling assumptions (from the brief, with the spec's values):**
- **A1:** the fork's spring is linear, F = kx, with the model k = 10,000 N/m along its travel. Real air springs aren't linear, and the lesson says so.
- **A2:** the front end is one spring and one mass: 40 kg (model) moving only up and down, as OpenStax models a whole car on one spring (F3). Two wheels, tire stiffness and the rider's arms are left out.
- **A3:** damping is shown by type. Where a lesson needs a number, the model damper lets each bounce keep 40% of its energy per cycle (spec model value). No damping coefficient is calculated.
- **A4:** evenly spaced bumps d apart, ridden at a steady v, push the front wheel at f = v/d. The 1.0 m spacing is a model value: no source gives real bump spacings.
- **A5:** a spoke is a string fixed at both ends: 0.29 m long, at 1,000 N, with 0.0250 kg per metre (model values), so its wave speed is 200 m/s.
- **A6:** coasting, the freehub clicks once per engagement point per wheel turn: f = points × turns per second. The wheel's circumference is 2.30 m (model).
- **A7:** sound travels at 343 m/s (20 °C air, F10), in still air, and the rider passes in a straight line.
- **A8:** sounds from separate sources add by intensity: two equal hubs give double the intensity.
- **Also:** g = 9.8 m/s² (the kit's value); one hub's sound reaches the listener at 1.0 × 10⁻⁶ W/m² (model), which is 60 dB.

**Careers** (brief §8, O*NET):
- **Mechanical engineering technologists and technicians:** "Test machines, components, materials, or products to determine characteristics such as performance"; "Analyze test results in relation to design or rated specifications and test objectives" (F20). This is the student's role.
- **Mechanical engineers:** "Conduct research that tests or analyzes the feasibility, design, operation, or performance of equipment" (F21).
- **Bicycle repairers:** "Repair and service bicycles" (F22).
- Named once, on the completion screen and on the Test Sheet.

**Fictional elements:** Halden Test Works, Noor Castell, Teo, the test bike, the Test Sheet, the technician role, every spring rate, mass, travel, bounce, damper share, bump spacing, speed, spoke figure, circumference and sound intensity, and every final-round number. The label students see: "The team and its people are fictional. Spring rates, masses, bump spacings and hub figures are model values for physics, not measurements of any product or recommended settings." (brief §7)

**Disclaimers** (the brief's §10, word for word; B6):
1. "Spring rates, sag, masses and hub figures here are model numbers for physics. They aren't recommended settings, and the lab gives no suspension or wheel setup advice."
2. "Never adjust a real fork, shock or wheel from this lab; that work belongs to a trained mechanic following the maker's instructions."
3. "Riding speeds over bumps are model values for the physics, not riding advice."
4. "Sound levels are given for context. This isn't hearing-health advice."
5. "The team and its people are fictional."

## A5. The central model

**The front end** (A1, A2): 40 kg on a 10,000 N/m spring with 160 mm of travel; g = 9.8 m/s².

**The bumps** (A4): 1.0 m apart. **The damper** (A3): each bounce keeps 40% of its energy per cycle.

**The wheel** (A5, A6): spokes 0.29 m long at 1,000 N, 0.0250 kg/m; a 2.30 m circumference; freehubs of 36 and 54 engagement points (F18, F19).

**The air** (A7, A8): sound at 343 m/s; one hub at 1.0 × 10⁻⁶ W/m² at the listener.

**The formulas:**

| Quantity | Formula |
|---|---|
| Restoring force (F1) | F = −kx (size kx, pointing back toward the rest position) |
| Spring rate | k = F ÷ x |
| Sag (F15) | compression x₀ = mg ÷ k; sag % = x₀ ÷ travel × 100 |
| Period and frequency (F2, F3) | T = 2π√(m/k); f = 1/T = (1/2π)√(k/m) |
| Position in a bounce (F3) | x(t) = X cos(2πt/T), calculator in radians |
| Largest acceleration | a_max = kX ÷ m |
| Energy (F4) | E = ½kX²; v_max = X√(k/m); KE at x = ½k(X² − x²) |
| Damping (A3, model) | energy after n cycles = E × 0.40ⁿ; amplitude after n cycles = X × √(0.40ⁿ) |
| Driving frequency (A4) | f_drive = v ÷ d; time between bumps = d ÷ v |
| Resonance speed | v = f_natural × d |
| Waves (F7) | v = fλ; T = 1/f |
| Wave speed on a spoke (F17) | v = √(T_tension ÷ μ) |
| Standing waves (F8) | λₙ = 2L ÷ n; fₙ = n × v ÷ 2L; n + 1 nodes, counting both ends |
| Interference (F8) | in step: amplitudes add; out of step: they subtract |
| Engagement angle (F18) | 360° ÷ points |
| Click frequency (A6) | f = points × (v ÷ circumference) |
| Decibels (F11) | β = 10 log₁₀(I ÷ I₀), I₀ = 10⁻¹² W/m² |
| Doppler, moving source (F12) | f = f_s × v_sound ÷ (v_sound − v_s) approaching; ÷ (v_sound + v_s) going away |

**The Test Sheet's numbers** (A10 recomputes each):

| Check | Result |
|---|---|
| Sag | 40 × 9.8 ÷ 10,000 = **39.2 mm**, **24.5%** of 160 mm (a model number, not a target) |
| A 30 mm bounce | restoring force **300 N**; stored energy **4.5 J**; top speed **0.474 m/s**; largest acceleration **7.50 m/s²** |
| The fork's rhythm | T = **0.397 s**; f = **2.52 Hz**; with a 60 kg front, T = **0.487 s** |
| Damping | after two cycles **0.720 J** left, and the bounce **12.0 mm** |
| The bumps | at 4.0 m/s over 1.0 m: **4.00 Hz**; resonance at **2.52 m/s** (about 9 km/h); with a 15,000 N/m spring, **3.08 m/s** |
| A spoke | wave speed **200 m/s**; λ₁ **0.580 m**; f₁ **345 Hz**, f₃ **1,034 Hz**; four times the tension: **690 Hz** (an octave) |
| The freehub at 5.0 m/s | **2.17** turns per second; 54 points: **117 Hz**; 36 points: **78.3 Hz**; 54 points at 10 m/s: **235 Hz** |
| Sound | λ of the 117 Hz buzz **2.92 m**; one hub **60 dB**, two **63.0 dB**, ten **70.0 dB** |
| A passing rider at 10 m/s (235 Hz) | approaching **242 Hz**; going away **228 Hz** |

**What's physically meaningful:** the restoring force always points back toward the rest position; T and f don't depend on the amplitude; a heavier mass bounces more slowly and a stiffer spring faster, each by a square root; energy swaps between spring and motion and, with damping, leaves; resonance is the speed where the bumps' frequency meets the fork's; a tighter spoke sings higher, by the square root of its tension; a freehub's pitch rises with speed and with more engagement points; a sound comes in higher as it approaches and lower as it leaves.

**What the model leaves out** (said beside the benches): air springs' rising rate, the fork's friction, the tire's own spring, the rear suspension, the rider's arms and legs (which damp a lot), uneven bumps, the spoke's own stiffness and the rim's flex, pawl phasing in real hubs, wind, and how loudness falls with distance.

## A6. Lessons: progressive teaching sequence

Every lesson ends with a written reflection, saved for the tutor and printed on the Test Sheet.

### Lesson 1: Bounce (`phys1.oscillations`)

1. **Hook:** "Noor pushes down on the bike's bars and lets go. The front end rises, overshoots, dips and settles. 'Every fork has its own rhythm. Before Teo rides, I want to know how far it sinks, and how fast it bounces.'"
2. **Objectives:** `restoring-force`, `spring-rate`, `period-frequency`, `shm-graphs`, `energy-in-shm`.
3. **Concepts and explanations:**
   - **Hooke's law** (F1).
     - *Simple:* squash a spring by x and it pushes back with F = kx. k, the spring rate, is the force per metre of squash, in N/m.
     - *Advanced:* the minus in F = −kx says the force points the other way from the squash. That's what makes it a **restoring** force: it always pulls back toward the rest position.
     - *Common errors:* `mm-not-m`, `divided`, `same-direction`.
   - **Spring rate and sag** (F1, F15).
     - *Simple:* k = F ÷ x. Under the 40 kg front, the fork squashes until kx = mg.
     - *Advanced:* sag is that squash as a share of the travel (F15's method). The model fork's 24.5% is a physics answer, not a target or a setting.
     - *Common errors:* `multiplied`, `forgot-g`, `inverted-ratio`, `ratio-upside-down`, `forgot-100`.
   - **Period and frequency** (F2, F3).
     - *Simple:* T = 2π√(m/k) is the time for one bounce, and f = 1/T bounces per second.
     - *Advanced:* the amplitude isn't in the formula, so a big bounce and a small one take the same time. Mass and stiffness change it only through a square root: 1.5 times the mass is about 1.22 times the period.
     - *Common errors:* `forgot-2pi`, `forgot-root`, `inverted-ratio`, `omega-for-f`, `linear-mass`.
   - **The graphs** (F3).
     - *Simple:* position follows a cosine wave, x = X cos(2πt/T). Speed is greatest passing through the middle; acceleration is greatest at the ends, pointing back toward the middle.
     - *Advanced:* a_max = kX ÷ m, from F = ma at the end of the bounce. The cosine needs the calculator in radians.
     - *Common errors:* `degrees-mode`, `force-for-a`.
   - **Energy** (F4).
     - *Simple:* at the ends, all the energy is in the spring (½kX²); in the middle, it's all motion (½mv²).
     - *Advanced:* setting ½kX² = ½mv_max² gives v_max = X√(k/m). Halfway out, the spring holds only a quarter of the energy, because x is squared.
     - *Common errors:* `forgot-half`, `forgot-square`, `a-for-v`, `pe-for-ke`, `linear-energy`.
4. **Predict first:** "Noor pushes the bars down twice as far before letting go. Each bounce now takes… twice as long / the same time / half as long." Revealed on the bounce bench.
5. **Worked examples: different numbers.**
   - **Force:** a 12,000 N/m spring squashed 20 mm (0.020 m): 12,000 × 0.020 = **240 N**.
   - **Period:** 30 kg on 12,000 N/m: T = 2π√(30 ÷ 12,000) = 2π × 0.0500 = **0.314 s**; f = **3.18 Hz**.
   - **Energy:** the same spring squashed 0.020 m stores ½ × 12,000 × 0.020² = **2.4 J**.
6. **Interactive activity: the bounce bench.**
   - The front of the test bike on a stand, drawn as a fork with a coil and a mass. Controls: spring rate (6,000–16,000 N/m), front mass (30–60 kg, "model value"), and how far to push down (10–40 mm). "Let go" (button or Space).
   - The fork bounces with no damping (Lesson 2 adds it). Three stacked traces draw as it moves: position, velocity, acceleration, with gridlines but no values. An energy strip (spring and motion) changes shares as it moves.
   - A "sag" view: the bike at rest, with a ruler beside the travel, ticks every 20 mm and no value printed.
   - **Discovery:** a deeper push makes taller traces with the same spacing; more mass spreads them out; a stiffer spring squeezes them together.
7. **Guided practice:** `bn-restore`, `bn-force`, `bn-sign`, `bn-k`, `bn-sag-mm`, `bn-sag-pct`, `bn-period`, `bn-freq`, `bn-amp`, `bn-heavier`, `bn-x-t`, `bn-graph-v`, `bn-graph-a`, `bn-amax`, `bn-energy`, `bn-vmax`, `bn-ke-mid`, `bn-write` (A7).
8. **Knowledge check:** `kc-bn-1`, `kc-bn-2`, `kc-bn-3`, `kc-bn-4`.
9. **Independent practice:** **"Rhythm table"** (`p-bn-period`): mass 30–60 kg (steps of 5) × spring 6,000–16,000 N/m (steps of 2,000): the period. 42 items.
10. **Completion:** badge **Spring Reader**.

### Lesson 2: Bump Run (`phys1.damping-and-resonance`)

1. **Hook:** "Noor shows a study: researchers strapped accelerometers to a mountain bike and its rider and recorded 128 times a second around a cross-country lap. The shaking was different at every spot they measured (F13). 'So bumps shake a bike. But Teo says one stretch of evenly spaced bumps feels awful at one speed and fine at another. Why?'"
2. **Objectives:** `damping`, `damping-types`, `driving-frequency`, `resonance`.
3. **Concepts and explanations:**
   - **Damping** (F5).
     - *Simple:* without damping, the fork would bounce forever. A damper takes energy out of each bounce, so it dies away.
     - *Advanced:* in the model, each bounce keeps 40% of its energy (A3). Energy goes as X², so the amplitude falls by √0.40 each cycle: energy and amplitude don't shrink by the same factor.
     - *Common errors:* `damping-is-spring`, `one-step`, `subtracted-percent`, `energy-for-amplitude`.
   - **Three kinds of damping** (F5).
     - *Simple:* underdamped overshoots and wobbles down; critically damped comes back as fast as possible without overshooting; overdamped creeps back slowly.
     - *Advanced:* OpenStax says a critically damped system returns "as quickly as possible to its equilibrium position" (F5). No real fork is any one of these exactly, and the lab picks no setting.
     - *Common errors:* `type-mixup`.
   - **Driving frequency** (A4).
     - *Simple:* bumps d metres apart at v metres per second arrive v ÷ d times a second.
     - *Advanced:* the time between bumps is d ÷ v, the driving period. Convert cm to m first.
     - *Common errors:* `inverted-ratio`, `cm-not-m`, `multiplied`.
   - **Resonance** (F6).
     - *Simple:* when the bumps arrive at the fork's own frequency, each one pushes at just the right moment and the bounce builds up.
     - *Advanced:* resonance happens at v = f_natural × d. A stiffer spring raises f_natural (by a square root), so resonance moves to a higher speed. "The less the damping, the narrower the resonance" (F6): more damping makes the peak lower and wider.
     - *Common errors:* `omega-for-f`, `linear-stiffness`, `damping-removes-resonance`.
4. **Predict first:** "The same bumps, 1.0 m apart. Which speed shakes the fork hardest: 1.0, 2.5, 5.0 or 10 m/s?" Revealed on the bump bench.
5. **Worked examples: different numbers.**
   - **Driving frequency:** bumps 2.0 m apart at 6.0 m/s: 6.0 ÷ 2.0 = **3.0 Hz**.
   - **Resonance speed:** a fork at 2.0 Hz over bumps 1.5 m apart: 2.0 × 1.5 = **3.0 m/s**.
   - **Damping:** 6.0 J, keeping 50% a cycle (a different model damper), after two cycles: 6.0 × 0.50² = **1.5 J**.
6. **Interactive activity: the bump bench.**
   - A side view of the front wheel rolling over a row of bumps. Controls: speed (1–8 m/s), bump spacing (0.5–2.0 m), and damping (none / light / critical / heavy, "model").
   - A live trace of the fork's bounce, and a **resonance curve** beside it: bounce size against speed for the chosen damping, with a moving dot at the current speed. Gridlines, no values. The curve's shape is the standard model for a driven oscillator, labelled "model shape".
   - A second view shows the three damping types side by side after one push: three unlabelled traces the student matches to names.
   - **Discovery:** the peak sits where the bumps' rhythm matches the fork's; stiffening the spring slides it right; more damping flattens it.
7. **Guided practice:** `bm-damp-what`, `bm-no-damp`, `bm-energy-left`, `bm-amp-left`, `bm-type-under`, `bm-type-crit`, `bm-type-over`, `bm-drive`, `bm-drive-cm`, `bm-gap-time`, `bm-res-speed`, `bm-res-which`, `bm-res-spacing`, `bm-res-damp`, `bm-res-stiffer`, `bm-write` (A7).
8. **Knowledge check:** `kc-bm-1`, `kc-bm-2`, `kc-bm-3`, `kc-bm-4`.
9. **Independent practice:** **"Bump table"** (`p-bm-drive`): spacing 0.5–2.0 m (steps of 0.25) × speed 2–8 m/s (steps of 1): the driving frequency. 49 items.
10. **Completion:** badge **Resonance Spotter**.

### Lesson 3: Spoke Song (`phys1.waves`)

1. **Hook:** "Noor plucks a spoke and it rings. 'Mechanics have listened to spokes for a long time. A tighter spoke rings higher (F16). But why does a piece of steel wire make a note at all?'"
2. **Objectives:** `wave-properties`, `wave-speed`, `wave-types`, `interference`, `standing-waves`.
3. **Concepts and explanations:**
   - **Wave words** (F7).
     - *Simple:* wavelength λ is crest to crest; amplitude is the middle to a crest; frequency f is waves per second; the period T = 1/f.
     - *Advanced:* a bigger amplitude carries more energy but doesn't make the wave faster (F7).
     - *Common errors:* `amp-for-lambda`, `same-value`.
   - **Two kinds** (F7, F9).
     - *Simple:* in a transverse wave the material moves across the wave's direction (a plucked spoke); in a longitudinal wave it moves along it (sound in air).
     - *Common errors:* `type-mixup`.
   - **Wave speed** (F7, F17).
     - *Simple:* v = fλ for every kind of wave.
     - *Advanced:* on a spoke, the speed is set by the tension and the mass per metre: v = √(T ÷ μ). Four times the tension doubles the speed.
     - *Common errors:* `divided`, `inverted-ratio`, `forgot-root`.
   - **Standing waves** (F8, F17).
     - *Simple:* a wave runs along the spoke, reflects at both ends, and the two overlap into a pattern that stays put. The ends can't move (nodes); the middle swings most (an antinode).
     - *Advanced:* the longest fit is half a wavelength, λ₁ = 2L, so f₁ = v ÷ 2L. The next fits are f₂ = 2f₁ and f₃ = 3f₁; the n-th has n + 1 nodes counting the ends. Since v = √(T ÷ μ), the note rises only as the square root of the tension (F17).
     - *Common errors:* `half-wave`, `forgot-2`, `wrong-harmonic`, `forgot-end`, `linear-tension`.
   - **Interference** (F8).
     - *Simple:* where two waves meet, their displacements add. In step (crest on crest), the amplitudes add; out of step (crest on trough), they subtract.
     - *Advanced:* two equal waves out of step cancel completely. That's destructive interference.
     - *Common errors:* `added`, `subtracted`.
   - **The mechanic's caution** (F16): pitch says a spoke is tighter, but a wheel isn't trued by matching notes. That's a trained mechanic's job.
4. **Predict first:** "Noor makes the spoke four times as tight. Its note goes… four times as high / twice as high / the same." Revealed on the spoke bench.
5. **Worked examples: different numbers.**
   - **v = fλ:** 440 Hz with λ = 0.50 m: **220 m/s**.
   - **Speed on a string:** 900 N on 0.0100 kg/m: √(90,000) = **300 m/s**.
   - **Standing wave:** 0.25 m long, v = 180 m/s: f₁ = 180 ÷ 0.50 = **360 Hz**.
6. **Interactive activity: the spoke bench.**
   - One spoke drawn between hub and rim. Controls: tension (500–2,000 N, "model"), length (0.24–0.32 m) and harmonic (1st, 2nd, 3rd). The standing wave swings slowly on screen, with nodes marked by dots and antinodes by rings; no frequency is printed.
   - "Hear it" plays a short, quiet tone at the model's f₁ (optional; B3).
   - **Interference strip:** two pulses travel toward each other on a line. The student sets each one's height (1–4 mm, crest or trough) and presses "send"; where they overlap, the sum is drawn. Gridlines every 1 mm, no values.
   - **Discovery:** four times the tension, one octave up; half the length, one octave up; crest on trough subtracts.
7. **Guided practice:** `sw-parts`, `sw-amp`, `sw-period`, `sw-type-spoke`, `sw-type-sound`, `sw-speed`, `sw-string-v`, `sw-lambda1`, `sw-f1`, `sw-f3`, `sw-nodes`, `sw-tight`, `sw-con`, `sw-des`, `sw-cancel`, `sw-write` (A7).
8. **Knowledge check:** `kc-sw-1`, `kc-sw-2`, `kc-sw-3`, `kc-sw-4`.
9. **Independent practice:** **"Spoke table"** (`p-sw-f1`): length 0.24–0.32 m (steps of 0.02) × tension 800–1,400 N (steps of 200) × 0.020 or 0.025 kg/m: the fundamental. 40 items.
10. **Completion:** badge **Wave Reader**.

### Lesson 4: Freehub (`phys1.sound`)

1. **Hook:** "Teo coasts past the test bench and the rear wheel buzzes. 'That's the pawls,' says Noor, 'the characteristic clicking sound (F19). Faster, and the buzz goes up. And when Teo rides past us, it changes again. Let's put numbers on all of it.'"
2. **Objectives:** `sound-waves`, `pitch-frequency`, `decibels`, `doppler`.
3. **Concepts and explanations:**
   - **Sound** (F9, F10).
     - *Simple:* sound is a longitudinal pressure wave: squeezed and stretched air passed along. It needs matter to travel through. In 20 °C air it moves at 343 m/s.
     - *Advanced:* v = fλ again, so a low buzz has a long wavelength. People hear from about 20 to 20,000 Hz; pitch is how we hear frequency (F10).
     - *Common errors:* `type-mixup`, `inverted-ratio`, `multiplied`.
   - **Pitch from clicks** (F18, F19, A6).
     - *Simple:* the engagement angle is 360° ÷ points. Coasting, the hub clicks once per point each wheel turn, so f = points × turns per second.
     - *Advanced:* turns per second = speed ÷ circumference. Double the speed, double the pitch; more points, a higher buzz at the same speed.
     - *Common errors:* `inverted-ratio`, `multiplied`, `forgot-points`, `divided`, `wrong-hub`.
   - **Decibels** (F11).
     - *Simple:* β = 10 log₁₀(I ÷ I₀). Every ×10 in intensity adds 10 dB; doubling adds about 3 dB.
     - *Advanced:* two equal hubs aren't twice as many decibels: they're twice the intensity, +3.0 dB (A8). A 20 dB gap is ×100 in intensity, not ×20.
     - *Common errors:* `forgot-10`, `added-db`, `linear-db`, `ratio-of-db`.
     - *Context only:* OpenStax lists normal conversation at about 60 dB and busy traffic at about 70 dB (F11). Disclaimer 4 sits beside every sound level.
   - **The Doppler effect** (F12).
     - *Simple:* a source coming toward you squeezes its waves together, so you hear a higher pitch; going away, they spread out and the pitch drops.
     - *Advanced:* f = f_s × 343 ÷ (343 − v_s) approaching, ÷ (343 + v_s) going away. Teo, riding with the hub, hears no change: the shift is between a moving source and a listener at rest.
     - *Common errors:* `doppler-reversed`, `same-value`.
4. **Predict first:** "Teo coasts toward you and past. The buzz you hear is… the same all the way / higher as he comes, lower as he goes / lower as he comes, higher as he goes." Revealed on the pass bench.
5. **Worked examples: different numbers.**
   - **Wavelength:** a 686 Hz tone in 343 m/s air: 343 ÷ 686 = **0.500 m**.
   - **Clicks:** 24 points at 4.0 turns per second: **96 Hz**.
   - **Decibels:** I = 1.0 × 10⁻⁸ W/m²: 10 log₁₀(10⁴) = **40 dB**.
   - **Doppler:** OpenStax's own example (F12): a 150 Hz horn at 35.0 m/s, with sound at 340 m/s: **167 Hz** coming, **136 Hz** going.
6. **Interactive activity: the freehub bench and the pass bench.**
   - **Freehub bench:** the rear hub opened up as a diagram: a ring of teeth and the pawls. Controls: engagement points (18, 24, 36, 54), speed (1–12 m/s), circumference (2.20 or 2.30 m, "model"). The wheel turns, and a click mark flashes for each engagement (slowed down on screen). "Hear it" plays a short, quiet buzz at the model's click rate (optional; B3).
   - **Sound meter:** add hubs (1–10) and watch a dB bar rise by 3 dB, then 10 dB; ticks every 10 dB, no number printed.
   - **Pass bench:** a top view of Teo riding past a listener. Wavefronts drawn as circles spread from the hub, bunched ahead and spread behind; a pitch line drops as he passes. Speed control 0–15 m/s; no frequencies printed.
   - **Discovery:** more points or more speed, a higher buzz; doubling the hubs adds a little, not double; the pitch drops as the rider passes.
7. **Guided practice:** `fh-long`, `fh-vacuum`, `fh-lambda`, `fh-angle`, `fh-revs`, `fh-clicks`, `fh-clicks-36`, `fh-pitch`, `fh-faster`, `fh-db`, `fh-db-two`, `fh-db-ten`, `fh-db-ratio`, `fh-dop-app`, `fh-dop-rec`, `fh-dop-why`, `fh-dop-rider`, `fh-write` (A7).
8. **Knowledge check:** `kc-fh-1`, `kc-fh-2`, `kc-fh-3`, `kc-fh-4`.
9. **Independent practice:** **"Buzz table"** (`p-fh-clicks`): 18, 24, 36 or 54 points × speed 2–12 m/s (steps of 2) × circumference 2.20 or 2.30 m: the click frequency. 48 items.
10. **Completion:** badge **Sound Tracker**, then the final.

## A7. Question bank (every question)

- **Number answers with a unit** are accepted within ±1% (at least ±0.01) in any unit of the right kind: N and kN force; N/m, N/mm and kN/m stiffness; m, cm and mm length; s and ms time; Hz, rev/s and rpm frequency; m/s and km/h velocity; m/s² acceleration; J and kJ energy; degrees. The key's unit is the one in the "Answer" column, and the window applies in it: small lengths are keyed in mm and `sw-period` in ms, so the ±0.01 floor stays tiny. The prompt asks for three significant figures where the answer isn't exact.
- **"Number" items** are plain numbers with their unit named in the prompt: the sag percentage, node counts, decibels, and the intensity ratio (`fh-db-ratio`).
- **Missing units** get "Add the unit (for example Hz)." and aren't counted as a try. **A unit of the wrong kind** is wrong, code `wrong-unit` (2.52 s for a frequency).
- **Rounded model values:** where a prompt shows a rounded value (0.3974 s, 2.52 Hz, 344.8 Hz, 2.174 turns per second, 117.4 Hz, 234.8 Hz), the key is computed from the value shown, and A10 checks it's inside the exact key's window.
- Every drawing an item refers to is on screen with it. Choice options are shuffled; the right one is listed first here, and each wrong option has its own feedback (shown after "·" where it differs from the code's).
- Every prompt citing a real number names its source on screen ("OpenStax", "the study", "one maker's hubs").

### Lesson 1: Bounce

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `bn-restore` | restoring-force | Foundation | choice | Noor pushes the fork down and holds it. The spring's force on the front end points… | up, back toward where it rests | 1. Which way did the fork move? 2. Does a spring push with you or against you? 3. Back toward rest. | A restoring force points back toward the rest position (F1). | down, the way it was pushed / sideways / there's no force until it moves → `same-direction` → "A spring pushes back against the squash." |
| `bn-force` | restoring-force | Foundation | quantity | The model spring is 10,000 N/m. Squashed 30 mm, how hard does it push back? | 300 N | 1. F = kx. 2. x in metres: 0.030 m. 3. 10,000 × 0.030. | 300 N. | 300,000 N → `mm-not-m` → "Millimetres to metres first: 30 mm = 0.030 m." · 333,000 N → `divided` → "Force is k × x, not k ÷ x." |
| `bn-sign` | restoring-force | Application | choice | Why is there a minus sign in F = −kx (OpenStax)? | the force points opposite to the squash or stretch | 1. Compare the directions. 2. Squash down… 3. …push up. | The minus says "the other way": it's what makes the force restoring (F1). | the spring loses energy / the force gets smaller over time / k is negative for soft springs → `same-direction` |
| `bn-k` | spring-rate | Foundation | quantity | On the test bench, a 500 N push squashes a sample spring 40.0 mm. Its spring rate? | 12,500 N/m (12.5 N/mm) | 1. k = F ÷ x. 2. 0.0400 m. 3. 500 ÷ 0.0400. | 12,500 N/m. | 20 N/m → `multiplied` → "k is force ÷ squash." · 12.5 N/m → `mm-not-m` → "500 ÷ 40 is in N per mm: write N/mm, or use metres." |
| `bn-sag-mm` | spring-rate | Application | quantity | The front end's 40 kg sits on the 10,000 N/m spring (g = 9.8 m/s²). How far does the fork sink, in mm? | 39.2 mm | 1. At rest, kx = mg. 2. x = mg ÷ k. 3. 40 × 9.8 ÷ 10,000 m. | 0.0392 m = 39.2 mm. | 4.0 mm → `forgot-g` → "Weight is mg: × 9.8." · 25.5 mm → `inverted-ratio` → "x = mg ÷ k." |
| `bn-sag-pct` | spring-rate | Foundation | number | 39.2 mm of the fork's 160 mm of travel. Sag, as a percentage (the method in F15)? | 24.5 | 1. Share = sag ÷ travel. 2. × 100 for a percentage. 3. 39.2 ÷ 160 × 100. | 24.5%. A physics answer, not a target. | 4.08 → `ratio-upside-down` · 0.245 → `forgot-100` → "× 100 for a percentage." |
| `bn-period` | period-frequency | Application | quantity | 40 kg on 10,000 N/m. Period of one bounce, T = 2π√(m/k)? | 0.397 s | 1. m ÷ k first. 2. √0.004 = 0.0632. 3. × 2π. | 0.397 s. | 0.0632 s → `forgot-2pi` → "Don't forget the 2π." · 99.3 s → `inverted-ratio` → "m on top, k below." · 0.0251 s → `forgot-root` |
| `bn-freq` | period-frequency | Foundation | quantity | T = 0.3974 s. The frequency? | 2.52 Hz | 1. f = 1/T. 2. Bounces per second. 3. 1 ÷ 0.3974. | 2.52 Hz. | 15.8 Hz → `omega-for-f` → "That's √(k/m), in radians per second. Divide by 2π, or use 1/T." · 0.397 Hz → `same-value` |
| `bn-amp` | period-frequency | Application | choice | Noor pushes twice as far before letting go. Each bounce now takes… | the same time | 1. What's in T = 2π√(m/k)? 2. Is the push depth in it? 3. No. | The period doesn't depend on amplitude (F3). | twice as long · "A deeper push makes a bigger bounce, not a slower one." / half as long / four times as long → `amp-changes-period` |
| `bn-heavier` | period-frequency | Challenge | quantity | A heavier rider puts 60 kg on the same front. New period? | 0.487 s | 1. Same formula. 2. m = 60. 3. 2π√(60 ÷ 10,000). | 0.487 s: 1.22 times as long, not 1.5. | 0.596 s → `linear-mass` → "Mass is under a square root." · 0.397 s → `same-value` |
| `bn-x-t` | shm-graphs | Challenge | quantity | A 30 mm bounce, T = 0.3974 s, starting at the bottom (x = X at t = 0). Where is it 0.050 s later, x = X cos(2πt/T)? In mm. | 21.1 mm | 1. 2π × 0.050 ÷ 0.3974. 2. That's 0.791 radians. 3. 30 × cos(0.791), in radians. | 21.1 mm. | 30.0 mm → `degrees-mode` → "Set the calculator to radians." |
| `bn-graph-v` | shm-graphs | Foundation | choice | On the position trace, where is the fork moving fastest? | where the trace crosses the middle line | 1. Fastest = steepest. 2. Where is the trace steepest? 3. At the middle. | Speed is greatest passing through the rest position. | at the top and bottom of the trace · "There it stops for an instant to turn round." / halfway up / it's the same everywhere → `graph-mixup` |
| `bn-graph-a` | shm-graphs | Application | choice | At the deepest point of the bounce, the acceleration is… | largest, pointing back up toward the middle | 1. Where is the spring force biggest? 2. F = ma. 3. Which way does it point? | At the ends the force, and so the acceleration, is largest and restoring. | zero, because it stops · "It stops for an instant, but the force is at its biggest." / largest, pointing down / smallest → `graph-mixup` |
| `bn-amax` | shm-graphs | Application | quantity | The 30 mm bounce, 10,000 N/m, 40 kg. The largest acceleration, kX ÷ m? | 7.50 m/s² | 1. The force at the end: kX. 2. a = F ÷ m. 3. 300 ÷ 40. | 7.50 m/s². | 300 → `force-for-a` → "That's the force. Divide by the mass." · 0.133 → `inverted-ratio` |
| `bn-energy` | energy-in-shm | Foundation | quantity | Energy stored in the spring at the 30 mm end of the bounce, ½kX²? | 4.50 J | 1. ½kX². 2. 0.030². 3. 0.5 × 10,000 × 0.0009. | 4.50 J. | 9.00 J → `forgot-half` · 150 J → `forgot-square` → "Square the 0.030." |
| `bn-vmax` | energy-in-shm | Application | quantity | All 4.50 J becomes motion at the middle. The top speed, X√(k/m)? | 0.474 m/s | 1. ½kX² = ½mv². 2. √(k/m) = √250. 3. 0.030 × 15.81. | 0.474 m/s. | 0.225 m/s → `forgot-root` · 7.50 m/s → `a-for-v` → "That's the acceleration." |
| `bn-ke-mid` | energy-in-shm | Challenge | quantity | Halfway out (x = 15 mm), how much of the 4.50 J is motion? | 3.38 J (3.375 J) | 1. Spring energy at x: ½kx². 2. ½ × 10,000 × 0.015² = 1.125 J. 3. The rest is motion. | 4.50 − 1.125 = 3.375 J. | 1.13 J → `pe-for-ke` → "That's what the spring holds. The rest is motion." · 2.25 J → `linear-energy` → "Energy goes with x², not x." |
| `bn-write` | period-frequency | Application | written | Noor asks: "If I push the bars down harder, does the fork bounce faster?" Answer with your numbers. | (written; saved) | 1. What's in T = 2π√(m/k)? 2. What changes with a harder push? 3. What would change T? | A good answer says the period stays 0.397 s, the bounce gets taller, and only m or k change the rhythm. | — |
| `kc-bn-1` | restoring-force | Foundation | quantity | 8,000 N/m squashed 0.025 m. Force? | 200 N | 1. kx. 2. — 3. — | 200 N. | 320,000 N → `divided` |
| `kc-bn-2` | period-frequency | Application | quantity | 50 kg on 15,000 N/m. Period? | 0.363 s | 1. 2π√(m/k). 2. √(50 ÷ 15,000). 3. × 2π. | 0.363 s. | 0.0577 s → `forgot-2pi` |
| `kc-bn-3` | energy-in-shm | Foundation | choice | As the fork passes through the middle of a bounce, its energy is… | all motion (kinetic) | 1. Is the spring squashed there? 2. Is it moving? 3. Fastest. | At the middle the spring holds none, so it's all kinetic (F4). | all in the spring / zero / split half and half → `pe-for-ke` |
| `kc-bn-4` | period-frequency | Foundation | quantity | A bounce takes 0.50 s. Frequency? | 2.00 Hz | 1. f = 1/T. 2. — 3. — | 2.00 Hz. | 0.50 Hz → `same-value` |

### Lesson 2: Bump Run

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `bm-damp-what` | damping | Foundation | choice | What does a damper do to a bounce? | takes energy out of each bounce, so it dies away | 1. Without it? 2. Where does the energy go? 3. Out as heat. | Damping removes energy each cycle (F5). | makes the spring stiffer · "That's the spring's job, k." / changes the bounce's rhythm only / adds energy → `damping-is-spring` |
| `bm-no-damp` | damping | Foundation | choice | In the model with no damping at all, a pushed fork would… | keep bouncing forever | 1. Where could its energy go? 2. Nowhere. 3. So… | With no energy taken out, the bounce never ends. | stop after one bounce / stop at once / slowly sink to the bottom → `damping-is-spring` |
| `bm-energy-left` | damping | Application | quantity | The model damper lets each bounce keep 40% of its energy (A3). Starting with 4.50 J, what's left after two cycles? | 0.720 J | 1. Each cycle: × 0.40. 2. Twice. 3. 4.50 × 0.40². | 0.720 J. | 1.80 J → `one-step` → "That's after one cycle." · 3.70 J → `subtracted-percent` → "Keep 40%: multiply by 0.40." |
| `bm-amp-left` | damping | Challenge | quantity | Energy goes as X². The 30 mm bounce keeps 0.40² of its energy after two cycles. Its amplitude then, in mm? | 12.0 mm | 1. Energy × 0.16. 2. X × √0.16. 3. 30 × 0.40. | 12.0 mm. | 4.80 mm → `energy-for-amplitude` → "Amplitude goes as the square root of energy." · 30 mm → `same-value` |
| `bm-type-under` | damping-types | Foundation | choice | Trace A overshoots the middle again and again, each swing smaller. It's… | underdamped | 1. Does it overshoot? 2. More than once? 3. Light damping. | Underdamped (F5). | critically damped / overdamped / undamped · "An undamped bounce wouldn't shrink." → `type-mixup` |
| `bm-type-crit` | damping-types | Application | choice | Trace B returns to the middle as fast as possible without overshooting (OpenStax's words). It's… | critically damped | 1. No overshoot. 2. Fastest. 3. F5's phrase. | Critically damped (F5). | underdamped / overdamped · "Overdamped also doesn't overshoot, but it's slower." / undamped → `type-mixup` |
| `bm-type-over` | damping-types | Foundation | choice | Trace C creeps back slowly and never overshoots. It's… | overdamped | 1. No overshoot. 2. Slow. 3. Too much damping. | Overdamped (F5). | underdamped / critically damped · "Critical is the fastest return; this is slower." / undamped → `type-mixup` |
| `bm-drive` | driving-frequency | Foundation | quantity | Bumps 1.0 m apart, ridden at 4.0 m/s. How often does the wheel hit one? | 4.00 Hz | 1. Bumps per second. 2. Metres per second ÷ metres per bump. 3. 4.0 ÷ 1.0. | 4.00 Hz. | 0.250 Hz → `inverted-ratio` → "That's seconds per bump. Flip it." |
| `bm-drive-cm` | driving-frequency | Application | quantity | Bumps 80 cm apart at 3.0 m/s. Driving frequency? | 3.75 Hz | 1. cm to m: 0.80 m. 2. v ÷ d. 3. 3.0 ÷ 0.80. | 3.75 Hz. | 0.0375 Hz → `cm-not-m` → "Use 0.80 m." · 2.40 Hz → `multiplied` |
| `bm-gap-time` | driving-frequency | Foundation | quantity | At 4.0 m/s over the 1.0 m bumps, the time from one bump to the next? | 0.250 s | 1. Time = distance ÷ speed. 2. 1.0 ÷ 4.0. 3. — | 0.250 s, the driving period. | 4.00 s → `inverted-ratio` |
| `bm-res-speed` | resonance | Application | quantity | The fork's natural frequency is 2.52 Hz. Over the 1.0 m bumps, at what speed do the bumps match it? | 2.52 m/s | 1. f_drive = v ÷ d. 2. v = f × d: speed is frequency times spacing. 3. v = 2.52 × 1.0. *(Addendum 1)* | 2.52 m/s, about 9 km/h. Over 1.0 m bumps the number stays the same; the unit changes from Hz to m/s. *(Addendum 1)* | 0.397 m/s → `inverted-ratio` · 15.8 m/s → `omega-for-f` → "Use f in hertz, not 2πf." |
| `bm-res-which` | resonance | Foundation | choice | Over the 1.0 m bumps, which speed shakes this fork hardest? | 2.5 m/s | 1. Which speed makes 2.5 bumps a second? 2. The fork's f is 2.52 Hz. 3. Match them. | 2.5 m/s puts the bumps at the fork's own frequency (F6). | 1.0 m/s / 5.0 m/s · "That's 5 bumps a second: too fast for the fork to follow." / 10 m/s → `faster-is-worse` → "Worse isn't always faster: it's the match that matters." |
| `bm-res-spacing` | resonance | Application | quantity | At 5.0 m/s, what bump spacing would hit this fork's 2.52 Hz? | 1.98 m | 1. d = v ÷ f. 2. 5.0 ÷ 2.52. 3. — | 1.98 m. | 12.6 m → `multiplied` |
| `bm-res-damp` | resonance | Application | choice | With more damping, the resonance peak gets… | lower and wider | 1. F6: less damping, narrower. 2. So more damping… 3. …and smaller. | "The less the damping, the narrower the resonance" (F6); heavy damping keeps the bounce small. | taller and narrower / moves to a higher speed · "Damping changes the peak's size, not where it sits (much)." / disappears for every speed → `damping-removes-resonance` |
| `bm-res-stiffer` | resonance | Challenge | quantity | A stiffer 15,000 N/m spring on the same 40 kg front. Over the 1.0 m bumps, the new resonance speed? | 3.08 m/s | 1. New f = (1/2π)√(k/m). 2. √375 = 19.4; ÷ 2π. 3. × 1.0 m. | f = 3.08 Hz, so 3.08 m/s. | 3.77 m/s → `linear-stiffness` → "k is under a square root." · 2.52 m/s → `same-value` |
| `bm-write` | resonance | Application | written | Teo says the 1.0 m bumps feel awful at one speed and fine both slower and faster. Explain it to him with your numbers. | (written; saved) | 1. The bumps' frequency. 2. The fork's. 3. The match: 2.52 m/s. | A good answer names the driving frequency, the natural frequency and resonance near 2.52 m/s, and says it's physics, not riding advice. | — |
| `kc-bm-1` | damping-types | Foundation | choice | Which returns to rest fastest without overshooting? | critically damped | 1. No overshoot. 2. Fastest. 3. — | Critically damped (F5). | underdamped / overdamped / undamped → `type-mixup` |
| `kc-bm-2` | driving-frequency | Foundation | quantity | Bumps 0.60 m apart at 3.0 m/s. Driving frequency? | 5.00 Hz | 1. v ÷ d. 2. — 3. — | 5.00 Hz. | 0.200 Hz → `inverted-ratio` |
| `kc-bm-3` | resonance | Foundation | choice | Resonance happens when… | the driving frequency matches the natural frequency | 1. Two frequencies. 2. Which two? 3. Equal. | Matching frequencies (F6). | the bumps are as big as possible / the speed is as high as possible / there's no spring → `faster-is-worse` |
| `kc-bm-4` | damping | Application | quantity | 2.0 J of bounce, keeping 40% a cycle. After one cycle? | 0.800 J | 1. × 0.40. 2. — 3. — | 0.800 J. | 1.60 J → `subtracted-percent` |

### Lesson 3: Spoke Song

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `sw-parts` | wave-properties | Foundation | choice | On the drawn wave, the distance from one crest to the next is the… | wavelength | 1. Crest to crest. 2. A length. 3. λ. | Wavelength (F7). | amplitude · "Amplitude is middle to crest." / frequency / period → `amp-for-lambda` |
| `sw-amp` | wave-properties | Application | choice | Pluck the spoke harder: a bigger amplitude. Does the wave run along it faster? | no: amplitude doesn't change the speed | 1. What sets the speed on a spoke? 2. Tension and mass per metre. 3. Not amplitude. | Amplitude is independent of wave speed (F7). | yes, twice as fast / yes, a little / it stops → `amp-changes-speed` |
| `sw-period` | wave-properties | Foundation | quantity | A wave at 250 Hz. Its period, in ms? | 4.00 ms | 1. T = 1/f. 2. 1 ÷ 250 s. 3. × 1,000 for ms. | 0.004 s = 4.00 ms. | 250 ms → `same-value` · 0.25 ms → `inverted-ratio` |
| `sw-type-spoke` | wave-types | Foundation | choice | A plucked spoke swings sideways while the wave runs along it. That's a… | transverse wave | 1. Which way does the steel move? 2. Across the wave's path. 3. Transverse. | Transverse (F7). | longitudinal wave / sound wave / standing still → `type-mixup` |
| `sw-type-sound` | wave-types | Foundation | choice | The spoke's note travels through the air to your ear as a… | longitudinal wave | 1. Which way does the air move? 2. Back and forth along the path. 3. Longitudinal. | Sound in air is longitudinal (F9). | transverse wave / standing wave / beam of light → `type-mixup` |
| `sw-speed` | wave-speed | Foundation | quantity | A wave at 250 Hz with a wavelength of 0.60 m. Its speed? | 150 m/s | 1. v = fλ. 2. — 3. 250 × 0.60. | 150 m/s. | 417 m/s → `divided` · 0.0024 m/s → `inverted-ratio` |
| `sw-string-v` | wave-speed | Application | quantity | The model spoke: 1,000 N of tension, 0.0250 kg per metre. Wave speed along it, v = √(T ÷ μ)? | 200 m/s | 1. T ÷ μ first. 2. 40,000. 3. Square root. | 200 m/s. | 40,000 m/s → `forgot-root` · 0.005 m/s → `inverted-ratio` |
| `sw-lambda1` | standing-waves | Foundation | quantity | The spoke is 0.29 m between its ends. The longest standing wave fits half a wavelength. λ₁? | 0.580 m | 1. L = λ ÷ 2. 2. λ = 2L. 3. 2 × 0.29. | 0.580 m. | 0.290 m → `half-wave` → "The spoke holds half a wavelength." |
| `sw-f1` | standing-waves | Application | quantity | v = 200 m/s, λ₁ = 0.58 m. The spoke's fundamental, f₁ = v ÷ 2L? | 345 Hz (344.8) | 1. f = v ÷ λ. 2. λ₁ = 0.58. 3. 200 ÷ 0.58. | 344.8 Hz. | 690 Hz → `forgot-2` → "Divide by 2L, not L." · 0.0029 → `inverted-ratio` |
| `sw-f3` | standing-waves | Application | quantity | f₁ = 344.8 Hz. The third harmonic? | 1,034 Hz (1,030) | 1. fₙ = n × f₁. 2. n = 3. 3. 3 × 344.8. | 1,034 Hz. | 690 Hz → `wrong-harmonic` → "That's the second." · 345 Hz → `same-value` |
| `sw-nodes` | standing-waves | Application | number | How many nodes does the third harmonic have, counting both ends? | 4 | 1. Draw three loops. 2. A node between each pair, and one at each end. 3. Count. | 4 nodes (n + 1). | 3 / 2 → `forgot-end` → "The ends are nodes too." |
| `sw-tight` | standing-waves | Challenge | quantity | Noor makes the spoke four times as tight: 4,000 N. Its new fundamental? | 690 Hz (689.7) | 1. New v = √(4,000 ÷ 0.0250). 2. 400 m/s. 3. ÷ 0.58. | 689.7 Hz: twice the note, an octave (F17). | 1,379 Hz → `linear-tension` → "Frequency rises as the square root of tension." · 345 Hz → `same-value` |
| `sw-con` | interference | Foundation | quantity | Two pulses, 3.0 mm and 2.0 mm, meet crest on crest. Height where they overlap, in mm? | 5.0 mm | 1. In step: add. 2. — 3. 3.0 + 2.0. | 5.0 mm, constructive (F8). | 1.0 mm → `subtracted` |
| `sw-des` | interference | Application | quantity | The same pulses meet crest on trough. Height where they overlap, in mm? | 1.0 mm | 1. Out of step: subtract. 2. — 3. 3.0 − 2.0. | 1.0 mm, destructive (F8). | 5.0 mm → `added` → "Crest on trough: they pull opposite ways." |
| `sw-cancel` | interference | Foundation | choice | Two equal waves meet exactly out of step. Where they overlap… | they cancel to zero | 1. Equal sizes. 2. Opposite directions. 3. Subtract. | Total destructive interference (F8). | they double / one wins / they bounce off → `added` |
| `sw-write` | standing-waves | Application | written | Noor asks: "Why does a tighter spoke ring higher, but not four times higher when it's four times as tight? And why don't mechanics true a wheel by ear alone?" | (written; saved) | 1. v = √(T ÷ μ). 2. f₁ = v ÷ 2L. 3. F16's caution. | A good answer uses the square root, gives 345 and 690 Hz, and says truing is a trained mechanic's job. | — |
| `kc-sw-1` | wave-speed | Foundation | quantity | 400 Hz with λ = 0.30 m. Speed? | 120 m/s | 1. fλ. 2. — 3. — | 120 m/s. | 1,333 m/s → `divided` |
| `kc-sw-2` | wave-types | Foundation | choice | In a longitudinal wave, the material moves… | back and forth along the wave's direction | 1. "Longitudinal": along. 2. — 3. — | Along the direction of travel (F7). | across the direction / in circles / not at all → `type-mixup` |
| `kc-sw-3` | standing-waves | Application | quantity | A string 0.50 m long with waves at 300 m/s. Fundamental? | 300 Hz | 1. v ÷ 2L. 2. 2L = 1.0 m. 3. — | 300 Hz. | 600 Hz → `forgot-2` |
| `kc-sw-4` | interference | Foundation | choice | Crest meets crest. That's… | constructive interference | 1. In step. 2. They add. 3. — | Constructive (F8). | destructive / a node / a standing wave → `subtracted` |

### Lesson 4: Freehub

| ID | Skill | Level | Type | Prompt | Answer | Hints 1 → 3 | Solution | Traps (value → code → feedback) |
|---|---|---|---|---|---|---|---|---|
| `fh-long` | sound-waves | Foundation | choice | The freehub's buzz reaches you as… | a longitudinal pressure wave in the air | 1. What carries it? 2. Squeezes and stretches. 3. Along the path. | Compressions and rarefactions, a longitudinal pressure wave (F9). | a transverse wave in the air / tiny bits of the hub flying out / light → `type-mixup` |
| `fh-vacuum` | sound-waves | Foundation | choice | Could you hear the freehub in a vacuum? | no: sound needs matter to travel through | 1. What does sound disturb? 2. Matter. 3. None there. | Sound is a disturbance of matter (F9). | yes, just quieter / yes, louder / yes, higher → `type-mixup` |
| `fh-lambda` | sound-waves | Application | quantity | A 117.4 Hz buzz in 20 °C air (343 m/s, OpenStax). Its wavelength? | 2.92 m | 1. λ = v ÷ f. 2. — 3. 343 ÷ 117.4. | 2.92 m. | 0.342 m → `inverted-ratio` · 40,300 m → `multiplied` |
| `fh-angle` | pitch-frequency | Foundation | quantity | A hub with 54 engagement points. Its engagement angle, 360° ÷ points (as one maker's page explains, F18)? | 6.67° | 1. A full turn is 360°. 2. Shared among 54. 3. 360 ÷ 54. | 6.67°. | 0.150° → `inverted-ratio` |
| `fh-revs` | pitch-frequency | Application | quantity | Teo coasts at 5.0 m/s. The wheel's circumference is 2.30 m (model). Turns per second? | 2.17 rev/s (Hz) | 1. One turn moves the bike 2.30 m. 2. Metres per second ÷ metres per turn. 3. 5.0 ÷ 2.30. | 2.17 turns per second. | 11.5 → `multiplied` · 0.460 → `inverted-ratio` |
| `fh-clicks` | pitch-frequency | Application | quantity | 54 points, 2.174 turns per second. Clicks per second, the buzz's frequency? | 117 Hz (117.4) | 1. One click per point per turn. 2. × 54. 3. 54 × 2.174. | 117.4 Hz. | 2.17 Hz → `forgot-points` · 24.8 Hz → `divided` |
| `fh-clicks-36` | pitch-frequency | Foundation | quantity | The same speed with a 36-point hub? | 78.3 Hz | 1. Same turns per second. 2. × 36. 3. 36 × 2.174. | 78.3 Hz. | 117 Hz → `wrong-hub` → "That's the 54-point hub." |
| `fh-pitch` | pitch-frequency | Foundation | choice | Same speed: which hub buzzes at the higher pitch? | the 54-point hub | 1. Pitch is frequency (F10). 2. More points, more clicks a turn. 3. — | 54 points: more clicks per second, higher pitch. | the 36-point hub / they're the same / it depends on the colour → `wrong-hub` |
| `fh-faster` | pitch-frequency | Application | quantity | Teo coasts at 10 m/s with the 54-point hub. Click frequency? | 235 Hz (234.8) | 1. Turns: 10 ÷ 2.30. 2. × 54. 3. Or double 117.4. | 234.8 Hz. | 117 Hz → `same-value` |
| `fh-db` | decibels | Application | number | One hub's sound reaches the listener at 1.0 × 10⁻⁶ W/m² (model). Its level, β = 10 log₁₀(I ÷ 10⁻¹²), in dB? | 60 | 1. I ÷ I₀ = 10⁶. 2. log₁₀ = 6. 3. × 10. | 60 dB, about normal conversation (F11). | 6 → `forgot-10` · −60 → `inverted-ratio` |
| `fh-db-two` | decibels | Challenge | number | Two equal hubs together, each 60 dB. The level now, in dB? | 63.0 | 1. Intensities add: ×2. 2. ×2 adds about 3 dB (F11). 3. 10 log₁₀(2 × 10⁶). | 63.0 dB. | 120 → `added-db` → "Decibels don't add. Intensities do." · 60 → `same-value` |
| `fh-db-ten` | decibels | Application | number | Ten equal hubs, each 60 dB. The level, in dB? | 70.0 | 1. Intensity × 10. 2. ×10 adds 10 dB. 3. — | 70.0 dB. | 600 → `added-db` · 60 → `same-value` |
| `fh-db-ratio` | decibels | Challenge | number | One sound is 80 dB, another 60 dB. How many times the intensity is the louder? | 100 | 1. 20 dB gap. 2. Every 10 dB is ×10. 3. ×10 twice. | 100 times. | 20 → `linear-db` · 1.33 → `ratio-of-db` → "Compare intensities, not decibel numbers." |
| `fh-dop-app` | doppler | Application | quantity | Teo's hub buzzes at 234.8 Hz as he rides toward you at 10 m/s; sound at 343 m/s. What do you hear? f × 343 ÷ (343 − 10) | 242 Hz | 1. Approaching: higher. 2. 343 − 10 = 333. 3. 234.8 × 343 ÷ 333. | 241.9 Hz. | 228 Hz → `doppler-reversed` → "Coming toward you: higher, so subtract in the bottom." · 235 Hz → `same-value` |
| `fh-dop-rec` | doppler | Application | quantity | And as he rides away at 10 m/s? | 228 Hz | 1. Going away: lower. 2. 343 + 10. 3. 234.8 × 343 ÷ 353. | 228.1 Hz. | 242 Hz → `doppler-reversed` · 235 Hz → `same-value` |
| `fh-dop-why` | doppler | Foundation | choice | Why is the buzz higher as Teo comes toward you? | each wave starts a little closer, so the waves bunch up ahead of him | 1. He moves between clicks. 2. The next wave starts nearer you. 3. Shorter wavelength, higher f. | The source's motion squeezes the waves ahead (F12). | the hub spins faster / sound is faster toward you / the air gets thinner → `doppler-reversed` |
| `fh-dop-rider` | doppler | Challenge | choice | What does Teo himself hear from his own hub as he rides? | no shift: he moves with the source | 1. Does the distance to the hub change? 2. No. 3. So… | Only relative motion between source and listener shifts the pitch. | higher / lower / higher then lower → `doppler-reversed` |
| `fh-write` | doppler | Application | written | For the Test Sheet: describe the freehub's sound as Teo rides past at 10 m/s, from what it is, to its pitch, to how it changes as he passes. Use your numbers. | (written; saved) | 1. Clicks per second. 2. Longitudinal wave in air. 3. 242 then 228 Hz. | A good answer gives 235 Hz, explains clicks → pitch, and the drop from 242 to 228 Hz. | — |
| `kc-fh-1` | sound-waves | Foundation | choice | Sound in air is a… | longitudinal wave | 1. Squeezes along the path. 2. — 3. — | Longitudinal (F9). | transverse wave / standing wave / ray → `type-mixup` |
| `kc-fh-2` | pitch-frequency | Foundation | quantity | 36 points at 3.0 turns per second. Clicks per second? | 108 Hz | 1. points × turns. 2. — 3. — | 108 Hz. | 3.0 Hz → `forgot-points` |
| `kc-fh-3` | decibels | Application | number | A 65 dB sound, made 100 times as intense. New level? | 85 | 1. ×10 → +10 dB. 2. ×100 → +20 dB. 3. — | 85 dB. | 6,500 → `added-db` · 165 → `linear-db` → "×100 isn't +100 dB." |
| `kc-fh-4` | doppler | Foundation | choice | A rider moving away from you: the pitch you hear is… | lower than the hub's own | 1. Waves spread out behind. 2. Longer λ. 3. Lower f. | Lower (F12). | higher / the same / silent → `doppler-reversed` |

### Independent practice sheets

| Sheet | Lesson | Skill | Space | Count | Answer | Traps |
|---|---|---|---|---|---|---|
| `p-bn-period` | 1 | period-frequency | m 30–60 kg (5) × k 6,000–16,000 N/m (2,000) | 42 | 2π√(m/k) (s) | √(m/k) → `forgot-2pi` · 2π√(k/m) → `inverted-ratio` |
| `p-bm-drive` | 2 | driving-frequency | d 0.5–2.0 m (0.25) × v 2–8 m/s (1) | 49 | v ÷ d (Hz) | d ÷ v → `inverted-ratio` (dropped where d = v) |
| `p-sw-f1` | 3 | standing-waves | L 0.24–0.32 m (0.02) × T 800–1,400 N (200) × μ 0.020, 0.025 kg/m | 40 | √(T/μ) ÷ 2L (Hz) | ÷ L → `forgot-2` · T/μ without the root → `forgot-root` |
| `p-fh-clicks` | 4 | pitch-frequency | 18, 24, 36, 54 points × v 2–12 m/s (2) × C 2.20, 2.30 m | 48 | points × v ÷ C (Hz) | v ÷ C → `forgot-points` · points × v × C → `multiplied` |

### Final certification (12 items; four rounds, A to D, the same items with new numbers)

| ID | Lesson | Skill | Level | Prompt (round numbers in braces) | Answer | Traps |
|---|---|---|---|---|---|---|
| `f-bn-k` | 1 | `spring-rate` | Foundation | A {F} N push squashes a spring {x} m. Spring rate? | {F ÷ x} N/m | F × x → `multiplied` · F ÷ (x in mm) as N/m → `mm-not-m` |
| `f-bn-period` | 1 | `period-frequency` | Application | {m} kg on {k} N/m. Period? | {2π√(m/k)} s | no 2π → `forgot-2pi` · k/m → `inverted-ratio` |
| `f-bn-energy` | 1 | `energy-in-shm` | Application | A {k} N/m spring squashed {X} m. Energy stored? | {½kX²} J | no ½ → `forgot-half` · X not squared → `forgot-square` |
| `f-bm-drive` | 2 | `driving-frequency` | Foundation | Bumps {d} m apart at {v} m/s. Driving frequency? | {v ÷ d} Hz | d ÷ v → `inverted-ratio` · d × v → `multiplied` |
| `f-bm-res` | 2 | `resonance` | Challenge | A front of {m} kg on {k} N/m, bumps {d} m apart. Resonance speed? | {d × (1/2π)√(k/m)} m/s | √(k/m) × d → `omega-for-f` · d ÷ f → `inverted-ratio` |
| `f-bm-damp` | 2 | `damping` | Application | {E} J of bounce, keeping {r} of its energy each cycle. After {n} cycles? | {E × rⁿ} J | one cycle → `one-step` · E × r × n → `multiplied` |
| `f-sw-speed` | 3 | `wave-speed` | Foundation | A wave at {f} Hz with λ = {λ} m. Speed? | {fλ} m/s | f ÷ λ → `divided` · λ ÷ f → `inverted-ratio` |
| `f-sw-f1` | 3 | `standing-waves` | Challenge | A spoke {L} m long at {T} N, {μ} kg/m. Fundamental? | {√(T/μ) ÷ 2L} Hz | ÷ L → `forgot-2` · no root → `forgot-root` |
| `f-sw-interf` | 3 | `interference` | Application | Pulses of {a} mm and {b} mm meet {in step / out of step}. Height where they overlap, in mm? | {a + b or a − b} mm | the other one → `subtracted` / `added` |
| `f-fh-clicks` | 4 | `pitch-frequency` | Application | A {p}-point hub coasting at {v} m/s on a {C} m wheel. Click frequency? | {p × v ÷ C} Hz | v ÷ C → `forgot-points` · p × v × C → `multiplied` |
| `f-fh-db` | 4 | `decibels` | Application | A sound of {I} W/m². Level in dB? (number) | {10 log₁₀(I ÷ 10⁻¹²)} | no × 10 → `forgot-10` · I₀ ÷ I → `inverted-ratio` |
| `f-fh-dop` | 4 | `doppler` | Challenge | A {f} Hz buzz, rider at {v} m/s, {approaching / going away}; sound 343 m/s. Heard frequency? | {f × 343 ÷ (343 ∓ v)} Hz | the other sign → `doppler-reversed` · f → `same-value` |

**The rounds** (A10 computes every answer):

| ID | A | B | C | D |
|---|---|---|---|---|
| `f-bn-k` | 450 N, 0.030 m → 15,000 | 720, 0.060 → 12,000 | 400, 0.025 → 16,000 | 990, 0.055 → 18,000 |
| `f-bn-period` | 45 kg, 12,000 → 0.385 s | 25, 8,000 → 0.351 | 60, 12,000 → 0.444 | 50, 18,000 → 0.331 |
| `f-bn-energy` | 12,000, 0.025 → 3.75 J | 8,000, 0.040 → 6.40 | 15,000, 0.022 → 3.63 | 10,000, 0.035 → 6.13 |
| `f-bm-drive` | 1.2 m, 4.2 m/s → 3.50 Hz | 0.75, 4.5 → 6.00 | 1.5, 3.3 → 2.20 | 0.90, 6.3 → 7.00 |
| `f-bm-res` | 40 kg, 12,000, 1.2 m → 3.31 m/s | 50, 10,000, 0.80 → 1.80 | 30, 14,000, 1.1 → 3.78 | 45, 9,000, 1.5 → 3.38 |
| `f-bm-damp` | 8.0 J, 0.5, 3 → 1.00 J | 5.0, 0.3, 2 → 0.450 | 10, 0.7, 2 → 4.90 | 4.8, 0.25, 2 → 0.300 *(Addendum 1)* |
| `f-sw-speed` | 320 Hz, 0.50 m → 160 m/s | 275, 0.60 → 165 | 450, 0.40 → 180 | 360, 0.75 → 270 |
| `f-sw-f1` | 0.28 m, 900 N, 0.0250 → 339 Hz | 0.30, 1,100, 0.0250 → 350 | 0.26, 1,000, 0.0220 → 410 | 0.32, 1,200, 0.0270 → 329 |
| `f-sw-interf` | 4.0 + 2.5, in step → 6.5 mm | 3.5, 1.5, out → 2.0 | 2.2, 1.8, in → 4.0 | 5.0, 3.0, out → 2.0 |
| `f-fh-clicks` | 36, 6.0 m/s, 2.30 m → 93.9 Hz | 54, 4.0, 2.20 → 98.2 | 24, 8.0, 2.30 → 83.5 | 40, 5.5, 2.25 → 97.8 |
| `f-fh-db` | 3.2 × 10⁻⁶ W/m² → 65.1 | 2.5 × 10⁻⁷ → 54.0 | 5.0 × 10⁻⁸ → 47.0 | 4.0 × 10⁻⁵ → 76.0 |
| `f-fh-dop` | 200 Hz, 12 m/s, coming → 207 Hz | 180, 8.0, going → 176 | 250, 15, coming → 261 | 150, 10, going → 146 |

`bn-write`, `bm-write`, `sw-write` and `fh-write` are the unit's written answers, kept for the Test Sheet.

## A8. Misconceptions

| Code | Misconception | Where it shows up | Feedback that fixes it |
|---|---|---|---|
| `same-value` | Repeats a given or earlier number | every lesson, final | "Something changed: work it through." |
| `same-direction` | Thinks a spring's force points the way it was pushed | L1 | "A spring pushes back against the squash." |
| `mm-not-m` / `cm-not-m` | Uses mm or cm where metres are needed | L1, L2, final | "Convert to metres first (or write the unit you used, like N/mm)." |
| `divided` / `multiplied` / `inverted-ratio` / `ratio-upside-down` | Divides or multiplies the wrong way | every lesson, final | "Check the formula: which goes on top?" |
| `forgot-g` / `forgot-100` | Sag slips | L1 | "Weight is mg; a percentage is × 100." |
| `forgot-2pi` / `forgot-root` / `omega-for-f` | Period and frequency slips | L1, L2, final | "T = 2π√(m/k); f = 1/T, in hertz, not √(k/m)." |
| `amp-changes-period` / `linear-mass` / `linear-stiffness` | Thinks amplitude changes the period, or mass and stiffness scale it directly | L1, L2 | "Amplitude isn't in T; m and k are under a square root." |
| `degrees-mode` / `graph-mixup` / `force-for-a` | SHM graph slips | L1 | "Radians; fastest in the middle, biggest acceleration at the ends; a = F ÷ m." |
| `forgot-half` / `forgot-square` / `a-for-v` / `pe-for-ke` / `linear-energy` | Energy slips | L1, final | "E = ½kX²; at x the spring holds ½kx², the rest is motion." |
| `damping-is-spring` / `one-step` / `subtracted-percent` / `energy-for-amplitude` | Damping slips | L2, final | "Damping removes energy; keep r each cycle, rⁿ after n; amplitude goes as √energy." |
| `type-mixup` | Mixes up damping types, or wave types | L2, L3, L4 | "Overshoot: under. Fastest, no overshoot: critical. Slow: over. Across: transverse. Along: longitudinal." |
| `faster-is-worse` / `damping-removes-resonance` | Thinks faster is always rougher, or damping cancels resonance | L2 | "It's the match of frequencies; damping lowers and widens the peak." |
| `amp-for-lambda` / `amp-changes-speed` | Wave-property slips | L3 | "Amplitude is height, not length, and it doesn't change the speed." |
| `half-wave` / `forgot-2` / `wrong-harmonic` / `forgot-end` / `linear-tension` | Standing-wave slips | L3, final | "λ₁ = 2L; fₙ = n × v ÷ 2L; count the ends; f goes as √tension." |
| `added` / `subtracted` | Interference slips | L3, final | "In step: add. Out of step: subtract." |
| `forgot-points` / `wrong-hub` | Click-frequency slips | L4, final | "f = points × turns per second." |
| `forgot-10` / `added-db` / `linear-db` / `ratio-of-db` | Decibel slips | L4, final | "β = 10 log₁₀(I ÷ I₀); intensities add, decibels don't; +10 dB is ×10." |
| `doppler-reversed` | Gets the Doppler direction backwards | L4, final | "Coming: higher (343 − v below). Going: lower (343 + v below)." |
| `wrong-unit` | Types a unit of the wrong kind | every quantity item | "That's a unit of {kind}. This answer is {kind}." |
| `no-unit` | Types no unit (explained, not counted) | every quantity item | "Add the unit (for example Hz)." |

## A9. Assessment and mastery

- **Final certification:** 12 questions, 3 per lesson, as listed in A7.
  - Four rounds, A to D, with new numbers. A student who fails a round gets the next.
  - **Pass: 10 of 12** right on the first try (83%), without the solution shown.
  - No final answer sits inside the window of a same-kind answer from its own lesson, no two same-kind answers in a round share a window, and no round repeats a worked example (A10).
  - The final covers all four topics and 12 of the 18 skills. Not in it: `restoring-force`, `shm-graphs`, `damping-types`, `wave-properties`, `wave-types` and `sound-waves`, which their lessons track (`bn-restore`, `bn-force`, `bn-sign`, `kc-bn-1`; `bn-x-t`, `bn-graph-v`, `bn-graph-a`, `bn-amax`; `bm-type-under`, `bm-type-crit`, `bm-type-over`, `kc-bm-1`; `sw-parts`, `sw-amp`, `sw-period`; `sw-type-spoke`, `sw-type-sound`, `kc-sw-2`; `fh-long`, `fh-vacuum`, `fh-lambda`, `kc-fh-1`).
- **Mastery:**
  - a lesson is complete when every guided, check and practice question in it is answered (badge)
  - the unit is complete when all four badges are earned and the final is passed (**Ride Tester**)
  - like every Mathlete lab, it shows practice, first tries, hints and slips, and makes no mastery claim
- **The artifact: Test Sheet.** One printable Letter page in black, from saved work with no recalculation:
  - **The bike and the question,** with disclaimers 1 and 5
  - **The fork:** the sag in mm and % (`bn-sag-mm`, `bn-sag-pct`), the period and frequency (`bn-period`, `bn-freq`), the heavier front (`bn-heavier`), a 30 mm bounce's energy and top speed (`bn-energy`, `bn-vmax`), with disclaimers 1 and 2
  - **The bumps:** the damper after two cycles (`bm-energy-left`, `bm-amp-left`), the driving frequency (`bm-drive`), the resonance speed and the stiffer spring's (`bm-res-speed`, `bm-res-stiffer`), with disclaimer 3
  - **The wheel:** the spoke's wave speed and notes (`sw-string-v`, `sw-f1`, `sw-tight`), with the truing caution (B6)
  - **The sound:** the buzz at 5 and 10 m/s (`fh-clicks`, `fh-faster`), two and ten hubs (`fh-db-two`, `fh-db-ten`), and the pass (`fh-dop-app`, `fh-dop-rec`), with disclaimer 4
  - **The technician's notes:** the four written answers
  - **Careers:** the three O*NET occupations (A4)
  - **Sources:** F1–F22 as cited

## A10. Answer keys (verified)

Every value in this spec was computed by the script in A10.1, run on 2026-12-14. The script:
- takes g from the kit's `kinematics.js` (`G` = 9.8) and the answer window from `quantity.js` (`windowOf`: ±1%, at least ±0.01)
- writes every formula out itself, independently of the kit module B2 asks for, so the implementer's tests can compare the two
- computes every key in A7, every practice sheet and every final round, each in the unit its prompt asks for

```
node good-vibrations-keys.mjs "$PWD"          # run from the repository root; exit 0
Checks: 2473 passed, 0 failed.
```

**The script checks:**
- **The model:** the fork sinks 39.2 mm (24.5% of 160 mm); its natural frequency is about 2.52 Hz and its period about 0.397 s; the 1.0 m bumps hit resonance near 2.5 m/s; a 30 mm bounce stays inside the travel; the spoke's wave speed is 200 m/s; the spoke and hub notes are inside the 20–20,000 Hz hearing range (F10); one hub is 60 dB; OpenStax's Doppler example comes out at 167 and 136 Hz (F12).
- **Every number answer:** its value, that its three-figure rounding lands in its window, that every trap is outside it, that each value a prompt shows rounded is within 1% of the exact value and gives a key inside the exact key's window, and that no key equals its kind's example under the answer box.
- **The skills:** all 18 are practised, each item's skill belongs to its lesson's topic, the ids are unique and lowercase, and none is a shell route.
- **The practice spaces:** all four counts (at least 10), every value finite and positive, every rounding in its window, no trap in its window.
- **Every final round:** 12 items, 3 per lesson, 12 distinct skills; traps outside; no worked example repeated; no final answer in the window of a same-kind answer of its own lesson; no two same-kind answers in a round sharing a window.

**The brief's classroom numbers, recomputed:** 39.2 mm and 24.5% sag; f ≈ 2.52 Hz and T ≈ 0.397 s; 4.5 J and 0.474 m/s for a 30 mm bounce; resonance near 2.5 m/s over 1.0 m bumps; 2.17 turns per second at 5 m/s, 78.3 Hz (36 points) and 117 Hz (54 points); two hubs +3 dB, ten +10 dB. All agree. The brief's Doppler example used the 117 Hz buzz at 10 m/s; the spec makes it consistent by using the hub's own 234.8 Hz at 10 m/s (242 and 228 Hz), since the click rate rises with speed.

**Numbers the spec adds or changes:**

| Brief | Spec uses | Why |
|---|---|---|
| "a 30 mm bounce" | X = 30 mm | the brief's value; 30 + 39.2 mm stays inside the 160 mm travel |
| A3: "no damping coefficient is calculated" | each bounce keeps 40% of its energy per cycle | a model share, so the damping skill has numbers without a damping formula; labelled a model value |
| A4: bump spacing | 1.0 m; 0.80, 0.60 and 2.0 m in items | model values |
| (none) | a 60 kg heavier front; a 15,000 N/m stiffer spring | model values for the "what if" items |
| A5: "a model wave speed chosen to give a few hundred hertz" | 1,000 N and 0.0250 kg/m → 200 m/s → 345 Hz | model values; the note is inside the hearing range |
| A7: Doppler with the 117 Hz buzz at 10 m/s | the 234.8 Hz buzz at 10 m/s | the click rate doubles when the speed doubles (A6); keeps the model consistent |
| (none) | one hub at 1.0 × 10⁻⁶ W/m² at the listener (60 dB) | model value; F11's normal conversation is 60 dB, as context |
| (none) | the resonance curve's damping ratios on the bump bench (drawing only) | the curve's shape is drawn, never asked (B3) |
| (none) | final-round numbers | model values |

**Items checked by review rather than the script:** the written items and the wording of the choice items' options (the script checks each choice id exists and practises its skill).

### A10.1 The script

```js
// Answer keys for the Physics Unit 10 spec (physics-u10-oscillations-waves-and-sound, "Good Vibrations").
// Run from the repository root:  node <path>/good-vibrations-keys.mjs "$PWD" [--show]
// Uses the kit's kinematics.js (G = 9.8) and quantity.js (windowOf: ±1%, at least ±0.01). Every formula is written
// out here, independently of the kit module the spec asks for (B2), so the implementer's tests can compare the two.
// Every key is in the unit its prompt asks for (mm for small lengths), so the window applies in that unit.
const root = process.argv[2] || process.cwd();
const K = await import(root + '/learning-lab/lesson-kit/kinematics.js');
const Qk = await import(root + '/learning-lab/lesson-kit/quantity.js');
const g = K.G;                                                  // 9.8
let pass = 0, fail = 0;
const ok = (name, cond, detail) => { cond ? pass++ : fail++; if (!cond) console.log('FAIL  ' + name + (detail !== undefined ? '  -> ' + JSON.stringify(detail) : '')); };
const win = Qk.windowOf;
const inWin = (x, a) => Math.abs(x - a) <= win(a) + 1e-12;
const sig3 = x => Number(x.toPrecision(3));
const show = x => Number(x.toPrecision(4));
const VERBOSE = process.argv.includes('--show');
const TWO_PI = 2 * Math.PI;

// ---------------- facts (brief F#) ----------------
const V_SOUND = 343;                                            // m/s at 20 °C (F10)
const I0 = 1e-12;                                               // W/m² (F11)
const POINTS = [36, 54];                                        // engagement points (F18, F19)

// ---------------- model values (A#) ----------------
const M_FRONT = 40;                                             // kg, front sprung mass (A2)
const K_FORK = 10000;                                           // N/m (A1)
const TRAVEL_MM = 160;                                          // mm
const X_BOUNCE = 0.030;                                         // m, a 30 mm bounce
const D_BUMP = 1.0;                                             // m (A4)
const KEEP = 0.40;                                              // share of energy a bounce keeps each cycle (model damping, A3)
const L_SPOKE = 0.29, T_SPOKE = 1000, MU_SPOKE = 0.0250;        // m, N, kg/m (A5)
const CIRC = 2.30;                                              // m, wheel circumference (A6)
const I_HUB = 1.0e-6;                                           // W/m², one hub's sound at the listener (model)

// ---------------- formulas (A5) ----------------
const springForce = (k, x) => k * x;                            // size of F = −kx (F1)
const springRate = (F, x) => F / x;
const compression = (m, k) => m * g / k;                        // m
const omega = (m, k) => Math.sqrt(k / m);
const period = (m, k) => TWO_PI * Math.sqrt(m / k);             // (F3)
const freq = (m, k) => 1 / period(m, k);
const xAt = (X, T, t) => X * Math.cos(TWO_PI * t / T);          // (F3)
const aMax = (k, X, m) => k * X / m;
const springE = (k, x) => 0.5 * k * x * x;                      // (F4)
const vMax = (X, k, m) => X * Math.sqrt(k / m);
const keAt = (k, X, x) => 0.5 * k * (X * X - x * x);
const driveF = (v, d) => v / d;                                 // (A4)
const resSpeed = (f, d) => f * d;
const energyAfter = (E, r, n) => E * r ** n;
const ampAfter = (X, r, n) => X * Math.sqrt(r ** n);
const waveV = (f, lam) => f * lam;                              // (F7)
const stringV = (T, mu) => Math.sqrt(T / mu);                   // (F8, F17)
const harmonic = (n, v, L) => n * v / (2 * L);                  // (F8)
const engageAngle = p => 360 / p;                               // (F18)
const revsPerS = (v, C) => v / C;
const clickF = (p, v, C) => p * v / C;                          // (A6)
const dB = I => 10 * Math.log10(I / I0);                        // (F11)
const dopplerApp = (f, vs) => f * V_SOUND / (V_SOUND - vs);     // (F12)
const dopplerRec = (f, vs) => f * V_SOUND / (V_SOUND + vs);

// ---------------- the model's numbers ----------------
const X0 = compression(M_FRONT, K_FORK) * 1000;                 // mm
const SAG = X0 / TRAVEL_MM * 100;
const T0 = period(M_FRONT, K_FORK), F0 = freq(M_FRONT, K_FORK), W0 = omega(M_FRONT, K_FORK);
const E_BOUNCE = springE(K_FORK, X_BOUNCE), V_MAX = vMax(X_BOUNCE, K_FORK, M_FRONT), A_MAX = aMax(K_FORK, X_BOUNCE, M_FRONT);
const V_RES = resSpeed(F0, D_BUMP);
const V_SP = stringV(T_SPOKE, MU_SPOKE), F1 = harmonic(1, V_SP, L_SPOKE);
const REV = revsPerS(5, CIRC), CLICK54 = clickF(54, 5, CIRC), CLICK36 = clickF(36, 5, CIRC), CLICK54_10 = clickF(54, 10, CIRC);

ok('model: static compression 39.2 mm', Math.abs(X0 - 39.2) < 1e-9, X0);
ok('model: sag 24.5% of 160 mm', Math.abs(SAG - 24.5) < 1e-9, SAG);
ok('model: natural frequency about 2.52 Hz', Math.abs(F0 - 2.5165) < 1e-3, F0);
ok('model: period about 0.397 s', Math.abs(T0 - 0.3974) < 1e-3, T0);
ok('model: the 1.0 m bumps hit resonance near 2.5 m/s', Math.abs(V_RES - 2.5) < 0.05, V_RES);
ok('model: the bounce keeps under its travel', X_BOUNCE * 1000 + X0 < TRAVEL_MM);
ok('model: the spoke wave speed is 200 m/s', Math.abs(V_SP - 200) < 1e-9, V_SP);
ok('model: the spoke note is in the hearing range (F10)', F1 > 20 && F1 < 20000, F1);
ok('model: both hub notes are in the hearing range', CLICK36 > 20 && CLICK54_10 < 20000);
ok('model: one hub at 60 dB (normal conversation, F11)', Math.abs(dB(I_HUB) - 60) < 1e-9);

// ---------------- the question bank (A7): kind is the quantity kind, or 'number' ----------------
const Q = [];
const q = (id, lesson, skill, kind, key, traps = []) => Q.push({ id, lesson, skill, kind, key, traps });
const ch = (id, lesson, skill) => Q.push({ id, lesson, skill, kind: 'choice' });
const wr = (id, lesson, skill) => Q.push({ id, lesson, skill, kind: 'written' });

// Lesson 1: Bounce (oscillations)
ch('bn-restore', 1, 'restoring-force');
q('bn-force', 1, 'restoring-force', 'force', springForce(K_FORK, X_BOUNCE), [[springForce(K_FORK, 30), 'mm-not-m'], [K_FORK / X_BOUNCE, 'divided']]);
ch('bn-sign', 1, 'restoring-force');
q('bn-k', 1, 'spring-rate', 'stiffness', springRate(500, 0.0400), [[500 * 0.0400, 'multiplied'], [500 / 40, 'mm-not-m']]);
q('bn-sag-mm', 1, 'spring-rate', 'length', X0, [[M_FRONT / K_FORK * 1000, 'forgot-g'], [K_FORK / (M_FRONT * g), 'inverted-ratio']]);       // mm
q('bn-sag-pct', 1, 'spring-rate', 'number', 39.2 / 160 * 100, [[160 / 39.2, 'ratio-upside-down'], [39.2 / 160, 'forgot-100']]);
q('bn-period', 1, 'period-frequency', 'time', T0, [[Math.sqrt(M_FRONT / K_FORK), 'forgot-2pi'], [TWO_PI * Math.sqrt(K_FORK / M_FRONT), 'inverted-ratio'], [TWO_PI * M_FRONT / K_FORK, 'forgot-root']]);
q('bn-freq', 1, 'period-frequency', 'frequency', 1 / 0.3974, [[W0, 'omega-for-f'], [0.3974, 'same-value']]);
ch('bn-amp', 1, 'period-frequency');
q('bn-heavier', 1, 'period-frequency', 'time', period(60, K_FORK), [[T0 * 1.5, 'linear-mass'], [T0, 'same-value']]);
q('bn-x-t', 1, 'shm-graphs', 'length', xAt(30, 0.3974, 0.050), [[30 * Math.cos(TWO_PI * 0.050 / 0.3974 * Math.PI / 180), 'degrees-mode'], [30, 'same-value']]); // mm
ch('bn-graph-v', 1, 'shm-graphs');
ch('bn-graph-a', 1, 'shm-graphs');
q('bn-amax', 1, 'shm-graphs', 'acceleration', A_MAX, [[springForce(K_FORK, X_BOUNCE), 'force-for-a'], [M_FRONT / (K_FORK * X_BOUNCE), 'inverted-ratio']]);
q('bn-energy', 1, 'energy-in-shm', 'energy', E_BOUNCE, [[K_FORK * X_BOUNCE ** 2, 'forgot-half'], [0.5 * K_FORK * X_BOUNCE, 'forgot-square']]);
q('bn-vmax', 1, 'energy-in-shm', 'velocity', V_MAX, [[X_BOUNCE ** 2 * K_FORK / M_FRONT, 'forgot-root'], [A_MAX, 'a-for-v']]);
q('bn-ke-mid', 1, 'energy-in-shm', 'energy', keAt(K_FORK, X_BOUNCE, 0.015), [[springE(K_FORK, 0.015), 'pe-for-ke'], [E_BOUNCE / 2, 'linear-energy']]);
wr('bn-write', 1, 'period-frequency');
q('kc-bn-1', 1, 'restoring-force', 'force', springForce(8000, 0.025), [[8000 / 0.025, 'divided']]);
q('kc-bn-2', 1, 'period-frequency', 'time', period(50, 15000), [[Math.sqrt(50 / 15000), 'forgot-2pi']]);
ch('kc-bn-3', 1, 'energy-in-shm');
q('kc-bn-4', 1, 'period-frequency', 'frequency', 1 / 0.50, [[0.50, 'same-value']]);

// Lesson 2: Bump Run (damping-and-resonance)
ch('bm-damp-what', 2, 'damping');
ch('bm-no-damp', 2, 'damping');
q('bm-energy-left', 2, 'damping', 'energy', energyAfter(E_BOUNCE, KEEP, 2), [[energyAfter(E_BOUNCE, KEEP, 1), 'one-step'], [E_BOUNCE - 2 * KEEP, 'subtracted-percent']]);
q('bm-amp-left', 2, 'damping', 'length', ampAfter(30, KEEP, 2), [[30 * KEEP ** 2, 'energy-for-amplitude'], [30, 'same-value']]);             // mm
ch('bm-type-under', 2, 'damping-types');
ch('bm-type-crit', 2, 'damping-types');
ch('bm-type-over', 2, 'damping-types');
q('bm-drive', 2, 'driving-frequency', 'frequency', driveF(4.0, 1.0), [[1.0 / 4.0, 'inverted-ratio']]);
q('bm-drive-cm', 2, 'driving-frequency', 'frequency', driveF(3.0, 0.80), [[3.0 / 80, 'cm-not-m'], [3.0 * 0.80, 'multiplied']]);
q('bm-gap-time', 2, 'driving-frequency', 'time', 1.0 / 4.0, [[4.0, 'inverted-ratio']]);
q('bm-res-speed', 2, 'resonance', 'velocity', resSpeed(2.52, D_BUMP) , [[D_BUMP / 2.52, 'inverted-ratio'], [TWO_PI * 2.52 * D_BUMP, 'omega-for-f']]);
ch('bm-res-which', 2, 'resonance');
q('bm-res-spacing', 2, 'resonance', 'length', 5.0 / 2.52, [[5.0 * 2.52, 'multiplied']]);                                                  // m
ch('bm-res-damp', 2, 'resonance');
q('bm-res-stiffer', 2, 'resonance', 'velocity', resSpeed(freq(M_FRONT, 15000), D_BUMP), [[F0 * 1.5, 'linear-stiffness'], [F0, 'same-value']]);
wr('bm-write', 2, 'resonance');
ch('kc-bm-1', 2, 'damping-types');
q('kc-bm-2', 2, 'driving-frequency', 'frequency', driveF(3.0, 0.60), [[0.60 / 3.0, 'inverted-ratio']]);
ch('kc-bm-3', 2, 'resonance');
q('kc-bm-4', 2, 'damping', 'energy', energyAfter(2.0, KEEP, 1), [[2.0 - KEEP, 'subtracted-percent']]);

// Lesson 3: Spoke Song (waves)
ch('sw-parts', 3, 'wave-properties');
ch('sw-amp', 3, 'wave-properties');
q('sw-period', 3, 'wave-properties', 'time', 1000 / 250, [[250, 'same-value'], [0.25, 'inverted-ratio']]);                                    // ms
ch('sw-type-spoke', 3, 'wave-types');
ch('sw-type-sound', 3, 'wave-types');
q('sw-speed', 3, 'wave-speed', 'velocity', waveV(250, 0.60), [[250 / 0.60, 'divided'], [0.60 / 250, 'inverted-ratio']]);
q('sw-string-v', 3, 'wave-speed', 'velocity', V_SP, [[T_SPOKE / MU_SPOKE, 'forgot-root'], [Math.sqrt(MU_SPOKE / T_SPOKE), 'inverted-ratio']]);
q('sw-lambda1', 3, 'standing-waves', 'length', 2 * L_SPOKE, [[L_SPOKE, 'half-wave']]);                                                    // m
q('sw-f1', 3, 'standing-waves', 'frequency', F1, [[V_SP / L_SPOKE, 'forgot-2'], [2 * L_SPOKE / V_SP, 'inverted-ratio']]);
q('sw-f3', 3, 'standing-waves', 'frequency', 3 * 344.8, [[2 * 344.8, 'wrong-harmonic'], [344.8, 'same-value']]);
q('sw-nodes', 3, 'standing-waves', 'number', 4, [[3, 'forgot-end'], [2, 'forgot-end']]);
q('sw-tight', 3, 'standing-waves', 'frequency', harmonic(1, stringV(4 * T_SPOKE, MU_SPOKE), L_SPOKE), [[4 * F1, 'linear-tension'], [F1, 'same-value']]);
q('sw-con', 3, 'interference', 'length', 3.0 + 2.0, [[3.0 - 2.0, 'subtracted']]);                                                         // mm
q('sw-des', 3, 'interference', 'length', 3.0 - 2.0, [[3.0 + 2.0, 'added']]);                                                              // mm
ch('sw-cancel', 3, 'interference');
wr('sw-write', 3, 'standing-waves');
q('kc-sw-1', 3, 'wave-speed', 'velocity', waveV(400, 0.30), [[400 / 0.30, 'divided']]);
ch('kc-sw-2', 3, 'wave-types');
q('kc-sw-3', 3, 'standing-waves', 'frequency', harmonic(1, 300, 0.50), [[300 / 0.50, 'forgot-2']]);
ch('kc-sw-4', 3, 'interference');

// Lesson 4: Freehub (sound)
ch('fh-long', 4, 'sound-waves');
ch('fh-vacuum', 4, 'sound-waves');
q('fh-lambda', 4, 'sound-waves', 'length', V_SOUND / 117.4, [[117.4 / V_SOUND, 'inverted-ratio'], [V_SOUND * 117.4, 'multiplied']]);    // m
q('fh-angle', 4, 'pitch-frequency', 'angle', engageAngle(54), [[54 / 360, 'inverted-ratio']]);
q('fh-revs', 4, 'pitch-frequency', 'frequency', REV, [[5 * CIRC, 'multiplied'], [CIRC / 5, 'inverted-ratio']]);
q('fh-clicks', 4, 'pitch-frequency', 'frequency', 54 * 2.174, [[2.174, 'forgot-points'], [54 / 2.174, 'divided']]);
q('fh-clicks-36', 4, 'pitch-frequency', 'frequency', CLICK36, [[CLICK54, 'wrong-hub']]);
ch('fh-pitch', 4, 'pitch-frequency');
q('fh-faster', 4, 'pitch-frequency', 'frequency', CLICK54_10, [[CLICK54, 'same-value']]);
q('fh-db', 4, 'decibels', 'number', dB(I_HUB), [[Math.log10(I_HUB / I0), 'forgot-10'], [10 * Math.log10(I0 / I_HUB), 'inverted-ratio']]);
q('fh-db-two', 4, 'decibels', 'number', dB(2 * I_HUB), [[2 * dB(I_HUB), 'added-db'], [dB(I_HUB), 'same-value']]);
q('fh-db-ten', 4, 'decibels', 'number', dB(10 * I_HUB), [[10 * dB(I_HUB), 'added-db'], [dB(I_HUB), 'same-value']]);
q('fh-db-ratio', 4, 'decibels', 'number', 10 ** ((80 - 60) / 10), [[80 - 60, 'linear-db'], [80 / 60, 'ratio-of-db']]);
q('fh-dop-app', 4, 'doppler', 'frequency', dopplerApp(234.8, 10), [[dopplerRec(234.8, 10), 'doppler-reversed'], [234.8, 'same-value']]);
q('fh-dop-rec', 4, 'doppler', 'frequency', dopplerRec(234.8, 10), [[dopplerApp(234.8, 10), 'doppler-reversed'], [234.8, 'same-value']]);
ch('fh-dop-why', 4, 'doppler');
ch('fh-dop-rider', 4, 'doppler');
wr('fh-write', 4, 'doppler');
ch('kc-fh-1', 4, 'sound-waves');
q('kc-fh-2', 4, 'pitch-frequency', 'frequency', 36 * 3.0, [[3.0, 'forgot-points']]);
q('kc-fh-3', 4, 'decibels', 'number', 65 + 10 * Math.log10(100), [[65 * 100, 'added-db'], [165, 'linear-db']]);
ch('kc-fh-4', 4, 'doppler');

// rounded values a prompt shows: [label, shown, exact]
const SHOWN = [['bn-freq/bm-res-speed: 0.3974 s', 0.3974, T0], ['bm-res-speed: 2.52 Hz', 2.52, F0], ['sw-f3: 344.8 Hz', 344.8, F1],
  ['fh-clicks: 2.174 rev/s', 2.174, REV], ['fh-lambda: 117.4 Hz', 117.4, CLICK54], ['fh-dop: 234.8 Hz', 234.8, CLICK54_10]];
for (const [label, s, x] of SHOWN) ok('shown value within 1% of exact: ' + label, Math.abs(s - x) <= Math.abs(x) * 0.01 + 0.005, [s, x]);
const exactKeys = {
  'bn-freq': F0, 'bm-res-speed': V_RES, 'bm-res-spacing': 5.0 / F0, 'sw-f3': 3 * F1, 'fh-clicks': CLICK54, 'fh-lambda': V_SOUND / CLICK54,
  'fh-dop-app': dopplerApp(CLICK54_10, 10), 'fh-dop-rec': dopplerRec(CLICK54_10, 10), 'bn-x-t': xAt(30, T0, 0.050),
};
for (const [id, x] of Object.entries(exactKeys)) { const it = Q.find(i => i.id === id); ok('shown-value key inside exact window: ' + id, inWin(it.key, x), [it.key, x]); }

const LESSON_TOPIC = { 1: ['restoring-force', 'spring-rate', 'period-frequency', 'shm-graphs', 'energy-in-shm'], 2: ['damping', 'damping-types', 'driving-frequency', 'resonance'], 3: ['wave-properties', 'wave-speed', 'wave-types', 'interference', 'standing-waves'], 4: ['sound-waves', 'pitch-frequency', 'decibels', 'doppler'] };
const ALL_SKILLS = Object.values(LESSON_TOPIC).flat();
ok('18 skills', ALL_SKILLS.length === 18);
for (const s of ALL_SKILLS) ok('skill practised: ' + s, Q.some(i => i.skill === s));
const ids = new Set();
for (const it of Q) {
  ok('id unique: ' + it.id, !ids.has(it.id)); ids.add(it.id);
  ok('id lowercase: ' + it.id, it.id === it.id.toLowerCase() && /^[a-z0-9-]+$/.test(it.id));
  ok('skill in lesson topic: ' + it.id, LESSON_TOPIC[it.lesson].includes(it.skill));
  ok('id is not a shell route: ' + it.id, !['start', 'board', 'missions', 'final', 'extension', 'report'].includes(it.id));
  if (it.key === undefined) continue;
  ok('finite key: ' + it.id, Number.isFinite(it.key));
  ok('3-figure rounding in window: ' + it.id, inWin(sig3(it.key), it.key), [sig3(it.key), it.key]);
  for (const [t, code] of it.traps) ok('trap outside window: ' + it.id + ' ' + code, !inWin(t, it.key), [t, it.key]);
}
// the kit's KIND_EXAMPLES must equal no answer of their kind
// time: the kit's 0.40 s sits in bn-period's window, so the lab shows its own example there, 12.5 s (B2, as Hot Rotor does
// for pressure); every time key is checked against both.
const EX = { force: 837, stiffness: 70000, length: 6.10, time: 12.5,  frequency: 2.4, velocity: 7.5, acceleration: 2.5, energy: 216, angle: 18.4 };
for (const it of Q) if (EX[it.kind] !== undefined) ok('key is not the kind example: ' + it.id, !inWin(EX[it.kind], it.key), [EX[it.kind], it.key]);
for (const it of Q) if (it.kind === 'time' && it.id !== 'bn-period') ok('time key is not the kit example 0.40 s: ' + it.id, !inWin(0.40, it.key), it.key);

// ---------------- practice sheets ----------------
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(Math.round(x * 1000) / 1000); return r; };
const sheets = {};
sheets['p-bn-period'] = [];
for (const m of range(30, 60, 5)) for (const k of range(6000, 16000, 2000))
  sheets['p-bn-period'].push({ ask: `${m} kg, ${k} N/m`, key: period(m, k), traps: [[Math.sqrt(m / k), 'forgot-2pi'], [TWO_PI * Math.sqrt(k / m), 'inverted-ratio']] });
sheets['p-bm-drive'] = [];
for (const d of range(0.5, 2.0, 0.25)) for (const v of range(2, 8, 1))
  sheets['p-bm-drive'].push({ ask: `${d} m at ${v} m/s`, key: driveF(v, d), traps: d === v ? [] : [[d / v, 'inverted-ratio']] });
sheets['p-sw-f1'] = [];
for (const L of range(0.24, 0.32, 0.02)) for (const T of range(800, 1400, 200)) for (const mu of [0.020, 0.025])
  sheets['p-sw-f1'].push({ ask: `L ${L} m, ${T} N, ${mu} kg/m`, key: harmonic(1, stringV(T, mu), L), traps: [[stringV(T, mu) / L, 'forgot-2'], [harmonic(1, T / mu, L), 'forgot-root']] });
sheets['p-fh-clicks'] = [];
for (const p of [18, 24, 36, 54]) for (const v of range(2, 12, 2)) for (const C of [2.20, 2.30])
  sheets['p-fh-clicks'].push({ ask: `${p} points, ${v} m/s, ${C} m`, key: clickF(p, v, C), traps: [[v / C, 'forgot-points'], [p * v * C, 'multiplied']] });
for (const [name, items] of Object.entries(sheets)) {
  ok('sheet count >= 10: ' + name, items.length >= 10, items.length);
  for (const it of items) {
    ok(name + ' finite: ' + it.ask, Number.isFinite(it.key) && it.key > 0, it.key);
    ok(name + ' rounding in window: ' + it.ask, inWin(sig3(it.key), it.key));
    for (const [t, code] of it.traps) ok(name + ' trap outside: ' + it.ask + ' ' + code, !inWin(t, it.key), [t, it.key]);
  }
}

// ---------------- final rounds ----------------
const F = [
  ['f-bn-k', 1, 'spring-rate', 'stiffness', [[450, 0.030], [720, 0.060], [400, 0.025], [990, 0.055]].map(([Fn, x]) => ({ given: `${Fn} N, ${x} m`, key: springRate(Fn, x), traps: [[Fn * x, 'multiplied'], [Fn / (x * 1000), 'mm-not-m']] }))],
  ['f-bn-period', 1, 'period-frequency', 'time', [[45, 12000], [25, 8000], [60, 12000], [50, 18000]].map(([m, k]) => ({ given: `${m} kg, ${k} N/m`, key: period(m, k), traps: [[Math.sqrt(m / k), 'forgot-2pi'], [TWO_PI * Math.sqrt(k / m), 'inverted-ratio']] }))],
  ['f-bn-energy', 1, 'energy-in-shm', 'energy', [[12000, 0.025], [8000, 0.040], [15000, 0.022], [10000, 0.035]].map(([k, X]) => ({ given: `${k} N/m, ${X} m`, key: springE(k, X), traps: [[k * X * X, 'forgot-half'], [0.5 * k * X, 'forgot-square']] }))],
  ['f-bm-drive', 2, 'driving-frequency', 'frequency', [[1.2, 4.2], [0.75, 4.5], [1.5, 3.3], [0.90, 6.3]].map(([d, v]) => ({ given: `${d} m at ${v} m/s`, key: driveF(v, d), traps: [[d / v, 'inverted-ratio'], [d * v, 'multiplied']] }))],
  ['f-bm-res', 2, 'resonance', 'velocity', [[40, 12000, 1.2], [50, 10000, 0.80], [30, 14000, 1.1], [45, 9000, 1.5]].map(([m, k, d]) => ({ given: `${m} kg, ${k} N/m, ${d} m`, key: resSpeed(freq(m, k), d), traps: [[omega(m, k) * d, 'omega-for-f'], [d / freq(m, k), 'inverted-ratio']] }))],
  ['f-bm-damp', 2, 'damping', 'energy', [[8.0, 0.5, 3], [5.0, 0.3, 2], [10, 0.7, 2], [4.8, 0.25, 2]].map(([E, r, n]) => ({ given: `${E} J, keeps ${r}, ${n} cycles`, key: energyAfter(E, r, n), traps: [[E * r, 'one-step'], [E * r * n, 'multiplied']] }))],
  ['f-sw-speed', 3, 'wave-speed', 'velocity', [[320, 0.50], [275, 0.60], [450, 0.40], [360, 0.75]].map(([f, lam]) => ({ given: `${f} Hz, ${lam} m`, key: waveV(f, lam), traps: [[f / lam, 'divided'], [lam / f, 'inverted-ratio']] }))],
  ['f-sw-f1', 3, 'standing-waves', 'frequency', [[0.28, 900, 0.0250], [0.30, 1100, 0.0250], [0.26, 1000, 0.0220], [0.32, 1200, 0.0270]].map(([L, T, mu]) => ({ given: `L ${L} m, ${T} N, ${mu} kg/m`, key: harmonic(1, stringV(T, mu), L), traps: [[stringV(T, mu) / L, 'forgot-2'], [harmonic(1, T / mu, L), 'forgot-root']] }))],
  ['f-sw-interf', 3, 'interference', 'length', [[4.0, 2.5, 'in'], [3.5, 1.5, 'out'], [2.2, 1.8, 'in'], [5.0, 3.0, 'out']].map(([a, b, ph]) => ({ given: `${a} mm + ${b} mm, ${ph} of step`, key: ph === 'in' ? a + b : a - b, traps: [[ph === 'in' ? a - b : a + b, ph === 'in' ? 'subtracted' : 'added']] }))],
  ['f-fh-clicks', 4, 'pitch-frequency', 'frequency', [[36, 6.0, 2.30], [54, 4.0, 2.20], [24, 8.0, 2.30], [40, 5.5, 2.25]].map(([p, v, C]) => ({ given: `${p} points, ${v} m/s, ${C} m`, key: clickF(p, v, C), traps: [[v / C, 'forgot-points'], [p * v * C, 'multiplied']] }))],
  ['f-fh-db', 4, 'decibels', 'number', [3.2e-6, 2.5e-7, 5.0e-8, 4.0e-5].map(I => ({ given: `${I} W/m²`, key: dB(I), traps: [[Math.log10(I / I0), 'forgot-10'], [10 * Math.log10(I0 / I), 'inverted-ratio']] }))],
  ['f-fh-dop', 4, 'doppler', 'frequency', [[200, 12, 'app'], [180, 8.0, 'rec'], [250, 15, 'app'], [150, 10, 'rec']].map(([f, vs, dir]) => ({ given: `${f} Hz, ${vs} m/s, ${dir}`, key: dir === 'app' ? dopplerApp(f, vs) : dopplerRec(f, vs), traps: [[dir === 'app' ? dopplerRec(f, vs) : dopplerApp(f, vs), 'doppler-reversed'], [f, 'same-value']] }))],
];
// worked examples (A6), which no final round may repeat
const WORKED = ['240 N', '0.314 s', '3.18 Hz', '2.4 J', '3.0 Hz', '3.0 m/s', '1.5 J', '220 m/s', '300 m/s', '360 Hz', '0.500 m', '96 Hz', '40 dB', '167 Hz', '136 Hz'];
const workedKeys = [springForce(12000, 0.020), period(30, 12000), freq(30, 12000), springE(12000, 0.020), driveF(6.0, 2.0), resSpeed(2.0, 1.5), energyAfter(6.0, 0.5, 2), waveV(440, 0.50), stringV(900, 0.0100), harmonic(1, 180, 0.25), 343 / 686, clickF(24, 4.0, 1), dB(1e-8), 150 * 340 / (340 - 35), 150 * 340 / (340 + 35)];
ok('worked: OpenStax Example 17.4 gives 167 and 136 Hz (F12)', Math.round(workedKeys[13]) === 167 && Math.round(workedKeys[14]) === 136, [workedKeys[13], workedKeys[14]]);
ok('F covers 12 items, 3 per lesson', F.length === 12 && [1, 2, 3, 4].every(l => F.filter(f => f[1] === l).length === 3));
ok('final covers 12 distinct skills', new Set(F.map(f => f[2])).size === 12);
for (let r = 0; r < 4; r++) {
  const round = F.map(([id, lesson, skill, kind, rows]) => ({ id, lesson, skill, kind, ...rows[r] }));
  for (const it of round) {
    ok(`round ${'ABCD'[r]} ${it.id} finite`, Number.isFinite(it.key) && it.key > 0);
    ok(`round ${'ABCD'[r]} ${it.id} rounding`, inWin(sig3(it.key), it.key));
    for (const [t, code] of it.traps) ok(`round ${'ABCD'[r]} ${it.id} trap ${code}`, !inWin(t, it.key), [t, it.key]);
    if (EX[it.kind] !== undefined) ok(`round ${'ABCD'[r]} ${it.id} not the kind example`, !inWin(EX[it.kind], it.key), [EX[it.kind], it.key]);
    for (const w of workedKeys) ok(`round ${'ABCD'[r]} ${it.id} not a worked example`, !inWin(w, it.key), [w, it.key]);
    for (const other of Q.filter(o => o.lesson === it.lesson && o.kind === it.kind && o.key !== undefined))
      ok(`round ${'ABCD'[r]} ${it.id} not in window of ${other.id}`, !inWin(it.key, other.key) && !inWin(other.key, it.key), [it.key, other.key]);
  }
  for (const a of round) for (const b of round) if (a !== b && a.kind === b.kind)
    ok(`round ${'ABCD'[r]} ${a.id} vs ${b.id} windows apart`, !inWin(a.key, b.key), [a.key, b.key]);
}

if (VERBOSE) {
  console.log('MODEL');
  for (const [k, v] of Object.entries({ X0, SAG, T0, F0, W0, E_BOUNCE, V_MAX, A_MAX, V_RES, V_SP, F1, REV, CLICK36, CLICK54, CLICK54_10 })) console.log('  ' + k + ' = ' + show(v));
  console.log('BANK');
  for (const it of Q) if (it.key !== undefined) console.log(`  ${it.id}  ${show(it.key)}  (3 s.f. ${sig3(it.key)})` + (it.traps.length ? '  traps: ' + it.traps.map(([t, c]) => `${show(t)} ${c}`).join(' · ') : ''));
  console.log('WORKED');
  console.log('  ' + WORKED.map((w, i) => w + ' -> ' + show(workedKeys[i])).join(' | '));
  console.log('SHEETS');
  for (const [n, items] of Object.entries(sheets)) console.log(`  ${n}: ${items.length} items; first ${items[0].ask} = ${show(items[0].key)}; last ${items.at(-1).ask} = ${show(items.at(-1).key)}`);
  console.log('FINAL');
  for (const [id, , , , rows] of F) console.log(`  ${id}: ` + rows.map((x, r) => `${'ABCD'[r]} ${x.given} -> ${show(x.key)}`).join(' | '));
}
console.log(`Checks: ${pass} passed, ${fail} failed.`);
process.exit(fail ? 1 : 0);
```

### A10.2 The script's output

Run with `--show`, which also prints the model, every key with its traps, the worked examples, the sheets and the final rounds:

```
MODEL
  X0 = 39.2
  SAG = 24.5
  T0 = 0.3974
  F0 = 2.516
  W0 = 15.81
  E_BOUNCE = 4.5
  V_MAX = 0.4743
  A_MAX = 7.5
  V_RES = 2.516
  V_SP = 200
  F1 = 344.8
  REV = 2.174
  CLICK36 = 78.26
  CLICK54 = 117.4
  CLICK54_10 = 234.8
BANK
  bn-force  300  (3 s.f. 300)  traps: 300000 mm-not-m · 333300 divided
  bn-k  12500  (3 s.f. 12500)  traps: 20 multiplied · 12.5 mm-not-m
  bn-sag-mm  39.2  (3 s.f. 39.2)  traps: 4 forgot-g · 25.51 inverted-ratio
  bn-sag-pct  24.5  (3 s.f. 24.5)  traps: 4.082 ratio-upside-down · 0.245 forgot-100
  bn-period  0.3974  (3 s.f. 0.397)  traps: 0.06325 forgot-2pi · 99.35 inverted-ratio · 0.02513 forgot-root
  bn-freq  2.516  (3 s.f. 2.52)  traps: 15.81 omega-for-f · 0.3974 same-value
  bn-heavier  0.4867  (3 s.f. 0.487)  traps: 0.5961 linear-mass · 0.3974 same-value
  bn-x-t  21.1  (3 s.f. 21.1)  traps: 30 degrees-mode · 30 same-value
  bn-amax  7.5  (3 s.f. 7.5)  traps: 300 force-for-a · 0.1333 inverted-ratio
  bn-energy  4.5  (3 s.f. 4.5)  traps: 9 forgot-half · 150 forgot-square
  bn-vmax  0.4743  (3 s.f. 0.474)  traps: 0.225 forgot-root · 7.5 a-for-v
  bn-ke-mid  3.375  (3 s.f. 3.38)  traps: 1.125 pe-for-ke · 2.25 linear-energy
  kc-bn-1  200  (3 s.f. 200)  traps: 320000 divided
  kc-bn-2  0.3628  (3 s.f. 0.363)  traps: 0.05774 forgot-2pi
  kc-bn-4  2  (3 s.f. 2)  traps: 0.5 same-value
  bm-energy-left  0.72  (3 s.f. 0.72)  traps: 1.8 one-step · 3.7 subtracted-percent
  bm-amp-left  12  (3 s.f. 12)  traps: 4.8 energy-for-amplitude · 30 same-value
  bm-drive  4  (3 s.f. 4)  traps: 0.25 inverted-ratio
  bm-drive-cm  3.75  (3 s.f. 3.75)  traps: 0.0375 cm-not-m · 2.4 multiplied
  bm-gap-time  0.25  (3 s.f. 0.25)  traps: 4 inverted-ratio
  bm-res-speed  2.52  (3 s.f. 2.52)  traps: 0.3968 inverted-ratio · 15.83 omega-for-f
  bm-res-spacing  1.984  (3 s.f. 1.98)  traps: 12.6 multiplied
  bm-res-stiffer  3.082  (3 s.f. 3.08)  traps: 3.775 linear-stiffness · 2.516 same-value
  kc-bm-2  5  (3 s.f. 5)  traps: 0.2 inverted-ratio
  kc-bm-4  0.8  (3 s.f. 0.8)  traps: 1.6 subtracted-percent
  sw-period  4  (3 s.f. 4)  traps: 250 same-value · 0.25 inverted-ratio
  sw-speed  150  (3 s.f. 150)  traps: 416.7 divided · 0.0024 inverted-ratio
  sw-string-v  200  (3 s.f. 200)  traps: 40000 forgot-root · 0.005 inverted-ratio
  sw-lambda1  0.58  (3 s.f. 0.58)  traps: 0.29 half-wave
  sw-f1  344.8  (3 s.f. 345)  traps: 689.7 forgot-2 · 0.0029 inverted-ratio
  sw-f3  1034  (3 s.f. 1030)  traps: 689.6 wrong-harmonic · 344.8 same-value
  sw-nodes  4  (3 s.f. 4)  traps: 3 forgot-end · 2 forgot-end
  sw-tight  689.7  (3 s.f. 690)  traps: 1379 linear-tension · 344.8 same-value
  sw-con  5  (3 s.f. 5)  traps: 1 subtracted
  sw-des  1  (3 s.f. 1)  traps: 5 added
  kc-sw-1  120  (3 s.f. 120)  traps: 1333 divided
  kc-sw-3  300  (3 s.f. 300)  traps: 600 forgot-2
  fh-lambda  2.922  (3 s.f. 2.92)  traps: 0.3423 inverted-ratio · 40270 multiplied
  fh-angle  6.667  (3 s.f. 6.67)  traps: 0.15 inverted-ratio
  fh-revs  2.174  (3 s.f. 2.17)  traps: 11.5 multiplied · 0.46 inverted-ratio
  fh-clicks  117.4  (3 s.f. 117)  traps: 2.174 forgot-points · 24.84 divided
  fh-clicks-36  78.26  (3 s.f. 78.3)  traps: 117.4 wrong-hub
  fh-faster  234.8  (3 s.f. 235)  traps: 117.4 same-value
  fh-db  60  (3 s.f. 60)  traps: 6 forgot-10 · -60 inverted-ratio
  fh-db-two  63.01  (3 s.f. 63)  traps: 120 added-db · 60 same-value
  fh-db-ten  70  (3 s.f. 70)  traps: 600 added-db · 60 same-value
  fh-db-ratio  100  (3 s.f. 100)  traps: 20 linear-db · 1.333 ratio-of-db
  fh-dop-app  241.9  (3 s.f. 242)  traps: 228.1 doppler-reversed · 234.8 same-value
  fh-dop-rec  228.1  (3 s.f. 228)  traps: 241.9 doppler-reversed · 234.8 same-value
  kc-fh-2  108  (3 s.f. 108)  traps: 3 forgot-points
  kc-fh-3  85  (3 s.f. 85)  traps: 6500 added-db · 165 linear-db
WORKED
  240 N -> 240 | 0.314 s -> 0.3142 | 3.18 Hz -> 3.183 | 2.4 J -> 2.4 | 3.0 Hz -> 3 | 3.0 m/s -> 3 | 1.5 J -> 1.5 | 220 m/s -> 220 | 300 m/s -> 300 | 360 Hz -> 360 | 0.500 m -> 0.5 | 96 Hz -> 96 | 40 dB -> 40 | 167 Hz -> 167.2 | 136 Hz -> 136
SHEETS
  p-bn-period: 42 items; first 30 kg, 6000 N/m = 0.4443; last 60 kg, 16000 N/m = 0.3848
  p-bm-drive: 49 items; first 0.5 m at 2 m/s = 4; last 2 m at 8 m/s = 4
  p-sw-f1: 40 items; first L 0.24 m, 800 N, 0.02 kg/m = 416.7; last L 0.32 m, 1400 N, 0.025 kg/m = 369.8
  p-fh-clicks: 48 items; first 18 points, 2 m/s, 2.2 m = 16.36; last 54 points, 12 m/s, 2.3 m = 281.7
FINAL
  f-bn-k: A 450 N, 0.03 m -> 15000 | B 720 N, 0.06 m -> 12000 | C 400 N, 0.025 m -> 16000 | D 990 N, 0.055 m -> 18000
  f-bn-period: A 45 kg, 12000 N/m -> 0.3848 | B 25 kg, 8000 N/m -> 0.3512 | C 60 kg, 12000 N/m -> 0.4443 | D 50 kg, 18000 N/m -> 0.3312
  f-bn-energy: A 12000 N/m, 0.025 m -> 3.75 | B 8000 N/m, 0.04 m -> 6.4 | C 15000 N/m, 0.022 m -> 3.63 | D 10000 N/m, 0.035 m -> 6.125
  f-bm-drive: A 1.2 m at 4.2 m/s -> 3.5 | B 0.75 m at 4.5 m/s -> 6 | C 1.5 m at 3.3 m/s -> 2.2 | D 0.9 m at 6.3 m/s -> 7
  f-bm-res: A 40 kg, 12000 N/m, 1.2 m -> 3.308 | B 50 kg, 10000 N/m, 0.8 m -> 1.801 | C 30 kg, 14000 N/m, 1.1 m -> 3.782 | D 45 kg, 9000 N/m, 1.5 m -> 3.376
  f-bm-damp: A 8 J, keeps 0.5, 3 cycles -> 1 | B 5 J, keeps 0.3, 2 cycles -> 0.45 | C 10 J, keeps 0.7, 2 cycles -> 4.9 | D 4.8 J, keeps 0.25, 2 cycles -> 0.3
  f-sw-speed: A 320 Hz, 0.5 m -> 160 | B 275 Hz, 0.6 m -> 165 | C 450 Hz, 0.4 m -> 180 | D 360 Hz, 0.75 m -> 270
  f-sw-f1: A L 0.28 m, 900 N, 0.025 kg/m -> 338.8 | B L 0.3 m, 1100 N, 0.025 kg/m -> 349.6 | C L 0.26 m, 1000 N, 0.022 kg/m -> 410 | D L 0.32 m, 1200 N, 0.027 kg/m -> 329.4
  f-sw-interf: A 4 mm + 2.5 mm, in of step -> 6.5 | B 3.5 mm + 1.5 mm, out of step -> 2 | C 2.2 mm + 1.8 mm, in of step -> 4 | D 5 mm + 3 mm, out of step -> 2
  f-fh-clicks: A 36 points, 6 m/s, 2.3 m -> 93.91 | B 54 points, 4 m/s, 2.2 m -> 98.18 | C 24 points, 8 m/s, 2.3 m -> 83.48 | D 40 points, 5.5 m/s, 2.25 m -> 97.78
  f-fh-db: A 0.0000032 W/m² -> 65.05 | B 2.5e-7 W/m² -> 53.98 | C 5e-8 W/m² -> 46.99 | D 0.00004 W/m² -> 76.02
  f-fh-dop: A 200 Hz, 12 m/s, app -> 207.3 | B 180 Hz, 8 m/s, rec -> 175.9 | C 250 Hz, 15 m/s, app -> 261.4 | D 150 Hz, 10 m/s, rec -> 145.8
Checks: 2473 passed, 0 failed.
```

## A11. Sources

The brief's verified facts used here (accessed 2026-12-14 unless shown):

| # | Used for | Source |
|---|---|---|
| F1 | Hooke's law (Lesson 1) | OpenStax, *College Physics 2e*, §16.1: https://openstax.org/books/college-physics-2e/pages/16-1-hookes-law-stress-and-strain-revisited |
| F2 | period and frequency (Lessons 1, 3) | OpenStax, *College Physics 2e*, §16.2: https://openstax.org/books/college-physics-2e/pages/16-2-period-and-frequency-in-oscillations |
| F3 | the spring-mass period, SHM graphs, the car-suspension example (Lesson 1) | OpenStax, *College Physics 2e*, §16.3: https://openstax.org/books/college-physics-2e/pages/16-3-simple-harmonic-motion-a-special-periodic-motion |
| F4 | energy in SHM (Lesson 1) | OpenStax, *College Physics 2e*, §16.5: https://openstax.org/books/college-physics-2e/pages/16-5-energy-and-the-simple-harmonic-oscillator |
| F5 | damping types (Lesson 2) | OpenStax, *College Physics 2e*, §16.7: https://openstax.org/books/college-physics-2e/pages/16-7-damped-harmonic-motion |
| F6 | resonance (Lesson 2) | OpenStax, *College Physics 2e*, §16.8: https://openstax.org/books/college-physics-2e/pages/16-8-forced-oscillations-and-resonance |
| F7 | wave properties, v = fλ, wave types (Lesson 3) | OpenStax, *College Physics 2e*, §16.9: https://openstax.org/books/college-physics-2e/pages/16-9-waves |
| F8 | interference and standing waves (Lesson 3) | OpenStax, *College Physics 2e*, §16.10: https://openstax.org/books/college-physics-2e/pages/16-10-superposition-and-interference |
| F9 | sound as a pressure wave (Lessons 3, 4) | OpenStax, *College Physics 2e*, §17.1: https://openstax.org/books/college-physics-2e/pages/17-1-sound |
| F10 | the speed of sound, hearing range, pitch (Lesson 4) | OpenStax, *College Physics 2e*, §17.2: https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength |
| F11 | decibels and context levels (Lesson 4) | OpenStax, *College Physics 2e*, §17.3: https://openstax.org/books/college-physics-2e/pages/17-3-sound-intensity-and-sound-level |
| F12 | the Doppler effect and its worked example (Lesson 4) | OpenStax, *College Physics 2e*, §17.4: https://openstax.org/books/college-physics-2e/pages/17-4-doppler-effect-and-sonic-booms |
| F13, F14 | the MTB vibration study (Lesson 2 hook) | P. W. Macdermid, P. W. Fink, S. R. Stannard, "Transference of 3D accelerations during cross country mountain biking", *Journal of Biomechanics* 47(8):1829–1837 (2014), DOI 10.1016/j.jbiomech.2014.03.024: https://pubmed.ncbi.nlm.nih.gov/24735505/ |
| F15 | sag's definition and method (Lesson 1) | F. Anderson, "How to set your suspension sag…", BikeRadar, 20 Nov 2024: https://www.bikeradar.com/advice/workshop/how-to-set-your-suspension-sag |
| F16 | spoke pitch and the truing caution (Lesson 3) | J. Allen, "Check Spoke Tension by Ear", Sheldon Brown: https://www.sheldonbrown.com/spoke-pitch.html |
| F17 | the spoke pitch equation (Lesson 3) | J. Allen, "Spoke pitch equation": https://bikexprt.com/bicycle/pitcheqn.htm |
| F18 | engagement angle (Lesson 4) | one maker's engagement-angle page: https://www.dtswiss.com/en/wheels/wheels-technology/engagement-angle-technology (no maker named in the lab) |
| F19 | engagement points and the clicking sound (Lesson 4) | P. Norman, "Freehubs: everything you need to know", BikeRadar, 4 Aug 2023: https://www.bikeradar.com/advice/buyers-guides/freehubs |
| F20–F22 | careers | O*NET OnLine: [17-3027.00](https://www.onetonline.org/link/summary/17-3027.00), [17-2141.00](https://www.onetonline.org/link/summary/17-2141.00), [49-3091.00](https://www.onetonline.org/link/summary/49-3091.00) (accessed 2026-12-04, reused) |

**Standards:** AP Physics 1 (https://apcentral.collegeboard.org/courses/ap-physics-1/course) and AP Physics 2 (https://apcentral.collegeboard.org/courses/ap-physics-2/course) course pages, and NGSS [HS-PS4-1](https://www.nextgenscience.org/pe/hs-ps4-1-waves-and-their-applications-technologies-information-transfer), all read 2026-12-14.

**Reference text for the lab's `REFS`:** OpenStax *College Physics 2e*, chapters 16 (Oscillatory Motion and Waves) and 17 (Physics of Hearing), cited only (CC BY-NC-SA 4.0: no text or figures copied), plus the Macdermid, Fink and Stannard study. The implementer records the section links.

---

# PART B: IMPLEMENTATION REQUIREMENTS

## B1. Placement

- **Lab:** id `good-vibrations`, route `learning-lab/good-vibrations/`, on the kit's mission shell (`mountMissions`). Root class `.gv`. MTB styling.
- **Sport:** MTB (no `sport` field). It's listed first on the four MTB Physics Unit 10 topic pages and becomes the Unit 10 card on the Physics course page.
- **Home topic:** `phys1.oscillations` (the fork as a spring and a mass is the unit's signature).
- **Each topic → its lesson route** (none is a shell route: `start`, `board`, `missions`, `final`, `extension`, `report`):

| Topic | Route |
|---|---|
| `phys1.oscillations` | `learning-lab/good-vibrations/#bounce` |
| `phys1.damping-and-resonance` | `#bumps` |
| `phys1.waves` | `#spokes` |
| `phys1.sound` | `#buzz` |

- **Topic hooks:** unchanged.
- **Hot Rotor:** nothing changes in it.

## B2. Reuse

- **The kit:** the mission shell (`missions.js`), `ask.js` question types (quantity, number, choice, written), hints, practice sheets, the final, the artifact and the report; `kinematics.js` (`G`); `controls.js`; `dom.js` (`el()`, `svg()`); `energybars.js` for the bounce's energy strip; `plot.js` for the traces and the resonance curve; the floating calculator; Lock In; Fresh start.
- **No change to `quantity.js`:** every kind the lab needs exists. The kit's time example ("e.g. 0.40 s") sits inside `bn-period`'s window, so the lab shows its own time example there ("a time, e.g. 12.5 s"), the way Hot Rotor's `ALT_EXAMPLES` handles pressure. The lab's tests check every key against both examples.
- **Kit change: a new pure module, `lesson-kit/waves.js`:**
  - constants: `SPEED_OF_SOUND_20C` (343), `I0` (10⁻¹²)
  - `springForce`, `springRate`, `staticCompression`, `sagPercent`, `angularFrequency`, `period`, `frequency`, `positionAt`, `velocityAt`, `accelerationAt`, `maxAcceleration`, `springEnergy`, `maxSpeed`, `kineticAt`, `energyAfterCycles`, `amplitudeAfterCycles`, `drivingFrequency`, `drivingPeriod`, `resonanceSpeed`, `drivenAmplitude` (drawing only), `waveSpeed`, `stringWaveSpeed`, `harmonicFrequency`, `harmonicWavelength`, `nodeCount`, `superpose`, `engagementAngle`, `turnsPerSecond`, `clickFrequency`, `decibels`, `intensityFromDecibels`, `dopplerSource`
  - it names no lab (check-site) and gets its own unit test (`scripts/test-waves.mjs`)
- **Lab-only logic (`logic/`):** the test bike's numbers (front mass, spring, travel, bounce, damper share, bumps, spoke, circumference, hubs, sound intensity), the question bank and the alternative time example.
- **Reference labs:** Hot Rotor (mission shell, quantity items, `ALT_EXAMPLES`, the say() helper) and Speed Without Pedals (energy strips).

## B3. Interactive activity requirements

| Interactive | Controls (and keyboard) | Live updates | Computed from the model | Presets | Graded? | Reduced motion |
|---|---|---|---|---|---|---|
| **Bounce bench** (L1) | spring 6,000–16,000 N/m; front mass 30–60 kg; push depth 10–40 mm (sliders, arrow keys); "let go" (button or Space); a "sag" view | the fork moves; position, velocity and acceleration traces; an energy strip; a travel ruler (ticks every 20 mm) | `waves.js` | the test bike (40 kg, 10,000 N/m, 30 mm); heavier front; stiffer spring | no | the three traces drawn at once, no motion |
| **Bump bench** (L2) | speed 1–8 m/s; spacing 0.5–2.0 m; damping none / light / critical / heavy; a "three dampers" view | the wheel rolling over bumps; the fork's trace; the resonance curve with a dot at the current speed; three unlabelled damping traces | `waves.js` (`drivenAmplitude` for the curve's shape, labelled "model shape") | 1.0 m bumps at 2.5 m/s; at 5.0 m/s | no | static traces and curve |
| **Spoke bench** (L3) | tension 500–2,000 N; length 0.24–0.32 m; harmonic 1 / 2 / 3; "Hear it"; interference strip: two pulse heights 1–4 mm, crest or trough, "send" | the standing wave with node dots and antinode rings; the pulses passing and their sum | `waves.js` | the model spoke; four times the tension | no | the standing wave's envelope drawn still; the pulses' before, overlap and after drawn side by side |
| **Freehub bench and pass bench** (L4) | points 18 / 24 / 36 / 54; speed 1–12 m/s; circumference 2.20 / 2.30 m; "Hear it"; hubs 1–10 on the sound meter; pass speed 0–15 m/s; "ride past" (button or Space) | a turning ratchet with click marks (slowed on screen); a dB bar (ticks every 10 dB); wavefront circles bunched ahead and spread behind; a pitch line | `waves.js` | 54 points at 5 m/s; 36 points; 10 m/s pass | no | a still diagram of the clicks; the wavefronts drawn once |

- **"Hear it":** an optional button on the spoke and freehub benches. It plays a short (1 s), quiet tone or click train at the model's frequency through the Web Audio API, starts only when pressed, never autoplays, can be stopped at once, and is muted while Lock In plays. It says "Optional. Turn your volume down first." Every question can be answered without it, and disclaimer 4 sits beside it. Frequencies above 2,000 Hz aren't played.
- Every drawing is from the model, and no drawing decides a result. **No bench prints a number a question asks for:** traces, bars, rulers, curves and wavefronts have gridlines or ticks, never value labels. Each bench states its model beside it, e.g. "Model front 40 kg · spring 10,000 N/m, a model value · no damping on this bench · g = 9.8 m/s²".

## B4. Progress, XP and reporting

- **Question kinds** (`good-vibrations:<kind>`, lowercase): every id in A7, the practice kinds `p-bn-period`, `p-bm-drive`, `p-sw-f1`, `p-fh-clicks`, and the 12 final ids.
- **Skills:** each kind maps to the full skill id of its A7 "Skill" column (`phys1.<topic>.<skill>`).
- **Practice keys:** generated sheets get a question key (their numbers), so new numbers count as new questions.
- **`content/classes/activities.mjs`:** a `GOOD_VIBRATIONS` map and the activity entry (type `lab`, status `live`, access `public`, home `phys1.oscillations`, route, summary, objectives, stages for the four routes, minutes '3 hours (4 lessons)', tracking `{ gameId: 'good-vibrations', questions: GOOD_VIBRATIONS }`). Then `build-classes.mjs` and `build-catalog.mjs`.
- **`supabase/rewards.sql`:** a `reward_activities` row for `good-vibrations` ('Good Vibrations', 'lab', 'phys1'), and `('good-vibrations.final', 'good-vibrations', 'Good Vibrations: Ride Tester', array[the 12 final ids])` in `reward_assessments`.
- **`scripts/check-site.mjs`:** the `LABS` entry (`course: 'phys1'`), the B6 disclaimers, the topic → lesson link check for all four routes, the kit-coupling list, and `waves.js` in the kit list.
- **Knowledge base:** `build-knowledge-base.mjs`, and a row in `curriculum/mtb-research/used-concepts.md` (the fork as a spring and mass, bump resonance; spokes as standing waves; freehub pitch, decibels and Doppler), marking Unit 10 covered and moving "wheels, rotation and tire contact" off the not-yet-used list for spokes and freehubs.
- **The report:** accuracy by lesson, slips by misconception (grouped: springs and sag · period and frequency · graphs and energy · damping · resonance · waves · standing waves and interference · pitch · decibels · Doppler), the written answers, and buttons to revisit. Slips appear once, grouped.

## B5. Visual and accessibility requirements

- **Palette:** the site's dark lab palette. Damping types, harmonics and wavefronts are told apart by line style and labels, never colour alone.
- **Art:** original line drawings: a fork on a test stand (coil and mass), a front wheel over bumps, a spoke between hub and rim, a hub ratchet with pawls, a top view of a rider passing a listener. No photos and no brand names, so no licensing question.
- **Sound:** "Hear it" is optional and never needed (B3); the lab works fully with sound off.
- **Units in answer boxes:** each quantity box has a visible hint of the expected kind; each number box names its unit beside it ("%", "dB", "nodes", "times").
- Everything else per `teaching-framework.md` §5: keyboard, labels, `aria-live` feedback, reduced motion, 390 px with no sideways scroll (wide drawings scroll inside their own box), 44 px targets, drawing labels at least 13 px at 390 px; each bench has a text description.

## B6. Disclaimers to enforce

check-site must find all five strings, word for word, in the lab (straight apostrophes):
1. "Spring rates, sag, masses and hub figures here are model numbers for physics. They aren't recommended settings, and the lab gives no suspension or wheel setup advice."
2. "Never adjust a real fork, shock or wheel from this lab; that work belongs to a trained mechanic following the maker's instructions."
3. "Riding speeds over bumps are model values for the physics, not riding advice."
4. "Sound levels are given for context. This isn't hearing-health advice."
5. "The team and its people are fictional."

**Where:**
- Disclaimer 1: the opening screen, Lesson 1 (beside the sag items) and the Test Sheet.
- Disclaimer 2: Lessons 1 and 3, and the Test Sheet.
- Disclaimer 3: Lesson 2 (the bump bench) and the Test Sheet.
- Disclaimer 4: Lesson 4 (beside every decibel item and the sound meter), beside each "Hear it" button, and on the Test Sheet.
- Disclaimer 5: the opening screen and the Test Sheet.
- **The truing caution** (from F16), on the spoke bench and the Test Sheet, also enforced: "Spoke pitch here is physics. A wheel isn't trued by matching notes; that's a trained mechanic's job."

## B7. Acceptance criteria

1. Every A10 value is recomputed by `scripts/test-good-vibrations.mjs` from the lab's model through `waves.js`, and matches the A10.1 script's independent formulas.
2. Every question in every lesson, practice sheet and final round is well formed: it accepts its own answer (typed with a unit where it has one, and at its three-figure rounding), rejects every trap with the right code, and no trap sits in the answer's window.
3. Units: `bn-k` accepts 12,500 N/m, 12.5 N/mm and 12.5 kN/m; `bn-sag-mm` accepts 39.2 mm, 3.92 cm and 0.0392 m; `sw-period` accepts 4.00 ms and 0.004 s; `fh-revs` accepts 2.17 rev/s, 2.17 Hz and 130 rpm; `bm-res-speed` accepts 2.52 m/s and 9.07 km/h; "2.52 s" for `bn-freq` is `wrong-unit`.
4. `waves.js` has unit tests, and every existing kit suite still passes. `quantity.js` is unchanged.
5. All 18 unit skills are tracked: `questionKinds()` covers every skill in A2, and `activities.mjs` maps every kind.
6. The four MTB topic pages link to the four routes, Good Vibrations first; the Physics course page's Unit 10 card is Good Vibrations.
7. No bench shows a number a question asks for (B3), and no hint prints its own answer.
8. The five disclaimers and the truing caution appear where B6 says, and check-site enforces them.
9. "Hear it" never plays without a press, stops at once, stays at or under 2,000 Hz, and no item needs it.
10. The final: 12 items, four rounds with A10's numbers, pass at 10 of 12 first tries; the `good-vibrations.final` row lists the 12 ids.
11. The Test Sheet prints on one Letter page in black from saved answers, with no recalculation.
12. The kit names no lab (check-site); no brand name appears anywhere in the lab, and the study is named only as a source.
13. `node scripts/check-site.mjs` and every offline suite pass.
14. Accessibility: every interactive works by keyboard; feedback is announced; reduced motion shows static frames; no sideways page scroll at 390 px; touch targets ≥ 44 px.

## B8. Non-goals

- **Not setup advice:** no sag targets, spring choices, damper settings or "clicks" (disclaimer 1). The 24.5% is a physics answer.
- **Not mechanical advice:** no fork, shock or wheel service, and no truing or tensioning by ear (disclaimer 2, the truing caution).
- **Not riding advice:** no speeds to ride or avoid on real bumps (disclaimer 3).
- **Not health advice:** no safe-listening levels (disclaimer 4).
- **Not product claims:** no hub, fork or spoke is rated or compared by name; engagement points are numbers from the sources.
- **No damping formula, beats, sound in other media, sonic booms or a moving listener:** they're outside this unit's skills or the brief's facts.
- **No suspension decay fitting, sag inequalities or damper fluid flow** (Suspension & Systems Lab, Race-Day Workshop, Glacier to Valley).

---

## Open questions for the owner (Gate B)

1. **The name:** "Good Vibrations" (owner's choice, 2026-12-14), with Halden Test Works, Noor Castell (they/them) and Teo (he/him), the **Test Sheet** artifact and the **Ride Tester** final badge. OK?
2. **New model values:** a 30 mm bounce; a damper that keeps 40% of the energy each cycle; a 60 kg heavier front and a 15,000 N/m stiffer spring; a spoke at 1,000 N and 0.0250 kg/m (345 Hz); one hub at 60 dB; the pass at 10 m/s with the hub's 235 Hz. OK?
3. **"Hear it":** an optional, quiet, press-to-play tone on the spoke and freehub benches (B3). Keep it, or leave sound out?
4. **The kit change:** a new `lesson-kit/waves.js`; no change to `quantity.js` (the lab shows its own time example where the kit's 0.40 s would give `bn-period` away). OK?
5. **The final covers 12 of 18 skills,** 3 per lesson, with a pass of 10 of 12 (83%). The six left out are concept skills tracked in their lessons. OK?
6. **The Unit 10 card** on the Physics course page becomes Good Vibrations. OK?

---

## Addendum 1: review fixes (approved 2026-12-14)

**Approved in chat:** "approve all fixes, delete the orphaned lab pages". The fixes come from `lesson-specifications/reports/physics-u10-oscillations-waves-and-sound-review.md`.

The changed text above is marked *(Addendum 1)*. The A10.1 script and its printed A10.2 output carry the new round D numbers.

**Spec changes:**

| Review # | Section | Change |
|---|---|---|
| I1 | A7 `bm-res-speed` | Hint 2 "Set it to 2.52." → "v = f × d: speed is frequency times spacing." The solution adds: "Over 1.0 m bumps the number stays the same; the unit changes from Hz to m/s." |
| I2 | A9, A10 (final round D, `f-bm-damp`) | 4.0 J, keeps 0.25, 2 cycles → 0.250 J becomes **4.8 J, keeps 0.25, 2 cycles → 0.300 J** (traps: one-step 1.2 J, multiplied 2.4 J), so the answer no longer equals the given fraction or a hint. |

**Build-only fixes** (no spec change): N1, the sound note no longer repeats right after the decibel items or after Lesson 4's knowledge check; N2, the unused fiction note is removed from the model; N3, the kit's quantity answers read spelled-out unit names (joules, newtons, hertz, metres, seconds…).

