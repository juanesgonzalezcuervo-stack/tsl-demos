/* Downsell de salida: aparece solo cuando la persona de verdad se va.
   - Escritorio: el cursor sale por arriba de la ventana (hacia pestañas o cerrar) y no vuelve en 300 ms.
   - Celular: cuando toca "atrás" (botón o gesto); se arma después de su primer toque en la página,
     porque Chrome ignora el "atrás" interceptado si la persona nunca tocó nada.
   - Cualquier equipo: cuando cierra el checkout sin pagar.
   - Siempre: tras 30 s en la página y después de haber visto el precio. El lanzador de cada página
     controla que salga 1 sola vez y nunca con el checkout abierto.
   Ya no se dispara al cambiar de app o pestaña ni al subir rápido con el dedo. */
(function () {
  window.ExitIntent = function (lanzador, ofertaSel, dsSel, ckSel, segs) {
    var t0 = Date.now(), espera = (segs || 30) * 1000, vio = false, armado = false;
    var tactil = matchMedia("(pointer:coarse)").matches;
    function listo() { return vio && Date.now() - t0 >= espera; }
    function visible(sel) {
      var el = document.querySelector(sel); if (!el || el.hidden) return false;
      var cs = getComputedStyle(el); return cs.display !== "none" && cs.visibility !== "hidden" && parseFloat(cs.opacity) > 0.3;
    }
    function abierto() { return visible(dsSel); }
    // se arma solo dentro de un toque: Chrome ignora un "atrás" interceptado sin gesto de la persona
    function armar() {
      if (armado || !tactil || !listo()) return;
      armado = true; try { history.pushState({ ei: 1 }, "", location.href); } catch (e) { armado = false; }
    }
    function mirar() {
      if (!vio) { var of = document.querySelector(ofertaSel); if (of && of.getBoundingClientRect().top < innerHeight * 0.5) vio = true; }
    }
    addEventListener("scroll", mirar, { passive: true }); setInterval(mirar, 2000);
    addEventListener("pointerup", function () { mirar(); armar(); }, { passive: true });
    // cerró el checkout sin pagar (si pagó, la página se va y esto no corre)
    var ckAbierto = false, saliendo = false;
    addEventListener("pagehide", function () { saliendo = true; });
    addEventListener("beforeunload", function () { saliendo = true; });
    setInterval(function () {
      var ahora = visible(ckSel);
      if (ckAbierto && !ahora) setTimeout(function () { if (!saliendo && !visible(ckSel) && !abierto()) lanzador(); }, 500);
      ckAbierto = ahora;
    }, 400);
    addEventListener("popstate", function (e) {
      if (!armado || (e.state && e.state.ei)) return;
      armado = false;
      // si el downsell no se abre (ya lo vio, checkout abierto…), lo dejamos salir
      var el = document.querySelector(dsSel), antes = el ? el.className + "|" + el.hidden + "|" + el.getAttribute("style") : "";
      if (listo()) lanzador();
      var despues = el ? el.className + "|" + el.hidden + "|" + el.getAttribute("style") : "";
      if (antes === despues && !abierto()) history.back();
    });
    window.ExitIntent.estado = function () { return { vio: vio, listo: listo(), armado: armado, tactil: tactil, seg: Math.round((Date.now() - t0) / 1000) }; };
    var ultY = 999, pend = 0;
    document.addEventListener("mousemove", function (e) { ultY = e.clientY; }, { passive: true });
    document.addEventListener("mouseout", function (e) {
      if (tactil || e.relatedTarget || e.clientY > 5 || ultY > 150 || !listo()) return;
      clearTimeout(pend); pend = setTimeout(lanzador, 300);
    });
    document.addEventListener("mouseover", function () { clearTimeout(pend); });
  };
})();
