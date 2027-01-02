// La Llorona dijo un nombre, Parte 2 (final)
import {T,mat,box,rbox,cyl,sph,tex,group,rnd,cl,ss,lerp,L3} from './libh.js';
import {mkRam,mkMano,face} from './ram.js';
import {nube} from './casa.js';
import {canal,cuarto,cocina,pas,velas,velita,mkLupe,mkChela,mkLlorona,mkRetrato,mkGrillo,KID,VES,vela} from './pueblo.js';
const Q=new URLSearchParams(location.search),W=+(Q.get('w')||1080),H=Math.round(W*16/9),P=Math.PI;
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;document.body.style.margin=0;document.body.appendChild(R.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(45,9/16,.1,900);sc.fog=new T.Fog('#0a1024',40,160);sc.background=new T.Color('#0a1024');sc.add(cam);
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),spot=new T.SpotLight('#fff',0,60,.5,.4,0),p1=new T.PointLight('#fff',0,0,1),p2=new T.PointLight('#fff',0,0,1),p3=new T.PointLight('#fff',0,0,1);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;sc.add(hemi,sun,sun.target,spot,spot.target,p1,p2,p3);
const sets={canal,cuarto,cocina,pas};sc.add(...Object.values(sets));
const ram=mkRam(),ramR=mkRam(),lupe=mkLupe(),chela=mkChela(),lo=mkLlorona(),loR=mkLlorona();
const all=[ram,ramR,lupe,chela];sc.add(...all.map(p=>p.g),lo,loR);
const C3=(p,l,f=45,roll=0)=>{cam.fov=f;cam.updateProjectionMatrix();cam.position.set(...p);cam.lookAt(...l);cam.rotateZ(roll)};
const HL=(a,b,i)=>{hemi.color.set(a);hemi.groundColor.set(b);hemi.intensity=i};
const SU=(c,i,p,t=[0,3,0],s=14)=>{sun.color.set(c);sun.intensity=i;sun.position.set(...p);sun.target.position.set(...t);const k=sun.shadow.camera;k.left=k.bottom=-s;k.right=k.top=s;k.near=1;k.far=120;k.updateProjectionMatrix()};
const PT=(p,c,i,x,y,z,d=0)=>{p.color.set(c);p.intensity=i;p.position.set(x,y,z);p.distance=d};
const fogc=(c,a,b)=>{sc.fog.color.set(c);sc.background.set(c);sc.fog.near=a;sc.fog.far=b};
const tk=(t)=>Math.sin(t*19)>-.1;let shake=0;
const on=(p,x,y,z,r=0,t=0)=>{p.reset().at(x,y,z,r);p.idle(t,x);p.head.rotation.y=0;p.g.visible=true;return p};
const show=n=>{for(const k in sets)sets[k].visible=k==n};
// ---- ambientes ----
const can=(g,o={})=>{show('canal');fogc(o.f||'#0e2438',o.a??26,o.b??120);HL('#9cc0e8','#22404a',o.h??1.25);SU('#bcd8ff',o.s??1.3,[12,34,16],[0,2,-4],30);canal.mueve(o.q?o.q:g,o.k??1,o.n??1);canal.muelle.visible=canal.muelleR.visible=!!o.mu};
const atar=(g)=>{can(g,{f:'#c97a5a',a:40,b:170,h:1.5,s:1.6,mu:1,n:.5});HL('#ffd0a8','#4a5a70',1.45);SU('#ffb878',1.8,[-16,18,26],[0,2,2],24);canal.agua.material.color.set('#4a5f86');canal.agua.material.emissive.set('#3a2434');canal.lm.color.set('#ffdc9a');canal.stm.opacity=0;canal.re.material.opacity=.3};
const cua=(g,o={})=>{show('cuarto');fogc('#081420',30,90);cuarto.back.visible=false;cuarto.v.dia(0);HL('#8fa8e0','#3a3048',o.h??1.05);SU('#a8c4ff',o.s??.9,[6,16,14],[0,2,-2],16);PT(p1,'#ffb060',o.l??9,-3.2,4.2,-4.8,24);velas.forEach(v=>v.t(g))};
const coc=(g,o={})=>{show('cocina');cocina.v.dia(o.dia);velas.forEach(v=>v.t(g));if(o.dia){fogc('#e8c890',60,140);HL('#fff0d4','#a8683a',o.h??1.5);SU('#ffe2a8',1.7,[9,18,14],[0,2,0],16);PT(p1,'#ffd9a0',6,0,8,5)}else{fogc('#120a08',30,90);HL('#c0a8c8','#5a3424',o.h??.95);SU('#b8c8ff',o.s??.6,[9,16,12],[0,2,0],16);PT(p1,'#ffb060',o.l??14,5.5,6.4,-3.5,26)}};
const pasi=(g,o={})=>{show('pas');fogc('#10060c',26,70);pas.tr.visible=false;velas.forEach(v=>v.t(g));HL('#a898c8','#4a2030',o.h??1);SU('#b8c8ff',o.s??.6,[2,18,14],[0,2,-6],18);PT(p1,'#ffb060',o.l??11,-3.2,5.6,-8.6,18);PT(p3,'#ffb060',o.l2??9,3.2,5.6,-3.6,16);pas.lz.material.color.set('#9fdcff').multiplyScalar(o.lz??.6);pas.rj.material.color.set('#9fdcff').multiplyScalar(o.lz??.6)};
const vacio=(c='#0a0d18',a='#ffe0b8',b='#3a2a30',i=1.5)=>{for(const k in sets)sets[k].visible=false;fogc(c,30,90);HL(a,b,i)};
// ---- utilería ----
const ut=[];const U=(o)=>{sc.add(o);ut.push(o);return o};
const mR=U(mkMano('#b97a4c','#ffbe1a')),mR2=U(mkMano('#b97a4c','#ffbe1a')),mL=U(mkMano('#a77a5e',VES)),mC=U(mkMano('#b0794f','#2f6f58'));
const retr=U(mkRetrato()),grillo=U(mkGrillo());
// llorona de mentiras en el celular: cuadro REC pegado a la cámara
const hud=(()=>{const cv=document.createElement('canvas');cv.width=540;cv.height=960;const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:t,transparent:true,depthTest:false,depthWrite:false,fog:false}));m.renderOrder=999;m.position.z=-1;cam.add(m);const c=cv.getContext('2d');
 m.pon=(g,seg,gl=0)=>{m.visible=true;const h=2*Math.tan(cam.fov*P/360);m.scale.set(h*9/16,h,1);c.clearRect(0,0,540,960);const v=c.createRadialGradient(270,480,260,270,480,600);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,8,16,.75)');c.fillStyle=v;c.fillRect(0,0,540,960);
  for(let i=0;i<150;i++){c.fillStyle=`rgba(220,240,255,${rnd(i+Math.floor(g*15)*7)*.13})`;c.fillRect(rnd(i*3+Math.floor(g*15))*540,rnd(i*5+Math.floor(g*15)*3)*960,3,2)}
  c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=5;[[44,70,1,1],[496,70,-1,1],[44,890,1,-1],[496,890,-1,-1]].forEach(([x,y,a,b])=>{c.beginPath();c.moveTo(x+a*48,y);c.lineTo(x,y);c.lineTo(x,y+b*48);c.stroke()});
  if(g%1<.6){c.fillStyle='#ff3b3b';c.beginPath();c.arc(84,118,13,0,7);c.fill()}c.fillStyle='#fff';c.font='bold 34px Poppins';c.textAlign='left';c.fillText('REC',108,130);c.textAlign='right';c.fillText('0:'+String(seg).padStart(2,'0'),462,130);
  if(gl>0)for(let i=0;i<9;i++){const y=rnd(i+Math.floor(g*24))*960;c.fillStyle=['rgba(61,224,255,.35)','rgba(255,77,94,.35)','rgba(255,255,255,.25)'][i%3];c.fillRect(0,y,540,4+rnd(i+Math.floor(g*24)*2)*34*gl)}t.needsUpdate=true};return m})();
