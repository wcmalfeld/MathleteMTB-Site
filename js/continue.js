// "Continue where you left off": one click back into the last lab and page.
//  - On a lab page: the lab (lesson kit, missions.js) announces each page it shows as
//    'mathlete:place'; this remembers the latest one in this browser. A Fresh start
//    forgets it.
//  - On a page with [data-continue] (home, Courses, course pages): shows a card with a
//    Continue button, if the place is less than 30 days old and belongs to whoever is
//    using this browser now (the signed-in account, or nobody signed in). So on a shared
//    computer, one student's place isn't shown to the next one who signs in.
// Nothing leaves the browser. Text is set as text only.
(function () {
  'use strict';
  var KEY = 'mathlete-continue', MAX_AGE = 30 * 24 * 3600 * 1000;
  var load = function () { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  var save = function (v) { try { if (v) localStorage.setItem(KEY, JSON.stringify(v)); else localStorage.removeItem(KEY); } catch (e) { /* private mode */ } };
  // The signed-in account in this browser (auth.js keeps the session under 'mathlete-auth'), or null.
  var who = function () {
    try { var s = JSON.parse(localStorage.getItem('mathlete-auth') || 'null'); return (s && s.user && s.user.id) || null; } catch (e) { return null; }
  };

  // ---------- on a lab page: remember the place ----------
  document.addEventListener('mathlete:place', function (e) {
    var d = e.detail || {};
    if (!d.lab) return;
    if (d.route === null) { var old = load(); if (old && old.lab === d.lab) save(null); return; }
    if (!/^[a-z0-9-]+$/.test(d.route || '')) return;
    save({ lab: d.lab, title: String(d.title || ''), label: String(d.label || ''), url: location.pathname + location.search + '#' + d.route, at: Date.now(), who: who() });
  });

  // ---------- on a page with [data-continue]: show the card ----------
  var slot = document.querySelector('[data-continue]');
  if (!slot) return;
  var p = load();
  if (!p || p.dismissed || !p.url || Date.now() - (p.at || 0) > MAX_AGE || (p.who || null) !== who()) return;
  if (!/^\/learning-lab\/[a-z0-9-]+\/(\?[^#]*)?#[a-z0-9-]+$/.test(p.url)) return;   // only a lab page on this site

  var ago = function (t) {
    var m = Math.round((Date.now() - t) / 60000);
    if (m < 2) return 'just now';
    if (m < 60) return m + ' minutes ago';
    var h = Math.round(m / 60); if (h < 24) return h === 1 ? 'an hour ago' : h + ' hours ago';
    var d = Math.round(h / 24); return d === 1 ? 'yesterday' : d + ' days ago';
  };
  var mk = function (tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  var card = mk('div', 'cont-card');
  var body = mk('div', 'cont-body');
  body.appendChild(mk('p', 'cont-kicker', 'Pick up where you left off'));
  var h = mk('p', 'cont-title'); h.appendChild(mk('b', null, p.title)); if (p.label) h.appendChild(document.createTextNode(' · ' + p.label)); body.appendChild(h);
  body.appendChild(mk('p', 'cont-when', 'Last opened ' + ago(p.at)));
  var go = mk('a', 'button cont-go'); go.href = p.url; go.textContent = 'Continue ';
  var arrow = mk('span', null, '→'); arrow.setAttribute('aria-hidden', 'true'); go.appendChild(arrow);
  go.appendChild(mk('span', 'visually-hidden', ' ' + p.title + (p.label ? ': ' + p.label : '')));
  var x = mk('button', 'cont-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Hide this until you open a lab again');
  x.addEventListener('click', function () { p.dismissed = true; save(p); slot.hidden = true; });
  card.appendChild(body); card.appendChild(go); card.appendChild(x);
  slot.appendChild(card);
  slot.setAttribute('role', 'region'); slot.setAttribute('aria-label', 'Continue where you left off');
  slot.hidden = false;
})();
