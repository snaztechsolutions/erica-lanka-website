/* Erica Lanka — Share menu
   Any button with class "js-share" opens a menu to share Erica's Follow page.
   Always shares the permanent address (same as the QR code). */
(function () {
  var URL_ = 'https://ericalanka.com/follow/';
  var TEXT = 'Follow Erica Lanka — Instagram, TikTok, YouTube, Spotify, Apple Music & more:';
  var u = encodeURIComponent(URL_), t = encodeURIComponent(TEXT), tu = encodeURIComponent(TEXT + ' ' + URL_);
  var I = window.ERICA_ICONS || {};
  function svg(p, fill) { return '<svg viewBox="0 0 24 24"><path fill="' + (fill || '#fff') + '" d="' + p + '"/></svg>'; }
  var WA = 'M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.44 9.43M20.08 3.9A11.3 11.3 0 0 0 12.05.58C5.79.58.7 5.67.7 11.93c0 2 .52 3.95 1.52 5.67L.6 23.4l5.94-1.56a11.3 11.3 0 0 0 5.5 1.4h.01c6.26 0 11.35-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02';
  var TG = 'M11.94 0A12 12 0 1 0 24 12 12 12 0 0 0 11.94 0zm4.96 7.22c-.1 1.58-.92 7.18-1.33 9.77-.18 1.1-.52 1.47-.86 1.5-.73.07-1.29-.48-2-.95-1.1-.73-1.73-1.18-2.8-1.89-1.24-.82-.44-1.27.27-2 .19-.2 3.4-3.12 3.46-3.38.01-.03.01-.15-.06-.21-.07-.06-.17-.04-.25-.02-.1.02-1.79 1.14-5.06 3.35-.48.33-.91.49-1.3.48-.43-.01-1.25-.24-1.86-.44-.75-.24-1.35-.37-1.3-.79.03-.22.33-.44.9-.67 3.5-1.53 5.85-2.53 7.02-3.02 3.35-1.39 4.04-1.63 4.5-1.64.1 0 .32.02.47.14.12.1.15.23.17.33.01.08.03.25.02.39z';
  var X = 'M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.48l8.6-9.83L0 1.15h7.59l5.24 6.93zm-1.29 19.5h2.04L6.48 3.24H4.3z';
  var MAIL = 'M2 5h20v14H2zm2 2v.5l8 5 8-5V7zm0 2.9V17h16V9.9l-8 5z';
  var LINK = 'M10.6 13.4a1 1 0 0 0 1.4 0l4-4a3 3 0 0 0-4.2-4.2l-1.5 1.5 1.4 1.4 1.5-1.5a1 1 0 0 1 1.4 1.4l-4 4a1 1 0 0 0 0 1.4zm2.8-2.8a1 1 0 0 0-1.4 0l-4 4a3 3 0 0 0 4.2 4.2l1.5-1.5-1.4-1.4-1.5 1.5a1 1 0 0 1-1.4-1.4l4-4a1 1 0 0 0 0-1.4z';
  var MORE = 'M18 16a3 3 0 0 0-2.2 1l-7-4a3 3 0 0 0 0-2l7-4A3 3 0 1 0 15 5l-7 4a3 3 0 1 0 0 6l7 4a3 3 0 1 0 3-3z';

  var opts = [
    { k: 'WhatsApp', bg: '#25D366', icon: svg(WA), href: 'https://wa.me/?text=' + tu },
    { k: 'Facebook', bg: '#1877F2', icon: I.facebook ? svg(I.facebook) : '', href: 'https://www.facebook.com/sharer/sharer.php?u=' + u },
    { k: 'X', bg: '#000', icon: svg(X), href: 'https://twitter.com/intent/tweet?text=' + t + '&url=' + u },
    { k: 'Telegram', bg: '#26A5E4', icon: svg(TG), href: 'https://t.me/share/url?url=' + u + '&text=' + t },
    { k: 'Email', bg: 'linear-gradient(135deg,#ff7cc4,#c2106a)', icon: svg(MAIL), href: 'mailto:?subject=' + encodeURIComponent('Follow Erica Lanka') + '&body=' + tu, self: true }
  ];

  var css = '.sh-back{position:fixed;inset:0;z-index:300;background:rgba(5,3,7,.75);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:grid;place-items:center;padding:20px;opacity:0;visibility:hidden;transition:.35s}' +
    '.sh-back.open{opacity:1;visibility:visible}' +
    '.sh-box{width:min(400px,100%);background:linear-gradient(160deg,#1c0f18,#0b070c);border:1px solid rgba(243,201,105,.4);border-radius:22px;padding:26px 22px 18px;text-align:center;box-shadow:0 30px 80px rgba(0,0,0,.7),0 0 40px rgba(255,45,149,.18);transform:translateY(30px) scale(.95);transition:transform .45s cubic-bezier(.2,.9,.25,1.2)}' +
    '.sh-back.open .sh-box{transform:none}' +
    '.sh-box h3{font-family:"Cinzel",Georgia,serif;font-weight:600;font-size:22px;letter-spacing:.1em;line-height:1.2;color:#f3c969;margin:0 0 6px}' +
    '.sh-box p{font-family:"Cormorant Garamond",Georgia,serif;color:#b8a990;font-size:16px;margin:0 0 18px}' +
    '.sh-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px 8px;margin-bottom:16px}' +
    '.sh-it{display:flex;flex-direction:column;align-items:center;gap:7px;background:none;border:0;color:#f4ece0;font:11px "Cinzel",Georgia,serif;letter-spacing:.08em;cursor:pointer;text-decoration:none;padding:4px}' +
    '.sh-it i{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;box-shadow:0 8px 20px rgba(0,0,0,.4);transition:transform .3s cubic-bezier(.2,.9,.25,1.3)}' +
    '.sh-it:hover i,.sh-it:focus-visible i{transform:translateY(-4px) scale(1.08)}.sh-it:focus-visible{outline:none}' +
    '.sh-it svg{width:26px;height:26px}' +
    '.sh-link{display:flex;align-items:center;gap:8px;border:1px solid rgba(243,201,105,.3);border-radius:14px;padding:6px 6px 6px 14px;background:rgba(255,255,255,.03)}' +
    '.sh-link span{flex:1;min-width:0;text-align:left;font:15px "Cormorant Garamond",Georgia,serif;color:#e2d6c4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.sh-link button{flex:none;border:0;border-radius:10px;padding:10px 14px;background:linear-gradient(180deg,#fff6c8,#f6d27a 30%,#d39a2e 60%,#fbe39a);color:#1b1205;font:700 11px "Cinzel",serif;letter-spacing:.12em;cursor:pointer}' +
    '.sh-close{margin-top:10px;background:none;border:0;color:#8f8370;font:12px "Cinzel",serif;letter-spacing:.25em;cursor:pointer;padding:8px}.sh-close:hover{color:#f3c969}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var items = '';
  if (navigator.share) items += '<button class="sh-it" type="button" data-native><i style="background:linear-gradient(180deg,#fbe39a,#a8701c)">' + svg(MORE, '#1b1205') + '</i>Phone</button>';
  opts.forEach(function (o) {
    items += '<a class="sh-it" href="' + o.href + '"' + (o.self ? '' : ' target="_blank" rel="noopener"') + '><i style="background:' + o.bg + '">' + o.icon + '</i>' + o.k + '</a>';
  });
  var back = document.createElement('div');
  back.className = 'sh-back'; back.setAttribute('role', 'dialog'); back.setAttribute('aria-modal', 'true'); back.setAttribute('aria-label', 'Share Erica Lanka');
  back.innerHTML = '<div class="sh-box"><h3>Share Erica</h3><p>Send Erica’s page to your friends</p>' +
    '<div class="sh-grid">' + items + '</div>' +
    '<div class="sh-link"><span>' + URL_.replace('https://', '') + '</span><button type="button" data-copy>COPY LINK</button></div>' +
    '<button class="sh-close" type="button">CLOSE</button></div>';
  document.body.appendChild(back);

  var last;
  function open(e) { e.preventDefault(); last = e.currentTarget; back.classList.add('open'); var f = back.querySelector('.sh-it'); if (f) f.focus(); }
  function close() { back.classList.remove('open'); if (last) last.focus(); }
  back.addEventListener('click', function (e) { if (e.target === back) close(); });
  back.querySelector('.sh-close').addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && back.classList.contains('open')) close(); });
  back.querySelectorAll('a.sh-it').forEach(function (a) { a.addEventListener('click', function () { setTimeout(close, 300); }); });

  var nat = back.querySelector('[data-native]');
  if (nat) nat.addEventListener('click', function () {
    navigator.share({ title: 'Follow Erica Lanka', text: TEXT, url: URL_ }).then(close).catch(function () {});
  });

  var cp = back.querySelector('[data-copy]');
  cp.addEventListener('click', function () {
    function done() { cp.textContent = 'COPIED ✓'; setTimeout(function () { cp.textContent = 'COPY LINK'; }, 1800); }
    function fallback() {
      var ta = document.createElement('textarea'); ta.value = URL_; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (x) {} ta.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(URL_).then(done, fallback); else fallback();
  });

  document.querySelectorAll('.js-share').forEach(function (b) { b.addEventListener('click', open); });
})();
