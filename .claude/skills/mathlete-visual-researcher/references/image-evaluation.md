# Image evaluation

How candidates are looked at, scored, rejected and assembled into a pack. **Look at every photo before scoring it:** open its preview (`search_images.mjs --thumbs`). A title or tag isn't the photo.

## Scores (1–10 each)

**Mountain-bike packs (standard 2, the default) use the industry scheme** in `industry-authenticity.md`:
- educational relevance 20%
- MTB industry authenticity 25%
- photographic quality 15%
- discipline relevance 15%
- composition 10%
- cultural credibility 10%
- visual distinctiveness 5%

Each also records its discipline and credibility notes.

The general scheme below scores packs for other sports, and mountain-bike packs built under standard 1. Which scheme applies is read from the score keys.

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
- for mountain-bike packs, everything on the rejection list in `industry-authenticity.md`: generic stock, road or casual cycling, AI-looking photos, the wrong discipline, photos chosen only because they contain a bike

**Be willing to drop a relevant photo** when a stronger, more authentic one exists. **Five excellent photos beat six mediocre ones:** never fill a role with a weak photo to reach the count.

## The pack (default: 6 photos; the request can change the number)

These roles are suggestions. The lesson decides the mix, so don't force a weak photo into a role.

1. **Hero action from the MTB world:** the most compelling, authentic photo of the subject in use.
2. **Technical detail:** a close-up of the engineering, structural, geometric or scientific subject.
3. **Overhead:** an aerial or top-down view, for spatial relationships.
4. **Construction or technical application:** the subject being built, measured, adjusted or used.
5. **Industry environment or human interaction:** a race paddock, a dig crew, a workshop, a mechanic or builder with the subject.
6. **Finished riding experience:** the completed feature being ridden.

Not every pack needs all six. Balance hero action, environment, technical detail, behind-the-scenes culture, overhead views and people at work.

Checks for the whole pack:
- at least four different viewpoints
- at least one photo with nobody in it (a place, a feature or a part), however many riders the lesson calls for
- at most one airborne rider, unless the lesson is about jumps (`"jumps": true` in `pack.json`). Then show different moments and angles: takeoff, side profile, landing, the feature itself
- never six riders in nearly the same position
- for mountain-bike packs, more than one discipline, unless the lesson is about one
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
- a premium, authentic feel: for mountain-bike packs, a photo a rider would recognise as the real thing (see `visual-preferences.md` for the owner's stated taste)

## Previews and full files

A search preview is only for looking: it never goes in a pack. `download_images.mjs` fetches the full file (or Wikimedia's 3840 px copy of a larger original), and `validate_images.mjs` reads the real dimensions from the file's own bytes. If a provider only offers a 1024 px version (common for Flickr through Openverse), the manifest says so. It is never passed off as full resolution.
