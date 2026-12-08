// "My course": a student picks their class once, and the site leads with it.
//  - On a course page ([data-my-course-pick]): a "Make this my course" button
//    (or "Your course", with a way to unpick it).
//  - On every page with the main nav: the Courses link goes straight to their course.
//  - On the home pages and Courses pages ([data-my-course]): a "Your course" card,
//    and a "Your course" badge on that course's card in the list.
// The choice is kept in this browser only, for whoever is using it now (the signed-in
// account, or nobody signed in), like the Continue card (continue.js). Nothing leaves
// the browser. Text is set as text only.
(function () {
  'use strict';
  var KEY = 'mathlete-my-course';
  var HREF = /^(ski\/)?classes\/[a-z0-9-]+\/$/;   // a course page on this site, from the site root
  var load = function () { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  var save = function (v) { try { if (v) localStorage.setItem(KEY, JSON.stringify(v)); else localStorage.removeItem(KEY); } catch (e) { /* private mode */ } };
  // The signed-in account in this browser (auth.js keeps the session under 'mathlete-auth'), or null.
  var who = function () {
    try { var s = JSON.parse(localStorage.getItem('mathlete-auth') || 'null'); return (s && s.user && s.user.id) || null; } catch (e) { return null; }
  };
  var mine = function () {
    var p = load();
    return p && typeof p.href === 'string' && HREF.test(p.href) && (p.who || null) === who() ? p : null;
  };
  // The site root, from the nav's brand link (it points at the home page on every page).
  var brand = document.querySelector('.site-nav a.brand');
  var root = new URL('./', brand ? brand.href : location.href).href;
  var abs = function (href) { return root + href; };
  var mk = function (tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  var nameOf = function (p) { return p.name + (p.sport && p.sport !== 'mtb' && p.sportName ? ' (' + p.sportName + ')' : ''); };

  // ---------- the nav's Courses link ----------
  var navLinks = [];
  document.querySelectorAll('.site-nav .nav-links a').forEach(function (a) {
    if (a.href === abs('classes/')) { navLinks.push(a); a.setAttribute('data-courses-href', a.getAttribute('href')); }
  });
  var nav = function () {
    var p = mine();
    navLinks.forEach(function (a) {
      if (p) { a.href = abs(p.href); a.title = 'Your course: ' + nameOf(p); }
      else { a.setAttribute('href', a.getAttribute('data-courses-href')); a.removeAttribute('title'); }
    });
  };

  // ---------- a course page: pick it ----------
  var pick = document.querySelector('[data-my-course-pick]');
  var drawPick = function () {
    if (!pick) return;
    var d = pick.dataset, p = mine(), here = !!p && p.href === d.href;
    while (pick.firstChild) pick.removeChild(pick.firstChild);
    if (!HREF.test(d.href || '')) { pick.hidden = true; return; }
    if (here) {
      pick.appendChild(mk('span', 'mc-on', '★ Your course'));
      pick.appendChild(mk('span', 'mc-note', 'The Courses link in the menu brings you straight here.'));
      var off = mk('button', 'mc-off', 'Unpick'); off.type = 'button';
      off.setAttribute('aria-label', 'Stop using ' + d.name + ' as your course');
      off.addEventListener('click', function () { save(null); nav(); drawPick(); var b = pick.querySelector('.mc-set'); if (b) b.focus(); });
      pick.appendChild(off);
    } else {
      var set = mk('button', 'mc-set', '☆ Make this my course'); set.type = 'button';
      set.addEventListener('click', function () {
        save({ course: d.course, name: d.name, href: d.href, sport: d.sport, sportName: d.sportName, who: who(), at: Date.now() });
        nav(); drawPick(); var b = pick.querySelector('.mc-off'); if (b) b.focus();
      });
      pick.appendChild(set);
      pick.appendChild(mk('span', 'mc-note', p ? 'Instead of ' + nameOf(p) + '.' : 'The Courses link in the menu will bring you straight here.'));
    }
    pick.setAttribute('role', 'group'); pick.setAttribute('aria-label', 'My course');
    pick.hidden = false;
  };

  // ---------- home and Courses pages: the card and the badge ----------
  var drawHome = function () {
    var p = mine();
    var slot = document.querySelector('[data-my-course]');
    if (slot && p) {
      var card = mk('div', 'cont-card mc-card');
      var body = mk('div', 'cont-body');
      body.appendChild(mk('p', 'cont-kicker', 'Your course'));
      body.appendChild(mk('p', 'cont-title mc-title', nameOf(p)));
      var change = mk('a', 'mc-change', 'Change'); change.href = abs(p.sport === 'ski' ? 'ski/classes/' : 'classes/');
      change.setAttribute('aria-label', 'Change your course');
      var when = mk('p', 'cont-when'); when.appendChild(document.createTextNode('Picked on its course page. ')); when.appendChild(change);
      body.appendChild(when);
      var go = mk('a', 'button cont-go', 'Open ' + p.name + ' '); go.href = abs(p.href);
      var arrow = mk('span', null, '→'); arrow.setAttribute('aria-hidden', 'true'); go.appendChild(arrow);
      card.appendChild(body); card.appendChild(go);
      slot.appendChild(card);
      slot.setAttribute('role', 'region'); slot.setAttribute('aria-label', 'Your course');
      slot.hidden = false;
    }
    if (!p) return;
    document.querySelectorAll('.cls-course').forEach(function (art) {
      var a = art.querySelector('.cls-course-name a');
      if (!a || a.href !== abs(p.href)) return;
      art.classList.add('cls-course--mine');
      art.querySelector('.cls-course-body').insertBefore(mk('p', 'mc-badge', '★ Your course'), a.parentNode);
    });
  };

  nav();
  drawPick();
  drawHome();
})();
