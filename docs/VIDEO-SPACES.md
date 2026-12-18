# Video spaces (Physics)

Places in the Physics course where the owner uploads clips of real riders showing the physics. Built 2026-12-16 (owner: "spaces where I can upload videos of riders, demonstrating the physics concepts at each step … in every single physics unit").

## Using them

1. Run `supabase/lesson-videos.sql` once in the Supabase SQL Editor.
2. Log in on the site with a platform admin account and open a Physics lab, or a Unit 11 or 12 topic page.
3. Each empty space shows what students will be asked and a film idea. Press **Upload a video**, choose an MP4 or MOV, say what it shows, confirm you may publish it, and upload. It's live at once.
4. **Change video** and **Remove** appear under a filled space.

- **Students** see a space only once it holds a video: a "Watch for" question, the player, three speeds (1×, ½×, ¼×) and the description. Nothing is graded or recorded.
- **Files:** up to 50 MB, H.264 only. iPhones often record HEVC, which some school computers can't play; the form says how to export it.
- **Privacy:** the filming location, the phone's details and any metadata track (a GoPro's GPS log) are blanked in the browser before the file is sent (`mp4.js`). The files are public: anyone with the address can watch.
- **Limits:** every play uses the Supabase plan's bandwidth, and every file its storage. Short clips keep both low. Videos load only when played.

## Where they are

79 spaces, listed in `learning-lab/video-spaces/spaces.js`:
- **Frame by Frame (Unit 2):** three in each lesson, after its first three teaching cards, and one in the Engineer challenge (16)
- **The other units with a lab (1, 3–10):** one per lesson; in Units 1 and 3, one in each section without a video of its own
- **Mathlete Ski:** Landing Zone (Unit 2, 6), Spin Theory (Unit 7, one per lesson, 5) and Float (Unit 8, one per lesson, 4)
- **Units 11 and 12:** one on each topic page, until their labs are built. Then move them into the lab.

A space's id is permanent: its video is stored under it. Of Mathlete Ski's labs, Landing Zone (Unit 2), Spin Theory (Unit 7, one per lesson) and Float (Unit 8, one per lesson) have spaces; Soft Landings and the Ski topic pages have none.

## How it works

- `video-spaces.js` draws the spaces. Each lab's `main.js` passes `onPage: videoSpaces('<lab id>')`; the kit (`missions.js`, `lesson.js`) calls `onPage({ route, main })` after drawing a page, and knows nothing about videos. Topic pages get `data-video-space` from `scripts/build-classes.mjs` and load `topic.js`.
- `supabase/lesson-videos.sql`: the table `lesson_videos` (one row per filled space) and the public bucket `lesson-videos`. Everyone can read; only platform admins can write, enforced by row-level security.

**A new Physics lab** adds its spaces to `spaces.js`, the `onPage` option to `main.js` and the stylesheet to `index.html`. check-site fails if a Physics unit has no space.

## Tests

`node scripts/test-video-spaces.mjs` (13 checks), plus the "Video spaces" checks in check-site.
