import {T,mat,box,rbox,cyl,sph,tex,group,rnd,cl,ss,lerp,L3} from './libh.js';
import {mkRam,mkMano} from './ram.js';
import {mkTio,mkSenor,mkChaleco,letrero,road,mkTruck,cab,puente,cruz,nieblas} from './carretera.js';
import {mkGuero,mkBeto,visteRam,mkBord,mkColg,clavo,cola,mkFoto,cama} from './km88b.js';
import W0 from '../audio/palabras.json';
const Q=new URLSearchParams(location.search),W=+(Q.get('w')||1080),H=Math.round(W*16/9),P=Math.PI;
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;document.body.style.margin=0;document.body.appendChild(R.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(45,9/16,.1,900);sc.fog=new T.Fog('#0a1024',40,160);sc.background=new T.Color('#0a1024');
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),spot=new T.SpotLight('#fff',0,0,.5,.4,0),p1=new T.PointLight('#fff',0,0,1),p2=new T.PointLight('#fff',0,0,1);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;spot.castShadow=true;spot.shadow.mapSize.set(2048,2048);spot.shadow.bias=-.0008;spot.shadow.normalBias=.03;spot.shadow.camera.near=1;
sc.add(hemi,sun,sun.target,spot,spot.target,p1,p2);
const ram=mkRam(),tio=mkTio(),sr=mkBeto(),gue=mkGuero(),chal=mkChaleco(),km=letrero(),tr=mkTruck(),gu=mkTruck('#1a1c24','#23252e','#ffe9b8'),mano=mkMano('#a79a8c','#3b4048'),mT=mkMano('#a96d43','#8c2f2f');
const cr=visteRam(ram),bord=mkBord(),colg=mkColg(),cla=clavo(),foto=mkFoto();cola(tr);
const all=[ram,tio,sr,gue];const objs=[chal,km,tr,gu,mano,mT,road,cab,puente,cruz,cr,bord,colg,cla,foto,cama];sc.add(...all.map(p=>p.g),...objs.filter(o=>o!==cr),...nieblas);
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
// 1 · gancho: nos empujan al vacío
[0,(t,u,d,g)=>{fcab(g,'#7fd0ff');HL('#8fc0ff','#1c2c50',.95);on(gue,1.95,0,-.35,0,g);manos(gue);gue.face('blank',0,-.05);gue.head.rotation.z=.1-u*.16;shake=.05;C3([1.75,4.3,4.6-ss(0,1,u)*1.7],[1.95,4.6,-.3],46,-.05)}],
[.56,(t,u,d,g)=>{empuja(g,t);niebla(g,-3,1,-58,30,2,16,5,.14,26,2);shake=.06;move([-18.5,5.5,-41],[-15.5,4.6,-43.5],[-1.5,5.6,-57],[-1.5,5.4,-56],u,62)}],
[1.2,(t,u,d,g)=>{abismo(g,{b:260,h:1.6});troca(0,{z:lerp(-6,-2.2,ss(0,1,u)),q:1});SP('#fff3cf',2.8,[0,5,-1],[0,-6,44],.6,.6);piedras(t+.4,0,.4,.8);PT(p2,'#5ab4ff',30,0,9,-30,50);shake=.09;move([12,9,15],[10,7.6,14],[0,3.5,-7],[0,3.5,-6],u,58,54)}],
[1.85,(t,u,d,g)=>{abismo(g,{h:1.5});troca(0,{z:lerp(1.0,1.9,u),q:1});tr.rotation.x=.02;SP('#ffe0b0',3,[-15,8,10],[-3,0,-1],.4,.6);piedras(t+.3,-3.6,.2,1.4,1);shake=.06;C3([-9.6,1.6,7.2],[-3,.9,-1.4],50,-.06)}],
[2.42,(t,u,d,g)=>{camino(0,{d:0,a:16,b:120,h:.8,s:.5});fant(lerp(-52,-26,u),1,{g});niebla(g,0,3,-26,40,8,22,11,.11);move([-7,2.6,-2],[-5.5,3,-4],[0,5,-30],[0,5.6,-28],u,48)}],
[4.3,(t,u,d,g)=>{camino(0,{d:0,h:1.1});fant(lerp(-3,3,u),1,{g,y:1.5,ns:1});PT(p2,'#4aa8ff',22,-3.4,.7,-2+u*6,16);niebla(g*2,-3,.5,-2,16,1.4,14,3.2,.3,30,2);move([-11.5,1.1,4.5],[-11,1.3,6.5],[-3.4,2.4,-2.5],[-3.4,2.6,1],u,50)}],
[6.25,(t,u,d,g)=>{camino(0,{d:0,b:120});troca(0,{z:lerp(-4,3.5,u),q:1});tr.position.y=0;SP('#ffd8a8',2.6,[-14,6,12],[-3,1,-1],.6,.6);chispas(g,-3.6,.3,lerp(-7,.5,u));niebla(g*2,-5,1.2,-7,10,2,12,4,.3,24,3);shake=.03;C3([-9.4,1.9,6.5],[-2.6,2.6,-1.5],52,-.05)}],
[8.1,(t,u,d,g)=>{abismo(g,{b:220,h:1.4});troca(0,{z:lerp(-13,-9,u),q:1});SP('#fff3cf',3.2,[0,5,-10],[0,-4,34],.6,.6);niebla(g,0,-14,26,70,10,40,16,.22);shake=.02;move([-9,14,-34],[-6,20,-26],[0,3,0],[1,-5,14],ss(0,1,u),58)}],
// 2 · el freno no aguanta
[10.55,(t,u,d,g)=>{cabina(0,{H:1.35,l:9,q:1});gente(g);ram.g.visible=false;tio.face(habla('tio',g)?'scream':'firm');tio.b.rotation.x=-.08+Math.sin(t*38)*.012;tio.head.rotation.z=Math.sin(t*13)*.05;gota(2.55,5.1-t*.2,.45);shake=.05;C3([1.5,4.9,4.6-u*.5],[1.9,4.6,-.3],46,.04)}],
[12.5,(t,u,d,g)=>{cabina(0,{H:1.3,l:9,q:1});gente(g);juntos();ram.face('shock');tio.face(habla('tio',g)?'scream':'fear');ram.aL.rotation.x=ram.aR.rotation.x=-1.9;[ram,tio].forEach((p,i)=>p.b.position.x=Math.sin(t*34+i)*.02);PT(p1,'#9cc8ff',10,0,6,-3,14);shake=.07;C3([0,5.4,8.6-u*.6],[0,4.3,0],60,-.04)}],
[13.75,(t,u,d,g)=>{abismo(g,{h:1.6});troca(0,{z:lerp(-.6,.1,ss(.2,.9,u)),q:1});tr.position.y=0;SP('#ffe0b0',3,[-13,14,8],[-3,0,0],.4,.6);piedras(t,-4,.6,1.6,1);shake=.02;C3([-10,7.6,6],[-3.4,.2,-1.2],46)}],
[14.8,(t,u,d,g)=>{abismo(g,{h:1.6});troca(0,{z:lerp(.7,1.5,ss(.2,.9,u)),q:1});tr.position.y=0;SP('#ffe0b0',3,[-13,10,8],[-3,0,0],.4,.6);piedras(t+.5,-3.6,.8,1.6,1);shake=.04;C3([-7.6,2.2,4.6],[-3.4,.9,-.8],46,.07)}],
[15.85,(t,u,d,g)=>{laFoto(g);move([0,4.6,11.5],[.15,4.8,9.6],[0,4.1,0],[0,4.3,0],u,44)}],
[17.65,(t,u,d,g)=>{cabina(0,{H:1.15,l:6,q:1});gente(g);tio.g.visible=false;ram.face('worry',lerp(.2,-.6,ss(.3,.7,u)),0);PT(p1,'#a9d0ff',9+Math.sin(g*20)*2,-4,6.4,-1,13);shake=.02;move([-1.2,4.9,4.6],[-1.4,4.85,3.9],[-1.95,4.25,-.3],[-1.95,4.25,-.3],u,46)}],
[19.2,(t,u,d,g)=>{cabina(0,{l:4,pov:1,q:1});cab.pinta(t>1.15?.45:0,t>1.15,g);PT(p2,t>1.15?'#ff5a30':'#ffb25a',t>1.15?11:5,0,7,-.5,9);if(t>1.15&&t<1.35)shake=.05;move([.5,6.1,-2.0],[.05,6.95,-1.3],[-.1,7.3,2.6],[-.2,7.45,2.6],ss(0,.8,u),56)}],
// 3 · El Güero habla
[21.6,(t,u,d,g)=>{cabina(0,{l:4,q:1});cab.pinta(habla('radio',g)?1:.4,1,g);PT(p2,'#ff5a30',11,0,7,-.5,9);C3([-.3+u*.4,7.1,-1.15],[-.2,7.5,2.6],56,-.05)}],
[23.3,(t,u,d,g)=>{fcab(g);on(gue,1.95,0,-.35,0,g);manos(gue);gue.face(habla('radio',g)?'talk':'worry',-.3,.2);move([.2,5.6,9.4],[.6,5.3,7.6],[.6,4.2,0],[.9,4.3,0],u,58)}],
[25.95,(t,u,d,g)=>{fcab(g);on(gue,1.95,0,-.35,0,g);manos(gue);gue.face(habla('radio',g)?'talk':'sad',0,.3);gue.head.rotation.x=.12;C3([1.5,4.6,3.7-u*.4],[1.95,4.55,-.3],44,.03)}],
[27.05,(t,u,d,g)=>{cabina(0,{H:1.2,q:1,c2:'#ff8a5a',l:11});gente(g);ram.g.visible=false;tio.face(habla('tio',g)?'scream':'worry');tio.head.rotation.z=Math.sin(t*9)*.04;micro(1);shake=.025;C3([1.75,4.8,4.4-u*.5],[1.8,4.55,0],46,-.05)}],
[29.25,(t,u,d,g)=>{fcab(g,'#ff5a3a');on(gue,1.95,0,-.35,0,g);manos(gue);gue.face(habla('radio',g)?'talk':'blank',0,-.1);C3([2.3,3.9,3.3-u*.5],[1.95,4.6,-.3],44,-.05)}],
[31.35,(t,u,d,g)=>{camino(0,{d:0,h:.7});cruz.visible=true;cruz.position.set(-16,0,0);cruz.rotation.y=.1;PT(p1,'#ffb04a',15+Math.sin(g*13)*2,-15.8,2.2,2.6,14);niebla(g,-16,3,-6,30,8,8,9,.2);move([-13.4,2.2,7],[-15,2.7,7.4],[-16,2.9,0],[-16,2.8,0],u,46)}],
[33.15,(t,u,d,g)=>{cabina(0,{H:1.15,l:7,q:1});gente(g);juntos();ram.face('sad',.5,-.2);tio.face('sad',-.5,.1);PT(p1,'#a9d0ff',8,0,6,-3,13);move([-.5,5.4,8],[.3,5.3,7.6],[0,4.3,0],[0,4.3,0],u,58)}],
[34.3,(t,u,d,g)=>{fcab(g);on(tio,1.95,0,-.35,0,g);manos(tio);const k=ss(.1,.75,t);palido(k*1.2);tio.face(k>.6?'blank':'fear');if(t<.12)shake=.06;move([1,5.1,6],[1.5,4.9,4],[1.7,4.5,0],[1.9,4.6,0],u,48)}],
[35.75,(t,u,d,g)=>{abismo(g,{h:1.4});troca(0,{z:lerp(3.2,4.4,ss(0,.7,u)),q:1});tr.position.y=.1;tr.rotation.x=.03+.012*Math.sin(t*5);SP('#ffe0b0',3,[-12,-2,16],[-2,2,0],.6,.6);piedras(t,-3.4,.8,2,1);shake=.02;move([-10.5,-3.8,12],[-9,-2.6,12.5],[-2,1.4,0],[-2.4,2,1],u,54)}],
[37.45,(t,u,d,g)=>{abismo(g,{h:1.4});troca(0,{z:4.6,q:1});tr.rotation.x=.035+.015*Math.sin(t*5);tr.ru[0].rotation.x=t*1.2;SP('#ffe0b0',3.2,[-12,3,12],[-3,1,2],.5,.6);piedras(t+.4,-3.6,.5,1,1);C3([-8.2,-.6,6.6-u*.6],[-3.4,1.5,1.7],46,.08)}],
// 4 · pista: busca a alguien
[39.05,(t,u,d,g)=>{fcab(g);on(gue,1.95,0,-.35,0,g);manos(gue);const k=ss(.5,1.5,t);gue.head.rotation.y=-.9*k;gue.face(habla('radio',g)?'talk':'worry',-.5*k,0);move([.2,5.5,9],[-.2,5.3,7.4],[.2,4.2,0],[0,4.2,0],u,60)}],
[41.1,(t,u,d,g)=>{fcab(g);on(gue,1.95,0,-.35,0,g);manos(gue);gue.head.rotation.y=-1.0;gue.face('sad');PT(p2,'#cfe4ff',12,-1.9,6.6,2,9);C3([-.3,5.1,5.4-u*.9],[-1.75,3.7,-1],50)}],
[42.65,(t,u,d,g)=>{cabina(0,{H:1.2,l:8,q:1});gente(g);tio.g.visible=false;ram.face('n',.5,-.3);ram.head.rotation.z=.16*ss(.1,.4,t);C3([-1.6,4.8,4.1-u*.3],[-1.95,4.25,-.3],46)}],
[44.1,(t,u,d,g)=>{cabina(0,{H:1.15,l:8,q:1});cab.abre(1);gente(g);tio.g.visible=false;const k=ss(.05,.7,t);ram.head.rotation.y=k*2.3;ram.b.rotation.y=k*.7;chaleco(.4,2.62,-4.9);C3([-1.3+u*.6,5.2,5.6],[-1.2,4.3,-.8],48)}],
[45.35,(t,u,d,g)=>{cabina(0,{H:1.05,l:0,q:1});cab.abre(1);chaleco(0,2.62,-4.9);PT(p2,'#ffe2b8',9,-1,6,-2.8,10);niebla(g,0,3.8,-4.8,3,1.4,2,1,.16,14,1);move([0,5.6,.3],[0,4.9,-1.7],[0,3.3,-5],[0,2.8,-5],ss(0,1,u),52)}],
[47.2,(t,u,d,g)=>{bordado(g,ss(.1,1.7,t)*.98);move([-.6,8.4,9.4],[0,8,7.6],[0,8,0],[0,8,0],u,50,46)}],
[49.4,(t,u,d,g)=>{bordado(g,1);if(t<.12)shake=.03;C3([.8-u*.5,7.8,6.3-u*.9],[0,8,0],46,-.05)}],
[51.15,(t,u,d,g)=>{cabina(0,{H:1.25,l:9,q:1});gente(g);juntos();ram.head.rotation.y=.4;ram.face((t<1.55&&(g*8.5)%1<.55)?'talk':'worry',.5,-.1);tio.face(t>.6?'shock':'n',-.5,0);chaleco(-1.55,2.75,1.2);chal.scale.setScalar(.62);chal.rotation.set(.9,.1,0);move([-.7,5.4,7.8],[-.3,5.2,7],[-.4,4.2,0],[-.2,4.2,0],u,58)}],
[52.95,(t,u,d,g)=>{cabina(0,{H:1.05,l:5,q:1});gente(g);ram.g.visible=false;palido(.5);tio.face(habla('tio',g)?'talk':'sad',-.2,.4);tio.head.rotation.x=.08;PT(p1,'#a9d0ff',7,3,6,3,12);move([1.3,4.8,4],[1.5,4.75,3.4],[1.9,4.5,-.2],[1.9,4.5,-.2],u,46)}],
// 5 · aquella noche (recuerdo)
[54.95,(t,u,d,g)=>{recuerdo(g);fant(-24,.8,{q:1,y:0,op:1,x:3,ns:1});on(sr,-3.5,0,lerp(-10,-2,u),0,g);sr.walk(t,7,.6);sr.aR.rotation.x=-1.2;sr.face('n');linterna(-1.9,3.6,lerp(-10,-2,u)+1.7);move([-5.5,3.6,9],[-5,3.8,8],[-2,4.6,-12],[-2,4.4,-6],u,50)}],
[56.7,(t,u,d,g)=>{recuerdo(g);on(sr,-3.5,0,2,P,g);sr.b.rotation.y=.25;sr.aR.rotation.x=-1.4;linterna(-5.2,3.9,.2);niebla(g,-3,3,-10,30,9,10,11,.3);C3([-1.6,5.8,9.6-u*.8],[-3.4,4.3,-4],50)}],
[57.75,(t,u,d,g)=>{recuerdo(g);const z=lerp(-34,34,ss(0,1,u)*.8+u*.2);fant(z,1,{q:1,y:0,op:1,x:2.8});gu.ru.forEach(w=>w.rotation.x=g*14);const k=ss(.35,.65,u);on(sr,-5.4,0,3,lerp(P*.9,.35,k),g);sr.face('shock');sr.aR.rotation.x=-2.6*k;sr.aL.rotation.x=-2.4*k;shake=u>.35&&u<.7?.06:.01;C3([-7.6,4.6,14.5],[-2,4.6,0],54,.04)}],
[59.65,(t,u,d,g)=>{cabina(0,{H:1.35,l:11,q:1});gente(g);tio.g.visible=false;ram.face(t<.5?'worry':'shock',0,-.1);PT(p1,'#ffd9a0',lerp(2,12,ss(.3,.8,u)),-1.5,6,3,11);C3([-1.7,4.7,4.7-ss(0,1,u)*1.3],[-1.95,4.3,-.3],46)}],
[61.35,(t,u,d,g)=>{abismo(g,{b:220,h:1.1});recTono();on(sr,-2,0,-4.5,P*0,g);sr.g.rotation.y=0;sr.aR.rotation.x=-1.3;linterna(-.6,3.9,-2.6);niebla(g,0,-10,22,60,10,40,14,.25);move([3.4,8.4,-16],[2.6,9.6,-14.5],[-.6,3.2,0],[-.2,0,7],ss(0,1,u),54)}],
[63.1,(t,u,d,g)=>{recuerdo(g);on(sr,0,0,0,0,g);sr.face('scream');[sr.aL,sr.aR].forEach((a,i)=>{a.rotation.x=-2.8;a.rotation.z=(i?1:-1)*(.35+.4*Math.sin(t*12))});SP('#fff2cc',3.2,[1,5,24],[0,3,0],.4,.7);niebla(g,0,3,-7,30,9,8,10,.2);C3([.5,2.6,10-u*1.2],[0,4.9,0],50,-.04)}],
[64.3,(t,u,d,g)=>{recuerdo(g);const z=lerp(20,2.6,u*u*.4+u*.6);on(sr,-5.6,0,0,Math.atan2(3.6,z),g);sr.face('worry');sr.aR.rotation.x=-2.7;SP('#fff2cc',3.4,[0,5,z+4],[-6,3.4,0],.42,.7);niebla(g,-4,3,-6,30,8,14,9,.2);shake=.03;C3([-1.4,4.6,z],[-5.6+u*.2,4.4,0],50-u*6,.04)}],
[66.3,(t,u,d,g)=>{const n=Math.min(2,Math.floor(u*3)),v=u*3-n;camino(0,{d:0,b:190,h:1.2});letra(-14.5,0,0,1.7);km.rotation.x=-.75;on(sr,-10.2,0,3,.3,g);sr.g.scale.setScalar(1.5);sr.aR.rotation.x=-2.75;sr.aR.rotation.z=.2+Math.sin(g*9)*.4;troca(g,{x:-1,z:lerp(-26,44,v)});SP('#fff0c4',2.6,[-1,6,lerp(-24,40,v)],[-3,0,lerp(-24,40,v)+30],.6,.6);niebla(g,0,6,8,70,6,60,14,.12);if(v<.08)PT(p2,'#ffffff',60,0,20,20,0);C3([-6,31-n*3,33-n*2],[-5,0,2],52,.05*(n-1))}],
[69.05,(t,u,d,g)=>{camino(0,{d:0,h:.9});letra(-10.6,-5,.1,1.1);on(sr,-6.6,0,0,0,g);sr.face('sad',.3,0);SP('#fff2cc',lerp(3.6,1.2,ss(.3,1,u)),[lerp(-3,8,u),5,16],[-6.6,4,0],.4,.7);niebla(g,-6,3,-7,30,9,8,9,.18);move([-6,4.2,6.4],[-6.3,4.6,4.4],[-6.8,4.8,0],[-6.6,5,0],u,46)}],
// 6 · la seña
[71.45,(t,u,d,g)=>{escena(g);on(ram,0,0,0,0,g);cr.visible=t>.25;const k=ss(0,.45,t);ram.g.rotation.y=(1-k)*-2.6;ram.aL.rotation.z=-1.4*(1-k)-.12;ram.aR.rotation.z=1.4*(1-k)+.12;ram.face('firm');if(t>.25&&t<.4)shake=.04;C3([.7,1.9,8.2-u*.8],[0,2.7,0],48,.05)}],
[72.6,(t,u,d,g)=>{escena(g);on(ram,0,0,0,.25,g);cr.visible=true;ram.aL.rotation.z=-.3-.15*Math.sin(t*6);ram.aR.rotation.z=.3+.15*Math.sin(t*6);ram.face('n',0,.7);ram.head.rotation.x=.3*ss(0,.4,t);move([-1,4.6,7.4],[-.8,1.9,6.6],[0,3.6,0],[0,1.8,0],ss(0,.8,u),48)}],
[74.15,(t,u,d,g)=>{camino(0,{d:0,h:1});troca(0,{q:1,z:4,x:3});tr.position.y=0;const k=cl(t/.62);on(ram,-3.2,lerp(5,0,k*k),2.2-3,-1.2,g);cr.visible=true;ram.face('firm');ram.aL.rotation.z=-1.5*(1-k)-.1;ram.aR.rotation.z=1.5*(1-k)+.1;if(k>=1)ram.b.rotation.x=.12*(1-ss(.62,.85,t));SP('#ffd8a8',2.6,[-14,8,10],[-3,2,-1],.5,.6);if(t>.6&&t<.75)shake=.08;C3([-9.6,1.5,5.4],[-2.6,3.2,-1.2],56,-.04)}],
[75.15,(t,u,d,g)=>{escena(g);fant(-46,1.1,{g,s:3});on(ram,-1.4,0,lerp(2,-7,u),P,g);cr.visible=true;ram.walk(t,15,.95);shake=.02;niebla(g,0,3,-28,40,8,14,10,.1);C3([-.6,3.4,lerp(10,2,u)],[-.6,4.2,-30],52)}],
[76.55,(t,u,d,g)=>{cabina(0,{H:1.15,q:1,l:6});gente(g);ram.g.visible=false;tio.face('scream');tio.aL.rotation.x=-1.9;tio.b.rotation.x=.18;PT(p1,'#a9d0ff',10,0,6,3,12);shake=.04;C3([1.4,4.9,4.6-u*.9],[1.9,4.6,0],48,.06)}],
[77.98,(t,u,d,g)=>{escena(g);on(ram,0,0,0,0,g);cr.visible=true;ram.face('firm',0,-.1);ram.aR.rotation.x=-2.85*ss(.05,.7,t);ram.aR.rotation.z=.12;SP('#cfe2ff',lerp(1.6,3.6,u),[0,5,26],[0,3,0],.4,.7);niebla(g,0,3,-9,30,8,8,9,.16);move([-.9,1.5,7.6],[-.6,1.8,6.4],[0,3.8,0],[0,4.2,0],u,50)}],
[79.2,(t,u,d,g)=>{escena(g);fant(lerp(-34,-21,u),1.2,{g,s:3});on(ram,0,0,0,P,g);cr.visible=true;ram.aR.rotation.x=-2.8;ram.aR.rotation.z=.15+Math.sin(t*9)*.4;shake=.03;niebla(g,0,3,-20,40,8,10,9,.08);C3([-1.2,2.4,9.6],[0,5,-14],54)}],
[80.4,(t,u,d,g)=>{escena(g);on(ram,0,0,0,0,g);cr.visible=true;ram.face('closed');ram.aR.rotation.x=-2.85;SP('#dfeaff',lerp(2,5,u),[0,4.5,14],[0,3.4,0],.5,.7);C3([0,3.9,4.9-u*.5],[0,3.75,0],44)}],
[81.75,(t,u,d,g)=>{escena(g);const k=ss(0,1.15,t),y=1.1*(1-ss(.75,1.12,t));fant(lerp(-13,-3.4,k),1.2,{q:1,y,s:3});on(ram,0,0,0,P,g);cr.visible=true;ram.aR.rotation.x=-2.85;if(t>1.05&&t<1.4)shake=.14*(1-(t-1.05)/.35);if(t>1.0)niebla(g*2,-2,1,-6,18,2,8,4.5,.3,30,3);C3([-13.8,3.6,3.5],[-1.6,4.4,-2.0],54,.03)}],
[83.35,(t,u,d,g)=>{escena(g);fant(-3.4,1.1,{q:1,y:0,s:2});on(ram,0,0,0,P,g);cr.visible=true;ram.aR.rotation.x=lerp(-2.85,-.3,ss(.1,.5,t));C3([1.6,1.1,6.4],[0,5.6,-4],60)}],
[84.0,(t,u,d,g)=>{fcab(g);on(gue,1.95,0,-.35,0,g);manos(gue);gue.face(habla('radio',g)?'talk':'shock',-.1,.2);gue.b.rotation.x=.14;move([1.2,5,4.6],[1.5,4.8,3.5],[1.9,4.5,0],[1.95,4.55,0],u,46)}],
[85.85,(t,u,d,g)=>{escena(g);on(ram,0,0,0,0,g);cr.visible=true;ram.face('worry',0,-.5);ram.head.rotation.y=Math.sin(t*9)*.22*(1-ss(.7,1,t));SP('#cfe2ff',3,[0,6,16],[0,3,0],.4,.7);niebla(g,0,3,-9,30,8,6,9,.16);C3([-.5,3.6,5.6-u*.3],[0,3.7,0],46)}],
[87.05,(t,u,d,g)=>{escena(g);on(ram,-.9,0,1.5,0,g);cr.visible=true;ram.face(t>1.4?'shock':'worry',t>1.2?.75:0,0);on(sr,1.7,0,lerp(-16,-3.6,ss(0,.9,u)),0,g);sr.chal(0);sr.walk(t,5,.35);sr.face('n',-.3,.2);SP('#cfe2ff',3,[0,6,18],[0,3,-3],.5,.7);niebla(g,2,3,-8,30,9,5,9,.3*(1-u*.6));C3([-.2,4.4,9.6-u*.6],[.4,4.3,-2],50)}],
[89.45,(t,u,d,g)=>{escena(g);on(sr,0,0,0,0,g);sr.chal(0);sr.face(habla('senor',g)?'talk':'smile',0,-.1);SP('#ffe0b8',3.2,[-3,7,14],[0,4,0],.4,.7);niebla(g,0,3,-7,30,9,6,9,.18);move([.8,3.9,6.2],[.4,4.3,5],[0,4.9,0],[0,5,0],u,46)}],
[91.0,(t,u,d,g)=>{escena(g);on(ram,-1.5,0,.6,.5,g);cr.visible=true;ram.head.rotation.y=.5;ram.head.rotation.x=-.25;ram.face('smile',.5,-.5);on(sr,1.3,0,0,-.2,g);sr.chal(0);sr.face(habla('senor',g)?'talk':'tender');SP('#ffe0b8',3,[-2,7,16],[0,3,0],.4,.7);niebla(g,0,3,-7,30,9,6,9,.18);C3([-.4+u*.4,3.8,9.4],[0,4.2,0],50)}],
[92.15,(t,u,d,g)=>{fcab(g,'#ffd9b0');on(gue,1.95,0,-.35,0,g);manos(gue);gue.face(habla('radio',g)?((g*8.5)%1<.4?'talk':'sad'):'sad',-.2,.3);gue.head.rotation.x=.14;gue.b.position.x=Math.sin(t*24)*.01;C3([1.4,4.6,4-u*.6],[1.95,4.5,-.2],44)}],
[94.4,(t,u,d,g)=>{escena(g);on(sr,0,0,0,0,g);sr.chal(0);sr.face(habla('senor',g)?'talk':'tender');sr.aR.rotation.x=-2.2*ss(.7,1.2,t);sr.aR.rotation.z=.4;SP('#ffd9a8',3.4,[-3,7,14],[0,4,0],.4,.7);C3([-.3,4.6,5-u*.4],[0,5,0],44)}],
[96.1,(t,u,d,g)=>{fcab(g,'#ffd9b0');on(gue,1.45,0,-.35,0,g);on(sr,-1.4,0,-.35,0,g);sr.chal(0);sr.g.position.y=lerp(1.2,0,ss(0,.35,t));sr.head.rotation.y=.5;gue.head.rotation.y=-.5;sr.face('smile',.3,0);gue.face(t>.8?'smile':'sad',-.3,0);manos(gue);if(t>.85&&t<1.0)shake=.05;move([0,5.5,10],[0,5.3,8.6],[0,4.3,0],[0,4.4,0],u,60)}],
[97.95,(t,u,d,g)=>{escena(g);const k=ss(.55,1.5,t);fant(-12-t*1.2,(1-k)*1.1,{q:1,y:0,op:.86*(1-k*.75),s:3});on(ram,-1.2,0,2,P,g);cr.visible=true;ram.aR.rotation.x=-2.6;ram.aR.rotation.z=.2+Math.sin(t*8)*.35;niebla(g,0,3,-14,30,8,8,8,.12);C3([1.2,3.2,10.5],[-.2,4.8,-10],54)}],
[99.65,(t,u,d,g)=>{escena(g);fant(-14,0,{q:1,y:0,op:.2*(1-ss(0,.7,t)),ns:1});on(ram,0,0,2,P,g);cr.visible=true;niebla(g,0,3,-14,30,8,8,8,.2);C3([0,4.2,11+u*1.2],[0,4.6,-10],54)}],
// 7 · amanece
[100.75,(t,u,d,g)=>{amanece(g);troca(0,{q:1,x:4,z:-6});tr.haz.forEach(h=>h.material.opacity=.0);move([-9,3,24],[-7,6,20],[1,5,0],[0,6.4,0],u,52)}],
[101.65,(t,u,d,g)=>{amanece(g);letra(-9.5,0,.12,1.1);on(ram,-7.7,.0,1.4,P*.86,g);ram.aL.rotation.x=ram.aR.rotation.x=-2.2-.2*Math.sin(t*5)*(1-ss(.8,1.3,t));colg.visible=true;colg.position.set(-9.5,4.1,.55);colg.rotation.set(0,.1,Math.sin(t*3)*.04);colg.scale.setScalar(.95);move([-5.4,4.6,10.6],[-6.2,4.6,9.4],[-8.8,4.4,0],[-8.8,4.2,0],u,50)}],
[103.65,(t,u,d,g)=>{amanece(g);letra(-9.5,0,.1,1.1);colg.visible=true;colg.position.set(-9.5,4.1,.55);colg.rotation.set(0,.1+Math.sin(t*2)*.12,Math.sin(t*2.6)*.05);move([-9.2,2.4,6.6],[-9.3,3,7.8],[-9.5,3.4,0],[-9.5,5,0],u,50)}],
[105.25,(t,u,d,g)=>{amanece(g*0+100);letra(-9.5,8,P*.0,1.1);colg.visible=true;colg.position.set(-9.5,4.1,8.55);troca(g,{x:3.4,z:lerp(8,-6,u),r:P});tr.haz.forEach(h=>h.visible=false);C3([-12.2,4.2,20-u],[-5,4.4,0],52)}],
// 8 · tres meses después
[107.7,(t,u,d,g)=>{camino(g,{});troca(g);faro();niebla(g,0,4,20,60,8,40,12,.14);move([12,3,24],[9,3.4,19],[0,5.6,-6],[0,5.8,-6],u,48)}],
[109.15,(t,u,d,g)=>{cabina(g);gente(g);ram.g.visible=false;tio.face('n',-.5,0);tio.head.rotation.y=-.35*ss(.2,.7,t);const o=t>1.25;cab.pinta(o?.7:0,0,g);if(o){tio.face('worry',-.3,-.8);PT(p2,'#ff9a4a',14,0,7,2.5,16);if(t<1.4)shake=.04}move([0,5.6,9.6],[0,5.4,8.6],[0,4.4,0],[0,4.5,0],u,60)}],
[111.35,(t,u,d,g)=>{cabina(g,{l:4});cab.pinta(habla('oper',g)?1:.35,0,g);PT(p2,'#ff9a4a',10,0,7,-.5,9);C3([-.25+u*.3,7.1,-1.2+u*.2],[-.2,7.5,2.6],56,.04)}],
[112.75,(t,u,d,g)=>{camino(0,{d:0});letra(-9.5,0,0,1.25);SP('#fff2cc',3.2,[-6,7,18],[-9.5,8,0],.4,.7);niebla(g,-9,6,-6,40,10,8,10,.2);move([-9.2,6.8,11],[-9.4,7.8,7],[-9.45,7.8,0],[-9.45,8.2,0],ss(0,1,u),48)}],
[114.0,(t,u,d,g)=>{camino(0,{d:0,b:100});otro(g,-5.4,0,.1);letra(-10.4,-4,.1);const z=lerp(36,20,u);SP('#fff2cc',3.0,[0,5,z+3],[-6,2.6,0],.35,.7);niebla(g,-3,3,-2,44,9,16,11,.2);C3([-1.6,4.6,z],[-5.4,3.4,0],36)}],
[115.45,(t,u,d,g)=>{camino(0,{d:0,b:100});otro(g,-5.4,0,.1);ram.g.rotation.y=P*.86;SP('#fff2cc',3.2,[-3,6,16],[-5.4,3,0],.35,.7);niebla(g,-5,3,-6,30,8,8,9,.18);C3([-4.6,3.6,6.4-u*.5],[-5.4,3.5,0],46,-.04)}],
[116.95,(t,u,d,g)=>{camino(0,{d:0,b:100});otro(g,-5.4,0,.1);SP('#fff2cc',1.2,[-3,6,16],[-5.4,1,0],.35,.7);SP('#fff2cc',2.6,[-5.4,10,-16],[-5.4,3,0],.5,.7);niebla(g,-5,3,-7,30,8,6,9,.3);oscuro();C3([-6.2,1.3,8-u*.7],[-5.4,3.9,0],50,.05)}],
[118.4,(t,u,d,g)=>{recamara(g);ram.face('closed');ram.b.scale.y=1;move([2.4,11.6,4.6],[1,10.4,2.6],[0,2,-2.6],[0,2,-3.4],u,48)}],
[120.75,(t,u,d,g)=>{recamara(g);const k=t>.12;ram.face(k?'shock':'closed',0,k?.0:0);if(k&&t<.3)shake=.05;C3([0,7.4-u*.6,-2.6],[0,2.4,-4.3],46)}],
[121.85,(t,u,d,g)=>{camino(0,{d:0,h:1.05});letra(-9.5,0,.1,1.1);cla.visible=true;cla.position.set(-9.5,4.0,.15);cla.scale.setScalar(.75);const p=ss(0,.45,u);SP('#fff2cc',3.2,[-6,7,16],[-9.5,5,0],.45,.7);niebla(g,-9,4,-5,30,9,8,9,.2);move([-8.6,6.8,11],[-9.0,4.9,8.2],[-9.5,6.6,0],[-9.5,4.7,0],p,48)}],
[123.55,'final'],
[126.6,'mini'],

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
// el tráiler fantasma: traslúcido, azulado, flota
const gM=[],gP=[],gD=new T.MeshBasicMaterial({colorWrite:false,transparent:true});gu.haz.forEach(h=>gu.remove(h));gu.traverse(o=>{if(o.isMesh){const c=o.material=o.material.clone();c.transparent=true;c.userData.o=c.opacity;if(c.emissive)c.emissive.set('#1a3a63');o.castShadow=false;o.renderOrder=1;gM.push(c);gP.push(o)}});
gP.forEach(o=>{const m=new T.Mesh(o.geometry,gD);m.renderOrder=.5;o.add(m)});[...nieblas,...halo].forEach(o=>o.renderOrder=2);
const fant=(z,k=1,o={})=>{const X=o.x??0,y=(o.y??.95)+Math.sin((o.g||0)*2.1)*.08*(o.q?0:1),op=o.op??.86,v=o.v??1;gu.visible=op>.02;gu.position.set(X,y,z);gu.rotation.y=o.r||0;gM.forEach(c=>c.opacity=c.userData.o*op);gu.haz.forEach(h=>h.visible=false);gu.faros.forEach((f,i)=>{f.visible=op>.02;halo[i].visible=k>.05;halo[i].position.set(X+(i?3:-3),3.7+y,z+1.0);halo[i].scale.setScalar(10*k*v);halo[i].material.opacity=Math.min(1,k)});if(k>.3&&!o.ns)SP('#cfe2ff',(o.s??2.4)*k,[X,5+y,z+1],[X,1,z+40],.62,.6)};
// espejo retrovisor: marco y, "dentro", el camarote con el señor
const marco=group(sc);{[[0,1.35,5.2,.4],[0,-1.35,5.2,.4]].forEach(([x,y,w,h])=>rbox(w,h,.6,'#454955',x,y,0,marco,.15));[-1,1].forEach(s=>rbox(.4,3.0,.6,'#454955',s*2.45,0,0,marco,.15));rbox(.4,2.4,.4,'#17181d',0,2.6,-.1,marco,.1);const n=new T.MeshBasicMaterial({color:'#0b0f1c'});[[0,6.5,20,10],[0,-6.5,20,10]].forEach(([x,y,w,h])=>box(w,h,.05,n,x,y,-.2,marco).castShadow=false);[-1,1].forEach(s=>box(8,4,.05,n,s*6.4,0,-.2,marco).castShadow=false);marco.position.set(0,5,2);marco.scale.setScalar(.92)}
const espejo=(t,g)=>{cabina(g,{H:1,l:0});cab.abre(1);marco.visible=true;gente(g);ram.g.visible=false;tio.at(1.35,.4,-.6,0);tio.face('fear',t>.7?-.75:0,0);tio.b.position.x=Math.sin(t*38)*.02;on(sr,-1.2,.35,-.75,0,g);sr.face('blank',t>1.2?.3:0,0);sr.aL.visible=sr.aR.visible=false;cab.rad.visible=cab.mic.visible=cab.cable.visible=false;PT(p2,'#c4d2ff',9,-.5,6,1.4,12);marco.rotation.z=Math.sin(g*19)*.006};
const fondoT=new T.Mesh(new T.PlaneGeometry(30,30),new T.MeshBasicMaterial({fog:false,map:tex(1024,1024,(c)=>{const g=c.createLinearGradient(0,150,0,900);g.addColorStop(0,'#070b1a');g.addColorStop(.45,'#1a2a4a');g.addColorStop(.62,'#3a2a2a');g.addColorStop(1,'#07060c');c.fillStyle=g;c.fillRect(0,0,1024,1024)})}));sc.add(fondoT);
window.KEYS=SHOTS.map(s=>s[0]);
const reset=()=>{shake=0;sr.chal(1);sr.sinV=0;gu.rotation.y=0;all.forEach(p=>{p.reset();p.g.visible=false;p.aL.visible=p.aR.visible=true;p.head.rotation.set(0,0,0);p.b.position.set(0,0,0)});sr.aR.position.set(1.5,3.75,0);[...objs,...nieblas,...roc,...chi,...halo,got,marco,fondoT,lz,manoR,cieloT].forEach(o=>o.visible=false);tr.haz.forEach(h=>h.visible=true);
 tr.haz.forEach(h=>h.material.opacity=.06);cab.vol.visible=true;cab.cor.forEach(c=>c.visible=true);palido(0);km.rotation.set(0,0,0);cab.rad.visible=cab.mic.visible=cab.cable.visible=true;cab.abre(0);cab.cor.forEach(c=>c.children.forEach((f,i)=>f.position.z=(i%2)*.14));cab.tab(.5,'2:10',0);cab.pinta(.15,0,0);cab.position.y=0;tr.ru[0].position.z=tr.ru[5].position.z=-3;tr.position.set(0,0,0);tr.rotation.set(0,0,0);gu.position.x=-3;gu.faros.forEach(f=>f.visible=true);SP('#fff',0,[0,10,10],[0,0,0]);p1.intensity=p2.intensity=0;p1.distance=p2.distance=0;sun.intensity=0};
