# Trailhead Count

**Mathlete MTB · Statistics · Unit 1: Exploring One-Variable Data** · `learning-lab/trailhead-count/` · built 2026-12-16.

- **Spec:** `lesson-specifications/approved/statistics/statistics-u1-exploring-one-variable-data.md`
- **Research brief:** `curriculum/mtb-research/statistics-u1-exploring-one-variable-data.md`
- **Implementation report:** `lesson-specifications/reports/statistics-u1-exploring-one-variable-data-implementation.md`

The student is the data volunteer for the **Switchgrass Trail Association**, a fictional trail association. Its land manager, **Ines Calloway** (fictional; they/them), wants to answer one question with data: how busy is the **North Gate** trailhead of the **Ledger Loop** on a typical day? An infrared counter on a post has logged every pass for a summer.

One data set carries the whole unit. All of it is fictional, in the range the brief's real studies report (F1–F13):
- **the log:** 28 days (4 weeks) of daily passes with weather and temperature. Weekdays are near 100 and weekends near 190.
  - Three days stand out: 412 on a Tuesday (a spider web on the sensor), 486 on a Saturday (a skills fair) and 41 on a rainy Wednesday.
- **the season:** 101 days, generated from a seeded script (seed 21) with the log placed at days 52 to 79, so the web day is day 74. The season graphs leave day 74 out and say so.
- **the hourly logs:** for a typical weekday and the three flagged days. The web day logs 182 of its 412 passes between 8 pm and 5 am.
- **two surveys:** main activity at North Gate (200 asked) and Mill Creek (80 asked).

## The spec check

Before coding, every A10 value was recomputed with the kit's statistics engine, by a scratch copy of the spec's A10.1 script plus a comparison of the lab's model with it. The season matched value for value, and every A5 summary row matched.

`scripts/test-trailhead-count.mjs` reads the approved spec itself and compares the lab with it:
- the A10.2 script output: every summary, the season, bins, cumulative counts, night shares, each practice sheet and each final round
- the A7 tables: every lesson item's type, answer, window and traps

No number in the spec was changed. One build decision about trap windows is recorded under Kit changes below.

## The experience

Each lesson is a mission with its own route, opened from its Statistics topic page:

| Topic | Route | Lesson | Badge | Tools |
|---|---|---|---|---|
| Statistical Questions and Variables | `#log` | 1: The Log | Log Reader | The counter's log (a table that scrolls on a phone, weekends shaded and named) and the **counter bench**: out-and-back riders, riders passing once and pairs side by side, with passes beside people. Presets 50/0/0, 20/58/2 and 0/100/0 each log 100 passes from 50, 82 and 100 people. |
| Displaying Categorical Data | `#who` | 2: Who's Out There | Fair Comparison | **Count or percent:** both trailheads' bars on one scale, counts or percents (the percents stay hidden until the four questions on them are answered). **The flyer:** the axis start from 0 to 75, with the drawn ratio beside the true 1.25. |
| Displaying Quantitative Data | `#shape` | 3: The Shape of a Season | Shape Spotter | **Bin bench:** the season or the log, bins of 100, 50 or 25, and all days or weekdays (solid) and weekends (striped). The log at 50 opens once its question is answered. **Cumulative reader:** a marker in steps of 50. |
| Measuring Center and Spread | `#typical` | 4: A Typical Day | Typical Day | **Drag a day:** week 4's Tuesday from 60 to 500, with the mean and median marked on a dot plot and the five days' range and SD alongside; the IQR is shown for all 20 weekdays (Addendum 1). |
| Box Plots, Outliers and Comparing Groups | `#flag` | 5: Flag It, Then Find Out | Data Detective | **Evidence board** (opens once the five-number summary, fence, flags and whisker questions above it are answered; Addendum 1)**:** box plots of all days, weekdays and weekends; "Show fences" (after the fence question); each flagged day's hourly log, weather, calendar and technician's notes; keep or remove with a reason of at least three words. The plots and summaries redraw from the decisions, which are saved and feed the brief. |

Every lesson follows the framework:
- the hook (spec A6, word for word)
- the objectives and the facts from the brief
- the workbench cards (16 in all, simple and advanced)
- a prediction before the bench, and the worked examples (every number computed)
- the guided items, the knowledge check, the written answer for the brief
- 8 practice sheets of two kinds, and the badge

The final, **Trail Data Analyst**:
- 15 questions, three per lesson, on new trailheads' data
- four rounds, no hints, first try counts, pass mark 12
- a wrong answer shows the A8 feedback for its mistake

The **Trail Use Brief** is one printable Letter page in black, built from the student's work:
1. their question
2. both relative frequency tables
3. the season's histogram at their bin width
4. a typical weekday from their decisions
5. weekday and weekend box plots, with each flagged day's decision and reason. A decision unlike the lesson's adds "Check this decision against the hourly log".
6. what these data can't say
7. the notes

Each section ends with the student's written answer.

## Disclaimers (spec B6)

They appear word for word, and check-site enforces the strings and where they go:
1. This trail association and its data are fictional. The numbers are in the range real trail studies report.
2. A trail counter counts passes, not people. Real programs also check each counter against counts made in person.
3. A classroom report, not advice on managing a real trail.

**Where they appear:**
- string 1 on the opening, beside the log and on the brief
- string 2 inside the counter bench and on the brief
- string 3 on the brief
- the fault note ("The hour-by-hour pattern of this fault is invented for the lesson.") on the evidence board, beside the web day's hourly log

