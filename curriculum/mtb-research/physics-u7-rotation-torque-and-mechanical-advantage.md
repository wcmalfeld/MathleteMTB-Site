---
slug: physics-u7-rotation-torque-and-mechanical-advantage
sport: mtb
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-12
approval_note: 'Gate A 2026-12-12: "I like assist mode better, let''s build that one" (the runner-up, #6 Assist Mode, chosen over Climb Spec; its sections were finished from pass-2 sources before approval was recorded)'
---

# Research brief: Mathlete MTB, Physics Unit 7, Rotation, Torque, and Mechanical Advantage

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/mtb-research/README.md` (areas, source examples, limits). Fill every section. Write "none found" rather than guessing.

## 1. Scope

- **Course and unit:** Physics, Unit 7: Rotation, Torque, and Mechanical Advantage (`curriculum/course-map/physics.md`).
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Rotational Motion (`phys1.rotational-kinematics`) | `angle-units` (rad, degrees, revolutions), `angular-speed` (rpm ↔ rev/s ↔ rad/s), `linear-angular` (v = ωr), `angular-acceleration` |
| Torque and Levers (`phys1.torque-and-levers`) | `torque` (τ = rF sin θ), `crank-torque` (how it changes through a pedal stroke), `mechanical-advantage` |
| Gears and Drivetrains (`phys1.rotational-dynamics`) | `gear-ratio`, `drivetrain` (crank → wheel → distance and speed), `wheel-torque` (torque at the wheel, forward force at the tire), `gear-choice` (climb vs sprint trade-off), `angular-velocity` |
| Static Equilibrium (`phys1.static-equilibrium`) | `equilibrium-conditions` (ΣF = 0, Στ = 0), `weight-distribution` (between the wheels), `pitch-over` (the hardest deceleration before pitching over, and how slope changes it) |
| Rotational Inertia and Angular Momentum (`phys1.rotational-inertia`) | `moment-of-inertia` (why rim mass matters), `rotational-energy` (including a rolling wheel), `angular-momentum` (spinning faster in a tuck), `bike-stability` (evaluate claims about why a moving bike stays up) |

- **Already covered in MTB by:** **Gear Ratio Lab** (`learning-lab/gear-ratio-lab/`), an older single-page race-gearing tool, is the home lab of **Gears and Drivetrains**. It does gear ratios, distance per crank turn, speed from cadence (in inches and mph) and wheel rpm. It does **not** do crank torque, wheel torque or the force at the tire, so `wheel-torque` is only partly covered. **Rotational Motion, Torque and Levers, Static Equilibrium** and **Rotational Inertia** are MTB gaps. The physics blueprint (`product-specs/physicsCourseBlueprint.md`, Unit 7) plans a signature lab that "builds on Gear Ratio Lab", so this brief designs the unit **around** it, as Speed by Design did with Berm Lab. Link out or rebuild is an open question (§11, Q2).
- **Context, not coverage:** Mathlete Ski has nothing for this unit yet.

## 2. Scenarios to avoid

From `mtb-research/used-concepts.md` and `lesson-library/index.md`:

| Concept | Status | How this brief handles it |
|---|---|---|
| Gearing and drivetrain (Gear Ratio Lab, Ride Systems Lab) | used once | A drivetrain unit can't avoid gears; this is stated openly. The new angle is **force, not just speed**: crank torque through the stroke, the torque and force at the tire against a real trail grade, and what the gear does to the bike's balance on a climb. Gear Ratio Lab is reused for the ratio-and-speed part (blueprint) rather than repeated. |
| Brakes and rotors (Halfturn; the blueprint's Unit 9 uses rotor heat) | used once | Braking appears only as the **pitch-over limit** (a torque balance about the front tire). No rotor, brake heat or brake-lever setup. |
| Jumps and air (four labs) | **heavily used** | No jump trajectory. `angular-momentum` needs a body spinning in the air; it's one short modelled "tuck" example (A9), not a jump lab. |
| Wheels (Wheel Bench: circumference, rollout, spoke holes) | used once | Wheel Bench did geometry. Here the wheel is a **rotating mass** (moment of inertia, rotational energy, angular momentum), from the "not yet used" list: wheels, rotation and tire contact. |
| E-bike batteries (Cycle Count) | used once | Assist Mode (#6, chosen at Gate A) uses an e-MTB, but for its motor's **torque, power and legal limits**, not the battery. |
| Trail building, bike parks, race timing | **heavily used** | No construction. Trail grades are quoted from a land agency's design table (F9) as the **load** the drivetrain must beat, never as building guidance. |

## 3. Candidate applications (at least five)

**Variety rule:** eight candidates from six areas: components and mechanics (#1, #2, #5), riding technique and coaching data (#3), racing and events (#4), the industry and careers (#6), bike design and fit (#7) and trail building and maintenance (#8). From the "Not yet used" list: #5 (wheels, rotation and tire contact) and #7 (bike fit).

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 | Repetition risk |
|---|---|---|---|---|---|
| 1 | **Climb Spec:** as the drivetrain analyst for a fictional team at a fictional steep-climbing race, specify a gear range. Follow a pedal push through the crank (torque through the stroke), the chain and cog (gear ratio) to the wheel (torque, the force at the tire), and check it against published trail grades. Then two balance checks: when does the front wheel lift on the steepest pitch, and how much braking pitches a rider over on a steep descent? Finish with the wheels as spinning masses and the "why does a bike stay up?" claim. | components and mechanics; racing and events | all 20: every topic | **Tier A:** NIST/NBS NBSIR 75-786 (the pitch-over threshold and tabulated values); Meijaard et al. 2007 *Proc. R. Soc. A* (a benchmark bicycle's wheelbase, center of mass and wheel inertias); Kooijman et al. 2011 *Science* (self-stability); Jobson et al. 2009 *JSSM* (crank torque through the stroke); USFS bicycle design grades. **Tier B:** SRAM crank lengths, chainrings and cassette cogs. | gearing used once (new angle: torque and balance) |
| 2 | **Bench Torque:** a workshop: torque wrench readings, bolt specs, the leverage of a brake lever | components and mechanics | Torque and Levers only | **Tier B:** makers' torque specs (not opened) | new, but it reads as setup advice (the MTB limit) |
| 3 | **Over the Bars:** front braking on steep descents: weight shift, the pitch-over limit, the slope effect | riding technique and coaching data | Static Equilibrium; some Torque | **Tier A:** NBSIR 75-786 | brakes used once; one or two topics. It survives inside #1 as the second tool, as the blueprint plans. |
| 4 | **Spin Theory:** 360s and tailwhips at slopestyle events: rotation rates, tucking to spin faster | racing and events | Rotational Motion; Rotational Inertia | **Tier B/C only:** a Red Bull trick glossary (definitions); **none found** for official judging rules or a rider's moment of inertia | jumps heavily used |
| 5 | **Engagement:** hubs and wheels as rotating parts: engagement angle (360° ÷ points), rim mass and spin-up, wheel rpm | components and mechanics (wheels, rotation: not yet used) | Rotational Motion; Rotational Inertia; a little Torque | **Tier B:** DT Swiss engagement angle; **Tier A:** Meijaard wheel inertias | new; weak on equilibrium and gears |
| 6 | **Assist Mode:** an e-MTB's mid-drive motor: its torque and power through the gears, against the EU's 250 W / 25 km/h rule | the industry and careers | Torque; Gears; Rotational Motion; some Equilibrium | **Tier A:** Regulation (EU) No 168/2013, Art. 2(2)(h). **Tier B:** Bosch Performance Line CX data sheet | batteries used once (Cycle Count); the motor is new |
| 7 | **Hand Power:** an adaptive handcycle's crank torque and crank length | bike design and fit (not yet used) | Torque and Levers; Gears | **Tier A:** handcycling studies (Mason et al. 2021, crank length and torque), all on **road** recumbent handcycles; **none found** for off-road adaptive MTBs | new; thin MTB grounding |
| 8 | **Rock Bar:** a trail crew's levers and winches: a rock bar's fulcrum, a griphoist | trail building and maintenance | Torque and Levers; Static Equilibrium | **Tier A:** USFS trail-tool guides (rock bars; a Griphoist "30:1 or more", search summary only) | trail building heavily used; near the no-construction-advice limit |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 4 | 3 | 4 | 5 | **21** |
| 2 | 3 | 3 | 4 | 2 | 4 | 16 |
| 3 | 3 | 5 | 3 | 4 | 5 | 20 |
| 4 | 3 | 2 | 2 | 5 | 4 | 16 |
| 5 | 3 | 4 | 4 | 3 | 4 | 18 |
| 6 | 4 | 4 | 3 | 4 | 5 | 20 |
| 7 | 3 | 3 | 5 | 3 | 3 | 17 |
| 8 | 4 | 5 | 2 | 3 | 4 | 18 |

**Pass 2 (deep sourcing):** #1 and #6. #3 and #6 tie at 20, but #3 is already inside #1 as its second tool, so #6 goes to pass 2 as the real alternative. #1's facts are F1–F11; #6's extra facts are R1–R2.

Why each lower-scoring candidate was set aside:
- **#6 Assist Mode** (runner-up): a strong, well-sourced drivetrain story with a real law behind it. But it repeats the e-bike setting, Rotational Inertia gets only a little use, and the motor's torque curve against cadence isn't published (only peak values).
- **#3 Over the Bars:** the best single source in the set (NIST), but it covers one or two topics. It's kept inside #1.
- **#5 Engagement** and **#8 Rock Bar:** good sources, partial coverage. #5's wheel inertia survives inside #1; #8 sits close to the construction-advice limit.
- **#7 Hand Power:** a fresh, inclusive angle, but every study found is on road handcycles. Worth a later look if off-road adaptive sources turn up (§11).
- **#2 Bench Torque** and **#4 Spin Theory:** #2 reads as setup advice; #4 has no sourced numbers and jumps are heavily used.

## 4. Recommended application

### The owner's choice at Gate A: Assist Mode (#6)

The owner chose the runner-up over the scored recommendation. Climb Spec (below) is kept as written for the record.

**Assist Mode.** The student joins a fictional e-MTB maker as a drivetrain test engineer. The job: tune a mid-drive motor's assist so it helps a rider up the steepest published trail grades (F9) while staying inside the law. In the EU, assisted cycles are kept out of vehicle approval only if the motor is rated at most 250 W and its help fades out before 25 km/h (R1). In the US, a "low-speed electric bicycle" has a motor under 750 W and a top speed on motor power alone under 20 mph (R3). The central question: *how does a motor that is limited by power and speed still push a heavy bike up a 30% pitch, and what does the extra push do to the bike's balance?* Every topic is needed to answer it.

- **Rotational Motion:** cadence is an angular speed: the motor's data sheet gives its peak power "at a cadence of 70 rpm" (R2), which is 7.33 rad/s. The legal cut-off is a wheel speed: 25 km/h = 6.94 m/s, so a 29er wheel (r ≈ 0.370 m, F10) turns at 18.8 rad/s, or 179 rpm, when the assist must stop (v = ωr). Through the gears (F7, F8) that's a crank cadence of 78 rpm on 32 × 14 but 280 rpm on 32 × 50: the climbing gears can never reach the cut-off. The US 20 mph limit is 231 wheel rpm. Spinning up from a standstill gives an angular acceleration. Engagement (F11, 36 points = 10° = 0.175 rad) is a small `angle-units` example.
- **Torque and Levers:** the rider's crank torque, τ = rF sin θ, is "nearly sinusoidal" through the stroke (F6). A mid-drive motor adds its torque at the crank (B2), up to 85 N·m (R2). **Power and torque check each other:** P = τω, so 600 W at 70 rpm needs 81.9 N·m, just under the motor's 85 N·m maximum (R2). The same 70 rpm at the 250 W rated output is only 34.1 N·m. The rider's lever is the crank (F7); mechanical advantage = (crank length ÷ wheel radius) × (cog ÷ chainring).
- **Gears and Drivetrains:** the support factor (R2: up to 340%) means the motor adds 3.4 times the rider's power. With a modelled 150 W rider at 70 rpm (20.5 N·m, B3), the motor adds 510 W (69.6 N·m), for 90 N·m at the crank. That's capped near 85 N·m from the motor, so the author should pick numbers that stay under the cap. Through 32 × 50, about 105 N·m at the crank becomes 164 N·m at the wheel and 443 N at the tire. A modelled 100 kg e-MTB and rider (B1) needs 238 N on a 25% grade and 282 N on a 30% one (F9). `gear-choice`: the motor's power is the same in every gear, but its torque at the wheel isn't, and only the high gears ever reach the legal cut-off speed.
- **Static Equilibrium:** with that much drive the bike reaches pitches where balance, not power, is the limit. The benchmark geometry (F3, A5) gives the weight on each wheel. On a climb the front wheel unloads at a 33% grade (tan θ = b/H, A6), right at F9's steepest climbing pitches. On the descent back down, NIST's pitch-over limit (F1, F2), extended to a slope (A6), falls from 0.80 g on flat ground to 0.43 g at 35% and 0.27 g at 50%. A motor and battery placed low (a model mass, B4) lowers the center of mass and moves the limit, which students can test.
- **Rotational Inertia and Angular Momentum:** the wheels as spinning masses (F3, A8): I close to mr², rotational vs straight-line kinetic energy, L = Iω. The motor's spinning parts are left out (no source, §11). `angular-momentum` uses the tuck or turntable example (A9, §11 Q3). `bike-stability`: a heavier e-bike prompts the claim "heavier, faster wheels make it more gyroscopically stable", weighed against Kooijman et al. (F4, F5).

Why the owner's choice works: the law (R1, R3) gives the unit a real design constraint that is purely rotational: a power limit, which is τω, and a speed limit, which is ωr. The motor's own data sheet lets students check P = τω on real numbers (600 W, 70 rpm, 85 N·m).

### Originally recommended: Climb Spec (#1, 21/25)

**Climb Spec.** The student joins a fictional race team as its drivetrain analyst, before a fictional race whose climbs are as steep as land agencies allow on mountain-bike trails (F9). The central question, from the blueprint: *how do the bike's spinning parts turn a pedal stroke into speed, and why do you go over the bars?* Every topic is needed to answer it.

- **Rotational Motion:** cadence is an angular speed: 80 rpm = 1.33 rev/s = 8.38 rad/s. The crank turns through radians, degrees and revolutions. The wheel's angular speed follows from the gear ratio, and its rolling speed from v = ωr with a 29er's 2.326 m circumference (F10; r ≈ 0.370 m). Spinning up from a standstill gives an angular acceleration. **Engagement** (F11) adds a small `angle-units` example: 36 points of engagement = 10°, or 0.175 rad, before the hub bites.
- **Torque and Levers:** τ = rF sin θ on a crank (F7: 155–175 mm arms). Peer-reviewed cycling research says torque comes from the force perpendicular to the crank and is "nearly sinusoidal", smallest at top and bottom dead centre (F6). A modelled 400 N push (A3) on a 170 mm crank gives 68 N·m at 90°, about 48 N·m at 45° and 135°, and 0 at the dead centres. **Mechanical advantage** of the whole bike = (crank length ÷ wheel radius) × (cog ÷ chainring).
- **Gears and Drivetrains:** a 32-tooth chainring (F7) and cogs from 10 to 50 teeth (F8). On the 50-tooth cog, 68 N·m at the crank becomes 106 N·m at the wheel and about 287 N at the tire; on the 10-tooth cog, only about 57 N. The steepest grades the Forest Service designs for bikes (F9: short pitches up to 30%, or 35% on Class 2 trails' downhill-only segments) are the load: an 85 kg rider and bike on a 25% grade needs about 202 N just to hold against gravity. `gear-choice`: the easy gear wins the climb but spins out at speed, and the power is the same either way. Gear Ratio Lab is the speed-side tool.
- **Static Equilibrium:** a benchmark bicycle's geometry (F3: wheelbase 1.02 m, rider-and-frame center of mass 0.3 m ahead of the rear contact and 0.9 m up, used as a model, A5) gives the weight on each wheel from Στ = 0. Tilt it onto a climb and the front wheel unloads when the center of mass passes over the rear contact: tan θ = 0.3/0.9, a 33% grade. That's right at the steepest published pitches (F9). For braking, NIST's analysis gives the pitch-over limit a/g = ℓ/H (F1), about 0.8 g for the benchmark on flat ground; NIST tabulates 0.70–0.88 g for its test bicycles (F2). On a descent the limit becomes g(ℓ cos θ/H − sin θ) (derived, A6): about 0.43 g on a 35% grade and 0.27 g on a 50% one (F9's steepest downhill pitch).
- **Rotational Inertia and Angular Momentum:** the benchmark's wheels (F3: rear 2 kg, radius 0.3 m, I = 0.12 kg·m²) show why rim mass matters: I is close to mr², not ½mr². At 5 m/s, a rolling rear wheel stores 25 J of straight-line kinetic energy plus 16.7 J of spin, with L = Iω = 2.0 kg·m²/s. `angular-momentum`: a modelled rider tucking in the air (A9) spins faster as I shrinks. `bike-stability`: students weigh the common claim "a bike stays up because its wheels act like gyroscopes" against Kooijman et al. (F4, F5), who built a bike with no gyroscopic and no trail effect that still balanced itself.

It's the strongest option because every topic is *required* by one job (spec a drivetrain for the steepest real trail grades, then check the bike won't tip), and its two hardest numbers, the pitch-over limit and the wheel inertias, come from a federal report and a peer-reviewed benchmark. It follows the blueprint's plan (a drivetrain lab, an "Over the Bars" tool, a Drivetrain Spec artifact) and builds on Gear Ratio Lab instead of repeating it.

## 5. Verified facts

Access date for all rows: 2026-12-12. The NIST report, the Meijaard paper, the Kooijman paper and the Forest Service handout were downloaded and their full text extracted locally; the rest were read on the page.

**For #1, Climb Spec:**

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | With rear-wheel reaction R_r falling as deceleration rises, "The condition R_r = 0 represents the threshold of the instability condition which is commonly referred to as 'pitchover'." ℓ is "the distance of the cg of the bicycle/rider system aft of the front wheel axis" and H "the height of the cg of the bicycle/rider system above the pavement". Equation (27), for both wheels skidding, sets the limit a/g < ℓ/H and "represents the maximum possible deceleration which a given bicycle/rider system can attain on any pavement." | L. Mordfin, *The CPSC Road Test of Bicycle Braking Performance: Kinetic and Error Analyses*, NBSIR 75-786, National Bureau of Standards (now NIST), October 1975, https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nbsir75-786.pdf | A | §3, pp. 7–10 (PDF pp. 13–16), Eqs. (24)–(27) | 2026-12-12 | level pavement; the scanned equations come through the text layer garbled, so Eq. (27) is read as ℓ/H from the symbol definitions (§11) |
| F2 | "a/g at pitchover" for the report's test bicycles: Typical, 68.1 kg rider: 0.706 (2 wheels locked), 0.700 (front wheel); High rise: 0.875 / 0.866 (45.4 kg) to 0.803 / 0.798 (86.2 kg); Conventional: 0.850 / 0.836 to 0.846 / 0.839. "Several pitchovers occurred in tests conducted at NBS but only on a test course which offerred an excessively high tire/pavement coefficient of friction (μ = 1.22)." | same source as F1 | A | §10.5, "Pitchover", p. 29 | 2026-12-12 | 1970s road bicycles on pavement, not mountain bikes |
| F3 | Benchmark bicycle (Table 1): wheel base w = 1.02 m; rear wheel radius 0.3 m, mass 2 kg, moments of inertia (I_Rxx, I_Ryy) = (0.0603, 0.12) kg m²; front wheel radius 0.35 m, mass 3 kg, (0.1405, 0.28) kg m²; rear body and frame (with rider) mass 85 kg, center of mass at (x_B, z_B) = (0.3, −0.9) m from the rear contact (z down); g = 9.81 N/kg. "Most numerical values are representative of real bicycles, but some values (e.g. wheel inertial thickness …) are exaggerated". I_Ryy and I_Fyy are "the moments of inertia of the rear and front wheels about their axles". | J. P. Meijaard, J. M. Papadopoulos, A. Ruina, A. L. Schwab, "Linearized dynamics equations for the balance and steer of a bicycle: a benchmark and review", *Proc. R. Soc. A* 463 (2007) 1955–1982, doi:10.1098/rspa.2007.1857. Read from https://eklausmeier.lima-city.de/pdf/meijaard2007.pdf (the publisher's version; record: https://repository.tudelft.nl/record/uuid:6fc18003-1029-4b55-8437-8a2d04756028) | A | §2 and Table 1, pp. 1959–1960 | 2026-12-12 | a benchmark bicycle, not a mountain bike; the copy read is a third-party host of the published PDF (§11) |
| F4 | "A riderless bicycle can automatically steer itself so as to recover from falls. The common view is that this self-steering is caused by gyroscopic precession of the front wheel, or by the wheel contact trailing like a caster behind the steer axis. We show that neither effect is necessary for self-stability." They built "a bicycle with extra counter-rotating wheels (canceling the wheel spin angular momentum)" and negative trail that "automatically recovers to upright travel." "Our results show that various design variables, like the front mass location and the steer axis tilt, contribute to stability in complex interacting ways." (abstract; added 2026-12-12, review N4, checked against PubMed 21493856) | J. D. G. Kooijman, J. P. Meijaard, J. M. Papadopoulos, A. Ruina, A. L. Schwab, "A Bicycle Can Be Self-Stable Without Gyroscopic or Caster Effects", *Science* 332 (6027), 339–342, 15 April 2011. Read from https://gwern.net/doc/technology/2011-koojiman.pdf (record: https://repository.tudelft.nl/record/uuid:c4ea3469-55d9-46d6-9536-3a9b39fcc26c) | A | abstract, p. 339 | 2026-12-12 | riderless bicycles; a rider balances mainly by steering (the paper's first paragraph) |
| F5 | "While gyro and trail effects may contribute to self-stability, they are not the only causes"; "the researchers determined that neither gyro nor trail effects are needed for self-stability." | Cornell Chronicle (B. Steele), "Researchers explain why bicycles balance themselves", 2011-04-14, https://news.cornell.edu/index%2Ephp/node/270218 | B | article body | 2026-12-12 | a university news story on F4; student-friendly wording |
| F6 | "Torque is determined by the effective force applied perpendicular to the crank arm"; torque is "produced in a nearly sinusoidal manner with minimal torque being produced at the top and bottom dead centre points of the crank cycle"; "Increasing crank arm length during the downstroke of the crank cycle has been shown to produce the highest peak torque". | S. A. Jobson, J. Hopker, A. Galbraith, D. A. Coleman, A. M. Nevill, "Effect of the Rotor Crank System on Cycling Performance", *Journal of Sports Science & Medicine* 8(3) (2009) 463–467, https://pmc.ncbi.nlm.nih.gov/articles/PMC3763294/ | A | Introduction | 2026-12-12 | the shape, not magnitudes: no force or torque values are given, and no peak angle in degrees |
| F7 | A mountain-bike crankset "Available in 175mm, 170mm, 165mm, 160mm and 155mm lengths"; "Chainring Size | 30T, 32T, 34T". | SRAM, Eagle 90 Transmission crankset FC-90-A1, https://www.sram.com/en/sram/models/fc-90-a1 | B | features list; specifications table | 2026-12-12 | one maker's product; the lab names no brand |
| F8 | A 12-speed mountain-bike cassette: "Gearing | 10-50t"; "Cog sizes | 10-50t:10,12,14,16,18,21,24,28,32,36,42,50". | SRAM, XG-1275 Eagle cassette CS-XG-1275-A1, https://www.sram.com/en/sram/models/cs-xg-1275-a1 | B | specifications table | 2026-12-12 | one maker's product; the lab names no brand |
| F9 | Forest Service design parameters, Designed Use **Bicycle**, Trail Classes 1–5: Target Grade "5% – 20%", "5% – 12%", "3% – 10%", "2% – 8%", "2% – 5%"; Short Pitch Maximum "30% / 50% on downhill segments only", "25% / 35% on downhill segments only", "15%", "10%", "8%"; Maximum Pitch Density "20% – 30% of trail" down to "0% – 5% of trail". Design Turn Radius "2' – 3'" to "8' - 12'". Grades should be set from "soils, hydrological conditions, use levels, erosion potential, and other factors". | USDA Forest Service, *Trail Fundamentals*, "Design Parameters (FSH 2309.18, Section 23.11, Exhibit 01)", Bicycle tables, https://www.fs.usda.gov/recreation/programs/trail-management/documents/trailfundamentals/03-TrailDesignParaHandout_Sec508_01-24-17_150dpi.pdf | A | "Trail Fundamentals - 53" and "- 54" (table dated 10/16/2008) | 2026-12-12 | design guidance for National Forest trails, quoted for its grades only; the current handbook edition wasn't read (§11) |
| F10 | A 29er's rim has a "622mm bead seat diameter"; a speed sensor's chart gives 2,326 mm for a 29 × 2.3 tire. | Michelin, https://www.michelinman.com/bicycle/bicycle-tips-and-advice/bike-tire-basics/bike-tire-sizes; Garmin, Edge 830 manual, https://www8.garmin.com/manuals/webhelp/edge830/EN-US/GUID-DB0BC20A-DADF-41EB-A61C-14BEC158B43C.html | B (two independent) | as recorded in the U6 brief (F13) and `geometry-u7-circles.md` | 2026-12-12 (reused) | manufacturers' pages |
| F11 | The engagement angle "is calculated by dividing 360º by the number of engagement points of the freehub system"; "36 POINTS OF ENGAGEMENT = 10º"; a "54t conversion kit, reducing the engagement angle to 6.7°." | DT Swiss, "Engagement angle", https://www.dtswiss.com/en/engagement-angle-technology | B | "Engagement angle" heading; "Conversion kit" | 2026-12-12 | one maker; the lab names no brand |

**For #6, Assist Mode (the owner's choice at Gate A).** It also uses F1–F11 above (F1–F5 and F9 for balance and stability, F6–F8, F10 and F11 for the drivetrain).

| # | Claim | Source | Tier | Where | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| R1 | Excluded from the EU vehicle-approval regulation: "pedal cycles with pedal assistance which are equipped with an auxiliary electric motor having a maximum continuous rated power of less than or equal to 250 W, where the output of the motor is cut off when the cyclist stops pedalling and is otherwise progressively reduced and finally cut off before the vehicle speed reaches 25 km/h". | Regulation (EU) No 168/2013, Official Journal of the EU, https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32013R0168 | A | Article 2(2)(h) (the letter is from the article's list; the quote was matched in the page text) | 2026-12-12 | the original 2013 text; later amendments not checked |
| R2 | A mid-drive e-MTB motor's technical data: "Maximum possible drive torque | 85 Nm"; "Maximum power | 600 W"; "Rated continuous output | 250 W"; "Maximum support (%) | 340 %"; "Max. power at a cadence of 70 rpm | 600 W"; "Max. supported speed | 20 mph". | Bosch eBike Systems, Performance Line CX (BDU480 CX), https://www.bosch-ebike.com/us/products/performance-line-cx-bdu480cx | B | "Technical data" | 2026-12-12 | the US page (20 mph); other variants list other torques (§11); the lab would name no brand. One maker's data sheet; R2's numbers are consistent with each other (P = τω: 85 N·m at 70 rpm ≈ 623 W) |
| R3 | "the term 'low-speed electric bicycle' means a two- or three-wheeled vehicle with fully operable pedals and an electric motor of less than 750 watts (1 h.p.), whose maximum speed on a paved level surface, when powered solely by such a motor while ridden by an operator who weighs 170 pounds, is less than 20 mph." | 15 U.S.C. § 2085(b), "Low-speed electric bicycles", read at Cornell LII, https://www.law.cornell.edu/uscode/text/15/2085 | A | subsection (b), "Definition" | 2026-12-12 | the federal consumer-product definition; US states set their own riding rules and e-bike classes (not used) |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | g = 9.8 m/s² | latitude variation | the course standard; NIST's g_n is 9.806 65 (already in `sources.md`) | — |
| A2 | Wheel radius r = 2.326 m ÷ 2π ≈ 0.370 m (29 × 2.3), rolling without slip | tire squash and slip | the published circumference | F10 |
| A3 | A **model** pedal force: e.g. 400 N on one pedal, with torque τ = F·L·sin θ through the stroke (a pure sine) | real pedal forces, both legs, the upstroke | F6 gives the shape ("nearly sinusoidal", least at the dead centres) but no magnitude; the value is labelled a model, never a target | F6 |
| A4 | Rider and bike 85 kg (the benchmark's rear-body mass) on a steady climb; rolling resistance and air drag left out, or added as one labelled extra force | real losses | isolates the torque-and-gravity balance; matches F3's mass | F3 |
| A5 | The benchmark's geometry as "the team's bike": wheelbase 1.02 m, center of mass 0.3 m ahead of the rear contact and 0.9 m up; the whole mass treated as one point | a real mountain bike's geometry and the rider moving their body | a published, peer-reviewed geometry; labelled "a benchmark bicycle, not a real model" | F3 |
| A6 | On a slope of angle θ the pitch-over limit is a/g = (ℓ/H) cos θ − sin θ, and the front wheel lifts on a climb when tan θ = b/H (b = center of mass ahead of the rear contact); both derived in the lab from Στ = 0 about a contact point | suspension, the rider shifting weight, rolling and drive torque | the standard rigid-body torque balance, extending F1 (flat ground) to a slope; presented as the lab's own derivation | F1, F3 |
| A7 | Grades as a percent: θ = arctan(grade); "steepest" means F9's short pitch maximums (25–35% climbing, 35–50% descending) | real trail profiles | the published design table | F9 |
| A8 | Wheel inertia from the benchmark: rear I = 0.12 kg·m² (2 kg, 0.3 m), front 0.28 kg·m² (3 kg, 0.35 m); "light rim vs heavy rim" variations as model values | a real 29er wheel (none measured was found) | peer-reviewed numbers; F3 notes some were exaggerated, so they're labelled "benchmark values" | F3 |
| A9 | The tuck: a rider in the air as a **model** shape (e.g. two point masses whose distance from the axis shrinks), with L = Iω conserved | a real body and bike in the air | no sourced moment of inertia for a rider was found (§11); the model is labelled and used only to show the principle | — |
| A10 | Speeds and cadences from the lab's model (e.g. 80 rpm cadence) | real riding | keeps answers clean; not measured or recommended | — |

The proposed classroom numbers: crank 170 mm (F7), chainring 32 T (F7), cogs 10–50 T (F8), wheel r ≈ 0.370 m (A2), pedal force 400 N (A3), 85 kg (A4), cadence 80 rpm (A10), grades 15%, 25%, 30%, 35%, 50% (F9), benchmark geometry b = 0.3 m, ℓ = 0.72 m, H = 0.9 m (F3, A5), wheel I 0.12 / 0.28 kg·m² (A8). Checked in Node:
- crank torque at 90°: 68 N·m; 45° and 135°: 48.1 N·m; 0° and 180°: 0
- wheel torque and tire force on 32 × 50: 106.3 N·m, 287 N; on 32 × 36: 76.5 N·m, 207 N; on 32 × 10: 21.3 N·m, 57 N
- mechanical advantage (tire force ÷ pedal force): 0.718 (32 × 50) to 0.144 (32 × 10)
- 80 rpm = 8.38 rad/s; road speed 1.98 m/s on 32 × 50, 9.92 m/s on 32 × 10
- the grade force for 85 kg: 124 N (15%), 202 N (25%), 239 N (30%), 275 N (35%)
- the front wheel lifts at a 33.3% grade (18.4°)
- the pitch-over limit: 0.80 g on flat ground, 0.43 g at 35% down, 0.27 g at 50% down, 0 at 80%
- rear wheel at 5 m/s (benchmark, r = 0.3 m): ω = 16.7 rad/s, L = 2.0 kg·m²/s, spin energy 16.7 J vs straight-line energy 25 J

**Extra assumptions for Assist Mode (the owner's choice):**

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| B1 | E-MTB and rider together as a **model** 100 kg (the benchmark's 85 kg plus a model 15 kg for motor, battery and a heavier frame) | real e-MTB weights (no Tier A/B weight was sourced) | labelled a model; only the grade force depends on it | F3 |
| B2 | A mid-drive motor adds its torque at the crank, so crank torque = rider + motor, and motor power = support factor × rider power, capped by the motor's maximum torque and power | real assist curves (torque against cadence isn't published) | the data sheet gives the support factor, maximum torque and power (R2); the cap keeps every number inside them | R2 |
| B3 | A **model** rider output (e.g. 150 W at 70 rpm) | real riders | labelled a model, never a target | R2 (70 rpm) |
| B4 | Motor and battery as one **model** point mass low near the bottom bracket | real layouts | shows how mass placement moves the center of mass; labelled a model | F3 |
| B5 | The legal limits applied as a sharp cut-off at 25 km/h (or 20 mph), with continuous rated power as the 250 W figure | R1's "progressively reduced and finally cut off", and the difference between rated and peak power | the lab teaches the physics of the limits, not compliance; the difference between rated (250 W) and peak (600 W) power is itself taught from R2 | R1, R2, R3 |

The Assist Mode classroom numbers (checked in Node): 600 W at 70 rpm = 81.85 N·m; 250 W at 70 rpm = 34.10 N·m; 85 N·m at 70 rpm = 623 W; 25 km/h = 6.944 m/s = 18.76 rad/s = 179.1 wheel rpm; 20 mph = 230.6 wheel rpm; crank cadence at 25 km/h: 56.0 rpm (32 × 10), 78.4 (32 × 14), 117.6 (32 × 21), 279.9 (32 × 50); a 150 W rider at 70 rpm = 20.46 N·m, plus 340% = 510 W = 69.57 N·m; 105 N·m at the crank through 32 × 50 = 164.1 N·m at the wheel and 443.2 N at the tire; 100 kg on 15 / 25 / 30 / 35% = 145.4 / 237.7 / 281.6 / 323.7 N; on 32 × 50 at 70 rpm the bike climbs at 1.737 m/s, which on 25% needs 413 W against gravity alone. The balance and wheel numbers are the same as Climb Spec's (§6 above).

## 7. Fictional elements

- **Assist Mode:** the e-MTB maker, its bike, its motor tune and the test climbs are fictional. Label: "a fictional company and bike; the legal limits, motor data and trail grades are real and credited." The motor's numbers come from a real data sheet (R2) but no brand is named. The 100 kg mass, the rider's output and the battery position are model values.

- **The race team, the race and its climbs** are fictional. Label: "a fictional team and race; the trail grades come from the Forest Service's published design table, credited where shown."
- **"The team's bike"** is the published benchmark bicycle's geometry (F3), labelled as such, not a real model.
- **The pedal force, cadence, speeds, the tuck model and wheel-mass variations** are model values. Label: "model value, not measured, and not a target or recommendation."
- **The student's role** (the team's drivetrain analyst) is fictional.
- Real component sizes (crank lengths, chainrings, cassette cogs, engagement points) are used as numbers only; no brand is named or shown as the lab's (the CLAUDE.md brand rule).

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Mechanical engineer | "Perform engineering duties in planning and designing tools, engines, machines, and other mechanically functioning equipment"; "Design test control apparatus or equipment or develop procedures for testing products." | drivetrains, torque and gear trains | O*NET OnLine 17-2141.00, https://www.onetonline.org/link/summary/17-2141.00, accessed 2026-12-12 (BLS profile already in `sources.md`) |
| Bicycle repairer | "Repair and service bicycles." Tasks include "Install and adjust speed and gear mechanisms." and "Install and adjust brakes and brake pads." | gears, levers and brakes are rotation and torque | O*NET OnLine 49-3091.00, https://www.onetonline.org/link/summary/49-3091.00, accessed 2026-12-12 |

Both careers fit Assist Mode: e-bike drive units are mechanical (and electrical) engineering, and repairers service them.

## 9. Events and industry examples

- **Assist Mode:** the **European Union** (Regulation 168/2013) and the **US Congress** (15 U.S.C. § 2085) are named as the sources of the legal limits. A real drive-unit maker's data sheet (R2) supplies the motor numbers, but the lab names no brand.

- **NIST** (then the National Bureau of Standards) and the **CPSC** are named as the source of the 1975 bicycle braking analysis.
- **TU Delft, Cornell and their co-authors** are named as the researchers behind the benchmark bicycle and the self-stable bicycle.
- The **USDA Forest Service** is named as the source of the bicycle trail grades.
- Component makers (SRAM, DT Swiss; for #6, Bosch) are sources of published sizes only. The lab names no brand.
- No real race is used; the race is fictional. (No official slopestyle or race rule about climbing was found or needed.)

## 10. Required disclaimers

- **Not riding advice:** "This lab works out what physics says about pedalling, climbing and braking. It isn't advice on how to climb, brake or ride any slope. Never test a pitch-over limit." (MTB limit.)
- **Not bike setup:** "Gear sizes and crank lengths here are numbers for a physics model. This isn't advice on what gearing or crank length to choose, buy or fit." (MTB limit: no setup advice.)
- **Not training advice:** "The pedal force and cadence are model values, not targets." (MTB limit.)
- **Not trail building:** "The trail grades are published design guidance quoted for their physics, not a guide to building a trail."
- **Models labelled:** "The team's bike is a published benchmark bicycle, not a real model; pedal force, cadence and the tuck are model values."
- **Fiction:** "The team and race are fictional; the research, grades and component sizes are real and credited."
- **Assist Mode, not legal advice:** "The power and speed limits are quoted to explain their physics. This isn't legal advice about where an e-bike may be ridden; local rules differ."
- **Assist Mode, never modify a motor:** "Never change or get around an e-bike's power or speed limit." (Nothing in the lab may suggest tuning or unlocking a real motor.)
- **Assist Mode, fiction:** "The company and its bike are fictional; the motor numbers come from a published data sheet, and the limits from EU and US law."

## 11. Open questions for the owner

1. **Concept:** decided at Gate A (2026-12-12): **Assist Mode**. Climb Spec's balance and wheel parts carry over into it.
   - **New for authoring:** motor torque against cadence isn't published (only peaks), so B2's cap model stands in. The motor's own spinning inertia has no source and is left out. No Tier A/B e-MTB weight was sourced (B1 is a model).
2. **Gear Ratio Lab:** link out to it from the Gears lesson (as Speed by Design links to Berm Lab), or rebuild its ratio-and-speed tool inside the new lab? Linking out is smaller and keeps its progress.
3. **The tuck (`angular-momentum`):** no sourced moment of inertia for a rider was found, so the in-air example would be a labelled model (A9). Acceptable, or would you rather use a bike-wheel demonstration (a spinning wheel on a turntable) as the angular-momentum example?
4. **Working name:** "Climb Spec"; authoring will propose the module name.
5. **Not verified:**
   - **NIST Eq. (27)'s printed form:** the scan's text layer garbles the equations; ℓ/H is read from the symbol definitions and the surrounding text, and matches the tabulated values' size. Check against the page image before authoring. **Not verified.**
   - **The Meijaard and Kooijman copies** were read on third-party hosts (the published PDFs); the TU Delft records were seen in search only.
   - **Crank torque's peak angle:** a crank-length study (core.ac.uk, search summary) puts the peak at about 110–170°. Not opened. **Not verified.** F6 gives only the shape.
   - **A second maker's gear range:** Shimano's cassette page refused the fetch (403); a 10–51 range is from general knowledge only. The 10–52 SRAM range came from retailer listings only. **Not verified**; F8 (10–50) is used.
   - **The Forest Service table's edition:** the bicycle table is dated 10/16/2008 in a 2017 handout; the current FSH 2309.18 section (which may add e-bike classes) wasn't read. **Not verified.**
   - **Bosch torque variants:** other pages list 100 or 120 Nm for newer units; BIKE magazine measured 86 Nm against a 100 Nm spec. **Not verified** (runner-up only).
   - **A rider's moment of inertia, slopestyle judging, and the Griphoist's "30:1 or more"** (search summaries only). **Not verified** (not used).
   - **Off-road adaptive handcycles (#7):** no study found. Handcycling studies are on road recumbents.