const tel=U((()=>{const g=group(),cv=document.createElement('canvas');cv.width=720;cv.height=1440;const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;rbox(1.1,2.2,.12,'#15151c',0,0,0,g,.05);const s=new T.Mesh(new T.PlaneGeometry(1,2),new T.MeshBasicMaterial({map:t,fog:false}));s.position.z=.066;g.add(s);const c=cv.getContext('2d');const CO=['#3de0ff','#7cff6b','#ffd93d','#ff4d5e'];
 g.pinta=(o)=>{c.fillStyle='#0a1018';c.fillRect(0,0,720,1440);c.fillStyle='#162233';c.fillRect(0,0,720,220);c.textAlign='left';c.fillStyle='#8fa3c4';c.font='bold 34px Poppins';c.fillText(o.h||'8:05',40,54);c.fillStyle='#fff';c.font='bold 62px Poppins';c.fillText('Grabadora',40,140);c.fillStyle='#8fa3c4';c.font='34px Poppins';c.fillText('canal_3-33am',40,192);
  const sp=o.sp||0,n=68;for(let i=0;i<n;i++){const b=Math.floor(i/17),q=(i%17)/16,en=Math.sin(q*P),x0=40+i*9.55,bx=360+(b-1.5)*172+(q-.5)*128,x=lerp(x0,bx,sp);const no=(o.ru??1)*(30+rnd(i+Math.floor((o.t||0)*12))*90),bl=en**.7*(150+rnd(i+3)*170),hh=lerp(90+rnd(i+3)*200,bl,sp)+no*.5;const pl=(o.pr??1)>i/n;c.fillStyle=sp>.5&&(pl||o.todo)?(b==3?(o.rojo?CO[3]:'#55617a'):CO[b]):pl?'#3de0ff':'#4a5870';if(b==3&&o.rojo)c.fillStyle=CO[3];c.beginPath();c.roundRect(x-3.4,560-hh/2,6.8,hh,3.4);c.fill()}
  const px=40+(o.pr??1)*640;if(!o.sinL){c.fillStyle='#fff';c.fillRect(px-2,330,4,460)}
  if(o.nom)o.nom.forEach((m,i)=>{if(!m)return;const x=360+(i-1.5)*172;c.fillStyle=CO[i];c.font=`bold ${m.length>5?38:46}px Poppins`;c.textAlign='center';c.fillText(m,x,790)});
  if(o.vel!==undefined){c.fillStyle='#22324a';c.beginPath();c.roundRect(90,880,540,18,9);c.fill();const x=lerp(570,200,o.vel);c.fillStyle='#ffd93d';c.beginPath();c.roundRect(90,880,x-90,18,9);c.fill();c.beginPath();c.arc(x,889,38,0,7);c.fill();c.textAlign='center';c.font='bold 150px Poppins';c.fillText(o.vel>.6?'0.5x':'1x',360,1090)}
  if(o.sl){c.textAlign='left';c.fillStyle='#fff';c.font='bold 56px Poppins';c.fillText(o.sl,70,900);c.fillStyle='#22324a';c.beginPath();c.roundRect(70,950,580,26,13);c.fill();c.fillStyle=o.slc||'#7cff6b';c.beginPath();c.roundRect(70,950,Math.max(26,580*o.slv),26,13);c.fill();c.beginPath();c.arc(70+580*o.slv,963,42,0,7);c.fill()}t.needsUpdate=true};g.pinta({});return g})());
