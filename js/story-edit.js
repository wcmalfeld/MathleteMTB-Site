// Our Story, the editor (admin/story/). Platform admins write the founder's
// story here, save it as a draft, preview it, and publish it to our-story/.
// supabase/story.sql enforces who may do this; the checks here only decide
// what to show. product-specs/FounderStory.md, docs/OUR-STORY.md.
//
// Photos are re-drawn in the browser before upload (at most 2400 px, JPEG),
// which also drops the camera's metadata: location, device and time. They go
// to the private bucket `story-images` under a random name.
(function () {
  'use strict';
  var S = window.MathleteStory, root = document.getElementById('editor');
  if (!S || !root) return;
  var el = S.el;
  var client = null, state = S.blank(), saved = '', published = null, rowExists = false, savedAt = null, publishedAt = null;
  var busy = false, autosave = null, thumbs = {};
  var statusBox = el('p', { class: 'se-status', role: 'status', 'aria-live': 'polite' });

  // ---------- paths into the story ----------
  function get(path) { return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, state); }
  function set(path, v) { var ks = path.split('.'), o = state; ks.slice(0, -1).forEach(function (k) { o = o[k]; }); o[ks[ks.length - 1]] = v; changed(); }
  function json(s) { return JSON.stringify(S.normalize(s)); }
  function dirty() { return json(state) !== saved; }
  function changed() { showStatus(); clearTimeout(autosave); autosave = setTimeout(function () { if (dirty() && !busy) save(); }, 20000); }

  // ---------- status ----------
  function when(t) { return t ? new Date(t).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : ''; }
  function showStatus(text, kind) {
    var k = kind, t = text;
    if (!t) {
      if (dirty()) { k = 'unsaved'; t = 'Unsaved changes'; }
      else if (published && json(published) === saved) { k = 'published'; t = 'Published ' + when(publishedAt) + '. The public page shows this version.'; }
      else if (published) { k = 'saved'; t = 'Draft saved ' + when(savedAt) + '. It has changes the public page doesn’t show yet: publish to update it.'; }
      else if (rowExists) { k = 'saved'; t = 'Draft saved ' + when(savedAt) + '. Not published yet: the public page is empty.'; }
      else { k = 'saved'; t = 'Nothing saved yet.'; }
    }
    statusBox.className = 'se-status se-status--' + k;
    statusBox.textContent = t;
    unpublishBtn.hidden = !published;
  }

  // ---------- saving and publishing ----------
  function save() {
    if (busy) return Promise.resolve(false);
    busy = true; clearTimeout(autosave);
    var body = S.normalize(state), text = JSON.stringify(body);
    showStatus('Saving…', 'saving');
    var q = rowExists ? client.from('site_story').update({ draft: body }).eq('id', 'main') : client.from('site_story').insert({ id: 'main', draft: body });
    return q.select('draft_saved_at').single().then(function (r) {
      busy = false;
      if (r.error) { showStatus('Couldn’t save: ' + r.error.message + ' Your changes are still here; try again.', 'error'); return false; }
      rowExists = true; saved = text; savedAt = r.data.draft_saved_at; showStatus(); return true;
    }, function () { busy = false; showStatus('Couldn’t save: the connection failed. Your changes are still here; try again.', 'error'); return false; });
  }
  function missingAlt() {
    var n = 0;
    (function walk(v) { if (Array.isArray(v)) return v.forEach(walk); if (v && typeof v === 'object') { if (v.image && !S.has(v.alt)) n++; Object.keys(v).forEach(function (k) { walk(v[k]); }); } })(state);
    return n;
  }
  function publish() {
    var s = S.normalize(state);
    if (!S.anything(s)) { showStatus('There’s nothing to publish yet: write at least one section first.', 'error'); return; }
    var n = missingAlt();
    if (n && !confirm(n + (n === 1 ? ' photo has' : ' photos have') + ' no description. Screen readers read the description to people who can’t see the photo. Publish anyway?')) return;
    if (S.has(s.closing.buttonText) && !S.button(s.closing)) { showStatus('The closing button’s address isn’t a valid link (use https://…, mailto:… or a page on this site, like tutoring.html). Fix it or clear the button text, then publish.', 'error'); return; }
    (dirty() ? save() : Promise.resolve(true)).then(function (ok) {
      if (!ok) return;
      busy = true; showStatus('Publishing…', 'saving');
      client.rpc('story_publish').then(function (r) {
        busy = false;
        if (r.error) return showStatus('Couldn’t publish: ' + r.error.message, 'error');
        published = JSON.parse(saved); publishedAt = r.data; showStatus();
      }, function () { busy = false; showStatus('Couldn’t publish: the connection failed.', 'error'); });
    });
  }
  function unpublish() {
    if (!confirm('Take the Our Story page down? Your draft is kept, and you can publish again at any time.')) return;
    client.rpc('story_unpublish').then(function (r) {
      if (r.error) return showStatus('Couldn’t unpublish: ' + r.error.message, 'error');
      published = null; publishedAt = null; showStatus();
    });
  }
  function preview() {
    var tab = window.open('', '_blank');
    (dirty() ? save() : Promise.resolve(true)).then(function (ok) {
      if (!ok) { if (tab) tab.close(); return; }
      if (tab) tab.location.href = 'our-story/?preview'; else location.href = 'our-story/?preview';
    });
  }

  // ---------- fields ----------
  var uid = 0;
  function fid() { return 'se-f' + (++uid); }
  function help(t) { return t ? el('p', { class: 'se-help' }, t) : null; }
  function text(label, path, o) {
    o = o || {}; var id = fid();
    var input = el('input', { id: id, type: o.type || 'text', class: 'se-input', value: get(path) || '', maxlength: o.max || 200, placeholder: o.placeholder || null, autocomplete: 'off',
      oninput: function () { set(path, input.value); } });
    return el('div', { class: 'se-field' }, el('label', { for: id }, label), help(o.help), input);
  }
  // A long-text box with formatting buttons. photos: the section's photo list path, for [photo n].
  function area(label, path, o) {
    o = o || {}; var id = fid();
    var ta = el('textarea', { id: id, class: 'se-area', rows: o.rows || 8, maxlength: o.max || 40000, oninput: function () { set(path, ta.value); } });
    ta.value = get(path) || '';
    function wrap(before, after, fallback) {
      var a = ta.selectionStart, b = ta.selectionEnd, sel = ta.value.slice(a, b) || fallback;
      ta.setRangeText(before + sel + after, a, b, 'end');
      if (!ta.value.slice(a, b)) { ta.selectionStart = a + before.length; ta.selectionEnd = a + before.length + sel.length; }
      ta.focus(); set(path, ta.value);
    }
    function line(prefix) {
      var a = ta.selectionStart, start = ta.value.lastIndexOf('\n', a - 1) + 1;
      ta.setRangeText(prefix, start, start, 'end'); ta.focus(); set(path, ta.value);
    }
    function block(t) {
      var a = ta.selectionStart, pre = a && ta.value[a - 1] !== '\n' ? '\n\n' : '';
      ta.setRangeText(pre + t + '\n\n', a, ta.selectionEnd, 'end'); ta.focus(); set(path, ta.value);
    }
    var tools = [['Bold', function () { wrap('**', '**', 'bold words'); }], ['Italic', function () { wrap('*', '*', 'italic words'); }],
      ['Link', function () { var u = prompt('The link’s address (https://…, mailto:… or a page on this site):', 'https://'); if (u === null) return; if (!S.safeUrl(u)) { alert('That address can’t be used as a link.'); return; } wrap('[', '](' + u.trim() + ')', 'link words'); }],
      ['Pull quote', function () { line('> '); }], ['Subheading', function () { line('## '); }]];
    if (o.photos) tools.push(['Place a photo', function () {
      var n = (get(o.photos) || []).filter(S.hasPhoto).length;
      if (!n) { alert('Add a photo to this section first (below), then place it.'); return; }
      var k = prompt('Which photo? (1 to ' + n + ')', '1'); if (k === null) return;
      k = parseInt(k, 10); if (!(k >= 1 && k <= n)) return;
      block('[photo ' + k + ']');
    }]);
    return el('div', { class: 'se-field' }, el('label', { for: id }, label), help(o.help),
      el('div', { class: 'se-tools', role: 'toolbar', 'aria-label': 'Formatting for ' + label, 'aria-controls': id }, tools.map(function (t) { return el('button', { type: 'button', class: 'se-tool', onclick: t[1] }, t[0]); })),
      ta, el('p', { class: 'se-hint' }, 'A blank line starts a new paragraph.'));
  }

  // ---------- photos ----------
  function thumbUrl(path) {
    if (!path) return Promise.resolve(null);
    if (thumbs[path]) return Promise.resolve(thumbs[path]);
    return client.storage.from(S.BUCKET).createSignedUrl(path, 3600).then(function (r) { return (thumbs[path] = r.data && r.data.signedUrl) || null; }, function () { return null; });
  }
  function readImage(file) {
    if (window.createImageBitmap) return createImageBitmap(file).catch(function () { return viaImg(file); });
    return viaImg(file);
  }
  function viaImg(file) {
    return new Promise(function (ok, no) { var u = URL.createObjectURL(file), im = new Image(); im.onload = function () { ok(im); }; im.onerror = function () { URL.revokeObjectURL(u); no(new Error('unreadable')); }; im.src = u; });
  }
  // Re-draw the photo: at most 2400 px on its long side, JPEG. Drawing it afresh leaves the camera's metadata (GPS, device) behind.
  function prepare(file) {
    return readImage(file).then(function (img) {
      var w = img.width, h = img.height, k = Math.min(1, 2400 / Math.max(w, h)), cw = Math.max(1, Math.round(w * k)), ch = Math.max(1, Math.round(h * k));
      var cv = document.createElement('canvas'); cv.width = cw; cv.height = ch; cv.getContext('2d').drawImage(img, 0, 0, cw, ch);
      return new Promise(function (ok, no) { cv.toBlob(function (b) { b ? ok(b) : no(new Error('encode')); }, 'image/jpeg', 0.86); });
    });
  }
  function newName() {
    var r = window.crypto && crypto.randomUUID ? crypto.randomUUID() : (Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12));
    return r.toLowerCase() + '.jpg';
  }
  // One photo slot (path of an object { image, alt, caption }).
  function photoField(label, path, o) {
    o = o || {};
    var box = el('div', { class: 'se-photo' }), note = el('p', { class: 'se-help', role: 'status', 'aria-live': 'polite' });
    function draw() {
      var p = get(path), file = el('input', { type: 'file', accept: 'image/jpeg,image/png,image/webp', class: 'se-file', 'aria-label': (p.image ? 'Replace ' : 'Choose ') + label.toLowerCase() });
      file.addEventListener('change', function () {
        var f = file.files && file.files[0]; if (!f) return;
        if (f.size > 40 * 1024 * 1024) { note.textContent = 'That file is over 40 MB. Choose a smaller one.'; return; }
        note.textContent = 'Preparing and uploading…';
        prepare(f).then(function (blob) {
          if (blob.size > 8 * 1024 * 1024) throw new Error('big');
          var name = newName();
          return client.storage.from(S.BUCKET).upload(name, blob, { contentType: 'image/jpeg', cacheControl: '3600', upsert: false }).then(function (r) {
            if (r.error) throw r.error;
            var cur = get(path); set(path, { image: name, alt: cur.alt || '', caption: cur.caption || '' });
            note.textContent = 'Uploaded. Add a description below, then save.'; draw();
          });
        }).catch(function (e) { note.textContent = e && e.message === 'unreadable' ? 'This browser can’t read that file. Use a JPEG, PNG or WebP (on an iPhone, choose “Most Compatible” or export as JPEG).' : 'The upload failed' + (e && e.message && e.message.length < 120 ? ': ' + e.message : '') + '. Try again.'; });
      });
      var img = el('img', { class: 'se-thumb', alt: '' }), idA = fid(), idC = fid();
      if (p.image) thumbUrl(p.image).then(function (u) { if (u) img.src = u; });
      var alt = el('input', { id: idA, class: 'se-input', value: p.alt || '', maxlength: 300, oninput: function () { var c = get(path); c.alt = alt.value; changed(); } });
      var cap = el('input', { id: idC, class: 'se-input', value: p.caption || '', maxlength: 300, oninput: function () { var c = get(path); c.caption = cap.value; changed(); } });
      S.fill(box, 
        el('div', { class: 'se-photo-row' }, p.image ? img : el('div', { class: 'se-thumb se-thumb--empty', 'aria-hidden': 'true' }, 'No photo'),
          el('div', { class: 'se-photo-ctl' }, el('p', { class: 'se-photo-label' }, label), help(o.help), file,
            p.image ? el('button', { type: 'button', class: 'se-tool', onclick: function () { set(path, S.photo()); draw(); } }, 'Remove photo') : null, note)),
        p.image ? el('div', { class: 'se-photo-meta' },
          el('div', { class: 'se-field' }, el('label', { for: idA }, 'Description (for screen readers)'), help('What the photo shows, in a sentence.'), alt),
          el('div', { class: 'se-field' }, el('label', { for: idC }, 'Caption (optional, shown under the photo)'), cap)) : null);
    }
    draw();
    return box;
  }
  // A list of photos (path of an array), numbered so the text can place them with [photo n].
  function photoList(label, path) {
    var box = el('div', { class: 'se-list' });
    function draw() {
      var a = get(path);
      S.fill(box, el('p', { class: 'se-photo-label' }, label), help('Up to ' + S.MAX_PHOTOS + '. Photos you don’t place in the text with “Place a photo” are shown after it.'),
        a.map(function (_, i) {
          return el('div', { class: 'se-item' }, el('p', { class: 'se-item-h' }, 'Photo ' + (i + 1)), photoField('Photo ' + (i + 1), path + '.' + i),
            el('div', { class: 'se-item-ctl' },
              i > 0 ? el('button', { type: 'button', class: 'se-tool', onclick: function () { move(a, i, -1); } }, 'Move up') : null,
              i < a.length - 1 ? el('button', { type: 'button', class: 'se-tool', onclick: function () { move(a, i, 1); } }, 'Move down') : null,
              el('button', { type: 'button', class: 'se-tool', onclick: function () { a.splice(i, 1); changed(); draw(); } }, 'Remove this slot')));
        }),
        a.length < S.MAX_PHOTOS ? el('button', { type: 'button', class: 'st-btn st-btn--ghost se-add', onclick: function () { a.push(S.photo()); changed(); draw(); } }, 'Add a photo') : null);
    }
    function move(a, i, d) { var x = a[i]; a[i] = a[i + d]; a[i + d] = x; changed(); draw(); }
    draw();
    return box;
  }
  function milestones(label, path) {
    var box = el('div', { class: 'se-list' });
    function draw() {
      var a = get(path);
      S.fill(box, el('p', { class: 'se-photo-label' }, label), help('Optional. Each entry has a date or stage, a short title and a sentence or two. Up to ' + S.MAX_MILESTONES + '.'),
        a.map(function (m, i) {
          var p = path + '.' + i;
          return el('div', { class: 'se-item se-item--ms' }, el('p', { class: 'se-item-h' }, 'Entry ' + (i + 1)),
            text('When', p + '.when', { max: 60 }), text('Title', p + '.title', { max: 160 }),
            (function () { var id = fid(), t = el('textarea', { id: id, class: 'se-area se-area--short', rows: 2, maxlength: 1000, oninput: function () { set(p + '.text', t.value); } }); t.value = m.text; return el('div', { class: 'se-field' }, el('label', { for: id }, 'Text'), t); })(),
            el('div', { class: 'se-item-ctl' },
              i > 0 ? el('button', { type: 'button', class: 'se-tool', onclick: function () { var x = a[i]; a[i] = a[i - 1]; a[i - 1] = x; changed(); draw(); } }, 'Move up') : null,
              el('button', { type: 'button', class: 'se-tool', onclick: function () { a.splice(i, 1); changed(); draw(); } }, 'Remove')));
        }),
        a.length < S.MAX_MILESTONES ? el('button', { type: 'button', class: 'st-btn st-btn--ghost se-add', onclick: function () { a.push(S.milestone()); changed(); draw(); } }, 'Add an entry') : null);
    }
    draw();
    return box;
  }
  function panel(n, title, purpose, prompts, body) {
    return el('section', { class: 'se-panel', 'aria-labelledby': 'se-p' + n },
      el('h2', { class: 'se-panel-h', id: 'se-p' + n }, el('span', { class: 'se-num' }, n), ' ', title),
      el('p', { class: 'se-purpose' }, purpose),
      prompts ? el('details', { class: 'se-prompts' }, el('summary', null, 'Things you might write about'), el('ul', null, prompts.map(function (t) { return el('li', null, t); }))) : null,
      body);
  }

  // ---------- the form ----------
  var unpublishBtn = el('button', { type: 'button', class: 'st-btn st-btn--ghost', onclick: unpublish, hidden: true }, 'Unpublish');
  function form() {
    return [
      panel(1, 'Opening', 'The first thing visitors read: a headline and a short introduction to the story. Shown at the top of the page.', null, [
        text('Headline', 'hero.headline', { max: 200 }),
        area('Introduction', 'hero.intro', { rows: 4, max: 3000 }),
        text('Pull quote (optional)', 'hero.quote', { max: 400, help: 'A short line shown large beside the introduction.' }),
        photoField('Opening photo (optional)', 'hero.photo', { help: 'A strong, real photo: riding, the outdoors, or you.' })]),
      panel(2, 'Meet the founder', 'Who you are. This is personal, not a staff profile.', ['Your background and where you grew up', 'Education and work', 'Riding, racing and other sports', 'Teaching, coaching or tutoring', 'Anything else that led to Mathlete'], [
        text('Name', 'founder.name', { max: 120 }), text('Title or short description', 'founder.title', { max: 200 }),
        area('Biography', 'founder.bio', { rows: 12, photos: 'founder.photos' }),
        photoField('Portrait (optional)', 'founder.photo'), photoList('More photos (optional)', 'founder.photos')]),
      panel(3, 'How Mathlete started', 'The origin story. There’s room here for a long narrative, with photos between paragraphs and the odd pull quote.', ['Where the original idea came from', 'What made you question the usual way of teaching', 'Why passionate students deserve a different kind of learning', 'How mountain biking became the starting point', 'What took the idea from a thought to Mathlete'], [
        text('Section headline', 'origin.heading', { max: 200 }),
        area('The story', 'origin.body', { rows: 18, photos: 'origin.photos' }),
        photoList('Photos (optional)', 'origin.photos'), milestones('Timeline (optional)', 'origin.milestones')]),
      panel(4, 'What we believe', 'The ideas that make Mathlete different, in your words. Up to five statements, each with a short heading and a paragraph.', null, [
        text('Section headline', 'beliefs.heading', { max: 200 }),
        area('Main philosophy (optional)', 'beliefs.intro', { rows: 5, max: 4000 }),
        el('div', { class: 'se-beliefs' }, [0, 1, 2, 3, 4].map(function (i) {
          var p = 'beliefs.items.' + i;
          return el('fieldset', { class: 'se-item' }, el('legend', null, 'Statement ' + (i + 1)),
            text('Heading', p + '.heading', { max: 160 }), area('Paragraph', p + '.body', { rows: 4, max: 3000 }), photoField('Image (optional)', p + '.photo'));
        }))]),
      panel(5, 'Where we’re going', 'Where Mathlete is headed, with Mathlete MTB as the starting point. Keep the focus on the work being done now.', ['Interest-driven learning beyond mountain biking', 'Other sports and passions', 'Connecting academic ideas to real experiences', 'Problem-solving skills that carry over', 'A more personal, engaging way to learn'], [
        text('Section headline', 'future.heading', { max: 200 }),
        area('The vision', 'future.body', { rows: 10, max: 20000, photos: null }),
        photoField('Photo (optional)', 'future.photo'), milestones('Future milestones (optional)', 'future.milestones')]),
      panel(6, 'Closing', 'A personal last word and one clear next step.', null, [
        text('Headline', 'closing.headline', { max: 200 }), area('Message', 'closing.message', { rows: 5, max: 4000 }),
        text('Button text (optional)', 'closing.buttonText', { max: 60 }),
        text('Button link', 'closing.buttonUrl', { max: 500, placeholder: 'tutoring.html', help: 'A page on this site (for example classes/, tutoring.html or book.html) or a full https:// address. The button shows only when both are filled.' })])
    ];
  }

  function draw(row) {
    state = S.normalize(row ? row.draft : null);
    saved = json(state); rowExists = !!row; savedAt = row && row.draft_saved_at; publishedAt = row && row.published_at;
    published = row && row.published ? S.normalize(row.published) : null;
    S.fill(root, 
      el('div', { class: 'se-bar' }, statusBox, el('div', { class: 'se-actions' },
        el('button', { type: 'button', class: 'st-btn st-btn--ghost', onclick: function () { save(); } }, 'Save draft'),
        el('button', { type: 'button', class: 'st-btn st-btn--ghost', onclick: preview }, 'Preview'),
        el('button', { type: 'button', class: 'st-btn st-btn--primary', onclick: publish }, 'Publish'), unpublishBtn)),
      el('p', { class: 'se-help se-intro' }, 'Every field is optional: sections you leave empty don’t appear on the page. Your work saves on its own a little after you stop typing, and with Save draft (or Ctrl/⌘ + S). Visitors see only what you publish. ',
        el('a', { href: 'our-story/', target: '_blank', rel: 'noopener' }, 'Open the public page')),
      el('div', { class: 'se-form' }, form()));
    showStatus();
  }

  function denied(text) {
    S.fill(root, el('div', { class: 'se-denied' }, el('p', null, text),
      el('p', null, el('a', { class: 'st-btn st-btn--primary', href: 'login.html?next=' + encodeURIComponent('admin/story/') }, 'Log in'))));
  }

  function start() {
    var A = window.MathleteAuth;
    if (!A || !A.configured) return denied('The editor isn’t available: the site isn’t connected to its database.');
    A.client().then(function (c) {
      client = c;
      return c.rpc('story_can_edit').then(function (r) {
        if (r.data !== true) return denied('This editor is for Mathlete’s site admins. Log in with an admin account to write the story.');
        return c.from('site_story').select('draft, published, draft_saved_at, published_at').eq('id', 'main').maybeSingle().then(function (q) {
          if (q.error) throw q.error;
          draw(q.data);
        });
      });
    }).catch(function (e) { S.fill(root, el('p', { class: 'se-status se-status--error' }, 'The editor couldn’t load' + (e && e.message ? ': ' + String(e.message).replace(/\.$/, '') : '') + '. If the story tables haven’t been set up, run supabase/story.sql.')); });
  }

  document.addEventListener('keydown', function (e) { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's' && client && root.querySelector('.se-bar')) { e.preventDefault(); save(); } });
  window.addEventListener('beforeunload', function (e) { if (client && dirty()) { e.preventDefault(); e.returnValue = ''; } });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
