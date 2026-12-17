/* Le Rituel Satiété · lógica de la TSL (quiz modelado del embudo ganador, selector del bol, testimonios condicionales). */
(function(){
var $=function(s,c){return (c||document).querySelector(s);}, $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s));};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function track(n,d){try{if(window.fbq)fbq('trackCustom',n,d||{});}catch(e){}}

/* ---------- QUIZ ---------- */
// {N} = prénom. Tipos: name, single, multi, info (texto), flow (tarjeta mecanismo).
var QS=[
 {type:'name',t:"Pour commencer, comment tu t'appelles ?",h:"Ton prénom sert à personnaliser ton résultat."},
 {t:"{N}, quand est-ce que la faim te rattrape le plus ?",h:"Choisis le moment qui te ressemble le plus.",k:"moment",o:[
  ["☕","Le matin, vers 11 h","Le petit-déj est déjà loin","matin"],
  ["🕓","L'après-midi, vers 16 h","Le fameux creux du goûter","aprem"],
  ["🌙","Le soir, après le dîner","Le placard m'appelle","soir"],
  ["🔁","Un peu toute la journée","Je grignote sans vraiment avoir faim","continu"]]},
 {t:"Ton petit-déjeuner, c'est plutôt…",k:"pdj",o:[
  ["☕","Un café et c'est tout","","cafe"],["🥐","Tartines, viennoiserie ou céréales","","sucre"],
  ["🍎","Un yaourt ou un fruit, vite fait","","leger"],["⏭️","Je le saute souvent","","saute"]]},
 {type:'duel',t:"À ton avis, lequel tient le plus longtemps ?",h:"Les deux se préparent en 5 minutes.",o:[
  ["Café et tartines de confiture","Rapide, sucré",0],["Fromage blanc, avoine et pomme","Protéine, fibre, fruit",1]],
  a:"Une protéine et des fibres se digèrent plus lentement qu'un petit-déjeuner surtout sucré. La faim revient plus tard."},
 {type:'info',img:"assets/img/photo-11h.webp",t:"{N}, tu n'es pas seule.",p:"Avoir faim une heure après le petit-déjeuner, c'est l'une des situations les plus courantes. Et le plus souvent, c'est une question de composition du bol, pas de volonté."},
 {t:"Les envies de sucré, chez toi…",k:"sucre",o:[
  ["🍫","Presque tous les jours","",""],["🌙","Surtout le soir","",""],
  ["😮‍💨","Quand je suis fatiguée ou stressée","",""],["🙂","Rarement","",""]]},
 {t:"Qu'est-ce qui te pèse le plus aujourd'hui ?",k:"peine",o:[
  ["🧠","Penser à la nourriture toute la journée","",""],["🌙","Craquer le soir, puis m'en vouloir","",""],
  ["🔁","Recommencer sans arrêt de nouvelles règles","",""],["🌸","Ne plus me sentir bien dans mon corps","",""]]},
 {t:"Qu'as-tu déjà essayé ?",h:"Plusieurs réponses possibles.",multi:true,k:"essais",o:[
  ["📏","Les régimes très stricts","",""],["🔢","Compter les calories","",""],["⏭️","Sauter des repas","",""],
  ["💊","Des compléments ou produits « miracle »","",""],["✨","Rien encore, je commence","",""]]},
 {t:"Qu'est-ce qui t'a fait décrocher la dernière fois ?",k:"abandon",o:[
  ["📋","Trop de règles à suivre","","regles"],["🎂","Un repas de famille ou des vacances","","famille"],
  ["🍽️","La faim, tout simplement","","faim"],["⏰","Le manque de temps","","temps"]]},
 {type:'flow',ic:"🥣",t:"{N}, voilà comment agit le rituel.",p:"Pas de privation : on change d'abord la composition du premier repas.",f:[
  ["Une protéine + une fibre","dans ton bol du matin"],["Un bol qui tient au corps","au lieu d'un sucre rapide"],["Une matinée plus sereine","moins de grignotage"],["Une habitude par jour","pour que ça dure"]]},
 {t:"Combien de temps as-tu le matin ?",k:"temps",o:[
  ["⚡","Moins de 5 minutes","","5"],["⏱️","5 à 10 minutes","","10"],["🧘‍♀️","Plus de 15 minutes","","15"]]},
 {t:"Le matin, tu préfères…",k:"gout",o:[
  ["🍓","Un bol frais et fruité","","frais"],["🍫","Quelque chose de chaud et réconfortant","","chaud"],["🥑","Du salé","","sale"]]},
 {t:"Y a-t-il des aliments que tu évites ?",h:"Ton premier bol en tiendra compte.",multi:true,k:"evite",o:[
  ["🥛","Les produits laitiers","",""],["🥚","Les œufs","",""],["🌰","Les fruits à coque","",""],["✅","Aucun","",""]]},
 {t:"Le midi, tu manges où le plus souvent ?",k:"midi",o:[
  ["🏢","Au bureau ou à la cantine","","bureau"],["🏠","À la maison","","maison"],["🥪","Sur le pouce","","pouce"]]},
 {t:"Et ton sommeil, en ce moment ?",k:"sommeil",o:[
  ["😵","Moins de 6 heures","","court"],["😐","6 à 7 heures","","moyen"],["😴","7 heures ou plus","","bon"]]},
 {t:"Ton quotidien ressemble plutôt à…",k:"rythme",o:[
  ["🏢","Je travaille à l'extérieur","",""],["🏠","Je travaille de chez moi","",""],
  ["👨‍👩‍👧","Je m'occupe de la maison et de la famille","",""],["🏃‍♀️","Un rythme agité et irrégulier","",""]]},
 {t:"Qu'aimerais-tu ressentir en premier ?",h:"Plusieurs réponses possibles.",multi:true,k:"envie",o:[
  ["🥣","Tenir jusqu'au déjeuner sans grignoter","",""],["🌙","Moins d'envies le soir","",""],
  ["⚡","Plus d'énergie dans la journée","",""],["🌸","Me sentir bien dans mon corps","",""],["🧠","Penser moins à la nourriture","",""]]},
 {type:'info',img:"assets/img/photo-midi.webp",t:"Imagine un midi comme celui-ci.",p:"Tu t'assois à table avec de l'appétit, sans être affamée. Tu n'as pas surveillé l'heure de la matinée. C'est ce que le rituel t'aide à construire, un matin après l'autre."},
 {t:"{N}, prête à essayer 7 matins ?",h:"Dernière question pour préparer ton rituel.",k:"engage",o:[
  ["😍","Oui, dès demain matin","",""],["📅","Oui, à partir de ce week-end","",""],["🤔","J'ai encore des doutes, mais je veux voir","",""]]}
];
var PROFILS={
 matin:{t:"la faim de 11 heures",p:"Ton petit-déjeuner ne tient pas jusqu'au déjeuner. Le premier changement à essayer, c'est d'enrichir ton bol du matin.",l:["Commence par la semaine 1 : le mélange du matin","Ajoute une protéine dès le premier repas","Garde une boisson rassasiante du bonus 1 pour les matins pressés"],wk:"matin"},
 aprem:{t:"le creux de l'après-midi",p:"Ton déjeuner ne te porte pas jusqu'au soir. L'assiette satiété et un goûter pensé à l'avance changent tout.",l:["Le mélange du matin pour bien démarrer","La semaine 2 : l'assiette du midi qui tient au corps","Un goûter rassasiant prêt d'avance (bonus 1)"],wk:"aprem"},
 soir:{t:"les envies du soir",p:"La journée se passe bien, puis le soir tout se dérègle. Souvent, c'est la suite d'une journée trop légère en protéines et en fibres.",l:["Un matin plus complet pour une soirée plus calme","La semaine 3 : les envies du soir et le sommeil","Un dessert léger prévu (bonus 2) plutôt qu'un placard ouvert"],wk:"soir"},
 continu:{t:"la faim en continu",p:"Tu grignotes un peu tout le temps, sans vraie faim. Des repas plus rassasiants et des horaires plus réguliers aident à sortir de ce cycle.",l:["Le mélange du matin comme premier repère","Des repas réguliers avec l'assiette satiété","Le carnet de suivi pour repérer tes moments à risque"],wk:"matin"}
};
var Q={i:0,r:{},nom:"",
 n:function(s){if(this.nom)return s.replace(/\{N\}/g,esc(this.nom));s=s.replace(/\{N\}, ?/g,'');return s.charAt(0).toUpperCase()+s.slice(1);},
 start:function(){$('#accueil').style.display='none';$('#offre').style.display='none';$('#quiz').classList.add('on');sticky(false);window.scrollTo(0,0);this.i=0;this.show();track('quiz_start');},
 back:function(){if(this.i>0){this.i--;this.show();}else{$('#quiz').classList.remove('on');$('#accueil').style.display='';$('#offre').style.display='';sticky(true);}},
 show:function(){var q=QS[this.i],self=this,box=$('#qbox'),h;
  $('#qfill').style.width=(this.i/QS.length*100)+'%';
  $('#qnum').textContent=(this.i+1)+' / '+QS.length;
  if(q.type==='name'){
   box.innerHTML='<div class="q"><h2 class="f">'+q.t+'</h2><p class="h">'+q.h+'</p><input class="qin" id="qname" type="text" autocomplete="given-name" maxlength="24" placeholder="Ton prénom" value="'+esc(this.nom)+'"><button class="btn w" id="qnext">Continuer →</button></div>';
   var go=function(){self.nom=$('#qname').value.trim().slice(0,24);self.next();};
   $('#qnext').onclick=go;$('#qname').onkeydown=function(e){if(e.key==='Enter')go();};return;}
  if(q.type==='duel'){
   box.innerHTML='<div class="q"><h2 class="f">'+q.t+'</h2><p class="h">'+q.h+'</p><div class="duel">'+q.o.map(function(o,j){return'<button class="opt" data-j="'+j+'"><span>'+o[0]+'<small>'+o[1]+'</small></span></button>';}).join('')+'</div><div class="rep" role="status"></div></div>';
   $$('.opt',box).forEach(function(b){b.onclick=function(){if($('#qnext'))return;var ok=q.o[+b.dataset.j][2];
    b.classList.add('sel');$$('.opt',box)[1].classList.add('bon');
    var r=$('.rep',box);r.innerHTML='<b>'+(ok?'Exact.':'C\'est le deuxième.')+'</b> '+q.a;r.classList.add('on');
    var n=document.createElement('button');n.className='btn w';n.id='qnext';n.textContent='Je continue →';n.onclick=function(){self.next();};$('.q',box).appendChild(n);};});return;}
  if(q.type==='info'||q.type==='flow'){
   h='<div class="q"><div class="info'+(q.img?' ph2':'')+'">'+(q.img?'<img src="'+q.img+'" alt="" width="820" height="612">':'<div class="ic">'+q.ic+'</div>')+'<h2 class="f">'+this.n(q.t)+'</h2><p>'+q.p+'</p>';
   if(q.type==='flow')h+='<div class="flow">'+q.f.map(function(x,j){return'<div><b>'+(j+1)+'</b><strong>'+x[0]+'</strong><span>'+x[1]+'</span></div>';}).join('')+'</div>';
   box.innerHTML=h+'</div><button class="btn w" id="qnext">Compris, je continue →</button></div>';
   $('#qnext').onclick=function(){self.next();};return;}
  h='<div class="q"><h2 class="f">'+this.n(q.t)+'</h2><p class="h">'+(q.h||'')+'</p>';
  q.o.forEach(function(o,j){h+='<button class="opt" data-j="'+j+'"><span class="e">'+o[0]+'</span><span>'+o[1]+(o[2]?'<small>'+o[2]+'</small>':'')+'</span></button>';});
  if(q.multi)h+='<button class="btn w" id="qnext" style="margin-top:8px">Continuer →</button>';
  box.innerHTML=h+'</div>';
  $$('.opt',box).forEach(function(b){b.onclick=function(){var o=q.o[+b.dataset.j];
   if(q.multi){var rien=/^(Aucun|Rien encore)/;b.classList.toggle('sel');if(b.classList.contains('sel'))$$('.opt.sel',box).forEach(function(x){if(x!==b&&(rien.test(o[1])||rien.test(q.o[+x.dataset.j][1])))x.classList.remove('sel');});}else{$$('.opt',box).forEach(function(x){x.classList.remove('sel');});b.classList.add('sel');self.r[q.k]=o[3]||o[1];setTimeout(function(){self.next();},240);}};});
  if(q.multi)$('#qnext').onclick=function(){self.r[q.k]=$$('.opt.sel',box).map(function(b){return q.o[+b.dataset.j][1];});self.next();};
 },
 next:function(){this.i++;window.scrollTo(0,0);if(this.i<QS.length)this.show();else this.load();},
 load:function(){$('#qfill').style.width='100%';$('#qnum').textContent='';
  var steps=["Lecture de tes moments de faim","Analyse de ton petit-déjeuner","Choix de ton point de départ","Choix de ton premier bol","Préparation de ton rituel de 21 jours"];
  $('#qbox').innerHTML='<div class="load"><div class="ring"></div><h2 class="f" style="font-size:1.7rem">'+(this.nom?esc(this.nom)+', on':'On')+' prépare ton rituel…</h2><div class="lbar"><i id="lb"></i></div><ul>'+steps.map(function(s){return'<li>'+s+'</li>';}).join('')+'</ul></div>';
  var lis=$$('.load li'),k=0,self=this;
  var t=setInterval(function(){if(k<lis.length){lis[k++].classList.add('ok');$('#lb').style.width=(k/lis.length*100)+'%';}else{clearInterval(t);setTimeout(function(){self.result();},350);}},700);},
 result:function(){var p=PROFILS[this.r.moment]||PROFILS.matin, nom=this.nom;
  $('#rTitre').innerHTML=(nom?esc(nom)+', ton':'Ton')+' profil : <em>'+p.t+'</em>';
  $('#rTexte').textContent=p.p;
  var l=p.l.slice();
  if(this.r.temps==='5')l.push("Version express : ton bol préparé la veille, prêt en 2 minutes");
  if(this.r.sommeil==='court')l.push("Un point à soigner : le sommeil (semaine 3 du programme)");
  $('#rListe').innerHTML=l.map(function(x){return'<li>'+esc(x)+'</li>';}).join('');
  premierBol(this.r,nom);
  $$('[data-wk]').forEach(function(w){w.classList.toggle('me',w.dataset.wk===p.wk);});
  $$('[data-nom]').forEach(function(e){e.textContent=nom?nom+', ton':'Ton';});
  $('#quiz').classList.remove('on');$('#accueil').style.display='none';$('#offre').style.display='';$('#offre').classList.add('on','done');
  toCheckoutSticky();window.scrollTo(0,0);reveal();track('quiz_done',{profil:this.r.moment||'matin'});}
};

