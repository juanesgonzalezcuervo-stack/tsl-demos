// Compra directa al checkout de Whop + downsell de salida. Precios: PROPUESTA, los aprueba Juan.
var CONFIG = {
  moneda: "MXN",
  principal: { nombre: "El Cuaderno Visual del Soldador + 6 regalos", precio: 249, valor: 1424, portada: "cuaderno" },
  downsell: { precio: 179, minutos: 10, esperaSeg: 20 }
};
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var mx = function (n) { return "$" + n.toLocaleString("es-MX"); };
  var book = function (p, cls) { return '<div class="book ' + (cls || "") + '"><div class="b3"><img class="cv" src="assets/portadas/' + p + '.webp" alt="" width="600" height="840"><i class="spine"></i><i class="edge"></i><i class="glare"></i></div><span class="floor"></span></div>'; };
  var precioBase = CONFIG.principal.precio, abierto = null, ultimoFoco = null;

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
  [ds].forEach(function (ov) {
    ov.addEventListener("click", function (e) { if (e.target === ov || e.target.closest(".x") || e.target.closest("[data-no]")) cerrar(); });
  });
  document.addEventListener("keydown", function (e) {
    if (!abierto) return;
    if (e.key === "Escape") cerrar();
    if (e.key === "Tab") { var f = $$("button,a[href],input", abierto).filter(function (x) { return x.offsetParent; }), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });

  // reloj del downsell
  var fin = 0, reloj = $("[data-reloj]", ds);
  setInterval(function () { if (!fin) return; var s = Math.max(0, Math.round((fin - Date.now()) / 1000)); reloj.textContent = Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); }, 500);
  $("[data-tomar]", ds).addEventListener("click", function () { location.href = window.WHOP.downsell; });

  // disparadores de salida (1 vez por visita)
  var t0 = Date.now(), visto = false;
  try { visto = !!localStorage.getItem("csmx_ds"); } catch (e) {}
  var lanzar = function () {
    if (visto || abierto || (document.getElementById("escalones") && !document.getElementById("escalones").hidden) || Date.now() - t0 < CONFIG.downsell.esperaSeg * 1000) return;
    visto = true; try { localStorage.setItem("csmx_ds", "1"); } catch (e) {}
    fin = Date.now() + CONFIG.downsell.minutos * 60000; abrir(ds);
  };
  window.CSMX_DOWNSELL = function () { t0 = 0; visto = false; lanzar(); };
  ExitIntent(lanzar, "#oferta", "#downsell", "#escalones");
})();
