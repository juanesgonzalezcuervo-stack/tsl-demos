// Interações da TSL (sorteio de amostra, quiz, cena, depoimentos, CTA fixo). Preço e links: config.js
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  // Amostras reais de cartas.json (3 por nível). Do Pegando fogo, só as mais leves.
  var AM = {
    esq: { n: "Esquenta", c: [["002", "Olhe nos meus olhos por 30 segundos sem falar nada. Quem rir primeiro paga um beijo."], ["010", "Escolha: um beijo demorado agora ou um abraço de um minuto inteiro?"], ["026", "Escreva num papel um desejo para esta noite e entregue sem ler em voz alta."]] },
    mor: { n: "Morno", c: [["032", "Sussurre no meu ouvido o que você pensa em fazer comigo mais tarde."], ["049", "Surpresa: feche os olhos e deixe eu escolher onde vai ser o próximo beijo."], ["041", "Se a gente fosse desconhecidos num bar, como você tentaria me conquistar?"]] },
    que: { n: "Quente", c: [["057", "Tire uma peça de roupa minha, bem devagar, como quem abre um presente."], ["066", "Roleplay: somos dois estranhos em um elevador. Quem dá o primeiro passo?"], ["080", "Surpresa: apague as luzes e me guie pela casa só com as mãos e a voz."]] },
    peg: { n: "Pegando fogo", c: [["084", "Diga em voz alta o que você mais deseja agora. Eu escuto sem interromper."], ["092", "Passe uma noite como se fosse a primeira vez que a gente se tocou."], ["093", "Escolha: sedução em silêncio total ou sedução só com sussurros?"]] }
  };
  var lvl = "esq", idx = { esq: 0, mor: 0, que: 0, peg: 0 }, usadas = 0, MAX = 3;
  var draw = $("#draw"), btn = $("#dbtn"), left = $("#dleft"), lock = $("#dlock");
  function poe(k) {
    var a = AM[k], c = a.c[idx[k] % a.c.length];
    $("#dlv").textContent = a.n; $("#dno").textContent = "Nº " + c[0]; $("#dtx").textContent = c[1];
    idx[k]++;
  }
  function conta() {
    usadas++;
    var r = MAX - usadas;
    left.textContent = r > 0 ? "Restam " + r + " carta" + (r > 1 ? "s" : "") + " grátis" : "Essa foi a última carta grátis";
    btn.lastChild.textContent = r > 0 ? "Virar outra carta" : "Ver o baralho completo";
  }
  function virar() {
    if (usadas >= MAX) { lock.classList.add("show"); return; }
    if (draw.classList.contains("on")) {
      draw.classList.toggle("on", false);
      setTimeout(function () { poe(lvl); draw.classList.add("on"); conta(); }, 380);
    } else { poe(lvl); draw.classList.add("on"); conta(); }
  }
  if (draw) {
    draw.addEventListener("click", virar);
    btn.addEventListener("click", virar);
    $$(".chip").forEach(function (ch) {
      ch.addEventListener("click", function () {
        $$(".chip").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        ch.setAttribute("aria-pressed", "true"); lvl = ch.dataset.lvl;
        if (draw.classList.contains("on")) virar();
      });
    });
  }

  // Quiz
  var pts = 0, passo = 1, bar = $("#qbar");
  var RES = [
    { t: "Comecem pelo Baralho Esquenta", d: "Perguntas e carinho para reaproximar sem pressão. Em poucas cartas a conversa flui sozinha.", k: "esq", i: 0 },
    { t: "Comecem no Esquenta e subam para o Morno", d: "Três ou quatro cartas de conexão e depois as primeiras provocações, na mesma noite.", k: "mor", i: 0 },
    { t: "Vocês estão prontos para o Quente", d: "Um aquecimento rápido no Esquenta e depois desafios e roleplay. O Pegando fogo fica para quando os dois quiserem.", k: "que", i: 1 }
  ];
  $$(".qstep .opt").forEach(function (o) {
    o.addEventListener("click", function () {
      pts += +o.dataset.v; passo++;
      $$(".qstep").forEach(function (s) { s.classList.toggle("on", +s.dataset.q === passo); });
      bar.style.width = Math.min(100, (passo - 1) / 3 * 100) + "%";
      if (passo === 4) {
        var r = RES[pts <= 2 ? 0 : pts <= 4 ? 1 : 2], c = AM[r.k].c[r.i];
        $("#qt").textContent = r.t; $("#qd").textContent = r.d;
        $("#ql").textContent = AM[r.k].n; $("#qn").textContent = "Nº " + c[0]; $("#qc").textContent = c[1];
      }
    });
  });

  // Cena: as mensagens aparecem em sequência quando o celular entra na tela
  var msgs = $$("#msgs .m");
  if ("IntersectionObserver" in window && msgs.length) {
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; io.disconnect();
      msgs.forEach(function (m, i) { setTimeout(function () { m.classList.add("show"); }, 250 + i * 520); });
    }, { threshold: .35 });
    io.observe($("#msgs"));
  } else msgs.forEach(function (m) { m.classList.add("show"); });

  // Depoimentos (lista vazia = seção oculta). Tipos: chat (estilo DM), card (foto + estrelas), foto (cliente usando o produto)
  var T = window.JD_TESTIMONIOS || [];
  if (T.length) {
    var esc = function (s) { var d = document.createElement("div"); d.textContent = s == null ? "" : s; return d.innerHTML; };
    var tick = '<svg class="tk" viewBox="0 0 18 12"><path d="M1 6.5 4.5 10 11 2M7 10l.5.5L17 2"/></svg>';
    var est = function (n) { var o = ""; for (var i = 0; i < 5; i++) o += '<i class="' + (i < n ? "on" : "") + '">★</i>'; return '<span class="stars" aria-label="' + n + ' de 5">' + o + "</span>"; };
    var onda = function () { var o = ""; for (var i = 0; i < 28; i++) o += '<b style="height:' + (5 + Math.round(Math.abs(Math.sin(i * 1.7) * 14 + Math.sin(i * .6) * 6))) + 'px"></b>'; return o; };
    var av = function (t) { return t.foto ? '<img class="av" src="' + esc(t.foto) + '" alt="" width="40" height="40" loading="lazy">' : '<span class="av">' + esc(t.nome.charAt(0)) + "</span>"; };
    var chats = T.filter(function (t) { return t.tipo === "chat" || (!t.tipo && t.msgs); });
    var outros = T.filter(function (t) { return t.tipo === "card" || t.tipo === "foto"; });
    $("#dms").innerHTML = chats.map(function (t) {
      var b = (t.msgs || []).map(function (m) {
        if (typeof m === "string") m = { de: "ela", t: m };
        var lado = m.de === "nos" ? "out" : "in", meta = '<small>' + esc(m.h || "") + (lado === "out" ? tick : "") + "</small>", c = "";
        if (m.audio) c = '<div class="vn"><span class="pl"></span><span class="wv">' + onda() + '</span><span class="du">' + esc(m.audio) + "</span></div>";
        else if (m.img) c = '<img class="ph" src="' + esc(m.img) + '" alt="" loading="lazy">' + (m.t ? "<span>" + esc(m.t) + "</span>" : "");
        else c = "<span>" + esc(m.t) + "</span>";
        return '<div class="bb ' + lado + (m.img ? " pic" : "") + '">' + c + meta + (m.r ? '<em class="rx">' + esc(m.r) + "</em>" : "") + "</div>";
      }).join("");
      return '<figure class="dm">' + '<figcaption class="h">' + av(t) + '<div><b>' + esc(t.nome) + '</b><small>' + esc(t.cidade || t.detalhe || "") + '</small></div></figcaption><div class="b">' + b + "</div></figure>";
    }).join("");
    $("#revs").innerHTML = outros.map(function (t) {
      return '<article class="rev' + (t.tipo === "foto" ? " big" : "") + '">' + (t.img ? '<img class="shot" src="' + esc(t.img) + '" alt="" loading="lazy">' : "") +
        '<div class="rb">' + est(t.estrelas || 5) + "<h3>" + esc(t.titulo) + "</h3><p>" + esc(t.texto) + '</p><div class="who">' + av(t) + "<div><b>" + esc(t.nome) + "</b><small>" + esc(t.cidade || "") + "</small></div></div></div></article>";
    }).join("");
    var fotos = T.filter(function (t) { return t.foto; }).slice(0, 6);
    if (fotos.length >= 3) $("#says").innerHTML = '<span class="stack">' + fotos.map(function (t) { return '<img src="' + esc(t.foto) + '" alt="" width="40" height="40" loading="lazy">'; }).join("") + '</span><span>' + est(5) + "<small>Casais de " + esc(fotos.map(function (t) { return t.cidade; }).slice(0, 3).join(", ")) + " e mais</small></span>";
    if (chats.length > 1) {
      var dms = $("#dms"), dots = $("#dots");
      dots.innerHTML = chats.map(function () { return "<i></i>"; }).join("");
      var marca = function () { var k = Math.round(dms.scrollLeft / (dms.firstChild.offsetWidth + 14)); $$("#dots i").forEach(function (d, i) { d.className = i === k ? "on" : ""; }); };
      dms.addEventListener("scroll", marca, { passive: true }); marca();
    }
    $("#depo").classList.add("has");
  }

  // CTA fixo no celular: aparece depois do hero e some na oferta
  var st = $("#sticky"), hero = $("#topo"), of = $("#oferta");
  if (st && "IntersectionObserver" in window) {
    var vh = true, vo = false;
    var upd = function () { st.classList.toggle("show", !vh && !vo); };
    new IntersectionObserver(function (e) { vh = e[0].isIntersecting; upd(); }).observe(hero);
    new IntersectionObserver(function (e) { vo = e[0].isIntersecting; upd(); }, { threshold: 0, rootMargin: "0px 0px -40% 0px" }).observe(of);
  }
})();

