// Único lugar para cambiar el checkout y el precio.
// PRECIO: propuesto, PENDIENTE del OK de Juan. No publicar sin confirmarlo.
// GARANTIA: propuesta (30 días como el original), PENDIENTE del OK de Juan.
window.RS = {
  CHECKOUT_URL: "https://whop.com/checkout/PLAN_PENDIENTE/",
  PRECIO: "17 €",
  GARANTIE_JOURS: 30,
  CONTACT: "contact@PENDIENTE"
};
document.addEventListener("DOMContentLoaded", function () {
  // Mientras falten datos reales: el checkout lleva a la oferta y la línea de contacto no se muestra.
  if (/PENDIENTE/.test(window.RS.CHECKOUT_URL)) window.RS.CHECKOUT_URL = "#prix";
  if (/PENDIENTE/.test(window.RS.CONTACT)) document.querySelectorAll("[data-contact-line]").forEach(function (e) { e.style.display = "none"; });
  document.querySelectorAll("[data-checkout]").forEach(function (a) { a.href = window.RS.CHECKOUT_URL; });
  document.querySelectorAll("[data-prix]").forEach(function (e) { e.textContent = window.RS.PRECIO; });
  document.querySelectorAll("[data-garantie]").forEach(function (e) { e.textContent = window.RS.GARANTIE_JOURS; });
  document.querySelectorAll("[data-contact]").forEach(function (e) { e.textContent = window.RS.CONTACT; });
});
