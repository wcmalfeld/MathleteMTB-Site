# Lock In: focus music on every lab

**Spec:** `product-specs/lockIn.md`. **Built:** 2026-12-06.

A **♪ Lock In** button in every lab's top bar plays calm, licensed classical piano. That's Bach's Goldberg Variations, played by Kimiko Ishizaka, with Chopin, Satie and Schumann, in a shuffled order. Every recording is CC0 or public domain. Pressing it again (**Stop Music**) stops the music at once.

## Owner decisions (2026-12-06)

- **Carrying music between labs: resume on arrival.** The PRD pictures one shared player that lives above the labs. This site has no such parent: every lab is its own page, and a page change ends any audio. So each lab page remembers, for this browser tab, that music is on and the track and position. The next lab picks up from there.
  - Where the browser allows it (usually Chrome and Edge), it carries on by itself after a gap of about a second.
  - Where the browser wants a tap first (Safari, iOS, Firefox, or Chrome with strict settings), the button reads **♪ Resume music** with a short "Tap to keep the music going." note. One tap continues from the same spot.
  - The alternatives were rejected: an iframe shell around every lab, and a pop-out player window.
- **Shuffle (owner request, 2026-12-06):** every press of Lock In deals a new random order of all 15 tracks. This replaces the PRD's "advance to the next track" and "loop the playlist continuously": the music still never stops on its own, but the order is new each time.
  - Every track plays once before any repeats. When the order runs out, a new one is dealt.
  - A new order never opens with the track that just played.
  - The order is saved with the session, so moving between labs (or Resume music) keeps the same order and the same track.
- **Scope:** all 32 lab pages, MTB and Ski, including the standalone older labs (Jump Lab, Gear Ratio Lab, Trail Builder, Strava Showdown…). The four lab category pages (Bike Workshop, Engineering, Race Team, Trail Crew), the redirects and the course pages don't get it.

## How it works

**`js/lock-in.js`** is one plain script with no dependencies. Each lab page loads it with `<script src="../../js/lock-in.js?v=2" defer>`. It contains:

- **The audio manager** (`window.MathleteLockIn`):
  - It owns the page's only audio element, created on first use and never added to the page, so two tracks can't play at once.
  - It starts, stops and advances through a shuffled order of the playlist (dealt by a Fisher–Yates shuffle on each press, and again when it runs out), and fades in over 0.6 s to a background volume of 0.35. On iOS the system volume decides, because iOS ignores page volume.
  - `play()` is called straight from the button's click, as browsers require.
  - A guard stops a second copy of the script from creating a second player.
- **Carrying over:**
  - While music is on, the track number, position, time and the shuffled order (`o`, with the place in it, `p`) are saved to `sessionStorage` (`mathlete.lockIn`, this tab only) every 2 s and when the page is left.
  - A session saved before the shuffle existed (no `o`) still resumes its track; a new order is dealt starting from it.
  - If a resume position hasn't been reached yet (the browser is waiting for a tap), the saved time stays the resume position rather than 0:00.
  - On arrival, a saved session less than **3 minutes** old (`RESUME_WINDOW`) resumes. An older one is cleared, so leaving the labs for longer ends the music.
  - Stop Music clears it.
  - Pages without the script (the home page, course and topic pages) play nothing.
- **Other tabs:** starting Lock In in one tab stops it in the others (`BroadcastChannel`).
- **Errors:**
  - If a track won't load (missing, blocked or unreadable), it moves to the next one.
  - If every track fails in a row, it gives up: the button returns to **♪ Lock In** with "Couldn't start music. Try again." It never retries endlessly or shows a false playing state.
  - If the browser refuses after a click, that same message shows.
- **The button:**
  - It's a real `<button>` whose name is its visible label: "Lock In", "Stop Music" or "Resume music". It has a tooltip description, and the icon is hidden from screen readers.
  - While playing, it shows an orange outline and a small equaliser in place of the note, so the state never depends on colour alone. "Now playing: … · J. S. Bach · Kimiko Ishizaka" shows beside it on wide screens and is always the button's description for screen readers.
  - Notes appear in a small tag under the button (`role="status"`), never a modal.
  - Reduced motion: the equaliser stands still, and there's no fade.
  - The button is hidden when printing.
- **Placement** (`SLOTS`): the button goes into each lab's own top bar and takes that bar's font, colour and button shape. Lab modules draw their bars after loading, so the script watches and puts the button back if a redraw removes it.

| Slot | Bars | Where |
|---|---|---|
| 0 | `.ls-top-right` (all lesson-kit labs) | before the progress meter and Exit; square and uppercase, like Exit |
| 1 | `.bl-` / `.cl-` / `.jl-top-right` (Berm Lab, Carve Lab, Jump Trajectory Lab) | before the status and Start over |
| 2 | Jump Lab's top bar | before Tutor mode, rounded like its buttons |
| 3 | Trail Builder's and Strava Showdown's sign headers | under the title |
| 4 | Gear Ratio Lab's side panel | under the brand |
| — | any other page | floats at the top right |

