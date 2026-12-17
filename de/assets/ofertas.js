// ================== CONFIG (links de checkout: window.WHOP en config.js) ==================
var WHOP = window.WHOP;
window.WS_OFERTAS = {
  moneda: "€",
  principal: { nombre: "Der Wochenend-Schweißer · Komplettpaket", precio: 19, detalle: "40 Baupläne + 7 Boni + Mitgliederbereich" },
  bumps: [
    { id: "ob1", url: WHOP.bumps.ob1, nombre: "Werkstatt-Poster", precio: 7, wert: 19, img: "assets/img/mock-ob1.webp",
      escena: "Samstag, 10 Uhr: Handschuhe aus, Handy entsperren, zoomen, Funken auf dem Display. Und schon wieder den Faden verloren.",
      puntos: ["Alle 40 Pläne als A3-Poster an der Wand, wie in einer echten Werkstatt", "Zuschnittliste als A4-Blatt: Schnitt für Schnitt mit Bleistift abhaken", "Wer reinkommt, sieht sofort: Hier arbeitet einer mit System"] },
    { id: "ob2", url: WHOP.bumps.ob2, nombre: "Stahl trifft Holz: 12 Kombi-Projekte", precio: 7, wert: 24, img: "assets/img/mock-ob2.webp",
      escena: "Deine Frau findet den Stahlrahmen gut. Aber ins Wohnzimmer? „Das ist doch was für die Garage.“",
      puntos: ["12 neue Pläne mit Eiche, Lärche und Stahl: Esstisch, Sitzbank, Hochbeet und mehr", "Holzzuschnitt und Befestigung am Stahl, Schritt für Schritt", "Der Tisch, an dem sonntags die Familie sitzt, und Gäste fragen, wo ihr den herhabt"] },
    { id: "ob3", url: WHOP.bumps.ob3, nombre: "Das Stahl-Handbuch", precio: 5, wert: 14, img: "assets/img/mock-ob3.webp",
      escena: "An der Theke beim Stahlhändler, hinter dir zwei Profis. „Was brauchst du?“ Und dir fehlt das richtige Wort.",
      puntos: ["Profile, Maße und kg pro Meter auf einen Blick", "Bestellen wie ein Profi: „Vierkantrohr 40 × 40 × 3, zwei Stangen“ und ein Nicken zurück", "Bestellvorlage und Schnittlisten-Formular zum Ausdrucken"] }
  ],
  // Escalones del primer pago (precios aprobados por Juan, 13-dic). dolor = viñeta corta en palabras del avatar.
  escalones: [
    { t: 0, nombre: "Nur die Pläne", precio: 19, bumps: [] },
    { t: 1, nombre: "Pläne + Poster", precio: 24, bumps: ["ob1"] },
    { t: 2, nombre: "Pläne + 2 Extras", precio: 29, bumps: ["ob1", "ob2"] },
    { t: 3, nombre: "Komplett: alle 3 Extras", precio: 34, bumps: ["ob1", "ob2", "ob3"], tag: "Empfohlen" }
  ],
  dolor: {
    ob1: "Nie wieder mit Handschuhen am Handy zoomen: der Plan hängt an der Wand.",
    ob2: "Möbel, die auch ins Wohnzimmer dürfen: Stahl mit Eiche und Lärche.",
    ob3: "An der Theke beim Stahlhändler nie mehr nach dem richtigen Wort suchen."
  },
  upsell: { nombre: "Werkstatt-Business: 25 Verkaufsschlager-Pläne", precio: 27, wert: 79, img: "assets/img/mock-up.webp" },
  downsell: { precio: 13, minutos: 10 },
  checkout: WHOP.principal,
  checkoutDownsell: WHOP.downsell,
  upsellCheckout: WHOP.upsell
};
// ====================================================================================
(function () {
  if (!document.getElementById("preis")) return; // el resto solo en la landing
  var C = window.WS_OFERTAS, $ = function (s, r) { return (r || document).querySelector(s); };
  var eur = function (n) { return n.toLocaleString("de-DE") + " " + C.moneda; };
  var lastFocus = null, abierto = null;

  function book(img) { if (img.indexOf("mock-") > -1) return '<img class="mock" src="' + img + '" alt="" loading="lazy" width="800" height="993">'; return '<div class="book mini"><div class="f"><img src="' + img + '" alt="" loading="lazy" width="600" height="840"></div><div class="sp"></div><div class="pg"></div></div>'; }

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
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && abierto) cerrar(abierto);
    if (e.key === "Tab" && abierto) {
      var f = abierto.querySelectorAll("button,a[href],input"), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });

  // ---------- selector de escalones (primer pago) ----------
  var TI = (window.WHOP && window.WHOP.tiers) || {}, BM = {};
  C.bumps.forEach(function (b) { BM[b.id] = b; });
  var urlT = function (t) { var id = TI["t" + t]; return id ? "https://whop.com/checkout/" + id + "/" : C.checkout; };
  var suelto = function (e) { return e.bumps.reduce(function (a, id) { return a + BM[id].precio; }, C.principal.precio); };
  var ck = document.createElement("div");
  ck.className = "ov"; ck.id = "checkout"; ck.hidden = true;
  ck.innerHTML =
    '<div class="sheet tsel" role="dialog" aria-modal="true" aria-labelledby="ckT" tabindex="-1">' +
    '<button class="x" type="button" aria-label="Schließen">×</button>' +
    '<div class="costeps"><span class="on">1 · Paket wählen</span><span>2 · Zahlung</span><span>3 · Zugang</span></div>' +
    '<h3 id="ckT">Wähle dein <span>Paket</span></h3>' +
    '<p class="tsub">Alle Optionen: 40 Baupläne, 7 Boni und Mitgliederbereich. Einmal zahlen, kein Abo.</p>' +
    '<div class="tiers" role="radiogroup" aria-label="Paket wählen">' +
    C.escalones.slice().reverse().map(function (e) {
      var books = e.bumps.length === 3 ? '<div class="tb tbp">' + book("assets/img/mock-pack.webp") + '</div>' :
        '<div class="tb tb0">' + book("assets/img/mock-main.webp") + '</div>' +
        (e.bumps.length ? '<div class="tb tb1">' + book(BM[e.bumps[e.bumps.length - 1]].img) + '</div>' : '');
      var lis = (e.bumps.length ? '<li class="base">Alles aus „Nur die Pläne“</li>' : '<li class="base">40 Baupläne + 7 Boni + Mitgliederbereich</li>') +
        e.bumps.map(function (id) { return '<li><b>' + BM[id].nombre + '</b><span>' + C.dolor[id] + '</span></li>'; }).join("");
      var v = suelto(e);
      return '<label class="tier' + (e.tag ? ' rec' : '') + '" data-t="' + e.t + '">' +
        (e.tag ? '<span class="ttag">' + e.tag + '</span>' : '') +
        '<input type="radio" name="tier" value="' + e.t + '">' +
        '<span class="rd" aria-hidden="true"></span>' +
        '<div class="tstack m n' + e.bumps.length + '">' + books + '</div>' +
        '<div class="tinfo"><b class="tn">' + e.nombre + '</b><ul>' + lis + '</ul></div>' +
        '<div class="tpr">' + (v > e.precio ? '<s>' + eur(v) + '</s>' : '') + '<strong>' + eur(e.precio) + '</strong>' +
        (v > e.precio ? '<em>Du sparst ' + eur(v - e.precio) + '</em>' : '<em>einmalig</em>') + '</div>' +
        '</label>';
    }).join("") +
    '</div>' +
    '<a class="btn shine" id="ckPay" href="#"><span>Weiter zur Zahlung · <b id="ckAmt"></b> <span class="ar">→</span></span><small>Sichere Zahlung bei Whop · sofortiger Zugang</small></a>' +
    '<div class="seals"><span>Karte</span><span>Apple Pay</span><span>Google Pay</span><span>14 Tage Garantie</span></div>' +
    '</div>';
  document.body.appendChild(ck);
  // las imágenes del selector se adelantan para que no aparezcan vacías al abrirlo
  addEventListener("load", function () { setTimeout(function () { ck.querySelectorAll("img[loading]").forEach(function (m) { m.loading = "eager"; }); }, 2500); });
  var pay = $("#ckPay", ck), amt = $("#ckAmt", ck);
  function elegir(t) {
    var e = C.escalones[t];
    ck.querySelectorAll(".tier").forEach(function (l) {
      var on = +l.getAttribute("data-t") === t; l.classList.toggle("on", on); $("input", l).checked = on;
    });
    pay.href = urlT(t); pay.setAttribute("data-t", t);
    amt.textContent = eur(e.precio); amt.classList.remove("pop"); void amt.offsetWidth; amt.classList.add("pop");
  }
  ck.addEventListener("change", function (e) { if (e.target.name === "tier") elegir(+e.target.value); });
  ck.addEventListener("click", function (e) { if (e.target === ck || e.target.closest(".x")) cerrar(ck); });
  elegir(3);
  window.wsSelector = function () { abrir(ck); };
  document.querySelectorAll("[data-checkout]").forEach(function (a) {
    a.addEventListener("click", function (ev) { ev.preventDefault(); abrir(ck); });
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
    '<div class="dsm">' + book("assets/img/mock-main.webp") + '</div>' +
    '<p>Dasselbe Komplettpaket: alle 40 Baupläne, die 7 Boni und der Mitgliederbereich. Gleiche Garantie. Und dieser Samstag wird der erste, an dem etwas fertig wird.</p>' +
    '<div class="dsp"><s>' + eur(C.principal.precio) + '</s><b>' + eur(D.precio) + '</b></div>' +
    '<div class="clock" aria-live="off">Angebot läuft ab in <b id="dsClock">' + D.minutos + ':00</b></div>' +
    '<button class="btn shine" type="button" id="dsYes"><span>Ja, ich nehme es für ' + eur(D.precio) + ' <span class="ar">→</span></span></button>' +
    '<button class="no" type="button" id="dsNo">Nein danke, ich zahle lieber den vollen Preis</button>' +
    '</div>';
  document.body.appendChild(ds);
  ds.addEventListener("click", function (e) { if (e.target === ds || e.target.closest(".x") || e.target.id === "dsNo") cerrar(ds); });
  $("#dsYes", ds).addEventListener("click", function () { location.href = C.checkoutDownsell; });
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
  ExitIntent(mostrarDS, "#preis", "#downsell", "#checkout");
})();
