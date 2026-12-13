// Funil: checkout com 3 order bumps, downsell de saída e upsell (oferta-unica/).
// ===== CONFIG — PREÇOS PROPOSTOS (só valem com o OK do Juan) =====
var CONFIG = {
  moeda: "R$",
  principal: { nome: "O Jogo do Desejo · Edição Completa", resumo: "100 cartas + versão no celular + 4 bônus", preco: 37, capa: "assets/img/01-p1.webp" },
  bumps: [
    { id: "perguntas", nome: "De 0 a 100: 150 Perguntas", capa: "assets/img/ofertas/bump-perguntas.webp", de: 29, preco: 12.90,
      dor: "No jantar, vocês só falam de boleto, filho e o que falta no mercado. E bate a sensação de que seu amor nem sabe mais quem você é hoje.",
      desejo: "Voltar a ser uma descoberta: aquele olhar curioso do primeiro encontro.",
      itens: ["150 perguntas, do leve ao picante, em 5 blocos", "Para o jantar, o carro ou a cama — ou por mensagem, quando um está longe", "As respostas que vocês nunca deram em anos juntos"] },
    { id: "30noites", nome: "30 Noites sem Repetir", capa: "assets/img/ofertas/bump-30noites.webp", de: 39, preco: 14.90,
      dor: "Sexta, 21h. — O que a gente faz? — Sei lá, escolhe você. E a noite acaba na mesma série, de novo, cada um num canto do sofá.",
      desejo: "Ser o casal que tem planos — e que os amigos perguntam como vocês ainda fazem isso.",
      itens: ["30 encontros em casa, prontos, um por noite", "Do cinema a dois ao spa caseiro, quase sem gastar", "Lista do que separar e quanto tempo leva"] },
    { id: "clima", nome: "Kit Clima Perfeito", capa: "assets/img/ofertas/bump-clima.webp", de: 24, preco: 9.90,
      dor: "Você chega sem energia, a casa bagunçada, as crianças ainda acordadas — e a vontade some antes de começar. Depois vem a culpa por mais uma noite perdida.",
      desejo: "Em 15 minutos o quarto vira outro lugar, e você se sente desejável de novo.",
      itens: ["Checklist de 15 min: luz, aroma, celular longe", "3 playlists, uma para cada nível do jogo", "Funciona em apartamento pequeno e com filhos em casa"] }
  ],
  upsell: { nome: "O Jogo do Desejo · Edição Fantasias", preco: 47, de: 127 },
  downsell: { preco: 27, minutos: 10 },
  // Na demonstração o botão de pagar leva ao upsell. Em produção: links de checkout do Whop.
  checkout: "oferta-unica/",
  checkoutDownsell: "oferta-unica/",
  upsellCheckout: "../bem-vindo/?up=1",
  depois: "../bem-vindo/"
};
window.CONFIG = CONFIG;