/* ---------- Primer bol: receta real del guía según tiempo, gusto y alimentos evitados ---------- */
var ING={
 lun:["150 g de fromage blanc nature","30 g de flocons d'avoine","80 g de pomme râpée","1 c. à c. de cannelle","10 g de noix"],
 mar:["150 g de yaourt grec nature","12 g de graines de chia","80 g de compote sans sucre ajouté","15 g d'amandes effilées","1 pincée de cannelle"],
 mer:["120 g de skyr ou de fromage blanc","100 ml de lait ou de boisson végétale","35 g de flocons d'avoine","60 g de myrtilles","1 c. à c. de purée d'amande"],
 jeu:["2 œufs","1 tranche de pain complet aux graines","½ petit avocat","1 tomate","1 c. à c. d'huile d'olive"],
 ven:["40 g de flocons d'avoine","200 ml de lait ou de boisson végétale","½ banane mûre","1 c. à c. de cacao non sucré","100 g de fromage blanc","10 g de noisettes"],
 sam:["150 g de yaourt grec nature","1 poire mûre","10 g de graines de lin moulues","20 g de flocons d'avoine","10 g de noix"],
 dim:["1 banane mûre","2 œufs","40 g de flocons d'avoine","1 c. à c. de cannelle","80 g de fromage blanc","50 g de fruits rouges"]};
