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
      if (mascot) {
        if (t === 'light') { burnSeq(); } else { torchSeq(); }
      }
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

  /* ---------- mascot: pixel buddy with a life of his own ---------- */
  var mascot = document.getElementById('mascot');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lang = root.lang.slice(0, 2);
  var EMOTES = { en: ['hi!', 'yo!', '♥', '★'], fr: ['salut !', 'hey !', '♥', '★'] };
  var SECTION_ACTS = ['pose-point', 'pose-thumbs', 'pose-wave'];
  /* every act plays out in one crisp 5s beat */
  var IDLE_ACTS = [
    { cls: 'act-moto', min: 5000, max: 5000, w: 1 },
    { cls: 'act-laptop', min: 5000, max: 5000, w: 1 },
    { cls: 'act-camera', min: 5000, max: 5000, w: 1 },
    { cls: 'act-target', min: 5000, max: 5000, w: 1 },
    { cls: 'act-wave', min: 5000, max: 5000, w: 0.8 },
    { cls: 'act-block', min: 5000, max: 5000, w: 0.8 },
    { cls: 'act-nap', min: 5000, max: 5000, w: 1 },
    { cls: 'act-camp', min: 5000, max: 5000, w: 1 },
    { cls: 'act-firefly', min: 5000, max: 5000, w: 1 },
    { cls: 'act-coffee', min: 5000, max: 5000, w: 1 },
    { cls: 'act-chest', min: 5000, max: 5000, w: 1 },
    { cls: 'act-sweep', min: 5000, max: 5000, w: 1 },
    { cls: 'act-wipe', min: 5000, max: 5000, w: 1 },
    { cls: 'act-music', min: 5000, max: 5000, w: 1 },
    { cls: 'act-map', min: 5000, max: 5000, w: 1 },
    { cls: 'act-plant', min: 5000, max: 5000, w: 1 },
    { cls: 'act-glint', min: 5000, max: 5000, w: 1 },
    { cls: 'act-ramen', min: 5000, max: 5000, w: 1 },
    { cls: 'act-aura', min: 5000, max: 5000, w: 1 },
    { cls: 'act-ninja', min: 5000, max: 5000, w: 1 },
    { cls: 'act-sweat', min: 5000, max: 5000, w: 1 }
  ];
  /* cozy scenes get a weight boost when the visitor goes quiet */
  var COZY = { 'act-nap': 2.5, 'act-camp': 2.5, 'act-music': 2.5 };
  var lastActive = Date.now(), sweepIv = 0, bag = [];
  var REMARKS = {
    en: {
      about: ["that's me, allegedly.", "the legend in his own workspace."],
      skills: ["pick your favourite, I'm not fragile.", "yes, I've touched all of these."],
      projects: ["eight systems, one of them is this.", "they all really work. probably."],
      experience: ["where the time went. mostly billable."],
      cv: ["the paper version of the chaos."],
      contact: ["talking is free, unlike my advice."]
    },
    fr: {
      about: ["c'est moi, en théorie.", "la légende dans son bureau."],
      skills: ["choisissez votre préféré, je ne suis pas fragile.", "oui, j'ai touché à tout ça."],
      projects: ["huit systèmes, dont celui-ci.", "ils marchent tous. probablement."],
      experience: ["où le temps est passé. surtout facturable."],
      cv: ["la version papier du chaos."],
      contact: ["parler c'est gratuit, mes conseils moins."]
    }
  };

  var PROPS_HTML =
    '<svg class="m-skel-svg" viewBox="0 0 24 26" width="48" height="52" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="7" y="2" width="10" height="4" fill="#e8e6df"/><rect x="9" y="3" width="2" height="2" fill="#05070c"/><rect x="13" y="3" width="2" height="2" fill="#05070c"/><rect x="9" y="6" width="6" height="1" fill="#e8e6df"/>' +
      '<rect x="10" y="7" width="4" height="4" fill="#e8e6df"/><rect x="7" y="8" width="3" height="1" fill="#e8e6df"/><rect x="14" y="8" width="3" height="1" fill="#e8e6df"/>' +
      '<rect x="9" y="11" width="6" height="1" fill="#e8e6df"/><rect x="4" y="7" width="2" height="5" fill="#e8e6df"/><rect x="18" y="7" width="2" height="5" fill="#e8e6df"/>' +
      '<rect x="7" y="13" width="3" height="9" fill="#e8e6df"/><rect x="14" y="13" width="3" height="9" fill="#e8e6df"/>' +
      '<rect x="6" y="24" width="4" height="1" fill="#e8e6df"/><rect x="14" y="24" width="4" height="1" fill="#e8e6df"/>' +
    '</svg>' +
    '<svg class="m-flame-svg" viewBox="0 0 24 26" width="48" height="52" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="9" y="0" width="6" height="1" fill="#ff9f1c"/><rect x="7" y="1" width="10" height="1" fill="#ff9f1c"/><rect x="9" y="1" width="6" height="1" fill="#ffec27"/>' +
      '<rect x="6" y="2" width="12" height="1" fill="#ff9f1c"/><rect x="9" y="2" width="6" height="1" fill="#ffec27"/>' +
      '<rect x="3" y="4" width="2" height="3" fill="#ff9f1c"/><rect x="19" y="4" width="2" height="3" fill="#ff9f1c"/>' +
      '<rect x="6" y="4" width="12" height="1" fill="#d6336c"/>' +
    '</svg>' +
    '<svg class="m-bike" viewBox="0 0 36 15" width="72" height="30" shape-rendering="crispEdges" aria-hidden="true">' +
      '<g class="m-wheelL"><circle cx="8" cy="10" r="4" fill="none" stroke="#14161c" stroke-width="2"/><circle cx="8" cy="10" r="1" fill="#9aa0a8"/></g>' +
      '<g class="m-wheelR"><circle cx="28" cy="10" r="4" fill="none" stroke="#14161c" stroke-width="2"/><circle cx="28" cy="10" r="1" fill="#9aa0a8"/></g>' +
      '<rect x="9" y="9" width="18" height="2" fill="#d6336c"/><rect x="12" y="6" width="4" height="2" fill="#14161c"/><rect x="27" y="4" width="2" height="5" fill="#14161c"/><rect x="25" y="4" width="5" height="2" fill="#14161c"/>' +
    '</svg>' +
    '<svg class="m-laptop" viewBox="0 0 15 9" width="30" height="18" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="2" y="0" width="11" height="6" fill="#14161c"/><rect x="4" y="1" width="8" height="4" fill="#29adff"/><rect x="0" y="6" width="15" height="2" fill="#9aa0a8"/>' +
    '</svg>' +
    '<svg class="m-camera" viewBox="0 0 7 6" width="14" height="12" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="2" y="0" width="3" height="1" fill="#2b3040"/><rect x="0" y="1" width="7" height="4" fill="#2b3040"/><rect x="3" y="2" width="2" height="2" fill="#29adff"/>' +
    '</svg>' +
    '<svg class="m-gun" viewBox="0 0 6 3" width="12" height="6" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="0" y="0" width="4" height="2" fill="#2b3040"/><rect x="4" y="2" width="2" height="1" fill="#8a5a2b"/>' +
    '</svg>' +
    '<svg class="m-target" viewBox="0 0 21 22" width="42" height="44" shape-rendering="crispEdges" aria-hidden="true">' +
      '<circle cx="10" cy="9" r="9" fill="#d6336c"/><circle cx="10" cy="9" r="6" fill="#fbfaf6"/><circle cx="10" cy="9" r="3" fill="#d6336c"/><rect x="9" y="18" width="3" height="4" fill="#2b3040"/>' +
    '</svg>' +
    '<svg class="m-torch" viewBox="0 0 4 2" width="8" height="4" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="0" y="0" width="3" height="2" fill="#2b3040"/><rect x="3" y="0" width="1" height="2" fill="#ffec27"/>' +
    '</svg>' +
    '<svg class="m-chair" viewBox="0 0 24 26" width="48" height="52" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="2" y="9" width="20" height="2" fill="#8a5a2b"/><rect x="2" y="11" width="2" height="4" fill="#6b4a33"/><rect x="20" y="11" width="2" height="4" fill="#6b4a33"/>' +
    '</svg>' +
    '<svg class="m-desk" viewBox="0 0 24 26" width="48" height="52" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="0" y="16" width="24" height="2" fill="#8a5a2b"/><rect x="2" y="18" width="2" height="6" fill="#6b4a33"/><rect x="20" y="18" width="2" height="6" fill="#6b4a33"/>' +
    '</svg>' +
    '<svg class="m-camp" viewBox="0 0 24 26" width="48" height="52" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="18" y="24" width="6" height="1" fill="#6b4a33"/>' +
      '<g class="m-camp-fire"><rect x="19" y="22" width="2" height="2" fill="#ff9f1c"/><rect x="22" y="22" width="2" height="2" fill="#ff9f1c"/><rect x="20" y="21" width="2" height="3" fill="#ffec27"/></g>' +
      '<rect x="19" y="18" width="6" height="2" fill="#2b3040"/><rect x="21" y="17" width="2" height="1" fill="#9aa0a8"/>' +
    '</svg>' +
    '<svg class="m-mug" viewBox="0 0 6 8" width="12" height="16" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect class="m-steam1" x="2" y="0" width="1" height="1" fill="#cfd6dd"/><rect class="m-steam2" x="3" y="0" width="1" height="1" fill="#cfd6dd"/><rect x="0" y="2" width="5" height="5" fill="#d6336c"/><rect x="5" y="3" width="1" height="2" fill="#d6336c"/>' +
    '</svg>' +
    '<svg class="m-chest" viewBox="0 0 15 12" width="30" height="24" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="0" y="4" width="15" height="8" fill="#8a5a2b"/><rect x="6" y="4" width="2" height="8" fill="#6b4a33"/>' +
      '<g class="m-chest-lid"><rect x="0" y="1" width="15" height="3" fill="#8a5a2b"/><rect x="6" y="3" width="2" height="1" fill="#ffec27"/></g>' +
    '</svg>' +
    '<svg class="m-gem" viewBox="0 0 6 6" width="12" height="12" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="2" y="0" width="2" height="1" fill="#29adff"/><rect x="0" y="1" width="6" height="2" fill="#29adff"/><rect x="1" y="3" width="4" height="1" fill="#29adff"/><rect x="2" y="4" width="2" height="1" fill="#29adff"/>' +
    '</svg>' +
    '<svg class="m-broom" viewBox="0 0 6 15" width="12" height="30" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="2" y="0" width="2" height="9" fill="#8a5a2b"/><rect x="0" y="9" width="6" height="5" fill="#d9a066"/>' +
    '</svg>' +
    '<svg class="m-glasses-hold" viewBox="0 0 9 3" width="18" height="6" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="0" y="0" width="3" height="3" fill="none" stroke="#14161c" stroke-width="1"/><rect x="6" y="0" width="3" height="3" fill="none" stroke="#14161c" stroke-width="1"/><rect x="3" y="0" width="3" height="1" fill="#14161c"/>' +
    '</svg>' +
    '<svg class="m-headphones" viewBox="0 0 24 26" width="48" height="52" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="6" y="0" width="12" height="2" fill="#14161c"/><rect x="4" y="2" width="2" height="4" fill="#14161c"/><rect x="18" y="2" width="2" height="4" fill="#14161c"/><rect x="3" y="6" width="3" height="3" fill="#d6336c"/><rect x="18" y="6" width="3" height="3" fill="#d6336c"/>' +
    '</svg>' +
    '<svg class="m-map" viewBox="0 0 15 9" width="30" height="18" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="1" y="1" width="13" height="7" fill="#e8d9b0"/><rect x="0" y="0" width="2" height="9" fill="#8a5a2b"/><rect x="13" y="0" width="2" height="9" fill="#8a5a2b"/><rect x="4" y="3" width="3" height="2" fill="#d6336c"/><rect x="9" y="5" width="2" height="2" fill="#0077b6"/>' +
    '</svg>' +
    '<svg class="m-can" viewBox="0 0 9 8" width="18" height="16" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="1" y="3" width="5" height="5" fill="#9aa0a8"/><rect x="6" y="3" width="3" height="2" fill="#9aa0a8"/><rect x="1" y="1" width="2" height="2" fill="#6b7078"/><rect class="m-drop" x="7" y="5" width="1" height="2" fill="#29adff"/>' +
    '</svg>' +
    '<svg class="m-sprout" viewBox="0 0 6 9" width="12" height="18" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="2" y="6" width="3" height="3" fill="#c05f00"/><rect x="3" y="3" width="1" height="3" fill="#00912f"/><rect x="2" y="0" width="3" height="3" fill="#d6336c"/><rect x="2" y="0" width="1" height="1" fill="#ffec27"/>' +
    '</svg>' +
    '<svg class="m-ramen" viewBox="0 0 12 12" width="24" height="24" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect class="m-steam1" x="3" y="0" width="1" height="1" fill="#cfd6dd"/><rect class="m-steam2" x="6" y="0" width="1" height="1" fill="#cfd6dd"/>' +
      '<rect x="8" y="1" width="1" height="6" fill="#8a5a2b"/><rect x="11" y="1" width="1" height="6" fill="#6b4a33"/>' +
      '<rect x="1" y="6" width="7" height="1" fill="#ffec27"/>' +
      '<rect x="0" y="7" width="9" height="5" fill="#29adff"/><rect x="0" y="7" width="9" height="1" fill="#0077b6"/>' +
    '</svg>' +
    '<svg class="m-aura" viewBox="0 0 36 26" width="72" height="52" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="0" y="6" width="2" height="15" fill="#ffec27"/>' +
      '<rect x="2" y="10" width="2" height="11" fill="#ff9f1c"/>' +
      '<rect x="34" y="6" width="2" height="15" fill="#ffec27"/>' +
      '<rect x="32" y="10" width="2" height="11" fill="#ff9f1c"/>' +
      '<rect x="6" y="22" width="3" height="1" fill="#ff9f1c"/>' +
      '<rect x="27" y="22" width="3" height="1" fill="#ff9f1c"/>' +
    '</svg>' +
    '<svg class="m-log" viewBox="0 0 12 8" width="24" height="16" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="0" y="1" width="12" height="6" fill="#8a5a2b"/><rect x="0" y="0" width="12" height="1" fill="#6b4a33"/>' +
      '<rect x="4" y="3" width="4" height="3" fill="#d9a066"/><rect x="0" y="1" width="2" height="6" fill="#6b4a33"/><rect x="10" y="1" width="2" height="6" fill="#6b4a33"/>' +
    '</svg>' +
    '<svg class="m-sweat" viewBox="0 0 4 6" width="8" height="12" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="1" y="0" width="2" height="1" fill="#29adff"/><rect x="0" y="1" width="4" height="3" fill="#29adff"/><rect x="1" y="4" width="2" height="2" fill="#29adff"/>' +
    '</svg>' +
    '<span class="m-puff"></span>' +
    '<span class="m-firefly"></span>' +
    '<span class="m-cone"></span><span class="m-flash"></span><span class="m-muzzle"></span>';

  var HOUSE_HTML =
    '<div class="house" aria-hidden="true">' +
      '<svg viewBox="0 0 32 30" width="96" height="90" shape-rendering="crispEdges">' +
        '<rect x="21" y="1" width="3" height="5" fill="#6b4a33"/><rect x="20" y="1" width="5" height="1" fill="#4a3524"/>' +
        '<rect x="9" y="5" width="14" height="1" fill="var(--acc4)"/><rect x="7" y="6" width="18" height="1" fill="var(--acc4)"/>' +
        '<rect x="5" y="7" width="22" height="1" fill="var(--acc4)"/><rect x="3" y="8" width="26" height="1" fill="var(--acc4)"/><rect x="2" y="9" width="28" height="1" fill="var(--acc4)"/>' +
        '<rect x="4" y="10" width="24" height="18" fill="var(--house-wall)"/>' +
        '<rect x="3" y="10" width="1" height="18" fill="var(--ink)"/><rect x="28" y="10" width="1" height="18" fill="var(--ink)"/><rect x="4" y="27" width="24" height="1" fill="var(--ink)"/>' +
        '<rect x="7" y="13" width="6" height="6" fill="var(--ink)"/><rect class="m-glass" x="8" y="14" width="4" height="4" fill="#2b3040"/>' +
        '<rect x="14" y="17" width="7" height="10" fill="var(--dark)"/>' +
        '<g class="m-door"><rect x="14" y="17" width="7" height="10" fill="#8a5a2b"/><rect x="19" y="22" width="1" height="1" fill="var(--acc2)"/></g>' +
      '</svg>' +
      '<span class="m-smoke s1"></span><span class="m-smoke s2"></span><span class="m-smoke s3"></span>' +
    '</div>' +
    '<div class="m-wallet" aria-hidden="true"><span class="m-coin-ico"></span><span class="m-count">0</span></div>';

  if (mascot) {
    mascot.insertAdjacentHTML('beforeend', PROPS_HTML);
    document.body.insertAdjacentHTML('beforeend', HOUSE_HTML);
  }

  var house = document.querySelector('.house');
  var wallet = document.querySelector('.m-wallet');
  var dirEl = mascot && mascot.querySelector('.m-dir');
  var emoteEl = mascot && mascot.querySelector('.m-emote');
  var state = 'boot', booting = true;
  var x = 8, emoteTimer = 0, timers = [], tlTimers = [], facing = 1;
  var TRANSIENTS = ['sip', 'hold', 'wiping', 'hairfix', 'brow', 'scratch', 'nod', 'off', 'ff-away', 'emote',
    'shrug', 'wave', 'pushg', 'glint', 'puff', 'log'];

  function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); tlTimers.push(t); return t; }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; tlTimers.forEach(clearTimeout); tlTimers = []; }
  function place(nx) { x = nx; if (mascot) mascot.style.transform = 'translateX(' + Math.round(nx) + 'px)'; }
  function face(d) { facing = d; if (dirEl) dirEl.style.transform = 'scaleX(' + d + ')'; }
  function say(text, ms) {
    if (!emoteEl) return;
    emoteEl.textContent = text;
    /* keep the bubble on screen when he stands near an edge */
    if (x + 150 > window.innerWidth) {
      emoteEl.style.left = 'auto';
      emoteEl.style.right = '-6px';
      emoteEl.style.transform = 'none';
    } else if (x < 130) {
      emoteEl.style.left = '0';
      emoteEl.style.right = 'auto';
      emoteEl.style.transform = 'none';
    } else {
      emoteEl.style.left = '50%';
      emoteEl.style.right = 'auto';
      emoteEl.style.transform = 'translateX(-50%)';
    }
    mascot.classList.add('emote');
    clearTimeout(emoteTimer);
    emoteTimer = setTimeout(function () { mascot.classList.remove('emote'); }, ms || 1100);
  }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }

  /* shuffle bag: weighted draw without replacement, so no act repeats
     until every act in the pool has played once, then the bag refills */
  function pickAct() {
    if (!bag.length) bag = IDLE_ACTS.slice();
    var cozy = Date.now() - lastActive > 30000;
    var total = 0;
    var ws = bag.map(function (a) {
      var w = a.w;
      if (cozy && COZY[a.cls]) w *= COZY[a.cls];
      if (a.cls === 'act-sweep') w *= (x > window.innerWidth * 0.6 ? 3 : 0.5);
      total += w;
      return w;
    });
    var r = Math.random() * total, idx = bag.length - 1;
    for (var i = 0; i < bag.length; i++) { r -= ws[i]; if (r <= 0) { idx = i; break; } }
    return bag.splice(idx, 1)[0];
  }

  function flash(cls, ms) {
    mascot.classList.add(cls);
    later(function () { mascot.classList.remove(cls); }, ms);
  }

  function spawnDust() {
    var mr = mascot.getBoundingClientRect();
    var s = document.createElement('span');
    s.className = 'm-dust';
    s.style.left = (mr.left + (facing > 0 ? 4 : 40)) + 'px';
    s.style.top = (mr.bottom - 6) + 'px';
    document.body.appendChild(s);
    s.addEventListener('animationend', function () { s.remove(); });
  }

  function bumpWallet() {
    var el = wallet.querySelector('.m-count');
    el.textContent = String(Number(el.textContent) + 1);
    wallet.classList.add('pop');
    later(function () { wallet.classList.remove('pop'); }, 320);
  }

  /* per-act stage directions on top of the shared setAct slot */
  var ACT_TIMELINES = {
    'act-moto': function (dur) {
      /* ride across the screen with a dust trail, then park */
      var from = x;
      var dir = x > window.innerWidth * 0.5 ? -1 : 1;
      var to = Math.max(8, Math.min(window.innerWidth - 130, from + dir * (240 + Math.random() * 200)));
      face(dir);
      sweepIv = setInterval(spawnDust, 130);
      var t0 = performance.now(), rideDur = Math.max(400, dur - 500);
      function step(now) {
        if (actCls !== 'act-moto') { clearInterval(sweepIv); sweepIv = 0; return; }
        var p = Math.min(1, (now - t0) / rideDur);
        place(from + (to - from) * p);
        if (p < 1) requestAnimationFrame(step);
        else { clearInterval(sweepIv); sweepIv = 0; }
      }
      requestAnimationFrame(step);
    },
    'act-nap': function (dur) {
      later(function () { say('Zzz...', 1600); }, 1400);
      later(function () { bodyAnim('m-jump', 560); }, 3400);
    },
    'act-laptop': function (dur) {
      later(function () { mascot.classList.add('m-gone'); }, 3800);
      later(function () { mascot.classList.remove('m-gone'); }, 4400);
    },
    'act-camp': function (dur) {
      later(function () { say('♥', 1600); }, Math.round(dur * 0.6));
    },
    'act-firefly': function (dur) {
      later(function () { bodyAnim('m-hop', 200); }, 1000);
      later(function () { bodyAnim('m-hop', 200); }, 2200);
      later(function () {
        mascot.classList.add('ff-away');
        say('…', 1200);
        later(function () { mascot.classList.remove('ff-away'); }, 1200);
      }, 3200);
    },
    'act-coffee': function (dur) {
      later(function () { flash('sip', 700); }, 900);
      later(function () { flash('sip', 700); }, 2100);
      later(function () { bodyAnim('m-hop', 220); say('!', 900); }, Math.round(dur * 0.7));
    },
    'act-chest': function (dur) {
      later(function () { flash('hold', 2000); }, 800);
      later(function () { bumpWallet(); }, 2200);
    },
    'act-sweep': function (dur) {
      sweepIv = setInterval(spawnDust, 300);
      later(function () { clearInterval(sweepIv); sweepIv = 0; }, 4200);
      later(function () { flash('brow', 800); }, Math.round(dur * 0.7));
    },
    'act-wipe': function (dur) {
      later(function () { mascot.classList.add('off'); flash('wiping', 1600); }, 500);
      later(function () { mascot.classList.remove('off'); }, 2400);
      later(function () { flash('hairfix', 700); }, 3200);
    },
    'act-music': function (dur) {
      say('♪', 1400);
      later(function () { say('♫', 1400); }, 1600);
      later(function () { say('♪', 1400); }, 3200);
    },
    'act-map': function (dur) {
      later(function () { face(-1); }, 1500);
      later(function () { face(1); }, 2400);
      later(function () { flash('scratch', 800); say('hm?', 1000); }, 3400);
    },
    'act-plant': function (dur) {
      later(function () { flash('nod', 600); say('♥', 1200); }, dur - 2000);
    },
    'act-glint': function (dur) {
      later(function () { flash('pushg', 900); }, 400);
      later(function () { flash('glint', 600); say('!', 900); }, 1000);
      later(function () { flash('nod', 600); }, 2400);
    },
    'act-ramen': function (dur) {
      later(function () { say('♥', 1600); }, Math.round(dur * 0.55));
      later(function () { say('★', 1200); }, 3400);
    },
    'act-aura': function (dur) {
      sweepIv = setInterval(spawnDust, 260);
      later(function () { clearInterval(sweepIv); sweepIv = 0; }, Math.round(dur * 0.65));
      later(function () { flash('shrug', 700); }, Math.round(dur * 0.75));
    },
    'act-ninja': function (dur) {
      later(function () { flash('puff', 1200); flash('log', 2000); }, Math.round(dur * 0.45));
      later(function () { flash('wave', 800); }, Math.round(dur * 0.8));
    },
    'act-sweat': function (dur) {
      later(function () { say('...', 1400); }, 1600);
      later(function () { bodyAnim('m-hop', 220); }, Math.round(dur * 0.7));
    }
  };

  /* exclusive slots: one act, one trick and one body anim at a time,
     so props from different animations never overlap */
  var actCls = '', actTimer = 0;
  function setAct(cls, ms, onEnd) {
    clearTimeout(actTimer);
    if (actCls) mascot.classList.remove(actCls);
    actCls = cls || '';
    /* stage directions and bubbles never bleed into the next act */
    tlTimers.forEach(clearTimeout);
    tlTimers = [];
    clearInterval(sweepIv);
    sweepIv = 0;
    clearTimeout(emoteTimer);
    TRANSIENTS.forEach(function (c) { mascot.classList.remove(c); });
    if (trickCls) cancelTrick(); /* acts and tricks never share the stage */
    if (!cls) return;
    mascot.classList.add(cls);
    if (ms) {
      actTimer = setTimeout(function () {
        if (actCls === cls) { mascot.classList.remove(cls); actCls = ''; }
        if (onEnd) onEnd();
      }, ms);
    }
  }
  var trickCls = '', trickTimer = 0, seqTimers = [];
  function cancelTrick() {
    clearTimeout(trickTimer);
    seqTimers.forEach(clearTimeout);
    seqTimers = [];
    if (trickCls) { mascot.classList.remove(trickCls); trickCls = ''; }
  }
  function setTrick(cls, ms) {
    clearTimeout(trickTimer);
    if (actCls) { clearTimeout(actTimer); mascot.classList.remove(actCls); actCls = ''; }
    if (trickCls) mascot.classList.remove(trickCls);
    trickCls = cls || '';
    if (!cls) return;
    mascot.classList.add(cls);
    if (ms) {
      trickTimer = setTimeout(function () {
        if (trickCls === cls) { mascot.classList.remove(cls); trickCls = ''; }
      }, ms);
    }
  }
  var bodyCls = '', bodyTimer = 0;
  function bodyAnim(c, ms) {
    clearTimeout(bodyTimer);
    if (bodyCls) mascot.classList.remove(bodyCls);
    bodyCls = c;
    mascot.classList.add(c);
    bodyTimer = setTimeout(function () {
      if (bodyCls === c) { mascot.classList.remove(c); bodyCls = ''; }
    }, ms);
  }
  /* dust kicked up while he runs to the house */
  function dustRun(nx, cb, speed) {
    var iv = setInterval(spawnDust, 90);
    walkTo(nx, function () { clearInterval(iv); if (cb) cb(); }, speed);
  }

  var walkGen = 0;
  function walkTo(nx, cb, speed) {
    if (!mascot) { if (cb) cb(); return; }
    if (reduced) { place(nx); if (cb) cb(); return; }
    var gen = ++walkGen;
    mascot.classList.add('m-walk');
    var from = x, dist = Math.abs(nx - from);
    var dur = Math.max(260, dist / (speed || 0.3));
    var t0 = performance.now();
    face(nx > from ? 1 : -1);
    function step(now) {
      /* a newer walk or a scroll cancel drops m-walk / bumps gen */
      if (gen !== walkGen || !mascot.classList.contains('m-walk')) return;
      var p = Math.min(1, (now - t0) / dur);
      place(from + (nx - from) * p);
      if (p < 1) requestAnimationFrame(step);
      else { mascot.classList.remove('m-walk'); if (cb) cb(); }
    }
    requestAnimationFrame(step);
  }

  /* --- theme tricks (never over 15s) --- */
  function burnSeq() {
    cancelTrick();
    setTrick('m-burn', 2000);
    seqTimers.push(setTimeout(function () { setTrick('as-skel', 3000); }, 2000));
    seqTimers.push(setTimeout(function () { say(lang === 'fr' ? 'ouf !' : 'ok!'); }, 5500));
  }
  function torchSeq() { cancelTrick(); setTrick('on-torch', 8000); }

  /* --- idle life (durations per act entry, never over 15s) --- */
  function idleAct(force) {
    if (state !== 'idle' && !force) return;
    state = 'act';
    var a = force || pickAct();
    var dur = a.min + Math.random() * (a.max - a.min);
    if (a.cls === 'act-block') { coinAct(); return; }
    /* setAct first: it clears tlTimers, so the timeline schedules after it */
    setAct(a.cls, dur, function () { state = 'idle'; idleLoop(); });
    var tl = ACT_TIMELINES[a.cls];
    if (tl) tl(dur);
  }
  function idleLoop() {
    if (state !== 'idle') return;
    later(function () {
      if (state !== 'idle') return;
      var r = Math.random();
      if (r < 0.40) idleAct();
      else if (r < 0.62) {
        setAct('');
        state = 'walk';
        walkTo(8 + Math.random() * (window.innerWidth - 130), function () { state = 'idle'; idleLoop(); });
      } else if (r < 0.76) houseVisit();
      else { bodyAnim('m-hop', 200); later(idleLoop, 1300); }
    }, 3000);
  }

  /* --- house in / out --- */
  function houseDoorX() { return window.innerWidth - 80; }
  function houseVisit() {
    if (state === 'house' || booting) return;
    state = 'house';
    clearTimers();
    setAct('');
    var hx = houseDoorX();
    /* sprint to the door with a dust trail, stay 10-15s, stroll back out */
    dustRun(hx, function () {
      house.classList.add('door-open');
      later(function () {
        mascot.classList.add('m-gone');
        later(function () {
          house.classList.remove('door-open');
          house.classList.add('lit', 'smoking');
          later(function () {
            house.classList.remove('smoking');
            house.classList.remove('lit');
            house.classList.add('door-open');
            later(function () {
              mascot.classList.remove('m-gone');
              walkTo(hx - 64, function () {
                house.classList.remove('door-open');
                state = 'idle';
                idleLoop();
              }, 0.5);
            }, 500);
            }, 5000 + Math.random() * 4000);
        }, 350);
      }, 400);
    }, 0.9);
  }

  /* --- coin sequence on internal buttons --- */
  function spawnCoin(cx, top) {
    var c = document.createElement('span');
    c.className = 'm-coin-fly';
    document.body.appendChild(c);
    c.style.left = cx + 'px';
    c.style.top = top + 'px';
    var wr = wallet.getBoundingClientRect();
    var anim = c.animate([
      { transform: 'translate(-50%, 0)', opacity: 1 },
      { transform: 'translate(-50%, -46px)', opacity: 1, offset: 0.45 },
      { transform: 'translate(' + (wr.left + 14 - cx) + 'px,' + (wr.top - top) + 'px) scale(0.6)', opacity: 0.9 }
    ], { duration: 900, easing: 'steps(12)' });
    anim.onfinish = function () {
      c.remove();
      bumpWallet();
    };
  }
  /* --- his own coin habit: a breakable ? block above him ---
     1-3 hits; he bumps the first one, the user can click the rest,
     then it shatters and leaves the DOM */
  function coinAct() {
    state = 'act';
    /* the bubble would sit right where the block spawns */
    clearTimeout(emoteTimer);
    mascot.classList.remove('emote');
    var mr = mascot.getBoundingClientRect();
    var bx = mr.left + 11, by = mr.top - 34;
    var hits = 1 + Math.floor(Math.random() * 3);
    var b = document.createElement('span');
    b.className = 'm-block';
    b.textContent = '?';
    b.style.left = bx + 'px';
    b.style.top = by + 'px';
    document.body.appendChild(b);
    var dead = false;
    function shatter() {
      if (dead) return;
      dead = true;
      b.classList.add('shatter');
      setTimeout(function () {
        b.remove();
        say('+1', 800);
        setAct('act-pat', 900, function () { state = 'idle'; idleLoop(); });
      }, 420);
    }
    function bump() {
      if (dead) return;
      b.classList.remove('bumped');
      void b.offsetWidth;
      b.classList.add('bumped');
      setTimeout(function () { b.classList.remove('bumped'); }, 320);
      spawnCoin(bx + 13, by + 26);
      hits--;
      if (hits <= 0) setTimeout(shatter, 260);
    }
    b.addEventListener('click', bump);
    later(function () { bodyAnim('m-jump', 560); }, 150);
    setTimeout(bump, 400); /* his own first hit */
    setTimeout(shatter, 3600); /* fallback: the block never outlives the act */
  }

  /* --- section remarks: 5s debounce so fast scrolling stays quiet --- */
  var remarkTimer = 0;
  function setPose(id) {
    if (!mascot || booting || state === 'house') return;
    clearTimeout(remarkTimer);
    remarkTimer = setTimeout(function () {
      var sec = document.getElementById(id);
      if (sec) {
        sec.classList.add('sec-hl');
        setTimeout(function () { sec.classList.remove('sec-hl'); }, 1600);
      }
      setAct(pick(SECTION_ACTS), 5000);
      var lines = (REMARKS[lang] || REMARKS.en)[id];
      if (lines) say(pick(lines), 3500);
    }, 5000);
  }

  /* --- click routing --- */
  if (mascot) {
    mascot.addEventListener('click', function () {
      bodyAnim('m-jump', 560);
      say(pick(EMOTES[lang] || EMOTES.en));
    });
  }

  /* --- boot: he steps out of the house --- */
  function bootStart() {
    place(houseDoorX());
    mascot.classList.add('m-gone');
    house.classList.add('door-open');
    later(function () {
      mascot.classList.remove('m-gone');
      house.classList.remove('door-open');
      booting = false;
      state = 'idle';
      say(lang === 'fr' ? 'salut !' : 'hi!');
      /* a short nearby stroll, not a cross-screen trek */
      var dist = 30 + Math.random() * 90;
      var dir = Math.random() < 0.75 ? -1 : 1;
      var nx = Math.max(8, Math.min(window.innerWidth - 130, houseDoorX() + dir * dist));
      walkTo(nx, idleLoop, 0.6);
    }, 600);
  }
  if (mascot) bootStart();

  /* --- visitor activity tracking + tab pause/resume --- */
  ['mousemove', 'scroll', 'keydown', 'pointerdown'].forEach(function (ev) {
    window.addEventListener(ev, function () { lastActive = Date.now(); }, { passive: true });
  });
  var paused = false;
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      paused = true;
      clearTimers();
      clearTimeout(actTimer);
      clearTimeout(trickTimer);
      clearTimeout(remarkTimer);
      clearInterval(sweepIv);
      tlTimers.forEach(clearTimeout);
      tlTimers = [];
    } else if (paused) {
      paused = false;
      setAct('');
      cancelTrick();
      mascot.classList.remove('m-walk', 'm-gone', 'ff-away', 'off');
      if (booting) bootStart();
      else { state = 'idle'; idleLoop(); }
    }
  });

  // edge fade on the mobile link rail while it overflows
  var rail = document.querySelector('.nav-links');
  var navInner = document.querySelector('.nav-inner');
  function railFade() {
    if (!rail || !navInner) return;
    navInner.classList.toggle('rail-fade', rail.scrollWidth > rail.clientWidth + 2);
  }
  window.addEventListener('resize', railFade);
  railFade();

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
      setPose(e.target.id);
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  Object.keys(map).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) obs.observe(el);
  });
})();