(function () {
  var fmt = function (v) { return CONFIG.moeda + " " + (Math.round(v * 100) % 100 ? v.toFixed(2).replace(".", ",") : String(Math.round(v))); };
  var book = function (img, w, d) { return '<div class="book" style="--w:' + w + "px;--d:" + d + 'px"><div class="b3"><span class="back"></span><span class="spine"></span><span class="pages"></span><img class="cover" src="' + img + '" alt="" width="520" height="736"><span class="shine"></span></div></div>'; };
  window.JD_BOOK = book; window.JD_FMT = fmt;
  // pedido salvo no navegador (na demonstração substitui o webhook do checkout)
  window.JD_PEDIDO = function () { try { return JSON.parse(localStorage.getItem("jd_compra")) || null; } catch (x) { return null; } };
  window.JD_SALVA = function (o) { try { localStorage.setItem("jd_compra", JSON.stringify(o)); } catch (x) {} };
  // passo breve "Processando pagamento seguro…" (1,5 s)
  window.JD_PROCESSA = function (fim, txt) {
    var o = document.createElement("div"); o.className = "proc"; o.setAttribute("role", "status");
    o.innerHTML = '<div class="proc-in"><span class="spin"></span><b>' + (txt || "Processando pagamento seguro…") + '</b><small>Conexão criptografada · não feche esta página</small></div>';
    document.body.appendChild(o); requestAnimationFrame(function () { o.classList.add("in"); });
    setTimeout(fim, 1500);
  };
  if (!document.getElementById("oferta")) return; // só na landing

  var preco = CONFIG.principal.preco, comDesconto = false, aberto = null, ultimoFoco = null;
  var sel = {};

  // ---------- Checkout ----------
  var ck = document.createElement("div");
  ck.className = "sheet"; ck.id = "ck"; ck.hidden = true;
  ck.innerHTML = '<div class="sh-bg" data-x></div><div class="sh-box" role="dialog" aria-modal="true" aria-labelledby="ck-t" tabindex="-1">' +
    '<button class="sh-x" data-x aria-label="Fechar">×</button>' +
    '<p class="eyebrow">Seu pedido</p><h3 id="ck-t">Falta pouco para a noite de vocês</h3>' +
    '<div class="ck-main">' + book(CONFIG.principal.capa, 64, 10) + '<div><b>' + CONFIG.principal.nome + '</b><small>' + CONFIG.principal.resumo + '</small><span class="ck-dl" id="ck-dl" hidden>Desconto aplicado</span></div><strong id="ck-pp"></strong></div>' +
    '<p class="ck-lb">Para a faísca não apagar depois da primeira noite: <span>só agora, com preço especial</span></p>' +
    CONFIG.bumps.map(function (b) {
      return '<label class="bump"><input type="checkbox" data-bump="' + b.id + '"><span class="bx" aria-hidden="true"></span>' +
        '<span class="bm">' + book(b.capa, 58, 8) + '</span><span class="bt"><b>Sim, quero o ' + b.nome + '</b><em>' + b.dor + '</em><i class="bd">' + b.desejo + '</i><ul>' +
        b.itens.map(function (i) { return "<li>" + i + "</li>"; }).join("") + '</ul><span class="bp"><s>' + fmt(b.de) + '</s> <strong>+' + fmt(b.preco) + "</strong></span></span></label>";
    }).join("") +
    '<div class="ck-tot"><span>Total</span><b id="ck-total"></b></div>' +
    '<a class="btn block" id="ck-pay" href="#">Finalizar pedido com segurança <svg class="ico"><use href="#i-lock"/></svg></a>' +
    '<div class="ck-seal"><span class="seal7"><b>7</b><small>dias</small></span><span>Garantia incondicional · acesso imediato no e-mail · fatura discreta</span></div>' +
    '<div class="paym"><span><svg class="ico"><use href="#i-card"/></svg>Cartão de crédito</span><span><svg class="ico"><use href="#i-card"/></svg>Débito</span><span><svg class="ico"><use href="#i-lock"/></svg>Checkout seguro</span></div></div>';
  document.body.appendChild(ck);

  var totEl = ck.querySelector("#ck-total"), atual = 0;
  function total() { var t = preco; CONFIG.bumps.forEach(function (b) { if (sel[b.id]) t += b.preco; }); return Math.round(t * 100) / 100; }
  function pinta(anima) {
    ck.querySelector("#ck-pp").textContent = fmt(preco);
    ck.querySelector("#ck-dl").hidden = !comDesconto;
    var alvo = total(), de = atual, t0 = performance.now();
    if (!anima) { atual = alvo; totEl.textContent = fmt(alvo); return; }
    totEl.classList.remove("pulse"); void totEl.offsetWidth; totEl.classList.add("pulse");
    (function f(t) { var p = Math.min(1, (t - t0) / 450), v = de + (alvo - de) * (1 - Math.pow(1 - p, 3)); totEl.textContent = fmt(Math.round(v * 100) / 100); if (p < 1) requestAnimationFrame(f); else atual = alvo; })(t0);
  }
  [].forEach.call(ck.querySelectorAll("[data-bump]"), function (c) {
    c.addEventListener("change", function () { sel[c.dataset.bump] = c.checked; c.closest(".bump").classList.toggle("on", c.checked); pinta(true); });
  });
  ck.querySelector("#ck-pay").addEventListener("click", function (e) {
    e.preventDefault();
    var q = CONFIG.bumps.filter(function (b) { return sel[b.id]; }).map(function (b) { return b.id; }).join(",");
    JD_SALVA({ bumps: q ? q.split(",") : [], up: false, total: total(), desconto: comDesconto });
    JD_PROCESSA(function () { location.href = comDesconto ? CONFIG.checkoutDownsell : CONFIG.checkout; });
  });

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
  function abreCheckout() { pinta(false); abre(ck); }
  [].forEach.call(document.querySelectorAll("[data-checkout]"), function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); abreCheckout(); });
  });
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
  ds.querySelector("#ds-ok").addEventListener("click", function () {
    preco = CONFIG.downsell.preco; comDesconto = true; fecha(ds); setTimeout(abreCheckout, 300);
  });
  document.addEventListener("mouseout", function (e) { if (!e.relatedTarget && e.clientY <= 0) mostraDownsell(); });
  var oculto = 0;
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) oculto = Date.now(); else if (oculto && Date.now() - oculto > 8000) mostraDownsell();
  });
  var of = document.getElementById("oferta"), amostras = [];
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { if (es[0].isIntersecting) viuPreco = true; }).observe(of);
  window.addEventListener("scroll", function () {
    if (!viuPreco) return;
    var agora = Date.now(), y = scrollY; amostras.push([agora, y]);
    amostras = amostras.filter(function (a) { return agora - a[0] < 1000; });
    var max = Math.max.apply(null, amostras.map(function (a) { return a[1]; }));
    if (max - y > 1100) { amostras = []; mostraDownsell(); }
  }, { passive: true });
})();