var REP={regles:"Cette fois, il n'y a qu'une règle : une protéine, une fibre, un fruit ou un bon gras.",
 famille:"Cette fois, pas d'assiette à part : les repas de la semaine 2 sont pour toute la table.",
 faim:"Cette fois, tu commences par un bol qui cale, au lieu de manger moins.",
 temps:"Cette fois, la plupart des bols prennent 5 minutes, et certains se préparent la veille."};
function premierBol(r,nom){
 var ev=(r.evite||[]).join('|'),lait=/laitiers/.test(ev),oeuf=/œufs/.test(ev),noix=/coque/.test(ev),note='',k;
 if(lait&&oeuf){k='mer';note="Remplace le skyr par une alternative au soja nature et prends une boisson végétale.";}
 else if(lait)k='jeu';
 else{var L=r.gout==='sale'?['jeu']:r.gout==='chaud'?(r.temps==='5'?[]:r.temps==='15'?['dim','ven']:['ven']):[];
  L=L.concat(r.temps==='5'?['mer','lun']:r.temps==='15'?['sam','lun']:['lun','mar']);
  k=L.filter(function(x){return!(oeuf&&(x==='jeu'||x==='dim'));})[0];}
 if(noix&&k!=='jeu'&&k!=='dim')note+=(note?' ':'')+"Remplace les fruits à coque par une cuillère de graines de lin ou de chia.";
 var R=REC[k],b=$('#rBol');
 var ph={lun:'photo-bol',mer:'photo-bocaux'}[k];b.classList.toggle('np',!ph);b.innerHTML=(ph?'<img src="assets/img/'+ph+'.webp" alt="" width="700" height="700">':'')+'<div class="rb"><span class="lab2">Ton premier bol · '+R[3]+'</span><h3>'+R[1]+'</h3><ul>'+ING[k].map(function(x){return'<li>'+x+'</li>';}).join('')+'</ul>'+(note?'<p class="nt">'+note+'</p>':'')+(ev&&!/Aucun/.test(ev)?'<p class="nt">Allergie : vérifie toujours les étiquettes.</p>':'')+'<p class="nt">La préparation et les 6 autres matins sont dans ton guide.</p></div>';
 var d=$('#rDit');var AB={regles:'trop de règles à suivre',famille:'un repas de famille ou des vacances',faim:'la faim',temps:'le manque de temps'};d.innerHTML=AB[r.abandon]?'<b>Ce qui t\'a fait décrocher : '+AB[r.abandon]+'.</b>'+REP[r.abandon]:'';d.style.display=AB[r.abandon]?'':'none';
 try{localStorage.setItem('rs_test',JSON.stringify({nom:nom,abandon:r.abandon||'',bol:R[1],midi:r.midi||'',moment:r.moment||''}));}catch(e){}
 pourToi();}
