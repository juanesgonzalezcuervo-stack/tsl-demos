// Selector de 4 escalones en el PRIMER pago: base / +1 bono / +2 bonos / completo.
// Precios en CSMX.ESCALONES y planes en WHOP.tiers (config.js). Bonos = CSMX_BUMPS (bumps.js), en orden b1, b2, b3.
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var mx = function (n) { return "$" + n.toLocaleString("es-MX"); };
  var PR = window.CSMX.ESCALONES, B = window.CSMX_BUMPS.bumps, VALOR_BASE = 1424;
  var DOLOR = [
    "Nunca más te quedas en blanco cuando te piden «hágame algo bonito»",
    "Das el precio frente al cliente y no vuelves a trabajar gratis",
    "Haces el zaguán con volutas que se presume y se cobra el doble"
  ];
  var OPC = [0, 1, 2, 3].map(function (t) {
    var bs = B.slice(0, t), valor = VALOR_BASE + bs.reduce(function (a, b) { return a + b.valor; }, 0);
    return { t: t, precio: PR[t], valor: valor, bs: bs,
      nombre: ["Solo el cuaderno", "Cuaderno + 1 bono", "Cuaderno + 2 bonos", "Completo: cuaderno + 3 bonos"][t],
      tag: t === 3 ? "Recomendada" : (t === 2 ? "Mejor valor" : "") };
  });
  var url = function (t) { return "https://whop.com/checkout/" + window.WHOP.tiers["t" + t] + "/"; };

  var card = function (o) {
    var pts = ['<li class="es-base">El cuaderno (60 temas) + los 6 regalos</li>'].concat(o.bs.map(function (b, i) {
      return '<li><b>' + b.titulo + ':</b> ' + DOLOR[i] + '</li>'; })).join("");
    var mock = o.t === 3 ? '<img class="es-im" src="assets/mockups/pack-s.webp" alt="" width="320" height="397" loading="lazy">'
      : '<img class="es-im" src="assets/mockups/main-s.webp" alt="" width="320" height="397" loading="lazy">' +
        o.bs.map(function (b, i) { return '<img class="es-sm" style="--i:' + i + '" src="assets/mockups/' + b.mock + '-s.webp" alt="" width="320" height="397" loading="lazy">'; }).join("");
    return '<label class="es-op' + (o.tag ? " es-hot" : "") + '" data-t="' + o.t + '">' +
      '<input type="radio" name="escalon" value="' + o.t + '"' + (o.t === 3 ? " checked" : "") + '>' +
      (o.tag ? '<span class="es-tag">' + o.tag + '</span>' : "") +
      '<span class="es-rd" aria-hidden="true"></span>' +
      '<div class="es-mk n' + (o.bs.length + 1) + '" aria-hidden="true">' + mock + '</div>' +
      '<div class="es-tx"><b class="es-nm">' + o.nombre + '</b><ul>' + pts + '</ul></div>' +
      '<div class="es-pr"><s>' + mx(o.valor) + '</s><b>' + mx(o.precio) + '</b><small>MXN</small></div></label>';
  };

  var ov = document.createElement("div");
  ov.className = "ov"; ov.id = "escalones"; ov.hidden = true;
  ov.innerHTML = '<div class="sheet es-sh" role="dialog" aria-modal="true" aria-labelledby="es-t"><button class="x" aria-label="Cerrar">×</button>' +
    '<div class="steps"><span class="on">1 · Elige tu paquete</span><span>2 · Pago seguro</span><span>3 · Acceso inmediato</span></div>' +
    '<h3 id="es-t">¿Con cuánto quieres arrancar, maestro?</h3>' +
    '<p class="mut es-sub">Pago único. Lo que elijas se abre en tu área de alumno en cuanto pagas.</p>' +
    '<div class="es-list" role="radiogroup">' + OPC.map(card).join("") + '</div>' +
    '<a class="btn full shine es-go" href="' + url(3) + '">Pagar <span data-es-total>' + mx(PR[3]) + '</span> MXN <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 12h14M13 5l7 7-7 7"/></svg></a>' +
    '<div class="trust"><span>Pago seguro con Whop</span><span>Acceso inmediato</span><span>Sin mensualidades</span></div></div>';
  document.body.appendChild(ov);

  var go = $(".es-go", ov), tot = $("[data-es-total]", ov);
  var elegir = function (t) {
    $$(".es-op", ov).forEach(function (l) { l.classList.toggle("on", +l.dataset.t === t); });
    go.href = url(t); tot.textContent = mx(PR[t]); go.dataset.t = t;
  };
  $$("input[name=escalon]", ov).forEach(function (r) { r.addEventListener("change", function () { elegir(+r.value); }); });
  elegir(3);
  go.addEventListener("click", function () { try { localStorage.setItem("escalon_elegido", go.dataset.t); } catch (e) {} });

  var ultimo = null;
  var abrir = function () {
    if (!ov.hidden) return; ultimo = document.activeElement;
    ov.hidden = false; document.documentElement.classList.add("lock");
    requestAnimationFrame(function () { ov.classList.add("in"); $("input:checked", ov).focus({ preventScroll: true }); $(".es-sh", ov).scrollTop = 0; });
  };
  var cerrar = function () {
    if (ov.hidden) return; ov.classList.remove("in"); document.documentElement.classList.remove("lock");
    setTimeout(function () { ov.hidden = true; }, 250); if (ultimo) ultimo.focus();
  };
  ov.addEventListener("click", function (e) { if (e.target === ov || e.target.closest(".x")) cerrar(); });
  document.addEventListener("keydown", function (e) {
    if (ov.hidden) return;
    if (e.key === "Escape") cerrar();
    if (e.key === "Tab") { var f = $$("button,a[href],input:checked", ov), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });
  // Todos los CTA de compra abren el selector
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-checkout],[data-escalon]"); if (!a) return;
    e.preventDefault(); abrir();
  });
  window.CSMX_ESCALONES = { abrir: abrir, elegir: elegir };
})();
