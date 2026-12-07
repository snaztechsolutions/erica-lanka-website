/* Erica Lanka — email helper
   ericaMail.send({subject, body}) opens a prefilled email in the visitor's
   email app, then shows a small panel with Gmail / Outlook / Copy as a
   fallback for computers without an email app.
   Any element with class "js-email" (optional data-subject / data-body)
   uses it automatically. */
(function () {
  var S = window.ERICA_SETTINGS || {};
  var EMAIL = S.email || window.ERICA_EMAIL || 'ericalanka.official@gmail.com';
  var HEART = document.querySelector('meta[name="heart-src"]');
  HEART = HEART ? HEART.content : '';

  var css = '.em-back{position:fixed;inset:0;z-index:300;background:rgba(5,3,7,.72);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:grid;place-items:center;padding:20px;opacity:0;visibility:hidden;transition:.35s}' +
    '.em-back.open{opacity:1;visibility:visible}' +
    '.em-box{width:min(400px,100%);background:linear-gradient(160deg,#1c0f18,#0b070c);border:1px solid rgba(243,201,105,.4);border-radius:22px;padding:24px 22px 18px;text-align:center;box-shadow:0 30px 80px rgba(0,0,0,.7),0 0 40px rgba(255,45,149,.18);transform:translateY(30px) scale(.95);transition:transform .45s cubic-bezier(.2,.9,.25,1.2)}' +
    '.em-back.open .em-box{transform:none}' +
    '.em-box .em-heart{width:44px;height:auto;margin:0 auto 6px;display:block;filter:drop-shadow(0 4px 14px rgba(255,45,149,.5))}' +
    '.em-box h3{font-family:"Cinzel",Georgia,serif;font-weight:600;font-size:18px;letter-spacing:.12em;color:#f3c969;margin:0 0 6px}' +
    '.em-box p{font-family:"Cormorant Garamond",Georgia,serif;color:#b8a990;font-size:17px;line-height:1.4;margin:0 0 16px;word-break:break-word}' +
    '.em-opt{display:flex;align-items:center;gap:14px;width:100%;padding:13px 16px;margin-bottom:10px;border-radius:14px;border:1px solid rgba(243,201,105,.28);background:rgba(255,255,255,.03);color:#f4ece0;font:600 14px/1 "Cinzel",Georgia,serif;letter-spacing:.08em;text-decoration:none;cursor:pointer;transition:.25s;text-align:left}' +
    '.em-opt:hover,.em-opt:focus-visible{border-color:#f3c969;background:rgba(243,201,105,.08);transform:translateX(4px);outline:none}' +
    '.em-opt i{width:34px;height:34px;flex:0 0 34px;border-radius:10px;display:grid;place-items:center;font-style:normal}' +
    '.em-opt svg{width:20px;height:20px;fill:#fff}' +
    '.em-close{margin-top:6px;background:none;border:0;color:#8f8370;font:12px "Cinzel",serif;letter-spacing:.25em;cursor:pointer;padding:8px}.em-close:hover{color:#f3c969}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var MAIL = '<svg viewBox="0 0 24 24"><path d="M2 5h20v14H2zm2 2v.5l8 5 8-5V7zm0 2.9V17h16V9.9l-8 5z"/></svg>';
  var COPY = '<svg viewBox="0 0 24 24"><path d="M8 3h11v13h-2V5H8zM4 7h11v14H4zm2 2v10h7V9z"/></svg>';
  var GM = '<svg viewBox="0 0 24 24"><path fill="#EA4335" d="M2 6.5 12 13l10-6.5V18a2 2 0 0 1-2 2h-2V9.8L12 14 6 9.8V20H4a2 2 0 0 1-2-2z"/><path fill="#FBBC05" d="M2 6.5V6a2 2 0 0 1 3.2-1.6L12 9.5l6.8-5.1A2 2 0 0 1 22 6v.5L12 13z"/></svg>';

  var back = document.createElement('div');
  back.className = 'em-back'; back.setAttribute('role', 'dialog'); back.setAttribute('aria-modal', 'true'); back.setAttribute('aria-label', 'Email Erica Lanka Management');
  back.innerHTML = '<div class="em-box">' + (HEART ? '<img class="em-heart" src="' + HEART + '" alt="">' : '') +
    '<h3></h3><p></p>' +
    '<a class="em-opt" data-k="app"><i style="background:linear-gradient(135deg,#ff7cc4,#c2106a)">' + MAIL + '</i>Email app</a>' +
    '<a class="em-opt" data-k="gmail" target="_blank" rel="noopener"><i style="background:#fff">' + GM + '</i>Gmail</a>' +
    '<a class="em-opt" data-k="outlook" target="_blank" rel="noopener"><i style="background:#0a64d6">' + MAIL + '</i>Outlook</a>' +
    '<button class="em-opt" type="button" data-copy><i style="background:linear-gradient(180deg,#fbe39a,#a8701c)">' + COPY + '</i><span>Copy email address</span></button>' +
    '<button class="em-close" type="button">CLOSE</button></div>';
  document.body.appendChild(back);
  var h3 = back.querySelector('h3'), p = back.querySelector('p');

  function urls(subject, body) {
    var s = encodeURIComponent(subject || ''), b = encodeURIComponent(body || ''), e = encodeURIComponent(EMAIL);
    return {
      app: 'mailto:' + EMAIL + '?subject=' + s + (body ? '&body=' + b : ''),
      gmail: 'https://mail.google.com/mail/?view=cm&fs=1&to=' + e + '&su=' + s + (body ? '&body=' + b : ''),
      outlook: 'https://outlook.live.com/mail/0/deeplink/compose?to=' + e + '&subject=' + s + (body ? '&body=' + b : '')
    };
  }
  var last, current = { subject: '', body: '' };
  function show(o, mode) {
    current = o; var u = urls(o.subject, o.body);
    back.querySelectorAll('a.em-opt').forEach(function (a) { a.href = u[a.getAttribute('data-k')]; });
    h3.textContent = o.title || 'Email Erica’s Management';
    p.textContent = mode === 'sent' ? 'Your email is ready to send to ' + EMAIL + '. If your email app did not open, choose another way:' : EMAIL;
    back.classList.add('open');
  }
  function close() { back.classList.remove('open'); if (last && last.focus) last.focus(); }
  back.addEventListener('click', function (e) { if (e.target === back) close(); });
  back.querySelector('.em-close').addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && back.classList.contains('open')) close(); });
  back.querySelectorAll('a.em-opt').forEach(function (a) { a.addEventListener('click', function () { setTimeout(close, 300); }); });

  var cp = back.querySelector('[data-copy]'), cpl = cp.querySelector('span');
  cp.addEventListener('click', function () {
    var text = current.body ? 'To: ' + EMAIL + '\nSubject: ' + current.subject + '\n\n' + current.body : EMAIL;
    function done() { cpl.textContent = 'Copied ✓'; setTimeout(function () { cpl.textContent = current.body ? 'Copy message' : 'Copy email address'; }, 1800); }
    function fb() { var t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); done(); } catch (x) { } t.remove(); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fb); else fb();
  });

  window.ericaMail = {
    email: EMAIL,
    urls: urls,
    /* open the visitor's email app with a prefilled message, then offer fallbacks */
    send: function (o, trigger) {
      last = trigger; cpl.textContent = o.body ? 'Copy message' : 'Copy email address';
      try {
        /* a temporary link click is the most reliable way to open the email app */
        var a = document.createElement('a'); a.href = urls(o.subject, o.body).app; a.style.display = 'none';
        document.body.appendChild(a); a.click(); a.remove();
      } catch (x) { }
      setTimeout(function () { show(o, 'sent'); }, 600);
    },
    choose: function (o, trigger) { last = trigger; cpl.textContent = (o && o.body) ? 'Copy message' : 'Copy email address'; show(o || { subject: 'Enquiry for Erica Lanka', body: '' }, 'choose'); }
  };

  document.querySelectorAll('.js-email').forEach(function (a) {
    var o = { subject: a.getAttribute('data-subject') || 'Enquiry for Erica Lanka', body: (a.getAttribute('data-body') || '').replace(/\\n/g, '\n') };
    a.href = urls(o.subject, o.body).app;
    a.addEventListener('click', function (e) { e.preventDefault(); window.ericaMail.send(o, a); });
  });
})();
