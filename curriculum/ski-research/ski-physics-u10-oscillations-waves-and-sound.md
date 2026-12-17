---
slug: ski-physics-u10-oscillations-waves-and-sound
sport: ski
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate A): "approve all 11 concepts, use Cinder Peak", in answer to the summary listing the recommended concept for each unit. The recommended concept is approved, set at Cinder Peak (the fictional mountain and terrain park of Soft Landings).'
---

# Research brief: Mathlete Ski, Physics Unit 10, Oscillations, Waves, and Sound

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/ski-research/README.md` (areas, source examples and limits). Written 2026-12-16 for the Mathlete Ski Physics course (`product-specs/skiPhysicsCourse.md` §3: "**Chatter:** ski vibration, damping and resonance; a wave on a lift cable"). The owner was away; every decision they need to make is in §11.

## 1. Scope

- **Course and unit:** Physics, Unit 10: Oscillations, Waves, and Sound (`curriculum/course-map/physics.md`).
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Springs and Simple Harmonic Motion (`phys1.oscillations`) | `restoring-force` (Hooke's law), `spring-rate` (spring rate and sag from force and compression), `period-frequency` (period and frequency of a spring-mass system), `shm-graphs` (x, v, a graphs), `energy-in-shm` (spring and kinetic energy through an oscillation) |
| Damping and Resonance (`phys1.damping-and-resonance`) | `damping`, `damping-types` (under-, critically, over-damped from graphs), `driving-frequency` (from speed and bump spacing), `resonance` |
| Wave Properties (`phys1.waves`) | `wave-properties`, `wave-speed` (v = fλ, T = 1/f), `wave-types` (transverse, longitudinal), `interference`, `standing-waves` (nodes, antinodes) |
| Sound (`phys1.sound`) | `sound-waves` (longitudinal pressure wave), `pitch-frequency` (frequency from a repeating event), `decibels`, `doppler` |

- **Course-map Ski hooks** (classroom scenarios, not facts): flex a ski and let it go (oscillations); skis chatter on hard snow when bumps match the ski's natural frequency (damping and resonance); pluck a lift cable and a wave travels along it (waves); a snowmobile's Doppler shift (sound). The recommended concept uses all four.
- **Already covered in this sport by:** nothing yet. MTB covers all four topics with **Good Vibrations** (`learning-lab/good-vibrations/`): context, not coverage.

## 2. Scenarios to avoid

- **Ski used concepts** (`ski-research/used-concepts.md`):
  - **Carve Lab** (sidecut, turn radius, edge angle, carved-turn forces). This brief also studies the ski as a piece of equipment, but as a *vibrating beam*, not its sidecut geometry or turning forces. No sidecut, radius or edge-angle maths.
  - **Lift Line** (Algebra 1 U3: lift profile, tower survey, grade, cable *speed* and hourly capacity). The recommended concept uses the haul rope only as a stretched string carrying a transverse wave (√(T/μ), standing waves between towers). It doesn't use cable speed, capacity or the tower profile. The runner-up (chair swing) is closer to Lift Line and is scored lower on repetition for that reason.
  - **Soft Landings** (Physics U5, landing impact): not close.
  - **Planned Ski Lab tools:** none is close.
- **"Not yet used"** (`used-concepts.md`): the recommended concept comes from **ski length, flex and fit** (the flex part only; no fit, length or selection advice).
- **MTB Good Vibrations, the same unit** (a fork as a spring and mass on a test stand; bumps at a spacing driving it; a spoke's standing waves; a freehub's buzz and its Doppler shift). The Ski concept is deliberately not "suspension on snow":
  - **The oscillator is the ski itself,** a beam clamped at the binding and released, measured by a real published test method (F12) with real published frequencies (F13, F16, F19). Good Vibrations used a model fork on a model spring.
  - **Damping is quantitative and real:** a published half-life with and without a vibration absorber (F14). Good Vibrations showed damping types only qualitatively.
  - **Standing waves on a beam are not harmonic.** A ski's measured modes (≈ 11, 41, 99, 189 Hz, F19) are not 1 : 2 : 3 like a spoke's. Students compare the beam with a string (the lift's haul rope), which *is* harmonic (F7). Good Vibrations had the spoke only.
  - **Sound comes from the mountain, not the bike:** the ski's audible ring, measured noise of real mountain machines in dBA (F28) and the Doppler shift of a passing grooming machine or snowmobile.
  - **Driving frequency** keeps the same formula (f = v/d), unavoidable for the skill, but with the measured on-snow speeds (F17) and the ski's own resonance band (F16).

## 3. Candidate applications (at least five)

**Variety:** five candidates from five areas of skiing (2 equipment design, 3 mountain operations, 1 snow and mountain science, 4/6 racing, freestyle and parks, 3/8 operations and the industry). Candidate 1 is from the "Not yet used" list (ski length, flex and fit).

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 (tier, or "none found") | Repetition risk |
|---|---|---|---|---|---|
| 1 | **Chatter: a ski vibration test day.** A ski clamped at the binding and its tip released (the standard free-oscillation test): Hooke's law, period from timing 30 swings, x/v/a graphs, energy. Half-life with and without a vibration absorber; damping types; snow ripples at a spacing and a speed driving the ski near its 10–13 Hz mode. The ski's measured modes as standing waves on a beam, against the lift haul rope as a string (√(T/μ), harmonics). Sound: the ski's tap-test ring, mountain machines in dB, a passing groomer's Doppler shift. | 2 equipment design (+3 for the haul rope and the machines) | all 18 | **A:** Schwanitz et al. 2018 (absorber, ISO 6267 method, f₁ and half-life); Supej et al. 2018 (ski eigenfrequencies, on-snow speeds and vibration bands); Rice et al. 1994 ISSW (measured mode frequencies); OpenStax. **B:** rope makers' mass-per-metre tables; a resort-noise thesis. | ski flex is "not yet used"; must be kept apart from MTB's suspension (§2) |
| 2 | **Lift line swing: chairs and the haul rope.** A chair as a pendulum (period from hanger length), a chair bounce at loading, damping of swing by rope tension, resonance when vortex shedding matches a cabin's natural frequency, transverse waves on the haul rope between towers, lift noise in dB. | 3 mountain operations | SHM (pendulum period), damping, resonance, waves, standing waves; weak on `spring-rate`, `energy-in-shm`, `pitch-frequency`, `doppler` | **A:** BC Safety Authority investigation (tension, chair swing, rope data); OpenStax pendulum. **B:** TU Wien study via ScienceDaily (resonance in calm air); rope makers' tables. | Lift Line already uses the chairlift (used once); a real incident report is sensitive |
| 3 | **Avalanche infrasound.** Avalanches give off low-frequency sound; an array of microphones on a road corridor times its arrival; wavelengths of infrasound, v = fλ, why it travels far. | 1 snow and mountain science (7 as context) | waves, sound, v = fλ; nothing for SHM, damping or resonance | **A:** Colorado DOT 1997 report (0.5–5 Hz, seen in search summary only); ISSW 2013 detection paper (search summary) | not used; sits right on the "no snow-safety decisions" limit |
| 4 | **Mogul rhythm.** Evenly spaced moguls drive a skier's legs at f = v/d; legs as springs; resonance. | 4 racing and events / 6 freestyle | driving frequency, resonance, some SHM; little on waves or sound | **A:** FIS "Moguls 101" (uniformly spaced moguls, 235 ± 35 m, 28° ± 4°, gates 8–12 m apart); **no** source for mogul spacing (Wikipedia only) | not used; legs-as-springs would be technique territory |
| 5 | **Sound of the mountain.** Snowmaking guns, groomers and lifts measured in dBA; why fresh snow makes a slope quiet; a snowmobile's Doppler shift. | 3 mountain operations / 1 snow science | sound and decibels well; waves partly; nothing for SHM or damping | **B:** Radman 2012 CSU thesis (dBA of snowmaking, groomers, lifts). Snow absorption: a news quote and older papers not read. | not used; snowmaking *water and energy* is on the "not yet used" list, noise is a different angle |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 5 | 4 | 4 | 5 | **23** |
| 2 | 4 | 4 | 3 | 4 | 4 | **19** |
| 3 | 2 | 3 | 5 | 4 | 3 | 17 |
| 4 | 3 | 2 | 5 | 4 | 4 | 18 |
| 5 | 2 | 3 | 4 | 3 | 4 | 16 |

Scoring notes: candidate 1 loses a point on repetition because its *structure* (a test bench, bumps, sound) parallels Good Vibrations, though its oscillator and sources are new (§2); it loses one on engagement because "chatter" and "damp skis" are talked about mostly by freeriders and racers, not in the park. Candidate 3's "math is necessary" is 2 because it can't touch half the unit (SHM, damping, resonance).

**Pass 2 (deep sourcing):** candidates 1 and 2. Their facts are in §5.

**Why the others were set aside:**
- **#3 Avalanche infrasound:** covers only two of four topics; its numbers were seen only in search summaries; and it sits on the Ski limit (avalanche material is context only). It could be a one-paragraph "real world" note in the sound lesson (§11).
- **#4 Mogul rhythm:** no Tier A or B source for mogul spacing, and modelling a skier's legs as springs drifts toward technique. A labelled bump spacing inside candidate 1 does the same physics.
- **#5 Sound of the mountain:** strong for one topic only. Its best source (F28) is folded into candidate 1's sound lesson.

## 4. Recommended application

**Chatter: a ski vibration test day** (candidate 1).

- **The student's role:** a test technician at a fictional ski workshop's test day at a fictional resort. The workshop's engineer wants to know why one ski "chatters" on hard snow and another stays calm, and the student answers with measurements.
- **The central question:** *why does a ski shake, when does the snow make it shake hardest, and what can you hear and measure of it?*
- **Why it's the strongest:** every topic has peer-reviewed ski data behind it (F12–F21), the test method is a real published one students can reproduce on screen (clamp, deflect 2.5 mm, release, time 30 swings: F12), and it's uniquely skiing's: no other Mathlete lab uses the ski as a vibrating beam. It also keeps the course map's lift-cable hook for waves without repeating Lift Line's speed and capacity maths.

**How it covers the topics:**
1. **Springs and SHM** ("the flex bench"):
   - The ski's forebody as a spring: tip force vs deflection, F = −kx, k in N/m (F1); a model k and a model effective mass (A1, A2). `spring-rate` and "sag": the tip's static deflection under a small test load, labelled a model, never a ski-flex rating.
   - Release from 2.5 mm (F12): T = 2π√(m/k), f = 1/T; find f from the time of 30 swings, the real method (F12), and compare with the measured 11.4–12.0 Hz (F13) and the "10 to 15 Hz" range (F15).
   - x, v, a graphs of the tip (F2); energy ½kX² traded with ½mv² and v_max = X√(k/m) (F3).
2. **Damping and resonance** ("the snow run"):
   - Half-life: the amplitude halves in 0.40 s without the absorber and 0.20 s with it (F14). Students find amplitude after n half-lives, and how many swings fit in one half-life.
   - Damping types from three traces (F4).
   - On snow: model ripples a distance d apart, ridden at speed v (speeds from F17), drive the ski at f = v/d (A4); resonance when that meets the ski's 10–13 Hz mode (F5, F16). The measured fact that strong on-snow vibration *wasn't* centred on the ski's eigenfrequencies (F16) keeps the model honest.
3. **Waves** ("the lift ride"):
   - Pluck the haul rope between two towers: a transverse wave (F6); v = √(T/μ) from a model tension and a published rope mass per metre (F7, F26, A6); v = fλ; standing waves with nodes at the towers, f₁ = v/2L, harmonics 2f₁, 3f₁ (F7).
   - Back on the bench: the ski's own measured modes, 10.9, 40.8, 99.1, 188.5 Hz (F19), as standing waves on a beam, with nodes the modal test locates (F18). Students find their ratios (1 : 3.75 : 9.1 : 17.3) and see that a beam isn't a string.
   - Interference: two pulses on the rope (crest + crest, crest + trough) (F7).
4. **Sound** ("the base area"):
   - Sound as a longitudinal pressure wave (F8); the ski's higher modes ring in the audible range (20–20,000 Hz, F9) while its first mode (≈ 11 Hz) is below it. Wavelength in air from v = fλ at 343 m/s (F9).
   - Pitch from a repeating event (`pitch-frequency`): the swings counted on the bench (30 in about 2.5 s) as a frequency; a model chatter rate on snow, v/d, as a pitch.
   - Decibels: real measured ranges for grooming machines (74–78 dBA), chairlift equipment (75–81 dBA) and snowmaking machines (83–116 dBA) (F28), compared with OpenStax's reference levels (F10); intensity ratios from dB differences.
   - Doppler: a grooming machine's or snowmobile's engine note passing at a model speed (F11, A8).

**Real data as context:** the absorber study (F13, F14), the on-snow vibration study (F16, F17) and the 1994 modal tests, which found skis from the same mould differing by over ten percent when cross-matched (F19) and that one manufacturer had damped out the first mode of a giant slalom ski entirely (F20).

## 5. Verified facts

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | Hooke's law F = −kx; k is in newtons per metre (N/m); "the larger the force constant, the greater the restoring force, and the stiffer the system." | *College Physics 2e*, §16.1 Hooke's Law: Stress and Strain Revisited, OpenStax, https://openstax.org/books/college-physics-2e/pages/16-1-hookes-law-stress-and-strain-revisited | A (peer-reviewed open textbook) | Eq. 16.1 and text | 2026-12-16 | CC BY-NC-SA 4.0: cite, don't copy text |
| F2 | T = 2π√(m/k) (Eq. 16.15) and f = (1/2π)√(k/m) (Eq. 16.16); "neither T nor f has any dependence on amplitude"; x(t) = X cos(2πt/T), v(t) = −v_max sin(2πt/T) with v_max = 2πX/T = X√(k/m), a(t) = −(kX/m) cos(2πt/T). Example 16.4: 900 kg car, k = 6.53×10⁴ N/m → f ≈ 1.36 Hz, T ≈ 0.738 s. | *College Physics 2e*, §16.3 Simple Harmonic Motion: A Special Periodic Motion, OpenStax, https://openstax.org/books/college-physics-2e/pages/16-3-simple-harmonic-motion-a-special-periodic-motion | A | Eq. 16.15, 16.16, 16.20–16.22; Example 16.4 | 2026-12-16 | — |
| F3 | ½mv² + ½kx² = ½kX² (Eq. 16.38); v_max = X√(k/m) (Eq. 16.42). | *College Physics 2e*, §16.5 Energy and the Simple Harmonic Oscillator, OpenStax, https://openstax.org/books/college-physics-2e/pages/16-5-energy-and-the-simple-harmonic-oscillator | A | Eq. 16.38, 16.42 | 2026-12-16 | No friction |
| F4 | Underdamped systems "overshoot and cross over one or more times"; critically damped return "as quickly as possible to its equilibrium position" (may overshoot once); overdamped "will reach equilibrium over a longer period of time". | *College Physics 2e*, §16.7 Damped Harmonic Motion, OpenStax, https://openstax.org/books/college-physics-2e/pages/16-7-damped-harmonic-motion | A | text | 2026-12-16 | Qualitative |
| F5 | "The natural frequency is the frequency at which a system would oscillate if there were no driving and no damping force."; "The phenomenon of driving a system with a frequency equal to its natural frequency is called resonance."; "the less the damping, the narrower the resonance"; greatest response "for the least amount of damping". | *College Physics 2e*, §16.8 Forced Oscillations and Resonance, OpenStax, https://openstax.org/books/college-physics-2e/pages/16-8-forced-oscillations-and-resonance | A | text | 2026-12-16 | — |
| F6 | v_w = fλ "holds for all types of waves"; transverse: "the disturbance is perpendicular to the direction of propagation"; longitudinal: "parallel". Example 16.8: crests 10.0 m apart, 5.00 s period → 2.00 m/s. | *College Physics 2e*, §16.9 Waves, OpenStax, https://openstax.org/books/college-physics-2e/pages/16-9-waves | A | text; Example 16.8 | 2026-12-16 | — |
| F7 | Pure destructive interference gives zero amplitude; nodes are "the points where the string does not move", antinodes the points of maximum amplitude; string fixed at both ends: λ₁ = 2L, f₁ = v_w/2L, harmonics are multiples of f₁; "The greater the tension, the greater v_w is and the higher the frequencies." | *College Physics 2e*, §16.10 Superposition and Interference, OpenStax, https://openstax.org/books/college-physics-2e/pages/16-10-superposition-and-interference | A | text | 2026-12-16 | The formula v = √(T/μ) is not quoted from this page: see A6 |
| F8 | Sound is "a disturbance of matter that is transmitted from its source outward"; compressions and rarefactions "move out as longitudinal pressure waves". | *College Physics 2e*, §17.1 Sound, OpenStax, https://openstax.org/books/college-physics-2e/pages/17-1-sound | A | text | 2026-12-16 | — |
| F9 | Speed of sound 331 m/s at 0 °C and 343 m/s at 20.0 °C; audible range "20 to 20,000 Hz"; "Perception of frequency is called pitch." | *College Physics 2e*, §17.2 Speed of Sound, Frequency, and Wavelength, OpenStax, https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength | A | text; Table 17.1 | 2026-12-16 | Cold-air speed for a ski hill is a modelling choice (A7) |
| F10 | β = 10 log₁₀(I/I₀), I₀ = 10⁻¹² W/m²; 2× intensity ≈ +3 dB, 10× = +10 dB. Table 17.2: 60 dB normal conversation; 70 dB noisy office or busy traffic; 90 dB inside a heavy truck; 100 dB siren at 30 m; 120 dB threshold of pain. | *College Physics 2e*, §17.3 Sound Intensity and Sound Level, OpenStax, https://openstax.org/books/college-physics-2e/pages/17-3-sound-intensity-and-sound-level | A | Eq. for β; Table 17.2 | 2026-12-16 | Context levels only; no hearing advice |
| F11 | Moving source: f_obs = f_s · v_w/(v_w ± v_s), minus "for motion toward the observer" (Eq. 17.20). Example 17.4: 150 Hz horn, 35.0 m/s, v_w = 340 m/s → 167 Hz approaching, 136 Hz receding. | *College Physics 2e*, §17.4 Doppler Effect and Sonic Booms, OpenStax, https://openstax.org/books/college-physics-2e/pages/17-4-doppler-effect-and-sonic-booms | A | Eq. 17.20; Example 17.4 | 2026-12-16 | Still air |
| F12 | Test method: following ISO 6267:1980, the ski's rear was clamped and the shovel free; "Free oscillations of the ski after release from 2.5 mm deflection were recorded"; the frequency was "retrieved from the time interval between 30 oscillations". Lab excitation was swept from 1 to 30 Hz. | Schwanitz S., Griessl W., Leilich C., Krebs R., Winkler B., Odenwald S., "The Effect of a Vibration Absorber on the Damping Properties of Alpine Skis", *Proceedings* 2(6):305 (2018), MDPI, https://www.mdpi.com/2504-3900/2/6/305 | A (peer-reviewed conference proceedings, open access) | §2.3 | 2026-12-16 | ISO 6267 itself not read; cited as the paper cites it |
| F13 | First natural frequency: 11.39 ± 0.14 Hz with the absorber active, 12.02 ± 0.06 Hz inactive; "Skis with an active UVO revealed a 5% lower 1st natural frequency". | same source as F12 | A | Table 1; §3.2 | 2026-12-16 | One ski model with one absorber; never a product claim in the lab |
| F14 | Half-life of the free oscillation: 0.204 ± 0.051 s with the absorber active, 0.399 ± 0.080 s inactive ("Half life divided in approximately half"); the abstract reports "reductions of 5% to 49% of bending vibrations" with the absorber activated. | same source as F12 | A | Table 1; §3.2; Abstract | 2026-12-16 | Lab test, not on snow |
| F15 | The first bending mode lies at "(10 to 15 Hz)"; "Control is limited if vibrations lead to a reduced effective length of the edge in contact with the snow."; "Coupled bending-torsion vibrations at the shovel are a severe problem." | same source as F12 | A | Conclusions; §1; Abstract | 2026-12-16 | Context for why vibration matters; no advice drawn from it |
| F16 | Whole-body vibration in alpine skiing: highest power spectral density at 1.5–8 Hz across all forms of skiing; a second band of about 8.5–35 Hz appeared only with skidding techniques; the peaks "were not centered on the ski's own eigenfrequencies (~10–13 Hz and ~40–50 Hz)" (as summarised from the Discussion). | Supej M., Ogrin J., Holmberg H.-C., "Whole-Body Vibrations Associated With Alpine Skiing: A Risk Factor for Low Back Pain?", *Frontiers in Physiology* 9:204 (2018), https://pmc.ncbi.nlm.nih.gov/articles/PMC5854839 | A (peer-reviewed journal) | Abstract; Results, "Whole-body vibrations" (Fig. 2); Discussion | 2026-12-16 | Boot-mounted accelerometers; the eigenfrequency wording came through a fetch summary: re-quote at the spec stage (§11) |
| F17 | Eight highly skilled ski instructors with five accelerometers and GNSS; accelerations sampled at 5 kHz; mean speed lowest for snow-plow swinging (4.8 m/s), highest for carved turns (13.3 m/s); a well-prepared groomed course at about −3 to −7 °C. | same source as F16 | A | Abstract; Methods; Results, "Speed and ground reaction forces" (Fig. 4) | 2026-12-16 | Speeds are context and model ranges, never targets; the paper's own health recommendations are not used (§10) |
| F18 | Modal test method: the ski "is clamped between the toe and the heal piece"; struck by an instrumented hammer with an accelerometer moved over 31 test points 5 inches apart on the forward half; software gives each mode's frequency, "percent of critical damping" and mode shape. | Rice B., Decker R., Shorthill R.W. (University of Utah), "Modal Analysis: A Dynamic Ski Test", *Proceedings of the 1994 International Snow Science Workshop*, Snowbird, Utah, pp. 606–616; record https://arc.lib.montana.edu/snow-science/item/1380, PDF https://arc.lib.montana.edu/snow-science/objects/issw-1994-606-616.pdf | A (published workshop proceedings, Montana State University archive) | pp. 607–608, Methods and Procedures | 2026-12-16 | Read from the scanned PDF's OCR text layer (extracted locally); spelling as printed |
| F19 | Slalom ski, "A-match" pair, modes 1–4 (left / right): 10.880 / 10.637 Hz; 40.806 / 40.673 Hz; 99.104 / 98.289 Hz; 188.549 / 183.957 Hz. Cross-matched A and C pairs from the same mould differed by "over a ten percent difference". | same source as F18 | A | p. 611, Frequency Table 1; p. 609 discussion | 2026-12-16 | OCR text: the table's layout is scrambled, so the spec author re-reads it against the scan (§11). Forward half of the ski only |
| F20 | "the manufacturers have damped out the entire first mode of the giant slalom ski, to gain more control at high speeds" (Table 1 shows 0.000 Hz for the GS ski's mode 1). | same source as F18 | A | p. 609; Frequency Table 1 | 2026-12-16 | One maker's skis in 1994 |
| F21 | A giant slalom ski with a bent tip: frequencies "only shift about one percent between the right and left ski". | same source as F18 | A | p. 609 | 2026-12-16 | Context |
| F22 | Citing Foss and Glenne: "the hardness of the snow affects the amplitude of the vibrations, but not the shape of the frequency response function"; "a highly active torsional mode is responsible for less edge control" (confirmed for snowboards). | Fuss F.K., "Vibrations Affecting Stability and Edge Control of Snowboards", *Applied Mechanics* 3(3):1052–1062 (2022), MDPI, https://www.mdpi.com/2673-3161/3/3/59 | A | §1; §4 | 2026-12-16 | A snowboard study citing the ski work; Foss and Glenne's paper itself wasn't read |
| F23 | Blue Chairlift, Crystal Mountain Resort (near Kelowna, BC): total tension 34,000 lb; counterweight 8,500 lb at a 4:1 ratio; carrier spacing 19.5 m; slope length 831 m (Appendix C; Appendix A gives 815 m); vertical rise 175 m; haul rope diameter 29 mm; Appendix A gives a design line speed of 2.54 m/s. | BC Safety Authority, *Blue Chairlift Deropement Investigation Report*, RPT 5103-00 (incident of 1 March 2014), https://files.technicalsafetybc.ca/v3/assets/bltdec2ded849740f4d/blt15fef064759b29c0/63326fb67eee1761b2cbaf99/blue_chair_deropement_investigation_report_june_26.pdf | A (public safety regulator) | Appendix A, Table A-1; Appendix C, Table 1 | 2026-12-16 | One 1998 fixed-grip lift; "total tension" isn't split per rope side (§11) |
| F24 | Tension is required so the haul rope stays on the sheaves and bull wheel, doesn't slip in braking, and so "passenger movement and loading will not result with unstable and bouncing carriers"; reduced tension "made the system more susceptible to chair swing"; the swing "was likely induced … by the normal loading and movement of passengers"; "Tension in the haul rope was insufficient to dampen the swing between towers #1 and #2." | same source as F23 | A | p. 4 Summary; p. 7 system description; Investigation | 2026-12-16 | A real incident with injuries: context only, gently, and only if the owner agrees (§10, §11) |
| F25 | TU Wien researchers measured lateral pendulum-like swinging of cabins, seen even in calm air, at about 2.0–3.0 m/s (normal speeds 4–6 m/s); "Particularly strong vibrations occur when the vortex shedding frequency is identical to the natural frequency of the cab." | "How Windproof Are Cable Cars?", Vienna University of Technology, via ScienceDaily (4 Jan 2008), https://www.sciencedaily.com/releases/2007/12/071216142011.htm | B (university press release) | text | 2026-12-16 | Bicable gondola cabins, not chairs; no frequencies given |
| F26 | Passenger hauling ropes, 6x17 SL / 6x19 SL / 6x26 WS table: 28 mm → 276 kg/100 m; 30 mm → 317 kg/100 m (labelled "Approximate values"). | ArcelorMittal Wire France, "Passengers ropeways: hauling ropes" data sheet, https://barsandrods.arcelormittal.com/repo/fanny/Passengers_Hauling%20ropes.pdf | B (manufacturer) | second table, rows 28 and 30 | 2026-12-16 | One maker's products; name no maker in the lab |
| F27 | The DeMoisy Express at Snowbasin (in service December 2023) uses a hoist rope "with a length of 4,900 meters, a diameter of 45 millimeters and a weight of 35.4 tons". | Teufelberger-Redaelli, *Passenger and Material Ropeways, Slope Winch Ropes* product folder (2025), https://a.storyblok.com/f/312698/6fb6aa6e2f/tbr-produktfolder_ropeways-25-04-23-en-web.pdf | B (manufacturer) | reference projects, "DeMoisy, USA" | 2026-12-16 | 35.4 t ÷ 4,900 m ≈ 7.2 kg/m is a calculation, not the source's figure |
| F28 | At one ski resort: eight snowmaking machines measured 83 dBA to 116 dBA; four snow grooming machines 74 dBA to 78 dBA; chairlift equipment 75 dBA to 81 dBA (sound level meter). | Radman A., *Noise characterization and exposure at a ski resort*, M.S. thesis, Colorado State University (2012), http://hdl.handle.net/10217/68145 (record: https://mountainscholar.org/handle/10217/68145) | B (university thesis) | Abstract | 2026-12-16 | The abstract gives no measurement distance, so the ranges are compared only as ranges; no hearing advice |
| F29 (runner-up) | Simple pendulum T = 2π√(L/g), valid "for angles less than about 15º"; "The period is completely independent of other factors, such as mass." | *College Physics 2e*, §16.4 The Simple Pendulum, OpenStax, https://openstax.org/books/college-physics-2e/pages/16-4-the-simple-pendulum | A | text | 2026-12-16 | — |
| F30 | Mechanical engineering technologists and technicians "Test machines, components, materials, or products to determine characteristics such as performance" and "Analyze test results in relation to design or rated specifications and test objectives". | *17-3027.00 Mechanical Engineering Technologists and Technicians*, O*NET OnLine (U.S. Department of Labor), https://www.onetonline.org/link/summary/17-3027.00 | A | Tasks | 2026-12-16 | US occupation |
| F31 | "Ski Lift Operator" is a sample title; task: "Provide assistance to patrons entering or exiting amusement rides, boats, or ski lifts". | *39-3091.00 Amusement and Recreation Attendants*, O*NET OnLine, https://www.onetonline.org/link/summary/39-3091.00 | A | Sample titles; Tasks | 2026-12-16 | US occupation |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The ski's forebody, clamped at the binding, acts as one linear spring at the tip: F = kx with one model k. | A beam's real bending stiffness profile | The standard test treats the clamped shovel as one free oscillator (F12); Hooke's law (F1). The lab says real skis aren't one spring | F1, F12 |
| A2 | The forebody's vibrating part is one model effective mass m, chosen so the model frequency lands inside the measured 10–15 Hz. | Mass spread along the ski | Tuning the model to the published range keeps real proportions | F2, F13, F15 |
| A3 | Damping is shown as an amplitude half-life: A(t) = A₀ · 0.5^(t/t½). | The real decay law | F14 reports half-life directly; damping types (F4) are shown with model curves | F4, F14 |
| A4 | Evenly spaced snow ripples d apart, crossed at steady speed v, drive the ski at f = v/d. | Real snow is irregular | A labelled periodic-driving model. F16 says measured on-snow vibration wasn't centred on the ski's eigenfrequencies, and the lab says so | F5, F16, F17 |
| A5 | A ski's modes are read from the published table, not calculated; nodes are shown as model positions. | Beam theory, which is beyond the course | F18–F19 give measured frequencies; the lab doesn't need beam formulas, only the comparison with a string | F18, F19 |
| A6 | The haul rope between two towers is a uniform string fixed at both ends, with v = √(T/μ): a model tension T and a published mass per metre μ; sag, sheaves, chairs and the rope's motion are ignored. | Real catenary, carriers, moving rope | OpenStax's string model with "greater tension, greater v_w" (F7); v = √(T/μ) is the standard result already in the kit (`waves.js` `stringWaveSpeed`) and in the MTB brief's spoke source. Tension is a round model value in the range F23's lift implies | F7, F23, F26 |
| A7 | Sound travels at 331 m/s (0 °C air) on the hill, or 343 m/s where comparing with OpenStax examples. | Temperature changes | Both values are F9's; ski hills are cold | F9 |
| A8 | A groomer or snowmobile passes in a straight line in still air at a model speed with a model engine note. | Wind, angle of pass | OpenStax's moving-source model | F11 |
| A9 | Two equal machines double the intensity (+3 dB); dB ranges from F28 are compared as ranges only. | Distance, direction | OpenStax's decibel rules; F28 gives no distance | F10, F28 |

**Proposed classroom numbers** (nice values that keep real proportions; the spec recomputes every one; checked here with Node):

| Quantity | Value | Result | Basis |
|---|---|---|---|
| tip spring k, effective mass m | 2,800 N/m, 0.50 kg | f ≈ 11.9 Hz, T ≈ 0.084 s; 30 swings ≈ 2.52 s | inside F13 / F15's range |
| tip force at 10 mm | 28 N | — | F = kx |
| release | 2.5 mm (F12) | stored energy ≈ 0.00875 J; v_max ≈ 0.187 m/s | F3 |
| half-life | 0.40 s (no absorber), 0.20 s (absorber) | after 1 s: 0.44 mm vs 0.078 mm; ≈ 4.8 vs ≈ 2.4 swings per half-life | F14 |
| snow ripple spacing | 0.5 m and 1.0 m (model) | resonance near 6.0 m/s and 11.9 m/s, both inside F17's 4.8–13.3 m/s | A4 |
| haul rope | μ = 3.17 kg/m (30 mm, F26); model T = 75 kN; tower span 100 m | v ≈ 154 m/s; f₁ ≈ 0.77 Hz, λ₁ = 200 m | A6 (with T = 151 kN: v ≈ 218 m/s, f₁ ≈ 1.09 Hz) |
| ski modes | 10.880, 40.806, 99.104, 188.549 Hz (F19) | ratios 1 : 3.75 : 9.11 : 17.33; λ in air at 343 m/s ≈ 31.5, 8.41, 3.46, 1.82 m | F9, F19 |
| decibels | 116 vs 76 dBA (F28) | 40 dB = 10,000× intensity | F10 |
| Doppler | 200 Hz engine note passing at 15 m/s, v = 343 m/s | ≈ 209.1 Hz approaching, ≈ 191.6 Hz receding | F11 |

## 7. Fictional elements

- **The resort:** fictional. Default: continue **Cinder Peak** from Soft Landings (Ski Physics U5), so Ski Physics keeps one mountain (§11).
- **The ski workshop and its people:** a fictional ski workshop (its name chosen at the spec stage and checked against real ski brands), its test engineer (they/them) and a test skier. No real ski brand, model or damping technology is named.
- **The skis' numbers:** every k, mass, ripple spacing and tension. The published frequencies and half-lives (F13, F14, F19) are shown as *research measurements of other skis*, never as the fictional skis' specs.
- **The label students see:** "The workshop, its skis and its people are made up for this lesson. Spring rates, masses, snow spacings and rope tensions are model values for physics. Frequencies and half-lives marked 'measured' come from published research on real skis."

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Mechanical engineering technologists and technicians | Test components and analyse results against specifications | Natural frequency, half-life, resonance from test data (F12–F14) | F30 |
| Ski lift operators (O*NET sample title under Amusement and Recreation Attendants) | Help riders on and off lifts | Context for the lift-ride lesson (the haul rope, chair bounce) | F31 |

Unsourced roles (ski product engineer, lift maintenance mechanic, snowmaker) are in §11.

## 9. Events and industry examples

- **Research, named as context, never affiliation:** the absorber study (Schwanitz et al. 2018, F12–F15), the on-snow vibration study (Supej et al. 2018, F16–F17), the 1994 University of Utah modal tests (F18–F21).
- **Lifts:** the haul rope of a modern high-speed chairlift (F27) as an example of rope scale, named only if the owner agrees; rope figures otherwise unnamed (F26).
- **Mountain noise:** one Colorado resort's measured equipment noise (F28), unnamed (the thesis doesn't name it in the abstract).
- **Events:** none needed.

## 10. Required disclaimers

1. **On every lesson and the artifact:** "This lesson is physics, not equipment advice. Spring rates, damping and frequencies here are model or research values. They aren't ratings of any ski, and nothing here tells you which ski to choose or how to tune one."
2. **Ski limits (README):** "Bindings, tuning and any adjustment to skis belong to a qualified technician." No DIN, wax, tuning, flex rating or ski-choice advice anywhere.
3. **Speeds:** "Speeds over the snow are model values for the physics, not riding advice or targets." (Ski limit: no speed or technique advice.)
4. **The lift lesson:** "Lifts are designed, inspected and run by trained crews to safety standards. This lesson uses a lift rope only as a stretched string; it says nothing about whether any lift is safe." If F24 is used at all, it's one calm sentence on why engineers keep ropes tensioned, with no injuries described.
5. **Sound:** "Sound levels are given for context. This isn't hearing-health advice." (F28's thesis is about workplace exposure; the lab doesn't use its exposure findings.)
6. **Fiction label:** see §7.

## 11. Open questions for the owner

1. **Pick the concept (Gate A):** Chatter: a ski vibration test day (recommended, 23/25) or Lift line swing (runner-up, 19/25).
2. **The setting:** continue Cinder Peak (Soft Landings' resort) as Ski Physics' one mountain? Default: yes, with a new fictional ski workshop.
3. **The lift lesson inside Chatter:** keep the haul rope for the waves topic (default, matches the course-map hook), or keep waves entirely on the ski (beam modes only) so Lift Line stays the only lift lab?
4. **The Blue Chair report (F23–F24):** use its rope data and its one sentence on tension and swing (default: rope data only, no incident mention), or leave it out entirely?
5. **Avalanche infrasound** (candidate 3) as a one-paragraph context note in the sound lesson? Default: no, because of the Ski limit and unverified numbers.
6. **Overlap with Good Vibrations:** the lab will reuse its benches' *shapes* (§2 says why the physics differs). Is that acceptable, or should the Ski lab look visibly different (e.g. a clamp-and-ruler bench instead of traces)?
7. **Not verified:**
   - **Rice et al. 1994 table values (F19):** read from an OCR text layer whose table layout is scrambled. The values look consistent (left and right within 1–2%), but the spec author should re-read the scanned table before using them as "measured".
   - **Supej et al. 2018 eigenfrequency wording (F16):** came through a fetch summary; re-quote the exact sentence from the Discussion before the spec uses it.
   - **"Manufacturers have identified three distinct vibration modes: the first affects edge-holding, the second shock absorbing, the third stability":** in Rice et al. (p. 607), but they cite *Machine Design* (1991), which wasn't read. Not used.
   - **CU Boulder thesis on ski modal analysis** (https://scholar.colorado.edu/downloads/zp38wf49c): returned 403. **Politecnico di Torino thesis** with first-frequency tables: only its contents were seen.
   - **Foss and Glenne's original ski-vibration paper:** not found; only cited via F22.
   - **A ski damper patent's 100–200 Hz chatter band:** seen only in a search summary. Not used.
   - **"Total tension" in F23:** whether 34,000 lb is the tension in each side of the rope or the carriage's total pull on both sides isn't stated. The classroom T is a labelled model value either way (A6). The report also gives two speeds (2.54 m/s design in Appendix A; 1.78–1.94 m/s measured in Appendix C); neither is used.
   - **A 20 mm rope at 1.82 kg/m (Teufelberger data sheet):** search snippet only. Not used.
   - **Polish journal paper on chairlift chair vibration** (*Archive of Mechanical Engineering* 2008, https://www.czasopisma.pan.pl/Content/114974/PDF/AME_2008_131632.pdf): timed out twice. Not used.
   - **Mogul spacing about 3.5 m:** Wikipedia only; FIS "Moguls 101" (https://www.fis-ski.com/freestyle/news/moguls-aerials-2025-26/moguls-101-understanding-moguls-and-dual-moguls) gives no spacing. Not used.
   - **Snow's sound absorption** (0.5–0.9 in a news quote; Hokkaido and Himalayan studies seen only in search results; the SLF Capelli et al. 2016 PDF couldn't be decoded). Not used.
   - **Avalanche infrasound bands** (Colorado DOT 1997, 0.5–5 Hz; ISSW 2013 detection bands): search summaries only. Not used.
   - **Careers without a source:** ski product or test engineer at a ski maker, lift maintenance mechanic, snowmaker. No official profile or listing was opened.
