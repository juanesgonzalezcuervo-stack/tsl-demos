// Funil: checkout direto no Whop, downsell de saída, upsell (oferta-unica/) e bumps (bem-vindo/). Links: window.WHOP em config.js.
// ===== CONFIG =====
var WHOP = window.WHOP;
var CONFIG = {
  moeda: "R$",
  principal: { nome: "O Jogo do Desejo · Edição Completa", resumo: "100 cartas + versão no celular + 4 bônus", preco: 37, capa: "assets/img/01-p1.webp", mock: "assets/img/mock/main" },
  pack: "assets/img/mock/pack",
  bumps: [
    { id: "perguntas", url: WHOP.bumps["perguntas"], nome: "De 0 a 100: 150 Perguntas", capa: "assets/img/ofertas/bump-perguntas.webp", mock: "assets/img/mock/b1", de: 29, preco: 12.90,
      dor: "No jantar, vocês só falam de boleto, filho e o que falta no mercado. E bate a sensação de que seu amor nem sabe mais quem você é hoje.",
      desejo: "Voltar a ser uma descoberta: aquele olhar curioso do primeiro encontro.",
      itens: ["150 perguntas, do leve ao picante, em 5 blocos", "Para o jantar, o carro ou a cama — ou por mensagem, quando um está longe", "As respostas que vocês nunca deram em anos juntos"] },
    { id: "30noites", url: WHOP.bumps["30noites"], nome: "30 Noites sem Repetir", capa: "assets/img/ofertas/bump-30noites.webp", mock: "assets/img/mock/b2", de: 39, preco: 14.90,
      dor: "Sexta, 21h. — O que a gente faz? — Sei lá, escolhe você. E a noite acaba na mesma série, de novo, cada um num canto do sofá.",
      desejo: "Ser o casal que tem planos — e que os amigos perguntam como vocês ainda fazem isso.",
      itens: ["30 encontros em casa, prontos, um por noite", "Do cinema a dois ao spa caseiro, quase sem gastar", "Lista do que separar e quanto tempo leva"] },
    { id: "clima", url: WHOP.bumps["clima"], nome: "Kit Clima Perfeito", capa: "assets/img/ofertas/bump-clima.webp", mock: "assets/img/mock/b3", de: 24, preco: 9.90,
      dor: "Você chega sem energia, a casa bagunçada, as crianças ainda acordadas — e a vontade some antes de começar. Depois vem a culpa por mais uma noite perdida.",
      desejo: "Em 15 minutos o quarto vira outro lugar, e você se sente desejável de novo.",
      itens: ["Checklist de 15 min: luz, aroma, celular longe", "3 playlists, uma para cada nível do jogo", "Funciona em apartamento pequeno e com filhos em casa"] }
  ],
  // Escalones do 1.º pagamento: base, +1, +2 e completo (bônus na ordem de bumps[]). Preços aprovados.
  escalones: [
    { t: 0, nome: "Só o jogo", preco: 37 },
    { t: 1, nome: "Jogo + 150 Perguntas", preco: 47 },
    { t: 2, nome: "Jogo + 2 kits", preco: 57, selo: "Melhor valor" },
    { t: 3, nome: "Pack Completo", preco: 67, selo: "Recomendado" }
  ],
  curto: { perguntas: "Chega de jantar falando só de boleto e filho", "30noites": "Acabou o “o que a gente faz hoje?” de sexta à noite", clima: "Em 15 min o quarto vira outro lugar, mesmo com filhos em casa" },
  upsell: { nome: "O Jogo do Desejo · Edição Fantasias", preco: 47, de: 127 },
  downsell: { preco: 27, minutos: 10 },
  // Links de checkout do Whop (bloco WHOP em config.js). O Whop redireciona: principal/downsell -> oferta-unica/, upsell -> bem-vindo/?up=1, bump -> bem-vindo/?bump=<id>.
  checkout: WHOP.principal,
  checkoutDownsell: WHOP.downsell,
  upsellCheckout: WHOP.upsell,
  depois: "../bem-vindo/"
};
window.CONFIG = CONFIG;

