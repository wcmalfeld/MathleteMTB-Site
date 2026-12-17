# From what a lab teaches to what to photograph

Each photo has to show something the lesson is about, so work out what the student is learning before searching. Every step is recorded in `pack.json`.

1. **Academic concept** (from the lab, never from its name): for example "a regular polygon's interior angles", or "proving a quadrilateral is a parallelogram".
2. **The mountain-bike application the lab uses:** its scenario and model. For example, a trail network's sign set (fictional) whose signs follow real sign-shape rules.
3. **Visual subjects that show that application for real:** real trail signs of those shapes, a trailhead map board, a junction post.
4. **Where the MTB industry does that for real:** the discipline, events, builders and workshops where the subject is shown at its most credible (`mtb-discipline-taxonomy.md`). Translate the concept into the industry, not into generic cycling. A frame's symmetry isn't "a bicycle"; it's frame alignment in a builder's jig, a linkage's pivots, a slopestyle kicker's centre line.
5. **Search plan** for each subject: keyword searches, Commons categories, photographers (below, and `industry-source-directory.md`).

Industry authenticity never overrides the lesson: the photo still has to show the lesson's idea (`industry-authenticity.md`).

A lab often uses a **fictional** place or company. Photograph the real thing it stands for, and caption it as real.

## Where a lab's teaching is written down

Read these, in this order. List each file you read in `pack.json` `inspected`.

| What | Where |
|---|---|
| Lab id, course, unit, sport | `curriculum/lesson-library/index.md`, `content/classes/activities.mjs` |
| The lab's story, lessons and objectives | `docs/<ID>.md` (the experience table) |
| The approved spec: A2 objectives, A4 context, A5 model, A6 lessons | `lesson-specifications/approved/<course>/<slug>.md` |
| The real-world facts behind it | the research brief the spec names in `previous:` (`curriculum/<sport>-research/<slug>.md`) |
| What students actually see | `learning-lab/<id>/<id>.js` (the `HOOKS` and `open` text) and `logic/model.js` |
| The unit's topics and skills | `curriculum/course-map/<course>.md` |
| Photos the lab already has | `assets/photos/…`, and any `photo` or `photoFigure` in the lab's code |

The live site (`https://www.mathletemtb.com/learning-lab/<id>/`) builds its pages with JavaScript, so a page fetch shows almost nothing. The repository is the reliable source. If you can open the page in a browser, look at it, but never claim to have inspected something you couldn't open.

## Translating concepts into the industry: worked examples

These show the kind of translation to make. They're examples, not a fixed list: do the same for every lab, from its own content.

| Lab | Concept | Generic subject (avoid) | Industry subjects (search for) |
|---|---|---|---|
| Center Line (Geometry U2) | symmetry about a center line; congruent halves | "bicycle", "bike frame" | frame alignment in a builder's jig; rear linkage geometry; wheel truing; overhead shots of a bike; slopestyle feature construction; freeride jump layouts |
| Panel Point (Geometry U3) | triangles in trusses | "bridge" | wooden trail-bridge builds; bike-park feature construction; freeride jump scaffolding and timber connections; bridge supports; trail builders |
| Wayfinder (Geometry U4) | polygon shapes, maps | "sign" | real MTB trail networks; bike-park and resort trail maps (Whistler, Queenstown); professional trail signage; riders at junctions; aerials of bike-park trail systems |
| Jump labs (Physics, Algebra) | projectile arcs | "mountain bike jump" | big freeride jumps; slopestyle riders in flight; side-profile jump photos; downhill jumps; dirt-jump trajectories; landings |
| Suspension labs (Algebra 2) | curves, damping | "bike suspension" | suspension tuning in a race paddock; shock dyno testing; rear linkage close-ups; suspension mechanics at work |

## Starting points by subject

These are starting points only. The lab's own content decides.

| Subject | Mountain-bike subjects worth photographing |
|---|---|
| **Geometry** | trail bridges and their trusses; sign and marker shapes; wheels, spokes, rotors and chainrings (circles, symmetry, rotation); frame triangles and angles; berm and switchback angles; trail maps and junctions; drainage dips and culverts (area, volume); scale maps |
| **Algebra 1** | trail and bike-park building (rates, budgets); lift or shuttle operations (systems); jumps and pump tracks (quadratics); race splits (data); bike products over time (exponents) |
| **Algebra 2 / Precalculus** | suspension (curves, damping); e-bike batteries (sequences, decay); jump and pump-track profiles (polynomials); route planning (rational functions); race statistics; wheel rotation (trigonometry) |
| **Physics** | riders mid-jump in side profile (projectiles), but only once per pack; berms and cornering (circular motion); braking and rotors heating (energy, heat); suspension compressing (springs, oscillation); pump tracks (energy); gearing and motors (torque); rain, mud and fluids |
| **Statistics** | race timing and start lists; trail counters at trailheads; crowds at events; result boards; sizing bikes against riders |
| **Biology / environment** | rider effort and posture; trail erosion, drainage, soil and watershed; trail crews restoring land |

## Search phrases that work on the free sources

- **Use plain, literal nouns, 1–4 words:** "trail bridge truss", "trail sign post", "bike trail map". Openverse and Commons match titles and tags, so every extra word narrows the search, and a long or poetic phrase finds nothing. Start short and add a word only when results are too broad.
- **Follow a good find by name:** when a photo shows a named place (a bridge, a bike park, a trail system), search that name. Photographers often upload several shots of one place, and the best is rarely the first found.
- **Search a subject several ways:** a part ("truss", "deck", "abutment"), an action ("building", "construction", "volunteers"), a place type ("bike park", "singletrack"), and a viewpoint ("aerial", "close up").
- **Accounts and sources known to have strong, open MTB photos:**
  - the Bureau of Land Management's Flickr accounts (`mypubliclands`, `BLM Oregon & Washington`, `BLMUtah`, `BLM Nevada`): CC BY 2.0 or public domain
  - US Forest Service regional and national forest accounts (Coconino NF is often CC0)
  - Wikimedia Commons, including geograph.org.uk for UK trails (CC BY-SA 2.0)
  - Jeffrey Beall on Commons (Colorado, CC BY 4.0)
- **When the free sources have nothing good,** say so. Put the best copyrighted photos found by web search in `references` as links, and suggest the owner's own photos or a permission request.
