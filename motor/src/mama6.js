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
// ---- Parte 6 ----
const sombra3=(()=>{const m=new T.Mesh(new T.PlaneGeometry(9,10),bs({transparent:true,depthWrite:false,fog:false,map:tex(720,800,(c)=>{c.filter='blur(5px)';c.fillStyle='#050208';const H=(x,y,k)=>{c.beginPath();c.roundRect(x-62*k,y-62*k,124*k,130*k,34*k);c.fill();c.beginPath();c.roundRect(x-76*k,y-74*k,152*k,215*k,52*k);c.fill()};H(360,150,1);H(190,235,.92);H(530,235,.92);c.beginPath();c.roundRect(215,300,290,560,60);c.fill();c.beginPath();c.roundRect(110,370,500,130,60);c.fill();[[130,420,20,720],[590,420,700,720],[180,440,110,760],[540,440,610,760]].forEach(([a,b,d,e])=>{c.lineWidth=52;c.lineCap='round';c.strokeStyle='#050208';c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()})})}));sc.add(m);return m})();nuevos.push(sombra3);
const ojos3=group(sc);nuevos.push(ojos3);[[0,1],[-1,0],[1,0]].forEach(([a,b])=>[-1,1].forEach(d=>{const o=sph(.17,bs({color:'#ff4a34',fog:false}),a*2.12+d*.33,1.9+b*1.07,.12,ojos3);o.castShadow=false}));
const halo=new T.Mesh(new T.PlaneGeometry(15,15),bs({transparent:true,depthWrite:false,fog:false,map:tex(256,256,(c)=>{const g=c.createRadialGradient(128,128,10,128,128,126);g.addColorStop(0,'rgba(190,120,60,.75)');g.addColorStop(1,'rgba(120,70,30,0)');c.fillStyle=g;c.fillRect(0,0,256,256)})}));halo.renderOrder=-1;sc.add(halo);nuevos.push(halo);
const som=(x,y,z,k=1,o=.8,e=0)=>{if(y<-10){halo.visible=true;halo.position.set(x,y+1.5,z-.15);halo.scale.setScalar(k*.62)}sombra3.visible=true;sombra3.position.set(x,y,z);sombra3.scale.setScalar(k);sombra3.material.opacity=o;if(e){ojos3.visible=true;ojos3.position.set(x,y,z+.05);ojos3.scale.setScalar(k)}};
const limpia=(p)=>{p.b.traverse(o=>{if(o.isMesh&&o.material.color&&o.material.color.getHexString()=='5d3e29')o.visible=false});return p};
const ge1=limpia(mkNina(.74)),ge2=limpia(mkNina(.74));
const tia=mkMama(0);tia.b.traverse(o=>{if(o.isMesh&&o.material.color&&o.material.color.getHexString()=='b8344f')o.material=mat('#dcc9a0')});
const mkAbu=()=>{const sk='#b0794f',p=person({s:.96,skin:sk,shirt:'#6a4a8f',pants:'#3a3350',shoes:'#4a3222',skirt:'#4f3a6e',shawl:'#c8473f',style:'bun',hair:'#c9c4cc'}),h=p.head;p.f.visible=false;const f=p.f=new T.Mesh(new T.PlaneGeometry(1.24,1.24),face('n',1));f.position.set(0,.6,.665);h.add(f);[-1,1].forEach(d=>{const r=new T.Mesh(new T.TorusGeometry(.225,.03,10,30),mat('#e0b23a'));r.position.set(d*.24,.65,.7);h.add(r)});box(.1,.04,.04,'#e0b23a',0,.67,.71,h);p.face=(k,x=0,y=0)=>{p.f.material=face(k,1,x,y)};return p};
const abuela=mkAbu();all.push(ge1,ge2,tia,abuela);sc.add(ge1.g,ge2.g,tia.g,abuela.g);
const telA=group(sc);rbox(.62,1.25,.12,'#15151c',0,0,0,telA,.05);nuevos.push(telA);
const mc6=ma,mt=mkMama(1);all.push(mt);sc.add(mt.g);
// foto de las gemelas
const foto=group(sc);nuevos.push(foto);{box(5.2,6.4,.25,'#4a2c1a',0,0,0,foto);const m=new T.Mesh(new T.PlaneGeometry(4.6,5.8),new T.MeshLambertMaterial({map:tex(920,1160,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#b99c6a');g.addColorStop(1,'#8d7048');c.fillStyle=g;c.fillRect(0,0,w,h);[250,670].forEach(x=>{const y=470,s=300;c.fillStyle='#1c100c';c.beginPath();c.roundRect(x-s*.62,y-s*.66,s*1.24,s*1.7,60);c.fill();c.fillStyle='#e6d5ac';c.beginPath();c.roundRect(x-s*.62,y+s*.62,s*1.24,s*2,50);c.fill();c.fillStyle='#a9714a';c.beginPath();c.roundRect(x-s*.48,y-s*.42,s*.96,s*.98,36);c.fill();c.fillStyle='#1c100c';c.fillRect(x-s*.5,y-s*.5,s,s*.2);[-1,1].forEach(d=>{c.fillStyle='#fff';c.beginPath();c.ellipse(x+d*66,y+10,34,42,0,0,7);c.fill();c.fillStyle='#120a10';c.beginPath();c.ellipse(x+d*66,y+14,24,32,0,0,7);c.fill();c.fillStyle='#ffd34d';c.beginPath();c.arc(x+d*s*.55,y+110,22,0,7);c.fill();c.fillStyle='#b8344f';c.beginPath();c.ellipse(x+d*62,y-s*.7,66,40,d*.35,0,7);c.fill()});c.strokeStyle='#5a1f1a';c.lineWidth=12;c.lineCap='round';c.beginPath();c.arc(x,y+70,38,.4,2.74);c.stroke()});c.fillStyle='rgba(60,30,10,.18)';for(let i=0;i<60;i++){c.beginPath();c.arc(rnd(i)*w,rnd(i+5)*h,rnd(i+2)*26,0,7);c.fill()}c.strokeStyle='rgba(255,245,220,.5)';c.lineWidth=5;c.beginPath();c.moveTo(462,0);c.lineTo(455,420);c.lineTo(468,800);c.lineTo(460,h);c.stroke()})}));m.position.z=.14;foto.add(m)}
// celular con audio de la abuela
const celA=(()=>{const g=group(sc),cv=document.createElement('canvas');cv.width=720;cv.height=1440;const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;rbox(1.1,2.2,.12,'#15151c',0,0,0,g,.05);const s=new T.Mesh(new T.PlaneGeometry(1,2),bs({map:t}));s.position.z=.066;g.add(s);const c=cv.getContext('2d');
 g.pinta=(k,play)=>{c.fillStyle='#0d1420';c.fillRect(0,0,720,1440);c.fillStyle='#1b2740';c.fillRect(0,0,720,230);c.textAlign='left';c.fillStyle='#8fa3c4';c.font='bold 34px Poppins';c.fillText('3:33',40,54);c.fillStyle='#6a4a8f';c.beginPath();c.arc(110,150,56,0,7);c.fill();c.fillStyle='#b0794f';c.beginPath();c.arc(110,156,34,0,7);c.fill();c.fillStyle='#d8d4da';c.beginPath();c.arc(110,140,38,3.1,6.3);c.fill();c.fillStyle='#fff';c.font='bold 60px Poppins';c.fillText('Abuela',195,150);c.fillStyle='#7cff6b';c.font='32px Poppins';c.fillText('en línea',195,198);
  if(k>0){c.save();c.translate(30,760);c.scale(k,k);c.translate(-30,-760);c.fillStyle='#2b3a5c';c.beginPath();c.roundRect(30,480,660,280,44);c.fill();c.fillStyle='#ffd93d';c.beginPath();c.arc(130,600,62,0,7);c.fill();c.fillStyle='#1b2740';if(play>=0){c.fillRect(106,570,18,60);c.fillRect(136,570,18,60)}else{c.beginPath();c.moveTo(110,566);c.lineTo(164,600);c.lineTo(110,634);c.fill()}for(let i=0;i<24;i++){const h=20+rnd(i+3)*86;c.fillStyle=i/24<play?'#ffd93d':'#8fa3c4';c.beginPath();c.roundRect(220+i*18.6,600-h/2,10,h,5);c.fill()}c.fillStyle='#cfd8ea';c.font='bold 44px Poppins';c.fillText('0:06',220,722);c.fillText('Audio',560-40,722);c.restore()}t.needsUpdate=true};nuevos.push(g);return g})();
const telA6=(k,play,t)=>{for(const q in sets)sets[q].visible=false;fogc('#070b18',30,90);HL('#8fb0ff','#33284a',1.6);PT(p1,'#a8dcff',6,0,2,5);celA.visible=true;celA.pinta(k,play);const v=play<0?Math.sin(t*90)*.05*(t%1<.55?1:0):0;celA.position.set(v,0,0);celA.rotation.set(-.06,Math.sin(t*.9)*.05,.03);celA.scale.setScalar(2);mano2.visible=true;mano2.position.set(1.0+v,-1.3,-.36);mano2.rotation.set(0,0,-.5);mano2.scale.setScalar(1.35);C3([0,.35,7.2-Math.min(t,3)*.2],[0,.05,0],40)};
const pit=(x,z,t,f,lx=0,ly=0,r=0)=>{lin(nina,x,-20,z,r,t);nina.face(f,lx,ly)};
const hueco=(x=0,z=12,k=.62)=>{hoyo.visible=true;hoyo.position.set(x,.12,z);hoyo.scale.set(k,1,k)};
const abr6=(t,o={})=>{ptb({h:1.3,s:1.15,...o});lin(real,0,0,11.4,0,t);lin(ram,-1.15,0,12.9,.24,t);lin(nina,1.1,0,12.9,-.24,t);real.aL.visible=real.aR.visible=false;ram.aL.rotation.z=-.2;cal.visible=cB.visible=true;cal.position.set(2.05,2.35,13.45);cal.rotation.set(0,0,-.18);cal.scale.setScalar(.62);cB.position.set(-2.2,2.6,13.5);cB.rotation.set(0,0,.18);cB.scale.set(-.62,.62,.62)};
const abrF=(t,o={})=>{ptb({h:1.05,s:.8,...o});lin(real,-1.0,-1.35,13,P,t);real.lL.rotation.x=real.lR.rotation.x=1.3;real.aL.visible=real.aR.visible=false;lin(nina,.6,.35,12,0,t);mN.visible=true;mN.position.set(-.75,2.05,13.78);mN.rotation.set(0,0,.22);mN.scale.setScalar(.6)};
const dorm=(o={})=>{noche({h:1.0,s:.8,...o});acostar(otro,-9);otro.face('sleep')};
const jalon=(g,s=1)=>Math.sin(g*24)*.03*s;
const colg=(t,g)=>{bajo({h:1.25,l:0});asoma(t,'scream',0,.1);PT(p1,'#ffcf90',18,1,-9,5,20);cuelga(t,-15.6);real.g.position.set(.9,TY+.6,-3.6);pit(-.25,.3,t,'scream',0,-.7);nina.g.position.y=-20.6;nina.head.rotation.x=-.35;nina.aR.rotation.z=2.85;rayo.visible=true;rayo.material.opacity=.16;rayo.position.set(.4,TY-6.8,-1);tierra(g,1.2,-8.6,.8,.7)};
const SHOTS=[
[0,(t,u,d,g)=>{colg(t,g);ram.face('scream',Math.sin(t*6)*.4,.3);ram.g.position.y+=Math.sin(t*9)*.12;shake=.05;move([.1,-13.6,8.2],[.2,-13.2,10.4],[.3,-11.4,0],[.2,-11.8,0],u,54)}],
[1.85,(t,u,d,g)=>{bajo({h:1.15});cuelga(t,-14.4);cal.visible=false;ram.face('shock',0,.7);const k=ss(0,.3,t);mN.visible=true;mN.position.set(lerp(1.6,.12,k),-13.75,.55);mN.rotation.set(0,-.1,.3);mN.scale.setScalar(.62);pit(.9,.4,t,'firm',-.2,-.7,-.2);nina.g.position.y=-18.6;nina.head.rotation.x=-.3;nina.aL.rotation.z=-2.7;som(1.2,-16.6,-2.4,.6,.8);if(t>.2&&t<.5)shake=.08;move([.5,-12.4,8.6],[.6,-14.6,7.2],[.2,-13.2,0],[.6,-15.4,0],ss(.2,1,u),56)}],
[4.0,'par2'],
[5.55,(t,u,d,g)=>{bajo({h:1.2});pit(0,0,t,tk(t*1.3)?'scream':'fear',0,-.4);nina.head.rotation.x=-.12;shake=.04;som(.1,-17.7,-2.4,.62,.8);C3([.25,-15.9,5.6-u*.6],[.05,-16.8,0],40)}],
[6.95,(t,u,d,g)=>{bajo({h:1.15});pit(0,0,t,tk(t)&&t<1.5?'talk':'sad',0,-.3);nina.head.rotation.z=.08;PT(p2,'#9fc0ff',9,-2.2,-15.6,4,12);C3([-.4,-16.4,3.8-u*.4],[0,-16.85,0],36)}],
[8.85,(t,u,d,g)=>{bajo({h:1,l:0});asoma(t,tk(t*1.2)&&t<1.4?'scream':'fear',0,0);shake=.05;C3([.15,-13+u*.7,2.9],[0,-7.2,.7],42,-.06)}],
[10.75,(t,u)=>{bajo({h:1.2});cuelga(t);ram.face('fear',Math.sin(t*5)*.7,Math.sin(t*3)*.5);C3([-.3,-11.3,6.2-u*.7],[.1,-11.5,0],44)}],
[12.55,(t,u,d,g)=>{noche({h:1.05,s:.8});acostar(otro,-9);otro.face('n',0,.4);hueco(-1.6,12.4,.5);hinca(real,-1.6,14.8,P,t);real.g.position.y=-1.5;real.b.rotation.x=.5;move([4.4,9.4,19.4],[3.2,8.6,18],[-4.4,2.4,10.4],[-5,2.6,10],u,52)}],
[14.45,(t,u)=>{dorm({h:1.05});const c=t>1.55||(t>.5&&t<.95);otro.face(c?'sleep':'n',0,.5);PT(p2,'#ff5a3a',3*u,-11,6,10,10);C3([-8.7,7.3,11.2-u*1.4],[-9,4,6.2],40)}],
[17.05,(t,u)=>{bajo({h:1});cuelga(t);ram.face('shock',0,-.7);C3([.1,-10.8,4.6-u*.4],[0,-11.4,0],42)}],
[18.2,(t,u)=>{abr4(t);otro.face('grin',0,0);PT(p2,'#ff5a3a',5*u+1,-2,5,8+4,10);C3([-2.3,5.2,18.6-u*1],[-.75,4.5,11],38)}],
[20.15,(t,u)=>{bajo({h:1.2});cuelga(t);ram.head.rotation.x=lerp(.1,-.3,ss(0,.6,u));ram.face('worry',0,-.7);C3([-.4,-10.6,5.8],[.1,-11.3,0],46)}],
[21.45,(t,u,d,g)=>{nada();agarre(g);tierra(g,.95,1.9,.75,.8);C3([lerp(.2,1.0,ss(0,.6,u)),lerp(.4,1.5,ss(0,.6,u)),lerp(6,4.4,u)],[lerp(.1,.9,ss(0,.6,u)),lerp(0,1.3,ss(0,.6,u)),0],42)}],
[23.85,(t,u)=>{bajo({h:1.25});cuelga(t);ram.face(tk(t)&&t<1.3?'talk':'worry',0,-.5);cal.visible=false;C3([0,-11.0,4.4-u*.4],[0,-11.5,0],40)}],
[25.55,(t,u)=>{bajo({h:1,l:0});asoma(t,'fear',Math.sin(t*2)*.5,.3);C3([0,-14.2+u*.5,3.2],[0,-7.2,.7],42)}],
[27.4,(t,u)=>{bajo({h:1.05,l:0});asoma(t,t<1?'worry':'sad',0,.4);PT(p2,'#ffe2a0',7,1.6,TY-2,3,10);C3([0,-11.2+u*.5,1.7],[0,-7.2,.55],40)}],
[29.28,(t,u)=>{bajo({h:1.1,l:0});asoma(t,tk(t)&&t<1.4?'talk':'sad',0,.2);PT(p2,'#ffe2a0',7,-1.6,TY-2,3,10);C3([.4,-11.9,2.2-u*.2],[0,-7.2,.65],42,.05)}],
[31.05,(t,u)=>{bajo({h:1.25});cuelga(t);ram.face('shock',0,.1);cal.visible=false;if(t<.2)shake=.09;C3([0,-10.9,4.9-u*1.1],[0,-11.45,0],42)}],
[32.45,(t,u)=>{nada();pozo.visible=false;fogc('#1a120c',14,60);HL('#ffe6c0','#6a4a30',2);foto.visible=true;foto.rotation.set(0,Math.sin(t*.8)*.12-.1,lerp(.07,.02,u));foto.position.set(0,0,0);C3([0,.2,15-u*2],[0,.25,0],42)}],
[34.62,(t,u)=>{ptb({h:1.45,s:1.3});HL('#ffe0a8','#8a6040',1.6);lin(ge1,-1.05,0,12,.12,t);lin(ge2,1.05,0,12,-.12,t);ge1.face('smile',.2);ge2.face('smile',-.2);ge1.aR.rotation.z=.5;ge2.aL.rotation.z=-.5;[ge1,ge2].forEach((p,i)=>p.b.position.y=Math.abs(Math.sin(t*5+i))*.12);C3([0,4.2,22-u*.8],[0,2.6,12],42)}],
[36.25,(t,u)=>{pta(1,{h:.8,s:.4,l:5,b:10});HL('#8f9ce0','#3a2c48',1.0);lin(ge1,-1.2,0,13.4,P,t);lin(ge2,1.2,0,13.4,P,t);ge1.head.rotation.x=ge2.head.rotation.x=-.12;ma.g.visible=true;ma.reset();ma.at(0,0,18.6,P);ma.face('sombra');ma.head.rotation.z=ss(.6,2.6,t)*.3;move([.0,4.8,3.2],[0,4.6,5],[0,3.4,18],[0,3.7,18],u,50)}],
[38.0,(t,u)=>{ptb({h:.95,s:.7});HL('#a8b0e8','#40304c',1.2);lin(ge1,-1.05,0,12,.1,t);lin(ge2,1.05,0,12,-.1,t);ge1.face('fear',.3,-.2);ge2.face('fear',-.3,-.2);PT(p2,'#ff5a3a',4,0,4,17,10);C3([0,3.9,21.2-u*.8],[0,2.9,12],42)}],
[39.1,(t,u)=>{ptb({h:.95,s:.7});HL('#a8b0e8','#40304c',1.25);lin(ge1,-1.35,0,11.2,.2,t);ge1.face('shock',.5,0);lin(ge2,.75,0,lerp(12.2,13.2,ss(0,.5,u)),0,t);ge2.face(t>.55&&t<1.4&&tk(t)?'talk':'firm',0,-.2);C3([0,3.9,21-u*.6],[-.1,2.8,12],42)}],
[40.65,(t,u)=>{ptb({h:.95,s:.7});HL('#a8b0e8','#40304c',1.25);hueco(.8,12.6,.5);lin(ge2,.8,-.2-u*u*3.2,12.7,0,t);ge2.face('scream',0,-.5);ge2.aL.rotation.x=ge2.aR.rotation.x=-2.6;lin(ge1,-1.75,0,10.6,.6,t);ge1.face('sad',.6,.3);ge1.aR.rotation.x=-1.4;if(t<.35)shake=.12;PT(p2,'#9fc0ff',9,0,3,16,12);C3([-.3,5.2,22.4-u*.8],[-.3,2.1,12],44)}],
[41.78,(t,u)=>{pasillo();move([-2.2,5.8,8],[-.6,5.7,8],[3.96,5.8,8],[3.96,5.6,8],u,72);PT(p2,'#ffd9a0',12,1,8,8)}],
[43.68,'par1'],
[45.65,(t,u,d,g)=>{ptb({h:1.05,s:.8});HL('#a8b0e8','#5a4038',1.2);hueco(0,13.2,.4);hinca(real,0,11.5,0,t);real.b.rotation.x=.18;real.head.rotation.set(.04,0,0);real.face('worry',0,.6);const w=Math.sin(t*13);real.aL.rotation.x=-1.5+w*.45;real.aR.rotation.x=-1.5-w*.45;migas.forEach((m,i)=>{const q=(t*1.3+rnd(i))%1;m.visible=true;m.scale.setScalar(1.6);m.position.set((rnd(i+7)-.5)*6*q,.4+q*5*(1-q)*1.5,13.2-q*2*(rnd(i+2)-.3));m.rotation.set(t*5+i,t*3,i)});PT(p2,'#c8d0ff',22,0,4.4,16,14);C3([-1.0+u*.8,3.4,19.6-u*.6],[0,2.1,12],44)}],
[47.55,(t,u,d,g)=>{ptb({h:1.05,s:.7});HL('#a8b0e8','#5a4038',1.25);hinca(real,0,12,0,t);real.b.rotation.x=.12;real.face('sad',0,.5);real.aL.visible=real.aR.visible=false;const w=Math.sin(t*13);cal.visible=cB.visible=true;cal.position.set(.75,1.35+w*.3,13.9);cal.rotation.set(0,0,-.5);cal.scale.setScalar(.7);cB.position.set(-.75,1.35-w*.3,13.9);cB.rotation.set(0,0,.5);cB.scale.set(-.7,.7,.7);tierra(g,0,1.9,14,.8);PT(p2,'#c8d0ff',22,0,4,16.4,14);C3([0,3.6,18.6-u*.5],[0,2.7,12],40)}],
[48.9,(t,u)=>{bajo({h:1.3});cuelga(t);ram.face(t<.9?'sad':'tender',0,-.5);PT(p1,'#ffcf90',16,.5,-9,4,16);C3([-.2,-11,5-u*.5],[.05,-11.5,0],42)}],
[50.2,(t,u)=>{bajo({h:1.2});pit(0,0,t,tk(t)&&t>.3&&t<1.9?'talk':'sad',0,-.5);nina.head.rotation.x=-.14;PT(p2,'#ffe2a0',9,2.2,-15,4,11);som(.1,-17.7,-2.4,.62,.8);C3([.4,-16.0,4.8-u*.5],[.05,-16.85,0],38)}],
[52.45,(t,u)=>{bajo({h:1.15,l:0});asoma(t,tk(t)&&t<1.5?'talk':'firm',0,0);PT(p2,'#ffe2a0',8,1.6,TY-2,3,10);C3([-.2,-12.2+u*.8,2.3],[0,-7.2,.65],42)}],
[54.55,(t,u,d,g)=>{nada();agarre(g);cal.position.y+=t*.5;mano2.position.y+=t*.5;shake=.07;tierra(g,.2,.8,.6,1);C3([0,.3,6-u*.9],[0,.3,0],40)}],
[55.65,(t,u,d,g)=>{bajo({h:1.2,l:0});techo(1,1);const y=lerp(-17,-11,u*u);cuelga(t,y);ram.face('scream',0,-.6);lin(nina,-.2,y-5,.3,0,t);nina.face('firm',0,-.6);nina.aR.rotation.z=2.85;PT(p1,'#ffcf90',18,0,-9,5,20);tierra(g,0,-9,.6,1.4);shake=.05;C3([.2,-19,8.4],[.1,y+2.2,0],58)}],
[56.95,(t,u,d,g)=>{ptb({h:1.25});hueco(0,13,.6);const k=ss(0,.45,t);lin(ram,.2,lerp(-3.4,-.6,k),13,0,t);ram.face('shock',0,-.2);ram.aL.rotation.x=ram.aR.rotation.x=-1.6;hinca(real,-2.2,11.6,.5,t);real.face('firm',.5,.2);real.aR.rotation.x=-1.3;polvo(t,[0,.12],0,3.5,13.4);if(t<.4)shake=.08;C3([-.4,4.6,20.8-u*.8],[-.6,2.3,12],44)}],
[58.2,(t,u,d,g)=>{ptb({h:1.2});hueco(0,13,.6);const k=ss(0,.9,t);lin(nina,0,lerp(-3.3,-.9,k),13,0,t);nina.face('n',0,-.2);nina.aL.rotation.x=nina.aR.rotation.x=-1.7;som(.4,4.6,1.2,.95,.55*k);shake=.03;polvo(t,[0,.3],0,2.8,13.2);C3([0,3.7,18.6-u*.9],[0,2.0,12.6],42)}],
[59.72,(t,u,d,g)=>{ptb({h:1.25});lin(real,-1.15,0,11.8,.1,t);real.b.rotation.x=-.14;real.face(tk(t*.8)?'scream':'firm',.2,.4);lin(ram,1.25,0,12.2,-.1,t);ram.b.rotation.x=-.14;ram.face('scream',-.2,.4);[real,ram].forEach((p,i)=>{p.aL.rotation.x=p.aR.rotation.x=-.55;p.g.position.x+=jalon(g+i,2)});shake=.04;C3([.35,4.6,22-u*.8],[.35,3.3,12],42)}],
[61.42,(t,u,d,g)=>{ptb({h:1.0,s:.6});lin(nina,-.9,0,8.6,.1,0);nina.face('n',0,0);PT(p2,'#ffe2a0',12,-1.5,3,14,18);som(1.0,4.9,1.2,.95,.86);tierra(g,-1.8,1.9,8.9,.3);move([-.2,4.6,18.4],[.1,4.8,17.2],[0,3.6,6],[.3,4.0,4],u,44)}],
[63.05,(t,u)=>{dorm({h:1.05});move([-3.6,7.4,16],[-5.8,7,14],[-7.6,3.6,7.4],[-8.4,3.9,6.6],u,46)}],
[64.38,(t,u)=>{dorm({h:.95});otro.g.rotation.z=Math.sin(t*1.6)*.03;PT(p2,'#ff5a3a',4*u,-11,6,10,10);C3([-8.8,6.9,10.4-u*1],[-9,4,6.2],38)}],
[66.12,(t,u)=>{dorm({h:1.1});lin(ram,-3.4,0,10.6,-1.0,t);ram.face('worry',-.7,.3);C3([-3.6+u*.4,6.8,20.4],[-5.0,3.1,8],46)}],
[68.28,(t,u)=>{noche({h:1.0,s:.8});ptb({h:1});lin(otro,0,0,12.5,0,t);otro.face('firm',Math.sin(t*3)*.5,0);const k=ss(0,.35,t);mO.visible=true;mO.position.set(lerp(2.2,.38,k),3.24,13.6);mO.rotation.set(0,-.12,.06);mO.scale.setScalar(.72);PT(p2,'#ff5a3a',4,-3,4,15,10);C3([0,4.2,17.6-u*.7],[0,3.6,12.5],38)}],
[70.55,(t,u)=>{pasillo();move([-1.5,5.0,8],[-.9,4.9,8],[3.96,5.0,8],[3.96,4.8,8],u,70);PT(p2,'#ffb0a0',12,1,8,8)}],
[71.95,(t,u)=>{ptb({h:1.2});lin(ram,0,0,12.5,0,t);ram.head.rotation.z=.08*ss(.5,1,t);ram.face(t<.55?'worry':'smile',t<.55?-.4:0,0);if(t>.55&&t<.65)shake=.04;C3([.2,4.4,17.4-u*1.2],[0,3.8,12.5],38)}],
[73.55,(t,u)=>{dorm({h:1.1});lin(ram,lerp(-4.6,-5.9,ss(0,1,u)),.5,7.8,-.75,t);ram.b.rotation.x=.14;ram.face('firm',-.4,.2);ram.g.position.y=.9;C3([-8.6,6.9,20-u*.8],[-7.3,4.1,7],42)}],
[75.2,(t,u)=>{dorm({h:1.05});lin(ram,-6.35,1.0,7.0,-.6,t);ram.b.rotation.z=.12;ram.face(t<.7?'talk':'n',-.7,.1);C3([-9.0,6.4,17.6-u*.5],[-7.65,4.3,6.6],40)}],
[76.22,(t,u)=>{dorm({h:.95});lin(ram,-6.45,1.0,7.0,-.6,t);ram.b.rotation.z=.16;ram.face(t<.7?'talk':'fear',-.7,.1);C3([-9.2,6.2,16.2-u*.6],[-7.7,4.3,6.6],39)}],
[77.2,(t,u)=>{dorm({h:1});otro.face(t<.6?'sleeptalk':'shock',0,0);if(t>.6&&t<.85)shake=.05;C3([-8.9,6.5,10-u*.5],[-9,4.05,6.2],36)}],
[78.35,(t,u,d,g)=>{noche({h:1.15,s:1});hueco(-8,9.6,1.35);const y=-t*t*4.6-ss(0,.2,t)*.3;acostar(otro,-9);otro.g.position.y+=y;otro.face('scream',0,-.2);room.cama.position.y=cama.position.y=y;room.cama.rotation.x=cama.rotation.x=-t*.12;otro.aL.visible=otro.aR.visible=true;otro.aL.rotation.x=otro.aR.rotation.x=-2.7;polvo(t,[0,.15,.3],-7,4,14);lin(ram,-2.6,0,9.4,-.7,t);ram.face('shock',-.6,.4);shake=.1*(1-u*.6);PT(p2,'#9fc0ff',14,-6.6,3,14,14);C3([-3.4,9.6,22.4],[-6.0,2.2,9],48)}],
[79.6,(t,u,d,g)=>{hond({c:'#9db0ff',h:1.2,l:12,f:8});pozo.position.y=6;const y=-3.5-t*4-t*t*2.6;otro.reset();otro.g.visible=true;otro.at(0,y,0);otro.g.rotation.set(-1.4,0,t*1.1-.4);otro.face('scream',0,0);otro.aL.rotation.x=otro.aR.rotation.x=-2.6;lisa.visible=true;lisa.material=mat('#2c6fb0');lisa.position.set(.9,y+1.4,.6);lisa.rotation.set(t*2.2,t*1.3,.6);lisa.scale.set(1.5,.5,.8);PT(p2,'#ffd9a0',22,0,2,2,40);tierra(g,0,y+4,1,1.6);C3([0,3,1.2],[0,-12,0],56,t*.25)}],
[82.0,(t,u,d,g)=>{abr6(t);real.face('tender');ram.face('tender');nina.face('tender');PT(p2,'#ffd9a0',10,0,6,17,14);C3([0,4.8,23.4-u*1],[0,3.1,12],42)}],
[83.7,(t,u)=>{abr6(t);real.face('tender');C3([-.1,5.4,16.6-u*.3],[0,4.9,11.4],34)}],
[84.52,(t,u,d,g)=>{abr6(t);nina.face('n',0,0);tierra(g,2.1,1.6,13.2,.25);C3([1.2,3.8,17.4-u*.4],[1.2,3.25,12.9],34)}],
[85.3,(t,u)=>{abr6(t);ram.face('smile');C3([-1.2,4.3,17.6-u*.3],[-1.25,3.85,12.9],36)}],
[86.05,(t,u,d,g)=>{abr6(t,{h:1.4});real.face('tender');ram.face('tender');nina.face(t>1.7?'smile':'n',0,0);PT(p2,'#ffd9a0',12,0,6,17,14);tierra(g,2.3,1.5,13.2,.25);C3([.2,4.8,21.6+u*2],[0,3.2,12],42)}],
[88.65,(t,u)=>{telA6(ss(.1,.35,t),-1,t)}],
[90.35,(t,u)=>{ptb({h:1.1,s:.8});lin(ram,0,0,12.6,0,t);ram.face('n',.2,.7);ram.head.rotation.x=.12;ram.aR.rotation.x=-1.3;telA.visible=true;telA.position.set(.75,2.35,14.1);telA.rotation.set(-.5,.15,0);PT(p2,'#a8dcff',6,.6,3.2,15,8);C3([.1,4.5,18-u*.9],[.15,3.4,12.6],40)}],
[92.35,(t,u,d,g)=>{coc();kitchen.vapor(g);lin(abuela,0,0,2.4,0,t);abuela.face(tk(t*1.2)?'talk':'smile',0,0);abuela.aR.rotation.x=-2.5;abuela.aR.rotation.z=.25;telA.visible=true;telA.scale.setScalar(.8);telA.position.set(1.0,4.55,2.7);telA.rotation.set(0,-.4,-.1);PT(p2,'#ffe2b0',9,-2,6,8,14);C3([-.6,5,9.4-u*.7],[.05,4.1,2.4],42)}],
[94.2,(t,u,d,g)=>{coc();kitchen.vapor(g);lin(abuela,0,0,2.4,0,t);abuela.face(tk(t)&&t<1.1?'talk':'tender',0,0);abuela.aR.rotation.x=-2.5;abuela.aR.rotation.z=.25;telA.visible=true;telA.scale.setScalar(.8);telA.position.set(1.0,4.55,2.7);telA.rotation.set(0,-.4,-.1);PT(p2,'#ffe2b0',9,2,6,8,14);C3([.3,4.9,7-u*.5],[.05,4.5,2.4],38)}],
[95.65,(t,u,d,g)=>{salon({h:.8,s:.5,l:9});abre(ss(.2,1.1,t));lin(tia,0,0,-10.6,0,0);tia.face('sombra');tia.f.visible=false;tia.head.traverse(o=>{});PT(p2,'#a8c8ff',16,0,7,-14,16);tierra(g,1.4,2.6,-10.2,.4);C3([.3,4.6,3.4-u*2],[0,3.7,-9],44)}],
[97.28,(t,u)=>{telA6(1,.7+t*.25,.9);celA.position.x=0}],
[98.5,(t,u)=>{ptb({h:1.05,s:.7});lin(ram,0,0,12.6,0,0);ram.face(t<.45?'smile':'shock',0,0);PT(p2,'#a8dcff',6,.6,3.2,15,8);C3([0,4.2,16.6-u*.9],[0,3.85,12.6],38)}],
[99.72,'tias'],
[102.42,(t,u,d,g)=>{abrF(t);real.g.rotation.y=0;real.at(.75,-1.2,11.9,0);real.face('tender');nina.at(-.75,.2,13.2,P);mN.visible=false;C3([.6,4.1,20.6-u*1.4],[.05,2.9,12],40)}],
[105.12,(t,u)=>{ptb({h:.9,s:.6});lin(ram,0,0,12.6,0,0);ram.face('fear',Math.sin(t*9)*.4,0);C3([0,4.1,16.6-u*.6],[0,3.9,12.6],36)}],
[106.25,(t,u)=>{bajo({h:.6,l:0,f:3});[[ma,-1.75,-.6],[mb,1.75,-.6],[mt,0,.8]].forEach(([p,x,z],i)=>{lin(p,x,-21.4,z,-x*.12,0);p.face('sombra');p.head.rotation.z=(i-1)*.12});PT(p2,'#ff5a3a',8,0,-15,3,14);C3([0,-16.0,12.6-u*1.4],[0,-17.2,0],46)}],
[108.95,(t,u)=>{bajo({h:.55,l:0,f:2});[[ma,-1.35,-.4],[mb,1.35,-.4],[mt,0,1]].forEach(([p,x,z])=>{lin(p,x,-21.4,z,-x*.12,0);p.face('sombra')});PT(p2,'#ff5a3a',9,0,-15,4,14);if(t<.2)shake=.08;C3([0,-15.9,9.4-u*.8],[0,-16.6,0],46)}],
[109.78,(t,u)=>{bajo({h:.95,l:5});lin(ram,0,-21.3,0,Math.sin(t*2.4)*.9,t);ram.face('worry',Math.sin(t*2.4)*.6,0);rayo.visible=true;rayo.material.opacity=.15;rayo.position.set(0,-14.5,-.5);C3([0,-15.4,10-u*.8],[0,-18.4,0],46)}],
[111.3,(t,u)=>{bajo({h:1.05});pit(0,.6,0,'n',0,0);PT(p2,'#ffe2a0',12,.4,-18,6,16);som(0,-17.0,-2.4,.72,lerp(.2,.9,u));C3([0,-16.6,8.2-u*1.6],[0,-16.9,0],46)}],
[113.38,(t,u,d,g)=>{bajo({h:.8,l:0,f:4});const k=ss(.1,.75,u);pit(0,1.2,0,u>.7?'grin':'blank',0,0);[[ma,-2.3],[mb,2.3],[mt,0]].forEach(([p,x],i)=>{lin(p,x*(1-k),-21.2+k*.6,-1.4+k*1.6,-x*.12*(1-k),0);p.face('sombra');p.g.scale.setScalar(1.04*lerp(1,.55,k));p.g.visible=k<.97});PT(p2,'#ff5a3a',9,0,-15,5,14);if(u>.7&&u<.85)shake=.07;C3([0,-16.4,8-u*2.4],[0,-16.9,0],46)}],
[115.12,(t,u)=>{ptb({h:.95,s:.6});lin(ram,0,0,12.6,lerp(-2.6,0,ss(.05,.9,u)),0);ram.face('fear',0,0);C3([0,4.3,17-u*.5],[0,3.7,12.6],40)}],
[116.78,(t,u)=>{abrF(t,{h:.9,s:.6});nina.face('n');nina.head.rotation.x=.35;som(1.4,5,1.2,1,.6);C3([.4,5,22-u*2.2],[.2,2.9,12],40)}],
[118.8,(t,u)=>{abrF(t,{h:.95,s:.6});nina.face(t<.6?'closed':'blank',0,0);PT(p2,'#9fc0ff',7,3,4,15,10);C3([.5,3.8,18.2-u*.8],[.3,3.4,12],36)}],
[120.45,(t,u)=>{abrF(t,{h:.8,s:.4});nina.face('blank',0,0);som(1.1,5.2,1.2,1.15,.92,t>.75);move([.9,4,18.4],[.9,4.6,17.2],[.6,3.6,8],[1.0,6.2,1.2],ss(0,.6,u),48)}],
[122.3,(t,u,d,g)=>{abrF(t,{h:.75,s:.35});nina.face('grin',0,0);nina.head.rotation.z=ss(.2,1.8,t)*.24;som(1.0,5.0,3.5,.95,.9,1);PT(p2,'#ff4a2a',10,2.6,3.2,15.4,10);shake=.02+u*.03;C3([.5,3.9,18.6-u*2.2],[.45,3.8,12],40)}],
[124.75,'final'],
[128.1,'mini'],
];
const tias=(t,g)=>{const h=Math.round(H/2);VS(h,H-h);salon({h:.8,s:.5,l:9});abre(1);lin(tia,0,0,-10.6,0,0);tia.face('sombra');tia.f.visible=false;PT(p2,'#a8c8ff',16,0,7,-14,16);C3([0,4.8,-1.4-t*.3],[0,4.1,-10],44);sc.updateMatrixWorld();R.render(sc,cam);
 reset();VS(0,h);abrF(t);nina.face('n',0,0);C3([.5,4,18.4-t*.3],[.3,3.5,12],38);R.render(sc,cam);full();cam.updateProjectionMatrix()};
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
const reset=()=>{shake=0;halo.visible=ojos3.visible=false;room.cama.position.y=cama.position.y=0;room.cama.rotation.x=cama.rotation.x=0;all.forEach(p=>{p.reset();p.g.visible=false;p.aL.visible=p.aR.visible=true;p.head.rotation.set(0,0,0)});[cal,cB,mB,tie,...migas,...autos].forEach(o=>o.visible=false);ext.luna.visible=true;ext.car.rotation.y=0;sala.puerta.rotation.y=0;sala.puerta.position.z=-8.9;sala.rendija.visible=sala.pies[0].visible=sala.pies[1].visible=true;sala.back.visible=true;ma.b.position.x=mb.b.position.x=0;[mano,mano2,cel,cel2,fondoT,...nuevos].forEach(o=>o.visible=false);pozo.position.y=0;all.forEach(p=>{p.b.scale.set(1,1,1);p.b.position.set(0,0,0);p.lL.position.y=p.lR.position.y=2;if(p==tia)p.f.visible=true});mF.forEach(m=>m.scale.setScalar(1));montes.forEach(m=>m.position.y=.1);tabs.position.y=TY;tabs.scale.setScalar(1);room.lamp.visible=true;rayo.material.opacity=.3;real.g.scale.setScalar(1.04);migas.forEach(m=>m.scale.setScalar(1));tie.scale.setScalar(1);dos.scale.setScalar(1);ext.car.position.set(-70,0,30);vaho.forEach(o=>o.visible=false);room.ghost(false);room.dL.rotation.y=room.dR.rotation.y=0;room.back.visible=true;hall.back.visible=hall.fondo.visible=hall.sombra.visible=true;hall.izq.forEach(o=>o.visible=true);hall.sombra.scale.setScalar(1);hall.sombra.position.set(0,hall.y0+4.6,-hall.D*hall.N-13.05);hall.st.forEach((s,i)=>s.position.y=-hall.A*(i+1));kitchen.bm.color.set('#ffe6a8');SP('#fff',0,[0,10,10],[0,0,0]);p1.intensity=p2.intensity=0;p1.distance=p2.distance=0;sun.intensity=0;ram.b.scale.x=1;mano.scale.setScalar(1)};
const fin=(t,g,mini)=>{for(const k in sets)sets[k].visible=false;fogc('#0a0614',18,60);fondoT.visible=true;fondoT.position.set(0,4.6,-8);HL('#c0b8dc','#5a3040',1.15);PT(p1,'#ff4028',14,-5.5,6,4);PT(p2,'#ffb868',9,5.5,6,4);SP('#fff0dc',1.8,[0,10,16],[0,3.5,0],.4,.8);
 if(mini){lin(nina,.5,1.0,.6,0,0);nina.face('grin');[[ma,-2.3],[mb,2.3],[mt,0]].forEach(([p,x],i)=>{lin(p,x,i==2?2.7:1.5,-2.4-(i==2?1:0),-x*.08,0);p.face('sombra')});lin(ram,-1.25,.1,2.9,.22,0);ram.face('shock',.3,-.1);C3([0,5.2,13.8],[0,2.3,0],50);return}
 const k=ss(0,.5,t);[[ma,-2.3],[mb,2.3],[mt,0]].forEach(([p,x],i)=>{lin(p,x,lerp(-3,i==2?2.6:1.5,k),-2.6-(i==2?1:0),-x*.08,t);p.face('sombra')});lin(nina,0,1.35,.4,0,t);nina.face('grin');nina.head.rotation.z=Math.sin(t*1.4)*.12;
 C3([0,5.5,11.6-t*.15],[0,4.5,0],50)};
window.draw=(i,t,d,g)=>{reset();full();const f=SHOTS[i][1],u=cl(t/d);
 if(f=='tias'){tias(t,g);return}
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
