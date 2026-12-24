import {T,mat,box,rbox,cyl,sph,tex,group,rnd,cl,ss,lerp,L3} from './libh.js';
import {mkRam,mkMama,mkMano,mkCel} from './ram.js';
import {room,hall,kitchen,ext,nube} from './casa.js';
const Q=new URLSearchParams(location.search),W=+(Q.get('w')||1080),H=Math.round(W*16/9);
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;document.body.style.margin=0;document.body.appendChild(R.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(45,9/16,.1,900);sc.fog=new T.Fog('#0a1024',40,160);sc.background=new T.Color('#0a1024');
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),spot=new T.SpotLight('#fff',0,60,.5,.4,0),p1=new T.PointLight('#fff',0,0,1),p2=new T.PointLight('#fff',0,0,1);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;spot.castShadow=true;spot.shadow.mapSize.set(2048,2048);spot.shadow.bias=-.0008;spot.shadow.normalBias=.02;spot.shadow.camera.near=2;
sc.add(hemi,sun,sun.target,spot,spot.target,p1,p2);
const sets={room,hall,kitchen,ext};sc.add(...Object.values(sets));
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
const SHOTS=[
[0,(t,u,d,g)=>{coc();espalda(t,g);move([3.4,6.6,10.5],[2.2,6.3,5.6],[.3,4.4,-4],[.5,4.5,-4],ss(0,1,u),46)}],
[2.25,(t,u)=>{pasillo();on(ram,0,0,1.6,P+.0,t);ram.g.rotation.y=.25;ram.face(t<.4?'n':'smile',0,-.3);ram.head.rotation.x=.12;ram.aR.rotation.x=-.25;PT(p2,'#ffb050',9,0,.5,4.6);move([1.2,2.6,8.4],[.9,3,6.9],[0,3.5,1.6],[0,3.5,1.6],u,46)}],
[4.35,(t,u)=>{cuarto();on(ram,lerp(8.4,3.4,u),0,3.4,-P/2+.35,t);ram.walk(t,11,.7);ram.face('smile');move([4.6,4.8,15],[1.6,5,14.8],[5.4,3.6,2],[2.2,3.8,1.4],u,46)}],
[5.35,(t,u,d)=>{cuarto();const J=.95,k=ss(J,J+.42,t),op=ss(.55,.9,t)-ss(1.75,1.95,t);room.dL.rotation.y=-op*1.9;room.dR.rotation.y=op*1.9;on(ram,lerp(lerp(3.4,.7,ss(0,.7,t)),.2,k),k*.3,lerp(3.4,-2.4,k),lerp(-P/2+.35,.15,ss(.6,1,t)),t);if(t<.75)ram.walk(t+1,11,.7);if(t>.8){ram.face('shock');pose(ram,{aL_x:-1.2,aR_x:-1.3,aL_z:-.7,aR_z:.7,lL_x:-.8*k,lR_x:-1.1*k});ram.b.rotation.x=-.3*k}on(ma,1.2,0,lerp(-3.4,-.6,ss(.6,.92,t))-3*k,-.2,t);ma.face('worry');pose(ma,{aL_x:-1.6,aR_x:-1.6,aL_z:.2,aR_z:-.2});if(t>.95&&t<1.4)shake=.12;if(t>1.93&&t<2.15)shake=.16;move([1.6,5,14.8],[.1,4.7,11.2],[2.2,3.8,1.4],[0,4,0],ss(.4,1,t),48)}],
[7.3,(t,u,d,g)=>{closet({t});ram.face('shock',.1,-.4);ma.face(t>1.55&&t<2.55?(tk(t)?'talk':'worry'):'worry',-.5,.1);const k=ss(0,.28,t);tapa(lerp(2.6,.42,k));ma.head.rotation.x=.12;if(t>.25&&t<.4)shake=.05;move([.2,4.1,3.9],[.1,3.9,2.9],[.05,3.35,-2.6],[.05,3.5,-2.6],u,46)}],
[10.6,(t,u)=>{closet({t,s:2.6});ram.face('worry',.8,-.8);ram.head.rotation.y=.25;ma.face(t>.1&&t<1.4?(tk(t)?'talk':'worry'):'worry',0,.35);tapa();ma.head.rotation.x=.1;move([-1.1,4.6,1.5],[-.8,4.75,.8],[.1,4.3,-3.4],[.1,4.5,-3.4],u,46)}],
[12.45,(t,u)=>{cuarto();on(ram,1.4,0,6.5,0,t);ram.face(t>.2&&t<.8&&tk(t)?'talk':'smile');ram.aR.rotation.x=-2.7;ram.aR.rotation.z=.35+Math.sin(t*11)*.22;ram.b.position.y=Math.abs(Math.sin(t*7))*.08;PT(p2,'#ffe2bc',6,1.8,6,12);move([1.4,3.7,14.6],[1.4,3.7,12.4],[1.4,3.1,6.5],[1.4,3.3,6.5],ss(0,.6,u),46)}],
[13.55,(t,u)=>{afuera();ext.win.forEach((m,i)=>m.color.set(i==0?'#ffc46a':i==2?'#f0b068':'#1c2c4c'));ext.car.visible=false;move([-7,5,42],[-3,6.4,31],[0,12,-6],[0,11.4,-6],u,60)}],
[15.55,(t,u)=>{pasillo();move([-3.7,5.9,8.6],[-2.6,5.4,8.1],[3.96,5.1,8],[3.96,4.9,8],ss(0,1,u),65);PT(p2,'#ffd9a0',10,1,8,8)}],
[19.7,(t,u)=>{pasillo();on(ram,1.6,0,8,P/2-.15,t);ram.head.rotation.x=-.28;ram.head.rotation.y=0;ram.face('worry',0,-.5);ram.aR.rotation.x=-2.2;ram.aR.rotation.z=-.2;PT(p2,'#ffd9a0',8,2.4,7,10);move([3.3,3.4,13.6],[2.9,3.6,12.6],[2,3.9,8],[2,4,8],u,50);ram.g.rotation.y=.75}],
[21.4,(t,u)=>{pasillo();const y=hall.y0;hall.fondo.visible=hall.sombra.visible=false;HL('#8f98d0','#5a4450',1.3);on(ma,.75,y,-19.2,.05,t);ma.head.rotation.y=0;ma.head.rotation.z=.1*Math.sin(t*1.5);ma.aL.rotation.x=0;on(ram,.5,0,-.1,P,t);ram.head.rotation.x=.3;ram.head.rotation.y=0;ram.face('worry',0,.6);PT(p1,'#ffb050',7,1.2,y+7,-23);PT(p2,'#ffe2b0',9,.8,5.5,-4,16);move([1.9,y+4.4,-25.5],[1.5,y+4.7,-23.8],[.2,y+7.6,-11],[.3,y+8.6,-9],ss(0,1,u),50);if(t>2.1&&t<3)shake=.03}],
[24.5,(t,u)=>{pasillo();on(ram,0,0,1.4,.12,t);ram.face('worry',0,.2);ram.aL.rotation.x=-.7;ram.aL.rotation.z=.35;ram.aR.rotation.x=-.7;ram.aR.rotation.z=-.35;PT(p2,'#ffb050',9,0,.4,4.6);move([.7,3.2,7],[.5,3.5,5.4],[0,3.55,1.4],[0,3.7,1.4],u,46)}],
[26,(t,u,d,g)=>{coc();espalda(t,g);if(t>1&&t<2.1)ma.b.position.y=Math.abs(Math.sin(t*19))*.07;if(t>1&&t<2.1)ma.head.rotation.x=-.18;move([-3.2,5.2,3.4],[-1.6,5.4,1.6],[.4,4.6,-4],[.6,4.8,-4],u,46)}],
[28.25,(t,u,d,g)=>{coc();kitchen.vapor(g);on(ma,.6,0,-3.5,P,t);ma.head.rotation.y=0;ma.aR.rotation.x=-1.1;kitchen.mesa.visible=true;move([.8,7.2,13],[.2,6.4,11.6],[.2,3.6,2.4],[.2,3.9,2.6],u,44)}],
[30.15,(t,u,d,g)=>{closet({t});ram.face('n',0,0);ma.face('tender');abraza();ma.head.rotation.z=.14;ma.head.rotation.x=.12;ram.head.rotation.z=-.06;move([-.7,4.2,3.6],[-.2,4.1,2.9],[.05,3.2,-2.6],[.05,3.3,-2.6],u,46)}],
[33,(t,u,d,g)=>{closet({t,b:6,s:2});ram.face('worry',0,.9);abraza(ss(.3,1.4,t));frio(g,-.3,1.9,-1,2.2,.9);PT(p2,'#7fc8ff',4,-1.5,2.6,.4);move([-.9,2.9,1.9],[-.6,2.6,1.1],[.1,2.2,-1.6],[.1,2.1,-1.6],u,44)}],
[35.15,'split'],
[39.1,(t,u)=>{closet({t,s:4});ram.face(t<.7?'worry':'n',t<.7?0:.5,t<.7?.3:-.6);ma.face('blank');abraza();ram.head.rotation.x=-.08;move([.1,3.4,1.9],[.05,3.35,1.2],[0,2.95,-2.3],[0,3,-2.3],u,46)}],
[42.2,(t,u)=>{cuarto(1);on(chico,.35,0,7.6,.1,t);chico.face('smile',.3,-.5);pose(chico,{aL_x:-2.6,aR_x:-2.6,aL_z:-.3,aR_z:.3});chico.b.position.y=Math.abs(Math.sin(t*8))*.35;on(real,-1.5,-1.3,6.6,.35,t);real.face(tk(t*.8)?'tender':'smile');real.head.rotation.x=.18;real.head.rotation.y=.2;real.aL.rotation.x=-1.2;real.aR.rotation.x=-1.25;real.aR.rotation.z=-.1;move([-.6,3.8,15.4],[-.6,3.6,13.8],[-.65,2.6,7],[-.65,2.8,7],u,46)}],
[46,(t,u)=>{closet({t});ram.face(t>.2&&(t<1.6||t>2.1)&&t<3.6?(tk(t)?'talk':'worry'):'worry',.4,-.8);ram.head.rotation.y=.42;ram.head.rotation.x=-.2;ma.face('blank',-.2,.5);abraza();ma.head.rotation.x=.14;move([.9,3.9,2.7],[.6,3.8,2.2],[.05,3.4,-2.6],[.05,3.4,-2.6],u,46)}],
[50,(t,u)=>{const h=t>2.75;closet({t,s:h?1.6:2.4,h:.75});ram.face('worry',.5,-.8);ram.head.rotation.y=.3;ma.face(t<2.8?'blank':t<3.75?(tk(t)?'talk':'grin'):'grin',0,.15);ma.head.rotation.x=.05;ma.head.rotation.z=ss(.6,2.7,t)*.34;ma.head.rotation.y=0;abraza();move([.1,4.7,1.7],[.1,4.95,.1],[.12,4.5,-3.6],[.15,4.72,-3.6],ss(0,.85,u),46)}],
[54.3,(t,u)=>{closet({t,b:5});ram.face('shock',-.1,0);ma.face('grin',0,.4);ma.head.rotation.z=.3;abraza();shake=.012;move([0,3.2,1.9],[0,3.15,.5],[0,2.95,-2.3],[0,2.95,-2.3],ss(0,.5,u),46)}],
[55.4,(t,u)=>{cuarto();PT(p1,'#ffc070',7,-9.2,5,3.6);const o=ss(.1,.7,t);room.dL.rotation.y=-o*1.05;room.dR.rotation.y=0;on(ram,-1.05,-.2,-.75,.12,t);ram.head.rotation.y=0;ram.face(t>2.1&&t<4.4?(tk(t)?'scream':'worry'):'worry',-.4,.1);ram.aL.rotation.x=-1.3;ram.aL.rotation.z=.1;PT(p2,'#ffd9a8',7,-1.4,4.6,4);move([.1,4.3,8.6],[-.3,4,5.8],[-.9,3.9,-.8],[-1,3.55,-.8],ss(0,.6,u),46)}],
[60,(t,u,d,g)=>{const L=t<1.45?1:t<1.55?0:t<1.66?1:0;coc(L);espalda(t<1.45?t:1.45,g);ma.aR.rotation.x=t<1.45?ma.aR.rotation.x:-.2;move([-1.2,6.4,9],[-.6,6.2,7.4],[.4,4.9,-3],[.4,4.9,-3],u,48)}],
[62.5,(t,u,d,g)=>{coc(0);kitchen.vapor(g);const r=ss(.5,1.9,t);on(ma,.6,0,-3.3,P,t);ma.head.rotation.y=0;ma.g.rotation.y=P-r*P*.98;ma.b.rotation.z=Math.sin(t*2)*.02;ma.face(t<2.05?'blank':'sombra');ma.head.rotation.z=-.3*ss(2,2.6,t);if(t>2.05)PT(p2,'#ff3a20',1.5,.6,5.6,-1.8,7);if(t>2.05&&t<2.3)shake=.05;move([.9,5.4,6.4],[.7,5.2,1.6],[.6,4.4,-3.3],[.6,4.85,-3.3],ss(0,.9,u),46)}],
[66,(t,u)=>{closet({t,b:5});ram.face('fear',0,0);ram.head.rotation.z=Math.sin(t*30)*.012;ma.face('blank',0,.5);abraza();move([.5,3.5,2.6],[.3,3.3,1.5],[0,3.1,-2.4],[0,3,-2.4],u,46)}],
[67.4,(t,u)=>{pasillo(0);HL('#9fabe4','#5a4460',1.75);sun.intensity=.9;hall.izq.forEach(o=>o.visible=false);const st=[2.45,3.25,4.05].map(x=>t-x),n=st.filter(x=>x>0).length,tt=n?st[n-1]:9;const K=n?Math.min(1,tt/.22):1,f=n?n-1+K:0,i0=6-n;ma.reset();ma.g.visible=true;ma.at(0,-hall.A*(8-f),-hall.D*(7.5-f),0);ma.face('blank');ma.head.rotation.y=0;const w=n%2?1:-1;ma.lL.rotation.x=-.75*(w>0?1:0)*(1-K*.55);ma.lR.rotation.x=-.75*(w>0?0:1)*(1-K*.55);ma.aL.rotation.x=w*.5;ma.aR.rotation.x=-w*.5;ma.b.position.y=Math.sin(K*P)*.25;hall.st.forEach((q,i)=>q.position.y=-hall.A*(i+1)-(t<1.9?Math.max(0,Math.sin(t*24+i*2))*.09:(i==7-n&&n?Math.exp(-tt*8)*.2:0)));if(n&&tt<.3)shake=.14*(1-tt/.3);PT(p2,'#9fb8ff',7,-6,2,-7);C3([-17,-3.2+f*.5,-5.2+f*.5],[0,-3.9+f*.7,-8.2+f*.95],33)}],
[72.2,(t,u,d)=>{pasillo(0);HL('#4f66b8','#241c34',.8);sun.intensity=.7;const k=ss(0,1,u);const y=lerp(-6.6,-3.1,k)+Math.sin(t*9)*.05;on(ma,0,y,lerp(-6.4,-2.7,k),0,0);ma.face('sombra');ma.head.rotation.z=.32*Math.sin(t*2.2);PT(p2,'#ff3a20',1.6,0,y+6.2,-.6,9);C3([0,3.4,6.2],[0,1.1,-3],46)}],
[73.75,(t,u,d,g)=>{closet({t,b:6,s:1.6,h:.8});ram.face('fear',.9,.6);ma.face('grin',0,.5);const s=ss(1.25,1.6,t);abraza(s*1.6);ram.b.scale.x=1-s*.05;frio(g,-.3,1.9,-1,1.8,.9);if(t>1.25&&t<1.5)shake=.05;move([-1.2,4.2,3],[-.8,3.8,2.1],[.05,3,-2.4],[.05,2.9,-2.4],u,46)}],
[76.6,(t,u,d,g)=>{closet({t,s:1.2,h:.7});abraza();ma.face('blank',-.3,.8);const v=t>.95&&(t%.5)<.3?Math.sin(t*90)*.03:0;cel.visible=true;cel.pinta(0,0,1);cel.position.set(-.5+v,1.6,-.75);cel.rotation.set(-1.0,.1,.12);cel.scale.setScalar(.62);ram.aL.visible=false;mano2.visible=true;mano2.position.set(-1.0+v,1.25,-.98);mano2.rotation.set(-1,0,-.5);mano2.scale.set(-.62,.62,.62);const l=ss(.95,1.05,t);ram.face(l>.5?'shock':'fear',l>.5?-.2:0,l>.5?.95:.2);ram.head.rotation.x=.16*l;PT(p2,'#e2efff',4.6*l,-.4,2.3,-.4,7);move([-.3,4.2,2.7],[-.2,4.2,2.2],[0,2.8,-2.3],[0,2.7,-2.3],u,46)}],
[78.8,(t,u)=>{telefono(ss(1.72,1.95,t),0,t<1.7,t)}],
[82.15,(t,u)=>{afuera();ext.win.forEach((m,i)=>m.color.set('#141f3a'));ext.car.visible=true;ext.car.position.set(5.2,0,12);ext.car.rotation.y=-.5;on(real,-1.4,0,21,.12,t);real.face(tk(t)?'talk':'smile',-.5,.8);real.head.rotation.x=.14;real.head.rotation.y=-.1;real.aL.rotation.x=-1.25;real.aL.rotation.z=.3;real.g.updateMatrixWorld(true);const v=new T.Vector3(-.85,3.75,2.15);real.g.localToWorld(v);cel2.visible=true;cel2.position.copy(v);cel2.rotation.set(1.0,P+.1,0);cel2.scale.setScalar(.6);PT(p2,'#cfe8ff',4,-1.4,6,25,8);move([-1.2,5.4,31.5],[-1,5.3,30],[-.7,4.6,20],[-.7,4.6,20],u,48)}],
[83.45,(t,u)=>{telefono(1,ss(.05,.25,t),0,t+3)}],
[85.3,(t,u,d,g)=>{closet({t,s:1.4,h:.75});abraza();ma.face('blank',0,.6);ram.face('sad',0,.3);cel.visible=true;cel.pinta(1,1,0);cel.position.set(-.45,1.3,-.85);cel.rotation.set(-1,.1,.1);cel.scale.setScalar(.6);PT(p2,'#e2efff',4.6,-.4,2.3,-.4,7);move([-.2,3.7,2.2],[-.1,3.6,1.3],[0,2.9,-2.3],[0,2.95,-2.3],u,46)}],
[87.5,(t,u,d,g)=>{closet({t,s:1.6,h:.7});abraza();const k=ss(.6,2.6,t);ma.at(lerp(.12,.62,k),lerp(0,-.35,k),lerp(-3.75,-3.1,k));ma.head.rotation.z=.42*k;ma.aL.visible=false;ma.head.rotation.x=.12;ma.face('grin',-.5*k,.4);ram.face('fear',.9*k,-.1);PT(p2,'#e2efff',3.6,-.4,2.3,-.4,7);move([-.3,4,3],[-.1,3.8,2.2],[.1,3.3,-2.5],[.2,3.4,-2.5],u,46)}],
[90.9,'split2'],
[93.9,'final'],
[98.7,'mini'],
];
const fondoT=new T.Mesh(new T.PlaneGeometry(26,26),new T.MeshBasicMaterial({fog:false,map:tex(1024,1024,(c)=>{const g=c.createLinearGradient(230,0,794,0);g.addColorStop(0,'#7a0f1c');g.addColorStop(.47,'#1a0818');g.addColorStop(.53,'#0a0c22');g.addColorStop(1,'#0f3f86');c.fillStyle=g;c.fillRect(0,0,1024,1024);const q=c.createRadialGradient(512,470,120,512,512,560);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(3,2,10,.95)');c.fillStyle=q;c.fillRect(0,0,1024,1024)})}));sc.add(fondoT);
function telefono(a,b,e,t){for(const k in sets)sets[k].visible=false;fogc('#070b18',30,90);HL('#8fb0ff','#33284a',1.6);PT(p1,'#a8dcff',6,0,2,5);cel.visible=true;cel.pinta(a,b,e);cel.position.set(Math.sin(t*1.3)*.03,0,0);cel.rotation.set(-.06,Math.sin(t*.9)*.05,.03);cel.scale.setScalar(2);
 mano2.visible=true;mano2.position.set(1.0,-1.3,-.36);mano2.rotation.set(0,0,-.5);mano2.scale.setScalar(1.35);ram.g.visible=false;const s=1+Math.exp(-t*4)*.05;C3([0,.35,7.2-Math.min(t,3)*.18],[0,.05,0],40)}
const SHn=(sx,p,x)=>{p.g.visible=true;p.at(x,0,0,sx)};
window.KEYS=SHOTS.map(s=>s[0]);
const VS=(y,h)=>{R.setScissorTest(true);R.setViewport(0,y,W,h);R.setScissor(0,y,W,h);cam.aspect=W/h};
const full=()=>{R.setScissorTest(false);R.setViewport(0,0,W,H);cam.aspect=9/16};
const reset=()=>{shake=0;all.forEach(p=>{p.reset();p.g.visible=false;p.aL.visible=p.aR.visible=true;p.head.rotation.set(0,0,0)});const vis=on;[mano,mano2,cel,cel2,fondoT].forEach(o=>o.visible=false);vaho.forEach(o=>o.visible=false);room.ghost(false);room.dL.rotation.y=room.dR.rotation.y=0;room.back.visible=true;hall.back.visible=hall.fondo.visible=hall.sombra.visible=true;hall.izq.forEach(o=>o.visible=true);hall.sombra.scale.setScalar(1);hall.sombra.position.set(0,hall.y0+4.6,-hall.D*hall.N-13.05);hall.st.forEach((s,i)=>s.position.y=-hall.A*(i+1));kitchen.bm.color.set('#ffe6a8');SP('#fff',0,[0,10,10],[0,0,0]);p1.intensity=p2.intensity=0;p1.distance=p2.distance=0;sun.intensity=0;ram.b.scale.x=1;mano.scale.setScalar(1)};
const fin=(t,g,mini)=>{ // las dos mamás y Ram al centro
 for(const k in sets)sets[k].visible=false;fogc('#0a0614',16,60);fondoT.visible=true;fondoT.position.set(0,4.4,-6);HL('#c0b8dc','#5a3040',1.35);sun.intensity=0;PT(p1,'#ff4028',13,-5.5,6,3.5);PT(p2,'#3f9cff',13,5.5,6,3.5);SP('#fff0dc',2.2,[0,10,16],[0,3.5,0],.4,.8);
 const k=mini?1:ss(0,.7,t);on(ma,lerp(-4,-1.62,k),0,-.6,.3,t);on(mb,lerp(4,1.62,k),0,-.6,-.3,t+2);ma.face(mini?'sombra':(t%2.6>2.35?'sombra':'grin'),.2,.1);mb.face('grin',-.2,.1);ma.head.rotation.set(.05,.1,-.14);mb.head.rotation.set(.05,-.1,.14);
 on(ram,0,mini?-.7:lerp(-5,-1.1,ss(.15,.7,t)),2.2,0,t);ram.face(mini?'shock':'fear',Math.sin(t*2.4)>0?.8:-.8,0);if(mini)ram.face('shock',0,-.2);ram.head.rotation.y=0;
 if(mini)C3([0,4.7,8.9],[0,2.35,0],50);else C3([0,4.7,10.2-t*.1],[0,3.0,0],48)};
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
