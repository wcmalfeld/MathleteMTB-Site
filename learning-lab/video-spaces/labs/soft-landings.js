// Media spaces in Momentum, Impulse, and Collisions (soft-landings, Ski) (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'soft-landings', sport: 'ski', unit: 'momentum-and-collisions',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'A terrain park jump and its landing',
      watch: 'What has to happen for a skier to come down from the air without a hard thump? Where on the landing does it go well?',
      film: 'A whole park jump side on: takeoff, knuckle, landing slope and run-out in one frame. Skier from a distance. Only on an open, safe feature.' },
    { route: 'momentum', n: 1, after: null,
      title: 'Leaving the lip',
      watch: 'What makes a skier leaving the jump harder to stop: their mass, their speed, or both?',
      film: 'Side on at the takeoff of a park jump, skier from a distance, ideally two runs at different speeds. Stand well clear of the landing.' },
    { route: 'landing', n: 1, after: null,
      title: 'Landing on the slope or the flat',
      watch: 'Compare landing on the steep slope with landing past it on the flat. Which spreads the stop over more time?',
      film: 'Side on to a landing slope and run-out, showing where it steepens and flattens. A skier landing on the slope, from a distance.' },
    { route: 'bump', n: 1, after: null,
      title: 'A slow bump at the bottom',
      watch: 'When one sliding thing gently bumps another, how do their speeds change? Where does some of the motion go?',
      film: 'On flat snow, at walking speed: a skier gliding into an empty sled or a soft bag so it slides off. Nobody near; no fast collisions.' },
    { route: 'spin', n: 1, after: null,
      title: 'A spin in the air',
      watch: 'Does spinning change how far down the landing the skier travels? Which point of their body follows a smooth curve?',
      film: 'Side on to a park jump, wide enough for the whole flight, a skier or snowboarder spinning a 360. From a distance, on an open feature.' }
  ]
};
