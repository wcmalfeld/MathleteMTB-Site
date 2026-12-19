// Media spaces in Fluids, Pressure, and Hydraulics (float, Ski) (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'float', sport: 'ski', unit: 'fluids-and-hydraulics',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'Floating on snow',
      watch: 'What keeps the skier on top of the snow here, and what would make them sink deeper?',
      film: 'A skier gliding through deep snow on gentle terrain inside the resort boundary, side on, skis visible.' },
    { route: 'air', n: 1, after: 'flt-ai-1',
      title: 'Boots and skis in soft snow',
      watch: 'How deep do the boots sink compared with the skis, under the same person?',
      film: 'Standing still on soft snow beside a groomed run: a skier steps out of their skis, then back in. Filmed close and low, in a safe, open spot.' },
    { route: 'blade', n: 1, after: 'flt-bl-1',
      title: 'A blade going up',
      watch: 'Which moves further: the cylinder rod or the edge of the blade?',
      film: 'A parked snowcat raising and lowering its blade, filmed by or with the grooming crew from a safe distance, engine running only as the crew directs.' },
    { route: 'line', n: 1, after: 'flt-ln-1',
      title: 'Snowmaking on the mountain',
      watch: 'Where on this slope would the water in the line be at the highest pressure?',
      film: 'Snow guns running up a slope, filmed from a chairlift or a public area, never near a gun or hydrant.' },
    { route: 'squeeze', n: 1, after: 'flt-sq-1',
      title: 'Skis in deep snow',
      watch: 'Watch the skis as the skier slows to a stop. What happens to how deep they sit?',
      film: 'A skier in deep snow, side on, gliding slowly to a stop on gentle terrain inside the resort boundary.' }
  ]
};
