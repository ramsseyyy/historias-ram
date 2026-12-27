import {T,mat,box,rbox,cyl,sph,tex,group,rnd,cl,ss,lerp,L3,person} from './libh.js';
import {mkRam,mkMama,mkMano,mkCel,face} from './ram.js';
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
const mF=[mkMano(),mkMano()],mO=mkMano('#b97a4c','#ffbe1a');sc.add(...mF,mO);const dosV=dos.clone();dosV.traverse(o=>{if(o.isMesh){const c='#'+o.material.color.getHexString();if(c=='#a9b9c6'||c=='#8597a6')o.material=mat('#c98a58');if(c=='#5a4334')o.material=mat('#f0dcc8')}});sc.add(dosV);dosV.traverse(o=>{if(o.isMesh&&o.material.color.getHexString()=='b8344f')o.material=mat('#ffbe1a')});nuevos.push(...mF,mO,marco,hoja,dosV);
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
// ---- Parte 5 ----
const mkNina=(s=.72)=>{const sk='#a9714a',hr='#1c100c',ve='#dcc9a0';
 const p=person({s,skin:sk,shirt:ve,pants:'#8d7a5c',shoes:'#4a3222',skirt:ve,style:'long',hair:hr});const h=p.head;
 rbox(1.66,2.5,.5,hr,0,.2,-.62,h,.16);[-1,1].forEach(d=>rbox(.26,2.1,.62,hr,d*.76,.4,-.02,h,.1));rbox(1.3,.36,.26,hr,0,1.22,.6,h,.1);
 [-1,1].forEach(d=>{const b=rbox(.62,.42,.2,'#b8344f',d*.36,1.72,.42,h,.1);b.rotation.z=d*.35});sph(.14,'#8e2436',0,1.7,.5,h);
 [-1,1].forEach(d=>sph(.15,'#ffd34d',d*.76,.26,.42,h));
 const tm=mat('#5d3e29');[[-.5,3.4,.52,.5,.3],[.45,2.7,.52,.4,.5],[.1,1.5,.62,.7,.35],[-.6,1.2,.62,.35,.4]].forEach(([x,y,z,w,q])=>box(w,q,.04,tm,x,y,z,p.b));
 p.f.visible=false;const f=p.f=new T.Mesh(new T.PlaneGeometry(1.24,1.24),face('n',1));f.position.set(0,.6,.665);h.add(f);
 [[-.42,.3,.24,.16],[.36,.98,.2,.12],[.44,.24,.14,.1]].forEach(([x,y,w,q])=>box(w,q,.02,tm,x,y,.655,h));
 p.face=(k,x=0,y=0)=>{p.f.material=face(k,1,x,y)};return p};
