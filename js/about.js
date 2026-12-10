// About page: fade sections in as they scroll into view.
// Content is visible by default; this only hides it when it can also
// reveal it (IntersectionObserver present, no reduced-motion preference).
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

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

  // Following an in-page link (e.g. "Explore our learning model") reveals the target section at once.
  window.addEventListener('hashchange', revealHash);
  revealHash();
  function revealHash() {
    var t = location.hash && document.getElementById(location.hash.slice(1));
    if (t) t.querySelectorAll('[data-reveal]').forEach(function (el) { el.classList.add('is-in'); });
  }
})();
