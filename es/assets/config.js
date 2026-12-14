// Configuración del embudo. Cambia aquí el precio y los enlaces de Whop (sin tocar las páginas).
// Links de Whop: UN solo bloque. Los marcadores se reemplazan por https://whop.com/checkout/plan_xxx/
window.WHOP = {
  principal: "https://whop.com/checkout/plan_WfyEJPAup2MMS/",
  downsell: "https://whop.com/checkout/plan_gAraYatlFzC0A/",
  upsell: "https://whop.com/checkout/plan_JkhgMnHuWoJnH/",
  // Escalones del primer pago (selector de 4 opciones). t0 = plan base actual.
  t0: "https://whop.com/checkout/plan_WfyEJPAup2MMS/",
  t1: "https://whop.com/checkout/plan_OTDA7CAkznK2B/",
  t2: "https://whop.com/checkout/plan_OyzTwqGwT1and/",
  t3: "https://whop.com/checkout/plan_1LLI415lFWgzv/",
  bumps: { menu: "https://whop.com/checkout/plan_ieL5WeSH32OVZ/", gluteos: "https://whop.com/checkout/plan_obhpZ1qYk2Byy/", espalda: "https://whop.com/checkout/plan_9ZOhG2YkvoKkn/" }
};
// Precios de cada escalón (base, +1 bono, +2 bonos, completo) y orden fijo de los bonos.
window.ESCALONES = { precios: [17, 22, 27, 32], bonos: ["menu", "gluteos", "espalda"] };
window.RF = {
  PRECIO: "17 €",
  PRECIO_MENU: "5 €",
  CHECKOUT_URL: window.WHOP.principal,
  MENU_URL: window.WHOP.bumps.menu,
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
    q("[data-menu]").forEach(function (e) { if (R.MENU_URL) { e.href = R.MENU_URL; } });
    q("[data-area]").forEach(function (e) { e.href = R.AREA_URL; });
    if (!R.GARANTIA) q("[data-garantia]").forEach(function (e) { e.remove(); });
    q("[data-soporte]").forEach(function (e) { if (R.SOPORTE) e.textContent = R.SOPORTE; else e.parentNode.style.display = "none"; });
  });
})();
