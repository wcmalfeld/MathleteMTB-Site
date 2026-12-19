// Our Story: the shared pieces of the public page (our-story/) and the
// editor (admin/story/). product-specs/FounderStory.md, docs/OUR-STORY.md.
//
// The story is one JSON object (blank()). Every text field starts empty:
// the words are the founder's, never the site's. Data comes from
// supabase/story.sql, which decides who sees what; nothing here is a
// security check.
//
// Long text uses a small formatting language, turned straight into elements
// (no HTML is ever parsed, so nothing can be injected):
//   a blank line          a new paragraph
//   **bold**  *italic*    bold and italic
//   [words](address)      a link: https://, http://, mailto: or a page on this site
//   > words               a pull quote (one or more lines starting with >)
//   ## words              a subheading
//   [photo 2]             on its own line: the section's photo 2, placed there
// A section's photos that the text doesn't place are shown after the text.
(function (root) {
  'use strict';

  var MAX_PHOTOS = 6, MAX_BELIEFS = 5, MAX_MILESTONES = 12;

  function photo() { return { image: '', alt: '', caption: '' }; }
  function milestone() { return { when: '', title: '', text: '' }; }
  function belief() { return { heading: '', body: '', photo: photo() }; }

  // The empty story: the shape of everything the editor saves.
  function blank() {
    return {
      v: 1,
      hero: { headline: '', intro: '', quote: '', photo: photo() },
      founder: { name: '', title: '', bio: '', photo: photo(), photos: [] },
      origin: { heading: '', body: '', photos: [], milestones: [] },
      beliefs: { heading: '', intro: '', items: [belief(), belief(), belief(), belief(), belief()] },
      future: { heading: '', body: '', photo: photo(), milestones: [] },
      closing: { headline: '', message: '', buttonText: '', buttonUrl: '' }
    };
  }

  // Bring any saved object into the current shape (missing fields blank,
  // unknown fields dropped, every value a string of bounded length).
  function str(v, max) { return typeof v === 'string' ? v.slice(0, max || 20000) : ''; }
  function normPhoto(p) { p = p || {}; return { image: /^[a-z0-9-]{8,80}\.jpg$/.test(p.image || '') ? p.image : '', alt: str(p.alt, 300), caption: str(p.caption, 300) }; }
  function normMilestone(m) { m = m || {}; return { when: str(m.when, 60), title: str(m.title, 160), text: str(m.text, 1000) }; }
  function list(a, max, f) { return (Array.isArray(a) ? a : []).slice(0, max).map(f); }
  function normalize(s) {
    s = s && typeof s === 'object' ? s : {};
    var h = s.hero || {}, f = s.founder || {}, o = s.origin || {}, b = s.beliefs || {}, u = s.future || {}, c = s.closing || {};
    var items = list(b.items, MAX_BELIEFS, function (x) { x = x || {}; return { heading: str(x.heading, 160), body: str(x.body, 3000), photo: normPhoto(x.photo) }; });
    while (items.length < MAX_BELIEFS) items.push(belief());
    return {
      v: 1,
      hero: { headline: str(h.headline, 200), intro: str(h.intro, 3000), quote: str(h.quote, 400), photo: normPhoto(h.photo) },
      founder: { name: str(f.name, 120), title: str(f.title, 200), bio: str(f.bio), photo: normPhoto(f.photo), photos: list(f.photos, MAX_PHOTOS, normPhoto) },
      origin: { heading: str(o.heading, 200), body: str(o.body, 40000), photos: list(o.photos, MAX_PHOTOS, normPhoto), milestones: list(o.milestones, MAX_MILESTONES, normMilestone) },
      beliefs: { heading: str(b.heading, 200), intro: str(b.intro, 4000), items: items },
      future: { heading: str(u.heading, 200), body: str(u.body), photo: normPhoto(u.photo), milestones: list(u.milestones, MAX_MILESTONES, normMilestone) },
      closing: { headline: str(c.headline, 200), message: str(c.message, 4000), buttonText: str(c.buttonText, 60), buttonUrl: str(c.buttonUrl, 500) }
    };
  }

  // ---------- what counts as filled ----------
  function has(t) { return typeof t === 'string' && t.trim() !== ''; }
  function hasPhoto(p) { return !!(p && p.image); }
  function hasMilestone(m) { return has(m.when) || has(m.title) || has(m.text); }
  function beliefFilled(x) { return has(x.heading) || has(x.body) || hasPhoto(x.photo); }
  // Which sections a visitor would see. A section shows when it has any words or photos of its own;
  // the closing button needs both its words and a safe address.
  function sections(s) {
    return {
      hero: has(s.hero.headline) || has(s.hero.intro) || has(s.hero.quote) || hasPhoto(s.hero.photo),
      founder: has(s.founder.name) || has(s.founder.title) || has(s.founder.bio) || hasPhoto(s.founder.photo) || s.founder.photos.some(hasPhoto),
      origin: has(s.origin.heading) || has(s.origin.body) || s.origin.photos.some(hasPhoto) || s.origin.milestones.some(hasMilestone),
      beliefs: has(s.beliefs.heading) || has(s.beliefs.intro) || s.beliefs.items.some(beliefFilled),
      future: has(s.future.heading) || has(s.future.body) || hasPhoto(s.future.photo) || s.future.milestones.some(hasMilestone),
      closing: has(s.closing.headline) || has(s.closing.message) || button(s.closing) !== null
    };
  }
  function anything(s) { var x = sections(s); return Object.keys(x).some(function (k) { return x[k]; }); }
  // Every stored photo path in the story (the page asks for signed links to these).
  function photoPaths(s) {
    var out = [];
    (function walk(v) {
      if (Array.isArray(v)) return v.forEach(walk);
      if (v && typeof v === 'object') Object.keys(v).forEach(function (k) { if (k === 'image' && typeof v[k] === 'string' && v[k]) out.push(v[k]); else walk(v[k]); });
    })(s);
    return out.filter(function (p, i) { return out.indexOf(p) === i; });
  }

  // ---------- links ----------
  // https, http and mailto anywhere; otherwise a page on this site (no scheme, no //host).
  function safeUrl(u) {
    u = String(u || '').trim();
    if (!u) return null;
    if (/^(https?:\/\/[^\s<>"]+|mailto:[^\s<>"]+)$/i.test(u)) return u;
    if (/^[a-z][a-z0-9+.-]*:/i.test(u) || /^\/\//.test(u) || /[\s<>"\\]/.test(u)) return null;
    return u;
  }
  function button(c) { var url = safeUrl(c.buttonUrl); return has(c.buttonText) && url ? { text: c.buttonText.trim(), url: url } : null; }

  // ---------- the formatting language, parsed without the DOM ----------
  // inline(text) -> [ 'text' | {b: [...]} | {i: [...]} | {a: url, c: [...]} ]
  function inline(t) {
    var out = [], re = /\*\*([\s\S]+?)\*\*|\*([^*\s][^*]*?)\*|\[([^\]]+)\]\(([^)\s]+)\)/g, last = 0, m;
    while ((m = re.exec(t))) {
      if (m.index > last) out.push(t.slice(last, m.index));
      if (m[1] !== undefined) out.push({ b: inline(m[1]) });
      else if (m[2] !== undefined) out.push({ i: inline(m[2]) });
      else { var url = safeUrl(m[4]); out.push(url ? { a: url, c: inline(m[3]) } : m[0]); }
      last = re.lastIndex;
    }
    if (last < t.length) out.push(t.slice(last));
    return out;
  }
  // blocks(text) -> [ {p: inline} | {q: inline} | {h: inline} | {photo: n} ]
  function blocks(src) {
    var lines = String(src || '').replace(/\r\n?/g, '\n').split('\n'), out = [], para = [], i = 0, m;
    function flush() { if (para.length) { out.push({ p: inline(para.join(' ')) }); para = []; } }
    while (i < lines.length) {
      var t = lines[i].trim();
      if (!t) { flush(); i++; continue; }
      if ((m = /^\[photo\s+(\d{1,2})\]$/i.exec(t))) { flush(); out.push({ photo: +m[1] }); i++; continue; }
      if ((m = /^#{2,3}\s+(.+)$/.exec(t))) { flush(); out.push({ h: inline(m[1]) }); i++; continue; }
      if (/^>/.test(t)) {
        flush(); var q = [];
        while (i < lines.length && /^>/.test(lines[i].trim())) { q.push(lines[i].trim().replace(/^>\s?/, '')); i++; }
        out.push({ q: inline(q.join(' ')) });
        continue;
      }
      para.push(t); i++;
    }
    flush();
    return out;
  }

  var api = { blank: blank, normalize: normalize, sections: sections, anything: anything, photoPaths: photoPaths, safeUrl: safeUrl, button: button,
    inline: inline, blocks: blocks, has: has, hasPhoto: hasPhoto, hasMilestone: hasMilestone, beliefFilled: beliefFilled, photo: photo, milestone: milestone,
    MAX_PHOTOS: MAX_PHOTOS, MAX_BELIEFS: MAX_BELIEFS, MAX_MILESTONES: MAX_MILESTONES, BUCKET: 'story-images' };

  // ---------- the DOM (browser only) ----------
  if (root.document) {
    var el = function (tag, attrs) {
      var n = document.createElement(tag);
      if (attrs) Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') n.className = v;
        else if (k === 'text') n.textContent = v;
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') n.addEventListener(k.slice(2), v);
        else n.setAttribute(k, v === true ? '' : v);
      });
      for (var i = 2; i < arguments.length; i++) addTo(n, arguments[i]);
      return n;
    };
    var addTo = function (n, c) {
      if (c === null || c === undefined || c === false) return;
      if (Array.isArray(c)) return c.forEach(function (x) { addTo(n, x); });
      n.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
    };
    var external = function (url) { return /^https?:\/\//i.test(url) && url.indexOf(location.origin) !== 0; };
    var inl = function (parts) {
      return parts.map(function (x) {
        if (typeof x === 'string') return x;
        if (x.b) return el('strong', null, inl(x.b));
        if (x.i) return el('em', null, inl(x.i));
        return el('a', { href: x.a, rel: external(x.a) ? 'noopener' : null, target: external(x.a) ? '_blank' : null }, inl(x.c));
      });
    };
    // A photo figure. urls maps stored paths to signed links; a photo without a link is left out.
    var figure = function (p, urls, cls) {
      if (!hasPhoto(p) || !urls[p.image]) return null;
      return el('figure', { class: 'st-fig' + (cls ? ' ' + cls : '') },
        el('img', { src: urls[p.image], alt: p.alt || '', loading: 'lazy', decoding: 'async' }),
        has(p.caption) ? el('figcaption', null, p.caption) : null);
    };
    // Long text with its section's photos: placed ones where [photo n] says, the rest after.
    var prose = function (text, photos, urls) {
      var used = {}, out = blocks(text).map(function (b) {
        if (b.p) return el('p', null, inl(b.p));
        if (b.h) return el('h3', { class: 'st-sub' }, inl(b.h));
        if (b.q) return el('blockquote', { class: 'st-pull' }, el('p', null, inl(b.q)));
        var p = (photos || [])[b.photo - 1]; used[b.photo - 1] = true;
        return figure(p, urls, 'st-fig--inline');
      });
      var rest = (photos || []).filter(function (p, i) { return !used[i] && hasPhoto(p) && urls[p.image]; });
      return el('div', { class: 'st-prose' }, out, rest.length ? el('div', { class: 'st-strip' + (rest.length === 1 ? ' st-strip--one' : '') }, rest.map(function (p) { return figure(p, urls); })) : null);
    };
    var timeline = function (ms) {
      ms = ms.filter(hasMilestone);
      if (!ms.length) return null;
      return el('ol', { class: 'st-timeline' }, ms.map(function (m) {
        return el('li', null, has(m.when) ? el('span', { class: 'st-when' }, m.when) : null, el('div', null,
          has(m.title) ? el('p', { class: 'st-ms-title' }, m.title) : null, has(m.text) ? el('p', { class: 'st-ms-text' }, inl(inline(m.text))) : null));
      }));
    };
    var section = function (id, kicker, heading, body) {
      return el('section', { class: 'st-section st-section--' + id, id: id, 'aria-labelledby': heading ? id + '-h' : null, 'aria-label': heading ? null : kicker },
        el('div', { class: 'wrap' }, el('p', { class: 'st-kicker' }, kicker), heading ? el('h2', { class: 'st-h2', id: id + '-h' }, heading) : null, body));
    };

    // The whole page from a (normalized) story. Only filled sections are drawn.
    api.render = function (s, urls) {
      urls = urls || {};
      var on = sections(s), out = [];
      if (on.hero) {
        var hp = figure(s.hero.photo, urls, 'st-hero-fig');
        out.push(el('header', { class: 'st-hero' + (hp ? ' st-hero--photo' : '') }, el('div', { class: 'wrap st-hero-grid' },
          el('div', { class: 'st-hero-text' }, el('p', { class: 'st-kicker' }, 'Our story'),
            has(s.hero.headline) ? el('h1', { class: 'st-title' }, s.hero.headline) : el('h1', { class: 'st-sr' }, 'Our story'),
            has(s.hero.intro) ? prose(s.hero.intro, [], urls) : null,
            has(s.hero.quote) ? el('blockquote', { class: 'st-pull st-pull--hero' }, el('p', null, s.hero.quote)) : null),
          hp)));
      } else out.push(el('h1', { class: 'st-sr' }, 'Our story'));
      if (on.founder) {
        var f = s.founder, portrait = figure(f.photo, urls, 'st-portrait');
        out.push(section('founder', 'Meet the founder', null, el('div', { class: 'st-founder' + (portrait ? '' : ' st-founder--text') }, portrait,
          el('div', null, has(f.name) ? el('h2', { class: 'st-h2 st-name', id: 'founder-h' }, f.name) : null, has(f.title) ? el('p', { class: 'st-role' }, f.title) : null,
            has(f.bio) || f.photos.some(hasPhoto) ? prose(f.bio, f.photos, urls) : null))));
        if (has(f.name)) { var last = out[out.length - 1]; last.removeAttribute('aria-label'); last.setAttribute('aria-labelledby', 'founder-h'); }
      }
      if (on.origin) out.push(section('origin', 'How Mathlete started', has(s.origin.heading) ? s.origin.heading : null,
        [prose(s.origin.body, s.origin.photos, urls), timeline(s.origin.milestones)]));
      if (on.beliefs) {
        var items = s.beliefs.items.filter(beliefFilled);
        out.push(section('beliefs', 'What we believe', has(s.beliefs.heading) ? s.beliefs.heading : null, [
          has(s.beliefs.intro) ? prose(s.beliefs.intro, [], urls) : null,
          items.length ? el('ol', { class: 'st-beliefs st-beliefs--' + items.length }, items.map(function (x) {
            return el('li', { class: 'st-belief' }, figure(x.photo, urls, 'st-belief-fig'), has(x.heading) ? el('h3', { class: 'st-belief-h' }, x.heading) : null, has(x.body) ? prose(x.body, [], urls) : null);
          })) : null]));
      }
      if (on.future) out.push(section('future', 'Where we’re going', has(s.future.heading) ? s.future.heading : null,
        [prose(s.future.body, [s.future.photo], urls), timeline(s.future.milestones)]));
      if (on.closing) {
        var c = s.closing, btn = button(c);
        out.push(el('section', { class: 'st-closing', 'aria-label': has(c.headline) ? null : 'A closing word', 'aria-labelledby': has(c.headline) ? 'closing-h' : null }, el('div', { class: 'wrap' },
          has(c.headline) ? el('h2', { class: 'st-h2', id: 'closing-h' }, c.headline) : null, has(c.message) ? prose(c.message, [], urls) : null,
          btn ? el('p', null, el('a', { class: 'st-btn st-btn--primary st-cta', href: btn.url }, btn.text)) : null)));
      }
      return out;
    };
    // Signed links for every photo in the story (1 hour). Photos the caller may not see come back without a link.
    api.photoUrls = function (client, s) {
      var paths = photoPaths(s);
      if (!paths.length) return Promise.resolve({});
      return client.storage.from(api.BUCKET).createSignedUrls(paths, 3600).then(function (r) {
        var out = {};
        (r.data || []).forEach(function (x) { if (x && x.signedUrl && !x.error) out[x.path] = x.signedUrl; });
        return out;
      }).catch(function () { return {}; });
    };
    api.el = el;
    // Replace a node's children; arrays are flattened and null/false skipped (unlike replaceChildren).
    api.fill = function (n) { n.replaceChildren(); for (var i = 1; i < arguments.length; i++) addTo(n, arguments[i]); return n; };
  }

  root.MathleteStory = api;
})(typeof window !== 'undefined' ? window : globalThis);
