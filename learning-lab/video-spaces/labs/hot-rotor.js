// Media spaces in Hot Rotor (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'hot-rotor', sport: 'mtb', unit: 'thermal-physics',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'Heat on the trail',
      watch: 'Where does the bike make heat on a long descent, and how does that heat get away?',
      film: 'A rider on a long, steep descent braking often, with the front rotor in view. Nobody should touch a hot rotor.' },
    { route: 'readout', n: 1, after: 'hr-rd-1',
      title: 'Taking the brake’s temperature',
      watch: 'When is the rotor hottest: before, during or just after the braking?',
      film: 'An infrared thermometer or a thermal camera reading a rotor before and after a stop. Nobody should touch a hot rotor.' },
    { route: 'stop', n: 1, after: 'hr-sp-1',
      title: 'Where the speed goes',
      watch: 'The bike had kinetic energy before the stop. Where is that energy now?',
      film: 'Close up on the front rotor during one hard stop.' },
    { route: 'cool', n: 1, after: 'hr-ht-1',
      title: 'Air over the rotor',
      watch: 'What carries heat away from the rotor once the brakes are off?',
      film: 'A rider letting the brakes go and rolling along after a steep section, with the rotor in view.' },
    { route: 'cold', n: 1, after: 'hr-gl-1',
      title: 'A cold morning check',
      watch: 'Why might a tire that felt firm yesterday read a lower pressure this morning?',
      film: 'A pressure gauge on a tire or fork on a cold morning, and again later in the warm.' },
    { route: 'oneway', n: 1, after: 'hr-en-1',
      title: 'Play it backward',
      watch: 'Imagine this clip running backward. What would look impossible?',
      film: 'A rider skidding or braking to a stop in dry dirt, with dust in the air.' }
  ]
};
