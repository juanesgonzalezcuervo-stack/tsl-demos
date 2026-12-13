// Único lugar para cambiar el checkout y el precio.
// PRECIO: propuesto, PENDIENTE del OK de Juan. No publicar sin confirmarlo.
// GARANTIA: propuesta (30 días como el original), PENDIENTE del OK de Juan.
// Links de Whop: UN solo bloque. Los marcadores se reemplazan por https://whop.com/checkout/plan_xxx/
window.WHOP = {
  principal: "https://whop.com/checkout/plan_SoM8JDLSIzSml/",
  downsell: "https://whop.com/checkout/plan_MlKamoaqjO9Yk/",
  upsell: "https://whop.com/checkout/plan_ZzNVfSeZQYTId/",
  bumps: { batch: "https://whop.com/checkout/plan_5kTe7xYbILbGD/", encas: "https://whop.com/checkout/plan_grYbeHIjHGB1I/", famille: "https://whop.com/checkout/plan_tTU3vj0Ldu4ws/" }
};
window.RS = {
  CHECKOUT_URL: window.WHOP.principal,
  PRECIO: "17 €",
  GARANTIE_JOURS: 30,
  CONTACT: "contact@PENDIENTE"
};
document.addEventListener("DOMContentLoaded", function () {
  // Mientras falte el contacto real, esa línea no se muestra.
  if (/PENDIENTE/.test(window.RS.CONTACT)) document.querySelectorAll("[data-contact-line]").forEach(function (e) { e.style.display = "none"; });
  document.querySelectorAll("[data-checkout]").forEach(function (a) { a.href = window.RS.CHECKOUT_URL; });
  document.querySelectorAll("[data-prix]").forEach(function (e) { e.textContent = window.RS.PRECIO; });
  document.querySelectorAll("[data-garantie]").forEach(function (e) { e.textContent = window.RS.GARANTIE_JOURS; });
  document.querySelectorAll("[data-contact]").forEach(function (e) { e.textContent = window.RS.CONTACT; });
});
