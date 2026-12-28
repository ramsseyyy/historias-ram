import {T,mat,box,rbox,cyl,sph,tex,group,rnd,cl,ss,lerp,L3} from './libh.js';
import {mkRam,mkMama} from './ram.js';
import {kitchen,sala} from './casa.js';
import {mkBolsa,mkManoA,anillo,mkTono,mkComadre,mkHielos,mkRey,mkTapa,mkGuardia,letrero,bola,mkCal,mundo,hy,plumas,controles,tijera,ligas,topers,tapas,sombrillas,rio,tunel,hoyo,frijoles,mkFrij,corazones,COL} from './bolsa.js';
import W0 from '../audio/palabras.json';
const Q=new URLSearchParams(location.search),W=+(Q.get('w')||1080),H=Math.round(W*16/9),P=Math.PI;
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;document.body.style.margin=0;document.body.appendChild(R.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(45,9/16,.1,900);sc.fog=new T.Fog('#fff',40,160);sc.background=new T.Color('#fff');
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),spot=new T.SpotLight('#fff',0,0,.5,.4,0),p1=new T.PointLight('#fff',0,0,1);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;sc.add(hemi,sun,sun.target,spot,spot.target,p1);
const ram=mkRam(),tono=mkTono(),ma=mkMama(),ma2=mkMama(),com=mkComadre(),hie=mkHielos(),rey=mkRey(),tapa=mkTapa();
[ma,ma2].forEach(m=>{const a=anillo(m.aR,.19,0,-1.45,.5);a.children[1].position.set(0,0,.05)});
const bb=mkBolsa(),bR=mkBolsa('#ffbe1a','#e8222e',1),bs=[['#ff8ab8','#7a1f4a'],['#8fe0ff','#174a8a'],['#c8f08a','#2a6a2a']].map(c=>mkBolsa(...c));
[-1,1].forEach(d=>{const q=rbox(.62,.4,.3,d<0?'#e8222e':'#1a100d',d*.33,2.66,1.22,bR,.1);q.rotation.z=-d*.25});
const mano=mkManoA(),gua=[0,1,2,3,4,5].map(mkGuardia),cR=mkCal('#2f6fd0'),cL=mkCal('#ff5d6c','#ffe45c');
const codo=bola(.72,'#f6f8fc',ram.aR,0,-.8,0),rod=bola(.68,'#f6f8fc',ram.lR,0,-.85,0);[codo,rod].forEach(o=>{const t=box(.5,.16,.05,'#e0283c',0,0,.62,o);t.rotation.z=.2});
const T1=letrero('¡CRUJ!','#ffe45c',1.5),T2=letrero('¡NADA!','#ff5d6c',1.5),T3=letrero('¡CLIC!','#7cff6b',2),T4=letrero('MARZO','#ff5d6c',1.6,'#fff'),T5=letrero('ZZZ','#ffffff',.9),T6=letrero('¡NO!','#ff5d6c',1.4),T7=letrero('TOC TOC','#ffe45c',1.5);const LET=[T1,T2,T3,T4,T5,T6,T7];
const bol=[];for(let i=0;i<22;i++)bol.push(bola(.5,COL[i%10],sc));
const fr=group(sc);mkFrij(fr);const cor=corazones(sc);
const got=[];for(let i=0;i<14;i++)got.push(sph(.2,'#ff7a2e',0,0,0,sc));
// caja donde "guardan" a Ram y Toño
const caja=group(sc);{const v=new T.MeshLambertMaterial({color:'#8ad8ff',transparent:true,opacity:.34,depthWrite:false});rbox(6.4,3.2,.18,v,0,1.6,1.9,caja,.08);rbox(6.4,3.2,.18,v,0,1.6,-1.9,caja,.08);[-1,1].forEach(s=>{rbox(.18,3.2,3.8,v,s*3.2,1.6,0,caja,.08);rbox(.34,.34,4.2,'#2f9df0',s*3.2,3.3,0,caja,.1)});[-1,1].forEach(s=>rbox(6.6,.34,.34,'#2f9df0',0,3.3,s*1.95,caja,.1));box(6.4,.2,3.8,'#5ab4e8',0,.1,0,caja)}
// tapas sueltas para probar
const pr=[rbox(1.6,.22,1.2,'#4fd08a',0,0,0,sc,.08),cyl(3.4,3.4,.25,'#ffe45c',0,0,0,sc,30),rbox(2.4,.25,5.4,'#8a6bff',0,0,0,sc,.1),cyl(1,1,.3,'#ff7a3d',0,0,0,sc,6)];
const bq=box(2.6,1,1.8,'#3dbbb0',0,0,0,sc);
const vela=box(26,.1,20,'#ffe9c4',0,-.1,0,sc);vela.visible=false;
const gente=[ram,tono,ma,ma2,com,hie,rey,tapa],sets=[plumas,controles,tijera,ligas,topers,tapas,sombrillas,rio],objs=[bb,bR,...bs,mano,...gua,cR,cL,T1,T2,T3,T4,T5,T6,T7,...bol,...frijoles,...cor,...got,caja,...pr,vela,bq,mundo,tunel,hoyo,kitchen,sala,...sets];
sc.add(...gente.map(p=>p.g),...objs.filter(o=>!o.parent));
sala.cielo.material.color.set('#8fd4ff');sala.children.forEach(o=>{if(o.geometry&&o.geometry.type=='CircleGeometry')o.visible=false});
const C3=(p,l,f=45,roll=0)=>{cam.fov=f;cam.updateProjectionMatrix();cam.position.set(...p);cam.lookAt(...l);cam.rotateZ(roll)};
const move=(p,q,l,m,k,f,g)=>C3(L3(p,q,k),L3(l,m,k),g?lerp(f,g,k):f);
const HL=(a,b,i)=>{hemi.color.set(a);hemi.groundColor.set(b);hemi.intensity=i};
const SU=(c,i,p,t=[0,3,0],s=14)=>{sun.color.set(c);sun.intensity=i;sun.position.set(...p);sun.target.position.set(...t);const k=sun.shadow.camera;k.left=k.bottom=-s;k.right=k.top=s;k.near=1;k.far=160;k.updateProjectionMatrix()};
const PT=(c,i,x,y,z,d=0)=>{p1.color.set(c);p1.intensity=i;p1.position.set(x,y,z);p1.distance=d};
const fogc=(c,a,b)=>{sc.fog.color.set(c);sc.background.set(c);sc.fog.near=a;sc.fog.far=b};
let shake=0;
const on=(p,x,y,z,r=0,t=0)=>{p.reset();p.g.visible=true;p.at(x,y,z,r);p.idle(t,x);p.head.rotation.y=0;return p};
const ha=(v,g)=>W0.some(w=>(w.voz||'n')==v&&g>=w.start-.02&&g<=w.end+.04)&&(g*8.5)%1<.58;
const pop=(o,t,x,y,z,s=1)=>{if(t<0)return;o.visible=true;o.position.set(x,y,z);const k=(t<.12?lerp(.3,1.25,t/.12):lerp(1.25,1,ss(.12,.25,t)))*s;o.scale.set(o.s0[0]*k,o.s0[1]*k,1);o.material.rotation=Math.sin(t*9)*.05};
const plast=(k)=>{codo.visible=k>=1;rod.visible=k>=2};
// ---- ambientes ----
const mun=(g,...s)=>{mundo.visible=true;mundo.cal.visible=mundo.pun.visible=true;fogc('#ffe2ee',45,210);HL('#ffffff','#e6bfe0',1.8);SU('#fff1d6',1.35,[-14,28,18],[0,2,-2],20);s.forEach(o=>o.visible=true)};
const coc=(g,b=1)=>{kitchen.visible=true;kitchen.mesa.visible=kitchen.silla.visible=false;kitchen.foco.visible=false;kitchen.vapor(g);fogc('#f6ecd6',60,160);HL('#fffaf0','#ecccb0',2.5);SU('#fff0d0',1.7,[4,11.5,13],[-1,2,-3],13);if(b){bolsa(g)}};
const BX=-3.2,BZ=-2.6,bolsa=(g,k=1,x=BX,z=BZ,s=1.35)=>{bb.visible=true;bb.position.set(x,0,z);bb.rotation.set(0,0,0);bb.scale.set(s,s*k,s);bb.lleno.visible=true};
const banco=(y=1.7)=>{bq.visible=true;bq.position.set(BX,y/2,BZ-2.2);bq.scale.y=y},mete=(g,y,rx,f,a=-1.15)=>{banco();on(ram,BX,y,BZ-2.15,0,g);plast(0);ram.b.rotation.x=rx;ram.face(f,0,.5);ram.aL.rotation.x=ram.aR.rotation.x=a},lluvia=(g,x,y,z,v=1,n=22)=>bol.slice(0,n).forEach((m,i)=>{const u=(g*1.1*v+rnd(i))%1,a=rnd(i+3)*6.28;m.visible=true;m.position.set(x+Math.cos(a)*u*4.4,y+u*6-u*u*7,z+Math.sin(a)*u*3+u*1.2);m.rotation.set(g*5+i,g*4,0);m.scale.setScalar(.5+rnd(i)*.6)});
const cae=(g,v)=>{tunel.visible=true;tunel.cae(g,v);fogc('#f3f0ff',16,62);HL('#ffffff','#e6c8f0',1.6);SU('#fff',1,[4,20,16],[0,0,0],10)};
const vuela=(p,g)=>{p.aL.rotation.z=-2.2+Math.sin(g*17)*.4;p.aR.rotation.z=2.2-Math.sin(g*15)*.4;p.lL.rotation.x=Math.sin(g*14)*.7;p.lR.rotation.x=-Math.sin(g*14)*.7};
const baja=(x,y,z,s=3.2,r=0)=>{mano.visible=true;mano.position.set(x,y,z);mano.rotation.set(0,0,P/2+r);mano.scale.setScalar(s)};
const cielo=(x=0,y=34,z=-34,rx=.75)=>{hoyo.visible=true;hoyo.position.set(x,y,z);hoyo.rotation.set(rx,0,0)};
const guard=(g,r=5)=>gua.forEach((q,i)=>{q.visible=true;q.scale.setScalar(1.35);const x=(i-2.5)*2.3;q.position.set(x,Math.abs(Math.sin(g*9+i))*.18,-3.4-Math.abs(i-2.5)*.8);q.rotation.set(0,-x*.05,0);q['l-1'].rotation.x=Math.sin(g*18)*.5;q.l1.rotation.x=-Math.sin(g*18)*.5;q.emb.visible=true});
const dos=(g,a='worry',b='worry',x=1.25,z=0)=>{on(ram,-x,0,z,.12,g);on(tono,x,0,z,-.12,g+1);ram.face(a);tono.face(b);plast(1)};
const llora=(g,x,y,z)=>got.forEach((m,i)=>{const u=(g*1.3+rnd(i))%1;m.visible=true;const s=i%2?1:-1;m.position.set(x+s*(.75+u*.9),y+u*1.1-u*u*3.6,z+.2+u*.9);m.scale.set(1,1.35,.8)});
const patas=(g,k)=>{on(ram,BX,7.2-k*4.2,BZ,0,0);ram.g.rotation.set(0,Math.sin(g*6)*.3,P);const s=Math.sin(g*30);ram.lL.rotation.x=s*.9;ram.lR.rotation.x=-s*.9;ram.lL.rotation.z=.2;ram.lR.rotation.z=-.2;bb.lleno.visible=false};
const SHOTS=[
// 1 · gancho
[0,(t,u,d,g)=>{coc(g);bb.lleno.visible=false;const s=1+Math.sin(g*22)*.03;bb.scale.set(1.35/s,1.35*s,1.35/s);on(ram,BX,lerp(2.5,1.25,u*u),BZ,Math.sin(g*8)*.25,g);plast(0);ram.face('scream');ram.aL.rotation.z=-2.4+Math.sin(g*20)*.4;ram.aR.rotation.z=2.4+Math.sin(g*18)*.4;lluvia(g,BX,4.8,BZ-5.6,.8,18);shake=.05;move([BX+.3,6.0,6.6],[BX,5.8,5.0],[BX,4.9,BZ],[BX,4.5,BZ],u,54)}],
[1.35,(t,u,d,g)=>{coc(g);patas(g,ss(.3,.95,u));const s=u>.88?1+Math.sin((u-.88)*50)*.16:1+Math.sin(g*24)*.03;bb.scale.set(1.35/s,1.35*s,1.35/s);if(u>.93)bb.lleno.visible=true;lluvia(g,BX,4.6,BZ-1.5,1,8);shake=.05;C3([BX+1.6,4,8.4],[BX+.1,4.3,BZ],54,.05)}],
[2.45,(t,u,d,g)=>{coc(g);on(ma,2.2,0,-3.0,-.1,g);ma.face(ha('mama',g)?'scream':'smile',-.4,0);ma.aL.rotation.z=-.8;ma.aR.rotation.z=2.45;C3([1.9,4.9,2.9-u*.7],[2.2,4.6,-3.0],50,-.04)}],
[3.5,(t,u,d,g)=>{coc(g);on(ma,2.2,0,-3.0,.1,g);ma.face(ha('mama',g)?'talk':'smile',.2,0);ma.aR.rotation.z=2.45+Math.sin(g*9)*.14;ma.head.rotation.z=.08;C3([3.2,5,5.4-u*.7],[3.1,4.7,-3.0],48,.04)}],
[4.75,(t,u,d,g)=>{mun(g);on(ram,0,0,0,0,g);plast(0);ram.face(ha('n',g)?'smile':'n');ram.aR.rotation.z=2.6+Math.sin(t*13)*.35;ram.b.position.y=Math.abs(Math.sin(t*8))*.2;C3([0,3.6,8.8-u*1.2],[0,3.1,0],50)}],
[5.75,(t,u,d,g)=>{mun(g);on(ram,0,0,0,.25,g);plast(0);ram.face('firm',.3,0);ram.aR.rotation.x=-1.15;ram.aL.rotation.x=-1.15;ram.b.rotation.y=Math.sin(t*4)*.15;C3([-1.4,2.2,6.4],[0,3.5,0],48,.06)}],
[6.75,(t,u,d,g)=>{mun(g,plumas,ligas);on(ram,0,0,2,P,g);ram.aR.rotation.x=-2.2;move([5,3,15],[-3.5,8.5,14],[0,4.5,-6],[0,3.6,-8],ss(0,1,u),58)}],
[8.72,(t,u,d,g)=>{mun(g);on(ram,0,0,0,0,g);plast(t>.35?1:0);ram.face('fear',.4,.4);ram.aR.rotation.x=-1.3;ram.aR.rotation.z=.5;ram.b.position.x=Math.sin(g*34)*.02;pop(T1,t-.38,1.1,5.0,.5,.8);C3([.6,3.7,5.6-u*.7],[.25,3.35,0],50)}],
[9.72,(t,u,d,g)=>{mun(g);bR.visible=true;bR.scale.setScalar(1.25);const k=ss(0,.14,t);bR.position.set(0,.05,0);bR.scale.y=1.25*(k+Math.sin(t*16)*.12*(1-u));bR.rotation.y=Math.sin(t*7)*.25;bR.f.material=ram.f.material;ram.face('worry');bR.f.material=ram.f.material;[2.2,-2.4].forEach((x,i)=>{bs[i].visible=true;bs[i].position.set(x*1.5,hy(x*1.5,-4),-4);bs[i].scale.setScalar(1.1)});C3([0,3.1,9-u*1.4],[0,2.4,0],50,-.04)}],
// 2 · la cocina
[10.68,(t,u,d,g)=>{coc(g);on(ma,2.4,0,-3.6,P,g);ma.aR.rotation.x=-1.4+Math.sin(g*7)*.2;on(ram,lerp(1.6,-.6,u),0,1.5,-1.9,g);ram.walk(t,13,.7);ram.face('smile');plast(0);move([3.4,6.6,13],[2.4,6,11.6],[-.6,3.4,-2],[-1,3.2,-2],u,56)}],
[11.85,(t,u,d,g)=>{coc(g);bb.rotation.y=Math.sin(g*2)*.06;move([BX+2,4.2,6.5],[BX+.4,4.6,3.4],[BX,2.8,BZ],[BX,2.9,BZ],ss(0,1,u),50)}],
[12.98,(t,u,d,g)=>{fogc(['#ffd23d','#5ad0c0','#ff9ac0'][Math.min(2,Math.floor(u*3))],60,200);HL('#fff','#e0b0d0',1.5);SU('#fff',1.2,[-6,14,14],[0,2,0],10);const i=Math.min(2,Math.floor(u*3)),v=u*3-i;const b=bs[i];b.visible=true;b.position.set(0,0,0);b.scale.set(1.5,1.5*(1+Math.sin(v*14)*.1*(1-v)),1.5);b.rotation.y=(i-1)*.35+v*.2;C3([0,3.6,9.4],[0,2.8,0],48,(i-1)*.05)}],
[14.08,(t,u,d,g)=>{coc(g);mete(g,2.85,.12,'n',-.7);C3([BX+.5,6.4,5.2-u*.5],[BX,5.5,BZ],52,.03)}],
[14.8,(t,u,d,g)=>{coc(g);mete(g,2.85,.05,'worry',-2.2);ram.aL.rotation.z=-.5;ram.aR.rotation.z=.5;lluvia(g,BX,4.8,BZ-1.6,1.1,13);C3([BX-.6,6.3,5.4],[BX,5.6,BZ],52,-.05)}],
[15.58,(t,u,d,g)=>{coc(g);mete(g,2.45,.22,'firm',-.6);ram.b.position.x=Math.sin(g*22)*.05;bb.rotation.z=Math.sin(g*20)*.03;C3([BX+.8,6.8,4.4-u*.4],[BX,5.3,BZ],50,.05)}],
[16.36,(t,u,d,g)=>{coc(g);mete(g,2.9,-.1,'shock',0);ram.aL.rotation.z=-2.3;ram.aR.rotation.z=2.3;lluvia(g,BX,4.6,BZ-1.2,1.5,22);C3([BX,5.8,6.8],[BX,5.4,BZ],54)}],
[17.08,(t,u,d,g)=>{coc(g);banco(2);patas(g*.5,lerp(-.12,.06,u));ram.aL.rotation.z=-.7;ram.aR.rotation.z=.7;C3([BX+1.6,6,7.6-u*.6],[BX,5.4,BZ],54,-.04)}],
// la mano que lo jala sale de ADENTRO y trae el anillo (pista)
[17.95,(t,u,d,g)=>{tunel.visible=true;tunel.cae(2,0);fogc('#b9a8d8',6,34);HL('#e8ddff','#7a5a9a',1.3);SU('#fff',.9,[2,20,8],[0,0,0],8);on(ram,0,1.2,-1,0,g);ram.face(t>.14?'shock':'n',t>.14?.6:0,0);ram.b.rotation.x=.2;const k=ss(.0,.2,t),q=ss(.32,.5,t)*2.6;ram.g.position.y=1.2-q;mano.visible=true;mano.position.set(lerp(5.0,1.75,k),3.35-q,.55);mano.rotation.set(0,-.2,.05);mano.scale.setScalar(1.35);if(t>.2)shake=.07;C3([.5,4.3,6.2],[.5,3.7,-1],54,.05)}],
[18.42,(t,u,d,g)=>{coc(g);patas(g,.15+.85*ss(.12,.4,t));if(t>.38)bb.lleno.visible=true;const s=t>.36?1+Math.sin((t-.36)*40)*.12:1.05;bb.scale.set(1.35/s,1.35*s,1.35/s);shake=.06;C3([BX-1.2,4.6,8.2],[BX,4.6,BZ],54,-.06)}],
// 3 · la caída
[18.86,(t,u,d,g)=>{cae(g,46);on(ram,Math.sin(g*3)*.5,-2,0,g*1.5,g);ram.g.rotation.x=.4;ram.g.rotation.z=Math.sin(g*4)*.7;ram.face('scream');vuela(ram,g);shake=.03;C3([0,5.6,8.4],[0,.6,0],58)}],
[19.75,(t,u,d,g)=>{cae(g,34);on(ram,0,-1.8,0,.85,g);ram.b.rotation.x=-.25;ram.sentado;ram.lL.rotation.x=ram.lR.rotation.x=-1.45;ram.aR.rotation.x=-2.3;ram.aR.rotation.z=-.35;ram.face('blank',.4,-.5);pop(T5,t-.35,1.5,3.6+t*.3,.4,1);C3([-.5,2.2,7.4-u*.5],[0,1.2,0],50,.05)}],
[20.62,(t,u,d,g)=>{mun(g);const k=cl(t/.42),y=k<1?lerp(9,.2,k*k):.2+Math.abs(Math.sin((t-.42)*6))*1.3*(1-ss(.42,1.2,t));on(ram,0,y,0,.55,g);plast(0);ram.face(k<1?'scream':'shock');vuela(ram,k<1?g:0);ram.lL.rotation.x=ram.lR.rotation.x=-1.4;ram.g.position.y-=k<1?0:1;if(t>.4&&t<.55)shake=.12;if(k>=1)[cR,cL].forEach((c,i)=>{c.visible=true;c.position.set((i?1:-1)*(1+(t-.4)*3),1+(t-.4)*7-(t-.4)**2*6,1);c.rotation.z=g*6});C3([1,3.4,9.6],[0,3.3,0],52)}],
[21.88,(t,u,d,g)=>{mun(g);on(ram,0,-1,0,.2,g);plast(0);ram.lL.rotation.x=ram.lR.rotation.x=-1.4;ram.face('shock',.3,.3);move([1.5,4,7],[3,6.6,14],[0,2.4,0],[0,2.6,-4],ss(0,1,u),52)}],
[22.7,(t,u,d,g)=>{mun(g);on(ram,0,-1,0,.2,g);ram.lL.rotation.x=ram.lR.rotation.x=-1.4;ram.face('shock');plast(0);move([6,12,22],[10,22,34],[0,2,-8],[0,2,-12],u,56)}],
[23.28,(t,u,d,g)=>{mun(g);on(ram,0,0,0,0,g);plast(0);ram.face('worry',t%.5<.25?-.5:.5,0);ram.aL.rotation.x=ram.aR.rotation.x=-1.9;[cL,cR].forEach((c,i)=>{c.visible=true;c.position.set((i?1:-1)*1.3,2.8,1.9);c.rotation.set(0,0,(i?-1:1)*.15+Math.sin(g*8+i)*.1);c.scale.setScalar(.8)});C3([0,3.8,7.4],[0,3.4,0],48)}],
[23.92,(t,u,d,g)=>{mun(g);on(ram,0,0,0,0,g);plast(0);ram.face('tender');ram.aL.rotation.x=ram.aR.rotation.x=-1.5;ram.aL.rotation.z=.5;ram.aR.rotation.z=-.5;cR.visible=true;cR.position.set(0,2.2,1.5);cR.rotation.set(0,0,Math.sin(g*8)*.15);cR.scale.setScalar(.95);ram.b.rotation.z=Math.sin(g*8)*.08;C3([-.4,3.8,5.7-u*.5],[0,3.4,0],50,.04)}],
// 4 · Toño
[24.76,(t,u,d,g)=>{mun(g);on(tono,0,lerp(-4.2,-1.4,ss(.0,.3,t)),0,0,g);tono.face(ha('tono',g)?'talk':'blank',Math.sin(g*3)*.5,0);tono.aL.rotation.z=-1.1;tono.aR.rotation.z=1.1;for(let i=0;i<10;i++){const m=[cR,cL][i%2];}lluviaC(g,t);C3([.4,3,6.4-u*.5],[0,2.4,0],50,-.04)}],
[25.78,(t,u,d,g)=>{mun(g);on(tono,0,-1.4,0,0,g);tono.face(ha('tono',g)?'talk':'worry',.3,-.3);tono.head.rotation.z=Math.sin(g*4)*.12;C3([-.5,2.7,4.1-u*.3],[0,2.7,0],50,.05)}],
[26.72,(t,u,d,g)=>{mun(g);dos(g,'smile','tender',1.15);plast(0);ram.aR.rotation.x=-1.4;ram.b.position.y=Math.abs(Math.sin(g*10))*.25;tono.aL.rotation.x=-.6;C3([0,4.2,9-u*.6],[0,3.1,0],50)}],
[28.02,(t,u,d,g)=>{coc(g);on(tono,lerp(2.6,-.6,u),0,1,-1.7,g);tono.walk(t,12,.7);tono.face('smile');tono.asas.visible=false;tono.bol.forEach(b=>b.visible=false);C3([1.2,5,11],[-.8,3.2,-1],52)}],
[29.42,(t,u,d,g)=>{coc(g);bb.scale.y*=1+Math.sin(t*18)*.07*(1-u);pop(T4,t,BX+.4,6.2,BZ+1.5,1.15);C3([BX+1,5,6],[BX+.3,4.2,BZ],54,.05)}],
[30.05,(t,u,d,g)=>{mun(g);on(tono,0,0,0,0,g);tono.face('sad',0,-.6);tono.head.rotation.x=.12;tono.asas.scale.setScalar(ss(.45,.6,t)+.35*Math.sin(cl((t-.6)/.4)*P*3)*(1-cl((t-.6)/.4)));tono.asas.visible=t>.45;tono.aL.rotation.x=-2.4;C3([.3,5,4.6-u*.4],[0,4.35,0],48,-.04)}],
[31.46,(t,u,d,g)=>{mun(g);HL('#c7b4ff','#6a4a8a',.95);SU('#ffd0a0',1.1,[0,-3,12],[0,3,0]);fogc('#a890d8',14,80);on(tono,.0,0,0,0,g);tono.face(ha('tono',g)?'talk':'blank');tono.aL.rotation.x=-1.9;tono.aL.rotation.z=.2;C3([0,3.3,5.8-u*1],[0,3.7,0],48,.05)}],
[33.25,(t,u,d,g)=>{mun(g);HL('#c7b4ff','#6a4a8a',.95);SU('#ffd0a0',1.1,[0,-3,12],[0,3,0]);fogc('#a890d8',14,80);on(tono,0,0,0,0,g);tono.face(ha('tono',g)?'talk':'blank',Math.sin(g*2.4)*.6,-.3);tono.head.rotation.z=.16;C3([-.4,3.9,3.9-u*.7],[0,3.95,0],48,-.06)}],
[35.74,(t,u,d,g)=>{mun(g);on(ram,0,0,0,0,g);plast(0);ram.face('smile');ram.b.position.y=Math.abs(Math.sin(t*16))*.2;ram.head.rotation.x=-.15;C3([0,3.5,6.2],[0,3.5,0],50)}],
[36.28,(t,u,d,g)=>{mun(g);on(ram,0,0,0,0,g);plast(t>.18?1:0);ram.face(t>.18?'shock':'smile',t>.4?.7:0,t>.4?.6:0);ram.aR.rotation.x=-1.5;ram.aR.rotation.z=.45;codo.rotation.y=g*3;pop(T1,t-.2,1.2,4.7,1.2,.85);if(t>.18&&t<.32)shake=.08;C3([1.1,3.7,5-u*.5],[.45,3.3,.2],50,.05)}],
// 5 · las cosas perdidas
[37.28,(t,u,d,g)=>{mun(g,sombrillas);dos(g,'scream','scream',1.2);[ram,tono].forEach((p,i)=>{p.walk(g+i*.2,17,1);p.g.rotation.y=0;p.b.rotation.x=.15});mundo.cal.visible=mundo.pun.visible=true;const z=t*9;C3([Math.sin(t*3)*.6,3.4,8.6],[0,3.1,0],54,Math.sin(g*9)*.03);sombrillas.position.z=-z-4}],
[38.42,(t,u,d,g)=>{mun(g,plumas,ligas);dos(g,'n','n',1.2,4);ram.g.rotation.y=tono.g.rotation.y=P;ram.aL.rotation.z=-1.8;tono.aR.rotation.z=1.8;move([0,3.4,12.5],[0,9,17],[0,4.4,-4],[0,4.2,-8],ss(0,1,u),58)}],
[39.52,(t,u,d,g)=>{mun(g,plumas);on(ram,0,0,2,.3,g);plast(1);ram.face('shock',.3,-.6);ram.head.rotation.x=-.2;ram.head.rotation.y=.3;C3([-2,1.4,9.6],[0,5.6,-3],60,.06)}],
[40.2,(t,u,d,g)=>{mun(g,controles);on(tono,.4,0,2,.2,g);tono.face('shock',0,-.6);tono.aL.rotation.x=tono.aR.rotation.x=-2.7;C3([1.6,1.6,9.4],[0,5.4,-3],60,-.06)}],
[40.88,(t,u,d,g)=>{mun(g,tijera);tijera.position.set(0,0,-4);tijera.t.rotation.y=Math.sin(g*3)*.45;tijera.t.scale.setScalar(1.25);on(ram,-1.5,0,2.4,P,g);on(tono,1.5,0,2.4,P,g);plast(1);[ram,tono].forEach(p=>{p.b.rotation.x=.35+Math.sin(g*8)*.2;p.aL.rotation.x=p.aR.rotation.x=-2.4});C3([0,4.6,12.4-u],[0,4.9,-4],56)}],
[41.76,(t,u,d,g)=>{mun(g,ligas);on(ram,0,3.1+Math.abs(Math.sin(t*8))*1.6,-3.6,Math.sin(g*4)*.6,g);plast(1);ram.face('smile');ram.aL.rotation.z=-2.4;ram.aR.rotation.z=2.4;C3([1,5.6,9],[0,4.6,-6],56,.04)}],
[42.98,(t,u,d,g)=>{mun(g);on(hie,.3,0,0,0,g);hie.face('n',.3,0);hie.aR.rotation.x=-.5;hie.aL.rotation.z=-2.4+Math.sin(g*8)*.3;move([-.8,4,13],[-.6,4.2,11.4],[-.1,3.9,0],[-.2,4.1,0],u,52)}],
[44.05,(t,u,d,g)=>{mun(g);on(hie,.3,0,0,0,g);hie.face('smile');hie.aR.rotation.x=-.5;for(let i=0;i<3;i++){got[i].visible=true;got[i].position.set(1.8,1-(t*2+i*.3)%1,1)}C3([.7,4.4,4.6],[.3,4.4,0],48,-.04)}],
// 6 · los tópers
[44.6,(t,u,d,g)=>{mun(g);on(ram,0,0,0,.2,g);plast(1);ram.face('firm',Math.sin(g*4)*.6,-.3);ram.aL.rotation.x=-1.35;ram.aL.rotation.z=.35;C3([-.6,4.1,6-u*.5],[0,3.5,0],50,.06)}],
[45.52,(t,u,d,g)=>{mun(g,topers);mundo.cal.visible=mundo.pun.visible=false;on(ram,0,0,3,P,g);plast(1);move([0,3.4,11],[0,14,18],[0,3,-8],[0,2,-16],ss(0,1,u),58)}],
[46.66,(t,u,d,g)=>{mun(g,topers);mundo.cal.visible=mundo.pun.visible=false;const z=lerp(2,-14,u);C3([Math.sin(u*5)*1.5,5.6,z],[0,.4,z-6.5],60,Math.sin(u*6)*.08)}],
[47.84,(t,u,d,g)=>{mun(g,topers);mundo.cal.visible=mundo.pun.visible=false;dos(g,'worry','blank',1.15,3);ram.head.rotation.y=.4;tono.head.rotation.y=-.4;ram.face('worry',.5,0);tono.face('worry',-.5,0);C3([0,4,9.6-u*.4],[0,3.5,3],50)}],
[48.44,(t,u,d,g)=>{mun(g,topers);mundo.cal.visible=mundo.pun.visible=false;guard(g);gua.forEach((q,i)=>{q.emb.scale.setScalar(1+Math.max(0,Math.sin(g*14+i))*.25)});shake=t>.55?.03:0;C3([-1.6+u*2,4.6,7.6-u],[0,1.9,-4],56,.05)}],
[49.66,(t,u,d,g)=>{mun(g);dos(g,'smile','smile',1.1);[ram,tono].forEach((p,i)=>{p.b.position.y=Math.abs(Math.sin(g*11+i))*.7;p.aL.rotation.z=-2.6;p.aR.rotation.z=2.6});C3([0,4.2,8.4],[0,3.6,0],52)}],
[50.84,(t,u,d,g)=>{mun(g,topers);mundo.cal.visible=mundo.pun.visible=false;gua[2].visible=true;gua[2].scale.setScalar(2.2);gua[2].rotation.y=0;gua[2].position.set(0,0,0);gua[2].emb.visible=false;pop(T6,t,0,6.1,1,1);C3([0,2.6,7-u],[0,3.4,0],52,-.05)}],
[51.28,(t,u,d,g)=>{mun(g,topers);mundo.cal.visible=mundo.pun.visible=false;caja.visible=true;caja.position.set(0,lerp(7,0,ss(0,.18,t)),0);dos(g,'fear','fear',1.35);ram.aL.rotation.x=ram.aR.rotation.x=tono.aL.rotation.x=tono.aR.rotation.x=-1.5;if(t>.15&&t<.3)shake=.1;[0,5].forEach((i,k)=>{gua[i].visible=true;gua[i].scale.setScalar(1.3);gua[i].position.set(k?4.2:-4.2,0,.5);gua[i].rotation.y=k?-.8:.8;gua[i].emb.visible=false});C3([0,4.4,10.4],[0,2.9,0],52)}],
// 7 · el Rey
[52.12,(t,u,d,g)=>{mun(g,topers);mundo.cal.visible=mundo.pun.visible=false;on(rey,0,0,0,0,g);rey.g.scale.setScalar(1.3);rey.face(ha('rey',g)?'scream':'firm');rey.aR.rotation.x=-2.7;if(t<.15)shake=.1;C3([1.6,.9,8.4-u*.8],[0,3.6,0],56,.07)}],
[53.12,(t,u,d,g)=>{mun(g,topers);mundo.cal.visible=mundo.pun.visible=false;on(rey,0,1.0,-1,0,g);cyl_(0,0,-1);guard(g);gua.forEach((q,i)=>{const s=i<3?-1:1,k=i%3;q.position.set(s*(3.1+k*.4),0,-.5-k*2.2+1);q.rotation.y=-s*.7;q.emb.visible=false});rey.face(ha('rey',g)?'talk':'firm',0,-.2);rey.aL.rotation.z=-1.1-Math.sin(t*5)*.2;rey.aR.rotation.z=1.1+Math.sin(t*5)*.2;move([0,2.6,12.5],[0,3.4,10],[0,4,0],[0,4,0],u,54)}],
[55.6,(t,u,d,g)=>{mun(g,topers);mundo.cal.visible=mundo.pun.visible=false;on(rey,0,0,0,0,g);rey.face(ha('rey',g)?'talk':'sad');rey.b.position.x=Math.sin(g*26)*.03;rey.aL.rotation.x=rey.aR.rotation.x=-1.3;rey.aL.rotation.z=.35;rey.aR.rotation.z=-.35;llora(g,0,2.7,1.2);C3([-.5,3.6,7.4-u*1.3],[0,2.7,0],50,-.03)}],
[57.66,(t,u,d,g)=>{mun(g,topers);mundo.cal.visible=mundo.pun.visible=false;fogc('#ffd9a0',30,140);HL('#fff0c8','#d09a6a',1.4);const k=ss(.75,2.1,t);on(rey,-1.6,0,0,.3,g);rey.face(k>.05?'scream':'tender',.5,-.4);rey.aR.rotation.x=rey.aL.rotation.x=k>.05?-2.7:-.6;on(tapa,1.9,k*7,0,-.2,g);tapa.face(k>.05?'shock':'tender',-.3,0);if(k>.05)tapa.g.rotation.z=Math.sin(g*18)*.12;const h=lerp(15,6.0,ss(.1,.7,t))+k*7;baja(1.9,h,.2,2);C3([0,4.4,13],[0,4.3+k*1.6,0],54)}],
[60.05,(t,u,d,g)=>{mun(g,topers);mundo.cal.visible=mundo.pun.visible=false;on(rey,0,0,0,0,g);rey.face('sad');rey.b.scale.y=.94+Math.sin(g*20)*.03;llora(g*1.4,0,2.6,1.3);C3([.3,2.9,5-u*.4],[0,2.6,0],54,.05)}],
[61.32,(t,u,d,g)=>{mun(g,topers);mundo.cal.visible=mundo.pun.visible=false;on(rey,0,0,0,0,g);rey.face(ha('rey',g)?'scream':'firm');rey.aR.rotation.x=-1.6;rey.aL.rotation.z=-1.2;shake=.04;C3([-.3,2.5,5.8-u],[0,2.8,0],54,-.06)}],
[62.24,(t,u,d,g)=>{mun(g,topers);mundo.cal.visible=mundo.pun.visible=false;caja.visible=true;caja.position.set(0,0,0);dos(g,'fear','fear',1.4);const n=cl(t/1.8);[ram,tono].forEach((p,i)=>{p.aL.rotation.z=-2.4+Math.sin(g*14+i)*.3;p.aR.rotation.z=2.4+Math.sin(g*13)*.3});ram.face('scream');frijoles.forEach((m,i)=>{const s=rnd(i)*1.5,v=t-s;if(v<0)return;m.visible=true;const y=Math.max(.4+rnd(i+2)*1.2*n,9-v*13);m.position.set((rnd(i+5)-.5)*5.6,y,1.1+(rnd(i+7)-.5)*1);m.rotation.set(i,g*(y>2?5:0),i)});move([1.6,5.8,10.6],[-1.2,5,9.6],[0,3,0],[0,2.8,0],u,54)}],
// 8 · la búsqueda
[64.44,(t,u,d,g)=>{mun(g,rio);rio.corre(g);on(ram,-.2,.7,-1+Math.sin(g*2)*.4,.2,g);plast(1);ram.face('shock',.3,.3);ram.lL.rotation.x=ram.lR.rotation.x=-1.45;ram.aL.rotation.z=-1.8+Math.sin(g*9)*.3;ram.aR.rotation.z=1.8+Math.sin(g*9)*.3;ram.g.rotation.z=Math.sin(g*4)*.14;C3([1.4,5.4,9-u],[0,2.6,-3],56,.05)}],
[66.02,(t,u,d,g)=>{mun(g,rio);rio.corre(g);on(ram,0,-1.2,1,0,g);plast(1);ram.face('blank');cL.visible=true;cL.position.set(.2,3.95,1.3);cL.scale.setScalar(.75);cL.rotation.set(.3,.3,1.4);pop(T2,t,0,5.4,1,.8);C3([0,3.4,6.4],[0,3.2,0],52)}],
[66.5,(t,u,d,g)=>{mun(g,sombrillas);sombrillas.position.z=0;on(tono,lerp(-3,3,u),0,1.5,P/2-.3,g);tono.walk(t,16,1);tono.face('worry',.6,0);C3([0,3.4,10.5],[0,4,-3],58,-.04)}],
[67.64,(t,u,d,g)=>{mun(g,sombrillas);sombrillas.position.z=-3;on(tono,0,0,1,0,g);tono.face('blank');pop(T2,t,0,5.6,1,.8);tono.aL.rotation.z=-1.2;tono.aR.rotation.z=1.2;C3([.3,3.7,7],[0,3.6,0],52,.04)}],
[68.12,(t,u,d,g)=>{mun(g,tapas);mundo.cal.visible=mundo.pun.visible=false;dos(g,'worry','worry',1.3,3.4);ram.g.rotation.y=tono.g.rotation.y=P;move([0,2.6,11],[0,7,15.6],[0,5,-6],[0,4,-9],ss(0,1,u),58)}],
...[[69.55,0,.0],[69.98,1,.05],[70.44,2,-.06],[70.8,3,.05]].map(([s,i,ro])=>[s,(t,u,d,g)=>{mun(g,tapas);mundo.cal.visible=mundo.pun.visible=false;on(rey,0,0,0,0,g);rey.cor.visible=false;rey.face(['blank','shock','worry','sad'][i],0,-.6);const o=pr[i];o.visible=true;const k=ss(0,.12,t);o.position.set(i==2?.2:0,lerp(6.4,[4.0,4.05,4.05,4.0][i],k),0);o.rotation.set(0,i==2?.5:0,Math.sin(t*24)*.12*(1-k*.4));if(t>.1&&t<.2)shake=.06;C3([ro*10,6.4,9],[0,3.4,0],50,ro)}]),
[71.08,(t,u,d,g)=>{mun(g,tapas);mundo.cal.visible=mundo.pun.visible=false;on(ram,0,0,3,0,g);plast(1);ram.face(ha('n',g)?'talk':'firm');ram.aR.rotation.x=-1.55;ram.aR.rotation.z=-.12+Math.sin(g*12)*.06;C3([0,3.7,8.3-u*.8],[0,3.5,3],50,.03)}],
[72.12,(t,u,d,g)=>{mun(g);on(ram,0,0,0,.2,g);plast(2);ram.walk(t,8,.6);ram.b.rotation.z=.1;ram.face('fear',.2,.7);pop(T1,t-.45,.6,.7,1.5,.85);if(t>.45&&t<.6)shake=.07;move([.6,3.9,6.8],[1,2.2,5.8],[0,3.2,0],[.2,1.7,0],ss(0,.7,u),50)}],
// 9 · baja la mano
[73.66,(t,u,d,g)=>{mun(g);cielo(0,30,-30,.62);hoyo.scale.setScalar(.15+.85*ss(0,.8,u));dos(g,'n','n',1.3,0);ram.g.rotation.y=tono.g.rotation.y=P;ram.head.rotation.x=tono.head.rotation.x=-.35;SU('#fff3c4',1.6,[0,30,-10],[0,2,0],14);shake=.02;C3([0,1.8,9.4],[0,8.4,-9],64)}],
[74.86,(t,u,d,g)=>{mun(g);cielo(0,30,-30,.62);baja(0,lerp(31,11.5,ss(0,.9,u)),-9,4.2);SU('#fff3c4',1.6,[0,30,10],[0,2,0],14);on(ram,-1.3,0,0,P,g);on(tono,1.3,0,0,P,g);plast(2);[ram,tono].forEach(p=>{p.aL.rotation.x=p.aR.rotation.x=-2.7});C3([0,1.7,9.6],[0,7.6,-9],64)}],
[76.1,(t,u,d,g)=>{mun(g);SU('#fff3c4',1.6,[6,30,14],[0,2,0],14);dos(g,'smile','smile',1.15);plast(2);[ram,tono].forEach((p,i)=>{p.b.position.y=Math.abs(Math.sin(g*10+i*.7))*.7;p.aL.rotation.z=-2.6;p.aR.rotation.z=2.6});for(let i=0;i<14;i++){const c=cor[i];}C3([.4,4,8.2],[0,3.7,0],52,-.03)}],
[77.24,(t,u,d,g)=>{mun(g);cielo(0,26,-30,.35);hoyo.r.forEach(r=>r.visible=false);on(ma,0,.6,-27,0,g);ma.g.scale.setScalar(5);ma.head.rotation.x=.3;ma.face(ha('mama',g)?'scream':'firm',0,.4);ma.aL.visible=ma.aR.visible=false;SU('#fff',1.4,[0,30,20],[0,22,-27],24);C3([0,7,10],[0,24.5,-27],29+u*-3,Math.sin(t*3)*.02)}],
[78.62,(t,u,d,g)=>{coc(g);on(ma,BX+2.5,0,BZ+.2,-.35,g);bb.rotation.z=-.1;ma.face(ha('mama',g)?'talk':'firm',.3,.1);ma.aL.rotation.z=-1.35;ma.aR.rotation.z=.9;ma.head.rotation.y=.2;C3([BX+2,5.4,6.6-u*.6],[BX+1.7,4.3,BZ],52)}],
[80.48,(t,u,d,g)=>{mun(g,topers);mundo.cal.visible=mundo.pun.visible=false;on(rey,0,0,0,0,g);const k=ss(.35,.95,t);rey.palido(k);rey.face(k>.3?'shock':'n',0,-.5);rey.sopa.scale.y=1-k*.35;C3([0,3,6.8-u*1.2],[0,2.8,0],52)}],
[81.76,(t,u,d,g)=>{mun(g);baja(.8,6.4,-.6,2.4,.04);on(rey,-1.9,0,.6,.6,g);rey.g.scale.setScalar(.8);rey.face('shock',.5,-.5);rey.aR.rotation.x=-2.3;rey.aR.rotation.z=.4;move([-.4,4.4,12.6],[-.1,4.6,11],[-.5,4.2,0],[-.3,4.4,0],u,54)}],
[82.42,(t,u,d,g)=>{mun(g);baja(0,6,0,3.4,.02);mano.position.y=6;C3([.5-t*.3,4.9,5.2-t*1.4],[.25,3.9,.6],46,.05)}],
[83.06,(t,u,d,g)=>{mun(g);on(rey,0,0,0,0,g);rey.face(ha('rey',g)?'scream':'firm');rey.palido(.5);rey.aR.rotation.x=-1.6;rey.aR.rotation.z=.1;shake=.05;C3([.4,2.7,6.8-u*1.2],[0,2.9,0],54,.07)}],
[84.18,(t,u,d,g)=>{mun(g);on(rey,0,0,0,0,g);rey.face(ha('rey',g)?'talk':'sad');rey.palido(.25);llora(g,0,2.7,1.2);rey.b.position.y=Math.abs(Math.sin(g*12))*.25;C3([-.5,3.1,5.6],[0,2.8,0],54,-.05)}],
[85.4,(t,u,d,g)=>{kitchen.visible=true;coc(g,0);fogc('#f0c890',30,120);HL('#ffe6b8','#d8a26a',2.3);on(ma,-1.7,0,-2.4,.75,g);on(com,1.75,0,-2.4,-.75,g);ma.face('smile',.3,0);com.face('smile',-.3,0);const k=ss(.3,1.5,t);ma.aR.rotation.x=-1.35;ma.aL.rotation.x=-1.35;com.aL.rotation.x=com.aR.rotation.x=-1.35;tapa.reset();tapa.patas(false);tapa.g.scale.setScalar(.5);tapa.at(lerp(-.55,.6,k),2.35,-.9,0);tapa.face('sad');tapa.g.rotation.z=Math.sin(g*14)*.1;move([0,5,8.6],[0,4.7,7],[0,3.9,-2.4],[0,3.9,-2.4],u,56)}],
[87.9,(t,u,d,g)=>{mun(g);dos(g,'shock','shock',2.05,-1.2);plast(2);on(rey,0,0,1.2,0,g);rey.g.scale.setScalar(.72);rey.face('sad');llora(g,0,2.0,1.9);C3([0,5,11-u*.8],[0,2.9,0],50)}],
[89.2,(t,u,d,g)=>{coc(g);on(ma,BX+2.15,0,BZ+.3,-.1,g);ma.face('smile',t>.5?.6:0,-.3);ma.aL.rotation.z=-.5;ma.aR.rotation.z=.5;ma.head.rotation.z=.12;ma.b.position.y=.06*Math.sin(t*9);C3([BX+2.3,5,4.4-u*.4],[BX+2.2,4.8,BZ],46,.04)}],
// 10 · la escapatoria
[90.36,(t,u,d,g)=>{mun(g);baja(0,7.1,0,2.4);on(ram,0,lerp(-.4,1.35,ss(0,.4,u)),.55,0,g);plast(2);ram.face('firm',0,-.5);ram.aL.rotation.z=-2.9;ram.aR.rotation.z=2.9;C3([-1,3.6,8.6],[0,4.4,0],54,.04)}],
[91.36,(t,u,d,g)=>{mun(g);cadena(g,2,lerp(.6,1.6,u));C3([1.2,3.6,11],[0,3.6,0],54,-.05)}],
[92.28,(t,u,d,g)=>{mun(g);cadena(g,3,lerp(2.6,3.4,u));C3([-.8,4,15],[0,4.4,0],56,.04)}],
[93.46,(t,u,d,g)=>{mun(g);cielo(0,34,-8,1.4);cadena(g,3,2+u*u*18);shake=.06;C3([0,1.0,13],[0,6+u*u*14,0],62,Math.sin(g*8)*.05)}],
[94.28,(t,u,d,g)=>{coc(g);bb.lleno.visible=false;lluvia(g,BX,4.6,BZ,1.4,22);const y=Math.sin(cl(t/.7)*P*.85)*3.2;on(ram,BX+1.4+t*2.4,1.2+y,BZ+1,Math.sin(g*6),g);on(tono,BX+t*1.6,2.4+y*.8,BZ+1.6,-g*4,g);on(rey,BX+2.6+t*3.4,1.6+y*.6,BZ,0,g);rey.g.scale.setScalar(.85);rey.g.rotation.z=g*3;[ram,tono].forEach(p=>{p.face('scream');vuela(p,g)});rey.face('scream');shake=.07;plast(2);C3([-.6,4.6,10.6],[-1.2,4.4,-2],58,.05)}],
[94.98,(t,u,d,g)=>{coc(g);on(ma,1.4,0,-3,-.4,g);ma.face('n',-.6,.3);ma.head.rotation.y=-.2;ma.aL.rotation.z=-.75;ma.aR.rotation.z=.75;on(tono,-1.7,-1.2,.2,.4,g);tono.lL.rotation.x=tono.lR.rotation.x=-1.4;tono.face('smile',.3,-.4);tono.head.rotation.z=.15;C3([-.2,4.6,8.4-u*.4],[-.1,3.4,-1],52)}],
[95.96,(t,u,d,g)=>{coc(g);on(rey,0,0,-1,0,g);rey.g.scale.setScalar(.95);rey.face('smile');rey.aR.rotation.z=2.4+Math.sin(g*14)*.3;C3([.4,3.8,7],[0,2.8,-1],52,.05)}],
[96.52,(t,u,d,g)=>{coc(g);on(ram,0,-1.1,-1,0,g);ram.lL.rotation.x=ram.lR.rotation.x=-1.4;ram.face('fear',0,-.3);plast(0);const b=bol[3];b.visible=true;b.position.set(0,3.95,-1);b.scale.setScalar(1.2);C3([-.2,3.4,5.6-u*.4],[0,2.9,-1],50,-.04)}],
[97.32,(t,u,d,g)=>{coc(g);on(ma,0,0,-3.4,0,g);ma.face(ha('mama',g)?'talk':'blank',0,.2);ma.aL.rotation.z=-.8;ma.aR.rotation.z=.8;C3([0,4.6,1.7-u*.5],[0,4.75,-3.4],46)}],
[98.62,(t,u,d,g)=>{coc(g);on(ram,0,0,-1,0,g);plast(0);ram.face(t<.5?'blank':(ha('n',g)?'talk':'fear'),t>.6?-.6:0,0);C3([0,3.7,3.6-u*.4],[0,3.5,-1],50)}],
// 11 · la comadre
[99.74,(t,u,d,g)=>{sal(g,0);on(ram,-1.3,0,-2.6,P,g);plast(0);on(rey,1.8,0,-3.2,P-.2,g);rey.g.scale.setScalar(.8);const k=Math.sin(t*30)*(t%.4<.2?.03:0);sala.puerta.rotation.y=k;shake=t%.4<.12?.04:0;pop(T7,t,0,8.2,-7,1);C3([0,4.6,7.4-u],[0,4.6,-9],56)}],
[100.98,(t,u,d,g)=>{sal(g,ss(0,.35,t)*1.9);on(com,0,0,-8.6,0,g);com.face('smile');com.aR.rotation.z=2.5+Math.sin(g*12)*.3;tapaC(g);C3([.3,4.4,1.6-u*1.6],[.1,3.9,-8.6],52,.03)}],
[101.86,(t,u,d,g)=>{sal(g,1.9);on(com,0,0,-8.6,0,g);com.face(ha('coma',g)?'talk':'smile');com.aL.rotation.x=com.aR.rotation.x=-1.5;tapa.reset();tapa.patas(false);tapa.g.scale.setScalar(.62);tapa.at(0,1.35,-6.6,0);tapa.face(t>.9?'tender':'worry');C3([-.3,4.6,-1.6],[0,4.1,-8.6],54,-.03)}],
[103.38,(t,u,d,g)=>{sal(g,1.9);on(com,0,0,-8.6,0,g);com.face(ha('coma',g)?'talk':'smile',.3,-.2);com.head.rotation.z=.12;com.aR.rotation.x=-2.5;com.aR.rotation.z=.15;com.b.position.y=Math.abs(Math.sin(g*14))*.05;C3([.4,5.1,-3.4],[0,4.8,-8.6],48,.05)}],
[104.55,(t,u,d,g)=>{sal(g,1.9);on(ma,0,0,-3,0,g);ma.face('blank',ss(.3,.5,t)*-.6,0);ma.aL.rotation.z=-.7;ma.aR.rotation.z=.7;C3([0,4.7,2.6-u*.4],[0,4.7,-3],46)}],
[105.72,(t,u,d,g)=>{amor(g);on(rey,-4.2+u*2.4,0,0,P/2-.35,g);rey.walk(t,11);rey.face('scream');rey.aL.rotation.x=rey.aR.rotation.x=-1.7;on(tapa,4.2-u*1.8,0,0,-P/2+.4,g);tapa.walk(t);tapa.face('smile');tapa.aL.rotation.x=tapa.aR.rotation.x=-1.6;C3([0,3.4,14.5-u],[0,3.1,0],52)}],
[106.6,(t,u,d,g)=>{amor(g);on(rey,-1.0,0,0,.9,g);on(tapa,1.35,0,.5,-.9,g);rey.face('tender');tapa.face('tender');rey.aR.rotation.x=-1.5;tapa.aL.rotation.x=-1.5;const s=Math.sin(g*7)*.05;rey.b.rotation.z=s;tapa.b.rotation.z=s;late(g,0,4);C3([0,3.6,9-u*.6],[0,3.2,0],52)}],
[107.4,(t,u,d,g)=>{amor(g);const k=ss(.05,.42,t);on(rey,0,0,0,0,g);rey.cor.visible=false;rey.face(k>=1?'tender':'n',0,-.7);acuesta(lerp(8.4,3.82,k*k),k);if(t>.42&&t<.55)shake=.05;if(t>.42)pop(T3,t-.42,0,6.3,1,1);C3([0,5.8,8.6],[0,3.6,0],52)}],
[108.2,(t,u,d,g)=>{amor(g);on(rey,0,0,0,g*.6-65,g);rey.g.rotation.y=Math.sin(t*2)*.5;rey.cor.visible=false;rey.face('tender');acuesta(3.82,1);tapa.g.rotation.z=rey.g.rotation.y;late(g,0,3.4);move([.8,7.6,8.6],[-.8,5.8,7.4],[0,3.2,0],[0,3,0],u,52)}],
// 12 · el cierre
[109.72,(t,u,d,g)=>{coc(g);bb.visible=false;on(ma,1.5,0,-3.6,-.1,g);on(com,-1.4,0,-3.6,.1,g);on(ram,-.95,0,.4,0,g);on(tono,1.05,0,.4,0,g);tono.asas.visible=false;tono.bol.forEach(b=>b.visible=false);plast(0);[ma,com,ram,tono].forEach(p=>p.face('smile'));[ram,tono].forEach((p,i)=>{p.b.position.y=Math.abs(Math.sin(g*10+i))*.3});ma.aR.rotation.z=2.4;com.aL.rotation.z=-2.4;late(g,0,9.4);C3([0,7.4,11.4],[0,3.7,-1.6],50)}],
[110.52,(t,u,d,g)=>{coc(g);HL('#e8e4ff','#a08a9a',lerp(1.5,1.05,ss(.2,.8,u)));on(ram,0,0,-.6,0,g);plast(0);ram.face(t<.3?'smile':'blank',0,0);C3([0,3.8,4.8-u*1.4],[0,3.5,-.6],50)}],
[111.6,(t,u,d,g)=>{raro(g);on(ma,1.4,0,-3.2,0,g);ma.face('smile');on(ram,-1.7,0,1.2,P-.3,g);plast(0);move([-.4,4.9,8],[0,5,6.4],[.3,4,-3],[.6,4.4,-3],u,54)}],
[112.86,(t,u,d,g)=>{tunel.visible=true;tunel.cae(2,0);fogc('#8a78b0',4,30);HL('#d8c8ff','#5a3a7a',1.15);SU('#fff',.8,[2,20,8],[0,0,0],8);on(ram,0,1.2,-1,0,g);ram.face('shock',.6,.1);ram.b.rotation.x=.2;plast(0);mano.visible=true;mano.position.set(1.75,3.35,.55);mano.rotation.set(0,-.2,.05);mano.scale.setScalar(1.35);C3([lerp(.5,1.2,u),4.2,lerp(6,4.2,u)],[lerp(.5,1.0,u),3.7,-.4],50,.07)}],
[113.6,(t,u,d,g)=>{raro(g);bb.scale.x*=1+Math.sin(g*24)*.04;bb.scale.y*=1+Math.sin(g*19)*.04;bb.lleno.position.y=Math.sin(g*22)*.1;C3([BX+.8,5,5.4-u*1.2],[BX,3.4,BZ],50,.03)}],
[114.42,(t,u,d,g)=>{raro(g);bb.lleno.visible=false;sale(lerp(1.4,5.4,ss(0,.5,t)));C3([BX+1,5.2,5.6-u*.8],[BX+.2,5,BZ],54,-.04)}],
[115.02,(t,u,d,g)=>{raro(g);bb.lleno.visible=false;sale(5.4);mano.rotation.y=.3+Math.sin(t*5)*.1;C3([BX+.3,6.7,1.4-u*.9],[BX+.05,6.3,BZ],46,.06)}],
[116.2,(t,u,d,g)=>{raro(g);bb.lleno.visible=false;otra(g,lerp(-1.6,.75,ss(0,.55,t)));C3([BX+.7,6,5.4-u*.6],[BX,5.2,BZ],52,-.03)}],
[117.2,(t,u,d,g)=>{raro(g);bb.lleno.visible=false;otra(g,.75);ma2.head.rotation.z=.18*ss(0,.6,t);C3([BX-.3,5.9,2.5-u*.7],[BX,5.8,BZ],46,.05)}],
[118.24,(t,u,d,g)=>{raro(g);bb.lleno.visible=false;otra(g,.75);on(ma,1.7,0,-3.2,-.25,g);ma.face('shock',-.6,0);on(ram,-.75,0,.6,0,g);plast(0);ram.face('shock',t%.6<.3?-.75:.75,0);C3([-.95,5.6,11.6-u*.6],[-.95,4.0,-2],57)}],
[119.62,'final'],
[122.6,'mini'],
];
// ---- piezas de apoyo ----
const lc=[];for(let i=0;i<14;i++){const c=mkCal(COL[i%10],COL[(i+4)%10]);sc.add(c);lc.push(c)}
const lluviaC=(g,t)=>lc.forEach((c,i)=>{const v=t,a=i*2.4;c.visible=v>0;c.position.set(Math.cos(a)*(1+v*3.4),1+v*(6+rnd(i)*3)-v*v*8,Math.sin(a)*(1+v*2));c.rotation.set(g*4+i,g*3,i);c.scale.setScalar(.7)});
const ped=group(sc);cyl(3.2,3.5,1,'#fff',0,.5,0,ped,34);cyl(3.25,3.25,.12,'#ffd23d',0,1.0,0,ped,34);const cyl_=(x,y,z)=>{ped.visible=true;ped.position.set(x,y,z)};
const cadena=(g,n,y)=>{baja(0,y+6.0,0,2.4);const s=Math.sin(g*5)*.06;on(ram,0,y+.1,.55,0,g);plast(2);ram.aL.rotation.z=-2.9;ram.aR.rotation.z=2.9;ram.face('firm',0,-.4);ram.b.rotation.z=s;on(tono,s*4,y-3.7,.75,0,g);tono.aL.rotation.z=-2.95;tono.aR.rotation.z=2.95;tono.face('fear',0,-.5);tono.lL.rotation.x=Math.sin(g*12)*.5;tono.lR.rotation.x=-Math.sin(g*12)*.5;if(n>2){on(rey,s*8,y-6.9,.4,0,g);rey.g.scale.setScalar(.85);rey.aL.rotation.z=-2.7;rey.aR.rotation.z=2.7;rey.face('scream');rey.lL.rotation.x=Math.sin(g*14)*.6}};
const sal=(g,a)=>{sala.visible=true;sala.puerta.rotation.y=-a;sala.rendija.visible=false;sala.pies.forEach(p=>p.visible=false);fogc('#ffe8c8',40,120);HL('#fff6e4','#c8a080',1.5);SU('#fff0d0',1.15,[5,12.5,9],[0,2,-5],14)};
const tapaC=(g)=>{tapa.reset();tapa.patas(false);tapa.g.scale.setScalar(.5);tapa.at(-.85,1.1,-7.2,.1);tapa.face('n')};
const amor=(g)=>{fogc('#ffb8d2',60,200);HL('#fff','#ff9ac0',1.55);SU('#fff4e0',1.2,[-6,16,14],[0,2,0],12);vela.visible=true;vela.material=mat('#ffa6c8');vela.scale.set(4,1,4)};
const late=(g,x,y)=>cor.forEach((c,i)=>{const u=(g*.45+rnd(i))%1;c.visible=true;c.position.set(x+(rnd(i+3)-.5)*8.5,y-3+u*8,-2.5-rnd(i+5)*2);c.rotation.y=Math.sin(g*3+i)*.6;c.scale.setScalar(.5*Math.sin(u*P)+.1)});
const acuesta=(y,k)=>{tapa.reset();tapa.patas(false);tapa.g.visible=true;tapa.face('tender');tapa.g.rotation.set(-P/2*k,0,0);tapa.b.position.set(0,-2.3,0);tapa.g.position.set(0,y,0)};
const raro=(g)=>{coc(g);HL('#dcd6ff','#a48aa8',1.65);SU('#ffe0c8',1.05,[4,11.5,13],[-1,2,-3],13);PT('#c4a0ff',2.5,BX,6.5,BZ+3,10)};
const sale=(y)=>{mano.visible=true;mano.position.set(BX,y+.9,BZ);mano.rotation.set(0,.3,-P/2);mano.scale.setScalar(1.3)};
const otra=(g,y)=>{on(ma2,BX,y+.35,BZ-.05,.12,g);ma2.lL.visible=ma2.lR.visible=false;ma2.face(ha('mama2',g)?'talk':'blank',.35,0);ma2.aL.rotation.z=-.35;ma2.aL.rotation.x=-.5;ma2.aR.rotation.x=-2.5;ma2.aR.rotation.z=.5};
window.KEYS=SHOTS.map(s=>s[0]);
const reset=()=>{shake=0;gente.forEach(p=>{p.reset();p.g.visible=false;p.aL.visible=p.aR.visible=p.lL.visible=p.lR.visible=true;p.head.rotation.set(0,0,0);p.b.position.set(0,0,0);p.b.scale.set(1,1,1)});[...objs,...lc,ped].forEach(o=>o.visible=false);
 rey.cor.visible=true;rey.sopa.scale.y=1;tono.asas.visible=true;tono.asas.scale.setScalar(1);tono.bol.forEach(b=>b.visible=true);codo.visible=rod.visible=false;hoyo.scale.setScalar(1);hoyo.r.forEach(r=>r.visible=true);sombrillas.position.set(0,0,0);tijera.position.set(0,0,0);bb.lleno.position.y=0;[cR,cL].forEach(c=>{c.scale.setScalar(1);c.rotation.set(0,0,0)});mano.rotation.set(0,0,0);pr.forEach(o=>o.rotation.set(0,0,0));gua.forEach(q=>q.emb.scale.setScalar(1));vela.scale.set(1,1,1);spot.visible=false;p1.intensity=0;sun.intensity=0};
