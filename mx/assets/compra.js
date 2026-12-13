// Estado de la compra (simulado en esta versión navegable; en producción lo da Whop).
window.CSMX_COMPRA = {
  leer: function () { try { return JSON.parse(localStorage.getItem("csmx_compra") || "null"); } catch (e) { return null; } },
  guardar: function (c) { try { localStorage.setItem("csmx_compra", JSON.stringify(c)); } catch (e) {} },
  procesar: function (texto, despues) {
    var o = document.createElement("div");
    o.className = "proc"; o.setAttribute("role", "status");
    o.innerHTML = '<div class="pbox"><span class="spin" aria-hidden="true"></span><b>' + (texto || "Procesando pago seguro…") + '</b><small>No cierres esta ventana</small></div>';
    document.body.appendChild(o); requestAnimationFrame(function () { o.classList.add("in"); });
    setTimeout(despues, 1500);
  }
};
