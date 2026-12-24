import {T,mat,box,rbox,cyl,sph,tex,group,rnd,cl,ss,lerp,L3} from './libh.js';
import {mkRam,mkMama,mkMano,mkCel} from './ram.js';
import {room,hall,kitchen,ext,nube,sala} from './casa.js';
const Q=new URLSearchParams(location.search),W=+(Q.get('w')||1080),H=Math.round(W*16/9);
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;document.body.style.margin=0;document.body.appendChild(R.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(45,9/16,.1,900);sc.fog=new T.Fog('#0a1024',40,160);sc.background=new T.Color('#0a1024');
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),spot=new T.SpotLight('#fff',0,60,.5,.4,0),p1=new T.PointLight('#fff',0,0,1),p2=new T.PointLight('#fff',0,0,1);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;spot.castShadow=true;spot.shadow.mapSize.set(2048,2048);spot.shadow.bias=-.0008;spot.shadow.normalBias=.02;spot.shadow.camera.near=2;
sc.add(hemi,sun,sun.target,spot,spot.target,p1,p2);
const sets={room,hall,kitchen,ext,sala};sc.add(...Object.values(sets));
const ram=mkRam(),ma=mkMama(1),mb=mkMama(1),real=mkMama(0),chico=mkRam(.5),mano=mkMano(),mano2=mkMano('#b97a4c','#ffbe1a'),cel=mkCel(),cel2=mkCel();
const all=[ram,ma,mb,real,chico];sc.add(...all.map(p=>p.g),mano,mano2,cel,cel2);
// aliento frío
const vaho=[];for(let i=0;i<10;i++){const s=nube(0);s.material.color.set('#cfe8ff');sc.add(s);vaho.push(s)}
const frio=(g,x,y,z,k=1,s=1)=>vaho.forEach((m,i)=>{const u=(g*.5+i/10)%1;m.visible=true;m.position.set(x+(rnd(i)-.5)*1.4*s+Math.sin(g+i)*.1,y+(rnd(i+5)-.5)*.6*s+u*.9*s,z+u*.4);m.scale.setScalar((.6+u*1.5)*s);m.material.opacity=.16*k*Math.sin(u*3.14)});
const show=n=>{for(const k in sets)sets[k].visible=k==n};
const C3=(p,l,f=45,roll=0)=>{cam.fov=f;cam.updateProjectionMatrix();cam.position.set(...p);cam.lookAt(...l);cam.rotateZ(roll)};
const move=(p,q,l,m,k,f,g)=>C3(L3(p,q,k),L3(l,m,k),g?lerp(f,g,k):f);
const HL=(a,b,i)=>{hemi.color.set(a);hemi.groundColor.set(b);hemi.intensity=i};
const SU=(c,i,p,t=[0,3,0],s=14)=>{sun.color.set(c);sun.intensity=i;sun.position.set(...p);sun.target.position.set(...t);const k=sun.shadow.camera;k.left=k.bottom=-s;k.right=k.top=s;k.near=1;k.far=120;k.updateProjectionMatrix()};
const SP=(c,i,p,t,a=.5,pen=.4)=>{spot.color.set(c);spot.intensity=i;spot.position.set(...p);spot.target.position.set(...t);spot.angle=a;spot.penumbra=pen;spot.visible=i>0};
const PT=(p,c,i,x,y,z,d=0)=>{p.color.set(c);p.intensity=i;p.position.set(x,y,z);p.distance=d};
const fogc=(c,a,b)=>{sc.fog.color.set(c);sc.background.set(c);sc.fog.near=a;sc.fog.far=b};
const tk=(t)=>Math.sin(t*19)>-.1;let shake=0;
const pose=(p,o)=>{for(const k in o){const[a,b]=k.split('_');p[a].rotation[b]=o[k]}return p};
const on=(p,x,y,z,r=0,t=0)=>{p.reset().at(x,y,z,r);p.idle(t,x);return p};
// ---- ambientes ----
const cuarto=(warm)=>{show('room');fogc('#0c1428',30,90);room.back.visible=false;if(warm){HL('#ffe9cf','#9a6a4a',1.9);SU('#ffdfb0',2,[8,18,20],[0,3,4]);PT(p1,'#ffcf80',14,-9.4,5,3.4)}else{HL('#a8b0dc','#6a5464',1.75);SU('#d5dcff',1.7,[14,15,16],[0,3,4]);PT(p1,'#ffc070',13,-9.2,5,3.6)}};
const closet=(o={})=>{show('room');fogc('#070a16',14,40);room.ghost(true);HL('#a9a4c4','#5c4656',(o.h??.95)*1.35);SP('#ffe2b0',o.s??3.4,[2.2,13,15],[0,3.6,-2.6],.42,.5);sun.intensity=0;PT(p1,'#8fb4ff',(o.b??3.2)*.8,-2.6,6.4,-1);
 on(ram,0,-.85,-2.3,0,o.t||0);on(ma,.12,0,-3.75,0,o.t||0);ma.g.visible=ram.g.visible=true;ma.aL.rotation.x=-1.25;ma.aL.rotation.z=.55;ma.aR.visible=false;ram.head.rotation.y*=.3;ma.head.rotation.y*=.3};
