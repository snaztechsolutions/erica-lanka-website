/* Erica Lanka — site interactions */
(function () {
  var L = window.ERICA_LINKS || [], I = window.ERICA_ICONS || {}, S = window.ERICA_SETTINGS || {};
  var isAndroid = /Android/i.test(navigator.userAgent);
  var finePointer = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var reduceM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ROOT = (document.querySelector('meta[name="root"]') || {}).content || '';
  var HEART = ROOT + 'assets/img/heart-96.png';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function heart(cls) { return '<img class="hi ' + (cls || '') + '" src="' + HEART + '" alt="" width="20" height="17">'; }

  /* Opens the platform's app on Android (intent:// with web fallback).
     On iPhone the normal https link is a Universal Link, so iOS opens the app when installed. */
  window.ericaHref = function (it) {
    if (isAndroid && it.android) {
      var u = it.url.replace(/^https?:\/\//, '');
      return 'intent://' + u + '#Intent;scheme=https;package=' + it.android +
        ';S.browser_fallback_url=' + encodeURIComponent(it.url) + ';end';
    }
    return it.url;
  };
  window.ericaIcon = function (id) {
    var p = I[id]; return p ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + p + '"/></svg>' : '';
  };
  var ANDROID_PKG = { spotify: 'com.spotify.music', apple: 'com.apple.android.music', youtubeMusic: 'com.google.android.apps.youtube.music', amazon: 'com.amazon.mp3', deezer: 'deezer.android.app', tidal: 'com.aspiro.tidal' };
  var PLATFORM = {
    spotify: { name: 'Spotify', icon: 'spotify' },
    apple: { name: 'Apple Music', icon: 'applemusic' },
    youtubeMusic: { name: 'YouTube Music', icon: 'youtubemusic' },
    amazon: { name: 'Amazon Music', icon: 'amazonmusic' },
    deezer: { name: 'Deezer', icon: 'deezer' },
    tidal: { name: 'TIDAL', icon: 'tidal' }
  };

  /* loader */
  function hideLoader() { var l = document.getElementById('loader'); if (l) l.classList.add('done'); }
  window.addEventListener('load', function () { setTimeout(hideLoader, 500); });
  setTimeout(hideLoader, 3500);
  document.querySelectorAll('.yr').forEach(function (y) { y.textContent = new Date().getFullYear(); });

  /* ===== nav ===== */
  var nav = document.getElementById('nav'), burger = document.getElementById('burger'), links = document.getElementById('navLinks');
  function onScroll() { if (nav) nav.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function closeMenu() { if (!burger) return; burger.classList.remove('open'); links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
  if (burger) burger.addEventListener('click', function () {
    var o = !links.classList.contains('open');
    burger.classList.toggle('open', o); links.classList.toggle('open', o); burger.setAttribute('aria-expanded', o);
    document.body.style.overflow = o ? 'hidden' : '';
  });
  if (links) links.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });

  /* ===== social icon rows ===== */
  document.querySelectorAll('[data-social]').forEach(function (row) {
    L.forEach(function (it, i) {
      if (!it.url) return;
      var a = document.createElement('a'); a.className = 's-icon'; a.href = ericaHref(it); a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', it.name); a.style.setProperty('--c', it.color);
      a.innerHTML = ericaIcon(it.id) + '<span class="tip">' + esc(it.name.toUpperCase()) + '</span>'; row.appendChild(a);
      if (row.hasAttribute('data-pop')) { a.classList.add('reveal'); a.setAttribute('data-anim', 'pop'); a.style.setProperty('--dl', (i * .08) + 's'); }
    });
  });

  /* ===== web design credit ===== */
  var C = S.credit || {};
  if (C.name) document.querySelectorAll('footer').forEach(function (f) {
    if (f.querySelector('.f-credit')) return;
    var p = document.createElement('p'); p.className = 'f-credit';
    p.innerHTML = esc(C.label || 'Website design by') + ' ' + (C.url ? '<a href="' + esc(C.url) + '" target="_blank" rel="noopener">' + esc(C.name) + '</a>' : esc(C.name)) +
      (C.links || []).filter(function (l) { return l && l.url; }).map(function (l) { return ' · <a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + '</a>'; }).join('');
    f.appendChild(p);
  });

  /* ===== audience reach ===== */
  var reach = document.getElementById('reach');
  if (reach) {
    var html = '<span class="reach-line">' + heart() + esc(S.reachLine || 'Reaching Millions Worldwide') + heart() + '</span>';
    var R = (S.reach || []).filter(function (r) { return r && r.value; });
    ['views', 'followers'].forEach(function (g) {
      var items = R.filter(function (r) { return r.group === g; }); if (!items.length) return;
      html += '<div class="reach-group"><span class="reach-h">' + (g === 'views' ? 'Video views' : 'Followers') + '</span>' +
        items.map(function (r) {
          return '<div class="reach-item"><strong class="gold">' + esc(r.value) + '</strong><span>' + esc(r.label) + ' · ' + esc(r.platform) + '</span><small>' + esc(r.period) + '</small></div>';
        }).join('') + '</div>';
    });
    reach.innerHTML = html;
  }

  /* ===== approved clip + GGC artwork ===== */
  document.querySelectorAll('[data-rota-clip]').forEach(function (b) {
    if (S.rota94Clip) { b.href = S.rota94Clip; b.hidden = false; } else b.remove();
  });
  document.querySelectorAll('[data-ggc-art]').forEach(function (box) {
    if (S.ggcArtwork) box.innerHTML = '<img src="' + ROOT + 'assets/img/' + esc(S.ggcArtwork) + '" alt="Global Game Connect 2027, Colombo — official artwork" loading="lazy">';
  });

  /* ===== releases ===== */
  var REL = (window.ERICA_RELEASES || []).slice().sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });
  function fmtDate(d) {
    if (!d) return ''; var p = d.split('-'); var m = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return (p[2] ? +p[2] + ' ' : '') + (p[1] ? m[+p[1] - 1] + ' ' : '') + p[0];
  }
  function relCard(r, i, compact) {
    var btns = Object.keys(PLATFORM).filter(function (k) { return r.links && r.links[k]; }).map(function (k) {
      var href = ericaHref({ url: r.links[k], android: ANDROID_PKG[k] });
      return '<a class="pbtn" href="' + esc(href) + '" target="_blank" rel="noopener">' + ericaIcon(PLATFORM[k].icon) + '<span class="sr-only">Listen on </span>' + PLATFORM[k].name + '</a>';
    }).join('');
    var video = r.video ? '<a class="pbtn video" href="' + esc(r.video) + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>Watch Music Video</a>' : '';
    return '<article class="release reveal" data-anim="tilt" style="--dl:' + ((i % 3) * .12) + 's">' +
      '<div class="r-cover"><img src="' + ROOT + 'assets/img/releases/' + esc(r.cover) + '" alt="Cover of ' + esc(r.title) + ' by Erica Lanka" loading="lazy" width="600" height="600">' +
      (i === 0 && !compact ? '<span class="r-new">LATEST</span>' : '') + '</div>' +
      '<div class="r-body"><span class="r-meta">' + esc(r.type || 'Single') + ' · ' + fmtDate(r.date) + '</span>' +
      '<h3>' + esc(r.title) + '</h3>' + (r.note ? '<p class="r-note">' + esc(r.note) + '</p>' : '') +
      (r.description && !compact ? '<p class="r-desc">' + esc(r.description) + '</p>' : '') +
      (compact ? '' : '<div class="r-links">' + btns + video + '</div>') + '</div></article>';
  }
  var relBox = document.getElementById('releases');
  if (relBox) relBox.innerHTML = REL.map(function (r, i) { return relCard(r, i, false); }).join('');
  var latest = document.getElementById('latestReleases');
  if (latest) {
    var feat = REL.filter(function (r) { return /captain ahoy|lotus tower – feeling/i.test(r.title); });
    if (feat.length < 2) feat = REL.slice(0, 2);
    latest.innerHTML = feat.map(function (r, i) {
      var c = relCard(r, i, true);
      var btns = ['spotify', 'apple', 'youtubeMusic'].filter(function (k) { return r.links && r.links[k]; }).map(function (k) {
        return '<a class="pbtn" href="' + esc(ericaHref({ url: r.links[k], android: ANDROID_PKG[k] })) + '" target="_blank" rel="noopener">' + ericaIcon(PLATFORM[k].icon) + '<span class="sr-only">Listen on </span>' + PLATFORM[k].name + '</a>';
      }).join('');
      return c.replace('</div></article>', (r.description ? '<p class="r-desc">' + esc(r.description) + '</p>' : '') + '<div class="r-links">' + btns + '</div></div></article>');
    }).join('');
  }

  /* ===== media coverage ===== */
  var mediaBox = document.getElementById('mediaList');
  if (mediaBox) {
    var M = (window.ERICA_MEDIA || []).filter(function (m) { return m && m.title; }).sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });
    function mItem(m, i) {
      var ig = /instagram\.com/.test(m.url || '');
      return '<a class="media-item' + (ig ? ' ig' : '') + ' reveal" style="--dl:' + ((i % 3) * .1) + 's" href="' + esc(m.url) + '" target="_blank" rel="noopener">' +
        '<span class="m-top"><span class="m-kind">' + esc(m.kind || 'Article') + '</span>' + (ig ? '<span class="m-via">' + ericaIcon('instagram') + '</span>' : '') + '</span>' +
        '<span class="m-outlet gold">' + esc(m.outlet) + '</span>' +
        '<span class="m-title">' + esc(m.title) + '</span>' +
        '<span class="m-date">' + fmtDate(m.date) + (m.via ? ' · ' + esc(m.via) : '') + '</span>' +
        '<span class="m-go">' + (ig ? 'Watch on Instagram →' : 'Read the original coverage →') + '</span></a>';
    }
    var GROUPS = [['press', 'Press &amp; Interviews'], ['video', 'Video Reports &amp; Features']];
    var out = '';
    GROUPS.forEach(function (g) {
      var items = M.filter(function (m) { return (m.group || 'press') === g[0]; });
      if (items.length) out += '<h3 class="media-h reveal">' + heart() + g[1] + ' <span>' + items.length + '</span></h3><div class="media-grid">' + items.map(mItem).join('') + '</div>';
    });
    mediaBox.innerHTML = out || '<div class="media-empty reveal">' + heart('big') + '<p>Selected press articles, interviews and television appearances will be published here soon.</p><p class="small">For editorial enquiries, please contact Erica’s management.</p></div>';
  }

  /* ===== media kit buttons ===== */
  var KIT = { title: 'Request Media Kit', subject: 'Erica Lanka – Media Kit Request', body: 'Hello Erica Lanka Management,\n\nI’d like to request Erica Lanka’s media kit.\n\nName:\nOrganisation or publication:\nPurpose of the request:\n\nThank you.' };
  document.querySelectorAll('.js-mediakit').forEach(function (b) {
    if (window.ericaMail) b.href = ericaMail.urls(KIT.subject, KIT.body).app;
    b.addEventListener('click', function (e) { if (!window.ericaMail) return; e.preventDefault(); ericaMail.send(KIT, b); });
  });

  /* ===== booking enquiry form ===== */
  var form = document.getElementById('enquiryForm');
  if (form) {
    var sel = form.querySelector('#f-type');
    var TYPES = { live: 'Live Performance', tourism: 'Tourism & Destination Ambassador', brand: 'Brand & Company Ambassador', event: 'Trade Show & Event Ambassador' };
    function pick(t, scroll) {
      if (!TYPES[t]) return; sel.value = t;
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      if (scroll) document.getElementById('enquiry').scrollIntoView({ behavior: reduceM ? 'auto' : 'smooth', block: 'start' });
    }
    document.querySelectorAll('[data-enquiry]').forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); pick(b.getAttribute('data-enquiry'), true); setTimeout(function () { form.querySelector('#f-name').focus({ preventScroll: true }); }, 600); });
    });
    var h = (location.hash || '').replace('#', '');
    if (TYPES[h]) setTimeout(function () { pick(h, true); }, 300);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll('[required]').forEach(function (f) {
        var bad = !f.value.trim() || (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
        f.closest('.field').classList.toggle('err', bad); if (bad && ok) { f.focus(); ok = false; }
      });
      if (!ok) return;
      var v = function (id) { return form.querySelector('#' + id).value.trim(); };
      var type = TYPES[sel.value] || 'General';
      var body = 'Hello Erica Lanka Management,\n\n' +
        'Enquiry type: ' + type + '\n' +
        'Name: ' + v('f-name') + '\n' +
        'Organisation: ' + v('f-org') + '\n' +
        'Email address: ' + v('f-email') + '\n' +
        'Event date or timeframe: ' + v('f-date') + '\n' +
        'Location: ' + v('f-location') + '\n\n' +
        'Short description:\n' + v('f-desc') + '\n\nThank you.';
      var o = { title: 'Send Your Enquiry', subject: 'Erica Lanka – ' + type + ' Enquiry', body: body };
      var btn = form.querySelector('button[type=submit]'), btnHTML = btn.innerHTML;
      function viaEmailApp() {
        btn.disabled = false; btn.innerHTML = btnHTML;
        if (window.ericaMail) ericaMail.send(o, btn);
        else location.href = 'mailto:' + (S.email || '') + '?subject=' + encodeURIComponent(o.subject) + '&body=' + encodeURIComponent(o.body);
      }
      if (form.querySelector('#f-hp').value) return;            /* spam bot */
      if (!S.formService || !window.fetch) return viaEmailApp();
      /* send straight to the management inbox (FormSubmit), fall back to the email app */
      btn.disabled = true; btn.innerHTML = '<span class="spin"></span>Sending…';
      var ctrl = window.AbortController ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
      fetch(S.formService, {
        method: 'POST', signal: ctrl ? ctrl.signal : undefined,
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: o.subject, _template: 'table', _captcha: 'false', _replyto: v('f-email'),
          'Enquiry type': type, Name: v('f-name'), Organisation: v('f-org'), email: v('f-email'),
          'Event date or timeframe': v('f-date'), Location: v('f-location'), 'Short description': v('f-desc'),
          'Sent from': location.href
        })
      }).then(function (r) { return r.json(); }).then(function (d) {
        clearTimeout(timer);
        if (d && (d.success === true || d.success === 'true')) {
          var box = document.getElementById('formThanks');
          box.querySelector('[data-name]').textContent = v('f-name').split(' ')[0];
          form.hidden = true; box.hidden = false; box.classList.add('in');
          box.scrollIntoView({ behavior: reduceM ? 'auto' : 'smooth', block: 'center' });
        } else viaEmailApp();
      }).catch(function () { clearTimeout(timer); viaEmailApp(); });
    });
    var again = document.getElementById('formAgain');
    if (again) again.addEventListener('click', function () {
      form.reset(); form.hidden = false; document.getElementById('formThanks').hidden = true;
      var b = form.querySelector('button[type=submit]'); b.disabled = false;
    });
    form.querySelectorAll('input,textarea').forEach(function (f) { f.addEventListener('input', function () { f.closest('.field').classList.remove('err'); }); });
  }

  /* ===== scroll animations ===== */
  function setAnim(sel, type, stagger) {
    document.querySelectorAll(sel).forEach(function (el, i) {
      if (el.classList.contains('reveal')) return;
      el.classList.add('reveal'); el.setAttribute('data-anim', type);
      if (stagger) el.style.setProperty('--dl', (i % 4) * stagger + 's');
    });
  }
  setAnim('.about-img', 'left');
  setAnim('.about-text p, .stats', 'right');
  setAnim('.book-card', 'tilt', .1);
  setAnim('.work-card', 'zoom', .15);
  setAnim('.sl-col', 'drop', .15);
  setAnim('.g-item', 'flip', .15);
  setAnim('.amb-card', 'tilt', .12);
  setAnim('.tl-item', 'left', .08);
  setAnim('.form-wrap, .kit-box, .bio-box', 'up');
  setAnim('.page-hero .lead, .page-hero .btns', 'up', .1);
  setAnim('footer .f-logo, footer nav, footer small, footer [data-social]', 'up');
  /* letters of script titles rise one by one (word by word on narrow screens) */
  document.querySelectorAll('.title').forEach(function (t) {
    var txt = t.textContent; t.setAttribute('aria-label', txt); t.textContent = '';
    var i = 0;
    txt.split(' ').forEach(function (word, wi) {
      if (wi) t.appendChild(document.createTextNode(' '));
      var w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
      word.split('').forEach(function (c) {
        var sp = document.createElement('span'); sp.className = 'ch'; sp.style.setProperty('--i', i++); sp.textContent = c; w.appendChild(sp);
      });
      t.appendChild(w);
    });
    t.classList.add('split', 'reveal');
  });
  /* rotating gold lotus watermark behind sections marked data-lotus */
  var lotusSVG = '<svg class="sec-lotus parallax" data-speed="-0.15" data-rot="1" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4c3.5 4.5 3.5 11 0 18-3.5-7-3.5-13.5 0-18zM16 22c-5-1-9.5-6-10.5-12 5 0 9.5 4 10.5 12zM16 22c5-1 9.5-6 10.5-12-5 0-9.5 4-10.5 12zM16 22c-6 .5-11.5-2.5-14-7 4.5-1 10 1.5 14 7zM16 22c6 .5 11.5-2.5 14-7-4.5-1-10 1.5-14 7zM4 24c4 3 8 3.5 12 2 4 1.5 8 1 12-2"/></svg>';
  document.querySelectorAll('[data-lotus]').forEach(function (sec, k) {
    sec.insertAdjacentHTML('afterbegin', lotusSVG);
    var l = sec.firstChild; l.style.top = '8%'; l.style[k % 2 ? 'left' : 'right'] = '-8%';
  });

  var rv = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceM) {
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) e.target.classList.add('in');
        else if (e.boundingClientRect.top > innerHeight) e.target.classList.remove('in'); /* replay when scrolling down again */
      });
    }, { threshold: 0.01, rootMargin: '0px 0px -6% 0px' });
    /* anything still waiting when the visitor reaches the very bottom of the page appears too */
    window.addEventListener('scroll', function () {
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4)
        rv.forEach(function (el) { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in'); });
    }, { passive: true });
    rv.forEach(function (el) { ro.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  /* progress bar + parallax */
  var prog = document.getElementById('progress'), pars = document.querySelectorAll('.parallax'), ticking = false;
  function onScrollFx() {
    var h = document.documentElement.scrollHeight - innerHeight;
    if (prog) prog.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')';
    if (!reduceM) pars.forEach(function (p) {
      var r = p.parentElement.getBoundingClientRect(), off = (r.top + r.height / 2 - innerHeight / 2);
      var sp = parseFloat(p.getAttribute('data-speed')) || -.1;
      p.style.transform = 'translateY(' + (off * sp) + 'px)' + (p.getAttribute('data-rot') ? ' rotate(' + (off * .08) + 'deg)' : '');
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScrollFx); } }, { passive: true });
  onScrollFx();

  /* 3D tilt + cursor glow (desktop only) */
  if (finePointer) {
    document.querySelectorAll('.tilt').forEach(function (el) {
      var max = el.classList.contains('wide') ? 5 : 10;
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.transform = 'perspective(1000px) rotateY(' + ((x - .5) * max) + 'deg) rotateX(' + ((.5 - y) * max) + 'deg) scale(1.02)';
        el.style.setProperty('--gx', x * 100 + '%'); el.style.setProperty('--gy', y * 100 + '%');
      });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });
    var glow = document.getElementById('glow');
    if (glow) window.addEventListener('mousemove', function (e) { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; }, { passive: true });
  } else { var g = document.getElementById('glow'); if (g) g.remove(); }

  /* hero photo parallax */
  var hp = document.getElementById('heroPhoto');
  if (hp && !reduceM) {
    var tx = 0, ty = 0;
    if (finePointer) window.addEventListener('mousemove', function (e) { tx = (e.clientX / innerWidth - .5) * 18; ty = (e.clientY / innerHeight - .5) * 10; }, { passive: true });
    (function loop() {
      hp.style.transform = 'translate3d(' + tx + 'px,' + ty + 'px,0)';
      requestAnimationFrame(loop);
    })();
  }

  /* lightbox */
  var lb = document.getElementById('lightbox');
  if (lb) {
    var lbi = lb.querySelector('img');
    document.querySelectorAll('[data-zoom]').forEach(function (f) {
      f.addEventListener('click', function () { var i = f.querySelector('img'); lbi.src = i.getAttribute('data-full') || i.src; lbi.alt = i.alt; lb.classList.add('open'); });
    });
    lb.addEventListener('click', function () { lb.classList.remove('open'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.classList.remove('open'); });
  }
})();

/* Passport Awards vote: copy link + hide automatically after voting closes */
(function () {
  if (Date.now() > Date.UTC(2027, 1, 15, 12)) {
    document.querySelectorAll('[data-vote]').forEach(function (el) { el.remove(); });
    return;
  }
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-copy'), old = b.textContent;
      function done() { b.textContent = 'Link copied ✓'; setTimeout(function () { b.textContent = old; }, 2200); }
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, function () { window.prompt('Copy this link:', t); });
      else window.prompt('Copy this link:', t);
    });
  });
})();
