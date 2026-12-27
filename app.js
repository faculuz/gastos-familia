{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* íconos propios (trazo) */
const IC={up:'M3 17l6-6 4 4 8-8M15 7h6v6',down:'M3 7l6 6 4-4 8 8M15 17h6v-6',menu:'M4 7h16M4 12h16M4 17h16',search:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',target:'M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 12h.01M12 12l7-7M16.5 4.5V7.5h3',chevr:'M9 6l6 6-6 6',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',check:'M5 12.5l4.5 4.5L19 7',trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6',home:'M3 11l9-7 9 7M5 9.5V20h5v-6h4v6h5V9.5',list:'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',chart:'M5 20V11M11 20V5M17 20v-8M3 20h18',help:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01',repeat:'M17 2l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3',upload:'M12 15V4M7 9l5-5 5 5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',download:'M12 4v11M7 10l5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',swap:'M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7',plus:'M12 5v14M5 12h14',minus:'M5 12h14',x:'M6 6l12 12M18 6 6 18',chev:'M6 9l6 6 6-6',back:'M15 5l-7 7 7 7',
cart:'M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L20.5 8H6.2M10 20.5h.01M17 20.5h.01',fork:'M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 21V3c-2 1.5-3 4-3 7v3h3',receipt:'M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21zM9 8h6M9 12h6M9 16h3',bolt:'M13 3 5 14h6l-1 7 8-11h-6z',car:'M3 16v-3l2-5a2 2 0 0 1 1.9-1.3h10.2A2 2 0 0 1 19 8l2 5v3zM5 16v2.5h3V16M16 16v2.5h3V16M7 12.5h.01M17 12.5h.01',health:'M12 20s-8-4.5-8-10.5A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.5C20 15.5 12 20 12 20zM12 10v5M9.5 12.5h5',house:'M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-6h4v6',gift:'M4 9h16v4H4zM5 13v8h14v-8M12 9v12M12 9C9 9 7.5 7.8 7.5 6.3A1.8 1.8 0 0 1 12 6zm0 0c3 0 4.5-1.2 4.5-2.7A1.8 1.8 0 0 0 12 6z',hand:'M12 12s-4.5-2.7-4.5-5.8A2.4 2.4 0 0 1 12 5a2.4 2.4 0 0 1 4.5 1.2C16.5 9.3 12 12 12 12zM3 15h4l3 1h4a1.5 1.5 0 0 1 0 3H8.5M3 21h11l6.5-3.6a1.5 1.5 0 0 0-1.3-2.7L15 16.5',kid:'M12 3v8h8a8 8 0 0 0-8-8zM4 11h16a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6zM1.5 8H3l1 3M6.5 20.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M14.5 20.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0',book:'M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v14',shirt:'M8 3 3 6l2 4 3-1v12h8V9l3 1 2-4-5-3a4 4 0 0 1-8 0z',bus:'M5 4h14v13H5zM5 11h14M8 20v-3M16 20v-3M8 14.2h.01M16 14.2h.01',brush:'M10 3h4M12 3v3M9.5 6h5v2.2A3.5 3.5 0 0 1 18 11.6V19a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-7.4a3.5 3.5 0 0 1 3.5-3.4zM9 14.5h6M14 3h2',scissors:'M6 4.5a2.5 2.5 0 1 0 .01 0zM6 14.5a2.5 2.5 0 1 0 .01 0zM8.2 8.2 20 18M8.2 15.8 20 6',star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',phone:'M8 3h8v18H8zM11 18h2',paw:'M7 8.5a1.6 2 0 1 0 .01 0zM12 6a1.6 2 0 1 0 .01 0zM17 8.5a1.6 2 0 1 0 .01 0zM12 13c-3 0-5 3-5 5 0 1.5 1.5 2 2.5 2 1 0 1.5-.5 2.5-.5s1.5.5 2.5.5c1 0 2.5-.5 2.5-2 0-2-2-5-5-5z',dots:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',coins:'M9 5.5a6 6 0 1 0 .01 0zM9 8.5v6M15.5 6a6 6 0 0 1 0 11.5',cash:'M3 7h18v10H3zM12 9.5a2.5 2.5 0 1 0 .01 0zM6 10v4M18 10v4',bank:'M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18',wallet:'M3 7h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l12-3v3M16 13.5h.01',card:'M3 6h18v12H3zM3 10h18M7 15h3',piggy:'M5 11a7 6 0 0 1 13-2h2v4l-2 1v3h-3v-2H9v2H6v-3a6 6 0 0 1-1-3zM15 10h.01',tag:'M3 12V4h8l10 10-8 8zM7.5 8h.01',users:'M9 4.5a3 3 0 1 0 .01 0zM3 20c.7-3.4 3-5.3 6-5.3s5.3 1.9 6 5.3M16 4.7a3 3 0 0 1 0 5.8M18 14.9c1.8.6 2.9 2.2 3.3 5.1',gear:'M12 9a3 3 0 1 0 .01 0zM12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1'};
$('#defs').innerHTML=Object.entries(IC).map(([k,d])=>`<symbol id="i-${k}" viewBox="0 0 24 24"><path d="${d}"/></symbol>`).join('');
const icon=(k,cls='i')=>`<svg class="${cls}"><use href="#i-${IC[k]?k:'dots'}"/></svg>`;
const CAT_ICONS=['cart','fork','receipt','bolt','car','bus','health','house','gift','hand','kid','book','shirt','brush','scissors','star','phone','paw','coins','tag','piggy','dots','plus'];
const ACC_ICONS=['cash','bank','wallet','card','piggy','hand','coins'];
const COLS=['#e8508a','#f28c38','#e5a800','#3aa7d9','#7a6cf0','#00a86b','#e5484d','#9a6b4f','#2fb5a3','#5b7bd5','#c05bd1','#6b8e23','#64748b','#0f3d2e'];
const mk=a=>a.map(([id,n,i,c])=>({id,n,i,c}));
const DEF={moneda:'UYU',miembros:['Yo'],
 gasto:mk([['comida','Comida','cart','#e8508a'],['rest','Restaurantes','fork','#2fb5a3'],['facturas','Facturas','receipt','#e5a800'],['coche','Coche','car','#64748b'],['salud','Salud','health','#e5484d'],['casa','Casa','house','#3aa7d9'],['regalos','Regalos','gift','#c05bd1'],['ofrenda','Ofrenda','hand','#5b7bd5'],['hijos','Hijos','kid','#f28c38'],['educ','Educación','book','#7a6cf0'],['ropa','Ropa','shirt','#9a6b4f'],['transp','Transporte','bus','#6b8e23'],['higiene','Higiene','brush','#00a86b'],['otros','Otros','dots','#0f3d2e']]),
 ingreso:mk([['sueldo','Sueldo','coins','#00a86b'],['ofrenda_i','Ofrenda','hand','#5b7bd5'],['otros_i','Otros ingresos','plus','#2fb5a3']]),
 cuentas:[{id:'efectivo',n:'Efectivo',i:'cash',mon:'UYU',ini:0}]};
const CFG=window.GASTOS_CONFIG||{};
const hasCloud=!!(CFG.supabaseUrl&&CFG.supabaseKey&&window.supabase);
let sb=null,mode='local',fam=null,me=null,chan=null,flushing=false,authSettled=false;
let movs={},cfg=structuredClone(DEF),outbox=[],month=null;
const ui={t:'gasto',g:'dia',f:'todo',acct:null,open:{},lastMem:null,theme:'light'};

/* utilidades */
const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const key=()=>mode==='cloud'&&fam?'gf.nube.'+fam.id:'gf.local';
const persist=()=>lsSet(key(),{movs,cfg,outbox,fam:mode==='cloud'?fam:null});
const restore=()=>{const o=lsGet(key(),null);movs=o?.movs||{};cfg=normCfg(o?.cfg);outbox=o?.outbox||[]};
const saveUi=()=>lsSet('gf.ui',{g:ui.g,acct:ui.acct,lastMem:ui.lastMem,theme:ui.theme,tv:1});
const pad=n=>String(n).padStart(2,'0');
const dkey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>dkey(new Date());
const pdate=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d||1)};
const mshift=(k,n)=>{const d=pdate(k+'-01');d.setMonth(d.getMonth()+n);return d.getFullYear()+'-'+pad(d.getMonth()+1)};
const mname=(k,long)=>pdate(k+'-01').toLocaleDateString('es-UY',long?{month:'long',year:'numeric'}:{month:'long'});
const fmt=(n,c)=>{const neg=n<0,a=Math.abs(n),s=a.toLocaleString('es-UY',{maximumFractionDigits:2,minimumFractionDigits:0});return(neg?'−':'')+(c==='USD'?'US$\u00a0':'$\u00a0')+s};
const dlab=s=>{if(s===today())return'Hoy';const y=new Date();y.setDate(y.getDate()-1);if(s===dkey(y))return'Ayer';return pdate(s).toLocaleDateString('es-UY',{weekday:'long',day:'numeric',month:'long'})};
const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const sid=n=>(n.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'').slice(0,16)||'c')+'_'+Math.random().toString(36).slice(2,5);
const parseSignedAmt=s=>{s=String(s??'').trim().replace(/\s|\$|US/g,'').replace(/[−–]/g,'-');if(!s)return 0;const neg=s.startsWith('-');if(neg)s=s.slice(1);if(/,\d{1,2}$/.test(s))s=s.replace(/\./g,'').replace(',','.');else if(/\.\d{3}$/.test(s)&&!/\.\d{1,2}$/.test(s))s=s.replace(/\./g,'');else s=s.replace(/,/g,'');const n=Number(s);return isFinite(n)?Math.round((neg?-n:n)*100)/100:null};
const parseAmt=s=>{const n=parseSignedAmt(s);return n!=null&&n>0?n:null};
const normList=(a,d,icons)=>Array.isArray(a)&&a.length?a.filter(x=>x&&x.id&&x.n).map(x=>({id:String(x.id).slice(0,40),n:String(x.n).slice(0,30),i:IC[x.i]?x.i:'dots',c:/^#[0-9a-f]{6}$/i.test(x.c||'')?x.c:'#64748b',mon:x.mon==='USD'?'USD':'UYU',ini:Number(x.ini)||0})):structuredClone(d);
const normFijos=a=>Array.isArray(a)?a.filter(f=>f&&f.id&&(f.tipo==='gasto'||f.tipo==='ingreso')).slice(0,60).map(f=>({id:String(f.id).slice(0,40),tipo:f.tipo,cat:String(f.cat||'').slice(0,40),n:String(f.n||'').slice(0,60),monto:Math.max(0,Math.round(Number(f.monto||0)*100)/100),aviso:!!f.aviso||!(Number(f.monto)>0),dia:Math.min(31,Math.max(1,parseInt(f.dia)||1)),cuenta:String(f.cuenta||'').slice(0,40),alta:/^\d{4}-\d{2}-\d{2}$/.test(f.alta)?f.alta:today(),skip:Array.isArray(f.skip)?f.skip.filter(x=>/^\d{4}-\d{2}$/.test(x)).slice(-36):[],on:f.on!==false})):[];
function normCfg(c){c=c||{};return{moneda:c.moneda==='USD'?'USD':'UYU',miembros:Array.isArray(c.miembros)&&c.miembros.length?c.miembros.map(x=>String(x).slice(0,30)):['Yo'],gasto:normList(c.gasto,DEF.gasto),ingreso:normList(c.ingreso,DEF.ingreso),cuentas:normList(c.cuentas,DEF.cuentas),presu:Object.fromEntries(Object.entries(c.presu&&typeof c.presu==='object'?c.presu:{}).filter(([k,v])=>Number(v)>0).map(([k,v])=>[String(k).slice(0,40),Math.round(Number(v)*100)/100])),defGasto:typeof c.defGasto==='string'?c.defGasto.slice(0,40):'',fijos:normFijos(c.fijos)}}
const catOf=(t,id)=>cfg[t]?.find(c=>c.id===id)||{id,n:id||'Sin categoría',i:'dots',c:'#64748b'};
const accOf=id=>cfg.cuentas.find(a=>a.id===id)||{id,n:id||'Cuenta',i:'wallet',mon:'UYU',ini:0};
const clean=r=>({tipo:['gasto','ingreso','transferencia'].includes(r.tipo)?r.tipo:'gasto',monto:Number(r.monto),monto_destino:r.monto_destino?Number(r.monto_destino):null,moneda:r.moneda==='USD'?'USD':'UYU',categoria:r.categoria?String(r.categoria):null,cuenta:String(r.cuenta||''),cuenta_destino:r.cuenta_destino?String(r.cuenta_destino):null,quien:String(r.quien||''),fecha:String(r.fecha).slice(0,10),nota:String(r.nota||''),creado:String(r.creado||''),editado:r.editado||null});
const setSync=(on,t)=>{$('#sync').classList.toggle('on',on);$('#sync').classList.toggle('loc',mode!=='cloud'&&t==='En este equipo');$('#sync').lastElementChild.textContent=t};
let tT;const toast=(msg,undo)=>{$('#tmsg').textContent=msg;const b=$('#tbtn');b.hidden=!undo;b.onclick=()=>{undo();hideT()};const t=$('#toast');
  /* Por encima de las ventanas abiertas: si no, el aviso queda tapado. */
  t.classList.toggle('alto',dlg.open&&dlg.classList.contains('kpad')&&!closingA);if(t.showPopover){if(t.matches(':popover-open'))t.hidePopover();t.showPopover();t.offsetWidth}t.classList.add('on');clearTimeout(tT);tT=setTimeout(hideT,undo?6000:2600)};
const hideT=()=>$('#toast').classList.remove('on');
const applyTheme=()=>{document.documentElement.dataset.theme=ui.theme;const C=['#f2f1ec','#0a1228'];$$('meta[name=theme-color]').forEach((m,i)=>m.content=C[ui.theme==='auto'?i:+(ui.theme==='dark')])};

/* sincronización: cola de cambios que sube cuando hay conexión */
const pend=()=>outbox.reduce((n,o)=>n+(o.op==='bulk'?o.ids.length:1),0);
const statusTxt=()=>{if(mode!=='cloud')return setSync(false,'En este equipo');const k=pend();if(!navigator.onLine)return setSync(false,k?`Sin conexión · ${k}`:'Sin conexión');setSync(!k,k?`Subiendo ${k.toLocaleString('es-UY')}`:'Al día')};
/* Fallas pasajeras (sin red, sesión vencida, servidor caído): el cambio queda en la cola. Solo se descarta lo que la base rechaza. */
const pasajera=r=>!r.status||[401,408,429].includes(r.status)||r.status>=500;
/* Sin sesión vigente el servidor contesta «vacío» o «listo» sin hacer nada: leer borraría la copia de este equipo y subir perdería los borrados. */
const conSesion=async()=>!!me&&!!(await sb.auth.getSession()).data.session;
const flush=async()=>{if(mode!=='cloud'||flushing||!navigator.onLine)return statusTxt();flushing=true;statusTxt();
  try{while(outbox.length&&await conSesion()){const op=outbox[0];let r;
    if(op.op==='put')r=await sb.from('movimientos').upsert({id:op.id,familia_id:fam.id,...op.m,editado:op.m.editado||null,creado:op.m.creado||new Date().toISOString()});
    else if(op.op==='del')r=await sb.from('movimientos').delete().eq('id',op.id).eq('familia_id',fam.id);
    else if(op.op==='bulk'){const ids=op.ids.slice(0,400),rows=ids.filter(id=>movs[id]).map(id=>({id,familia_id:fam.id,...movs[id],editado:movs[id].editado||null,creado:movs[id].creado||new Date().toISOString()}));
      r=rows.length?await sb.from('movimientos').upsert(rows):{};if(r.error&&pasajera(r))break;if(r.error)toast('Parte de la importación no se pudo guardar: '+r.error.message);
      op.ids=op.ids.slice(ids.length);if(op.ids.length){persist();statusTxt();continue}r={}}
    else r=await sb.from('familias').update({ajustes:op.c}).eq('id',fam.id);
    if(r.error){if(pasajera(r))break;toast('Un cambio no se pudo guardar: '+r.error.message)}
    outbox.shift();persist()}}catch(e){}finally{flushing=false;statusTxt();renderList()}};
const queue=op=>{outbox=outbox.filter(o=>op.op==='cfg'?o.op!=='cfg':o.id!==op.id);outbox.push(op);persist();flush()};
addEventListener('online',flush);addEventListener('offline',statusTxt);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&mode==='cloud'){flush();pull()}});
const putMov=(id,m)=>{movs[id]=m;persist();render();if(mode==='cloud')queue({op:'put',id,m})};
const delMov=id=>{fxTomb(id);delete movs[id];persist();render();if(mode==='cloud')queue({op:'del',id})};
const putCfg=()=>{persist();render();if(mode==='cloud')queue({op:'cfg',c:cfg})};
const applyFam=f=>{fam={id:f.id,nombre:f.nombre,codigo:f.codigo};cfg=normCfg(f.ajustes)};
const allMovs=async(desde,solo)=>{let out=[];for(let from=0;;from+=1000){let q=sb.from('movimientos').select('*').eq('familia_id',fam.id);if(desde)q=q[solo?'gt':'gte']('act',desde);
  const r=await q.order('id').range(from,from+999);if(r.error)return r;out=out.concat(r.data||[]);if(!r.data||r.data.length<1000)return{data:out}}};
/* El margen de 15 s cubre cambios que se estaban guardando justo durante la lectura; «ok» = ya se releyó después de ese margen. */
/* Baja solo lo que cambió desde la última vez. Si la cantidad no coincide con la del servidor (hubo borrados), baja todo. */
const pullNew=async()=>{const d0=lsGet('gf.desde.'+fam.id,null);
  if(!d0?.m||outbox.length||!Object.keys(movs).length)return null;
  const[d,c]=await Promise.all([allMovs(d0.ok?d0.m:new Date(new Date(d0.m)-15000).toISOString(),d0.ok),sb.from('movimientos').select('id',{count:'exact',head:true}).eq('familia_id',fam.id)]);
  if(d.error||c.error||outbox.length)return null;const n={...movs};for(const r of d.data)n[r.id]=clean(r);
  return Object.keys(n).length===c.count?{n,rows:d.data}:null};
const pull=async()=>{if(mode!=='cloud'||!navigator.onLine||!await conSesion()||mode!=='cloud')return;const fid=fam.id,t0=Date.now();
  const[fr,inc]=await Promise.all([sb.from('familias').select('*').eq('id',fid).maybeSingle(),pullNew()]);
  let n=inc?.n,rows=inc?.rows;
  if(!inc){const mr=await allMovs();if(mr.data){rows=mr.data;n={};for(const r of rows)n[r.id]=clean(r)}}
  if(mode!=='cloud'||fam?.id!==fid)return;
  if(fr.data&&!outbox.some(o=>o.op==='cfg'))applyFam(fr.data);
  if(n){for(const o of outbox){if(o.op==='put')n[o.id]=o.m;if(o.op==='del')delete n[o.id];if(o.op==='bulk')for(const id of o.ids)if(movs[id])n[id]=movs[id]}movs=n}
  persist();if(n){const k='gf.desde.'+fid,v=lsGet(k,null),a=inc?v.m:null,m=rows.reduce((x,r)=>r.act&&(!x||r.act>x)?r.act:x,a);
    if(m)lsSet(k,m===v?.m?{m,t:v.t,ok:v.ok||t0-v.t>15000}:{m,t:Date.now(),ok:false})}
  render();statusTxt();runFijos()};
