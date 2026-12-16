(function () {
  var root = document.documentElement;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var nav = document.getElementById('site-nav');
  document.getElementById('year').textContent = new Date().getFullYear();

  // Header tightens once you leave the top; the line under it fills as you read
  var header = document.querySelector('.site-header');
  var bar = document.querySelector('.progress span');
  var hero = document.querySelector('.hero-inner');
  var heroH = document.querySelector('.hero').offsetHeight;
  var frame = false;
  var onScroll = function () {
    frame = false;
    var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle('scrolled', y > 40);
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
    if (!still && y < heroH) {
      hero.style.transform = 'translateY(' + (y * 0.25) + 'px)';
      hero.style.opacity = String(1 - Math.min(y / heroH, 1) * 0.8);
    }
  };
  window.addEventListener('scroll', function () { if (!frame) { frame = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', function () { heroH = document.querySelector('.hero').offsetHeight; });
  onScroll();

  // Hero arrives once
  requestAnimationFrame(function () { root.classList.add('loaded'); });

  if (!('IntersectionObserver' in window)) { root.classList.add('no-io'); return; }

  // Underline the section you are reading
  var headerCta = document.querySelector('.header-cta');
  var links = {};
  nav.querySelectorAll('a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      Object.keys(links).forEach(function (k) { links[k].classList.remove('current'); });
      headerCta.classList.toggle('current', en.target.id === 'join');
      if (links[en.target.id]) {
        links[en.target.id].classList.add('current');
        if (nav.scrollWidth > nav.clientWidth) {
          var a = links[en.target.id];
          nav.scrollTo({ left: a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2, behavior: still ? 'auto' : 'smooth' });
        }
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });
  // at the very top nothing is highlighted: the hero (#home) has no menu link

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

  // Parallax: the big photos drift more slowly than the page as you scroll.
  // Each photo gets a frame that keeps its size and shape; the picture inside
  // is a little larger and slides up or down within it.
  var frames = [];
  document.querySelectorAll('main .photo.fade-left, main .work-wrap .lemur, main .impact-grid > .photo').forEach(function (img) {
    var pos = getComputedStyle(img).objectPosition;
    var box = document.createElement('div');
    box.className = img.className + ' px';
    img.className = 'px-img';
    img.style.objectPosition = pos;
    img.parentNode.insertBefore(box, img);
    box.appendChild(img);
    frames.push({ box: box, img: img });
  });
  function collectSlides() {
    document.querySelectorAll('.em-slide').forEach(function (s) {
      var img = s.querySelector('.photo');
      if (!img || s._px) return;
      s._px = true; s.classList.add('px');
      frames.push({ box: s, img: img });
    });
  }
  var pxTicking = false;
  function parallax() {
    pxTicking = false;
    var vh = window.innerHeight;
    frames.forEach(function (f) {
      var r = f.box.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100 || !r.height) return;
      var p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1 .. 1
      p = Math.max(-1, Math.min(1, p));
      f.img.style.transform = 'translate3d(0,' + (p * r.height * 0.08).toFixed(1) + 'px,0) scale(1.2)';
    });
  }
  function ask() { if (!pxTicking) { pxTicking = true; requestAnimationFrame(parallax); } }
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  document.addEventListener('DOMContentLoaded', function () { collectSlides(); ask(); });
  ask();

  // Section headings rise from behind a mask; divider lines draw across
  var once = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); obs.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('main .display').forEach(function (h) {
    h.innerHTML = '<span class="rise">' + h.innerHTML + '</span>';
    once.observe(h);
  });
  document.querySelectorAll('.work li, .impact').forEach(function (el, i) {
    el.classList.add('line');
    el.style.setProperty('--d', (i % 3) * 120 + 'ms');
    once.observe(el);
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

  // The brand quote rises word by word (re-run when the language changes)
  var quote = document.querySelector('.brand-quote');
  window.tavoloSplitQuote = function (q) {
    var text = q.textContent.trim();
    q.setAttribute('aria-label', text);
    q.innerHTML = text.split(/\s+/).map(function (w, i) {
      return '<span class="w" aria-hidden="true" style="--i:' + i + '"><span>' + w + '</span></span>';
    }).join(' ');
  };
  if (quote) {
    window.tavoloSplitQuote(quote);
    new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { quote.classList.add('in'); obs.unobserve(quote); }
      });
    }, { threshold: 0.5 }).observe(quote);
  }
})();
