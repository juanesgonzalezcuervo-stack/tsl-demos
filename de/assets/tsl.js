// TSL · interacciones. Todos los datos de planos vienen de #wsdata (generado por build.py desde los planos reales).
(function () {
  var D = JSON.parse(document.getElementById("wsdata").textContent);
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- aparición al hacer scroll ----------
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }) : null;
  document.querySelectorAll(".rv").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });

  // ---------- CTA fijo en móvil: aparece tras el hero, se oculta en la oferta ----------
  var st = $("#sticky"), hero = $(".hero"), preis = $("#preis");
  function sticky() {
    var h = hero.getBoundingClientRect().bottom < 0;
    var p = preis.getBoundingClientRect(); var inP = p.top < innerHeight && p.bottom > 0;
    st.classList.toggle("on", h && !inP);
  }
  addEventListener("scroll", sticky, { passive: true }); sticky();

  // ---------- arco de soldadura recorriendo la costura del tablero (viewBox 600×520) ----------
  var arc = $("#arc"), art = $("#heroArt");
  var SEAM = [[110, 119], [349, 249], [492, 171], [349, 249]];
  var anim;
  function runArc() {
    if (!arc || reduce) return;
    var svg = art.querySelector("svg"); if (!svg) return;
    var r = svg.getBoundingClientRect(), a = art.getBoundingClientRect();
    var k = r.width / 600, ox = r.left - a.left, oy = r.top - a.top;
    var pts = SEAM.map(function (p) { return "translate(" + (ox + p[0] * k).toFixed(1) + "px," + (oy + p[1] * k).toFixed(1) + "px)"; });
    if (anim) anim.cancel();
    anim = arc.animate([
      { transform: pts[0] }, { transform: pts[1], offset: .3 }, { transform: pts[2], offset: .5 }, { transform: pts[3], offset: .8 }, { transform: pts[0] }
    ], { duration: 9000, iterations: Infinity, easing: "linear" });
  }
  if (arc && arc.animate) { runArc(); addEventListener("resize", runArc); } else if (arc) arc.style.display = "none";

  // ---------- explorador de planos ----------
  var tabs = $("#tabs"), cur = 0;
  D.demo.forEach(function (p, i) {
    var b = document.createElement("button");
    b.className = "tab"; b.type = "button"; b.setAttribute("role", "tab");
    b.innerHTML = "<code>" + p.code + "</code>" + esc(p.titel.split(" mit ")[0]);
    b.onclick = function () { show(i); };
    tabs.appendChild(b);
  });
  function show(i) {
    cur = i; var p = D.demo[i];
    tabs.querySelectorAll(".tab").forEach(function (t, j) { t.setAttribute("aria-selected", j === i); });
    var a = $("#xart"); a.classList.add("fade");
    setTimeout(function () { a.innerHTML = p.svg; a.classList.remove("fade"); }, reduce ? 0 : 180);
    $("#meta").innerHTML = "<b>Plan " + p.code + "</b> · " + esc(p.kat);
    $("#kv").innerHTML = [
      ["Außenmaß (mm)", p.mass], ["Stahl", p.kg + " kg"], ["Material ca.", p.eur + " €"], ["Bauzeit", p.std],
      ["Niveau", p.niveau], ["Positionen", p.pos + " Teile-Nr."]
    ].map(function (r) { return "<div><small>" + r[0] + "</small><b class=num>" + esc(r[1]) + "</b></div>"; }).join("");
    var nBars = 0, h = "";
    p.stangen.forEach(function (s, si) {
      nBars += s.bars.length;
      if (si > 1) return;
      h += '<div class="pr">' + esc(s.prof) + " · " + s.bars.length + " × 6 m</div>";
      s.bars.slice(0, 2).forEach(function (b) {
        h += '<div class="bar">' + b.map(function (l, k) {
          return '<i style="width:' + (l / 60).toFixed(2) + "%;animation-delay:" + (k * 60) + 'ms">' + (l >= 420 ? l : "") + "</i>";
        }).join("") + "</div>";
      });
      if (s.bars.length > 2) h += '<div class="more">+ ' + (s.bars.length - 2) + " weitere Stange(n) im Plan</div>";
    });
    if (p.stangen.length > 2) h += '<div class="more">+ weitere Profile im Plan</div>';
    $("#cut").innerHTML = h;
    $("#nst").textContent = nBars + " Stangen";
  }
  show(0);
  var lb = $("#lb");
  $("#open").onclick = function () { $("#lbimg").src = D.demo[cur].img; $("#lbimg").alt = "Seite 1 aus Plan " + D.demo[cur].code; lb.classList.add("on"); };
  $("#lbx").onclick = function () { lb.classList.remove("on"); };
  lb.onclick = function (e) { if (e.target === lb) lb.classList.remove("on"); };
  addEventListener("keydown", function (e) { if (e.key === "Escape") lb.classList.remove("on"); });

  // ---------- quiz: qué plano primero ----------
  var Q = [
    { q: "Wie viel hast du schon geschweißt?", k: "niv", o: [["Kaum", "Ein paar Probenähte", "E"], ["Ein paar Projekte", "Rahmen, Halterungen", "E"], ["Regelmäßig", "Ich will was Größeres", "A"]] },
    { q: "Wie viel Zeit hast du?", k: "zeit", o: [["Einen Tag", "bis ca. 6 Stunden", 6], ["Das ganze Wochenende", "auch mehr", 99]] },
    { q: "Was willst du bauen?", k: "kat", o: [["Für die Werkstatt", "Tisch, Wagen, Böcke", "Werkstatt"], ["Für die Wohnung", "Möbel im Industriestil", "Möbel im Industriestil"], ["Für den Garten", "Feuerschale, Grill, Beet", "Garten & Grill"], ["Tor oder Zaun", "Gartentor, Gitter", "Tore, Zäune & Gitter"], ["Fürs Training", "Klimmzug, Dip, Rack", "Fitness"]] }
  ];
  var ans = {}, qi = 0;
  var hi = function (s) { var m = String(s).match(/(\d+)\s*h$/); return m ? +m[1] : 99; };
  function step() {
    $("#qbar").style.width = (qi / Q.length * 100) + "%";
    var q = Q[qi], el = $("#qstep");
    el.style.animation = "none"; void el.offsetWidth; el.style.animation = "";
    el.innerHTML = '<div class="qn">Frage ' + (qi + 1) + " von " + Q.length + '</div><div class="qq">' + q.q + '</div><div class="opts">' +
      q.o.map(function (o, i) { return '<button class="opt" type="button" data-i="' + i + '">' + o[0] + "<span>" + o[1] + "</span></button>"; }).join("") + "</div>";
    el.querySelectorAll(".opt").forEach(function (b) {
      b.onclick = function () { ans[q.k] = q.o[+b.dataset.i][2]; qi++; qi < Q.length ? step() : result(); };
    });
  }
  function result() {
    $("#qbar").style.width = "100%"; $("#qstep").innerHTML = "";
    var all = D.quiz.filter(function (p) { return p.kat === ans.kat; });
    var f = all.filter(function (p) { return (ans.niv === "A" || p.niveau === "Einsteiger") && hi(p.std) <= ans.zeit; });
    if (f.length < 2) f = all.filter(function (p) { return ans.niv === "A" || p.niveau === "Einsteiger"; });
    if (f.length < 2) f = all;
    f.sort(function (a, b) { return ans.niv === "A" ? hi(b.std) - hi(a.std) : hi(a.std) - hi(b.std); });
    f = f.slice(0, 3);
    $("#qtxt").textContent = "Aus dem Bereich „" + ans.kat + "“, passend zu deiner Erfahrung und Zeit. Alle " + all.length + " Pläne dieses Bereichs sind im Paket.";
    $("#qpicks").innerHTML = f.map(function (p) {
      return '<div class="pick"><code>' + p.code + "</code><div><b>" + esc(p.titel) + "</b><small>" + p.niveau + " · Bauzeit " + p.std + "</small></div></div>";
    }).join("");
    $("#qres").classList.add("on");
  }
  $("#qagain").onclick = function () { ans = {}; qi = 0; $("#qres").classList.remove("on"); step(); };
  step();

  // ---------- testimonios (chat, tarjeta y foto; vacío = sección oculta) ----------
  var T = window.WS_TESTIMONIOS || [];
  if (T.length) {
    var chk = '<svg class="ck" viewBox="0 0 18 11" aria-hidden="true"><path d="M1 6l3 3 6-7M7 9l1 1 6-8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
    var av = function (t) { return '<div class="av">' + (t.foto ? '<img src="' + esc(t.foto) + '" alt="" loading="lazy" width="80" height="80">' : esc(t.nombre.charAt(0))) + "</div>"; };
    var who = function (t, extra) { return '<div class="who">' + av(t) + "<div><b>" + esc(t.nombre) + "</b><small>" + esc(t.ort) + (t.plan ? " · baute Plan " + esc(t.plan) : "") + "</small></div>" + (extra || "") + "</div>"; };
    var stars = function (n) { return '<div class="stars" aria-label="' + n + ' von 5 Sternen">' + "★★★★★".slice(0, n) + "</div>"; };
    var wave = function () { var h = ""; for (var i = 0; i < 34; i++) { h += '<i style="height:' + (20 + Math.round(70 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .45)))) + '%"></i>'; } return h; };
    $("#dms").innerHTML = T.map(function (t) {
      if (t.tipo === "chat") {
        return '<div class="dm chat">' + who(t, '<span class="on">online</span>') + '<div class="feed">' + t.msgs.map(function (m) {
          var c = '<div class="msg ' + (m.de === "yo" ? "me" : "they") + '">';
          if (m.img) c += '<img class="ph" src="' + esc(m.img) + '" alt="" loading="lazy">';
          if (m.voz) c += '<div class="voice"><span class="play">▶</span><span class="wv">' + wave() + "</span><span class=\"vt\">" + esc(m.voz) + "</span></div>";
          if (m.t) c += "<p>" + esc(m.t) + "</p>";
          c += '<span class="tm">' + esc(m.h) + (m.de === "yo" ? chk : "") + "</span></div>";
          if (m.rx) c += '<div class="rx ' + (m.de === "yo" ? "r" : "") + '">' + m.rx.map(esc).join("") + "</div>";
          return c;
        }).join("") + "</div></div>";
      }
      if (t.tipo === "foto") {
        return '<div class="dm foto"><figure><img src="' + esc(t.img) + '" alt="Foto von ' + esc(t.nombre) + '" loading="lazy"><figcaption>Plan ' + esc(t.plan) + "</figcaption></figure>" + who(t) + '<p class="q">„' + esc(t.t) + "“</p></div>";
      }
      return '<div class="dm karte">' + stars(t.sterne || 5) + '<p class="q">„' + esc(t.t) + "“</p>" + who(t) + "</div>";
    }).join("");
    var row = $("#avrow");
    if (row) row.innerHTML = T.slice(0, 6).map(function (t) { return t.foto ? '<img src="' + esc(t.foto) + '" alt="" loading="lazy" width="80" height="80">' : ""; }).join("") + "<span><b>" + T.length + " Wochenend-Projekte</b> aus der Werkstatt</span>";
    $("#stimmen").classList.add("on");
  }
})();
// ---------- mockups: inclinación con el puntero, brillo que se mueve y contador del total ----------
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".st3").forEach(function (st) {
    var el = st.querySelector("[data-tilt]"); if (!el) return;
    var base = el.classList.contains("book") ? 32 : -18;
    function mv(e) {
      var r = st.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.setProperty("--ry", (base + x * 30).toFixed(1) + "deg"); el.style.setProperty("--rx", (6 - y * 18).toFixed(1) + "deg");
      el.style.setProperty("--mx", (40 + x * 70).toFixed(0) + "%");
    }
    st.addEventListener("pointermove", mv);
    st.addEventListener("pointerleave", function () { el.style.removeProperty("--ry"); el.style.removeProperty("--rx"); el.style.removeProperty("--mx"); });
  });
  var c = document.querySelector(".count"); if (!c || !("IntersectionObserver" in window)) return;
  var to = +c.dataset.to, done = false;
  new IntersectionObserver(function (es, o) {
    if (!es[0].isIntersecting || done) return; done = true; o.disconnect();
    var t0 = performance.now();
    (function f(t) { var k = Math.min(1, (t - t0) / 1100); c.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0);
  }, { threshold: .6 }).observe(c);
  document.querySelectorAll(".stack li").forEach(function (li, i) { li.style.transitionDelay = (i * 45) + "ms"; });
})();