const tapa=(x=.42,y=2.5)=>{mano.visible=true;mano.position.set(x,y,-1.33);mano.rotation.set(0,-.12,.1);mano.scale.setScalar(.92)};
const abraza=(sq=0)=>{mano.visible=true;mano.position.set(.3-sq*.1,1.62,-1.62+sq*.05);mano.rotation.set(0,-.18,.16);mano.scale.setScalar(.95)};
const pasillo=(luz=1)=>{show('hall');fogc('#0a0c1c',30,80);HL('#7488d0','#4a3850',1.15);SU('#9fb8ff',1.1,[6,20,16],[0,0,2],20);hall.luz.color.set('#ffc46a').multiplyScalar(Math.max(.03,luz));PT(p1,'#ffb050',30*luz,0,hall.y0+5,-23);hall.sombra.material.opacity=.92*luz;hall.back.visible=false};
const coc=(luz=1)=>{show('kitchen');kitchen.mesa.visible=false;fogc('#0a0a14',30,80);if(luz>.5){HL('#ffe8c8','#8a5f45',1.25);SU('#ffdca8',1.5,[5,18,9],[0,2,-2]);PT(p1,'#ffc878',16,0,8.4,1)}else{HL('#3f58a8','#20162e',.62);SU('#7f9fe8',.75,[-12,12,8],[0,2,-2]);PT(p1,'#5a7cff',4,-7,8,2);kitchen.bm.color.set('#2a2a30')}};
const afuera=(o={})=>{show('ext');fogc('#101a38',70,260);HL('#8fa8e8','#3a3f5a',1.35);SU('#b0c8ff',1.6,[26,46,30],[0,6,8],40);PT(p1,'#ffb860',26,0,6,8)};
const espalda=(t,g)=>{on(ma,.6,0,-3.5,Math.PI,t);ma.g.visible=true;ma.head.rotation.y=0;ma.aR.rotation.x=-1.15+Math.sin(t*3.4)*.12;ma.aR.rotation.z=.25+Math.cos(t*3.4)*.22;ma.aL.rotation.x=-.5;kitchen.vapor(g)};
const P=Math.PI;
const G=[['Cabezón, hay','mucho tráfico'],['Llego en','10 minutos']];
const salon=(o={})=>{show('sala');fogc('#0c1024',34,90);HL('#b9b4d0','#6a5058',o.h??1.25);SU('#d5dcff',o.s??1.2,[-9,19,16],[0,2,-2],16);PT(p1,'#ffc070',o.l??14,9,5.6,-5.4);sala.back.visible=false};
const abre=(k)=>{sala.puerta.rotation.y=-k*1.75;sala.rendija.visible=sala.pies[0].visible=sala.pies[1].visible=k<.02};
const migas=[];for(let i=0;i<46;i++){const m=box(.05+rnd(i)*.13,.05+rnd(i+2)*.1,.08,['#6a4a32','#4a3222','#8a6444'][i%3],0,0,0,sc);m.visible=false;migas.push(m)}
const tierra=(t,x,y,z,w=1)=>migas.forEach((m,i)=>{const u=(t*.9+rnd(i))%1;m.visible=true;m.position.set(x+(rnd(i+7)-.5)*2.2*w,y-u*u*3.2,z+(rnd(i+3)-.5)*.6);m.rotation.set(t*3+i,t*2,i)});
// abrazo: Ram de espaldas a cámara, ella de frente
const abrazo=(t,cold=0,sq=0)=>{on(ram,0,-.75,-4.4,P,t);ram.head.rotation.y=0;ram.aL.rotation.x=ram.aR.rotation.x=-1.35;on(real,.05,.45,-5.6,0,t);real.g.visible=true;real.head.rotation.y=0;real.head.rotation.x=.12;real.aL.visible=real.aR.visible=false;
 const A=cold?mano:cal,B=cold?mB:cB;A.visible=B.visible=true;A.position.set(.62-sq*.12,1.75,-3.72+sq*-.05);A.rotation.set(0,.12,.12);A.scale.setScalar(.82);B.position.set(-.62+sq*.12,1.2,-3.72);B.rotation.set(0,-.12,-.12);B.scale.set(-.82,.82,.82)};
