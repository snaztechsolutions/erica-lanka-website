/* Erica TV – looping animated photo show (autoplay, pauses when off-screen) */
(function () {
  var screen = document.getElementById('tvScreen');
  if (!screen) return;
  var slides = [].slice.call(screen.querySelectorAll('.tv-slide'));
  var dotsBox = document.getElementById('tvDots');
  var bar = screen.querySelector('.tv-progress i');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DUR = reduce ? 7000 : 5200;
  var idx = 0, timer = null, visible = false, started = 0, remain = DUR;

  /* sparkles */
  var sp = screen.querySelector('.tv-sparks');
  if (sp && !reduce) for (var k = 0; k < 18; k++) {
    var s = document.createElement('i');
    s.style.left = (Math.random() * 100) + '%';
    s.style.animationDelay = (-Math.random() * 6) + 's';
    s.style.animationDuration = (4 + Math.random() * 4) + 's';
    s.style.setProperty('--sz', (2 + Math.random() * 4).toFixed(1) + 'px');
    if (k % 3 === 0) s.className = 'p';
    sp.appendChild(s);
  }

  /* dots */
  var dots = slides.map(function (sl, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'tab');
    b.setAttribute('aria-label', 'Picture ' + (i + 1));
    b.addEventListener('click', function () { go(i, true); });
    dotsBox && dotsBox.appendChild(b);
    return b;
  });

  /* make sure the next image is loaded before we need it */
  function warm(i) {
    var im = slides[i % slides.length].querySelector('img');
    if (im && im.loading === 'lazy') im.loading = 'eager';
  }

  function paint() {
    slides.forEach(function (sl, i) {
      var on = i === idx;
      sl.classList.toggle('is-on', on);
      sl.setAttribute('aria-hidden', on ? 'false' : 'true');
      if (on) { sl.classList.remove('kb'); void sl.offsetWidth; sl.classList.add('kb'); }
    });
    dots.forEach(function (d, i) { d.classList.toggle('on', i === idx); d.setAttribute('aria-selected', i === idx); });
    if (bar) { bar.style.transition = 'none'; bar.style.width = '0%'; void bar.offsetWidth; }
  }

  function zap() {
    if (reduce) return;
    screen.classList.remove('zap'); void screen.offsetWidth; screen.classList.add('zap');
  }

  function go(i, user) {
    idx = (i + slides.length) % slides.length;
    if (user || idx % 3 === 0) zap();
    paint(); warm(idx + 1);
    remain = DUR; run();
  }

  function run() {
    clearTimeout(timer);
    if (!visible || document.hidden) return;
    started = Date.now();
    if (bar) { bar.style.transition = 'width ' + remain + 'ms linear'; bar.style.width = '100%'; }
    timer = setTimeout(function () { go(idx + 1); }, remain);
  }

  function pause() {
    if (!timer) return;
    clearTimeout(timer); timer = null;
    remain = Math.max(400, remain - (Date.now() - started));
    if (bar) { var w = getComputedStyle(bar).width; bar.style.transition = 'none'; bar.style.width = w; }
  }

  /* swipe on phones */
  var x0 = null;
  screen.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  screen.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1), true);
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting;
      if (visible) { screen.classList.add('live'); warm(0); warm(1); run(); } else pause();
    }, { threshold: 0.25 }).observe(screen);
  } else { visible = true; screen.classList.add('live'); }
  document.addEventListener('visibilitychange', function () { document.hidden ? pause() : run(); });

  paint();
  run();
})();
