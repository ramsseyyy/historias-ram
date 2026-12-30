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
// ---- Parte 7 ----
const celB=(()=>{const g=group(sc),cv=document.createElement('canvas');cv.width=720;cv.height=1440;const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;rbox(1.1,2.2,.12,'#15151c',0,0,0,g,.05);const s=new T.Mesh(new T.PlaneGeometry(1,2),bs({map:t,fog:false}));s.position.z=.066;g.add(s);const c=cv.getContext('2d');
 g.chat=(o)=>{const ab=o.n=='Abuela';c.fillStyle=o.mal?'#1a070b':'#0d1420';c.fillRect(0,0,720,1440);
  let y=270-(o.sube||0);for(const m of o.m){const h=m.a?230:64+m.l.length*84,k=m.k??1;if(k>0){const x=m.me?690:30,w=m.w||(m.me?520:600);c.save();c.translate(x,y+h);c.scale(k,k);c.translate(-x,-y-h);c.fillStyle=m.c||(m.me?'#1d6b55':'#2b3a5c');c.beginPath();c.roundRect(m.me?690-w:30,y,w,h,40);c.fill();
    if(m.a){const p=m.a;c.fillStyle=m.c?'#ff4d5e':'#ffd93d';c.beginPath();c.arc(120,y+92,54,0,7);c.fill();c.fillStyle='#1b2740';c.beginPath();c.moveTo(104,y+62);c.lineTo(150,y+92);c.lineTo(104,y+122);c.fill();for(let i=0;i<22;i++){const q=20+rnd(i+3)*80*(m.c?(.6+.6*Math.abs(Math.sin(o.t*9+i))):1);c.fillStyle=m.c?'#ff8a94':'#8fa3c4';c.beginPath();c.roundRect(200+i*18,y+92-q/2,10,q,5);c.fill()}c.fillStyle='#cfd8ea';c.font='bold 40px Poppins';c.textAlign='left';c.fillText('0:06',200,y+196);c.fillText('Audio',480,y+196)}
    else{c.textAlign='left';c.fillStyle='#fff';c.font='bold 58px Poppins';m.l.forEach((l,i)=>c.fillText(l,(m.me?690-w:30)+36,y+84+i*82))}c.restore()}y+=h+30}
  c.fillStyle='#1b2740';c.fillRect(0,0,720,230);c.textAlign='left';c.fillStyle='#8fa3c4';c.font='bold 34px Poppins';c.fillText(o.h||'3:34',40,54);c.fillStyle=ab?'#6a4a8f':'#b8344f';c.beginPath();c.arc(110,150,56,0,7);c.fill();c.fillStyle=ab?'#b0794f':'#b97a4c';c.beginPath();c.arc(110,156,34,0,7);c.fill();c.fillStyle=ab?'#d8d4da':'#1c100c';c.beginPath();c.arc(110,140,38,3.1,6.3);c.fill();c.fillStyle='#fff';c.font='bold 60px Poppins';c.fillText(o.n,195,150);c.fillStyle='#7cff6b';c.font='32px Poppins';c.fillText(o.e||'en línea',195,198);
  if(o.w!==undefined){c.fillStyle='#1b2740';c.fillRect(0,1290,720,150);c.fillStyle='#0d1420';c.beginPath();c.roundRect(30,1312,560,100,50);c.fill();c.fillStyle='#fff';c.font='40px Poppins';c.fillText(o.w+(Math.sin(o.t*12)>0?'|':''),62,1377);c.fillStyle='#22b07d';c.beginPath();c.arc(650,1362,46,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(632,1340);c.lineTo(674,1362);c.lineTo(632,1384);c.fill()}
  if(o.r){c.save();c.globalAlpha=o.r;[[360,1010],[150,1120],[570,1120]].forEach(([x,y])=>{[-1,1].forEach(d=>{c.shadowColor='#ff2a1a';c.shadowBlur=40;c.fillStyle='#ff4a34';c.beginPath();c.ellipse(x+d*48,y,20,25,0,0,7);c.fill()});c.beginPath();c.moveTo(x-84,y+48);c.quadraticCurveTo(x,y+130,x+84,y+48);c.quadraticCurveTo(x,y+92,x-84,y+48);c.fill()});c.restore()}
  t.needsUpdate=true};nuevos.push(g);return g})();
const fono=(o,t,z=7.2,v=0,ly=.05)=>{for(const q in sets)sets[q].visible=false;fogc(o.mal?'#14050a':'#070b18',30,90);HL(o.mal?'#ff9a90':'#8fb0ff','#33284a',1.6);PT(p1,o.mal?'#ff8a80':'#a8dcff',6,0,2,5);celB.visible=true;celB.chat({t,...o});const w=v?Math.sin(t*90)*.05*(t%.8<.45?1:0):0;celB.position.set(w,0,0);celB.rotation.set(-.06,Math.sin(t*.9)*.05,.03);celB.scale.setScalar(2);mano2.visible=true;mano2.position.set(1.0+w,-1.3,-.36);mano2.rotation.set(0,0,-.5);mano2.scale.setScalar(1.35);C3([0,ly+.3,z-Math.min(t,3)*.2],[0,ly,0],40)};
const AB=[{l:['Dios te bendiga,','mijo']},{l:['¿Ya comiste?'],w:460},{l:['Abrígate mucho'],w:570}],AU={a:1};
// celular prendido (cuerpo oscuro + pantalla)
const telL=group(sc);nuevos.push(telL);telL.c=rbox(.62,1.25,.12,new T.MeshLambertMaterial({color:'#ff5a8a'}),0,0,0,telL,.05);{const m=new T.Mesh(new T.PlaneGeometry(.52,1.08),bs({color:'#a8e0ff',fog:false}));m.position.z=.07;telL.add(m)}
const tl7=(x,y,z,rx=0,ry=0,rz=0,s=1,c='#ff5a8a')=>{telL.visible=true;telL.c.material.color.set(c);telL.position.set(x,y,z);telL.rotation.set(rx,ry,rz);telL.scale.setScalar(s)};
// letras que flotan
const letr=group(sc);nuevos.push(letr);[...'HOLAMIJOABCDE¿?RSTU'].forEach((q,i)=>{const m=new T.Mesh(new T.PlaneGeometry(1,1),bs({transparent:true,depthWrite:false,fog:false,map:tex(256,256,(c)=>{c.font='bold 200px Poppins';c.textAlign='center';c.textBaseline='middle';c.shadowColor='#3de0ff';c.shadowBlur=26;c.fillStyle=i%3?'#e8fbff':'#ffd93d';c.fillText(q,128,140);c.fillText(q,128,140)})}));letr.add(m)});
const vuela=(t,y=2,z=13,k=1)=>{letr.visible=true;letr.children.forEach((m,i)=>{const a=i*2.4+t*.7,r=1.7+rnd(i)*1.3;m.position.set(Math.cos(a)*r*k,y+((rnd(i+4)*6+t*1.1)%6),z-1.7+Math.sin(a)*.4);m.scale.setScalar(.55+rnd(i+2)*.5);m.rotation.z=Math.sin(t*2+i)*.25})};
const globo=group(sc);nuevos.push(globo);{const m=new T.Mesh(new T.PlaneGeometry(4.6,3),bs({transparent:true,fog:false,map:tex(920,600,(c)=>{c.shadowColor='#3dffb0';c.shadowBlur=50;c.fillStyle='#1fa87a';c.beginPath();c.roundRect(70,70,780,400,80);c.fill();c.beginPath();c.moveTo(640,440);c.lineTo(800,560);c.lineTo(770,420);c.fill();c.shadowBlur=0;c.fillStyle='#fff';[[140,170,600],[140,260,520],[140,350,330]].forEach(([x,y,w])=>{c.beginPath();c.roundRect(x,y,w,44,22);c.fill()})})}));globo.add(m)}
const F7=(t,o={})=>{abrF(t,{h:1.0,s:.7,...o})};
const B7=(t,o={})=>{abrF(t,{h:1.1,s:.8,...o});real.at(.75,-1.2,11.9,0);real.lL.rotation.x=real.lR.rotation.x=1.3;nina.at(-.75,.2,13.2,P);mN.visible=false;cal.visible=true;cal.position.set(.35,1.55,13.85);cal.rotation.set(0,0,-.16);cal.scale.setScalar(.62)};
const R7=(t,f,x=0,y=0,o={})=>{ptb({h:1.05,s:.75,...o});lin(ram,0,0,12.6,0,t);ram.face(f,x,y)};
const M7=(t,f,x=0,y=0,o={})=>{ptb({h:1.15,s:.9,...o});lin(real,0,-1.3,12.4,0,t);real.lL.rotation.x=real.lR.rotation.x=1.3;real.face(f,x,y)};
const tres=(xs,y,z,f='sombra')=>xs.forEach((x,i)=>{const p=[ma,mb,mt][i];lin(p,x,y,z-(i==2?.8:0),-x*.09,0);p.face(f)});
const tapaN=(k=1)=>{mN2.visible=true;mN2.position.set(lerp(2.2,.98,k),3.2,13.0);mN2.rotation.set(0,-.12,.06);mN2.scale.setScalar(.6)};
const SHOTS=[
[0,(t,u,d,g)=>{F7(t,{h:.85,s:.45});nina.face('grin');nina.head.rotation.z=.1+Math.sin(t*2)*.1;som(1.0,5.0,3.5,lerp(.8,1.05,u),.92,1);PT(p2,'#ff4a2a',10,2.6,3.2,15.4,10);shake=.03;C3([.5,4.0,20.4-u*3.4],[.45,3.9,12],42)}],
[1.65,(t,u,d,g)=>{ptb({h:.75,s:.35});lin(nina,0,0,13,0,0);nina.face('grin');const k=ss(0,.35,t);tres([-2.1,2.1,0],lerp(-3,.2,k),11.2);mt.g.position.y+=1.5*k;PT(p2,'#ff4a2a',14,0,3,16,14);if(t<.4)shake=.12;C3([0,3.9,23-u*1.6],[0,3.7,12],46)}],
[2.68,(t,u)=>{B7(t);real.face('tender');C3([.6,4.1,20.6-u*1.6],[.05,2.9,12],40)}],
[5.1,(t,u)=>{F7(t);nina.face(t<.95&&tk(t)?'talk':'smile',-.4,0);nina.head.rotation.z=.16;nina.head.rotation.y=-.35;C3([.6,3.7,17.4-u*.6],[.25,3.35,12],36)}],
[6.65,(t,u)=>{M7(t,'n',0,.3);C3([.2,4.0,18-u*.6],[0,3.35,12.4],36)}],
[7.9,(t,u)=>{pasillo();move([-2.0,5.8,8],[-.7,5.7,8],[3.96,5.8,8],[3.96,5.7,8],u,70);PT(p2,'#ffb0a0',12,1,8,8)}],
[9.0,(t,u)=>{M7(t,t>.35&&tk(t)?'talk':'n',.3,0,{h:.95});PT(p2,'#ff5a3a',5*u,-3,4,15,10);C3([-.2,3.7,17.4-u*.8],[0,3.4,12.4],36)}],
[10.45,(t,u,d,g)=>{hond({c:'#9db0ff',h:1.2,l:12,f:8});pozo.position.y=6;const y=-7-t*3.5-t*t*1.5;lin(real,0,y,0,0,0);real.g.rotation.set(-1.35,0,t*.7-.3);real.face('scream');real.aL.rotation.x=real.aR.rotation.x=-2.6;tres([-2.2,2.2,0],y-5.5,-.5);[ma,mb,mt].forEach(p=>p.g.rotation.x=-1.2);PT(p2,'#ffd9a0',22,0,2,2,40);tierra(g,0,y+4,1,1.6);C3([0,3,1.2],[0,-12,0],56,t*.2)}],
[12.62,(t,u)=>{R7(t,t<.45?'shock':'scream',0,0);shake=.03;ram.aL.rotation.x=ram.aR.rotation.x=-.5;C3([.2,4.4,18.6-u*1.4],[0,3.7,12.6],40)}],
[13.95,(t,u)=>{F7(t,{h:.85,s:.5});const k=ss(.2,.5,t);nina.face('blank',lerp(-.9,0,Math.round(k*4)/4),0);PT(p2,'#9fc0ff',8,3,4,15,10);C3([.6,3.7,16.4-u*1.2],[.55,3.6,12],32)}],
[15.2,(t,u)=>{F7(t,{h:.75,s:.35});nina.face(tk(t)&&t>.2?'talk':'blank',0,0);som(1.1,5.1,1.2,lerp(.8,1.15,u),.92,t>1.2);move([.9,3.9,19.6],[.9,4.6,17.6],[.6,3.4,8],[1.0,5.6,1.2],u,50)}],
[17.92,'tri1'],
[19.6,(t,u)=>{R7(t,'worry',Math.sin(t*2)*.4,.2);C3([-.3,4.4,17.4-u*.7],[0,3.85,12.6],38)}],
[21.52,(t,u)=>{closet({t,s:3});tapa();ma.face('blank',0,.3);ma.head.rotation.z=-.15;ram.face('fear',.6,.5);C3([.1,4.3,4.4-u*1],[.08,3.7,-2.6],44)}],
[23.72,(t,u,d,g)=>{salon({h:.7,s:.5,l:7});abre(0);tres([-2.2,2.2,0],0,-1.6);[ma,mb,mt].forEach((p,i)=>p.head.rotation.z=Math.sin(t*2+i)*.2);PT(p2,'#ff5a3a',9,0,3,4,14);C3([0,4.6,12-u*2.4],[0,3.9,-2],46)}],
[25.6,(t,u)=>{ptb({h:1.0,s:.8});lin(ram,-.5,-.2,15.2,P,0);ram.aR.rotation.x=.25;ram.aR.rotation.z=-.7;tl7(-.35,2.35,15.95,0,0,.15,lerp(1.3,.95,u),'#2a2a36');mO.visible=true;mO.position.set(.2,2.1,16.02);mO.rotation.set(0,0,-.1);mO.scale.setScalar(.6);lin(real,1.55,-.8,9.2,P,0);lin(nina,2.35,.3,8.6,0,0);nina.face('blank',-.3,0);PT(p2,'#a8dcff',7,-.2,2.6,17.4,8);C3([.9,4.4,22-u*1],[.5,3.0,12],42)}],
[26.92,(t,u)=>{fono({n:'Abuela',h:'3:33',m:[...AB,AU]},t,7.0)}],
[28.82,(t,u)=>{R7(t,'worry',.2,.6);ram.head.rotation.x=.1;ram.head.rotation.z=.1;PT(p2,'#a8dcff',7,.6,3.2,15.4,8);C3([.1,4.4,16.4-u*.4],[0,3.85,12.6],38)}],
[29.62,(t,u)=>{fono({n:'Abuela',h:'3:33',m:[...AB,AU]},t,6.7-u*.4,0,.1)}],
[31.42,(t,u)=>{R7(t,t<.8?'n':'worry',0,.2);PT(p2,'#a8dcff',8,.6,3.2,15.4,8);C3([0,4.2,17.6-u*3.2],[0,3.95,12.6],36)}],
[33.28,(t,u)=>{R7(t,'shock',0,0,{h:1.35});ram.b.position.y=Math.abs(Math.sin(t*9))*.12;PT(p2,'#ffe2a0',14,0,5,16,14);if(t<.2)shake=.08;C3([-.3,4.2,18.2-u*1],[0,3.8,12.6],40,-.06)}],
[34.15,(t,u,d,g)=>{bajo({h:.75,l:0,f:3});otro.reset();lin(otro,0,-20.6,1,0,t);otro.face(tk(t*1.4)?'scream':'grin',0,0);tres([-2.0,2.0],-20.7,-.8);PT(p2,'#ff5a3a',9,0,-15,5,14);C3([0,-16.2,9.6-u*1],[0,-16.9,0],46)}],
[35.82,(t,u)=>{R7(t,'smile',0,-.2,{h:1.25});ram.aL.rotation.z=-.6;ram.aR.rotation.z=.6;vuela(t);PT(p2,'#7fe8ff',14,0,4,16.4,12);C3([0,4.3,20.8-u*.8],[0,3.7,12.6],42)}],
[37.52,(t,u,d,g)=>{bajo({h:.9,l:0,f:3});const k=ss(.2,1.1,t),p=1+Math.sin(t*5)*.05;globo.visible=true;globo.position.set(0,-14.0,2.0);globo.scale.setScalar(ss(0,.25,t)*p*.8);tres([-1.6-k*1.0,1.6+k*1.0,0],-21.6,-.4-k*2.2);[ma,mb,mt].forEach((q,i)=>{q.b.rotation.x=-.28*k;q.aL.rotation.x=q.aR.rotation.x=-1.9*k;q.head.rotation.z=(i-1)*.2*k});PT(p2,'#5dffc0',16,0,-15,4,16);C3([0,-16.0,11.6-u*.9],[0,-16.3,0],50)}],
[40.02,(t,u)=>{const s='Suéltala. No es tu hermana';fono({n:'Mamá',m:[],w:s.slice(Math.max(0,Math.floor(u*28)-21),Math.floor(u*28))},t,6.4,0,-.5);celB.position.x=Math.sin(t*22)*.012}],
[41.72,(t,u)=>{fono({n:'Mamá',w:'',m:[{me:1,l:['Suéltala.'],w:400,k:ss(0,.16,t)}]},t,6.0,0,.5)}],
[42.72,(t,u)=>{fono({n:'Mamá',w:'',m:[{me:1,l:['Suéltala.'],w:400},{me:1,l:['No es tu','hermana.'],w:400,k:ss(0,.16,t)}]},t,5.4,0,.5)}],
[43.95,(t,u)=>{ptb({h:.95,s:.7});lin(real,-.2,0,12,-.35,0);const w=Math.sin(t*95)*.035*(t%.6<.4?1:0);tl7(1.05+w,2.25,13.1,-.1,.1,.12,.95);PT(p2,'#a8dcff',9,1.2,2.4,14.6,7);C3([1.5,3.0,18.4-u*.9],[.85,2.35,12.6],36)}],
[45.25,(t,u)=>{B7(t,{h:.9,s:.6});real.face('n',lerp(-.5,.3,(t*1.3)%1),.75);PT(p2,'#a8dcff',11,.6,3.0,14.6,6);C3([.9,4.0,17.4-u*.5],[.7,3.35,12],34)}],
[46.72,(t,u)=>{B7(t,{h:.9,s:.6});real.face('worry',0,.7);tl7(-.5,3.2,14.05,.12,P,.12,1.05);cal.position.set(-.05,2.75,14.15);PT(p2,'#a8dcff',11,.3,3.4,13.4,6);C3([.1,4.5,20.4-u*.7],[0,2.8,12],40)}],
[48.15,(t,u)=>{M7(t,t<.55?'shock':'closed',0,.4,{h:.95});PT(p2,'#a8dcff',9*(1-u),.6,2.8,15,7);C3([-.2,3.9,16.6-u*.7],[0,3.45,12.4],34)}],
[49.32,(t,u)=>{B7(t,{h:.95,s:.6});real.face('closed');const k=ss(0,.5,t);real.g.position.x=lerp(.85,.7,k);nina.g.position.x=lerp(-.85,-.72,k);cal.position.x=lerp(.5,.0,k);C3([-.4,4.4,21-u*1.6],[0,2.8,12],40)}],
[51.2,(t,u)=>{R7(t,'sad',0,.1,{h:.9,s:.5});C3([0,4.1,16.2-u*.5],[0,3.9,12.6],36)}],
[52.18,(t,u)=>{F7(t,{h:.75,s:.35});nina.face(t<1?'blank':'smile',-.2,0);som(1.1,5.1,1.2,lerp(.7,1.25,u),.92,t>1);PT(p2,'#ff5a3a',5*u,3,4,15,10);move([-.6,4.8,21.6],[.4,4.4,19.4],[.3,3.6,10],[.7,4.2,8],u,46)}],
[54.38,(t,u)=>{F7(t,{h:.8,s:.4});nina.face(t<1.7&&tk(t*.7)?'talk':'grin',-.3,0);nina.head.rotation.z=.2;PT(p2,'#ff5a3a',7,3,4,15,10);C3([.6,3.5,16-u*1],[.5,3.35,12],32)}],
[56.38,(t,u)=>{M7(t,t<1.0?'worry':'talk',0,0,{h:.9,s:.5});C3([.1,3.7,17.2-u*1.4],[0,3.3,12.4],35)}],
[58.65,(t,u)=>{B7(t,{h:1.05});real.face(tk(t)&&t<1.5?'talk':'n',0,0);PT(p2,'#ffe2a0',7,2,4,15,10);C3([.8,4.0,17.8-u*.5],[.45,3.25,12],38)}],
[60.42,(t,u)=>{R7(t,'shock',.2,0);ram.head.rotation.z=.14*ss(0,.3,t);if(t<.15)shake=.06;C3([.1,4.2,17.2-u*.5],[0,3.85,12.6],38)}],
[61.18,(t,u)=>{salon({h:.95,l:9});sala.reloj.children[2].rotation.z=-3.55/12*6.283;sala.reloj.children[3].rotation.z=-33/60*6.283;sala.reloj.seg.rotation.z=-Math.floor(t*3)*.105-1;PT(p2,'#a8c8ff',10,5.6,8,-4,10);C3([5.2,7.7,-2.6-u*1.2],[5.6,7.5,-8.7],42)}],
[62.85,(t,u)=>{F7(t,{h:.9,s:.5});nina.face('blank',0,0);nina.head.rotation.z=-ss(.3,1.1,t)*.5;C3([.5,3.7,17.6-u*.7],[.45,3.5,12],36)}],
[64.55,(t,u)=>{ptb({h:.9,s:.5});lin(nina,0,0,12,0,t);nina.face('n',Math.sin(t*3)*.5,0);tapaN(ss(0,.3,t));mN2.position.set(lerp(2.0,.32,ss(0,.3,t)),2.86,12.98);C3([0,3.7,17-u*.5],[0,3.2,12],36)}],
[65.75,(t,u)=>{ptb({h:.75,s:.35});lin(nina,-.5,0,12,0,t);nina.face('blank');nina.head.rotation.y=Math.sin(t*6)*.35;mN2.visible=true;mN2.position.set(-.2,3.02,12.98);mN2.rotation.set(0,-.12,.06);mN2.scale.setScalar(.6);som(.8+Math.sin(t*6)*.18,4.9,1.2,1.05,.92,1);PT(p2,'#ff5a3a',5,3,4,15,10);C3([.2,4.4,22.4-u*1.4],[.2,3.8,8],44)}],
[68.35,(t,u)=>{M7(t,'firm',-.2,.1);real.head.rotation.y=-.1;C3([-.4,3.8,16.6-u*.5],[0,3.45,12.4],34)}],
[69.42,(t,u)=>{ptb({h:1.2,s:1});lin(real,0,0,11.6,0,t);real.face('firm',0,.3);lin(nina,.1,-.1,14.2,P,t);PT(p2,'#ffd9a0',12,-3,5,15,14);C3([-1.4+u*.6,2.4,20],[0,3.7,11.6],44)}],
[71.02,(t,u)=>{M7(t,tk(t)?'talk':'firm',0,0);C3([.2,3.5,16.8],[0,3.4,12.4],34)}],
[71.88,(t,u)=>{ptb({h:1.1,s:.9});lin(real,-1.25,-1.0,12,.55,t);real.lL.rotation.x=real.lR.rotation.x=1.3;real.face(tk(t)&&t<1.75?'talk':'firm',.4,0);lin(nina,1.15,0,12.4,-.4,t);nina.face(t<.9?'blank':'shock',-.5,0);C3([.1,4.0,22-u*1.4],[0,3.1,12],42)}],
[73.98,'tri2'],
[74.72,(t,u)=>{R7(t,'scream',0,0,{h:1.3});ram.aL.rotation.x=ram.aR.rotation.x=-2.7;shake=.05;C3([0,4.6,19.6-u*1],[0,3.9,12.6],42)}],
[76.0,(t,u,d,g)=>{ptb({h:1.15});hueco(.8,13,.62);const k=t*t*1.2;lin(nina,.8,-k,13,0,t);nina.face('scream',0,-.3);nina.aL.rotation.x=nina.aR.rotation.x=-2.6;lin(real,-1.75,0,11,.35,t);real.face('shock',.5,.3);real.aR.rotation.z=.9;const q=t;tl7(-.55+q*.55,2.7+q*1.1-q*q*2.6,13.4,q*5,q*3,q*4,.9);polvo(t,[0,.12],.8,3.4,13.4);shake=.12*(1-u*.6);PT(p2,'#9fc0ff',10,1,3,16,12);C3([-.2,5.2,22.2-u*.6],[-.1,2.5,12],44)}],
[77.42,(t,u,d,g)=>{ptb({h:.95,s:.6});hueco(0,13,.95);const k=ss(.1,.75,t);lin(nina,0,-1.1,13,0,t);nina.face('scream');nina.g.visible=k<.75;tres([-2.0*k,2.0*k,0],-1.3,12.6);[ma,mb,mt].forEach(p=>{p.g.visible=k>.1;p.g.scale.setScalar(lerp(.6,.95,k));if(p!=mb)p.aL.rotation.z=-2.4+Math.sin(t*12)*.3;if(p!=ma)p.aR.rotation.z=2.4+Math.sin(t*12)*.3});mt.g.position.y+=.9*k;PT(p2,'#ff4a2a',14,0,3,16.5,14);shake=.07;polvo(t,[.1,.3],0,3,13.4);C3([0,4.6,23.4-u*1.4],[0,3.0,12],48)}],
[79.05,(t,u,d,g)=>{hond({c:'#9db0ff',h:1.0,l:12,f:8});pozo.position.y=6;[ma,mb,mt].forEach((p,i)=>{const q=t-[0,.85,1.7][i]+.25;lin(p,[-1.5,1.5,0][i],-6-Math.max(0,q)*5-Math.max(0,q)**2*3,0,0,0);p.g.visible=q>0;p.g.rotation.set(-1.35,0,q*1.2+i);p.face('sombra');p.aL.rotation.x=p.aR.rotation.x=-2.6});const q=Math.max(0,t-1.1);if(q>0)tl7(1.9-q*.4,-3.5-q*4-q*q*2,1.0,-1.2+q*3,q*2,q*2.4,1.5);PT(p2,'#ffd9a0',22,0,2,2,40);tierra(g,0,-4,1,1.8);C3([0,3,1.2],[0,-12,0],56,t*.15)}],
[82.0,(t,u,d,g)=>{coc();espalda(t,g);C3([-1.2,5.4,6.6-u*1.4],[.6,4.2,-3.5],46)}],
[84.3,(t,u)=>{pasillo();C3([0,4.6-u*.4,5.5-u*2.4],[0,-3.5,-14],50)}],
[86.12,(t,u,d,g)=>{ptb({h:1.25,s:1});lin(real,0,0,12,0,t);real.face('firm',0,.2);real.aL.rotation.z=-.55;real.aR.rotation.z=.55;montes.forEach((m,i)=>{m.visible=true;m.position.set((i-1)*2.1,.1,14.6);m.scale.setScalar(.7)});PT(p2,'#ffd9a0',12,-2,5,16,14);C3([.9-u*.8,3.0,21.6-u*1],[0,3.0,12],44)}],
[88.6,(t,u)=>{ptb({h:1.35,s:1.1});lin(real,0,-1.1,12.2,0,t);real.lL.rotation.x=real.lR.rotation.x=1.3;real.face(t<1.4&&tk(t)?'talk':'tender',0,0);PT(p2,'#ffd9a0',9,2,5,16,12);C3([.3,4.1,17.4-u*.6],[0,3.45,12.2],38)}],
[90.5,(t,u)=>{ptb({h:1.3,s:1.1});lin(real,.7,-1.1,11.6,-.1,t);real.lL.rotation.x=real.lR.rotation.x=1.3;real.face(tk(t)&&t<1.4?'talk':'sad',-.2,0);lin(ram,-1.2,-.4,14.6,P-.25,0);PT(p2,'#ffd9a0',9,3,5,15,12);C3([.2,4.5,20-u*.6],[.25,3.0,12],40)}],
[92.9,(t,u)=>{abr6(t,{h:1.45});nina.g.visible=false;ram.g.position.x=-.72;real.g.position.x=.5;ram.g.rotation.y=.12;cal.visible=false;cB.position.set(-1.8,2.6,13.5);real.face('tender');ram.face('tender');real.head.rotation.x=.1;PT(p2,'#ffd9a0',12,0,6,17,14);C3([0,4.8,22-u*1],[0,3.2,12],42)}],
[94.15,(t,u)=>{abr6(t,{h:1.35});nina.g.visible=false;ram.g.position.x=-.72;real.g.position.x=.5;ram.g.rotation.y=.12;cal.visible=false;cB.position.set(-1.8,2.6,13.5);real.face('tender');ram.face('n',Math.sin(t*4)*.8,0);cB.visible=false;C3([-2.6+u*.6,7.6,25-u*.8],[-1.2,2.4,11],44)}],
[95.15,(t,u)=>{abr6(t,{h:1.45});nina.g.visible=false;ram.g.position.x=-.72;real.g.position.x=.5;ram.g.rotation.y=.12;cal.visible=false;cB.position.set(-1.8,2.6,13.5);real.face('tender');ram.face('smile');PT(p2,'#ffd9a0',12,0,6,17,14);C3([-.1,4.9,20.2-u*.5],[-.1,4.1,12],38)}],
[96.72,(t,u)=>{nada();pozo.visible=false;fogc('#1a120c',14,60);HL('#ffe6c0','#6a4a30',2);foto.visible=true;foto.rotation.set(0,Math.sin(t*.8)*.12-.1,lerp(.06,.0,u));C3([lerp(0,.8,u),.4,14-u*3.4],[lerp(0,.9,u),.45,0],42)}],
[98.32,(t,u)=>{const s='¿Cómo está mi tía?';fono({n:'Abuela',m:t<1.9?[AB[2],AU]:[AB[2],AU,{me:1,l:['¿Cómo está','mi tía?'],w:470,k:ss(0,.16,t-1.9)}],w:t<1.9?s.slice(0,Math.floor(t/1.7*19)):''},t,6.8,0,-.1)}],
[100.95,(t,u)=>{R7(t,'n',.1,.6);ram.head.rotation.x=.1;PT(p2,'#a8dcff',9,.6,3.2,15.4,8);C3([.1,4.4,17-u*.6],[0,3.8,12.6],38)}],
[102.0,(t,u)=>{fono({n:'Abuela',e:'escribiendo…',m:[AU,{me:1,l:['¿Cómo está','mi tía?'],w:470}],w:''},t,6.4-u*.5,0,.35)}],
[103.32,(t,u)=>{fono({n:'Abuela',m:[{me:1,l:['¿Cómo está','mi tía?'],w:470},{l:['¿Cuál tía,','mijo?'],w:440,k:ss(0,.14,t)}],w:''},t,5.8,0,.4);if(t<.2)shake=.05}],
[104.62,(t,u)=>{fono({n:'Abuela',m:[{l:['¿Cuál tía,','mijo?'],w:440},{l:['Yo estoy','solita.'],w:420,k:ss(0,.14,t)}],w:''},t,5.4,0,.4)}],
[105.82,(t,u)=>{fono({n:'Abuela',m:[{l:['Yo estoy','solita.'],w:420},{l:['Y yo no mando','audios.'],w:590,k:ss(0,.14,t),c:'#7a1f3c'}],w:''},t,5.0-u*.5,0,.35);if(t<.3)shake=.07}],
[107.68,(t,u)=>{fono({n:'Abuela',mal:1,h:'3:33',m:[{l:['Abrígate mucho'],w:570},{a:1,c:'#4a1020'}]},t,5.6-u*.9,0,.35)}],
[109.65,(t,u,d,g)=>{coc(u>.12?0:1);if(u>.12){HL('#8a5a78','#20121e',.9)}lin(abuela,0,0,2.4,0,0);abuela.face(u>.12?'sombra':'smile');abuela.aR.rotation.x=-2.5;abuela.aR.rotation.z=.25;abuela.head.rotation.z=ss(.3,1.4,t)*.28;telA.visible=true;telA.scale.setScalar(.8);telA.position.set(1.0,4.55,2.7);telA.rotation.set(0,-.4,-.1);PT(p2,u>.12?'#ff4a2a':'#ffe2b0',12,-2,4,7,14);if(t>.27&&t<.5)shake=.1;C3([.2,4.9,8.8-u*1.6],[.05,4.3,2.4],40)}],
[112.0,(t,u)=>{salon({h:.75,s:.5,l:8});abre(1);PT(p2,'#a8c8ff',16,0,7,-14,16);C3([.2,4.7,5-u*3],[0,3.9,-9],46)}],
[113.8,(t,u,d,g)=>{bajo({h:1.05,l:0});lin(tia,0,-21.6,0,0,t);tia.lL.rotation.x=tia.lR.rotation.x=1.3;tia.face('sad',0,-.5);tia.head.rotation.x=-.12;rayo.visible=true;rayo.material.opacity=.2;rayo.position.set(0,-14.5,-.5);PT(p2,'#ffe2a0',12,1.6,-15,5,14);tierra(g,1.2,-15,.6,.3);C3([.1,-15.6,8.4-u*1],[0,-17.6,0],42)}],
[115.02,(t,u)=>{fono({n:'Mamá',e:'en línea',m:[{me:1,l:['Suéltala.'],w:400},{me:1,l:['No es tu','hermana.'],w:400}],w:''},t,7.0,1)}],
[116.75,(t,u)=>{fono({n:'Mamá',e:'escribiendo…',m:[{me:1,l:['Suéltala.'],w:400},{me:1,l:['No es tu','hermana.'],w:400},{l:['. . .'],w:200,k:.9+Math.sin(t*8)*.1}],w:''},t,5.6-u*.4,0,.4)}],
[118.22,(t,u)=>{R7(t,'fear',lerp(0,.9,ss(.3,.7,t)),0,{h:.95});ram.head.rotation.y=ss(.4,.9,t)*.35;PT(p2,'#a8dcff',8,.6,3.2,15.4,8);C3([0,4.2,16.6-u*.4],[0,3.85,12.6],38)}],
[119.25,(t,u)=>{ptb({h:1.15,s:.9});lin(ram,-1.45,0,13,.35,0);ram.face('fear',.9,.2);lin(real,1.35,0,12.2,-.1,t);real.face('tender');C3([.1,4.6,22.8-u*1.2],[0,3.3,12],42)}],
[120.92,(t,u,d,g)=>{ptb({h:.8,s:.5});HL('#a8b0e8','#40304c',1.0);hueco(.4,13,.8);const q=u*1.15;tl7(-.7+q*.9,4.4-q*q*4.1,13.6,-.5+q*.7,q*.8,q*2.2,1.35);cal.visible=true;cal.position.set(-1.5,4.7-u*.2,13.2);cal.rotation.set(0,P,.3);cal.scale.setScalar(.75);PT(p2,'#a8dcff',12,0,4,15.5,9);C3([0,4.8,20.4-u*.6],[-.1,2.4,13],42)}],
[122.92,(t,u,d,g)=>{bajo({h:.4,l:0,f:1});tres([-2.05,2.05,0],-21.2,-.3);[ma,mb,mt].forEach((p,i)=>{p.head.rotation.x=.25;p.head.rotation.z=(i-1)*-.18});tl7(0,-18.6,2.2,-.9,0,0,1.25);PT(p2,'#a8e0ff',9,0,-17.8,3.2,9);PT(p1,'#ff4a2a',5,0,-14,3,12);C3([0,-15.6,10-u*.9],[0,-17.2,0],46)}],
[124.12,(t,u)=>{fono({n:'Mamá',mal:1,e:'en línea',m:[{me:1,l:['No es tu','hermana.'],w:400},{l:['Ya aprendimos','a escribir.'],w:580,k:ss(0,.14,t),c:'#8e1426'}],r:ss(.8,2.0,t)*.95},t,6.6-u*1.1,0,.1);shake=.015+u*.03}],
[126.5,'final'],
[129.1,'mini'],
];
const TRI=(t,n)=>{const h=Math.round(H/3),tb=(f)=>f&&(n==1?t<1.25&&tk(t):t<.5);
 const pan=[()=>{F7(t,{h:.8,s:.4});nina.face(n==1?(tb(1)?'talk':'blank'):'scream',0,0);PT(p2,'#ff5a3a',6,3,4,15,10);C3([.6,3.55,15.6-t*.3],[.6,3.45,12],30)},
  ()=>{bajo({h:.6,l:0,f:2});lin(ma,0,-20,0,.12,0);ma.face('sombra');ma.head.rotation.z=.12;PT(p2,'#ff5a3a',9,0,-15,4,12);C3([0,-15.3,4.6-t*.2],[0,-15.45,0],30)},
  ()=>{salon({h:.7,s:.4,l:6});abre(0);lin(mb,0,0,-3,-.12,0);mb.face('sombra');mb.head.rotation.z=-.12;PT(p2,'#ff5a3a',9,0,4,2,12);C3([0,4.75,1.4-t*.2],[0,4.55,-3],30)}];
 pan.forEach((f,i)=>{reset();VS(H-h*(i+1),h);f();if(n==2){cam.position.y+=Math.sin(t*50+i)*.05}sc.updateMatrixWorld();R.render(sc,cam)});full();cam.updateProjectionMatrix()};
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
const fin=(t,g,mini)=>{for(const k in sets)sets[k].visible=false;fogc('#0a0614',18,60);fondoT.visible=true;fondoT.position.set(0,4.6,-8);HL('#c0b8dc','#5a3040',1.0);PT(p1,'#ff4028',13,-5.5,6,4);PT(p2,'#a8e0ff',11,0,4,6);SP('#fff0dc',1.4,[0,10,16],[0,3.5,0],.4,.8);
 celB.visible=true;celB.chat({n:'Mamá',mal:1,t,m:[{l:mini?['¿Quién te','escribió,','Ram?']:['Ya aprendimos','a escribir.'],w:mini?500:580,c:'#8e1426'}],r:.95});
 if(mini){tres([-2.5,2.5,0],1.3,-2.4);mt.g.position.y=2.6;lin(ram,-1.45,.1,2.6,.3,0);ram.face('shock',.5,-.1);celB.position.set(1.55,3.9,3);celB.rotation.set(0,-.22,-.08);celB.scale.setScalar(2.15);C3([0,5.2,13.8],[0,2.3,0],50);return}
 const k=ss(0,.5,t);tres([-2.4,2.4,0],lerp(-3,1.6,k),-2.6);mt.g.position.y+=1.1*k;[ma,mb,mt].forEach((p,i)=>p.head.rotation.z=Math.sin(t*1.4+i)*.12);celB.position.set(0,2.9+Math.sin(t*2)*.06,2);celB.rotation.set(0,Math.sin(t*1.3)*.12,.03);celB.scale.setScalar(1.75);
 C3([0,5.5,11.6-t*.15],[0,4.5,0],50)};
window.draw=(i,t,d,g)=>{reset();full();const f=SHOTS[i][1],u=cl(t/d);
 if(f=='tri1'||f=='tri2'){TRI(t,f=='tri1'?1:2);return}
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
