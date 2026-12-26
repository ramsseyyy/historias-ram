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
const otro=mkRam();const all=[ram,ma,mb,real,chico,otro];sc.add(...all.map(p=>p.g),mano,mano2,cel,cel2);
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

// ---- Parte 3: utilería nueva ----
const bs=(o)=>new T.MeshBasicMaterial(o);
const TX=(rep)=>new T.MeshLambertMaterial({side:T.DoubleSide,map:tex(512,512,(c)=>{c.fillStyle='#4a3020';c.fillRect(0,0,512,512);for(let i=0;i<420;i++){c.fillStyle=['#5d3e29','#3a2417','#6f4d34','#2c1a10'][i%4];c.beginPath();c.ellipse(rnd(i)*512,rnd(i+9)*512,6+rnd(i+3)*26,4+rnd(i+5)*14,rnd(i)*3,0,7);c.fill()}},rep)});
const hoyo=group(sc);{const m=new T.Mesh(new T.CircleGeometry(4.4,60),new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(1024,1024,(c)=>{c.translate(512,512);const p=(R,j)=>{c.beginPath();for(let i=0;i<=40;i++){const q=i%40,r=R*(1+(rnd(q+j)-.5)*.3),a=q/40*6.283;c[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}c.closePath()};c.lineJoin='round';c.shadowColor='#ff5a1e';c.shadowBlur=60;c.fillStyle='#ff7a2a';p(400,1);c.fill();c.shadowBlur=0;c.fillStyle='#5d3e29';p(385,1);c.fill();c.fillStyle='#2c1a10';p(335,1);c.fill();const g=c.createRadialGradient(0,0,20,0,0,310);g.addColorStop(0,'#000');g.addColorStop(.7,'#080302');g.addColorStop(1,'#1c0d06');c.fillStyle=g;p(300,1);c.fill();c.strokeStyle='#ff8a3a';c.lineWidth=9;for(let i=0;i<11;i++){const a=i*.571+.2;c.beginPath();c.moveTo(Math.cos(a)*390,Math.sin(a)*390);c.lineTo(Math.cos(a+.08)*440,Math.sin(a+.08)*440);c.lineTo(Math.cos(a-.03)*500,Math.sin(a-.03)*500);c.stroke()}})}));m.rotation.x=-P/2;hoyo.add(m);
 for(let i=0;i<15;i++){const a=i/15*6.283;if(Math.sin(a)>.35)continue;const t=box(.5+rnd(i)*.9,.16,1.4+rnd(i+4),['#7a5236','#6d482f','#8a5a38'][i%3],Math.cos(a)*3.9,.28,Math.sin(a)*3.9,hoyo);t.rotation.set(.45*Math.sin(a)+rnd(i)*.3,-a+P/2+rnd(i)*.5,-.45*Math.cos(a))}}
