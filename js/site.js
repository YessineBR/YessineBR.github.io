/* Hero slideshow (auto-advance + dots) and nav scrollspy. */
(function () {
  /* theme toggle: persisted choice, applied by the head script on load */
  var root = document.documentElement;
  var themeBtn = document.getElementById('theme-toggle');
  var LABELS = {
    en: { dark: 'Switch to light mode', light: 'Switch to dark mode' },
    fr: { dark: 'Passer en mode clair', light: 'Passer en mode sombre' }
  };
  function syncThemeLabel(t) {
    if (!themeBtn) return;
    var l = LABELS[root.lang.slice(0, 2)] || LABELS.en;
    themeBtn.setAttribute('aria-label', l[t]);
  }
  syncThemeLabel(root.getAttribute('data-theme') || 'dark');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', t);
      try { localStorage.setItem('theme', t); } catch (e) {}
      syncThemeLabel(t);
    });
  }

  var slides = [].slice.call(document.querySelectorAll('.hero-scene .slide'));
  var dots = [].slice.call(document.querySelectorAll('.slide-dots button'));
  var i = 0;
  var timer = null;

  function show(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle('is-active', k === i); });
    dots.forEach(function (d, k) {
      d.classList.toggle('active', k === i);
      d.setAttribute('aria-current', k === i ? 'true' : 'false');
    });
  }

  function auto() {
    clearInterval(timer);
    timer = setInterval(function () { show(i + 1); }, 5500);
  }

  if (slides.length) {
    show(0);
    auto();
    dots.forEach(function (d, k) {
      d.addEventListener('click', function () { show(k); auto(); });
    });
  }

  // scrollspy: colour the nav link of the section in view
  var links = [].slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });

  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) { a.classList.remove('active'); });
      var a = map[e.target.id];
      if (a) a.classList.add('active');
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  Object.keys(map).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) obs.observe(el);
  });
})();