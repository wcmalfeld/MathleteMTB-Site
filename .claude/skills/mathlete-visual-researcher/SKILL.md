---
name: mathlete-visual-researcher
description: Find, judge and package real mountain-bike (or other Mathlete sport) photographs for a Mathlete course, unit, lesson or learning lab, to an industry standard - photography an experienced freerider, racer, mechanic or trail builder would recognise as the real thing. Reads what the lab actually teaches, translates its concepts into subjects from inside the MTB industry (freeride, slopestyle, dirt jump, downhill, enduro, XC, trail building, bike technology), digs through event and discipline categories and photographers' openly licensed work as well as keyword search, studies editorial MTB media as reference only, scores every candidate for educational relevance and industry authenticity, downloads full-size files only when their licence allows commercial use, validates them, and builds a photo pack (numbered photos, sources.csv, README with an industry-credibility report, contact sheet, ZIP) with a hero/cover recommendation. Keeps a photographer directory, a reference library apart from approved production assets, and a log of the owner's visual preferences. Use when asked for photos, imagery, a photo pack, a cover or hero image, or a visual library for a Mathlete lab, unit or course. Does not place photos on the site or change any lab.
argument-hint: "<lab, unit or course> [number of photos] (e.g. \"photo pack for Wayfinder\", \"cover photo for Center Line\", \"geometry course\")"
---

# Mathlete visual researcher

**Job:** for one lab (or every lab in a unit or course), find the real photographs that best show its math in the mountain-bike world. Deliver them as a pack the owner can look through, with every source and licence recorded.

**The standard (mountain-bike packs):** someone deep in the sport should recognise the photos as coming from inside it, and appreciate them before reading the lesson.
- Look for real disciplines, events, crews, builds, workshops and photographers, not generic riding or stock (`references/industry-authenticity.md`).
- This applies to every mountain-bike pack (`"standard": 2`).
- It never overrides the lesson: the best photo is both authentic and about the lesson's idea.

**Boundaries:**
- Packs only. Never place a photo on the site, edit a lab, or commit. Placing photos is a separate request after the owner chooses.
- Never download a photo whose licence isn't cleared for commercial use: editorial and social-media photos are reference links, never assets. Never strip a watermark or get around a paywall or download limit.
- Never invent a search result, photographer, event, venue, athlete, licence, dimension or download. Report what failed.
- Packs live in the git-ignored `photo-packs/`. The repository and site are public, and downloaded originals still carry their metadata.

## Read first

- `references/industry-authenticity.md`: the standard, the industry scoring scheme, what's rejected, what each photo records.
- `references/mtb-discipline-taxonomy.md`: the disciplines and how they differ, riders' vocabulary, how to phrase each kind of search.
- `references/industry-source-directory.md`: where real MTB photography comes from: production sources (with verified Commons categories) and reference-only sources (media, events, brands, photographers, riders).
- `references/photographer-discovery.md` and `references/photographer-directory/`: following a strong photo to its photographer, and the photographers found so far.
- `references/visual-preferences.md`: the owner's choices and stated taste. **Read before ranking; add to it after every owner decision.**
- `references/subject-mapping.md`: from the lab's teaching to subjects inside the industry, and where each lab's content lives.
- `references/image-evaluation.md`: rejection rules, pack roles, variety checks, the hero, the general scoring scheme.
- `references/licensing-guidelines.md`: licence categories, the two collections, people, brands, privacy.
- `references/visual-standards.md`: the Mathlete look, what to avoid, the site's photo shapes.
- `CLAUDE.md` working rules: brands, fictional versus real, privacy.

## Inputs

- **Required:** a lab (name, id or `mathletemtb.com/learning-lab/<id>/` link), a unit, or a course.
- **Optional:**
  - the number of photos (default 6; five excellent beat six mediocre)
  - "cover only" (hero recommendations, with a short pack or none)
  - the sport (default MTB)
  - notes on emphasis
- **Picking the mode:**
  - one lab → one pack
  - "cover photo for X" → the hero workflow, plus the pack only if asked
  - a unit or course → one pack per lab in it (see "Course mode")
- **Only ask a question** when the lab can't be identified, or when a choice really matters and can't be inferred.

## Workflow

The scripts are in `.claude/skills/mathlete-visual-researcher/scripts/`, and they run with the repo's Node: `~/.nvm/versions/node/v20.20.2/bin/node`. Below, `$S` stands for that scripts folder, and `$P` for the pack folder `photo-packs/<course>/<lab-id>`.

