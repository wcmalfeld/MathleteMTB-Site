// "Find your topic": type what class is on today and go straight to the lab stage
// that practises it (or the topic page when no lab teaches it yet).
//  - The box ([data-topic-search]) is on each sport's home page (index.html, ski/index.html).
//    (A box given data-course still puts that course's topics first.)
//  - The index (<classes>/topic-index.json) is written by scripts/build-classes.mjs from
//    content/classes: each topic's title, unit, description and skills, and where its
//    unit card's button goes. It is fetched the first time the box is used.
// Matching is simple and runs here: every word typed must start a word of the topic
// (title words count most, then unit and course, then description and skills).
// Nothing leaves the browser. Text is set as text only.
(function () {
  'use strict';
  var box = document.querySelector('[data-topic-search]');
  if (!box || !window.fetch) return;
  var input = box.querySelector('.ts-input'), list = box.querySelector('.ts-results'), status = box.querySelector('.ts-status');
  var here = box.getAttribute('data-course') || '', hereName = box.getAttribute('data-course-name') || '';
  // On a course page, a lab opened from here gets Exit back to this page (the index's own from= is the topic's course).
  var from = /^(ski\/)?classes\/[a-z0-9-]+\/$/.test(box.getAttribute('data-from') || '') ? encodeURIComponent(box.getAttribute('data-from')) : '';
  var brand = document.querySelector('.site-nav a.brand');
  var root = new URL('./', brand ? brand.href : location.href).href;
  var MAX = 8, SAFE = /^(learning-lab\/[a-z0-9-]+\/(\?[^#]*)?(#[a-z0-9-]+)?|(ski\/)?classes\/[a-z0-9-]+\/[a-z0-9-]+\/)$/;

  // "Point-Slope", "points", "Z-scores" → "point slope", "point", "z score"
  var words = function (s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .split(/[^a-z0-9]+/).filter(Boolean).map(function (w) { return w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w; });
  };
  var rows = null, loading = null;
  var load = function () {
    if (!loading) loading = fetch(root + box.getAttribute('data-index'), { credentials: 'same-origin' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) {
        rows = (j.topics || []).filter(function (x) { return SAFE.test(x.h); }).map(function (x, i) {
          return { x: x, i: i, f: [words(x.t), words(x.u + ' ' + x.cn), words(x.k)] };
        });
      })
      .catch(function () { loading = null; status.textContent = 'Search isn’t available right now. Browse the units below.'; });
    return loading;
  };
  var WEIGHT = [10, 3, 1];
  var score = function (r, q) {
    var total = 0;
    for (var i = 0; i < q.length; i++) {
      var best = 0;
      for (var f = 0; f < 3; f++) {
        for (var j = 0; j < r.f[f].length; j++) {
          var w = r.f[f][j];
          if (w === q[i]) { best = Math.max(best, WEIGHT[f] + 1); break; }
          if (q[i].length > 1 && w.indexOf(q[i]) === 0) best = Math.max(best, WEIGHT[f]);
        }
      }
      if (!best) return 0;
      total += best;
    }
    return total + (here && r.x.c === here ? 5 : 0);
  };
  var mk = function (tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };

  var run = function () {
    var q = words(input.value);
    while (list.firstChild) list.removeChild(list.firstChild);
    if (!q.length) { status.textContent = ''; return; }
    if (!rows) { status.textContent = 'Loading topics…'; load().then(function () { if (rows) run(); }); return; }
    var hits = rows.map(function (r) { return { r: r, s: score(r, q) }; }).filter(function (h) { return h.s > 0; })
      .sort(function (a, b) { return b.s - a.s || a.r.i - b.r.i; });
    hits.slice(0, MAX).forEach(function (h) {
      var x = h.r.x, li = mk('li', 'ts-hit'), a = mk('a', 'ts-link');
      a.href = root + (from ? x.h.replace(/([?&]from=)[^&#]*/, '$1' + from) : x.h);
      a.appendChild(mk('span', 'ts-title', x.t));
      a.appendChild(mk('span', 'ts-where', (x.c === here ? '' : x.cn + ' · ') + x.u));
      a.appendChild(mk('span', 'ts-go', (x.w === 'Topic page' ? 'Topic page' : 'Practise in ' + x.w) + ' →'));
      li.appendChild(a); list.appendChild(li);
    });
    var n = hits.length;
    status.textContent = n === 0 ? 'No topic matches “' + input.value.trim() + '”. Try a shorter word, or browse the units below.'
      : (n > MAX ? 'Top ' + MAX + ' of ' + n + ' topics' : n === 1 ? '1 topic' : n + ' topics') + (here && hits[0].r.x.c !== here ? ' (none in ' + hereName + ')' : '') + '. Press Enter for the first, or the down arrow to choose.';
  };

  var timer = null;
  input.addEventListener('focus', load);
  input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 150); });
  input.addEventListener('keydown', function (e) {
    var first = list.querySelector('a');
    if (e.key === 'Enter' && first) { e.preventDefault(); clearTimeout(timer); run(); first = list.querySelector('a'); if (first) location.href = first.href; }
    else if (e.key === 'ArrowDown' && first) { e.preventDefault(); first.focus(); }
    else if (e.key === 'Escape') { input.value = ''; run(); }
  });
  list.addEventListener('keydown', function (e) {
    var links = Array.prototype.slice.call(list.querySelectorAll('a')), i = links.indexOf(document.activeElement);
    if (i < 0) return;
    if (e.key === 'ArrowDown' && i < links.length - 1) { e.preventDefault(); links[i + 1].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); (i ? links[i - 1] : input).focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); input.focus(); }
  });
  box.hidden = false;
})();
