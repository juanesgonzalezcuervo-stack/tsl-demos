
(function(){
 var KEY='rituel_satiete_v1',NK='rituel_satiete_nom';
 var DAYS=window.RITUEL_DAYS||[];
 function load(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return[]}}
 function save(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
 function show(){
  var h=(location.hash||'#/').replace('#/','')||'accueil';
  document.querySelectorAll('.view').forEach(function(v){v.classList.toggle('on',v.id==='v-'+h)});
  if(!document.querySelector('.view.on')){var a=document.getElementById('v-accueil');if(a)a.classList.add('on');h='accueil'}
  document.querySelectorAll('.top nav a[data-v]').forEach(function(a){a.classList.toggle('on',a.dataset.v===h)});
  window.scrollTo(0,0);
 }
 function refresh(){
  var done=load(),n=done.length;
  document.querySelectorAll('.dayc').forEach(function(el){var k=+el.dataset.n,on=done.indexOf(k)>-1;el.classList.toggle('done',on);el.querySelector('input').checked=on});
  document.querySelectorAll('.bar i').forEach(function(b){b.style.width=Math.round(n/21*100)+'%'});
  document.querySelectorAll('.barl').forEach(function(b){b.textContent=n+' jour'+(n>1?'s':'')+' sur 21'+(n===21?' · bravo !':'')});
  var c=document.getElementById('cert');if(c)c.classList.toggle('on',n===21);
  var nm=document.getElementById('nom'),out=document.getElementById('certnom');
  if(nm&&out){out.textContent=(nm.value||'').trim()||'Ton prénom'}
 }
 document.addEventListener('change',function(ev){
  var t=ev.target;
  if(t.matches&&t.matches('.dayc input')){
   var k=+t.closest('.dayc').dataset.n,a=load(),i=a.indexOf(k);
   if(t.checked&&i<0)a.push(k);if(!t.checked&&i>-1)a.splice(i,1);save(a);refresh();
  }
 });
 document.addEventListener('input',function(ev){
  if(ev.target.id==='nom'){try{localStorage.setItem(NK,ev.target.value)}catch(e){}refresh()}
 });
 document.addEventListener('click',function(ev){
  var t=ev.target.closest&&ev.target.closest('[data-act]');if(!t)return;
  if(t.dataset.act==='print'){document.body.classList.add('printcert');window.print();setTimeout(function(){document.body.classList.remove('printcert')},500)}
  if(t.dataset.act==='reset'){if(confirm('Effacer ta progression ?')){save([]);refresh()}}
 });
 window.addEventListener('hashchange',show);
 document.addEventListener('DOMContentLoaded',function(){
  var nm=document.getElementById('nom');if(nm){try{nm.value=localStorage.getItem(NK)||''}catch(e){}}
  show();refresh();
 });
})();
