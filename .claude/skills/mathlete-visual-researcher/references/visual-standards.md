# Visual standards

What a Mathlete photo looks like. A student should look at a lesson's photos and see that the math they're studying is used in the real mountain-bike world. The photos should feel like stepping into that world, not decoration added afterwards.

## The Mathlete look: core, adventurous, technical, raw, premium, authentic

Photos should look like they belong in an established mountain-bike publication, not like educational stock. Someone deep in the sport should recognise them as the real thing (`industry-authenticity.md`).

Prioritize:
- **Terrain and light:** dramatic terrain, interesting light and strong shadows, dust and dirt, atmosphere.
- **Riding:** distinctive style, impressive technical features, and a sense of movement and progression.
- **Camera:** unusual angles, tight detail shots and wide environmental compositions.
- **People:** real people doing impressive things.

## Photography direction

- **Real mountain-bike culture:** real trails, builders, mechanics, riders, events and places. No staged stock-photo scenes.
- **Specific, not generic:** a named discipline (`mtb-discipline-taxonomy.md`), and a real event, venue or crew where one can be verified.
- **Premium outdoor editorial look:** natural light, strong composition and one clear subject.
- **The subject being studied, shown plainly:** the bridge's trusses, the sign's shape, the linkage's pivots, the berm's angle. A photo that shows the math beats one that only shows riding.
- **Variety across a pack:** wide and close, high and low, people and objects, building and riding.
- **Technical detail when it teaches something:** close-ups of mechanisms, structures and measurements.
- **An exploring, adventurous feel:** the student is investigating something real.

## Avoid

- generic stock photography (handshakes, smiling teams, white-background bikes, outdoor advertising with a bike in it)
- a photo chosen only because it has a mountain bike in it
- cartoons, illustrations, diagrams and infographics, unless the request asks for them
- heavy text, logos or graphic overlays; watermarks of any kind
- photos that look AI-generated
- **near-identical riders in the air:** a pack has at most one jump photo, unless the lesson is about jumps. Then vary the moment and the angle. A course reuses a photo only on purpose
- low-quality screenshots, phone-photo blur, heavy HDR or filters
- road cycling, commuting or bike-share photos, unless the lab is about that
- riders without helmets, or reckless riding shown as normal
- identifiable children as the main subject
- a real brand's logo as the photo's focus (see the brand rule in `licensing-guidelines.md`)
- gore, crashes, injuries; guns or bullet damage as a subject. Mention any minor damage you can't crop out.

## Mathlete specifics

- **The site is dark** (near-black panels, a green `#47DD2C` accent). Bright, well-exposed photos with clear subjects read best on it. Very dark photos sink into it.
- **Where photos go, and their shapes:**

  | Place | Shape | Notes |
  |---|---|---|
  | Lab opening (`photoFigure({ hero: true })`) | 1280 × 852 crop (about 3:2) | Lab openings use this; the unit cards on course pages use 16:9 |
  | Unit cards on course pages (`cls-ucard-media`) | 16:9 | This is the "hero / cover" crop the researcher checks |
  | Lesson cards (a photo beside an activity) | Shown whole, up to about 560 px wide | Portrait photos are fine, shown narrower |
  | Course covers (`content/classes/curriculum.mjs` `cover`) | Shown whole | |

- **A hero needs a strong subject placed off-centre, with calm space** (sky, trail, forest) where a title could sit, and it must still read when cropped to 16:9.
- **Labs are usually fictional scenarios** (the Basin Loop, Ridgeline Components). Photos are of real things elsewhere, so each caption names the real place and never presents it as the lab's fictional one.

## Sports other than MTB

For Mathlete Ski, or another sport, the same standards apply to that sport's world: lift lines, grooming, ski tuning, avalanche-safety equipment as context only. The sport's limits in `curriculum/<sport>-research/README.md` still apply. For example, no photo should suggest terrain or snow-safety decisions.
