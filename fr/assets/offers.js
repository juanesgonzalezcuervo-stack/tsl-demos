/* =====================================================================
   CONFIG de ofertas · PROPUESTA de precios: Juan los aprueba antes de publicar.
   Precio principal: viene de config.js (RS.PRECIO); aquí solo el número para sumar.
   checkout: en la rama demo lleva a la página del upsell; en producción, el checkout de Whop.
   ===================================================================== */
var CONFIG = {
  devise: "€",
  principal: 17,
  downsell: 12,                 // −29 % sobre 17 €, contador de 10 min
  downsellMinutes: 10,
  checkout: "oferta-unique/",   // demo → página del upsell (Whop real cuando exista el plan)
  bumps: [
    { id: "batch", prix: 6, valeur: 19, img: "assets/img/ob1-batch.webp",
      titre: "Le Batch du dimanche",
      ligne: "Mardi, 19 h 30, épuisée. Fini le « rien de prêt, tant pis, je grignote » : ton bol t'attend déjà au frigo.",
      puces: ["Une heure le dimanche, et toute ta semaine est prête", "4 menus avec liste de courses et ordre de préparation minute par minute", "Ce sentiment rare : avoir une longueur d'avance sur ta semaine"] },
    { id: "encas", prix: 5, valeur: 15, img: "assets/img/ob2-encas.webp",
      titre: "15 encas qui calent",
      ligne: "16 h, la réunion s'éternise et le distributeur est à dix mètres. Cette fois, tu as ce qu'il faut dans ton sac.",
      puces: ["15 encas protéine + fibre qui tiennent jusqu'au dîner", "Quoi prendre à la boulangerie ou à la gare, sans culpabiliser", "Arriver au dîner calme, pas affamée"] },
    { id: "famille", prix: 6, valeur: 19, img: "assets/img/ob3-famille.webp",
      titre: "Le Rituel en famille",
      ligne: "Fini le dîner à deux vitesses : ton assiette « spéciale » pendant que les autres mangent autre chose.",
      puces: ["20 dîners que toute la table mange, prêts en 30 minutes", "Les enfants en redemandent, et personne ne sait que c'est « sain »", "Retrouver ta place à table, pas celle de la personne « au régime »"] }
  ],
  upsell: { prix: 24, valeur: 67, oui: "../bienvenue/", non: "../bienvenue/" },
  // Área de miembros: qué se descarga (PDF reales del repo)
  produits: [
    { id: "guide", base: true, titre: "Le Rituel Satiété · 21 jours", img: "assets/img/guide-cover.webp", pdf: "espace-s4t9/pdf/le-rituel-satiete-guide.pdf", lire: "espace-s4t9/", desc: "Ton guide principal : comprendre ta faim, les 7 mélanges du matin, les 21 jours guidés et les 3 listes de courses.", tag: "Commence ici" },
    { id: "b1", base: true, titre: "20 boissons et smoothies rassasiants", img: "assets/img/b1-cover.webp", pdf: "espace-s4t9/pdf/bonus-1-boissons-et-smoothies.pdf", desc: "Pour les matins pressés et le creux de 16 h.", tag: "Cadeau 1" },
    { id: "b2", base: true, titre: "25 desserts gourmands et légers", img: "assets/img/b2-cover.webp", pdf: "espace-s4t9/pdf/bonus-2-desserts-gourmands.pdf", desc: "Parce qu'on ne tient pas un rituel en se privant.", tag: "Cadeau 2" },
    { id: "b3", base: true, titre: "Le carnet de suivi de 21 jours", img: "assets/img/b3-cover.webp", pdf: "espace-s4t9/pdf/bonus-3-carnet-de-suivi.pdf", desc: "Ta faim, ton énergie, ton sommeil, jour après jour.", tag: "Cadeau 3" },
    { id: "batch", titre: "Le Batch du dimanche", img: "assets/img/ob1-batch.webp", pdf: "descargas/le-batch-du-dimanche.pdf", desc: "4 menus, 20 repas en bocal, le minutage minute par minute. Fini le mardi soir sans rien de prêt.", tag: "Option 1" },
    { id: "encas", titre: "15 encas qui calent", img: "assets/img/ob2-encas.webp", pdf: "descargas/15-encas-qui-calent.pdf", desc: "16 h n'est plus un piège : 15 encas à emporter et ta fiche-mémo pour le sac.", tag: "Option 2" },
    { id: "famille", titre: "Le Rituel en famille", img: "assets/img/ob3-famille.webp", pdf: "descargas/le-rituel-en-famille.pdf", desc: "20 dîners que toute la table mange, le planning de 4 semaines et les listes de courses.", tag: "Option 3" },
    { id: "up", titre: "Le Rituel 8 semaines", img: "assets/img/up-8semaines.webp", pdf: "descargas/le-rituel-8-semaines.pdf", desc: "Les semaines 4 à 8, 40 nouveaux matins, le rituel dans la vraie vie et ton carnet de suivi.", tag: "Niveau 2" }
  ]
};

