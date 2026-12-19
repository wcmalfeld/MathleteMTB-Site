// Media spaces on hand-edited site pages (docs/MEDIA-SPACES.md). Data only.
// scripts/build-media-spaces.mjs writes each one into its page, between
//   <!-- BUILD:media-space <id> --> and <!-- /BUILD:media-space -->
// (the single-page labs Jump Lab and Gear Ratio Lab take theirs from labs/).
// An id is permanent: the uploaded file is stored under it.
export const PAGE_SPACES = [
  { id: 'site.home.hero', file: 'index.html', kicker: 'Mathlete MTB',
    title: 'Math and physics on the trail',
    watch: 'What could you measure, time or explain in this shot?',
    film: 'Your strongest riding photo or clip: a rider on a jump, berm or technical line, framed so the feature is clear.' },
  { id: 'site.home.courses', file: 'index.html', kicker: 'The courses',
    title: 'Where the courses come from',
    watch: 'Pick one thing in this shot. Which course would help you measure it or explain it?',
    film: 'Riding mixed with measuring: a tape across a gap, a timer at the bottom of a run, a crew shaping a trail.' },
  { id: 'site.home.coaching', file: 'index.html', kicker: 'Math coaching',
    title: 'Math coaching in action',
    watch: 'What is being worked out here, and how could it connect to riding?',
    film: 'A coaching session or a whiteboard of worked math, with a bike or trail in view if you can. Only people who have agreed to be shown.' },
  { id: 'site.about.hero', file: 'about.html', kicker: 'About Mathlete',
    title: 'Learning from what you love',
    watch: 'What is this person curious about, and what question could it lead to?',
    film: 'Someone exploring what they love with a question in mind: measuring a jump, timing a run, tuning a bike, reading the snow.' },
  { id: 'site.about.approach', file: 'about.html', kicker: 'The approach',
    title: 'Real activities, real math',
    watch: 'What real activity is happening here, and what could be measured in it?',
    film: 'Students working through a Mathlete lab, or a rider setting up a measurement on the trail.' },
  { id: 'site.about.mtb', file: 'about.html', kicker: 'Mathlete MTB',
    title: 'Why mountain biking',
    watch: 'What makes this a good place to learn math or physics?',
    film: 'A wide riding shot with the trail, the feature and the rider all in frame.' },
  { id: 'site.our-story.1', file: 'our-story/index.html', kicker: 'Our story',
    title: 'From the story',
    watch: 'What part of the story does this show?',
    film: 'A photo or clip that goes with the founder’s story: the riding, the places, the first lessons.' }
];
