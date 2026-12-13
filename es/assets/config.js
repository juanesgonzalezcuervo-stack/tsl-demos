// Configuración del embudo. Cambia aquí el precio y los enlaces de Whop (sin tocar las páginas).
// PRECIO: PROPUESTO, pendiente del OK de Juan. CHECKOUT/MENU: se rellenan al crear los planes en Whop.
window.RF = {
  PRECIO: "17 €",
  PRECIO_MENU: "5 €",
  CHECKOUT_URL: "",            // https://whop.com/checkout/plan_XXXX/
  MENU_URL: "",                // checkout del extra "Menú de 14 días" (producto oculto aparte)
  AREA_URL: "/area-r28k9q/",
  GARANTIA: true,              // garantía de 7 días: confirmar con Juan
  SOPORTE: ""                  // correo de soporte que quiera mostrar Juan
};
(function () {
  var R = window.RF;
  function q(s) { return [].slice.call(document.querySelectorAll(s)); }
  document.addEventListener("DOMContentLoaded", function () {
    q("[data-precio]").forEach(function (e) { e.textContent = R.PRECIO; });
    q("[data-precio-menu]").forEach(function (e) { e.textContent = R.PRECIO_MENU; });
    q("[data-checkout]").forEach(function (e) { if (R.CHECKOUT_URL) e.href = R.CHECKOUT_URL; });
    q("[data-menu]").forEach(function (e) { if (R.MENU_URL) { e.href = R.MENU_URL; e.target = "_blank"; } });
    q("[data-area]").forEach(function (e) { e.href = R.AREA_URL; });
    if (!R.GARANTIA) q("[data-garantia]").forEach(function (e) { e.remove(); });
    q("[data-soporte]").forEach(function (e) { if (R.SOPORTE) e.textContent = R.SOPORTE; else e.parentNode.style.display = "none"; });
  });
})();