1. **Understand the lab.** Read its files (`subject-mapping.md`, "Where a lab's teaching is written down"). Write down:
   - the academic concepts
   - the mountain-bike application it uses, noting which parts are fictional
   - **where the MTB industry does that for real:** the disciplines, events, builds and workshops where the concept is most credibly visible (`subject-mapping.md`, "Translating concepts into the industry")

   Check what the lab really teaches; don't go by its name. Note any photos it already has, and what other packs already hold (`photo-packs/library/production-assets.csv`), so the pack doesn't repeat them.

   **Check the lab's own photo rules** before searching: the spec's Part B visuals (B5 or similar), the research brief's open questions, and the disclaimers. A lab that says "no real brand", "no rider faces" or "real places named as context" limits what the pack can hold.

2. **Plan the research.** Before searching, list 5–10 visual concepts, each tied to a discipline. Judge each against:
   - the learning objective (critical)
   - its industry credibility (critical)
   - the story it tells
   - likely photo quality
   - the variety it adds
   - how useful it is for teaching

   For each concept, plan a search in three layers (`mtb-discipline-taxonomy.md`, "Searching the free sources versus the editorial web"):
   - **keywords:** 2–4 phrases of **1–4 plain words** for Openverse and Commons, which match words, not sentences
   - **depth:** the Commons categories for the discipline, event or place (`industry-source-directory.md`), and the photographers in `photographer-directory/` who shoot it
   - **reference:** specific, industry-literate web searches of MTB media and event coverage, to find the best editorial work and the photographers behind it

   **Write a skeleton `$P/pack.json` now**, with:
   - `"standard": 2` and `"sport": "mtb"`
   - course, lab, labTitle, inspected, summary and concepts

   Fill in images and hero later. It records the plan, and a later session can pick it up.

3. **Search, then go deep.**
   ```
   node $S/search_images.mjs --q "<phrase>" --out $P/research/candidates.json --append --thumbs $P/research/previews
   node $S/search_images.mjs --category "<Commons category>" [--depth 1] --out … --append --thumbs …
   node $S/search_images.mjs --creator "<photographer>" --about "MTB,mountain bike,downhill" --out … --append --thumbs …
   node $S/search_images.mjs --uploader "<Commons account>" --about "MTB,mountain bike" --out … --append --thumbs …
   node $S/search_images.mjs --related <wm:id>        # a strong find's categories and author: where to look next
   ```
   - The search keeps only commercially cleared licences of at least 1000 px. Add `--all-licences` only to note reference-only photos.
   - When a photo stands out, follow it (`photographer-discovery.md`):
     - `--related` gives its event, venue and photographer
     - `--category` searches the rest of the event
     - `--creator` searches the photographer's other open work. Add `--about` words: most photographers shoot more than bikes
     - `--uploader` searches a Commons account, for a photographer who posts under another name (the results and `--related` show "uploaded by")
     - when the script says more files credit a name only in the description, search the name with `--q`
   - **Web search is for the reference library only:** MTB media, event galleries, brands, photographers' portfolios. Record the best finds in `references` with the photographer and page, and never download them. Add photographers worth following to `photographer-directory/`.
   - Space out searches if Wikimedia reports it's busy. The script retries, prints any long wait, and says when a provider failed. A category that doesn't exist is an error, not an empty result. Report failures; don't hide them.
   - Never edit `candidates.json` by hand. To change it, run the search again. Duplicates of the same photo are folded into one candidate (`alsoAt`).

4. **Look and score.**
   - **Look at the previews as numbered sheets:** `node $S/preview_grid.mjs $P --png` writes `research/grid-NN.png` (20 photos each) and `research/grid-legend.txt` (number → candidate id, size, licence, title). Read the sheets with the Read tool, and the legend for the ids. `--only <id,id>` makes a separate shortlist sheet (`pick-NN.png`, `pick-legend.txt`); the full sheets keep their numbers.
   - **Look at every shortlisted photo larger** before choosing it: open its `imageUrl` copy or download, then `sips -Z 1600 <file> --out <scratch>` to see it whole, and `sips -c <h> <w> --cropOffset <y> <x> <file> --out <scratch>` to see a part at 100% (signs, faces, logos, plates, watermarks).
   - Reject anything on the rejection lists (`image-evaluation.md`, `industry-authenticity.md`).
   - **Score on the industry scheme:** education, industry, quality, discipline, composition, culture and distinctiveness, 1–10 each (`industry-authenticity.md`). Record each photo's `discipline`, its `credibility` notes, and any `context` you verified on its own page (event, venue, athlete), with that page as `context.source`. Never guess an event or a rider.
   - Build the pack from the roles, adapted to the lesson, and run the variety checks. The default is **6 photos plus the hero**. Drop a relevant photo when a stronger, more authentic one exists; five excellent photos beat six mediocre ones.
   - **Rank the hero options against the owner's taste** (`visual-preferences.md`): three when three good ones exist, with a clear first choice. Every ranked hero is downloaded (`00-hero-<name>`, `00-hero-alt2-<name>` …), so the owner can compare them.
   - **When no hero reaches 1600 px on its long edge** (or its 16:9 crop is under 1600 px wide): still rank the best, say so in the hero's `composition`, and list in the chat report what a better cover would need (a search phrase or a place to photograph). Don't pass off a small photo as a cover.

