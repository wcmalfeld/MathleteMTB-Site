---
slug: algebra-2-u8-sequences-and-series
sport: mtb
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-05
approval_note: "Approved in chat: “I approve” (the recommended concept: e-bike battery range, ageing and lifetime energy)"
---

# Research brief: Mathlete MTB, Algebra 2 Unit 8, Sequences and Series

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/mtb-research/README.md` (areas, source examples and limits).

## 1. Scope

- **Course and unit:** Algebra 2 · Unit 8: Sequences and Series (`curriculum/course-map/algebra-2.md`)
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Arithmetic Sequences (`alg2.arithmetic-sequences`) | `common-difference`, `explicit-rule`, `recursive-rule` |
| Geometric Sequences (`alg2.geometric-sequences`) | `common-ratio`, `geometric-rule`, `arith-or-geom`, `recursive-geometric` |
| Series (`alg2.series`) | `arithmetic-series`, `geometric-series`, `infinite-geometric` |
| Summation Notation (`alg2.summation-notation`) | `read-sigma`, `write-sigma`, `sigma-properties` |

- **Already covered in MTB by:**
  - The Suspension & Systems Lab (Algebra 2, exponential and logarithmic functions) is listed under Geometric Sequences and Series. It touches them as part of exponential decay, not as a unit.
  - Arithmetic Sequences and Summation Notation have nothing yet.
  - No lab is built for this unit.

## 2. Scenarios to avoid

From `mtb-research/used-concepts.md` and `lesson-library/index.md`:
- **Suspension, sag and damping** (Suspension & Systems Lab) is the obvious geometric-decay scenario: a rebounding shock, with oscillations shrinking by a ratio. It's already the unit's partial coverage, so it's set aside as a central scenario.
- **Race timing, splits and performance analytics** is heavily used (Enduro Race Intelligence Lab, The Split Report). Candidate 2 (an eliminator bracket) is racing but uses the bracket's structure, not times. Its repetition score reflects the overlap.
- **Bike parks, trail crews and building features** is heavily used. That is why Candidate 4 (trail-building output) scores low on repetition.
- **Training plans** (the course map's own hooks: "adding 2 minutes each day", "10% more each week") are set aside: the MTB limits forbid training advice, and a weekly-increase plan reads as one.

## 3. Candidate applications (at least five)

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 | Repetition risk |
|---|---|---|---|---|---|
| 1 | **E-bike battery: range, ageing and lifetime energy.** As the battery tech for a fictional eMTB tour fleet, track a battery's energy lap by lap (arithmetic), its capacity fading block by block of charge cycles (geometric), and the total energy it can deliver over its life (series, including the infinite-series upper bound), written in sigma notation. | Bike design and fit (e-bike systems) · **"Not yet used": e-bike batteries and range** | All 13: arithmetic and geometric rules, explicit and recursive; arith-or-geom (linear vs percentage fade); arithmetic, geometric and infinite series; sigma | **Tier B:** Bosch eBike Systems product pages and battery guides (80% of capacity after 1,000 cycles, under stated lab conditions; capacity fades with age and cycles). **Tier A:** an NREL peer-reviewed manuscript treating 80% remaining capacity as end of life. | Low: not on the used list |
| 2 | **Cross-country eliminator bracket.** Run a fictional XCE event: 32 qualifiers, heats of four with the first two advancing, so riders and heats halve each round (geometric). Count total heats (finite geometric series). Qualifying race numbers run in sequence (arithmetic). | Racing and events | Geometric (strong), arithmetic (thin), finite geometric series, sigma; **no natural infinite series** | **Tier A:** UCI Cycling Regulations Part 4 (version 01.01.2025) and UCI's own "What is cross-country eliminator?" article | Medium: racing is heavily used, though not brackets |
| 3 | **Cassette gear steps.** Design a fictional 12-speed cassette whose cog sizes grow by a near-constant percentage (geometric), and compare it with an evenly spaced (arithmetic) one. | Components and mechanics | Geometric, arith-or-geom, recursive rules; series and sigma are decoration (adding tooth counts means nothing) | **Tier B:** Shimano's 12-speed cassette article (cog sequences); trade press (BikeRadar) | Medium: gearing used once (Gear Ratio Lab, Ride Systems Lab). Each real cog list is one brand's product. |
| 4 | **A trail crew's build progress.** A fictional crew builds more trail each day as it gets faster (arithmetic). Total trail built is an arithmetic series in sigma. | Trail building and maintenance | Arithmetic, arithmetic series, sigma; geometric only by invention | **Tier A lead:** California State Parks Trails Handbook, ch. 2 "Production Rates" (not opened in pass 1); USFS Trail Construction and Maintenance Notebook | High: trail crews and building features are heavily used |
| 5 | **Bike-park shuttle schedule.** Departures every 15 minutes (arithmetic). Riders carried so far is a series. | Parks and operations · **"Not yet used": lift and shuttle logistics** | Arithmetic, arithmetic series, sigma; nothing geometric | **Tier A:** Eastern Sierra Transit's Mammoth bike park shuttle page ("every 15 minutes"); Sky Tavern (≈20 min) | Medium: close to Uplift (park operations) |

**Scores:**

| # | Math is necessary | Real grounding | Low repetition | Engaging | Feasible | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 4 | 5 | 4 | 5 | **23** |
| 2 | 3 | 5 | 3 | 5 | 4 | **20** |
| 3 | 3 | 3 | 3 | 4 | 4 | 17 |
| 4 | 4 | 3 | 1 | 3 | 4 | 15 |
| 5 | 3 | 4 | 3 | 2 | 4 | 16 |

**Pass 2 (deep sourcing):** candidates 1 and 2.

**Why the others were set aside:**
- **3 (cassette):** strong for geometric sequences, but series and sigma would be decoration. Every real cog list is one brand's product.
- **4 (trail crew):** heavily used scenario, and nothing geometric unless invented. The production-rate source wasn't opened.
- **5 (shuttle):** arithmetic only, close to Uplift's park operations, and the least engaging.

## 4. Recommended application

**E-bike battery: range, ageing and lifetime energy (candidate 1).**

**The role.** The student is the battery technician for a fictional eMTB tour company. The central question: *how far will this battery take our guests today, how much capacity will it keep as it's charged hundreds of times, and how much energy can it ever deliver?*

**Why it's the strongest option.** It's the only candidate where every topic is needed rather than decorative. It's also on the "not yet used" list. And e-MTB range is a real question riders talk about: Bosch's own guide says range "depends on numerous different factors" (F5) and offers a range tool.

**How it covers each topic:**
- **Arithmetic:** on a fictional loop at one assistance level, the battery uses the same energy each lap (A1). Remaining energy is an arithmetic sequence, explicit (Eₙ = E₀ − dn) and recursive. Students find how many laps fit before a reserve.
- **Geometric:** Bosch states that its smart-system batteries keep about 80% of their capacity after 1,000 charging cycles under lab conditions (F1, F2). The model assumes the same percentage is kept in every block of 100 cycles (A2). Capacity becomes a geometric sequence, explicit and recursive. Students compare it with a "same number of Wh lost each block" model (`arith-or-geom`).
- **Series:** total energy used over a ride's laps is an arithmetic series. Total energy delivered over the battery's working life, to the 80% end-of-life point (F6), is a finite geometric series. The infinite series is the model's theoretical ceiling. It converges because r < 1, and it is labelled as never reached, since real batteries are retired at about 80% (F6) and also age with time (F3).
- **Sigma:** each total is written and evaluated in Σ notation, using its properties, e.g. Σ(E₀ − dk) = nE₀ − dΣk.

## 5. Verified facts

| # | Claim (exact, with units) | Source | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | "With our smart system batteries, eBikers still have 80% of the original battery capacity available after 1,000 charging cycles." Also: "1,000 charging cycles correspond to a mileage of approx. 45,000 km." | Bosch eBike Systems, "PowerTube / CompactTube" product page, https://www.bosch-ebike.com/en/products/batteries/powertube-compacttube | B | Section "For many years of service" | 2026-12-05 | One manufacturer's figure for its smart-system batteries. Not a general rule for all e-bike batteries. |
| F2 | The 80% figure is "Based on laboratory measurements over 1000 charging cycles at 80 % discharge and 25 °C ambient temperature … Depending on the battery, the maximum remaining capacity may also be lower. This data relates only to cyclical ageing and not to calendar ageing." Also: "A precise service life cannot be predicted as this is influenced by a variety of factors." | Same page as F1 | B | Footnotes 3 and 4 | 2026-12-05 | The lab conditions behind F1. The same claim and footnotes also appear on https://www.bosch-ebike.com/en/products/batteries/powerpack-frame (footnotes 1 and 2). |
| F3 | Calendar ageing: "Even when not in use, they age over time due to chemical reactions in the battery cells. This is referred to as calendar ageing." Cyclical ageing: "is caused by charging and discharging processes. The more intensively a battery is used, the faster it ages cyclically." | Bosch eBike Systems, "Your eBike Battery Guide" (EN-GB), https://www.bosch-ebike.com/fileadmin/EBC/Service/Downloads/Akku_Guide/Akku_Guide/Bosch-eBike-Akkuguide-EN-GB.pdf | B | PDF page 6, "Interesting facts → Service life" (printed page 11) | 2026-12-05 | Definitions, no numbers |
| F4 | "The amount of energy that can be stored, stated in watt hours (Wh), is the actual working capacity of the battery and is relevant for the achievable range." | Same document as F3 | B | PDF page 6, "Capacity (charge and energy)" (printed page 10) | 2026-12-05 | Defines Wh as the unit of the lab's model |
| F5 | "The range of Bosch batteries depends on numerous different factors. Range is influenced by the rider and the chosen support mode, as well as the drive unit or battery installed in the eBike. Environmental factors such as temperature, wind conditions and riding surface also play a key role…" | Bosch eBike Systems, "Battery Guide 2022", https://www.bosch-ebike.com/fileadmin/EBC/Service/Downloads/Broschueren/MY2022/Bosch-eBike-Batteryguide-MY22-EN-RZ.pdf | B | PDF page 13, "The Bosch Range Assistant" | 2026-12-05 | Why the constant-energy-per-lap model (A1) is a simplification |
| F6 | Battery "end-of-life (EOL) condition (which is considered to be 80% remaining capacity)". Also: "a higher temperature degrades the cell much faster." | Mishra, Latif, Emmanuel, Shi, McKenna, Smith, Nagarajan (National Renewable Energy Laboratory), "Analysis of Degradation in Residential Battery Energy Storage Systems for Rate-Based Use-Cases", accepted manuscript, https://www.osti.gov/pages/servlets/purl/1603260 | A | PDF page 23 (§3.2.3 "Pathways to improve battery life") and page 25 | 2026-12-05 | Peer-reviewed. It concerns home storage batteries, not e-bikes; used only for the 80% end-of-life convention. |
| F7 | Bosch offers batteries with an energy content of "approx." 400, 500, 540, 600, 625, 720, 750 and 800 Wh, among others (e.g. "PowerTube 750 … approx. 750 Wh"). | Bosch eBike Systems, "Batteries", https://www.bosch-ebike.com/en/products/batteries | B | "Compare integrated batteries" and "Compare frame batteries" tables | 2026-12-05 | Real capacities, so the classroom battery's 750 Wh is a realistic size. The lab's battery is fictional, not a Bosch product. |
| F8 | Bosch's tips for longer life: "Storage at approx. 30 – 60 % charge status"; factors that shorten life include "Regular complete 'discharge' of the battery" and "Storage at over 30°C ambient temperature". | Same document as F5 | B | PDF page 25, "Service life" | 2026-12-05 | Context only. The lab doesn't give care advice; it points to the manufacturer. |

**Runner-up (candidate 2), sourced for pass 2:**

| # | Claim | Source | Tier | Where | Accessed | Scope |
|---|---|---|---|---|---|---|
| R1 | "The qualifying round takes the form of an individual timed run of one lap of the course. The best 32 riders (8x4) go through to the main event." | UCI Cycling Regulations, Part 4 Mountain Bike, version on 01.01.2025, https://assets.ctfassets.net/761l7gh5x5an/6qYIYIddcAPjN248n7tVDI/3a4ef7bf0ed73838265b3fc7f952134e/UCI_MTB_Rules_-_Part_IV_-_ENG.pdf | A | PDF page 14, "Cross-country eliminator – XCE → Qualifying round" | 2026-12-05 | UCI events |
| R2 | "The course for a cross-country eliminator race must be between 500m and 1000m." | Same document | A | PDF page 13, "Course" | 2026-12-05 | |
| R3 | "Race numbers for the qualifying round are in sequence starting from 33…"; "The riders start in sequence by their race number, the highest number starting first." | Same document | A | PDF page 14 | 2026-12-05 | No start interval is stated |
| R4 | Annex 5, "XCE SCHEDULE (32 riders, 4 per heat)": 1/8 finals (heats 1–8), 1/4 finals (heats 9–12), 1/2 finals (two semi-finals), then a small and a big final | Same document | A | PDF page 103, Annex 5 | 2026-12-05 | |
| R5 | "four riders in the start gate for a two-lap battle, with the first two across the line going through to the next round". All competitors first ride "a one-lap time trial, starting individually and racing against the clock." | UCI, "What is cross-country eliminator?", https://www.uci.org/article/what-is-cross-country-eliminator/1uWgmvLoRJa1KpnQTZjDyR | A | Section "How the competition works" | 2026-12-05 | |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | On a fictional tour loop, at one support mode, the battery uses the same energy on every lap. | Real use varies with rider, mode, temperature, wind and surface. | Same loop, same mode and same guide's pace keep the conditions alike, so a constant per lap is a fair classroom model. The lab says real range varies. | F4, F5 |
| A2 | Capacity keeps the same fraction in every block of 100 charging cycles (geometric fade). Classroom ratio: r = 0.98 per 100 cycles, so 0.98¹⁰ ≈ 0.817, close to Bosch's "80% after 1,000 cycles". | Real fade curves aren't exactly geometric, and they depend on temperature, depth of discharge and calendar age. | It matches the one published anchor point (F1) to within 2 percentage points, and a constant percentage loss is the simplest model that slows down as the battery ages. The lab also shows a linear-fade model for comparison and says neither is Bosch's data. | F1, F2, F3 |
| A3 | Each block of 100 cycles delivers 100 × (that block's capacity). | Ignores partial charges and the fade within a block. | Standard discretization; it makes total energy a geometric series. | F1, F4 |
| A4 | "End of life" is 80% of the original capacity. | Real retirement decisions vary. | It's the convention in the NREL paper (F6) and Bosch's own reference point (F1). | F1, F6 |
| A5 | The infinite series (fading forever) is a mathematical ceiling, not a prediction. | Real batteries are retired at about 80%, and they also age with time. | Shows convergence, honestly labelled. | F2, F3, F6 |

**Proposed classroom numbers:**
- **Battery:** a fictional 750 Wh battery (the size is realistic, F7).
- **Loop:** 45 Wh per lap (A1), so Eₙ = 750 − 45n. It keeps 150 Wh (20%) in reserve after 13 laps (750 − 45 × 13 = 165 ≥ 150; a 14th lap leaves 120).
- **Fade:** r = 0.98 per 100 cycles, so Cₖ = 750 × 0.98ᵏ⁻¹. Capacity is still above 80% (600 Wh) after 11 blocks (0.98¹¹ ≈ 0.8007), and drops below it in block 12 (≈ 0.785).
- **Lifetime energy:** each block delivers 100 × Cₖ = 75,000 × 0.98ᵏ⁻¹ Wh.
  - To end of life (11 blocks): Σ = 75,000(1 − 0.98¹¹)/0.02 ≈ 747,000 Wh ≈ 747 kWh.
  - The infinite ceiling: 75,000/0.02 = 3,750,000 Wh = 3,750 kWh.
- **Comparison model:** linear fade of 15 Wh per block gives 750 − 15(k − 1), which also reaches 600 after 11 blocks. That gives a clean arithmetic-or-geometric comparison.

These numbers will be recomputed with the kit's engines at authoring (A10).

## 7. Fictional elements

- **The company:** a fictional eMTB tour company, name to be chosen at authoring (e.g. "Kestrel Ridge eMTB Tours (fictional)").
- **The equipment:** its fleet, loop, guides and battery are fictional. The battery is "a fictional 750 Wh battery", never a Bosch product.
- **The data:** every lap reading and every capacity-fade dataset is labelled "fictional classroom data".
- **Bosch is named only as real context** for the 80%/1,000-cycle figure and the ageing definitions, never as an affiliation or as the lab's product.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Bicycle repairer (O*NET 49-3091.00; sample titles include "Bicycle Mechanic", "Bicycle Service Technician") | "Repair and service bicycles." Tasks include "Install and adjust speed and gear mechanisms" and "Install and adjust brakes and brake pads." | Tracking components' wear and service intervals is sequence thinking. | O*NET OnLine, https://www.onetonline.org/link/summary/49-3091.00 (accessed 2026-12-05). **Note:** the O*NET page doesn't mention e-bike batteries specifically, so the lab shouldn't claim it does. |

## 9. Events and industry examples

- **Bosch eBike Systems:** a real e-bike drive and battery maker. Named as the source of F1–F5, F7 and F8, never as an affiliation.
- **NREL:** the source of the 80% end-of-life convention (F6), named as research context.
- **The UCI cross-country eliminator** (runner-up material) is available as a short context box, if wanted, since R1–R5 are sourced.

## 10. Required disclaimers

The exact wording the lesson must show:
1. "The battery, the tour company and every number in this lab are fictional classroom data. Real e-bike range depends on the rider, the support mode, the bike, temperature, wind and surface."
2. "The capacity models are simplified. Real batteries don't lose exactly the same percentage every 100 charges, and they also age with time, even when not used. Bosch's published figure (about 80% after 1,000 cycles under laboratory conditions) is one manufacturer's, not a rule for every battery."
3. "This lab isn't battery-care, charging or riding advice. Follow your battery manufacturer's instructions."
4. On the infinite series: "The infinite total is a mathematical ceiling. No real battery reaches it: batteries are usually retired at about 80% of their original capacity."

## 11. Open questions for the owner

1. **Concept:** approve candidate 1 (e-bike battery), or choose the runner-up (the eliminator bracket, fully sourced, R1–R5)? The runner-up has no natural infinite series and only a thin arithmetic part.
2. **E-bikes on Mathlete MTB:** is an e-MTB scenario welcome? This would be the first.
3. **Brand mention:** is naming Bosch as the source of the 80% figure acceptable? Alternative: state it as "one major e-bike system maker's published figure" with the link in the sources.
4. **Not verified:**
   - A Tier A source specific to e-bike battery fade wasn't found. The 80%/1,000-cycle figure is Tier B (one manufacturer), and the NREL paper is about home storage batteries. Tried: NREL/DOE/OSTI searches, and Bosch's own pages. The model's ratio therefore rests on one Tier B anchor plus a labelled assumption (A2), not on Tier A data.
   - Third-party figures such as "60–70% after 500 cycles" (retailer pages) and an ADAC test (1,515 cycles to 30%, reported second-hand by a retailer) weren't used: they couldn't be confirmed at their source.
   - The California State Parks production-rate tables (candidate 4) weren't opened.
5. **Weekly totals:** a season-long tally of weekly ride kilometres would also be an arithmetic series, but it reads like a training plan, so it's left out under the MTB limits unless you want it with a disclaimer.