let soonT;const soon=()=>{clearTimeout(soonT);soonT=setTimeout(()=>{persist();render()},300)};
const listen=()=>{if(chan)sb.removeChannel(chan);
  chan=sb.channel('fam-'+fam.id)
   .on('postgres_changes',{event:'*',schema:'public',table:'movimientos',filter:'familia_id=eq.'+fam.id},p=>{const id=p.new?.id||p.old?.id;if(outbox.some(o=>o.id===id))return;if(p.eventType==='DELETE')delete movs[id];else movs[id]=clean(p.new);soon()})
   .on('postgres_changes',{event:'UPDATE',schema:'public',table:'familias',filter:'id=eq.'+fam.id},p=>{if(!outbox.some(o=>o.op==='cfg')){applyFam(p.new);persist();render()}})
   .subscribe(s=>{if(s==='SUBSCRIBED')pull()})};

/* entrada */
let tourT=null;
const cancelTour=()=>{clearTimeout(tourT);$('#tour')?.remove();tourOn=false};
const gate=step=>{if(step){cancelTour();unsplash()}$('#gate').hidden=!step;document.body.classList.toggle('gated',!!step);$('#g-login').hidden=step!=='login';$('#g-fam').hidden=step!=='fam';if(step==='login')checkGoogle()};
const checkShortcut=()=>{const p=new URLSearchParams(location.search);if(p.get('v')==='anotar'&&!document.body.classList.contains('gated')){history.replaceState(null,'',location.pathname);setTimeout(()=>openAdd('gasto'),120)}};
const startLocal=(settled=true)=>{mode='local';fam=null;if(settled)authSettled=true;restore();gate(null);render();statusTxt();if(settled){checkShortcut();runFijos()}};
const startCloud=f=>{mode='cloud';fam={id:f.id};authSettled=true;restore();applyFam(f);
  const loc=lsGet('gf.local',null);
  if(loc?.movs&&Object.keys(loc.movs).length&&!lsGet('gf.local.subido',false)){for(const[id,m]of Object.entries(loc.movs)){movs[id]=m;outbox.push({op:'put',id,m})}lsSet('gf.local.subido',true);toast('Subiendo lo que tenías en este equipo')}
  persist();gate(null);render();listen();flush();checkShortcut()};
const afterLogin=async()=>{try{const{data,error}=await sb.from('familia_usuarios').select('familia_id, familias(*)').eq('user_id',me.id).order('unido').limit(1);if(error)throw error;
  const f=data?.[0]?.familias;if(f){lsSet('gf.fam',f.id);startCloud(f)}else{authSettled=true;gate('fam')}}
  catch(e){const id=lsGet('gf.fam',null),o=id&&lsGet('gf.nube.'+id,null);if(o?.fam){startCloud({...o.fam,ajustes:o.cfg})}else{authSettled=true;toast('No hay conexión. Probá de nuevo.');gate('login')}}};
$('#loginf').onsubmit=async e=>{e.preventDefault();const email=$('#email').value.trim();if(!email)return;const b=$('#loginf .btn');b.disabled=true;
  const{error}=await sb.auth.signInWithOtp({email,options:{emailRedirectTo:location.origin+location.pathname}});b.disabled=false;
  if(error){toast(/rate|seconds/i.test(error.message)?'Esperá un minuto y probá de nuevo':'No se pudo enviar: '+error.message);return}
  $('#g-sent').hidden=false;toast('Código enviado a '+email)};
/* el botón de Google aparece solo cuando está activado en Supabase */
const checkGoogle=async()=>{try{const r=await fetch(CFG.supabaseUrl+'/auth/v1/settings',{headers:{apikey:CFG.supabaseKey}});if(!(await r.json()).external?.google)return;
  $('#g-goo').hidden=false;$('.gbox').classList.add('cg');$('#g-tx').textContent='Entrá para compartir los gastos con tu familia.'}catch(e){}};
$('#goo').onclick=async()=>{const b=$('#goo');b.disabled=true;
  const{error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname,queryParams:{prompt:'select_account'}}});
  if(error){b.disabled=false;toast('No se pudo abrir Google. Probá con tu email.')}};
addEventListener('pageshow',()=>{$('#goo').disabled=false});
$('#otpf').onsubmit=async e=>{e.preventDefault();const{error}=await sb.auth.verifyOtp({email:$('#email').value.trim(),token:$('#otp').value.trim(),type:'email'});if(error)toast('Código incorrecto o vencido')};
$('#local').onclick=()=>{lsSet('gf.modo','local');startLocal(true)};
$('#createf').onsubmit=async e=>{e.preventDefault();const loc=lsGet('gf.local',null);
  const{data,error}=await sb.rpc('crear_familia',{p_nombre:$('#fname').value.trim()||'Mi familia',p_ajustes:normCfg(loc?.cfg)});
  if(error)return toast('No se pudo crear: '+error.message);lsSet('gf.fam',data.id);startCloud(data);toast('Familia creada. Invitá a los demás desde el menú.')};
$('#joinf').onsubmit=async e=>{e.preventDefault();const{data,error}=await sb.rpc('unirse_familia',{p_codigo:$('#fcode').value.trim()});
  if(error)return toast(/codigo_invalido/.test(error.message)?'Ese código no existe':'No se pudo unir: '+error.message);lsSet('gf.fam',data.id);startCloud(data);toast('Te uniste a '+data.nombre)};
const logout=async()=>{try{localStorage.removeItem(yoKey())}catch(e){}if(chan)sb.removeChannel(chan);chan=null;await sb?.auth.signOut();mode='local';fam=null;movs={};lsSet('gf.modo',null);lsSet('gf.fam',null);closeDlg();gate('login')};
$('#logout1').onclick=logout;

/* cálculos */
const all=()=>Object.entries(movs).filter(([,m])=>m&&m.fecha&&m.monto>0);
const curMon=()=>ui.acct?accOf(ui.acct).mon:cfg.moneda;
/* aporte de un movimiento a la vista (cuenta elegida o todas), en la moneda de la vista */
const flow=m=>{const mon=curMon();
  if(m.tipo==='transferencia'){if(!ui.acct)return null;if(m.cuenta===ui.acct)return{t:'gasto',v:m.monto,tr:1};if(m.cuenta_destino===ui.acct)return{t:'ingreso',v:m.monto_destino||m.monto,tr:1};return null}
  if(ui.acct&&m.cuenta!==ui.acct)return null;if(m.moneda!==mon)return null;return{t:m.tipo,v:m.monto}};
const saldo=a=>{let s=a.ini||0;for(const[,m]of all()){if(m.tipo==='transferencia'){if(m.cuenta===a.id)s-=m.monto;if(m.cuenta_destino===a.id)s+=m.monto_destino||m.monto}else if(m.cuenta===a.id)s+=m.tipo==='ingreso'?m.monto:-m.monto}return s};

/* ───────── interfaz ───────── */
const num=n=>Math.round(n).toLocaleString('es-UY');
const short=(n,c)=>{const a=Math.abs(n),s=(c==='USD'?'US$\u00a0':'$\u00a0');return(n<0?'−':'')+s+(a>=1e6?(a/1e6).toLocaleString('es-UY',{maximumFractionDigits:1})+'\u00a0M':a>=1e4?num(a/1e3)+'\u00a0mil':num(a))};
const monthMovs=(k,mon,acct=null)=>all().filter(([,m])=>m.fecha.startsWith(k)&&m.tipo!=='transferencia'&&m.moneda===mon&&(!acct||m.cuenta===acct)).map(([,m])=>m);
const sums=(k,mon,acct=null)=>{let i=0,g=0;const by={};for(const m of monthMovs(k,mon,acct)){if(m.tipo==='ingreso')i+=m.monto;else{g+=m.monto;by[m.categoria]=(by[m.categoria]||0)+m.monto}}return{i,g,by}};
const presu=()=>cfg.presu||{};
const presuTot=()=>Object.entries(presu()).reduce((s,[k,v])=>s+(cfg.gasto.some(c=>c.id===k)?v:0),0);
const daysIn=k=>{const[y,m]=k.split('-').map(Number);return new Date(y,m,0).getDate()};
const daysLeft=k=>{const t=today();if(k<t.slice(0,7))return 0;if(k>t.slice(0,7))return daysIn(k);return daysIn(k)-Number(t.slice(8))+1};

/* render principal */
const render=()=>{if(!month)month=today().slice(0,7);renderTop();renderHome();renderList();if(view==='v-budget')renderBudget();if(view==='v-rep')renderRep();maybeTour();maybeYo();afterRender()};
let view='v-home',per='mes';
const pk=()=>per==='año'?month.slice(0,4):month;
const plab=()=>per==='año'?month.slice(0,4):mname(month);
const renderTop=()=>{const yr=per==='año',lab=yr?month.slice(0,4):mname(month,month.slice(0,4)!==today().slice(0,4)),away=yr?month.slice(0,4)!==today().slice(0,4):month!==today().slice(0,7);$('#mcur').innerHTML=`${esc(lab)}${away?'<small>Volver a hoy</small>':''}`;
  $$('#perseg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===per));$('#mprev').setAttribute('aria-label',yr?'Año anterior':'Mes anterior');$('#mnext').setAttribute('aria-label',yr?'Año siguiente':'Mes siguiente');
  const a=ui.acct&&accOf(ui.acct);
  if(a){$('#acctn').textContent=a.n;$('#acctl').textContent=fmt(saldo(a),a.mon);$('#accti').innerHTML=icon(a.i)}
  else{const tot=cfg.cuentas.filter(x=>x.mon===cfg.moneda).reduce((s,x)=>s+saldo(x),0);$('#acctn').textContent=cfg.cuentas.length>1?'Todas las cuentas':cfg.cuentas[0]?.n||'Cuenta';$('#acctl').textContent=fmt(tot,cfg.moneda);$('#accti').innerHTML=icon('wallet')}};

let showAllCats=false;
const renderHome=()=>{ui.t='gasto';const mon=curMon(),inM=all().filter(([,m])=>m.fecha.startsWith(pk()));let ti=0,to=0,n=0,other=0;const by={};
  for(const[,m]of inM){const f=flow(m);if(!f){if(m.tipo!=='transferencia'&&m.moneda!==mon&&(!ui.acct||m.cuenta===ui.acct))other++;continue}n++;if(f.t==='ingreso')ti+=f.v;else to+=f.v;
    if(f.t==='gasto'){const k=f.tr?'__tr':m.categoria;by[k]=(by[k]||0)+f.v}}
  const b=ti-to,tot=to,cats=cfg.gasto,TR={id:'__tr',n:'Transferencias',i:'swap',c:'#94a3a0'},P=mon===cfg.moneda&&per==='mes'?presu():{};
  const cOf=k=>k==='__tr'?TR:catOf('gasto',k);
  const segs=Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([k,v])=>({k,v,c:cOf(k)}));
  /* en la dona mostramos hasta 7 categorías con su color; si hay más, el resto va junto en "Otras" */
  const MAXD=7;let dsegs=segs;
  if(segs.length>MAXD+1){const top=segs.slice(0,MAXD),restV=segs.slice(MAXD).reduce((s,g)=>s+g.v,0);dsegs=[...top,{k:'__oth',v:restV,c:{id:'__oth',n:'Otras categorías',i:'dots',c:'#94a3b8'}}]}
  let acc=0;for(const g of dsegs){g.a0=acc/tot*360;acc+=g.v;g.a1=acc/tot*360}
  const R=88,W=22,pt=(a,r)=>{const t=(a-90)*Math.PI/180;return[r*Math.cos(t),r*Math.sin(t)]},f1=x=>x.toFixed(1);
  const arc=(a0,a1,col,k='')=>{if(a1-a0>=359.9)return`<circle class="sg" data-k="${esc(k)}" pathLength="1" r="${R}" fill="none" stroke="${col}" stroke-width="${W}"/>`;const g=Math.min(2,(a1-a0)/4),[x0,y0]=pt(a0+g/2,R),[x1,y1]=pt(a1-g/2,R);return`<path class="sg" data-k="${esc(k)}" pathLength="1" d="M${f1(x0)} ${f1(y0)}A${R} ${R} 0 ${a1-a0>180?1:0} 1 ${f1(x1)} ${f1(y1)}" fill="none" stroke="${col}" stroke-width="${W}" stroke-linecap="butt"/>`};
  let h=`<circle r="${R}" fill="none" class="track" stroke-width="${W}"/>`;
  if(tot>0)for(const g of dsegs)h+=arc(g.a0,g.a1,g.c.c,g.k);
  const fI=fmt(ti,mon),fO=fmt(to,mon),fs=Math.min(25,124/((fO.length+1)*.58));
  HD={by,to,mon,P,dsegs,segs};
  h+=`<g class="ctr" role="button" tabindex="0" id="ctr" aria-label="Gastos ${esc(fO)}, ingresos ${esc(fI)}, balance ${esc(fmt(b,mon))}. Ver movimientos"><circle r="${R-W/2-3}" class="hole"/><g id="cdef"><text y="-26" text-anchor="middle" class="cl">Gastos ${per==='año'?'del año':'del mes'}</text><text y="3" text-anchor="middle" class="cv out" font-size="${fs.toFixed(1)}">${to?'−':''}${esc(fO)}</text><text y="24" text-anchor="middle" class="ci">+${esc(short(ti,mon))} ing.</text><text y="42" text-anchor="middle" class="cm vl">Ver lista ›</text></g><g id="cdet" style="display:none"></g></g>`;
  $('#ring').innerHTML=h;
  /* frase de comparación con el mes anterior (a la misma altura si es el mes en curso) */
  let ins='';if(per==='mes'){const isCur=month===today().slice(0,7),dd=isCur?today().slice(8):'31',pm=mshift(month,-1),gs=k=>monthMovs(k,mon,ui.acct).filter(m=>m.tipo==='gasto'&&m.fecha.slice(8)<=dd).reduce((t,m)=>t+m.monto,0),a=gs(month),p=gs(pm);
    if(p>0&&(a>0||isCur)){const d=Math.round((a-p)/p*100),pn=esc(mname(pm).toLowerCase());
      ins=`${Math.abs(d)<3?'<b>Casi igual</b>':`<b class="${d>0?'up':'dn'}">${Math.abs(d)}% ${d>0?'más':'menos'}</b>`} que ${isCur?pn+' a la fecha':'en '+pn}`;
      ins=`<button class="hins ${d>=3?'bad':d<=-3?'good':''}" id="hinsb">${icon(d>=3?'up':'down','i')}<span>${ins}</span></button>`}}
  $('#hins').innerHTML=ins;if($('#hinsb'))$('#hinsb').onclick=()=>show('v-rep');countUp($('#ring .cv'),'g:'+mon,to,v=>(v>=.5?'−':'')+fmt(Math.round(v),mon));
  const sav=ti>0&&b>0?Math.round(b/ti*100):0;
  $('#hbal').innerHTML=`<span class="blab"><span class="lblt">Balance ${per==='año'?'del año':'del mes'}</span>${sav?`<span class="sav">Ahorro ${sav}%</span>`:''}</span><b class="${b<0?'out':b>0?'in':''}">${b<0?'−':b>0?'+':''}${esc(fmt(Math.abs(b),mon))}</b>`;countUp($('#hbal b'),'b:'+mon,b,v=>{const r=Math.round(v);return(r<0?'−':r>0?'+':'')+fmt(Math.abs(r),mon)});
  /* pista o presupuesto debajo del balance */
  const T=presuTot(),hint=$('#hhint');
  const otherHtml=other?`<button class="lnkrow" id="hOth">${icon('wallet')}<span>Hay <b>${other}</b> movimiento${other>1?'s':''} en ${mon==='USD'?'pesos':'dólares'} en este período</span>${icon('chevr')}</button>`:'';
  if(per==='año'&&all().length){const y=month.slice(0,4),py=String(y-1),cur=y===today().slice(0,4),lim=cur?today().slice(5):'12-31';let a=0,bp=0;
    for(const[,m]of all()){if(m.tipo!=='gasto'||m.moneda!==mon||(ui.acct&&m.cuenta!==ui.acct))continue;if(m.fecha.startsWith(y))a+=m.monto;else if(m.fecha.startsWith(py)&&m.fecha.slice(5)<=lim)bp+=m.monto}
    const d=bp?Math.round((a-bp)/bp*100):null;
    hint.innerHTML=`<button class="lnkrow" id="hYr">${icon('chart')}<span>${d==null?`Todavía no hay datos de ${py} para comparar`:d===0?`Igual que en ${py}${cur?' a esta altura':''}`:`Gastaste <b class="${d>0?'up':'dn'}">${Math.abs(d)}% ${d>0?'más':'menos'}</b> que en ${py}${cur?' a esta altura':''}`}</span>${icon('chevr')}</button>`+otherHtml;
    $('#hYr').onclick=()=>show('v-rep');if($('#hOth'))$('#hOth').onclick=()=>$('#acctb').click()}
  else if(!all().length)hint.innerHTML=`<div class="tip"><b>Empezá acá:</b> tocá una categoría abajo para anotar. <button class="lnk" id="hImp">¿Venís de Monefy? Importá todo</button></div>`;
  else if(T>0&&mon===cfg.moneda){const S=sums(month,cfg.moneda),sp=Object.entries(presu()).reduce((s,[k])=>s+(S.by[k]||0),0),pv=Math.round(sp/T*100),p=Math.min(100,pv),left=T-sp,dl=daysLeft(month),cls=sp>T?'bad':p>=85?'warn':'ok';
    hint.innerHTML=`<button class="bud ${cls}" id="hBud"><span class="bt"><b>${left>=0?`Te quedan ${esc(fmt(left,mon))}`:`Te pasaste ${esc(fmt(-left,mon))}`}</b><span>${sp>T?Math.max(101,pv):pv}% de tus topes${left>0&&dl?` · ${esc(fmt(left/dl,mon))} por día`:''}</span></span><span class="pbar"><i style="width:${p}%"></i></span></button>`+otherHtml}
  else hint.innerHTML=otherHtml;
  {const fx=fxPendHtml();if(fx)hint.insertAdjacentHTML('afterbegin',fx);hint.onclick=e=>{fxTap(e)}}
  if($('#hImp'))$('#hImp').onclick=openImport;if($('#hBud'))$('#hBud').onclick=()=>show('v-budget');if($('#hOth'))$('#hOth').onclick=()=>$('#acctb').click();
  /* lista limpia de categorías con porcentaje */
  const extra=cats.filter(c=>!by[c.id]);
  if(segs.length){
    const rows=segs.map(g=>{const c=g.c,pct=Math.max(1,Math.round(g.v/tot*100)),over=!!(P[g.k]&&g.v>P[g.k]),dk=dsegs.some(x=>x.k===g.k)?g.k:'__oth';
      return`<button class="hrow" data-c="${esc(g.k)}" data-dk="${esc(dk)}"><span class="dot sm" style="background:${c.c}">${icon(c.i)}${over?'<i class="ovr-dot" aria-label="Tope superado"></i>':''}</span><span class="hx"><span class="ht"><span class="hn">${esc(c.n)}${over?'<small>· tope superado</small>':''}</span><span class="ha">−${esc(fmt(g.v,mon))}</span></span><span class="hb"><span class="pbar"><i style="width:${pct}%;background:${c.c}"></i></span><span class="hpct${over?' ov':''}">${pct}%</span></span></span></button>`}).join('');
    const moreGrid=showAllCats&&extra.length?`<div class="hmore-grid"><div class="cats pick">${extra.map(c=>`<button class="cat" data-c="${esc(c.id)}"><span class="dot" style="background:${c.c}">${icon(c.i)}</span><span class="n">${esc(c.n)}</span></button>`).join('')}</div></div>`:'';
    $('#hcats').innerHTML=`<div class="ch"><h3>En qué gastaste</h3>${extra.length?`<button class="hmore-btn" id="hmore">${showAllCats?'Ocultar otras':`+ ${extra.length} categorías`}</button>`:''}</div><div class="hlist">${rows}</div>${moreGrid}`;
    if($('#hmore'))$('#hmore').onclick=()=>{showAllCats=!showAllCats;renderHome()};
  }else{
    $('#hcats').innerHTML=`<div class="ch"><h3>Anotar en una categoría</h3></div><div class="cats pick">${cats.map(c=>`<button class="cat" data-c="${esc(c.id)}"><span class="dot" style="background:${c.c}">${icon(c.i)}</span><span class="n">${esc(c.n)}</span></button>`).join('')}</div>`;
  }};
