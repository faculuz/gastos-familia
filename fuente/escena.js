/* 3D de la portada: monedas (hero) y planeta (Salmo 24). Se compila a portada-3d.js; ver fuente/README.md. */
import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,InstancedMesh,LatheGeometry,ExtrudeGeometry,SphereGeometry,CylinderGeometry,MeshStandardMaterial,DirectionalLight,HemisphereLight,PMREMGenerator,Vector2,Vector3,Object3D,Color,ACESFilmicToneMapping,NoToneMapping,DynamicDrawUsage} from 'three';
import {SVGLoader} from 'three/addons/loaders/SVGLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import tierra from './tierra.json';
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const Q='M488 178a407 407 0 1 0 0 814a407 407 0 1 0 0-814ZM488 317a268 268 0 1 1 0 536a268 268 0 1 1 0-536Z|M832 372C818 180 930 68 1114 80C1130 240 1060 376 902 386C912 310 955 236 1025 180C930 226 866 310 857 424Z|M332 648C380 613 433 595 488 595C580 595 652 645 722 712C760 748 788 778 825 806C872 840 922 857 980 857V992C885 992 805 963 735 905C700 876 670 841 635 808C590 765 545 725 488 725C458 725 430 734 407 752Z'.split('|');
/* un lienzo que solo dibuja mientras se ve */
function lienzo(cv,cuadro,mide){
  const r=new WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'low-power'});r.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1.5:2));r.toneMapping=ACESFilmicToneMapping;
  const o={r,ver:false,t:0,ant:0};
  const talla=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;r.setSize(w,h,false);mide(w,h);if(!o.id)cuadro(o.t,0)};
  const paso=n=>{const dt=Math.min(.05,(n-(o.ant||n))/1000);o.ant=n;o.t+=dt;cuadro(o.t,dt);o.id=o.ver?requestAnimationFrame(paso):0};
  new ResizeObserver(talla).observe(cv);
  new IntersectionObserver(e=>{o.ver=e[0].isIntersecting&&!quieto;if(o.ver&&!o.id){o.ant=0;o.id=requestAnimationFrame(paso)}},{rootMargin:'80px'}).observe(cv);
  return o}
const luz=(r,s,i)=>{const g=new PMREMGenerator(r);s.environment=g.fromScene(new RoomEnvironment(),.03).texture;s.environmentIntensity=i;g.dispose()};

