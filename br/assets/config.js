// Único lugar para mudar preço e links de checkout (Whop).
window.WHOP = {
  principal: "https://whop.com/checkout/plan_ZdKY09VfpLaoO/",
  downsell: "https://whop.com/checkout/plan_xH7lOgUk9j5BD/",
  upsell: "https://whop.com/checkout/plan_WFSZufXxSjBVy/",
  // Escalones do 1.º pagamento (Whop redireciona para oferta-unica/?t=N). t0 = plano base atual.
  tiers: { t0: "plan_ZdKY09VfpLaoO", t1: "plan_Tx5Fxejqxn9qA", t2: "plan_aaOx12EfCzjJ9", t3: "plan_JgGPb90lqeZwR" },
  bumps: { perguntas: "https://whop.com/checkout/plan_vrNd553nTK712/", "30noites": "https://whop.com/checkout/plan_8FNoh5BkvP3xc/", clima: "https://whop.com/checkout/plan_fnXwC7VjaiDRz/" }
};
window.JD = {
  CHECKOUT_URL: window.WHOP.principal,
  PRECO: "R$ 37",
  PRECO_DE: "R$ 97",
  DESCONTO: "-62%",
  BUMP_150_URL: window.WHOP.bumps.perguntas,
  BUMP_30_URL: window.WHOP.bumps["30noites"],
  SUPORTE: "#faq" // trocar por mailto: do e-mail de suporte real
};
document.addEventListener("DOMContentLoaded", function () {
  var J = window.JD;
  document.querySelectorAll("[data-preco]").forEach(function (e) { e.textContent = J.PRECO; });
  document.querySelectorAll("[data-preco-de]").forEach(function (e) { e.textContent = J.PRECO_DE; });
  document.querySelectorAll("[data-desconto]").forEach(function (e) { e.textContent = J.DESCONTO; });
  document.querySelectorAll("[data-checkout]").forEach(function (e) { e.setAttribute("href", J.CHECKOUT_URL); });
  document.querySelectorAll("[data-bump150]").forEach(function (e) { e.setAttribute("href", J.BUMP_150_URL); });
  document.querySelectorAll("[data-bump30]").forEach(function (e) { e.setAttribute("href", J.BUMP_30_URL); });
  document.querySelectorAll("[data-suporte]").forEach(function (e) { e.setAttribute("href", J.SUPORTE); });
  // revelar ao rolar
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
  }, { threshold: .12 }) : null;
  document.querySelectorAll(".rv").forEach(function (e) { io ? io.observe(e) : e.classList.add("in"); });
  // cartas viráveis
  document.querySelectorAll(".flip").forEach(function (c) { c.addEventListener("click", function () { c.classList.toggle("on"); }); });
});