const fitHome=()=>{};
let HD={by:{},to:0,mon:'UYU',P:{},dsegs:[],segs:[]};
const showCat=(k,dk)=>{const isOth=k==='__oth',seg=isOth?HD.dsegs.find(x=>x.k==='__oth'):null;
  const c=isOth?seg?.c:k==='__tr'?{n:'Transferencias',c:'#94a3a0'}:catOf('gasto',k);if(!c)return;
  const v=isOth?(seg?.v||0):(HD.by[k]||0),p=HD.to&&v?Math.max(1,Math.round(v/HD.to*100)):0,t=fmt(v,HD.mon),fs=Math.min(24,124/((t.length+1)*.58)).toFixed(1),d=$('#cdet'),bud=!isOth&&HD.P?.[k];if(!d)return;
  const sub=bud?(v>bud?`Tope ${fmt(bud,HD.mon)} superado`:`${Math.round(v/bud*100)}% de ${fmt(bud,HD.mon)}`):`${p}% de los gastos`;
  $('#cdef').style.display='none';d.innerHTML=`<text y="-24" text-anchor="middle" class="cl">${esc(c.n)}</text><text y="3" text-anchor="middle" class="cv out" font-size="${fs}">−${esc(t)}</text><text y="23" text-anchor="middle" class="cc">${esc(sub)}</text>${isOth||k==='__tr'?'':`<text y="40" text-anchor="middle" class="cm" style="fill:${c.c}">Tocá para anotar</text>`}`;d.style.display='';
  const targetDk=dk||k;
  $$('#ring .sg[data-k]').forEach(x=>x.classList.toggle('dim',x.dataset.k!==targetDk));
  $$('#hcats .hrow[data-c]').forEach(x=>{const match=isOth?x.dataset.dk==='__oth':x.dataset.c===k;x.classList.toggle('dim',!match);x.classList.toggle('on',match)})};
const hideCat=()=>{const d=$('#cdet');if(!d)return;d.style.display='none';$('#cdef').style.display='';$$('#ring .dim,#hcats .dim,#hcats .on').forEach(x=>x.classList.remove('dim','on'))};
$('#ring').addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const g=e.target.closest('.sg[data-k]');if(g)showCat(g.dataset.k,g.dataset.k)});
$('#ring').addEventListener('pointerout',e=>{if(e.pointerType==='mouse'&&e.target.closest('.sg[data-k]')&&!e.relatedTarget?.closest?.('.sg[data-k]'))hideCat()});
const hTap=e=>{const sg=e.target.closest('.sg[data-k]');if(sg){const k=sg.dataset.k;if(k==='__oth'||k==='__tr'){showCat(k,k);return}showCat(k,k);return}
  if(e.target.closest('#ctr')){if($('#cdet')?.style.display!=='none'){hideCat();return}openList()}};
$('#ring').onclick=hTap;$('#ring').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();hTap(e)}};
$('#hcats').addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const r=e.target.closest('.hrow[data-c]');if(r)showCat(r.dataset.c,r.dataset.dk)});
$('#hcats').addEventListener('pointerout',e=>{if(e.pointerType==='mouse'&&e.target.closest('.hrow[data-c]')&&!e.relatedTarget?.closest?.('.hrow[data-c]'))hideCat()});
$('#hcats').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;const k=b.dataset.c;if(k==='__tr')openList();else openAdd('gasto',{categoria:k})});

/* movimientos */
const renderList=()=>{const mon=curMon(),q=$('#q').value.trim().toLowerCase(),fk=ui.f||'todo';
  let rows=all().filter(([,m])=>m.fecha.startsWith(pk())&&(m.tipo==='transferencia'?(!ui.acct||m.cuenta===ui.acct||m.cuenta_destino===ui.acct):(!ui.acct||m.cuenta===ui.acct)));
  if(fk!=='todo')rows=rows.filter(([,m])=>m.tipo===fk);
  if(q)rows=rows.filter(([,m])=>[m.nota,m.quien,m.categoria&&catOf(m.tipo,m.categoria).n,accOf(m.cuenta).n,String(m.monto)].join(' ').toLowerCase().includes(q));
  rows.sort((a,b)=>b[1].fecha.localeCompare(a[1].fecha)||String(b[1].creado).localeCompare(String(a[1].creado)));
  $$('#lf button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===fk));
  if(!rows.length){$('#groups').innerHTML=`<div class="empty">${icon('receipt','i big')}<b>${q?'Nada coincide con la búsqueda':'Sin movimientos en '+esc(plab())}</b><span>${q?'Probá con otra palabra.':'Anotá un <button class="lnk out" data-add="gasto">− Gasto</button> o un <button class="lnk in" data-add="ingreso">+ Ingreso</button>'}</span></div>`;$$('#groups [data-add]').forEach(b=>b.onclick=()=>openAdd(b.dataset.add));return}
  const pendSet=new Set();for(const o of outbox){if(o.id)pendSet.add(o.id);else if(o.op==='bulk')for(const id of o.ids)pendSet.add(id)}
  const groups=new Map();
  for(const r of rows){const m=r[1];const k=ui.g==='dia'?m.fecha:(m.tipo==='transferencia'?'t:':m.tipo[0]+':')+(m.categoria||'');if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r)}
  const gs=[...groups.entries()].map(([k,rs])=>{let s=0,hf=false;for(const[,m]of rs){const f=flow(m);if(f){hf=true;s+=f.t==='ingreso'?f.v:-f.v}}return{k,rs,s,hf}});
  if(ui.g==='cat')gs.sort((a,b)=>Math.abs(b.s)-Math.abs(a.s));
  $('#groups').innerHTML=gs.map(({k,rs,s,hf})=>{const m0=rs[0][1];let head;
    if(ui.g==='dia')head=`<span class="nm">${esc(dlab(k))}</span>`;
    else if(m0.tipo==='transferencia')head=`<span class="dot sm" style="background:#94a3a0">${icon('swap')}</span><span class="nm">Transferencias <span class="badge">${rs.length}</span></span>`;
    else{const c=catOf(m0.tipo,m0.categoria);head=`<span class="dot sm" style="background:${c.c}">${icon(c.i)}</span><span class="nm">${esc(c.n)} <span class="badge">${rs.length}</span></span>`}
    const open=ui.g==='dia'||(ui.open[k]??!!q),scls=s>0?'in':s<0?'out':'tr';
    const samt=hf?`<span class="amt ${scls}">${s<0?'−':s>0?'+':''}${esc(fmt(Math.abs(s),mon))}</span>`:'';
    return`<div class="grp${open?' open':''}${ui.g==='dia'?' day':''}" data-k="${esc(k)}"><button class="gh" aria-expanded="${open}"${ui.g==='dia'?' tabindex="-1"':''}>${head}${samt}${ui.g==='dia'?'':icon('chev','i chev')}</button><div class="items">${rs.map(([id,m])=>item(id,m,pendSet)).join('')}</div></div>`}).join('')};
const item=(id,m,pendSet)=>{const pend=pendSet?pendSet.has(id):false;let title,cls,icn,col;
  if(m.tipo==='transferencia'){title=`${accOf(m.cuenta).n} → ${accOf(m.cuenta_destino).n}`;cls='tr';icn='swap';col='#94a3a0'}
  else{const c=catOf(m.tipo,m.categoria);title=c.n;cls=m.tipo==='ingreso'?'in':'out';icn=c.i;col=c.c}
  const sub=[ui.g==='cat'?dlab(m.fecha):'',m.quien&&cfg.miembros.length>1?m.quien:'',m.tipo!=='transferencia'&&cfg.cuentas.length>1&&!ui.acct?accOf(m.cuenta).n:'',pend?'por subir':''].filter(Boolean).join(' · ');
  return`<button class="it" data-id="${esc(id)}"><span class="dot sm" style="background:${col}">${icon(icn)}</span><span class="tx"><b>${esc(m.nota||title)}</b><small>${esc(m.nota?title+(sub?' · '+sub:''):sub)}</small></span><span class="amt ${cls}">${cls==='out'?'−':cls==='in'?'+':''}${esc(fmt(m.monto,m.moneda))}</span></button>`};
$('#groups').onclick=e=>{const it=e.target.closest('.it');if(it){const m=movs[it.dataset.id];if(m)openAdd(m.tipo,m,it.dataset.id);return}
  const g=e.target.closest('.gh');if(g&&ui.g!=='dia'){const el=g.parentElement;const o=!el.classList.contains('open');el.classList.toggle('open',o);g.setAttribute('aria-expanded',o);ui.open[el.dataset.k]=o}};
