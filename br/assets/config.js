// Único lugar para mudar preço e links. PREÇO PROPOSTO — só vale depois do OK do Juan.
window.JD = {
  CHECKOUT_URL: "https://whop.com/checkout/plan_ZdKY09VfpLaoO/", // Whop prod_tejjoU0hXF34W (R$ 37 proposto)
  PRECO: "R$ 37",                   // proposta (sem fixar)
  PRECO_DE: "R$ 97",
  DESCONTO: "-62%",
  BUMP_150_URL: "#",                // checkout do bump "De 0 a 100: 150 Perguntas"
  BUMP_30_URL: "#",                 // checkout do bump "30 Noites Sem Repetir"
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
  // cartas de demonstração
  document.querySelectorAll(".flip").forEach(function (c) { c.addEventListener("click", function () { c.classList.toggle("on"); }); });
});
