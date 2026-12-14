// Estado de la compra en este navegador (clave csmx_compra): { main, pro, bumps:[ids] }.
// Lo marcan oferta-unica (main) y bienvenida (?up=1 / ?bump=<id>) al volver de Whop; el área lo lee para desbloquear.
window.CSMX_COMPRA = {
  // escalon (0..3) = bonos comprados en el primer pago: b1..bt. Lo guarda oferta-unica desde ?t= (redirección de Whop).
  leer: function () { var c = null, t = 0; try { c = JSON.parse(localStorage.getItem("csmx_compra") || "null"); t = +localStorage.getItem("escalon") || 0; } catch (e) {}
    if (t > 0) { c = c || { bumps: [] }; c.main = true; c.bumps = c.bumps || []; ["b1", "b2", "b3"].slice(0, t).forEach(function (id) { if (c.bumps.indexOf(id) < 0) c.bumps.push(id); }); }
    return c; },
  guardar: function (c) { try { localStorage.setItem("csmx_compra", JSON.stringify(c)); } catch (e) {} }
};