const monte=(x,z,k,i)=>{const g=group(sc);[[0,0,0,1.05,.62],[.6,0,.25,.7,.36],[-.62,0,.12,.72,.4],[.12,0,.6,.6,.3]].forEach(([a,b,c,r,h])=>{const m=sph(r,TX([2,2]),a,b,c,g);m.scale.y=h/r*1.1});for(let j=0;j<9;j++)box(.1+rnd(j+i)*.16,.1,.13,['#6a4a32','#4a3222','#8a6444'][j%3],(rnd(j+i*3)-.5)*3.2,.08,(rnd(j+i*5)-.2)*1.8,g);sph(.1,'#ffd34d',.1,.62,.42,g);sph(.1,'#ffd34d',-.3,.5,.55,g);g.position.set(x,.1,z);g.scale.setScalar(k);return g};
const montes=[monte(-2.5,.4,1.05,1),monte(0,-.4,1.2,2),monte(2.5,.4,1.05,3)];
const pozo=group(sc);{const w=new T.Mesh(new T.CylinderGeometry(5.6,4.2,60,40,1,true),TX([5,9]));w.position.y=-30;w.material.side=T.BackSide;pozo.add(w)}
// mano que hace el dos
const dos=group(sc);{const c='#a9b9c6',D='#8597a6';rbox(1,1.05,.46,c,0,0,0,dos,.16);[-.24,.1].forEach((x,i)=>{const f=rbox(.27,1.15,.28,c,x+(i?.06:-.06),1,.02,dos,.11);f.rotation.z=i?-.13:.13;rbox(.16,.2,.05,'#5a4334',x+(i?.13:-.13),1.44,.16,dos,.02)});rbox(.24,.5,.34,D,.4,.36,.18,dos,.1);const t=rbox(.8,.26,.3,c,.16,.02,.3,dos,.11);t.rotation.z=.35;rbox(.66,.6,.42,c,0,-.7,0,dos,.12);rbox(.98,2.6,.75,'#b8344f',0,-2.1,-.02,dos,.16)}
// cama para dos
const cama=group(sc);{rbox(6,.9,2,'#ffffff',0,2.75,-3.5,cama,.4);const m=new T.MeshLambertMaterial({map:tex(512,512,(c)=>{c.fillStyle='#2c6fb0';c.fillRect(0,0,512,512);c.fillStyle='#ffbe1a';for(let i=0;i<5;i++)for(let j=0;j<5;j++){c.beginPath();const x=i*104+50,y=j*104+(i%2?80:30);for(let k=0;k<10;k++){const r=k%2?9:20,a=k*.628;c.lineTo(x+Math.sin(a)*r,y-Math.cos(a)*r)}c.fill()}},[1,1])});rbox(6.5,1.5,7,m,0,3,1.7,cama,.5);rbox(6.55,1.25,1.1,'#f2ead8',0,3.5,-1.75,cama,.2);cama.position.set(-8,0,9.5)}
const neg=[ram,chico,otro].map(p=>{const m=new T.Mesh(new T.PlaneGeometry(1.86,1.72),bs({color:'#0a0508',polygonOffset:true,polygonOffsetFactor:-1}));m.position.copy(p.f.position);m.position.z-=.006;m.position.y+=.02;p.f.parent.add(m);return m});
const nuevos=[...neg,hoyo,...montes,pozo,dos,cama];
const acostar=(p,x,r=0)=>{p.reset();p.g.visible=true;p.at(x,2.35,9.7);p.g.rotation.set(-1.12,0,r);p.aL.visible=p.aR.visible=false};
const noche=(o={})=>{cuarto(1);cama.visible=true;HL('#ffe0bc','#8a5a44',o.h??1.35);SU('#ffd8a4',o.s??1.2,[4,16,20],[-8,2,8]);PT(p1,'#ffcf80',o.l??16,-9.6,6.4,4.4)};
// la cosa (se ve igual a la mamá real) de espaldas, tapando de un lado
const hombro=()=>{real.reset();real.g.visible=true;real.at(1.8,-.5,-3.1,P);real.head.rotation.set(.1,0,-.2);real.aL.visible=real.aR.visible=false};
const cosa=(t,fr=1)=>{salon({h:.95,l:6});abre(1);abrazo(t,1,.6);real.head.rotation.set(.12,0,0);PT(p2,fr?'#a8c8ff':'#ffd9a8',6,.3,6,.4,14)};
const ramF=(t,f,x=0,y=0)=>{salon({h:1.05});abre(1);on(ram,0,.1,-4.4,0,t);ram.head.rotation.y=0;ram.face(f,x,y);hombro();PT(p2,'#cfe0ff',5,-1.2,6,1,14)};
const agarran=(t,dy)=>{on(real,0,dy,0,0,t);real.g.visible=true;on(ma,-2.05,dy-.1,.25,.85,t);on(mb,2.05,dy-.1,.25,-.85,t+1);ma.g.visible=mb.g.visible=true;real.aL.rotation.z=-1.15;real.aR.rotation.z=1.15;ma.aR.rotation.x=ma.aL.rotation.x=-1.0;mb.aR.rotation.x=mb.aL.rotation.x=-1.0;ma.head.rotation.y=mb.head.rotation.y=0};
// ---- Parte 4 ----
const marco=group(room);{box(.6,9,.7,'#efe6d2',-2.7,4.5,19.75,marco);box(.6,9,.7,'#efe6d2',2.7,4.5,19.75,marco);box(6,.6,.7,'#efe6d2',0,9.1,19.75,marco);const h=box(4.8,8.8,.1,bs({color:'#050610',fog:false}),0,4.4,19.76,marco);h.castShadow=false}
const hoja=group(room);hoja.position.set(2.4,0,19.6);box(4.7,8.7,.3,'#8a5a38',-2.35,4.35,0,hoja);[[-1.2,6.3],[-3.5,6.3],[-1.2,2.4],[-3.5,2.4]].forEach(([x,y])=>box(1.7,2.9,.42,'#a06a42',x,y,0,hoja));sph(.24,'#ffd34d',-4.25,4.2,-.34,hoja);
const mF=[mkMano(),mkMano()],mO=mkMano('#b97a4c','#ffbe1a');sc.add(...mF,mO);const dosV=dos.clone();dosV.traverse(o=>{if(o.isMesh){const c='#'+o.material.color.getHexString();if(c=='#a9b9c6'||c=='#8597a6')o.material=mat('#c98a58');if(c=='#5a4334')o.material=mat('#f0dcc8')}});sc.add(dosV);nuevos.push(...mF,mO,marco,hoja,dosV);
const luzP=new T.Mesh(new T.CircleGeometry(1.5,40),bs({color:'#ffd9a0',fog:false}));luzP.rotation.x=P/2;const luzH=new T.Mesh(new T.CircleGeometry(4.2,40),bs({transparent:true,depthWrite:false,fog:false,opacity:.55,map:tex(256,256,(c)=>{const g=c.createRadialGradient(128,128,30,128,128,128);g.addColorStop(0,'rgba(255,205,130,1)');g.addColorStop(1,'rgba(255,190,110,0)');c.fillStyle=g;c.fillRect(0,0,256,256)})}));luzH.rotation.x=P/2;sc.add(luzP,luzH);nuevos.push(luzP,luzH);
// mirando hacia la puerta del cuarto (hacia +z)
const pta=(k=1,o={})=>{cuarto(1);room.back.visible=true;marco.visible=hoja.visible=true;hoja.rotation.y=-k*1.9;cama.visible=true;HL('#c9bfe0','#6a5058',o.h??1.25);SU('#ffe0bc',o.s??1.25,[-7,15,0],[0,3,18]);PT(p1,'#ffcf80',o.l??12,-9.6,6.4,4.4);PT(p2,'#8fb0ff',o.b??7,0,7,15.5,16)};
// mirando de la puerta hacia la cama (hacia -z)
const ptb=(o={})=>{noche({h:1.2,s:1.1,...o});SU('#ffe0bc',o.s??1.2,[5,16,24],[0,3,11])};
const ot=(t,x=0,z=17,y=0)=>{otro.reset();otro.g.visible=true;otro.at(x,y,z,P);otro.b.scale.y=1};
const sube4=(t,z,f='sombra')=>{const i=Math.max(0,-z/hall.D),y=-hall.A*Math.floor(i+1);otro.reset();otro.g.visible=true;otro.at(0,z>0?0:y,z,0);neg[2].visible=f=='sombra';otro.face(f);const w=Math.sin(t*6.5);otro.lL.rotation.x=w*.5;otro.lR.rotation.x=-w*.5;otro.aL.rotation.x=-w*.25;otro.aR.rotation.x=w*.25;return otro.g.position.y};
const pasN=()=>{pasillo(.05);HL('#8794da','#40324a',1.35);sun.intensity=.7;hall.sombra.visible=false};
const cam2=(o={})=>{noche({h:1.05,s:.7,...o});acostar(ram,-9.0);acostar(real,-6.75);real.g.rotation.z=.12};
const tapaO=(k)=>{mO.visible=true;mO.position.set(lerp(-1.9,-.62,k),lerp(1.4,3.52,k),lerp(15.6,15.9,k));mO.rotation.set(0,P-.12,lerp(.9,-.08,k));mO.scale.setScalar(.72)};
const hond=(o={})=>{for(const k in sets)sets[k].visible=false;fogc('#04050c',8,34);HL(o.c||'#8fa6ff','#2a1a18',o.h??1.25);pozo.visible=true;PT(p1,'#ffd9a0',o.l??5,0,-12,2,26);PT(p2,'#9fc0ff',o.f??7,.8,-15.4,5,16)};
const abajo=(t,f,x=0,y=0)=>{on(ram,0,-20,0,0,t);ram.head.rotation.y=0;ram.face(f,x,y)};
const abr4=(t)=>{noche({h:1.2,s:1});cama.visible=true;on(otro,-.95,1.15,10.9,.12,t);otro.head.rotation.set(0,0,.1);on(real,.75,0,12.4,P-.1,t);real.g.visible=true;real.head.rotation.set(.18,0,-.22);real.aL.rotation.x=real.aR.rotation.x=-1.35;otro.aL.visible=otro.aR.visible=false};
const SHOTS=[
[0,(t,u,d,g)=>{pasN();const z=lerp(-8.6,-4.6,u),y=sube4(t,z);PT(p2,'#ff5a3a',7,0,y+5.2,z+3,10);if(t<.3)shake=.08;otro.head.rotation.z=.2;C3([.3,3.6-u*.4,1.6],[0,y+3.1,z],44)}],
[2.85,(t,u)=>{cam2();const l=Math.sin(t*2)*.5;real.face('fear',l,.55);ram.face('fear',l,.55);boca(1);move([-8.1,8.6,14.2],[-8.2,8.0,12.8],[-8.15,3.7,6],[-8.15,3.7,6],u,46)}],
[4.95,(t,u)=>{pasN();const y=sube4(0,-3.2);otro.head.rotation.z=.32;otro.head.rotation.x=-.1;PT(p2,'#ff4a2a',5,0,y+5.2,-.4,9);shake=t<.8?.06:0;C3([.1,2.6,3.2-u*.7],[0,y+3.5,-3.2],42)}],
[6.3,(t,u)=>{pasN();const y=sube4(0,-1);otro.head.rotation.z=-.3;PT(p2,'#ff4a2a',5,0,y+5.2,1.8,9);shake=t<.8?.09:0;C3([0,3.0,3.5-u*.6],[0,y+3.75,-1],42)}],
[7.65,(t,u)=>{cam2();real.face('fear',-.5,.3);ram.face('fear',.6,-.2);boca(1);move([-8.7,7.4,11.4],[-8.8,7.1,10.6],[-8.8,4,6.2],[-8.8,4,6.2],u,46)}],
[10.05,(t,u)=>{cam2({h:.9});real.g.visible=false;ram.face('worry',Math.sin(t*2.6)*.7,.1);boca(1);move([-9.6,7.0,10.2],[-9.3,6.6,9.3],[-9,4,6.3],[-9,4,6.3],u,42)}],
[12.35,(t,u)=>{pasillo(.8);hall.fondo.visible=true;hall.sombra.visible=true;hall.sombra.scale.set(1+u*.5,1+u*.6,1);if(t>.6)shake=.04;move([-1.6,6.6,7],[-1.2,5.6,3.6],[0,-2,-9],[0,-4,-12],ss(0,1,u),52)}],
...[14.3,15.2,16.1].map((T0,n)=>[T0,(t,u)=>{pasN();const z=[-9.4,-5.6,-1.9][n],y=sube4(0,z);otro.head.rotation.z=[.12,-.22,.36][n];PT(p2,'#ff5a3a',[8,7,5][n],0,y+5.3,z+2.8,10);shake=t<.3?.14*(1-t/.3):0;C3([.2,3.7-n*.2,3-u*.25],[0,y+3.1+n*.25,z],[40,42,44][n])}]),
[16.95,(t,u)=>{const k=ss(.1,.85,u);pta(k,{h:.75,s:.5,l:5,b:2});ot(t,0,18.6);neg[2].visible=true;otro.face('sombra');otro.head.rotation.z=.16;PT(p2,'#ff5030',4*k,0,6,16,8);move([-3.4,5.8,6.6],[-1.6,5.0,9.2],[0,4.2,19.5],[0,3.8,19],ss(0,1,u),46)}],
[19.1,(t,u)=>{pta();ot(t,0,17);otro.face('blank',0,0);otro.head.rotation.z=-.1;if(t<.25)shake=.07;C3([0,3.9,10.8+u*.4],[0,2.95,17],42)}],
[20.1,(t,u)=>{pta();ot(t);otro.face('blank');C3([-.9+u*.5,3.1,12.6],[0,2.35,17],36)}],
[21.25,(t,u)=>{pta();ot(t);otro.face('blank',0,.1);C3([.8-u*.4,4.7,13.3],[0,4.25,17],36)}],
[22.2,(t,u,d,g)=>{pta(1,{b:10});ot(t);otro.face('blank',0,.6);otro.aL.rotation.x=otro.aR.rotation.x=-.5;tierra(g,0,1.75,16,1.4);montes[1].visible=true;montes[1].position.set(0,.05,15.7);montes[1].scale.setScalar(.25+u*.4);C3([-1.8,3.1,11.6-u*.4],[0,1.7,16.8],44)}],
[24.7,(t,u)=>{pta();ot(t);otro.head.rotation.z=u*.3;otro.face(t<.55?'talk':'blank',0,0);C3([0,4.1,13.2],[0,3.75,17],38)}],
[25.5,(t,u)=>{pta();ot(t);otro.head.rotation.z=.32;otro.face(tk(t)&&t<1.8?'talk':'blank',.5,.1);otro.aR.rotation.x=-1.5*ss(0,.2,u);otro.aR.rotation.z=-.15;move([-2.6,4.5,11.2],[-2.2,4.4,12],[0,3.3,17],[0,3.5,17],u,42)}],
[27.85,(t,u)=>{cam2();real.at(-7.0,2.35,9.7);real.g.rotation.z=.12;real.head.rotation.z=.3*ss(0,.3,u);real.face(tk(t)?'talk':'fear',-.7,.3);ram.face('fear',.7,0);boca(1);move([-7.7,7.8,12.6],[-7.9,7.3,11.6],[-8.2,3.9,6.2],[-8.2,4,6.2],u,46)}],
[30.7,(t,u)=>{cam2({h:.95});real.at(-7.0,2.35,9.7);real.g.rotation.z=.1;real.head.rotation.z=.2;ram.g.visible=false;real.face(tk(t)&&t<2.3?'talk':'worry',-.6,.2);move([-7.4,7.2,11.2],[-7.4,6.9,10.5],[-7.25,4.3,6.2],[-7.25,4.3,6.2],u,42)}],
[33.3,(t,u)=>{hond({l:9});[ma,otro,mb].forEach((p,i)=>{p.reset();p.g.visible=true;p.at((i-1)*2.1,-21-(i==1?-.4:0),i==1?1:-.6);p.head.rotation.x=-.55;p.face(i==1?'sombra':'grin',0,-.5)});neg[2].visible=true;PT(p2,'#ff6a40',6,0,-13.5,4,16);C3([0,-11.6+u*.5,6.6],[0,-17.6,0],50)}],
[35.05,(t,u)=>{pta(1,{h:1});ot(t);otro.face('tender');otro.head.rotation.z=.18;C3([.3,4,13-u*.5],[0,3.7,17],38)}],
[36.8,(t,u)=>{cam2();real.g.visible=false;ram.face('sad',0,.2);boca(1);move([-9.1,7.2,10.6],[-9.1,6.8,9.8],[-9,4,6.2],[-9,4,6.2],u,42)}],
[38.65,(t,u)=>{pasillo();move([-2.6,5.6,8],[-1.7,5.4,8],[3.96,5.7,8],[3.96,5.4,8],u,58);PT(p2,'#ffd9a0',10,1,8,8)}],
[41.1,(t,u)=>{pta();ot(t);otro.face('blank',Math.sin(t)*.3,0);dosV.visible=t>.2;dosV.position.set(.95,lerp(.8,3.95,ss(.2,.75,t)),10.4);dosV.rotation.set(0,P,-.06);dosV.scale.setScalar(.62);C3([.3,5.4,5.6+u*.4],[0,3.8,17],44)}],
[44.4,(t,u)=>{cam2();real.at(-7.0,2.35,9.7);real.g.rotation.z=.12;real.head.rotation.z=.2;real.face(tk(t)&&t<2.6?'talk':'firm',-.6,.2);ram.face('fear',.7,-.1);boca(1);move([-7.4,7.6,12],[-7.8,7.2,11.2],[-8,4,6.2],[-8.1,4,6.2],u,44)}],
[47.4,(t,u)=>{cam2();real.face('firm',-.3,.2);ram.face('worry',.6,-.1);boca(1-ss(.1,.8,u));C3([-8.7,7.4,11.2],[-8.7,4,6.2],44)}],
[48.7,(t,u)=>{pta(1,{h:1.35});acostar(ram,-8.4);ot(t,-.9,17.4);otro.face('blank');on(real,1.6,0,lerp(9.5,12.6,ss(0,.7,u)),.1,t);real.walk(t,8,.5*(1-u));real.g.visible=true;real.head.rotation.y=0;C3([-6.6,8.4,3.2],[-.6,2.6,15.4],52)}],
[50.25,(t,u)=>{ptb();on(real,0,0,12,0,t);real.g.visible=true;real.head.rotation.y=0;real.face(u<.75?'closed':'firm');real.b.scale.set(1+ss(0,.7,u)*.05,1+ss(0,.7,u)*.03,1);C3([.4,5.2,17.6-u*.5],[0,4.5,12],40)}],
[51.75,(t,u)=>{ptb();on(real,0,0,12,0,t);real.g.visible=true;real.head.rotation.set(-.08,0,0);real.face(t<.65?'scream':'worry',0,0);shake=t<.4?.09:0;C3([0,5.1,16.4-Math.min(t,.2)*2],[0,4.75,12],44)}],
[53.2,(t,u)=>{pta(1,{h:1});ot(0);otro.face('blank');C3([0,4.0,12.6+u*.7],[0,3.75,17],38)}],
[54.9,(t,u)=>{pta(1,{h:.95});ot(0);otro.face(t<.45?'blank':'grin');otro.head.rotation.z=ss(.2,.8,u)*.25;if(t>.45&&t<.65)shake=.05;C3([0,4.0,13.3+u*.4],[0,3.8,17],38)}],
[56.05,(t,u)=>{pta(1,{h:1});ot(0);otro.face('grin');otro.head.rotation.z=.1;otro.aL.visible=false;tapaO(ss(.25,.8,u));C3([.2,4.0,12.1+u*.3],[0,3.4,17],40)}],
[59.0,(t,u)=>{cam2({h:.95});real.face('fear',-.5,.3);ram.face('fear',.4,0);boca(1);PT(p2,'#9fc0ff',5,-8,7,11,12);move([-8.7,7.2,11.2],[-8.8,6.9,10.4],[-8.8,4,6.2],[-8.8,4,6.2],u,44)}],
[61.95,(t,u)=>{pta(1,{h:.9});ot(0);otro.aL.visible=false;otro.face('smile');tapaO(1);otro.head.rotation.z=0;move([-.6,4.5,13.4],[-.2,4.35,14.0],[0,3.95,17],[0,4.0,17],u,40)}],
[64.05,(t,u)=>{ptb({h:1});on(real,0,0,12,0,t);real.g.visible=true;real.head.rotation.set(-.12,0,.04);real.face(t<.95?'scream':'fear',0,0);real.aL.rotation.x=real.aR.rotation.x=-.5;shake=t<.6?.16:0;C3([0,4.8,15.6-Math.min(t,.15)*3],[0,4.75,12],50)}],
[65.8,(t,u)=>{pta(1,{h:.9});ot(0);otro.aL.visible=false;otro.face('n',lerp(0,.9,ss(.3,.8,u)),0);tapaO(1);C3([0,4.3,12.6+u*.6],[0,3.8,17],40)}],
[67.5,(t,u)=>{cam2({h:1.3});real.g.visible=false;ram.face(t<.45?'talk':'n',0,0);C3([-9,7.2,10.8],[-9,3.95,6.2],44)}],
[68.7,(t,u)=>{cam2({h:.9});real.g.visible=false;ram.face('shock',0,0);if(t<.25)shake=.08;C3([-9,7.0-u*.5,10.2-u*1.1],[-9,4,6.2],44)}],
[69.9,(t,u,d,g)=>{coc(1);espalda(t,g);ma.g.visible=false;on(real,2.1,0,-2.4,-.35,t);real.g.visible=true;real.face(t<1.2&&tk(t)?'talk':'tender',-.4,.3);on(ram,-1.25,0,-.6,.3,t);ram.face(t>1.2?'smile':'n',.4,-.4);ram.aL.rotation.x=-2.6*ss(.35,.6,u);C3([0,5.2,9.6-u*.8],[.2,3.5,-2],46)}],
[72.55,(t,u)=>{cam2({h:.9});real.g.visible=false;ram.face('fear',0,-.1);mano2.visible=true;mano2.position.set(-8.4,4.6,7.32);mano2.rotation.set(-.95,0,.1);mano2.scale.setScalar(.7*ss(-.2,.15,t));C3([-9,7.1,10.5],[-9,4,6.2],42)}],
[73.75,(t,u)=>{pta(1,{h:1,l:8});const k=ss(.45,.8,t);hoyo.visible=true;hoyo.position.set(-1,.14,11);hoyo.scale.set(k*.75,1,k*.75);on(ram,-1,0,11,.3,t);ram.g.rotation.y=.3+P;ram.g.position.y=.1;ram.g.rotation.y=0;ot(t,1.5,18);otro.face('grin');on(real,2.8,0,13.4,-1.9,t);real.g.visible=true;real.face('shock');PT(p2,'#ff6a2a',20*k,-1,2,11,16);shake=t>.45?.16*(1-u*.5):0;migas.forEach((m,i)=>{const a=rnd(i)*6.28,v=2+rnd(i+3)*3,q=Math.max(0,t-.45);m.visible=q>0;m.position.set(-1+Math.cos(a)*(1.6+q*v),Math.max(.1,q*(5+rnd(i)*4)-q*q*6),11+Math.sin(a)*(1.6+q*v));m.scale.setScalar(2.2)});C3([-5.4,8.2,3.4],[0,1.6,13.5],54)}],
[75.2,(t,u,d,g)=>{ptb({h:1.1});hoyo.visible=true;hoyo.position.set(0,.14,12);hoyo.scale.set(.75,1,.75);on(ram,0,-.35-u*.5,12,0,0);const k=ss(.1,.45,t/1.2);mF.forEach((m,i)=>{const s=i?-1:1;m.visible=true;m.position.set(s*lerp(1.8,.62,k),lerp(-1.4,.75,k)-u*.3,13);m.rotation.set(0,0,s*.75);m.scale.set(s*.72,.72,.72)});tierra(g,0,1.4,13.3,1.3);PT(p2,'#9fc0ff',12,0,3.5,16,12);if(t>.5&&t<.8)shake=.1;C3([-.6,2.7,17.2-u*.6],[0,.95,12],42)}],
[77.9,(t,u)=>{ptb({h:1.1});hoyo.visible=true;hoyo.position.set(0,.14,14);hoyo.scale.set(.8,1,.8);on(real,0,0,lerp(6,10.6,ss(0,1,u)),0,t);real.g.visible=true;real.walk(t,16,1);real.face('scream');real.b.rotation.x=.25;on(ram,0,-2.6-u*.6,14,P,t);ram.head.rotation.y=0;ram.aL.rotation.x=ram.aR.rotation.x=-2.7;shake=.05;C3([1.4,5.8,20.4],[0,2.6,11],48)}],
[79.25,(t,u,d,g)=>{for(const k in sets)sets[k].visible=false;fogc('#120805',10,40);HL('#ffe0bc','#6a4030',1.5);SU('#ffd8a4',1.3,[3,12,8],[0,0,0]);pozo.visible=true;pozo.position.y=10;const w=Math.sin(t*28)*.03;cal.visible=mano2.visible=true;cal.position.set(.35+w,.85,0);cal.rotation.set(0,.1,1.15);cal.scale.setScalar(.85);mano2.position.set(-.45+w,-.75,.25);mano2.rotation.set(0,.1,P+1.1);mano2.scale.setScalar(.8);PT(p2,'#ffc890',6,0,3,5,14);C3([0,.4,6.6-u*.8],[0,0,0],42)}],
[80.75,(t,u,d,g)=>{for(const k in sets)sets[k].visible=false;fogc('#120805',10,40);HL('#ffd8b0','#6a4030',1.4);SU('#ffd8a4',1.2,[3,12,8],[0,0,0]);pozo.visible=true;pozo.position.y=10;const k=Math.pow(u,1.5);cal.visible=mano2.visible=true;cal.position.set(.35,.85+k*.5,0);cal.rotation.set(0,.1,1.15);cal.scale.setScalar(.85);mano2.position.set(-.45-k*.4,-.75-k*2.2,.25);mano2.rotation.set(0,.1,P+1.1);mano2.scale.setScalar(.8);tierra(g,0,.6,.7,1.1);PT(p2,'#ffc890',6,0,3,5,14);shake=.05;C3([0,.3,6],[0,-.1,0],44)}],
[82.1,(t,u,d,g)=>{hond({c:'#c8a080',h:1.5,l:14});const y=-6-u*u*9;on(ram,0,y,0,0,t);ram.g.rotation.x=-.75;ram.aL.rotation.x=ram.aR.rotation.x=-2.7+Math.sin(t*14)*.2;ram.head.rotation.y=0;ram.face('scream',0,-.5);PT(p2,'#ffc890',12,0,y+8,4,20);tierra(g,0,y+7,3,2);C3([0,3,3.2],[0,-12,-.4],54,t*.12)}],
[83.7,(t,u)=>{hond({h:.25,l:0,f:0});abajo(t,'fear',Math.sin(t*4)*.7,0);PT(p2,'#6f90ff',2.2,1,-15,4,12);C3([0,-16.2,9.5-u],[0,-17.2,0],40)}],
[84.9,(t,u,d,g)=>{hond({h:.7});abajo(t,'worry',0,-.2);const w=Math.sin(t*40)*.03;ram.b.position.x=w;frio(g,0,-17.2,1.4,2.2,.7);C3([0,-16.3,5.6],[0,-16.5,0],40)}],
[85.7,(t,u)=>{hond({h:.6,l:0,f:0});luzP.visible=luzH.visible=true;luzP.position.set(0,-1,-.2);luzH.position.set(0,-1.1,-.2);PT(p1,'#ffcf90',26,0,-5,0,22);on(ram,0,-21.6,-1.6,P,t);ram.head.rotation.set(-.6,0,0);move([.4,-19.6,2.6],[.2,-19.2,1.8],[0,-9,-.6],[0,-6,-.6],ss(0,1,u),62)}],
[89.4,(t,u)=>{hond({h:1});abajo(t,t<1.2?'worry':'shock',0,-.8);ram.head.rotation.x=-.25;luzP.visible=false;PT(p1,'#ffd9a0',10,0,-13.4,2.4,14);move([-.4,-14.7,6],[-.2,-14.9,4.8],[0,-16.4,0],[0,-16.4,0],u,42)}],
[91.7,(t,u)=>{abr4(t);otro.face(t<.95&&tk(t)?'talk':'tender');move([-1.2,5.4,19],[-1.1,5.4,17.6],[0,4.2,11],[-.2,4.4,11],u,46)}],
[93.05,(t,u)=>{abr4(t);otro.head.rotation.z=.24;otro.face(t<.75?'talk':'grin',0,0);if(t>.75&&t<.95)shake=.05;PT(p2,'#ff5a3a',t>.75?5:0,-2,5,8,10);C3([-1.5,5.4,16.2-u*.6],[-.7,4.8,11],36)}],
[94.7,(t,u)=>{hond({h:1.05});abajo(t,'brave');ram.face(t>.7?'firm':'worry',0,-.6);ram.head.rotation.x=-.2;PT(p1,'#ffd9a0',10,0,-13.4,2.4,14);move([.5,-15,6.4],[.3,-15.1,5.6],[0,-16.7,0],[0,-16.6,0],u,42)}],
[96.85,(t,u)=>{hond({h:.95});abajo(t,t>.9&&t<1.5?'talk':'worry',0,-.4);dos.visible=false;ram.aL.rotation.x=ram.aR.rotation.x=0;C3([0,-16.4,5-u*.7],[0,-16.6,0],40)}],
[98.95,(t,u)=>{ptb({h:1});on(real,0,0,12,0,t);real.g.visible=true;real.head.rotation.set(.2,0,.1);real.face(t>.35?'talk':'worry',0,.7);C3([0,3.9,16.6],[0,4.5,12],40)}],
[100.1,(t,u)=>{hond({h:.75});abajo(t,'fear',Math.sin(t*4)*.6,0);[ma,mb].forEach((p,i)=>{const s=i?1:-1;p.reset();p.g.visible=true;p.at(s*2,-20.9,lerp(-4.6,-1.9,ss(0,.8,u)),-s*.15);p.head.rotation.z=-s*.2;p.face('grin',-s*.5,.2);p.aL.rotation.x=p.aR.rotation.x=-1.1});PT(p2,'#a8c0ff',9,0,-14.6,4.4,16);if(t<.2)shake=.05;C3([0,-15.6,7.4-u*.7],[0,-16.6,0],48)}],
[102.25,'final'],
[105.55,'mini'],
];
const acomoda=()=>[[-2.5,.4,1.05],[0,-.2,1.2],[2.5,.4,1.05]].forEach(([x,z,k],i)=>{montes[i].position.set(x,.1,z);montes[i].scale.setScalar(k)});
const boca=(k)=>{cal.visible=true;cal.position.set(lerp(-6.4,-8.4,k),lerp(3.6,4.6,k),lerp(8.6,7.32,k));cal.rotation.set(-.95,0,.1);cal.scale.setScalar(.8)};
const fondoT=new T.Mesh(new T.PlaneGeometry(26,26),new T.MeshBasicMaterial({fog:false,map:tex(1024,1024,(c)=>{const g=c.createLinearGradient(230,0,794,0);g.addColorStop(0,'#7a0f1c');g.addColorStop(.47,'#1a0818');g.addColorStop(.53,'#0a0c22');g.addColorStop(1,'#0f3f86');c.fillStyle=g;c.fillRect(0,0,1024,1024);const q=c.createRadialGradient(512,470,120,512,512,560);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(3,2,10,.95)');c.fillStyle=q;c.fillRect(0,0,1024,1024)})}));sc.add(fondoT);
function telefono(a,b,e,t){for(const k in sets)sets[k].visible=false;fogc('#070b18',30,90);HL('#8fb0ff','#33284a',1.6);PT(p1,'#a8dcff',6,0,2,5);cel.visible=true;cel.pinta(a,b,e);cel.position.set(Math.sin(t*1.3)*.03,0,0);cel.rotation.set(-.06,Math.sin(t*.9)*.05,.03);cel.scale.setScalar(2);
 mano2.visible=true;mano2.position.set(1.0,-1.3,-.36);mano2.rotation.set(0,0,-.5);mano2.scale.setScalar(1.35);ram.g.visible=false;const s=1+Math.exp(-t*4)*.05;C3([0,.35,7.2-Math.min(t,3)*.18],[0,.05,0],40)}
const SHn=(sx,p,x)=>{p.g.visible=true;p.at(x,0,0,sx)};
window.KEYS=SHOTS.map(s=>s[0]);
const VS=(y,h)=>{R.setScissorTest(true);R.setViewport(0,y,W,h);R.setScissor(0,y,W,h);cam.aspect=W/h};
const full=()=>{R.setScissorTest(false);R.setViewport(0,0,W,H);cam.aspect=9/16};
const reset=()=>{shake=0;all.forEach(p=>{p.reset();p.g.visible=false;p.aL.visible=p.aR.visible=true;p.head.rotation.set(0,0,0)});[cal,cB,mB,tie,...migas,...autos].forEach(o=>o.visible=false);ext.luna.visible=true;ext.car.rotation.y=0;sala.puerta.rotation.y=0;sala.puerta.position.z=-8.9;sala.rendija.visible=sala.pies[0].visible=sala.pies[1].visible=true;sala.back.visible=true;ma.b.position.x=mb.b.position.x=0;[mano,mano2,cel,cel2,fondoT,...nuevos].forEach(o=>o.visible=false);pozo.position.y=0;all.forEach(p=>{p.b.scale.set(1,1,1);p.b.position.set(0,0,0);p.lL.position.y=p.lR.position.y=2});mF.forEach(m=>m.scale.setScalar(1));montes.forEach(m=>m.position.y=.1);migas.forEach(m=>m.scale.setScalar(1));tie.scale.setScalar(1);dos.scale.setScalar(1);ext.car.position.set(-70,0,30);vaho.forEach(o=>o.visible=false);room.ghost(false);room.dL.rotation.y=room.dR.rotation.y=0;room.back.visible=true;hall.back.visible=hall.fondo.visible=hall.sombra.visible=true;hall.izq.forEach(o=>o.visible=true);hall.sombra.scale.setScalar(1);hall.sombra.position.set(0,hall.y0+4.6,-hall.D*hall.N-13.05);hall.st.forEach((s,i)=>s.position.y=-hall.A*(i+1));kitchen.bm.color.set('#ffe6a8');SP('#fff',0,[0,10,10],[0,0,0]);p1.intensity=p2.intensity=0;p1.distance=p2.distance=0;sun.intensity=0;ram.b.scale.x=1;mano.scale.setScalar(1)};
const fin=(t,g,mini)=>{for(const k in sets)sets[k].visible=false;fogc('#0a0614',18,60);fondoT.visible=true;fondoT.position.set(0,4.6,-8);HL('#c0b8dc','#5a3040',1.3);PT(p1,'#ff4028',12,-5.5,6,4);PT(p2,'#ffb868',10,5.5,6,4);SP('#fff0dc',2,[0,10,16],[0,3.5,0],.4,.8);
 const k=mini?1:ss(0,.5,t);
 if(mini){on(otro,-1.32,.15,0,.16,0);on(ram,1.32,.15,0,-.16,0);[otro,ram].forEach(p=>{p.head.rotation.set(0,0,0);p.b.scale.y=1});otro.face('grin',.3,0);otro.head.rotation.z=-.12;ram.face('shock',-.3,0);on(real,0,1.5,-2.8,0,0);real.face('fear',0,.5);real.head.rotation.set(.05,0,0);C3([0,4.6,10.6],[0,2.7,0],50);return}
 on(ram,0,lerp(-4,-.9,k),1.2,0,t);ram.head.rotation.y=0;ram.face(t>1.6?'worry':'fear',0,-.5);ram.head.rotation.x=-.1;
 on(real,1.0,2.5,-3.4,-.2,t);real.face('sad',-.3,.4);real.head.rotation.set(.08,0,.12);on(otro,-1.05,2.75,-3.2,.2,t);otro.face('grin',0,.2);otro.head.rotation.set(0,0,-.16+Math.sin(t*2)*.04);
 C3([0,5.9,11.4-t*.12],[0,4.95,0],50)};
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