5. **Write `$P/pack.json`** (format below).

6. **Download:** `node $S/download_images.mjs $P`.
   - It checks each licence live where the photo lives (the Flickr photo page, or the Wikimedia Commons file record) and records how in `licenceCheck`. A licence that changed since the search makes the photo link-only.
   - It downloads full files only. Wikimedia files wider than 3840 px come at Wikimedia's 3840 px size; a Flickr photo (1024 px to visitors) comes from a full-size copy on Wikimedia Commons when one exists. The `sizeNote` says which.
   - Photos only in the Openverse index (not Flickr or Commons) are downloaded but marked unverified: their licence must be checked by hand before publishing.
   - It removes numbered files from an earlier run that are no longer in the pack, and lists them.
   - For any "failed" or "link-only" result, choose the next candidate and run it again, or move the photo to `references` with the reason. Never substitute a preview.

7. **Validate:** `node $S/validate_images.mjs $P`.
   - It reads each file's real format, completeness, size and metadata, checks for duplicates and gives the 16:9 crop.
   - **Look at every downloaded photo** at full size. Previews can hide watermarks, blur, text, logos and damage.
   - **If some fail on a rate limit,** run it again with `--retry-failed`: good files are kept as they are. It prints each file as it finishes, and any wait the server asks for. Download one pack at a time, since Wikimedia limits several at once.
   - Replace any that still fail.