(function () {
  var fmt = function (v) { return CONFIG.moeda + " " + (Math.round(v * 100) % 100 ? v.toFixed(2).replace(".", ",") : String(Math.round(v))); };
  var book = function (img, w, d) { return '<div class="book" style="--w:' + w + "px;--d:" + d + 'px"><div class="b3"><span class="back"></span><span class="spine"></span><span class="pages"></span><img class="cover" src="' + img + '" alt="" width="520" height="736"><span class="shine"></span></div></div>'; };
  window.JD_BOOK = book; window.JD_FMT = fmt;
  // compras salvas no navegador (liberam a área de membros): { principal, bumps: [ids], up }
  window.JD_PEDIDO = function () { try { return JSON.parse(localStorage.getItem("jd_compra")) || null; } catch (x) { return null; } };
  window.JD_SALVA = function (o) { try { localStorage.setItem("jd_compra", JSON.stringify(o)); } catch (x) {} };
  window.JD_TIER_URL = function (t) { return "https://whop.com/checkout/" + WHOP.tiers["t" + t] + "/"; };
  // escalão pago (0..3): guardado em localStorage "escalon"; libera os bônus 1..t no pedido
  window.JD_ESCALON = function (t) {
    t = Math.max(0, Math.min(3, parseInt(t, 10) || 0));
    var ant = 0; try { ant = parseInt(localStorage.getItem("escalon"), 10) || 0; localStorage.setItem("escalon", String(Math.max(ant, t))); } catch (x) {}
    var ped = window.JD_PEDIDO() || { bumps: [], up: false }; ped.bumps = ped.bumps || []; ped.principal = true;
    CONFIG.bumps.slice(0, Math.max(ant, t)).forEach(function (b) { if (ped.bumps.indexOf(b.id) < 0) ped.bumps.push(b.id); });
    window.JD_SALVA(ped); return ped;
  };
  if (!document.getElementById("oferta")) return; // só na landing

  var aberto = null, ultimoFoco = null;

  function abre(el) {
    ultimoFoco = document.activeElement; aberto = el; el.hidden = false;
    requestAnimationFrame(function () { el.classList.add("in"); el.querySelector(".sh-box").focus(); });
    document.documentElement.classList.add("jd-lock");
  }
  function fecha(el) {
    el.classList.remove("in"); document.documentElement.classList.remove("jd-lock"); aberto = null;
    setTimeout(function () { el.hidden = true; }, 280);
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }
  document.addEventListener("click", function (e) { if (aberto && e.target.closest("[data-x]")) fecha(aberto); });
  document.addEventListener("keydown", function (e) {
    if (!aberto) return;
    if (e.key === "Escape") fecha(aberto);
    if (e.key === "Tab") { // foco preso no diálogo
      var f = aberto.querySelectorAll("a[href],button,input"), p = f[0], u = f[f.length - 1];
      if (e.shiftKey && document.activeElement === p) { e.preventDefault(); u.focus(); }
      else if (!e.shiftKey && document.activeElement === u) { e.preventDefault(); p.focus(); }
    }
  });


  // ---------- Seletor de escalões (1.º pagamento) ----------
  var BS = CONFIG.bumps, ES = CONFIG.escalones;
  function solto(t) { var v = CONFIG.principal.preco; for (var i = 0; i < t; i++) v += BS[i].preco; return Math.round(v * 100) / 100; }
  function mini(t) {
    // mockups: o Completo mostra o pack; os demais, o jogo + miniaturas dos kits
    if (t === 3) return '<div class="tz-st tz-mk"><img class="tz-big" src="' + CONFIG.pack + '-sm.webp" alt="Pack completo" width="240" height="298"></div>';
    var h = '<div class="tz-st tz-mk"><img class="tz-big" src="' + CONFIG.principal.mock + '-sm.webp" alt="" width="240" height="298">';
    for (var i = 0; i < t; i++) h += '<img class="tz-th" style="--i:' + i + '" src="' + BS[i].mock + '-sm.webp" alt="" width="240" height="298">';
    return h + "</div>";
  }
  var ck = document.createElement("div");
  ck.className = "sheet tz"; ck.id = "ck"; ck.hidden = true;
  ck.innerHTML = '<div class="sh-bg" data-x></div><div class="sh-box" role="dialog" aria-modal="true" aria-labelledby="ck-t" tabindex="-1">' +
    '<button class="sh-x" data-x aria-label="Fechar">×</button>' +
    '<p class="eyebrow">Último passo</p><h3 id="ck-t">Como vocês querem <em>começar</em>?</h3>' +
    '<div class="tz-l" role="radiogroup" aria-label="Escolha seu pacote">' + ES.slice().reverse().map(function (e) {
      var de = solto(e.t), it = ['<li>100 cartas + versão no celular + 4 presentes</li>'];
      for (var i = 0; i < e.t; i++) it.push('<li class="tz-b"><b>+ ' + BS[i].nome + '</b> ' + CONFIG.curto[BS[i].id] + '</li>');
      return '<label class="tz-o' + (e.t === 3 ? " on" : "") + '"><input type="radio" name="tz" value="' + e.t + '"' + (e.t === 3 ? " checked" : "") + '>' +
        (e.selo ? '<span class="tz-sel' + (e.t === 3 ? " top" : "") + '">' + e.selo + '</span>' : "") +
        '<span class="tz-r" aria-hidden="true"></span>' + mini(e.t) +
        '<span class="tz-tx"><b class="tz-n">' + e.nome + '</b><ul>' + it.join("") + '</ul></span>' +
        '<span class="tz-p">' + (de > e.preco ? '<s>' + fmt(de) + '</s>' : "") + '<strong>' + fmt(e.preco) + '</strong>' + (de > e.preco ? '<i>economize ' + fmt(Math.round((de - e.preco) * 100) / 100) + '</i>' : "") + '</span></label>';
    }).join("") + '</div>' +
    '<div class="tz-pay"><a class="btn block" id="ck-go" href="#">Pagar <span id="ck-pr"></span> <svg class="ico"><use href="#i-arrow"/></svg></a></div>' +
    '<p class="tz-nt">Pagamento único · acesso imediato no seu e-mail · compra discreta na fatura</p>' +
    '<div class="ck-seal"><span class="seal7"><b>7</b><small>dias</small></span><span>Garantia incondicional de 7 dias. Não gostou? Devolvemos 100%.</span></div></div>';
  document.body.appendChild(ck);
  var go = ck.querySelector("#ck-go"), pr = ck.querySelector("#ck-pr");
  function marca() {
    var t = +ck.querySelector("input[name=tz]:checked").value;
    ck.querySelectorAll(".tz-o").forEach(function (o) { o.classList.toggle("on", o.querySelector("input").checked); });
    pr.textContent = fmt(ES[t].preco); go.href = window.JD_TIER_URL(t); go.dataset.t = t;
    pr.classList.remove("pulse"); void pr.offsetWidth; pr.classList.add("pulse");
  }
  ck.addEventListener("change", marca); marca();
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-checkout]"); if (!a || aberto) return;
    e.preventDefault(); abre(ck);
  });
  window.JD_SELETOR = function () { abre(ck); }; // para QA

  // ---------- Downsell de saída ----------
  var ds = document.createElement("div");
  ds.className = "sheet ds"; ds.id = "ds"; ds.hidden = true;
  ds.innerHTML = '<div class="sh-bg" data-x></div><div class="sh-box" role="dialog" aria-modal="true" aria-labelledby="ds-t" tabindex="-1">' +
    '<button class="sh-x" data-x aria-label="Fechar">×</button>' +
    '<div class="ds-top">' + book(CONFIG.principal.capa, 112, 16) + '<span class="ds-tag">−' + Math.round((1 - CONFIG.downsell.preco / CONFIG.principal.preco) * 100) + '%</span></div>' +
    '<p class="eyebrow">Antes de você ir…</p><h3 id="ds-t">Amanhã às 23h, vai ser <em>a mesma cena</em>?</h3>' +
    '<p class="ds-p">Cada um no seu celular, de costas, e aquela pergunta que você não diz em voz alta. Ou pode ser a primeira noite diferente em anos. O jogo completo com os 4 bônus, só nesta visita:</p>' +
    '<div class="ds-pr"><s>' + fmt(CONFIG.principal.preco) + '</s><b>' + fmt(CONFIG.downsell.preco) + '</b></div>' +
    '<p class="ds-ct">Preço reservado por <b id="ds-tm">10:00</b></p>' +
    '<button class="btn block" id="ds-ok">Quero que hoje seja diferente <svg class="ico"><use href="#i-arrow"/></svg></button>' +
    '<button class="ds-no" data-x>Agora não. Fica para outro dia.</button></div>';
  document.body.appendChild(ds);

  var KEY = "jd_downsell_visto", t0 = Date.now(), viuPreco = false, tm = null;
  function podeMostrar() { try { if (localStorage.getItem(KEY)) return false; } catch (x) {} return !aberto && Date.now() - t0 >= 20000; }
  function mostraDownsell() {
    if (!podeMostrar()) return;
    try { localStorage.setItem(KEY, "1"); } catch (x) {}
    var fim = Date.now() + CONFIG.downsell.minutos * 60000, el = ds.querySelector("#ds-tm");
    clearInterval(tm); tm = setInterval(function () { var s = Math.max(0, Math.round((fim - Date.now()) / 1000)); el.textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); if (!s) clearInterval(tm); }, 1000);
    abre(ds);
  }
  window.JD_DOWNSELL = function () { t0 = 0; try { localStorage.removeItem(KEY); } catch (x) {} mostraDownsell(); }; // para QA
  ds.querySelector("#ds-ok").addEventListener("click", function () { location.href = CONFIG.checkoutDownsell; });
  ExitIntent(mostraDownsell, "#oferta", "#ds", "#ck");
})();
