/* Catálogo del Reto Firme 28 y estado de la compra (demo local: localStorage + URL).
   Precios APROBADOS por Juan (12-dic). Rutas relativas a /sitio/. */
(function(){
 var P=[
  {id:"reto",g:"principal",tit:"Plan Reto Firme 28",desc:"Los 28 días en papel, con los 3 niveles y los tests.",img:"cv-plan",pdf:"descargas/plan-reto-firme-28.pdf"},
  {id:"mama",g:"principal",tit:"Ruta Mamá 28",desc:"Recuperación posparto, sin saltos ni crunch.",img:"cv-mama",pdf:"descargas/ruta-mama-28.pdf"},
  {id:"cal",g:"regalo",tit:"Calendario de 28 días",desc:"Para la nevera: marca cada día y tus tests.",img:"cv-calcover",pdf:"descargas/regalo-calendario-28.pdf"},
  {id:"mov",g:"regalo",tit:"Movilidad para los días de descanso",desc:"10 minutos que sueltan cadera, espalda y hombros.",img:"cv-movilidad",pdf:"descargas/regalo-movilidad.pdf"},
  {id:"les",g:"regalo",tit:"Empieza sin lesionarte",desc:"Cómo calentar, qué es normal y cuándo parar.",img:"cv-lesion",pdf:"descargas/regalo-empieza-sin-lesionarte.pdf"},
  {id:"des",g:"regalo",tit:"Después del día 28",desc:"Tu semana tipo para no perder lo ganado.",img:"cv-despues",pdf:"descargas/regalo-despues-del-dia-28.pdf"},
  {id:"menu",g:"bump",tit:"Menú de 14 días + lista de la compra",desc:"Se acabó cenar de pie lo que sobra: una comida para toda la familia y la lista hecha.",img:"cv-menu",pdf:"descargas/menu-14-dias.pdf",precio:5,valor:15},
  {id:"gluteos",g:"bump",tit:"Glúteos exprés · 12 rutinas de 10 min",desc:"Para ese vestido que lleva veranos en el cajón. 10 minutos los días que todo se tuerce.",img:"cv-gluteos",pdf:"descargas/gluteos-expres.pdf",precio:6,valor:19},
  {id:"espalda",g:"bump",tit:"Espalda sin dolor · 7 rutinas",desc:"Para el pinchazo al coger al peque y el nudo del cuello por la noche.",img:"cv-espalda",pdf:"descargas/espalda-sin-dolor.pdf",precio:5,valor:15},
  {id:"fase2",g:"upsell",tit:"Reto Firme Fase 2 · días 29 a 56",desc:"El día 29 es donde siempre lo dejabas. 28 días más, 16 ejercicios nuevos y tus sesiones en el temporizador.",img:"cv-fase2",pdf:"descargas/reto-firme-fase-2.pdf",precio:19,valor:66}
 ];
 var K="rf28_compra";
 function lee(){var c={};try{c=JSON.parse(localStorage.getItem(K)||"{}")}catch(e){}
  var q=new URLSearchParams(location.search);
  if(q.has("b"))c.b=(q.get("b")||"").split(",").filter(Boolean);
  if(q.has("d"))c.d=q.get("d")==="1";
  if(q.get("up")==="fase2")c.up=1;
  c.b=c.b||[];return c}
 function guarda(c){try{localStorage.setItem(K,JSON.stringify(c))}catch(e){}}
 function tiene(c,id){var p=P.filter(function(x){return x.id===id})[0];if(!p)return false;
  if(p.g==="principal"||p.g==="regalo")return true;if(p.g==="bump")return c.b.indexOf(id)>-1;return !!c.up}
 window.RF28={productos:P,lee:lee,guarda:guarda,tiene:tiene,eur:function(n){return n+" €"},
  procesa:function(btn,txt,cb){var o=btn.innerHTML;btn.innerHTML='<span class="spin" aria-hidden="true"></span>'+(txt||"Procesando pago seguro…");btn.setAttribute("aria-busy","true");btn.style.pointerEvents="none";setTimeout(function(){cb();},1500)}};
})();
