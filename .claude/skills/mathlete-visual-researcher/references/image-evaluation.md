# Image evaluation

How candidates are looked at, scored, rejected and assembled into a pack. **Look at every photo before scoring it:** open its preview (`search_images.mjs --thumbs`). A title or tag isn't the photo.

## Scores (1–10 each)

| Dimension | Weight | 9–10 | 5–6 | 1–2 |
|---|---|---|---|---|
| **Educational relevance** | 30% | The lesson's own concept is visible in the photo (the truss triangles, the octagon, the linkage pivots) | Related setting, concept not visible | Mountain biking, nothing of the lesson |
| **MTB authenticity** | 20% | A real MTB trail, build, bike or rider in context | Outdoor or trail setting where MTB is plausible | Road cycling, a studio shot, another sport |
| **Composition** | 15% | One clear subject, strong lines, room around it | Busy but readable | Cluttered, cut off, tilted by accident |
| **Image quality** | 15% | Sharp, well exposed, long edge 2000 px or more | Fine at card size, long edge about 1000–1500 px | Soft, noisy, blown out, under 1000 px |
| **Visual distinctiveness** | 10% | Adds a view the pack doesn't have yet | Similar angle or subject to another pick | Near-duplicate of another pick |
| **Platform suitability** | 10% | Reads on the dark site; no text or logos; works at its slot's crop | Needs a careful crop | Text-heavy, logo-led, or needs a crop it can't take |

`create_photo_pack.mjs` computes the weighted score, so never type a total in. Score honestly: a 6 is a usable photo.

## Reject outright (record the reason in `pack.json` `rejected`)

- long edge under 1000 px (the search drops these by default), or any sign that the file is only a thumbnail
- watermarks; heavy text, graphics or logos
- duplicates or near-duplicates (the same scene from a few seconds apart), or the same photo from two sources
- a subject that isn't the lesson's
- illustrations, maps-as-graphics or diagrams when photographs were asked for (a photo *of* a real map board is a photograph)
- unclear attribution (no creator and no source page), or a page you can't open
- a licence that isn't cleared for commercial use, which can go in `references` (link only) if it's outstanding
- anything in the "Avoid" list in `visual-standards.md`

## The pack (default: 6 photos; the request can change the number)

These roles are suggestions. The lesson decides the mix, so don't force a weak photo into a role.

1. **Context:** the real-world setting or problem.
2. **Technical detail:** a close-up of the mechanical, geometric or scientific subject.
3. **Overhead:** an aerial or top-down view, for spatial understanding.
4. **Construction or application:** the subject being built, measured, adjusted or used.
5. **Human interaction:** a rider, builder or mechanic working with the subject.
6. **Finished experience:** the completed feature being ridden.

Checks for the whole pack:
- at least four different viewpoints
- people in no more than three photos
- at most one airborne rider
- not every photo from the same place, unless the lab is about that place

## The hero (cover)

Choose it on its own merits, separately from the supporting photos. It may or may not also be one of them. Give three ranked options when three good ones exist, and make one a clear first choice. For each, say:
- why it's relevant
- what makes the composition work
- how it connects to the learning objectives
- whether it works better as the hero or as a supporting photo

What a hero needs:
- a strong, immediate subject
- a 16:9 crop at least 1600 px wide (`validate_images.mjs` reports it)
- calm space for a title
- nothing cluttered
- a premium, authentic feel

## Previews and full files

A search preview is only for looking: it never goes in a pack. `download_images.mjs` fetches the full file (or Wikimedia's 2560 px rendition of a larger original), and `validate_images.mjs` reads the real dimensions from the file's own bytes. If a provider only offers a 1024 px version (common for Flickr through Openverse), the manifest says so. It is never passed off as full resolution.
