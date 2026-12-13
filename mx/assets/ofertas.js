// Checkout con order bumps + downsell de salida. Precios: PROPUESTA, los aprueba Juan.
var CONFIG = {
  moneda: "MXN",
  principal: { nombre: "El Cuaderno Visual del Soldador + 6 regalos", precio: 249, valor: 1424, portada: "cuaderno" },
  bumps: [
    { id: "b1", portada: "bump-1", titulo: "40 diseños listos para vender", precio: 79, valor: 249,
      escena: "La señora te dice: hágame algo bonito. Y tú te quedas en blanco, con el celular en la mano, buscando fotos ajenas.",
      puntos: ["Le enseñas 3 opciones y ella elige: la chamba se cierra ahí", "Protecciones, puertas, zaguanes y barandales con medidas y material", "Te ven como el maestro que ya sabe lo que hace"] },
    { id: "b2", portada: "bump-2", titulo: "Calculadora de material y cotización", precio: 59, valor: 199,
      escena: "Terminas la chamba, haces cuentas en la noche y descubres que trabajaste una semana gratis. Otra vez.",
      puntos: ["Metes medidas y te da tramos, kilos, costo y tu ganancia", "Das el precio frente al cliente, sin titubear", "Nunca más pones dinero de tu bolsa para terminar un trabajo"] },
    { id: "b3", portada: "bump-3", titulo: "Herrería decorativa paso a paso", precio: 69, valor: 229,
      escena: "Ves el zaguán con volutas del vecino y piensas: eso no es para mí. Y sigues cobrando barato por trabajo recto.",
      puntos: ["Volutas, lanzas y canastas con plantillas a tamaño real", "El trabajo que la gente presume y se cobra el doble", "Que pregunten en la colonia: ¿quién te hizo ese zaguán?"] }
  ],
  checkout: "oferta-unica/",          // en producción: URL del checkout de Whop
  downsell: { precio: 179, minutos: 10, esperaSeg: 20 }
};
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var mx = function (n) { return "$" + n.toLocaleString("es-MX"); };
  var book = function (p, cls) { return '<div class="book ' + (cls || "") + '"><div class="b3"><img class="cv" src="assets/portadas/' + p + '.webp" alt="" width="600" height="840"><i class="spine"></i><i class="edge"></i><i class="glare"></i></div><span class="floor"></span></div>'; };
  var precioBase = CONFIG.principal.precio, conDescuento = false, abierto = null, ultimoFoco = null;

  // ---------- checkout ----------
  var ck = document.createElement("div");
  ck.className = "ov"; ck.id = "checkout"; ck.hidden = true;
  ck.innerHTML = '<div class="sheet ck" role="dialog" aria-modal="true" aria-labelledby="ck-t"><button class="x" aria-label="Cerrar">×</button>' +
    '<div class="steps"><span class="on">1 · Tu pedido</span><span>2 · Pago</span><span>3 · Acceso</span></div>' +
    '<h3 id="ck-t">Tu pedido</h3>' +
    '<div class="main-line">' + book(CONFIG.principal.portada, "mini") + '<div><b>' + CONFIG.principal.nombre + '</b><small>Cuaderno de 60 temas, 5 bonos, láminas y área de alumno</small></div><div class="pr"><s>' + mx(CONFIG.principal.valor) + '</s><b data-base>' + mx(precioBase) + '</b></div></div>' +
    '<p class="bh">Agrégale a tu pedido <span>solo aquí, antes de pagar</span></p>' +
    CONFIG.bumps.map(function (b) {
      return '<label class="bump"><input type="checkbox" value="' + b.id + '"><span class="chk" aria-hidden="true"></span>' + book(b.portada, "mini") +
        '<span class="bt"><b>Sí, agrégale ' + b.titulo + '</b><q>' + b.escena + '</q><ul>' + b.puntos.map(function (p) { return "<li>" + p + "</li>"; }).join("") + '</ul>' +
        '<span class="bp"><s>' + mx(b.valor) + '</s><em>+' + mx(b.precio) + '</em></span></span></label>';
    }).join("") +
    '<div class="tot"><span>Total hoy</span><b data-total>' + mx(precioBase) + ' ' + CONFIG.moneda + '</b></div>' +
    '<a class="btn full shine" data-pagar href="' + CONFIG.checkout + '">Pagar y entrar al taller <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 12h14M13 5l7 7-7 7"/></svg></a>' +
    '<div class="pay"><span>🔒 Pago seguro</span><span>Tarjeta de crédito</span><span>Tarjeta de débito</span><span>Apple Pay</span><span>Google Pay</span></div>' +
    '<p class="gl"><span class="sl">' + (window.CSMX && CSMX.GARANTIA_DIAS || 30) + '</span>Garantía de ' + (window.CSMX && CSMX.GARANTIA_DIAS || 30) + ' días: si no te sirve, te devolvemos tu pago.</p></div>';
  document.body.appendChild(ck);

  var totalEl = $("[data-total]", ck), mostrado = precioBase;
  var calcular = function () {
    var t = precioBase + $$("input:checked", ck).reduce(function (s, i) { return s + CONFIG.bumps.filter(function (b) { return b.id === i.value; })[0].precio; }, 0);
    var desde = mostrado, t0 = performance.now(); mostrado = t;
    totalEl.classList.remove("pop"); void totalEl.offsetWidth; totalEl.classList.add("pop");
    (function f(n) { var k = Math.min(1, (n - t0) / 450); totalEl.textContent = mx(Math.round(desde + (t - desde) * (1 - Math.pow(1 - k, 3)))) + " " + CONFIG.moneda; if (k < 1) requestAnimationFrame(f); })(t0);
    return t;
  };
  $$("input", ck).forEach(function (i) { i.addEventListener("change", function () { i.closest(".bump").classList.toggle("on", i.checked); calcular(); }); });
  $("[data-pagar]", ck).addEventListener("click", function (ev) {
    var pedido = { bumps: $$("input:checked", ck).map(function (i) { return i.value; }), total: mostrado, descuento: conDescuento, pro: false };
    if (!window.CSMX_COMPRA) return;
    ev.preventDefault(); var url = this.href;
    CSMX_COMPRA.guardar(pedido);
    CSMX_COMPRA.procesar("Procesando pago seguro…", function () { location.href = url; });
  });

  // ---------- downsell ----------
  var ds = document.createElement("div");
  ds.className = "ov"; ds.id = "downsell"; ds.hidden = true;
  ds.innerHTML = '<div class="sheet dsl" role="dialog" aria-modal="true" aria-labelledby="ds-t"><button class="x" aria-label="Cerrar">×</button>' +
    '<span class="kick">Espera, maestro</span><h3 id="ds-t">Antes de que te vayas…</h3>' +
    '<p class="mut">Si cierras ahora, el lunes vuelves al mismo taller: a cargar, a esmerilar y a ver cómo otro cobra lo que armaste tú. Y el sábado, a decir en casa que sí alcanzó.</p>' +
    '<p class="ds-alt">Sabemos que la quincena aprieta. Por eso, solo ahora, te lo dejamos completo, con los 6 regalos, por menos de lo que te pagan por un día de ayudante.</p>' +
    '<div class="ds-stage">' + book(CONFIG.principal.portada, "ds-b") + '</div>' +
    '<div class="ds-pr"><s>' + mx(precioBase) + '</s><b>' + mx(CONFIG.downsell.precio) + ' <small>' + CONFIG.moneda + '</small></b><span class="off">−' + Math.round((1 - CONFIG.downsell.precio / precioBase) * 100) + '%</span></div>' +
    '<p class="timer">Este precio se va en <b data-reloj>10:00</b></p>' +
    '<button class="btn full shine" data-tomar>Sí, quiero dejar de ser el ayudante</button><button class="no" data-no>No, gracias, sigo como estoy</button></div>';
  document.body.appendChild(ds);

  // ---------- abrir / cerrar accesibles ----------
  var abrir = function (ov) {
    if (abierto) return; abierto = ov; ultimoFoco = document.activeElement;
    ov.hidden = false; document.documentElement.classList.add("lock");
    requestAnimationFrame(function () { ov.classList.add("in"); $(".x", ov).focus(); });
  };
  var cerrar = function () {
    if (!abierto) return; var ov = abierto; ov.classList.remove("in"); abierto = null; document.documentElement.classList.remove("lock");
    setTimeout(function () { ov.hidden = true; }, 250); if (ultimoFoco) ultimoFoco.focus();
  };
  [ck, ds].forEach(function (ov) {
    ov.addEventListener("click", function (e) { if (e.target === ov || e.target.closest(".x") || e.target.closest("[data-no]")) cerrar(); });
  });
  document.addEventListener("keydown", function (e) {
    if (!abierto) return;
    if (e.key === "Escape") cerrar();
    if (e.key === "Tab") { var f = $$("button,a[href],input", abierto).filter(function (x) { return x.offsetParent; }), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });
  document.addEventListener("click", function (e) { var a = e.target.closest("[data-checkout]"); if (!a) return; e.preventDefault(); abrir(ck); });

  // reloj del downsell
  var fin = 0, reloj = $("[data-reloj]", ds);
  setInterval(function () { if (!fin) return; var s = Math.max(0, Math.round((fin - Date.now()) / 1000)); reloj.textContent = Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); }, 500);
  $("[data-tomar]", ds).addEventListener("click", function () {
    conDescuento = true; precioBase = CONFIG.downsell.precio;
    $("[data-base]", ck).innerHTML = '<s class="was">' + mx(CONFIG.principal.precio) + '</s> ' + mx(precioBase);
    cerrar(); setTimeout(function () { calcular(); abrir(ck); }, 280);
  });

  // disparadores de salida (1 vez por visita)
  var t0 = Date.now(), visto = false;
  try { visto = !!localStorage.getItem("csmx_ds"); } catch (e) {}
  var lanzar = function () {
    if (visto || abierto || Date.now() - t0 < CONFIG.downsell.esperaSeg * 1000) return;
    visto = true; try { localStorage.setItem("csmx_ds", "1"); } catch (e) {}
    fin = Date.now() + CONFIG.downsell.minutos * 60000; abrir(ds);
  };
  window.CSMX_DOWNSELL = function () { t0 = 0; visto = false; lanzar(); };
  document.addEventListener("mouseout", function (e) { if (!e.relatedTarget && e.clientY <= 0) lanzar(); });
  var oculto = 0;
  document.addEventListener("visibilitychange", function () { if (document.hidden) oculto = Date.now(); else if (oculto && Date.now() - oculto > 8000) lanzar(); });
  var vioPrecio = false, ultY = scrollY, ultT = Date.now(), oferta = $("#oferta");
  addEventListener("scroll", function () {
    if (oferta && oferta.getBoundingClientRect().top < innerHeight) vioPrecio = true;
    var y = scrollY, n = Date.now();
    if (n - ultT > 600) { ultY = y; ultT = n; return; }
    if (vioPrecio && matchMedia("(pointer:coarse)").matches && ultY - y > 1100) lanzar();
  }, { passive: true });
})();