const nina=mkNina(),nin2=mkNina(),abu=mkMama(1);all.push(nina,nin2,abu);sc.add(nina.g,nin2.g,abu.g);
abu.head.traverse(o=>{if(o.isMesh&&o.material.color&&o.material.color.getHexString()=='1c100c')o.material=mat('#a9a4ac')});
const mN=mkMano('#a9714a','#dcc9a0'),mN2=mkMano('#a9714a','#dcc9a0');sc.add(mN,mN2);nuevos.push(mN,mN2);
// tablas vistas desde abajo
const TY=-7,tabs=group(sc),tl=bs({color:'#ffcf8a',fog:false,side:T.DoubleSide});nuevos.push(tabs);tabs.position.y=TY;tabs.t=[];
const wd=new T.MeshLambertMaterial({map:tex(256,1024,(c)=>{c.fillStyle='#6b4a30';c.fillRect(0,0,256,1024);for(let i=0;i<60;i++){c.strokeStyle=['#4d3320','#7d5a3c','#5a3c26'][i%3];c.lineWidth=2+rnd(i)*5;c.beginPath();const x=rnd(i+3)*256;c.moveTo(x,0);c.bezierCurveTo(x+rnd(i)*30,300,x-rnd(i+1)*30,700,x,1024);c.stroke()}})});
for(let i=0;i<7;i++){const t=box(1.5,.35,12,wd,(i-3)*1.64,0,0,tabs);tabs.t.push(t)}{const l=new T.Mesh(new T.PlaneGeometry(13,12),tl);l.rotation.x=P/2;l.position.y=.5;tabs.add(l);tabs.l=l}
const rayo=new T.Mesh(new T.CylinderGeometry(.8,2.6,13,28,1,true),bs({transparent:true,depthWrite:false,fog:false,side:T.DoubleSide,opacity:.3,blending:T.AdditiveBlending,map:tex(64,256,(c)=>{const g=c.createLinearGradient(0,0,0,256);g.addColorStop(0,'rgba(255,205,130,0)');g.addColorStop(.25,'rgba(255,205,130,.8)');g.addColorStop(1,'rgba(255,190,110,0)');c.fillStyle=g;c.fillRect(0,0,64,256)})}));sc.add(rayo);nuevos.push(rayo);
const techo=(luz=1,open=0)=>{tabs.visible=true;tl.color.set('#ffcf8a').multiplyScalar(Math.max(.05,luz));tabs.t.forEach((t,i)=>{t.position.set((i-3)*1.64,0,0);t.rotation.set(0,0,0);t.visible=!(open&&i==3);if(open)t.position.x+=Math.sign(i-3)*.55});tabs.l.position.y=open?6:.5};
// hueco en el piso del cuarto
const hue=group(sc);nuevos.push(hue);{box(2.1,.06,4.6,bs({color:'#050203'}),0,.03,0,hue,false);[-1,1].forEach(s=>box(.12,.1,4.6,'#c98a50',s*1.08,.05,0,hue));[-1,1].forEach(s=>box(2.2,.1,.12,'#c98a50',0,.05,s*2.3,hue))}
const lisa=box(1.7,.2,4.4,'#8a5a38',0,0,0,sc);nuevos.push(lisa);
const lin=(p,x,y,z,r,t)=>{on(p,x,y,z,r,t);p.g.visible=true;p.head.rotation.y=0;return p};
const hinca=(p,x,z,r,t)=>{lin(p,x,-1.55,z,r,t);p.lL.rotation.x=p.lR.rotation.x=1.35;return p};
const bajo=(o={})=>{hond({c:'#9db0ff',h:o.h??1.1,l:o.l??8,f:o.f??7});PT(p1,'#ffcf90',o.l??8,-1,-13,3,24)};
const beso=(t,f='tender')=>{noche({h:1.25,s:1.1});acostar(otro,-9);otro.face(f,.4,0);lin(real,-6.15,.55,4.75,-.62,0);real.b.rotation.x=.42;real.aL.rotation.x=real.aR.rotation.x=-.5;real.head.rotation.x=.25;PT(p2,'#ffe0b0',7,-7.4,6.4,10,12)};
const cuna=(o={})=>{noche({h:1.1,s:.9,...o});acostar(otro,-9)};
const polvo=(t,ks,x=0,y=TY,z=0)=>{migas.forEach((m,i)=>{const k=ks[i%ks.length],q=t-k;m.visible=q>0&&q<1.3;m.position.set(x+(rnd(i+7)-.5)*5,y-.3-q*q*5,z+(rnd(i+3)-.5)*4);m.rotation.set(t*3+i,t*2,i);m.scale.setScalar(1.5)})};
const hit=(t,ks)=>ks.reduce((a,k)=>a+(t>=k-.12&&t<k+.12?1-Math.abs(t-k)/.12:0),0);
const puno=(m,x,y,z,k,s=.95)=>{m.visible=true;m.position.set(x,y+k*.55,z);m.rotation.set(0,.1,-P/2+.12);m.scale.setScalar(s)};
const sube5=(t,y,z=0)=>{lin(ram,0,y,z,P,t);const w=Math.sin(t*7);ram.aL.rotation.x=-2.5-w*.45;ram.aR.rotation.x=-2.5+w*.45;ram.lL.rotation.x=-.5+w*.5;ram.lR.rotation.x=-.5-w*.5;ram.head.rotation.x=-.35};
const cuelga=(t,y=-15.2)=>{lin(ram,0,y,0,0,t);const w=Math.sin(t*2.4)*.05;ram.g.rotation.z=w;ram.aR.rotation.x=0;ram.aL.rotation.z=.0;ram.aR.rotation.z=2.95;ram.aL.rotation.z=-.5;ram.lL.rotation.x=Math.sin(t*5)*.25;ram.lR.rotation.x=-Math.sin(t*5)*.25;cal.visible=true;cal.position.set(1.3,y+5.05,.1);cal.rotation.set(0,.1,P/2-.12);cal.scale.setScalar(.85)};
const asoma=(t,f,lx=0,ly=.2,z=1.6)=>{// mamá asomada por el hueco, vista desde abajo
 techo(1,1);tl.color.set('#d9a45e');lin(real,0,TY+1.15,-4.4,0,t);real.g.rotation.x=P/2-.08;real.aL.rotation.x=real.aR.rotation.x=0;real.head.rotation.x=.0;real.face(f,lx,ly);PT(p1,'#ffd9a0',14,0,TY-3,2,14);real.lL.visible=real.lR.visible=true};
