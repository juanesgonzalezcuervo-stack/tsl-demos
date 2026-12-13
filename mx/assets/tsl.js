// TSL: chispas del arco, carrusel + lupa, demo "Lee el cordón", comparativa, testimonios, garantía, CTA fijo, aparición.
(function () {
  var d = document, $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return [].slice.call((c || d).querySelectorAll(s)); };
  d.documentElement.classList.remove("no-js");
  var calma = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1) chispas del arco
  var arc = $(".arc");
  if (arc && !calma) for (var i = 0; i < 16; i++) {
    var s = d.createElement("i"), a = Math.random() * Math.PI * 2, r = 60 + Math.random() * 120;
    s.style.setProperty("--x", Math.cos(a) * r + "px"); s.style.setProperty("--y", Math.sin(a) * r * .7 + 40 + "px");
    s.style.animationDelay = (Math.random() * 1.6).toFixed(2) + "s"; s.style.animationDuration = (1 + Math.random()).toFixed(2) + "s";
    arc.appendChild(s);
  }

  // 2) carrusel con puntos + lupa
  var rail = $(".rail"), dots = $(".dots");
  if (rail && dots) {
    var bs = $$("button", rail);
    bs.forEach(function () { dots.appendChild(d.createElement("i")); });
    var pinta = function () {
      var w = bs[0].offsetWidth + 16, k = Math.min(bs.length - 1, Math.round(rail.scrollLeft / w));
      $$("i", dots).forEach(function (x, j) { x.classList.toggle("on", j === k); });
    };
    rail.addEventListener("scroll", pinta, { passive: true }); pinta();
    var lb = $(".lb"), lbi = $("img", lb);
    bs.forEach(function (b) { b.addEventListener("click", function () { lbi.src = $("img", b).src; lbi.alt = $("img", b).alt; lb.classList.add("on"); }); });
    lb.addEventListener("click", function () { lb.classList.remove("on"); });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.classList.remove("on"); });
  }

  // 3) demo: Lee el cordón
  var Q = window.CSMX_QUIZ || [], qi = 0, aciertos = 0, qc = $(".qcard");
  function muestra() {
    var q = Q[qi];
    $(".qn", qc).textContent = "Pregunta " + (qi + 1) + " de " + Q.length;
    $(".qbar i", qc).style.width = ((qi + 1) / Q.length * 100) + "%";
    $(".qart", qc).innerHTML = q.svg; $(".qq", qc).textContent = q.p;
    var o = $(".opts", qc); o.innerHTML = "";
    q.o.forEach(function (t, j) {
      var b = d.createElement("button"); b.type = "button"; b.textContent = t;
      b.onclick = function () {
        $$("button", o).forEach(function (x, k) { x.disabled = true; if (k === q.ok) x.classList.add("ok"); });
        if (j === q.ok) aciertos++; else b.classList.add("no");
        var w = $(".why", qc); w.innerHTML = (j === q.ok ? "<b>¡Eso!</b> " : "<b>Casi.</b> ") + q.why; w.classList.add("on");
        $(".qnext", qc).style.display = "block";
        $(".qnext button", qc).textContent = qi < Q.length - 1 ? "Siguiente pregunta →" : "Ver mi resultado →";
      };
      o.appendChild(b);
    });
    $(".why", qc).classList.remove("on"); $(".qnext", qc).style.display = "none";
  }
  if (qc && Q.length) {
    muestra();
    $(".qnext button", qc).onclick = function () {
      if (qi < Q.length - 1) { qi++; muestra(); return; }
      $(".qbody", qc).style.display = "none"; var sc = $(".score", qc); sc.style.display = "block";
      $(".disp", sc).textContent = aciertos + " de " + Q.length;
      $("p", sc).innerHTML = aciertos === Q.length
        ? "Tienes buen ojo. Imagina lo que vas a ver con <b>60 temas</b> explicados así."
        : "Normal: nadie te lo había mostrado con dibujos. Eso es justo lo que hace el cuaderno, <b>tema por tema</b>.";
    };
  }

  // 4) comparativa
  $$(".tabs button").forEach(function (b) {
    b.onclick = function () {
      $$(".tabs button").forEach(function (x) { x.classList.toggle("on", x === b); });
      $$(".pane").forEach(function (p) { p.classList.toggle("on", p.id === b.dataset.p); });
    };
  });

  // 5) testimonios (vacío = sección oculta). Acepta array simple o {muestra, chats, tarjetas}.
  var T = window.CSMX_TESTIMONIOS || [], ts = $("#testimonios");
  var esc = function (x) { var e = d.createElement("i"); e.textContent = x == null ? "" : x; return e.innerHTML; };
  var av = function (t) { var f = t.avatar !== undefined ? t.avatar : t.foto; return f ? '<img src="' + esc(f) + '" alt="">' : '<b>' + esc((t.nombre || "?")[0]) + '</b>'; };
  var onda = function () { var s = ""; for (var k = 0; k < 28; k++) s += '<i style="height:' + (4 + Math.round(Math.abs(Math.sin(k * 1.7) * 14 + Math.sin(k * .6) * 6))) + 'px"></i>'; return s; };
  if (Array.isArray(T)) T = { chats: T.map(function (t) { return { nombre: t.nombre, ciudad: t.lugar, mensajes: (t.mensajes || []).map(function (m) { return { t: m }; }) }; }) };
  var chats = T.chats || [], tarj = T.tarjetas || [];
  if (ts && (chats.length || tarj.length)) {
    var gente = chats.concat(tarj).filter(function (x, i, a) { return a.findIndex(function (y) { return y.nombre === x.nombre; }) === i; });
    $(".fila", ts).innerHTML = '<div class="avs">' + gente.slice(0, 6).map(av).join("") + '</div><div><span class="stars">★★★★★</span><small>' + gente.length + ' mensajes de alumnos</small></div>';
    $(".testis", ts).innerHTML = chats.map(function (c) {
      return '<figure class="wa"><div class="wa-top"><span class="back">‹</span>' + av(c) + '<div><b>' + esc(c.nombre) + '</b><small>' + esc(c.ciudad || "") + '</small></div></div><div class="wa-body">' +
        (c.mensajes || []).map(function (m) {
          var meta = '<span class="meta">' + esc(m.h || "") + (m.yo ? ' <em>✓✓</em>' : "") + '</span>', cls = m.yo ? "b yo" : "b";
          var cuerpo = m.voz ? '<span class="voz"><span class="play">▶</span><span class="ond">' + onda() + '</span><small>' + esc(m.voz) + '</small></span>'
            : (m.img ? '<img src="' + esc(m.img) + '" alt="Foto enviada por el alumno">' : "") + (m.t ? '<span class="tx">' + esc(m.t) + '</span>' : "");
          return '<div class="' + cls + (m.img ? " im" : "") + (m.voz ? " vz" : "") + '">' + cuerpo + meta + (m.re ? '<span class="re">' + esc(m.re) + '</span>' : "") + '</div>';
        }).join("") + '</div></figure>';
    }).join("");
    $(".tcards", ts).innerHTML = tarj.map(function (c) {
      return '<figure class="tc"><img class="tf" loading="lazy" src="' + esc(c.foto) + '" alt=""><div class="tcb"><span class="stars">★★★★★</span><p>“' + esc(c.texto) + '”</p><figcaption>' + av(c) + '<div><b>' + esc(c.nombre) + '</b><small>' + esc(c.ciudad) + (c.tag ? ' · ' + esc(c.tag) : "") + '</small></div></figcaption></div></figure>';
    }).join("");
    if (T.muestra) $(".muestra", ts).hidden = false;
    ts.hidden = false;
  }

  // 6) garantía solo si Juan la define en config.js
  var g = (window.CSMX || {}).GARANTIA_DIAS;
  if (g) $$("[data-garantia]").forEach(function (e) { e.classList.add("on"); $$("[data-dias]", e).forEach(function (x) { x.textContent = g; }); });

  // 7) CTA fijo en móvil: aparece al pasar el hero y se esconde en la oferta
  var st = $(".sticky"), hero = $(".hero"), of = $("#oferta");
  if (st && "IntersectionObserver" in window) {
    var vh = true, vo = false, upd = function () { st.classList.toggle("on", !vh && !vo); };
    new IntersectionObserver(function (e) { vh = e[0].isIntersecting; upd(); }).observe(hero);
    new IntersectionObserver(function (e) { vo = e[0].isIntersecting; upd(); }, { threshold: .25 }).observe(of);
  }

  // 8) aparición suave (nunca en el hero)
  if ("IntersectionObserver" in window && !calma) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    $$(".rv").forEach(function (el, k) { el.style.transitionDelay = (k % 4) * 60 + "ms"; io.observe(el); });
  } else $$(".rv").forEach(function (el) { el.classList.add("in"); });
  // 9) libros 3D: inclinación y brillo con el mouse o el dedo
  if (!calma) $$("[data-tilt]").forEach(function (b) {
    var b3 = $(".b3", b), base = getComputedStyle(b).getPropertyValue("--ry") || "-26deg";
    var mv = function (x, y) { var r = b.getBoundingClientRect(), px = (x - r.left) / r.width, py = (y - r.top) / r.height;
      b3.style.transform = "rotateY(" + (parseFloat(base) + (px - .5) * 24) + "deg) rotateX(" + (4 - (py - .5) * 14) + "deg)"; b3.style.setProperty("--gx", (px * 100) + "%"); };
    b.addEventListener("pointermove", function (e) { mv(e.clientX, e.clientY); });
    b.addEventListener("pointerleave", function () { b3.style.transform = ""; b3.style.removeProperty("--gx"); });
  });
  // 10) contador del valor total
  var cnt = $("[data-count]");
  if (cnt && "IntersectionObserver" in window) {
    var fin = +cnt.dataset.count, fmt = function (n) { return n.toLocaleString("es-MX"); };
    if (calma) cnt.textContent = fmt(fin); else { cnt.textContent = "0";
      var oc = new IntersectionObserver(function (e) { if (!e[0].isIntersecting) return; oc.disconnect(); var t0 = performance.now();
        (function f(t) { var k = Math.min(1, (t - t0) / 1400); cnt.textContent = fmt(Math.round(fin * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(f); })(t0); }, { threshold: .6 });
      oc.observe(cnt); }
  }
})();
