/* Alfea - Fate GDR - avvio (alfeaprovegdr.forumfree.it). Codice di Skylark.
   Si carica per primo dal riquadro "in cima": il colore della magia scelta e le porte chiuse:
   chi non ha un account vede solo la Barriera. */
(function () {
  var H = document.documentElement;
  H.classList.add("alf-skin");
  try { var e = JSON.parse(localStorage.getItem("alf:el") || "null"); if (e) H.setAttribute("data-el", e); } catch (x) {}
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy|LostPass)/i.test(location.search)) return;
  H.classList.add("alf-locked");
  var css = document.createElement("style");
  css.textContent =
    "html.alf-locked body>*:not(#alf-gate){display:none!important}" +
    "html.alf-locked,html.alf-locked body{background:#05060a!important;margin:0!important;padding:0!important;overflow:hidden!important}" +
    "#alf-gate{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:#05060a;color:#f2f3f7;font-family:Manrope,system-ui,sans-serif;overflow:hidden;text-align:center}" +
    "#alf-gate::before{content:'';position:absolute;inset:-10%;background:radial-gradient(40% 35% at 30% 40%,rgba(255,106,43,.16),transparent 70%),radial-gradient(40% 35% at 70% 35%,rgba(47,184,255,.16),transparent 70%),radial-gradient(45% 40% at 50% 75%,rgba(176,124,255,.16),transparent 70%);animation:alfg 14s ease-in-out infinite alternate}" +
    "#alf-gate .g-in{position:relative;padding:0 24px;max-width:560px}" +
    "#alf-gate small{display:block;font:600 12px/1.4 Manrope,sans-serif;letter-spacing:.32em;text-transform:uppercase;color:#b9bfcc}" +
    "#alf-gate h1{margin:14px 0 10px;font:600 clamp(64px,15vw,128px)/1 Cinzel,Georgia,serif;letter-spacing:.12em;padding-left:.12em;background:linear-gradient(100deg,#ff6a2b,#ffd34d 20%,#4fd27a 40%,#2fb8ff 60%,#b07cff 80%,#ff6a2b);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:alfw 9s linear infinite}" +
    "#alf-gate p{margin:0 auto 28px;max-width:40ch;font:italic 500 20px/1.45 'Cormorant Garamond',Georgia,serif;color:#dfe2ea}" +
    "#alf-gate .g-b{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}" +
    "#alf-gate a{display:inline-flex;align-items:center;min-height:48px;padding:0 24px;border-radius:6px;font:700 15px Manrope,sans-serif;text-decoration:none}" +
    "#alf-gate a.a1{background:#fff;color:#0a0a0f}#alf-gate a.a2{border:1px solid rgba(255,255,255,.4);color:#fff}" +
    "#alf-gate a:hover{opacity:.85}" +
    "@keyframes alfg{to{transform:translate(3%,-2%) scale(1.06)}}@keyframes alfw{to{background-position:-200% 0}}";
  document.head.appendChild(css);
  var g = document.createElement("div");
  g.id = "alf-gate";
  g.innerHTML = '<div class="g-in"><small>Fate · La saga continua</small><h1>ALFEA</h1><p>La Barriera è chiusa. Per ora qui entrano solo le fate che hanno già un posto ad Alfea.</p><div class="g-b"><a class="a1" href="/?act=Login">Accedi</a><a class="a2" href="/?act=Reg">Registrati</a></div></div>';
  b.appendChild(g);
})();
