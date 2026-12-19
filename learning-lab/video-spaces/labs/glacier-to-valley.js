// Media spaces in Glacier to Valley (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'glacier-to-valley', sport: 'mtb', unit: 'fluids-and-hydraulics',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'Pressure from top to bottom',
      watch: 'Where in this shot is air or fluid being squeezed, and what is it pushing on?',
      film: 'A bike on a high mountain trail: tires, brakes and suspension fork in view, with the landscape behind.' },
    { route: 'gate', n: 1, after: 'gtv-sg-1',
      title: 'The tire meets the ground',
      watch: 'How does the patch touching the ground change when the rider’s weight is on it?',
      film: 'Very close up: a tire on hard ground as the rider sits down on the bike.' },
    { route: 'squeeze', n: 1, after: 'gtv-sq-1',
      title: 'One finger stops a bike',
      watch: 'How far does the lever move? How far do the pads move?',
      film: 'Close up on the lever and the caliper while the brake is squeezed slowly.' },
    { route: 'lift', n: 1, after: 'gtv-lf-1',
      title: 'Up the mountain',
      watch: 'What happens to the air around the bike as it rides higher?',
      film: 'Riders and bikes going up a chairlift or a gondola.' },
    { route: 'fork', n: 1, after: 'gtv-fk-1',
      title: 'The fork at work',
      watch: 'Does the fork move faster going in or coming back out?',
      film: 'Close up, in slow motion: a fork working through a few bumps.' }
  ]
};