export function monedas(cv){
  const s=new Scene(),cam=new PerspectiveCamera(30,1,10,9000);let W=1,H=1;
  const cu=new LatheGeometry([[0,.075],[.8,.075],[.83,.115],[.95,.115],[1,.07],[1,-.07],[.95,-.115],[.83,-.115],[.8,-.075],[0,-.075]].reverse().map(p=>new Vector2(...p)),64);cu.rotateX(Math.PI/2);
  /* canto estriado */
  const est=[];for(let i=0;i<70;i++){const g=new CylinderGeometry(.018,.018,.13,5);g.rotateX(Math.PI/2);const a=i/70*Math.PI*2;g.translate(Math.cos(a)*1.002,Math.sin(a)*1.002,0);est.push(g)}
  const sh=new SVGLoader().parse('<svg xmlns="http://www.w3.org/2000/svg">'+Q.map(d=>`<path d="${d}"/>`).join('')+'</svg>').paths.flatMap(p=>SVGLoader.createShapes(p));
  const q=new ExtrudeGeometry(sh,{depth:26,bevelThickness:9,bevelSize:7,bevelSegments:3,curveSegments:20});q.translate(-600,-536,0);q.rotateX(Math.PI);q.computeBoundingBox();q.translate(0,0,-q.boundingBox.min.z/1-9);q.scale(.00118,.00118,.0024);
  const q1=q.clone();q1.translate(0,0,.075);const q2=q.clone();q2.rotateY(Math.PI);q2.translate(0,0,-.075);
  const lim=g=>{const n=g.index?g.toNonIndexed():g;n.deleteAttribute('uv');return n},ju=l=>mergeGeometries(l.map(lim)),geo=mergeGeometries([ju([cu,...est]),ju([q1,q2])],true);
  const fig=new MeshStandardMaterial({color:'#e08a00',metalness:1,roughness:.3}),figP=new MeshStandardMaterial({color:'#aab4c8',metalness:1,roughness:.3});const oro=new MeshStandardMaterial({color:'#ffb92e',metalness:1,roughness:.3}),pla=new MeshStandardMaterial({color:'#eef2f7',metalness:1,roughness:.2});
  /* [x,y] en fracción del lienzo, radio en px, z, plata */
  const G=[[.992,.17,46,-60],[.44,.02,28,-200,1],[.985,.60,58,120],[.445,.94,42,60],[.90,.965,32,60,1],[.462,.60,20,-260],[.27,.10,17,-300],[.02,.95,58,80]],C=[[.86,.445,23,-40],[.985,.50,26,60,1]];
  const ms=G.map((_,i)=>{const m=new Mesh(geo,[oro,fig]);m.userData={gx:0,gy:0,vx:0,vy:0,g:.8+i*1.7,v:.35+(i%3)*.16};s.add(m);return m});
  const o=lienzo(cv,cuadro,(w,h)=>{W=w;H=h;cam.aspect=w/h;cam.position.z=h/2/Math.tan(Math.PI/12);cam.updateProjectionMatrix();const L=w<900?C:G;ms.forEach((m,i)=>{const d=L[i];m.visible=!!d;if(d){m.userData.d=d;m.material=d[4]?[pla,figP]:[oro,fig];m.scale.setScalar(d[2])}})});
  luz(o.r,s,1.25);const d=new DirectionalLight('#fff',2.4);d.position.set(-400,700,900);s.add(d);
  let mx=-9999,my=0;if(!quieto)addEventListener('pointermove',e=>{const b=cv.getBoundingClientRect();mx=e.clientX-b.left;my=e.clientY-b.top},{passive:true});
  const vuelos=[],P=(x,y,z=0)=>new Vector3(x-W/2,H/2-y,z);
  function cuadro(t,dt){
    const sc=scrollY;
    ms.forEach((m,i)=>{const u=m.userData,c=u.d;if(!c)return;const ent=quieto?1:1-Math.pow(1-Math.min(1,Math.max(0,(t-.1-i*.09)/1.3)),4);
      const x=c[0]*W,y=c[1]*H+Math.sin(t*u.v*1.6+u.g)*11-sc*(c[3]+120)*(W<900?.0004:.0011)-(1-ent)*(H*.7+200),dx=x+u.gx-mx,dy=y+u.gy-my,di=Math.hypot(dx,dy)||1,f=Math.max(0,1-di/190);
      u.vx+=(dx/di*f*1700-u.gx*26)*dt-u.vx*4*dt;u.vy+=(dy/di*f*1700-u.gy*26)*dt-u.vy*4*dt;u.gx+=u.vx*dt;u.gy+=u.vy*dt;u.sp=(u.sp||0)*Math.pow(.25,dt)+f*dt*14;u.a=(u.a||u.g)+(u.v+u.sp)*dt;
      m.position.copy(P(x+u.gx,y+u.gy,c[3]));m.rotation.set(Math.sin(u.g*3)*.5+Math.sin(t*.5+u.g)*.14,quieto?u.g*.4:Math.sin(u.a*.7)*.95+(1-ent)*7+u.sp*2,Math.sin(u.g*5)*.45)});
    for(let i=vuelos.length;i--;){const v=vuelos[i];v.t+=dt/v.d;const k=Math.min(1,v.t),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,a=1-e;
      v.m.position.set(0,0,0).addScaledVector(v.a,a*a).addScaledVector(v.b,2*a*e).addScaledVector(v.c,e*e);v.m.rotation.set(Math.sin(k*3.14)*.5,k*Math.PI*4,-.3*Math.sin(k*3.14));
      v.m.scale.setScalar(v.r*Math.min(1,k*7,(1-k)*9+.02));if(k>=1){s.remove(v.m);vuelos.splice(i,1);v.f()}}
    o.r.render(s,cam)}
  return{vuela(a,b,f){if(quieto||!o.ver)return f();const m=new Mesh(geo,[oro,fig]),x=(a[0]+b[0])/2,y=Math.min(a[1],b[1])-Math.abs(b[0]-a[0])*.35;m.scale.setScalar(.01);s.add(m);vuelos.push({m,t:0,d:1.05,r:Math.max(26,Math.min(48,W*.034)),a:P(a[0],a[1],20),b:P(x,y,360),c:P(b[0],b[1],20),f})}}}