// ===== Mockups: escala do bundle, tilt dos livros, contador do valor total =====
(function () {
  var bd = document.getElementById("bundle");
  function esc() { if (!bd) return; var k = Math.min(1, bd.parentNode.clientWidth / 600); bd.style.setProperty("--k", k.toFixed(3)); }
  esc(); window.addEventListener("resize", esc);
  var fino = window.matchMedia && matchMedia("(pointer:fine)").matches;
  [].forEach.call(document.querySelectorAll(".book"), function (b) {
    var t = b.querySelector(".b3"), base = getComputedStyle(b);
    var ry0 = parseFloat(base.getPropertyValue("--ry")) || 26;
    function mv(x, y) {
      var r = b.getBoundingClientRect(), px = (x - r.left) / r.width - .5, py = (y - r.top) / r.height - .5;
      t.style.transform = "rotateY(" + (ry0 + px * 26).toFixed(1) + "deg) rotateX(" + (4 - py * 16).toFixed(1) + "deg)";
      b.style.setProperty("--sx", (30 + px * 80).toFixed(0) + "%");
    }
    var alvo = b.closest(".bn3") || b;
    if (fino) {
      alvo.addEventListener("pointermove", function (e) { mv(e.clientX, e.clientY); });
      alvo.addEventListener("pointerleave", function () { t.style.transform = ""; b.style.removeProperty("--sx"); });
    } else {
      alvo.addEventListener("touchmove", function (e) { var p = e.touches[0]; mv(p.clientX, p.clientY); }, { passive: true });
      alvo.addEventListener("touchend", function () { t.style.transform = ""; b.style.removeProperty("--sx"); });
    }
  });
  // contador do valor total + economia
  var lis = document.querySelectorAll(".stack li[data-v]"), tot = 0;
  [].forEach.call(lis, function (l) { tot += +l.dataset.v; });
  var el = document.getElementById("vtot"), eco = document.getElementById("eco");
  var preco = parseFloat(((window.JD && JD.PRECO) || "").replace(/[^\d,]/g, "").replace(",", ".")) || 0;
  if (eco && preco) eco.textContent = "Vocês economizam R$ " + Math.round(tot - preco);
  if (!el) return;
  var feito = false, go = function () {
    if (feito) return; feito = true; var t0 = performance.now();
    (function f(t) { var p = Math.min(1, (t - t0) / 1100), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(tot * e); if (p < 1) requestAnimationFrame(f); })(t0);
  };
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { if (es[0].isIntersecting) go(); }, { threshold: .6 }).observe(el);
  else el.textContent = tot;
})();
