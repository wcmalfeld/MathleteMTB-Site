---
slug: geometry-u6-similarity-and-scale
sport: mtb
stage: research
status: approved
approved_by: owner
approved_on: 2026-12-06
approval_note: "Approved in chat: “I approve the map concept, go with your recommendations” (map the ridge to scale; open questions taken as recommended: fictional names proposed at the spec stage, a pocket ride map rather than a trailhead kiosk panel, US customary units at 1:24,000)"
---

# Research brief: Mathlete MTB, Geometry Unit 6, Similarity and Scale

> Rules: `curriculum/workflow.md` (gates) and `curriculum/source-guidelines.md` (sources, facts vs assumptions), plus `curriculum/mtb-research/README.md` (areas, source examples and limits). Every section is filled. "None found" is written where nothing was found.
>
> **Checked:** every fact in §5 was opened on its page on 2026-12-06 and the quoted words were found there.
> - **Not opened:** the BLS Occupational Outlook page for cartographers (HTTP 403 to automated requests), the PSU course page's exaggeration wording, and Schwalbe's size page (404). None of these is used as a fact (§11).

## 1. Scope

- **Course and unit:** Geometry, Unit 6: Similarity and Scale (`curriculum/course-map/geometry.md`)
- **Topics and their skills to exercise:**

| Topic (id) | Skills |
|---|---|
| Scale Factors (`geo.scale-factors`) | `find-scale-factor`: find and use a scale factor · `perimeter-area-ratios`: use ratios of perimeters and areas · `volume-ratios`: use ratios of volumes |
| Proportional Reasoning (`geo.proportional-reasoning`) | `set-up-proportions`: set up proportions · `side-splitter`: use the triangle proportionality theorem · `proportion-applications`: solve real-world proportion problems |
| Similar Figures (`geo.similar-figures`) | `test-similarity`: decide whether figures are similar · `missing-measures`: find missing sides and angles · `similarity-transformations`: describe similarity transformations |
| Scale Drawings (`geo.scale-drawings`) | `read-scale`: use a scale to find real lengths · `make-scale-drawing`: make a scale drawing · `map-distances`: find distances on maps |

- **Already covered in MTB by:** nothing yet. **Mathlete Ski:** nothing yet either (context only).
- **Existing topic hook:** Scale Drawings already has the MTB hook "A trail map at 1:24,000: measure on the map, work out the real distance." The recommended concept builds on it.

## 2. Scenarios to avoid

The concepts in `used-concepts.md` close to this unit, and how this brief stays clear of them:

