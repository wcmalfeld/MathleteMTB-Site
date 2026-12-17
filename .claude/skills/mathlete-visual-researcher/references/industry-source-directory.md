# Where real mountain-bike photography comes from

Authentic photos come from the sport: its media, events, brands, photographers and riders. Generic keyword search is only one way in. But **where a photo comes from decides what it can be used for**, so each source below is marked:

- **Production:** openly licensed, can be downloaded into a pack after the licence check.
- **Reference:** look, learn, credit the photographer in the reference library, and never download it for use.

## Production sources (downloadable after the live licence check)

| Source | How to search it | What's there |
|---|---|---|
| Wikimedia Commons categories | `search_images.mjs --category "<name>" [--depth 1]` | The deepest open source of event and discipline photos. Categories checked live on 2026-12-16 are below |
| A photographer's open work | `search_images.mjs --creator "<name>"` | Everything a photographer has under an open licence (Openverse and Commons). Start from a strong find (`photographer-discovery.md`) |
| Openverse keyword search | `search_images.mjs --q "<1–4 words>"` | Flickr and Commons by title and tag. Broad, noisy; use it to find leads, then go deep by category or creator |
| US public land agencies on Flickr | `--creator "mypubliclands"`, `"BLM Nevada"`, `"BLM Oregon & Washington"`, US Forest Service accounts | Public domain or CC BY 2.0 trail, trail-building and adventure photos |
| US military base recreation photos | Commons keyword search | Public domain photos of real rides and races at bases (credit the service). Check the event is mountain biking |
| Unsplash, Pexels (keys only) | `--providers unsplash,pexels` | Some real riding, much generic stock: score `industry` honestly |

### Wikimedia Commons categories (checked 2026-12-16: files, subcategories)

| Discipline | Category |
|---|---|
| Slopestyle | `Slopestyle at the Natural Games` (22 files; FMB World Tour, Millau 2017), `Slopestyle (mountain biking)` (3, 1) |
| Freeride | `Freeride mountain biking` (10, 1) |
| Dirt jump / pump track | `Dirt jumping` (12; mixes in BMX, so check the bike), `Dirt parks`, `Dirtpark M-Trails`, `Pump tracks` (43, 7) |
| Events | `Crankworx` → `Crankworx Whistler` (6), `Crankworx Innsbruck` (8), `Crankworx Rotorua` (2); `Natural Games` (10 subcategories) |
| Downhill | `Downhill mountain biking` (111, 11); World Cup by year, e.g. `2019 UCI Mountain Bike World Cup`, `2024 UCI Mountain Bike World Cup`, `2009 UCI Mountain Bike World Cup Fort William (UK)`, `2024 UCI Mountain Bike World Cup Loudenvielle (FRA)`, `2025 UCI Mountain Bike World Cup Loudenvielle (FRA)`; `Downhill mountain bikers`; `UCI Mountain Bike and Trials World Championships` |
| Enduro | `Mégavalanche de l'Alpe d'Huez`, `Enduro bicycles`. **Not** `World Enduro Championship`: that's motorcycles |
| Cross-country | `Cross-country mountain biking` (62, 21) |
| Trails and parks | `Mountain bike trails` (73, 38), `Bike parks` (48, 16), `Whistler Mountain Bike Park` (4), `Whistler Blackcomb` (276, 3), `Christchurch Adventure Park`, `Stromlo Forest Park`, `Mountain of the Rogue Trail System` |
| Trail building | `Trail construction` (19, 1; mostly hiking trails). Keywords such as "trail building" return hiking crews and road works: search the place instead (`--q "Bogus Basin"` found a US Forest Service flow-trail build) |
| Bike technology | `Bicycle frame building` (32, 2), `Bicycle frames` (132, 26), `Bicycle suspension` (13, 5), `Bicycle wheels` (304, 24), `Mountain bikes` (340, 21), `Downhill mountain bikes`, `RockShox Boxxer` |
| Adventure | `Mountain biking in British Columbia` (10, 2), `Mountain biking in New Zealand` (15, 9), `Mountain biking in Wales` (11, 3), `Mountain biking in France` (16, 16) |

No Commons category was found for Red Bull Rampage, Red Bull Hardline, Darkfest or FEST Series: their photography is almost all copyrighted (reference only). The keyword "slopestyle" returns mostly snow sports: use the categories above.

**Gaps found on 2026-12-16** (no openly licensed photo turned up): a jump being dug, a culvert under a bike trail, a drain dip, rock armouring, race pits and mechanics, suspension work. The owner's own photos or written permission are the way to fill them.

Add categories to this table as research finds them, with the date checked.

## Reference sources (never downloaded for use)

These are where the sport's best photography lives. Use them to learn what credible MTB photography looks like, to find photographers and events, and to fill the pack's industry reference library with links. **Being published publicly is not permission** (`licensing-guidelines.md`).

| Tier | Sources | Look for |
|---|---|---|
| 1. MTB media | Pinkbike, Vital MTB, The Loam Wolf, Freehub Magazine, NSMB, Mountain Bike Action, BIKE Magazine archives, Enduro Mountainbike Magazine, Singletracks | Event galleries, photo epics, tech features, the photographers credited under each photo |
| 2. Events and organizations | Red Bull Rampage, Darkfest, Crankworx, FEST Series, Red Bull Hardline, UCI Mountain Bike World Series, enduro series, bike-park festivals | Official galleries and media pages, and the event photographers they credit. Red Bull Content Pool is editorial-only |
| 3. Brands | Santa Cruz, Specialized, Trek, Yeti, Pivot, Commencal, Canyon, Norco, Transition, Evil, Fox, RockShox, SRAM, Shimano, DT Swiss, Maxxis, 100% | Workshop, testing, engineering and athlete-session documentary photography (not adverts). Never present a brand as a lab's fictional one |
| 4. Photographers and filmmakers | The people credited in tiers 1–3 | Their portfolios: recurring events, riders, places. Record them in `photographer-directory/` |
| 5. Riders, teams, crews | Pro freeride, slopestyle, downhill and enduro riders; race teams; mechanics; dig crews | Which events, places and photographers they work with. Social posts are leads, never assets |

A photographer found here may also have openly licensed work elsewhere: check with `--creator`. And the owner may get written permission for a specific photo, which then becomes a production asset with that permission recorded.
