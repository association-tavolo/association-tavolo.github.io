/* News & events: the big photo of each card is a slider of all that card's
   photos. Swipe, scroll sideways, or use the arrows or keyboard to move;
   clicking a small photo shows it in the big view. */
(function () {
  var fr = function () { return document.documentElement.lang === 'fr'; };
  document.querySelectorAll('#news .event').forEach(function (card) {
    var big = card.querySelector('.event-photo');
    var smalls = Array.prototype.slice.call(card.querySelectorAll('img.photo:not(.event-photo)'));
    if (!big || !smalls.length) return;

    var media = document.createElement('div');
    media.className = 'event-media';
    media.setAttribute('role', 'region');
    media.setAttribute('aria-roledescription', 'carousel');
    var track = document.createElement('div');
    track.className = 'em-track';
    track.tabIndex = 0;
    big.parentNode.insertBefore(media, big);
    media.appendChild(track);

    function slide(img, cap) {
      var s = document.createElement('figure');
      s.className = 'em-slide';
      s.style.setProperty('--em-bg', 'url("' + img.getAttribute('src') + '")');
      img.classList.remove('veil'); img.classList.add('in');
      s.appendChild(img);
      if (cap) { var c = document.createElement('figcaption'); c.textContent = cap; s.appendChild(c); }
      track.appendChild(s);
    }
    slide(big, '');
    smalls.forEach(function (sm) {
      var copy = document.createElement('img');
      copy.className = 'photo';
      copy.src = sm.getAttribute('src');
      copy.alt = sm.alt;
      copy.loading = 'lazy';
      var fc = sm.closest('figure') && sm.closest('figure').querySelector('figcaption');
      slide(copy, fc ? fc.textContent : '');
    });
    var total = smalls.length + 1;

    var prev = document.createElement('button'), next = document.createElement('button');
    prev.type = next.type = 'button';
    prev.className = 'em-prev'; next.className = 'em-next';
    prev.innerHTML = '&#8249;'; next.innerHTML = '&#8250;';
    var count = document.createElement('p');
    count.className = 'em-count';
    count.setAttribute('aria-live', 'polite');
    media.appendChild(prev); media.appendChild(next); media.appendChild(count);

    function cur() { return Math.round(track.scrollLeft / track.clientWidth); }
    function go(i) {
      i = Math.max(0, Math.min(total - 1, i));
      track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
    }
    function update() {
      var i = cur();
      count.textContent = (i + 1) + ' / ' + total;
      prev.disabled = i <= 0; next.disabled = i >= total - 1;
      prev.setAttribute('aria-label', fr() ? 'Photo précédente' : 'Previous photo');
      next.setAttribute('aria-label', fr() ? 'Photo suivante' : 'Next photo');
      media.setAttribute('aria-label', fr() ? 'Photos' : 'Photos');
      smalls.forEach(function (sm, k) { var f = sm.closest('figure') || sm; f.classList.toggle('is-shown', k + 1 === i); });
    }
    var t;
    track.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(update, 60); });
    prev.addEventListener('click', function () { go(cur() - 1); });
    next.addEventListener('click', function () { go(cur() + 1); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur() - 1); }
    });
    smalls.forEach(function (sm, k) {
      sm.classList.add('pickable');
      sm.tabIndex = 0;
      sm.setAttribute('role', 'button');
      function show() {
        go(k + 1);
        if (media.getBoundingClientRect().top < 60) media.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      sm.addEventListener('click', show);
      sm.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(); }
      });
    });
    window.addEventListener('resize', function () { track.scrollLeft = cur() * track.clientWidth; });
    update();
  });
})();
