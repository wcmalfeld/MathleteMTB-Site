---
slug: physics-u11-electricity-magnetism-and-the-e-mtb
sport: mtb
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-18
approval_note: "approve End of Line for Physics Unit 11"
---

# Research brief: Mathlete MTB, Physics Unit 11, Electricity, Magnetism, and the E-MTB

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/mtb-research/README.md` (its areas, source examples and limits). Every section is filled. "None found" is written rather than guessing. Sport: Mathlete MTB (named in the request). Written 2026-12-18.

## 1. Scope

- **Course and unit:** Physics, Unit 11: Electricity, Magnetism, and the E-MTB (`curriculum/course-map/physics.md`).
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Charge and Electric Fields (`phys1.electric-charge-and-field`) | `charge`, `coulombs-law`, `electric-field`, `potential-difference` |
| Current, Resistance, and Ohm's Law (`phys1.ohms-law`) | `current`, `ohms-law`, `resistance` |
| Series and Parallel Circuits (`phys1.circuits`) | `series`, `parallel`, `equivalent-resistance`, `battery-pack` |
| Electrical Power and Energy (`phys1.electrical-power`) | `electric-power`, `watt-hours`, `range`, `motor-climb` |
| Magnetism, Motors, and Generators (`phys1.magnetism-and-induction`) | `magnetic-field`, `motor-principle`, `induction`, `generators` |
| Electromagnetic Waves and Light (`phys1.electromagnetic-waves`) | `spectrum`, `em-wave-speed`, `wave-particle`, `em-devices` |

- **Already covered in MTB by:** nothing yet (all six topics, course map). Mathlete Ski has an approved brief for this unit (`ski-research/ski-physics-u11-electricity-and-magnetism.md`, "Beacon Bench": an avalanche beacon's 457 kHz coil, plus a lift-drive side mission) but no built lab; it is context, not coverage.
- **Kit check:** `learning-lab/lesson-kit/quantity.js` knows the watt, joule and kilowatt but not volts, amps, ohms, coulombs, watt-hours, amp-hours, teslas, gigahertz or electron-volts, and no kit module covers circuits or fields. Any Unit 11 lab (MTB or Ski) needs these added once, in the kit (§11, Q6).

## 2. Scenarios to avoid

From `used-concepts.md` and `lesson-library/index.md`, the close ones are:
- **Assist Mode (Physics U7)** used the e-MTB's mid-drive motor *mechanically*: cadence, pedal and motor torque, the EU and US power and speed limits, the drivetrain as a lever chain, pitch-over and wheel inertia. This brief stays on the *electrical* side: what happens between the cells and the motor's magnets. It reuses the legal limits only as the boundary the electrical system must respect, and recalculates nothing from U7's torque round.
- **Cycle Count (Algebra 2 U8)** used e-bike batteries as a log: range per lap, capacity fade over charge cycles, lifetime energy as a series. This brief doesn't model ageing or cycles. It opens the battery as a circuit (cells in series and parallel, internal resistance, current and heat); the `range` skill is a single short estimate, not the lab's question.
- **Speed by Design (U6) and Wheel Bench (Geometry U7)** used wheel rollout and rpm. The speed sensor here uses the same published circumference (F26) only to turn magnet pulses into a speed.
- **Hot Rotor (U9)** did energy on a descent. The regeneration claim check (§4) borrows only the idea of a descent's energy, as a model.
- **Mathlete Ski's Beacon Bench:** a coil's dipole field and 457 kHz radio. This brief doesn't use beacons, near fields or avalanche gear, and doesn't move that scenario onto a bike.
- **Race timing (heavily used):** a timing-hardware candidate was considered (#8) and set aside partly for this reason.

## 3. Candidate applications (at least five)

**Variety:** eight candidates from six of the README's areas: bike design and fit (1), components and mechanics (1, 6), racing and events (2, 4, 8), parks and operations (3), the industry and careers (5), navigation and the outdoors (2, 7). Candidate 2 comes from the "Not yet used" list (**lighting for night riding**).

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 (tier, or "none found") | Repetition risk |
|---|---|---|---|---|---|
| 1 | **End of Line: an e-MTB's electrical system, frame to first ride.** An electrical test engineer at a fictional e-MTB maker follows one bike down the line: the paint shop's electrostatic powder gun (charge, Coulomb, fields, kilovolts), the pack room (cells into a 36 V pack, series and parallel, internal resistance), the harness (Ohm's law, wire heating), the power budget (watts, watt-hours, a climb, charging time), the motor bench (force on a current, the brushless motor, back emf, the "does it recharge downhill?" claim, the dynamo as a generator, the speed sensor's magnet) and the end-of-line radio check (Bluetooth, GPS, the headlight's photons). | bike design and fit; components and mechanics | all 23 | **A:** OpenStax *College Physics 2e* ch 18–24 and 29; EU Reg. 168/2013 and 15 U.S.C. § 2085; GPS SPS Performance Standard; UL Standards & Engagement on UL 2849. **B:** a pack maker's 10S4P data sheet; a cell maker's ratings; Bosch battery and help-centre pages; a powder-gun manual (100 kV); PPG; Cyclingnews; Bluetooth SIG; O*NET. | e-MTB used twice (Assist Mode, Cycle Count), from mechanical and ageing angles |
| 2 | **Night Shift: lights for a 24-hour race.** A team's tech plans night laps: the organisers' light rules and hours of darkness, a battery light's watt-hours, a hub dynamo (6 V, 3 W) as a generator, the lamp as a resistor, LEDs as photons. | racing and events; navigation and the outdoors (lighting, "not yet used") | power, watt-hours, Ohm, series/parallel, induction, generators, spectrum, wave-particle; weak on charge, Coulomb and fields | **A:** two race organisers' rules (Epic Rides; 24 Hours of Great Glen); OpenStax. **B:** SON hub dynamo pages (6 V / 3 W, MTB thru-axle models). | not used |
| 3 | **The charging shed at a trail centre.** Sizing a trail centre's e-bike charging: sockets on one circuit in parallel, current and fuse rating, charger power, kWh per day, wire heating. | parks and operations | current, Ohm, parallel, power, watt-hours | **B:** mbr (16 free 13 A charging points at Coed y Brenin); E-MOUNTAINBIKE (a six-dock station; a 500 Wh battery full in 3 h). Mains voltage and circuit ratings: none opened. | close to Cycle Count's battery |
| 4 | **E-Enduro race day.** A racer's battery plan across liaison climbs, power stages and scheduled battery changes. | racing and events | power, watt-hours, range, motor-climb | **A:** UCI MTB World Series page ("two battery changes", "power stages … timed technical climbs"); no numbers. | race analytics heavily used; range in Cycle Count |
| 5 | **The paint shop alone.** Powder-coating a frame: the charged powder, the grounded frame, field lines, kilovolts. | the industry and careers; bike design | charge, Coulomb, field, potential difference only | **A:** OpenStax. **B:** Nordson manual (100 kV, 100 µA); PPG; O*NET lists "Electrostatic Powder Coating Tech". | not used (Wrap Lab is film, not paint) |
| 6 | **The speed sensor and the 25 km/h line.** A spoke magnet passing a sensor once per turn; pulses to speed; why the motor must cut out at the legal speed and what happens when the signal is tampered with. | components and mechanics | magnetic field, induction, em-devices; weak elsewhere | **A:** EU Reg. 168/2013. **B:** Bosch help centre (error 524001: speed signal manipulation → limp-home); Garmin's circumference chart. | wheel rollout used (Wheel Bench) |
| 7 | **Lightning on an exposed ridge.** Charge separation in a storm cloud, fields and potential difference. | navigation and the outdoors | charge, field, potential difference | **A:** NWS "Lightning science overview" (qualitative; no voltages or currents). | not used, but a weather-safety topic |
| 8 | **Timing hardware.** A transponder crossing a detection loop. | racing and events | induction, em-devices | **B:** MYLAPS calls the loop "the system's antenna"; no Tier A/B source on the induction mechanism. | race timing heavily used |

**Scores** (1–5 each):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 4 | 3 | 5 | 4 | **21** |
| 2 | 4 | 4 | 5 | 4 | 4 | **21** |
| 6 | 3 | 4 | 4 | 4 | 4 | 19 |
| 5 | 3 | 4 | 5 | 2 | 4 | 18 |
| 4 | 3 | 3 | 2 | 5 | 4 | 17 |
| 3 | 3 | 3 | 3 | 3 | 5 | 17 |
| 7 | 2 | 3 | 5 | 4 | 3 | 17 |
| 8 | 2 | 2 | 2 | 3 | 3 | 12 |

Notes on scores:
- **1 and 2 tie on 21.** Candidate 1 is recommended because it is the only one that needs all 23 skills, it is the course map's own framing ("the E-MTB" is in the unit title; the hooks are the battery, the motor, the dynamo hub and the wheel magnet), and candidates 5 and 6 fold into it naturally. Candidate 2 is new ground and is fully sourced as the runner-up; its dynamo hub appears in candidate 1 as the generator example, so choosing it later loses nothing (§11, Q1).
- **1 loses a point on feasibility** because the kit has no electrical units or circuit module yet (§1). It loses two on repetition because the e-MTB is used twice, though from different angles (§2).
- **7 fails the MTB limits:** a lesson on lightning on exposed trails reads as a decision about real weather. At most it is one line of context, and the NWS page gives no numbers.

**Pass 2 (deep sourcing):** candidates 1 and 2. Because candidate 1 includes the paint shop and the speed sensor, candidates 5 and 6 were sourced with it (F2–F4, F25, F26, F27).

**Why the others were set aside:**
- **6 (speed sensor):** one sensor covers one topic well. Kept as a mission inside candidate 1, framed as why the signal must be honest, never how to defeat it.
- **5 (paint shop):** strong for the first topic only. Kept as candidate 1's opening.
- **4 (E-Enduro):** the organiser's page gives the format but no numbers, and a battery plan repeats Cycle Count's range. Kept as context (§9).
- **3 (charging shed):** mostly power bookkeeping; the mains voltage and circuit ratings weren't sourced. Its two facts are used in candidate 1's charging step.
- **7 (lightning):** outside the MTB limits (weather decisions).
- **8 (timing):** heavily used setting, and no source explains the loop's physics.

## 4. Recommended application

**End of Line** (working name; candidate 1).
- **The student's role:** an electrical test engineer at a fictional e-MTB maker, signing off one new bike's electrical system before it leaves the factory. Each station is a real job on a real kind of line: paint, pack, harness, power, motor, end-of-line test.
- **The central question:** *where does an e-MTB's energy go, from the charge in its cells to the magnets in its motor, and what limits it at every step?*

It's the strongest option for four reasons:
- It needs every skill in the unit, in the order the energy flows, and each topic's formula is Tier A (OpenStax) with the bike supplying the numbers.
- Real e-MTB engineers would recognise every step: a 36 V pack built 10S4P from 18650 cells (F11), a brushless motor with permanent magnets switched by transistors (F23), a speed sensor that drops the bike into limp-home mode when its signal is manipulated (F25), the 250 W / 25 km/h and 750 W / 20 mph legal lines (F27, F28), and the UL 2849 tests a pack must pass (F29).
- It has a genuine claim to test: "does an e-MTB recharge on the descent?" A trade magazine says mid-drives aren't dynamos (F24); students compute the most a descent could ever give back (A10) and see why.
- It looks and feels like engineering: a pack designed from cells, a cable chosen by how hot it runs, a power budget signed off, a radio check passed.

**How it covers the topics:**
1. **Charge and Electric Fields (the paint shop):**
   - an electrostatic powder gun charges the powder; the grounded frame attracts it in an electrostatic field (F2, F3); the gun's output rating is 100 kV, 100 µA, negative (F4)
   - Coulomb's law between two model powder grains (F5); field lines from the charged tip to the grounded frame (F6, F7)
   - potential difference as energy per charge, ΔPE = qΔV: a charge through the gun's 100 kV, then the same idea for a 3.6 V cell (F8, F10)
2. **Current, Resistance, Ohm's Law (the harness):**
   - current as charge per second; a pack's 21 Ah as 75,600 C (F9, A3)
   - V = IR; R = ρL/A for a copper main cable, thick vs thin, and why longer, thinner and hotter means more resistance (F12, F13)
3. **Series and Parallel Circuits (the pack room):**
   - a real 10S4P e-bike pack: 36 V, 13.4 Ah, 480 Wh from 18650 cells; students check 36 × 13.4 ≈ 480 and find each cell's share (F11)
   - designing the fictional bike's 10S5P pack from a model cell with a real cell's ratings, 3.6 V and 4.2 Ah (F10, A2)
   - series and parallel rules, equivalent resistance, and internal resistance: emfs and internal resistances add in series; parallel lowers the internal resistance; terminal voltage V = emf − Ir sags under load (F14, F15, A4)
4. **Electrical Power and Energy (the power budget):**
   - P = IV, P = I²R: the current at the motor's rated 250 W and a model peak, the heat in the pack and the cable (F16, F27, A4, A5)
   - Wh ↔ Ah ↔ J: real batteries' Wh (F17); 1 kWh = 3.6 × 10⁶ J (F16)
   - a model range estimate from Wh and a model use rate (A9), kept short (§2)
   - motor-climb: the electrical power for the motor's share of a climb, given a model efficiency (A7, A8)
   - charging: a 750 Wh battery in about 6 h on a 4 A charger, and a 500 Wh battery full in 3 h on a trail-centre station, as average charging powers (F17, F18, F19)
5. **Magnetism, Motors, Generators (the motor bench):**
   - the field around the main cable, B = μ₀I/2πr (F22)
   - the force on a current, F = IlB sin θ, and the torque on a coil, τ = NIAB sin θ; how switching the current keeps a motor turning (F20, F21); the brushless e-MTB motor: permanent magnets and electromagnets switched by transistors (F23)
   - induction and Faraday's law; back emf grows with speed; a motor becomes a generator when its shaft is turned (F30–F32)
   - the claim check: "does it recharge on the descent?" (F24, A10)
   - a hub dynamo rated 6 V / 3 W as a real generator on a bike (F34)
   - the speed sensor: a spoke magnet passes the sensor once a turn; pulses → speed with the published circumference; what the motor does at 25 km/h, and why a manipulated signal puts the bike in limp-home mode (F25, F26, F27)
6. **Electromagnetic Waves and Light (the end-of-line radio check):**
   - c = fλ and the spectrum: Bluetooth LE at 2.402–2.480 GHz on 40 channels (F35), GPS L1 at 1575.42 MHz (F36), the headlight's visible light at 400–750 nm (F37)
   - wave and particle: a visible photon carries 1.63–3.26 eV, E = hf (F38)
   - em-devices: the phone app (data by radio), GPS (timing signals from satellites), the headlight (energy as light)

**The runner-up, Night Shift (candidate 2)**, would make the student a 24-hour race team's tech: organisers require a primary light of at least "six watts or 150 lumens" and a backup (F39), lights on from 8:15 pm to 6:00 am at another race, with "lights out to save batteries" banned (F40); a hub dynamo rated "6 Volt / 3 Watts", with thru-axle models "originally developed for … mountain bikes" (F34) against a battery light's watt-hours. It covers power, circuits, induction, generators and light well, but charge, Coulomb's law and fields would need a bolted-on warm-up.

## 5. Verified facts

All accessed 2026-12-18 unless marked "reused".

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | "like charges repel, unlike charges attract." | *College Physics 2e*, §18.3 Coulomb's Law, OpenStax, https://openstax.org/books/college-physics-2e/pages/18-3-coulombs-law | A (peer-reviewed open textbook) | text | 2026-12-18 | CC BY-NC-SA 4.0: cite only, don't copy text |
| F2 | In powder coating, "a unique spray gun applies an electrical charge to the powder coating"; parts are electrically grounded "to create an electrostatic field, which effectively attracts charged paint particles"; "the grounded parts are suspended on a conveyor system". | "Powder Application", PPG Industrial Coatings, https://www.ppg.com/en-US/industrial-powder/about-powder/powder-application | B (manufacturer) | Introduction; "Painting" step | 2026-12-18 | One coatings maker's description; not bike-specific; the lab names no brand |
| F3 | A powder-gun manual's start-up step: "First check that all electrostatically conductive parts within 5 m of the coating booth are grounded." | *PG 2-A Automatic Powder Gun* operating manual, Gema, https://www.gemapowdercoating.com/fileadmin/documents/User_Manuals/English/Guns/Automatic_Guns/PG2-AX-en.pdf | B (manufacturer) | "Powder coating – Start-up" (manual p. 10, issued 07/00) | 2026-12-18 | Read from the PDF's text layer; its technical-data table wasn't readable (§11) |
| F4 | A manual electrostatic powder spray gun's "Output Rating: 100 KV, 100 µA"; its power supply is listed as "POWER SUPPLY, 100 kV, negative". | *Encore® LT Manual Powder Spray Gun* customer product manual 1626659-02, Nordson Corporation, © 2026, https://emanuals.nordson.com/finishing/files/Powder/1626659.pdf | B (manufacturer) | specifications (manual p. 6); parts list, "Negative Power Supply/Gun Body Kits" | 2026-12-18 | One gun's maximum rating, not a typical operating voltage; the lab names no brand |
| F5 | F = k\|q₁q₂\|/r²; k = 8.988 × 10⁹ N·m²/C² ≈ 8.99 × 10⁹ N·m²/C²; an electron's and a proton's charge have magnitude 1.60 × 10⁻¹⁹ C. Example 18.1: electron and proton 0.530 × 10⁻¹⁰ m apart, F = 8.19 × 10⁻⁸ N, 2.27 × 10³⁹ times their gravitational attraction. | same source as F1 | A | Eq. 18.3; Example 18.1 | 2026-12-18 | Point charges |
| F6 | E = F/q, in newtons per coulomb (N/C); for a point charge E = kQ/r², "completely independent of the test charge". | *College Physics 2e*, §18.4 Electric Field: Concept of a Field Revisited, OpenStax, https://openstax.org/books/college-physics-2e/pages/18-4-electric-field-concept-of-a-field-revisited | A | Eq. 18.4–18.6 and text | 2026-12-18 | — |
| F7 | "the field lines point away from a positive charge and toward a negative charge"; "The strength of the field is proportional to the closeness of the field lines"; "Field lines can never cross." | *College Physics 2e*, §18.5 Electric Field Lines: Multiple Charges, OpenStax, https://openstax.org/books/college-physics-2e/pages/18-5-electric-field-lines-multiple-charges | A | text | 2026-12-18 | — |
| F8 | ΔV = ΔPE/q; 1 V = 1 J/C; "Voltage is the energy per unit charge"; two 12 V batteries, one moving 5000 C and one 60,000 C: "The car battery can move more charge than the motorcycle battery, although both are 12 V batteries"; 1 eV = 1.60 × 10⁻¹⁹ J. | *College Physics 2e*, §19.1 Electric Potential Energy: Potential Difference, OpenStax, https://openstax.org/books/college-physics-2e/pages/19-1-electric-potential-energy-potential-difference | A | Eq. 19.3–19.4; Example 19.1; text | 2026-12-18 | — |
| F9 | I = ΔQ/Δt; "an ampere is one coulomb per second"; Example 20.1: 720 C in 4.00 s is 180 A. | *College Physics 2e*, §20.1 Current, OpenStax, https://openstax.org/books/college-physics-2e/pages/20-1-current | A | Eq. 20.1–20.2; Example 20.1 | 2026-12-18 | — |
| F10 | A 21700 lithium-ion cell's ratings: "Nominal Voltage: 3.6 V"; "Typical Capacity: 4.2 Ah"; "Charge Current: 4.2 A"; "Discharge Current: 45 A"; "Max Weight: 70 g". | INR-21700-P42A product page, Molicel, https://www.molicel.com/product/inr-21700-p42a/ | B (manufacturer) | specifications | 2026-12-18 | One cell; the lab names no brand and calls it a model cell (A2) |
| F11 | An e-bike battery pack data sheet: "Battery pack 10S4P"; "Application: For e-bike (pedelec)"; "Cell type: 18650"; "Nominal capacity @ 25 °C: 13,4 Ah"; "Nominal voltage: 36 V"; "Nominal energy @ 25 °C: 480 Wh"; "Maximum continuous discharge current: 18 A"; "Maximum continuous charge current: 4 A"; "Weight: 2.9 kg"; tested to "UN 38.3, EN 15194". | CONGER 10S4P data sheet, BMZ Group, https://bmz-group.com/media/attachments/2025/06/23/bmz-conger-data-sheet_en.pdf (redirects to bmz-battery.com) | B (manufacturer) | "Technical specifications" table | 2026-12-18 | One pack; read from the PDF's text layer. Its numbers agree (36 V × 13.4 Ah = 482 Wh ≈ 480 Wh; 13.4 Ah ÷ 4 = 3.35 Ah per cell) |
| F12 | V = IR; "1 ohm = 1 volt per ampere"; substances for which Ohm's law holds "are called ohmic". | *College Physics 2e*, §20.2 Ohm's Law: Resistance and Simple Circuits, OpenStax, https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits | A | Eq. 20.4–20.5; text | 2026-12-18 | — |
| F13 | R = ρL/A: "the longer the cylinder, the greater its resistance", inversely proportional to cross-sectional area; metals' resistivity rises with temperature. Resistivity at 20 °C: copper 1.72 × 10⁻⁸ Ω·m, aluminum 2.65 × 10⁻⁸ Ω·m. | *College Physics 2e*, §20.3 Resistance and Resistivity, OpenStax, https://openstax.org/books/college-physics-2e/pages/20-3-resistance-and-resistivity | A | Eq. 20.11; Table 20.1 | 2026-12-18 | — |
| F14 | Series: R_s = R₁ + R₂ + …, the same current through each. Parallel: 1/R_p = 1/R₁ + 1/R₂ + …, the full source voltage across each, branch currents add; R_p is smaller than the smallest resistance. Example: 12.0 V with 1.00, 6.00 and 13.0 Ω: series 20.0 Ω and 0.600 A; parallel 0.804 Ω and 14.92 A. | *College Physics 2e*, §21.1 Resistors in Series and Parallel, OpenStax, https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel | A | Eq. 21.1, 21.2; Examples 21.1–21.2 | 2026-12-18 | — |
| F15 | emf is "the potential difference of a source when no current is flowing"; terminal voltage V = emf − Ir; in series "their internal resistances add" and emfs add; identical sources in parallel keep the same emf and "the total internal resistance is reduced". | *College Physics 2e*, §21.2 Electromotive Force: Terminal Voltage, OpenStax, https://openstax.org/books/college-physics-2e/pages/21-2-electromotive-force-terminal-voltage | A | Eq. 21.15; text | 2026-12-18 | Does not mention amp-hours |
| F16 | P = IV ("always valid"), P = V²/R and P = I²R; 1 kW·h = 3.6 × 10⁶ J; "The amount of heating by a power source is related to the power level and time it is applied." | *College Physics 2e*, §20.4 Electric Power and Energy, OpenStax, https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy | A | Eq. 20.30–20.32; text | 2026-12-18 | — |
| F17 | Integrated e-bike batteries' "Energy content" approx. 360–800 Wh (e.g. "PowerTube 750 … approx. 750 Wh", 4.3 kg); with the 4A charger, a full charge of the 750 Wh battery takes "approx. 6 hours" (500 Wh: 4.5 h). | "Integrated batteries", Bosch eBike Systems, https://www.bosch-ebike.com/en/products/batteries/powertube-compacttube | B (manufacturer) | comparison tables | 2026-12-18 | One maker's batteries; the page does not state the voltage (§11). The lab's battery is fictional. |
| F18 | Natural Resources Wales installed 16 free e-bike charging points at the Coed y Brenin trail centre; the chargers are 13 amp, with weatherproof sockets. | "Electric bike charging points installed at Coed y Brenin trail centre", *mbr*, 19 July 2023, https://www.mbr.co.uk/news/electric-bike-charging-points-installed-at-coed-y-brenin-trail-centre-428346 | B (established magazine) | article body | 2026-12-18 | Context; NRW's own page loaded empty (§11) |
| F19 | A trail-centre charging station (first UK one at Glentress) with 6 secure docks; on a 500 Wh battery, "full charge in 3hrs and 50% in 1hr". | T. Corfield, "Bosch roll out PowerStation charging stations in UK trail centres", *E-MOUNTAINBIKE*, 24 Feb 2019, https://ebike-mtb.com/en/bosch-powerstation-uk/ | B (established magazine) | article body | 2026-12-18 | A 2019 product; context and one charging-power check |
| F20 | F = IlB sin θ; direction by RHR-1; 1 T = 1 N/(A·m); Example 22.4: B = 1.50 T, l = 0.0500 m, I = 20.0 A → F = 1.50 N. | *College Physics 2e*, §22.7 Magnetic Force on a Current-Carrying Conductor, OpenStax, https://openstax.org/books/college-physics-2e/pages/22-7-magnetic-force-on-a-current-carrying-conductor | A | Eq. 22.16; Example 22.4 | 2026-12-18 | — |
| F21 | τ = NIAB sin θ, maximum NIAB at θ = 90°; in a DC motor the current is reversed as the coil passes θ = 0 so the torque keeps one direction and the coil rotates continuously. | *College Physics 2e*, §22.8 Torque on a Current Loop: Motors and Meters, OpenStax, https://openstax.org/books/college-physics-2e/pages/22-8-torque-on-a-current-loop-motors-and-meters | A | Eq. 22.19; text | 2026-12-18 | A brushed motor's switching; F23 gives the brushless version |
| F22 | Long straight wire: B = μ₀I/(2πr), μ₀ = 4π × 10⁻⁷ T·m/A; RHR-2; loop centre B = μ₀I/(2R); solenoid B = μ₀nI. | *College Physics 2e*, §22.9 Magnetic Fields Produced by Currents: Ampere's Law, OpenStax, https://openstax.org/books/college-physics-2e/pages/22-9-magnetic-fields-produced-by-currents-amperes-law | A | Eq. 22.20–22.23 | 2026-12-18 | — |
| F23 | "Permanent magnets sit in the mid-drive motor's centre"; "electromagnets (recognisable due to the wiring wrapped around them), surround the rest of the casing"; "Transistors manipulate the polarity of these electromagnets"; "Brushless electric motors convert the battery's energy to pedalling assistance"; sensors "measure your torque input, cadence and speed". | L. Branquinho, "How do electric bikes work?", *Cyclingnews*, 14 June 2021, https://www.cyclingnews.com/features/how-do-electric-bikes-work | B (established magazine) | body | 2026-12-18 | General description, no numbers |
| F24 | "Mid-drive motors aren't dynamos"; "With a hub-drive motor, you can theoretically harvest the kinetic energy of an e-bike on overrun"; "Without being able to use the traditional freehub system, a rear-hub motor capable of regenerative energy harvesting would be massively expensive"; "With the recharging potential in single digit percentages, it's just not worth it." | L. Branquinho, "Do electric bikes charge when you pedal?", *Cyclingnews*, updated 27 June 2022, https://www.cyclingnews.com/features/do-electric-bikes-charge-when-you-pedal | B | body | 2026-12-18 | A magazine's judgement; its "single digit percentages" isn't derived, so the lab treats it as a claim to test (A10) |
| F25 | Error 524001: speed signal manipulation detected; the eBike goes into limp-home mode with reduced drive-unit output; check the bike for manipulation and the magnets' position; after the manipulation is removed, full support returns after a 90-minute ride in limp-home mode; after the third time only a dealer can lift it. | Bosch eBike Systems Help Center, error 524001, https://www.bosch-ebike.com/en/help-center/error/524001 (redirects to help.bosch-ebike.com) | B (manufacturer) | error page | 2026-12-18 | The fetched page returned German text ("Manipulation des Geschwindigkeitssignals erkannt"); a search snippet of the same URL gave the English "Speed signal manipulation detected. Your eBike is therefore in limp-home mode, and reduced drive unit output is available to you." One maker's system |
| F26 | A speed sensor's wheel-size chart gives 2,326 mm for a 29 × 2.3 tire. | Garmin, Edge 830 manual, https://www8.garmin.com/manuals/webhelp/edge830/EN-US/GUID-DB0BC20A-DADF-41EB-A61C-14BEC158B43C.html | B | wheel size chart | 2026-12-12 (reused from U7 F10) | Manufacturer's chart |
| F27 | Excluded from EU type-approval: "pedal cycles with pedal assistance which are equipped with an auxiliary electric motor having a maximum continuous rated power of less than or equal to 250 W, where the output of the motor is cut off when the cyclist stops pedalling and is otherwise progressively reduced and finally cut off before the vehicle speed reaches 25 km/h". | Regulation (EU) No 168/2013, Article 2(2)(h), https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32013R0168 | A | Article 2(2)(h) | 2026-12-12 (reused from U7 R1; today's re-fetch returned an empty page) | Original 2013 text; amendments not checked |
| F28 | A "low-speed electric bicycle" has "fully operable pedals and an electric motor of less than 750 watts (1 h.p.)", and a top speed on paved level ground, motor only, with a 170-pound rider, under 20 mph. | 15 U.S.C. § 2085(b), Cornell LII, https://www.law.cornell.edu/uscode/text/15/2085 | A | subsection (b) | 2026-12-18 (re-checked; also U7 R3) | Federal product definition; states set riding rules and classes (not used) |
| F29 | UL 2849 testing of an eBike electrical system includes charging and discharging the pack at the maker's highest rated temperature while monitoring voltage, current and temperature; water splash (IPX4); vibration and shock; and an overcharge test to 110% of the maximum specified voltage, "to withstand an overcharge condition"; failure includes "any indication of fire, explosion, rupture, electrolyte leakage, or electric shock hazard." | "How UL 2849 addresses the risk of electrical shock and fire from e-bikes", UL Standards & Engagement, https://ulse.org/news/ul-standards-engagement-e-scooter-e-bike-battery-fires-how-ul-2849-addresses-risk-electrical-shock/ | A (standards body) | body | 2026-12-18 | Describes tests, not how to build or repair a pack |
| F30 | emf = −N ΔΦ/Δt; Φ = BA cos θ; Lenz's law: "induction opposes any change in flux". Example 23.1: a 6.00 cm loop, B cos θ from 0.0500 to 0.250 T in 0.100 s → 22.6 mV. | *College Physics 2e*, §23.2 Faraday's Law of Induction: Lenz's Law, OpenStax, https://openstax.org/books/college-physics-2e/pages/23-2-faradays-law-of-induction-lenzs-law | A | Eq. 23.1–23.2; Example 23.1 | 2026-12-18 | — |
| F31 | Generator: emf = NABω sin ωt, peak emf₀ = NABω; "a motor becomes a generator when its shaft rotates". Example 23.4: 200 turns, 5.00 cm radius, 1.25 T, ω ≈ 104.7 rad/s → peak ≈ 206 V. | *College Physics 2e*, §23.5 Electric Generators, OpenStax, https://openstax.org/books/college-physics-2e/pages/23-5-electric-generators | A | Eq. 23.18, 23.20; Examples 23.3–23.4 | 2026-12-18 | — |
| F32 | "The motor thus acts as a generator whenever its coil rotates"; "Back emf is the generator output of a motor, and so it is proportional to the motor's angular velocity"; "When a motor first comes on, it draws more current than when it runs at its normal operating speed." | *College Physics 2e*, §23.6 Back Emf, OpenStax, https://openstax.org/books/college-physics-2e/pages/23-6-back-emf | A | text | 2026-12-18 | No mention of regenerative braking |
| F33 | O*NET lists "Electrostatic Powder Coating Tech" as an apprenticeship title and "Powder Coater" as a sample title for Coating, Painting, and Spraying Machine Setters, Operators, and Tenders; tasks include "Hold or position spray guns to direct spray onto articles." | *51-9124.00*, O*NET OnLine (U.S. Department of Labor), https://www.onetonline.org/link/summary/51-9124.00 | A | sample titles; apprenticeship; tasks | 2026-12-18 | US occupation |
| F34 | Hub dynamos for thru-axle forks, all rated "6 Volt / 3 Watts conforming to German legal regulations"; "Originally developed for the extreme demands on suspension forks and disc brakes of mountain bikes"; weights 400–480 g. | "Hub dynamos for thru axles", SON (Wilfried Schmidt Maschinenbau), https://nabendynamo.de/en/products/hub-dynamos/for-thru-axles/ | B (manufacturer) | page text; model table | 2026-12-18 | One maker; no output-vs-speed numbers on this page |
| F35 | Bluetooth LE: "40 channels in the 2.4GHz unlicensed ISM frequency band"; band 2.402–2.480 GHz; channels 2 MHz apart (3 advertising, 37 data); frequency hopping. | "Understanding Bluetooth Technology", Bluetooth SIG, https://www.bluetooth.com/learn-about-bluetooth/tech-overview/ | A (the standard's own body) | text; specifications table | 2026-12-18 | — |
| F36 | "The performance specifications in this edition of the SPS PS apply to the L1 (1575.42 MHz) Coarse/Acquisition (C/A) signal"; "All satellites transmit right-hand circularly polarized (RHCP) signals at 1575.42 MHz". | *GPS Standard Positioning Service (SPS) Performance Standard*, 5th ed., April 2020, U.S. DoD, https://www.gps.gov/sites/default/files/2025-07/2020-SPS-performance-standard.pdf | A | §1 (scope) and §2.2.1.1 "L1 Signals" | 2026-12-18 | Read from the PDF's text layer |
| F37 | c = fλ, c = 3.00 × 10⁸ m/s; order radio/TV, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays; visible light "between 400 nm and 750 nm"; microwave ovens 2.45 GHz; mobile phones about 1.9 GHz. | *College Physics 2e*, §24.3 The Electromagnetic Spectrum, OpenStax, https://openstax.org/books/college-physics-2e/pages/24-3-the-electromagnetic-spectrum | A | Eq. 24.11; text | 2026-12-18 | — |
| F38 | E = hf; h = 4.14 × 10⁻¹⁵ eV·s; "A photon is a quantum of EM radiation"; visible photons 1.63 to 3.26 eV. | *College Physics 2e*, §29.3 Photon Energies and the Electromagnetic Spectrum, OpenStax, https://openstax.org/books/college-physics-2e/pages/29-3-photon-energies-and-the-electromagnetic-spectrum | A | Eq. 29.6; text | 2026-12-18 | — |
| F39 | 24 Hours in the Old Pueblo (Arizona) starts "at 12:00 PM on Saturday" and runs 24 hours; the rules require a primary light of at least "six watts or 150 lumens during the night ride" and a secondary light. | "Rules and expectations", Epic Rides, https://epicrides.com/events/24-hours-in-the-old-pueblo/event-guide/rules-and-expectations/ | A (organiser) | rules | 2026-12-18 | Runner-up; one event's rules |
| F40 | 24 Hours of Great Glen: a primary light on bike or helmet and a backup are required; lights are inspected; "After 8:15pm on Saturday, riders are required to ride with the lights on"; "Riding with lights out to save batteries is both dangerous and against the rules"; lights may be turned off "After 6:00am on Sunday". | "Rules and regulations", 24 Hours of Great Glen, https://greatglentrails.com/24-hours/rules-and-regulations/ | A (organiser) | rules 16–17 | 2026-12-18 | Runner-up; one event's rules |
| F41 | UCI E-Enduro World Cup format: "There are two battery changes scheduled in"; power stages are "timed technical climbs". | "What is E-Enduro?", UCI Mountain Bike World Series, 2 June 2023, https://www.ucimtbworldseries.com/news/what-is-e-enduro | A (organiser) | body | 2026-12-18 | Context only; 2023 format; no battery-size rule on the page |
| F42 | Electrical Engineers: "Design, implement, maintain, or improve electrical instruments, equipment, facilities…"; "Investigate or test vendors' or competitors' products." | *17-2071.00 Electrical Engineers*, O*NET OnLine, https://www.onetonline.org/link/summary/17-2071.00 | A | Tasks | 2026-12-18 | US occupation |
| F43 | Electrical and Electronic Engineering Technologists and Technicians: "Set up and operate specialized or standard test equipment to diagnose, test, or analyze" electronic performance; "Assemble, test, or maintain circuitry or electronic components, according to engineering instructions". | *17-3023.00*, O*NET OnLine, https://www.onetonline.org/link/summary/17-3023.00 | A | Tasks | 2026-12-18 | US occupation |
| F44 | Bicycle repairers "Repair and service bicycles". | O*NET 49-3091.00, https://www.onetonline.org/link/summary/49-3091.00 | A | summary | 2026-12-04 (reused, U9 F20 / U10 F22) | — |


## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | Two powder grains, and the gun's tip, are treated as **point charges** with model charges; the frame is a grounded conductor drawn with field lines. | Real powder clouds, corona discharge, the frame's shape | Coulomb's law and field lines are defined for point charges; the gun and grounding are real (F2–F4) | F2–F7 |
| A2 | The fictional bike's pack is built from a **model cell with a real cell's ratings**: 3.6 V, 4.2 Ah, 70 g. | Cell chemistry, voltage changing with charge, cell-to-cell spread | F10's ratings; the pack's 10S layout matches a real 36 V pack (F11) | F10, F11 |
| A3 | The pack is **10S5P**: 36 V, 21 Ah, 756 Wh, 50 cells, 3.5 kg of cells. Its charge is 21 Ah = 75,600 C. | Real packs' layouts vary | 10S makes 36 V as in F11; 756 Wh sits beside real 750 Wh batteries (F17), whose 4.3 kg total is plausibly cells plus case | F10, F11, F17 |
| A4 | Each cell has a **model internal resistance** of 0.020 Ω, constant, so the pack's is 10 × 0.020 ÷ 5 = 0.040 Ω. | Resistance changing with temperature, charge and age | F15's series and parallel rules; the value is labelled a model (the maker's impedance figure wasn't opened, §11) | F15 |
| A5 | The **main cable** is copper, 1.0 m of conductor in total (out and back), with a model cross-section of 2.5 mm² (thick) or 0.5 mm² (thin). | Connectors, real cable specifications | R = ρL/A with copper's ρ (F13); real cable sizes are a setup decision the lab doesn't make | F13, F16 |
| A6 | The motor's **rated 250 W** and a **model peak electrical draw** of 600 W at 36 V. | Real controllers' current limits | 250 W is the EU line (F27); 600 W echoes the peak in U7's sourced motor data, labelled a model here | F27 |
| A7 | **The climb:** rider and bike 100 kg (model) at 3.0 m/s up a 15% grade; mechanical power m·g·v·sin θ; the motor supplies a model 250 W of it. | Rolling resistance and drag (left out, or one labelled extra force), the rider's share varying | U4's climbing-power method; 15% is inside the Forest Service's bicycle grades used in U7 | F27 |
| A8 | **Motor efficiency** is a model 80% (electrical in → mechanical out). | Real efficiency maps | No Tier A/B number was opened (§11); the label says so | — |
| A9 | **Range** uses a model energy use per km of climbing (for example 20 Wh/km); one estimate, not a log. | Terrain, rider, mode, temperature (F17's maker lists many factors in Cycle Count's brief) | Keeps clear of Cycle Count (§2) | F17 |
| A10 | **The regeneration ceiling:** the most a descent could give back is its height energy, m·g·h, with every loss ignored; e.g. 100 kg dropping 300 m = 294 kJ ≈ 81.7 Wh ≈ 11% of the 756 Wh pack. Real recovery would be far less (brakes, drag, rolling, motor and battery losses; a mid-drive sits behind the freehub, F24). | All losses | A model upper bound, so students judge F24's claim themselves | F16, F24, F32 |
| A11 | **The speed sensor:** one magnet pulse per wheel turn; speed = circumference ÷ time between pulses. | Sensor electronics (reed switch, Hall sensor or coil: not sourced, §11) | F25, F26 | F25, F26, F27 |
| A12 | **The radio check:** c = 3.00 × 10⁸ m/s in air; Bluetooth at a model mid-band 2.44 GHz; a model blue LED at 450 nm. | Air's refractive index; real LED spectra | F35, F37, F38 | F35–F38 |
| A13 | **The dynamo:** 6 V and 3 W into a lamp modelled as a fixed resistor. | Real dynamos' output with speed; LED drivers | F34's rating; OpenStax's P = V²/R | F16, F34 |

**Proposed classroom numbers** (all computed now; the spec recomputes them in code):
- **Paint shop:** two model grains of 1.0 × 10⁻¹² C each, 1.0 mm apart: F = 8.99 × 10⁻⁹ N (repulsion). One electron's charge through 100 kV gains 100 keV = 1.60 × 10⁻¹⁴ J. A model grain's charge through a stated potential difference: spec chooses.
- **Pack:** 10S5P of 3.6 V / 4.2 Ah cells → 36 V, 21 Ah, 756 Wh, 2.72 MJ, 75,600 C, 50 cells, 3.5 kg of cells. Check on the real pack: 36 V × 13.4 Ah = 482 Wh ("480 Wh"); 13.4 ÷ 4 = 3.35 Ah per cell.
- **Under load:** 600 W ÷ 36 V ≈ 16.7 A; pack internal resistance 0.040 Ω → voltage sag ≈ 0.67 V, heat in the pack ≈ 11.1 W.
- **Cable:** 2.5 mm² copper, 1.0 m: R = 6.88 mΩ → 1.9 W at 16.7 A; 0.5 mm²: 34.4 mΩ → 9.6 W.
- **Climb:** 100 kg, 3.0 m/s, 15% grade → about 436 W mechanical in all; the motor's 250 W share at 80% → 312.5 W electrical → about 8.7 A at 36 V.
- **Charging:** 750 Wh in about 6 h → about 125 W average; 500 Wh in 3 h → about 167 W; half of 500 Wh in the first hour → about 250 W (F17, F19).
- **Field round the cable:** 16.7 A at 1.0 cm → B = 3.3 × 10⁻⁴ T.
- **Speed sensor:** 2.326 m circumference; at 25 km/h (6.94 m/s) the magnet passes about 2.99 times a second, one pulse every 0.335 s.
- **Regeneration ceiling:** 300 m descent, 100 kg → 81.7 Wh, about 11% of the pack, before any loss.
- **Dynamo:** 6 V, 3 W → 0.5 A and a 12 Ω model lamp.
- **Radio:** 2.44 GHz → λ ≈ 12.3 cm; 1575.42 MHz → λ ≈ 19.0 cm; 450 nm → f ≈ 6.67 × 10¹⁴ Hz, E ≈ 2.76 eV (inside 1.63–3.26 eV).

## 7. Fictional elements

- **The maker and its people:** a fictional e-MTB maker and its line (name chosen at the spec stage and checked against real brands), a line lead and a test engineer (pronouns stated, or they/them). The owner may prefer to continue a fictional organisation from an earlier unit (§11, Q2).
- **The bike and its parts:** the fictional bike's pack (10S5P), cell, cable, motor figures, efficiency, climb, descent and radio values.
- **The artifact:** an end-of-line sign-off sheet (named at the spec stage).
- **The label students see:** "The company, its people and its bike are fictional. Cell, pack, cable, motor and charging figures are model values for physics, based on published ratings where marked. They are not measurements of any product, and no real brand's product is shown."

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Electrical engineers | Design and test electrical equipment, including other makers' products | Pack design, power budgets, motor physics | F42 |
| Electrical and electronic engineering technologists and technicians | Run test equipment, assemble and test circuitry to engineering instructions | Series and parallel circuits, Ohm's law, measurement | F43 |
| Coating, painting and spraying machine operators (including electrostatic powder coating) | Apply finishes with spray guns, including powder coating | Charge, fields, potential difference | F33 |
| Bicycle repairers | Repair and service bicycles | Reading a speed-sensor fault (F25) as a physics problem | F44 |

## 9. Events and industry examples

Named as context, never as affiliation:
- **UCI E-Enduro World Cup** (F41): e-MTB racing with scheduled battery changes and timed technical climbs. One line of context in the power lesson.
- **Trail-centre charging** at Coed y Brenin (F18) and the first UK trail-centre charging station at Glentress (F19).
- **The rules the electrical system must respect:** EU Regulation 168/2013 (F27) and the US federal definition (F28); UL 2849's tests (F29).
- **Runner-up only:** 24 Hours in the Old Pueblo and 24 Hours of Great Glen (F39, F40).
- No maker is named in the lab; maker pages (F2–F4, F10, F11, F17, F23, F25, F34) are sources only.

## 10. Required disclaimers

1. "The company, its people and its bike are fictional. Cell, pack, cable, motor and charging figures are model values for physics, not measurements of any product or recommended settings."
2. "Never open, rebuild, rewire or modify an e-bike battery, charger, motor or speed sensor. Lithium-ion packs can cause fires and electric shock. Charging and battery care follow the maker's instructions, and repairs belong to a trained dealer or mechanic."
3. "E-bike motors are limited by law (for example 250 W and 25 km/h in the EU). This lab explains why the speed signal matters. It gives no information on changing or getting round those limits, and tampering with a speed sensor is against the rules in many places and can be dangerous."
4. "The 100 kV powder gun is industrial equipment operated by trained staff. The numbers are physics, not instructions."
5. "Range, climbing and charging numbers are models, not predictions for any bike or ride."
6. The MTB limits (README): no riding, bike setup, trail-building or training advice. Lightning and weather are not part of this lab.

## 11. Open questions for the owner

1. **Concept:** End of Line (recommended) or Night Shift (runner-up; tied on 21). A middle path: End of Line with an optional Night Shift mission in the generators lesson (the dynamo is already in it).
2. **Setting:** a new fictional e-MTB maker (default), or continue an earlier fictional organisation (Halden Test Works from U10, or Ardoise Racing from U8–U9 as the customer whose race bike comes off the line)?
3. **Model numbers to approve:** 10S5P of 3.6 V / 4.2 Ah cells (A3); 0.020 Ω per cell (A4); 2.5 and 0.5 mm² cable (A5); 600 W peak (A6); 100 kg, 3.0 m/s, 15% (A7); 80% efficiency (A8); 300 m descent (A10).
4. **The paint shop opening:** keep it (the only authentic MTB source for Coulomb's law found), or replace it with a simpler static-charge warm-up?
5. **The speed-sensor mission:** included by default, framed only as "why the signal must be honest". Drop it if the owner would rather not mention tampering at all.
6. **Kit work (for authoring and the build):** the kit needs electrical units (V, A, Ω, C, Wh, Ah, mAh, T, Hz/kHz/MHz/GHz, eV, kV, µA) in `quantity.js`, and probably a small circuits module (series, parallel, equivalent resistance, terminal voltage). Mathlete Ski's Unit 11 would share them.
7. **Not verified** (left out of the tables, or flagged):
   - **The cell's DC impedance** (16 mΩ at 10 A, 1 s) and charge voltage 4.2 V: Molicel's data-sheet PDF was seen in search results only. A4 uses a labelled model value instead.
   - **A second maker's 36 V battery:** Shimano's BT-E8036 page (36 V, 17.5 Ah, 630 Wh) refused the fetch (403); the Bosch PowerTube 750's 36 V / 20.1 Ah appeared only in retailer listings and a manual on manualslib. The 36 V in the brief rests on F11 alone.
   - **Bosch speed-sensor gaps** (5–17 mm, 2–15 mm, "emergency mode"): manuals on manualslib (a third-party host) only. Not used.
   - **Bosch help centre, error 514002** ("Check the rim magnet and spoke magnet, if present…"): seen in a search snippet only, not opened. Not used.
   - **CPSC's proposed e-bike battery rule** (Federal Register, 24 June 2026, adopting UL 2849 with changes) and the "11% compliance" figure: the Federal Register redirected to a block page and CPSC pages returned 403. Not used.
   - **Gema PG 2-AX's rated output (98 kV, 100 µA):** the manual's technical-data table wasn't in the text layer. F4 uses Nordson's.
   - **Nordson's product page** ("100 kV electrostatic power supply"): 403.
   - **Natural Resources Wales's own news page:** loaded empty; F18 uses *mbr*.
   - **Carbon frames can't be powder coated** (not conductive): one retailer/blog result only. Not used, though it would be a good field-and-conductor question if a Tier B source is found.
   - **Mid-drive regeneration:** a USPTO patent application and an Electrek piece were seen in search only. F24 is the only source used.
   - **Motor efficiency** (vendors' "85–90%"): blog only; A8 is a model.
   - **E-bike motor sensors' physics** (reed switch, Hall sensor or coil): not sourced; A11 avoids naming it.
   - **UCI E-Enduro battery rules:** the rulebook clause wasn't opened; search results suggested the World Cup was paused for 2025 and resumed later. F41 is the 2023 format only.
   - **Timing loops' induction physics** (MYLAPS): no source explains it.
   - **SON's rated-output speed** (about 15 km/h in large wheels) and efficiency: brochure and retailers only.
   - **UK mains voltage** for the Coed y Brenin sockets: not sourced; use only "13 A" unless authoring sources it.
   - **EU 168/2013:** today's re-fetch returned an empty page; F27 rests on U7's reading of 2026-12-12. Later amendments not checked.
   - **Lightning:** the NWS page is Tier A but gives no numbers, and the topic is outside the MTB limits. Not used.
8. **OpenStax licence:** *College Physics 2e* is CC BY-NC-SA 4.0; the lab cites it, as earlier labs do, and copies no text or figures.
