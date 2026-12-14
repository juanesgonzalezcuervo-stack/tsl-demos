/* Links de checkout de Whop (UN solo bloque; lo usan landing, oferta única, bienvenida y área) */
window.WHOP = {
  principal: "https://whop.com/checkout/plan_0HdFrLMpJTERR/",
  downsell: "https://whop.com/checkout/plan_w2n0bsXL0aYiG/",
  upsell: "https://whop.com/checkout/plan_LIwPJuvMlYNXQ/",
  /* Escalones del PRIMER pago (selector de 4 opciones). t0 = plan base actual.
     PENDIENTE_Tn: los reemplaza quien publique con los plan_id de TIERS-WHOP.md */
  tiers: { t0: "plan_0HdFrLMpJTERR", t1: "plan_nEKMXglkOdX6O", t2: "plan_gJ20hHQ04PIrG", t3: "plan_tb7j4gcNgbfcK" },
  bumps: { ecg: "https://whop.com/checkout/plan_OZTrW3OBKmOSq/", ped: "https://whop.com/checkout/plan_JBszbhQC2zFsb/", proc: "https://whop.com/checkout/plan_RzP7PcN33O5l6/" }
};
window.WHOP.tierUrl = function (t) { var id = window.WHOP.tiers["t" + t]; return /^plan_/.test(id) ? "https://whop.com/checkout/" + id + "/" : null; };
