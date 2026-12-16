/* Hero background video: a black-and-white ruffed lemur in the forest
   (Pixabay, free under the Pixabay Content License; mirrored and looped).
   Loaded only on wider screens, never with reduced motion or data saving,
   so phones keep the still forest photo. */
(function () {
  var v = document.querySelector('.hero-video');
  if (!v) return;
  var c = navigator.connection;
  if (window.matchMedia('(max-width: 900px), (prefers-reduced-motion: reduce)').matches) return;
  if (c && (c.saveData || /2g/.test(c.effectiveType || ''))) return;
  v.src = v.dataset.src;
  v.addEventListener('playing', function () { v.classList.add('on'); }, { once: true });
  var p = v.play();
  if (p && p.catch) p.catch(function () {});
  // pause when the hero is off screen
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) v.play().catch(function () {}); else v.pause(); });
    }).observe(v.parentElement);
  }
})();