- **Wayfinder (Geometry U4): trail signs and the loop on the trailhead map.** It's the closest. Wayfinder uses a map as a set of polygons (sign shapes, the loop's angles and perimeter on a grid). This brief uses a map for **scale**: a real USGS map scale, real-world distances, enlargement and a 3D model. There are no sign shapes and no polygon classification. The kiosk setting is left as an open question (§11), so the artifact can move away from the trailhead if the owner prefers.
- **Drawing Board (Geometry U1): frame geometry.** Candidate 2 (kids' bikes as scaled-down bikes) reuses frame geometry charts, and its score reflects that.
- **Panel Point (Geometry U3): trail bridge truss and its scale model.** Panel Point already has a scale-model step. This brief's model is of terrain, not a structure, and its point is volume ratios and when a model stops being similar (vertical exaggeration).
- **Map the Line (Algebra 1): trail profiles, slope and grade.** Not used: this brief measures horizontal map distances. Slope appears only as a stated simplification (A3).
- **Jumps; bike parks, trail crews and building features (heavily used).** Not used: the trail network is mapped, not built. Candidate 4 (drainage drawings) was set aside partly for this reason.

## 3. Candidate applications (at least five)

**Variety rule:** seven candidates from six areas. Candidate 1 (maps and **scale**) and candidates 2 and 4 come from the "Not yet used" list:
- candidate 1: "navigation, maps and bearings". Map scale is unused; Wayfinder used a loop map for polygons only.
- candidate 2: "bike fit".
- candidate 4: "trail drainage and water bars".

**Pass 1 (quick check, every candidate):**

| # | Application (what the student does) | Area | Skills it exercises | Grounding found in pass 1 (tier, or "none found") | Repetition risk (what it's close to) |
|---|---|---|---|---|---|
| 1 | **Map the trail network to scale.** Read trail lengths off a 1:24,000 topo map, enlarge the map for a printed trail map, and plan a small raised-relief model of the ridge. | navigation and the outdoors | all 12: scale, map distances, scale drawing, scale factor, perimeter/area ratios (the enlarged map), volume ratios (the model), proportions, side-splitter (a connector trail across a trail triangle), similarity tests, transformations (the enlargement as a dilation), missing measures | Tier A: USGS map scale, the series and the accuracy standard; USGS trails on US Topo. Tier B: a relief-map maker on vertical exaggeration. | Wayfinder (map as polygons); "navigation, maps" partly used |
| 2 | **Scaled-down bikes.** Is a 24-inch kids' bike a scaled-down 29er? Compare wheel sizes (scale factors, circumference and disc-area ratios) and geometry charts (similarity tests, missing measures), plus a scale drawing of the kids' frame. | bike design and fit | scale factor, perimeter/area ratios, similarity tests, missing measures, scale drawing. Weak on maps, side-splitter and volume. | Tier B: Michelin's size guide (ETRTO 622 shared by 29-inch and 700c); Giant's published geometry for the Talon 24 and Talon 29. Tier A: ISO 5775 exists but isn't freely readable. | Drawing Board (frame geometry); "bike fit" unused |
| 3 | **Shipping a bike.** Box dimensions, dimensional weight, and scaled boxes for kids' bikes. | the industry and careers | volume ratios, scale factor, proportions. Weak on similarity and maps. | Tier B only: carriers' pages (FedEx "how to ship a bike"); the divisor 139 found on resellers' pages (Tier C), not yet on a carrier's own page | none |
| 4 | **Drainage features from standard drawings.** Read the Forest Service notebook's drawings at scale, with similar slope triangles in a grade dip. | trail building and maintenance | read scale, scale drawing, side-splitter, proportions. Weak on area, volume and maps. | Tier A: USDA Forest Service *Trail Construction and Maintenance Notebook* (grade reversals and rolling grade dips) | trail crews heavily used; reads as construction guidance (an MTB limit) |
| 5 | **A frame designer's scale prototype.** A 1:10 printed model of a frame: lengths, surface area of the finish, material volume and mass. | the industry and careers | scale factor, area and volume ratios, scale drawing | Tier B: one brand describes 3D-printed prototypes (Argon 18). No numbers found. | Drawing Board (frame geometry) |
| 6 | **A race venue map.** Course length from the event map, a scaled course for the program. | racing and events | read scale, map distances, proportions | none at Tier A: the UCI lap-length rule wasn't found in its official text; secondary sources disagree (4–10 km) | race timing heavily used |
| 7 | **Measuring from a photo.** Size a rock garden or drop from a photo, using a 29-inch wheel as the scale bar (similar triangles through the lens). | riding technique and coaching data | proportions, similar figures, missing measures | none MTB-specific (general optics only) | jumps and drops heavily used; filming used once |

**Scores** (1–5 each; the guide is in the template):

| # | Math is necessary | Real grounding | Low repetition | Engaging for students | Feasible as an interactive | Total /25 |
|---|---|---|---|---|---|---|
| 1 | 5 | 5 | 3 | 4 | 5 | **22** |
| 2 | 4 | 3 | 4 | 4 | 4 | **19** |
| 3 | 3 | 3 | 5 | 2 | 4 | 17 |
| 4 | 3 | 5 | 3 | 2 | 3 | 16 |
| 5 | 4 | 2 | 3 | 3 | 4 | 16 |
| 6 | 4 | 2 | 2 | 4 | 4 | 16 |
| 7 | 4 | 1 | 3 | 4 | 3 | 15 |

**Why candidate 1 scores 3 on repetition:** maps are "used once" (Wayfinder). The angle here (scale, enlargement, a 3D model) is clearly new, which is the rubric's 3.

**Pass 2 (deep sourcing):** candidates 1 and 2. Candidate 1's facts fill §5.

Candidate 2's pass-2 sources are recorded here so the brief can be finished without starting over if the owner prefers it:
- **Michelin, "Bike Tire Sizes explained: our complete guide"** (michelinman.com, Tier B). It says the ETRTO bead seat diameter "must match exactly between tire and rim", and that "A 700c road tire and a 29-inch mountain bike tire share the same 622mm bead seat diameter".
- **Giant, Talon 24 Disc 2025** (giant-bicycles.com/us/talon-24-disc-2025, Tier B), one size:
  - seat tube angle 72.0°, head tube angle 70.0°
  - chainstay 410 mm, wheelbase 976.9 mm
  - stack 533.8 mm, reach 346.6 mm
  - crank 140 mm, 24 × 1.95" tires
- **Giant, Talon 29 2 2025** (giant-bicycles.com/us/talon-29-2-2025, Tier B), size S:
  - seat tube angle 73.5°, head tube angle 69.0°
  - chainstay 455 mm, wheelbase 1110 mm
  - stack 601 mm, reach 399 mm
  - crank 170 mm
- **What this shows:** the angles differ, so the kids' bike is *not* a similar figure. That would itself be the lesson's honest finding. But it leaves maps, the side-splitter and volume without a natural home.

**Why each lower-scoring candidate was set aside:**
- **2:** strong for scale factors and similarity tests, but it can't reach map distances, the side-splitter or volume without forcing them. It also leans on frame geometry, which Drawing Board already uses.
- **3:** volume-heavy, with little similarity; the divisor isn't confirmed on a carrier's own page; "a worksheet in costume".
- **4:** good Tier A drawings, but it reads as trail-construction guidance (an MTB limit), and trail crews are heavily used.
- **5:** no numbers from a real source; frame geometry again.
- **6:** the key number (lap length) couldn't be confirmed in the UCI's own text; race events are heavily used.
- **7:** no MTB-specific grounding, and it pulls toward sizing drops (jumps, heavily used, and close to riding advice).

## 4. Recommended application

**Map the ridge, to scale.** The student is the volunteer mapper for a fictional trail alliance. Their source is a USGS-style 1:24,000 topographic map of a fictional ridge, where 1 inch on the map is 2,000 feet on the ground (F1). From it they make two things for riders: an enlarged printed trail map and a small raised-relief model of the ridge.

**The lessons, one per topic:**
- **Scale Drawings:** read the scale, measure trail segments on the map and turn them into real distances, then draw the network at a new scale.
- **Proportional Reasoning:**
  - set up the proportions behind every conversion
  - use the triangle proportionality theorem where a connector trail runs parallel to one side of a triangle of trails
  - apply proportions to the map's own accuracy standard: 1/50 inch on the map is 40 feet on the ground (F3)
- **Similar Figures:** prove the enlarged map is similar to the original (a dilation, then a move onto the print panel), find missing lengths and junction angles, and test which trail loops are similar.
- **Scale Factors:**
  - work out how much more paper area the enlargement takes (k²)
  - work out how much resin a true-scale relief model needs at two sizes (k³)
  - then see why a model with *vertical exaggeration* (F6) is no longer a similar figure, so the volume rule stops working

**Why it's the strongest option:**
- Every skill is needed for the actual task.
- The central numbers come from Tier A USGS sources.
- It extends the topic hook the site already uses ("A trail map at 1:24,000").
- Mountain bikers really do plan rides on topo maps that show trails (F4, F5).

## 5. Verified facts

| # | Claim (exact, with units) | Source (title, organization, URL) | Tier | Where in the source | Accessed | Scope / limits |
|---|---|---|---|---|---|---|
| F1 | "USGS 7.5-minute topographic maps covering the contiguous 48 states and Hawaii are published at a scale of 1:24,000, meaning that one inch on the map equals 24,000 inches (2,000 feet) on the ground." Alaska's 7.5-minute maps are at 1:25,000. | "Why are USGS topographic maps called 'quadrangles'?", U.S. Geological Survey FAQ, https://www.usgs.gov/faqs/why-are-usgs-topographic-maps-called-quadrangles | A | the answer text, second paragraph | 2026-12-06 | US topo maps only; other maps use other scales |
| F2 | The 1:24,000 series is "more than 54,000 maps" covering the 48 contiguous States and Hawaii. Coverage is also available at 1:100,000 and 1:250,000. Alaska's primary scale is 1:63,360 ("1 inch represents 1 mile"). "The larger the map scale, the more detail shown." | *Topographic Mapping* (online edition), U.S. Geological Survey, https://pubs.usgs.gov/gip/topomapping/topo.html | A | "Topographic Mapping and the USGS" and the scales paragraphs | 2026-12-06 | the page is marked "Online Edition Only for historical reference": use it for scales and the standard, not current product counts |
| F3 | "At least 90 percent of horizontal points tested on a 7.5 minute, 1:24,000-scale map must be accurate to within one-fiftieth of an inch on the map (40 feet on the ground)." Elevations: within one-half the contour interval (for a 10-foot interval, within 5 feet). | same page as F2 | A | the National Map Accuracy Standards paragraph | 2026-12-06 | the standard as the USGS booklet states it (an example, "for example"); it isn't a claim about any one trail's GPS track |
| F4 | Trails shown on The National Map and US Topo come from authoritative sources and are aggregated into the USGS nationwide trails dataset. "If you want to download a topographic map that includes trails, then US Topo and topoBuilder are your best options." The data is refreshed "every 1-3 years from Federal Land Management Agencies". | "Q&As About USGS Trail Data", U.S. Geological Survey, https://www.usgs.gov/national-digital-trails/qas-about-usgs-trail-data | A | the answers on the process, update frequency and access | 2026-12-06 | coverage varies by area; not every trail is on every map |
| F5 | "Updated USGS digital topographic maps feature more trails to help you explore and navigate the Great Outdoors." The USGS describes itself as "an aggregator of national trails and recreational features". | "USGS Maps Will Help You Explore the Great Outdoors", U.S. Geological Survey, June 9, 2020, https://www.usgs.gov/news/usgs-maps-will-help-you-explore-great-outdoors | A | first paragraph, and "Collecting Trail Data From Partners" | 2026-12-06 | a 2020 news story; context for "riders use topo maps with trails", not numbers |
| F6 | "In a raised relief map, elevation is exaggerated or scaled to make topography easier to see and understand." "Designers decide how much vertical exaggeration to apply." Models may be "CNC-milled or 3D-printed using digital elevation data". | "What Is a Raised Relief Map?", Whiteclouds (a relief-map maker), https://www.whiteclouds.com/what-is/what-is-a-raised-relief-map/ | B | the definition and "how they're made" paragraphs | 2026-12-06 | one maker's description of practice; no exaggeration value is taken from it (the lesson's factor is an assumption, A5) |
| F7 | O*NET 17-1021.00, **Cartographers and Photogrammetrists**: they "collect, analyze, and interpret geographic information" and may work with GIS. Reported job titles include Cartographer, Digital Cartographer, Mapper and Photogrammetrist. | O*NET OnLine, U.S. Department of Labor, https://www.onetonline.org/link/summary/17-1021.00 | A | the summary and "Sample of reported job titles" | 2026-12-06 | an occupation profile, not an MTB job |

## 6. Modeling assumptions

| # | Assumption | What it simplifies | Why it's reasonable | Based on facts |
|---|---|---|---|---|
| A1 | The map, the ridge, the trail network and their names are fictional, drawn as a USGS-style 1:24,000 map. | No real place, so no real trail-condition or route claims | Keeps the scale real while avoiding statements about a real trail | F1, F4 |
| A2 | Trails are measured as straight segments between marked points (a polyline). | Real trails curve, so a ruler on a polyline gives a slightly short length | It's how a ruler measures a map, and the lesson says the real trail is a little longer | F1 |
| A3 | Map distances are horizontal. The distance ridden on a slope is a little longer than the map distance. | Ignores slope length | The map is a flat projection; the lesson states it once in plain words | F1, F2 |
| A4 | The enlarged trail map is an exact dilation of the 1:24,000 map (scale factor 2, so 1:12,000), then moved onto the print panel. | Real map-making also generalizes and re-labels | A pure enlargement is what makes the map a similar figure | F2 |
| A5 | The relief model is first built at true scale: the same 1:24,000 horizontally and vertically, so it's similar to the ridge. Then a second version uses a labelled vertical exaggeration of 2×, a teaching value. | Real models choose their own exaggeration | F6 says makers choose exaggeration; the lesson's 2× is a stated choice, not a recommendation | F6 |
| A6 | The ridge, for volume, is modeled as simple solids (a cone or pyramid on a base). | Real terrain is irregular | Only the *ratio* matters (k³), and that holds for any shape | F1 |
| A7 | One connector trail runs exactly parallel to one side of a triangle of trails (for the side-splitter). | Real connectors are rarely exactly parallel | A designed teaching case, labelled as such | — |

**Proposed classroom numbers** (nice values that keep real proportions):
- **The scale:** 1:24,000, so 1 in = 2,000 ft (F1). Map segments come in quarter inches: 0.75 in = 1,500 ft, 1.5 in = 3,000 ft, 2.25 in = 4,500 ft. A loop of about 5 in on the map is 10,000 ft, about 1.9 miles (5,280 ft per mile).
- **The enlargement:** 1:12,000 (k = 2). Lengths ×2, perimeters ×2, paper area ×4. A 4 in × 5 in map window becomes 8 in × 10 in.
- **The accuracy standard:** 1/50 in → 40 ft (F3), to check against the scale: 24,000 × 0.02 in = 480 in = 40 ft.
- **The side-splitter:** a trail triangle with sides on the map of 3 in and 2 in, and a parallel connector at 1.2 in along one side. The matching piece of the other side is 1.2 × 2 ÷ 3 = 0.8 in, which is 1,600 ft.
- **The relief model:**
  - The model ridge is 6 in long at 1:24,000, which is 12,000 ft of real ridge.
  - A desk copy at 1:48,000 (k = ½ of the first model) needs (½)³ = ⅛ of the resin.
  - With 2× vertical exaggeration, the volume doubles but the model isn't similar.

## 7. Fictional elements

- **The trail alliance** (working name, owner's choice in §11), labelled "a fictional volunteer trail organization".
- **The ridge, its trails and their names**, labelled "a fictional map in the style of a USGS 1:24,000 topographic map".
- **The printed trail map and the relief model**, labelled as the student's designs.
- Every distance comes from the fictional map's measurements. **No real trail's length is stated.**

## 8. Careers

| Career | What they do | Math connection | Source |
|---|---|---|---|
| Cartographers and Photogrammetrists (O*NET 17-1021.00); titles include Cartographer, Digital Cartographer, Mapper | collect, analyze and interpret geographic information; make maps; may work with GIS | scales, scale factors, map distances, accuracy standards | F7 |

The BLS Occupational Outlook page for the same occupation couldn't be opened automatically (§11). Trail-alliance volunteer mapping roles have no official listing, so they're not used as a career.

## 9. Events and industry examples

- **The USGS** and its 7.5-minute 1:24,000 topographic map series (F1, F2), and US Topo maps that include trails (F4, F5), named as context.
- **Raised-relief map makers** (for example Whiteclouds, F6), named as context for how relief models are made, never as affiliation.
- No MTB race or event is needed.

## 10. Required disclaimers

The exact wording the lesson must show:
1. "The ridge, its trails, the trail alliance and every distance in this lab are fictional, drawn in the style of a USGS 1:24,000 topographic map."
2. "Map distances are horizontal and measured along straight segments, so a real trail is a little longer than the map says."
3. "This lab is about scale, not route choice: it gives no riding, navigation-safety or trail advice. Real rides need current maps and local trail information."
4. "The relief model's 2× vertical exaggeration is a design choice made for this lesson, not a standard."
5. "Real organizations (the USGS and others) are named as context only; none is affiliated with Mathlete."

## 11. Open questions for the owner

1. **The concept:** approve the recommended one (map the ridge to scale), or choose candidate 2 (scaled-down bikes), which is sourced and ready to finish.
2. **The fictional names:** the trail alliance and the ridge. A working name could be proposed at the spec stage. Any preference?
3. **The artifact:** the brief proposes **two products**, the enlarged trail map (1:12,000) and the relief model card. To stay further from Wayfinder's trailhead loop map, should the printed map be a pocket ride map rather than a trailhead kiosk panel?
4. **Units:** US customary, to match the USGS 1:24,000 scale (in and ft). Or add a metric 1:25,000 side note (F1)?
5. **Not verified:**
   - **BLS Occupational Outlook, Cartographers and Photogrammetrists:** HTTP 403 to automated requests. The O*NET profile (F7) is used instead.
   - **Penn State GEOG 486, "Physical Models":** opened, but the extract didn't contain the exaggeration wording that search results attributed to it, so it isn't cited.
   - **Typical vertical-exaggeration values** (for example "5× to 10×"): found only in search summaries and one maker's site that returned 403. Not used; the lesson's 2× is an assumption (A5).
   - **The dimensional-weight divisor 139** (candidate 3): only on resellers' pages, so not verified on a carrier's own page.
   - **UCI XCO lap length** (candidate 6): not found in the UCI's own text.
