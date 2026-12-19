// Shows the links to Our Story ([data-story-link], hidden in the HTML) once
// a story is published (story_published() in supabase/story.sql), so no
// visitor follows a link to an empty page.
(function () {
  'use strict';
  function go() {
    var links = document.querySelectorAll('[data-story-link]'), A = window.MathleteAuth;
    if (!links.length || !A || !A.configured) return;
    A.client().then(function (c) { return c.rpc('story_published'); }).then(function (r) {
      if (r && !r.error && r.data && r.data.story) links.forEach(function (a) { a.hidden = false; });
    }).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
