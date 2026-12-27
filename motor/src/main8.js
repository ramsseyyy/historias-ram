import {T,mat,box,rbox,cyl,sph,tex,group,rnd,cl,ss,lerp,L3} from './libh.js';
import {mkRam,mkMano} from './ram.js';
import {mkTio,mkSenor,mkChaleco,letrero,road,mkTruck,cab,puente,cruz,nieblas} from './carretera.js';
import W0 from '../audio/palabras.json';
const Q=new URLSearchParams(location.search),W=+(Q.get('w')||1080),H=Math.round(W*16/9),P=Math.PI;
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;document.body.style.margin=0;document.body.appendChild(R.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(45,9/16,.1,900);sc.fog=new T.Fog('#0a1024',40,160);sc.background=new T.Color('#0a1024');
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),spot=new T.SpotLight('#fff',0,0,.5,.4,0),p1=new T.PointLight('#fff',0,0,1),p2=new T.PointLight('#fff',0,0,1);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;spot.castShadow=true;spot.shadow.mapSize.set(2048,2048);spot.shadow.bias=-.0008;spot.shadow.normalBias=.03;spot.shadow.camera.near=1;
sc.add(hemi,sun,sun.target,spot,spot.target,p1,p2);
const ram=mkRam(),tio=mkTio(),sr=mkSenor(),chal=mkChaleco(),km=letrero(),tr=mkTruck(),gu=mkTruck('#1a1c24','#23252e','#ffe9b8'),mano=mkMano('#a79a8c','#3b4048'),mT=mkMano('#a96d43','#8c2f2f');
const all=[ram,tio,sr];const objs=[chal,km,tr,gu,mano,mT,road,cab,puente,cruz];sc.add(...all.map(p=>p.g),...objs,...nieblas);
const C3=(p,l,f=45,roll=0)=>{cam.fov=f;cam.updateProjectionMatrix();cam.position.set(...p);cam.lookAt(...l);cam.rotateZ(roll)};
const move=(p,q,l,m,k,f,g)=>C3(L3(p,q,k),L3(l,m,k),g?lerp(f,g,k):f);
const HL=(a,b,i)=>{hemi.color.set(a);hemi.groundColor.set(b);hemi.intensity=i};
const SU=(c,i,p,t=[0,3,0],s=14)=>{sun.color.set(c);sun.intensity=i;sun.position.set(...p);sun.target.position.set(...t);const k=sun.shadow.camera;k.left=k.bottom=-s;k.right=k.top=s;k.near=1;k.far=160;k.updateProjectionMatrix()};
const SP=(c,i,p,t,a=.5,pen=.4)=>{spot.color.set(c);spot.intensity=i;spot.position.set(...p);spot.target.position.set(...t);spot.angle=a;spot.penumbra=pen;spot.visible=i>0};
const PT=(p,c,i,x,y,z,d=0)=>{p.color.set(c);p.intensity=i;p.position.set(x,y,z);p.distance=d};
const fogc=(c,a,b)=>{sc.fog.color.set(c);sc.background.set(c);sc.fog.near=a;sc.fog.far=b};
let shake=0;
const on=(p,x,y,z,r=0,t=0)=>{p.reset();p.g.visible=true;p.at(x,y,z,r);p.idle(t,x);p.head.rotation.y=0;return p};
const habla=(v,g)=>W0.some(w=>(w.voz||'n')==v&&g>=w.start-.02&&g<=w.end+.04)&&(g*8.5)%1<.58;
// niebla: nubes alrededor de un punto
const niebla=(g,x,y,z,sx,sy,sz,s=9,o=.16,n=34,v=1)=>nieblas.slice(0,n).forEach((m,i)=>{const u=(rnd(i)+g*.03*v*(1+rnd(i+2)))%1;m.visible=true;m.position.set(x+(u-.5)*sx,y+(rnd(i+5)-.5)*sy,z+(rnd(i+9)-.5)*sz);m.scale.setScalar(s*(.6+rnd(i+3)));m.material.opacity=o*Math.sin(u*P)*(.6+rnd(i+1)*.6)});
// ---- ambientes ----
const V=22; // velocidad del camino
const camino=(g,o={})=>{road.visible=true;road.position.y=o.y||0;road.scroll(o.d??g*V);fogc('#16213a',o.a??26,o.b??135);HL('#8ea6da','#2c3444',o.h??1.05);SU('#a9bdf0',o.s??.85,[-30,50,-10],[0,2,10],34)};
const faro=(z=0,y=5,i=2.4)=>SP('#fff0c4',i,[0,y,z],[-2,y-4.5,z+34],.62,.6);
const troca=(g,o={})=>{tr.visible=true;tr.position.set(o.x||0,0,o.z||0);tr.rotation.set(0,o.r||0,0);tr.position.y=Math.sin(g*23)*.03;tr.ru.forEach(w=>w.rotation.x=o.q?0:g*V/1.65)};
const cabina=(g,o={})=>{cab.visible=true;camino(g,{y:-4.6,a:18,b:95,...o});HL('#a99fd0','#3d4a48',o.H??1.25);SU('#b9c4ff',o.S??.75,[-9,12,14],[0,3,0],14);PT(p1,'#4dffa8',o.v??3.6,1.9,3.1,2.4,12);PT(p2,o.c2||'#ffb878',o.l??8,0,7.4,4,18);cab.position.y=o.q?0:Math.sin(g*21)*.018;cab.mic.scale.setScalar(1);cab.micEn();cab.vol.visible=!o.sv;cab.cor.forEach(c=>c.visible=!o.pov);cab.vol.rotation.z=o.q?0:Math.sin(g*1.7)*.12};
const gente=(g,o={})=>{on(ram,-1.95,.35,-.35,0,g);on(tio,1.95,0,-.35,0,g+1);tio.aL.rotation.x=tio.aR.rotation.x=-.7;tio.aL.rotation.z=-.12;tio.aR.rotation.z=.12;ram.aL.rotation.x=ram.aR.rotation.x=-.3;ram.face('n');tio.face('firm')};
const juntos=(x=1.5)=>{ram.g.position.x=-x;tio.g.position.x=x+.05};
const atras=(k=1,x=0)=>{on(sr,x,.45,-4.0+k*.5,0,0);sr.face('blank');sr.aL.visible=sr.aR.visible=false};
const parado=(g,x=-9.2,z=0,r=.35)=>{on(sr,x,0,z,r,g);sr.face('blank');sr.aR.rotation.x=-2.75+Math.sin(g*4.6)*.35;sr.aR.rotation.z=.1+Math.sin(g*4.6)*.3};
const letra=(x=-12.2,z=3,r=0,s=1.15)=>{km.visible=true;km.position.set(x,0,z);km.rotation.set(0,r,0);km.scale.setScalar(s)};
const abismo=(g,o={})=>{tr.haz.forEach(h=>h.material.opacity=.025);puente.visible=true;fogc('#131c33',o.a??40,o.b??150);HL('#93a9e0','#30303e',o.h??1.2);SU('#b3c4f5',o.s??1.1,[-34,46,30],[0,-2,4],40)};
const pasa=(t,d,z0,z1,x,g,ex=.0)=>{const u=t/d,z=lerp(z0,z1,u*u*.5+u*.5);camino(0,{h:.8,s:.5,d:0});parado(g,-6.6,0,0);sr.g.rotation.y=Math.atan2(x+6.6,z);letra(-11.4,-6,.2,1.2);SP('#fff2cc',3.4,[0,5,z+4],[-7,3.4,0],.42,.7);niebla(g,-4,3,-6,30,8,14,9,.13);C3([x,4.6,z],[-6.6+u*.4,4.5,0],50-u*8,(u-.5)*.08)};
const cerca=(p,g,x,y,z,o={})=>{};
const SHOTS=[
[0,(t,u,d,g)=>{pasa(t,d,24,8,-1.5,g);sr.face('blank')}],
[.72,(t,u,d,g)=>{pasa(t,d,18,5.4,-3,g+1);sr.face('blank')}],
[1.4,(t,u,d,g)=>{pasa(t,d,10,3.3,-5.4,g);sr.aR.visible=false;sr.head.rotation.z=.12+u*.12;sr.face('blank');if(t<.2)shake=.06}],
[2.25,(t,u,d,g)=>{cabina(g);gente(g);ram.face('shock',0,0);tio.g.visible=false;ram.head.rotation.y=-.1;move([-1.5,5,4.9],[-1.65,4.8,3.4],[-1.95,4.2,-.3],[-1.95,4.2,-.3],ss(0,1,u),46)}],
[4.05,(t,u,d,g)=>{cabina(g,{H:1.5,l:12});gente(g);juntos();ram.face('smile');tio.face('n',.1,0);ram.aR.rotation.x=0;ram.aL.rotation.x=0;const k=ss(.3,.7,t);ram.aR.rotation.z=.1+k*2.3+Math.sin(t*11)*.22*k;move([0,5.6,10.8],[0,5.3,9.6],[0,4.1,0],[0,4.1,0],u,60)}],
[6.25,(t,u,d,g)=>{camino(g);troca(g);faro();niebla(g,0,4,20,60,8,40,12,.12);move([-13,3,26],[-8,3.4,20],[0,5.6,-6],[0,5.8,-6],u,48)}],
[8.8,(t,u,d,g)=>{cabina(g,{sv:1});cab.tab(.45,'2:00',1);C3([.95,3.9-u*.1,-.35+u*.5],[.95,2.72,2.7],54)}],
[10.35,(t,u,d,g)=>{cabina(g,{pov:1,b:60});SP('#fff0c4',2.2,[0,1,6],[-1,-5,36],.7,.6);niebla(g,0,1,30,50,12,30,14,.32,34,3);on(ram,-2.5,.35,1.6,0,g);on(tio,2.5,0,1.6,0,g);tio.aL.rotation.x=tio.aR.rotation.x=-1.1;C3([0,5.9,-1.9+u*.4],[0,4.1,8],58)}],
[12,(t,u,d,g)=>{cabina(g);gente(g);tio.g.visible=false;ram.face('worry',-.7,0);ram.head.rotation.y=-.3;ram.b.rotation.x=.08;C3([-2.5,4.9,3.9-u*.3],[-1.95,4.2,-.3],46)}],
[12.7,(t,u,d,g)=>{camino(0,{d:0,b:110});parado(g,-7.2,0,.1);letra(-11.2,-3,.1);const z=lerp(34,17,u);SP('#fff2cc',3.2,[0,5,z+3],[-7,3,0],.4,.7);niebla(g,-3,3,-4,44,9,20,11,.16);C3([-2.2,4.7,z],[-6.6,3.9,0],40)}],
[14.8,(t,u,d,g)=>{camino(0,{d:0});letra(-9.5,-1,0,1.25);parado(g,-6.4,.4,.2);SP('#fff2cc',3,[0,6,22],[-8,5,0],.45,.7);niebla(g,-6,4,-7,40,10,10,10,.16);move([-8.6,7.4,10],[-7.6,6.2,11.5],[-9.4,8,0],[-7.7,5.1,0],ss(.2,1,u),46)}],
[16.4,(t,u,d,g)=>{camino(0,{d:0});parado(g,-6.6,0,.12);SP('#fff2cc',3.3,[-1,5,20],[-6.6,3.5,0],.4,.7);niebla(g,-6,3,-8,36,9,10,10,.17);move([-5.6,1.5,8.2],[-5.9,1.7,7],[-6.6,4.7,0],[-6.6,4.9,0],u,50)}],
[18.2,(t,u,d,g)=>{cabina(g);gente(g);ram.g.visible=false;tio.head.rotation.y=-.12;tio.face(habla('tio',g)?'talk':'firm',-.45,0);move([1.4,4.9,4.4],[1.55,4.8,3.7],[1.95,4.55,-.3],[1.95,4.6,-.3],u,46)}],
[20.05,(t,u,d,g)=>{const z=lerp(-26,30,u);camino(g,{b:120});troca(g,{x:4.6,z,q:0});parado(g,-7,6,P*.72);sr.aR.rotation.x=lerp(-2.7,-.2,ss(.55,.8,u));SP('#fff0c4',2.4,[2,5,z],[-5,1,z+30],.6,.6);niebla(g,0,3,10,50,8,30,11,.13);C3([-11.6,5.9,14.5],[-3.4,4.3,2],52,.02)}],
[22.2,(t,u,d,g)=>{cabina(g);gente(g);juntos();const s=t<1.5;ram.face(s?'closed':'shock',s?0:-.4,0);ram.head.rotation.z=s?.14+Math.sin(t*2)*.03:0;ram.head.rotation.x=s?.1:0;tio.face('firm');cab.tab(.5,'2:10');if(t>1.5&&t<1.7)shake=.03;move([-.3,5.5,9.6],[-.7,5.1,6.8],[0,4.1,0],[-1.1,4.1,0],ss(.3,1,u),60)}],
[24.65,(t,u,d,g)=>{camino(0,{d:0});parado(g,-6.6,0,0);SP('#fff2cc',3.3,[-3,5,16],[-6.6,3,0],.4,.7);niebla(g,-6,3,-7,30,9,8,9,.16);move([-6.2,3.5,5.3],[-6.3,3.7,4.6],[-6.6,3.1,0],[-6.6,3.3,0],u,46)}],
[26,(t,u,d,g)=>{camino(0,{d:0});parado(g,-6.6,0,.1);SP('#fff2cc',3.3,[-3,5,16],[-6.6,5,0],.4,.7);niebla(g,-6,6,-7,30,9,8,9,.16);C3([-7.4,6,7.4-u*.5],[-7.3,5.6,0],46,-.06)}],
[27.25,(t,u,d,g)=>{camino(0,{d:0});letra(-9.5,0,.1,1.25);SP('#fff2cc',3,[-4,7,20],[-9.5,7,0],.4,.7);niebla(g,-9,6,-6,40,10,8,10,.17);move([-9.2,6.6,14],[-9.3,7.6,8.6],[-9.4,7.4,0],[-9.4,8.1,0],ss(0,.9,u),46)}],
[28.95,(t,u,d,g)=>{camino(0,{d:0});letra(-9.5,0,0,1.25);SP('#fff2cc',3.4,[-6,7,16],[-9.5,8,0],.4,.7);if(t<.15)shake=.05;C3([-9.5,8.2,5.8-u*.7],[-9.45,8.2,0],52,.05)}],
[30.4,(t,u,d,g)=>{cabina(g);gente(g);ram.head.rotation.y=.38;ram.face((t>.05&&t<2.55&&(g*8.5)%1<.55&&!(t>.6&&t<.8))?'talk':'worry',.6,-.1);tio.face('firm',0,0);move([-1.5,5,6.6],[-1.2,4.9,5.3],[-1.1,4.2,0],[-.9,4.2,0],u,46)}],
[33.05,(t,u,d,g)=>{cabina(g);gente(g);ram.g.visible=false;tio.face('worry',t>.8?-.6:0,.1);gota(1.55,5.05-t*.18,.42);C3([3.0-u*.4,4.9,3.5],[1.95,4.6,-.3],44)}],
[34.45,(t,u,d,g)=>{cabina(g,{sv:1});cab.tab(.5,'2:10',t<.72);mT.visible=true;mT.position.set(lerp(-.7,.35,ss(0,.7,t)),2.35,2.2);mT.rotation.set(0,P,.15);mT.scale.setScalar(.6);mT.rotation.set(-.2,P*.98,-.1);C3([.75,3.9,-.4],[.85,2.65,2.7],56)}],
[35.75,(t,u,d,g)=>{cabina(g,{l:4,pov:1});cab.pinta(t>1.2?.35:0,0,g);PT(p2,'#ffb25a',7,0,7,-.5,9);move([.4,6.2,-2.0],[.1,6.9,-1.3],[-.1,7.4,2.6],[-.2,7.45,2.6],ss(0,1,u),56)}],
[38.2,(t,u,d,g)=>{cabina(g,{l:4});cab.pinta(habla('radio',g)?1:.35,0,g);PT(p2,'#ff9a4a',9,0,7,-.5,9);if(habla('radio',g))shake=.012;C3([-.25+u*.3,7.1,-1.2+u*.3],[-.2,7.5,2.6],56,-.04)}],
[41,(t,u,d,g)=>{cabina(g,{c2:'#ff9a4a',l:12});cab.pinta(1,0,g);gente(g);juntos();ram.face('worry',.4,-.8);tio.face('n',-.4,-.8);[ram,tio].forEach(p=>p.head.rotation.x=-.12);move([.2,5.7,8.8],[.1,5.4,7.6],[0,4.3,0],[0,4.4,0],u,60)}],
[43.4,(t,u,d,g)=>{cabina(g*1.6,{sv:1});cab.tab(.5+u*.42,'2:12',0);shake=.02;C3([2.9,3.5,.9-u*.3],[2.95,2.8,2.7],54,.08)}],
[44.5,(t,u,d,g)=>{camino(g*1.7);troca(g*1.7,{r:.16*Math.sin(u*P)+.1});tr.rotation.z=-.07;faro();niebla(g,0,3,14,50,8,30,11,.14,34,4);shake=.03;C3([9.5-u*4,1.6,18],[0,6,-6],58,.12)}],
[45.25,(t,u,d,g)=>{cabina(g*1.7,{pov:1,b:44});SP('#fff0c4',2.4,[0,1,6],[-1,-5,36],.7,.6);niebla(g*2,0,1,26,46,14,24,14,.5,34,5);on(tio,2.5,0,1.6,0,g);tio.aL.rotation.x=tio.aR.rotation.x=-1.1;on(ram,-2.5,.35,1.6,0,g);shake=.03;C3([0,5.9,-1.7],[0,4.1,8],58)}],
[46.15,(t,u,d,g)=>{camino(g*1.7,{b:170});troca(g*1.7);faro();niebla(g,0,8,20,70,6,60,14,.12,34,4);C3([-3,30,34-u*4],[0,0,2],50)}],
[46.8,(t,u,d,g)=>{camino(0,{d:0});letra(-9.5,0,0,1.25);const z=lerp(20,7.4,ss(0,.55,u));SP('#fff2cc',3.2,[-6,7,z+8],[-9.5,8,0],.42,.7);niebla(g,-9,6,-6,40,10,8,10,.17);C3([-8.6,7.4,z],[-9.45,8,0],50,-.05)}],
[48.8,(t,u,d,g)=>{camino(0,{d:0,b:110});letra(-11.2,-3,.1);const z=lerp(34,19,u);SP('#fff2cc',3.2,[0,5,z+3],[-7,3,0],.4,.7);niebla(g,-3,3,-4,44,9,20,11,.18);C3([-2.2,4.7,z],[-6.6,3.9,0],40)}],
[50.35,(t,u,d,g)=>{cabina(g);gente(g);tio.g.visible=false;ram.face('shock',-.6,0);ram.head.rotation.y=-.3;C3([-2.7,4.9,4.2-u*.5],[-1.95,4.2,-.3],46)}],
[51.75,(t,u,d,g)=>{cabina(g,{H:1.4});gente(g);juntos();ram.face((t*3.2)%1<.5?'smile':'tender');ram.b.position.y=Math.abs(Math.sin(t*10))*.05;tio.face('n',-.5,0);move([-.4,5.3,7.8],[-.6,5.1,6.8],[-.6,4.2,0],[-.6,4.2,0],u,60)}],
[53.75,(t,u,d,g)=>{cabina(g,{H:lerp(1.2,.8,u),l:lerp(8,3,u)});gente(g);juntos();ram.face(t<1.4?'n':'worry',t<1.4?0:.6,0);tio.face('firm',t>1.7?-.6:0,0);cab.cor[0].children.forEach((f,i)=>f.position.z=(i%2)*.14+Math.max(0,t-1.5)*.12*Math.sin(g*7+i));PT(p2,'#b9c8ff',lerp(4,11,u),0,6.5,2.6,12);move([0,5.7,9.8],[0,5,5.1],[0,4.2,0],[0,4.6,-2.3],ss(0,1,u),60)}],
[56.35,(t,u,d,g)=>{cabina(g,{H:.75,l:0});const k=ss(.35,1.6,t);cab.abre(k*.55);cab.cor.forEach((c,j)=>c.children.forEach((f,i)=>f.position.z=(i%2)*.14+.12*Math.sin(g*9+i+j)));PT(p2,'#aebfff',8,.6,5.6,.6,9);if(k>.45){atras(.2);sr.face('blank',0,0)}mano.visible=true;mano.position.set(lerp(-.2,.62,k),4.6,-1.95);mano.rotation.set(0,P,0);mano.scale.setScalar(.62);mano.visible=k<.9&&t>.2&&false;C3([.25,4.9,2.9-u*.7],[0,4.7,-2.4],46)}],
[58.05,(t,u,d,g)=>{cabina(g,{H:.95,l:5});gente(g);juntos();cab.abre(1);atras(1.6);sr.face(habla('senor',g)?'talk':'blank');ram.face('shock',0,0);tio.face('shock',0,0);PT(p2,'#c4d2ff',11,0,6.8,2.4,14);if(t<.3)shake=.12*(1-t/.3);move([0,5.5,8.4],[0,5.4,7.2],[0,4.5,-1],[0,4.6,-1],u,60)}],
[60.35,(t,u,d,g)=>{cabina(g,{H:.9,l:0,v:.8});cab.abre(1);atras(1.8);sr.face(habla('senor',g)?'talk':'blank',0,0);sr.head.rotation.z=.06;PT(p2,'#c4d2ff',9,-1.2,6,1.6,12);move([.3,5,2.4],[.15,5,1.5],[0,4.95,-3],[0,5.05,-3],u,42)}],
[62.6,(t,u,d,g)=>{cabina(g,{H:.95,l:4});gente(g);tio.g.visible=false;cab.abre(1);atras(1.8,.15);sr.face('blank',-.4,.1);ram.face('fear',t>.9?.75:0,0);ram.head.rotation.z=Math.sin(t*34)*.012;PT(p2,'#c4d2ff',9,-1.5,6.2,2.6,12);move([-1.5,4.8,5.4],[-1.3,4.75,4.4],[-1.2,4.35,-.6],[-1.1,4.4,-.6],u,46)}],
[64.25,(t,u,d,g)=>{espejo(t,g);move([0,5.1,7.1],[0,5.05,6.5],[0,5,0],[0,5,0],u,75)}],
[66.6,(t,u,d,g)=>{cabina(g,{H:1,l:4,v:1.5});gente(g);ram.g.visible=false;cab.abre(1);atras(1.5,-.1);tio.face(habla('tio',g)?'talk':'fear',-.3,-.2);tio.b.position.x=Math.sin(t*32)*.012;sr.face('blank',.4,.1);gota(1.5,5.1-(t%1.5)*.3,.42);PT(p2,'#ffd0a0',9,3,6,3,12);move([1.3,5,5.3],[1.15,4.9,4.5],[1.35,4.6,-.6],[1.35,4.6,-.6],u,46)}],
[69.6,(t,u,d,g)=>{cabina(g,{H:.9,l:0,v:.8});cab.abre(1);atras(1.9);sr.face(habla('senor',g)?'talk':'firm',0,.1);PT(p2,'#c4d2ff',9,1.4,6,1.4,12);move([-.4,4.9,1.9],[-.3,4.9,1.3],[0,5,-3],[0,5,-3],u,42)}],
[71.7,(t,u,d,g)=>{const n=Math.min(2,Math.floor(u*3)),v=u*3-n;camino(0,{d:0,b:190,h:1.2});letra(-14.5,0,P/2*.0,1.7);km.rotation.x=-.75;on(sr,-10.5,0,3,.3,g);sr.g.scale.setScalar(1.5);troca(g,{x:-1,z:lerp(-24,40,v)});SP('#fff0c4',2.6,[-1,6,lerp(-24,40,v)],[-3,0,lerp(-24,40,v)+30],.6,.6);niebla(g,0,6,8,70,6,60,14,.12);if(v<.07)PT(p2,'#ffffff',60,0,20,20,0);C3([-6,33,34],[-5,0,2],52,.05*n)}],
[74,(t,u,d,g)=>{cabina(g,{H:.9,l:0});gente(g);juntos();cab.abre(1);atras(1.8);sr.face(habla('senor',g)?'talk':'sad',0,.1);ram.face('worry',.7,-.3);tio.face('worry',-.7,-.3);PT(p2,'#d2dcff',10,0,6.6,2,13);move([0,5.6,7.6],[0,5.4,6.6],[0,4.7,-1],[0,4.7,-1],u,60)}],
[75.65,(t,u,d,g)=>{cabina(g,{H:1,l:3});cab.abre(1);gente(g);juntos();atras(1.8);sr.aR.visible=true;sr.aR.rotation.x=-1.5*ss(.1,.7,t);sr.aR.position.y=3.4;sr.aR.rotation.z=.02;sr.aR.position.x=0;sr.face(habla('senor',g)?'talk':'firm');juntos(1.75);ram.face('worry',0,0);tio.face('worry',0,0);PT(p2,'#d2dcff',10,0,6.8,2.6,14);C3([.15,6.2,6.8-u*.8],[0,4.9,-1.4],60)}],
[77.55,(t,u,d,g)=>{abismo(g,{h:1.9,s:1.7,b:300});SP('#fff3cf',2,[0,14,-20],[0,-3,20],.6,.7);niebla(g,0,-16,24,90,10,40,18,.2);move([-15,15,-26],[-11,19,-24],[1,-2,14],[1,-3,18],u,56)}],
[78.95,(t,u,d,g)=>{cabina(g*1.7,{H:1.2});gente(g);juntos();cab.abre(1);const k=Math.exp(-t*2.2);tio.face('scream');ram.face('scream');[ram,tio].forEach((p,i)=>{p.b.rotation.x=.28*ss(0,.25,t)+.05*Math.sin(t*30);p.aL.rotation.x=p.aR.rotation.x=i?-1.5:-1.9});shake=.13;C3([0,5.4,8.2-ss(0,.3,t)*1.6],[0,4.2,0],64,Math.sin(t*9)*.05)}],
[80.4,(t,u,d,g)=>{camino(0,{d:g*V*(1-u*.5)});troca(0,{q:1});tr.position.x=.4*Math.sin(t*20)*.2;SP('#ffd8a8',2.4,[-14,6,8],[-3,1,-4],.6,.6);niebla(g*3,-5.5,1.6,-7,7,2.6,10,4.6,.5,34,6);chispas(g,-4.2,.3,-3);shake=.09;C3([-9.5,2.0,4.5],[-3,1.9,-5],50,-.06)}],
[81.65,(t,u,d,g)=>{abismo(g);const z=lerp(-15,-1.7,1-Math.pow(1-cl(t/.95),2.4));troca(0,{z,q:t>.9});tr.rotation.x=.035*(1-ss(.95,1.35,t));SP('#fff0c4',2.2,[4,2,22],[0,5,-6],.5,.6);niebla(g*2,0,1.4,z-8,16,3,16,6,.3,20,3);shake=t<1?.07:.01;C3([5.4,-1.6,17],[0,4,-3],54,.03)}],
[83.05,(t,u,d,g)=>{abismo(g,{h:1.4,b:260});troca(0,{z:-1.7,q:1});SP('#fff3cf',3.4,[0,5,-1],[0,-8,44],.55,.6);niebla(g,0,-12,26,60,10,40,15,.26);piedras(t,0,0,.8);move([-7,21,-31],[-5,21,-26],[0,2,8],[0,-3,14],ss(0,1,u),54)}],
[85.2,(t,u,d,g)=>{abismo(g,{b:300,h:1.5});troca(0,{z:-1.7,q:1});SP('#fff3cf',2.6,[0,5,-1],[0,-4,44],.5,.6);niebla(g,6,-16,22,70,12,40,18,.26);piedras(t+.6,0,0,.8);move([36,9,34],[31,8,31],[0,-1,5],[0,0,6],u,64)}],
[87,(t,u,d,g)=>{abismo(g);troca(0,{z:-1.4,q:1});tr.ru.forEach(w=>w.position.z==-3&&(w.position.z=-1.9));SP('#ffe0b0',3,[-15,8,10],[-3,0,-2],.4,.6);piedras(t,-4.4,0,.25,1);niebla(g,-4,-9,6,30,8,14,10,.25);if(t<.2)shake=.05;move([-10.5,1.4,5.5],[-9.4,3.2,5.8],[-3.4,.6,-2.2],[-3.4,-.8,-.6],ss(0,1,u),48)}],
[89.8,(t,u,d,g)=>{cabina(0,{H:1.3,l:9,q:1,v:.8});cab.abre(1);atras(1.9);sr.face('tender');sr.head.rotation.x=.06*Math.sin(t*2.6);PT(p2,'#ffd9a0',11,1.5,6,1.8,13);move([.3,5,2.2],[.1,5,1.6],[0,4.95,-3],[0,5,-3],u,42)}],
[91.6,(t,u,d,g)=>{cabina(0,{H:1.35,l:10,q:1});gente(g);tio.g.visible=false;cab.abre(1);atras(1.6,.3);sr.face('tender',-.3,.1);ram.face(t<.8?'worry':'smile',.2,0);PT(p2,'#ffd9a0',10,-1,6,3,14);move([-1.4,4.9,5.6],[-1.3,4.8,4.8],[-1.1,4.3,-.6],[-1.1,4.3,-.6],u,46)}],
[93.05,(t,u,d,g)=>{cabina(0,{H:1.2,l:8,q:1});cab.abre(1);gente(g);tio.g.visible=false;const k=ss(.1,.8,t);ram.head.rotation.y=k*2.3;ram.b.rotation.y=k*.7;ram.face('smile');C3([-1.4+u*.5,5.1,5.4],[-1.4,4.3,-.6],46)}],
[94.55,(t,u,d,g)=>{cabina(0,{H:1.05,l:0,q:1});cab.abre(1);chaleco(0,2.62,-4.9);PT(p2,'#c4d2ff',9,.8,6.4,-1.2,12);move([0,5.8,.8],[0,5.1,-1.4],[0,3.9,-5],[0,3,-5],ss(0,1,u),52)}],
[97.05,(t,u,d,g)=>{cabina(0,{H:1.05,l:0,q:1});cab.abre(1);chaleco(0,2.62,-4.9);PT(p2,'#ffe2b8',7,-1.4,5.6,-3.4,9);niebla(g,0,3.8,-4.8,3,1.4,2,1.0,.22,16,1);move([1.5,4.9,-3],[-.4,4.7,-3],[0,2.9,-4.9],[0,2.9,-4.9],u,50)}],
[98.8,(t,u,d,g)=>{cabina(0,{H:1.15,q:1});gente(g);ram.g.visible=false;const k=ss(.2,1,t);tio.face('firm',lerp(-.6,0,k),lerp(-.7,0,k));micro(k);move([.9,5.3,6],[1.2,5.1,4.9],[1.5,4.9,0],[1.7,4.6,0],u,46)}],
[100.8,(t,u,d,g)=>{cabina(0,{H:1.15,q:1,c2:'#ff8a5a',l:11});gente(g);ram.g.visible=false;tio.face(habla('tio',g)?'scream':'firm',0,0);tio.head.rotation.z=Math.sin(t*9)*.04;micro(1);shake=habla('tio',g)?.03:0;C3([1.75,4.8,4.3-u*.4],[1.8,4.55,0],46,.05)}],
[102.75,(t,u,d,g)=>{cabina(0,{H:1.1,q:1,c2:'#ff8a5a',l:10});gente(g);juntos();cab.mic.visible=cab.cable.visible=false;tio.face(habla('tio',g)?'scream':'worry',0,0);ram.face('worry',.7,0);ram.head.rotation.y=.35;move([-.3,5.5,8.4],[0,5.3,7.4],[.2,4.3,0],[.2,4.3,0],u,60)}],
[104.7,(t,u,d,g)=>{cabina(0,{H:.8,l:0,q:1});cab.pinta(.05,0,g);PT(p2,'#ffb25a',6,0,7,-.5,8);C3([.2,7.0,-1.3+u*.3],[-.2,7.5,2.6],56,.03)}],
[105.75,(t,u,d,g)=>{cabina(0,{H:1.05,q:1,l:4});gente(g);ram.g.visible=false;tio.face('shock');palido(ss(.3,1.2,t));micro(1,-1.2*ss(.4,1.3,t));PT(p2,'#cfdcff',9*ss(0,1,t),.2,6,4,14);move([1.3,5,5],[1.6,4.8,3.2],[1.95,4.5,0],[1.95,4.6,0],ss(0,1,u),46)}],
[107.75,(t,u,d,g)=>{cabina(0,{H:.95,q:1,l:4});gente(g);juntos();palido(1);tio.face('fear',-.2,.5);ram.face('worry',.7,0);ram.head.rotation.y=.45;PT(p2,'#cfdcff',8,0,6.4,5,14);move([0,5.5,9],[0,5.3,8],[0,4.2,0],[0,4.2,0],u,60)}],
[109.75,(t,u,d,g)=>{cabina(0,{H:.9,q:1,l:0});gente(g);ram.g.visible=false;palido(1);tio.head.rotation.y=-.28;tio.face(habla('tio',g)?'talk':'fear',-.6,0);PT(p2,'#cfdcff',8,.2,5.6,3.6,13);move([1.1,4.8,3.8],[1.3,4.75,3.1],[1.9,4.55,-.2],[1.9,4.6,-.2],u,44)}],
[111.45,(t,u,d,g)=>{camino(0,{d:0,h:.75});cruz.visible=true;cruz.position.set(-16,0,0);cruz.rotation.y=.15;PT(p1,'#ffb04a',14,-15.8,2.2,2.6,14);niebla(g,-16,3,-6,30,8,8,9,.2);if(t<.15)shake=.05;move([-14.6,3.1,8.6],[-15.2,3,6.6],[-16,2.9,0],[-16,2.8,0],u,46)}],
[113.5,(t,u,d,g)=>{camino(0,{d:0,b:150,h:.95});troca(0,{q:1});guero(-118,0);niebla(g,-8,4,-55,50,9,50,14,.2);PT(p2,'#aebfff',14,-12,8,-12,40);move([-14,6.4,6],[-12.6,6,2],[-6,5,-40],[-7,4.6,-50],u,48)}],
[116.05,(t,u,d,g)=>{camino(0,{d:0,a:14,b:120,h:.55,s:.3});troca(0,{q:1});tr.position.x=7;guero(-86,t>.15?(t<.32?.5:t<.42?.1:1):0);niebla(g,-6,4,-62,50,9,30,14,.05);if(t>.42&&t<.6)shake=.05;C3([-9,5.2,-46+u*-2],[-3,4.4,-88],44)}],
[118,(t,u,d,g)=>{cabina(0,{H:.7,l:0,q:1});cab.pinta(habla('radio',g)?1:.5,1,g);PT(p2,'#ff3a20',11,0,7,-.4,9);C3([-.15,7.2,-1.2+u*.5],[-.2,7.5,2.6],56,-.03)}],
[119.2,(t,u,d,g)=>{cabina(0,{H:.8,l:0,q:1});gente(g);juntos();cab.abre(0);palido(.7);ram.face('fear',0,0);tio.face('fear',0,0);const k=ss(0,1,u);PT(p2,'#ffe9b8',4+k*16,-3.4,6.6,-1.2,16);PT(p1,'#ff3a20',9,0,6.6,3.4,14);cab.pinta(1,1,g);[ram,tio].forEach((p,i)=>p.b.position.x=Math.sin(t*36+i)*.015);move([0,5.5,8.6],[0,5.2,6.6],[0,4.2,0],[0,4.2,0],u,60)}],
[120.35,(t,u,d,g)=>{camino(0,{d:0,b:190,a:10,h:.5,s:.3});guero(lerp(-60,-15,u*u*.6+u*.4),1,0);niebla(g,0,3,-34,50,8,30,13,.06);shake=.02+u*.07;C3([0,4.4,6],[0,4.9,-20],46)}],
[121.35,'final'],
[124.6,'mini'],
];
// ---- piezas de apoyo ----
const got=sph(.07,new T.MeshBasicMaterial({color:'#bfe6ff'}),0,0,0,sc);const gota=(x,y,z)=>{got.visible=true;got.position.set(x,y,z);got.scale.set(1,1.5,.6)};
const pal=[];tio.g.traverse(o=>{if(o.isMesh&&o.material.color&&o.material.color.getHexString()=='a96d43')pal.push(o)});const piel=new T.MeshLambertMaterial({color:'#a96d43'});pal.forEach(o=>o.material=piel);const cA=new T.Color('#a96d43'),cB=new T.Color('#c9c3bd');const palido=(k)=>piel.color.lerpColors(cA,cB,k*.8);
const micro=(k,dy=0)=>{tio.aR.rotation.x=lerp(-2.5,-1.85,k)-dy*.45*-1;tio.aR.rotation.z=.34;const a=tio.aR.rotation.x;cab.mic.scale.setScalar(.62);const y=3.75-Math.cos(a)*2.05,z=-.35-Math.sin(a)*2.05;cab.micEn(lerp(.75,1.05,k),y+.28,z+.12)};
const chaleco=(x,y,z)=>{chal.visible=true;chal.position.set(x,y,z);chal.rotation.set(.12,.12,0);chal.scale.setScalar(.95)};
const roc=[];for(let i=0;i<40;i++){const m=box(.25+rnd(i)*.5,.2+rnd(i+2)*.4,.3,['#6b6f78','#565a63','#7d818a'][i%3],0,0,0,sc);roc.push(m)}
const piedras=(t,x,y,z,s=0)=>roc.forEach((m,i)=>{const u=(t*.8+rnd(i))%1.4;m.visible=true;m.position.set(x+(rnd(i+7)-.5)*(s?3:20),y-.4-u*u*(s?8:14),z+u*1.6+rnd(i+3)*.8);m.rotation.set(u*6+i,u*5,i);m.scale.setScalar(s?.55:1.2)});
const chi=[];for(let i=0;i<40;i++){const m=box(.05,.05,.5,new T.MeshBasicMaterial({color:i%2?'#ffb02a':'#fff0b0'}),0,0,0,sc);m.castShadow=false;chi.push(m)}
const chispas=(g,x,y,z)=>chi.forEach((m,i)=>{const u=(g*2.6+rnd(i))%1;m.visible=true;m.position.set(x-rnd(i+2)*2*u,y+u*(1.6+rnd(i+1)*2)-u*u*2.6,z-u*(3+rnd(i)*5));m.rotation.x=.4-u});
const halo=[-1,1].map(()=>{const s=new T.Sprite(new T.SpriteMaterial({fog:false,transparent:true,depthWrite:false,blending:T.AdditiveBlending,map:tex(256,256,(c)=>{const q=c.createRadialGradient(128,128,4,128,128,126);q.addColorStop(0,'rgba(255,244,210,1)');q.addColorStop(.18,'rgba(255,226,160,.75)');q.addColorStop(.5,'rgba(255,190,110,.2)');q.addColorStop(1,'rgba(255,170,90,0)');c.fillStyle=q;c.fillRect(0,0,256,256)})}));sc.add(s);return s});
const guero=(z,k,X=-3)=>{gu.visible=true;gu.position.set(X,0,z);gu.faros.forEach((f,i)=>{f.visible=k>.05;halo[i].visible=k>.05;halo[i].position.set(X+(i?3:-3),3.7,z+.9);halo[i].scale.setScalar(11*k);halo[i].material.opacity=k});gu.haz.forEach(h=>h.visible=false);if(k>.4)SP('#ffe6b0',2.2*k,[X,5,z+1],[X,0,z+40],.6,.6)};
// espejo retrovisor: marco y, "dentro", el camarote con el señor
const marco=group(sc);{[[0,1.35,5.2,.4],[0,-1.35,5.2,.4]].forEach(([x,y,w,h])=>rbox(w,h,.6,'#454955',x,y,0,marco,.15));[-1,1].forEach(s=>rbox(.4,3.0,.6,'#454955',s*2.45,0,0,marco,.15));rbox(.4,2.4,.4,'#17181d',0,2.6,-.1,marco,.1);const n=new T.MeshBasicMaterial({color:'#0b0f1c'});[[0,6.5,20,10],[0,-6.5,20,10]].forEach(([x,y,w,h])=>box(w,h,.05,n,x,y,-.2,marco).castShadow=false);[-1,1].forEach(s=>box(8,4,.05,n,s*6.4,0,-.2,marco).castShadow=false);marco.position.set(0,5,2);marco.scale.setScalar(.92)}
const espejo=(t,g)=>{cabina(g,{H:1,l:0});cab.abre(1);marco.visible=true;gente(g);ram.g.visible=false;tio.at(1.35,.4,-.6,0);tio.face('fear',t>.7?-.75:0,0);tio.b.position.x=Math.sin(t*38)*.02;on(sr,-1.2,.35,-.75,0,g);sr.face('blank',t>1.2?.3:0,0);sr.aL.visible=sr.aR.visible=false;cab.rad.visible=cab.mic.visible=cab.cable.visible=false;PT(p2,'#c4d2ff',9,-.5,6,1.4,12);marco.rotation.z=Math.sin(g*19)*.006};
const fondoT=new T.Mesh(new T.PlaneGeometry(30,30),new T.MeshBasicMaterial({fog:false,map:tex(1024,1024,(c)=>{const g=c.createLinearGradient(0,150,0,900);g.addColorStop(0,'#070b1a');g.addColorStop(.45,'#1a2a4a');g.addColorStop(.62,'#3a2a2a');g.addColorStop(1,'#07060c');c.fillStyle=g;c.fillRect(0,0,1024,1024)})}));sc.add(fondoT);
window.KEYS=SHOTS.map(s=>s[0]);
const reset=()=>{shake=0;all.forEach(p=>{p.reset();p.g.visible=false;p.aL.visible=p.aR.visible=true;p.head.rotation.set(0,0,0);p.b.position.set(0,0,0)});sr.aR.position.set(1.5,3.75,0);[...objs,...nieblas,...roc,...chi,...halo,got,marco,fondoT].forEach(o=>o.visible=false);
 tr.haz.forEach(h=>h.material.opacity=.06);cab.vol.visible=true;cab.cor.forEach(c=>c.visible=true);palido(0);km.rotation.set(0,0,0);cab.rad.visible=cab.mic.visible=cab.cable.visible=true;cab.abre(0);cab.cor.forEach(c=>c.children.forEach((f,i)=>f.position.z=(i%2)*.14));cab.tab(.5,'2:10',0);cab.pinta(.15,0,0);cab.position.y=0;tr.ru[0].position.z=tr.ru[5].position.z=-3;tr.position.set(0,0,0);tr.rotation.set(0,0,0);gu.position.x=-3;gu.faros.forEach(f=>f.visible=true);SP('#fff',0,[0,10,10],[0,0,0]);p1.intensity=p2.intensity=0;p1.distance=p2.distance=0;sun.intensity=0};