$('#q').oninput=renderList;
$('#lf').onclick=e=>{const b=e.target.closest('[data-f]');if(b){ui.f=b.dataset.f;renderList()}};
$$('#v-list .seg button').forEach(b=>b.onclick=()=>{ui.g=b.dataset.g;ui.open={};saveUi();$$('#v-list .seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderList()});

/* presupuesto */
const avg3=id=>{let s=0;for(let i=1;i<=3;i++)s+=sums(mshift(month,-i),cfg.moneda).by[id]||0;return s/3};
const renderBudget=()=>{const mon=cfg.moneda,P=presu(),S=sums(month,mon),T=presuTot(),dl=daysLeft(month);
  $('#bsub').textContent='Mensual · '+mname(month);
  const withB=cfg.gasto.filter(c=>P[c.id]),without=cfg.gasto.filter(c=>!P[c.id]);let spB=0;for(const c of withB)spB+=S.by[c.id]||0;
  const p=T?Math.round(spB/T*100):0,left=T-spB,R=46,C=2*Math.PI*R,cls=spB>T?'bad':p>=85?'warn':'ok';
  $('#bhero').innerHTML=T?`<svg viewBox="0 0 120 120" class="bring ${cls}"><circle cx="60" cy="60" r="${R}" class="track"/><circle cx="60" cy="60" r="${R}" class="val" stroke-dasharray="${(Math.min(p,100)/100*C).toFixed(1)} ${C.toFixed(1)}"/><text x="60" y="58" text-anchor="middle" class="bp">${p}%</text><text x="60" y="74" text-anchor="middle" class="bs">usado</text></svg>
    <div class="btx"><small>${esc(mname(month))}</small><b class="${left<0?'out':''}">${left>=0?'Te quedan '+esc(fmt(left,mon)):'Te pasaste '+esc(fmt(-left,mon))}</b><span>Gastaste ${esc(fmt(spB,mon))} de ${esc(fmt(T,mon))}</span>${left>0&&dl?`<span class="pill">${esc(fmt(left/dl,mon))} por día · ${dl} día${dl>1?'s':''}</span>`:''}</div>`
    :`<div class="btx wide"><span class="bico">${icon('target')}</span><b>Poné un tope por categoría</b><span>Elegí abajo una categoría y cuánto querés gastar por mes. La app te muestra cuánto te queda y te avisa si te pasás.</span></div>`;
  countUp($('#bhero .bp'),'bp',T?p:0,v=>Math.round(v)+'%');
  $('#blist').innerHTML=withB.length?withB.map(c=>{const sp=S.by[c.id]||0,b=P[c.id],q=Math.round(sp/b*100),k=sp>b?'bad':q>=85?'warn':'ok';
    return`<button class="brow" data-b="${esc(c.id)}"><span class="dot sm" style="background:${c.c}">${icon(c.i)}</span><span class="bx"><span class="bl"><b>${esc(c.n)}</b><span class="${k}">${sp>b?'Te pasaste '+esc(fmt(sp-b,mon)):'Quedan '+esc(fmt(b-sp,mon))}</span></span><span class="pbar ${k}"><i style="width:${Math.min(100,q)}%"></i></span><small>${esc(fmt(sp,mon))} de ${esc(fmt(b,mon))}</small></span></button>`}).join(''):'';
  $('#blist').hidden=!withB.length;
  $('#bmore').innerHTML=`<div class="lbl">${withB.length?'Agregar otra categoría':'Elegí una categoría'}</div><div class="cats pick">${without.map(c=>{const a=avg3(c.id);return`<button class="cat" data-b="${esc(c.id)}"><span class="dot" style="background:${c.c}">${icon(c.i)}</span><span class="n">${esc(c.n)}</span>${a?`<span class="p">prom. ${esc(short(a,mon))}</span>`:''}</button>`}).join('')}</div>${without.some(c=>avg3(c.id))?'<p class="note">Debajo de cada una, lo que gastaste en promedio los últimos 3 meses.</p>':''}`};
$('#v-budget').onclick=e=>{const b=e.target.closest('[data-b]');if(b)editBudget(b.dataset.b)};
const editBudget=id=>{const c=catOf('gasto',id),cur=presu()[id]||0,a=Math.round(avg3(id)),mon=cfg.moneda;
  openSheet('Presupuesto mensual',`<div class="lrow" style="border:0"><span class="dot" style="background:${c.c}">${icon(c.i)}</span><span class="tx"><b>${esc(c.n)}</b><small>¿Cuánto querés gastar como máximo por mes?</small></span></div>
   <form id="bf"><div class="big out"><span>${mon==='USD'?'US$':'$'}</span><input id="bamt" inputmode="decimal" placeholder="0" value="${cur?String(cur).replace('.',','):''}" aria-label="Tope mensual"></div>
   ${a?`<button type="button" class="chip sug" id="bsug">Usar mi promedio: ${esc(fmt(a,mon))}</button>`:''}
   <button class="btn">Guardar</button>${cur?'<button type="button" class="btn2 danger" id="bdel" style="width:100%;margin-top:10px">Quitar tope</button>':''}</form>`);
  setTimeout(()=>$('#bamt').focus(),60);if($('#bsug'))$('#bsug').onclick=()=>{$('#bamt').value=String(a)};
  $('#bf').onsubmit=e=>{e.preventDefault();const v=parseAmt($('#bamt').value);if(!v)return toast('Escribí un monto');cfg.presu={...presu(),[id]:v};putCfg();closeDlg();renderBudget();toast(`Tope de ${c.n}: ${fmt(v,mon)} por mes`)};
  if($('#bdel'))$('#bdel').onclick=()=>{const p={...presu()};delete p[id];cfg.presu=p;putCfg();closeDlg();renderBudget()}};

/* informes */
const barsSvg=(S,mon,lab,cur)=>{const n=Math.max(S.length,6),W=300,H=116,bw=W/n,mx=Math.max(1,...S.map(s=>Math.max(s.i,s.g)));
  const grid=[.25,.5,.75,1].map(f=>`<line x1="0" y1="${(H*(1-f)).toFixed(1)}" x2="${W}" y2="${(H*(1-f)).toFixed(1)}" class="gridl"/>`).join('');
  return`<svg viewBox="0 0 ${W} ${H+18}" class="bars" id="rbars">${grid}${S.map((s,i)=>{const x=i*bw+(n-S.length)*bw/2,hi=s.i/mx*H,hg=s.g/mx*H,on=s.k===cur;return`<g class="mb${on?' on':''}" data-m="${s.k}" role="button" tabindex="0" aria-label="${esc(lab(s.k,1))}: ingresos ${esc(fmt(s.i,mon))}, gastos ${esc(fmt(s.g,mon))}"><rect x="${x.toFixed(1)}" y="0" width="${bw.toFixed(1)}" height="${H+18}" rx="4" class="hit"/><rect x="${(x+bw*.16).toFixed(1)}" y="${(H-hi).toFixed(1)}" width="${(bw*.32).toFixed(1)}" height="${Math.max(hi,s.i?1.5:0).toFixed(1)}" rx="2.5" class="bi"/><rect x="${(x+bw*.52).toFixed(1)}" y="${(H-hg).toFixed(1)}" width="${(bw*.32).toFixed(1)}" height="${Math.max(hg,s.g?1.5:0).toFixed(1)}" rx="2.5" class="bg"/><text x="${(x+bw/2).toFixed(1)}" y="${H+13}" text-anchor="middle">${esc(lab(s.k))}</text></g>`}).join('')}</svg>`};
const catRows=(by,pby,tot,mon)=>Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([id,v])=>{const c=catOf('gasto',id),pv=pby[id]||0,d=pv?Math.round((v-pv)/pv*100):null;
    return`<div class="crow"><span class="dot sm" style="background:${c.c}">${icon(c.i)}</span><span class="tx"><b>${esc(c.n)}</b><span class="pbar"><i style="width:${Math.round(v/tot*100)}%;background:${c.c}"></i></span></span><span class="cv"><b>${esc(fmt(v,mon))}</b>${d==null?'<small class="nw">nuevo</small>':`<small class="${d>0?'up':'dn'}">${d>0?'▲':'▼'} ${Math.abs(d)}%</small>`}</span></div>`}).join('');
const renderRepYear=()=>{const mon=curMon(),acct=ui.acct,y=month.slice(0,4),py=String(y-1),isCur=y===today().slice(0,4),lim=isCur?today().slice(5):'12-31';
  $('#rsub').textContent=acct?accOf(acct).n:(mon==='USD'?'Dólares':'Pesos');
  const Y={};for(const[,m]of all()){if(m.tipo==='transferencia'||m.moneda!==mon||(acct&&m.cuenta!==acct))continue;const k=m.fecha.slice(0,4);Y[k]??={k,i:0,g:0};Y[k][m.tipo==='ingreso'?'i':'g']+=m.monto}
  if(!Y[y])Y[y]={k:y,i:0,g:0};const YS=Object.values(Y).sort((a,b)=>a.k.localeCompare(b.k)).slice(-8);
  const MS=[];for(let i=1;i<=12;i++){const k=y+'-'+String(i).padStart(2,'0');MS.push({k,...sums(k,mon,acct)})}
  const cur=sums(y,mon,acct),pby={};let pg=0;for(const m of monthMovs(py,mon,acct))if(m.tipo==='gasto'&&m.fecha.slice(5)<=lim){pg+=m.monto;pby[m.categoria]=(pby[m.categoria]||0)+m.monto}
  const nm=isCur?Number(today().slice(5,7)):12,dG=pg?Math.round((cur.g-pg)/pg*100):null,top=MS.slice().sort((a,b)=>b.g-a.g)[0],big=monthMovs(y,mon,acct).filter(m=>m.tipo==='gasto').sort((a,b)=>b.monto-a.monto)[0];
  const vs=isCur?`${py} a esta altura`:py;
  $('#rep').innerHTML=`<div class="rep-grid"><div class="card"><div class="ch"><h3>Año por año</h3><span class="lg"><i class="bi"></i>Ingresos <i class="bg"></i>Gastos</span></div>${barsSvg(YS,mon,k=>k,y).replace('id="rbars"','id="ybars"')}
     <p class="note">Tocá un año para verlo.</p></div>
   <div class="card"><div class="ch"><h3>${esc(y)} en números</h3></div>
     <div class="facts"><div><small>Gastaste</small><b>${esc(short(cur.g,mon))}</b>${dG==null?'':`<span class="${dG>0?'up':'dn'}">${dG>0?'▲':'▼'} ${Math.abs(dG)}% vs. ${esc(vs)}</span>`}</div>
     <div><small>Ahorraste</small><b class="${cur.i-cur.g<0?'out':'in'}">${esc(short(cur.i-cur.g,mon))}</b><span>ingresos − gastos</span></div>
     <div><small>Promedio por mes</small><b>${esc(short(cur.g/Math.max(1,nm),mon))}</b><span>de gasto</span></div>
     ${top&&top.g?`<div><small>Mes de más gasto</small><b>${esc(short(top.g,mon))}</b><span style="text-transform:capitalize">${esc(mname(top.k))}</span></div>`:''}
     ${big?`<div><small>Gasto más grande</small><b>${esc(short(big.monto,mon))}</b><span>${esc(big.nota||catOf('gasto',big.categoria).n)}</span></div>`:''}</div></div>
   <div class="card"><div class="ch"><h3>Mes a mes</h3></div>${barsSvg(MS,mon,(k,l)=>l?mname(k,1):mname(k).slice(0,3),'')}<p class="note">Tocá un mes para abrirlo.</p></div>
   <div class="card"><div class="ch"><h3>¿En qué se fue?</h3><span class="note">vs. ${esc(vs)}</span></div>${catRows(cur.by,pby,cur.g,mon)||'<p class="note">Todavía no hay gastos este año.</p>'}</div></div>`;
  $('#ybars').onclick=e=>{const g=e.target.closest('[data-m]');if(g&&g.dataset.m!==y)go(g.dataset.m>y?1:-1,()=>{month=g.dataset.m+month.slice(4)})};
  $('#rbars').onclick=e=>{const g=e.target.closest('[data-m]');if(g){per='mes';month=g.dataset.m;render()}}};
const renderRep=()=>{if(per==='año')return renderRepYear();const mon=curMon(),acct=ui.acct,ms=[];for(let i=11;i>=0;i--)ms.push(mshift(month,-i));const S=ms.map(k=>({k,...sums(k,mon,acct)}));
  $('#rsub').textContent=acct?accOf(acct).n:(mon==='USD'?'Dólares':'Pesos');
  const f0=S.findIndex(s=>s.i||s.g),SB=S.slice(f0<0?6:Math.min(f0,6));
  const bars=barsSvg(SB,mon,(k,l)=>l?mname(k,1):mname(k).slice(0,3),month);
  const act=S.filter(s=>s.i||s.g),avgG=act.length?act.reduce((t,s)=>t+s.g,0)/act.length:0,avgS=act.length?act.reduce((t,s)=>t+s.i-s.g,0)/act.length:0;
  const cur=S[11],prev=S[10],pk=mname(prev.k);
  const rows=catRows(cur.by,prev.by,cur.g,mon);
  const mm=monthMovs(month,mon,acct).filter(m=>m.tipo==='gasto'),byDay={};for(const m of mm)byDay[m.fecha]=(byDay[m.fecha]||0)+m.monto;
  const topDay=Object.entries(byDay).sort((a,b)=>b[1]-a[1])[0],biggest=mm.slice().sort((a,b)=>b.monto-a.monto)[0];
  const days=month===today().slice(0,7)?Number(today().slice(8)):daysIn(month),dG=prev.g?Math.round((cur.g-prev.g)/prev.g*100):null;
  const who={};if(cfg.miembros.length>1)for(const m of mm)if(m.quien)who[m.quien]=(who[m.quien]||0)+m.monto;
  $('#rep').innerHTML=`<div class="rep-grid"><div class="card"><div class="ch"><h3>Últimos ${SB.length} meses</h3><span class="lg"><i class="bi"></i>Ingresos <i class="bg"></i>Gastos</span></div>
     ${bars}
     <div class="kp3"><div><small>Gasto promedio</small><b>${esc(short(avgG,mon))}</b><span>por mes</span></div><div><small>Ahorro promedio</small><b class="${avgS<0?'out':'in'}">${esc(short(avgS,mon))}</b><span>por mes</span></div></div></div>
   <div class="card"><div class="ch"><h3>${esc(mname(month))} en números</h3></div>
     <div class="facts"><div><small>Gastaste</small><b>${esc(fmt(cur.g,mon))}</b>${dG==null?'':`<span class="${dG>0?'up':'dn'}">${dG>0?'▲':'▼'} ${Math.abs(dG)}% vs. ${esc(pk)}</span>`}</div>
     <div><small>Promedio por día</small><b>${esc(fmt(cur.g/Math.max(1,days),mon))}</b></div>
     ${topDay?`<div><small>Día de más gasto</small><b>${esc(fmt(topDay[1],mon))}</b><span>${esc(dlab(topDay[0]))}</span></div>`:''}
     ${biggest?`<div><small>Gasto más grande</small><b>${esc(fmt(biggest.monto,mon))}</b><span>${esc(biggest.nota||catOf('gasto',biggest.categoria).n)}</span></div>`:''}</div></div>
   <div class="card${Object.keys(who).length?'':' wide'}"><div class="ch"><h3>¿En qué se fue?</h3><span class="note">vs. ${esc(pk)}</span></div>${rows||'<p class="note">Todavía no hay gastos este mes.</p>'}</div>
   ${Object.keys(who).length?`<div class="card"><div class="ch"><h3>Por persona</h3></div>${Object.entries(who).sort((a,b)=>b[1]-a[1]).map(([n,v])=>`<div class="crow"><span class="dot sm av">${esc(n.slice(0,1).toUpperCase())}</span><span class="tx"><b>${esc(n)}</b><span class="pbar"><i style="width:${Math.round(v/cur.g*100)}%"></i></span></span><span class="cv"><b>${esc(fmt(v,mon))}</b></span></div>`).join('')}</div>`:''}</div>`;
  $('#rbars').onclick=e=>{const g=e.target.closest('[data-m]');if(g){month=g.dataset.m;render()}}};

/* navegación */
const show=v=>{view=v;$$('.view').forEach(s=>s.classList.toggle('act',s.id===v));$$('#nav [data-v]').forEach(b=>b.setAttribute('aria-current',b.dataset.v===v?'page':'false'));
  $('main').classList.toggle('pair',v==='v-home');document.body.dataset.view=v;if(v==='v-budget')renderBudget();if(v==='v-rep')renderRep();scrollTo(0,0);fitHome();fxIn()};
$('#nav').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const prev=view;show(b.dataset.v);if(prev!==view&&MO()){const o=$$('#nav [data-v]').map(x=>x.dataset.v),d=Math.sign(o.indexOf(view)-o.indexOf(prev))||1;M.animate([{transform:`translateX(${d*24}px)`,opacity:0},{transform:'none',opacity:1}],{duration:260,easing:EZ})}};
/* cambio de mes o año con transición */
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const step=d=>{month=mshift(month,per==='año'?12*d:d)};
const slideIn=(d,from)=>{const m=$('main'),c=$('#mcur');m.style.transform='';m.style.opacity='';if(RM.matches||!m.animate)return;
  const r=$('#ring');r.classList.add('anim');clearTimeout(slideIn.t);slideIn.t=setTimeout(()=>r.classList.remove('anim'),700);
  m.animate([{transform:`translateX(${(from??d*64)}px)`,opacity:0},{transform:'none',opacity:1}],{duration:300,easing:'cubic-bezier(.2,.8,.2,1)'});
  c.animate([{transform:`translateX(${d*28}px)`,opacity:0},{transform:'none',opacity:1}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'})};
const go=(d,fn)=>{(fn||(()=>step(d)))();render();slideIn(d);fxIn()};
$('#mprev').onclick=()=>go(-1);$('#mnext').onclick=()=>go(1);
$('#mcur').onclick=()=>{const t=today().slice(0,7);if(pk()===(per==='año'?t.slice(0,4):t))return;const d=t>month?1:-1;go(d,()=>{month=t})};
$('#perseg').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||b.dataset.p===per)return;per=b.dataset.p;if(per==='mes'&&month.slice(0,4)===today().slice(0,4))month=today().slice(0,7);render();fxIn();
  const m=$('main');if(!RM.matches&&m.animate)m.animate([{transform:'scale(.97)',opacity:0},{transform:'none',opacity:1}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'})};
/* deslizar: el contenido sigue al dedo y se va hacia el costado */
let sx=null,sy=null,drag=false;const M=$('main');
M.addEventListener('touchstart',e=>{if(vOn||e.target.closest('.chart .sg,input,.bars,.sugs'))return sx=null;sx=e.touches[0].clientX;sy=e.touches[0].clientY;drag=false},{passive:true});
M.addEventListener('touchmove',e=>{if(sx==null||vOn)return;const dx=e.touches[0].clientX-sx,dy=e.touches[0].clientY-sy;
  if(!drag){if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){sx=null;return}if(Math.abs(dx)>12)drag=true}
  if(drag&&!RM.matches){M.style.transform=`translateX(${dx*.55}px)`;M.style.opacity=String(Math.max(.35,1-Math.abs(dx)/700))}},{passive:true});
const endDrag=e=>{if(sx==null)return;const dx=(e.changedTouches?.[0]?.clientX??sx)-sx;sx=null;if(!drag)return;drag=false;
  if(Math.abs(dx)>70){const d=dx<0?1:-1;if(RM.matches||!M.animate){go(d);return}
    const a=M.animate([{transform:M.style.transform,opacity:M.style.opacity||1},{transform:`translateX(${-d*innerWidth*.45}px)`,opacity:0}],{duration:140,easing:'ease-in'});
    a.onfinish=()=>{step(d);render();slideIn(d,d*innerWidth*.45)}}
  else{const t=M.style.transform,o=M.style.opacity;M.style.transform='';M.style.opacity='';if(t&&M.animate)M.animate([{transform:t,opacity:o||1},{transform:'none',opacity:1}],{duration:200,easing:'ease-out'})}};
M.addEventListener('touchend',endDrag,{passive:true});M.addEventListener('touchcancel',endDrag,{passive:true});
let vy=null,vx=0,vOn=false,vDir=null,backTo='v-home';
const atBottom=()=>innerHeight+scrollY>=document.documentElement.scrollHeight-4;
const openList=()=>{backTo=view==='v-list'?backTo:view;M.style.transform='';M.style.opacity='';show('v-list');
  if(!RM.matches&&M.animate)M.animate([{transform:'translateY(42vh)',opacity:0},{transform:'none',opacity:1}],{duration:340,easing:'cubic-bezier(.2,.8,.2,1)'})};
const closeList=()=>{M.style.transform='';M.style.opacity='';show(backTo||'v-home');
  if(!RM.matches&&M.animate)M.animate([{transform:'translateY(-36px)',opacity:0},{transform:'none',opacity:1}],{duration:300,easing:'cubic-bezier(.2,.8,.2,1)'})};
document.addEventListener('touchstart',e=>{vy=null;vOn=false;if(drag||innerWidth>=900||e.touches.length!==1||dlg.open||$('#tour')||e.target.closest('input,select,textarea,.nav,.sugs'))return;
  vDir=view!=='v-list'?(atBottom()?'up':null):(scrollY<=0?'down':null);if(!vDir)return;vy=e.touches[0].clientY;vx=e.touches[0].clientX},{passive:true});
document.addEventListener('touchmove',e=>{if(vy==null||drag)return;const dy=e.touches[0].clientY-vy,dx=e.touches[0].clientX-vx;
  if(!vOn){if(Math.abs(dx)>14&&Math.abs(dx)>Math.abs(dy)){vy=null;return}if(vDir==='up'?dy<-14:dy>14)vOn=true;else{if(vDir==='down'&&dy<-6)vy=null;return}}
  if(RM.matches)return;const p=vDir==='up'?Math.min(0,dy):Math.max(0,dy);M.style.transform=`translateY(${(p*.4).toFixed(1)}px)`;M.style.opacity=String(Math.max(.45,1-Math.abs(p)/650))},{passive:true});
const vEnd=e=>{if(vy==null)return;const dy=(e.changedTouches?.[0]?.clientY??vy)-vy;vy=null;if(!vOn)return;vOn=false;
  if(vDir==='up'?dy<-60:dy>70){vDir==='up'?openList():closeList();return}
  const t=M.style.transform,o=M.style.opacity;M.style.transform='';M.style.opacity='';if(t&&M.animate)M.animate([{transform:t,opacity:o||1},{transform:'none',opacity:1}],{duration:200,easing:'ease-out'})};
document.addEventListener('touchend',vEnd,{passive:true});document.addEventListener('touchcancel',vEnd,{passive:true});
$('#hup').onclick=openList;$('#ldown').onclick=closeList;

/* hoja de diálogo */
const dlg=$('#dlg');const closeDlg=()=>{if(closingA)return;const done=()=>{if(dlg.open)dlg.close();dlg.classList.remove('kpad');sheetTitle='';if(closingA){closingA.cancel();closingB?.cancel();closingA=closingB=null}};
  if(!dlg.open||!MO())return done();
  closingA=dlg.animate([{transform:'none',opacity:1},{transform:'translateY(56px)',opacity:0}],{duration:180,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'});
  try{closingB=dlg.animate([{opacity:1},{opacity:0}],{duration:180,fill:'forwards',pseudoElement:'::backdrop'})}catch(e){}
  closingA.onfinish=done};
const openSheet=(title,body,back)=>{stopClosing();const was=dlg.open,swap=was&&title!==sheetTitle,dir=sheetDir||1;sheetDir=0;sheetTitle=title;dlg.classList.remove('kpad');$('#sheet').innerHTML=`<div class="shd">${back?`<button class="ib" id="sback" aria-label="Volver">${icon('back')}</button>`:''}<h3>${esc(title)}</h3><button class="ib" id="sclose" aria-label="Cerrar">${icon('x')}</button></div>${body}`;
  $('#sclose').onclick=closeDlg;if(back)$('#sback').onclick=()=>{sheetDir=-1;back()};if(!dlg.open)dlg.showModal();if(swap)sheetSwap(dir)};
dlg.addEventListener('click',e=>{if(e.target===dlg)closeDlg()});

/* anotar: teclado propio, 2 toques desde la dona */
let F=null;
const evalExpr=s=>{const t=s.replace(/,/g,'.').match(/[+\-]?[^+\-]+/g);if(!t)return 0;let v=0;for(const x of t){const n=parseFloat(x);if(isFinite(n))v+=n}return Math.round(v*100)/100};
const showAmt=v=>v.toLocaleString('es-UY',{maximumFractionDigits:2});
const fmtTyped=s=>{if(!s)return'0';if(/[+\-]/.test(s.slice(1)))return showAmt(evalExpr(s));const[intP,decP]=s.split(',');const intFmt=(Number(intP)||0).toLocaleString('es-UY');return decP!==undefined?intFmt+','+decP:intFmt};
const noteSugs=(tipo,cat)=>{const c={};for(const[,m]of all())if(m.tipo===tipo&&m.categoria===cat&&m.nota){const k=m.nota.trim();c[k]=(c[k]||0)+1+(m.fecha>mshift(today().slice(0,7),-3)?2:0)}return Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([k])=>k)};
const ensureCard=()=>{if(cfg.defGasto)return;let c=cfg.cuentas.find(a=>a.i==='card'||/tarjeta|cr[eé]dito/i.test(a.n));if(!c){c={id:'tarjeta',n:'Tarjeta de crédito',i:'card',c:'#64748b',mon:cfg.moneda,ini:0};cfg.cuentas.push(c)}cfg.defGasto=c.id;putCfg()};
const openAdd=(tipo,pre={},id=null)=>{if(tipo==='gasto'&&!id)ensureCard();const accs=cfg.cuentas;const la=ui.acct||(tipo==='gasto'&&!id?cfg.defGasto:null)||lsGet('gf.lastAcc',null);const defAcc=accs.some(a=>a.id===la)?la:accs[0]?.id;const src=pre.cuenta||defAcc;
  F={tipo,id,ex:pre.monto?String(pre.monto).replace('.',','):'',categoria:pre.categoria||null,pick:!pre.categoria,cuenta:src,cuenta_destino:pre.cuenta_destino||accs.find(a=>a.id!==src)?.id||null,
    quien:pre.quien||(id?null:cfg.miembros.length===1?cfg.miembros[0]:getYo()||(getYo()===null&&cfg.miembros.includes(ui.lastMem)?ui.lastMem:null)),fecha:pre.fecha||today(),nota:pre.nota||'',md:pre.monto_destino?String(pre.monto_destino):'',fx:pre._fx||null,rep:false};
  stopClosing();const was=dlg.open;sheetTitle='';if(!dlg.open)dlg.showModal();dlg.classList.add('kpad');paintAdd();if(was)sheetSwap(1)};
const paintAdd=()=>{const t=F.tipo,acc=accOf(F.cuenta),sym=acc.mon==='USD'?'US$':'$',cls=t==='gasto'?'out':t==='ingreso'?'in':'tr';
  const dlab2=F.fecha===today()?'Hoy':dlab(F.fecha).replace(/^\w/,c=>c.toUpperCase());
  const sel=(id,items,cur,lab,ic,al)=>`<label class="mchip">${icon(ic)}<span>${esc(lab)}</span>${icon('chev','i cv')}<select id="${id}" aria-label="${esc(al||lab)}">${items.map(x=>`<option value="${esc(x.id)}"${x.id===cur?' selected':''}>${esc(x.n)}</option>`).join('')}</select></label>`;
  const accItems=cfg.cuentas.map(a=>({id:a.id,n:a.n+(a.mon==='USD'?' (US$)':'')}));
  const c=F.categoria&&catOf(t,F.categoria);
  let mid='';
  if(t==='transferencia'){const diff=F.cuenta_destino&&accOf(F.cuenta).mon!==accOf(F.cuenta_destino).mon;
    mid=`<div class="trf">${sel('fa',accItems,F.cuenta,acc.n,accOf(F.cuenta).i,'Cuenta de origen')}<span class="arr">${icon('chevr')}</span>${sel('fb',accItems.filter(a=>a.id!==F.cuenta),F.cuenta_destino,accOf(F.cuenta_destino).n,accOf(F.cuenta_destino).i,'Cuenta de destino')}</div>${diff?`<input class="fld" id="fmd" inputmode="decimal" placeholder="Monto que llega (${accOf(F.cuenta_destino).mon==='USD'?'US$':'$'})" value="${esc(F.md)}">`:''}`}
  else if(F.pick||!c)mid=`<div class="lbl">¿En qué categoría?</div><div class="cats pick" id="pcats">${cfg[t].map(x=>`<button type="button" class="cat" aria-pressed="${x.id===F.categoria}" data-c="${esc(x.id)}"><span class="dot" style="background:${x.c}">${icon(x.i)}</span><span class="n">${esc(x.n)}</span></button>`).join('')}</div><button type="button" class="lnk catedit" id="cated">${icon('tag')}Agregar o editar categorías</button>`;
  else{const sg=noteSugs(t,F.categoria).filter(s=>s!==F.nota);
    mid=`<button type="button" class="selcat" id="chg"><span class="dot" style="background:${c.c}">${icon(c.i)}</span><span class="tx"><b>${esc(c.n)}</b><small>Tocá para cambiar la categoría</small></span>${icon('chev','i')}</button>
     <input class="fld note" id="fnota" maxlength="140" placeholder="Nota (opcional): ej. supermercado" value="${esc(F.nota)}" aria-label="Nota">${sg.length?`<div class="sugs" id="sugs">${sg.map(s=>`<button type="button" class="chip">${esc(s)}</button>`).join('')}</div>`:''}`}
  $('#sheet').innerHTML=`<div class="shd ka"><div class="seg tseg" id="tseg">${[['gasto','Gasto'],['ingreso','Ingreso'],['transferencia','Transferir']].filter(([k])=>k!=='transferencia'||cfg.cuentas.length>1||t==='transferencia').map(([k,n])=>`<button type="button" data-t="${k}" aria-pressed="${k===t}">${n}</button>`).join('')}</div>${F.id?`<button class="ib danger" id="fdel" aria-label="Borrar">${icon('trash')}</button>`:''}<button class="ib" id="sclose" aria-label="Cerrar">${icon('x')}</button></div>
   <div class="amtbox ${cls}"><span class="cur">${sym}</span><span class="amv" id="av">${esc(fmtTyped(F.ex))}</span>${/[+\-]/.test(F.ex.slice(1))?`<small class="ex">${esc(F.ex.replace(/\+/g,' + ').replace(/(.)-/g,'$1 − '))}</small>`:''}</div>
   <div class="metas"><label class="mchip">${icon('cal')}<span>${esc(dlab2)}</span><input type="date" id="fdate" value="${esc(F.fecha)}" aria-label="Fecha"></label>${t!=='transferencia'&&cfg.cuentas.length>1?sel('facc',[...accItems,{id:'__edit',n:'Editar cuentas…'}],F.cuenta,acc.n,acc.i,'Cuenta'):''}${t!=='transferencia'&&!F.id&&!F.fx?`<button type="button" class="mchip${F.rep?' on':''}" id="frep" aria-pressed="${F.rep}">${icon('repeat')}<span>${F.rep?'Cada mes':'Repetir'}</span></button>`:''}${t!=='transferencia'&&cfg.miembros.length>1?sel('fwho',[{id:'',n:'Sin indicar'},...cfg.miembros.map(n=>({id:n,n}))],F.quien||'',F.quien||'¿Quién?','users','Persona'):''}</div>
   <div class="mid">${mid}</div>
   <div class="kp" id="kp">${['1','2','3','⌫','4','5','6','+','7','8','9','−',',','0'].map(k=>`<button type="button" data-k="${k}" class="${/[⌫+−]/.test(k)?'op':''}"${k==='⌫'?' aria-label="Borrar número"':''}>${k}</button>`).join('')}<button type="button" class="ok ${cls}" id="fok">${icon('check')}<span>${F.id?'Guardar':'Listo'}</span></button></div>`;
  $('#sclose').onclick=closeDlg;
  $('#tseg').onclick=e=>{const b=e.target.closest('[data-t]');if(!b||b.dataset.t===F.tipo)return;F.tipo=b.dataset.t;if(F.tipo!=='transferencia'&&!cfg[F.tipo].some(x=>x.id===F.categoria)){F.categoria=null;F.pick=true}paintAdd()};
  $('#kp').onpointerdown=()=>{const a=document.activeElement;if(a&&a.matches('input,textarea'))a.blur()};$('#kp').onclick=e=>{const b=e.target.closest('[data-k]');if(b)kpKey(b.dataset.k)};$('#fok').onclick=saveAdd;
  $('#fdate').onchange=e=>{F.fecha=e.target.value||today();paintAdd()};
  if($('#facc'))$('#facc').onchange=e=>{if(e.target.value==='__edit'){dlg.classList.remove('kpad');return openAccounts()}F.cuenta=e.target.value;paintAdd()};if($('#cated'))$('#cated').onclick=()=>{dlg.classList.remove('kpad');openCats(F.tipo)};if($('#fwho'))$('#fwho').onchange=e=>{F.quien=e.target.value||null;paintAdd()};
  if($('#fa'))$('#fa').onchange=e=>{F.cuenta=e.target.value;if(F.cuenta_destino===F.cuenta)F.cuenta_destino=cfg.cuentas.find(a=>a.id!==F.cuenta)?.id;paintAdd()};
  if($('#fb'))$('#fb').onchange=e=>{F.cuenta_destino=e.target.value;paintAdd()};if($('#fmd'))$('#fmd').oninput=e=>{F.md=e.target.value};
  if($('#pcats'))$('#pcats').onclick=e=>{const b=e.target.closest('[data-c]');if(b){F.categoria=b.dataset.c;F.pick=false;paintAdd();sheetSwap(1)}};
  if($('#chg'))$('#chg').onclick=()=>{F.pick=true;paintAdd();sheetSwap(-1)};
  if($('#fnota')){$('#fnota').oninput=e=>{F.nota=e.target.value};$('#fnota').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.target.blur()}}}if($('#frep'))$('#frep').onclick=()=>{F.rep=!F.rep;paintAdd();if(F.rep)toast(`Se va a anotar solo el día ${+F.fecha.slice(8)} de cada mes`)};
  if($('#sugs'))$('#sugs').onclick=e=>{const b=e.target.closest('.chip');if(b){F.nota=b.textContent;paintAdd()}};
  if($('#fdel'))$('#fdel').onclick=()=>{const id=F.id,m=movs[id];closeDlg();delMov(id);toast('Borrado',()=>putMov(id,m))};fitAv()};
const kpKey=k=>{let s=F.ex;if(k==='⌫')s=s.slice(0,-1);else if(k==='+'||k==='−'){const o=k==='+'?'+':'-';if(!s)return;s=/[+\-]$/.test(s)?s.slice(0,-1)+o:s+o}
  else if(k===','){const last=s.split(/[+\-]/).pop();if(last.includes(','))return shake();s+=last?',':'0,'}
  else{const last=s.split(/[+\-]/).pop();if(/,\d\d$/.test(last)||last.replace(',','').length>=9)return shake();s=(s==='0'?'':s)+k}
  F.ex=s;$('#av').textContent=fmtTyped(s);bump();const ex=$('.amtbox .ex');const show=/[+\-]/.test(s.slice(1));
  if(show){const t=s.replace(/\+/g,' + ').replace(/(.)-/g,'$1 − ');if(ex)ex.textContent=t;else $('.amtbox').insertAdjacentHTML('beforeend',`<small class="ex">${esc(t)}</small>`)}else if(ex)ex.remove()};
dlg.addEventListener('keydown',e=>{if(!dlg.classList.contains('kpad')||e.target.matches('input:not([type=date]),select'))return;const m={Backspace:'⌫','-':'−','.':',',',':','};const k=m[e.key]||(/^[0-9+]$/.test(e.key)?e.key:null);
  if(k){e.preventDefault();kpKey(k)}else if(e.key==='Enter'){e.preventDefault();saveAdd()}});
const saveAdd=()=>{const raw=evalExpr(F.ex||'0');if(!F.ex){shake();toast('Escribí el monto con el teclado');return}if(raw<=0){shake();toast('El monto tiene que ser mayor a cero');return}
  const monto=raw,m={tipo:F.tipo,monto,monto_destino:null,moneda:accOf(F.cuenta).mon,categoria:null,cuenta:F.cuenta,cuenta_destino:null,quien:F.quien||'',fecha:F.fecha||today(),nota:String(F.nota||'').trim().slice(0,140)};
  if(F.tipo==='transferencia'){if(!F.cuenta_destino||F.cuenta_destino===F.cuenta)return toast('Elegí la cuenta de destino');m.cuenta_destino=F.cuenta_destino;
    if(accOf(F.cuenta).mon!==accOf(F.cuenta_destino).mon){const m2=parseAmt(F.md);if(!m2)return toast('Escribí el monto que llega');m.monto_destino=m2}}
  else{if(!F.categoria){toast('Elegí una categoría');return}m.categoria=F.categoria}
  let id=F.id||F.fx||newId(),fj=null;
  if(F.rep&&!F.id&&!F.fx&&F.tipo!=='transferencia'){fj={id:newId(),tipo:F.tipo,cat:F.categoria,n:m.nota,monto,aviso:false,dia:+m.fecha.slice(8),cuenta:F.cuenta,alta:m.fecha,skip:[],on:true};cfg.fijos=[...(cfg.fijos||[]),fj];id=fxId(fj,m.fecha.slice(0,7));putCfg()}
  const prev=movs[id];m.creado=prev?.creado||new Date().toISOString();m.editado=prev?new Date().toISOString():null;
  ui.lastMem=F.quien||ui.lastMem;lsSet('gf.lastAcc',F.cuenta);saveUi();closeDlg();
  if(!m.fecha.startsWith(pk()))month=m.fecha.slice(0,7);putMov(id,m);
  toast(fj?`Anotado. Se repite solo el día ${fj.dia} de cada mes`:prev?'Cambios guardados':m.tipo==='transferencia'?'Transferencia anotada':`${m.tipo==='gasto'?'Gasto':'Ingreso'} de ${fmt(monto,m.moneda)} en ${catOf(m.tipo,m.categoria).n}`,prev?null:()=>delMov(id));afterSave(id,m)};
$('#addg').onclick=()=>openAdd('gasto');$('#addi').onclick=()=>openAdd('ingreso');$$('.hadd').forEach(b=>b.onclick=()=>openAdd(b.dataset.t));
$('#trb').onclick=()=>{if(cfg.cuentas.length<2){toast('Agregá otra cuenta para transferir');return openAccounts()}openAdd('transferencia')};

/* elegir cuenta */
$('#acctb').onclick=()=>{const rows=[{id:'',n:'Todas las cuentas',i:'wallet'},...cfg.cuentas];
  openSheet('Cuentas',`<div class="menu">${rows.map(a=>`<button class="mi${(ui.acct||'')===a.id?' on':''}" data-a="${esc(a.id)}">${icon(a.i)}<span style="flex:1">${esc(a.n)}</span><span class="amt">${a.id?esc(fmt(saldo(a),a.mon)):''}</span></button>`).join('')}</div><button class="btn2" id="toacc" style="width:100%;margin-top:10px">Editar cuentas</button>`);
  $('#sheet .menu').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;ui.acct=b.dataset.a||null;saveUi();closeDlg();render()};$('#toacc').onclick=openAccounts};

/* guía de primeros pasos */
const TOUR=[['#hcats','Resumen y anotación rápida','Arriba ves la gráfica de gastos del mes y acá cada categoría con su porcentaje. Tocá cualquiera para anotar en 2 toques.'],['.hacts,#nav .acts','Gasto o ingreso','Tocá <b class="out">− Gasto</b> o <b class="in">+ Ingreso</b> para anotar con el teclado, eligiendo cuenta, fecha y nota.'],['.mbar','Cambiá de mes','Usá las flechas o deslizá la pantalla hacia los costados.'],['#nav [data-v=v-budget]','Ponete topes','En Presupuesto elegís cuánto gastar por categoría y ves cuánto te queda.'],['#menub','Todo lo demás','Categorías, cuentas, familia e <b>Importar de Monefy</b> están en el menú.']];
let tourOn=false;const maybeTour=()=>{if(!authSettled||tourOn||lsGet('gf.tour',0)||document.body.classList.contains('gated')||dlg.open)return;tourOn=true;tourT=setTimeout(()=>tour(0),700)};
const tour=i=>{$('#tour')?.remove();if(document.body.classList.contains('gated')||dlg.open){tourOn=false;return}if(i>=TOUR.length){lsSet('gf.tour',1);tourOn=false;maybeYo();return}const[sel,t,d]=TOUR[i],el=$$(sel).find(e=>e.getClientRects().length)||$(sel);if(!el||!el.getClientRects().length)return tour(i+1);
  if(view!=='v-home'&&i===0)show('v-home');const r=el.getBoundingClientRect(),pad=6,below=r.top+r.height/2<innerHeight/2;
  document.body.insertAdjacentHTML('beforeend',`<div class="tour" id="tour" role="dialog" aria-label="${esc(t)}"><div class="hole" style="left:${r.left-pad}px;top:${r.top-pad}px;width:${r.width+pad*2}px;height:${r.height+pad*2}px"></div>
   <div class="bub" style="${below?`top:${Math.min(innerHeight-190,r.bottom+14)}px`:`bottom:${Math.min(innerHeight-190,innerHeight-r.top+14)}px`}"><small>${i+1} de ${TOUR.length}</small><b>${t}</b><p>${d}</p><div class="tb"><button class="link" id="tskip">Saltar</button><button class="btn" id="tnext">${i<TOUR.length-1?'Siguiente':'¡Empezar!'}</button></div></div></div>`);
  $('#tnext').onclick=()=>tour(i+1);$('#tskip').onclick=()=>tour(TOUR.length);$('#tnext').focus()};

/* menú */
const openMenu=()=>{openSheet('Menú',`<div class="menu">
  <button class="mi" data-m="cat">${icon('tag')}<span>Categorías<small>De gastos y de ingresos: agregar, cambiar o quitar</small></span></button><button class="mi" data-m="acc">${icon('wallet')}<span>Cuentas<small>Efectivo, tarjeta y cuál se usa por defecto</small></span></button>
  <button class="mi" data-m="fam">${icon('users')}<span>Familia<small>Invitar y quién gasta</small></span></button><button class="mi" data-m="set">${icon('gear')}<span>Ajustes<small>Tema (claro u oscuro), moneda e instalar</small></span></button><button class="mi" data-m="imp">${icon('upload')}<span>Importar de Monefy<small>Traé tus años anteriores</small></span></button><button class="mi" data-m="fx">${icon('repeat')}<span>Gastos fijos<small>Alquiler, luz, sueldo: se anotan solos cada mes</small></span></button><button class="mi" data-m="exp">${icon('download')}<span>Exportar movimientos<small>Planilla para Excel o CSV</small></span></button><button class="mi" data-m="help">${icon('help')}<span>Cómo se usa<small>Ver la guía de nuevo</small></span></button></div>`);
  $('#sheet .menu').onclick=e=>{const b=e.target.closest('[data-m]');if(b)({cat:()=>openCats('gasto'),acc:openAccounts,fam:openFamily,set:openSettings,imp:openImport,exp:()=>openExport(),fx:openFijos,help:()=>{closeDlg();lsSet('gf.tour',0);tourOn=true;show('v-home');tourT=setTimeout(()=>tour(0),250)}})[b.dataset.m]()}};
$('#menub').onclick=openMenu;

/* categorías */
const openCats=t=>{openSheet('Categorías',`<div class="seg" role="group"><button data-t="gasto" aria-pressed="${t==='gasto'}">Gastos</button><button data-t="ingreso" aria-pressed="${t==='ingreso'}">Ingresos</button></div>
  <div>${cfg[t].map((c,i)=>`<div class="lrow"><span class="dot sm" style="background:${c.c}">${icon(c.i)}</span><span class="tx">${esc(c.n)}</span><button class="btn2" data-e="${i}">Editar</button></div>`).join('')}</div>
  <button class="btn" id="newc">Agregar categoría</button><p class="note">Los movimientos ya anotados conservan su categoría aunque la borres.</p>`,openMenu);
  $$('#sheet .seg button').forEach(b=>b.onclick=()=>openCats(b.dataset.t));
  $$('#sheet [data-e]').forEach(b=>b.onclick=()=>editCat(t,+b.dataset.e));$('#newc').onclick=()=>editCat(t,-1)};
const editCat=(t,i)=>{const c=i>=0?{...cfg[t][i]}:{id:null,n:'',i:'tag',c:COLS[cfg[t].length%COLS.length]};
  const paint=()=>{openSheet(i>=0?'Editar categoría':'Nueva categoría',`<form id="cf"><input class="fld" id="cn" maxlength="30" placeholder="Nombre" value="${esc(c.n)}" aria-label="Nombre" required>
   <div class="lbl">Ícono</div><div class="icons" id="ci">${CAT_ICONS.map(k=>`<button type="button" aria-label="Ícono ${k}" aria-pressed="${k===c.i}" data-i="${k}">${icon(k)}</button>`).join('')}</div>
   <div class="lbl">Color</div><div class="cols" id="cc">${COLS.map(k=>`<button type="button" aria-label="Color ${k}" aria-pressed="${k===c.c}" data-c="${k}" style="background:${k}"></button>`).join('')}</div>
   <button class="btn">Guardar</button>${i>=0?'<button type="button" class="btn2 danger" id="cdel" style="width:100%;margin-top:10px">Borrar categoría</button>':''}</form>`,()=>openCats(t));
   $('#ci').onclick=e=>{const b=e.target.closest('[data-i]');if(b){c.n=$('#cn').value;c.i=b.dataset.i;paint()}};
   $('#cc').onclick=e=>{const b=e.target.closest('[data-c]');if(b){c.n=$('#cn').value;c.c=b.dataset.c;paint()}};
   $('#cf').onsubmit=e=>{e.preventDefault();c.n=$('#cn').value.trim().slice(0,30);if(!c.n)return;if(!c.id)c.id=sid(c.n);
     if(i>=0)cfg[t][i]=c;else cfg[t].push(c);putCfg();openCats(t)};
   if(i>=0)$('#cdel').onclick=()=>{if(cfg[t].length<=1)return toast('Tiene que quedar al menos una');cfg[t].splice(i,1);putCfg();openCats(t)}};paint()};

/* cuentas */
const openAccounts=()=>{openSheet('Cuentas',`<div class="lbl" style="margin-top:0">Los gastos se anotan por defecto en</div><select class="fld" id="defg" aria-label="Cuenta por defecto para gastos">${cfg.cuentas.map(a=>`<option value="${esc(a.id)}"${a.id===cfg.defGasto?' selected':''}>${esc(a.n)}</option>`).join('')}</select><div class="lbl">Tus cuentas</div><div>${cfg.cuentas.map((a,i)=>`<div class="lrow"><span class="dot sm" style="background:var(--hd)">${icon(a.i)}</span><span class="tx">${esc(a.n)}<small>${esc(fmt(saldo(a),a.mon))}</small></span><button class="btn2" data-e="${i}">Editar</button></div>`).join('')}</div>
  <button class="btn" id="newa">Agregar cuenta</button>`,openMenu);
  $$('#sheet [data-e]').forEach(b=>b.onclick=()=>editAcc(+b.dataset.e));$('#newa').onclick=()=>editAcc(-1);$('#defg').onchange=e=>{cfg.defGasto=e.target.value;putCfg();toast('Listo: los gastos van a '+accOf(cfg.defGasto).n)}};
const editAcc=i=>{const a=i>=0?{...cfg.cuentas[i]}:{id:null,n:'',i:'wallet',mon:cfg.moneda,ini:0};
  const paint=()=>{openSheet(i>=0?'Editar cuenta':'Nueva cuenta',`<form id="acf"><input class="fld" id="an" maxlength="30" placeholder="Nombre (ej. Banco, Tarjeta)" value="${esc(a.n)}" aria-label="Nombre" required>
   <div class="lbl">Ícono</div><div class="icons" id="ai">${ACC_ICONS.map(k=>`<button type="button" aria-label="Ícono ${k}" aria-pressed="${k===a.i}" data-i="${k}">${icon(k)}</button>`).join('')}</div>
   <div class="lbl">Moneda y saldo inicial</div><div class="row2"><select class="fld" id="amon" aria-label="Moneda"><option value="UYU"${a.mon==='UYU'?' selected':''}>Pesos (UYU)</option><option value="USD"${a.mon==='USD'?' selected':''}>Dólares (USD)</option></select><input class="fld" id="aini" inputmode="text" value="${a.ini?String(a.ini).replace('.',','):''}" placeholder="0 (o -saldo)" aria-label="Saldo inicial"></div>
   <button class="btn">Guardar</button>${i>=0?'<button type="button" class="btn2 danger" id="adel" style="width:100%;margin-top:10px">Borrar cuenta</button>':''}</form>`,openAccounts);
   $('#ai').onclick=e=>{const b=e.target.closest('[data-i]');if(b){a.n=$('#an').value;a.mon=$('#amon').value;const v=parseSignedAmt($('#aini').value);if(v!=null)a.ini=v;a.i=b.dataset.i;paint()}};
   $('#acf').onsubmit=e=>{e.preventDefault();a.n=$('#an').value.trim().slice(0,30);if(!a.n)return;a.mon=$('#amon').value;a.ini=parseSignedAmt($('#aini').value)??0;if(!a.id)a.id=sid(a.n);
     if(i>=0)cfg.cuentas[i]=a;else cfg.cuentas.push(a);putCfg();openAccounts()};
   if(i>=0)$('#adel').onclick=()=>{if(cfg.cuentas.length<=1)return toast('Tiene que quedar al menos una');if(all().some(([,m])=>m.cuenta===a.id||m.cuenta_destino===a.id))return toast('Tiene movimientos: no se puede borrar');cfg.cuentas.splice(i,1);if(ui.acct===a.id)ui.acct=null;putCfg();openAccounts()}};paint()};

/* Quién usa este teléfono: se guarda solo acá. null = no se sabe; '' = prefirió no indicarlo. */
const yoKey=()=>'gf.yo.'+(fam?.id||'local');
const getYo=()=>{const v=lsGet(yoKey(),null);return v&&!cfg.miembros.includes(v)?null:v};
const setYo=n=>lsSet(yoKey(),n);
const adivinaYo=()=>{const u=me?.user_metadata||{},pal=nrm(u.full_name||u.name).split(' '),mail=nrm(String(me?.email||'').split('@')[0]).replace(/ /g,'');
  const c=cfg.miembros.filter(n=>{const p=nrm(n).split(' ')[0];return p.length>2&&(pal.includes(p)||(p.length>3&&mail.startsWith(p)))});return c.length===1?c[0]:null};
const botonesYo=()=>`<div class="pwho" id="pwho">${cfg.miembros.map(n=>`<button type="button" data-n="${esc(n)}">${esc(n)}</button>`).join('')}</div>`;
let yoT;const maybeYo=()=>{clearTimeout(yoT);yoT=setTimeout(()=>{if(mode!=='cloud'||!me||!authSettled||cfg.miembros.length<2||getYo()!==null||tourOn||!lsGet('gf.tour',0)||dlg.open||document.body.classList.contains('gated'))return;
  const g=adivinaYo();if(g){setYo(g);return toast('Este teléfono anota a nombre de '+g)}
  setYo('');openSheet('¿Quién usa este teléfono?',`<p class="note" style="margin:0 0 14px">Queda marcado al anotar. Podés cambiarlo en cada gasto, o después en Familia.</p>${botonesYo()}<button type="button" class="link" id="yono" style="margin-top:10px">Prefiero no indicarlo</button>`);
  $('#pwho').onclick=e=>{const b=e.target.closest('[data-n]');if(b){setYo(b.dataset.n);closeDlg();toast('Listo, '+b.dataset.n)}};$('#yono').onclick=closeDlg},900)};
/* familia */
const copyTxt=async(t,ok)=>{try{await navigator.clipboard.writeText(t);toast(ok)}catch(e){toast('No se pudo copiar')}};
const openFamily=()=>{openSheet('Familia',`${mode==='cloud'&&fam?`<div class="code"><span>Código para unirse a <b>${esc(fam.nombre||'tu familia')}</b></span><strong>${esc(fam.codigo?fam.codigo.replace(/^(.{5})(.{5})$/,'$1-$2'):'······')}</strong><button type="button" class="btn2" id="cpc">Copiar invitación</button></div><p class="note">Entraste como ${esc(me?.email||'')}. <button class="link" id="lo2">Salir</button></p>`
   :`<p class="note">Los datos están solo en este equipo.${hasCloud?' <button class="link" id="tocloud">Entrar con email para compartir con la familia</button>':''}</p>`}
  <div class="lbl">Personas (indicar quién es opcional)</div><div>${cfg.miembros.map((n,i)=>`<div class="lrow"><span class="tx">${esc(n)}</span><button class="btn2" data-d="${i}" aria-label="Quitar ${esc(n)}">Quitar</button></div>`).join('')}</div>
  ${cfg.miembros.length>1?`<div class="lbl">Este teléfono lo usa</div><div class="chips" id="yos">${[...cfg.miembros,''].map(n=>`<button type="button" class="chip" data-yo="${esc(n)}" aria-pressed="${(getYo()||'')===n}">${esc(n||'Sin indicar')}</button>`).join('')}</div>`:''}
  <form id="mf" class="inline" style="margin-top:14px"><input class="fld" id="mn" maxlength="30" placeholder="Agregar persona" aria-label="Nombre"><button class="btn2">Agregar</button></form>`,openMenu);
  if($('#cpc'))$('#cpc').onclick=()=>copyTxt(`Unite a "${fam.nombre}" en Que Rinda: ${location.origin+location.pathname} · Código: ${fam.codigo.replace(/^(.{5})(.{5})$/,'$1-$2')}`,'Invitación copiada');
  if($('#lo2'))$('#lo2').onclick=logout;if($('#tocloud'))$('#tocloud').onclick=()=>{lsSet('gf.modo',null);closeDlg();gate('login')};
  $$('#sheet [data-d]').forEach(b=>b.onclick=()=>{if(cfg.miembros.length<=1)return toast('Tiene que quedar al menos una persona');cfg.miembros.splice(+b.dataset.d,1);putCfg();openFamily()});
  if($('#yos'))$('#yos').onclick=e=>{const b=e.target.closest('[data-yo]');if(b){setYo(b.dataset.yo);openFamily()}};
  $('#mf').onsubmit=e=>{e.preventDefault();const v=$('#mn').value.trim().slice(0,30);if(!v)return;if(cfg.miembros.some(x=>x.toLowerCase()===v.toLowerCase()))return toast('Ya está');
    if(cfg.miembros.length===1&&cfg.miembros[0]==='Yo'&&!all().some(([,m])=>m.quien==='Yo'))cfg.miembros=[];cfg.miembros.push(v);putCfg();openFamily()}};

/* ajustes */
let deferred=null;const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e});addEventListener('appinstalled',()=>{deferred=null;toast('App instalada')});
/* exportar movimientos: Excel (.xlsx real, sin librerías) o CSV */
const expRows=r=>{const L=all().filter(([,m])=>!r||m.fecha.startsWith(r)).sort((a,b)=>b[1].fecha.localeCompare(a[1].fecha)||String(b[1].creado||'').localeCompare(String(a[1].creado||'')));
  return L.map(([,m])=>[m.fecha,m.tipo==='gasto'?'Gasto':m.tipo==='ingreso'?'Ingreso':'Transferencia',m.tipo==='gasto'?-m.monto:m.monto,m.moneda||'UYU',m.categoria?catOf(m.tipo,m.categoria).n:'',accOf(m.cuenta).n,m.cuenta_destino?accOf(m.cuenta_destino).n:'',m.quien||'',m.nota||''])};
