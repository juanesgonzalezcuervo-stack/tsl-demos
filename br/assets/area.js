// Catálogo da área de membros + bem-vindo. Lê o pedido salvo (JD_PEDIDO) e mostra só o que foi comprado.
(function () {
  var C = window.CONFIG, fmt = window.JD_FMT, book = window.JD_BOOK, R = "../";
  var B = {}; C.bumps.forEach(function (b) { B[b.id] = b; });
  var PRODUTOS = [
    { id: "jogo", tipo: "principal", nome: "O Jogo do Desejo", sub: "100 cartas · 2 baralhos · 4 níveis", capa: "assets/img/01-p1.webp", pdf: "descargas/JD-O-Jogo-do-Desejo.pdf", pags: 29,
      txt: "As 100 cartas para imprimir e recortar, com as regras de ouro. Para jogar sem imprimir, use a versão no celular.", jogar: "jogar-r7k2/" },
    { id: "p1", tipo: "presente", nome: "O Final Perfeito", sub: "Presente 1 · massagem sensorial", capa: "assets/img/02-p1.webp", pdf: "descargas/JD-Presente-1-O-Final-Perfeito.pdf", pags: 11,
      txt: "Guardaram as cartas… e agora? 7 técnicas de massagem e um roteiro de 20 minutos." },
    { id: "p2", tipo: "presente", nome: "Reacender a Chama", sub: "Presente 2 · desafio de 7 dias", capa: "assets/img/03-p1.webp", pdf: "descargas/JD-Presente-2-Reacender-a-Chama.pdf", pags: 8,
      txt: "Comunicação e desejo no casal, com um desafio de 7 dias para a faísca não apagar." },
    { id: "p3", tipo: "presente", nome: "Casal Detetive", sub: "Presente 3 · 2 casos de mistério", capa: "assets/img/04-p1.webp", pdf: "descargas/JD-Presente-3-Casal-Detetive.pdf", pags: 13,
      txt: "Dois casos para resolver juntos, pista por pista, com final surpresa." },
    { id: "p4", tipo: "presente", nome: "O Cofre dos Desejos", sub: "Presente 4 · 20 vales", capa: "assets/img/05-p1.webp", pdf: "descargas/JD-Presente-4-Cofre-dos-Desejos.pdf", pags: 8,
      txt: "20 vales para recortar, presentear e resgatar quando quiserem." },
    { id: "perguntas", tipo: "bump", nome: "De 0 a 100: 150 Perguntas", sub: "Kit especial · 150 perguntas", capa: "assets/img/ofertas/bump-perguntas.webp", pdf: "descargas/JD-Bonus-150-Perguntas.pdf", pags: 21,
      txt: "Para o jantar em que vocês só falam de boleto e filho: 150 perguntas, do leve ao picante." },
    { id: "30noites", tipo: "bump", nome: "30 Noites sem Repetir", sub: "Kit especial · 30 roteiros", capa: "assets/img/ofertas/bump-30noites.webp", pdf: "descargas/JD-Bonus-30-Noites-sem-Repetir.pdf", pags: 27,
      txt: "Acabou o “o que a gente faz hoje?”: um encontro pronto por noite, com tempo e custo." },
    { id: "clima", tipo: "bump", nome: "Kit Clima Perfeito", sub: "Kit especial · 3 playlists", capa: "assets/img/ofertas/bump-clima.webp", pdf: "descargas/JD-Bonus-Kit-Clima-Perfeito.pdf", pags: 17,
      txt: "Em 15 minutos o quarto vira outro lugar: luz, aroma, playlists e petiscos." },
    { id: "fantasias", tipo: "upsell", nome: "Edição Fantasias", sub: "Nível 2 · +100 cartas e 12 roteiros", capa: "assets/img/ofertas/upsell-fantasias.webp", pdf: "descargas/JD-Edicao-Fantasias.pdf", pags: 36,
      txt: "A fantasia que você nunca contou vira carta: +100 cartas, 12 roteiros e o guia para propor sem pegar mal." }
  ];
  function preco(p) { return p.tipo === "bump" ? B[p.id].preco : p.tipo === "upsell" ? C.upsell.preco : 0; }
  function tem(ped, p) { return p.tipo === "principal" || p.tipo === "presente" || (p.tipo === "bump" ? ped.bumps.indexOf(p.id) > -1 : ped.up); }
  try { var esc = localStorage.getItem("escalon"); if (esc !== null) window.JD_ESCALON(esc); } catch (x) {}
  var ped = window.JD_PEDIDO() || { bumps: [], up: false };
  ped.bumps = ped.bumps || [];
  // volta do checkout do Whop: ?up=1 (upsell) ou ?bump=<id> marcam o que foi comprado
  (function () {
    var q = new URLSearchParams(location.search), mudou = false;
    if (q.get("up") === "1" && !ped.up) { ped.up = true; mudou = true; }
    var b = q.get("bump"); if (b && B[b] && ped.bumps.indexOf(b) < 0) { ped.bumps.push(b); mudou = true; }
    if (!ped.principal && (q.get("up") || b) && document.getElementById("resumo")) { ped.principal = true; mudou = true; }
    if (mudou) window.JD_SALVA(ped);
  })();
  function url(p) { return p.tipo === "bump" ? B[p.id].url : C.upsellCheckout; }
  window.JD_AREA = { PRODUTOS: PRODUTOS, ped: ped, tem: tem };

  // ---------- bem-vindo ----------
  var res = document.getElementById("resumo");
  if (res) {
    var meus = PRODUTOS.filter(function (p) { return tem(ped, p); });
    res.innerHTML = meus.map(function (p) {
      return '<li><span class="rb">' + book(R + p.capa, 34, 6) + '</span><span><b>' + p.nome + '</b><small>' + p.sub + '</small></span><em>' + (p.tipo === "presente" ? "presente" : "liberado") + '</em></li>';
    }).join("");
    document.getElementById("res-n").textContent = meus.length;
    // ofertas dos bumps (vendidas após o pagamento)
    // "Complete seu pack": só os bônus que faltam; se já tem os 3, a seção some
    var of = document.getElementById("bumps-of"), falta = C.bumps.filter(function (b) { return ped.bumps.indexOf(b.id) < 0; });
    if (of && !falta.length) of.closest("section").hidden = true;
    if (of) of.innerHTML = falta.map(function (b) {
      var tenho = false;
      return '<article class="bof' + (tenho ? " got" : "") + '"><div class="bm"><img class="bmk" src="' + R + b.mock + '.webp" alt="' + b.nome + '" width="720" height="894" loading="lazy"></div><div class="bt"><b>' + b.nome + '</b><em>' + b.dor + '</em><i class="bd">' + b.desejo + '</i><ul>' +
        b.itens.map(function (i) { return "<li>" + i + "</li>"; }).join("") + '</ul>' +
        (tenho ? '<span class="bok">\u2713 Já é seu</span>' : '<span class="bp"><s>' + fmt(b.de) + '</s> <strong>' + fmt(b.preco) + '</strong></span><a class="btn block" href="' + b.url + '">Adicionar por ' + fmt(b.preco) + '</a>') + '</div></article>';
    }).join("");
  }

  // ---------- área ----------
  var grid = document.getElementById("meus");
  if (!grid) return;
  function card(p, aberto) {
    var b = '<div class="ap-st">' + book(R + p.capa, 118, 16) + (aberto ? "" : '<span class="ap-lock" aria-hidden="true"><svg class="ico"><use href="#i-lock"/></svg></span>') + '</div>';
    var acoes = aberto
      ? '<a class="btn block" href="' + R + p.pdf + '" download data-pdf="' + p.id + '"><svg class="ico"><use href="#i-down"/></svg>Baixar PDF</a>' + (p.jogar ? '<a class="ghost block" href="' + R + p.jogar + '"><svg class="ico"><use href="#i-phone"/></svg>Jogar no celular</a>' : "")
      : '<a class="btn block" href="' + url(p) + '"><svg class="ico"><use href="#i-lock"/></svg>Desbloquear por ' + fmt(preco(p)) + '</a>';
    return '<article class="ap' + (aberto ? "" : " lk") + '" id="p-' + p.id + '">' + b + '<div class="ap-tx"><small>' + p.sub + '</small><h3>' + p.nome + '</h3><p>' + p.txt + '</p><span class="ap-meta">PDF · ' + p.pags + ' páginas</span>' + acoes + '</div></article>';
  }
  function pinta() {
    var abertos = PRODUTOS.filter(function (p) { return tem(ped, p); }), fech = PRODUTOS.filter(function (p) { return !tem(ped, p); });
    grid.innerHTML = abertos.map(function (p) { return card(p, true); }).join("");
    var lk = document.getElementById("bloq");
    lk.innerHTML = fech.map(function (p) { return card(p, false); }).join("");
    document.getElementById("bloq-wrap").hidden = !fech.length;
    document.getElementById("n-meus").textContent = abertos.length;
    progresso();
  }
  // progresso "comece por aqui"
  var KEY = "jd_passos";
  function passos() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (x) { return {}; } }
  function progresso() {
    var ps = passos(), lis = document.querySelectorAll("#passos [data-p]"), n = 0;
    [].forEach.call(lis, function (li) { var on = !!ps[li.dataset.p]; li.classList.toggle("ok", on); li.querySelector("input").checked = on; if (on) n++; });
    var pct = Math.round(n / lis.length * 100);
    document.getElementById("pbar").style.width = pct + "%"; document.getElementById("ppct").textContent = pct + "%";
  }
  document.addEventListener("change", function (e) {
    var li = e.target.closest("#passos [data-p]"); if (!li) return;
    var ps = passos(); ps[li.dataset.p] = e.target.checked; try { localStorage.setItem(KEY, JSON.stringify(ps)); } catch (x) {} progresso();
  });
  document.addEventListener("click", function (e) {
    var d = e.target.closest("[data-pdf]");
    if (d && d.dataset.pdf === "jogo") { var ps = passos(); ps.baixar = true; try { localStorage.setItem(KEY, JSON.stringify(ps)); } catch (x) {} progresso(); }
  });
  pinta();
})();
