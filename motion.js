(function () {
  var v = document.querySelector('.mo-video');
  if (!v) return;
  var caps = document.querySelectorAll('.mo-cap>span'), steps = document.querySelectorAll('.mo-steps i');
  var MARK = [0, 2.8, 6.0, 9.3, 14.5], now = 0, visible = false, raf = 0;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function show(i) {
    if (i === now) return;
    now = i;
    caps.forEach(function (el, k) { el.classList.toggle('on', k === i); });
    steps.forEach(function (el, k) {
      el.classList.toggle('on', i === 4 || (k === 0 && i <= 1) || (k === 1 && i === 2) || (k === 2 && i === 3));
    });
  }
  function tick() {
    var i = 0;
    MARK.forEach(function (m, k) { if (v.currentTime >= m - .05) i = k; });
    show(i);
    raf = v.paused ? 0 : requestAnimationFrame(tick);
  }
  v.addEventListener('play', function () { if (!raf) raf = requestAnimationFrame(tick); });
  if (still) { show(4); return; }
  function play() {
    if (!visible || document.hidden) return;
    var p = v.play();
    if (p) p.catch(function () {});
  }
  new IntersectionObserver(function (es) {
    visible = es[0].isIntersecting;
    if (visible) setTimeout(play, Math.max(0, 2900 - performance.now()));
    else v.pause();
  }, { threshold: .35 }).observe(v);
  document.addEventListener('visibilitychange', function () { if (document.hidden) v.pause(); else play(); });
})();
