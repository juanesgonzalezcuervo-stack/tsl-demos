// Único lugar para cambiar los checkouts de Whop y el precio.
// Links de Whop (UN solo bloque; lo leen landing, oferta única, bienvenida y área).
window.WHOP = {
  principal: "https://whop.com/checkout/plan_4pAoOpXmpilwy/",
  downsell: "https://whop.com/checkout/plan_1idDZgXsreWH9/",
  upsell: "https://whop.com/checkout/plan_JBKT9yjy43YPp/",
  // Escalones del PRIMER pago (selector de 4 opciones). t0 = plan base actual. Reemplazar PENDIENTE_* con TIERS-WHOP.md.
  tiers: { t0: "plan_4pAoOpXmpilwy", t1: "plan_ewv8nJryZbqPE", t2: "plan_2JJlZQaVUtJMx", t3: "plan_fNgjvGNWOBmes" },
  bumps: { b1: "https://whop.com/checkout/plan_Qf4PiGUPQyk7E/", b2: "https://whop.com/checkout/plan_MJzXULQr1SErC/", b3: "https://whop.com/checkout/plan_APl7qvibZOBtY/" }
};
// PRECIO: propuesto, PENDIENTE del OK de Juan.
window.CSMX = {
  CHECKOUT_URL: window.WHOP.principal,
  PRECIO: "$249 MXN",
  AREA_URL: "../taller-x7m4/",
  // Garantía: PENDIENTE de Juan. null = no se muestra ni se promete. Ej.: 30 para mostrar "30 días".
  GARANTIA_DIAS: 30,
  // Precios APROBADOS de los escalones (MXN): base / +1 bono / +2 bonos / completo.
  ESCALONES: [249, 319, 389, 459]
};
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-checkout]").forEach(function (a) { a.href = window.CSMX.CHECKOUT_URL; });
  document.querySelectorAll("[data-precio]").forEach(function (e) { e.textContent = window.CSMX.PRECIO; });
});
