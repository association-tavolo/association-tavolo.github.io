/* Fireflies: small warm lights that drift slowly and pulse.
   Drawn on a canvas inside each element marked data-fireflies.
   Paused when off screen; not drawn at all for reduced motion. */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var hosts = document.querySelectorAll('[data-fireflies]');
  if (!hosts.length || !window.requestAnimationFrame) return;
  var small = window.matchMedia('(max-width: 900px)').matches;

  hosts.forEach(function (host) {
    var canvas = document.createElement('canvas');
    canvas.className = 'fireflies';
    canvas.setAttribute('aria-hidden', 'true');
    host.insertBefore(canvas, host.firstChild);
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = 0, h = 0, flies = [], running = false, last = 0;
    var density = +host.dataset.fireflies || 1;

    function size() {
      w = host.clientWidth; h = host.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round((w * h) / (small ? 60000 : 38000) * density);
      n = Math.max(6, Math.min(n, small ? 14 : 34));
      while (flies.length < n) flies.push(make());
      flies.length = n;
    }
    function make() {
      return {
        x: Math.random() * w, y: Math.random() * h,
        r: 1.2 + Math.random() * 1.8,
        a: Math.random() * Math.PI * 2,          // heading
        v: 6 + Math.random() * 10,               // px per second: slow
        t: Math.random() * 10,                   // pulse phase
        p: 1.8 + Math.random() * 2.6             // pulse period, seconds
      };
    }
    function step(now) {
      if (!running) return;
      var dt = Math.min((now - (last || now)) / 1000, 0.05); last = now;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (var i = 0; i < flies.length; i++) {
        var f = flies[i];
        f.a += (Math.random() - 0.5) * 0.9 * dt;  // wander gently
        f.x += Math.cos(f.a) * f.v * dt;
        f.y += Math.sin(f.a) * f.v * dt - 2 * dt; // a slight lift
        if (f.x < -20) f.x = w + 20; else if (f.x > w + 20) f.x = -20;
        if (f.y < -20) f.y = h + 20; else if (f.y > h + 20) f.y = -20;
        f.t += dt;
        var glow = Math.pow(Math.max(0, Math.sin((f.t / f.p) * Math.PI * 2)), 2);
        if (glow < 0.02) continue;
        var R = f.r * 7;
        var g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, R);
        g.addColorStop(0, 'rgba(255, 244, 170,' + (0.95 * glow) + ')');
        g.addColorStop(0.25, 'rgba(230, 240, 120,' + (0.35 * glow) + ')');
        g.addColorStop(1, 'rgba(200, 230, 90, 0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(f.x, f.y, R, 0, Math.PI * 2); ctx.fill();
      }
      requestAnimationFrame(step);
    }
    function start() { if (!running) { running = true; last = 0; requestAnimationFrame(step); } }
    function stop() { running = false; }

    size();
    window.addEventListener('resize', size);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { e[0].isIntersecting ? start() : stop(); }).observe(host);
    } else { start(); }
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  });
})();