const EXPH=['Fecha','Tipo','Monto','Moneda','Categoría','Cuenta','Cuenta destino','Quién','Nota'];
const csv=(r,sep=',')=>{const q=v=>typeof v==='number'?(sep===';'?String(v).replace('.',','):String(v)):/[";,\t\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;return[EXPH,...expRows(r)].map(x=>x.map(q).join(sep)).join('\r\n')};
const crcT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=crcT[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
const zip=files=>{const te=new TextEncoder(),parts=[],cen=[];let off=0;
  for(const[name,txt]of files){const n=te.encode(name),d=te.encode(txt),c=crc32(d),h=new DataView(new ArrayBuffer(30));
    h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(12,0x21,true);h.setUint32(14,c,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,n.length,true);
    const e=new DataView(new ArrayBuffer(46));e.setUint32(0,0x02014b50,true);e.setUint16(4,20,true);e.setUint16(6,20,true);e.setUint16(8,0x0800,true);e.setUint16(14,0x21,true);e.setUint32(16,c,true);e.setUint32(20,d.length,true);e.setUint32(24,d.length,true);e.setUint16(28,n.length,true);e.setUint32(42,off,true);
    parts.push(h,n,d);cen.push(e,n);off+=30+n.length+d.length}
  const cs=cen.reduce((t,x)=>t+x.byteLength,0),z=new DataView(new ArrayBuffer(22));z.setUint32(0,0x06054b50,true);z.setUint16(8,files.length,true);z.setUint16(10,files.length,true);z.setUint32(12,cs,true);z.setUint32(16,off,true);
  return new Blob([...parts,...cen,z],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})};
const xlsx=r=>{const x=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'');
  const col=i=>String.fromCharCode(65+i),serial=f=>Math.round((Date.UTC(+f.slice(0,4),+f.slice(5,7)-1,+f.slice(8,10))-Date.UTC(1899,11,30))/864e5);
  const rows=expRows(r),cell=(v,ri,ci,st)=>typeof v==='number'?`<c r="${col(ci)}${ri}"${st?` s="${st}"`:''}><v>${v}</v></c>`:v===''?'':`<c r="${col(ci)}${ri}" t="inlineStr"${st?` s="${st}"`:''}><is><t xml:space="preserve">${x(v)}</t></is></c>`;
  const body=[`<row r="1">${EXPH.map((h,i)=>cell(h,1,i,3)).join('')}</row>`,...rows.map((rw,k)=>`<row r="${k+2}">${rw.map((v,i)=>i===0?cell(serial(v),k+2,0,1):i===2?cell(v,k+2,2,2):cell(v,k+2,i)).join('')}</row>`)].join('');
  const W=[11,14,13,8,18,18,18,14,40],last=rows.length+1;
  const sheet=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${W.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${body}</sheetData>${rows.length?`<autoFilter ref="A1:I${last}"/>`:''}</worksheet>`;
  const styles=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="2"><numFmt numFmtId="164" formatCode="dd/mm/yyyy"/><numFmt numFmtId="165" formatCode="#,##0.00;[Red]-#,##0.00"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="4"><xf/><xf numFmtId="164" applyNumberFormat="1"/><xf numFmtId="165" applyNumberFormat="1"/><xf fontId="1" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  const R='http://schemas.openxmlformats.org/officeDocument/2006/relationships',P='http://schemas.openxmlformats.org/package/2006/relationships';
  return zip([['[Content_Types].xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`],
    ['_rels/.rels',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${P}"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ['xl/workbook.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="${R}"><sheets><sheet name="Movimientos" sheetId="1" r:id="rId1"/></sheets>${rows.length?`<definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">Movimientos!$A$1:$I$${last}</definedName></definedNames>`:''}</workbook>`],
    ['xl/_rels/workbook.xml.rels',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${P}"><Relationship Id="rId1" Type="${R}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${R}/styles" Target="styles.xml"/></Relationships>`],
    ['xl/worksheets/sheet1.xml',sheet],['xl/styles.xml',styles]])};
