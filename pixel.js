/* Meta Pixel "Ventas Whop" para las 6 TSL (14-dic-2026).
   PageView en cada página, InitiateCheckout al ir al pago de Whop, ViewContent en la landing.
   La compra la manda el servidor (webhook de Whop → API de Conversiones), por eso aquí no hay Purchase.
   UE (de, fr, es): solo después de aceptar cookies (RGPD); CO, MX, BR: carga directa. */
(function () {
  var PIXEL = "1084812667571760";
  var m = location.pathname.match(/\/tsl-demos\/(co|mx|de|br|es|fr)\b/);
  var pais = m ? m[1] : "";
  var PRODUCTO = { co: "Urgencias en Orden", mx: "Cuaderno Visual del Soldador", de: "Der Wochenend-Schweisser", br: "O Jogo do Desejo", es: "Reto Firme 28", fr: "Le Rituel Satiete" }[pais] || "TSL";
  var UE = pais === "de" || pais === "fr" || pais === "es";
  var KEY = "tsl_cookies";
  function cargar() {
    if (window.fbq) return;
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", PIXEL);
    fbq("track", "PageView");
    if (/\/(co|mx|de|br|es|fr)\/(index\.html)?$/.test(location.pathname)) fbq("track", "ViewContent", { content_name: PRODUCTO, content_category: pais });
  }
  // InitiateCheckout al tocar cualquier enlace o botón que vaya al checkout de Whop
  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest("a[href*='whop.com/checkout'],[data-checkout]") : null;
    if (a && window.fbq) { try { fbq("track", "InitiateCheckout", { content_name: PRODUCTO, content_category: pais }); } catch (e) {} }
  }, true);
  var guardado = null;
  try { guardado = localStorage.getItem(KEY); } catch (e) {}
  if (!UE || guardado === "si") { cargar(); return; }
  if (guardado === "no") return;
  var T = {
    de: ["Wir verwenden Cookies (Meta Pixel), um unsere Werbung zu verbessern.", "Akzeptieren", "Ablehnen", "Datenschutz"],
    fr: ["Nous utilisons des cookies (Meta Pixel) pour améliorer nos publicités.", "Accepter", "Refuser", "En savoir plus"],
    es: ["Usamos cookies (Meta Pixel) para mejorar nuestros anuncios.", "Aceptar", "Rechazar", "Más info"],
  }[pais];
  function banner() {
    var d = document.createElement("div");
    d.setAttribute("role", "dialog");
    d.style.cssText = "position:fixed;left:12px;right:12px;top:calc(10px + env(safe-area-inset-top));z-index:2147483000;max-width:560px;margin:0 auto;background:#111;color:#fff;border-radius:14px;padding:14px 16px;font:14px/1.4 system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.35);display:flex;flex-wrap:wrap;gap:10px;align-items:center";
    var link = pais === "de" ? ' <a href="/tsl-demos/de/rechtliches/#datenschutz" style="color:#bbb">' + T[3] + "</a>" : "";
    d.innerHTML = '<span style="flex:1 1 240px">' + T[0] + link + '</span><button data-c="no" style="background:transparent;color:#ddd;border:1px solid #555;border-radius:10px;padding:8px 14px;cursor:pointer">' + T[2] + '</button><button data-c="si" style="background:#fff;color:#111;border:0;border-radius:10px;padding:8px 16px;font-weight:700;cursor:pointer">' + T[1] + "</button>";
    d.addEventListener("click", function (ev) {
      var c = ev.target && ev.target.getAttribute && ev.target.getAttribute("data-c");
      if (!c) return;
      try { localStorage.setItem(KEY, c); } catch (e) {}
      d.remove();
      if (c === "si") cargar();
    });
    document.body.appendChild(d);
  }
  if (document.body) banner(); else document.addEventListener("DOMContentLoaded", banner);
})();
