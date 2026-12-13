// Único lugar para cambiar el checkout y el precio.
// PRECIO: propuesto, PENDIENTE del OK de Juan. No publicar sin confirmarlo.
window.CSMX = {
  CHECKOUT_URL: "bienvenida/", // rama demo-testimonios (presentación): simula el paso tras el pago. En main sigue el checkout de Whop pendiente.,
  PRECIO: "$249 MXN",
  AREA_URL: "../taller-x7m4/",
  // Garantía: PENDIENTE de Juan. null = no se muestra ni se promete. Ej.: 30 para mostrar "30 días".
  GARANTIA_DIAS: 30 // rama de presentación; en main sigue null hasta el OK de Juan
};
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-checkout]").forEach(function (a) { a.href = window.CSMX.CHECKOUT_URL; });
  document.querySelectorAll("[data-precio]").forEach(function (e) { e.textContent = window.CSMX.PRECIO; });
});
