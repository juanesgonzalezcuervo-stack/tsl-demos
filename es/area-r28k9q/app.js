(function(){
var D=window.DATOS,$=function(i){return document.getElementById(i)};
var K="rf28_estado",S=JSON.parse(localStorage.getItem(K)||"{}");
S.ruta=S.ruta||(location.hash.indexOf("mama")>-1?"mama":"reto");S.nivel=S.nivel==null?0:S.nivel;S.hechos=S.hechos||{reto:{},mama:{}};S.hechos.fase2=S.hechos.fase2||{};var C=JSON.parse(localStorage.getItem("rf28_compra")||"{}"),F2=!!(C.up&&D.f2Dias);if(location.hash.indexOf("fase2")>-1&&F2)S.ruta="fase2";if(S.ruta==="fase2"&&!F2)S.ruta="reto";S.tests=S.tests||{};S.vistos=S.vistos||{};
function guarda(){localStorage.setItem(K,JSON.stringify(S))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function dias(){return S.ruta==="mama"?D.mDias:(S.ruta==="fase2"?D.f2Dias:D.dias)}function off(){return S.ruta==="fase2"?28:0}
function tiempos(d){return S.ruta==="mama"?D.mT[d.sem]:(S.ruta==="fase2"?D.f2T[S.nivel][d.sem]:D.T[S.nivel][d.sem])}
function semNom(d){return S.ruta==="mama"?D.mSem[d.sem]:(S.ruta==="fase2"?D.f2Sem[d.sem]:D.semanas[d.sem])}
function ej(k){if(S.ruta==="mama"&&D.mama[k]){var m=D.mama[k];return{n:m.n,como:m.como,ojo:m.ojo,zona:"Ruta Mamá"}}var x=D.ej[k];return{n:x.v[S.nivel],como:x.como,ojo:x.ojo,facil:x.facil,zona:x.zona,v:x.v}}
function min(d){if(d.t!=="fuerza")return d.t==="paseo"?25:(d.t==="movilidad"?10:8);var t=tiempos(d),c=0;D.cal.forEach(function(x){c+=x.s});D.calma.forEach(function(x){c+=x.s});return Math.round((c+d.ejs.length*(t[0]+t[1])*t[2]+D.descVuelta*(t[2]-1))/60)}
function hoy(){var h=S.hechos[S.ruta],l=dias();for(var i=0;i<l.length;i++)if(!h[l[i].d])return l[i];return l[l.length-1]}
function desc(d){if(d.t==="fuerza"){var t=tiempos(d);return "Semana "+(d.sem+1+(S.ruta==="fase2"?4:0))+" · "+semNom(d)+" · ~"+min(d)+" min · "+t[0]+" s trabajo / "+t[1]+" s descanso · "+t[2]+" vueltas"}
 return {movilidad:"Movilidad suave · ~10 min",descanso:"Descanso activo y estiramientos · ~8 min",paseo:"Paseo de 20-30 min + respiración"}[d.t]}
function pinta(){
 if(F2&&!$("ruta").querySelector("[data-r=fase2]"))$("ruta").insertAdjacentHTML("beforeend",'<button data-r="fase2">Fase 2</button>');
 [].forEach.call($("ruta").children,function(b){b.classList.toggle("on",b.dataset.r===S.ruta)});
 $("nivel").innerHTML=S.ruta==="mama"?'<button class="on">Nivel único</button>':D.niveles.map(function(n,i){return '<button data-n="'+i+'" class="'+(i===S.nivel?"on":"")+'">'+n+'</button>'}).join("");
 var h=S.hechos[S.ruta],l=dias(),n=0,hd=hoy();l.forEach(function(d){if(h[d.d])n++});
 $("barra").style.width=(n/28*100)+"%";$("ptxt").textContent=n+" de 28 días hechos"+(S.ruta==="fase2"?" · Fase 2":"");
 $("kHoy").textContent=n===28?(S.ruta==="fase2"?"¡Fase 2 completada!":"¡Reto completado!"):"Hoy toca";
 $("hHoy").innerHTML="Día "+(hd.d+off())+" · <em>"+esc(hd.titulo)+"</em>";$("pHoy").textContent=desc(hd);
 $("bHoy").onclick=function(e){e.preventDefault();abre(hd.d)};
 $("dias").innerHTML=l.map(function(d){return '<div class="d'+(h[d.d]?" done":"")+(d.d===hd.d?" hoyd":"")+'" data-d="'+d.d+'">'+(d.test&&S.ruta!=="mama"?'<i class="tt"></i>':"")+(d.d+off())+'<small>'+esc(d.titulo.split(" ")[0].replace(/,$/,""))+'</small></div>'}).join("");
 $("avisoMama").innerHTML=S.ruta==="mama"?'<h2>Antes de empezar</h2>'+D.mamaAviso.map(function(p){return '<div class="aviso">'+esc(p)+'</div>'}).join(""):"";
 var tk=["Sentadillas en 60 s","Plancha (segundos)","Flexiones en 40 s"];
 $("tests").innerHTML=[1,14,28].map(function(dd){return '<div><b>Día '+dd+'</b>'+tk.map(function(t,i){var id="t"+dd+"_"+i;return '<label>'+t+'<input inputmode="numeric" data-t="'+id+'" value="'+esc(S.tests[id]||"")+'"></label>'}).join("")+'</div>'}).join("");
 $("pdfs").innerHTML=D.pdfs.map(function(p){return '<a class="card'+(S.vistos[p[0]]?" seen":"")+'" target="_blank" rel="noopener" data-p="'+p[0]+'" href="'+p[3]+'"><span class="n">'+p[0]+'</span><span><b>'+esc(p[1])+'</b><br><span class="mut" style="font-size:14px">'+esc(p[2])+'</span></span></a>'}).join("");
 $("cert").classList.toggle("on",n===28);
}
function bloque(t,l){return '<h3 style="font-size:22px;margin:22px 0 10px">'+t+'</h3><div class="lista">'+l+'</div>'}
function itemSimple(x,i){return '<div class="card ejc"><span class="n">'+(i+1)+'</span><div><h3>'+esc(x.n)+'</h3><p class="mut" style="font-size:14.5px">'+esc(x.como)+'</p></div><span class="chip">'+x.s+' s</span></div>'}
function abre(n){
 var d=dias()[n-1];window.scrollTo(0,0);$("vInicio").classList.remove("on");$("vDia").classList.add("on");document.querySelector(".hoy").style.display="none";
 $("kDia").textContent="Día "+(d.d+off())+(d.test&&S.ruta!=="mama"?" · con test":"");$("hDia").textContent=d.titulo;$("pDia").textContent=desc(d);
 var c="";
 if(d.test&&S.ruta!=="mama")c+='<div class="aviso"><b>Hoy hay test.</b> Antes del circuito (después del calentamiento): sentadillas en 60 s, plancha aguantando lo que puedas y flexiones en 40 s, con la versión de tu nivel. Apunta los números en "Tus tests".</div>';
 if(d.t==="fuerza"){var t=tiempos(d);
  c+=bloque("1 · Calentamiento (4 min)",D.cal.map(itemSimple).join(""));
  c+=bloque("2 · Circuito: "+t[2]+" vueltas · "+t[0]+" s trabajo / "+t[1]+" s descanso",d.ejs.map(function(k,i){var x=ej(k);return '<div class="card ejc"><span class="n">'+(i+1)+'</span><div><h3>'+esc(x.n)+'</h3><span class="chip">'+esc(x.zona)+'</span><details><summary>Cómo se hace</summary><p>'+esc(x.como)+'</p><p><b>Ojo:</b> '+esc(x.ojo)+'</p>'+(x.facil?'<p><b>Si molesta:</b> '+esc(x.facil)+'</p>':"")+(x.v?'<p class="mut">Versiones: '+x.v.map(esc).join(" → ")+'</p>':"")+'</details></div><span class="chip">'+t[0]+' s</span></div>'}).join(""));
  c+=bloque("3 · Vuelta a la calma (3 min)",D.calma.map(itemSimple).join(""));
 }else if(d.t==="movilidad"){c+=bloque("Rutina de movilidad",D.mov.map(itemSimple).join(""))}
 else if(d.t==="paseo"){c+='<div class="card"><h3>Paseo activo</h3><p>20-30 minutos a ritmo cómodo (con el carrito vale), espalda alta y hombros sueltos. Al volver, 2 minutos de respiración 360°.</p></div>'}
 else{c+=bloque("Estiramientos",D.calma.map(itemSimple).join(""))}
 $("cuerpo").innerHTML=c;
 $("bHecho").textContent=S.hechos[S.ruta][d.d]?"Hecho ✓ (desmarcar)":"Marcar como hecho ✓";
 $("bHecho").onclick=function(e){e.preventDefault();var h=S.hechos[S.ruta];if(h[d.d])delete h[d.d];else h[d.d]=Date.now();guarda();abre(d.d)};
 $("bEmp").style.display=d.t==="paseo"?"none":"";
 $("bEmp").onclick=function(e){e.preventDefault();timer(d)};
}
function inicio(){document.querySelector(".hoy").style.display="";$("vDia").classList.remove("on");$("vInicio").classList.add("on");pinta();window.scrollTo(0,0)}
// ---------- temporizador ----------
var cola=[],idx=0,rest=0,tick=null,pausa=false,voz=null;
function habla(t){try{var u=new SpeechSynthesisUtterance(t);u.lang="es-ES";if(voz)u.voice=voz;u.rate=1.02;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
try{var cv=function(){var v=speechSynthesis.getVoices();voz=v.filter(function(x){return x.lang==="es-ES"})[0]||v.filter(function(x){return x.lang.indexOf("es")===0})[0]||null};cv();speechSynthesis.onvoiceschanged=cv}catch(e){}
var ac=null;function pita(f,dur){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();var o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.2,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+dur);o.start();o.stop(ac.currentTime+dur)}catch(e){}}
function armaCola(d){var q=[];
 if(d.t==="fuerza"){var t=tiempos(d);
  D.cal.forEach(function(x){q.push({f:"Calentamiento",n:x.n,c:x.como,s:x.s})});
  for(var v=0;v<t[2];v++){d.ejs.forEach(function(k,i){var x=ej(k);q.push({f:"Vuelta "+(v+1)+" de "+t[2],n:x.n,c:x.ojo?("Ojo: "+x.ojo):"",s:t[0]});if(i<d.ejs.length-1)q.push({f:"Descanso",n:"Descansa",c:"",s:t[1],d:1})});
   if(v<t[2]-1)q.push({f:"Pausa entre vueltas",n:"Respira y bebe agua",c:"",s:D.descVuelta,d:1})}
  D.calma.forEach(function(x){q.push({f:"Vuelta a la calma",n:x.n,c:x.como,s:x.s})});
 }else{(d.t==="movilidad"?D.mov:D.calma).forEach(function(x){q.push({f:d.t==="movilidad"?"Movilidad":"Estiramiento",n:x.n,c:x.como,s:x.s})})}
 return q}
function sigNom(){for(var j=idx+1;j<cola.length;j++)if(!cola[j].d)return cola[j].n;return null}
function muestra(){var p=cola[idx];$("tim").classList.toggle("desc",!!p.d);$("tFase").textContent=p.f;$("tNom").textContent=p.n;$("tCom").textContent=p.c;$("tPaso").textContent=(idx+1)+" / "+cola.length;
 var s=sigNom();$("tSig").textContent=s?"Siguiente: "+s:"Último";$("tRel").textContent=rest;$("tAn").style.width=((p.s-rest)/p.s*100)+"%"}
function paso(i){idx=i;if(idx>=cola.length){fin();return}rest=cola[idx].s;var p=cola[idx];habla(p.d?(p.n+". Siguiente: "+(sigNom()||"")):p.n);pita(p.d?520:880,.25);muestra()}
function fin(){clearInterval(tick);habla("¡Hecho! Muy bien. Marca el día como hecho.");pita(990,.6);$("tim").classList.remove("on");try{if(wl)wl.release()}catch(e){}}
var wl=null;
function timer(d){cola=armaCola(d);pausa=false;$("tPau").textContent="Pausa";$("tim").classList.add("on");try{navigator.wakeLock&&navigator.wakeLock.request("screen").then(function(w){wl=w})}catch(e){}
 paso(0);clearInterval(tick);tick=setInterval(function(){if(pausa)return;rest--;if(rest<=3&&rest>0)pita(660,.12);if(rest<=0){paso(idx+1);return}muestra()},1000)}
$("tPau").onclick=function(){pausa=!pausa;this.textContent=pausa?"Seguir":"Pausa";if(pausa)speechSynthesis.cancel()};
$("tSalta").onclick=function(){paso(idx+1)};
$("tCerrar").onclick=function(){clearInterval(tick);speechSynthesis.cancel();$("tim").classList.remove("on")};
// ---------- eventos ----------
$("ruta").onclick=function(e){var r=e.target.dataset.r;if(r){S.ruta=r;guarda();inicio()}};
$("nivel").onclick=function(e){var n=e.target.dataset.n;if(n!=null){S.nivel=+n;guarda();pinta()}};
$("dias").onclick=function(e){var c=e.target.closest(".d");if(c)abre(+c.dataset.d)};
$("volver").onclick=function(e){e.preventDefault();inicio()};
$("tests").oninput=function(e){var k=e.target.dataset.t;if(k){S.tests[k]=e.target.value;guarda()}};
$("pdfs").onclick=function(e){var a=e.target.closest("a");if(a){S.vistos[a.dataset.p]=1;guarda();setTimeout(pinta,300)}};
$("bCert").onclick=function(e){e.preventDefault();if(!$("cert").classList.contains("on"))return;var nm=esc($("nom").value||"");var f=new Date().toLocaleDateString("es-ES",{day:"numeric",month:"long",year:"numeric"});
 var w=window.open("","_blank");w.document.write('<!DOCTYPE html><html lang="es-ES"><head><meta charset="utf-8"><title>Certificado Reto Firme 28</title><link rel="stylesheet" href="'+location.href.replace(/[^/]*$/,"")+'../assets/base.css"><style>@page{size:A4 landscape;margin:0}body{margin:0}.c{width:297mm;height:210mm;display:flex;flex-direction:column;justify-content:center;padding:24mm;-webkit-print-color-adjust:exact;print-color-adjust:exact}h1{font-size:64px}h1 em{font-style:normal;color:#ffb199}.n{font-family:Bricolage Grotesque;font-size:52px;margin:18px 0}</style></head><body><div class="c dark"><span class="kick" style="width:max-content">Certificado</span><h1 style="margin-top:16px">Reto <em>Firme</em> 28</h1><p style="font-size:20px;margin-top:20px">Certificamos que</p><div class="n">'+(nm||"________________")+'</div><p style="font-size:20px">ha completado los 28 días del reto'+(S.ruta==="mama"?" (Ruta Mamá)":" en nivel "+D.niveles[S.nivel].toLowerCase())+'.<br>'+f+'</p></div><script>setTimeout(function(){print()},700)<\/script></body></html>');w.document.close()};
pinta();
})();