const saveBlob=(b,name)=>{const f=new File([b],name,{type:b.type});
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]}))return navigator.share({files:[f],title:name}).catch(()=>{});
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Descargado: '+name)};
let expR=null;
const openExport=(r=expR??(month||today()).slice(0,7))=>{expR=r;const m=(month||today()).slice(0,7),y=m.slice(0,4),n=expRows(r).length,tag=r||'todo';
  openSheet('Exportar movimientos',`<div class="lbl">¿Qué período?</div><div class="chips" id="xr">${[[m,mname(m,true).replace(/^./,c=>c.toUpperCase())],[y,'Año '+y],['','Todo']].map(([k,t])=>`<button class="chip" data-xr="${k}" aria-pressed="${r===k}">${esc(t)}</button>`).join('')}</div>
  <p class="note" style="margin-top:8px">${n?`${n.toLocaleString('es-UY')} movimiento${n>1?'s':''}. Los gastos salen en negativo, así podés sumar la columna Monto.`:'No hay movimientos en ese período.'}</p>
  <div class="lbl">Descargar</div><div class="chips"><button class="btn2" id="xx"${n?'':' disabled'}>Excel (.xlsx)</button><button class="btn2" id="xc"${n?'':' disabled'}>CSV</button><button class="btn2" id="xp"${n?'':' disabled'}>Copiar</button></div>
  <p class="note" style="margin-top:8px">El archivo Excel abre en Excel, Google Sheets y LibreOffice. En el celular se abre el menú de compartir: elegí Drive, WhatsApp o Guardar.</p>`,openMenu);
  $('#xr').onclick=e=>{const b=e.target.closest('[data-xr]');if(b)openExport(b.dataset.xr)};
  $('#xx').onclick=()=>saveBlob(xlsx(r),`movimientos-${tag}.xlsx`);
  $('#xc').onclick=()=>saveBlob(new Blob(['﻿'+csv(r,';')],{type:'text/csv'}),`movimientos-${tag}.csv`);
  $('#xp').onclick=()=>copyTxt(csv(r,'\t'),'Copiado. Pegalo en una planilla.')};
/* borrar la cuenta: si no queda nadie más en la familia, se van también sus datos */
const openDelete=async()=>{if(!navigator.onLine)return toast('Necesitás conexión para borrar la cuenta');
  const{count,error}=await sb.from('familia_usuarios').select('user_id',{count:'exact',head:true}).eq('familia_id',fam.id);
  if(error||count==null)return toast('No se pudo consultar tu familia. Probá de nuevo.');
  const sola=count<=1;
  openSheet('Borrar mi cuenta',`<p>${sola?`Sos la única persona en <b>${esc(fam.nombre||'tu familia')}</b>. Se borran tu cuenta, la familia y <b>todos los movimientos</b>.`:`Se borra tu cuenta. <b>${esc(fam.nombre||'Tu familia')}</b> y sus movimientos quedan para los demás, incluidos los que anotaste vos.`}</p>
  <p class="note">No se puede deshacer. También se borra la copia guardada en este equipo.</p>
  <button type="button" class="btn2" id="dx">Exportar movimientos antes</button>
  <form id="df"><label class="lbl" for="dw" style="display:block">Escribí BORRAR para confirmar</label><input class="fld" id="dw" autocomplete="off" autocapitalize="characters"><button class="btn2 danger" id="dgo" style="width:100%;margin-top:10px" disabled>Borrar mi cuenta</button></form>`,openSettings);
  $('#dx').onclick=()=>openExport('');
  $('#dw').oninput=e=>$('#dgo').disabled=e.target.value.trim().toUpperCase()!=='BORRAR';
  $('#df').onsubmit=async e=>{e.preventDefault();const b=$('#dgo');if(b.disabled)return;b.disabled=true;b.textContent='Borrando…';
    const{error}=await sb.rpc('eliminar_cuenta').then(r=>r,x=>({error:x}));
    if(error){b.disabled=false;b.textContent='Borrar mi cuenta';return toast('No se pudo borrar la cuenta. Probá de nuevo.')}
    outbox=[];if(chan)sb.removeChannel(chan);chan=null;await sb.auth.signOut({scope:'local'}).catch(()=>{});
    mode='local';fam=null;movs={};
    try{Object.keys(localStorage).filter(k=>k.startsWith('gf.')&&k!=='gf.ui').forEach(k=>localStorage.removeItem(k))}catch(e){}
    closeDlg();gate('login');toast('Tu cuenta quedó borrada')}};
const openSettings=()=>{openSheet('Ajustes',`<div class="lbl">Tema</div><div class="chips" id="th">${[['auto','Automático'],['light','Claro'],['dark','Oscuro']].map(([k,n])=>`<button class="chip" data-th="${k}" aria-pressed="${ui.theme===k}">${n}</button>`).join('')}</div>
  <div class="lbl">Moneda del resumen de todas las cuentas</div><div class="chips" id="mo">${[['UYU','Pesos'],['USD','Dólares']].map(([k,n])=>`<button class="chip" data-mo="${k}" aria-pressed="${cfg.moneda===k}">${n}</button>`).join('')}</div>
  <div class="lbl">Instalar</div>${standalone?'<p class="note">Ya estás usando la app instalada.</p>':deferred?'<button class="btn2" id="inst">Instalar la app en este equipo</button>':ios?'<p class="note">En iPhone: tocá Compartir y después “Agregar a inicio”.</p>':'<p class="note">En Android, abrí el menú de Chrome (⋮) y elegí “Instalar app” o “Agregar a pantalla principal”.</p>'}
  <div class="lbl">Exportar</div><button class="btn2" id="dl">Exportar movimientos (Excel o CSV)…</button>
  <div class="lbl">Privacidad</div><p class="note"><a class="link" href="privacidad.html">Cómo se cuidan tus datos</a></p>${mode==='cloud'?'<button class="btn2 danger" id="delacc">Borrar mi cuenta…</button>':''}`,openMenu);
  if($('#delacc'))$('#delacc').onclick=openDelete;
  $('#th').onclick=e=>{const b=e.target.closest('[data-th]');if(b){ui.theme=b.dataset.th;saveUi();MO()&&document.startViewTransition?document.startViewTransition(applyTheme):applyTheme();openSettings()}};
  $('#mo').onclick=e=>{const b=e.target.closest('[data-mo]');if(b){cfg.moneda=b.dataset.mo;putCfg();openSettings()}};
  if($('#inst'))$('#inst').onclick=async()=>{deferred.prompt();await deferred.userChoice;deferred=null;openSettings()};
  $('#dl').onclick=()=>openExport()};

/* importar de Monefy (archivo CSV exportado desde Monefy) */
const nrm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const HINTS=[[/^(luz|ute|electric)/,'bolt'],[/comida|super|mercado|almacen|feria|aliment|food|grocer|carnic|verdu/,'cart'],[/restaur|comer afuera|bar\b|cafe|delivery|eating|pedidos/,'fork'],[/factura|servicio|agua|gas\b|internet|ose\b|antel|util|bill|impuesto|contribuc/,'receipt'],[/coche|auto|nafta|combust|\bcar\b|fuel|taller|peaje/,'car'],[/salud|farmac|medic|mutualista|doctor|health|dentist/,'health'],[/casa|hogar|alquiler|limpieza|home|house|rent|mueble/,'house'],[/regalo|cumple|gift/,'gift'],[/papeler|libreria|utiles/,'book'],[/seguro|banco|tarjeta|prestamo|cuota/,'receipt'],[/belleza|manicur|estetica/,'scissors'],[/campamento|retiro|paseo/,'star'],[/ofrenda|diezmo|iglesia|donac|caridad|misione/,'hand'],[/hijo|nino|bebe|kid|child|pañal|panal/,'kid'],[/educa|escuela|colegio|curso|libro|estud|study|studing|educ|facultad/,'book'],[/ropa|vestim|calzado|cloth|clouth/,'shirt'],[/transporte|taxi|bus\b|omnibus|uber|transport|boleto/,'bus'],[/higiene|cuidado personal|perfum|toilet|hygien|cosmet/,'brush'],[/peluq|belleza|barber/,'scissors'],[/telefono|celular|comunica|phone|movil/,'phone'],[/mascota|perro|gato|veterin|\bpet/,'paw'],[/sueldo|salario|salary|wage|aguinaldo|honorario/,'coins'],[/ahorro|saving|inversi|interes/,'piggy'],[/deporte|gimnasio|sport|ocio|entreten|vacacion|viaje|trip|hotel|cine/,'star']];
const guessIcon=(n,t)=>{const s=nrm(n);for(const[re,i]of HINTS)if(re.test(s))return i;return t==='ingreso'?'plus':'tag'};
const guessAccIcon=n=>{const s=nrm(n);return/efectivo|cash|billetera|contado/.test(s)?'cash':/tarjeta|card|credito|debito/.test(s)?'card':/banco|bank|cuenta|caja de ahorro|brou|itau|santander|scotia|bbva|oca|prex/.test(s)?'bank':/ahorro|saving/.test(s)?'piggy':/ofrenda/.test(s)?'hand':'wallet'};
const parseCsv=t=>{t=t.replace(/^﻿/,'');const first=t.split(/\r?\n/,1)[0],cnt=ch=>first.split(ch).length;const d=cnt('\t')>cnt(',')&&cnt('\t')>cnt(';')?'\t':cnt(';')>cnt(',')?';':',';
  const rows=[];let row=[],f='',q=false;
  for(let i=0;i<t.length;i++){const c=t[i];
    if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
    else if(c==='"'&&!f.trim())q=true;else if(c===d){row.push(f);f=''}
    else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(f);f='';if(row.some(x=>x.trim()))rows.push(row);row=[]}else f+=c}
  row.push(f);if(row.some(x=>x.trim()))rows.push(row);return rows};