// une ligne dans le choix du pack, selon les réponses
function pourToi(){var s=document.querySelector('.tr');if(!s)return;var d;try{d=JSON.parse(localStorage.getItem('rs_test'));}catch(e){}if(!d)return;
 var p=document.getElementById('pourtoi');if(!p){p=document.createElement('p');p.id='pourtoi';s.parentNode.parentNode.insertBefore(p,s.parentNode);}
 p.textContent=(d.nom?d.nom+', d':'D')+"'après ton test : "+(d.abandon==='famille'?"« Le Rituel en famille » répond à ce qui t'a fait décrocher.":d.abandon==='temps'||d.midi==='maison'?"« Le Batch du dimanche » te fera gagner du temps en semaine.":"« 15 encas qui calent » t'aidera aux moments où la faim te rattrape.");}

/* ---------- CTA fijo ---------- */
function sticky(on){$('#sticky').classList.toggle('on',!!on);}
function toCheckoutSticky(){var s=$('#sticky');
 var u=(window.RS||{}).CHECKOUT_URL||'#';
 s.innerHTML='<a class="btn" data-checkout href="'+esc(u)+'">Je commence mon rituel · <span>'+esc((window.RS||{}).PRECIO||'')+'</span></a>';
 sticky(false);
 var tgt=$('.res .plan .btn');
 if('IntersectionObserver' in window&&tgt){new IntersectionObserver(function(es){es.forEach(function(e){sticky(!e.isIntersecting&&e.boundingClientRect.top<0);});}).observe(tgt);}else sticky(true);}
