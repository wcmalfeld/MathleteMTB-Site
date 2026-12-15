// About page (product-specs/AboutPage2.md).
// 1. Scroll reveals: content is visible by default; this only hides it when
//    it can also reveal it (IntersectionObserver present, no reduced motion).
// 2. The interest map: each interest card already lists its subjects in text.
//    On wide screens the script adds the subject column and draws a line from
//    the chosen interest to each of its subjects. Without the script, the
//    cards alone carry the content.
(function () {
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- 1. reveals ----
  (function reveals() {
    if (!('IntersectionObserver' in window) || reduced) return;
    var items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    // Anything already on screen at load shows at once, so nothing flickers.
    var vh = window.innerHeight || document.documentElement.clientHeight;
    items.forEach(function (el) {
      if (el.getBoundingClientRect().top < vh) el.classList.add('is-in');
      else io.observe(el);
    });
    document.documentElement.classList.add('ab-js');
    // Following an in-page link (e.g. "Our vision") reveals the target section at once.
    window.addEventListener('hashchange', revealHash);
    revealHash();
    function revealHash() {
      var t = location.hash && document.getElementById(location.hash.slice(1));
      if (t) t.querySelectorAll('[data-reveal]').forEach(function (el) { el.classList.add('is-in'); });
    }
  })();

  // ---- 2. interest map ----
  var map = document.querySelector('[data-map]');
  if (!map) return;
  var NS = 'http://www.w3.org/2000/svg';
  var buttons = Array.prototype.slice.call(map.querySelectorAll('.ab-map-int'));
  var subjects = Array.prototype.slice.call(map.querySelectorAll('[data-subject]'));
  var svg = map.querySelector('.ab-map-lines');
  var wide = window.matchMedia('(min-width: 901px)');
  var active = buttons.filter(function (b) { return b.classList.contains('is-on'); })[0] || buttons[0];

  function choose(btn, animate) {
    active = btn;
    buttons.forEach(function (b) {
      var on = b === btn;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var ids = (btn.getAttribute('data-subjects') || '').split(/\s+/);
    subjects.forEach(function (s) { s.classList.toggle('is-lit', ids.indexOf(s.getAttribute('data-subject')) >= 0); });
    draw(animate);
  }

  function draw(animate) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    if (!map.classList.contains('is-live') || !active) return;
    var box = map.getBoundingClientRect();
    var a = active.getBoundingClientRect();
    var x0 = a.right - box.left, y0 = a.top + a.height / 2 - box.top;
    subjects.forEach(function (s) {
      if (!s.classList.contains('is-lit')) return;
      var r = s.getBoundingClientRect();
      var x1 = r.left - box.left - 1, y1 = r.top + r.height / 2 - box.top;
      var mid = (x0 + x1) / 2;
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', 'M' + x0 + ' ' + y0 + ' C' + mid + ' ' + y0 + ' ' + mid + ' ' + y1 + ' ' + x1 + ' ' + y1);
      svg.appendChild(p);
      if (animate && !reduced && p.getTotalLength) {
        p.style.setProperty('--len', Math.ceil(p.getTotalLength()));
        p.classList.add('is-draw');
      }
    });
  }

  function layout() {
    map.classList.toggle('is-live', wide.matches);
    draw(false);
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { choose(b, true); });
    b.addEventListener('focus', function () { if (b !== active) choose(b, true); });
    b.addEventListener('mouseenter', function () { if (b !== active) choose(b, true); });
  });
  if (wide.addEventListener) wide.addEventListener('change', layout); else if (wide.addListener) wide.addListener(layout);
  var t;
  window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { draw(false); }, 120); });
  layout();
  choose(active, false);
  // The map fades in with its section; draw again once it has settled.
  setTimeout(function () { draw(false); }, 700);
  map.addEventListener('transitionend', function (e) { if (e.target === map) draw(false); });
})();
