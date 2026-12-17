# Mountain-bike disciplines

Every mountain-bike photo in a pack is filed under one discipline (`discipline` in `pack.json`, one of `lib.DISCIPLINES`). The disciplines look different, are photographed differently, and mean different things to riders. **They are not interchangeable:** a photo of a trail rider is not a freeride photo, and a dirt-jump session is not slopestyle.

## How to tell them apart

| Discipline (`id`) | What it is | What it looks like in a photo | Not to be confused with |
|---|---|---|---|
| **Freeride** (`freeride`) | Big natural terrain, ridden for style and commitment rather than time | Steep chutes and ridgelines, large drops and gaps built into natural terrain, riders scouting lines, dig crews shaping lips on a mountainside, North Shore-style wooden features. Wide shots that show scale | Downhill (no race tape, no number plate, no clock) |
| **Slopestyle** (`slopestyle`) | A judged run of built jumps and features, tricks scored for difficulty and style | A course of big wooden kickers and dirt jumps in sequence, riders mid-trick (whips, tables, flips, spins), crowds, start ramps, judges | Dirt jump (one line, a session, no course) |
| **Dirt jump** (`dirt-jump`) | Sessions on a line of hand-shaped dirt jumps, on small hardtail bikes | Sculpted lips and landings in a row, shovels and watering cans, riders on 24–26" hardtails, a crew taking turns | Slopestyle (competition course), BMX (no gears, 20" wheels) |
| **Pump track** (`pump-track`) | A loop of rollers and berms ridden without pedalling | Smooth rollers and berms, often asphalt, riders pumping low | Dirt jump |
| **Downhill** (`downhill`) | Timed racing down a steep course, one rider at a time | Full-face helmets, long-travel bikes, race tape, number plates, rock gardens, roots, start gates, pits, team mechanics, finish areas | Enduro (shorter-travel bikes, liaison climbs, half-shell helmets often) |
| **Enduro** (`enduro`) | Several timed descents in a day, with untimed climbs between | Riders in packs and goggles on natural, technical descents; number boards on bars; stage starts; the climb between stages | Motorcycle enduro (Commons' "World Enduro Championship" is motorcycles) |
| **Cross-country** (`cross-country`) | Mass-start racing on circuits with climbs and technical descents | Lightweight hardtails and short-travel bikes, Lycra, rock gardens and drops on a short lap, feed zones, start grids, Olympic courses | Road cycling (drop bars, tarmac) |
| **Trail** (`trail`) | Everyday riding on singletrack | A rider on a trail through forest or desert. Real, but it's the most generic subject: use it only when the lesson is about the trail itself | Freeride |
| **Bike park** (`bike-park`) | Lift-served parks with built jump and flow lines | Chairlifts with bike carriers, built berms, signed jump lines, maps at the top station | Ski areas in winter |
| **Trail building** (`trail-building`) | Designing and building trails and features | Crews with McLeods and shovels, excavators, drainage dips, rock armouring, timber features and bridges, berms being shaped, riders testing a new feature | Road works or landscaping |
| **Bike technology** (`bike-technology`) | The bike and its engineering | Frame building and jigs, suspension service and tuning, linkages, wheel building, brakes, tyres, shock dynos, race-paddock mechanics | Product renders and catalogue shots (rejected) |
| **Adventure** (`adventure`) | Remote and exploratory riding | Alpine singletrack, backcountry, Iceland, New Zealand, British Columbia, desert slickrock, riders small in a big landscape | Trail (adventure is about remoteness and scale) |

A photo can show two (a downhill bike being tuned in a race paddock is `bike-technology` at a `downhill` event). File it under what the photo is about, and name the other in its credibility notes.

## The language riders use

Use a term only where it fits what's in the photo. Never add slang to a search just to sound inside the sport.

- **Jumps and features:** step-up, step-down, gap jump, hip, hip transfer, tabletop, kicker, lip, landing, roller, rhythm section, berm, drop, wall ride, North Shore
- **Tricks and style:** whip, scrub, table, no-hander, superman, tailwhip, barspin, flip, 360, transfer
- **Terrain:** natural feature, backcountry line, chute, rock garden, root section, off-camber, tech section, line selection
- **Building:** dirt sculpting, shovel work, lip shaping, drainage, armouring, berm building, dig crew
- **Racing:** start gate, race paddock, pit area, timed stage, liaison, practice, race run, finish arena
- **Bike:** suspension setup, frame kinematics, linkage, sag, rebound, compression, travel, dropout, head angle

## Searching the free sources versus the editorial web

The two kinds of search work differently, so phrase them differently:

| Where | How it matches | Phrase it like |
|---|---|---|
| Openverse and Wikimedia Commons (`search_images.mjs --q`) | Titles and tags | **1–4 plain words:** `slopestyle`, `dirt jump`, `mountain bike whip`, `trail building`, `downhill rock garden`. Long phrases find nothing |
| Commons categories (`--category`) | Curated by event, place and discipline | The category's exact name: `Slopestyle at the Natural Games`, `Crankworx Whistler`, `2019 UCI Mountain Bike World Cup` (see `industry-source-directory.md`) |
| A photographer's work (`--creator`) | The creator field | The photographer's exact name, as credited |
| Web search, for the reference library | Editorial text and captions | **Specific and industry-literate:** "Crankworx slopestyle rider mid-trick photo", "Rampage backcountry line construction photographer", "World Cup DH rock garden action photo". Finds editorial references and photographers, never downloads |