// En la portada: aparece tras dejar atrás el botón del hero
(function(){var hb=$('.hero .btn');if(!hb||!('IntersectionObserver' in window))return;
 new IntersectionObserver(function(es){es.forEach(function(e){if($('#accueil').style.display!=='none')sticky(!e.isIntersecting&&e.boundingClientRect.top<0);});}).observe(hb);})();

/* ---------- Reveal ---------- */
function reveal(){var els=$$('.reveal:not(.in)');if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');});return;}
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12,rootMargin:'0px 0px -6% 0px'});els.forEach(function(e){io.observe(e);});}

/* ---------- Compone tu bol (recetas reales del guía) ---------- */
var REC={
 lun:["Lundi","Le bol Pomme-Cannelle","Le classique du rituel","5 min","Protéine du fromage blanc, fibres de l'avoine et de la pomme avec sa peau, bon gras des noix : les trois cases sont cochées."],
 mar:["Mardi","Le bol Chia-Compote","Crémeux et rassasiant","5 min","Le chia apporte des fibres qui gonflent dans le bol, le yaourt grec une belle portion de protéines, les amandes un bon gras croquant."],
 mer:["Mercredi","L'overnight Myrtilles","Préparé la veille, prêt au réveil","5 min + une nuit","La nuit au frais ramollit les fibres de l'avoine, le skyr apporte les protéines, la purée d'amande le bon gras."],
 jeu:["Jeudi","Le mélange salé Œuf-Avocat","Pour celles qui préfèrent le salé","10 min","Les œufs sont la protéine, le pain complet aux graines la fibre, l'avocat et l'huile d'olive les bons gras."],
 ven:["Vendredi","Le porridge Banane-Cacao","Chaud, réconfortant, sans sucre ajouté","10 min","Les flocons d'avoine apportent les fibres, le fromage blanc ajouté à la fin les protéines, la banane mûre suffit à sucrer."],
 sam:["Samedi","Le bol Poire-Lin croustillant","Pour un petit-déjeuner de week-end","8 min","Le croquant des flocons toastés incite à mastiquer, et les fibres de la poire, du lin et de l'avoine soutiennent la satiété."],
 dim:["Dimanche","Les pancakes Satiété","Le petit-déjeuner plaisir du dimanche","15 min","Œufs et fromage blanc pour les protéines, avoine et fruits pour les fibres : un petit-déjeuner gourmand qui cale."]
};
var D={p:'fb',f:'av',x:'po'};
function pick(){var p=D.p,f=D.f,x=D.x;
 if(p==='oe'&&x==='ba')return'dim'; if(p==='oe'||x==='ad'||f==='pc')return'jeu';
 if(f==='ch')return'mar'; if(f==='li')return'sam'; if(x==='my')return p==='sk'?'mer':'mer';
 if(x==='ba')return'ven'; if(p==='sk')return'mer'; return'lun';}