const fin=(t,g,mini)=>{fondoT.visible=true;fondoT.position.set(0,5,-16);
 if(mini){camino(0,{d:0,b:120,h:1.0});fondoT.visible=false;letra(2.5,-9,-.1,1.1);km.position.y=-1.3;on(sr,-1.0,.5,-2.6,.08,t);sr.face('blank');sr.head.rotation.z=.1;on(ram,.75,-.5,2.2,-.05,t);ram.face('scream',0,-.1);SP('#fff2cc',3,[1,8,18],[0,3.6,0],.5,.7);PT(p2,'#ff8a3a',12,-6,5,3,18);niebla(3,0,4,-9,30,10,8,10,.2);C3([.2,4.3,10.6],[.15,2.5,0],48);return}
 const k=ss(0,.5,t);fogc('#0a0e1c',20,70);HL('#a9b4e0','#4a3a3a',1.15);SU('#c4d0ff',.9,[-8,14,16],[0,3,0],14);
 gu.visible=true;gu.position.set(0,3.7+Math.sin(g*30)*.02,-9+k*1.2);gu.scale.setScalar(.62);gu.haz.forEach(h=>h.visible=false);halo.forEach((h,i)=>{h.visible=true;h.position.set((i?1:-1)*1.86,2.4,-7);h.position.y=3.7+3.7*.62;h.scale.setScalar((7+Math.sin(g*8)*.5)*k)});PT(p2,'#ffdf9a',18*k,0,5,-4,16);PT(p1,'#ff5a30',7,5,6,5,16);
 on(ram,-1.55,lerp(-3,.1,k),1.4,.1,t);ram.face('fear',Math.sin(t*2)*.6,0);on(tio,1.45,lerp(-3,-.6,k),1.1,-.1,t);palido(.7);tio.face('fear',-Math.sin(t*2)*.6,0);C3([0,5.0,11.2-t*.14],[0,4.1,0],48)};
window.draw=(i,t,d,g)=>{reset();gu.scale.setScalar(1);const f=SHOTS[i][1],u=cl(t/d);if(f=='final')fin(t,g);else if(f=='mini')fin(1,g,1);else f(t,u,d,g);
 if(shake){cam.position.x+=Math.sin(g*61)*shake;cam.position.y+=Math.sin(g*73+1)*shake;cam.rotateZ(Math.sin(g*47)*shake*.12)}R.render(sc,cam)};
window.frame=(i,t,d,g,q=.92)=>{draw(i,t,d,g);return R.domElement.toDataURL('image/jpeg',q)};
window.mini=()=>{reset();gu.scale.setScalar(1);fin(1,1,1);R.render(sc,cam);return R.domElement.toDataURL('image/png')};
document.fonts.load('bold 40px Poppins').finally(()=>{window.READY=1});
