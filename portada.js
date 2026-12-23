(function(){'use strict';
var $=function(i){return document.getElementById(i)},all=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
var pesos=function(n){return'$ '+String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'.')},vigila=function(el,f,op){if('IntersectionObserver'in window)new IntersectionObserver(function(e){f(e[e.length-1].isIntersecting)},op||{}).observe(el);else f(true)};

/* Teléfonos: a cada captura se le arma el cuerpo en capas, para que tenga grosor y espalda de verdad. */
var toca=matchMedia('(hover:none)').matches,d0=new Date(),hora=d0.getHours()+':'+String(d0.getMinutes()).padStart(2,'0');
all('[data-tel]').forEach(function(p){var pt=p.querySelector('.pt'),h='',i,N=toca?4:9,pasoz=toca?11:5;
 h+='<div class="es2" style="transform:translateZ(calc('+(-N*pasoz/2-1)+'*var(--u))) rotateY(180deg)"><i></i><img src="marca/simbolo-negativo.svg" alt=""></div>';
 for(i=0;i<=N;i++)h+='<div class="k'+(i===N||!i?' b':'')+'" style="transform:translateZ(calc('+(i-N/2)*pasoz+'*var(--u)))"></div>';
 [[-3,150,34],[-3,212,62],[-3,288,62],[422,232,100]].forEach(function(b){h+='<div class="bo" style="left:calc('+b[0]+'*var(--u));top:calc('+b[1]+'*var(--u));height:calc('+b[2]+'*var(--u))"></div>'});
 var z='translateZ(calc('+(N*pasoz/2+.5)+'*var(--u)))';h+='<div class="ma" style="transform:'+z+'"></div>';p.insertAdjacentHTML('afterbegin',h);pt.style.transform='translateZ(calc('+(N*pasoz/2+1)+'*var(--u)))';
 p.insertAdjacentHTML('beforeend','<div class="ba" aria-hidden="true" style="transform:translateZ(calc('+(N*pasoz/2+1.5)+'*var(--u)))"><span>'+hora+'</span><svg viewBox="0 0 74 13" fill="currentColor"><path d="M0 9h3v4H0zM5 6.500h3V13H5zM10 3.500h3V13h-3zM15 0h3v13h-3z"/><path d="M31.500 2.500c3 0 5.700 1.200 7.700 3.100l1.500-1.600A13.300 13.300 0 0 0 31.500.3c-3.600 0-6.800 1.400-9.200 3.700l1.500 1.600c2-1.900 4.700-3.100 7.700-3.100zm0 4.600c1.700 0 3.300.700 4.500 1.700l1.600-1.700a8.900 8.900 0 0 0-12.200 0L27 8.800c1.200-1 2.800-1.700 4.500-1.700zm0 4.100-2.200 1 2.200.8 2.200-.8z"/><rect x="48.500" y=".5" width="21" height="12" rx="3.500" fill="none" stroke="currentColor" opacity=".45"/><rect x="50" y="2" width="16" height="9" rx="2.200"/><path d="M71 4.500v4c.9-.300 1.500-1.100 1.500-2s-.600-1.700-1.500-2z" opacity=".5"/></svg></div>')});

/* La app real en los dos teléfonos: aislada, con datos de ejemplo (ver demo-telefono.js). */
var tel={},mano=false,duo=$('duo'),visto=true;
vigila(duo,function(v){visto=v;duo.classList.toggle('fuera',!v);if(!v)all('.tl.uso').forEach(function(t){t.classList.remove('uso')})});
all('.tl').forEach(function(t){var o=tel[t.dataset.q]={el:t,ph:t.querySelector('.ph')};t.insertAdjacentHTML('beforeend','<div class="so"></div>');o.pt=t.querySelector('.pt');
 if(toca){o.pt.insertAdjacentHTML('beforeend','<button class="tap" type="button" aria-label="Usar el teléfono de '+t.dataset.q+'"><span>Tocá para usarla</span></button>');
  o.pt.lastChild.onclick=function(){if(!o.lista)return;mano=true;all('.tl.uso').forEach(function(x){x.classList.remove('uso');x.querySelector('.tap').style.display=''});t.classList.add('uso');this.style.display='none'}}});
document.addEventListener('pointerdown',function(e){if(!e.target.closest('.tl'))all('.tl.uso').forEach(function(x){x.classList.remove('uso')})});
new MutationObserver(function(m){m.forEach(function(x){var b=x.target.querySelector&&x.target.querySelector('.tap');if(b&&!x.target.classList.contains('uso'))b.style.display=''})}).observe(duo,{subtree:true,attributes:true,attributeFilter:['class']});
var manda=function(o,m){m.qr=1;o.fr.contentWindow.postMessage(m,'*')},espera=function(ms){return new Promise(function(f){setTimeout(f,ms)})};
function abre(){fetch('app.html').then(function(r){return r.text()}).then(function(h){
 h=h.replace(/<script src="https:[^>]*><\/script>/,'').replace(/<link rel="manifest"[^>]*>/,'').replace(/env\(safe-area-inset-top\)/g,'50px').replace(/env\(safe-area-inset-bottom\)/g,'20px');
 Object.keys(tel).forEach(function(q){var o=tel[q],f=o.fr=document.createElement('iframe');f.title='Que Rinda en el teléfono de '+q+' (demostración)';f.setAttribute('sandbox','allow-scripts');
  f.srcdoc=h.replace('<script src="config.js">','<script>window.DEMO={quien:"'+q+'"}<\/script><script src="demo-telefono.js"><\/script><script src="config.js">');o.pt.insertBefore(f,o.pt.firstChild)})}).catch(function(){})}
addEventListener('message',function(e){var q=Object.keys(tel).filter(function(k){return tel[k].fr&&tel[k].fr.contentWindow===e.source})[0],m=e.data;if(!q||!m||!m.qr)return;
 var o=tel[q],otro=tel[q==='Ana'?'Diego':'Ana'];
 if(m.t==='mano')mano=true;
 if(m.t==='lista'){if(q==='Diego')manda(o,{t:'toca',sel:'#nav [data-v=v-list]'});o.lista=true;setTimeout(function(){o.pt.querySelector('img').classList.add('va')},q==='Diego'?500:0);if(otro.lista&&!quieto)solo()}
 if(m.t==='cambio'&&otro.lista){var llega=function(){manda(otro,{t:'llega',ev:m.ev,fila:m.fila});if(m.ev!=='INSERT')return;$('av').textContent=pesos(m.fila.monto)+' anotado por '+q+': ya se ve en los dos teléfonos.';
   if(!quieto)otro.ph.animate([{transform:'none'},{transform:'translateZ(-34px) rotateX(3deg)'},{transform:'translateZ(12px)'},{transform:'none'}],{duration:620,easing:'ease-out'})};
  if(m.ev==='INSERT'&&window.monedas){var c=$('cm').getBoundingClientRect(),P=function(x){var b=x.ph.getBoundingClientRect();return[b.left+b.width/2-c.left,b.top+b.height*.45-c.top]};monedas.vuela(P(o),P(otro),llega)}else setTimeout(llega,quieto?0:300)}});
/* tres gastos de muestra; para apenas alguien toca un teléfono */
async function solo(){var L=[['1280','comida'],['450','transp'],['890','rest']],a=tel.Ana,i,k,sig=function(){return!mano};
 var pulsa=async function(s,ms){if(!sig())return;manda(a,{t:'toca',sel:s,dedo:1});await espera(ms)};
 await espera(1500);for(i=0;i<3&&sig();i++){while(!visto&&sig())await espera(600);await pulsa('.hadd.out',1150);for(k of L[i][0])await pulsa('#kp [data-k="'+k+'"]',340);await espera(300);await pulsa('#pcats [data-c='+L[i][1]+']',900);await pulsa('#fok',400);await espera(5200)}}
if(document.readyState==='complete')setTimeout(abre,200);else addEventListener('load',function(){setTimeout(abre,200)});
/* los teléfonos siguen apenas al puntero */
if(!quieto&&matchMedia('(hover:hover)').matches)document.querySelector('.hero').addEventListener('pointermove',function(e){duo.style.setProperty('--tx',((e.clientX/innerWidth-.5)*9).toFixed(1)+'deg');duo.style.setProperty('--ty',((.5-e.clientY/innerHeight)*7).toFixed(1)+'deg')},{passive:true});

/* recorrido: una vuelta completa entre pantalla y pantalla */
var rec=$('rec'),gi=$('gi'),im=all('.pt img',gi),CO=['#ff7a61','#7cc8ee','#00d680','#b9adff'],pend=0;
var gp='',ci=-1;
function gira(){pend=0;var b=rec.getBoundingClientRect(),H=innerHeight;if(gp&&(b.top>H*1.5||b.bottom<-H*.5))return;var p=Math.max(0,Math.min(3,-b.top/H)),n=Math.floor(p),f=p-n,t=Math.max(0,Math.min(1,(f-.22)/.56)),e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,i=Math.min(3,n+(e>=.5?1:0));
 if(quieto)e=0;var g='rotateX(6deg) rotateY('+(-24+(n+e)*360+(f-.5)*0).toFixed(2)+'deg) rotateZ('+(3-Math.sin(e*Math.PI)*8).toFixed(2)+'deg)';if(g!==gp)gi.style.transform=gp=g;if(i!==ci){ci=i;im.forEach(function(x,k){x.classList.toggle('on',k===i)});rec.style.setProperty('--c',CO[i])}}
addEventListener('scroll',function(){if(!pend)pend=requestAnimationFrame(gira)},{passive:true});addEventListener('resize',gira);
var cabe=function(){gi.firstElementChild.style.setProperty('--s',Math.min(.86,(innerHeight-70)/900,innerWidth*.4/430).toFixed(3))};cabe();addEventListener('resize',cabe);gira();

/* el mes en bloques, con la fecha de hoy */
var pl=$('pl'),D=d0.getDate(),T=new Date(d0.getFullYear(),d0.getMonth()+1,0).getDate(),off=(new Date(d0.getFullYear(),d0.getMonth(),1).getDay()+6)%7,cu=[],x,listo=quieto;
for(x=1;x<=T;x++){var c=document.createElement('i');c.innerHTML='<u></u><s></s><b>'+x+'</b>';if(x===1)c.style.gridColumnStart=off+1;c.className=x<D?'p':x===D?'h':'';c.style.setProperty('--e',Math.max(0,x-D)*22+'ms');pl.appendChild(c);cu.push(c)}
function mes(){var a=+$('r1').value,g=+$('r2').value,r=a-g,n=T-D+1,v=r/n;$('o1').textContent=pesos(a);$('o2').textContent=pesos(g);
 $('xh').textContent=r<0?pesos(-r):pesos(v);$('xt').textContent=r<0?'por encima del tope. Hora de conversarlo.':n===1?'para hoy, último día del mes':'por día, durante los '+n+' días que quedan';
 cu.forEach(function(c,i){c.classList.toggle('z',r<0&&i+1>D);c.style.setProperty('--k',i+1<D?.05:listo?Math.max(.04,Math.min(1,.04+Math.sqrt(Math.max(0,v)/6500))):.04)})}
$('r1').oninput=$('r2').oninput=mes;$('r2').value=Math.round(56000*(D-1)/T*.94/500)*500;mes();vigila(pl,function(v){if(v&&!listo){listo=true;mes()}},{threshold:.3});
$('imp').onclick=function(){print()};

/* instalar */
var tabs=all('[role=tab]'),elige=function(x,foco){tabs.forEach(function(k){var s=k===x;k.setAttribute('aria-selected',s);k.tabIndex=s?0:-1;$(k.getAttribute('aria-controls')).hidden=!s});if(foco)x.focus()};
tabs.forEach(function(x,i){x.onclick=function(){elige(x)};x.onkeydown=function(e){var d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();elige(tabs[(i+d+tabs.length)%tabs.length],true)}}});
var u=navigator.userAgent;elige($(/iPhone|iPad/.test(u)?'t-ios':'t-and'));

var p;addEventListener('beforeinstallprompt',function(e){e.preventDefault();p=e;$('pi').hidden=false});
$('ins').onclick=function(){if(p){p.prompt();p=null;$('pi').hidden=true}};
})();