function renderDemo(){var r=REC[pick()],o=$('#dOut');if(!o)return;
 $('#dJ').textContent=r[0]+' · dans le guide';$('#dN').textContent=r[1];$('#dT').textContent=r[2];$('#dTm').textContent=r[3];$('#dP').textContent=r[4];
 o.classList.remove('pop');void o.offsetWidth;o.classList.add('pop');}
$$('#demo .chips').forEach(function(g){g.addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;
 $$('.chip',g).forEach(function(c){c.classList.remove('on');});b.classList.add('on');D[g.dataset.g]=b.dataset.v;renderDemo();track('demo_bol');});});
renderDemo();

/* ---------- Testimonios (solo si hay datos reales) ---------- */
(function(){var T=window.RS_TEMOIGNAGES||[];if(!T.length)return;
 function av(t,c){return t.photo?'<img class="'+(c||'av')+'" src="'+esc(t.photo)+'" alt="" width="80" height="80" loading="lazy">':'<i class="'+(c||'av')+'">'+esc((t.prenom||'?').charAt(0))+'</i>';}
 var wave='<span class="wave">'+[6,12,18,9,15,22,11,7,16,20,13,8,17,10,6,14,19,9,12,7].map(function(h){return'<i style="height:'+h+'px"></i>';}).join('')+'</span>';
 function msg(m){var cls='b '+(m.de==='nous'?'nous':'elle'),tk=m.de==='nous'?'<span class="tk">✓✓</span>':'',in_='';
  if(m.voix)in_='<span class="voix"><span class="play">▶</span>'+wave+'<span class="dur">'+esc(m.voix)+'</span></span>';
  else if(m.img)in_='<img class="bimg" src="'+esc(m.img)+'" alt="Photo envoyée" loading="lazy">';
  else in_=esc(m.t);
  return'<div class="'+cls+(m.img?' bi':'')+'">'+in_+'<span class="tm">'+esc(m.h)+tk+'</span></div>';}
 var dms=T.filter(function(t){return t.type==='dm'||!t.type;}),cards=T.filter(function(t){return t.type==='card';}),photos=T.filter(function(t){return t.type==='photo';});
 $('#dms').innerHTML=dms.map(function(t){
  if(!t.msgs)t.msgs=[{de:'elle',h:'',t:t.texte||''}];
  return'<div class="chatphone"><div class="cph">'+av(t)+'<div><b>'+esc(t.prenom)+'</b><small>'+esc(t.lieu||'')+' · en ligne</small></div></div><div class="cbody">'+t.msgs.map(function(m,k){var h=msg(m);return (k===t.msgs.length-1&&t.reaction)?h.replace(/<\/div>$/,'<span class="react">'+esc(t.reaction)+'</span></div>'):h;}).join('')+'</div></div>';}).join('');
 $('#tcards').innerHTML=cards.map(function(t){return'<figure class="tcard">'+av(t,'tav')+'<div class="st">★★★★★</div><blockquote>« '+esc(t.t)+' »</blockquote><figcaption><b>'+esc(t.prenom)+'</b> · '+esc(t.lieu||'')+(t.jour?'<span class="jr">'+esc(t.jour)+'</span>':'')+'</figcaption></figure>';}).join('')+
  photos.map(function(t){return'<figure class="tphoto"><img src="'+esc(t.img)+'" alt="Photo partagée par '+esc(t.prenom)+'" loading="lazy"><figcaption><span>'+esc(t.t)+'</span><b>'+esc(t.prenom)+' · '+esc(t.lieu||'')+'</b></figcaption></figure>';}).join('');
 var withP=T.filter(function(t){return t.photo;});
 if(withP.length>2)$('#avrow').innerHTML='<span class="stk">'+withP.slice(0,6).map(function(t){return av(t,'sa');}).join('')+'</span><span class="avt"><b>★★★★★</b> Elles ont commencé leur rituel</span>';
 $('#temoignages').classList.add('on');})();