// ---- escenas de la Parte 2 ----
const cr_=()=>{};
const fcab=(g,c='#9cc8ff')=>{cabina(0,{q:1,H:1.0,l:0,S:.5});fogc('#0b1a36',10,70);HL('#b2c8f4','#2c3650',1.1);SU('#dbe6ff',.8,[-7,12,14],[0,3,0],14);PT(p1,'#58b8ff',5,1.9,3.2,2.4,12);PT(p2,c,9,0,6.8,3.4,15);cab.pinta(.6,1,g);cab.tab(0,'2:00',0);cab.cor.forEach(q=>q.visible=true);cab.mic.visible=cab.cable.visible=false;niebla(g,0,2,-1.5,9,3,2,2.4,.16,14,1);cab.position.y=Math.sin(g*2)*.03};
const manos=(p)=>{p.aL.rotation.x=p.aR.rotation.x=-.7;p.aL.rotation.z=-.12;p.aR.rotation.z=.12};
const empuja=(g,t)=>{camino(0,{d:0,b:130,h:1.05});const z=t*1.6;troca(0,{q:1,z});tr.haz.forEach(h=>h.visible=false);fant(-54.6+z,.9,{g,y:.95});SP('#cfe2ff',3,[-12,8,-46],[-1,5,-55],.6,.6);chispas(g,-3.4,3.4,-53.4+z);PT(p2,'#5ab4ff',30,0,3,-55,22);niebla(g,-3,1,-52,24,2,20,5,.16,26,2)};
const laFoto=(g)=>{fogc('#2a2430',60,200);HL('#fff2dc','#a88a60',1.55);SU('#ffe9c0',1.1,[-8,14,16],[0,3,0],14);foto.visible=true;on(tio,-1.55,0,0,.12,1);tio.face('smile');tio.aL.rotation.x=0;on(gue,.75,0,.1,-.1,1);gue.face('smile');gue.aL.rotation.z=-.9;gue.aL.rotation.x=.25;on(sr,3.15,0,-.6,-.12,1);sr.face('smile')};
const recTono=()=>{fogc('#2c2018',24,150);HL('#e8c08a','#4a3420',1.05);SU('#ffd9a0',.8,[-30,46,20],[0,2,0],40)};
const recuerdo=(g)=>{camino(0,{d:0});recTono();fogc('#2c2018',22,120)};
const lz=sph(.3,new T.MeshBasicMaterial({color:'#fff0c0',fog:false}),0,0,0,sc);const linterna=(x,y,z)=>{lz.visible=true;lz.position.set(x,y,z);PT(p2,'#ffdf9a',26,x,y+.3,z+.4,20)};
const escena=(g)=>{camino(0,{d:0,a:18,b:110,h:1.15,s:.7});PT(p1,'#b4c4ee',15,-4,8,11,26)};
const bordado=(g,k)=>{fogc('#1a1420',30,90);HL('#fff0d8','#5a4636',1.25);SU('#ffe9c0',1.0,[-5,16,10],[0,8,0],8);bord.visible=true;bord.position.set(0,8,0);bord.rotation.set(-.08,.12*Math.sin(g*.9),.04);bord.sac(k);if(k<.97){manoR.visible=true;manoR.position.set(-2.6+k*5.6,7.7+Math.sin(g*16)*.35,1.0);manoR.rotation.set(0,.25,-.25);manoR.scale.setScalar(.95)}};
const manoR=mkMano('#b97a4c','#ffbe1a');sc.add(manoR);
const cieloT=new T.Mesh(new T.PlaneGeometry(700,300),new T.MeshBasicMaterial({fog:false,depthWrite:false,map:tex(256,512,(c)=>{const q=c.createLinearGradient(0,0,0,512);q.addColorStop(0,'#4a6fb0');q.addColorStop(.42,'#c98fa0');q.addColorStop(.7,'#ffb46a');q.addColorStop(.82,'#ffe2a0');q.addColorStop(1,'#ffcf8a');c.fillStyle=q;c.fillRect(0,0,256,512);c.fillStyle='#fff6d8';c.beginPath();c.ellipse(140,372,9,26,0,0,7);c.fill()})}));sc.add(cieloT);
const amanece=(g)=>{camino(0,{d:0});fogc('#f0b888',60,300);HL('#ffe0c0','#6a5a48',1.35);SU('#ffc27a',1.5,[34,22,26],[-2,2,2],36);cieloT.visible=true;cieloT.position.set(0,60,-160);niebla(g,0,1,-22,70,2,30,9,.12,24,1)};
const otro=(g,x,z,r)=>{on(ram,x,0,z,r,g);cr.visible=true;ram.face('blank');ram.aR.rotation.x=-2.8;ram.aR.rotation.z=.12+Math.sin(g*5)*.4};
const oscuro=()=>{HL('#5a70a8','#1c2230',.55)};
const recamara=(g)=>{fogc('#141a30',40,120);HL('#8f9fe0','#3a3050',1.0);SU('#b9c8ff',.9,[-9,16,8],[0,1,-3],12);PT(p2,'#ffd08a',9,4.2,5,-4.6,14);cama.visible=true;on(ram,0,2.05,-.9,0,0);ram.b.rotation.x=-P/2;ram.b.scale.y=1;ram.aL.rotation.x=ram.aR.rotation.x=0;cama.cob.scale.z=1+Math.sin(g*2)*.004};
const fin=(t,g,mini)=>{
 if(mini){camino(0,{d:0,a:22,b:130,h:.95});fant(-7.5,1.05,{q:1,y:.2,s:1});gu.position.x=0;SP('#fff2dc',3,[-3,8,16],[0,3,0],.5,.7);on(ram,.1,-.6,2.2,-.05,t);cr.visible=true;ram.face('firm',0,-.1);ram.aR.rotation.x=-2.9;ram.aR.rotation.z=.25;PT(p2,'#6ab8ff',14,-6,5,3,18);niebla(3,0,3,-5,26,6,6,8,.12);C3([.1,3.9,11.2],[.1,3.2,0],50);return}
 const k=ss(0,.7,t);camino(0,{d:0,a:16,b:90,h:.85,s:.5});letra(2.5,-8,-.1,.95);otro(g,-.2,0,0);SP('#fff2cc',3,[1,7,18],[0,3,0],.4,.7);niebla(g,0,3,-5,28,8,6,9,.24);niebla(g,0,3,-5,28,8,6,9,.24);C3([0,3.5,lerp(12.5,9.3,k)-t*.15],[0,3.35,0],48)};

window.draw=(i,t,d,g)=>{reset();gu.scale.setScalar(1);const f=SHOTS[i][1],u=cl(t/d);if(f=='final')fin(t,g);else if(f=='mini')fin(1,g,1);else f(t,u,d,g);
 halo.forEach(h=>{if(h.visible){const d=h.position.distanceTo(cam.position);h.position.lerp(cam.position,Math.min(.4,2.6/d))}});
 if(shake){cam.position.x+=Math.sin(g*61)*shake;cam.position.y+=Math.sin(g*73+1)*shake;cam.rotateZ(Math.sin(g*47)*shake*.12)}R.render(sc,cam)};
window.frame=(i,t,d,g,q=.92)=>{draw(i,t,d,g);return R.domElement.toDataURL('image/jpeg',q)};

window.mini=()=>{reset();gu.scale.setScalar(1);fin(1,1,1);R.render(sc,cam);return R.domElement.toDataURL('image/png')};
document.fonts.load('bold 40px Poppins').finally(()=>{window.READY=1});
