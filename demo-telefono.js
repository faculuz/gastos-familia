/* Corre SOLO adentro de los teléfonos de la portada: la app real, aislada, con datos inventados y sin conexión con la base.
   Reemplaza el almacenamiento y Supabase por versiones en memoria; lo que se anota acá se le avisa a la portada, que se lo pasa al otro teléfono. */
(function(){'use strict';
var Q=window.DEMO||{quien:'Ana'},mem={},avisa=function(m){parent.postMessage(Object.assign({qr:1,quien:Q.quien},m),'*')};
/* aislada no hay service worker: se saca para que la app no lo pida */
try{delete Navigator.prototype.serviceWorker}catch(e){}
Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:function(k){return k in mem?mem[k]:null},setItem:function(k,v){mem[k]=String(v)},removeItem:function(k){delete mem[k]},clear:function(){mem={}}}});
mem['gf.tour']='1';mem['gf.ui']='{"theme":"light","tv":1}';mem['gf.yo.f1']=JSON.stringify(Q.quien);if(!Q.sinFamilia)mem['gf.fam']='"f1"';
var F={id:'f1',nombre:'la familia de Ana',codigo:'K7MPQ4RT2X',ajustes:{miembros:['Ana','Diego'],presu:{comida:22000,rest:5000,facturas:10000,coche:6000,salud:3000,casa:10000}}};
/* seis meses de movimientos; los del mes actual se acomodan entre el 1 y hoy */
var filas={},P=function(n){return String(n).padStart(2,'0')},n=0,hoy=new Date(),K=['comida','rest','facturas','coche','salud','casa','hijos','transp'],A=[14200,3900,6800,5200,1800,7920,3100,1400],N=['Feria y súper','Pizza del viernes','UTE y Antel','Nafta','Farmacia','Alquiler','Cuadernos','STM'];
function pon(d,t,c,m,q,nota,mo){var x=new Date(hoy.getFullYear(),hoy.getMonth()-mo,1),dia=mo?d:1+Math.round((d-1)*(hoy.getDate()-1)/20);
 var id='demo'+P(n++);filas[id]={id:id,familia_id:'f1',tipo:t,monto:m,monto_destino:null,moneda:'UYU',categoria:c,cuenta:'efectivo',cuenta_destino:null,quien:q,fecha:x.getFullYear()+'-'+P(x.getMonth()+1)+'-'+P(dia),nota:nota,creado:'2026-01-01T00:00:00Z',editado:null}}
for(var mo=0;mo<6;mo++){pon(1,'ingreso','sueldo',46000,'Ana','',mo);pon(2,'ingreso','sueldo',31000,'Diego','',mo);
 K.forEach(function(k,i){pon(3+i*2,'gasto',k,Math.round(A[i]*(1+((mo*7+i*3)%5-2)/12)/10)*10,i%2?'Ana':'Diego',N[i],mo);if(i<3)pon(4+i*2,'gasto',k,Math.round(A[i]*.4/10)*10,i%2?'Diego':'Ana','',mo)})}
var oyen=[],listo=false;
function consulta(t){var q={t:t},o={};['order','limit','eq','gte','gt','in'].forEach(function(k){o[k]=function(a,b){if(k==='eq'&&a==='id')q.id=b;return o}});
 o.select=function(_,x){q.head=x&&x.head;return o};o.range=function(a){q.desde=a;return o};o.maybeSingle=function(){q.una=1;return o};
 o.upsert=function(m){[].concat(m).forEach(function(f){filas[f.id]=f;avisa({t:'cambio',ev:'INSERT',fila:f})});return Promise.resolve({error:null})};
 o.update=function(x){if(x.ajustes)F.ajustes=x.ajustes;return o};o['delete']=function(){q.borra=1;return o};
 o.then=function(f,g){var r;if(q.borra){delete filas[q.id];avisa({t:'cambio',ev:'DELETE',fila:{id:q.id}});r={error:null}}
  else if(t==='familia_usuarios')r={data:Q.sinFamilia?[]:[{familia_id:'f1',familias:F}]};else if(t==='familias')r={data:F};
  else r=q.head?{count:Object.keys(filas).length}:{data:q.desde?[]:Object.keys(filas).map(function(k){return filas[k]})};return Promise.resolve(r).then(f,g)};return o}
window.supabase={createClient:function(){return{from:consulta,rpc:function(){return Promise.resolve({data:F,error:null})},removeChannel:function(){},
 channel:function(){var c={on:function(_,op,f){oyen.push([op.table,f]);return c},subscribe:function(f){setTimeout(function(){f('SUBSCRIBED')},10);return c}};return c},
 auth:{signOut:function(){return Promise.resolve()},onAuthStateChange:function(f){setTimeout(function(){f('INITIAL_SESSION',{user:{id:Q.quien,email:Q.quien.toLowerCase()+'@ejemplo.com'}})},10)}}}}};
/* dedo que toca solo, para la demostración */
function toque(x,y){var d=document.createElement('div');d.style.cssText='position:fixed;z-index:9999;pointer-events:none;width:54px;height:54px;border-radius:50%;background:#0d1b3e4d;box-shadow:0 0 0 2px #fff,0 6px 18px #0d1b3e66;left:'+(x-27)+'px;top:'+(y-27)+'px';
 (document.querySelector('dialog[open]')||document.body).appendChild(d);d.animate([{transform:'scale(1.5)',opacity:0},{transform:'scale(1)',opacity:1,offset:.35},{transform:'scale(.82)',opacity:1,offset:.55},{transform:'scale(1.15)',opacity:0}],{duration:620,easing:'ease-out'}).onfinish=function(){d.remove()}}
addEventListener('message',function(e){if(e.source!==parent||!e.data||!e.data.qr)return;var m=e.data;
 if(m.t==='llega'){if(m.ev==='DELETE')delete filas[m.fila.id];else filas[m.fila.id]=m.fila;oyen.forEach(function(o){if(o[0]==='movimientos')o[1]({eventType:m.ev,new:m.ev==='DELETE'?{}:m.fila,old:{id:m.fila.id}})})}
 if(m.t==='toca'){var el=[].filter.call(document.querySelectorAll(m.sel),function(x){return x.getClientRects().length})[0];if(!el)return;var r=el.getBoundingClientRect();if(m.dedo)toque(r.left+r.width/2,r.top+r.height/2);setTimeout(function(){el.click()},m.dedo?300:0)}});
addEventListener('pointerdown',function(e){if(e.isTrusted)avisa({t:'mano'})},true);
addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a)e.preventDefault()},true);
addEventListener('load',function(){var i=0,w=setInterval(function(){if(document.querySelector('.hadd')&&document.body&&!document.querySelector('#splash:not(.bye)')||++i>40){clearInterval(w);avisa({t:'lista'})}},100)});
})();
