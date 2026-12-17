# Industry authenticity

**The standard:** someone deep in mountain biking (a freerider, a World Cup mechanic, a dig crew, a park regular) should recognise a Mathlete photo as the real thing, and appreciate it before reading the lesson. Mathlete should look like it belongs in the mountain-bike world, not like an education site with bike pictures.

This is the default for every mountain-bike pack (`"standard": 2` in `pack.json`; packs built before it carry `"standard": 1`). It never overrides the lesson: the best photo is both authentic and about the lesson's idea. When a less authentic photo shows the math and a more authentic one doesn't, the lesson wins.

## Generic versus credible

| Generic (reject or score low) | Credible (what to look for) |
|---|---|
| A random rider on a forest trail | A technically impressive line at a known event or spot |
| A smiling cyclist posing with a bike | A rider styling a big tabletop, or a crew sessioning a jump they built |
| An unremarkable action shot | A World Cup racer carrying speed through a rock garden |
| A generic dirt jump | An overhead view of a professionally built slopestyle course |
| A product shot on white | Suspension being set up in a race paddock |
| Outdoor advertising with a bike in it | An iconic freeride feature, from an angle that shows its scale |

What separates them: **authenticity, specificity, technical quality and culture.**

## Scoring (the industry scheme, 1–10 each)

`create_photo_pack.mjs` computes the weighted score from these keys. Never type a total.

| Key | Dimension | Weight | 9–10 | 5–6 | 1–2 |
|---|---|---|---|---|---|
| `education` | Educational relevance | 20% | The lesson's concept is visible (the frame's center line, the truss triangles, the jump's arc) | Related setting, concept not visible | Mountain biking, nothing of the lesson |
| `industry` | MTB industry authenticity | 25% | Clearly from inside the sport: a real event, venue, crew, race or build; credible riding and construction | Real mountain biking, but anywhere and anyone | Staged, stock, another sport, or only "contains a bike" |
| `quality` | Photographic quality | 15% | Sharp, well exposed, long edge 2000 px or more, purposeful light | Fine at card size, about 1000–1500 px | Soft, noisy, blown out, under 1000 px |
| `discipline` | Discipline relevance | 15% | Shows its discipline's defining features (`mtb-discipline-taxonomy.md`), and it's the right discipline for the lesson | Discipline unclear, or nearby | Wrong discipline (a trail photo sold as freeride) |
| `composition` | Composition and storytelling | 10% | One clear subject, strong lines, tells you what's happening | Busy but readable | Cluttered, cut off, accidental |
| `culture` | Cultural credibility | 10% | An experienced rider would stop and look: style, progression, the technical side, the culture | Pleasant, nothing a rider would remark on | Would make a rider cringe (bad form, wrong gear, cliché) |
| `distinctiveness` | Visual distinctiveness | 5% | A view the pack doesn't have | Similar to another pick | Near-duplicate |

**Industry authenticity, asked plainly:** Is the place a real MTB environment? Is the riding a real discipline, done credibly? Is the build real? Does it look like work by an established MTB photographer? Is it tied to a known event, venue, crew or athlete?

**Cultural credibility, asked plainly:** Does it have an MTB eye? Does it catch something interesting about the discipline? Would an experienced rider appreciate it? Is it more than someone riding a bike?

**Logos are not authenticity.** A big brand's banner doesn't make a photo credible, and a strong photo by an independent photographer can beat a manufacturer's.

## Reject or score down hard

- generic stock: handshakes, posed smiles, a bike on white, outdoor advertising
- road cycling, commuting, bike share, casual recreation unrelated to the lesson
- photos that look AI-generated
- the wrong discipline for the lesson, or equipment shown wrong (a cross-country bike on a downhill course, no helmet on a jump line)
- repetitive, unremarkable action shots, and six riders in the same pose
- a photo chosen only because it contains a mountain bike
- everything on the existing rejection list in `image-evaluation.md` (watermarks, low resolution, unclear licence…)

## What each photo records (`pack.json`)

For every image, and every hero option:

- `discipline`: one id from the taxonomy
- `credibility`:
  - `authentic`: what makes it real (the event, the build, the riding)
  - `culture`: its connection to MTB culture
  - `compelling`: what makes it visually strong
- `context` (optional), with `source`, the page where each detail was read:
  - `event`, `venue`, `athlete`, `session`, `park` and `location`
  - **Only verified facts:** read from the photo's own page (Commons description, Flickr caption, the event's results). Never invent an event, venue or athlete, and never guess a rider from their kit.

The README then gets a **"Why these images are industry-credible"** section, one entry per photo:
- the discipline, subject and verified context
- the photographer
- what makes it authentic, its link to the culture, and why it's compelling
- the educational connection
- the authenticity score
- whether its commercial licence is verified or unverified

It ends with an overall score: the pack's mean industry-authenticity score.