On phones, slots 0 and 1 show just the ♪ button (44 px; its name is still "Lock In"), so the bar keeps its row.

**`css/lock-in.css`:** every rule is scoped under `.lockin`, and the script adds the stylesheet itself. **The lesson kit and the lab modules know nothing about Lock In.** check-site enforces this.

## Music and licensing

- The files are in `assets/music/lock-in/`: 15 tracks, about 54 minutes and 37 MB, as 96 kbps AAC (`.m4a`, which plays in Chrome, Edge, Firefox and Safari).
- **Tracks:** all are solo piano with no vocals, and they play shuffled, without stopping.
  - **Bach, Goldberg Variations** (Kimiko Ishizaka): Aria; Variations 13, 9, 21, 19 and 24; Aria da capo. The quicker and louder variations were left out.
  - **Chopin** (Musopen): Nocturnes Op. 9 No. 2, Op. 72 No. 1 and Op. 27 No. 2; Prelude Op. 28 No. 13; Waltz Op. 69 No. 1.
  - **Satie** (Teknopazzo): Gymnopédies Nos. 1 and 3.
  - **Schumann** (Musopen): Träumerei.

  The eight added on 2026-12-06 were levelled to the Goldberg tracks' average loudness, so nothing jumps out.
- **Licences:** every recording, not only the composition, is free for commercial use and hosting. That includes re-encoding and levelling. Each is credited anyway.
  - **Goldberg:** CC0 1.0. Source: the Internet Archive item `The_Open_Goldberg_Variations-11823` and opengoldbergvariations.org.
  - **Chopin:** CC0 1.0. Source: the Internet Archive item `musopen-chopin`, uploaded by Musopen.
  - **Satie:** CC0 1.0, released by the performer on Wikimedia Commons.
  - **Schumann:** public domain, a Musopen recording on Wikimedia Commons.
- `assets/music/lock-in/README.md` holds the full details: the files, the pieces, the licence evidence, the original file names, the level changes, the SHA-256 of each download, and the rules for adding a track.
- Nothing downloads until Lock In is pressed (`preload = 'none'`), and then only the track playing.

## Checks

**`scripts/check-site.mjs`** (5 new checks):
- every lab page loads `js/lock-in.js`
- the playlist has at least 5 tracks, and each file exists and is listed in the README, which carries the CC0 licence
- no unlisted audio files
- no streaming URLs, and no autoplay
- the kit doesn't mention Lock In

The repository scan skips audio files.

**Browser acceptance run:** puppeteer-core and local Chrome with the strict autoplay policy (`--autoplay-policy=document-user-activation-required`), against a static server with byte-range support like GitHub Pages. The script is in the scratchpad, not the repository. Result (after the shuffle, 2026-12-06): **39 ok, 0 failed**. It covers:
- no autoplay on load, and nothing downloaded before the click
- Lock In starts real audio, with the label, note, volume and a single audio element
- Stop at once
- Jump Lab → Berm Lab → Cycle Count → Trail Builder → Lift Line, continuing from the saved spot (with Resume where the strict policy asks for a tap), then stopped from Lift Line
- a refresh doesn't autoplay
- a stale session doesn't come back
- topic pages have no player
- a finished track advances to the next in the shuffle, not the next by number
- an older saved session without a shuffle resumes its track and builds an order starting there
- when the order runs out, a new full order is dealt that doesn't repeat the track just played
- eight presses of Lock In: each a full order, none opening with the track just played, and not all the same
- missing tracks are skipped through the shuffle to one that loads
- every track missing gives the error message, no retry loop, and a retry that works
- Enter and Space work, Tab reaches it, and the focus ring shows
- the button's accessible name, hidden icon and `role=status`
- two tabs
- double loading
- reduced motion
- all 32 labs at 1280 and 390 px: placed in their own bar, at least 44 px, clickable, no sideways scroll
- the error note on screen at 390 px
- no page errors

**Also re-run:**
- `check-site` (560/560 at the first build; 597/597 after the shuffle)
- all 29 offline suites
- the Cycle Count walkthrough (52/0, including its one-page print)

## Limits and notes

- **Not seamless between labs:** a page change makes a gap of about a second, and some browsers need a tap. This is the trade-off the owner chose. Within a lab, moving between lessons doesn't reload the page, so the music never breaks.
- **"Leaving the lab experience"** is judged by time: music resumes only on a lab page opened within 3 minutes of the last one. A student who leaves and comes back sooner, in the same tab, is offered the music again (and in Chrome it may simply resume). Change `RESUME_WINDOW` to tune this.
- **Not tested on real phones,** only at 390 px in desktop Chrome. Safari and Firefox weren't run here. Their stricter autoplay rules are what the Resume state exists for.
- **The local test server** (`python3 -m http.server`) doesn't support byte ranges, so seeking to a saved position there starts the track from 0. GitHub Pages supports ranges.
- **Jump Lab's page** is a copy of a build from its own repository. If it's replaced, add the script line back; check-site will flag it if missing.
- **Adding music:** see the README beside the files. Only recordings whose own licence allows commercial hosting, and no NC licences.
