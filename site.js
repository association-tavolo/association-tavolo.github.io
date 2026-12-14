(function () {
  var root = document.documentElement;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Menu on small screens
  var btn = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
  });
  document.getElementById('year').textContent = new Date().getFullYear();

  // Header tightens once you leave the top
  var header = document.querySelector('.site-header');
  var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 40); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Hero arrives once
  requestAnimationFrame(function () { root.classList.add('loaded'); });

  if (!('IntersectionObserver' in window)) { root.classList.add('no-io'); return; }

  // Underline the section you are reading
  var links = {};
  nav.querySelectorAll('a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting && links[en.target.id]) {
        Object.keys(links).forEach(function (k) { links[k].classList.remove('current'); });
        links[en.target.id].classList.add('current');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });

  // "What we do": light up the item nearest the middle of the screen
  var items = Array.prototype.slice.call(document.querySelectorAll('.work li'));
  var list = document.querySelector('.work');
  var ticking = false;
  var pick = function () {
    ticking = false;
    var r = list.getBoundingClientRect(), mid = window.innerHeight / 2;
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    var best = null, bestD = Infinity;
    items.forEach(function (li) {
      var b = li.getBoundingClientRect(), d = Math.abs((b.top + b.bottom) / 2 - mid);
      if (d < bestD) { bestD = d; best = li; }
    });
    items.forEach(function (li) { li.classList.toggle('active', li === best); });
  };
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(pick); } }, { passive: true });
  pick();

  if (still) return;

  // Photos unveil once. Watch the photo's container: a fully clipped
  // photo counts as invisible, so it would never report itself.
  var photos = document.querySelectorAll('main .photo:not(.hero-bg)');
  var unveil = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target._photo.classList.add('in'); obs.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  photos.forEach(function (p) {
    var box = p.parentElement;
    if (box._photo) return; // one photo per box; any extra just stays visible
    box._photo = p;
    p.classList.add('veil');
    unveil.observe(box);
  });

  // Numbers count up
  var counters = document.querySelectorAll('[data-count]');
  var count = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      obs.unobserve(en.target);
      var el = en.target, end = +el.dataset.count, t0 = null, dur = 1400;
      el.textContent = '0';
      var step = function (t) {
        if (!t0) t0 = t;
        var p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  counters.forEach(function (c) { count.observe(c); });

  // The brand quote rises word by word
  var quote = document.querySelector('.brand-quote');
  if (quote) {
    var words = quote.textContent.trim().split(/\s+/);
    quote.setAttribute('aria-label', quote.textContent.trim());
    quote.innerHTML = words.map(function (w, i) {
      return '<span class="w" aria-hidden="true" style="--i:' + i + '"><span>' + w + '</span></span>';
    }).join(' ');
    new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { quote.classList.add('in'); obs.unobserve(quote); }
      });
    }, { threshold: 0.5 }).observe(quote);
  }
})();
