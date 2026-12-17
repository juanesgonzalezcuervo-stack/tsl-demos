/* Catálogo del Reto Firme 28 y estado de la compra (localStorage "rf28_compra").
   Whop redirige tras pagar: oferta-unica/ (principal) -> bienvenida/?up=1 (upsell) o bienvenida/?bump=<id> (bump).
   Rutas relativas a /sitio/. */
(function(){
 var P=[
  {id:"reto",g:"principal",tit:"Plan Reto Firme 28",desc:"Los 28 días en papel, con los 3 niveles y los tests.",img:"cv-plan",mk:"mk-main",pdf:"descargas/plan-reto-firme-28.pdf"},
  {id:"mama",g:"principal",tit:"Ruta Mamá 28",desc:"Recuperación posparto, sin saltos ni crunch.",img:"cv-mama",pdf:"descargas/ruta-mama-28.pdf"},
  {id:"cal",g:"regalo",tit:"Calendario de 28 días",desc:"Para la nevera: marca cada día y tus tests.",img:"cv-calcover",pdf:"descargas/regalo-calendario-28.pdf"},
  {id:"mov",g:"regalo",tit:"Movilidad para los días de descanso",desc:"10 minutos que sueltan cadera, espalda y hombros.",img:"cv-movilidad",pdf:"descargas/regalo-movilidad.pdf"},
  {id:"les",g:"regalo",tit:"Empieza sin lesionarte",desc:"Cómo calentar, qué es normal y cuándo parar.",img:"cv-lesion",pdf:"descargas/regalo-empieza-sin-lesionarte.pdf"},
  {id:"des",g:"regalo",tit:"Después del día 28",desc:"Tu semana tipo para no perder lo ganado.",img:"cv-despues",pdf:"descargas/regalo-despues-del-dia-28.pdf"},
  {id:"menu",g:"bump",tit:"Menú de 14 días + lista de la compra",desc:"Se acabó cenar de pie lo que sobra: una comida para toda la familia y la lista hecha.",img:"cv-menu",mk:"mk-menu",pdf:"descargas/menu-14-dias.pdf",precio:5,valor:15},
  {id:"gluteos",g:"bump",tit:"Glúteos exprés · 12 rutinas de 10 min",desc:"Para ese vestido que lleva veranos en el cajón. 10 minutos los días que todo se tuerce.",img:"cv-gluteos",mk:"mk-gluteos",pdf:"descargas/gluteos-expres.pdf",precio:6,valor:19},
  {id:"espalda",g:"bump",tit:"Espalda sin dolor · 7 rutinas",desc:"Para el pinchazo al coger al peque y el nudo del cuello por la noche.",img:"cv-espalda",mk:"mk-espalda",pdf:"descargas/espalda-sin-dolor.pdf",precio:5,valor:15},
  {id:"fase2",g:"upsell",tit:"Reto Firme Fase 2 · días 29 a 56",desc:"El día 29 es donde siempre lo dejabas. 28 días más, 16 ejercicios nuevos y tus sesiones en el temporizador.",img:"cv-fase2",mk:"mk-fase2",pdf:"descargas/reto-firme-fase-2.pdf",precio:19,valor:66}
 ];
 var K="rf28_compra";
 function lee(){var c={};try{c=JSON.parse(localStorage.getItem(K)||"{}")}catch(e){}
  c.b=c.b||[];
  var q=new URLSearchParams(location.search),id=(q.get("bump")||"").toLowerCase();
  if(id&&P.some(function(x){return x.id===id&&x.g==="bump"})){if(c.b.indexOf(id)<0)c.b.push(id);c.principal=1}
  if(q.get("up")==="1"){c.up=1;c.principal=1}
  var t=q.get("t");if(t!==null&&/^[0-3]$/.test(t)){t=+t;c.t=t;c.principal=1;
   ((window.ESCALONES||{}).bonos||["menu","gluteos","espalda"]).slice(0,t).forEach(function(b){if(c.b.indexOf(b)<0)c.b.push(b)});
   try{localStorage.setItem("escalon",String(t))}catch(e){}}
  return c}
 function guarda(c){try{localStorage.setItem(K,JSON.stringify(c))}catch(e){}}
 function tiene(c,id){var p=P.filter(function(x){return x.id===id})[0];if(!p)return false;
  if(p.g==="principal"||p.g==="regalo")return true;if(p.g==="bump")return c.b.indexOf(id)>-1;return !!c.up}
 window.RF28={productos:P,lee:lee,guarda:guarda,tiene:tiene,eur:function(n){return n+" €"},
  bumpUrl:function(id){return ((window.WHOP||{}).bumps||{})[id]||"#"},
  upsellUrl:function(){return (window.WHOP||{}).upsell||"#"},
  /* Pitch de cada bump (escena de dolor + puntos), el mismo que tenía la landing */
  pitch:{
   menu:{tit:"Menú de 14 días: se acabó cenar de pie lo que sobra",v:["Las 21:30, la sartén de los críos y tú picando: eso se queda atrás","Una sola comida para toda la familia y la lista de la compra hecha"]},
   gluteos:{tit:"Glúteos exprés: 12 rutinas de 10 min",v:["Para ese vestido o ese bikini que llevas veranos dejando en el cajón","10 minutos los días que todo se tuerce, sin romper tu cadena"]},
   espalda:{tit:"Espalda sin dolor: 7 rutinas",v:["Para cuando coges al peque o la compra y te da ese pinchazo","5-8 minutos para acostarte sin el nudo en el cuello"]}
  }};
})();
