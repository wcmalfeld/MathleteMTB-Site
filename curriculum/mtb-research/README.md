# MTB research (Mathlete MTB)

The research folder for mountain biking (sport id `mtb`, `content/sports.mjs`). Each sport has a folder like this one; `research-mathlete-lesson` reads the one for the sport it's researching.

| File | What it is |
|---|---|
| `<slug>.md` | Research briefs, one per unit, written by `research-mathlete-lesson` from `../../lesson-specifications/templates/research-brief-template.md`. Status is `proposed`, then `approved` (Gate A) or `rejected`. MTB slugs have no sport prefix: `<course>-u<n>-<unit-slug>`. |
| `used-concepts.md` | Scenarios existing MTB labs already use. Check it before proposing one; add a row when a lab ships. |
| `sources.md` | **Generated:** every source the live MTB labs cite (`node scripts/build-knowledge-base.mjs`) |

The source rules for every sport are in `../source-guidelines.md`. The honesty rules come from `../mathlete-philosophy.md` → Honesty about the real world.

## Areas of mountain biking

The variety rule (research brief §3) needs candidates from at least four of these:

1. trail building and maintenance
2. bike design and fit
3. components and mechanics
4. racing and events
5. riding technique and coaching data
6. parks and operations
7. navigation and the outdoors
8. the industry and careers

## MTB sources by tier (examples)

- **Tier A:** UCI rules and event guides; IMBA trail-building guidance; national federations (for example USA Cycling); land agencies' trail standards and park construction drawings; event organizers' own pages; peer-reviewed research.
- **Tier B:** manufacturers' published technical documents (a figure is that product's, never a general rule); established cycling trade press; official job or crew listings.

## Limits specific to MTB

Never give riding, bike setup (pressures, sag, clicks), trail construction or training advice. Where a lesson's numbers look like settings, it says they aren't recommendations.
