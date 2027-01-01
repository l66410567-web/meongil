/* 온라인조문관 먼길 첫 화면 연출. 접수·체험 창·방문 분석은 script.js */
(function () {
  /* 화면에 들어올 때 차례로 나타나기 */
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('anim');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('on');
        io.unobserve(e.target);
      });
    }, { threshold: .05 });
    document.querySelectorAll('body .rv').forEach(function (el) { io.observe(el); });
  }

  /* 속마음과 답은 각각 한 화면. 스스로 넘어가지 않고, 읽는 분이 내릴 때 다음이 보입니다 */
  if (document.documentElement.classList.contains('anim')) {
    var seen = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('on');
        seen.unobserve(e.target);
      });
    }, { threshold: .15 });
    document.querySelectorAll('#why .fin-box').forEach(function (el) { seen.observe(el); });
    var line = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); line.unobserve(e.target); } });
    }, { threshold: 0, rootMargin: '0px 0px -14% 0px' });
    document.querySelectorAll('#why .ln').forEach(function (el) { line.observe(el); });
    var step = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); step.unobserve(e.target); } });
    }, { threshold: 0, rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('.flow > li').forEach(function (el) { step.observe(el); });
  }

  /* 답례품: 누르면 사진을 크게, 구성을 함께 보여 줍니다 */
  var view = document.getElementById('gift-view');
  if (view && view.showModal) {
    document.querySelectorAll('.gift').forEach(function (b) {
      b.addEventListener('click', function () {
        var img = b.querySelector('img'), big = view.querySelector('img');
        big.src = img.getAttribute('src'); big.alt = img.alt;
        view.querySelector('h3').textContent = b.querySelector('b').textContent;
        view.querySelector('ul').innerHTML = b.parentNode.querySelector('.parts').innerHTML;
        view.showModal(); view.scrollTop = 0;
      });
    });
    view.addEventListener('click', function (e) { if (e.target === view || e.target.closest('.gv-x')) view.close(); });
  }

  var bar = document.getElementById('bar');
  new IntersectionObserver(function (es) { bar.classList.toggle('show', !es[0].isIntersecting); }, { threshold: .25 })
    .observe(document.querySelector('.hero-cta'));
})();
