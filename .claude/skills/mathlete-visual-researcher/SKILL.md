---
name: mathlete-visual-researcher
description: Find, judge and package real mountain-bike (or other Mathlete sport) photographs for a Mathlete course, unit, lesson or learning lab. Reads what the lab actually teaches, turns its objectives into visual subjects, searches openly licensed sources (Openverse, Wikimedia Commons; Unsplash and Pexels with keys), looks at and scores every candidate, downloads full-size files only when their licence allows commercial use, validates them, and builds a photo pack (numbered photos, sources.csv, README, contact sheet, ZIP) with a hero/cover recommendation. Use when asked for photos, imagery, a photo pack, a cover or hero image, or a visual library for a Mathlete lab, unit or course. Does not place photos on the site or change any lab.
argument-hint: "<lab, unit or course> [number of photos] (e.g. \"photo pack for Wayfinder\", \"cover photo for Center Line\", \"geometry course\")"
---

# Mathlete visual researcher

**Job:** for one lab (or every lab in a unit or course), find the real photographs that best show its math in the mountain-bike world. Deliver them as a pack the owner can look through, with every source and licence recorded.

**Boundaries:**
- Packs only. Never place a photo on the site, edit a lab, or commit. Placing photos is a separate request after the owner chooses.
- Never download a photo whose licence isn't cleared for commercial use. Never strip a watermark or get around a paywall or download limit.
- Never invent a search result, photographer, licence, dimension or download. Report what failed.
- Packs live in the git-ignored `photo-packs/`. The repository and site are public, and downloaded originals still carry their metadata.

## Read first

- `references/subject-mapping.md`: how to get from the lab's teaching to visual subjects, where each lab's content lives, and search phrases that work.
- `references/image-evaluation.md`: the scores and weights, rejection rules, pack roles, and the hero.
- `references/licensing-guidelines.md`: the six licence categories, what can be an asset, people, brands and privacy.
- `references/visual-standards.md`: the look, what to avoid, and the site's photo shapes.
- `CLAUDE.md` working rules: brands, fictional versus real, privacy.

## Inputs

- **Required:** a lab (name, id or `mathletemtb.com/learning-lab/<id>/` link), a unit, or a course.
- **Optional:**
  - the number of photos (default 6)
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
   - the visual subjects that would show that application for real

   Check what the lab really teaches; don't go by its name. Note any photos it already has, so the pack doesn't repeat them.

   **Check the lab's own photo rules** before searching: the spec's Part B visuals (B5 or similar), the research brief's open questions, and the disclaimers. A lab that says "no real brand", "no rider faces" or "real places named as context" limits what the pack can hold.

2. **Plan the research.** Before searching, list 5–10 visual concepts. Judge each against:
   - the learning objective (critical)
   - its mountain-bike relevance (critical)
   - the story it tells
   - likely photo quality
   - the variety it adds
   - how useful it is for teaching

   Give each concept 2–4 specific, literal search phrases of **1–4 plain words** ("trail bridge truss", not a sentence: the search engines match words, and long phrases find nothing). When a phrase finds a good place (a named bike park or bridge), search the place's name too: the best photos of it are often under its name.

   **Write a skeleton `$P/pack.json` now** (course, lab, labTitle, inspected, summary, concepts), and fill in images and hero later. It records the plan, and a later session can pick it up.

3. **Search.** For each kept concept, run:
   ```
   node $S/search_images.mjs --q "<phrase>" --out $P/research/candidates.json --append --thumbs $P/research/previews [--providers openverse,commons]
   ```
   - The search keeps only commercially cleared licences of at least 1000 px. Add `--all-licences` only to note reference-only photos.
   - Space out searches if Wikimedia reports it's busy. The script retries and says when a provider failed. Report failures; don't hide them.
   - Use web search only to find outstanding photos that aren't openly licensed, for `references`. Never download them.
   - Never edit `candidates.json` by hand. To change it, run the search again; duplicates of the same photo (a Flickr photo also on Commons) are folded into one candidate (`alsoAt`).

4. **Look and score.**
   - **Look at the previews as numbered sheets:** `node $S/preview_grid.mjs $P --png` writes `research/grid-NN.png` (20 photos each) and `research/grid-legend.txt` (number → candidate id, size, licence, title). Read the sheets with the Read tool, and the legend for the ids. `--only <id,id>` makes a sheet of a shortlist.
   - **Look at every shortlisted photo larger** before choosing it: open its `imageUrl` copy or download, then `sips -Z 1600 <file> --out <scratch>` to see it whole, and `sips -c <h> <w> --cropOffset <y> <x> <file> --out <scratch>` to see a part at 100% (signs, faces, logos, plates, watermarks).
   - Reject anything on the rejection list.
   - Score the strongest candidates 1–10 on the six dimensions (`image-evaluation.md`).
   - Build the pack from the roles, adapted to the lesson, and run the variety checks. The default is **6 photos plus the hero**.
   - Rank three hero options when three good ones exist, with a clear first choice. Every ranked hero is downloaded (`00-hero-<name>`, `00-hero-alt2-<name>` …), so the owner can compare them.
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
   - Replace any that fail.

