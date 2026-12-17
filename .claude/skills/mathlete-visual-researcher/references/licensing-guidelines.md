# Licensing guidelines

Mathlete is a commercial education platform and its repository is public, so every photo used must have a licence that allows that. **Being on the internet is not permission.** A photo in search results, on Pinkbike, or on a brand's or bike park's site is copyrighted unless its page says otherwise.

## The six categories

| Category | Examples | Can go in a pack as an asset? |
|---|---|---|
| **Public domain** | US federal agency photos (BLM, USFS, NPS, NASA), CC0, Public Domain Mark | Yes. No credit needed, but credit anyway |
| **Creative Commons (commercial)** | CC BY, CC BY-SA, CC BY-ND | Yes, with the credit. BY-SA: an edited version (a crop counts) keeps the same licence. BY-ND: **no crops or edits** |
| **Royalty-free with a site licence** | Unsplash License, Pexels License | Yes. They may not be resold unaltered, and identifiable people may not be shown in a bad light or as endorsing something |
| **Editorial only** | News and event agencies, Red Bull Content Pool editorial terms | **No:** reference only |
| **Copyrighted, no permission** | Pinkbike, brand sites, bike parks, photographers' portfolios, most of the web | **No:** reference only, unless the owner gets written permission |
| **Unknown** | No licence shown, or one you can't read | **No:** never treated as usable |

CC BY-NC, BY-NC-SA and BY-NC-ND are **non-commercial**: reference only. GFDL allows commercial use but must carry the full licence text, so avoid it.

## Two collections, never mixed

| | **Industry reference library** | **Approved production assets** |
|---|---|---|
| What | Excellent MTB photos that set the creative direction. They may be copyrighted editorial work, event galleries or social posts | Photos verified as usable: public domain, commercial Creative Commons, Unsplash or Pexels, or written permission the owner holds |
| Used for | Inspiration, composition, finding photographers, events and trends | Photo packs, and from there the site |
| Stored as | Links and notes only (`pack.json` `references`, and `photo-packs/library/industry-references.csv` across packs) | Downloaded files with licence, credit and the live licence check (`photo-packs/library/production-assets.csv` across packs) |
| Downloaded? | **Never** | Yes, after `download_images.mjs` checks the licence where the photo lives |

A photo moves from reference to production only with a cleared licence or the owner's written permission, recorded in `pack.json`. Never download editorial photos from publications, events, brands or social platforms for reuse.

## Rules

- Never remove or crop out a watermark, bypass a paywall, sign-in or download limit, or scrape a site that forbids it.
- Never call an unknown licence usable, and never guess a photographer's name. Write "unknown" when it is.
- **Record each licence as the source states it**, with its URL. `search_images.mjs` stores the provider's raw licence fields beside the normalised ones.
- **Check the licence where the photo lives** before calling it cleared:
  - `download_images.mjs` reads Flickr's own photo page and refuses a photo whose licence has changed.
  - The Wikimedia Commons API is the file page's live licence.
  - Anything else from the Openverse index is marked "index only: check by hand".
- Keep every credit the licence asks for. The pack's `sources.csv` has the credit line for each photo, and the lab lists them under References (`board.credits` in the mission shell).
- A photo that's the best visual but isn't cleared goes in `references` (link only) with the reason. It's never downloaded into the pack.

## What a licence does not cover

- **Trademarks and logos:**
  - A CC licence covers the photographer's copyright, not a brand shown in the photo.
  - A brand may appear incidentally, but must not be the focus.
  - The brand rule: a real brand is never presented as one of the labs' fictional ones.
  - When a chosen photo shows a brand clearly, the README says so.
- **People:** a licence doesn't release the people in a photo.
  - Wikimedia's `Restrictions` field (`personality`, `trademarked`) is copied into the manifest.
  - Identifiable children shouldn't be a photo's main subject.
  - A photo of a real person is captioned as real.
- **Places:** a real trail system or organization may be named as context, never as affiliated with Mathlete. A caption says where the photo is from, and that the lab's own place is fictional.

## Privacy

- **Location data:** downloaded originals keep their EXIF data, so the pack is a private working folder (`photo-packs/` is git-ignored). Before a photo goes on the site:
  - make a web copy without metadata (`validate_images.mjs --web-copy`)
  - resize it under 400 KB
  - check-site verifies both for labs that have a photo check
- **Search requests:** they carry a neutral client name, with no owner, project or contact details (`lib.UA`).

## Keys

Unsplash and Pexels need free API keys. They're read from the environment (`UNSPLASH_ACCESS_KEY`, `PEXELS_API_KEY`) and never written to a file in the repository. Without them, the researcher uses Openverse and Wikimedia Commons, which need no key.
