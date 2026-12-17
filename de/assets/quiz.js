// Quiz de entrada. Cada respuesta cambia algo: planos elegidos, textos del resultado, checkout, upsell y bienvenida.
(function () {
  var P = window.WS_PLAENE || [], B = document.body, A = {}, i = 0, KEY = "ws_test";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var track = function (n, d) { try { if (window.fbq) fbq("trackCustom", n, d || {}); } catch (e) {} };

  var Q = [
    { k: "kat", bild: 1, t: "Was soll bis Sonntag fertig sein?", h: "Such dir den Bereich aus, auf den du am meisten Lust hast.", o: [
      ["Werkstatt", "Schweißtisch, Wagen, Böcke", "Werkstatt", "W01"], ["Möbel", "Couchtisch, Bank, Regal", "Möbel im Industriestil", "M01"],
      ["Garten und Grill", "Feuerschale, Bank, Hochbeet", "Garten & Grill", "G07"], ["Tor und Zaun", "Gartentor, Gitter, Ständer", "Tore, Zäune & Gitter", "T01"],
      ["Fitness", "Klimmzugstange, Dip-Station", "Fitness", "F02"]] },
    { k: "wen", t: "Für wen baust du?", o: [["Für mich und die Werkstatt", "", "ich"], ["Für Zuhause und die Familie", "", "familie"], ["Als Geschenk", "", "geschenk"], ["Ich würde auch gern etwas verkaufen", "", "verkauf"]] },
    { k: "verf", t: "Womit schweißt du?", o: [["MIG/MAG mit Gas", "", "mag"], ["Fülldraht ohne Gas", "", "fuell"], ["Elektrode", "", "e"], ["WIG", "", "wig"], ["Ich habe noch kein Gerät", "", "kein"]] },
    { k: "niv", t: "Wie viel hast du schon geschweißt?", o: [["Kaum", "Ein paar Probenähte", "E"], ["Ein paar Projekte", "Rahmen, Halterungen, Reparaturen", "M"], ["Regelmäßig", "Ich will etwas Größeres", "A"]] },
    { k: "frust", t: "Was hat dich beim letzten Projekt gebremst?", h: "Nimm das, was dich am meisten geärgert hat.", o: [["Mir fehlten genaue Maße", "", "masse"], ["Der Rahmen hat sich verzogen", "", "verzug"], ["Ich habe zu viel Material gekauft", "", "material"], ["Ich habe es nie fertig gemacht", "", "fertig"], ["Ich habe noch gar nicht angefangen", "", "start"]] },
    { typ: "info", img: "assets/img/foto-p4.webp", t: "Es liegt selten am Schweißen.", p: {
      masse: "Du hast geschätzt, weil nirgends stand, wie lang das Teil sein muss. <b>Dir fehlte kein Können, sondern ein Blatt mit den richtigen Zahlen.</b>",
      verzug: "Ein Rahmen verzieht sich, wenn eine Ecke zu früh voll geschweißt wird. <b>Mit der richtigen Reihenfolge bleibt er gerade.</b> Das probierst du gleich selbst aus.",
      material: "Ohne Schnittplan kauft man schnell eine Stange zu viel. <b>Gleich siehst du, wie wenig übrig bleibt, wenn vorher gerechnet wurde.</b>",
      fertig: "Projekte bleiben liegen, wenn der nächste Schritt unklar ist. <b>Mit einem festen Ablauf weißt du am Samstag, was am Sonntag noch fehlt.</b>",
      start: "Der erste Schritt ist der schwerste, solange du ihn selbst planen musst. <b>Wenn Maße und Reihenfolge feststehen, fängst du einfach an.</b>" } },
    { typ: "heften", t: "Wo setzt du den zweiten Heftpunkt?", h: "Ecke 1 ist geheftet. Tippe auf die Ecke, die als Nächstes kommt." },
    { k: "ort", t: "Wo arbeitest du?", o: [["In der Garage", "", "Garage"], ["Im Keller oder Schuppen", "", "Keller"], ["Draußen im Hof", "", "Hof"], ["In einer richtigen Werkstatt", "", "Werkstatt"]] },
    { k: "zeit", t: "Wie viel Zeit hast du?", o: [["Einen Tag", "Bis etwa 6 Stunden", "tag"], ["Das ganze Wochenende", "Samstag und Sonntag", "we"], ["Ein paar Abende", "Immer 1 bis 2 Stunden", "abend"]] },
    { typ: "stange", t: "Wie viele <span class=\"nw\">6-m-Stangen</span> brauchst du?", h: "Für den Schweißtisch aus Plan W01: 4 Teile mit 900 mm und 4 Teile mit 500 mm, alles aus demselben Rohr.", o: [["Eine", 1], ["Zwei", 2], ["Drei", 3]] },
    { k: "geld", t: "Was darf der Stahl kosten?", h: "Gemeint ist das Material für dein erstes Stück.", o: [["Bis 40 €", "", 40], ["Bis 80 €", "", 80], ["Das Stück zählt, nicht der Preis", "", 999]] },
    { k: "gefuehl", t: "Worauf freust du dich am meisten?", o: [["Dass es endlich steht", "", "steht"], ["Dass jemand fragt, wo ich das gekauft habe", "", "frage"], ["Auf den Tag in der Werkstatt", "", "tag"], ["Dass es Jahrzehnte hält", "", "haelt"]] },
    { k: "wann", t: "Wann legst du los?", o: [["Dieses Wochenende", "", "dieses"], ["Nächstes Wochenende", "", "naechstes"], ["In den nächsten Wochen", "", "bald"]] }
  ];

  var box = document.createElement("div");
  box.id = "qz"; box.className = "bp"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Finde deinen Plan");
  box.innerHTML = '<div class="qz-in"><div class="qz-h"><button type="button" id="qzb" aria-label="Zurück">←</button><b id="qzn"></b><button type="button" id="qzx" aria-label="Schließen">×</button></div><div class="naht"><i id="qzf"></i></div><div id="qzs"></div></div>';
  B.appendChild(box);
  var S = $("#qzs"), timer = null;

  function start() { A = {}; i = 0; B.classList.add("quizan"); box.classList.add("on"); zeig(); track("quiz_start"); }
  function zu() { clearInterval(timer); box.classList.remove("on"); B.classList.remove("quizan"); }
  function weiter() { i++; if (i < Q.length) zeig(); else laden(); }
  $("#qzx").onclick = zu;
  $("#qzb").onclick = function () { if (i > 0 && i < Q.length) { i--; zeig(); } else zu(); };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && box.classList.contains("on")) zu(); });

  function zeig() {
    var q = Q[i]; box.scrollTop = 0;
    $("#qzf").style.width = Math.max(3, i / Q.length * 100) + "%";
    $("#qzn").textContent = (i + 1) + " von " + Q.length;
    S.style.animation = "none"; void S.offsetWidth; S.style.animation = "";
    var kopf = '<h2 tabindex="-1">' + q.t + "</h2>" + (q.h ? '<p class="h">' + q.h + "</p>" : "");
    if (q.typ === "info") { S.innerHTML = kopf + '<div class="kar"><img src="' + q.img + '" alt="" width="760" height="428"><p>' + q.p[A.frust || "masse"] + "</p></div>"; knopf(); }
    else if (q.typ === "heften") heften(kopf);
    else if (q.typ === "stange") stange(kopf, q);
    else {
      S.innerHTML = kopf + '<div class="qo' + (q.bild ? " bild" : "") + '">' + q.o.map(function (o, j) {
        return '<button type="button" data-j="' + j + '"' + (A[q.k] === o[2] ? ' class="sel"' : "") + ">" + (o[3] ? '<img src="assets/plan/' + o[3] + '.svg" alt="">' : "") + "<span>" + o[0] + (o[1] ? "<small>" + o[1] + "</small>" : "") + "</span></button>";
      }).join("") + "</div>";
      var los = false;
      S.querySelectorAll(".qo button").forEach(function (b) {
        b.onclick = function () {
          if (los) return; los = true;
          S.querySelectorAll(".sel").forEach(function (x) { x.classList.remove("sel"); });
          b.classList.add("sel"); A[q.k] = q.o[+b.dataset.j][2]; setTimeout(weiter, 260);
        };
      });
    }
    $("h2", S).focus({ preventScroll: true });
  }

  // Reto 1: orden de punteado
  function heften(kopf) {
    var E = [[60, 50, "1"], [400, 50, "A"], [400, 250, "B"], [60, 250, "C"]], fertig = false;
    S.innerHTML = kopf + '<div class="probe"><svg viewBox="0 0 460 300" role="group" aria-label="Rahmen mit vier Ecken"><rect x="60" y="50" width="340" height="200" fill="none" stroke="#33434E" stroke-width="24"/>' +
      E.map(function (p, j) { return '<g class="eck' + (j ? "" : " ok") + '"' + (j ? ' tabindex="0" role="button" aria-label="Ecke ' + p[2] + '" data-e="' + p[2] + '"' : "") + '><circle cx="' + p[0] + '" cy="' + p[1] + '" r="30" fill="#26323B" stroke="#7DB9E0" stroke-width="2"/><text x="' + p[0] + '" y="' + (p[1] + 8) + '" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="22" fill="#E9EEF1">' + p[2] + "</text></g>"; }).join("") +
      '</svg></div><div class="antw" role="status"></div>';
    S.querySelectorAll(".eck[data-e]").forEach(function (g) {
      var tipp = function () {
        if (fertig) return; fertig = true;
        var ok = g.getAttribute("data-e") === "B";
        if (!ok) g.classList.add("nein"); $('[data-e="B"]', S).classList.add("ok");
        antwort("<b>" + (ok ? "Richtig, Ecke B." : "Fast. Es ist Ecke B, schräg gegenüber.") + "</b><p>Über Kreuz geheftet zieht der Rahmen nicht zu einer Seite. Danach misst du beide Diagonalen: gleich lang heißt rechtwinklig.</p>");
      };
      g.addEventListener("click", tipp);
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tipp(); } });
    });
  }
  // Reto 2: cuántas barras (corte real del plano W01)
  function stange(kopf, q) {
    var T = [900, 900, 900, 900, 500, 500, 500, 500], fertig = false;
    S.innerHTML = kopf + '<div class="qo">' + q.o.map(function (o) { return '<button type="button" data-n="' + o[1] + '"><span>' + o[0] + "</span></button>"; }).join("") + '</div><div class="antw" role="status"></div>';
    S.querySelectorAll(".qo button").forEach(function (b) {
      b.onclick = function () {
        if (fertig) return; fertig = true; b.classList.add("sel");
        antwort("<b>" + (b.dataset.n === "1" ? "Richtig, eine reicht." : "Eine reicht.") + '</b><p>Gut aufgeteilt passt alles auf eine Stange. Übrig bleiben rund 38 cm.</p><div class="stab zu" style="margin-top:12px">' + T.map(function (l) { return '<i style="width:' + l / 60 + '%">' + l + "</i>"; }).join("") + "</div>");
        setTimeout(function () { var s = $(".stab", S); if (s) s.classList.remove("zu"); }, 60);
      };
    });
  }
  function antwort(h) { var a = $(".antw", S); a.innerHTML = h; a.classList.add("on"); knopf(); }
  function knopf() {
    var b = document.createElement("button"); b.className = "btn"; b.type = "button"; b.innerHTML = '<span>Weiter <span class="ar">→</span></span>'; b.onclick = weiter; S.appendChild(b);
    if (b.getBoundingClientRect().bottom > innerHeight) b.scrollIntoView({ block: "end", behavior: "smooth" });
  }

  function laden() {
    $("#qzf").style.width = "100%"; $("#qzn").textContent = "";
    var n = P.filter(function (p) { return p.k === A.kat; }).length;
    var L = [n + " Pläne aus „" + esc(A.kat) + "“ geprüft", "Bauzeit mit deiner Zeit verglichen", "Stahlkosten eingerechnet", "Stangen und Schnitte zugeordnet"];
    S.innerHTML = '<div class="lad"><h2 tabindex="-1">Dein Plan wird ausgesucht</h2><ol>' + L.map(function (l) { return "<li>" + l + "</li>"; }).join("") + "</ol></div>";
    var li = S.querySelectorAll("li"), k = 0;
    timer = setInterval(function () { if (k < li.length) li[k++].classList.add("ok"); else { clearInterval(timer); ergebnis(); } }, 520);
  }

  var std = function (p) { var m = p.h.match(/(\d+)\s*h$/); return m ? +m[1] : 99; };
  var kurz = function (p) { return p.t.split(" mit ")[0].split(" für ")[0].replace(/\s*\(.*\)/, ""); };
  function waehle() {
    var max = A.zeit === "tag" ? 6 : 99;
    return P.filter(function (p) { return p.k === A.kat; }).map(function (p, j) {
      var s = j * .5;
      if (A.niv !== "A" && p.n !== "Einsteiger") s += A.niv === "E" ? 60 : 12;
      if (A.niv === "A" && p.n === "Einsteiger") s += 14;
      if (std(p) > max) s += 40 + std(p);
      if (p.e > A.geld) s += 30 + (p.e - A.geld) / 4;
      if (A.ort === "Keller" && p.kg > 35) s += 10;
      return { p: p, s: s };
    }).sort(function (a, b) { return a.s - b.s; }).slice(0, 3).map(function (x) { return x.p; });
  }

  var FRUST = {
    masse: "Diesmal schätzt du nichts: Jedes Teil hat seine Nummer und seine Länge in Millimetern.",
    verzug: "Diesmal bleibt der Rahmen gerade: Die Schweißfolge sagt dir, welche Ecke wann dran ist.",
    material: "Diesmal kaufst du passend: Der Schnittplan verteilt alle Teile auf ganze Stangen.",
    fertig: "Diesmal wird es fertig: Der Bauablauf führt dich vom ersten Schnitt bis zum Lack.",
    start: "Diesmal fängst du an: Maße, Einkauf und Reihenfolge stehen schon fest."
  };
  var VERF = {
    mag: "Mit MIG/MAG: Hefte mit kurzen Punkten und schweiße dünnes Rohr in kurzen Nähten, damit es nicht durchbrennt.",
    fuell: "Mit Fülldraht: Klopf die Schlacke ab und bürste die Naht, bevor du die nächste setzt.",
    e: "Mit Elektrode: Nimm für dünnes Rohr eine dünne Elektrode und schweiße kurze Nähte, sonst brennst du schnell durch.",
    wig: "Mit WIG: Schleif die Kanten vor dem Schweißen metallisch blank. So wird die Naht sauber.",
    kein: "Noch kein Gerät? Bonus 5, „Die 500-€-Werkstatt“, sagt dir, was du zuerst kaufst und was warten kann."
  };

  function ergebnis() {
    var F = waehle(), H = $("#ergebnis");
    if (!F.length) return zu();
    var wann = A.zeit === "abend" ? "Dein erstes Stück:" : { dieses: "Bis Sonntag steht:", naechstes: "Nächsten Sonntag steht:" }[A.wann] || "Dein erstes Stück:";
    H.innerHTML = '<div class="w"><span class="lab">Dein Ergebnis</span><h1 tabindex="-1">' + wann + ' <em id="eT"></em></h1><p class="lead">' + FRUST[A.frust] + '</p><div class="g"><div><div class="wahl" role="group" aria-label="Deine drei Pläne">' +
      F.map(function (p, j) { return '<button type="button" data-j="' + j + '"><b>' + (j ? j + 1 + ". Wahl" : "Passt am besten") + "</b>" + esc(kurz(p)) + "</button>"; }).join("") +
      '</div><div class="eplan" id="eP"></div></div><div><div id="eR"></div><div class="ecta"><a class="btn shine" href="#preis" id="eC"><span>Diesen Plan und 39 weitere holen <span class="ar">→</span></span><small>Einmalzahlung · sofort am Handy</small></a><p class="nb">14 Tage Geld-zurück-Garantie</p></div></div></div></div>';
    H.querySelectorAll(".wahl button").forEach(function (b) { b.onclick = function () { zeige(F[+b.dataset.j], b); }; });
    $("#eC").onclick = kaufen;
    zeige(F[0], $(".wahl button", H));
    B.classList.remove("vor"); B.classList.add("fertig"); zu(); scrollTo({ top: 0, behavior: "instant" });
    $("h1", H).focus({ preventScroll: true });
    sticky(); track("quiz_done", { bereich: A.kat });
  }
  function kaufen(e) { if (window.wsSelector) { e.preventDefault(); window.wsSelector(); } }

  function zeige(p, btn) {
    btn.parentNode.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b === btn); });
    $("#eT").textContent = kurz(p) + ".";
    var g = [];
    if (p.n === "Einsteiger" && A.niv !== "A") g.push("Für Einsteiger geeignet");
    if (A.zeit === "tag" && std(p) <= 6) g.push("An einem Tag machbar");
    if (A.geld < 900 && p.e <= A.geld) g.push("In deinem Budget");
    if (A.niv === "A" && p.n !== "Einsteiger") g.push("Anspruchsvoller");
    $("#eP").innerHTML = '<div class="zh">' + esc(p.t) + "<span>" + p.c + '</span></div><img class="zi" src="assets/plan/' + p.c + '.svg" alt="3D-Zeichnung: ' + esc(p.t) + '" width="600" height="470">' +
      '<div class="specs">' + [["Bauzeit", p.h], ["Gewicht", p.kg + " kg"], ["Stahl kostet ca.", p.e + " €"], ["Teile", p.teile]].map(function (x) { return "<div><small>" + x[0] + '</small><b class="num">' + x[1] + "</b></div>"; }).join("") + "</div>" +
      (g.length ? '<div class="passt">' + g.map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div>" : "");
    var st = p.st.map(function (s) { return "<li><span>" + esc(s[0]) + "</span><b>" + s[1].length + " × 6 m</b></li>"; }).join("") +
      (p.bl ? "<li><span>Blech nach Maß</span><b>laut Plan</b></li>" : "") + p.x.slice(0, 1).map(function (x) { return "<li><span>" + esc(x) + "</span></li>"; }).join("");
    var b0 = p.st[0] && p.st[0][1][0];
    var stab = b0 ? '<div class="stab" aria-hidden="true">' + b0.map(function (l) { return '<i style="width:' + l / 60 + '%">' + (l >= 480 ? l : "") + "</i>"; }).join("") + '</div><p class="un">So teilst du die erste Stange auf. Gelb sind deine Teile in mm.</p>' : "";
    var tag = A.zeit === "tag" ? ["Vormittag", "Nachmittag"] : A.zeit === "abend" ? ["Erste Abende", "Letzte Abende"] : ["Samstag", "Sonntag"];
    $("#eR").innerHTML = '<div class="eb"><h3>Dein Einkauf</h3><ul>' + st + "</ul>" + stab + "</div>" +
      '<div class="eb"><h3>Dein Ablauf</h3><div class="tage"><div><b>' + tag[0] + "</b><p>Zuschneiden nach Liste, heften, Diagonalen messen.</p></div><div><b>" + tag[1] + '</b><p>In der richtigen Folge schweißen, verputzen, Oberfläche.</p></div></div><p class="un">Im Plan steht das in ' + p.s + " Schritten, mit " + p.pos + " nummerierten Positionen.</p></div>" +
      '<div class="eb"><h3>Tipp für dein Gerät</h3><p>' + VERF[A.verf] + "</p></div>";
    try { localStorage.setItem(KEY, JSON.stringify({ kat: A.kat, wen: A.wen, frust: A.frust, verf: A.verf, plan: p.c, titel: kurz(p) })); } catch (e) {}
    hinweis();
  }

  // una línea en el selector de pago, según lo que respondió
  function hinweis() {
    var s = $("#checkout .tsub"), d = null; if (!s) return;
    try { d = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    if (!d || !d.titel) return;
    var h = $("#checkout .fuerdich"); if (!h) { h = document.createElement("p"); h.className = "fuerdich"; s.after(h); }
    h.textContent = "Dein Plan „" + d.titel + "“ ist in jedem Paket dabei." + (d.kat === "Möbel im Industriestil" ? " Für Möbel passt „Stahl trifft Holz“ besonders gut." : d.frust === "masse" || d.frust === "fertig" ? " Mit dem Werkstatt-Poster hast du die Maße beim Bauen im Blick." : d.frust === "material" || d.verf === "kein" ? " Das Stahl-Handbuch hilft dir beim Einkauf." : "");
  }

  var st = $("#sticky"), alt = st.innerHTML;
  function sticky() { st.innerHTML = alt; $("a", st).onclick = kaufen; var p = $("[data-precio]", st); if (p && window.WS) p.textContent = window.WS.PRECIO; }
  function direkt() { B.classList.remove("vor"); sticky(); }
  if (/^#(preis|plaene)$/.test(location.hash) || /[?&]v=tsl/.test(location.search)) direkt();
  else st.innerHTML = '<button class="btn" type="button" data-quiz>Meinen Plan finden</button>';

  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-quiz]")) { e.preventDefault(); start(); }
    if (e.target.closest("[data-direkt]")) { e.preventDefault(); direkt(); $("#plaene").scrollIntoView(); }
  });
})();
