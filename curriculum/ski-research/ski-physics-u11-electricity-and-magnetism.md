---
slug: ski-physics-u11-electricity-and-magnetism
sport: ski
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate A): "approve all 11 concepts, use Cinder Peak", in answer to the summary listing the recommended concept for each unit. The recommended concept is approved, set at Cinder Peak (the fictional mountain and terrain park of Soft Landings).'
---

# Research brief: Mathlete Ski, Physics Unit 11, Electricity, Magnetism, and the Mountain

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/ski-research/README.md` (areas, source examples and limits). Written 2026-12-16 from the course plan (`product-specs/skiPhysicsCourse.md` §3: "Beacon: a 457 kHz transmitter's magnetic field, induction and radio waves (physics only); lift motors for power"; Unit 11 is a freeride ★ unit). The owner was away, so open decisions are in §11.

## 1. Scope

- **Course and unit:** Physics, Unit 11: Electricity, Magnetism, and the E-MTB (`curriculum/course-map/physics.md`). Ski's own wording (`content/classes/sport-text.mjs`): **"Electricity, Magnetism, and the Mountain"**, with the unit question "How do electric motors drive a chairlift, and how does an avalanche beacon's radio signal travel?" Ski's topic text for Electrical Power and Energy: "Electrical power, energy in watt-hours and kilowatt-hours, and a lift motor's power on a climb."
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Charge and Electric Fields (`phys1.electric-charge-and-field`) | `charge`, `coulombs-law`, `electric-field`, `potential-difference` |
| Current, Resistance, and Ohm's Law (`phys1.ohms-law`) | `current`, `ohms-law` (V = IR), `resistance` |
| Series and Parallel Circuits (`phys1.circuits`) | `series`, `parallel`, `equivalent-resistance`, `battery-pack` |
| Electrical Power and Energy (`phys1.electrical-power`) | `electric-power` (P = IV, P = I²R), `watt-hours` (Wh, Ah, J), `range` (estimate from battery energy and use), `motor-climb` (electrical power for a climb, given an efficiency) |
| Magnetism, Motors, and Generators (`phys1.magnetism-and-induction`) | `magnetic-field` (incl. the field around a current), `motor-principle`, `induction`, `generators` |
| Electromagnetic Waves and Light (`phys1.electromagnetic-waves`) | `spectrum`, `em-wave-speed` (c = fλ), `wave-particle`, `em-devices` |

- **Already covered in this sport by:** nothing yet. **MTB** has no Unit 11 lab either (course map: "nothing yet" for all six topics), so this would be the first Unit 11 lab on the site. **Kit check:** no lesson-kit module covers charge, circuits or fields (`learning-lab/lesson-kit/`: the only electrical word in any module is the watt in `quantity.js`, which also lacks V, A, Ω, C, Wh, mAh, kHz/MHz and A/m).

## 2. Scenarios to avoid

- **Ski used concepts** (`ski-research/used-concepts.md`): Lift Line (lift profile, slope, cable speed and hourly capacity), Carve Lab, Soft Landings. Lift Line is the only close one: this brief uses a lift only for its **electric drive** (motor principle, power on a full uphill load, feeding energy back), never its profile or capacity as the question. The course plan also gives Ski Unit 7 the bullwheel drive for torque and gear ratio; the lift mission here stays on the electrical side (§11 Q3). The planned Ski Lab tool **Snowmaking Planner** is close to candidate 3, which is set aside.
- **MTB:** no MTB Unit 11 lab exists, so nothing can be "moved onto snow". The MTB course's own Unit 11 framing is the e-MTB (battery, motor). Assist Mode (MTB U7) and Cycle Count (Alg 2) already use an e-MTB motor and battery; this brief avoids a "battery range" lab for that reason, and the beacon has no bike equivalent.
- **Lightning on lifts:** considered and excluded as a candidate. It is a safety-decision topic (when lifts close), which the Ski limits rule out; at most it is context.

## 3. Candidate applications (at least five)

Candidate 3 comes from the "Not yet used" list (snowmaking water and energy use). Areas from the README: 2 equipment, 3 mountain operations, 7 navigation and the outdoors, 8 industry and careers (four areas).

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 | Repetition risk |
|---|---|---|---|---|---|
| 1 | **Beacon Bench:** a test engineer at a fictional radio test lab checks a fictional avalanche beacon against the published 457 kHz standard: its battery pack and current, its average power and send-hours, the magnetic field of its coil and how fast it falls with distance, the induced emf in a receiving coil, its wavelength and why it works in the near field. A short side mission at the resort's lift drive covers the motor, the generator and motor-climb power. | 7 navigation/outdoors (beacon as kit, physics only); 2 equipment | all six topics (charge via the lodge-spark warm-up; motor-climb via the lift side mission) | **Tier A:** ETSI EN 300 718-1 (read in full); ISSW 2018 O18.4 (read in full); OpenStax physics. **Tier B:** Mammut product pages; arXiv dipole model | Not on any list; no MTB equivalent |
| 2 | **Bullwheel Power:** the resort's lift-drive analyst finds the electrical power a full chairlift needs, the motor's current, efficiency losses as heat, and the energy fed back by a downhill-loaded lift | 3 mountain operations | power, motor-climb, motor-principle, generators, current, P = I²R | Tier B: Leitner DirectDrive page (permanent-magnet synchronous, gearless, active front end feeds the grid); ACEEE 2001 end-use table | Lift Line (lifts); Ski U7 plan (bullwheel); Assist Mode (motor) |
| 3 | **Snowmaking load:** an energy analyst sizes a resort's snowmaking and lift electricity (kW, kWh, cost) from an end-use table | 3 mountain operations ("Not yet used") | electric-power, watt-hours | Tier A/B: ACEEE 2001 paper (snowmaking ≈ ¾ of a typical New England area's electricity, lifts 20%); a Quebec regulatory filing (search snippet only) | Planned Snowmaking Planner tool; Hot Rotor-style energy accounting |
| 4 | **Gate Read:** how an RFID lift ticket with no battery is powered and read at the gate: 13.56 MHz, induction from the reader's coil, near-field range, data rate | 8 industry; 3 operations | induction, magnetic-field, em-wave-speed, spectrum, em-devices | Tier B: RFID Journal (Alta, Axess, 13.56 MHz, ISO 15693); NXP ICODE SLIX page (no battery, up to 1.5 m). ISO/IEC 15693 itself is paywalled | Not used; same induction physics as #1 |
| 5 | **Heated Gear:** a heated glove's battery pack (cells in series and parallel), heater resistance, current, P = V²/R and run time | 2 equipment | ohms-law, resistance, series, parallel, battery-pack, power, watt-hours | Weak Tier B: retail listings of manufacturer specs (e.g. 7.4 V, 2200–2600 mAh); no heater wattage found | Not used; close to e-MTB battery labs |
| 6 | **Electric Snowcat:** a battery groomer's pack energy, run time and charging power | 3 mountain operations | watt-hours, range, power | Tier B (search only): PistenBully 100 E data sheet (196 kWh, up to 3 h); not opened | Close to Cycle Count's e-bike battery |

**Scores**

| # | Math is necessary | Real grounding | Low repetition | Engaging | Feasible | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 5 | 5 | 5 | 4 | **24** |
| 4 | 3 | 3 | 5 | 4 | 4 | **19** |
| 5 | 4 | 2 | 4 | 3 | 5 | 18 |
| 2 | 4 | 3 | 2 | 3 | 5 | 17 |
| 3 | 3 | 4 | 3 | 2 | 5 | 17 |
| 6 | 3 | 3 | 2 | 3 | 5 | 16 |

Notes on scores: #1 loses a point on feasibility because the kit has no electrical module or units yet (§11 Q6). #4 has the right physics but covers only two or three of the six topics, and its standard is paywalled.

**Pass 2:** candidates 1 and 4. Because the recommendation (#1) includes a lift-drive side mission for `motor-climb`, `motor-principle` and `generators`, the lift-drive facts from candidate 2 were also sourced (F17, F18, F22).

Why the others were set aside:
- **#5 Heated Gear:** the best fit for Ohm's law, but no heater wattage or resistance from a manufacturer could be found, only retail listings. It could return as a short warm-up if a manufacturer spec sheet turns up.
- **#2 Bullwheel Power:** a lift is already Lift Line's subject and Ski Unit 7's planned drive; as a whole lab it misses charge, circuits and waves. Kept as a side mission inside #1.
- **#3 Snowmaking load:** mostly bookkeeping with kWh (one topic), and the owner has a Snowmaking Planner tool planned.
- **#6 Electric Snowcat:** another battery-range exercise, which Cycle Count and Assist Mode already do for the e-MTB.

## 4. Recommended application

**Beacon Bench.** The student is a test engineer at a fictional radio test lab, checking a fictional avalanche beacon against the published European standard for 457 kHz beacons (F1–F8). Every number they check is physics: what's inside the case, how the coil's field spreads, why it reaches only tens of metres, and why the receiver hears it. The lab never teaches how to search for anyone; it says so on the first screen and points students to avalanche courses (§10). The central question is the unit's own: *how does a beacon's signal travel, and what powers it?*

- **Charge and Electric Fields:** a warm-up with the lodge-carpet spark (the course map's Ski hook): charging by friction, Coulomb's law between two small charges (F14), field lines, and voltage as energy per charge, leading to the beacon's 1.5 V cells (F11).
- **Current, Resistance, Ohm's Law:** the beacon's battery drives current through its circuit; average current from capacity and send-hours (A7), and V = IR for a modelled coil-driver resistance (A8, labelled simplified).
- **Series and Parallel Circuits:** three 1.5 V AAA cells in series make 4.5 V (F11); a two-cell model (F12) for comparison; series and parallel resistor networks in a simplified driver; the `battery-pack` skill on the cells' voltage and capacity.
- **Electrical Power and Energy:** battery Wh, J and Ah, average power from about 300 send-hours (F11, A7), and the duty cycle set by the standard's keying (F3: on at least 70 ms in each 1 000 ± 300 ms). The **lift side mission** gives `motor-climb`: the electrical power to lift a full chairlift's riders up a fictional rise at a stated efficiency (F17, A10).
- **Magnetism, Motors, Generators:** the transmit coil is a current loop and so a magnetic dipole (F15); its field falls about as 1/r³ far from the coil (F15, F16). Students compare the standard's minimum field at 10 m (F5) with the receiver's sensitivity limit (F6) to estimate a range, then see why real beacons reach farther (F10, A5). A receiving coil turns the changing field into an emf by Faraday's law (F13). The lift side mission adds the permanent-magnet motor and its drive's ability to feed power back to the grid (generator, F17–F18).
- **Electromagnetic Waves:** λ = c/f gives about 656 m at 457 kHz (F2, F21), so a beacon always works well inside the near-field distance λ/2π ≈ 104 m that the standard itself uses (F8). Students place 457 kHz, a 446 MHz radio (F9), a 13.56 MHz lift ticket (F23) and light on the spectrum, and compare wave and particle pictures.

It's the strongest option because the core numbers come from a harmonised standard students can read for themselves (Tier A), the physics is unusually clean (a coil, a dipole, a near field), and it's freeride's signature piece of kit. It is also the only candidate that reaches all six topics without forcing.

## 5. Verified facts

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | The standard covers "avalanche beacon transmitter-receiver systems operating from 456,9 kHz to 457,1 kHz". "An avalanche beacon comprises in one unit at least a transmitter/receiver including antenna and battery." | ETSI EN 300 718-1 V2.2.1 (2021-06), *Avalanche Beacons operating at 457 kHz; Transmitter-receiver systems; Part 1: Harmonised Standard for access to radio spectrum*, ETSI, https://www.etsi.org/deliver/etsi_en/300700_300799/30071801/02.02.01_60/en_30071801v020201p.pdf | A | Clause 1, Scope (p. 8) | 2026-12-16 | European harmonised standard |
| F2 | Definitions: transmit mode is the mode "where it radiates a magnetic field with carrier frequency and on/off keying" (SEND); receive mode is SEARCH. H-field: "magnetic component of the field measured as current per unit length"; E-field: "electric component of the field measured as voltage per unit length". | same source as F1 | A | Clause 3.1, Terms (pp. 9–10) | 2026-12-16 | definitions |
| F3 | Carrier keying: "on time: 70 ms minimum; off time: 400 ms minimum; period: 1 000 ms ± 300 ms (on time plus off time)". | same source as F1 | A | Clause 4.2.1.3, Figure 1 (p. 11) | 2026-12-16 | the standard's limits |
| F4 | "The frequency error shall not exceed ±80 Hz at 457 kHz." | same source as F1 | A | Clause 4.2.2.3 (p. 12) | 2026-12-16 | |
| F5 | "The minimum transmitted field strength at 457 kHz shall not be lower than -6 dBμA/m (0,5 μA/m) at a distance of 10 m. The maximum transmitted field strength at 457 kHz shall not exceed 7 dBμA/m (2,23 μA/m) at a distance of 10 m." | same source as F1 | A | Clause 4.2.3.3 (p. 12) | 2026-12-16 | measured "in the direction of maximum field strength" (4.2.3.2) |
| F6 | "The receiver sensitivity limit is 80 nA/m (-22 dBμA/m) at a frequency of 457 kHz." (Sensitivity is the minimum wanted signal that produces an indication of a received beacon.) | same source as F1 | A | Clauses 4.3.1.2–4.3.1.3 (pp. 13–14) | 2026-12-16 | a limit every receiver must meet, not a typical value |
| F7 | The H-field is measured "at distances of 10 m on an open area test site" with "a calibrated shielded magnetic field antenna"; for "inductive loop systems operating below 30 MHz, the measurement antenna is a calibrated loop". | same source as F1 | A | Clause 5.3.3 (p. 17); Annex B (p. 27) | 2026-12-16 | test method |
| F8 | Annex D gives the near-field condition "d < λ/2π" and states: "For 2πd/λ < 1 if fc < 4,78 MHz then equation (D.5) is valid, (i.e. near field)", for d = 10 m. | same source as F1 | A | Annex D, eqs. D.2–D.6 (pp. 31–32) | 2026-12-16 | the standard's own near-/far-field rule (informative annex) |
| F9 | "An avalanche transceiver is designed to search for buried subjects within a maximum range of approx. 70 meters (digital), using the internationally standardized frequency of 457 kHz." It "transmits a 457 kHz signal about once per second." A PMR radio at 446 MHz "is almost 1000 times higher" in frequency. | Forrer D., Müller K., Dammert I., "The Effect of Communication Equipment on Avalanche Transceivers", *Proceedings, International Snow Science Workshop*, Innsbruck, 2018, pp. 1588–1595, https://arc.lib.montana.edu/snow-science/objects/ISSW2018_O18.4.pdf | A (conference proceedings) | Sec. 1 Introduction; Sec. 1 cont. (pp. 1588–1589) | 2026-12-16 | authors declare a conflict of interest (two work on beacon development); the paper's interference-distance recommendations are field practice, not for the lab (§10) |
| F10 | "The current avalanche transceiver technology is based on … following the flux lines of a 457 kHz transmitter." In the lab, a loop antenna generated an H-field "corresponding to the signal of a transmitting avalanche transceiver at a distance of about 45 m"; the receiver has X and Y antennas. | same source as F9 | A | Abstract; Sec. 3.1 Test Arrangements (p. 1590) | 2026-12-16 | context only: no search content in the lab |
| F11 | Mammut Barryvox: "Sending frequency: 457 kHz"; "Alkaline 3 x AAA 1.5 volt"; "Alkaline: around 300 hours SEND"; "Digital 3-antenna device"; "Digital receiving range: 70 meters"; weight 210 g; operating temperature −25° to +45 °C. | Barryvox product page, Mammut, https://mammut.com/int/en/p/2710-00150-1015/barryvox | B | Technical specifications | 2026-12-16 | one product's figures, never a general rule; a real brand, so context only (§7) |
| F12 | Mammut Barryvox 2: "457 kHz"; "Alkaline 2 x AAA 1.5 volt"; "Alkaline: around 450 hours SEND"; "Digital 3-antenna device"; "70m range". | Barryvox 2 product page, Mammut, https://mammut.com/us/en/products/2620-00370/barryvox-2 | B | Technical specifications; features | 2026-12-16 | one product's figures |
| F13 | Faraday's law: "The emf ε induced is the negative change in the magnetic flux Φm per unit time", ε = −dΦm/dt; for a coil of N turns, ε = −N dΦm/dt. Magnetic flux "is a measurement of the amount of magnetic field lines through a given surface area." | OpenStax, *University Physics Volume 2*, §13.1 Faraday's Law, https://openstax.org/books/university-physics-volume-2/pages/13-1-faradays-law | A (peer-reviewed open textbook) | Eqs. 13.1–13.3 | 2026-12-16 | general physics |
| F14 | Coulomb's law, |F| = (1/4πε₀)·|q₁q₂|/r²; k = 1/(4πε₀) = 8.99 × 10⁹ N·m²/C². | OpenStax, *University Physics Volume 2*, §5.3 Coulomb's Law, https://openstax.org/books/university-physics-volume-2/pages/5-3-coulombs-law | A | Eq. 5.1 | 2026-12-16 | general physics |
| F15 | The field on the axis of a current loop is B = μ₀IR²/(2(y² + R²)^{3/2}) (Eq. 12.15); the loop "is a magnetic dipole of moment" μ = IA; for y ≫ R it reduces to "the magnetic field from a dipole", B = μ₀μ/(2πy³) (Eq. 12.19). | OpenStax, *University Physics Volume 2*, §12.4 Magnetic Field of a Current Loop, https://openstax.org/books/university-physics-volume-2/pages/12-4-magnetic-field-of-a-current-loop | A | Eqs. 12.15–12.19 | 2026-12-16 | on-axis only; the 1/y³ fall-off follows from Eq. 12.19 |
| F16 | A beacon (ARVA) transmitter's field is "modeled as a dipole aligned with the xt axis"; its intensity carries a 1/‖p‖³ factor; "The flux lines described by the previous model are symmetric with respect to the transmitter xt axis." | Azzollini I.A., Mimmo N., Gentilini L., Marconi L., "UAV-Based Search and Rescue in Avalanches using ARVA: An Extremum Seeking Approach", arXiv:2106.14514 (2021), https://arxiv.org/abs/2106.14514 (read at https://ar5iv.labs.arxiv.org/html/2106.14514) | B (preprint) | Sec. II.A, Modeling | 2026-12-16 | a research model; used only for "beacons are modelled as dipoles", never for its search method |
| F17 | Leitner DirectDrive: a "slow-running permanent-magnet synchronous motor" drives the sheave directly ("gearless"); the motor has up to 8 segments and "If one segment fails, the motor can remain in operation". Under "Drive electronics": "Active Front End (AFE): capable of feeding power back into the grid"; "Nominal power: 250 kW"; "Maximum torque: 630 kNm". The overhead drive's planetary gearbox "achieves an efficiency of 95%". | DirectDrive, LEITNER, https://www.leitner.com/en/products/ropeway-components/directdrive/ | B | Product description; "Drive electronics" technical specifications | 2026-12-16 | one manufacturer's product; the 250 kW sits under "Drive electronics", so it is not clearly the motor's rating (§11) |
| F18 | A typical New England ski area's electrical end uses: snowmaking compressed air 5,490,373 kWh (53%), snowmaking pumps 2,090,195 kWh (20%), ski lifts 2,061,500 kWh (20%), lighting 3%, space heating 2%, miscellaneous 2%. "Snowmaking end uses … represent almost three quarters of overall facility energy use, with lift motors representing another 20 percent." Some areas run compressors, pumps or lifts on diesel instead. | Epstein G., Dixon R., McCowan B., "Energy Efficiency Opportunities for Ski Industry Snowmaking Processes", ACEEE Summer Study on Energy Efficiency in Industry (2001), https://www.aceee.org/files/proceedings/2001/data/papers/SS01_Panel1_Paper27.pdf | A (conference proceedings) | Table 1 and the text after it (pp. 301–302) | 2026-12-16 | one prototypical medium-size, all-electric facility; read from the PDF's OCR layer (the total cell is illegible) |
| F19 | O*NET "Electrical and Electronic Engineering Technologists and Technicians" (17-3023.00): "Apply electrical and electronic theory and related knowledge…"; task "Set up and operate specialized or standard test equipment to diagnose, test, or analyze…". Sample titles include "Electronics Technician", "Communication Technician". | O*NET OnLine, https://www.onetonline.org/link/summary/17-3023.00 | A | Summary; Tasks; Sample titles | 2026-12-16 | US occupation profile (not beacon-specific) |
| F20 | O*NET "Electrical Engineers" (17-2071.00): "Research, design, develop, test, or supervise the manufacturing and installation of electrical equipment…"; task "Design electrical systems or components that minimize electric energy requirements". | O*NET OnLine, https://www.onetonline.org/link/summary/17-2071.00 | A | Summary; Tasks | 2026-12-16 | US occupation profile |
| F21 | "The relationship c = fλ between frequency f and wavelength λ applies to all waves"; the worked example uses c = 3.00 × 10⁸ m/s; radio is "electromagnetic radiation with wavelengths greater than about 0.1 m"; "The assigned frequencies for AM broadcasting are 540 to 1600 kHz". | OpenStax, *University Physics Volume 2*, §16.5 The Electromagnetic Spectrum, https://openstax.org/books/university-physics-volume-2/pages/16-5-the-electromagnetic-spectrum | A | Text and Example 16.8 | 2026-12-16 | general physics; puts 457 kHz just below the AM band |
| F22 | Lift Technician (I, II, III-Senior) listing: inspections, testing and seasonal service of lift systems; diagnose and repair "mechanical, electrical, hydraulic, control, and structural lift system issues"; work "in accordance with ANSI B77". | Lift Technician, Lutsen Mountains, https://www.lutsen.com/employment/lift-technician-1 | B | Core accountabilities 1–3 | 2026-12-16 | one resort's listing; it does not mention motors specifically |
| F23 (runner-up) | Alta's RFID lift ticket: "The card's embedded high-frequency (HF) 13.56 MHz passive RFID tag complies with the ISO 15693 standard"; Alta asked Axess "to build two vertical antennas into each gate". | O'Connor M.C., "Alta Opts for RFID Lift Tickets", *RFID Journal*, 2008-06-04, https://www.rfidjournal.com/?p=81065 | B (trade press) | Article body | 2026-12-16 | one resort, 2008 |
| F24 (runner-up) | "passive 13.56 MHz HF RFID-enabled lift tickets"; gates have "an antenna on each side of the gate"; "The read range is about 16 inches." | Swedberg C., "RFID Brings Near-Touchless Ticket, Gate Access to Skiers", *RFID Journal*, 2020-10-13, https://www.rfidjournal.com/?p=187317 | B (trade press) | Article body | 2026-12-16 | one installation |
| F25 (runner-up) | NXP ICODE SLIX (ISO/IEC 15693): "Contactless transmission of data and supply energy (no battery needed)"; "Operating distance: up to 1.5 m (depending on antenna geometry)"; "Operating frequency: 13.56 MHz"; "up to 53 kbit/s". | ICODE SLIX product page, NXP Semiconductors, https://nxp.com/products/wireless-connectivity/nfc-hf/icode/icode-slix:SL2S2002_SL2S2102 | B | Key features | 2026-12-16 | one chip family; the page does not mention ski tickets |
| F26 | "If you want to ride safely in the backcountry you need to Get the Forecast, Get the Gear, and Get the Training." "Avalanche education is a life-long process." The page links to a course-provider finder. | Avalanche Education, Avalanche.org, https://avalanche.org/avalanche-education/ | A (US avalanche centers' public site) | Page body | 2026-12-16 | where the lab points students (§10) |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The beacon's transmit antenna is a single small current loop, modelled as a magnetic dipole; field strength along its axis falls as 1/r³ beyond a few coil sizes | real multi-coil ferrite antennas, orientation, the factor of 2 between axial and side-on fields | The standard measures in the direction of maximum field (F5); dipole and 1/r³ are the textbook and research models (F15, F16); the whole range is near field (F8) | F5, F8, F15, F16 |
| A2 | The field is given in A/m (H), as the standard does; B = μ₀H in air is introduced once, labelled | the H vs B distinction | Lets students read the standard's own numbers | F2, F5 |
| A3 | λ = c/f with c = 3.00 × 10⁸ m/s; 457 kHz → λ ≈ 656 m; near-field distance λ/2π ≈ 104 m | propagation in snow and near the ground | The standard itself uses λ/2π as the near-field rule | F8, F21 |
| A4 | A "range" estimate is the distance where the dipole field falls to the receiver's sensitivity: r = 10 m × (H₁₀/H_s)^{1/3}. With the standard's limits this gives about 18 m (minimum transmitter) to 30 m (maximum transmitter) | noise, orientation, digital processing | A pure model built from F5 and F6. It deliberately comes out *below* the 70 m real devices quote (F9, F11), which is the teaching point: the standard sets a floor, and real receivers detect fields weaker than 80 nA/m (about 6.5 nA/m at 70 m in this model). The lab must say the model is not a search range (§10) | F5, F6, F9, F11 |
| A5 | The keying duty cycle is on-time ÷ period; the classroom beacon is on 100 ms in every 1 000 ms (10%) | real pulse shapes | Inside the standard's limits (on ≥ 70 ms, off ≥ 400 ms, period 700–1 300 ms) | F3 |
| A6 | Each AAA alkaline cell: 1.5 V; classroom capacity 1.0 Ah per cell (labelled simplified) | real capacity, which depends on load and temperature | 1.5 V is stated by the manufacturer (F11); no manufacturer capacity figure was confirmed (§11), so 1.0 Ah is a round classroom value | F11 |
| A7 | Battery pack: 3 cells in series → 4.5 V, 1.0 Ah, 4.5 Wh = 16 200 J. Over 300 send-hours the average draw is 15 mW, 3.3 mA | real discharge curves, cold, search use | 3 × AAA and ~300 h SEND are one product's published figures (F11), used only to scale a fictional beacon | F11 |
| A8 | The coil driver is a battery, a fixed resistor and the coil's resistance in series (with a parallel branch in one mission); all resistances are invented classroom values | real driver electronics (an oscillator, not DC) | Ohm's law and series/parallel rules need a DC model; labelled "a simplified circuit, not how a real beacon is built" | — |
| A9 | Lodge-spark warm-up: two small charges of nanocoulombs a centimetre apart | real triboelectric charge | Textbook-scale values; no real measurement claimed | F14 |
| A10 | Lift side mission: a fictional detachable chairlift lifts a full line of riders, 3 600 riders per hour, 80 kg each with gear, up a 400 m rise; useful power = (riders per second) × m g Δh ≈ 317 kW; electrical input at an assumed 90% overall efficiency ≈ 352 kW. Returning chairs are taken as balancing; friction is folded into the efficiency | cable friction, empty-chair weight, real load patterns | Capacity and rise are of the order of real Doppelmayr detachable lifts recorded in the Lift Line brief (`ski-algebra-1-u3-linear-relationships.md` F1: 3,600 PPH, 404 m), not re-opened here; the 90% is labelled assumed (F17 gives 95% for one gearbox alone) | F17, F18 |
| A11 | A downhill-loaded lift (more weight going down than up) drives the motor as a generator, and the drive returns that power to the grid | real regenerative control | F17 states the drive electronics can feed power back; the numbers are fictional | F17 |

**Proposed classroom numbers** (the author recomputes every one; checked with Node while writing):

| Quantity | Value | Basis |
|---|---|---|
| carrier | 457 kHz, allowed ±80 Hz (≈ ±175 parts per million) | F1, F4 |
| wavelength; near-field distance | 656 m; 104 m | A3 |
| fictional beacon's field at 10 m | 1.0 μA/m (inside 0.5–2.23 μA/m) | F5 |
| its field at 20 m and 5 m (dipole model) | 0.125 μA/m; 8 μA/m | A1 |
| model range to 80 nA/m | 23 m for this beacon (18–30 m across the standard's limits) | A4 |
| keying | 100 ms on, 900 ms off (10%) | A5 |
| battery | 3 × 1.5 V in series = 4.5 V, 1.0 Ah, 4.5 Wh | A6, A7 |
| average draw over 300 h | 15 mW, 3.3 mA | A7 |
| PMR radio vs beacon frequency | 446 MHz ÷ 457 kHz ≈ 976 ("almost 1000 times", F9); PMR λ ≈ 0.67 m | F9, F21 |
| lift side mission | 317 kW useful, ≈ 352 kW electrical at 90% | A10 |

## 7. Fictional elements

- **The test lab and the beacon:** "Hollow Crest Radio Test Lab" and its bench unit, the "HC-1 test beacon", both made up. Label: "Hollow Crest and the HC-1 are made up for this lesson. The limits it is tested against are real (from the European standard for 457 kHz avalanche beacons); the beacon's own numbers are classroom numbers."
- **The resort lift (side mission):** a fictional resort's detachable chairlift, labelled as classroom numbers of a real lift's order of size.
- **No real beacon brand** is shown or named as the lab's device. Real products (F11, F12) appear only as "one manufacturer's published figure" in an optional real-world panel, if at all (§11 Q4).
- **The lead engineer:** a neutral name, they/them.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Electrical and electronic engineering technician | Apply electrical theory; set up and operate test equipment to test and analyze devices | Reading a standard's limits, unit conversions (μA/m, dB), Ohm's law, power | O*NET 17-3023.00 (F19) |
| Electrical engineer | Design, develop and test electrical equipment; design systems that minimize energy use | Power, efficiency, motors and fields | O*NET 17-2071.00 (F20) |
| Lift technician | Inspect, test and service lift systems, including electrical and control systems, to ANSI B77 | Motor power, current, efficiency | Lutsen Mountains listing (F22) |

## 9. Events and industry examples

- **ETSI EN 300 718** (F1–F8): the published standard every 457 kHz beacon sold in Europe is tested against. Named as a public document, not an affiliation.
- **ISSW 2018, Innsbruck** (F9, F10): the International Snow Science Workshop, where engineers publish beacon test results.
- **Ski-area electricity** (F18): snowmaking and lifts dominate a typical snowmaking-dependent area's electricity.
- **Gearless lift drives** (F17): permanent-magnet motors that can return power to the grid, as one manufacturer's product, named as context only.
- **RFID lift tickets** (F23–F25), if the owner wants a spectrum or induction comparison panel.

## 10. Required disclaimers

- **First screen and every beacon mission (required, Ski limit):** "This lab is about the physics inside an avalanche beacon: fields, induction and radio waves. It does not teach you how to search for anyone, and nothing here is a way to judge avalanche terrain or snow. Finding a buried person with a beacon is a skill taught and practised in avalanche courses with qualified instructors. If you plan to go into avalanche terrain, take an avalanche course first: see avalanche.org's education page (https://avalanche.org/avalanche-education/) or your country's avalanche center."
- **Where the range model appears:** "This range is a simple physics model built from the standard's minimum numbers. It is not how far any real beacon reaches, and it must never be used to plan or carry out a search."
- **What the lab must not contain:** no search patterns, search-strip widths, flux-line-following instructions, multiple-burial methods, interference distances or battery-replacement advice (F9 and F10's practice content stays out); no ranking or recommendation of real beacons.
- **Electrical safety:** "Batteries and mains electricity can hurt you. Don't open a beacon, a battery or any lift or electrical equipment because of this lab."
- **Lift side mission:** "The lift and its numbers are made up. Real lifts are designed, run and inspected by trained lift crews."
- **Fiction label:** see §7.

## 11. Open questions for the owner

1. **Pick the concept (Gate A):** Beacon Bench (recommended) or Gate Read (RFID lift ticket, runner-up: fewer topics, paywalled standard).
2. **Tone check on the beacon:** the course plan already chose the beacon as Unit 11's concept with a "physics only" rule (`skiPhysicsCourse.md` §2). Are you comfortable with a school lab about a piece of avalanche safety kit, given the disclaimers in §10? The alternative is to drop it to a real-world panel and make Gate Read the lab.
3. **The lift side mission:** keep a short lift-drive mission for `motor-climb`, `motor-principle` and `generators` (the course plan's "lift motors for power"), even though Lift Line uses lifts and Ski Unit 7 plans the bullwheel? It stays on the electrical side only.
4. **Real beacon figures:** show one manufacturer's published 3 × AAA and ~300 h (F11) in a "real-world" panel, or keep all real brands out of the lab?
5. **First Unit 11 lab on the site:** MTB has none. Any kit electrical module built for this lab (below) would serve MTB's e-MTB unit later.
6. **Kit work this implies (for the spec and build, not decided here):** a new kit module for circuits, power and fields (none exists), and new quantity units: V, A, mA, Ω, C, Wh, mAh/Ah, kWh, kHz/MHz, μA/m and nA/m (`quantity.js` has only W/kW and Hz).
7. **Not verified:**
   - **AAA alkaline capacity:** Energizer's E92/EN92 data sheets show only capacity curves; distributor listings say 1250 mAh. Not confirmed from manufacturer text, so the classroom 1.0 Ah is labelled simplified (A6).
   - **Battery-life requirement in the standard:** a Mammut page (search snippet) mentions a "battery life standard requirement" of at least 200 h SEND then 1 h SEARCH; that requirement isn't in EN 300 718-1 (part 1). It may be in part 2 (EN 300 718-2), which wasn't opened.
   - **Receive antennas as ferrite coils:** search results and product pages say "3-antenna device" and the ISSW paper names X and Y antennas, but no source read says the antennas are ferrite-rod coils. The lab can say "coil antennas" only as a model (A1).
   - **BCA Tracker figures** (three AAA, ~250 h transmit, 55 m range): retailer listings and a ManualsLib excerpt only.
   - **Leitner's 250 kW:** it sits under "Drive electronics"; a search snippet said 250 kW basic units can be combined, from a drive PDF that wasn't opened. Don't present 250 kW as a motor's rating.
   - **Doppelmayr lift data:** the Doppelmayr yearbook PDF (Lift Line's source) and an Eiger Express brochure would not download from here; the lift numbers in A10 are therefore classroom values, not re-verified facts.
   - **Snowmaking (#3):** a Quebec regulatory filing (one resort's snowmaking ≈ 600,906 kWh/yr, 27%) and a National Grid case study were seen only as search snippets.
   - **PistenBully 100 E (#6):** 196 kWh, up to 3 h, 150 kW DC charging: search snippets of the manufacturer data sheet; not opened.
   - **Heated gloves (#5):** 7.4 V, 2200–2600 mAh and a 10 W maximum appear only on retail listings.
   - **ISO/IEC 15693 and 14443:** paywalled standards; not read. The plan's mention of ISO 14443 for lift tickets wasn't confirmed by any source; the lift-ticket sources name ISO 15693 only.
   - **Careers:** no avalanche-beacon test-engineer listing was found; the careers table uses general O*NET profiles.
