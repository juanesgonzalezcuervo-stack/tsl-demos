// Único lugar para cambiar el checkout, el precio y la garantía.
// PRECIO: PROPUESTO (19 €), PENDIENTE del OK de Juan. No publicar sin confirmarlo.
// GARANTIA: vacía = no se muestra. Juan decide (p. ej. "14 Tage Geld-zurück-Garantie: …").
window.WS = {
  CHECKOUT_URL: "#preis",          // → "https://whop.com/checkout/plan_XXXX/" cuando exista el plan
  PRECIO: "19 €",
  GARANTIE: ""
};
document.addEventListener("DOMContentLoaded", function () {
  var c = window.WS;
  document.querySelectorAll("[data-checkout]").forEach(function (a) { a.href = c.CHECKOUT_URL; });
  document.querySelectorAll("[data-precio]").forEach(function (e) { e.textContent = c.PRECIO; });
  var g = document.getElementById("garantie");
  if (g && c.GARANTIE) { g.textContent = c.GARANTIE; g.style.display = "block"; }
});
