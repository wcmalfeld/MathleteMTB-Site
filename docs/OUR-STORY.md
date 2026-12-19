# Our Story (founder story page)

A place on the site for the founder to tell how Mathlete started, in their own words. Built 2026-12-18 from `product-specs/FounderStory.md`. **Every word on the page comes from the editor: the site ships with no story copy at all.**

## Using it

1. Run `supabase/story.sql` once (after `setup.sql` and `organizations.sql`).
2. Log in with a platform admin account and open **`/admin/story/`**. It isn't linked from anywhere; bookmark it.
3. Write in any of the six panels:
   - Opening
   - Meet the founder
   - How Mathlete started
   - What we believe
   - Where we're going
   - Closing
4. Saving:
   - The draft saves on its own about 20 seconds after you stop typing.
   - **Save draft** or Ctrl/⌘ + S saves it at once.
   - The status line shows Unsaved changes, Saving…, Saved or Published. It also says when the draft differs from the published page.
5. **Preview** saves and opens `/our-story/?preview`. That shows your draft with a banner. Only admins see drafts there; for anyone else, `?preview` shows the published page.
6. **Publish** copies the saved draft to the public page. **Unpublish** takes the page down and keeps the draft.

Empty sections, headings and photos never appear on the public page. With nothing published, `/our-story/` shows one line: "This page is being written."

## Formatting the long text

- A blank line starts a new paragraph.
- `**bold**` and `*italic*`.
- `[words](https://…)` makes a link: https, http, mailto, or a page on this site.
- A line starting with `>` is a pull quote.
- `## ` makes a subheading.
- `[photo 2]` on its own line places that section's photo 2 there. Photos the text doesn't place appear after it.

The editor's buttons (Bold, Italic, Link, Pull quote, Subheading, Place a photo) type these for you. No HTML is ever read: the text is turned into page elements directly, so nothing can be injected.

## Photos

- **Taking a photo in:** choose a JPEG, PNG or WebP. The browser redraws it at up to 2400 px as a JPEG, which leaves behind the camera's location, device and time. It is uploaded under a random name to the **private** bucket `story-images`.
- **Who can see a photo:** visitors can open it, through a one-hour signed link, only while the published story uses it. A photo in a draft stays private.
- **Description:** each photo has a description for screen readers. Publishing asks before going live with photos that have none.
- **Removing:** removing a photo takes it off the story but leaves the file in the bucket, which is harmless while the story doesn't use it. Delete old files from the Supabase dashboard if you want them gone.

## Where it's linked

- **On the About page:** a footer link "Our story" and a line under the closing call to action. Both stay hidden until a story is published (`js/story-link.js`).
- **Not in the main navigation:** the spec says the page shouldn't dominate.

## How it works

- **The database:** `supabase/story.sql` holds one row, `site_story` (`draft`, `published` and their times).
  - The table is readable and writable only by platform admins (row-level security, `story_can_edit()`), and the browser can write only the draft.
  - `story_publish()` and `story_unpublish()` check the caller.
  - Visitors get the published copy through `story_published()` and never the draft.
- **`js/story-common.js`:** the blank story, `normalize()`, the formatter, link checks, which sections show, and the renderer.
- **`js/story.js`:** the public page. **`js/story-edit.js`:** the editor.
- **Pages and styles:** `our-story/index.html` and `admin/story/index.html` (noindex). Styles are in `css/story.css`.

## Tests

```
node scripts/test-story.mjs   # 34 checks: blank model, normalizing, hidden sections, link safety, formatter, SQL rules, pages
```

A browser check with sample text in a scratch harness, never saved to the site, passed 14/14. It covered all six sections rendering, the formatting elements, no sideways scroll at 1280 and 390 px, the empty state, a non-admin refused by the editor, saving (⌘S), unsaved status, the Bold button, publishing, and no page errors. It hasn't been run against the live database: that waits until `story.sql` is run.
