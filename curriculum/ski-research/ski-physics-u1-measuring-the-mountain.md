---
slug: ski-physics-u1-measuring-the-mountain
sport: ski
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-17
approval_note: 'Approved in chat (Gate A): "approve all 11 concepts, use Cinder Peak", in answer to the summary listing the recommended concept for each unit. The recommended concept is approved, set at Cinder Peak (the fictional mountain and terrain park of Soft Landings).'
---

# Research brief: Mathlete Ski, Physics Unit 1, Measuring the Mountain

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/ski-research/README.md` (areas, source examples and limits). Written 2026-12-16 for the Ski Physics course (`product-specs/skiPhysicsCourse.md` §3: "Park Survey", park and freeride first). The owner was away; every decision is listed in §11.

## 1. Scope

- **Course and unit:** Physics, Unit 1: Measuring the Mountain (`curriculum/course-map/physics.md`). Four topics.
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| What Physics Is (`phys1.introduction-to-physics`) | `what-physics-studies`; `phenomena`; `matter-energy` (matter, energy, motion, interactions); `models-and-laws` (observation, model, law, theory); `systems` (Ski wording, `sport-text.mjs`: "Describe a skier and their skis as a physical system of interacting parts"); `physics-of-the-bike` (Ski wording, `sport-text.mjs`: "Name the physics each piece of ski equipment depends on"); `observation-explanation` (observations, explanations, predictions); `investigation` (independent, dependent, controlled variables); `branches` |
| Measurement and Uncertainty (`phys1.scientific-measurement`) | `si-units`; `unit-conversions` (km/h, m/s, mph and, here, ft and in); `scientific-notation`; `significant-figures`; `accuracy-precision`; `uncertainty` (absolute and percent) |
| The Physicist's Toolkit (`phys1.mathematics-review`) | `rearrange-equations`; `dimensional-analysis`; `ratios-proportions`; `right-triangles`; `trig-ratios`; `trail-grade` (a slope's grade ↔ its angle) |
| Investigations and Data (`phys1.investigations-and-data`) | `variables`; `repeated-trials` (the mean reduces random error); `graph-data`; `best-fit` (slope and intercept with units); `conclusions` (claim, evidence, reasoning) |

- **Already covered in this sport by:** nothing yet (course map: "Covered by (Ski): nothing yet" for all four topics). MTB context: Introduction to Physics (`learning-lab/intro-to-physics/`) covers topic 1; Berm Lab covers topics 2 and 3; nothing covers topic 4 on either side.

## 2. Scenarios to avoid

- **Soft Landings (Ski Physics U5)** uses a tabletop at the fictional "Cinder Peak Terrain Park" (a 20° kicker) and the same constant-EFH research paper (Petrone et al.) for *landing impact*. The recommended concept here uses that paper only for *how the jump was measured* (the profiler, photo-gates, marking lines, errors), never for impact. It's a different question: "how sure are we of these numbers?", not "how hard is the landing?". The overlap is turned into a feature: Unit 1 surveys the feature that later units fly (U2), land (U5) and redesign (U12). Whether to reuse Cinder Peak is in §11.
- **Lift Line (Ski Algebra 1 U3)** uses a lift profile, tower survey, slope and percent grade. This brief surveys a *terrain-park feature*, not a lift line, and uses no lift data. Grade ↔ angle appears here only as one skill (`trail-grade`) on a jump's ramps.
- **Carve Lab** (sidecut, turn radius): not used.
- **Planned Ski Lab tools:** "Slope Angle Finder" (Mountain Ops) is close to the toolkit topic's grade/angle work, and "Gate Timing Challenge" (Race Room) is close to the photo-gate timing mission. Both are touched lightly here; the owner may want them kept distinct (§11).
- **MTB:** Introduction to Physics is a video tour of one rider's run (seven physics stages) plus systems, models and an experiment design. This brief does not move that onto snow (no "one clip, seven lessons" of a skier); its topic-1 work comes out of the survey itself (the survey crew's observations, model and investigation). MTB's Berm Lab teaches measurement inside a cornering simulator; nothing here resembles it.

## 3. Candidate applications (at least five)

Candidates 1 and 2 come from the "Not yet used" list (terrain-park feature design, jump shaping and sizing; grooming, snow depth and snowpack measurements). Six areas are represented (6, 1, 4, 5, 3/7).

**Pass 1 (quick check, every candidate)**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 | Repetition risk |
|---|---|---|---|---|---|
| 1 | **Park Survey:** the park crew's survey tech measures a tabletop jump before it opens: ramp lengths and angles from repeated profiler passes, lip height and drop by trigonometry, grade ↔ angle, a speed check through a 1 m photo-gate pair, inch-pound ↔ SI conversions (the field standard is inch-pound), the snow volume and mass in scientific notation, and the jump's real measurement errors (a systematic 3% distance under-read, noisy angles) | 6 terrain parks (and 3 mountain ops) | all four topics; every skill listed in §1 | **Tier A:** ASTM F3557-22, a standard practice for field-measuring terrain-park jumps (scope page). **Tier B/A:** Petrone et al. (arXiv preprint of a *Sports Engineering* paper) describes the measuring instruments and their errors in detail | Not on the Ski list as measurement. Same research paper and park type as Soft Landings (different question, see §2) |
| 2 | **Snow Stake:** a resort snow-study tech measures new snow and snow depth on a snow board and stake, cores the snowpack, melts it, finds snow water equivalent and density, and fits SWE against depth (the slope is the bulk density ratio) | 1 snow and mountain science | topics 2 and 4 fully (units in in/cm, reporting precision, averaging, best fit); topic 1 (snowpack as a system, models); topic 3 weakly (ratios, dimensional analysis, no trig) | **Tier A:** NWS Snow Measurement Guidelines (precision and averaging rules, core sampling); NSIDC (SWE, new-snow water ratios); peer-reviewed density study (Mikloš et al. 2020). NRCS snow-survey pages blocked automated reading | Not used. Not park/freeride |
| 3 | **Hundredths:** a race-timing official checks start wand and finish photocell times, works with the rounding to hundredths, synchronised timers and speed traps, and asks whether a 0.01 s win is real | 4 racing and events | topic 2 (precision, sig figs, uncertainty, conversions), topic 4 (repeated trials); topics 1 and 3 weakly | **Tier A:** FIS Alpine and Freestyle/Snowboard timing booklets exist (found; not opened in pass 1) | Not used; close to the planned "Gate Timing Challenge" tool |
| 4 | **GPS vs Gate:** compare a phone app's top speed with a timing gate's; GNSS error in mountains; unit conversions | 5 technique and coaching data | topic 2 (accuracy vs precision, uncertainty, conversions); topic 4 | **Tier A (abstracts only):** Gilgien et al. 2014 (*Sensors*) on GNSS accuracy in alpine skiing; Gløersen et al. 2018 | Not used; risk of speeds reading as targets (Ski limit) |
| 5 | **Steepness Check:** measure a run's slope angle with a clinometer and from a map; percent grade vs degrees on trail ratings | 3 mountain operations / 7 navigation | topic 3 (grade, trig), topic 2 (uncertainty) | **Tier A:** USGS percent-slope teaching page. Trail ratings: no standard found, only Tier C (magazines, forums) | Lift Line already does grade; planned "Slope Angle Finder" tool; slope angle is avalanche territory (Ski limit) |

**Scores** (1–5 each)

| # | Math is necessary | Real grounding | Low repetition | Engaging | Feasible | Total /25 |
|---|---|---|---|---|---|---|
| 1 Park Survey | 5 | 4 | 4 | 5 | 5 | **23** |
| 2 Snow Stake | 4 | 5 | 5 | 3 | 5 | **22** |
| 3 Hundredths | 4 | 4 | 4 | 4 | 5 | 21 |
| 4 GPS vs Gate | 4 | 3 | 5 | 4 | 4 | 20 |
| 5 Steepness Check | 4 | 2 | 2 | 3 | 5 | 16 |

Score notes:
- **Park Survey, grounding 4:** ASTM F3557 is Tier A but only its scope is readable (the body is paywalled); the detailed measurement story is from the arXiv preprint (Tier B until the journal version is opened, §11).
- **Park Survey, repetition 4:** new for Ski as *measurement*, but shares its research paper and feature type with Soft Landings.
- **Snow Stake, engaging 3:** real and precise, but it's a weather-station job rather than the park and freeride world the owner asked to lead with. Powder-day snowfall totals give it some pull.
- **Snow Stake vs Hundredths (tie-break for pass 2):** Snow Stake was sourced as the runner-up because its sources are Tier A and readable, it's on the "Not yet used" list, and it gives the unit's empty topic (Investigations and Data) a natural best-fit line. Hundredths' FIS booklets weren't opened.

**Pass 2:** candidates 1 and 2.

Why the others were set aside:
- **#3 Hundredths:** good measurement physics, but weak on the toolkit topic and close to the planned "Gate Timing Challenge" tool. Its one idea (timing precision) appears inside #1 as the photo-gate mission.
- **#4 GPS vs Gate:** the research numbers were read only in search summaries of abstracts, and top speeds invite "how fast can I go" framing.
- **#5 Steepness Check:** no standard for trail ratings, Lift Line already teaches grade, and slope angle is the core of avalanche terrain judgement, which the Ski limits keep out.

## 4. Recommended application

**Park Survey.** The student joins a fictional resort's terrain-park crew as its survey tech in the week a new tabletop is built. The central question is the unit's own: *how do you measure a jump made of snow, and how sure can you be of the numbers?* Real engineers have measured exactly this: the team behind the constant-EFH jump rolled a "Park Profiler" down the centreline (a wheel encoder for distance, an accelerometer for angle), found its distance read about 3% short when snow stuck to the wheel (F6), found its angles noisy (F7), timed takeoff through two photo-gates 1 m apart (F8), and judged landings from lines painted every 2 m (F10). A standards body now has a practice for field-measuring terrain-park jumps, written in inch-pound units (F1–F3).

How it covers every topic:
- **What Physics Is:** the jump, the snow and the skier as a system; what the crew observes (a reading), explains (snow on the wheel) and predicts (the corrected length); the jump profile as a *model* of a snow surface; which branches of physics the park needs (mechanics for flight, thermal physics for snow, and so on). The investigation skill is set up here and finished in topic 4.
- **Measurement and Uncertainty:** SI units; ft and in ↔ m (F2, F18); km/h, m/s and mph for the photo-gate speed; snow volume and mass in scientific notation (F13, F19) and the survey firm's 2.15 billion scan points (F16); significant figures in what the profiler can honestly report; accuracy (the 3% under-read, F6) vs precision (scatter between passes, F7); absolute and percent uncertainty (a gate time to 0.001 s, an angle to ±0.6°).
- **The Physicist's Toolkit:** lip height and ramp run from length and angle (sine and cosine); landing drop and slope length (right triangles); grade ↔ angle for the ramp, deck and landing (F17); rearranging v = d/t for the gate; dimensional analysis on every conversion; the 3% correction as a ratio.
- **Investigations and Data:** the research team varied the start point from 10 m to 40 m in 5 m steps to get different takeoff speeds and told jumpers not to pop or rotate (F9). Students plan the same fair test for their crew (independent: start point; dependent: gate speed; controlled: skier, no pop, same wax day), use repeated runs and the mean, graph speed (or speed²) against start distance, and read a best-fit slope with units. They finish with a claim, evidence and reasoning.

It's the strongest option because every skill in the unit is needed to survey one real kind of object, the measuring problems are documented by the engineers who met them, it opens the course's park thread (U2 fly it, U5 land it, U12 redesign it), and it involves no speed advice: the crew measures a feature; nobody is told how to ride it.

## 5. Verified facts

All accessed 2026-12-16.

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | ASTM F3557-22 is the "Standard Practice for Field Measurements of Snow Sport Freestyle Terrain Jumps"; 1.1: "This practice is intended to standardize field measurements of existing snow sport freestyle terrain park jumps." It excludes other park features and asymmetric jumps. | ASTM International, F3557-22 product page, https://store.astm.org/f3557-22.html | A | Title; Scope 1.1 | 2026-12-16 | The scope only; the body (procedures, tolerances) is paywalled and wasn't read |
| F2 | 1.6: "Units—The values stated in inch-pound units are to be regarded as the standard." SI values in parentheses are for information only. | same source as F1 | A | Scope 1.6 | 2026-12-16 | Why a park survey can be recorded in feet and inches |
| F3 | 1.4: the depictions and features in the standard aid understanding and are not design, construction or maintenance guidance; 5.1: the practice may be used to recreate jumps in the field or to produce two-dimensional jump profiles of existing jumps. | same source as F1 | A | Scope 1.4; Significance and Use 5.1 | 2026-12-16 | Measurement, not design |
| F4 | ASTM F3237-23 is the "Standard Terminology Relating to Snow Sport Freestyle Terrain Park Jumps"; it covers "the terms required to describe a cross sectional profile of a snow sport freestyle terrain park jump". | ASTM International, F3237-23 product page, https://store.astm.org/f3237-23.html | A | Title; Scope 1.1 | 2026-12-16 | Definitions themselves not shown (§11) |
| F5 | The built jump was measured with a "Park Profiler", a device that "is rolled down the jump centerline, simultaneously measuring distance along the surface using an ATM103 rotary encoder and slope angle using a three axis ADXL345 accelerometer". | Petrone N., Cognolato M., McNeil J.A., Hubbard M., *Designing, Building, Measuring and Testing a Constant Equivalent Fall Height Terrain Park Jump*, arXiv:1611.04448, https://arxiv.org/abs/1611.04448 (full text read at https://ar5iv.labs.arxiv.org/html/1611.04448) | B (preprint; journal version in §11) | Sec. II, measuring the jump | 2026-12-16 | One research jump in Italy |
| F6 | "we noticed occasional buildup of snow on the wheel which resulted in a systematic underestimation of the distance by about 3% based on comparison with tape-measured distances on the slope. The data was corrected to remove this error." | same source as F5 | B | Sec. II, measuring the jump | 2026-12-16 | The lab's accuracy example |
| F7 | "The distance data s were quite stable and reliably reproduced in each sample. However, the angle data θ derived from the accelerometer were somewhat noisy and included systematic errors resulting in differences between samples." The runs were reconciled so each ended at the lip, and the angle–distance data were fitted to a polynomial. | same source as F5 | B | Sec. II, measuring the jump | 2026-12-16 | The lab's precision example; no size of the noise is given |
| F8 | "The take off velocity was recorded by two MICROGATE POLIFEMO photo-gates spanning 1 m distance, placed at the last portion of the takeoff ramp." | same source as F5 | B | Sec. III, experimental methods | 2026-12-16 | The instrument named here as context only; its resolution wasn't read (§11) |
| F9 | "Starting points were varied from 10 m to 40 m up the run-in to provide a wide range of takeoff speeds and landing distances"; marked "at 5 m intervals"; jumpers "were instructed not to 'pop' (jump) or rotate at takeoff"; "A total of 21 instrumented jumps were made; 6 on Day 1 of testing and 15 on Day 2." | same source as F5 | B | Sec. III | 2026-12-16 | The fair-test design the investigation mission mirrors; the speeds themselves are not used |
| F10 | "the marking lines were made at 2 m intervals over the jump surface and closely observed by two observers in order to detect the point of first contact on the snow"; "each jump was recorded by a 50 fps video camera, set up approximately 30 m away from the jump". | same source as F5 | B | Sec. III | 2026-12-16 | Resolution of a marked scale and of video (1/50 s) |
| F11 | The design was "a medium-sized constant EFH jump of about 14 m (horizontal) length, with a takeoff angle of 10∘"; the site had "an approximately constant parent slope of 17∘"; the landing angle was to stay under 30°. | same source as F5 | B | Sec. II.A | 2026-12-16 | One design (also Soft Landings' F4–F5) |
| F12 | Slalom poles were "placed on the parent slope adjacent to the jump site at 2 m intervals", "with the jump surface height above the parent slope marked with tape", as a guide for the snowcat operator. | same source as F5 | B | Sec. II.B, construction | 2026-12-16 | How a design becomes snow |
| F13 | "The entire jump was constructed in about three hours and comprised an approximate volume 100 m³ of snow above the parent surface." | same source as F5 | B | Sec. II.B | 2026-12-16 | Volume for the scientific-notation mission |
| F14 | The measured EFH values "differ by as much as 0.2 m from the desired constant value", which the authors judged "of little concern". | same source as F5 | B | Sec. V, discussion | 2026-12-16 | Model vs measurement (topic 1); EFH itself is not taught here |
| F15 | A university research group listed three ways to measure a jump: "Use a tape measure and level to find the surface distance and angle at defined points along the jump", a differential GPS on a snowboard walked along it, or a differential GPS on a skier's helmet; with a base station "This referencing allows the differential GPS to have a one centimeter accuracy." They tested it on four jumps at Sierra at Tahoe. | Cloud B., "Ski Jump Design Tool" analysis post, 18 April 2019, Bicycle Laboratorium (mechmotum.github.io), https://mechmotum.github.io/blog/skijumpdesign-analysis.html | B (a university lab's own report) | Body text | 2026-12-16 | No measured jump numbers given; the resort is context only |
| F16 | Surveying the Oberstdorf ski-jump complex: a total station measured "900 individual points measured almost entirely on steep terrain"; laser scans had "a resolution of 3x3 milimetres at 10 m"; the combined data reached about 2.15 billion points; the drone took 643 aerial photographs. | Leica Geosystems, Reporter 84, "Creating a new ski jump complex", https://leica-geosystems.com/about-us/news-room/customer-magazine/reporter-84/11-creating-a-new-ski-jump-complex | B (manufacturer's customer story) | Body text | 2026-12-16 | A Nordic ski-jumping hill, not a terrain park; context for how professionals survey; the brand is named as context only |
| F17 | "Percent of slope is determined by dividing the amount of elevation change by the amount of horizontal distance covered" (× 100); the angle is "the inverse tangent" of rise ÷ run. Examples: rise 1,000 ft over run 2,000 ft is 50% and 26.5°; rise and run of 1,000 ft each give 45°. | U.S. Geological Survey, "Determine percent slope and angle of slope", https://www.usgs.gov/science-support/osqi/yes/resources-teachers/determine-percent-slope-and-angle-slope | A | Whole page | 2026-12-16 | The grade ↔ angle rule |
| F18 | The inch is "exactly equivalent to 25.4 mm" (1959 Federal Register notice); the yard is 0.9144 m. | NIST Office of Weights and Measures, "SI Units – Length", https://www.nist.gov/pml/owm/si-units-length | A | Page body | 2026-12-16 | Exact conversion factors; 1 ft = 0.3048 m follows (12 × 25.4 mm) |
| F19 | "groomed ski slopes covered by natural snow have densities ranging from 330 to 660 kg/m³" (citing Federolf et al.) | Mikloš M., Skvarenina J., Jančo M., Skvareninova J., "Density of Seasonal Snow in the Mountainous Environment of Five Slovak Ski Centers", *Water* 12(12):3563 (2020), https://www.mdpi.com/2073-4441/12/12/3563 | A (peer-reviewed; a cited range) | Introduction | 2026-12-16 | Piste snow, not specifically park snow; the original Federolf paper wasn't read |
| F20 (runner-up) | Snowfall: "Measure snowfall to the nearest 0.1 (one-tenth) inch." Snow depth: "Report snow depth to the nearest whole inch, rounding up when one-half inch increments are reached", e.g. "1.3 inches should be reported as 1 inch, 3.5 inches should be reported as 4 inches". | NOAA National Weather Service, *Snow Measurement Guidelines for National Weather Service Surface Observing Programs* (September 2013), https://www.weather.gov/media/coop/Snow_Measurement_Guidelines-2014.pdf | A | Sec. 3.1; Sec. 3.2.2 | 2026-12-16 | US observer rules |
| F21 (runner-up) | "take a number of measurements in different locations to report a representative measurement (typically 3 or more measurements). The multiple measurements should be averaged together". | same source as F20 | A | Sec. 3.1 | 2026-12-16 | Repeated measurements and the mean |
| F22 (runner-up) | Melted snow is measured "to the nearest .01 inch"; a core taken with the inner 2-inch tube "can only be taken to the nearest 0.1 inch". Snow depth water content is found by "taking a core sample of snow, melting the snow, and measuring the amount of liquid." | same source as F20 | A | Sec. 4.1.1; 4.2; 4.2.1 | 2026-12-16 | Instrument resolution |
| F23 (runner-up) | Snow water equivalent is "the thickness of water that would result from melting a given layer of snow"; new US snowfall has a water-to-snow ratio "between 0.04 (4 percent) and 0.10 (10 percent)"; 25 cm of fresh snow "can contain as little as 0.25 centimeters (0.10 inches) of water"; the ten-to-one rule "is not always accurate". | National Snow and Ice Data Center, "Science of snow", https://nsidc.org/learn/parts-cryosphere/snow/science-snow | A | Page body | 2026-12-16 | Fresh snow; the "up to 10 cm" end of the range was read only in a summary |
| F24 (runner-up) | "A special snow tube for high-density snowpack sampling was developed (named the MM snow tube) and tested against the commonly used VS-43 snow tube"; density was depth-averaged from gravimetric cores. | same source as F19 | A | Abstract; Methods | 2026-12-16 | How density is measured on pistes |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The jump is a two-dimensional centreline profile of straight segments: run-in, takeoff ramp, flat deck, landing slope, run-out | real curved transitions and a 3D feature | Real practice produces "two-dimensional jump profiles" (F3); straight segments keep the trig to right triangles | F3, F5 |
| A2 | Angles are measured from horizontal; up is positive along the direction of travel | sign conventions | The terminology standard is reported to use this convention (§11: wording not confirmed) | F4 |
| A3 | The crew's profiler behaves like the research one: distance readings are steady but read short by a fixed percent (classroom: 3%); angle readings scatter by about ±0.5° between passes | a real instrument's error budget | F6 and F7 describe exactly these two kinds of error; the ±0.5° size is a classroom choice, labelled | F6, F7 |
| A4 | Speed through the photo-gates is the 1.000 m gate spacing divided by the time between beams (average speed over 1 m) | instantaneous speed; gate alignment | The research set-up measured takeoff speed this way | F8 |
| A5 | Gate times are given to 0.001 s; the classroom uncertainty is ±0.001 s | the instrument's real resolution | Not sourced (the Polifemo resolution wasn't read, §11); labelled simplified | F8 |
| A6 | Speed at the gate rises with start distance in a way a best-fit line can describe over the tested range (speed² vs distance is close to linear for a frictionless slope) | snow friction and drag | A stated model; students see the residuals and the limits of the fit. The run data are simulated and labelled | F9 |
| A7 | Snow in the jump has one density, chosen from the reported piste range | layered snow of varying density | F19 gives the range; a single classroom value lets students do mass = density × volume | F13, F19 |
| A8 | Survey numbers are recorded in feet and inches, as the field standard states, and converted to SI for physics | mixed-unit field notes | F2, F18 | F2, F18 |

**Proposed classroom numbers** (checked in Node, 2026-12-16; the author recomputes them):

| Quantity | Value | Result / basis |
|---|---|---|
| takeoff ramp | 5.0 m along the surface at 20° | lip height 1.71 m; run 4.70 m; grade 36.4% (F17). 20° matches Soft Landings' kicker |
| deck | 6.0 m flat | |
| landing | 30°, dropping 4.0 m | slope length 8.0 m; run 6.93 m; grade 57.7%; 30° is F11's practical limit |
| same ramp in ft | 5.0 m = 16.4 ft | via 0.3048 m/ft (F18) |
| profiler distance error | reads 3% short: a true 5.00 m reads 4.85 m | F6 |
| five angle passes | 19.4°, 20.6°, 20.1°, 19.8°, 20.3° | mean 20.04°, so 20.0° ± 0.6° (half-range) |
| photo-gate | 1.000 m in 0.104 s | 9.62 m/s = 34.6 km/h = 21.5 mph; ±0.001 s is about ±1.0% |
| snow in the jump | 100 m³ (F13) at a classroom 450 kg/m³ (inside F19's 330–660) | 4.5 × 10⁴ kg (range 3.3 × 10⁴ to 6.6 × 10⁴ kg across F19) |
| start points | 10 m to 40 m in 5 m steps, 3 runs each (simulated) | mirrors F9; the speeds are model output, not targets |

## 7. Fictional elements

- **The park and resort:** a fictional terrain park (suggested: Soft Landings' "Cinder Peak Terrain Park", §11), labelled: "This park, its crew and its numbers are made up for this lesson. They're classroom numbers based on published terrain-park research and standards, not measurements of a real jump."
- **The crew lead:** a neutral name, they/them.
- **The survey data:** profiler passes, gate times and start-point runs are generated from the model and labelled simulated.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Surveying and mapping technician | "Surveying and mapping technicians collect data and make maps of the Earth's surface"; they "calculate measurements, including angles and elevations, gathered during a survey" | angles, elevations, trigonometry (the page recommends algebra, geometry and trigonometry) | U.S. Bureau of Labor Statistics, Occupational Outlook Handbook, https://www.bls.gov/ooh/architecture-and-engineering/surveying-and-mapping-technicians.htm (accessed 2026-12-16) |
| Terrain park crew | "Construct and maintain terrain park features"; "Set up and tear down of terrain park features for events"; requires "Advanced understanding of terrain park features, design, and use" | the listing names no math; the lab's link (measuring a feature) is the lesson's, not the listing's | Terrain Park Crew listing, CMR F&B LLC, Chewelah, WA (Paylocity), https://recruiting.paylocity.com/recruiting/jobs/Details/383834 (accessed 2026-12-16). One employer's listing; it may close |
| Hydrologist (runner-up) | "Hydrologists study water and how it moves across and through the Earth's crust"; they "analyze precipitation data to predict water levels of aboveground sources such as lakes, streams, and snowpacks" | data, averages, forecasting | BLS Occupational Outlook Handbook, https://www.bls.gov/ooh/life-physical-and-social-science/hydrologists.htm (accessed 2026-12-16) |

## 9. Events and industry examples

- **ASTM International's terrain-park jump standards** (F3557, F3237): named as the measurement practice that exists, never as a source the lab follows or interprets (F1–F4).
- **The constant-EFH research jump at San Vito di Cadore, Italy** (F5–F14): engineers measuring a snow jump and reporting their own errors.
- **The Oberstdorf ski-jump complex survey** (F16): how professional surveyors measure a ski hill (total station, laser scanner, drone). Context only.

## 10. Required disclaimers

- **On every mission and the artifact:** "This lesson is physics, not instruction or safety advice. Real terrain-park features are designed, built and inspected by trained park crews. Measuring a jump here is a classroom exercise; never use it to decide whether a real feature is safe to ride."
- **Where a speed appears:** "Speeds in this lab are measurements of a simulated run, not targets."
- **Where the ASTM standard is named:** "ASTM publishes a practice for measuring terrain-park jumps. This lesson doesn't follow or interpret it; its methods are simplified for class."
- **Fiction label:** see §7.

## 11. Open questions for the owner

1. **Pick the concept (Gate A):** Park Survey (recommended, 23/25) or Snow Stake (runner-up, 22/25, Tier A sources, snow science instead of the park).
2. **Reuse Cinder Peak?** Surveying the same 20° kicker that Soft Landings (U5) lands on would make one park the course's thread (U1 measure, U2 fly, U5 land, U12 redesign). Or a fresh fictional park?
3. **Planned Ski Lab tools:** this lab touches "Slope Angle Finder" (grade ↔ angle on ramps) and "Gate Timing Challenge" (the photo-gate mission). Keep those tools distinct, or let this lab stand in for parts of them?
4. **Ski hook wording:** the course map's Ski hook for Measurement and Uncertainty mentions a phone app and a timing gate. The recommended lab uses a gate but no phone app (candidate 4 was set aside). Keep the hook, or reword it to the survey?
5. **Not verified:**
   - **ASTM F3557 body text:** a search summary said the practice sets angle accuracy "to within 1°" and names lip angle, takeoff transition, deck angle, landing surface angle and parent slope angle. The standard is paywalled; its iTeh sample PDF returned 404. Not used.
   - **ASTM F3237 sign convention (A2):** the product page was summarised as saying angles are measured from horizontal, positive for rising elevation along the path of travel. The exact wording wasn't captured, so it's an assumption, not a fact row.
   - **Journal version of F5–F14:** *Sports Engineering* (2017), DOI 10.1007/s12283-017-0253-y; the Springer page redirected to a login. The brief cites the arXiv preprint (Tier B).
   - **Photo-gate resolution (A5):** the Microgate Polifemo's timing resolution wasn't looked up; the classroom ±0.001 s is labelled simplified.
   - **Petrone details seen only in a fetch summary, not in the text grepped:** a 0.2 m error in jump distance from the visual observations, and a separately reported maximum profile difference of about 0.2 m. Not used (F14 is the confirmed 0.2 m statement).
   - **NRCS snow-survey pages (runner-up):** the Federal sampler details (a tube about 8 ft long, 1.485 in across, calibrated so 1 oz of core weighs as 1 in of SWE) and "density = water content ÷ depth" were seen only in search snippets; nrcs.usda.gov and usda.gov returned 403 to automated reading.
   - **Mikloš et al. maximum piste density 917 ± 58 kg/m³:** read in the abstract, but it's the mean of seasonal maxima (near ice), not a typical value; left out of the table to avoid misuse.
   - **FIS timing booklets (candidate 3):** found (https://assets.fis-ski.com/f/252177/x/7e6bba2b44/timing_booklet_alpine_para_alpine.pdf) but not opened; nothing about hundredths or photocell resolution is verified.
   - **GNSS accuracy figures (candidate 4):** read only in search summaries of abstracts (Gilgien et al. 2014; Gløersen et al. 2018).
   - **Other park-crew listings** (Aspen Skiing Company on SmartRecruiters; Vail Resorts lead crew; Copper Mountain hand crew): seen only in search results; the SmartRecruiters link redirected and wasn't followed.