const agarre=(t,s=1)=>{const w=Math.sin(t*26)*.02;cal.visible=mano2.visible=true;cal.position.set(.2+w,.5,0);cal.rotation.set(0,.1,1.15);cal.scale.setScalar(.85);mano2.position.set(-.26+w,-.36,.34);mano2.rotation.set(0,.1,P+1.1);mano2.scale.setScalar(.8)};
const nada=()=>{for(const k in sets)sets[k].visible=false;fogc('#120805',10,40);HL('#ffe0bc','#6a4030',1.5);SU('#ffd8a4',1.3,[3,12,8],[0,0,0]);pozo.visible=true;pozo.position.y=10;PT(p2,'#ffc890',6,0,3,5,14)};
const SHOTS=[
[0,(t,u)=>{beso(t);real.face('tender');move([-7.0,6.6,14.6],[-7.5,6.2,12.8],[-8.0,4.3,6.2],[-8.3,4.4,6.2],u,43)}],
[1.65,(t,u)=>{beso(t);real.face('tender');C3([-8.8,5.5,12.3-u*.6],[-8.35,4.45,6.3],38)}],
[2.75,(t,u)=>{beso(t);real.b.rotation.x=.24;real.face(tk(t)&&t<1.5?'talk':'tender',0,.3);move([-8.6,5.4,10.8],[-8.4,5.3,10.2],[-7.0,5.0,5.6],[-7.0,5.0,5.6],u,38)}],
[4.6,(t,u)=>{cuna({h:.95});otro.face(t<.55?'tender':'blank',0,-.1);PT(p2,'#ff5a3a',t>.55?5:0,-10,6,9,9);if(t>.55&&t<.75)shake=.05;C3([-9,7.1,10.6-u*.8],[-9,4,6.2],38)}],
[5.8,(t,u)=>{bajo();lin(ram,0,-20,0,0,t);ram.face('worry',0,-.6);C3([0,-16.2,4.6-u*.3],[0,-16.6,0],40)}],
[6.7,(t,u)=>{bajo({h:.75,l:0,f:3});tabs.scale.set(.6,1,.6);techo(1);lin(ram,0,-21.6,-1.4,P,t);ram.head.rotation.x=-.55;rayo.visible=true;rayo.position.set(0,-14,-1.4);PT(p1,'#ffcf90',30,0,-10,1,22);move([.6,-19.4,4.4],[.2,-20.0,2.6],[0,-17,-1],[0,-9,-1],ss(0,1,u),60)}],
[8.9,(t,u)=>{bajo();lin(ram,0,-20,0,0,t);ram.face(t<.5?'talk':'worry',0,-.5);dosV.visible=t>.7;dosV.position.set(1.35,lerp(-19.6,-17.0,ss(.7,1,t)),1.4);dosV.rotation.set(0,0,-.08);dosV.scale.setScalar(.55);C3([.45,-15.9,6.6-u*.4],[.45,-16.7,0],44)}],
[10.7,(t,u,d,g)=>{ptb({h:1.05});hoyo.visible=true;hoyo.position.set(0,.14,12);hoyo.scale.set(.8,1,.8);lin(real,0,-.4-u*1.3,12,0,t);real.face('scream',0,-.2);real.aL.rotation.x=real.aR.rotation.x=-2.5;const k=ss(0,.35,t);mF.forEach((m,i)=>{const s=i?-1:1;m.visible=true;m.position.set(s*lerp(2,.75,k),lerp(-1.4,1.1,k)-u*.5,13);m.rotation.set(0,0,s*.75);m.scale.set(s*.8,.8,.8)});PT(p2,'#9fc0ff',12,0,3.5,16,12);shake=t<.4?.08:.03;C3([-.6,4.2,18.8-u*.8],[0,2.5,12],46)}],
[13.3,(t,u)=>{bajo({h:.95});lin(ram,0,-20,0,0,t);ram.face(t<.75?'worry':'shock',t<.75?0:.6,t<.75?-.5:0);const k=ss(.75,.95,t);mN.visible=k>0;mN.position.set(lerp(2.2,.3,k),-16.62,.98);mN.rotation.set(0,-.1,.08);mN.scale.setScalar(.58);if(t>.75&&t<1)shake=.07;C3([0,-16.0,4.9-u*.5],[0,-16.6,0],42)}],
[15.6,(t,u)=>{bajo({h:1.15});lin(ram,-.95,-20,0,.35,t);ram.face('fear',.6,0);lin(nina,1.25,-19.7,.5,-.55,t);nina.face(tk(t)?'talk':'worry',-.4,0);nina.head.rotation.z=.08;C3([.3,-15.8,8.2-u*.5],[.15,-16.8,0],46)}],
[17.9,(t,u)=>{cuna({h:.7,s:.4,l:9});otro.face(t<.7?'n':'tender',0,.2);PT(p2,'#ff5a3a',3,-11,6,10,10);C3([-8.4,8.4,11.6-u*.8],[-8.9,3.8,6.4],42)}],
[19.9,(t,u)=>{bajo({h:1.2});lin(nina,0,-20,0,0,t);nina.face('n',0,0);PT(p2,'#bcd0ff',9,1.6,-15,5,16);move([1.2,-18.6,6.4],[.3,-16.4,6.2],[0,-19,0],[0,-17.5,0],ss(0,1,u),46)}],
[22.2,(t,u)=>{bajo({h:1.2});lin(nina,0,-20,0,.55-u*.3,t);nina.face('sad',.2,.1);nina.head.rotation.y=0;PT(p2,'#ffe2a0',9,2.4,-15.8,3.6,9);C3([1.5,-16.5,3.4-u*.3],[.3,-16.8,.1],34)}],
[23.9,(t,u)=>{bajo();lin(ram,0,-20,0,.3,t);ram.face(tk(t)?'talk':'worry',.5,0);C3([.6,-16.1,4.9],[0,-16.6,0],40)}],
[25.2,(t,u)=>{bajo({h:1});lin(nina,0,-20,0,-.15,t);nina.head.rotation.x=t<1.5?.18:-.1;nina.face(t<.95&&tk(t)||t>1.6&&t<2.6&&tk(t)?'talk':'sad',t<1.5?-.4:0,t<1.5?.6:-.4);C3([-.4,-16.4,5.4-u*.9],[0,-16.95,0],38)}],
[28.7,(t,u)=>{bajo({h:.5,l:0,f:0});techo(1);PT(p1,'#ffcf90',18,0,TY-3,1,18);PT(p2,'#9fb4ff',9,0,-14,7,14);lin(ram,-1.15,-16.6,.2,P,t);ram.head.rotation.x=-.6;lin(nina,1.35,-16.3,.2,P,t);nina.head.rotation.x=-.6;C3([0,-15.2+u*.5,9],[0,-11.2,0],56)}],
[30.6,(t,u)=>{cuna();lin(real,-5.9,.5,5.2,-.5,t);real.b.rotation.x=.1;real.face('tender',-.4,.2);PT(p2,'#ffe0b0',6,-7,6.6,11,13);otro.face(tk(t)&&t<2?'talk':'tender',.5,0);otro.g.rotation.z=.06;move([-7.4,7.4,15],[-7.4,7,14],[-7.5,4.4,6.4],[-7.5,4.4,6.4],u,42)}],
[32.95,(t,u)=>{bajo();lin(ram,0,-20,0,0,t);ram.face('shock',0,-.5);if(t<.25)shake=.07;C3([0,-15.9,5.6-u*.8],[0,-16.6,0],42)}],
[34.7,(t,u)=>{cuna({h:1});otro.face(tk(t)?'talk':'smile',0,0);C3([-9.4+u*.5,7.0,10.6],[-9,4,6.2],40)}],
[36.1,(t,u)=>{abr4(t);otro.face('tender');real.face('closed');C3([-1.2,5.2,17.6-u*.4],[-.1,4.2,11],44)}],
[37.05,(t,u)=>{abr4(t);otro.face('grin',0,0);PT(p2,'#ff5a3a',5,-2,5,8,10);if(t<.2)shake=.06;C3([-1.4,5.3,15.6],[-.8,4.7,11],34)}],
[37.75,(t,u)=>{bajo({h:1});lin(ram,-.6,-20,0,.15,t);ram.face('worry',Math.sin(t*3)*.6,-.4);move([-2.6,-16.9,5.6],[-1.6,-16.2,5.4],[-.4,-16.6,0],[-.4,-16.6,0],u,42)}],
[39.4,(t,u)=>{bajo({h:.9});lin(ram,0,-20,0,0,t);ram.face('firm',0,0);mano2.visible=true;mano2.position.set(.3,-16.62,.98);mano2.rotation.set(0,-.1,.08);mano2.scale.setScalar(.6*ss(0,.25,t));C3([0,-16.3,3.9-u*.4],[0,-16.85,0],40)}],
[41.6,(t,u)=>{bajo({h:1.05});lin(nina,.15,-20,0,-.2,t);nina.head.rotation.z=-.14;nina.face(tk(t)&&t>.15&&t<2.1?'talk':'firm',0,0);PT(p2,'#9fc0ff',8,-2.4,-16,4,12);C3([-.5,-16.6,4.6-u*.5],[.05,-16.95,0],38)}],
[44.2,(t,u)=>{bajo({h:1.1});lin(ram,0,-20,0,0,t);ram.face(t<.9?'n':'smile',0,-.2);if(t<.2)shake=.05;C3([.2,-15.9,6-u*.9],[.15,-16.8,0],42)}],
[46.7,(t,u)=>{noche({h:.75,s:.4,l:10});acostar(chico,-9);chico.g.position.set(-9,2.9,8);chico.face('fear',Math.sin(t*4)*.7,0);PT(p2,'#7f9fff',6,-7,6,11,12);C3([-8.6,7.0,10.8-u*.6],[-8.9,3.9,6.4],40)}],
[48.75,(t,u)=>{noche({h:1.45,s:1.4});const ks=[1.05,1.4,2.0],k=hit(t,ks);lin(real,8.35,0,4.2,-.25,t);real.aR.rotation.z=1.35+k*.22;real.head.rotation.y=-.1;real.face(t<1?'tender':'smile',.2,0);PT(p2,'#ffe0b0',7,7,7,9,14);if(k>.6)shake=.05;move([5.6,5.4,12.6],[6.2,5.2,11.6],[8.8,4.3,4.2],[8.9,4.3,4.2],u,46)}],
[51.0,(t,u)=>{noche({h:1.4,s:1.2});acostar(chico,-9);chico.g.position.set(-9,2.9,8);chico.face(t<1.1?'smile':'tender',.3,0);C3([-8.4,6.6,10-u*.5],[-8.9,3.9,6.4],38)}],
[53.1,(t,u)=>{bajo({h:1.1});lin(ram,-.8,-20,0,.3,t);ram.face('firm',0,-.5);lin(nina,1.3,-20,-.3,-.5,t);nina.face('worry',-.6,0);C3([.2,-16,8-u*.8],[.2,-17,0],46)}],
[55.1,(t,u,d,g)=>{bajo({h:1,l:0});sube5(g,lerp(-19,-15,u),-1.6);tierra(g,0,-13,-.4,1.6);PT(p1,'#ffcf90',14,0,-9,2,18);techo(1);C3([1.6,-18.5+u*1.5,6],[0,-14.6+u*1.6,-1.6],52)}],
[57.05,(t,u,d,g)=>{bajo({h:.95,l:0});techo(1);PT(p1,'#ffcf90',16,0,TY-3.4,3,16);lin(ram,-.3,-12.6,0,0,t);ram.face('firm',0,-.7);ram.head.rotation.x=-.3;ram.aR.visible=false;const ks=[2.3,2.65,3.3];puno(mano2,1.45,-8.95,1.0,hit(t,ks),.72);polvo(t,ks,1,TY,1);if(hit(t,ks)>.5)shake=.07;C3([.5,-10.9,7.2-u*.8],[.3,-9.2,0],48)}],
[60.95,(t,u)=>{noche({h:1.05,s:.8});acostar(otro,-9);otro.face('blank',.5,.3);lin(real,-3.6,0,11.2,.5,0);real.face('worry',0,.7);real.head.rotation.x=.1;PT(p2,'#ffd9a8',10,-1,6,15,14);move([1.8,8.6,18.4],[1,8,17.2],[-5,2.8,9],[-5,3,9],u,50)}],
[63.2,(t,u)=>{ptb({h:1.1});lin(real,0,0,12,0,t);real.head.rotation.set(.1,-.12,.14);real.face(t<.5||t>.95&&t<1.9&&tk(t)?'talk':'worry',-.3,.5);C3([-.3,4.8,16.8-u*.5],[0,4.6,12],38)}],
[65.6,(t,u)=>{cuna({h:.95});otro.face(tk(t)&&t<2.3?'talk':'smile',t<1.5?.5:0,0);PT(p2,'#ff5a3a',4*u,-11,6,10,10);C3([-8.6,7.3,11-u*1],[-9,4,6.2],40)}],
[68.35,(t,u)=>{const L=t<1.5;noche({h:L?1.1:.5,s:L?.9:.25,l:L?16:0});if(!L){HL('#6f86d8','#20162e',.75);PT(p1,'#5a7cff',4,-7,8,12);room.lamp.visible=false}acostar(otro,-9);otro.face(L?'tender':'blank',0,-.2);lin(real,-5.0,.2,4.8,-.7,t);real.aR.rotation.x=-1.3*ss(.4,1.3,t);real.face('worry',0,.4);move([-4.6,7.8,14.6],[-4.9,7.4,14],[-7.0,4,5],[-7.0,4,5],u,48)}],
[70.4,(t,u)=>{bajo({h:.75,l:0,f:5});techo(.12);lin(ram,-.2,-12.6,0,0,t);ram.face('sad',0,-.5);ram.head.rotation.x=-.2;ram.aL.rotation.x=ram.aR.rotation.x=-2.7;PT(p1,'#7f9fff',9,.5,-10,5,12);C3([.2,-9.6,6],[-.1,-9.6,0],44)}],
[71.75,(t,u,d,g)=>{bajo({h:1.1,l:0});techo(.12);const y=-12.5-u*u*7;lin(ram,0,y,0,0,t);ram.g.rotation.x=-.6;ram.aL.rotation.x=ram.aR.rotation.x=-2.6;ram.face('sad',0,-.6);PT(p2,'#9fb8ff',10,0,y+7,4,18);C3([0,-7.4,4.2],[0,y+2.6,0],54,t*.1)}],
[72.7,(t,u)=>{bajo({h:.85,l:0,f:4});lin(ram,0,-21.3,0,0,0);ram.sit();ram.head.rotation.x=.3;ram.face('sad',0,.5);rayo.visible=true;rayo.material.opacity=.12;rayo.position.set(0,-14.5,-.5);C3([0,-13+u*.8,10.5],[0,-18.2,0],46)}],
[74.9,(t,u)=>{bajo({h:.75,l:0,f:4});techo(.35+.5*hit(t,[.6,.98,1.65]));const ks=[.6,.98,1.65];polvo(t,ks,0,TY,0);tabs.position.y=TY+hit(t,ks)*.12;if(hit(t,ks)>.4)shake=.08;PT(p1,'#ffcf90',10,0,TY-4,2,16);C3([0,-14.4,4.4-u*.5],[0,-7,-.6],50)}],
[77.3,(t,u)=>{bajo({h:1.15});lin(ram,0,-20,0,0,t);ram.face(t<1?'shock':'smile',0,-.6);ram.head.rotation.x=-.12;PT(p1,'#ffcf90',12,0,-13,3,18);C3([0,-15.6,5.8-u*1],[0,-16.6,0],42)}],
[79.5,(t,u)=>{ptb({h:1.1});HL('#c0b8e0','#6a5058',1.15);hinca(real,.4,12.4,-.35,t);real.aR.rotation.x=-.75;real.aL.rotation.x=-.3;real.head.rotation.set(-.05,-.35,0);real.face(tk(t)&&(t<.75||t>1.2&&t<2.5)?'talk':'firm',-.6,-.2);C3([-1.2,3.6,17.6-u*.7],[.3,2.8,12.4],42)}],
[82.5,(t,u)=>{cuna({h:.85});otro.face(t<1.3?'blank':'grin',t<1.3?Math.sin(t*9)*.5:0,0);otro.g.rotation.z=ss(1.3,2,t)*.12;PT(p2,'#ff5a3a',t>1.3?6:0,-10.6,6,9.4,10);if(t>1.3&&t<1.5)shake=.05;C3([-9,7.1-u*.3,10.8-u*1.1],[-9,4,6.2],40)}],
[84.95,(t,u,d,g)=>{bajo({h:.9,l:0,f:3});const k=ss(.35,.9,t);if(k>.05){asoma(t,'firm',0,0);tabs.t[3].visible=k<.98;tabs.t[3].position.y=k*2.6;tabs.t[3].rotation.z=k*1.1;tabs.t[3].position.x=k*2.4;polvo(t,[.35,.45],0,TY,0)}else techo(.5);rayo.visible=k>.3;rayo.material.opacity=.3*k;rayo.position.set(0,TY-6.8,0);shake=t>.3&&t<1?.1:.02;C3([0,-15.4,3.6-u*.3],[0,-7,.1],50)}],
[86.55,(t,u,d,g)=>{bajo({h:1.1,l:0});asoma(t,'scream',0,0);cal.visible=true;cal.position.set(1.15,lerp(-6.4,-10.2,ss(0,.7,t)),.9);cal.rotation.set(0,.1,P/2);cal.scale.setScalar(.75);C3([0,-15.6,4.2],[0,-7.4,.4],50)}],
[87.45,(t,u,d,g)=>{nada();agarre(g);if(t<.25)shake=.09;tierra(g,0,-.4,.5,.8);C3([0,.4,6.8-u*.8],[0,0,0],42)}],
[88.4,(t,u)=>{bajo({h:1.2});cuelga(t);ram.head.rotation.x=.25;ram.face(tk(t)&&t<1.5?'scream':'worry',0,.7);PT(p1,'#ffcf90',14,.5,-9,4,16);C3([-.9,-12.6,7.4-u*.4],[.1,-11.6,0],48)}],
[91.0,(t,u)=>{bajo({h:1});lin(nina,0,-21,0,0,t);nina.head.rotation.x=-.25;nina.face('worry',0,-.7);rayo.visible=true;rayo.material.opacity=.18;rayo.position.set(0,-15,-1);PT(p1,'#ffcf90',12,0,-13,3,18);C3([.3,-14.4,8.4-u*1.2],[0,-18.4,0],44)}],
[92.75,(t,u,d,g)=>{nada();agarre(g);tierra(g,.4,1.5,.6,.5);C3([-.5+u*.4,-.6,5.8-u*.9],[.15,.4,0],42)}],
[95.1,(t,u)=>{bajo({h:.95});lin(nina,0,-20,0,0,0);nina.head.rotation.x=-.05;nina.face(t>.1&&t<2.3&&tk(t)&&!(t>1&&t<1.4)?'talk':'sad',0,-.2);PT(p2,'#9fc0ff',8,-2,-15.6,4,12);C3([0,-16.6,5-u*1.2],[0,-16.95,0],38)}],
[97.75,(t,u)=>{bajo({h:1.1});cuelga(t);ram.face('shock',0,.6);cal.visible=false;C3([.1,-10.9,4.6],[0,-11.5,0],42)}],
[98.5,(t,u,d,g)=>{bajo({h:.8,l:0,f:2});HL('#7f98ff','#1a1830',.95);techo(.8);lin(nin2,-.3,-11.4,0,0,t);nin2.face('sad',0,-.7);nin2.head.rotation.x=-.25;nin2.aR.visible=false;const ks=[.3,.65,1.3];puno(mN,1.2,-8.8,.8,hit(t,ks),.6);polvo(t,ks,.6,TY,.6);PT(p1,'#9fb8ff',12,0,-9.6,4,14);C3([.4,-9.9,6.6-u*.5],[.2,-8.8,0],46)}],
[100.5,(t,u)=>{bajo({h:.7,l:0,f:2});HL('#7f98ff','#1a1830',.85);techo(lerp(.8,.08,ss(.3,.8,u)));lin(nin2,0,-16,1.4,P,0);nin2.head.rotation.x=-.65;nin2.aL.rotation.x=nin2.aR.rotation.x=-2.4;PT(p1,'#9fb8ff',10,0,-11,5,14);C3([.4,-15.8,7.4],[0,-11.6-u*.4,0],50)}],
[102.2,(t,u)=>{ptb({h:1});HL('#e8c890','#5a4030',1.2);cama.visible=true;lin(nin2,-.55,.9,10.9,.1,t);nin2.face('smile');nin2.head.rotation.z=.1;nin2.aL.visible=nin2.aR.visible=false;lin(abu,.95,0,12.3,P-.1,t);abu.head.rotation.set(.18,0,-.2);abu.aR.visible=abu.aL.visible=false;move([-1.3,5.4,18.4],[-1.1,5.2,17.2],[0,4,11],[-.2,4,11],u,44)}],
[104.35,(t,u)=>{ptb({h:.85});lin(nin2,-.55,.9,10.9,.0,0);nin2.head.rotation.z=.2;nin2.face('grin');nin2.aL.visible=nin2.aR.visible=false;lin(abu,1.7,0,12.0,P-.1,t);abu.head.rotation.set(.18,0,-.2);PT(p2,'#ff4a2a',7,-2.4,5,8.6+4,10);if(t<.3)shake=.1;C3([-1.1,5.0,15-u*.6],[-.6,4.15,11],34)}],
[105.65,'par1'],
[107.3,'par2'],
[108.85,(t,u)=>{pasillo();move([-2.2,5.8,8],[-.6,5.7,8],[3.96,5.8,8],[3.96,5.6,8],u,72);PT(p2,'#ffd9a0',12,1,8,8)}],
[111.6,(t,u)=>{bajo({h:1.15});cuelga(t);ram.face('fear',0,-.8);ram.head.rotation.x=lerp(.2,-.3,ss(0,.5,u));C3([-.3,-10.2,5.6],[0,-11.3,0],44)}],
[112.85,(t,u)=>{bajo({h:1,l:0});asoma(t,'sad',0,.1);const w=Math.sin(t*5)*.12;real.g.position.y+=w;cal.visible=true;cal.position.set(1.0,-9.4+w,.9);cal.rotation.set(0,.1,P/2);cal.scale.setScalar(.7);C3([0,-14.4,3.4-u*.2],[0,-7.2,.6],46)}],
[114.85,(t,u,d,g)=>{nada();cal.visible=mano2.visible=true;agarre(g);montes.forEach(m=>m.visible=false);tierra(g,.95,1.9,.75,.7);C3([lerp(0,1.0,ss(0,.5,u)),lerp(.4,1.6,ss(0,.5,u)),lerp(6.4,4.6,u)],[lerp(0,.9,ss(0,.5,u)),lerp(0,1.35,ss(0,.5,u)),0],42)}],
[117.2,(t,u)=>{bajo({h:1,l:0});asoma(t,tk(t)&&t<1.7?'scream':'sad',0,0);C3([0,-13.2,3.0],[0,-7.2,.7],42)}],
[119.0,(t,u)=>{bajo({h:.95,l:0});asoma(t,tk(t*1.2)&&t<1.3?'scream':'fear',0,0);PT(p2,'#ff5a3a',6,2,TY-2,3,12);shake=.05;C3([.2,-12.4+u*.8,2.6],[0,-7.2,.75],42,.08)}],
[120.55,(t,u,d,g)=>{bajo({h:1.15});cuelga(t,-14.4);cal.visible=false;ram.face('shock',0,.7);const k=ss(0,.45,t);mN.visible=true;mN.position.set(lerp(2,.12,k),-13.75,.55);mN.rotation.set(0,-.1,.3);mN.scale.setScalar(.62);lin(nina,.9,-18.6,.4,-.2,t);nina.head.rotation.x=-.3;nina.face('firm',-.2,-.7);nina.aL.rotation.z=-2.7;if(t>.35&&t<.6)shake=.07;C3([.5,-12.6,8.6],[.2,-13.7,0],56)}],
[122.25,(t,u,d,g)=>{nada();agarre(g);shake=.03;tierra(g,.2,.8,.6,1);C3([0,.3,6-u*.5],[0,.1,0],40)}],
[123.65,(t,u,d,g)=>{bajo({h:1.25,l:0});asoma(t,'sad',0,.2);PT(p1,'#ffcf90',18,1,-9,5,20);cuelga(t,-15.6);real.g.position.set(.9,TY+.6,-3.6);ram.face(t<1.6?'fear':'worry',t<1.6?Math.sin(t*5)*.5:0,t<1.6?-.5:.1);lin(nina,-.25,-20.6,.3,0,t);nina.head.rotation.x=-.35;nina.face('sad',0,-.7);nina.aR.rotation.z=2.85;rayo.visible=true;rayo.material.opacity=.16;rayo.position.set(.4,TY-6.8,-1);tierra(g,1.2,-8.6,.8,.7);C3([.2,-14.2,13-u*1.2],[.2,-13.5,0],56)}],
[126.4,'final'],
[129.7,'mini'],
];
const par=(t,q)=>{const h=Math.round(H/2);
 VS(h,H-h);bajo({h:1.25});lin(nina,0,-20,0,q?0:.5,0);nina.face('sad',0,q?0:.1);PT(p2,'#ffe2a0',8,2.2,-15.6,3.8,10);q?C3([0,-16.55,2.9-t*.15],[0,-16.75,0],26):C3([1.35,-16.75,2.5-t*.12],[.42,-16.86,.2],30);sc.updateMatrixWorld();R.render(sc,cam);
 reset();VS(0,h);ptb({h:1.25});lin(real,0,0,12,q?0:.5,0);real.face('sad',0,q?0:.1);PT(p2,'#ffe2a0',8,2.4,5,16,10);q?C3([0,4.98,16-t*.2],[0,4.72,12],26):C3([1.9,4.7,15.5-t*.15],[.6,4.52,12.3],30);R.render(sc,cam);full();cam.updateProjectionMatrix()};
