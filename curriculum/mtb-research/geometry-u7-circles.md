---
slug: geometry-u7-circles
sport: mtb
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-06
approval_note: "Approved in chat: “I approve the wheel bench concept, go with your recommendations” (open questions taken as recommended: a bike-shop wheel bench setting, millimetres with inches only in tire labels)"
---

# Research brief: Mathlete MTB, Geometry Unit 7, Circles

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/mtb-research/README.md` (areas, source examples and limits). Every section is filled. "None found" is written where nothing was found.
>
> **Checked:** every fact in §5 was opened on its page on 2026-12-06 and the quoted words were found there.
> - **Not opened, or opened without the expected wording:** Schwalbe's size page (404), Wahoo's circumference chart (403), REI's wheel-size guide (403), DT Swiss and Park Tool spoke pages (404, or no spoke counts). None of these is used as a fact (§11).

## 1. Scope

- **Course and unit:** Geometry, Unit 7: Circles (`curriculum/course-map/geometry.md`)
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Circumference (`geo.circumference`) | `find-circumference`: find circumference from radius or diameter · `find-radius`: find radius from circumference · `rolling-distance`: solve rolling-distance problems |
| Area of Circles (`geo.area-of-circles`) | `circle-area`: find the area of a circle · `sector-area`: find the area of a sector · `composite-circles`: find areas of shapes made with circles |
| Arc Length (`geo.arc-length`) | `arc-length-degrees`: find arc length from a central angle in degrees · `arc-measure`: find arc measures · `arc-applications`: solve arc-length problems |
| Central and Inscribed Angles (`geo.central-and-inscribed-angles`) | `central-angles`: use central angles and arcs · `inscribed-angles`: use the inscribed angle theorem · `inscribed-polygons`: use inscribed quadrilaterals and triangles |
| Tangents and Secants (`geo.tangents-and-secants`) | `tangent-properties`: use tangent–radius perpendicularity · `tangent-segments`: use congruent tangent segments · `secant-angles-segments`: use angle and segment relationships for secants |

- **Already covered in MTB by:** nothing yet. **Mathlete Ski:** nothing yet either (context only).
- **Existing MTB topic hooks:**
  - Circumference: "One turn of a 29-inch wheel rolls the bike about π × 29 inches forward."
  - Arc Length: the crank pedal's quarter turn.
  - Tangents and Secants: the chain leaving the chainring.
  - The recommended concept builds on the first, and the runner-up on the other two.
- **Why Unit 7 and not Unit 2:** this continues in order after Unit 6 (Quad Sheet). Unit 2 (Reasoning and Proof) is also still open in MTB; see §11.

## 2. Scenarios to avoid

The concepts in `used-concepts.md` close to this unit, and how this brief stays clear of them:

- **Halfturn (Geometry U5): disc brake rotors.** A rotor is a circle on the wheel, and Halfturn used its six-bolt pattern (60° rotations). This brief doesn't use rotors or bolt patterns: its circles are the tire, the rim and the spoke holes. Central angles come from spokes, not bolts.
- **Gear Ratio Lab (physics) and Ride Systems Lab (Algebra 2): gearing.** Both use wheel circumference as a *given number*:
  - Gear Ratio Lab asks one question: how much farther a 29-inch wheel rolls than a 27.5-inch one.
  - Ride Systems Lab uses an illustrative 2.30 m as a function parameter.

  This brief is about *where* that number comes from: rim standard, tire height and rollout. It also covers everything else on a wheel that's a circle. Gearing and chains appear only in the runner-up (candidate 2), whose score reflects that.
- **Berm Lab (physics): cornering.** Not used. Candidate 3 (switchback turns) would sit close to it, and to trail crews, which are heavily used.
- **Jumps, pump tracks, bike parks and trail crews (heavily used).** Not used. The ledge in the rollover lesson is a geometry case, not a feature to build or ride.

## 3. Candidate applications (at least five)

**Variety rule:** five candidates from four areas:
- **components and mechanics:** 1 and 2
- **trail building and maintenance:** 3
- **navigation and the outdoors:** 4 (night riding)
- **parks and operations:** 5 (lift logistics)

Three come from the "Not yet used" list: candidate 1 (wheels, rotation and tire contact), candidate 4 (lighting for night riding) and candidate 5 (lift and shuttle logistics).

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 (tier, or "none found") | Repetition risk (what it's close to) |
|---|---|---|---|---|---|
| 1 | **The wheel, as circles.** A workshop's wheel bench. The student works out a 29er's and a 27.5's real circumference from the rim standard and tire height, checks it against a speed-sensor chart and a rollout, and finds diameter from a measured rollout. They also use the spoke holes (central angles, arcs and inscribed polygons), the tire's sidewall band (composite and sector areas), and the wheel meeting the ground (tangent) and a ledge edge (secant and chord segments). | components and mechanics | all 15: circumference, radius from rollout, rolling distance; circle, sector and annulus area; arc length and arc measure; central, inscribed and inscribed-polygon angles; tangent–radius, tangent segments and intersecting-chord segments | Tier B: Michelin and Park Tool on ISO/ETRTO bead seat diameters (622, 584); Garmin's circumference chart and manual entry; BikeRadar on larger wheels rolling over obstacles. ISO 5775 (Tier A) exists but isn't freely readable. | wheel circumference used as a given in Gear Ratio Lab and Ride Systems Lab; rotors in Halfturn |
| 2 | **Chain and sprockets.** Tooth angles (360°/z), the sprocket's pitch circle as an inscribed polygon, how much of the chainring the chain wraps (arc measure), and chain length from the tangent segments between chainring and cog. | components and mechanics | circumference, arc length, central and inscribed angles, tangents (strongly); area weakly | Tier B: Autodesk's roller-chain design help (pitch diameter, chain length from pitch diameters and polygons); Park Tool's chain-length procedure. The ½-inch pitch wasn't found on a page that opened (§11). | gearing used twice; the chain is the existing tangent hook |
| 3 | **Switchback and climbing turns.** A turn's radius, its arc length and central angle, the straight trail leaving it on a tangent, and a circular landing's area. | trail building and maintenance | arc length, central angles, tangents, circle and sector area | Tier A: USDA Forest Service guidance on turn radius (about 5–10 ft for a switchback's smooth turn, 13–20 ft for a climbing turn) and the standard trail plans (radius and circular-landing switchbacks) | trail crews heavily used; reads as construction guidance (an MTB limit); Berm Lab |
| 4 | **Night-riding lights.** The beam seen from above as a sector, the lit area, and the beam's edge as an arc; the light's FL1 beam distance (0.25 lux) as the radius. | navigation and the outdoors | sector area, arc length, central angles; weak on tangents and inscribed angles | Tier B: Petzl and bike-light makers on ANSI/PLATO FL1 beam distance (0.25 lux). The standard itself is paywalled. | none; but a beam isn't really a sector, and a real spot size needs trigonometry |
| 5 | **The lift's bullwheel.** The haul rope wraps half the bullwheel, rope speed from the wheel's circumference and turning rate, and the rope leaving on tangents. | parks and operations | circumference, arc length, tangents | Wikipedia and makers' brochures give rope speeds (about 5 m/s detachable). No bullwheel diameter was found from any source. | Uplift (bike park operations) |

**Scores** (1–5 each; the guide is in the template):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 3 | 3 | 5 | 5 | **21** |
| 2 | 5 | 3 | 3 | 3 | 4 | **18** |
| 3 | 4 | 5 | 2 | 3 | 4 | 18 |
| 4 | 3 | 3 | 5 | 4 | 3 | 18 |
| 5 | 3 | 2 | 3 | 3 | 4 | 15 |

**Why candidate 1 scores 3 on repetition:** "wheels, rotation and tire contact" is on the not-yet-used list. But two labs already use a wheel circumference as a number, so it's scored as "used once, new angle".

**The tie at 18:** candidate 2 is taken to pass 2 over 3 and 4 because its math is the most necessary, and it fills candidate 1's thinnest topic (tangents).

**Pass 2 (deep sourcing):** candidates 1 and 2. Candidate 1's facts fill §5.

Candidate 2's pass-2 sources, recorded so the brief can be finished if the owner prefers it:
- **Autodesk, "Calculating Roller Chain Length"** (Inventor 2026 help, https://help.autodesk.com/cloudhelp/2026/ENU/Inventor-Help/files/GUID-A462C258-197E-43D3-A25C-0C97A7DA6039.htm, Tier B). In its own words, the chain length is given by the number of links and the chain pitch. The algorithm uses the sprockets' pitch diameters. The chain's path is straight segments at pitch length, with the arcs replaced by "actual polygons". It defines a contact angle β in degrees.
- **Autodesk, "Geometry Design Properties of Roller Chains"** (https://help.autodesk.com/cloudhelp/2026/ENU/Inventor-Help/files/GUID-DCB5BD38-6092-4ADA-86E0-8D1B3DBC74F6.htm, Tier B). It defines the pitch diameter D_P, the chordal pitch p ("equals to chain pitch") and the number of teeth z. The formula itself is an image and couldn't be read as text.
- **Park Tool, "Chain Length Sizing"** (https://www.parktool.com/en-us/blog/repair-help/chain-length-sizing, Tier B). Its procedure counts "Two rivets (one inch)", so one inch is two rivet spacings.
- **Still needed to finish it:** the bicycle chain's ½-inch (12.7 mm) pitch on a Tier A or B page (§11). Park Tool's "two rivets (one inch)" implies it, but doesn't state it.

**Why each lower-scoring candidate was set aside:**
- **2:** strong math, but gearing is used twice already, and its key number (the pitch) isn't yet confirmed on a source page. Area of circles has no natural home.
- **3:** the best sources (Tier A), but it reads as trail-construction guidance (an MTB limit), and trail crews are heavily used.
- **4:** a light's beam isn't a true sector, and a real spot size needs trigonometry, which this course hasn't reached. The standard is paywalled.
- **5:** no bullwheel diameter from any source, and park operations are already Uplift's setting.

## 4. Recommended application

**The wheel bench.** The student works the wheel bench at a fictional bike shop. They're building a "know your wheel" card for each of two wheels, a 29er and a 27.5. **The central question:** *what does "29 inches" actually measure, and what does each circle on a wheel tell you?*

The labels on wheels aren't measurements:
- The inch size is only "a code of the vaguely approximate outside tire diameter" (F2).
- The rim's real size is its ISO bead seat diameter: 622 mm for a 29er (F1) and 584 mm for a 27.5 (F2).
- A speed sensor needs the wheel's circumference (F3).

So the student rebuilds every number from the circles themselves.

**The lessons, one per topic:**
- **Circumference:**
  - Find the circumference from the rim's 622 mm plus the tire's height on both sides, and compare it with a speed-sensor chart's 2,326 mm for a 29 × 2.3 (F3).
  - Find the diameter and radius from a rollout, the distance the wheel rolls in one turn (F3: you can "measure the circumference of your wheel").
  - Count wheel turns over a fictional trail distance.
- **Arc Length:**
  - Each spoke-hole gap is an arc of the rim.
  - Measure the arc the tire rolls through as the wheel turns part of a turn, for example from the valve to the ground.
  - Find arc measures from the spoke count.
- **Central and Inscribed Angles:**
  - The spoke holes divide the rim's circle evenly, so each gap's central angle is 360° ÷ the spoke count.
  - An angle with its vertex at one hole and sides through two others is inscribed, so it is half its arc.
  - Spoke holes joined up make inscribed polygons, with opposite angles of an inscribed quadrilateral supplementary.
- **Area of Circles:**
  - The tire's sidewall band is an annulus: the outer circle minus the rim's circle.
  - A sector of that band is the space for a fictional sidewall graphic.
  - Compare the two wheels' areas.
- **Tangents and Secants:**
  - The flat ground is tangent to the tire at the contact point, so the radius there is perpendicular to the ground.
  - A wheel resting in a V between two flat surfaces touches both on tangent segments of equal length from the corner.
  - **The headline:** when a wheel meets a square ledge of height h, the ledge's edge lies on the circle. The intersecting-chords relationship gives the horizontal distance from the contact point to the edge: x² = h(2r − h).

  Comparing the 29er with the 27.5 turns the claim that bigger wheels "roll over obstacles easier" (F4) into numbers students can check.

**Why it's the strongest option:**
- Every one of the 15 skills is needed for a real wheel task.
- Riders really argue about 29 versus 27.5.
- The central numbers (622, 584, 2,326) come from manufacturers' and tool makers' published pages.
- It turns the site's existing Circumference hook into a whole lab.

## 5. Verified facts

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | "A 700c road tire and a 29-inch mountain bike tire share the same 622mm bead seat diameter." ETRTO sizes are "two digits separated by a dash: For example, 23-622, 25-622 or 28-622". The second, three-digit number "relates to the rim's seat diameter". "29 inches is the overall diameter including the tire." | "Bike Tire Sizes explained: our complete guide", Michelin, https://www.michelinman.com/bicycle/bicycle-tips-and-advice/bike-tire-basics/bike-tire-sizes | B | the introduction; "ETRTO bicycle tire size measurements"; "Imperial bicycle tire size measurement" | 2026-12-06 | a tire maker's guide; the standard itself (ISO 5775) isn't freely readable. "29 inches" is nominal, not a measurement (F2). |
| F2 | "The inch size does not refer to the bead seat diameter or measurement." It is "simply a code of the vaguely approximate outside tire diameter." In the ISO system "The larger number is always the bead seat diameter". "tires marked 622 will fit rims marked 622". The size table lists "27.5″ or 650B" as 584 and "700c" as 622. | "Tire, Wheel and Inner Tube Fit Standards", Park Tool (2015), https://www.parktool.com/en-us/blog/repair-help/tire-wheel-and-inner-tube-fit-standards | B | "Inches", "ISO/ETRTO" and the "Tire Sizing Table" | 2026-12-06 | a tool maker's repair guide. Two independent Tier B sources (F1, F2) agree on 622; 584 is from F2's table. |
| F3 | "Your speed sensor automatically detects your wheel size. If necessary, you can manually enter your wheel circumference in the speed sensor settings." "You can also measure the circumference of your wheel." Chart rows (tire size, wheel circumference in mm): 29 x 2.1 = 2288, 29 x 2.2 = 2298, 29 x 2.3 = 2326. | "Wheel Size and Circumference", Edge 830 Owner's Manual, Garmin, https://www8.garmin.com/manuals/webhelp/edge830/EN-US/GUID-DB0BC20A-DADF-41EB-A61C-14BEC158B43C.html | B | the page text and its chart | 2026-12-06 | one maker's chart, "not a comprehensive list". It has no 27.5 rows, so the 27.5's circumference is computed in the lesson (A3). |
| F4 | "29in wheels provide more stability because they can roll over obstacles easier." "The main reason that bigger hoops roll more evenly is the angle of curve." "a bigger wheel's shallow angle of curve rolls over uneven terrain more easily." | "What are 29in mountain bike wheels? Our guide to 29er mountain bikes", BikeRadar (Alex Evans, 2023), https://www.bikeradar.com/advice/buyers-guides/what-is-a-29er | B | "What are the advantages of 29in wheels?" (text and photo caption); "A history lesson" | 2026-12-06 | trade-press description; no numbers. The lesson's x² = h(2r − h) is geometry, not a claim from this page. |
| F5 | O*NET 49-3091.00, **Bicycle Repairers**: "Repair and service bicycles." Reported job titles include Bicycle Mechanic, Bicycle Service Technician, Bicycle Technician (Bicycle Tech) and Bike Mechanic. | O*NET OnLine, U.S. Department of Labor, https://www.onetonline.org/link/summary/49-3091.00 | A | the summary and "Sample of reported job titles" | 2026-12-06 | an occupation profile |
| F6 | O*NET 17-2141.00, **Mechanical Engineers**: "Perform engineering duties in planning and designing tools, engines, machines, and other mechanically functioning equipment." | O*NET OnLine, U.S. Department of Labor, https://www.onetonline.org/link/summary/17-2141.00 | A | the summary | 2026-12-06 | an occupation profile, not an MTB job |

**A check on the facts, worked here and not taken from any source:**
- A 29 × 2.3 tire is 2.3 in tall, which is about 58.4 mm, so its outer diameter is about 622 + 2 × 58.4 ≈ 738.8 mm. π × 738.8 ≈ 2,321 mm, within 5 mm (0.2%) of Garmin's 2,326 (F3).
- Going the other way, 2,326 ÷ π ≈ 740 mm ≈ 29.1 in. "29 inches" really is about the overall diameter (F1).

This agreement is a planned lesson moment, not a fact row.

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The tire is a perfect circle, with height equal to its labelled width (a 2.3 in tire stands 2.3 in above the rim's bead seat). | Real tires vary by model, rim width and pressure; the ground flattens the contact patch | It reproduces Garmin's chart value within 0.2% (§5 check). The lesson says real tires vary and a rollout measures the real thing. | F1, F2, F3 |
| A2 | Rolling distance = turns × circumference, with no slip. | Ignores tire squash under load and slip | The standard rolling-distance model. The lesson names it once. | F3 |
| A3 | The 27.5's circumference is computed from 584 mm and the same tire height. No chart value is quoted for it. | No 27.5 row was found on a page that opened | Same method as the 29er, which was checked against a chart | F2, F3 |
| A4 | Each fictional wheel has **32 spoke holes**, evenly spaced around the rim. | Real wheels come in several hole counts, and the holes are offset left and right | A teaching value, labelled "fictional wheel". 32 gives clean central angles (11.25°). The spoke count isn't verified (§11). | — |
| A5 | The spoke holes lie on one circle, the rim's bead seat circle (622 mm). | Real spoke holes sit on a slightly smaller circle (the rim's inner edge) | Keeps one circle per wheel for arcs and inscribed angles; labelled a simplification | F1, F2 |
| A6 | The ledge is a perfect square step of height h, and the wheel touches its top edge at one point. | Real rocks and roots are round, soft or loose | Makes the edge a point on the circle, which gives the intersecting-chords case. It's labelled a geometry case, not a riding situation. | F4 |
| A7 | The tire's sidewall graphic area is a sector of the annulus between the rim circle and the tire's outer circle. | Real sidewalls curve over the tire's cross-section | It's the side view: flat circles drawn on the page | F1 |

**Proposed classroom numbers** (nice values that keep real proportions; the spec recomputes them all in A10):
- **The 29er:**
  - rim 622 mm, tire 2.3 in (58.4 mm), outer diameter about 738.8 mm, radius about 369.4 mm
  - circumference about 2,321 mm, against the chart's 2,326 (F3)
  - The spec may round to a 740 mm diameter for clean numbers: C ≈ 2,325 mm.
- **The 27.5:** rim 584 mm, the same tire, outer diameter about 700.8 mm, circumference about 2,202 mm.
- **Rolling distance:** a fictional 4.65 km (4,650 m) loop is about 2,000 turns of a 2.325 m wheel. The 27.5 needs about 2,112 turns for the same loop.
- **Spokes (A4):**
  - central angle 360 ÷ 32 = 11.25°
  - the arc between holes on the 622 mm circle is π × 622 ÷ 32 ≈ 61.1 mm
  - an inscribed angle across 8 gaps is 45°
- **The sidewall band, 29er:** π(369.4² − 311²) ≈ 124,900 mm², about 1,249 cm². A 90° sector of it is about 312 cm².
- **The ledge (A6):** h = 100 mm.
  - 29er (r ≈ 370 mm): x² = 100 × 640, so x ≈ 253 mm.
  - 27.5 (r ≈ 350 mm): x² = 100 × 600, so x ≈ 245 mm.
  - The bigger wheel meets the edge farther ahead of its contact point, so its path onto the ledge is less steep. That's F4's "angle of curve", made measurable without trigonometry.

## 7. Fictional elements

- **The bike shop and its wheel bench** (working name chosen at the spec stage), labelled "a fictional bike shop".
- **The two wheels** (a 29er and a 27.5 with 2.3 in tires and 32 spokes), labelled "fictional wheels". They're not any real product.
- **The sidewall graphic,** the fictional loop and the ledge, labelled fictional.
- **The real figures are only the ones in §5:** 622, 584 and Garmin's 2,326. Each is shown with its source and the words "one maker's chart" where that applies.

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Bicycle Repairers (O*NET 49-3091.00): Bicycle Mechanic, Bicycle Service Technician, Bike Mechanic | repair and service bicycles | tire and rim sizes, wheel measurements, wheel building | F5 |
| Mechanical Engineers (O*NET 17-2141.00) | plan and design tools, machines and other mechanically functioning equipment | circles, arcs and tangents in wheel and component design | F6 |

Wheel builders have no official listing of their own, so they're named only as part of the bicycle-repairer occupation.

## 9. Events and industry examples

These are named as context, never as affiliation:
- **The ISO/ETRTO tire and rim size system**, as Michelin (F1) and Park Tool (F2) describe it.
- **Bike speed sensors and computers** that use a wheel circumference, with Garmin's published chart as the example (F3). The lab shows no device brand as its own: the shop's sensor is fictional.
- **The 29-inch versus 27.5-inch debate** in the trade press (F4).
- No race or event is needed.

## 10. Required disclaimers

The exact wording the lesson must show:
1. "The bike shop, its wheels, the loop and the ledge are fictional. The rim sizes (622 mm and 584 mm) and the speed-sensor chart value come from published tire and device guides, named on the Sources card."
2. "Real tires vary in size by model, rim and pressure, so a chart value is approximate. A rollout measures your own wheel."
3. "This lab is about circles, not riding: it gives no advice on wheel size, tire choice or pressure, or on how to ride over obstacles."
4. "The ledge is a geometry case, a perfect square step, not a trail feature."
5. "Real organizations and products are named as context only; none is affiliated with Mathlete."

## 11. Open questions for the owner

1. **The concept:** approve the recommended one (the wheel bench), or choose candidate 2 (chain and sprockets). Candidate 2 still needs the ½-inch chain pitch confirmed on a source page before it can be finished.
2. **The unit:** this brief continues in order after Unit 6. **Geometry Unit 2 (Reasoning and Proof)** is the other MTB gap in the course. Should it get a brief next, or is it deliberately left for later?
3. **The setting:** a bike shop's wheel bench (the student as a bicycle technician, F5), or a fictional wheel maker's design studio (closer to F6)? The shop is recommended: it stays further from the studio settings of Drawing Board and Halfturn.
4. **Units:** millimetres, to match the ISO sizes and the chart, with inches only where the labels use them ("29 × 2.3")?
5. **Not verified:**
   - **Spoke counts (32, 28 holes and so on):** not found on any page that opened. DT Swiss's rim page showed no counts in the readable part; Park Tool's lacing page was 404 and its truing page has no counts. The lab's 32 is an assumption (A4).
   - **Wahoo's circumference chart** (29 × 2.4 = 2,333 mm in search summaries): HTTP 403, not used.
   - **REI's "attack angle" definition:** HTTP 403, not used. BikeRadar's "angle of curve" (F4) is used instead.
   - **Schwalbe's size page** (622 and 584): HTTP 404, not used. Michelin (F1) and Park Tool (F2) cover the same facts.
   - **A 27.5 row in a circumference chart:** none on a page that opened, so the 27.5's value is computed (A3).
   - **Candidate 2's chain pitch (½ in, 12.7 mm):** not stated on any page that opened (Sheldon Brown's chain page, KMC's FAQ, Park Tool's chain-length page).
   - **Forest Service turn radii (candidate 3):** seen in search results only, not opened, because candidate 3 wasn't taken to pass 2.
