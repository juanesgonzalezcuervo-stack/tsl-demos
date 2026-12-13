/* =====================================================================
   CONFIG de ofertas. Precio principal: viene de config.js (RS.PRECIO).
   Links de pago: bloque WHOP en config.js (principal, downsell, upsell, bumps).
   Flujo: landing -> Whop principal (o downsell) -> oferta-unique/ -> Whop upsell -> bienvenue/?up=1 (bump: bienvenue/?bump=<id>).
   ===================================================================== */
var CONFIG = {
  devise: "€",
  principal: 17,
  downsell: 12,                 // −29 % sobre 17 €, contador de 10 min
  downsellMinutes: 10,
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
  upsell: { prix: 24, valeur: 67, non: "../bienvenue/" },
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
  var W = window.WHOP || { bumps: {} };
  var bumpUrl = function (id) { return (W.bumps || {})[id] || "#"; };
  var esc = function (t) { return String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); };
  var fmtBadge = function (b) { return '<s>' + fmt(b.valeur) + '</s> <b>' + fmt(b.prix) + '</b>'; };

  /* ---------- Página de upsell: Whop redirige aquí tras pagar el principal ---------- */
  if (document.body.dataset.page === "upsell") {
    save({ principal: true, date: Date.now() });
    $$("[data-up-prix]").forEach(function (e) { e.textContent = fmt(CONFIG.upsell.prix); });
    $$("[data-up-valeur]").forEach(function (e) { e.textContent = fmt(CONFIG.upsell.valeur); });
    var y = $("[data-up-oui]"), n = $("[data-up-non]");
    if (y) { y.href = W.upsell || "#"; y.addEventListener("click", function () { track("UpsellAccept"); }); }
    if (n) { n.href = CONFIG.upsell.non; n.addEventListener("click", function () { track("UpsellDecline"); }); }
    return;
  }

  /* ---------- Bienvenida y área: lo comprado ---------- */
  var pg = document.body.dataset.page;
  if (pg === "bienvenue" || pg === "area") {
    if (pg === "bienvenue") {
      // Whop redirige aquí: ?up=1 (upsell pagado) o ?bump=<id> (bump pagado)
      var qs = new URLSearchParams(location.search), cur = achat() || {}, upd = {};
      if (qs.get("up") === "1") upd.upsell = true;
      var bid = (qs.get("bump") || "").toLowerCase();
      if (bid && CONFIG.bumps.some(function (b) { return b.id === bid; })) {
        var bl = cur.bumps || []; if (bl.indexOf(bid) < 0) bl = bl.concat([bid]); upd.bumps = bl;
      }
      if (Object.keys(upd).length) { upd.principal = true; save(upd); }
    }
    var a = achat() || { bumps: [], upsell: false };
    var owned = function (p) { return p.base || (p.id === "up" ? !!a.upsell : (a.bumps || []).indexOf(p.id) > -1); };
    window.RS_owned = owned; window.RS_save = save; window.RS_achat = a; window.RS_BASE = BASE; window.RS_bumpUrl = bumpUrl; window.RS_upsellUrl = W.upsell || "#";
    if (pg === "bienvenue") {
      var box = $("#commande");
      if (box) box.innerHTML = CONFIG.produits.filter(owned).map(function (p) { return '<li>' + book(p.img) + '<div><small>' + p.tag + '</small><b>' + p.titre + '</b></div><span>✓</span></li>'; }).join("");
      var ob = $("#bumpsList");
      if (ob) {
        ob.innerHTML = CONFIG.bumps.map(function (b) {
          var has = (a.bumps || []).indexOf(b.id) > -1;
          return '<div class="bump wb' + (has ? " own" : "") + '">' + book(b.img) +
            '<div class="bt"><span class="yes"><b>' + b.titre + '</b></span><small>' + b.ligne + '</small><ul>' + b.puces.map(function (p) { return "<li>" + p + "</li>"; }).join("") + '</ul>' +
            (has ? '<span class="have">✓ Déjà à toi</span>' : '<span class="bv">' + fmtBadge(b) + '</span><a class="btn" data-bump="' + b.id + '" href="' + esc(bumpUrl(b.id)) + '">Ajouter pour ' + fmt(b.prix) + ' →</a>') +
            '</div></div>';
        }).join("");
        ob.addEventListener("click", function (e) { var l = e.target.closest("[data-bump]"); if (l) track("AddBump", { id: l.dataset.bump }); });
        var allHave = CONFIG.bumps.every(function (b) { return (a.bumps || []).indexOf(b.id) > -1; });
        var sec = $("#bumpsSec"); if (sec && allHave) sec.hidden = true;
      }
    }
    return;
  }

  /* ---------- Landing: botón de compra → checkout de Whop (principal o downsell) ---------- */
  var DSK = "rs_ds_acc";
  var dsOk = function () { try { return sessionStorage.getItem(DSK) === "1"; } catch (e) { return false; } };
  var html =
    /* Downsell de salida */
    '<div class="ck-ov" id="ds" hidden><div class="ck ds" role="dialog" aria-modal="true" aria-labelledby="dsT" tabindex="-1">' +
    '<button class="x" type="button" aria-label="Fermer">×</button>' +
    '<span class="ck-step">Avant de partir…</span><h3 id="dsT">Demain à 10 h 30, <em>la même faim ?</em></h3>' +
    '<p class="l">Si tu fermes cette page, demain ressemblera à aujourd\'hui : l\'horloge du matin, le placard du soir, et cette petite voix qui dit que tu n\'as pas de volonté. Ce n\'est pas toi, c\'est ton bol. Pour que tu essaies sans hésiter, voici le rituel complet, cadeaux compris, à prix réduit pour cette visite :</p>' +
    '<div class="ds-stage">' + book("assets/img/b1-cover.webp") + book("assets/img/guide-cover.webp") + book("assets/img/b2-cover.webp") + '<span class="ribbon">−' + Math.round((1 - CONFIG.downsell / CONFIG.principal) * 100) + ' %</span></div>' +
    '<div class="ds-pr"><s>' + fmt(CONFIG.principal) + '</s><b>' + fmt(CONFIG.downsell) + '</b></div>' +
    '<div class="ds-t">Remise valable encore <b id="dsClock">10:00</b></div>' +
    '<a class="btn w" id="dsYes" href="' + esc(W.downsell || "#") + '">Oui, je commence demain matin →</a>' +
    '<button class="ds-no" type="button">Non merci, je préfère continuer comme avant</button>' +
    '</div></div>';
  document.addEventListener("DOMContentLoaded", function () {
    document.body.insertAdjacentHTML("beforeend", html);
    var ds = $("#ds"), last = null, tick = null;
    // Si ya aceptó el downsell, todos los botones de compra van al plan downsell
    document.addEventListener("click", function (e) {
      var a = e.target.closest("[data-checkout]"); if (!a) return;
      a.href = dsOk() ? (W.downsell || "#") : (W.principal || "#");
    }, true);
    function open(m) { last = document.activeElement; m.hidden = false; document.documentElement.classList.add("ck-lock"); requestAnimationFrame(function () { m.classList.add("on"); $(".ck", m).focus(); }); }
    function close(m) { m.classList.remove("on"); document.documentElement.classList.remove("ck-lock"); setTimeout(function () { m.hidden = true; }, 250); if (last && last.focus) last.focus(); }
    $(".x", ds).addEventListener("click", function () { close(ds); });
    ds.addEventListener("click", function (e) { if (e.target === ds) close(ds); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !ds.hidden) close(ds);
      if (e.key === "Tab" && !ds.hidden) { var f = $$("a[href],button", ds).filter(function (x) { return x.offsetParent !== null; }); if (!f.length) return; var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    });

    /* ---- Downsell de salida: 1 vez por visita, nunca antes de 20 s ni ya abierto ---- */
    var T0 = Date.now(), KEY = "rs_ds_vu";
    function seen() { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
    function exit(force) {
      if (!force && (seen() || Date.now() - T0 < 20000 || !ds.hidden)) return;
      try { localStorage.setItem(KEY, "1"); } catch (e) {}
      var end = Date.now() + CONFIG.downsellMinutes * 60000;
      clearInterval(tick); tick = setInterval(function () { var s = Math.max(0, Math.round((end - Date.now()) / 1000)); $("#dsClock").textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); if (!s) clearInterval(tick); }, 250);
      open(ds); track("DownsellShow");
    }
    window.RS_exitOffer = exit;
    ExitIntent(function(){exit();}, "#prix", "#ds", "#ck");
    // Acepta el downsell: navegación normal al checkout de Whop del plan downsell
    $("#dsYes").addEventListener("click", function () { try { sessionStorage.setItem(DSK, "1"); } catch (e) {} clearInterval(tick); track("DownsellAccept"); });
    $(".ds-no", ds).addEventListener("click", function () { close(ds); });
  });
})();
