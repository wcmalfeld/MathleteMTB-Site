# Lock In music: tracks and licensing

These are the audio files the **Lock In** button plays on every lab page (`js/lock-in.js`; spec `product-specs/lockIn.md`; write-up `docs/LOCK-IN.md`).

## The recording

- **Recording:** *The Open Goldberg Variations*: J. S. Bach, Goldberg Variations, BWV 988, played by **Kimiko Ishizaka**.
  - Recorded on a Bösendorfer 290 Imperial at Teldex Studio, Berlin, and produced by Anne-Marie Sylvestre.
  - Released in 2012 by the Open Goldberg Variations project (with MuseScore).
- **License:** the recording, not only the composition, is dedicated to the public domain under [**CC0 1.0 Universal**](https://creativecommons.org/publicdomain/zero/1.0/).
  - It may be copied, changed, hosted and used commercially, without permission or attribution.
  - We credit it anyway, in the player's "now playing" text and here.
- **Sources** (checked 2026-12-06):
  - Internet Archive item [`The_Open_Goldberg_Variations-11823`](https://archive.org/details/The_Open_Goldberg_Variations-11823). Its metadata `licenseurl` is `http://creativecommons.org/publicdomain/zero/1.0/`, and its description says "Every part of it is free for you to use, share, and copy."
  - The project site, [opengoldbergvariations.org](https://opengoldbergvariations.org/): "a public domain recording and score of J.S. Bach's masterpiece".

## The files

Each file was downloaded as the Internet Archive's 128 kbps MP3. It was then re-encoded to 96 kbps AAC (`afconvert -f m4af -d aac -b 96000`) to keep the site small. CC0 allows re-encoding. The sound and timing are otherwise unchanged.

| File | Movement | Length | Source file (Internet Archive) |
|---|---|---|---|
| `goldberg-aria.m4a` | Aria | 4:59 | `Kimiko_Ishizaka_-_01_-_Aria.mp3` |
| `goldberg-var-13.m4a` | Variation 13 | 4:14 | `Kimiko_Ishizaka_-_14_-_Variatio_13_a_2_Clav.mp3` |
| `goldberg-var-09.m4a` | Variation 9, Canone alla Terza | 2:06 | `Kimiko_Ishizaka_-_10_-_Variatio_9_a_1_Clav_Canone_alla_Terza.mp3` |
| `goldberg-var-21.m4a` | Variation 21, Canone alla Settima | 3:54 | `Kimiko_Ishizaka_-_22_-_Variatio_21_Canone_alla_Settima.mp3` |
| `goldberg-var-19.m4a` | Variation 19 | 1:25 | `Kimiko_Ishizaka_-_20_-_Variatio_19_a_1_Clav.mp3` |
| `goldberg-var-24.m4a` | Variation 24, Canone all'Ottava | 2:45 | `Kimiko_Ishizaka_-_25_-_Variatio_24_a_1_Clav_Canone_allOttava.mp3` |
| `goldberg-aria-da-capo.m4a` | Aria da capo | 2:50 | `Kimiko_Ishizaka_-_32_-_Aria_da_Capo__Fine.mp3` |

The play order is the table's order, and it loops. All seven are solo piano with no vocals, chosen for calm, even dynamics. The quicker and louder variations were left out.

**Source hashes (SHA-256 of the downloaded MP3s):**

```
6412a52127ef4c16b6cf7e4abc134ba3fbdb7419e542690135d5def80c09cfb4  01 Aria
3bf11bbdb25457cb46cec84a097f304d43b56984f768c2cfdbaf3b9124c3c41f  10 Variatio 9
55ff3c983e1119dad18c13bf5bd57bcf7962816c3ccd2d5fb0062e3c0c1020dc  14 Variatio 13
9bd0b1fda67efc90bd9916784046473c4612a628e2cf1c70761da74bf6cdb2db  20 Variatio 19
dbc32519a795763957a71ec7d12fe63cb43c9e42cd10eb8c44854cf6a4afa15b  22 Variatio 21
712a061db35fb721d2a8747a114d564b53a3d88f0902d81169e7cf354fe72e8e  25 Variatio 24
126d0041a2ae74153174c314ee37c7fb9fded2fe2f5a4c30fd33371ca56bdbc6  32 Aria da capo
```

## Adding tracks

**Licensing:** only add a recording whose own license allows commercial use and hosting: CC0, the Public Domain Mark on the recording itself, CC BY or CC BY-SA (with attribution). A public-domain composition is not enough, because the recording has its own copyright. No noncommercial-only (NC) licenses, and no streaming links.

**Steps:**
1. Add the file here and a row to the table above.
2. Add an entry to `PLAYLIST` in `js/lock-in.js`.

`node scripts/check-site.mjs` checks that every playlist file exists and is listed here.