export function planeta(cv){
  const s=new Scene(),cam=new PerspectiveCamera(26,1,.1,50),g=new Group();cam.position.z=5.3;s.add(g);g.rotation.order='XYZ';
  const mar=new Mesh(new SphereGeometry(1,96,64),new MeshStandardMaterial({color:'#1a4fb4',roughness:.85,metalness:0}));g.add(mar);
  const bin=Uint8Array.from(atob(tierra.b),c=>c.charCodeAt(0)),N=tierra.N,GA=Math.PI*(3-Math.sqrt(5)),pts=[];
  for(let i=0;i<N;i++)if(bin[i>>3]>>(i&7)&1){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),t=GA*i;pts.push(new Vector3(Math.sin(t)*r,y,Math.cos(t)*r))}
  /* cada punto de tierra es una espiga: tallo que crece desde el suelo */
  const geo=new CylinderGeometry(.0215,.0195,1,6);geo.rotateX(Math.PI/2);geo.translate(0,0,.5);
  const im=new InstancedMesh(geo,new MeshStandardMaterial({roughness:.62,metalness:.05}),pts.length);im.instanceMatrix.setUsage(DynamicDrawUsage);im.frustumCulled=false;g.add(im);
  const ob=new Object3D(),v=new Vector3(),co=new Color(),A=new Color('#00a562'),B=new Color('#12e08d'),O=new Color('#ffb000'),R=i=>{const x=Math.sin(i*127.1)*43758.5453;return x-Math.floor(x)};
  /* Uruguay, de donde sale la app, va en dorado */
  const la=-33*Math.PI/180,lo=-56*Math.PI/180,uy=new Vector3(Math.sin(lo)*Math.cos(la),Math.sin(la),Math.cos(lo)*Math.cos(la));let cer=0;pts.forEach((p,i)=>{if(p.distanceTo(uy)<pts[cer].distanceTo(uy))cer=i});
  const alt=pts.map((p,i)=>{const on=Math.sin(p.x*5+1)*Math.cos(p.y*6)*Math.sin(p.z*5);im.setColorAt(i,i===cer||R(i)>.955?O:co.copy(A).lerp(B,R(i+9)*.75));return i===cer?.2:.035+.05*Math.max(0,on+.45)+R(i)*.022});
  let cre=quieto?1:0,hecho=-1,vel=0,gira=0,ag=null;
  const planta=()=>{if(cre===hecho)return;hecho=cre;pts.forEach((p,i)=>{const k=Math.min(1,Math.max(0,cre*1.9-(1-p.dot(uy))*.45)),e=k?1+Math.pow(2,-9*k)*Math.sin((k*8-.75)*2.09)*-1:0;ob.position.copy(p).multiplyScalar(.995);ob.lookAt(v.copy(p).multiplyScalar(2));ob.scale.set(k?1:.001,k?1:.001,Math.max(.001,alt[i]*e));ob.updateMatrix();im.setMatrixAt(i,ob.matrix)});im.instanceMatrix.needsUpdate=true};
  const o=lienzo(cv,(t,dt)=>{const b=cv.getBoundingClientRect();if(!quieto&&b.top<innerHeight*.62)cre=Math.min(1,cre+dt/2.6);planta();if(ag===null){gira+=dt*.09+vel*dt;vel*=Math.pow(.12,dt)}
    g.rotation.set(-.32,1.02+gira,-.12);o.r.render(s,cam)},(w,h)=>{cam.aspect=w/h;cam.updateProjectionMatrix()});
  o.r.toneMapping=NoToneMapping;luz(o.r,s,.22);s.add(new HemisphereLight('#bfe6ff','#0a1630',.9));const d=new DirectionalLight('#fff3d6',2.1);d.position.set(-3,3.2,4);s.add(d);const c=new DirectionalLight('#00d680',2.2);c.position.set(4,-1,-2.5);s.add(c);
  if(!quieto){cv.addEventListener('pointerdown',e=>{ag=e.clientX;vel=0;cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(ag===null)return;const x=(e.clientX-ag)*.006;gira+=x;vel=x*30;ag=e.clientX});['pointerup','pointercancel'].forEach(k=>cv.addEventListener(k,()=>ag=null))}}
