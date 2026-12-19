# Media spaces (photos and videos)

Places across the site where the owner uploads a real photo or a short video: a rider on the feature a lesson is about, a wheel on the truing stand, a trail crew at work, a skier in deep snow. Built 2026-12-16 for Physics videos (owner: "spaces where I can upload videos of riders … in every single physics unit"); widened 2026-12-18 to photos and to the whole site (owner: "one for each section for each lab … some will be photos, some will be videos … I'd like to be able to upload my own content for most parts of the site").

## Using them

1. Run `supabase/lesson-videos.sql` (once, and again after it changes: it's safe to re-run).
2. Log in on the site with a platform admin account and open any lab, Classes page, Teacher Curriculum lesson page, the home page, About or Our Story.
3. Each empty space is a dashed box, seen only by admins: its title, the question students will be asked, and a film or photo idea. Press **Upload a photo or video**, choose the file, say what it shows (students see this as the caption, and screen readers read it), add a credit if you like, confirm you may publish it, and upload. It's live at once.
4. **Change photo / Change video** and **Remove** appear under a filled space.

- **Students** see a space only once it holds something: the title, then "Look for:" (photo) or "Watch for:" (video) and the question, then the photo with its caption, or the video with three speeds (1×, ½×, ¼×). In a lab, a line says it's real and the lesson's numbers are its own. Nothing is graded or recorded. Spaces are left off printouts.
- **Videos:** MP4 or MOV, H.264, up to 50 MB. iPhones often record HEVC, which some school computers can't play; the form says how to export H.264. 10 to 20 seconds is plenty.
- **Photos:** JPEG, PNG or WebP, up to 10 MB. iPhone HEIC photos need exporting as JPEG first. Big photos are made 2000 pixels on the long side. JPEG and WebP are sent as JPEG; a PNG (a diagram or screenshot) stays a PNG unless it's too big.

## Privacy

- **Videos:** the filming place, the phone's details and any metadata track (a GoPro's GPS log) are blanked in the browser before the file is sent (`mp4.js`).
- **Photos:** every photo is redrawn on a canvas in the browser, which turns it the right way up and keeps only the pixels; `photo.js` then checks the bytes and removes anything left (EXIF with GPS and the phone's model, XMP, IPTC, comments, embedded thumbnails). If anything is still there the photo isn't sent.
- **People:** the form asks you to confirm you took it or have permission, and that **every person who can be recognized** in it agreed to it being on a public website, **a parent for anyone under 18**. Riders seen from behind or far away are easiest. Don't upload photos of students without written permission.
- **The files are public:** anyone with a file's address can see it. Only put up what's meant for the public site. Real brands showing in a photo are fine as real photos, but they mustn't be presented as one of the labs' fictional brands.

## Where they are

972 spaces:

| Area | Spaces |
| --- | --- |
| Labs (47 live: 42 MTB, 5 Ski): one on each opening page, one on every lesson (Frame by Frame keeps its three per lesson) | 262 (232 MTB, 30 Ski) |
| Classes, Mathlete MTB: 6 course pages, 59 unit cards, 277 topic pages | 342 |
| Classes, Mathlete Ski: 5 course pages, 48 unit cards, 224 topic pages | 277 |
| Teacher Curriculum: each published lesson page, in its MTB connection | 84 |
| Home (3), About (3), Our Story (1) | 7 |

- **Labs:** `learning-lab/video-spaces/labs/<lab id>.js`, one file per lab. A space's id is `<lab>.<route>.<n>`; `start` is a mission or lesson-kit lab's opening page. Jump Trajectory Lab and Berm Lab use their own section names (their first section is the opening page); Jump Lab and Gear Ratio Lab are single pages (`page`).
- **Classes:** ids are the topic id (`alg1.slope-and-rate-of-change`), `<course>.unit.<unit>` and `<course>.course`; Mathlete Ski's start with `ski.` so the two sports never share a photo. Their words are written by `scripts/build-classes.mjs` from the titles (Physics Unit 12 keeps its hand-written ones in `spaces.js`; Unit 11's moved into its lab, Electricity and Magnetism, on 2026-12-19).
- **Teacher Curriculum:** `tc.<topic id>`, written by `scripts/build-teacher-curriculum.mjs` from the topic's title only, never from the plan, so no answer can reach the public page.
- **Home, About, Our Story:** `learning-lab/video-spaces/pages.js`, written into the pages by `node scripts/build-media-spaces.mjs` (between `BUILD:media-space` markers).

**A space's id is permanent:** its file is stored under it. Don't rename one that might hold a file; add a new one instead.

## Limits

Every view uses the Supabase plan's bandwidth, and every file its storage. Photos are made web-sized before upload and load only when scrolled to; videos load only when played. Short clips and the photo size keep both low. Pages stay light for students: a lab loads only its own list of spaces, a page carries its spaces' words itself, there's one small request per page for that page's spaces, and the upload code loads only when an admin opens the form.

## How it works

- `video-spaces.js` draws the spaces. A lab's `main.js` passes `onPage: videoSpaces('<lab id>')`; the kit (`missions.js`, `lesson.js`, and the two own-shell labs) calls `onPage({ route, main })` after drawing a page, and knows nothing about photos or videos. Site pages have elements with `data-video-space` and the words in `data-vs-*`, filled by `page.js`.
- `upload.js` (admins only): the form, the photo and video cleaning, upload, change and remove. `mp4.js` and `photo.js` are the byte-level cleaners.
- `supabase/lesson-videos.sql`: the table `lesson_videos` (one row per filled space; `media_type` is `video` or `photo`, `video_path` is the file either way) and the public bucket `lesson-videos`. The names stayed "video" because renaming a live table and bucket risks the data for no gain. Everyone can read; only platform admins can write, enforced by row-level security.

**A new lab** adds `labs/<id>.js` (the opening page and every lesson), `onPage: videoSpaces('<id>')` in `main.js` and the stylesheet in `index.html`. check-site fails if a live lab misses a lesson.

## Tests

`node scripts/test-video-spaces.mjs` (36 checks: coverage of every lab and page, ids unique and permanent, the words, video and photo cleaning, including a JPEG with EXIF and GPS, and the database rules), plus the "Media spaces" checks in check-site.
