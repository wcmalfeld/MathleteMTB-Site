// Media spaces in Halfturn (docs/MEDIA-SPACES.md). Data only: the fields are explained in ../spaces.js.
export default {
  lab: 'halfturn', sport: 'mtb',
  spaces: [
    { route: 'start', n: 1, after: null,
      title: 'A disc brake rotor and caliper',
      watch: 'Which parts of this rotor’s pattern repeat as it turns? What has to line up for the caliper to grip it?',
      film: 'Close side view of a bike’s front disc rotor and caliper, wheel still, filling the frame. Cover or avoid any brand logos.' },
    { route: 'translate', n: 1, after: null,
      title: 'Caliper mounts and adapters',
      watch: 'If the rotor got bigger, which way would the caliper have to slide to meet it, and how far?',
      film: 'A caliper mount on a fork or frame, shown with and without an adapter, or two rotors of different sizes held side by side against the hub.' },
    { route: 'reflect', n: 1, after: null,
      title: 'A rotor from both sides',
      watch: 'Seen from the other side of the bike, do the rotor’s slots lean the same way or the opposite way?',
      film: 'The same rotor shot from the drive side and the non-drive side, camera square on each time. Or a rotor held up to a mirror.' },
    { route: 'rotate', n: 1, after: null,
      title: 'Bolts around a hub',
      watch: 'How far does the wheel have to turn before the bolt pattern looks exactly the same again?',
      film: 'Square on to a six-bolt rotor on a hub, wheel turned slowly by hand, or a still with all six bolts in view.' },
    { route: 'dilate', n: 1, after: null,
      title: 'One rotor in different sizes',
      watch: 'Which parts of these rotors grow with the size, and which have to stay the same to fit the hub?',
      film: 'Two or three rotors of different diameters stacked on a bench, centred on each other, with a ruler in frame.' },
    { route: 'symmetry', n: 1, after: null,
      title: 'Which way a rotor turns',
      watch: 'Would this rotor look the same if you flipped it over? Why might a rotor need to be fitted one way round?',
      film: 'Square-on still of a rotor with a swept or slanted slot pattern, plus one of a rotor with a plain, symmetric pattern for comparison.' }
  ]
};
