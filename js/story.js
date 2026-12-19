// Our Story, the public page (our-story/). Shows the PUBLISHED story only,
// through story_published() (supabase/story.sql): the draft never reaches a
// visitor. An admin who opens ?preview sees the saved draft instead, under a
// banner; for anyone else ?preview changes nothing.
(function () {
  'use strict';
  var S = window.MathleteStory, root = document.getElementById('story');
  if (!S || !root) return;
  var el = S.el;
  var preview = /[?&]preview\b/.test(location.search);

  function put(nodes) { root.replaceChildren(); [].concat(nodes).forEach(function (n) { if (n) root.appendChild(n); }); root.setAttribute('aria-busy', 'false'); }
  function quiet(text) {
    put(el('section', { class: 'st-empty' }, el('div', { class: 'wrap' }, el('h1', { class: 'st-h2' }, 'Our story'), el('p', null, text),
      el('p', null, el('a', { href: 'about.html', class: 'read-link' }, 'Read about Mathlete')))));
  }
  function auth() { return window.MathleteAuth; }

  function load() {
    if (!auth() || !auth().configured) return quiet('This page isn’t available right now.');
    auth().client().then(function (c) {
      var get = preview
        ? c.rpc('story_can_edit').then(function (r) {
            if (r.data !== true) { preview = false; return c.rpc('story_published').then(pub); }
            return c.from('site_story').select('draft, draft_saved_at').eq('id', 'main').maybeSingle().then(function (q) {
              if (q.error) throw q.error;
              return { story: q.data ? q.data.draft : {}, savedAt: q.data && q.data.draft_saved_at, draft: true };
            });
          })
        : c.rpc('story_published').then(pub);
      return get.then(function (got) {
        var s = S.normalize(got && got.story);
        if (!got || !S.anything(s)) return quiet(got && got.draft ? 'Your draft is empty so far. Write something in the editor, save it, and preview again.' : 'This page is being written. Check back soon.');
        return S.photoUrls(c, s).then(function (urls) {
          var nodes = S.render(s, urls);
          if (got.draft) nodes.unshift(el('div', { class: 'st-preview', role: 'status' }, el('div', { class: 'wrap' },
            el('strong', null, 'Preview of your saved draft. '), 'Visitors can’t see this until you publish it. ',
            el('a', { href: 'admin/story/' }, 'Back to the editor'))));
          put(nodes);
          if (got.draft) document.title = 'Preview: Our Story | Mathlete';
        });
      });
    }).catch(function () { quiet('The story couldn’t be loaded. Please try again in a moment.'); });
  }
  function pub(r) { if (r.error) throw r.error; return r.data ? { story: r.data.story, publishedAt: r.data.published_at } : null; }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load); else load();
})();
