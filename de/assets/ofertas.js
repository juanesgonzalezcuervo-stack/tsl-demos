// ================== CONFIG (PROPUESTA: precios a aprobar por Juan) ==================
window.WS_OFERTAS = {
  moneda: "€",
  principal: { nombre: "Der Wochenend-Schweißer · Komplettpaket", precio: 19, detalle: "40 Baupläne + 7 Boni + Mitgliederbereich" },
  bumps: [
    { id: "ob1", nombre: "Werkstatt-Poster", precio: 7, wert: 19, img: "assets/img/cover-ob1.webp",
      escena: "Samstag, 10 Uhr: Handschuhe aus, Handy entsperren, zoomen, Funken auf dem Display. Und schon wieder den Faden verloren.",
      puntos: ["Alle 40 Pläne als A3-Poster an der Wand, wie in einer echten Werkstatt", "Zuschnittliste als A4-Blatt: Schnitt für Schnitt mit Bleistift abhaken", "Wer reinkommt, sieht sofort: Hier arbeitet einer mit System"] },
    { id: "ob2", nombre: "Stahl trifft Holz: 12 Kombi-Projekte", precio: 7, wert: 24, img: "assets/img/cover-ob2.webp",
      escena: "Deine Frau findet den Stahlrahmen gut. Aber ins Wohnzimmer? „Das ist doch was für die Garage.“",
      puntos: ["12 neue Pläne mit Eiche, Lärche und Stahl: Esstisch, Sitzbank, Hochbeet und mehr", "Holzzuschnitt und Befestigung am Stahl, Schritt für Schritt", "Der Tisch, an dem sonntags die Familie sitzt, und Gäste fragen, wo ihr den herhabt"] },
    { id: "ob3", nombre: "Das Stahl-Handbuch", precio: 5, wert: 14, img: "assets/img/cover-ob3.webp",
      escena: "An der Theke beim Stahlhändler, hinter dir zwei Profis. „Was brauchst du?“ Und dir fehlt das richtige Wort.",
      puntos: ["Profile, Maße und kg pro Meter auf einen Blick", "Bestellen wie ein Profi: „Vierkantrohr 40 × 40 × 3, zwei Stangen“ und ein Nicken zurück", "Bestellvorlage und Schnittlisten-Formular zum Ausdrucken"] }
  ],
  upsell: { nombre: "Werkstatt-Business: 25 Verkaufsschlager-Pläne", precio: 27, wert: 79, img: "assets/img/cover-up.webp" },
  downsell: { precio: 13, minutos: 10 },
  // Demo: el pago lleva a la oferta única. Real: URL del checkout de Whop con los bumps elegidos.
  checkout: "oferta-einmalig/"
};
// ====================================================================================
(function () {
  var C = window.WS_OFERTAS, $ = function (s, r) { return (r || document).querySelector(s); };
  var eur = function (n) { return n.toLocaleString("de-DE") + " " + C.moneda; };
  var precioBase = C.principal.precio, sel = {}, lastFocus = null, abierto = null;

  function book(img) { return '<div class="book mini"><div class="f"><img src="' + img + '" alt="" loading="lazy" width="600" height="840"></div><div class="sp"></div><div class="pg"></div></div>'; }

  // ---------- checkout ----------
  var co = document.createElement("div");
  co.className = "ov"; co.id = "checkout"; co.hidden = true;
  co.innerHTML =
    '<div class="sheet co" role="dialog" aria-modal="true" aria-labelledby="coT" tabindex="-1">' +
    '<button class="x" type="button" aria-label="Schließen">×</button>' +
    '<div class="costeps"><span class="on">1 · Bestellung</span><span>2 · Extra</span><span>3 · Zugang</span></div>' +
    '<h3 id="coT">Deine Bestellung</h3>' +
    '<div class="main-li"><div class="mm">' + book("assets/img/cover-main.webp") + '</div><div><b>' + C.principal.nombre + '</b><small>' + C.principal.detalle + '</small></div><span class="pp" id="coBase"></span></div>' +
    '<p class="bh">Möchtest du noch etwas dazunehmen? <span>Nur jetzt zu diesem Preis.</span></p>' +
    C.bumps.map(function (b) {
      return '<label class="bump"><input type="checkbox" value="' + b.id + '"><span class="bx" aria-hidden="true"></span>' +
        '<div class="mm">' + book(b.img) + '</div><div class="bt"><b>Ja, füg <em>' + b.nombre + '</em> hinzu</b><p class="esc">' + b.escena + '</p><ul>' +
        b.puntos.map(function (p) { return "<li>" + p + "</li>"; }).join("") + '</ul>' +
        '<div class="bpr"><s>' + eur(b.wert) + '</s><strong>+' + eur(b.precio) + '</strong></div></div></label>';
    }).join("") +
    '<div class="tot"><span>Gesamt</span><b id="coTot"></b></div>' +
    '<a class="btn shine" id="coPay" href="' + C.checkout + '"><span>Sicher bezahlen <span class="ar">→</span></span><small>Einmalzahlung · kein Abo · sofortiger Zugang</small></a>' +
    '<div class="seals"><span>SSL-verschlüsselt</span><span>14 Tage Geld-zurück</span></div>' +
    '<div class="pay"><span>Karte</span><span>Apple Pay</span><span>Google Pay</span></div>' +
    '</div>';
  document.body.appendChild(co);

  var totEl = $("#coTot", co), shown = 0;
  function total() { var t = precioBase; C.bumps.forEach(function (b) { if (sel[b.id]) t += b.precio; }); return t; }
  function pinta() {
    $("#coBase", co).innerHTML = precioBase < C.principal.precio ? "<s>" + eur(C.principal.precio) + "</s> " + eur(precioBase) : eur(precioBase);
    var to = total(), from = shown, t0 = performance.now();
    (function f(t) { var k = Math.min(1, (t - t0) / 380); shown = from + (to - from) * k; totEl.textContent = eur(Math.round(shown)); if (k < 1) requestAnimationFrame(f); else shown = to; })(t0);
    totEl.classList.remove("pop"); void totEl.offsetWidth; totEl.classList.add("pop");
    var ids = C.bumps.filter(function (b) { return sel[b.id]; }).map(function (b) { return b.id; });
    try { localStorage.setItem("ws_pedido", JSON.stringify({ base: precioBase, bumps: ids, total: to })); } catch (e) {}
  }
  co.querySelectorAll(".bump input").forEach(function (i) {
    i.addEventListener("change", function () { sel[i.value] = i.checked; i.closest(".bump").classList.toggle("on", i.checked); pinta(); });
  });

  function abrir(ov) {
    if (abierto) cerrar(abierto);
    lastFocus = document.activeElement; ov.hidden = false; abierto = ov;
    document.documentElement.classList.add("lock");
    requestAnimationFrame(function () { ov.classList.add("in"); $(".sheet", ov).focus(); });
  }
  function cerrar(ov) {
    ov.classList.remove("in"); ov.hidden = true; abierto = null;
    document.documentElement.classList.remove("lock");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  window.wsAbrirCheckout = function () { pinta(); abrir(co); };
  $("#coPay", co).addEventListener("click", function (e) {
    if (/^https?:/.test(C.checkout)) return;           // checkout real de Whop: navegación normal
    e.preventDefault();
    try { localStorage.setItem("ws_kauf", JSON.stringify({ bumps: C.bumps.filter(function (b) { return sel[b.id]; }).map(function (b) { return b.id; }), business: false, total: total() })); } catch (x) {}
    var sh = $(".sheet", co);
    sh.innerHTML = '<div class="proc" role="status" aria-live="polite"><span class="spin" aria-hidden="true"></span><b>Zahlung wird sicher verarbeitet …</b><small>Bitte schließe dieses Fenster nicht.</small><div class="pbar"><i></i></div></div>';
    setTimeout(function () { location.href = C.checkout; }, 1500);
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-checkout]"); if (!a) return;
    e.preventDefault(); window.wsAbrirCheckout();
  });
  [co].forEach(function (ov) {
    ov.addEventListener("click", function (e) { if (e.target === ov || e.target.closest(".x")) cerrar(ov); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && abierto) cerrar(abierto);
    if (e.key === "Tab" && abierto) {
      var f = abierto.querySelectorAll("button,a[href],input"), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });

  // ---------- downsell de salida ----------
  var D = C.downsell, ds = document.createElement("div");
  ds.className = "ov"; ds.id = "downsell"; ds.hidden = true;
  var pct = Math.round((1 - D.precio / C.principal.precio) * 100);
  ds.innerHTML =
    '<div class="sheet dsl" role="dialog" aria-modal="true" aria-labelledby="dsT" tabindex="-1">' +
    '<button class="x" type="button" aria-label="Schließen">×</button>' +
    '<span class="tagd">Einen Moment noch</span>' +
    '<h3 id="dsT">Wenn du jetzt gehst, <span>ist morgen wieder Samstag.</span></h3>' +
    '<p class="lose">Du fährst in die Garage, das Gerät steht in der Ecke, und am Ende räumst du wieder nur auf. Das muss nicht so bleiben. Deshalb, nur jetzt: <b>' + pct + ' % weniger.</b></p>' +
    '<div class="dsm">' + book("assets/img/cover-main.webp") + '</div>' +
    '<p>Dasselbe Komplettpaket: alle 40 Baupläne, die 7 Boni und der Mitgliederbereich. Gleiche Garantie. Und dieser Samstag wird der erste, an dem etwas fertig wird.</p>' +
    '<div class="dsp"><s>' + eur(C.principal.precio) + '</s><b>' + eur(D.precio) + '</b></div>' +
    '<div class="clock" aria-live="off">Angebot läuft ab in <b id="dsClock">' + D.minutos + ':00</b></div>' +
    '<button class="btn shine" type="button" id="dsYes"><span>Ja, ich nehme es für ' + eur(D.precio) + ' <span class="ar">→</span></span></button>' +
    '<button class="no" type="button" id="dsNo">Nein danke, ich zahle lieber den vollen Preis</button>' +
    '</div>';
  document.body.appendChild(ds);
  ds.addEventListener("click", function (e) { if (e.target === ds || e.target.closest(".x") || e.target.id === "dsNo") cerrar(ds); });
  $("#dsYes", ds).addEventListener("click", function () {
    precioBase = D.precio;
    document.querySelectorAll("[data-precio]").forEach(function (e) { e.textContent = eur(D.precio); });
    cerrar(ds); window.wsAbrirCheckout();
  });
  var t0 = Date.now(), visto = false, KEY = "ws_downsell_visto", tick = null;
  try { visto = localStorage.getItem(KEY) === "1"; } catch (e) {}
  function mostrarDS() {
    if (visto || abierto || Date.now() - t0 < 20000) return;
    visto = true; try { localStorage.setItem(KEY, "1"); } catch (e) {}
    var fin = Date.now() + D.minutos * 60000, el = $("#dsClock", ds);
    tick = setInterval(function () {
      var s = Math.max(0, Math.round((fin - Date.now()) / 1000));
      el.textContent = Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); if (!s) clearInterval(tick);
    }, 1000);
    abrir(ds);
  }
  window.wsDownsell = mostrarDS;
  document.addEventListener("mouseout", function (e) { if (!e.relatedTarget && e.clientY <= 0) mostrarDS(); });
  var oculto = 0;
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) oculto = Date.now(); else if (oculto && Date.now() - oculto > 8000) mostrarDS();
  });
  var preis = document.getElementById("preis"), vioPrecio = false, maxY = 0;
  window.addEventListener("scroll", function () {
    var y = window.scrollY;
    if (preis && y + innerHeight > preis.offsetTop + 200) vioPrecio = true;
    if (y > maxY) maxY = y;
    if (vioPrecio && matchMedia("(max-width:900px)").matches && maxY - y > 1100) mostrarDS();
  }, { passive: true });
})();
