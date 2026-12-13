// Único lugar para cambiar los links de checkout (Whop), el precio y la garantía.
// Whop redirige: principal/downsell -> /oferta-einmalig/, upsell -> /willkommen/?up=1, bump -> /willkommen/?bump=<id>.
window.WHOP = {
  principal: "https://whop.com/checkout/plan_MrTow2kPAsw01/",
  downsell: "https://whop.com/checkout/plan_dI6ZVBiSHL6iC/",
  upsell: "https://whop.com/checkout/plan_OsGuenCaCbM0c/",
  bumps: { ob1: "https://whop.com/checkout/plan_47vq4EV3K9zBd/", ob2: "https://whop.com/checkout/plan_pPB9YcJGrUnNZ/", ob3: "https://whop.com/checkout/plan_uXayiT5vXHv8M/" }
};
// GARANTIE: vacía = no se muestra.
window.WS = {
  CHECKOUT_URL: window.WHOP.principal,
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
