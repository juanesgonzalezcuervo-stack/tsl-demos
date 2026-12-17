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
  // Escalones del primer pago: base / +1 bono / +2 bonos / complet (precios aprobados)
  tiers: [
    { t: 0, prix: 17, nom: "L'essentiel", sous: "Le rituel de 21 jours" },
    { t: 1, prix: 22, nom: "Rituel + Batch", sous: "Le rituel + 1 option" },
    { t: 2, prix: 27, nom: "Rituel + 2 options", sous: "Le rituel + 2 options", badge: "Meilleur rapport" },
    { t: 3, prix: 32, nom: "Le pack complet", sous: "Le rituel + les 3 options", badge: "Le plus complet" }
  ],
  bumps: [
    { id: "batch", prix: 6, valeur: 19, img: "assets/img/ob1-batch.webp", mk: "assets/img/mk-b1.webp",
      titre: "Le Batch du dimanche", dl: "Mardi, 19 h 30, rien de prêt ? Ton bol t'attend déjà au frigo.",
      ligne: "Mardi, 19 h 30, épuisée. Fini le « rien de prêt, tant pis, je grignote » : ton bol t'attend déjà au frigo.",
      puces: ["Une heure le dimanche, et toute ta semaine est prête", "4 menus avec liste de courses et ordre de préparation minute par minute", "Ce sentiment rare : avoir une longueur d'avance sur ta semaine"] },
    { id: "encas", prix: 5, valeur: 15, img: "assets/img/ob2-encas.webp", mk: "assets/img/mk-b2.webp",
      titre: "15 encas qui calent", dl: "16 h, le distributeur ne t'appelle plus : ton encas est dans ton sac.",
      ligne: "16 h, la réunion s'éternise et le distributeur est à dix mètres. Cette fois, tu as ce qu'il faut dans ton sac.",
      puces: ["15 encas protéine + fibre qui tiennent jusqu'au dîner", "Quoi prendre à la boulangerie ou à la gare, sans culpabiliser", "Arriver au dîner calme, pas affamée"] },
    { id: "famille", prix: 6, valeur: 19, img: "assets/img/ob3-famille.webp", mk: "assets/img/mk-b3.webp",
      titre: "Le Rituel en famille", dl: "Fini le dîner à deux vitesses : toute la table mange la même chose.",
      ligne: "Fini le dîner à deux vitesses : ton assiette « spéciale » pendant que les autres mangent autre chose.",
      puces: ["20 dîners que toute la table mange, prêts en 30 minutes", "Les enfants en redemandent, et personne ne sait que c'est « sain »", "Retrouver ta place à table, pas celle de la personne « au régime »"] }
  ],
  upsell: { prix: 24, valeur: 67, non: "../bienvenue/" },
  // Área de miembros: qué se descarga (PDF reales del repo)
  produits: [
    { id: "guide", base: true, titre: "Le Rituel Satiété · 21 jours", img: "assets/img/guide-cover.webp", mk: "assets/img/mk-main.webp", pdf: "espace-s4t9/pdf/le-rituel-satiete-guide.pdf", lire: "espace-s4t9/", desc: "Ton guide principal : comprendre ta faim, les 7 mélanges du matin, les 21 jours guidés et les 3 listes de courses.", tag: "Commence ici" },
    { id: "b1", base: true, titre: "20 boissons et smoothies rassasiants", img: "assets/img/b1-cover.webp", pdf: "espace-s4t9/pdf/bonus-1-boissons-et-smoothies.pdf", desc: "Pour les matins pressés et le creux de 16 h.", tag: "Cadeau 1" },
    { id: "b2", base: true, titre: "25 desserts gourmands et légers", img: "assets/img/b2-cover.webp", pdf: "espace-s4t9/pdf/bonus-2-desserts-gourmands.pdf", desc: "Parce qu'on ne tient pas un rituel en se privant.", tag: "Cadeau 2" },
    { id: "b3", base: true, titre: "Le carnet de suivi de 21 jours", img: "assets/img/b3-cover.webp", pdf: "espace-s4t9/pdf/bonus-3-carnet-de-suivi.pdf", desc: "Ta faim, ton énergie, ton sommeil, jour après jour.", tag: "Cadeau 3" },
    { id: "batch", titre: "Le Batch du dimanche", img: "assets/img/ob1-batch.webp", mk: "assets/img/mk-b1.webp", pdf: "descargas/le-batch-du-dimanche.pdf", desc: "4 menus, 20 repas en bocal, le minutage minute par minute. Fini le mardi soir sans rien de prêt.", tag: "Option 1" },
    { id: "encas", titre: "15 encas qui calent", img: "assets/img/ob2-encas.webp", mk: "assets/img/mk-b2.webp", pdf: "descargas/15-encas-qui-calent.pdf", desc: "16 h n'est plus un piège : 15 encas à emporter et ta fiche-mémo pour le sac.", tag: "Option 2" },
    { id: "famille", titre: "Le Rituel en famille", img: "assets/img/ob3-famille.webp", mk: "assets/img/mk-b3.webp", pdf: "descargas/le-rituel-en-famille.pdf", desc: "20 dîners que toute la table mange, le planning de 4 semaines et les listes de courses.", tag: "Option 3" },
    { id: "up", titre: "Le Rituel 8 semaines", img: "assets/img/up-8semaines.webp", mk: "assets/img/mk-up.webp", pdf: "descargas/le-rituel-8-semaines.pdf", desc: "Les semaines 4 à 8, 40 nouveaux matins, le rituel dans la vraie vie et ton carnet de suivi.", tag: "Niveau 2" }
  ]
};

