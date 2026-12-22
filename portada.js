(function(){'use strict';
var $=function(i){return document.getElementById(i)},all=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Dos teléfonos conectados. Datos inventados; el orden de colores es el de las categorías de la app. */
var CAT=[['Comida','#e8508a',17510],['Restaurantes','#2fb5a3',5790],['Facturas','#e5a800',8950],['Coche','#64748b',6070],['Salud','#e5484d',1800],['Casa','#3aa7d9',7920]];
var MV=[['Cuadernos','Diego',3360,'#f28c38'],['Alquiler','Ana',7920,'#3aa7d9'],['Farmacia','Diego',1800,'#e5484d']];
var pesos=function(n){return'$ '+String(n).replace(/\B(?=(\d{3})+$)/g,'.')};
var fos=all('.fo').map(function(el){var f={el:el,q:el.dataset.q,s:CAT.map(function(c){return c[2]})};
 el.querySelector('svg').innerHTML=CAT.map(function(c){return'<circle cx="50" cy="50" r="42" pathLength="100" stroke="'+c[1]+'"/>'}).join('');
 MV.forEach(function(m){el.querySelector('.mv').appendChild(fila(m))});return f});
function fila(m){var li=document.createElement('li');li.innerHTML='<i aria-hidden="true" style="background:'+m[3]+'"></i><span></span><b></b>';li.firstChild.textContent=m[0][0];
 var s=li.children[1];s.textContent=m[0];var q=document.createElement('small');q.style.display='block';q.textContent=m[1]+(m[4]?', recién':'');s.appendChild(q);li.lastChild.textContent=pesos(m[2]);return li}
function pinta(f){var t=f.s.reduce(function(a,b){return a+b},0),o=0;all('circle',f.el).forEach(function(c,i){var p=f.s[i]/t*100;c.style.strokeDasharray=Math.max(p-1.2,0)+' 200';c.style.strokeDashoffset=-o;o+=p});f.el.querySelector('.don b').textContent=pesos(t)}
function entra(f,m,c){f.s[c]+=m[2];pinta(f);var u=f.el.querySelector('.mv'),li=fila(m);li.className='nw';u.insertBefore(li,u.firstChild);while(u.children.length>4)u.removeChild(u.lastChild)}
function anota(b){var q=b.closest('.fo').dataset.q,c=+b.dataset.c,m=[b.dataset.n,q,+b.dataset.m,CAT[c][1],1];
 fos.forEach(function(f){f.q===q?entra(f,m,c):setTimeout(function(){entra(f,m,c)},quieto?0:450)});return m}
fos.forEach(pinta);var tocado=false;
all('.ap button').forEach(function(b){b.onclick=function(){tocado=true;var m=anota(b);$('av').textContent=m[0]+', '+pesos(m[2])+': anotado por '+m[1]+' y visible en los dos teléfonos.'}});
if(!quieto)setTimeout(function(){if(!tocado)anota(document.querySelector('.ap button'))},1800);

/* video */
var v=$('vid'),b=$('vb'),t=function(){b.textContent=v.paused?'Ver la demostración':'Pausar'};
b.onclick=function(){v.paused?v.play():v.pause()};v.onplay=v.onpause=t;
if('IntersectionObserver'in window&&!quieto){var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();v.play().catch(function(){})}},{threshold:.5});o.observe(v)}
$('imp').onclick=function(){print()};

/* instalar */
var tabs=all('[role=tab]'),elige=function(x,foco){tabs.forEach(function(k){var s=k===x;k.setAttribute('aria-selected',s);k.tabIndex=s?0:-1;$(k.getAttribute('aria-controls')).hidden=!s});if(foco)x.focus()};
tabs.forEach(function(x,i){x.onclick=function(){elige(x)};x.onkeydown=function(e){var d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();elige(tabs[(i+d+tabs.length)%tabs.length],true)}}});
var u=navigator.userAgent;elige($(/iPhone|iPad/.test(u)?'t-ios':'t-and'));

var p;addEventListener('beforeinstallprompt',function(e){e.preventDefault();p=e;$('pi').hidden=false});
$('ins').onclick=function(){if(p){p.prompt();p=null;$('pi').hidden=true}};
})();