(function () {
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var cs = document.currentScript, BASE = cs ? cs.src.replace(/assets\/offers\.js.*$/, "") : "";
  var fmt = function (n) { return (Math.round(n * 100) / 100).toString().replace(".", ",") + " " + CONFIG.devise; };
  var track = function (n, d) { try { if (window.fbq) fbq("trackCustom", n, d || {}); } catch (e) {} };
  var book = function (src) { return '<div class="book mini"><img src="' + BASE + src + '" alt="" width="560" height="793" loading="lazy"><i class="gloss"></i></div>'; };
  window.RS_OFFRES = CONFIG;
  function achat() { try { return JSON.parse(localStorage.getItem("rs_achat") || "null"); } catch (e) { return null; } }
  function save(o) { var a = achat() || {}; for (var k in o) a[k] = o[k]; try { localStorage.setItem("rs_achat", JSON.stringify(a)); } catch (e) {} return a; }
  function proc(msg, go) {
    var d = document.createElement("div"); d.className = "proc"; d.setAttribute("role", "status");
    d.innerHTML = '<div class="pbox"><span class="spin"></span><b>' + (msg || "Paiement sécurisé en cours…") + '</b><small>🔒 Connexion chiffrée · ne ferme pas cette page</small></div>';
    document.body.appendChild(d); requestAnimationFrame(function () { d.classList.add("on"); });
    setTimeout(go, 1500);
  }

  /* ---------- Página de upsell ---------- */
  if (document.body.dataset.page === "upsell") {
    $$("[data-up-prix]").forEach(function (e) { e.textContent = fmt(CONFIG.upsell.prix); });
    $$("[data-up-valeur]").forEach(function (e) { e.textContent = fmt(CONFIG.upsell.valeur); });
    var y = $("[data-up-oui]"), n = $("[data-up-non]");
    if (y) { y.href = CONFIG.upsell.oui; y.addEventListener("click", function (ev) { ev.preventDefault(); track("UpsellAccept"); save({ upsell: true }); proc("Ajout à ta commande…", function () { location.href = y.href; }); }); }
    if (n) { n.href = CONFIG.upsell.non; n.addEventListener("click", function () { track("UpsellDecline"); save({ upsell: false }); }); }
    return;
  }

  /* ---------- Bienvenida y área: lo comprado ---------- */
  var pg = document.body.dataset.page;
  if (pg === "bienvenue" || pg === "area") {
    var a = achat() || { bumps: [], upsell: false };
    var owned = function (p) { return p.base || (p.id === "up" ? !!a.upsell : (a.bumps || []).indexOf(p.id) > -1); };
    window.RS_owned = owned; window.RS_save = save; window.RS_proc = proc; window.RS_achat = a; window.RS_BASE = BASE;
    if (pg === "bienvenue") {
      var box = $("#commande");
      if (box) box.innerHTML = CONFIG.produits.filter(owned).map(function (p) { return '<li>' + book(p.img) + '<div><small>' + p.tag + '</small><b>' + p.titre + '</b></div><span>✓</span></li>'; }).join("");
    }
    return;
  }

  /* ---------- Checkout con bumps (landing) ---------- */
  var state = { prix: CONFIG.principal, remise: false, sel: {} };
  var html = '<div class="ck-ov" id="ck" hidden><div class="ck" role="dialog" aria-modal="true" aria-labelledby="ckT" tabindex="-1">' +
    '<button class="x" type="button" aria-label="Fermer">×</button>' +
    '<div class="ck-h"><span class="ck-step">Étape 1 sur 3 · Ta commande</span><h3 id="ckT">Demain matin, <em>tout commence</em></h3></div>' +
    '<div class="ck-main">' + book("assets/img/guide-cover.webp") + '<div><b>Le Rituel Satiété · 21 jours</b><small>Guide + 3 cadeaux + ton espace en ligne · accès à vie</small><span class="ck-rem" hidden>Remise appliquée</span></div><span class="ck-p" id="ckMain"></span></div>' +
    '<p class="ck-up">Pour que rien ne te fasse lâcher en route :</p><div class="ck-bumps">' +
    CONFIG.bumps.map(function (b) {
      return '<label class="bump"><input type="checkbox" value="' + b.id + '"><span class="bx" aria-hidden="true"></span>' + book(b.img) +
        '<div class="bt"><span class="yes">Oui, j\'ajoute <b>' + b.titre + '</b></span><small>' + b.ligne + '</small><ul>' + b.puces.map(function (p) { return "<li>" + p + "</li>"; }).join("") + '</ul>' +
        '<span class="bv"><s>' + fmt(b.valeur) + '</s> <b>+' + fmt(b.prix) + '</b></span></div></label>';
    }).join("") + '</div>' +
    '<div class="ck-tot"><span>Total aujourd\'hui</span><b id="ckTot"></b></div>' +
    '<a class="btn w" id="ckPay" href="#">Valider et payer →</a>' +
    '<div class="pay"><span>Carte bancaire</span><span>Apple Pay</span><span>Google Pay</span></div>' +
    '<div class="ck-gar"><span class="mseal" data-garantie-badge></span><p>Satisfaite ou remboursée pendant <b><span data-garantie>30</span> jours</b>. Un e-mail suffit.</p></div>' +
    '<div class="secure">🔒 Paiement sécurisé · accès immédiat, envoyé aussi par e-mail</div>' +
    '</div></div>' +
    /* Downsell de salida */
    '<div class="ck-ov" id="ds" hidden><div class="ck ds" role="dialog" aria-modal="true" aria-labelledby="dsT" tabindex="-1">' +
    '<button class="x" type="button" aria-label="Fermer">×</button>' +
    '<span class="ck-step">Avant de partir…</span><h3 id="dsT">Demain à 10 h 30, <em>la même faim ?</em></h3>' +
    '<p class="l">Si tu fermes cette page, demain ressemblera à aujourd\'hui : l\'horloge du matin, le placard du soir, et cette petite voix qui dit que tu n\'as pas de volonté. Ce n\'est pas toi, c\'est ton bol. Pour que tu essaies sans hésiter, voici le rituel complet, cadeaux compris, à prix réduit pour cette visite :</p>' +
    '<div class="ds-stage">' + book("assets/img/b1-cover.webp") + book("assets/img/guide-cover.webp") + book("assets/img/b2-cover.webp") + '<span class="ribbon">−' + Math.round((1 - CONFIG.downsell / CONFIG.principal) * 100) + ' %</span></div>' +
    '<div class="ds-pr"><s>' + fmt(CONFIG.principal) + '</s><b>' + fmt(CONFIG.downsell) + '</b></div>' +
    '<div class="ds-t">Remise valable encore <b id="dsClock">10:00</b></div>' +
    '<button class="btn w" type="button" id="dsYes">Oui, je commence demain matin →</button>' +
    '<button class="ds-no" type="button">Non merci, je préfère continuer comme avant</button>' +
    '</div></div>';
  document.addEventListener("DOMContentLoaded", function () {
    document.body.insertAdjacentHTML("beforeend", html);
    var ov = $("#ck"), ds = $("#ds"), last = null, shownTot = null;
    $$("[data-garantie]", ov).forEach(function (e) { e.textContent = (window.RS || {}).GARANTIE_JOURS || 30; });
    $(".mseal", ov).textContent = ((window.RS || {}).GARANTIE_JOURS || 30) + " j";
    function total() { var t = state.prix; CONFIG.bumps.forEach(function (b) { if (state.sel[b.id]) t += b.prix; }); return t; }
    function render() {
      $("#ckMain").innerHTML = state.remise ? "<s>" + fmt(CONFIG.principal) + "</s> " + fmt(state.prix) : fmt(state.prix);
      $(".ck-rem", ov).hidden = !state.remise;
      var t = total(), el = $("#ckTot"), from = shownTot == null ? t : shownTot, t0 = performance.now();
      shownTot = t; el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop");
      (function f(now) { var k = Math.min(1, (now - t0) / 450); el.textContent = fmt(Math.round((from + (t - from) * (1 - Math.pow(1 - k, 3))) * 100) / 100); if (k < 1) requestAnimationFrame(f); })(t0);
      var ids = Object.keys(state.sel).filter(function (k) { return state.sel[k]; });
      try { sessionStorage.setItem("rs_cart", JSON.stringify({ prix: state.prix, bumps: ids, total: t })); } catch (e) {}
      var u = CONFIG.checkout; $("#ckPay").href = BASE + u;
    }
    function open(m) { last = document.activeElement; m.hidden = false; document.documentElement.classList.add("ck-lock"); requestAnimationFrame(function () { m.classList.add("on"); $(".ck", m).focus(); }); }
    function close(m) { m.classList.remove("on"); document.documentElement.classList.remove("ck-lock"); setTimeout(function () { m.hidden = true; }, 250); if (last && last.focus) last.focus(); }
    window.RS_openCheckout = function () { render(); open(ov); };
    document.addEventListener("click", function (e) {
      var a = e.target.closest("[data-checkout]"); if (a && !a.closest(".ck")) { e.preventDefault(); window.RS_openCheckout(); }
    }, true);
    $$(".bump input", ov).forEach(function (i) { i.addEventListener("change", function () { state.sel[i.value] = i.checked; i.closest(".bump").classList.toggle("on", i.checked); render(); if (i.checked) track("AddBump", { id: i.value }); }); });
    $("#ckPay").addEventListener("click", function (ev) {
      ev.preventDefault(); track("PayClick", { value: total() });
      var ids = Object.keys(state.sel).filter(function (k) { return state.sel[k]; });
      try { localStorage.setItem("rs_achat", JSON.stringify({ bumps: ids, upsell: false, total: total(), remise: state.remise, date: Date.now() })); } catch (e) {}
      var href = this.href; proc(null, function () { location.href = href; });
    });
    [ov, ds].forEach(function (m) {
      $(".x", m).addEventListener("click", function () { close(m); });
      m.addEventListener("click", function (e) { if (e.target === m) close(m); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { [ov, ds].forEach(function (m) { if (!m.hidden) close(m); }); }
      if (e.key === "Tab") { var m = !ds.hidden ? ds : !ov.hidden ? ov : null; if (!m) return; var f = $$("a[href],button,input", m).filter(function (x) { return x.offsetParent !== null; }); if (!f.length) return; var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    });

    /* ---- Downsell de salida: 1 vez por visita, nunca antes de 20 s ni con el checkout abierto ---- */
    var T0 = Date.now(), KEY = "rs_ds_vu", tick = null;
    function seen() { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
    function exit(force) {
      if (!force && (seen() || Date.now() - T0 < 20000 || !ov.hidden || !ds.hidden)) return;
      try { localStorage.setItem(KEY, "1"); } catch (e) {}
      var end = Date.now() + CONFIG.downsellMinutes * 60000;
      clearInterval(tick); tick = setInterval(function () { var s = Math.max(0, Math.round((end - Date.now()) / 1000)); $("#dsClock").textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); if (!s) clearInterval(tick); }, 250);
      open(ds); track("DownsellShow");
    }
    window.RS_exitOffer = exit;
    document.addEventListener("mouseout", function (e) { if (!e.relatedTarget && e.clientY <= 0) exit(); });
    var hid = 0; document.addEventListener("visibilitychange", function () { if (document.hidden) hid = Date.now(); else if (hid && Date.now() - hid > 8000) exit(); });
    var prix = $("#prix"), reached = false, hist = [];
    window.addEventListener("scroll", function () {
      var y = window.scrollY, now = Date.now();
      if (prix && prix.getBoundingClientRect().top < innerHeight) reached = true;
      hist.push([now, y]); while (hist.length && now - hist[0][0] > 1200) hist.shift();
      if (reached) { var mx = Math.max.apply(null, hist.map(function (h) { return h[1]; })); if (mx - y > 1100) { hist = []; exit(); } }
    }, { passive: true });
    $("#dsYes").addEventListener("click", function () { state.prix = CONFIG.downsell; state.remise = true; clearInterval(tick); close(ds); track("DownsellAccept"); setTimeout(window.RS_openCheckout, 260); });
    $(".ds-no", ds).addEventListener("click", function () { close(ds); });
  });
})();
