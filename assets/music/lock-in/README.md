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

All seven are solo piano with no vocals, chosen for calm, even dynamics. The quicker and louder variations were left out. These seven files are encoded straight from the source (no level change).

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

## The other composers (added 2026-12-06)

Eight calm solo-piano pieces by Chopin, Satie and Schumann. Every licence below covers the **recording itself**, not only the composition. All were checked on 2026-12-06.

### Chopin: Musopen, *The Complete Chopin Collection*

- **License:** [**CC0 1.0 Universal**](https://creativecommons.org/publicdomain/zero/1.0/).
- **Source:** Internet Archive item [`musopen-chopin`](https://archive.org/details/musopen-chopin).
  - Its metadata `licenseurl` is `http://creativecommons.org/publicdomain/zero/1.0/`.
  - It was uploaded by Musopen itself (uploader `aaron@musopen.org`, creator Aaron Dunn, Musopen's founder) in 2015, in Musopen's own collection. Musopen is the non-profit that records and releases classical music without copyright.
- **Performers:** the item doesn't name them, so the player credits "a Musopen recording".
- **Integrity:** each downloaded MP3's size matched the item's file list exactly.

### Satie: Teknopazzo, Wikimedia Commons

- **License:** [**CC0 1.0**](https://creativecommons.org/publicdomain/zero/1.0/).
- **Release:** each file is marked "Own work" by the performer, the Commons user Teknopazzo, who released it under CC0 in 2010.
- **Pages:**
  - [File:Gymnopedie No. 1..ogg](https://commons.wikimedia.org/wiki/File:Gymnopedie_No._1..ogg)
  - [File:Gymnopédie no.3.ogg](https://commons.wikimedia.org/wiki/File:Gymnop%C3%A9die_no.3.ogg)
- **Download:** Commons' own MP3 transcode of each file.

### Schumann: Musopen recording, Wikimedia Commons

- **License:** public domain (Public Domain Mark on Commons).
- **Source:** the file is credited to musopen.com. Its permission text quotes Musopen: "The music on this site is given a public domain license, therefore, there are technically no restrictions on what you do with it."
- **Page:** [File:Robert Schumann - scenes from childhood, op. 15 - vii. dreaming.ogg](https://commons.wikimedia.org/wiki/File:Robert_Schumann_-_scenes_from_childhood,_op._15_-_vii._dreaming.ogg)
- **Download:** Commons' MP3 transcode.

### Processing

These eight files differ from the Goldberg ones in one way: they were **levelled**.
1. Each was decoded.
2. Its overall loudness was set to −27 dBFS RMS, the Goldberg tracks' average, with peaks kept below −1 dBFS. That way no track jumps out louder or quieter than the rest.
3. It was then encoded with the same `afconvert -f m4af -d aac -b 96000`.

Nothing else (cuts, speed, EQ) was changed. CC0 and the public domain allow all of this.

| File | Piece | Length | Level change | Source file |
|---|---|---|---|---|
| `chopin-nocturne-op9-no2.m4a` | Chopin, Nocturne in E-flat major, Op. 9 No. 2 | 4:37 | −3.3 dB | `musopen-chopin`: `Nocturne Op. 9 no. 2 in E flat major.mp3` |
| `chopin-prelude-op28-no13.m4a` | Chopin, Prelude in F-sharp major, Op. 28 No. 13 | 2:47 | −3.0 dB | `musopen-chopin`: `Prelude Op. 28 no. 13.mp3` |
| `chopin-waltz-op69-no1.m4a` | Chopin, Waltz in A-flat major, Op. 69 No. 1 | 4:08 | −1.2 dB | `musopen-chopin`: `Waltz Op. 69 no. 1 in A flat major.mp3` |
| `chopin-nocturne-op72-no1.m4a` | Chopin, Nocturne in E minor, Op. 72 No. 1 | 4:32 | −0.7 dB | `musopen-chopin`: `NocturneOp.72No.1InEMinor.mp3` |
| `chopin-nocturne-op27-no2.m4a` | Chopin, Nocturne in D-flat major, Op. 27 No. 2 | 6:18 | −5.0 dB | `musopen-chopin`: `NocturneOp27No2.mp3` |
| `satie-gymnopedie-1.m4a` | Satie, Gymnopédie No. 1 | 3:25 | −4.4 dB | Commons: `Gymnopedie No. 1..ogg` |
| `satie-gymnopedie-3.m4a` | Satie, Gymnopédie No. 3 | 2:36 | −4.6 dB | Commons: `Gymnopédie no.3.ogg` |
| `schumann-traumerei.m4a` | Schumann, Träumerei (Scenes from Childhood, Op. 15 No. 7) | 3:23 | +5.7 dB | Commons: `Robert Schumann - scenes from childhood, op. 15 - vii. dreaming.ogg` |

**Source hashes (SHA-256 of the downloaded MP3s):**

```
d6a289cd51123f0033fb6e4014277495340c6d3afa3a4e42e7cd89bcf634d917  Chopin Nocturne Op. 9 No. 2
87bff25cd09155960075b44579dc9e7ce04284240733ce87944c0a90b0c27ff1  Chopin Prelude Op. 28 No. 13
97c83d792fcda82505214dc732cd3ab18698d89116d7704ce62dcfdeb182dcb9  Chopin Waltz Op. 69 No. 1
435dcb0d8445c7a373e05f1ac3b53c838b5f6de55a6538af6322d1f020a45e94  Chopin Nocturne Op. 72 No. 1
011c96218948571a07532b365d6af31b0218eff501a3424ffd79c8d6480fe8e4  Chopin Nocturne Op. 27 No. 2
9f122b073b42841aaf76966aa1673c468cfe0bdf2d3c8124fd653994a98b22a9  Satie Gymnopédie No. 1 (Commons transcode)
ef0100a15ab2a17b00145d4836e580a8cce2a1283df94ffa5e79acb21455b22b  Satie Gymnopédie No. 3 (Commons transcode)
e6bc9e39c1c84050dad417bd8338371ce2dc77bd0fac780432d921b8ee964041  Schumann Träumerei (Commons transcode)
```

**Considered and left out:** two Debussy *Clair de lune* recordings on Commons. One was a YouTube copy and the other was under an unspecified SoundCloud "Creative Commons" license, so their recording rights weren't clear.

## Play order

Since 2026-12-06 the tracks play **shuffled**: each press of Lock In deals a new random order of all 15, every track plays once before any repeats, and a new order is dealt when it runs out. `PLAYLIST` in `js/lock-in.js` lists the tracks (its numbering is only the track index the shuffle works from):
1. Aria
2. Gymnopédie 1
3. Var. 13
4. Nocturne Op. 9/2
5. Var. 9
6. Träumerei
7. Var. 21
8. Prelude 13
9. Var. 19
10. Waltz Op. 69/1
11. Var. 24
12. Gymnopédie 3
13. Nocturne Op. 72/1
14. Nocturne Op. 27/2
15. Aria da capo

That's 15 tracks, about 54 minutes and 37 MB.

## Adding tracks

**Licensing:** only add a recording whose own license allows commercial use and hosting: CC0, the Public Domain Mark on the recording itself, CC BY or CC BY-SA (with attribution). A public-domain composition is not enough, because the recording has its own copyright. No noncommercial-only (NC) licenses, and no streaming links.

**Steps:**
1. Add the file here and a row to the table above.
2. Add an entry to `PLAYLIST` in `js/lock-in.js`.

`node scripts/check-site.mjs` checks that every playlist file exists and is listed here.
