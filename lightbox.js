/* Photo viewer for News & events.
   Click (or press Enter on) any photo in an event card to open it full screen.
   Swipe, scroll sideways, use the arrows or the keyboard to move between that
   card's photos; Esc, the close button or a click on the dark area closes it. */
(function () {
  var cards = document.querySelectorAll('#news .event');
  if (!cards.length) return;

  var fr = function () { return document.documentElement.lang === 'fr'; };
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.innerHTML =
    '<button class="lb-close" type="button">&times;</button>' +
    '<button class="lb-prev" type="button">&#8249;</button>' +
    '<div class="lb-track" tabindex="-1"></div>' +
    '<button class="lb-next" type="button">&#8250;</button>' +
    '<p class="lb-count" aria-live="polite"></p>';
  document.body.appendChild(box);
  var track = box.querySelector('.lb-track');
  var count = box.querySelector('.lb-count');
  var prev = box.querySelector('.lb-prev');
  var next = box.querySelector('.lb-next');
  var close = box.querySelector('.lb-close');
  var opener = null, total = 0;

  function labels() {
    close.setAttribute('aria-label', fr() ? 'Fermer' : 'Close');
    prev.setAttribute('aria-label', fr() ? 'Photo précédente' : 'Previous photo');
    next.setAttribute('aria-label', fr() ? 'Photo suivante' : 'Next photo');
    box.setAttribute('aria-label', fr() ? 'Photos' : 'Photos');
  }
  function current() { return Math.round(track.scrollLeft / track.clientWidth); }
  function update() {
    var i = current();
    count.textContent = (i + 1) + ' / ' + total;
    prev.disabled = i <= 0;
    next.disabled = i >= total - 1;
  }
  function go(i) {
    i = Math.max(0, Math.min(total - 1, i));
    track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
  }
  function caption(img) {
    var fig = img.closest('figure');
    var cap = fig && fig.querySelector('figcaption');
    return cap ? cap.textContent : '';
  }
  function open(imgs, start, from) {
    opener = from;
    labels();
    track.innerHTML = '';
    total = imgs.length;
    imgs.forEach(function (img) {
      var slide = document.createElement('figure');
      slide.className = 'lb-slide';
      var big = document.createElement('img');
      big.src = img.getAttribute('src');          // the largest file of each photo
      big.alt = img.alt;
      slide.appendChild(big);
      var c = caption(img);
      if (c) { var fc = document.createElement('figcaption'); fc.textContent = c; slide.appendChild(fc); }
      track.appendChild(slide);
    });
    box.hidden = false;
    document.documentElement.classList.add('lb-open');
    track.scrollLeft = start * track.clientWidth;
    update();
    close.focus();
  }
  function shut() {
    box.hidden = true;
    document.documentElement.classList.remove('lb-open');
    track.innerHTML = '';
    if (opener) opener.focus();
  }

  cards.forEach(function (card) {
    var imgs = Array.prototype.slice.call(card.querySelectorAll('img.photo'));
    imgs.forEach(function (img, i) {
      img.classList.add('zoomable');
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.addEventListener('click', function () { open(imgs, i, img); });
      img.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(imgs, i, img); }
      });
    });
  });

  var t;
  track.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(update, 60); });
  prev.addEventListener('click', function () { go(current() - 1); });
  next.addEventListener('click', function () { go(current() + 1); });
  close.addEventListener('click', shut);
  box.addEventListener('click', function (e) {
    if (e.target === box || e.target.classList.contains('lb-slide')) shut();
  });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') shut();
    else if (e.key === 'ArrowRight') go(current() + 1);
    else if (e.key === 'ArrowLeft') go(current() - 1);
    else if (e.key === 'Tab') {               // keep focus inside the viewer
      var f = [close, prev, next].filter(function (b) { return !b.disabled; });
      var k = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(k + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
    }
  });
  window.addEventListener('resize', function () { if (!box.hidden) track.scrollLeft = current() * track.clientWidth; });
})();