8. **Build:** `node $S/create_photo_pack.mjs $P`.
   - It refuses a pack whose photos didn't all download, failed validation, weren't validated after the last download, or whose live licence isn't cleared.
   - It writes `sources.csv`, `README.md`, `contact-sheet.html` and `photo-packs/<course>/<lab-id>-photo-pack.zip`, and lists the ZIP's contents to confirm them.

9. **Report in chat** (see "Output").

### `pack.json`

```json
{
  "course": "geometry", "courseTitle": "Geometry", "lab": "wayfinder", "labTitle": "Wayfinder: Sign the Basin Loop",
  "inspected": ["docs/WAYFINDER.md", "lesson-specifications/approved/geometry/geometry-u4-quadrilaterals-and-polygons.md", "learning-lab/wayfinder/wayfinder.js"],
  "summary": { "teaches": "…", "mtbConnection": "…", "direction": "…", "together": "…" },
  "concepts": [ { "concept": "Trail junction signposts", "objective": "classify quadrilaterals", "queries": ["trail sign junction post"], "kept": true, "why": "…" } ],
  "images": [ { "candidate": "ov:…", "name": "trailhead-post", "role": "Technical detail", "shows": "…", "purpose": "…", "placement": "Lesson 1, first card",
                "scores": { "relevance": 9, "authenticity": 8, "composition": 7, "quality": 8, "distinctiveness": 8, "suitability": 8 }, "why": "…" } ],
  "hero": [ { "rank": 1, "candidate": "ov:…", "name": "forest-singletrack", "shows": "…", "relevance": "…", "composition": "…", "objectives": "…", "use": "hero" } ],
  "references": [ { "candidate": { "title": "…", "sourcePage": "https://…", "creator": "…", "licenseRaw": "copyright" }, "shows": "…", "why": "best photo of …, but all rights reserved" } ],
  "rejected": [ { "candidate": "wm:…", "reason": "watermark" } ]
}
```

- `pack.json` lives at the pack's root (`$P/pack.json`), not in `research/`.
- `candidate` is an id from `research/candidates.json`, or a unique start of one (`ov:4e13a057`). A reference may instead give its fields directly, when it came from web search.
- A reference that is a candidate can correct it with `"override": { … }`: for example `{ "licenseRaw": "copyright" }` when its page now says All rights reserved.
- `creditTitle` (images and hero) gives the photo's title for its credit line when the source's title is a file name or a long caption; untitled photos are credited "Untitled photo".
- Optional on each image, for the variety check: `people` (how many), `airborne` (true when a rider is in the air), `viewpoint` ("overhead", "close-up", "wide" …). The build warns on more than one airborne photo, more than three with people, or too few viewpoints.
- Image files are numbered in the order of `images`. Hero options that aren't in `images` are downloaded as `00-hero-<name>` (first choice) and `00-hero-alt<rank>-<name>`.

## Course mode

For a unit or a course:
1. List its labs (`curriculum/lesson-library/index.md`, `content/classes/activities.mjs` for the sport).
2. Plan every lab's direction **before** searching, so each lab gets its own visual identity.
3. Build the packs one lab at a time. A photo used in one pack isn't reused in another unless the reuse is deliberate and stated.
4. Recommend a hero for each unit.
5. Package everything: `node $S/create_photo_pack.mjs --course photo-packs/<course>`.

Openverse allows 1,000 searches a day without a key, so a whole course may take more than one session. Say where you stopped.

## Output

- **Files:** `photo-packs/<course>/<lab-id>/` containing:
  - `pack.json` and the numbered photos
  - `sources.csv`, `README.md`, `contact-sheet.html`
  - `research/` (candidates, previews, grid sheets, downloads, validation)

  plus `photo-packs/<course>/<lab-id>-photo-pack.zip`.
- **In chat, for the owner:**
  1. what the lab teaches and the visual direction (2–3 sentences)
  2. the hero first choice and the alternatives, with why
  3. a table of the photos: role, what it shows, licence, score
  4. reference-only finds, and anything that failed to download or whose licence couldn't be confirmed
  5. the pack folder and ZIP paths, and an offer to open the contact sheet (`open <path>`)
  6. the next step: the owner picks the photos to place, then asks for them to be added to the lab

Nothing goes on the site until the owner asks.