const sAmt=s=>{s=String(s??'').replace(/[\s  ']/g,'').replace(/[−–]/g,'-').replace(/US\$|U\$S|\$U|\$/g,'');const neg=/^-|-$|^\(.*\)$/.test(s);s=s.replace(/[-()+]/g,'');if(!/^[\d.,]+$/.test(s))return NaN;
  const v=/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)||/^\d+,\d{1,2}$/.test(s)?Number(s.replace(/\./g,'').replace(',','.')):Number(s.replace(/,/g,''));return isFinite(v)?(neg?-v:v):NaN};
/* fechas: la del archivo sigue el idioma del celular; decide día/mes una vez por archivo */
const dateParts=s=>{s=String(s||'').trim().split(/[ T]/)[0];let m;
  if(m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/))return{y:+m[1],a:+m[3],b:+m[2],fixed:1};
  if(m=s.match(/^(\d{1,2})[.\-](\d{1,2})[.\-](\d{2,4})$/))return{y:+m[3],a:+m[1],b:+m[2],fixed:1};
  if(m=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/))return{y:+m[3],a:+m[1],b:+m[2],slash:1};return null};
const mkDate=(p,mdy)=>{let y=p.y<100?2000+p.y:p.y,d=p.a,mo=p.b;if(p.slash&&mdy){d=p.b;mo=p.a}if(mo<1||mo>12||d<1||d>31||y<1990||y>2100)return null;return y+'-'+pad(mo)+'-'+pad(d)};
const BOOK=/^(to|from|a|de|hacia|desde|para|initial balance|saldo inicial|balance inicial)\s*['"‘’«“](.*)['"‘’»”]\s*$/i;
const sha=async s=>{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return[...new Uint8Array(b)].slice(0,12).map(x=>x.toString(16).padStart(2,'0')).join('')};

/* categorías y cuentas: las que ya existen se reconocen por el nombre; las demás se crean */
const mkRes=(accCur,ini)=>{
  const newCats={gasto:[],ingreso:[]},newAccs=[],catId={},accId={};const used=new Set([...cfg.gasto,...cfg.ingreso].map(c=>c.c));
  const colFor=()=>{const c=COLS.find(x=>!used.has(x))||COLS[(newCats.gasto.length+newCats.ingreso.length)%COLS.length];used.add(c);return c};
  const accOfName=n=>{const k=nrm(n);if(accId[k])return accId[k];const e=cfg.cuentas.find(a=>nrm(a.n)===k)||newAccs.find(a=>nrm(a.n)===k);if(e)return accId[k]=e.id;
    const a={id:sid(n),n:n.slice(0,30),i:guessAccIcon(n),mon:accCur[k]==='USD'?'USD':'UYU',ini:Math.round((ini[k]||0)*100)/100};newAccs.push(a);return accId[k]=a.id};
  const catOfName=(n,t)=>{n=n||'Sin categoría';const k=t+':'+nrm(n);if(catId[k])return catId[k];const e=cfg[t].find(c=>nrm(c.n)===nrm(n))||newCats[t].find(c=>nrm(c.n)===nrm(n));if(e)return catId[k]=e.id;
    const c={id:sid(n),n:n.slice(0,30),i:guessIcon(n,t),c:colFor()};newCats[t].push(c);return catId[k]=c.id};
  return{newCats,newAccs,accOfName,catOfName}};
let IMP=null;
const analyze=async(text,name,forceMdy)=>{
  if(/\u0000/.test(text.slice(0,4000)))return{err:'backup'};
  const rows=parseCsv(text);if(rows.length<2||rows[0].length<5)return{err:rows.length&&/[^\x09\x0a\x0d\x20-\x7e -￿]/.test(text.slice(0,2000))?'backup':'format'};
  const h=rows[0].map(x=>nrm(x));const ix=(names,def)=>{for(const n of names){const i=h.indexOf(n);if(i>=0)return i}return def};
  const C={d:ix(['date','fecha','data','datum'],0),a:ix(['account','cuenta','conta','konto'],1),c:ix(['category','categoria','kategorie'],2),m:ix(['amount','importe','monto','cantidad','valor','betrag'],3),cur:ix(['currency','moneda','divisa','waehrung'],4),n:ix(['description','descripcion','nota','note','notes','comentario'],7)};
  const data=rows.slice(1);const parts=data.map(r=>dateParts(r[C.d]));
  let mdy=forceMdy,ambiguous=false;if(mdy==null){const sl=parts.filter(p=>p&&p.slash);mdy=sl.some(p=>p.b>12)&&!sl.some(p=>p.a>12);ambiguous=sl.length>0&&!sl.some(p=>p.a>12||p.b>12)}
  const items=[],bad=[],otherCur={},ini={};
  data.forEach((r,i)=>{const p=parts[i],fecha=p&&mkDate(p,mdy),amt=sAmt(r[C.m]),acc=(r[C.a]||'').trim(),cat=(r[C.c]||'').trim(),note=(r[C.n]||'').trim().slice(0,140);
    let cur=(r[C.cur]||'').trim().toUpperCase();if(cur==='$U'||cur==='$'||cur==='UYU$')cur='UYU';if(cur==='US$'||cur==='U$S')cur='USD';
    if(!fecha||!isFinite(amt)||!amt||!acc){bad.push(i+2);return}
    if(cur&&cur!=='UYU'&&cur!=='USD'){otherCur[cur]=(otherCur[cur]||0)+1;return}
    items.push({fecha,amt,acc,cat,note,cur:cur||null,raw:[r[C.d],acc,cat,r[C.m],cur,note].join('|')})});
  /* cuentas y su moneda */
  const accCur={};for(const it of items)if(it.cur&&!accCur[nrm(it.acc)])accCur[nrm(it.acc)]=it.cur;
  /* transferencias (To/From 'cuenta') y saldos iniciales */
  const regs=[],tos=[],froms=[];
  for(const it of items){const b=it.cat.match(BOOK);if(!b){regs.push(it);continue}const w=b[1].toLowerCase(),other=b[2].trim();
    if(/initial|inicial/.test(w)){ini[nrm(it.acc)]=(ini[nrm(it.acc)]||0)+it.amt;continue}
    if(/^(to|a|hacia|para)$/.test(w))tos.push({...it,from:it.acc,to:other});else froms.push({...it,from:other,to:it.acc})}
  const trs=[];
  for(const t of tos){const k=froms.findIndex(f=>!f.used&&f.fecha===t.fecha&&nrm(f.from)===nrm(t.from)&&nrm(f.to)===nrm(t.to)&&(Math.abs(f.amt)===Math.abs(t.amt)||(f.cur&&t.cur&&f.cur!==t.cur)));
    const f=k>=0?froms[k]:null;if(f)f.used=1;trs.push({fecha:t.fecha,from:t.from,to:t.to,monto:Math.abs(t.amt),md:f&&f.cur!==t.cur?Math.abs(f.amt):null,note:t.note||f?.note||'',raw:'T|'+t.raw})}
  for(const f of froms)if(!f.used)trs.push({fecha:f.fecha,from:f.from,to:f.to,monto:Math.abs(f.amt),md:null,note:f.note,raw:'F|'+f.raw});
  const{newCats,newAccs,accOfName,catOfName}=mkRes(accCur,ini);
  const seen={},out=[];const occ=raw=>{seen[raw]=(seen[raw]||0)+1;return raw+'#'+seen[raw]};
  const quien=cfg.miembros.length===1?cfg.miembros[0]:'',now=new Date().toISOString();
  for(const it of regs){const tipo=it.amt<0?'gasto':'ingreso',cuenta=accOfName(it.acc);
    out.push({id:'mf_'+await sha(occ(it.raw)),m:{tipo,monto:Math.round(Math.abs(it.amt)*100)/100,monto_destino:null,moneda:it.cur||accCur[nrm(it.acc)]||cfg.moneda,categoria:catOfName(it.cat,tipo),cuenta,cuenta_destino:null,quien,fecha:it.fecha,nota:it.note,creado:now,editado:null}})}
  for(const t of trs){const cuenta=accOfName(t.from),dest=accOfName(t.to);
    out.push({id:'mf_'+await sha(occ(t.raw)),m:{tipo:'transferencia',monto:Math.round(t.monto*100)/100,monto_destino:t.md,moneda:accCur[nrm(t.from)]||cfg.moneda,categoria:null,cuenta,cuenta_destino:dest,quien,fecha:t.fecha,nota:t.note,creado:now,editado:null}})}
  /* saldo inicial de una cuenta que ya existía y estaba en cero */
  const iniFix=[];for(const a of cfg.cuentas){const v=ini[nrm(a.n)];if(v&&!a.ini)iniFix.push([a.id,Math.round(v*100)/100])}
  const fresh=out.filter(o=>!movs[o.id]),fechas=out.map(o=>o.m.fecha).sort();
  return{name,mdy,ambiguous,out,fresh,newCats,newAccs,iniFix,bad,otherCur,desde:fechas[0],hasta:fechas[fechas.length-1],
    n:{g:fresh.filter(o=>o.m.tipo==='gasto').length,i:fresh.filter(o=>o.m.tipo==='ingreso').length,t:fresh.filter(o=>o.m.tipo==='transferencia').length}}};

/* copia de seguridad de Monefy: AES-128-ECB con la clave fija de Monefy; adentro hay una base SQLite */
const ecbDecrypt=async c=>{if(!c.length||c.length%16)return null;
  const key=await crypto.subtle.importKey('raw',new TextEncoder().encode('MyDifficultPassw'),{name:'AES-CBC'},false,['encrypt','decrypt']);
  /* WebCrypto no trae ECB: se descifra como CBC con IV en cero, se agrega un bloque de relleno válido y se deshace el encadenado */
  const e=new Uint8Array(await crypto.subtle.encrypt({name:'AES-CBC',iv:c.slice(c.length-16)},key,new Uint8Array(0)));
  const all=new Uint8Array(c.length+16);all.set(c);all.set(e,c.length);
  const p=new Uint8Array(await crypto.subtle.decrypt({name:'AES-CBC',iv:new Uint8Array(16)},key,all));
  for(let i=16;i<p.length;i++)p[i]^=c[i-16];
  const pad=p[p.length-1];return pad>0&&pad<=16&&p.subarray(p.length-pad).every(x=>x===pad)?p.slice(0,p.length-pad):p};
const isDb=b=>b.length>100&&new TextDecoder().decode(b.subarray(0,15))==='SQLite format 3';
let SQLP=null;const loadSql=()=>SQLP||(SQLP=new Promise((ok,ko)=>{const s=document.createElement('script');s.src='vendor/sql-wasm.js';
  s.onload=()=>initSqlJs({locateFile:f=>'vendor/'+f}).then(ok,e=>{SQLP=null;ko(e)});s.onerror=()=>{SQLP=null;s.remove();ko(new Error('no se pudo cargar el lector; revisá la conexión'))};document.head.appendChild(s)}));
const analyzeBackup=async(bytes,name)=>{const SQL=await loadSql();const db=new SQL.Database(bytes);
  const q=sql=>{try{const r=db.exec(sql)[0];return r?r.values.map(v=>Object.fromEntries(r.columns.map((c,i)=>[c,v[i]]))):[]}catch(e){return null}};
  const cats=q("SELECT _id,title,categoryType FROM categories")||[];
  const accs=q("SELECT a._id,a.title,a.initialAmountCents ini,a.deletedOn del,COALESCE(c.alphabeticCode,'UYU') cur FROM accounts a LEFT JOIN Currency c ON c._id=a.currencyId")||[];
  const txs=q("SELECT _id,account_id,amountCents,category_id,createdOn,note FROM transactions WHERE deletedOn IS NULL");
  const trf=q("SELECT _id,accountFrom,accountTo,amountCents,createdOn,note FROM transfers WHERE deletedOn IS NULL")||[];
  db.close();if(!txs)return{err:'format'};
  const C={},A={};for(const c of cats)C[c._id]={n:String(c.title||'').trim()||'Sin categoría',t:/income/i.test(c.categoryType||'')?'ingreso':'gasto'};
  for(const a of accs)A[a._id]={n:String(a.title||'').trim()||'Cuenta',cur:String(a.cur||'UYU').toUpperCase(),ini:(Number(a.ini)||0)/1000,del:a.del!=null};
  const accCur={},ini={};for(const a of Object.values(A)){if(!accCur[nrm(a.n)])accCur[nrm(a.n)]=a.cur;if(!a.del&&a.ini)ini[nrm(a.n)]=a.ini}
  const{newCats,newAccs,accOfName,catOfName}=mkRes(accCur,ini);
  const quien=cfg.miembros.length===1?cfg.miembros[0]:'',now=new Date().toISOString(),out=[],bad=[],otherCur={};
  const okAcc=id=>{const a=A[id]||{n:'Efectivo',cur:cfg.moneda};if(a.cur!=='UYU'&&a.cur!=='USD'){otherCur[a.cur]=(otherCur[a.cur]||0)+1;return null}return a};
  const mid=id=>'mf_'+String(id).replace(/[^A-Za-z0-9]/g,'').slice(0,36);
  for(const t of txs){const v=(Number(t.amountCents)||0)/1000,ms=Number(t.createdOn);if(!v||!ms){bad.push(t._id);continue}const a=okAcc(t.account_id);if(!a)continue;
    const c=C[t.category_id]||{n:'Sin categoría',t:v<0?'ingreso':'gasto'};
    out.push({id:mid(t._id),m:{tipo:c.t,monto:Math.round(Math.abs(v)*100)/100,monto_destino:null,moneda:a.cur,categoria:catOfName(c.n,c.t),cuenta:accOfName(a.n),cuenta_destino:null,quien,fecha:dkey(new Date(ms)),nota:String(t.note||'').trim().slice(0,140),creado:now,editado:null}})}
  for(const t of trf){const v=Math.abs((Number(t.amountCents)||0)/1000),ms=Number(t.createdOn);if(!v||!ms){bad.push(t._id);continue}const a=okAcc(t.accountFrom),b=okAcc(t.accountTo);if(!a||!b)continue;
    out.push({id:mid(t._id),m:{tipo:'transferencia',monto:Math.round(v*100)/100,monto_destino:null,moneda:a.cur,categoria:null,cuenta:accOfName(a.n),cuenta_destino:accOfName(b.n),quien,fecha:dkey(new Date(ms)),nota:String(t.note||'').trim().slice(0,140),creado:now,editado:null}})}
  const iniFix=[];for(const a of cfg.cuentas){const v=ini[nrm(a.n)];if(v&&!a.ini)iniFix.push([a.id,Math.round(v*100)/100])}
  const fresh=out.filter(o=>!movs[o.id]),fechas=out.map(o=>o.m.fecha).sort();
  return{name,backup:1,mdy:false,ambiguous:false,out,fresh,newCats,newAccs,iniFix,bad,otherCur,desde:fechas[0],hasta:fechas[fechas.length-1],
    n:{g:fresh.filter(o=>o.m.tipo==='gasto').length,i:fresh.filter(o=>o.m.tipo==='ingreso').length,t:fresh.filter(o=>o.m.tipo==='transferencia').length}}};
const readImport=async()=>{const u=new Uint8Array(IMP.buf);
  if(isDb(u))return analyzeBackup(u,IMP.name);
  if(u.length>=512&&u.length%16===0){const p=await ecbDecrypt(u);if(p&&isDb(p))return analyzeBackup(p,IMP.name)}
  return analyze(new TextDecoder().decode(u),IMP.name,IMP.mdy)};
const openImport=()=>{IMP=null;openSheet('Importar de Monefy',`<p>Traé tus años anteriores de Monefy: gastos, ingresos, transferencias, categorías y cuentas.</p>
  <ol class="steps"><li>En Monefy, hacé una <b>copia de seguridad</b> o usá <b>Exportar</b> (archivo CSV). Guardala en el celular o en Drive.</li><li>Tocá el botón de abajo y elegí ese archivo.</li></ol>
  <label class="btn filebtn">Elegir archivo de Monefy<input type="file" id="mff"></label>
  <p class="note">Antes de guardar te muestro qué voy a agregar. Si importás el mismo archivo dos veces, no se duplica nada.</p><div id="mfr"></div>`,openMenu);
  $('#mff').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('#mfr').innerHTML='<p class="note">Leyendo…</p>';
    try{IMP={buf:await f.arrayBuffer(),name:f.name};await showImport()}catch(err){$('#mfr').innerHTML=`<p class="danger">No pude leer el archivo: ${esc(err.message)}</p>`}}};
