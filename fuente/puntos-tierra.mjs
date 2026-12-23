// Genera fuente/tierra.json: qué puntos de una esfera repartida en espiral caen sobre tierra firme (Natural Earth, dominio público).
import {readFileSync,writeFileSync} from 'fs';import {feature} from 'topojson-client';import {geoContains,geoBounds} from 'd3-geo';
const w=JSON.parse(readFileSync('node_modules/world-atlas/land-110m.json')),L=feature(w,w.objects.land),N=9000,G=Math.PI*(3-Math.sqrt(5)),b=new Uint8Array(Math.ceil(N/8));
let n=0;const ps=(L.features||[L]).flatMap(f=>f.geometry.type==='MultiPolygon'?f.geometry.coordinates.map(c=>({type:'Polygon',coordinates:c})):[f.geometry]).map(g=>[g,geoBounds(g)]);
for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,t=G*i,lat=Math.asin(y)*180/Math.PI,lon=((t*180/Math.PI+180)%360+360)%360-180;
 if(ps.some(([g,[[a,s],[e,m]]])=>lat>=s-1&&lat<=m+1&&(a>e||lon>=a-1&&lon<=e+1)&&geoContains(g,[lon,lat]))){b[i>>3]|=1<<(i&7);n++}}
writeFileSync(process.argv[2],JSON.stringify({N,b:Buffer.from(b).toString('base64')}));console.log(n,'de',N);