(function () {
  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var cs = document.currentScript, BASE = cs ? cs.src.replace(/assets\/offers\.js.*$/, "") : "";
  var fmt = function (n) { return (Math.round(n * 100) / 100).toString().replace(".", ",") + " " + CONFIG.devise; };
  var track = function (n, d) { try { if (window.fbq) fbq("trackCustom", n, d || {}); } catch (e) {} };
  var book = function (src) { return '<div class="book mini"><img src="' + BASE + src + '" alt="" width="560" height="793" loading="lazy"><i class="gloss"></i></div>'; };
  /* Mockup fotorrealista (si la pieza lo tiene); si no, el libro 3D con la portada plana */
  var mk = function (src, cls) { return '<div class="mk' + (cls ? " " + cls : "") + '"><img src="' + BASE + src + '" alt="" loading="lazy"></div>'; };
  var vis = function (p) { return p.mk ? mk(p.mk) : book(p.img); };
  window.RS_mk = mk; window.RS_vis = vis;
  window.RS_OFFRES = CONFIG;
  function achat() { try { return JSON.parse(localStorage.getItem("rs_achat") || "null"); } catch (e) { return null; } }
  function save(o) { var a = achat() || {}; for (var k in o) a[k] = o[k]; try { localStorage.setItem("rs_achat", JSON.stringify(a)); } catch (e) {} return a; }
  var W = window.WHOP || { bumps: {} };
  var EK = "rs_escalon";
  function escalon() { var n = 0; try { n = parseInt(localStorage.getItem(EK) || "0", 10) || 0; } catch (e) {} return Math.max(0, Math.min(3, n)); }
  function tierBumps(t) { return CONFIG.bumps.slice(0, t).map(function (b) { return b.id; }); }
  var bumpUrl = function (id) { return (W.bumps || {})[id] || "#"; };
  var esc = function (t) { return String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); };
  var fmtBadge = function (b) { return '<s>' + fmt(b.valeur) + '</s> <b>' + fmt(b.prix) + '</b>'; };

  /* ---------- Página de upsell: Whop redirige aquí tras pagar el principal ---------- */
  if (document.body.dataset.page === "upsell") {
    var tq = new URLSearchParams(location.search).get("t"), up0 = { principal: true, date: Date.now() };
    if (tq !== null && /^[0-3]$/.test(tq)) {
      var tn = +tq; try { localStorage.setItem(EK, String(tn)); } catch (e) {}
      var prev = (achat() || {}).bumps || [];
      up0.bumps = prev.concat(tierBumps(tn).filter(function (id) { return prev.indexOf(id) < 0; }));
      up0.escalon = tn;
    }
    save(up0);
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
    var te = tierBumps(escalon()); a.bumps = (a.bumps || []).concat(te.filter(function (id) { return (a.bumps || []).indexOf(id) < 0; }));
    var owned = function (p) { return p.base || (p.id === "up" ? !!a.upsell : (a.bumps || []).indexOf(p.id) > -1); };
    window.RS_owned = owned; window.RS_save = save; window.RS_achat = a; window.RS_BASE = BASE; window.RS_bumpUrl = bumpUrl; window.RS_upsellUrl = W.upsell || "#";
    if (pg === "bienvenue") {
      var box = $("#commande");
      if (box) box.innerHTML = CONFIG.produits.filter(owned).map(function (p) { return '<li>' + vis(p) + '<div><small>' + p.tag + '</small><b>' + p.titre + '</b></div><span>✓</span></li>'; }).join("");
      var ob = $("#bumpsList");
      if (ob) {
        ob.innerHTML = CONFIG.bumps.filter(function (b) { return (a.bumps || []).indexOf(b.id) < 0; }).map(function (b) {
          var has = false;
          return '<div class="bump wb' + (has ? " own" : "") + '">' + vis(b) +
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
  var TQA = /[?&]qa=1/.test(location.search);
  var planUrl = function (id) { return "https://whop.com/checkout/" + id + "/"; };
  var tierOk = function (t) { var id = ((W.tiers || {})["t" + t] || ""); return t === 0 || (id && !/PENDIENTE/.test(id)) || TQA; };
  var tierUrl = function (t) { var id = (W.tiers || {})["t" + t]; return t === 0 ? (W.principal || planUrl(id)) : planUrl(id); };
  var valeur = function (t) { return CONFIG.principal + CONFIG.bumps.slice(0, t).reduce(function (s, b) { return s + b.prix; }, 0); };
  var tiersVis = CONFIG.tiers.filter(function (x) { return tierOk(x.t); });
  /* Selector: el completo muestra el pack; los demás, el principal + miniaturas de cada bump */
  var stack = function (t) {
    if (t === 3) return '<div class="tr-stk tr-mk">' + mk("assets/img/mk-pack.webp", "pk") + '</div>';
    return '<div class="tr-stk tr-mk">' + mk("assets/img/mk-main.webp", "pk") + CONFIG.bumps.slice(0, t).map(function (b, i) { return mk(b.mk, "th th" + i); }).join("") + '</div>';
  };
  var tierCard = function (x) {
    var v = valeur(x.t), lis = ['<li class="base">Le guide 21 jours + tes 3 cadeaux</li>'].concat(CONFIG.bumps.slice(0, x.t).map(function (b) { return '<li><b>' + b.titre + '</b><small>' + b.dl + '</small></li>'; }));
    return '<label class="tr' + (x.t === 3 ? " rec" : "") + '" data-t="' + x.t + '"><input type="radio" name="tr" value="' + x.t + '"' + (x.t === tiersVis[tiersVis.length - 1].t ? " checked" : "") + '>' +
      (x.badge ? '<span class="tr-badge">' + x.badge + '</span>' : '') +
      '<span class="tr-rd"></span>' + stack(x.t) +
      '<span class="tr-tx"><b class="tr-n">' + x.nom + '</b><small>' + x.sous + '</small><ul>' + lis.join("") + '</ul></span>' +
      '<span class="tr-pr">' + (v > x.prix ? '<s>' + fmt(v) + '</s>' : '') + '<b>' + fmt(x.prix) + '</b></span></label>';
  };
  var html =
    /* Selector de escalones (primer pago) */
    '<div class="ck-ov" id="ck" hidden><div class="ck tsel" role="dialog" aria-modal="true" aria-labelledby="ckT" tabindex="-1">' +
    '<button class="x" type="button" aria-label="Fermer">×</button>' +
    '<span class="ck-step">Étape 1 sur 3 · Choisis ta formule</span><h3 id="ckT">Ton rituel, <em>comme tu le veux</em></h3>' +
    '<div class="tr-list" role="radiogroup" aria-labelledby="ckT">' + tiersVis.slice().reverse().map(tierCard).join("") + '</div>' +
    '<a class="btn w" id="ckPay" href="#">Payer <span id="ckAmt"></span> →</a>' +
    '<div class="secure">🔒 Paiement unique et sécurisé · sans abonnement · accès immédiat</div>' +
    '<p class="ck-gar-s">Garantie ' + ((window.RS || {}).GARANTIE_JOURS || 30) + ' jours, quelle que soit ta formule.</p>' +
    '</div></div>' +
    /* Downsell de salida */
    '<div class="ck-ov" id="ds" hidden><div class="ck ds" role="dialog" aria-modal="true" aria-labelledby="dsT" tabindex="-1">' +
    '<button class="x" type="button" aria-label="Fermer">×</button>' +
    '<span class="ck-step">Avant de partir…</span><h3 id="dsT">Demain à 10 h 30, <em>la même faim ?</em></h3>' +
    '<p class="l">Si tu fermes cette page, demain ressemblera à aujourd\'hui : l\'horloge du matin, le placard du soir, et cette petite voix qui dit que tu n\'as pas de volonté. Ce n\'est pas toi, c\'est ton bol. Pour que tu essaies sans hésiter, voici le rituel complet, cadeaux compris, à prix réduit pour cette visite :</p>' +
    '<div class="ds-stage">' + mk("assets/img/mk-main.webp", "dsm") + '<span class="ribbon">−' + Math.round((1 - CONFIG.downsell / CONFIG.principal) * 100) + ' %</span></div>' +
    '<div class="ds-pr"><s>' + fmt(CONFIG.principal) + '</s><b>' + fmt(CONFIG.downsell) + '</b></div>' +
    '<div class="ds-t">Remise valable encore <b id="dsClock">10:00</b></div>' +
    '<a class="btn w" id="dsYes" href="' + esc(W.downsell || "#") + '">Oui, je commence demain matin →</a>' +
    '<button class="ds-no" type="button">Non merci, je préfère continuer comme avant</button>' +
    '</div></div>';
  document.addEventListener("DOMContentLoaded", function () {
    document.body.insertAdjacentHTML("beforeend", html);
    var ds = $("#ds"), ck = $("#ck"), last = null, tick = null;
    var pay = $("#ckPay"), amt = $("#ckAmt");
    function selT() { var r = $('input[name="tr"]:checked', ck); return r ? +r.value : 0; }
    function syncT() {
      var t = selT(), x = CONFIG.tiers[t];
      $$(".tr", ck).forEach(function (l) { l.classList.toggle("on", +l.dataset.t === t); });
      amt.textContent = "· " + fmt(x.prix); pay.href = tierUrl(t);
      amt.classList.remove("pop"); void amt.offsetWidth; amt.classList.add("pop");
    }
    ck.addEventListener("change", syncT); syncT();
    pay.addEventListener("click", function () { var t = selT(); track("TierChoice", { t: t, value: CONFIG.tiers[t].prix }); });
    // Botón de compra: abre el selector. Si ya aceptó el downsell, va directo al plan downsell.
    document.addEventListener("click", function (e) {
      var a = e.target.closest("[data-checkout]"); if (!a) return;
      if (dsOk()) { a.href = W.downsell || "#"; return; }
      e.preventDefault(); open(ck); track("TierOpen");
    }, true);
    function open(m) { last = document.activeElement; m.hidden = false; document.documentElement.classList.add("ck-lock"); requestAnimationFrame(function () { m.classList.add("on"); $(".ck", m).focus(); }); }
    function close(m) { m.classList.remove("on"); document.documentElement.classList.remove("ck-lock"); setTimeout(function () { m.hidden = true; }, 250); if (last && last.focus) last.focus(); }
    $(".x", ds).addEventListener("click", function () { close(ds); });
    $(".x", ck).addEventListener("click", function () { close(ck); });
    ck.addEventListener("click", function (e) { if (e.target === ck) close(ck); });
    ds.addEventListener("click", function (e) { if (e.target === ds) close(ds); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !ds.hidden) close(ds);
      if (e.key === "Escape" && !ck.hidden) close(ck);
      var md = !ds.hidden ? ds : (!ck.hidden ? ck : null);
      if (e.key === "Tab" && md) { var f = $$("a[href],button,input:checked", md).filter(function (x) { return x.offsetParent !== null; }); if (!f.length) return; var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    });

    /* ---- Downsell de salida: 1 vez por visita, nunca antes de 20 s ni ya abierto ---- */
    var T0 = Date.now(), KEY = "rs_ds_vu";
    function seen() { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
    function exit(force) {
      if (!force && (seen() || Date.now() - T0 < 20000 || !ds.hidden || !ck.hidden)) return;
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
