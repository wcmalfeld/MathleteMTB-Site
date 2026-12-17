# Finding photographers, not just photos

Great photos come from people who keep shooting the same scene. When one strong photo turns up, its photographer, event and place usually lead to more. Build on what earlier research found: `photographer-directory/` keeps the record.

## The workflow, when a strong photo turns up

1. **Identify the photographer.** Read the credit on the photo's own page (`search_images.mjs --related <wm:id>` prints a Commons file's author and categories). Never guess a name.
2. **Find their portfolio.** Their site, their Flickr or Commons uploads, the publication that credits them. Record a link only if you opened it and it's theirs.
3. **Explore the same scene:**
   - **Openly licensed work, to use:**
     - `search_images.mjs --creator "<name>"` for the photographer's other open photos
     - `--category "<event or place>"` for the rest of the event
   - **Editorial work, as reference only:** web search for the photographer, the event and the place.
4. **Note what recurs:** locations, athletes, events, disciplines, the photographer's style.
5. **Find who else covers the scene:** the other photographers credited in the same gallery or category.
6. **Record it** in `photographer-directory/<discipline>.md`.

## The directory

One file per discipline: `freeride.md`, `slopestyle.md` (with dirt jump and pump track), `downhill.md`, `enduro.md`, `xc.md`, `trail-building.md` and `bike-technology.md`. Keep each entry short. Write "not verified" rather than guess.

```markdown
### Antoine Lamielle
- **Portfolio:** https://commons.wikimedia.org/… (verified 2026-12-16) | not verified
- **Discipline:** slopestyle
- **Style:** low angles against the sky, tight framing on tricks
- **Events and places:** FMB World Tour, Natural Games, Millau, France (2017)
- **Licensing (verified):** his Commons uploads checked so far are CC BY-SA 4.0. That covers those files only
- **Strong photos:** <links to the photos' own pages>
```

Rules:
- **A licence is per photo.** One CC photo doesn't make a portfolio open, and permission for one photo doesn't cover the rest.
- **Record editorial photographers too** (licensing "copyrighted: reference only"). They define the look Mathlete aims for, and the owner may ask one for permission.
- **Update entries as research goes on:** add photos and events, and correct anything found wrong.
- **No personal contact details** (emails, phone numbers) in the directory: the repository is public. A portfolio or publication link is enough.