8. **Build:** `node $S/create_photo_pack.mjs $P`.
   - **It refuses** when:
     - a photo didn't download, failed validation, or wasn't validated after the last download
     - a live licence isn't cleared
     - a mountain-bike pack lacks its industry fields
   - **It writes:**
     - `sources.csv`, `README.md` (with "Why these images are industry-credible" and the pack's industry-authenticity score), `contact-sheet.html` and `photo-packs/<course>/<lab-id>-photo-pack.zip`, listing the ZIP's contents to confirm them
     - updates to the two libraries in `photo-packs/library/`: `production-assets.csv` (approved, downloaded assets) and `industry-references.csv` (inspiration only)

9. **Keep the directories current:** add or update `photographer-directory/` entries for photographers this pack relied on or found.

10. **Report in chat** (see "Output").

11. **After the owner decides** (picks photos, turns some down, chooses a hero), log it in `references/visual-preferences.md`:
    - the date, the pack, the decision and their words
    - whether it's a one-off or a stated pattern

### `pack.json`

```json
{
  "standard": 2, "sport": "mtb",
  "course": "geometry", "courseTitle": "Geometry", "lab": "center-line", "labTitle": "Center Line",
  "inspected": ["docs/CENTER-LINE.md", "lesson-specifications/approved/geometry/geometry-u2-reasoning-and-proof.md", "learning-lab/center-line/center-line.js"],
  "summary": { "teaches": "…", "mtbConnection": "…", "direction": "…", "together": "…" },
  "concepts": [ { "concept": "Slopestyle kickers built on a center line", "discipline": "slopestyle", "objective": "symmetry", "queries": ["slopestyle"], "categories": ["Slopestyle at the Natural Games"], "kept": true, "why": "…" } ],
  "images": [ { "candidate": "wm:…", "name": "frame-in-jig", "role": "Construction or technical application", "discipline": "bike-technology",
                "shows": "…", "purpose": "…", "placement": "Lesson 3",
                "scores": { "education": 9, "industry": 8, "quality": 9, "discipline": 8, "composition": 7, "culture": 7, "distinctiveness": 7 },
                "credibility": { "authentic": "…", "culture": "…", "compelling": "…" },
                "context": { "event": "…", "venue": "…", "athlete": "…", "source": "https://commons.wikimedia.org/wiki/File:…" }, "why": "…" } ],
  "hero": [ { "rank": 1, "candidate": "wm:…", "name": "…", "discipline": "freeride", "shows": "…", "relevance": "…", "composition": "…", "objectives": "…", "use": "hero",
              "credibility": { "authentic": "…", "culture": "…", "compelling": "…" } } ],
  "references": [ { "candidate": { "title": "…", "sourcePage": "https://…", "creator": "…", "licenseRaw": "copyright" }, "discipline": "freeride", "shows": "…", "why": "editorial: the best photo of …; all rights reserved" } ],
  "rejected": [ { "candidate": "wm:…", "reason": "generic trail shot; wrong discipline" } ]
}
```

- `pack.json` lives at the pack's root (`$P/pack.json`), not in `research/`.
- `"standard": 2` holds a mountain-bike pack to the industry standard. Packs built before it carry `"standard": 1` and build as they were. Other sports use the general scheme (`image-evaluation.md`).
- `discipline` is one of `lib.DISCIPLINES`: freeride, slopestyle, dirt-jump, pump-track, downhill, enduro, cross-country, trail, bike-park, trail-building, bike-technology, adventure.
- `context` holds only details read on a real page, named in `context.source`. Leave it out rather than guess.
- `candidate` is an id from `research/candidates.json`, or a unique start of one (`ov:4e13a057`). A reference may instead give its fields directly, when it came from web search.
- A reference that is a candidate can correct it with `"override": { … }`: for example `{ "licenseRaw": "copyright" }` when its page now says All rights reserved.
- `creditTitle` (images and hero) gives the photo's title for its credit line when the source's title is a file name or a long caption; untitled photos are credited "Untitled photo".
- `brands` on each image: the logos a viewer can read, or `[]`. The README lists them, because a photo licence doesn't clear trademarks.
- `override` on an image or hero, only when two official pages disagree on the credit or licence: `{ "creator": "…", "licenseRaw": "by 2.0", "source": "https://…", "why": "…" }`. It can only make the licence stricter.
- The build warns when a photo is already in another pack. Keep it only on purpose, and say so.
- Optional on each image, for the variety check: `people` (how many), `airborne` (true when a rider is in the air), `viewpoint` ("overhead", "close-up", "wide" …). Set `"jumps": true` on the pack when its lesson is about jumps, so up to three airborne photos are allowed (from different angles). The build warns on too many airborne photos, more than three with people, too few viewpoints, or every photo in one discipline.
- Image files are numbered in the order of `images`. Hero options that aren't in `images` are downloaded as `00-hero-<name>` (first choice) and `00-hero-alt<rank>-<name>`.

## Course mode

For a unit or a course:
1. List its labs (`curriculum/lesson-library/index.md`, `content/classes/activities.mjs` for the sport).
2. Plan every lab's direction **before** searching, so each lab gets its own visual identity and its own mix of disciplines.
3. Build the packs one lab at a time. A photo used in one pack isn't reused in another unless the reuse is deliberate and stated (`photo-packs/library/production-assets.csv` lists what's packed).
4. Recommend a hero for each unit.
5. Package everything: `node $S/create_photo_pack.mjs --course photo-packs/<course>`.

Openverse allows 1,000 searches a day without a key, so a whole course may take more than one session. Say where you stopped.

## Output

- **Files:**
  - `photo-packs/<course>/<lab-id>/`, containing:
    - `pack.json` and the numbered photos
    - `sources.csv`, `README.md`, `contact-sheet.html`
    - `research/` (candidates, previews, grid sheets, downloads, validation)
  - `photo-packs/<course>/<lab-id>-photo-pack.zip`
  - the updated libraries in `photo-packs/library/`
  - any new or updated `photographer-directory/` entries
- **In chat, for the owner:**
  1. what the lab teaches and the visual direction (2–3 sentences)
  2. the hero first choice and the alternatives, with why
  3. a table of the photos: role, discipline, what it shows, licence, score
  4. the pack's industry-authenticity score, and the verified context (events, venues, photographers)
  5. the reference library's best finds (editorial, not usable), and anything that failed to download or whose licence couldn't be confirmed
  6. the pack folder and ZIP paths, and an offer to open the contact sheet (`open <path>`)
  7. the next step: the owner picks the photos to place, then asks for them to be added to the lab

Nothing goes on the site until the owner asks.