const fin=(t,g,mini)=>{
 if(mini){coc(1);fogc('#5ad0e8',60,200);bb.lleno.visible=false;bb.scale.setScalar(1.5);on(ram,BX,2.7,BZ,.08,1);ram.face('scream');ram.aL.rotation.z=-2.55;ram.aR.rotation.z=2.55;lluvia(3.37,BX,5.4,BZ-6,1,22);mano.visible=true;mano.position.set(BX+2.1,5.3,BZ+1.5);mano.rotation.set(0,-.15,-.25);mano.scale.setScalar(1.3);C3([BX+.1,6.2,5.6],[BX+.1,4.2,BZ],56);return}
 const k=ss(0,.6,t);raro(g);bb.lleno.visible=false;otra(g,.75);ma2.face('blank',.3,.1);on(ma,1.7,0,-3.2,-.12,g);ma.face('blank',-.3,.1);on(ram,-.75,0,.6,0,g);plast(0);ram.face('fear',t%1<.5?-.75:.75,0);ram.b.position.x=Math.sin(g*30)*.015;C3([-.95,5.4,lerp(12.4,11.4,k)-t*.12],[-.95,4.2,-2],57)};
window.draw=(i,t,d,g)=>{reset();const f=SHOTS[i][1],u=cl(t/d);if(f=='final')fin(t,g);else if(f=='mini')fin(1,g,1);else f(t,u,d,g);
 cam.updateMatrixWorld();LET.forEach(o=>{if(!o.visible)return;const v=o.position.clone().applyMatrix4(cam.matrixWorldInverse),h=-v.z*2*Math.tan(cam.fov*P/360),w=h*9/16;const k=Math.min(1,.74*w/o.scale.x);o.scale.x*=k;o.scale.y*=k;const q=w*.46-o.scale.x/2,r=h*.43-o.scale.y/2;v.x=cl(v.x,-q,q);v.y=cl(v.y,-r,r);o.position.copy(v.applyMatrix4(cam.matrixWorld))});
 if(shake){cam.position.x+=Math.sin(g*61)*shake;cam.position.y+=Math.sin(g*73+1)*shake;cam.rotateZ(Math.sin(g*47)*shake*.12)}R.render(sc,cam)};
window.frame=(i,t,d,g,q=.92)=>{draw(i,t,d,g);return R.domElement.toDataURL('image/jpeg',q)};
window.mini=()=>{reset();fin(1,1,1);R.render(sc,cam);return R.domElement.toDataURL('image/png')};
document.fonts.load('900 40px Poppins').finally(()=>{window.READY=1});