const telef=(o,t,z=6.2,mano=1)=>{vacio('#070d18','#9fc0ff','#33284a',1.6);PT(p1,'#a8dcff',6,0,2,5);tel.visible=true;tel.pinta(o);tel.position.set(0,0,0);tel.rotation.set(-.06,Math.sin(t*.9)*.06,.03);tel.scale.setScalar(2);if(mano){mR.visible=true;mR.position.set(1.0,-1.3,-.36);mR.rotation.set(0,0,-.5);mR.scale.setScalar(1.35)}C3([0,.55,z],[0,.3,0],40)};
// audífonos de Ram
const aud=group(ram.head);{const r=new T.Mesh(new T.TorusGeometry(1.06,.09,10,40,P),mat('#f2f2ee'));r.position.set(0,.72,-.1);aud.add(r);[-1,1].forEach(s=>{const c=cyl(.4,.4,.32,'#e8222e',s*1.06,.6,-.1,aud,22);c.rotation.z=P/2;const d=cyl(.3,.3,.36,'#f2f2ee',s*1.08,.6,-.1,aud,22);d.rotation.z=P/2})}
// gotas y ondas
const gotas=[];for(let i=0;i<26;i++){const m=U(sph(.035+rnd(i)*.03,new T.MeshBasicMaterial({color:'#bfeaff'}),0,0,0));gotas.push(m)}
const gotea=(t,x,y,z,w=1,n=14,ca=2.6)=>gotas.forEach((m,i)=>{if(i>=n)return;const u=(t*.9+rnd(i))%1;m.visible=true;m.position.set(x+(rnd(i+7)-.5)*w,y-u*u*ca,z+(rnd(i+3)-.5)*w*.5);m.scale.set(1,1.3,1)});
const ondas=[];for(let i=0;i<5;i++){const m=U(new T.Mesh(new T.RingGeometry(.92,1,48),new T.MeshBasicMaterial({color:'#cfeeff',transparent:true,depthWrite:false,side:T.DoubleSide})));m.rotation.x=-P/2;ondas.push(m)}
const onda=(t,x,z,y=.07,s=5,v=.35,n=4)=>ondas.forEach((m,i)=>{if(i>=n)return;const u=(t*v+i/n)%1;m.visible=true;m.position.set(x,y,z);m.scale.setScalar(.3+u*s);m.material.opacity=.6*(1-u)});
// agua que entra por abajo de la puerta
const charco=U((()=>{const s=new T.Shape();for(let i=0;i<=44;i++){const a=i%44/44*2*P,r=1+(rnd(i%44)-.5)*.16;i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r)}const g=group(),m=new T.Mesh(new T.ShapeGeometry(s),new T.MeshLambertMaterial({color:'#2f7f9f',emissive:'#1b5570',emissiveIntensity:.8,transparent:true,opacity:.82}));m.rotation.x=-P/2;g.add(m);const b=new T.Mesh(new T.ShapeGeometry(s),new T.MeshBasicMaterial({map:canal.bt,transparent:true,opacity:.8,depthWrite:false}));b.rotation.x=-P/2;b.position.y=.02;g.add(b);return g})());
const moja=(x,z,a,b,y=.05)=>{charco.visible=true;charco.position.set(x,y,z);charco.scale.set(a,1,b)};
// huellas mojadas
const hue=U(group());for(let i=0;i<9;i++){const g=group(hue);[[0,0,.2],[0,.24,.16]].forEach(([x,z,r])=>{const m=cyl(r,r,.02,new T.MeshBasicMaterial({color:'#7fd0e8',transparent:true,opacity:.55}),x,0,z,g,16);m.castShadow=false});g.position.set((i%2?.42:-.42)+i*.05,.1,-i*1.05)}
// velitas con nombre
const VN=['Tomás','Inés','Jacinto','Lupe'],ve=VN.map(n=>U(velita(n)));
const fila=(t,k,z=-3,x=[-5,-1.7,1.7,5])=>{canal.li.forEach(l=>{if(Math.abs(l.position.x)<7.5&&l.position.z>-9)l.visible=false});ve.forEach((v,i)=>{v.visible=true;v.scale.setScalar(1);v.position.set(x[i],Math.sin(t*1.6+i)*.07,z+(i%2)*.8);v.rotation.y=Math.sin(t*.7+i)*.08;v.luz(k[i],t)})};
// fachada con ventana
const fac=U(group());{const w=new T.MeshLambertMaterial({color:'#3f8f96'});box(20,5,.6,w,0,1.5,0,fac);box(20,9,.6,w,0,12.5,0,fac);[-1,1].forEach(s=>box(8,6,.6,w,s*6.2,6,0,fac));[-1,1].forEach(s=>{box(.4,4.6,.8,'#e9dcc0',s*2.3,6,.1,fac);box(5,.4,.9,'#e9dcc0',0,6+s*2.1,.1,fac)});box(6,.35,1.3,'#e9dcc0',0,3.7,.5,fac);[-3.4,3.4].forEach(x=>{const g=group(fac);box(1.9,4.4,.2,'#b8344f',0,0,0,g);for(let i=0;i<5;i++)box(1.6,.12,.3,'#8e2738',0,-1.6+i*.8,.05,g);g.position.set(x,6,.5)});rbox(1.1,.9,.9,'#b5502e',-1.7,4.3,.9,fac,.1);for(let i=0;i<7;i++)sph(.24,i%2?'#e8222e':'#2f7a4a',-2.1+rnd(i)*.9,4.9+rnd(i+2)*.4,.8+rnd(i+1)*.3,fac);const inn=box(8,9,.1,new T.MeshBasicMaterial({color:'#1a1020'}),0,6,-4,fac);inn.castShadow=false}
// gorrito que flota
const sombre=U(group());cyl(1.3,1.35,.1,'#d8bd84',0,0,0,sombre,26);cyl(.6,.7,.6,'#d8bd84',0,.32,0,sombre,22);cyl(.71,.72,.14,'#8e2a3a',0,.14,0,sombre,22);
// siluetas de tres niños a la orilla del río (de espaldas)
const sil=U(group());{const m=mat('#4a3a2a');[[-2.1,1,0],[0,.86,1],[1.9,.76,2]].forEach(([x,s,k])=>{const g=group(sil);rbox(1.5,2,.9,k==1?'#8a5a4a':'#d8c89a',0,2.4,0,g,.1);[-.4,.4].forEach(a=>box(.6,1.6,.7,m,a,.7,0,g));[-1,1].forEach(a=>rbox(.5,1.7,.6,'#a9794f',a*1.02,2.4,0,g,.1));rbox(1.1,1.1,1.1,'#2a1a12',0,4,0,g,.18);if(k!=1){cyl(1.05,1.1,.1,'#e0c68a',0,4.45,0,g,22);cyl(.55,.6,.5,'#e0c68a',0,4.72,0,g,20)}else sph(.34,'#2a1a12',0,4.75,0,g);g.position.set(x,0,0);g.scale.setScalar(s)})}
const cobija=U(group());{const m=rbox(7.4,2.7,4,'#b8344f',0,1.35,0,cobija,.6);['#ffbe1a','#22a7d6','#f2ead8'].forEach((c,i)=>rbox(7.44,.3,4.04,c,0,.9+i*.55,0,cobija,.12))}
const acu=(p,x,z,y=2.25)=>{p.reset();p.g.visible=true;p.at(x,y,z);p.g.rotation.set(-1.3,0,0);p.aL.visible=p.aR.visible=false};
const senta=(p,x,y,z,r,t)=>{on(p,x,y,z,r,t);p.lL.rotation.x=p.lR.rotation.x=-1.5;return p};
const coro=(p,t,a=1)=>{p.lL.rotation.x=Math.sin(t*16)*.85*a;p.lR.rotation.x=-Math.sin(t*16)*.85*a;p.aL.rotation.x=-Math.sin(t*16)*.9*a;p.aR.rotation.x=Math.sin(t*16)*.9*a;p.b.position.y=Math.abs(Math.cos(t*16))*.14;return p};
const tapaB=(x,y,z,s=.6)=>{mR.visible=true;mR.position.set(x,y,z);mR.rotation.set(0,-.12,.08);mR.scale.setScalar(s)};
// Ram de cerca en un lugar
const RC=(t,z,f,x=0,y=0,d=6.4,fo=36)=>{on(ram,0,0,z,0,t);ram.face(f,x,y);C3([.15,4.15,z+d],[0,3.72,z],fo)};
const LC=(t,z,f,x=0,y=0,d=6.2,fo=35)=>{on(lupe,0,0,z,0,t);lupe.face(f,x,y);C3([-.15,3.7,z+d],[0,3.3,z],fo)};
const AC=(t,z,f,x=0,y=0,d=6.6,fo=36)=>{on(chela,0,0,z,0,t);chela.face(f,x,y);C3([.15,4.8,z+d],[0,4.35,z],fo)};
const mesaR=(t)=>{cocina.mesa.position.z=3};
// ================= NUEVO EN LA PARTE 2 =================
// la falsa: mujer de agua, sin cara
const mAg=(c,e,o)=>new T.MeshLambertMaterial({color:c,emissive:e,emissiveIntensity:.75,transparent:true,opacity:o});
const AG1=mAg('#4fb4d8','#1a5f80',.5),AG2=mAg('#1f6f96','#0c3a54',.62),AGV=mAg('#8fdcf2','#2f86a8',.2);AGV.side=T.DoubleSide;AGV.depthWrite=false;
const mkAgua=()=>{const a=mkLlorona();a.traverse(o=>{if(!o.isMesh)return;o.castShadow=false;const c=o.material.color?o.material.color.getHexString():'';o.material=o.material===a.V||o.material.opacity<.5?AGV:(c=='07080c'?AG2:AG1)});a.V=AGV;a.ojos.forEach(e=>e.scale.setScalar(.001));return a};
const agu=mkAgua(),agus=[mkAgua(),mkAgua()];sc.add(agu,...agus);
const agp=(a,x,y,z,r,t,o={})=>{a.pon(x,y,z,r,t,o);const s=o.s||.9;a.scale.set(s*(1+Math.sin(t*3.1)*.035),s*(1+Math.sin(t*2.3+1)*.03),s*(1+Math.cos(t*2.7)*.035));return a};
// La Llorona con el pelo apartado: se le ve la cara
const loC=mkLlorona();sc.add(loC);loC.cab.children.slice(5,10).forEach((q,i)=>{q.visible=i==0||i==4;if(i==0)q.position.x=-.62;if(i==4)q.position.x=.62});loC.ojos.forEach(e=>e.scale.setScalar(.001));
const carL=new T.Mesh(new T.PlaneGeometry(1.24,1.24),face('sad',1));carL.position.set(0,.6,.668);loC.cab.add(carL);loC.cara=(k,x=0,y=0)=>{carL.material=face(k,1,x,y)};
// puerta de dos hojas que se abre hacia adentro
const hoja=pas.pu.children.slice(0,2);const abre=(a)=>hoja.forEach((g,i)=>{const s=i?1:-1,h=s*1.87,r=s*a;g.rotation.y=r;g.position.x=h*(1-Math.cos(r));g.position.z=h*Math.sin(r)});
const fuera=group(pas);{const m=new T.Mesh(new T.PlaneGeometry(26,20),new T.MeshBasicMaterial({fog:false,map:tex(1024,788,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#0a1830');q.addColorStop(.62,'#24507a');q.addColorStop(.64,'#16384e');q.addColorStop(1,'#0c2434');c.fillStyle=q;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<80;i++)c.fillRect(rnd(i)*w,rnd(i+2)*h*.5,3,3);c.fillStyle='#f4f0d8';c.beginPath();c.arc(w*.56,h*.34,34,0,7);c.fill();c.fillStyle='#0b2019';for(let i=0;i<22;i++){const x=i*50-20;if(Math.abs(x-w*.55)>70)c.fillRect(x,h*.42+rnd(i)*60,40,h*.22)}c.fillStyle='rgba(210,232,255,.5)';for(let i=0;i<26;i++)c.fillRect(w*.53+rnd(i)*50,h*.65+i*9,40*rnd(i+4),3)})}));m.position.set(0,5,-26);fuera.add(m);const p=box(12,.3,10,'#2a3a34',0,-.2,-21.3,fuera);p.castShadow=false}
// cerradura por la que se mira
const chapa=(()=>{const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({transparent:true,depthTest:false,depthWrite:false,fog:false,map:tex(540,960,(c)=>{c.fillStyle='#0a0506';c.fillRect(0,0,540,960);c.strokeStyle='#c7a24a';c.lineWidth=26;const p=()=>{c.beginPath();c.arc(270,400,165,2.2,.94);c.lineTo(400,800);c.lineTo(140,800);c.closePath()};p();c.stroke();c.globalCompositeOperation='destination-out';p();c.fill()})}));m.renderOrder=998;m.position.z=-1;cam.add(m);m.pon=()=>{m.visible=true;const h=2*Math.tan(cam.fov*P/360);m.scale.set(h*9/16,h,1)};return m})();
// señal de rebobinado en la pantalla de la cámara
const rebo=(()=>{const g=group(cam);for(let i=0;i<2;i++){const s=new T.Shape();s.moveTo(0,0);s.lineTo(.07,.05);s.lineTo(.07,-.05);s.closePath();const m=new T.Mesh(new T.ShapeGeometry(s),new T.MeshBasicMaterial({color:'#fff',depthTest:false,fog:false,transparent:true}));m.renderOrder=1000;m.position.x=i*.075;g.add(m)}g.position.set(-.07,.24,-1);return g})();ut.push(rebo);
const rev=(g,gl=1.3)=>{hud.pon(g,Math.max(0,41-Math.floor(g*9)%40),gl);rebo.visible=Math.floor(g*5)%2==0;const h=Math.tan(cam.fov*P/360);rebo.position.set(-.075*h*2.4,h*.56,-1);rebo.scale.setScalar(h*2.4)};
// platos extra y vela de la abuela
const pl2=[-2,2].map((x,i)=>{const p=cocina.mesa.pl[i].clone();p.position.set(x,3.2,-1.35);p.scale.setScalar(.92);cocina.mesa.add(p);return p});
const velam=U(group());const vlz=vela(velam,0,0,0,.7);
const mAgu=U((()=>{const m=mkMano('#9db7c6','#cfe2ec');m.traverse(o=>{if(o.isMesh){o.material=AG1;o.castShadow=false}});return m})());
const mW=U(mkMano('#9db7c6','#cfe2ec'));
const agua2=(y=.1,w=4.3,l=17)=>{charco.visible=true;charco.position.set(0,y,-1);charco.scale.set(w*1.3,1,l*1.2)};
const lleva=(p,x,y,z)=>{velam.visible=true;velam.position.set(x,y,z)};
const VEN=(g,o={})=>{cua(g,{h:.75,s:.5,l:5,...o});lo.pon(o.x||0,o.y??1.1,-7.42,0,g,{s:.68,ojos:o.ojos,hx:o.hx,hy:o.hy,br:o.br,ab:o.ab});lo.scale.z=.1;PT(p2,'#cfeeff',12,o.x||0,6.5,-4,11)};
const PTA=(g,o={})=>{pasi(g,{h:.7,l:6,l2:5,lz:1.2+Math.sin(g*7)*.25,...o});PT(p2,'#9fdcff',o.p??11,0,o.py??4,-12.5,14)};
const abrir=(a)=>{abre(a);pas.lz.visible=pas.rj.visible=a<.05};
const SHOTS=[
// gancho
[0,(t,u,d,g)=>{PTA(g,{h:.8,p:16});const k=ss(.05,.75,t);abrir(k*1.45);lo.pon(0,.05,lerp(-19.5,-16.6,ss(.3,1.6,t)),0,g,{ojos:1,br:lerp(.2,1.1,ss(.5,1.5,t)),ab:.05,s:.98});on(ram,-1.25,0,-9.6,P-.1,t);ram.aL.rotation.x=ram.aR.rotation.x=-1.0*k;agua2(.14);shake=t<.5?.09:.03;C3([1.5,4.3,-2.9-u*1.6],[0,4.5,-15],50,.03)}],
[1.72,(t,u,d,g)=>{PTA(g,{h:.7,p:13});abrir(1.45);lo.pon(0,.1,-14.6,0,g,{ojos:1,hx:lerp(.35,0,ss(0,.5,t)),br:1.1,ab:-.1,s:.95});shake=.03;C3([.2,6.2,-8.6-u*.8],[0,6.2,-14.6],40,-.03)}],
[2.84,(t,u,d,g)=>{can(g,{h:1.0});lo.pon(0,.2,1.2,0,g,{br:.3,s:.8});const k=ss(0,.9,t);agp(agu,0,lerp(-9,-.6,k),-7.5,0,g,{s:2.1,br:.8,ab:.5});onda(g,0,-7,.08,14,.7,5);PT(p2,'#7fe0ff',26,0,13,-2,26);PT(p1,'#fff',8,0,6,7,9);shake=.07;C3([0,4.6,15.5+u*1],[0,7.8,-4],56)}],
// la puerta
[3.95,(t,u,d,g)=>{PTA(g,{h:.85});const k=[1.25,1.55,1.85].reduce((a,b)=>a+(t>b-.95&&t<b-.81?1:0),0);pas.pu.position.z=-16+k*.14;shake=k*.09;moja(0,-14.5,2.4,1.9);C3([-.3,4.9,3.5-u*3.5],[0,4.5,-16],40)}],
[5.76,(t,u,d,g)=>{PTA(g,{py:2});const k=ss(0,2,t);moja(0,lerp(-14,-9,k),3.4,lerp(2.4,7,k));gotea(g,0,.5,-15.4,3,20,.4);C3([1.2,1.5,-6.6+u*1],[-.1,.9,-15.4],44)}],
[7.76,(t,u,d,g)=>{PTA(g);const k=ss(.1,.9,t);mR.visible=true;mR.position.set(lerp(2.6,.95,k),4.2,lerp(-13.6,-15.1,k));mR.rotation.set(0,.5,Math.sin(t*34)*.03);mR.scale.setScalar(.55);C3([.9,4.9,-10.9-u*.5],[.35,4.3,-16],38)}],
[8.98,(t,u,d,g)=>{can(g,{h:1.0,mu:1});on(lupe,0,.85,4.4,0,t);lupe.face('fear',0,0);agp(agu,0,lerp(-6,-.8,ss(0,1.1,t)),-1.2,0,g,{s:1.35,br:1.1,ab:-.05,hx:.3});PT(p2,'#7fe0ff',18,0,9,3,18);PT(p1,'#ffcf9a',7,-2,4,9,9);shake=.03;C3([.2,4.2,14.5-u*1.4],[0,4.9,2],46)}],
[10.58,(t,u,d,g)=>{pasi(g,{h:1});on(ram,-.95,0,0,.08,t);ram.face('worry',.5,0);on(lupe,1.15,0,0,-.08,t);lupe.face('sad',-.2,0);agua2(.12);PT(p2,'#ffc890',8,0,6,6,13);C3([0,4.5,10.6-u*.4],[.05,3.2,0],38)}],
[11.72,(t,u,d,g)=>{pasi(g,{h:1});on(ram,-.95,0,0,.08,t+1.14);ram.face('worry',.5,0);agua2(.12);onda(g,1.15,0,.2,1.6,.8,3);PT(p2,'#ffc890',8,0,6,6,13);hud.pon(g,7,t<.16?1.5:0);if(t>=.16)hud.visible=false;C3([0,4.5,10.2-u*.4],[.05,3.2,0],38)}],
[12.9,(t,u,d,g)=>{PTA(g,{h:.5,l:4,l2:3,lz:1.6});moja(0,-12,3.8,5);shake=.02;onda(g,0,-13.2,.1,3.4,.9,5);C3([0,.8,-7.4-u*1.6],[0,4.9,-16],56)}],
[14.62,(t,u,d,g)=>{PTA(g,{h:.55,l:4,l2:3,lz:1.6});gotea(g,0,8.2,-15.3,.35,26,7);pas.rj.scale.x=2+Math.sin(g*8)*.8;C3([.7,2.9,-11.2+u*.3],[0,5.4,-16],44,.05)}],
// confesion de Lupe
[15.98,(t,u,d,g)=>{pasi(g,{h:.95});on(ram,-.75,0,0,.15,t);ram.face('worry',.7,.4);const k=ss(0,.3,t);on(lupe,lerp(1.8,.98,k),0,.25,-.5,t);lupe.face('fear',0,0);lupe.aL.rotation.x=-1.1;lupe.aR.rotation.x=-.9;lupe.b.rotation.z=.07+Math.sin(t*30)*.008;agua2(.12);PT(p2,'#ffc890',8,2,6,6,12);C3([.1,4.3,8.6-u*.7],[.1,3.2,0],38)}],
[17.48,(t,u,d,g)=>{pasi(g,{h:.95});RC(t,2,tk(t)?'talk':'worry',.6,.3,6-u*.6,35);PT(p2,'#ffc890',8,-3,5,7,12)}],
[19.55,(t,u,d,g)=>{pasi(g,{h:.85});LC(t,2,tk(t)&&t<2.5?'talk':'sad',t>1.2?.3:0,0,6-u*1.0,34);gotea(g,0,2.9,2.7,1.9,8,2);PT(p2,'#a8dcff',10,-3,5,6,12)}],
[22.2,(t,u,d,g)=>{can(g,{h:.85,n:1.4});agp(agu,0,lerp(-6.5,-3,u),-4,0,g,{s:1.1,br:.1,hx:.2});onda(g,0,-4,.08,7,.8,5);PT(p2,'#7fe0ff',18,0,4,1,16);C3([.3,3.2,8-u*1.4],[0,2.1,-4],42)}],
[23.2,(t,u,d,g)=>{can(g,{h:.9});const o={br:.7,ab:.15,hx:.1,s:.95};lo.pon(-2.1,.1,-3,.12,g,o);agp(agu,2.1,.1,-3,-.12,g,o);onda(g,2.1,-3,.08,4,.7,4);PT(p2,'#cfeeff',18,0,8,4,18);C3([0,5,12.6-u*.9],[0,4.3,-3],44)}],
[24.66,(t,u,d,g)=>{can(g,{f:'#8a6a58',a:16,b:80,h:1.2,n:1});HL('#ffcf98','#5a4a3a',1.3);SU('#ffc07a',1.3,[-10,20,16],[0,2,0],20);canal.agua.material.color.set('#6a6a62');canal.agua.material.emissive.set('#33302a');canal.stm.opacity=0;canal.lm.color.set('#ffe0a8');canal.muelle.visible=true;sil.visible=true;sil.rotation.y=P;sil.position.set(0,.8,lerp(6,4.7,u));sil.scale.setScalar(.8);sil.children.forEach((c,i)=>{c.position.y=Math.abs(Math.sin(t*5+i))*.12});agp(agu,0,-.4,-16,0,g,{s:1.1,br:.9,ab:.3});PT(p2,'#8fe6ff',26,0,7,-11,18);C3([0,5.2,15.4-u*.8],[0,3.9,-3],42)}],
[27.1,(t,u,d,g)=>{cua(g,{h:.75,s:.5,l:5});on(lupe,3.0,-1.15,1.2,-.45,t);lupe.lL.rotation.x=lupe.lR.rotation.x=-1.5;lupe.aL.rotation.x=lupe.aR.rotation.x=-1.0;lupe.face('sad',-.3,.4);lupe.head.rotation.x=.12;PT(p2,'#a8dcff',10,-1,6,6,13);C3([lerp(-1.5,-.3,u),4.2,10.6-u*.8],[2.6,2.1,.6],40)}],
[29.34,(t,u,d,g)=>{pasi(g,{h:.8});const k=Math.sin(t*3.4);LC(t,2,'worry',k>0?.7:-.7,0,5.8-u*.6,34);lupe.head.rotation.y=k*.3;PT(p2,'#a8dcff',9,k*3,5,6,12)}],
// el otro llanto
[31.15,(t,u,d,g)=>{pasi(g,{h:.8});RC(t,2,'shock',t>.6?-.8:0,0,5.6-u*.7,34);ram.head.rotation.y=-.35*ss(.5,.9,t);PT(p2,'#9fdcff',9,-3,5,7,12)}],
[32.3,(t,u,d,g)=>{pasi(g,{h:.85});on(ram,-.9,0,0,.05,t);ram.face('fear',.8,0);on(lupe,1.0,0,-.2,-.05,t);lupe.face('fear',.8,0);const k=ss(.2,.5,t);ram.head.rotation.y=lupe.head.rotation.y=.55*k;agua2(.12);PT(p2,'#cfeeff',10,3,5,5,12);C3([0,4.4,9.8-u*.6],[.05,3.25,0],38)}],
[33.4,(t,u,d,g)=>{PTA(g,{h:.55});agua2(.12);C3([lerp(-1.6,1.6,u),2.2,7],[0,4.2,-16],38,.06)}],
[34.44,(t,u,d,g)=>{VEN(g);lo.visible=t>.45;const k=ss(0,.35,t);C3([0,5.6,8-u*.8],[lerp(-9,0,k),5.6,-8],44)}],
[35.42,(t,u,d,g)=>{VEN(g,{x:lerp(1.1,-.3,u),hx:.3,br:.9});shake=.02;C3([.2,5.5,2.6-u*1],[-.1,5.9,-8],42,.03)}],
[36.72,(t,u,d,g)=>{can(g,{h:.9});fac.visible=true;fac.position.set(0,0,-6);lo.pon(0,.1,.4,0,g,{hx:.62+Math.sin(t*5)*.05,br:1.42,ab:-.3});gotea(g,0,5.1,1.4,.7,10,3.4);PT(p2,'#cfeeff',14,-2,7,7,15);C3([.3,5.0,9.4-u*.9],[0,4.6,.4],42)}],
// dos: pantalla partida
[38.12,(t,u,d,g)=>{const q=t<.95?.5:t<2.05?lerp(.5,.3,ss(.95,1.15,t)):lerp(.3,.7,ss(2.05,2.25,t));return{k:q,a:()=>{PTA(g,{h:.75});const b=Math.floor(t*3.2)%3==0;pas.pu.position.z=-16+(b?.1:0);shake=b?.05:0;C3([0,4.6,-5.6-u],[0,4.4,-16],40)},b:()=>{VEN(g,{br:.8,hx:.2,h:.95});C3([0,5.6,4.4-u],[0,5.5,-8],42)}}}],
[41.3,(t,u,d,g)=>{pasi(g,{h:.85});LC(t,2,'sad',0,-.2,5.8-u*.8,33);PT(p1,'#ffb060',10,-4,5,5,10);PT(p2,'#a8dcff',12,4,5,5,10)}],
// la abuela
[43.05,(t,u,d,g)=>{pasi(g,{h:.65,l:5,l2:4});on(chela,-.3,0,-5+t*1.6,0,t);chela.walk(t,7,.3);chela.aR.rotation.x=-1.25;chela.face('firm',0,0);lleva(chela,1.15,3.25,-3.1+t*1.6);vlz.t(g);PT(p2,'#ffb860',15,1.1,5,-1.4+t*1.6,13);C3([.3,4.9,8.6],[0,3.9,-3],40)}],
[44.76,(t,u,d,g)=>{pasi(g,{h:.75,l:6,l2:5});on(lupe,-1.15,0,2.4,.15,t);lupe.face('sad',.7,-.5);lupe.head.rotation.y=.25;const z=lerp(-1.6,.6,u);on(chela,1.0,0,z,.05,t);chela.walk(t,7,.25);chela.aR.rotation.x=-1.25;chela.face('n',.5,0);lleva(chela,2.4,3.3,z+1.7);vlz.t(g);PT(p2,'#ffb860',12,2,5.2,z+3,13);C3([0,4.6,11.4-u*.4],[.1,3.6,.5],38)}],
[46.08,(t,u,d,g)=>{pasi(g,{h:.6,l:4,l2:3});on(chela,-.2,0,0,.08,t);chela.face('firm',.3,.1);chela.aR.rotation.x=-1.25;lleva(chela,1.2,3.1,1.75);vlz.t(g);PT(p2,'#ffb860',15,1.4,4.9,3.2,11);C3([1.3,2.6,8.2-u*1],[.25,3.9,0],40)}],
[47.4,(t,u,d,g)=>{pasi(g,{h:.75,l:5,l2:4});AC(t,2,tk(t)?'talk':'worry',0,0,6.0-u*.9,34);lleva(chela,1.35,3.0,3.4);vlz.t(g);PT(p2,'#ffb860',13,1.6,4.6,5,11)}],
[49.36,(t,u,d,g)=>{pasi(g,{h:.8,l:6,l2:5});on(chela,1.25,0,.6,-.45,t);chela.face(tk(t)&&t<1.5?'talk':'firm',-.6,.4);on(ram,-1.2,0,1.6,.45,t);ram.face('worry',.6,-.4);chela.aL.visible=false;mC.visible=true;mC.position.set(-.35,3.1,2.4);mC.rotation.set(0,.25,-.12);mC.scale.setScalar(.58);PT(p2,'#ffb860',12,1,6,6,13);C3([0,4.9,10.6-u*.7],[0,3.75,1],38)}],
// pregunta a la puerta
[51.05,(t,u,d,g)=>{PTA(g,{h:.75});on(ram,0,0,lerp(-7.5,-11,u),P,t);ram.walk(t,8,.35);moja(0,-11,3.9,6);C3([.5,4.9,-2.5-u*2.6],[0,4.1,-16],44)}],
[52.24,(t,u,d,g)=>{PTA(g,{h:.85});on(ram,-.1,0,-13.4,.0,t);ram.face(tk(t)?'talk':'worry',.7,0);ram.head.rotation.y=.3;PT(p2,'#9fdcff',9,2.4,4.5,-9,10);C3([.2,4.1,-7.6-u*.5],[0,3.75,-13.4],36)}],
[53.1,(t,u,d,g)=>{can(g,{h:1.3,k:4,n:0});canal.agua.material.opacity=.95;agp(agu,Math.sin(t*3)*.4,-1.2,-3,0,g*2,{s:1.5,br:.1});canal.li.forEach(l=>l.visible=false);PT(p2,'#8fe6ff',16,0,6,3,14);C3([0,6.6,7.5-u*1],[0,6.3,-3],44);chapa.pon()}],
[53.98,(t,u,d,g)=>{PTA(g,{h:.6,lz:1.7});const b=t<.14||(t>.34&&t<.48);pas.pu.position.z=-16+(b?.25:0);shake=b?.14:.03;gotea(g,0,8,-15.2,3.4,26,7);C3([-.6,4.6,-7.6-u*.6],[0,4.4,-16],44,-.05)}],
[54.78,(t,u,d,g)=>{PTA(g,{h:.55,lz:2.2});const b=Math.floor(t*9)%2;pas.pu.position.z=-16+b*.3;hoja.forEach((h,i)=>h.rotation.y=(i?1:-1)*b*.05);pas.rj.scale.x=5;shake=.16;gotea(g,0,8.4,-14.6,4,26,8);moja(0,-11,3.9,7);C3([.4,3.6,-9-u*1],[0,4.8,-16],50,.07)}],
// pregunta a la ventana
[55.64,(t,u,d,g)=>{pasi(g,{h:1.1});const z=-8+t*7;coro(on(ram,.2,0,z,0,t),t);ram.face('scream',0,0);shake=.03;C3([1.1,4.5,z+8.4],[-.2,3.6,z],46)}],
[56.78,(t,u,d,g)=>{can(g,{h:1.15});fac.visible=true;fac.position.set(0,0,-2);on(ram,-.7,2.6,-3.0,.15,t);ram.face(tk(t)?'talk':'worry',.5,-.1);ram.lL.visible=ram.lR.visible=false;lo.pon(2.1,-.6,1.2,P+.3,g,{s:.85,br:.1});PT(p2,'#bfe0ff',13,-3,8,4,15);C3([-.5,6.2,12-u*.8],[.35,5.6,-3],42)}],
[58.24,(t,u,d,g)=>{VEN(g,{hx:.5,br:.2});C3([.2,5.4,1.8-u*.4],[0,5.7,-8],40)}],
[59.3,(t,u,d,g)=>{can(g,{h:.85});lo.pon(0,.1,.5,0,g,{hx:lerp(.5,.25,u),br:.15});PT(p2,'#ffe2c0',9,-3,7,6,12);C3([.3,5.7,8.2-u*2],[0,5.7,.5],38)}],
[61.5,(t,u,d,g)=>{can(g,{h:.95});lo.pon(0,.1,.5,0,g,{hx:lerp(.25,.02,ss(0,.6,t)),hz:.1,ojos:t>.3,br:1.0,ab:-.2});PT(p2,'#ffd9b0',11,-3,7,6,13);C3([.15,6.0,5.9-u*.5],[0,6.0,.5],38)}],
[62.56,(t,u,d,g)=>{coc(g,{h:.95,l:14});cocina.mesa.mol.visible=false;PT(p2,'#ffb878',12,0,6,4.5,12);C3([.3,10.8-u*.8,15.6-u*1.4],[0,3,2.7],42)}],
[63.72,(t,u,d,g)=>{cua(g,{h:.9,s:.7});LC(t,2,t>.5?'sad':'shock',0,0,5.6-u*.9,33);gotea(g,0,3.1,2.75,.7,5,1.6);PT(p2,'#ffd0a0',9,-3,5,6,12)}],
[65.16,(t,u,d,g)=>{vacio('#0c1c30','#cfe0ff','#3a3a50',1.3);PT(p1,'#ffcf9a',6,-4,3,4);PT(p2,'#a8dcff',8,4,3,3);const k=ss(.1,.8,t);const v=.0;mL.visible=true;mL.position.set(lerp(3.2,.62,k),-.1,.3);mL.rotation.set(0,0,.06);mL.scale.setScalar(.82);mW.visible=true;mW.position.set(lerp(-3.4,-.95,k),.15,-.15);mW.rotation.set(0,P,-.06);mW.scale.setScalar(1.1);C3([0,.3,8.4-u*1],[-.1,0,0],40)}],
// la falsa la oyó
[66.54,(t,u,d,g)=>{PTA(g,{h:.45,l:3,l2:2,lz:.9});moja(0,-11,3.9,7);C3([0,1.9,-6.2-u*1.6],[0,4.2,-16],50)}],
[67.76,(t,u,d,g)=>{PTA(g,{h:.55,l:3,l2:2,lz:1.5});gotea(-g,0,2,-15.4,1.2,20,-4.5);C3([.9,4.4,-12.3-u*.4],[.1,4.2,-16],40,.04)}],
[68.72,(t,u,d,g)=>{PTA(g,{h:.55,l:3,l2:3,lz:1.8});abre(.16*u);shake=.015;pas.rj.visible=false;const k=ss(.1,.9,t);mAgu.visible=true;mAgu.position.set(lerp(.25,-.35,k),5.1,lerp(-16.3,-15.35,k));mAgu.rotation.set(0,-.5,Math.sin(t*9)*.05);mAgu.scale.setScalar(.72);gotea(g,-.3,4.8,-15.1,.9,14,4);C3([-.5,5.1,-10.4-u*1],[0,4.9,-16],40)}],
[69.76,(t,u,d,g)=>{pasi(g,{h:.65,l:4,l2:4});LC(t,2,'fear',0,0,5.2-u*.7,31);lupe.b.rotation.z=Math.sin(t*34)*.012;PT(p2,'#8fdcff',11,2.5,4,6,11)}],
[70.76,(t,u,d,g)=>{PTA(g,{h:.6,l:4,l2:3,p:14});abrir(ss(0,1.2,t)*1.5);moja(0,-11,3.9,8);shake=t<.3?.06:.01;C3([0,4.9,-4.6-u*1.4],[0,4.6,-16],48)}],
[72.46,(t,u,d,g)=>{PTA(g,{h:.65,l:4,l2:3});abrir(1.5);moja(0,-11,3.9,8);on(ram,-.9,0,-6.6,P,t);on(lupe,.95,0,-6.4,P,t);C3([.1,5.2,2.2-u*.6],[0,4.2,-14],44)}],
[73.7,(t,u,d,g)=>{PTA(g,{h:.65,py:1.5,l:4,l2:3});abrir(1.5);moja(0,-12,3.6,4);agp(agu,0,lerp(-7.5,-4.2,ss(0,.9,t)),-13.6,0,g,{s:1,br:.1});gotea(-g,0,.4,-13.4,2.6,24,-2);onda(g,0,-12,.1,4,.9,5);C3([.6,2.0,-6.6-u*.6],[0,1.5,-14],44)}],
[74.58,(t,u,d,g)=>{PTA(g,{h:.7,l:4,l2:3,p:15,py:6});abrir(1.5);moja(0,-11,3.9,7);agp(agu,0,lerp(-4,.0,ss(0,1.0,t)),-14,0,g,{s:1.0,br:lerp(.05,.5,u),ab:.15});gotea(g,0,7,-13,2.6,20,6);onda(g,0,-13,.12,4,.9,5);C3([-.3,3.6,-3.4-u*1.2],[0,4.2,-14],48)}],
[76.64,(t,u,d,g)=>{pasi(g,{h:.75,l:5,l2:5});RC(t,2,'shock',0,-.1,5.4-u*1.2,33);PT(p2,'#8fdcff',12,1.5,5,7,12)}],
[77.64,(t,u,d,g)=>{PTA(g,{h:.6,l:4,l2:3,p:0});abrir(1.5);agp(agu,0,0,-12,0,g,{s:1.0,br:.5,hx:-.05});PT(p2,'#8fe6ff',12,2.5,7.5,-8,11);gotea(g,0,6.9,-11,1.4,16,3);shake=.05;C3([.2,6.3,-5.6-u*1.3],[0,6.4,-12],38,-.04)}],
[78.98,(t,u,d,g)=>{can(g,{h:.9});agp(agu,0,0,0,0,g,{s:1,br:.6,ab:.2});agp(agus[0],-3.2,0,-6,.1,g,{s:1,br:.6,ab:.2});agp(agus[1],3.2,0,-12,-.1,g,{s:1,br:.6,ab:.2});agus[0].visible=t>.22;agus[1].visible=t>.44;onda(g,0,0,.1,16,1.2,5);PT(p2,'#8fe6ff',20,0,8,7,22);C3([0,5,13.6-u*.9],[0,4.2,-2],46)}],
[79.92,(t,u,d,g)=>{PTA(g,{h:.8,p:13});abrir(1.5);const m=-1.2-Math.sin(t*6)*.9;on(ram,-1.0,0,-6,P-.15,t);ram.aR.rotation.x=m;ram.aR.rotation.z=.3;agp(agu,.7,0,-13,0,g,{s:.95,br:.1});agu.bz[1].rotation.x=m;agu.bz[1].rotation.z=.35;moja(0,-10,3.9,8);C3([.9,4.8,1.2-u*.6],[0,4.0,-11],44)}],
[81.1,(t,u,d,g)=>{PTA(g,{h:.6,l:4,l2:3,p:0});abrir(1.5);agp(agu,0,0,lerp(-10,-6,u),0,g,{s:1,br:1.45,ab:-.1,hx:.1});PT(p2,'#8fe6ff',13,2,7,-1.5,12);shake=.05;gotea(g,0,5.8,lerp(-7,-3,u),3,20,4);C3([0,5.6,1.5],[0,5.1,-9],46)}],
// al revés
[82.14,(t,u,d,g)=>{pasi(g,{h:.9});const k=ss(0,.35,t);on(ram,-.5,0,1.4,.05,t);ram.face('firm',.2,0);ram.aR.visible=false;mR.visible=true;mR.position.set(.95,lerp(1.5,3.2,k),3.0);mR.scale.setScalar(.55);mR.rotation.set(0,0,-P/2-.15);tel.visible=true;tel.pinta({h:'3:33',sp:1,rojo:1});tel.position.set(.85,lerp(2.2,4.0,k),3.15);tel.rotation.set(0,P-.4,0);tel.scale.setScalar(.55);PT(p2,'#ffe6c8',10,-2,5,7,12);C3([.1,4.6,10.2-u*.8],[.1,3.5,1],38)}],
[83.36,(t,u,d,g)=>{telef({h:'3:33',pr:ss(0,1.4,t),t,sp:0},t,6.2-u*.5)}],
[84.86,(t,u,d,g)=>{telef({h:'3:33',pr:1-ss(.45,1.0,t)*.5,t,todo:1,sl:t>.45?'AL REVÉS':'Normal',slc:t>.45?'#ff4d5e':'#7cff6b',slv:lerp(.98,.03,ss(.15,.5,t))},t,5.9-u*.5);if(t>.5)shake=.05}],
[85.88,(t,u,d,g)=>{PTA(g,{h:.7,l:4,l2:3,p:0});abrir(1.5);agp(agu,Math.sin(g*40)*.15,0,-6.5,Math.sin(g*23)*.2,-g*4,{s:1,br:1.3,ab:.5,hx:-.3});PT(p2,'#8fe6ff',14,2,7,-2,12);shake=.1;gotea(-g,0,1,-5,3.4,26,-5);C3([0,5.3,2.2-u*.8],[0,4.8,-8],46);rev(g,1.6)}],
[86.84,(t,u,d,g)=>{pasi(g,{h:.85});on(ram,-.1,0,1,0,t);ram.face('scream',0,0);ram.aR.visible=false;ram.b.rotation.x=-.08;mR.visible=true;mR.position.set(1.15,3.5,3.3);mR.scale.setScalar(.62);mR.rotation.set(0,0,-P/2-.1);tel.visible=true;tel.pinta({h:'3:33'});tel.position.set(1.1,4.4,3.5);tel.rotation.set(0,P-.15,0);tel.scale.setScalar(.62);PT(p2,'#d8f0ff',8,-3,5,7,12);shake=.07;C3([.2,4.3,9-u*.8],[.2,3.6,1],40,.04)}],
[87.8,(t,u,d,g)=>{PTA(g,{h:.75,l:5,l2:4,p:14});abrir(1.5);const z=lerp(-7,-19,ss(0,1,t));agp(agu,0,lerp(0,.6,u),z,0,-g*4,{s:lerp(1,.8,u),br:1.5,ab:.6,hx:-.5,incl:-.35*u});moja(0,-10,3.9,8);shake=.08;C3([.3,4.6,-.5],[0,4.3,-14],50);rev(g,1.4)}],
[88.8,(t,u,d,g)=>{PTA(g,{h:.9,py:2});abrir(1.5);const k=ss(0,1.5,t);moja(0,lerp(-7,-15,k),3.9,lerp(9,1.2,k));on(ram,-1.5,0,-5,P,t);on(lupe,1.6,0,-5,P,t);gotea(-g,0,.3,-12,3.2,20,-1.2);C3([0,6.4,5-u*.8],[0,2.4,-11],44);rev(g,.7)}],
[90.44,(t,u,d,g)=>{PTA(g,{h:.85});const k=1-ss(.75,1.15,t);abrir(1.5*k);moja(0,-16,1.8*k+.01,1.4*k+.01);if(t<.7)agp(agu,0,-1,-20-t*4,0,-g*4,{s:.8,br:1.4});shake=t>1.1&&t<1.4?.12:.02;C3([-.3,4.9,-4.4-u*1.2],[0,4.6,-16],46);if(t<1.1)rev(g,.7)}],
[92.12,(t,u,d,g)=>{can(g,{h:1,q:40-g});const k=ss(0,1.5,t);agp(agu,0,lerp(0,-9,k),lerp(-6,-16,k),0,-g*3,{s:1,br:2.2,ab:.7});onda(-g,0,lerp(-6,-16,k),.1,12,.9,5);PT(p2,'#8fe6ff',18*(1-k*.7),0,7,-4,20);C3([.3,5,10.5],[0,3,-9],46);if(t<1.4)rev(g,.6)}],
// la verdadera entra
[93.86,(t,u,d,g)=>{pasi(g,{h:.9,lz:.5});const k=ss(.2,.9,t);mR.visible=true;mR.position.set(lerp(2.2,.95,k),4.2,lerp(-13.8,-15.1,k));mR.rotation.set(0,.5,0);mR.scale.setScalar(.55);PT(p2,'#ffd0a0',9,2,6,-11,11);C3([.9,4.9,-10.9-u*.4],[.35,4.3,-16],38)}],
[94.98,(t,u,d,g)=>{pasi(g,{h:.95,l:9,l2:8});const k=ss(.05,.95,t);abrir(k*1.45);lo.pon(0,.05,-18.2,0,g,{br:.15,ab:.05,s:.95,hx:.2});PT(p2,'#ffe2c0',20,0,7,-13.5,15);on(ram,-1.25,0,-9.6,P-.1,t);C3([1.5,4.3,-2.9-u*1],[0,4.5,-15],50)}],
[96.66,(t,u,d,g)=>{pasi(g,{h:.95,l:9,l2:8});on(ram,-2.3,0,-1.2,.75,t);ram.face('blank',lerp(-.1,.9,u),-.5);ram.face('worry',lerp(-.5,.6,u),-.5);lo.pon(1.15,.05,lerp(-6,-1.4,u),.1,g,{br:.5,s:.92,hx:.1});PT(p2,'#ffe2c0',13,0,7,5,15);C3([-.2,4.9,9.6-u*.4],[-.3,4.1,-1],44)}],
[97.5,(t,u,d,g)=>{pasi(g,{h:.95,l:9,l2:8});const k=ss(.1,.8,t);lo.pon(-1.35,lerp(.05,-2.1,k),0,P/2-.25,g,{br:lerp(.1,.55,k),ab:0,s:.88,hx:.18});on(lupe,1.75,0,.2,-P/2+.45,t);lupe.face('sad',-.4,-.3);PT(p2,'#ffd9b0',13,0,7,6,14);C3([.1,4.5,12.8-u*.7],[.1,3.1,0],42)}],
[98.62,(t,u,d,g)=>{pasi(g,{h:1,l:9,l2:8});LC(t,2,tk(t)&&t<1.9&&!(t>.75&&t<.95)?'talk':'sad',-.1,-.35,5.6-u*.7,33);PT(p2,'#ffd0a0',10,-3,5,6,12)}],
[100.72,(t,u,d,g)=>{pasi(g,{h:1,l:9,l2:8});loC.pon(0,-2.1,2,0,g,{hx:lerp(.3,.05,ss(0,.6,t)),br:.9,ab:-.05,hz:.08});loC.cara(tk(t)&&t<1.1?'talk':'sad',0,.2);PT(p2,'#ffd9b0',11,-3,6,7,12);C3([.15,4.2,7.9-u*.5],[0,4.0,2],36)}],
[101.96,(t,u,d,g)=>{pasi(g,{h:1,l:9,l2:8});loC.pon(.15,-1.35,-.2,0,g,{br:lerp(.9,.62,ss(0,.5,t)),ab:lerp(.25,-.12,ss(0,.5,t)),hx:.22,hz:-.1,s:.9});loC.cara('tender');on(lupe,0,0,1.15,0,t);lupe.face('tender');lupe.head.rotation.z=.08;PT(p2,'#ffd9b0',12,-2,6.5,8,14);C3([.3,4.5,10.2-u*.9],[.05,3.7,0],38)}],
// los platos
[103.36,(t,u,d,g)=>{coc(g,{h:1.05,l:15});on(chela,0,0,-.6,0,t);chela.face(t<.7?'n':'smile',t<.7?.6:0,.5);chela.aL.rotation.x=chela.aR.rotation.x=-.9;cocina.mesa.mol.visible=false;PT(p2,'#ffc890',10,-2,7,7,13);C3([.3,6.4,12-u*.8],[0,4.0,0],42)}],
[104.7,(t,u,d,g)=>{coc(g,{h:1.1,l:16});cocina.mesa.mol.visible=false;PT(p2,'#ffb878',12,0,7,4,13);pl2.forEach((p,i)=>{const k=ss(.15+i*.6,.5+i*.6,t);p.visible=k>0;p.position.y=3.2+(1-k)*1.6});const i=t<.75?0:1,k=ss(.15+i*.6,.5+i*.6,t),f=ss(.55+i*.6,.9+i*.6,t);mC.visible=true;mC.position.set([-2,2][i]+1.2+f*2.5,3.75+(1-k)*1.6+f*.6,1.65);mC.rotation.set(0,0,.1);mC.scale.setScalar(.7);C3([.2,12.2-u*.6,15-u*1.2],[0,3,2.5],42)}],
[106.56,(t,u,d,g)=>{can(g,{f:'#12304a',h:1.3,n:.4,k:.4});C3([lerp(-2,1.4,u),4.2+u*.6,13-u*1.4],[1,6.2,-24],50)}],
[107.9,(t,u,d,g)=>{coc(g,{h:1.0,l:15});cocina.mesa.mol.visible=false;pl2.forEach(p=>p.visible=true);loC.pon(-1.75,-1.3,-1.2,.25,g,{s:.8,br:.5});loC.cara('tender');on(lupe,1.6,.7,-.6,-.25,t);lupe.face('smile',-.5,-.2);PT(p2,'#ffc890',12,0,7,7,14);C3([.1,6.6,15.6-u*1],[0,4.0,.8],38)}],
[109.14,(t,u,d,g)=>{coc(g,{h:1.0,l:14});cocina.mesa.visible=false;loC.pon(0,-1.2,1,0,g,{br:.3,hz:.06});loC.cara('tender');PT(p2,'#ffc890',11,-3,6.5,7,12);C3([.15,5.1,7.4-u*.9],[0,4.95,1],36)}],
// ayer
[110.84,(t,u,d,g)=>{atar(g);on(ram,0,.85,4.2,.1,t);ram.face('n',.6,.2);ram.aR.visible=false;mR.visible=true;mR.position.set(1.3,4.1,5.7);mR.scale.setScalar(.55);mR.rotation.set(0,0,-P/2-.15);tel.visible=true;tel.pinta({h:'7:02'});tel.position.set(1.22,4.9,5.85);tel.rotation.set(0,P-.4,0);tel.scale.setScalar(.58);PT(p2,'#ffcf9a',8,-2,6,10,12);C3([.2,5.4,13.6-u*.9],[.15,4.2,4],42)}],
[112.56,(t,u,d,g)=>{atar(g);canal.muelle.visible=canal.muelleR.visible=false;C3([lerp(-.8,.8,u),3.6,13-u*1],[0,3.6,-22],48);hud.pon(g,3+Math.floor(t),t<.15?1:0)}],
[114.26,(t,u,d,g)=>{telef({h:'7:04',pr:ss(0,1.8,t),sp:1,ru:.2,t,nom:[t>.3?'¿?':'',t>.7?'¿?':'',t>1.1?'¿?':'']},t,6.2-u*.6)}],
[116.1,(t,u,d,g)=>{atar(g);on(lupe,0,.85,4.4,0,t);lupe.face(t<.65?'talk':'smile',0,-.2);lupe.aL.rotation.z=-2.3;lupe.aR.rotation.z=2.3;PT(p2,'#ffcf9a',8,-2,6,10,12);C3([.2,4.9,13-u*.5],[0,4.0,4],42)}],
[116.96,(t,u,d,g)=>{atar(g);on(lupe,0,.85,4.4,0,t);lupe.face(t<.65?'talk':'smile',.3,-.2);PT(p2,'#ffcf9a',8,-2,6,10,12);C3([-.5,4.7,10.4-u*.3],[0,4.15,4.4],36)}],
[117.74,(t,u,d,g)=>{atar(g);onda(g,0,-2,.08,16,.5,5);on(lupe,0,.85,4.4,P,t);lupe.aL.rotation.z=-1.2;lupe.aR.rotation.z=1.2;C3([0,5.6,14.5-u*.5],[0,3.6,-4],46)}],
[118.66,(t,u,d,g)=>{atar(g);on(ram,0,.85,4.2,0,t);ram.face('blank',0,0);ram.face('n',t>.7?.7:-.3,0);aud.visible=true;PT(p2,'#ffcf9a',9,-2,6,10,12);C3([.15,5.0,10.8-u*.9],[0,4.6,4.2],36)}],
[119.96,(t,u,d,g)=>{can(g,{h:.95});ve[0].pinta('Tomás',28);ve[2].pinta('Jacinto',28);fila(g,[0,ss(.05,.25,t),0,0],-1,[-2.8,0,2.8,90]);PT(p2,'#ffb060',14*ss(.05,.25,t),0,3,1.5,12);C3([.3,3.2,6-u*.4],[0,1.4,-1],40)}],
[120.76,(t,u,d,g)=>{can(g,{h:.95});ve[0].pinta('Tomás',28);ve[2].pinta('Jacinto',28);const k=ss(.03,.22,t);fila(g,[k,1,0,0],-1,[-2.8,0,2.8,90]);PT(p2,'#ffb060',14,-1.6,3,1.5,13);C3([-2.9,3.2,6.2-u*.4],[-2.75,1.4,-1],40)}],
[122.06,(t,u,d,g)=>{can(g,{h:.9});ve[0].pinta('Tomás',28);ve[2].pinta('Jacinto',28);fila(g,[1,1,0,0],-1,[-2.8,0,2.8,90]);PT(p2,'#ffb060',14,-1.7,3,1.5,13);C3([0,4.4,13.4-u*.6],[0,1.8,-2],42)}],
[123.0,(t,u,d,g)=>{can(g,{h:.75});ve[0].pinta('Tomás',28);ve[2].pinta('Jacinto',28);fila(g,[1,1,0,0],-1,[-2.8,0,2.8,90]);PT(p2,'#8fb8ff',7,4.5,3,2,9);const k=ss(0,1,t);C3([lerp(1,2.9,k),3.0,lerp(7.5,5.2,k)],[lerp(1,2.8,k),1.2,-1],38)}],
[124.6,'final'],[126.5,'mini']];
const fin=(t,g,mini)=>{
 if(mini){can(7,{h:1.2});lo.pon(-2.5,.3,-1.5,.18,7,{hx:.1,br:.7,ab:.1,s:1,ojos:1});agp(agu,2.5,.3,-1.5,-.18,7,{hx:.05,br:.9,ab:.1,s:1.02});canal.muelle.visible=true;on(ram,0,1.3,5.2,0,0);ram.face('shock',0,-.1);PT(p2,'#bff0ff',20,1,9,5,17);PT(p1,'#ffcf9a',11,-2,5,10,13);C3([0,6.4,15.4],[0,4.3,1],46);return}
 can(g,{h:.85,mu:1});ve[0].pinta('Tomás',28);ve[2].pinta('Jacinto',28);fila(g,[1,1,0,0],-2,[-2.8,0,2.8,90]);on(lupe,0,.85,4.2,P,t);PT(p2,'#ffb060',13,-1.7,3,0,13);PT(p1,'#bcd8ff',8,1,7,9,11);C3([0,5.6,13.6-t*.35],[0,3.1,0],46)};
window.KEYS=SHOTS.map(s=>s[0]);
const nit=canal.lm.color.clone();
const reset=()=>{shake=0;all.forEach(p=>{p.reset();p.g.visible=false;p.aL.visible=p.aR.visible=p.lL.visible=p.lR.visible=true;p.b.scale.set(1,1,1);p.b.position.set(0,0,0);p.head.rotation.set(0,0,0)});lo.visible=loR.visible=agu.visible=agus[0].visible=agus[1].visible=loC.visible=false;[lo,loC,agu,...agus].forEach(l=>l.scale.setScalar(.9));abre(0);chapa.visible=false;hud.rw=0;pl2.forEach(p=>p.visible=false);pas.lz.visible=pas.rj.visible=true;[velam].forEach(v=>v.scale.setScalar(1));[0,1,2].forEach(i=>ve[i].pinta(VN[i],0));sil.children.forEach(c=>c.visible=true);sil.rotation.set(0,0,0);chela.lL.visible=true;ut.forEach(o=>o.visible=false);hud.visible=aud.visible=false;aud.position.y=0;
 canal.agua.material.color.set('#1d4a63');canal.agua.material.emissive.set('#0a2233');canal.agua.material.opacity=.8;canal.lm.color.copy(nit);canal.stm.opacity=1;canal.li.forEach(l=>l.visible=true);canal.re.material.opacity=.5;canal.muelle.visible=canal.muelleR.visible=false;cocina.mesa.visible=true;cocina.mesa.pl.forEach(p=>p.visible=true);cocina.mesa.mol.visible=true;cocina.mesa.mol.position.x=0;cocina.mesa.mol.man.rotation.y=0;pas.pu.position.z=-16;pas.rj.scale.x=1;ve[3].pinta('Lupe',0);retr.scale.setScalar(1);retr.position.set(0,0,0);retr.rotation.set(0,0,0);ram.g.scale.setScalar(.82);sun.intensity=0;p1.intensity=p2.intensity=p3.intensity=0;p1.distance=p2.distance=0;spot.intensity=0;spot.visible=false;[mR,mL,mC,mR2].forEach(m=>m.scale.setScalar(1))};
window.draw=(i,t,d,g)=>{reset();const f=SHOTS[i][1],u=cl(t/d);if(f=='final')fin(t,g);else if(f=='mini')fin(1,g,1);else{const S=f(t,u,d,g);if(S){const h=Math.round(H*S.k);R.setScissorTest(true);[[0,h,S.b],[h,H-h,S.a]].forEach(([y,hh,fn])=>{reset();fn();cam.aspect=W/hh;cam.updateProjectionMatrix();if(shake){cam.position.x+=Math.sin(g*61)*shake;cam.position.y+=Math.sin(g*73)*shake}R.setViewport(0,y,W,hh);R.setScissor(0,y,W,hh);R.render(sc,cam)});const e=Math.max(2,Math.round(H*.006));R.setScissor(0,h-e,W,e*2);R.setClearColor('#ffd93d');const bg=sc.background;sc.background=null;R.clear(true,true,true);sc.background=bg;R.setScissorTest(false);R.setViewport(0,0,W,H);cam.aspect=W/H;cam.updateProjectionMatrix();return}}
 if(shake){cam.position.x+=Math.sin(g*61)*shake;cam.position.y+=Math.sin(g*73+1)*shake;cam.rotateZ(Math.sin(g*47)*shake*.12)}R.render(sc,cam)};
window.frame=(i,t,d,g,q=.92)=>{draw(i,t,d,g);return R.domElement.toDataURL('image/jpeg',q)};
window.mini=()=>{reset();fin(1,1,1);R.render(sc,cam);return R.domElement.toDataURL('image/png')};
Promise.all([document.fonts.load('bold 40px "Comic Relief"'),document.fonts.load('bold 40px Poppins')]).finally(()=>{window.READY=1});