const showImport=async mdy=>{if(mdy!=null)IMP.mdy=mdy;const el=$('#mfr');let r;try{r=await readImport()}catch(err){el.innerHTML=`<p class="danger">No pude abrir el archivo: ${esc(err.message||err)}</p>`;return}IMP.r=r;
  if(r.err==='backup'){el.innerHTML=`<div class="code"><b>No reconozco ese archivo.</b><span>Elegí la copia de seguridad de Monefy (se llama algo como monefy_backup_…) o el CSV de Exportar.</span></div>`;return}
  if(r.err||!r.out.length){el.innerHTML=`<div class="code"><b>No encontré movimientos en ese archivo.</b><span>Elegí la copia de seguridad de Monefy (monefy_backup_…) o el CSV de Exportar.</span></div>`;return}
  const dl=s=>pdate(s).toLocaleDateString('es-UY',{day:'numeric',month:'short',year:'numeric'});const tot=r.fresh.length;
  const cats=[...r.newCats.gasto.map(c=>[c,'gasto']),...r.newCats.ingreso.map(c=>[c,'ingreso'])];
  el.innerHTML=`<div class="lbl">${esc(r.name)}</div>
   <div class="sumbox"><b>${tot.toLocaleString('es-UY')}</b> movimientos nuevos <span class="note">· ${dl(r.desde)} a ${dl(r.hasta)}</span><br>
   <span class="amt out">${r.n.g.toLocaleString('es-UY')} gastos</span> · <span class="amt in">${r.n.i.toLocaleString('es-UY')} ingresos</span> · <span class="amt tr">${r.n.t.toLocaleString('es-UY')} transferencias</span>
   ${r.out.length-tot?`<br><span class="note">${(r.out.length-tot).toLocaleString('es-UY')} ya estaban importados y no se repiten.</span>`:''}</div>
   ${r.ambiguous?`<div class="lbl">¿Cómo vienen las fechas?</div><div class="chips" id="mfd"><button class="chip" data-v="0" aria-pressed="${!r.mdy}">día/mes (05/03 = 5 de marzo)</button><button class="chip" data-v="1" aria-pressed="${r.mdy}">mes/día (05/03 = 3 de mayo)</button></div>`:''}
   ${cats.length?`<div class="lbl">Categorías nuevas (${cats.length})</div><div class="cats pick mfc">${cats.map(([c,t])=>`<div class="cat"><span class="dot" style="background:${c.c}">${icon(c.i)}</span><span class="n">${esc(c.n)}</span><span class="p">${t==='gasto'?'gasto':'ingreso'}</span></div>`).join('')}</div><p class="note">Les puse un ícono parecido. Después los podés cambiar en Menú › Categorías.</p>`:''}
   ${r.newAccs.length?`<div class="lbl">Cuentas nuevas</div><div class="chips">${r.newAccs.map(a=>`<span class="chip">${icon(a.i)}${esc(a.n)}${a.mon==='USD'?' (US$)':''}</span>`).join('')}</div>`:''}
   ${Object.keys(r.otherCur).length?`<p class="note">No importo ${Object.entries(r.otherCur).map(([k,v])=>`${v} en ${esc(k)}`).join(', ')}: la app maneja pesos y dólares.</p>`:''}
   ${r.bad.length?`<p class="note">${r.bad.length} ${r.bad.length>1?'movimientos no se pudieron':'movimiento no se pudo'} leer${r.backup?'':` (línea ${r.bad.slice(0,5).join(', ')}${r.bad.length>5?'…':''})`}.</p>`:''}
   <button class="btn" id="mfgo"${tot?'':' disabled'}>${tot?`Importar ${tot.toLocaleString('es-UY')} movimientos`:'No hay nada nuevo para importar'}</button>`;
  if($('#mfd'))$('#mfd').onclick=e=>{const b=e.target.closest('[data-v]');if(b)showImport(b.dataset.v==='1')};
  $('#mfgo').onclick=()=>{const r=IMP.r;
    cfg.gasto.push(...r.newCats.gasto);cfg.ingreso.push(...r.newCats.ingreso);cfg.cuentas.push(...r.newAccs);for(const[id,v]of r.iniFix){const a=cfg.cuentas.find(x=>x.id===id);if(a)a.ini=v}
    for(const o of r.fresh)movs[o.id]=o.m;
    if(mode==='cloud'){if(r.newCats.gasto.length||r.newCats.ingreso.length||r.newAccs.length||r.iniFix.length){outbox=outbox.filter(o=>o.op!=='cfg');outbox.push({op:'cfg',c:cfg})}outbox.push({op:'bulk',ids:r.fresh.map(o=>o.id)})}
    persist();closeDlg();if(r.hasta)month=r.hasta.slice(0,7);render();flush();
    toast(`Listo: ${r.fresh.length.toLocaleString('es-UY')} movimientos importados`)}};

/* animaciones: números que cuentan, entradas escalonadas, barras que crecen, hojas que se deslizan */
const MO=()=>!RM.matches&&!!document.body.animate;
const EZ='cubic-bezier(.2,.8,.2,1)';
const CU=new Map();let cuTok=0;
const countUp=(el,key,to,f)=>{if(!el)return;const has=CU.has(key),from=has?CU.get(key).v:0;CU.set(key,{v:to});if(!MO()||Math.abs(from-to)<.5)return;
  const fin=el.textContent,tok=++cuTok,t0=performance.now(),D=has?520:850;CU.get(key).t=tok;el.textContent=f(from);
  const tick=t=>{if(CU.get(key)?.t!==tok)return;const p=Math.min(1,(t-t0)/D),e=1-Math.pow(1-p,3);el.textContent=p<1?f(from+(to-from)*e):fin;if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)};
const ringDraw=()=>{const r=$('#ring');if(!r||!MO())return;r.classList.remove('anim');void r.getBoundingClientRect();r.classList.add('anim');clearTimeout(ringDraw.t);ringDraw.t=setTimeout(()=>r.classList.remove('anim'),700)};
let fxT;const fxIn=()=>{if(!MO())return;const v=$('.view.act');if(!v)return;
  v.querySelectorAll('.hrow,.brow,.crow,.rep-grid>.card,#groups>.grp,#bmore .cat,#hcats .cat').forEach((e,i)=>e.style.setProperty('--i',Math.min(i,10)));
  v.classList.remove('fx');void v.offsetWidth;v.classList.add('fx');clearTimeout(fxT);fxT=setTimeout(()=>v.classList.remove('fx'),1300);if(v.id==='v-home')ringDraw()};
const unsplash=()=>{const s=$('#splash');if(!s||s.classList.contains('bye'))return;s.classList.add('bye');setTimeout(()=>s.remove(),450)};
let booted=false;const afterRender=()=>{if(authSettled)unsplash();if(!booted&&authSettled&&!document.body.classList.contains('gated')){booted=true;requestAnimationFrame(fxIn)}};
const shake=(el=$('.amtbox'))=>{navigator.vibrate?.(30);if(el&&MO())el.animate([{transform:'none'},{transform:'translateX(-7px)'},{transform:'translateX(6px)'},{transform:'translateX(-4px)'},{transform:'translateX(2px)'},{transform:'none'}],{duration:340,easing:'ease-out'})};
const fitAv=()=>{const a=$('#av');if(!a)return;a.style.fontSize='';const box=a.parentElement,max=box.clientWidth-(a.previousElementSibling?.offsetWidth||0)-24;if(a.offsetWidth>max)a.style.fontSize=Math.max(20,parseFloat(getComputedStyle(a).fontSize)*max/a.offsetWidth).toFixed(1)+'px'};
const bump=()=>{fitAv();const a=$('#av');if(a&&MO())a.animate([{transform:'scale(1.08)'},{transform:'none'}],{duration:170,easing:'ease-out'})};
const afterSave=(id,m)=>{navigator.vibrate?.(14);if(!MO())return;requestAnimationFrame(()=>{
  $$(`.it[data-id="${CSS.escape(id)}"]`).forEach(e=>{e.classList.add('flash');if(view==='v-list')e.scrollIntoView({block:'nearest',behavior:'smooth'})});
  if(m.categoria&&m.tipo==='gasto'){$$(`.hrow[data-c="${CSS.escape(m.categoria)}"]`).forEach(e=>e.classList.add('flash'));
    $$(`#ring .sg[data-k="${CSS.escape(m.categoria)}"]`).forEach(s=>s.animate([{strokeWidth:22},{strokeWidth:30},{strokeWidth:22}],{duration:650,easing:'ease-out'}))}
  const b=$('#hbal b');if(b)b.animate([{transform:'scale(1)'},{transform:'scale(1.06)'},{transform:'scale(1)'}],{duration:450,easing:'ease-out'})})};
let sheetDir=0,sheetTitle='',closingA=null,closingB=null;
const stopClosing=()=>{if(!closingA)return;closingA.onfinish=null;closingA.cancel();closingB?.cancel();closingA=closingB=null};
const sheetSwap=d=>{const s=$('#sheet');if(s&&MO())s.animate([{transform:`translateX(${d*30}px)`,opacity:0},{transform:'none',opacity:1}],{duration:240,easing:EZ})};
dlg.addEventListener('close',()=>{sheetTitle=''});
/* gastos fijos: cada mes se anotan solos (monto fijo) o avisan en Inicio (monto que cambia) */
const fxId=(f,ym)=>'fx_'+f.id+'_'+ym;
const fxDate=(f,ym)=>ym+'-'+pad(Math.min(f.dia,daysIn(ym)));
const fxMonths=(f,until=today().slice(0,7))=>{const lo=mshift(today().slice(0,7),-11),out=[];let ym=f.alta.slice(0,7)<lo?lo:f.alta.slice(0,7);while(ym<=until){out.push(ym);ym=mshift(ym,1)}return out};
const fxAuto=f=>!f.aviso&&f.monto>0;
const fxMov=(f,fecha)=>({tipo:f.tipo,monto:f.monto,monto_destino:null,moneda:accOf(f.cuenta).mon,categoria:f.cat,cuenta:cfg.cuentas.some(a=>a.id===f.cuenta)?f.cuenta:cfg.cuentas[0]?.id,cuenta_destino:null,quien:cfg.miembros.length===1?cfg.miembros[0]:'',fecha,nota:f.n,creado:new Date().toISOString(),editado:null});
let fxBusy=false;
const runFijos=()=>{if(fxBusy||!authSettled||document.body.classList.contains('gated'))return;fxBusy=true;const t=today(),made=[];
  try{for(const f of cfg.fijos||[]){if(!f.on||!fxAuto(f))continue;
    for(const ym of fxMonths(f)){const d=fxDate(f,ym),id=fxId(f,ym);if(d>t||d<f.alta||movs[id]||f.skip.includes(ym))continue;
      const m=fxMov(f,d);movs[id]=m;made.push(f.n||catOf(f.tipo,f.cat).n);if(mode==='cloud')queue({op:'put',id,m})}}}finally{fxBusy=false}
  if(made.length){persist();render();toast(made.length===1?`Se anotó solo: ${made[0]}`:`Se anotaron solos ${made.length} gastos fijos`)}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&mode!=='cloud')runFijos()});
const fxPend=()=>{const t=today(),nx=new Date();nx.setDate(nx.getDate()+3);const lim=dkey(nx),out=[];
  for(const f of cfg.fijos||[]){if(!f.on||fxAuto(f))continue;
    for(const ym of fxMonths(f,lim.slice(0,7))){const d=fxDate(f,ym);if(d<f.alta||d>lim||movs[fxId(f,ym)]||f.skip.includes(ym))continue;out.push({f,ym,d})}}
  return out.sort((a,b)=>a.d.localeCompare(b.d))};
const fxPendHtml=()=>{const t=today();FXP=fxPend().slice(0,2);return FXP.map(({f,d},i)=>{const c=catOf(f.tipo,f.cat),dd=+d.slice(8),w=d===t?'vence hoy':d<t?`venció el ${dd}`:`vence el ${dd}`;
  return`<div class="fxrow"><button class="lnkrow" data-fx="${i}"><span class="dot sm" style="background:${c.c}">${icon(c.i)}</span><span><b>${esc(f.n||c.n)}</b> · ${w}${f.monto?` · ${esc(fmt(f.monto,accOf(f.cuenta).mon))}`:''}</span><span class="fxgo">Anotar</span></button><button class="fxskip" data-fxs="${i}" aria-label="Este mes no corresponde">${icon('x')}</button></div>`}).join('')};
let FXP=[];
const fxTap=e=>{const a=e.target.closest('[data-fx]'),s=e.target.closest('[data-fxs]');if(!a&&!s)return false;const p=FXP[+(a||s).dataset[a?'fx':'fxs']];if(!p)return true;const{f,ym,d}=p;
  if(s){const g=(cfg.fijos||[]).find(x=>x.id===f.id);if(g&&!g.skip.includes(ym)){g.skip.push(ym);putCfg();toast(`Listo: ${f.n||catOf(f.tipo,f.cat).n} no se anota este mes`,()=>{g.skip=g.skip.filter(x=>x!==ym);putCfg()})}return true}
  const t=today();openAdd(f.tipo,{categoria:f.cat,nota:f.n,cuenta:f.cuenta,monto:f.monto||undefined,fecha:ym<t.slice(0,7)?d:t,_fx:fxId(f,ym)});return true};
const fxTomb=id=>{const r=/^fx_(.+)_(\d{4}-\d{2})$/.exec(id);if(!r)return;const f=(cfg.fijos||[]).find(x=>x.id===r[1]);if(f&&!f.skip.includes(r[2])){f.skip.push(r[2]);putCfg()}};
const fxDesc=f=>`Día ${f.dia} de cada mes · ${fxAuto(f)?'se anota solo':'te avisa'}${f.monto>0?' · '+fmt(f.monto,accOf(f.cuenta).mon):''}`;
const openFijos=()=>{const L=cfg.fijos||[];openSheet('Gastos fijos',`<p class="note" style="margin-top:0">Lo que pagás o cobrás todos los meses. Si el monto es siempre igual, la app lo anota sola ese día. Si cambia (como la luz), te avisa en Inicio para que pongas cuánto fue.</p>
  ${L.length?`<div>${L.map((f,i)=>{const c=catOf(f.tipo,f.cat);return`<div class="lrow${f.on?'':' off'}"><span class="dot sm" style="background:${c.c}">${icon(c.i)}</span><span class="tx">${esc(f.n||c.n)}<small>${esc(f.on?fxDesc(f):'En pausa')}</small></span><button class="btn2" data-e="${i}">Editar</button></div>`}).join('')}</div>`:''}
  <button class="btn" id="newfx">Agregar gasto o ingreso fijo</button>`,openMenu);
  $$('#sheet [data-e]').forEach(b=>b.onclick=()=>editFijo(+b.dataset.e));$('#newfx').onclick=()=>editFijo(-1)};
const editFijo=i=>{const t0=today(),src=i>=0?cfg.fijos[i]:null;
  const f=src?{...src,skip:[...src.skip]}:{id:null,tipo:'gasto',cat:cfg.gasto[0]?.id,n:'',monto:0,aviso:false,dia:+t0.slice(8),cuenta:cfg.cuentas.some(a=>a.id===cfg.defGasto)?cfg.defGasto:cfg.cuentas[0]?.id,alta:t0,skip:[],on:true};
  const read=()=>{f.n=$('#xn').value.trim().slice(0,60);f.cat=$('#xc').value;f.monto=parseAmt($('#xm').value)||0;f.dia=+$('#xd').value;if($('#xa'))f.cuenta=$('#xa').value};
  const paint=()=>{openSheet(src?'Editar fijo':'Nuevo fijo',`<form id="fxf"><div class="seg" id="xt" role="group">${[['gasto','Gasto'],['ingreso','Ingreso']].map(([k,n])=>`<button type="button" data-t="${k}" aria-pressed="${f.tipo===k}">${n}</button>`).join('')}</div>
   <input class="fld" id="xn" maxlength="60" placeholder="Nombre (ej. Alquiler, UTE, Internet)" value="${esc(f.n)}" aria-label="Nombre" style="margin-top:12px">
   <div class="lbl">Categoría</div><select class="fld" id="xc" aria-label="Categoría">${cfg[f.tipo].map(c=>`<option value="${esc(c.id)}"${c.id===f.cat?' selected':''}>${esc(c.n)}</option>`).join('')}</select>
   <div class="lbl">Monto y día del mes</div><div class="row2"><input class="fld" id="xm" inputmode="decimal" placeholder="Vacío si cambia" value="${f.monto?String(f.monto).replace('.',','):''}" aria-label="Monto"><select class="fld" id="xd" aria-label="Día del mes">${Array.from({length:31},(_,k)=>`<option value="${k+1}"${k+1===f.dia?' selected':''}>Día ${k+1}</option>`).join('')}</select></div>
   ${cfg.cuentas.length>1?`<div class="lbl">Cuenta</div><select class="fld" id="xa" aria-label="Cuenta">${cfg.cuentas.map(a=>`<option value="${esc(a.id)}"${a.id===f.cuenta?' selected':''}>${esc(a.n)}</option>`).join('')}</select>`:''}
   <div class="lbl">Cuando llega el día</div><div class="chips" id="xmo"><button type="button" class="chip" data-a="0" aria-pressed="${!f.aviso}">Anotarlo solo</button><button type="button" class="chip" data-a="1" aria-pressed="${!!f.aviso}">Avisarme</button></div>
   <p class="note" id="xnote" style="margin-top:8px"></p>
   <button class="btn">Guardar</button>${src?`<div class="chips" style="margin-top:10px"><button type="button" class="btn2" id="xp">${f.on?'Pausar':'Reanudar'}</button><button type="button" class="btn2 danger" id="xdel">Borrar</button></div>`:''}</form>`,openFijos);
   const note=()=>{const v=parseAmt($('#xm').value);$('#xnote').textContent=!v?'Sin monto fijo: te avisa en Inicio y vos ponés cuánto fue.':f.aviso?'Te avisa en Inicio con el monto ya puesto: lo confirmás o lo cambiás.':'Se anota solo ese día, sin que hagas nada. Si un mes no corresponde, borrá ese movimiento y no se vuelve a anotar.'};note();$('#xm').oninput=note;
   $('#xt').onclick=e=>{const b=e.target.closest('[data-t]');if(!b||b.dataset.t===f.tipo)return;read();f.tipo=b.dataset.t;f.cat=cfg[f.tipo][0]?.id;paint()};
   $('#xmo').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;read();f.aviso=b.dataset.a==='1';paint()};
   const save=msg=>{const L=[...(cfg.fijos||[])];if(src)L[i]=f;else L.push(f);cfg.fijos=L;putCfg();runFijos();openFijos();if(msg)toast(msg)};
   $('#fxf').onsubmit=e=>{e.preventDefault();read();if(!f.cat)return toast('Elegí una categoría');if(!f.n)f.n=catOf(f.tipo,f.cat).n;if(!f.id)f.id=newId();
     save(src?'Cambios guardados':`Listo: ${fxAuto(f)?'se anota solo':'te avisa'} el día ${f.dia} de cada mes${f.alta.slice(8)>pad(f.dia)?', desde el mes que viene':''}`)};
   if(src){$('#xp').onclick=()=>{read();f.on=!f.on;save(f.on?'Reanudado':'En pausa: no se anota ni avisa')};
     $('#xdel').onclick=()=>{const L=(cfg.fijos||[]).filter((_,k)=>k!==i);cfg.fijos=L;putCfg();openFijos();toast('Borrado. Lo que ya se anotó queda.',()=>{cfg.fijos=[...(cfg.fijos||[]).slice(0,i),src,...(cfg.fijos||[]).slice(i)];putCfg();openFijos()})}}};
  paint()};
/* arranque */
{const g=lsGet('gf.ui',{});if(!g.tv&&g.theme!=='dark')g.theme='light';/* antes «Automático» era lo de fábrica, no una elección */Object.assign(ui,g)}applyTheme();
$$('#v-list .seg button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.g===ui.g));
if('serviceWorker'in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').catch(()=>{});
let blocked=false;try{localStorage.setItem('gf.t','1')}catch(e){blocked=true}
if(!hasCloud||blocked||lsGet('gf.modo',null)==='local')startLocal(true);
else{sb=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}});
  const fid=lsGet('gf.fam',null),cached=fid?lsGet('gf.nube.'+fid,null):null;
  if(cached?.fam){mode='cloud';fam=cached.fam;authSettled=true;restore();render();statusTxt();checkShortcut()}else{startLocal(false);setSync(false,'Conectando…')}
  let started=false;
  sb.auth.onAuthStateChange((ev,session)=>{me=session?.user||null;if(ev==='SIGNED_OUT'){started=false;authSettled=true;gate('login');return}
    if(me&&!started){started=true;if(/[?&]code=|access_token/.test(location.href))history.replaceState(null,'',location.pathname);setTimeout(afterLogin,0)}
    else if(me&&ev==='TOKEN_REFRESHED')setTimeout(()=>{flush();pull()},0);
    else if(!me&&ev==='INITIAL_SESSION'){/* sesión guardada pero sin red para renovarla: se sigue con la copia de este equipo */if(mode==='cloud'&&Object.keys(localStorage).some(k=>/^sb-.+-auth-token$/.test(k)))return;authSettled=true;gate('login');if(/[?&#]error=/.test(location.href)){history.replaceState(null,'',location.pathname);toast('No se pudo entrar. Probá de nuevo.')}}})}
}