const acomoda=()=>[[-2.5,.4,1.05],[0,-.2,1.2],[2.5,.4,1.05]].forEach(([x,z,k],i)=>{montes[i].position.set(x,.1,z);montes[i].scale.setScalar(k)});
const boca=(k)=>{cal.visible=true;cal.position.set(lerp(-6.4,-8.4,k),lerp(3.6,4.6,k),lerp(8.6,7.32,k));cal.rotation.set(-.95,0,.1);cal.scale.setScalar(.8)};
const fondoT=new T.Mesh(new T.PlaneGeometry(26,26),new T.MeshBasicMaterial({fog:false,map:tex(1024,1024,(c)=>{const g=c.createLinearGradient(230,0,794,0);g.addColorStop(0,'#7a0f1c');g.addColorStop(.47,'#1a0818');g.addColorStop(.53,'#0a0c22');g.addColorStop(1,'#0f3f86');c.fillStyle=g;c.fillRect(0,0,1024,1024);const q=c.createRadialGradient(512,470,120,512,512,560);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(3,2,10,.95)');c.fillStyle=q;c.fillRect(0,0,1024,1024)})}));sc.add(fondoT);
function telefono(a,b,e,t){for(const k in sets)sets[k].visible=false;fogc('#070b18',30,90);HL('#8fb0ff','#33284a',1.6);PT(p1,'#a8dcff',6,0,2,5);cel.visible=true;cel.pinta(a,b,e);cel.position.set(Math.sin(t*1.3)*.03,0,0);cel.rotation.set(-.06,Math.sin(t*.9)*.05,.03);cel.scale.setScalar(2);
 mano2.visible=true;mano2.position.set(1.0,-1.3,-.36);mano2.rotation.set(0,0,-.5);mano2.scale.setScalar(1.35);ram.g.visible=false;const s=1+Math.exp(-t*4)*.05;C3([0,.35,7.2-Math.min(t,3)*.18],[0,.05,0],40)}
const SHn=(sx,p,x)=>{p.g.visible=true;p.at(x,0,0,sx)};
window.KEYS=SHOTS.map(s=>s[0]);
const VS=(y,h)=>{R.setScissorTest(true);R.setViewport(0,y,W,h);R.setScissor(0,y,W,h);cam.aspect=W/h};
const full=()=>{R.setScissorTest(false);R.setViewport(0,0,W,H);cam.aspect=9/16};
const reset=()=>{shake=0;all.forEach(p=>{p.reset();p.g.visible=false;p.aL.visible=p.aR.visible=true;p.head.rotation.set(0,0,0)});[cal,cB,mB,tie,...migas,...autos].forEach(o=>o.visible=false);ext.luna.visible=true;ext.car.rotation.y=0;sala.puerta.rotation.y=0;sala.puerta.position.z=-8.9;sala.rendija.visible=sala.pies[0].visible=sala.pies[1].visible=true;sala.back.visible=true;ma.b.position.x=mb.b.position.x=0;[mano,mano2,cel,cel2,fondoT,...nuevos].forEach(o=>o.visible=false);pozo.position.y=0;all.forEach(p=>{p.b.scale.set(1,1,1);p.b.position.set(0,0,0);p.lL.position.y=p.lR.position.y=2});mF.forEach(m=>m.scale.setScalar(1));montes.forEach(m=>m.position.y=.1);tabs.position.y=TY;tabs.scale.setScalar(1);room.lamp.visible=true;rayo.material.opacity=.3;real.g.scale.setScalar(1.04);migas.forEach(m=>m.scale.setScalar(1));tie.scale.setScalar(1);dos.scale.setScalar(1);ext.car.position.set(-70,0,30);vaho.forEach(o=>o.visible=false);room.ghost(false);room.dL.rotation.y=room.dR.rotation.y=0;room.back.visible=true;hall.back.visible=hall.fondo.visible=hall.sombra.visible=true;hall.izq.forEach(o=>o.visible=true);hall.sombra.scale.setScalar(1);hall.sombra.position.set(0,hall.y0+4.6,-hall.D*hall.N-13.05);hall.st.forEach((s,i)=>s.position.y=-hall.A*(i+1));kitchen.bm.color.set('#ffe6a8');SP('#fff',0,[0,10,10],[0,0,0]);p1.intensity=p2.intensity=0;p1.distance=p2.distance=0;sun.intensity=0;ram.b.scale.x=1;mano.scale.setScalar(1)};
const fin=(t,g,mini)=>{for(const k in sets)sets[k].visible=false;fogc('#0a0614',18,60);fondoT.visible=true;fondoT.position.set(0,4.6,-8);HL('#c0b8dc','#5a3040',1.3);PT(p1,'#ff4028',12,-5.5,6,4);PT(p2,'#ffb868',10,5.5,6,4);SP('#fff0dc',2,[0,10,16],[0,3.5,0],.4,.8);
 const k=mini?1:ss(0,.5,t);
 if(mini){lin(ram,0,-.35,1.3,0,0);ram.face('shock',0,-.1);lin(nina,-1.75,1.35,-1.2,.25,0);nina.face('sad',.4,.2);lin(real,1.7,.55,-1.6,-.25,0);real.face('fear',-.4,.3);C3([0,4.9,12.2],[0,2.6,0],50);return}
 lin(ram,0,lerp(-4,-.9,k),1.2,0,t);ram.face(t>1.6?'worry':'fear',Math.sin(t*3)*.6,-.4);
 lin(nina,-1.75,lerp(-1,1.9,k),-2,.25,t);nina.face('sad',.5,.3);lin(real,1.75,1.3,-2.6,-.25,t);real.face(t>1.7?'firm':'sad',-.5,.3);
 C3([0,5.9,11.4-t*.12],[0,4.95,0],50)};
window.draw=(i,t,d,g)=>{reset();full();const f=SHOTS[i][1],u=cl(t/d);
 if(f=='par1'||f=='par2'){par(t,f=='par2');return}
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
