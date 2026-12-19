// Media spaces in Wrap Lab (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'wrap-lab', sport: 'mtb',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'A frame with protective film and graphics',
      watch: 'Which parts of this frame are covered by film, and what shapes are the panels? How would you find how much film was used?',
      film: 'A mountain bike frame with clear protection film or custom graphics, side-on in good light so the panel edges show. No logos.' },
    { route: 'design', n: 1, after: null,
      title: 'Panels cut for a protection kit',
      watch: 'How could you add up the area of all these panels? What happens to the film that is left over?',
      film: 'Pre-cut protection film panels laid flat on a bench beside their backing sheet, with a ruler in frame.' },
    { route: 'expand', n: 1, after: null,
      title: 'A graphic split into sections',
      watch: 'This graphic is made of smaller pieces. How does the area of the whole relate to the areas of its parts?',
      film: 'A rectangular frame or fork graphic made of two or more colored blocks, flat on a bench, with a ruler in frame.' },
    { route: 'cutsheet', n: 1, after: null,
      title: 'Panels nested on a cut sheet',
      watch: 'Which shapes repeat on this sheet? How could spotting what they share help you plan the cut?',
      film: 'A sheet of film or vinyl with repeated panel shapes marked or cut out, shot from straight above.' },
    { route: 'reverse', n: 1, after: null,
      title: 'Measuring a panel on the frame',
      watch: 'If you only knew a panel’s area, how could you work back to its length and width?',
      film: 'A tape measure or ruler held along a film panel on a frame tube, close enough to read. No logos.' }
  ]
};