**Also enforced:**
- Nothing before Lesson 5 calls the strange Tuesday a fault.
- The season graphs say day 74 is left out.
- The lab never says that managers or programs use the 1.5 × IQR rule.

The art is the lab's own SVG: a post with a generic counter, a trail and trees, with no brand.

## Kit changes

**`lesson-kit/stats.js`** gained pure functions, and the existing ones are unchanged:
- `sampleVariance` and `sampleSd` (dividing by n − 1)
- `fences`, `flagged` and `whiskers`
- `cumulative(a, lo, hi, w)`
- `stemplot(a, { unit, hi, lo })`, which keeps empty stems and lists far values as HI or LO

**New: `lesson-kit/statplots.js`.** SVG through `dom.js`, drawn only from `stats.js` values:
- `dotPlot`, `stemplotTable`, `histogramPlot`, `boxPlots`, `barChart` and `cumulativePlot`
- pure models of each, for tests and descriptions
- each figure carries a screen-reader description and a "Show the values as a table" alternative
- groups are told apart by pattern and words (solid and striped bars, hollow flagged points with their values)
- `conceal` (on `barChart` and `boxPlots`) hides values a question still asks for
- a striped bar's pattern is set inline, so the stylesheet's bar fill can't hide it

The styles (`.ls-sp-*`) are in `lesson-kit.css`, which this lab loads as `?v=8`, and the module names no lab. Split Report didn't change.

**Trap windows (a build decision, recorded in the implementation report).** In `p-o-fence` and `f-o-fence` the two fence mistakes can land close together:
- **Close together:** in the final rounds they are 0.5 apart, inside the 1.5% trap window. Each then gets a 0.1 window, as the spec does for `o-fence` (A10).
- **The same number:** on practice sheets 1 and 6, Q3 + IQR equals median + 1.5 × IQR. There one trap, coded `fence-no-1.5`, gives feedback that names both slips. On the other six sheets the two traps are 0.5 or 1 apart and each keeps a 0.1 window. (Corrected after review, N2: an earlier version said all eight sheets.)

### After review (spec Addendum 1, 2026-12-16)

- `missions.js`: an optional `stageWord` (default `'mission'`), so a lab can call its parts lessons on screen. Trailhead Count uses `'lesson'`.
- `validate.js`: `checkNumber` reads a trailing word that is the question's own unit ("102 passes"). The unreadable message mentions π only when π was typed.

## Setup SQL

Re-run in the Supabase SQL Editor, in this order:
- `supabase/curriculum.sql`: the 101 question kinds
- `supabase/catalog.sql`: the catalog row
- `supabase/rewards.sql`: the activity row and `trailhead-count.final`

## Files

- **The page:** `learning-lab/trailhead-count/index.html`, which loads the progress scripts, the kit's styles (`lesson-kit.css?v=8`), the mission shell's, Dream Line's and Map the Line's styles, then `styles/trailhead-count.css` and `main.js`
- **The site connection:** `main.js` (the only file that talks to the site; question ids are `trailhead-count:<id>`; Exit falls back to `classes/statistics/questions-and-variables/`)
- **The lesson pages and LAB config:** `trailhead-count.js`
- **The logic:**
  - `logic/model.js`: the log, season, hourly logs, surveys, cases, summaries, facts and sources
  - `logic/questions.js`: every question, practice sheet and final round, plus `questionKinds()`
  - `logic/workbench.js`
- **The components:**
  - `components/labs.js`: the opening art, the log table, the seven interactives and the hourly chart
  - `components/brief.js`: the Trail Use Brief
- **The tests:**
  - `scripts/test-trailhead-count.mjs` (281 checks)
  - `scripts/test-stats-kit.mjs` (31 checks)
- **check-site:**
  - a LABS entry
  - the Unit 1 block: the disclaimers and their placement, day 74, the 1.5 × IQR wording, the topic links and the kit
  - the lab's names on the kit-coupling list

## Tests

```
node scripts/test-trailhead-count.mjs   # 281/281
node scripts/test-stats-kit.mjs         # 31/31
node scripts/check-site.mjs             # 855/855
```

The browser run-through passed 49/49. It used puppeteer-core in a scratchpad and local Chrome, against a local server that refuses `private-content/`. It covered:
- every lesson through the page, with one wrong answer first
- the concealed values before and after their questions
- the benches' readouts and focus
- both decisions on the web day, and a reload
- the final at 12 of 15
- the brief on one Letter page, with long answers and blank
- 390 px, with no sideways scroll, 44 px controls and the log scrolling in its box

## Naming (2026-12-18)

Owner rule: labs take their unit's title, lessons their topic's name, and badges, the final and the report plain names. Display text only; ids, routes, question ids and the `trailhead-count` folder are unchanged.

| What | Old | New |
|---|---|---|
| Lab | Trailhead Count | Exploring One-Variable Data |
| Lesson 1 (and badge) | The Log (Log Reader) | Statistical Questions and Variables |
| Lesson 2 (and badge) | Who’s Out There (Fair Comparison) | Displaying Categorical Data |
| Lesson 3 (and badge) | The Shape of a Season (Shape Spotter) | Displaying Quantitative Data |
| Lesson 4 (and badge) | A Typical Day (Typical Day) | Measuring Center and Spread |
| Lesson 5 (and badge) | Flag It, Then Find Out (Data Detective) | Box Plots, Outliers and Comparing Groups |
| Final | Trail Data Analyst | Unit 1 Final |
| Report | Trail Use Brief | Unit 1 Report |

Kept as the setting: the Switchgrass Trail Association, Ines Calloway, the Ledger Loop and its North Gate counter.