const arriba=(k)=>{on(ma,-1.5,0,-.4,P,0);on(mb,1.5,0,-.4,P,0);[ma,mb].forEach((p,i)=>{p.b.scale.y=1;p.head.rotation.set(-.1,0,(i?1:-1)*.12)})};
const calle=(t)=>{show('ext');fogc('#0c1430',30,120);HL('#8f9fd8','#3a3f5a',1.3);SU('#b0c8ff',1.2,[-20,40,30],[0,2,30],40);ext.luna.visible=false;autos.forEach((c,i)=>c.visible=true);ext.car.visible=true;ext.car.position.set(0,0,30);ext.car.rotation.y=0};
const autos=[];for(let i=0;i<7;i++){const c=group(ext);const col=['#3d6fb5','#e0b23a','#d9dde2','#4a8a5a','#6a4a8f','#d98a3a','#2b3550'][i];rbox(11,2.4,5,col,0,2,0,c,.5);rbox(6.4,2.4,4.6,col,-.4,4,0,c,.5);box(5.6,1.6,4.7,'#15253a',-.4,4.1,0,c);[-1.6,1.6].forEach(z=>{sph(.42,new T.MeshBasicMaterial({color:'#ff2a1a'}),-5.4,2.3,z,c).castShadow=false});[1,-1].forEach(s=>[-3.4,3.4].forEach(x=>{const w=cyl(1.1,1.1,.7,'#17171c',x,1.1,s*2.3,c,18);w.rotation.x=P/2}));c.position.set(14+i*13.5,0,30+(i%2?-.6:.6));c.visible=false;autos.push(c)}
const cal=mkMano('#c98a58','#b8344f'),cB=mkMano('#c98a58','#b8344f'),mB=mkMano(),tie=mkMano('#6b4a33','#b8344f');sc.add(cal,cB,mB,tie);
window._x=1;const SHOTS=[
[0,'split2'],
[4.55,(t,u,d,g)=>{closet({t,s:1.6,h:.8});abraza();ma.face('blank',0,.6);cel.visible=true;cel.pinta(1,1,0);cel.position.set(-.45,1.4,-.8);cel.rotation.set(-1,.1,.1);cel.scale.setScalar(.6);ram.aL.visible=false;ram.face(t<2?'fear':'worry',t<2?0:-.2,t<2?0:.9);ram.head.rotation.x=.12;PT(p2,'#e2efff',4.6,-.4,2.3,-.4,7);move([-.2,4.1,2.9],[-.1,3.7,1.7],[0,3,-2.4],[0,2.95,-2.4],u,46)}],
[8,(t,u)=>{telefono(1,1,0,t+2);cel.pinta(1,1,0,undefined,undefined,ss(.35,1.5,t)*.55)}],
[9.7,(t,u,d,g)=>{closet({t,s:1.6,h:.8});abraza();const k=ss(.2,3,t);ma.at(lerp(.12,.75,k),lerp(0,-.5,k),lerp(-3.75,-2.95,k));ma.aL.visible=false;ma.head.rotation.set(.22,-.1*k,.35*k);ma.face('blank',-.6*k,.75);cel.visible=true;cel.pinta(1,1,0);cel.position.set(-.45,1.4,-.8);cel.rotation.set(-1,.1,.1);cel.scale.setScalar(.6);ram.aL.visible=false;ram.face('fear',-.1,.8);PT(p2,'#e2efff',5,-.4,2.4,-.3,7);move([-.5,4.2,3],[-.2,4,2.3],[.1,3.2,-2.5],[.25,3.35,-2.5],u,46)}],
[13.6,(t,u)=>{closet({t,s:1.4,h:.85});ram.g.visible=false;ma.aL.visible=false;ma.head.rotation.set(.1,0,.1);PT(p2,'#cfe4ff',5,0,3.6,-1.2,7);const son=t>1.65;ma.face(son?'grin':'blank',son?0:(t%.7<.35?-.55:.55),son?.1:.6);ma.head.rotation.z=.1+ss(1.6,2.1,t)*.3;const z=u;move([.05,4.8,-.1],[.1,4.9,-1.0],[.12,4.8,-3.7],[.16,4.72,-3.7],ss(0,.9,z),46);if(son&&t<1.9)shake=.03}],
[18.35,(t,u)=>{closet({t,b:5});ma.face('shock');ma.head.rotation.z=-.15;ram.face('brave');ram.head.rotation.x=.12;mano.visible=true;mano.position.set(.5,2.62,-1.22);mano.rotation.set(0,-.1,.12+Math.sin(t*40)*.05);mano.scale.setScalar(.85);shake=.05*(1-u);move([.2,3.9,2.8],[.1,3.6,2],[.05,3.3,-2.6],[.05,3.2,-2.6],u,46)}],
[19.75,(t,u,d,g)=>{closet({t,s:3,h:1});ma.g.visible=false;ram.face(t<1.4?'worry':'shock',.3,.5);ram.head.rotation.y=.12;const k=t>1.5;const M=k?tie:mano;M.visible=true;M.position.set(.35+ss(0,3,t)*.25,2.2,-.9);M.rotation.set(0,-.2,.2+Math.sin(t*3)*.04);M.scale.setScalar(.95);if(k){tierra(g,.1,2.1,-.65,.9)}PT(p2,'#ffe0b8',3,-1.4,3.4,1.2,8);move([-.35,3.5,3],[-.2,3.3,2.1],[.05,2.85,-1.8],[.1,2.7,-1.8],u,46)}],
[22.85,(t,u)=>{cuarto();const o=ss(.15,.4,t);room.dL.rotation.y=-o*1.9;room.dR.rotation.y=o*1.9;on(ram,lerp(0,.9,u),0,lerp(-2.4,9.5,ss(.1,1,u)),.1,t);ram.walk(t,16,.95);ram.b.rotation.x=.16;ram.face('shock');on(ma,.2,0,-3.2,0,t);ma.face('grin');ma.aL.rotation.x=ma.aR.rotation.x=-1.5;if(t<.45)shake=.14;C3([.8,4.6,16.4],[.4,3.7,2],48)}],
[24.9,(t,u)=>{pasillo(.45);HL('#93a0dc','#54425c',1.6);on(ram,-.95,0,lerp(4.6,1.5,ss(0,.35,t)),P,t);if(t<.35)ram.walk(t,16,.9);ram.head.rotation.y=0;const y=-5.6;on(ma,.5,y,-6.7,0,0);ma.b.scale.y=1;ma.head.rotation.set(-.12,0,.1);ma.aL.rotation.set(0,0,0);ma.aR.rotation.set(0,0,0);ma.face('sombra');PT(p2,'#ff5a3a',1.6,.5,y+6.4,-4.4,8);move([.9,7.2,8.4],[.8,6.6,6.4],[.2,.6,-5],[.35,-.3,-6],ss(0,1,u),50)}],
[26.85,(t,u)=>{pasillo(.1);HL('#9fabe4','#5a4460',1.6);sun.intensity=.9;hall.izq.forEach(o=>o.visible=false);const f=lerp(0,4.4,u);ma.reset();ma.g.visible=true;ma.at(0,-hall.A*(8-f)+.35,-hall.D*(7.5-f),0);ma.head.rotation.y=-ss(.5,1.5,t)*1.45;ma.face(t>.9?'sombra':'blank');PT(p2,'#9fb8ff',7,-6,2,-7);C3([-17,-3.0+f*.85,-5.4+f*1.1],[0,-3.7+f*.92,-8.4+f*1.22],34)}],
[28.85,(t,u)=>{salon();const k=ss(0,2.05,t);const y=t<.5?11:Math.max(0,11-(t-.5)**2*4.9);on(ram,lerp(1.6,.2,k),y,2.5,-.5+Math.sin(t*2.2)*.7,t);ram.face(y>0?'scream':'closed');if(y>0){ram.g.rotation.z=Math.sin(t*4)*.5;ram.g.rotation.x=-.4;pose(ram,{aL_x:-2.6+Math.sin(t*18)*.5,aR_x:-2.6-Math.sin(t*18)*.5,lL_x:-.9,lR_x:.4})}else{ram.g.rotation.set(0,.3,0);ram.sit();ram.b.position.y=-1.5;const q=t-2.0;if(q<.3)shake=.2*(1-q/.3);vaho.forEach((m,i)=>{const a=i*.63,r=q*4;m.visible=true;m.position.set(Math.cos(a)*r,.4+q,2.5+Math.sin(a)*r);m.scale.setScalar(1+q*2);m.material.opacity=Math.max(0,.4-q*.5)})}C3([.6,3.6,13],[.2,Math.max(3,y*.62+1.2),2.5],54)}],
[31.55,(t,u,d,g)=>{salon();const K=[2.5,3.1,3.75].map(x=>t-x).filter(x=>x>0&&x<.2)[0];if(K!==undefined){sala.puerta.position.z=-8.9+Math.sin(K*60)*.07;shake=.07*(1-K/.2)}on(ram,-1.3,0,1.5,P,t);ram.head.rotation.y=0;if(t<1){ram.b.position.y=-1.5*(1-ss(.1,.9,t));ram.lL.rotation.x=ram.lR.rotation.x=-1.5*(1-ss(.1,.9,t))}move([1.1,5.4,11],[.6,5.1,6.6],[0,4,-6],[0,4.3,-8],ss(0,.9,u),48)}],
[36,(t,u,d,g)=>{salon({h:.95});const q=(t>.2&&t<2.7);sala.perilla.position.x=4.25+(q?Math.sin(t*46)*.03:0);sala.pies.forEach((p,i)=>p.position.x=(i?.6:-.6)+Math.sin(t*3+i)*.08);move([1.4,2.8,.6],[1.0,2.6,-1],[.4,2.8,-8.8],[.5,2.7,-8.8],u,56)}],
[39.15,(t,u)=>{salon();on(ram,0,0,1.2,.05,t);ram.head.rotation.y=0;ram.face(t<1.4?'shock':'tender',0,-.2);if(t>1.4)ram.b.position.y=Math.abs(Math.sin(t*9))*.12;PT(p2,'#ffe2bc',5,1.6,6,7,12);move([.2,3.9,8.4],[.1,3.8,6.6],[0,3.6,1.2],[0,3.6,1.2],u,46)}],
[41.35,(t,u)=>{salon();const k=ss(0,1.15,t);on(ram,lerp(-3,1.1,k),0,lerp(4,-6.7,k),lerp(P-.45,P,k),t);if(t<1.1)ram.walk(t,15,.85);else{ram.aR.rotation.x=-1.45;ram.aR.rotation.z=-.05}ram.head.rotation.y=0;move([2.6,5,10.5],[3.4,4.8,4],[-.6,3.6,-3],[.9,3.8,-7.6],ss(0,.8,u),48)}],
[43.35,(t,u)=>{pasillo();move([-3.6,5.7,8.4],[-1.5,6.3,8.1],[3.96,5.1,8],[3.96,5.2,8],ss(0,1,u),64);PT(p2,'#ffd9a0',10,1,8,8)}],
[46.8,(t,u)=>{salon();on(ram,1.0,0,-7.3,.75,t);ram.head.rotation.set(0,.1,.16);ram.face('worry',.5,0);ram.aL.rotation.x=-1.4;move([3.4,4.2,-.2],[3.1,4.1,-1.1],[1.1,3.6,-7.2],[1.1,3.6,-7.2],u,46)}],
[48.05,(t,u)=>{salon();const n=[.2,1.1,1.95].filter(x=>t>x).length,l=[0,.2,1.1,1.95][n],q=n?Math.exp(-(t-l)*16)*Math.sin((t-l)*60)*.05:0;sala.reloj.seg.rotation.z=-(n*.5236)-q-.4;C3([5.6,7.3,-3.4+u*-.7],[5.6,6.8,-8.7],50)}],
[50.7,(t,u)=>{salon();on(ram,1.2,0,-6.2,.25,t);ram.head.rotation.y=0;ram.face(t<.7?'worry':'smile',t<.7?.6:0,0);PT(p2,'#ffe2bc',4,2.4,6,-1,12);move([1.6,3.9,1],[1.5,3.9,.2],[1.2,3.6,-6.2],[1.2,3.6,-6.2],u,46)}],
[52.1,(t,u)=>{salon({h:1.05});abre(ss(.05,.7,t));on(real,.1,0,-11.4,0,t);real.face('tender');real.aL.rotation.x=real.aR.rotation.x=-1.2*ss(.3,.8,t);real.aL.rotation.z=.3;real.aR.rotation.z=-.3;on(ram,-1.2,0,-4.6,P-.2,t);ram.head.rotation.y=0;PT(p2,'#bcd6ff',10,0,8,-12,22);C3([1.6,4.9,4.2-u*.6],[.1,4,-9],46)}],
[53,(t,u)=>{salon();abre(1);abrazo(t);real.face('tender');PT(p2,'#ffd9a8',7,.5,6,.5,14);move([.6,5.6,3.4],[.3,5.5,1.9],[0,3.7,-5],[0,3.8,-5],ss(0,1,u),46)}],
[54.75,(t,u)=>{salon();abre(1);abrazo(t);real.face('tender');PT(p2,'#ffb868',9,.3,3.6,-.4,12);move([-.5,3.4,.9],[-.2,3.1,.2],[0,1.75,-4],[0,1.85,-4],u,46)}],
[57.1,(t,u)=>{salon();abre(1);on(ram,0,.1,-4.4,.0,t);ram.head.rotation.set(-.04,0,.08);ram.face(t<1?'sad':'tender');on(real,1.75,-.5,-3.0,P,t);real.head.rotation.set(.1,0,-.2);real.aL.visible=real.aR.visible=false;PT(p2,'#ffd9a8',7,-1,6,1,14);move([-.6,4.5,2],[-.5,4.4,1.4],[.25,3.6,-4.4],[.25,3.6,-4.4],u,46)}],
[59.75,(t,u)=>{salon();on(ram,0,0,-4.4,0,t);ram.head.rotation.y=ss(.1,.6,t)*.35;ram.face(t<.7?'n':'shock',t<.5?0:.5,-.3);PT(p2,'#cfe0ff',4,1.4,6,1,12);move([.4,3.9,1.8],[.2,3.85,.8],[0,3.6,-4.4],[0,3.6,-4.4],u,46)}],
[61.05,(t,u)=>{pasillo(.12);const y=hall.y0;hall.fondo.visible=hall.sombra.visible=false;HL('#8f9bd8','#4a3c54',1.25);arriba();ma.face('blank',0,.6);mb.face('blank',0,.6);PT(p1,'#6f98ff',5,0,y+7,-22);PT(p2,'#cfdcff',9,0,6.5,-4.5,16);move([.3,y+4.2,-24.5],[.1,y+5.6,-19.5],[0,y+7.6,-10],[0,-.2,-4],ss(0,1,u),46)}],
[64,(t,u)=>{pasillo(.1);HL('#a3a9dc','#5a4860',1.35);arriba();const q=t>1.75,m=t>3.2;ma.at(-.95,0,-.4,P);mb.at(.95,0,-.4,P);const k=m?'shock':'blank';ma.face(k,q?.8:0,q?.1:.3);mb.face(k,q?.8:0,q?.1:.3);if(m){[ma,mb].forEach((p,i)=>{p.head.rotation.x=.04;p.b.position.x=Math.sin(t*34+i)*.015});shake=.008}PT(p2,'#dfe8ff',6,0,7,-4.5,14);C3([0,5,-7.4+u*.7],[0,4.55,0],48)}],
[68.55,(t,u)=>{salon({h:1.1});abre(1);on(ram,0,.1,-4.4,0,t);const l=ss(1,1.1,t);ram.face(l>.5?'worry':'fear',0,l>.5?.9:-.2);ram.head.rotation.x=.12*l;on(real,1.8,-.5,-3.1,P,t);real.head.rotation.set(.1,0,-.2);real.aL.visible=real.aR.visible=false;const v=t>1&&(t%.5)<.3?Math.sin(t*90)*.03:0;cel.visible=true;cel.pinta(0,0,1,G,'¿Dónde vienes?');cel.position.set(-1.15+v,2.35,-2.6);cel.rotation.set(-.35,.25,.12);cel.scale.setScalar(.62);PT(p2,'#e2efff',5*l+1,-1,3.6,-2.2,8);move([-.8,4.3,2.4],[-.7,4.2,1.7],[.05,3.3,-4],[.05,3.2,-4],u,46)}],
[70.75,(t,u)=>{telefono(ss(1.72,1.95,t),0,t<1.7,t);cel.pinta(ss(1.72,1.95,t),0,t<1.7,G,'¿Dónde vienes?')}],
[74.25,(t,u)=>{calle(t);on(real,.4,.95,28.0,-P/2+.5,t);real.g.scale.setScalar(.78);real.at(-.2,1.3,28.6,-.35);real.g.visible=false;PT(p1,'#ff5a3a',14,9,5,24,30);PT(p2,'#ffe0a8',8,-6,8,24,30);move([-13,8.4,21.5],[-11.5,7.8,22.4],[12,3,31.5],[12,3,31.5],u,50)}],
[76.45,(t,u,d,g)=>{salon({h:lerp(1.2,.75,ss(1.3,2.6,t)),l:lerp(14,4,ss(1.3,2.6,t))});abre(1);const m=t>1.75,f=t>2.5;abrazo(t,f,ss(2.5,3.1,t));real.face(f?'grin':m?'blank':'tender',0,.1);if(f)real.head.rotation.z=ss(2.5,3.4,t)*.38;if(f)frio(g,0,2.2,-3.2,1.6,.9);PT(p2,f?'#a8c8ff':'#ffd9a8',6,.3,6,.4,14);if(f&&t<2.8)shake=.05;move([.4,5.6,2.4],[.1,5.7,-.2],[0,3.8,-5],[0,4.35,-5.4],ss(0,.95,u),46)}],
[80.45,'final'],
[84.9,'mini'],
];
const fondoT=new T.Mesh(new T.PlaneGeometry(26,26),new T.MeshBasicMaterial({fog:false,map:tex(1024,1024,(c)=>{const g=c.createLinearGradient(230,0,794,0);g.addColorStop(0,'#7a0f1c');g.addColorStop(.47,'#1a0818');g.addColorStop(.53,'#0a0c22');g.addColorStop(1,'#0f3f86');c.fillStyle=g;c.fillRect(0,0,1024,1024);const q=c.createRadialGradient(512,470,120,512,512,560);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(3,2,10,.95)');c.fillStyle=q;c.fillRect(0,0,1024,1024)})}));sc.add(fondoT);
function telefono(a,b,e,t){for(const k in sets)sets[k].visible=false;fogc('#070b18',30,90);HL('#8fb0ff','#33284a',1.6);PT(p1,'#a8dcff',6,0,2,5);cel.visible=true;cel.pinta(a,b,e);cel.position.set(Math.sin(t*1.3)*.03,0,0);cel.rotation.set(-.06,Math.sin(t*.9)*.05,.03);cel.scale.setScalar(2);
 mano2.visible=true;mano2.position.set(1.0,-1.3,-.36);mano2.rotation.set(0,0,-.5);mano2.scale.setScalar(1.35);ram.g.visible=false;const s=1+Math.exp(-t*4)*.05;C3([0,.35,7.2-Math.min(t,3)*.18],[0,.05,0],40)}
const SHn=(sx,p,x)=>{p.g.visible=true;p.at(x,0,0,sx)};
window.KEYS=SHOTS.map(s=>s[0]);
const VS=(y,h)=>{R.setScissorTest(true);R.setViewport(0,y,W,h);R.setScissor(0,y,W,h);cam.aspect=W/h};
const full=()=>{R.setScissorTest(false);R.setViewport(0,0,W,H);cam.aspect=9/16};
const reset=()=>{shake=0;all.forEach(p=>{p.reset();p.g.visible=false;p.aL.visible=p.aR.visible=true;p.head.rotation.set(0,0,0)});[cal,cB,mB,tie,...migas,...autos].forEach(o=>o.visible=false);ext.luna.visible=true;ext.car.rotation.y=0;sala.puerta.rotation.y=0;sala.puerta.position.z=-8.9;sala.rendija.visible=sala.pies[0].visible=sala.pies[1].visible=true;sala.back.visible=true;ma.b.position.x=mb.b.position.x=0;[mano,mano2,cel,cel2,fondoT].forEach(o=>o.visible=false);vaho.forEach(o=>o.visible=false);room.ghost(false);room.dL.rotation.y=room.dR.rotation.y=0;room.back.visible=true;hall.back.visible=hall.fondo.visible=hall.sombra.visible=true;hall.izq.forEach(o=>o.visible=true);hall.sombra.scale.setScalar(1);hall.sombra.position.set(0,hall.y0+4.6,-hall.D*hall.N-13.05);hall.st.forEach((s,i)=>s.position.y=-hall.A*(i+1));kitchen.bm.color.set('#ffe6a8');SP('#fff',0,[0,10,10],[0,0,0]);p1.intensity=p2.intensity=0;p1.distance=p2.distance=0;sun.intensity=0;ram.b.scale.x=1;mano.scale.setScalar(1)};
const fin=(t,g,mini)=>{for(const k in sets)sets[k].visible=false;fogc('#0a0614',18,60);fondoT.visible=true;fondoT.position.set(0,4.6,-8);HL('#c0b8dc','#5a3040',1.3);PT(p1,'#ff4028',12,-5.5,6,4);PT(p2,'#3f9cff',12,5.5,6,4);SP('#fff0dc',2,[0,10,16],[0,3.5,0],.4,.8);
 const k=mini?1:ss(0,.6,t);on(ma,-2.75,.3,-3.6,.25,t);on(mb,2.75,.3,-3.6,-.25,t+2);ma.face('shock',.5,.1);mb.face('shock',-.5,.1);[ma,mb].forEach((p,i)=>{p.head.rotation.set(0,0,0);p.b.position.x=Math.sin(t*30+i)*.015});
 on(real,.15,lerp(-3,.35,k),-.2,0,t);real.aL.visible=real.aR.visible=false;const z=mini||t%2.4>1.9;real.face(z?'sombra':'grin',0,.3);real.head.rotation.set(.08,0,.24);
 on(ram,0,lerp(-4,-.75,k),1.35,0,t);ram.head.rotation.y=0;ram.face(mini?'shock':'fear',0,-.3);mano.visible=true;mano.position.set(.42,1.75,2.15);mano.rotation.set(0,-.15,.14);mano.scale.setScalar(.95);mB.visible=true;mB.position.set(-.5,1.2,2.1);mB.rotation.set(0,.15,-.14);mB.scale.set(-.95,.95,.95);if(k<1)mano.visible=mB.visible=false;
 if(mini)C3([0,4.7,9.2],[0,2.9,0],50);else C3([0,4.8,10.4-t*.1],[0,3.15,0],48)};
window.draw=(i,t,d,g)=>{reset();full();const f=SHOTS[i][1],u=cl(t/d);
 if(f=='split'){const h=Math.round(H/2);const sl=1-ss(0,.3,t);
  VS(h,H-h);closet({t});ma.face('blank',0,.2);ram.g.visible=false;ma.aR.visible=true;ma.head.rotation.y=0;ma.head.rotation.z=ss(1,3.5,t)*.12;C3([sl*4+.1,5,1.6-u*.6],[sl*4+.12,4.85,-3.7],38);sc.updateMatrixWorld();R.render(sc,cam);
  reset();VS(0,h);coc();espalda(t,g);ma.head.rotation.y=ss(1.6,3.6,t)*.75;C3([-sl*4+.6,5.3,2-u*.6],[-sl*4+.6,4.8,-3.5],40);R.render(sc,cam);full();cam.updateProjectionMatrix();return}
 if(f=='split2'){const h=Math.round(H/2);VS(h,H-h);closet({t,s:1.8,h:.85});abraza();ma.at(.1,-.1,-3.3);ma.aL.visible=false;ma.head.rotation.set(.05,0,.22+Math.sin(t*3)*.03);ma.face(t>.15&&t<2.3&&tk(t)?'grin':'grin',0,.3);ma.head.children[0].position.y;ram.face('fear',t<1.2?.8:-.8,0);C3([.05,4.4,2.5-u*.7],[.05,3.95,-2.8],42);sc.updateMatrixWorld();R.render(sc,cam);
  reset();VS(0,h);show('room');fogc('#0a1024',16,60);HL('#7f92dc','#40304c',1.15);SU('#9fb4ff',1.2,[10,14,-4],[0,3,4]);PT(p2,'#ff3a20',1.6,0,6.2,2.4,8);const o=ss(-.3,1.6,t)*.42+.16;room.dL.rotation.y=-o;room.dR.rotation.y=o;on(mb,0,.05,lerp(3.4,1.5,ss(0,1,u)),P,t);mb.face('sombra');mb.head.rotation.set(.05,0,-.22-Math.sin(t*3)*.03);mb.aL.rotation.x=mb.aR.rotation.x=-.6;C3([0,4.6,-3.5],[0,4.75,2],42);R.render(sc,cam);full();cam.updateProjectionMatrix();return}
 if(f=='final')fin(t,g);else if(f=='mini')fin(1,g,1);else f(t,u,d,g);
 if(shake){cam.position.x+=Math.sin(g*61)*shake;cam.position.y+=Math.sin(g*73+1)*shake;cam.rotateZ(Math.sin(g*47)*shake*.12)}
 R.render(sc,cam)};
window.frame=(i,t,d,g,q=.92)=>{draw(i,t,d,g);return R.domElement.toDataURL('image/jpeg',q)};
window.mini=()=>{reset();full();fin(1,1,1);R.render(sc,cam);return R.domElement.toDataURL('image/png')};
Promise.all([document.fonts.load('bold 40px "Comic Relief"'),document.fonts.load('bold 40px Poppins')]).finally(()=>{cel2.pinta(0,0,0);window.READY=1});