/* ---------- Eventos ---------- */
document.addEventListener('click',function(e){
 if(e.target.closest('[data-start]')){e.preventDefault();Q.start();return;}
 if(e.target.closest('[data-checkout]'))track('InitiateCheckout');});
$('#qback').onclick=function(){Q.back();};
reveal();
if(location.hash==='#offre'){Q.r.moment='matin';Q.result();}
})();

/* Tilt de los mockups + contador del total */
(function(){
 var $=function(s,c){return (c||document).querySelector(s);}, $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s));};
 $$('[data-tilt]').forEach(function(st){var bs=$$('.book',st),gs=$$('.gloss',st);
  function set(x,y){bs.forEach(function(b){b.style.setProperty('--ry',(x*16)+'deg');b.style.setProperty('--rx',(-y*10)+'deg');});gs.forEach(function(g){g.style.setProperty('--gx',(x*60)+'deg');});}
  st.addEventListener('pointermove',function(e){var r=st.getBoundingClientRect();set((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5);});
  st.addEventListener('pointerleave',function(){set(0,0);});});
 var c=$('[data-count]');if(!c||!('IntersectionObserver' in window))return;
 var io=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;io.disconnect();var n=+c.dataset.count,t0=performance.now();
  (function f(t){var k=Math.min(1,(t-t0)/1100);c.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f);})(t0);},{threshold:.6});io.observe(c);
})();
