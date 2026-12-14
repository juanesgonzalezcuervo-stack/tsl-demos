// Único lugar para cambiar los links de checkout (Whop), el precio y la garantía.
// Whop redirige: principal/downsell -> /oferta-einmalig/?t=0, escalón n -> /oferta-einmalig/?t=n, upsell -> /willkommen/?up=1, bump -> /willkommen/?bump=<id>.
window.WHOP = {
  principal: "https://whop.com/checkout/plan_MrTow2kPAsw01/",
  downsell: "https://whop.com/checkout/plan_dI6ZVBiSHL6iC/",
  upsell: "https://whop.com/checkout/plan_OsGuenCaCbM0c/",
  // Escalones del primer pago (selector de 4 opciones). t0 = plan base actual; t1..t3 = base + bumps 1..t.
  // Whop redirige cada escalón a /oferta-einmalig/?t=<n>. Reemplazar PENDIENTE_T* por el plan_id de TIERS-WHOP.md.
  tiers: { t0: "plan_MrTow2kPAsw01", t1: "plan_OeEtjUYXWOhsu", t2: "plan_LQx02iaVNFk7w", t3: "plan_iTZUAsMd9UBzL" },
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
