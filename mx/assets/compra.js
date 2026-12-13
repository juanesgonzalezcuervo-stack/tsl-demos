// Estado de la compra en este navegador (clave csmx_compra): { main, pro, bumps:[ids] }.
// Lo marcan oferta-unica (main) y bienvenida (?up=1 / ?bump=<id>) al volver de Whop; el área lo lee para desbloquear.
window.CSMX_COMPRA = {
  leer: function () { try { return JSON.parse(localStorage.getItem("csmx_compra") || "null"); } catch (e) { return null; } },
  guardar: function (c) { try { localStorage.setItem("csmx_compra", JSON.stringify(c)); } catch (e) {} }
};
