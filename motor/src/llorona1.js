// La Llorona dijo un nombre, Parte 1
import {T,mat,box,rbox,cyl,sph,tex,group,rnd,cl,ss,lerp,L3} from './libh.js';
import {mkRam,mkMano} from './ram.js';
import {nube} from './casa.js';
import {canal,cuarto,cocina,pas,velas,velita,mkLupe,mkChela,mkLlorona,mkRetrato,mkGrillo,KID,VES} from './pueblo.js';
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
const SHOTS=[
// gancho
[0,(t,u,d,g)=>{can(g+3,{h:1.15});const k=ss(0,1.45,t);lo.pon(lerp(-1.2,.2,k),.25,lerp(-4.6,-.9,k),lerp(-.5,0,k),g,{br:.5+k*.5,ab:.2});PT(p2,'#bfe6ff',18,0,7,3,20);onda(g,.2,lerp(-4.6,-.9,k));shake=t<.35?.12:.035;C3([.3,4.9,11.5-u*1],[0,4.6,-3],44,.02);hud.pon(g,12+Math.floor(g),t<.3?1:0)}],
[1.5,(t,u,d,g)=>{can(g+3,{h:1.1});lo.pon(0,.2,.5,0,g,{hx:lerp(.5,.02,ss(.2,1.1,t)),ojos:t>.75,br:1.15,ab:-.1});PT(p2,'#cfeeff',14,1.5,6.5,5,14);shake=.03;C3([.1,5.9,7.2-u*1],[0,5.9,.5],40,-.03);hud.pon(g,13+Math.floor(t),t<.16||(t>.7&&t<.86)?1:0)}],
[3.68,(t,u,d,g)=>{can(g);C3([lerp(-4,2.5,u),3.2,14-u*4],[.5,4.6,-22],52)}],
[5.86,(t,u,d,g)=>{atar(g);senta(ram,-1.7,-.52,4.6,.12,t);ram.face('n',.5,0);senta(lupe,1.7,-.36,4.6,-.12,t);lupe.face('smile',-.4,-.3);ramR.reset();ramR.g.visible=true;senta(ramR,-1.7,.52,4.6,.12,t);ramR.g.scale.y=-.82;ramR.face('n',.5,0);canal.agua.material.opacity=.42;PT(p3,'#ffd0a8',16,-1.5,-3,12,22);onda(g,2.6,8.4,.06,2.4);C3([.2,3.0,19.5-u*1.2],[0,.55,4.5],46)}],
[8.28,(t,u,d,g)=>{can(g,{h:.95,mu:1});on(ram,0,1,4.6,0,t);ram.face('shock',t>.4?.7:0,0);lo.pon(1.5,lerp(-3,.3,ss(0,.55,t)),.3,-.15,g,{hx:.25,s:1.05,br:.9,ab:.05});PT(p2,'#bfe6ff',14,3,7,3.4,13);PT(p1,'#ffcf9a',6,-3,4,10,12);if(t<.5)shake=.06;C3([-.2,5.8,16-u*.9],[.5,4.9,3],42)}],
[9.4,(t,u,d,g)=>{can(g,{h:1.1});sombre.visible=true;const k=ss(1.35,2.4,t);sombre.scale.setScalar(1.25);sombre.position.set(0,.22-k*1.5,2);sombre.rotation.set(k*.5,t*.6,Math.sin(t*2)*.08+k*.3);onda(g,0,2,.07,6,.5);PT(p2,'#bfe6ff',10,-2,4,4,12);C3([1-u,3.1-u*.4,8.6-u*1.4],[0,.55,1.8],40)}],
[11.95,(t,u,d,g)=>{cua(g);acu(ram,-7,-3.3);ram.face('sleep');on(lupe,-3.55,0,-4.1,-.45,t);lupe.face('worry',-.5,.3);lupe.aR.rotation.x=-1.2;PT(p2,'#9fd0ff',9,-2,7,4,14);C3([-4.6,7-u*.4,8.4-u*.9],[-5.1,3.1,-3],46)}],
[14.4,(t,u,d,g)=>{cua(g,{h:.95});LC(t,2,t<1.6&&tk(t)?'talk':'worry',0,.1,6.2-u*.8);PT(p2,'#a8dcff',8,-3,5,6,12)}],
[16.2,(t,u,d,g)=>{cua(g);on(lupe,1.5,0,-2.6,-.35,t);lupe.face(tk(t)?'talk':'worry',-.3,0);lupe.aR.rotation.x=2.1;lupe.aR.rotation.z=.35;on(ram,-1.6,0,-.6,.5,t);ram.face('worry',.8,0);hue.visible=true;hue.position.set(1.7,0,5);hue.rotation.y=.1;PT(p2,'#a8dcff',11,.5,6,4,14);C3([-.3,5.6,11.6-u*1],[0,3.7,-3],46)}],
[18.1,(t,u,d,g)=>{can(g,{h:1.1});fac.visible=true;fac.position.set(0,0,4);on(ram,-.75,2.6,2.2,0,t);ram.face('fear',.6,.1);ram.lL.visible=ram.lR.visible=false;mR.visible=true;const k=ss(0,.7,t);mR.position.set(1.3,4.75,4.4+k*.7);mR.rotation.set(0,.0,-P/2+.1);mR.scale.setScalar(.6);ram.aR.visible=false;tel.visible=true;tel.pinta({h:'3:33'});tel.position.set(1.3,5.75,4.55+k*.7);tel.rotation.set(0,P-.25,.05);tel.scale.setScalar(.72);PT(p2,'#bfe0ff',9,3,8,10,14);C3([1,6.1,13.2-u*1],[.2,5.9,3],42)}],
[19.84,(t,u,d,g)=>{can(g,{h:1.35});const vi=t<.95;grillo.visible=true;grillo.position.set(-7,.62,3);grillo.rotation.set(0,.5,0);grillo.scale.setScalar(.9);grillo.al.forEach((w,i)=>{w.rotation.y=(i?1:-1)*(vi?.25+Math.sin(t*70)*.2:.05)});PT(p2,'#d8ffb0',7,-5,3,6,9);C3([-5.9,1.9,7.1-u*.5],[-7,1.1,3],36)}],
[21.3,(t,u,d,g)=>{can(g,{q:21.3+t*.15,k:1,h:.85,n:1.4});C3([2,13-u*1,15-u*1],[0,0,-14],46)}],
[22.45,(t,u,d,g)=>{cua(g,{h:.8,s:.6,l:6});RC(t,2,'fear',t>.3?-.7:0,0,5.4-u*.5,30);PT(p2,'#a8dcff',8,-3,4.5,7,10)}],
// el llanto
[23.3,(t,u,d,g)=>{can(g,{h:.95});lo.pon(-1.5+u*1.2,.2,-26,2.6,g,{s:1.1});PT(p2,'#cfeeff',30,-1,9,-20,26);shake=.05;const z=ss(.3,1.5,t);C3([.3,4.8,14],[lerp(1,-1,z),5,-26],lerp(50,17,z),.03);hud.pon(g,31+Math.floor(t),t<.2?1:0)}],
[25.05,(t,u,d,g)=>{can(g,{h:.9});lo.pon(0,-20,0);loR.pon(0,-.1,-2.2,0,t);loR.scale.y=-.9;loR.position.y=-.3;canal.agua.material.opacity=.45;PT(p2,'#cfeeff',22,0,1.5,5,18);onda(g,0,2.2,.07,7,.5,5);ve[0].visible=false;C3([0,7.6-u*.8,10.5-u*1],[0,-2.2,-1.5],44,Math.sin(t*2)*.03)}],
[26.85,(t,u,d,g)=>{cua(g,{h:.85,s:.7,l:7});on(ram,-.95,0,1.4,.1,t);ram.face('shock',.3,-.3);on(lupe,1.35,-.9,1.2,-.1,t);lupe.lL.rotation.x=lupe.lR.rotation.x=1.2;lupe.face('closed');lupe.aL.rotation.x=lupe.aR.rotation.x=-.2;lupe.aL.rotation.z=-2.6;lupe.aR.rotation.z=2.6;lupe.b.rotation.z=Math.sin(t*26)*.012;PT(p2,'#a8dcff',10,0,7,6,13);C3([0,4.7,10.4-u*.8],[.1,3,1.3],42)}],
// la lista
[28.58,(t,u,d,g)=>{coc(g,{dia:1});cocina.mesa.pl.forEach(p=>p.visible=false);cocina.mesa.mol.position.x=2.6;on(ram,0,0,.2,0,t);ram.face('n',0,.7);ram.head.rotation.x=.12;tel.visible=true;tel.pinta({h:'8:05',pr:.1});tel.position.set(1.35,4.1,1.9);tel.rotation.set(.1,P-.5,0);tel.scale.setScalar(.62);ram.face('n',.7,.1);ram.aR.visible=false;mR.visible=true;mR.position.set(1.45,3.35,1.75);mR.scale.setScalar(.55);mR.rotation.set(0,0,-P/2-.2);C3([1-u*.8,6.1,11-u*.8],[0,3.6,.8],42)}],
[30.0,(t,u,d,g)=>{telef({h:'8:05',pr:.35,vel:ss(.15,.7,t),t},t,6.4-u*.5)}],
[31.3,(t,u,d,g)=>{coc(g,{dia:1,h:1.0});HL('#a8d0ff','#5a4a60',1.35);sun.intensity=.9;cocina.mesa.visible=false;RC(t,1,'fear',0,.5,6-u*.8,34);ram.b.rotation.z=Math.sin(t*34)*.01;tel.visible=true;tel.pinta({h:'8:05'});tel.position.set(.9,2.6,2.9);tel.rotation.set(.3,P-.4,0);tel.scale.setScalar(.5)}],
[32.92,(t,u,d,g)=>{telef({h:'8:05',pr:1,sinL:1,sp:ss(.75,1.25,t),t,todo:1,ru:1-u*.6},t,5.9-u*.6)}],
[35.55,(t,u,d,g)=>{can(g);fila(g,[ss(.1,.5,t),0,0,0]);PT(p2,'#ffb060',10*ss(.1,.5,t),-5,3,0,12);lo.pon(-3.6,.1,-27,0,g,{s:1});C3([-4.5,3.2,6-u*.6],[-5,1.9,-3],40)}],
[36.68,(t,u,d,g)=>{can(g);fila(g,[1,ss(.1,.5,t),0,0]);PT(p2,'#ffb060',10*ss(.1,.5,t),-1.7,3,1,12);lo.pon(-.7,.1,-20,0,g,{s:1});C3([-2.2,3.2,6.8-u*.6],[-1.7,2.1,-2.2],40)}],
[38.0,(t,u,d,g)=>{can(g);fila(g,[1,1,ss(.1,.5,t),0]);PT(p2,'#ffb060',10*ss(.1,.5,t),1.7,3,0,12);lo.pon(1.3,.1,-13.5,0,g,{s:1});C3([2.1,3.2,6-u*.6],[1.7,2.5,-3],42)}],
// la abuela
[39.52,(t,u,d,g)=>{coc(g,{dia:1});cocina.mesa.pl.forEach(p=>p.visible=false);cocina.mesa.mol.position.x=2.5;on(chela,1.5,0,-.35,0,t);chela.face('n',.2,.6);chela.aR.rotation.x=-1.1+Math.sin(t*9)*.18;chela.aL.rotation.x=-.9;cocina.mesa.mol.man.rotation.y=-t*6;on(ram,-1.5,0,-.2,.35,t);ram.face(tk(t)?'talk':'worry',.6,-.2);C3([-.2,7.2,13.8-u*1],[.05,3.9,0],44)}],
[41.56,(t,u,d,g)=>{coc(g,{dia:1});cocina.mesa.pl.forEach(p=>p.visible=false);cocina.mesa.mol.position.x=0;const a=-6*Math.min(t,.75)+1;cocina.mesa.mol.man.rotation.y=a;mC.visible=true;mC.position.set(Math.cos(a)*1.1+.1,5.35,2.5-Math.sin(a)*1.1);mC.rotation.set(0,.2,-.25);mC.scale.setScalar(.62);for(let i=0;i<10;i++){const q=gotas[i]}C3([.4,6.3,7.8-u*.6],[.15,4.7,2.5],38)}],
[43.18,(t,u,d,g)=>{coc(g,{dia:1,h:1.15});cocina.mesa.visible=false;AC(t,1,tk(t)&&t<1.5?'talk':'shock',0,0,6.6-u*.8)}],
[45.0,(t,u,d,g)=>{can(g,{f:'#b08a58',a:20,b:90,h:1.3,n:.6});HL('#ffdca0','#6a4a2a',1.5);SU('#ffd08a',1.5,[-10,20,16],[0,2,0],20);canal.agua.material.color.set('#8a7a58');canal.agua.material.emissive.set('#4a3a20');canal.stm.opacity=0;canal.lm.color.set('#ffe6b0');canal.muelle.visible=true;sil.visible=true;sil.position.set(0,.8,4.4);sil.scale.setScalar(.82);C3([0,4.8,17-u*1.4],[0,3.1,2],42)}],
[47.45,(t,u,d,g)=>{coc(g,{dia:1,h:1.05});cocina.mesa.visible=false;on(chela,.4,0,-2.6,-.25,t);chela.face(tk(t)&&t<1.4?'talk':'sad',.6,.2);chela.head.rotation.y=.25;C3([-.9,5.1,5-u*.7],[.75,4.35,-3],40)}],
// pasa lista
[49.42,(t,u,d,g)=>{can(g);lo.pon(0,.2,lerp(1,-4,u),P,g,{ab:.15});PT(p2,'#cfeeff',16,0,8,6,18);onda(g,0,lerp(1,-4,u),.07,4,.5);C3([.6,5.6,14-u*1],[0,4.5,-3],44)}],
[51.4,(t,u,d,g)=>{can(g);fila(g,[1,1,1,0],-1,[-4.4,-1.5,1.5,4.4]);lo.pon(0,.3,-5.5,0,g,{hx:.35,br:.7,ab:.35,s:1.05});PT(p2,'#cfeeff',14,0,8,-1,16);PT(p1,'#ffb060',9,0,3,1.5,12);C3([0,5.4,12.6-u*1.2],[0,3.9,-3],44)}],
[52.85,(t,u,d,g)=>{can(g);lo.pon(0,-.2,-4,0,g,{incl:.32,hx:.45,br:1.0,ab:.12});PT(p2,'#cfeeff',14,-2,7,3,15);onda(g,0,.6,.07,4,.6);C3([-3+u*2,3.2,10.5-u],[0,4.0,-2.5],44)}],
[54.5,(t,u,d,g)=>{can(g);const k=u;lo.pon(lerp(-3,3.4,k),.2,-9,1.35,g,{s:1,hx:.3,br:.5});PT(p2,'#cfeeff',18,lerp(-3,3.4,k),7,-4,16);C3([0,2.2,9],[lerp(-1,1.4,k),4.2,-9],48)}],
[55.92,(t,u,d,g)=>{cua(g,{h:1,s:.8});RC(t,2,'sad',.3,.2,6.2-u*.6,35);PT(p2,'#a8ccff',8,-3,5,6,12)}],
[57.4,(t,u,d,g)=>{telef({h:'8:20',pr:lerp(.5,1,ss(0,1.1,t)),sp:1,rojo:t>1.1,nom:['Tomás','Inés','Jacinto',t>1.1?'¿?':''],ru:.4,t,todo:1},t,6.2-u*1);if(t>1.1&&t<1.3)shake=.05}],
[59.5,(t,u,d,g)=>{can(g,{h:.9});ve[3].pinta('Lupe',26+Math.sin(t*9)*4);fila(g,[1,1,1,0]);PT(p2,'#ff8a70',6,5,3,1,9);PT(p1,'#ffb060',7,-2,3,0,12);C3([lerp(2.4,4.8,ss(0,1,t)),3.2,lerp(8,4.4,ss(0,1,t))],[lerp(3,5,ss(0,1,t)),1.2,-2.4],40)}],
// Lupe no quiere
[61.98,(t,u,d,g)=>{cua(g,{h:.75,s:.5,l:7});on(ram,-.9,0,3.4,.1,t);ram.face('worry',0,.7);tel.visible=true;tel.pinta({h:'9:10',sp:1,rojo:1});tel.position.set(-.7,2.75,5.4);tel.rotation.set(.4,P,0);tel.scale.setScalar(.55);on(lupe,1.35,0,.9,-.25,t);lupe.face(tk(t)?'talk':'worry',-.5,0);PT(p2,'#a8dcff',9,3,6,5,12);C3([.2,4.7,13.4-u*1],[.1,3.3,2],40)}],
[63.4,(t,u,d,g)=>{telef({h:'9:10',sp:1,rojo:1,nom:['Tomás','Inés','Jacinto','¿?'],ru:.3,t,todo:1},t,6);const k=ss(.05,.5,t);mL.visible=true;mL.position.set(lerp(3,.9,k),.55,1.0);mL.rotation.set(0,.1,.12);mL.scale.setScalar(1.25);gotea(t,.3,.1,1.5,1.4,8,2);}],
[64.5,(t,u,d,g)=>{cua(g,{h:1,s:.8});RC(t,2,t<1.7&&tk(t)?'talk':'worry',.5,-.1,6.4-u*.5,36);PT(p2,'#ffcf9a',7,-3,5,6,12)}],
[66.62,(t,u,d,g)=>{cua(g,{h:.85,s:.6});LC(t,2,tk(t)&&t<1.7?'talk':'fear',t>1?.6:0,0,6-u*.8,33);lupe.b.rotation.z=Math.sin(t*30)*.008;PT(p2,'#a8dcff',9,3,5,6,12)}],
[68.6,(t,u,d,g)=>{cua(g,{h:.7,s:.5,l:6});on(lupe,-.9,0,1.6,P-.3,t);on(ram,1.3,0,2.2,P+.2,t);const k=ss(.1,1.7,t);lo.pon(lerp(-3.4,2.6,k),1.8,-7.2,0,g,{s:.55});lo.visible=t>.1;lo.position.z=-7.45;lo.scale.z=.12;PT(p2,'#cfeeff',12,lerp(-3,2.6,k),6,-5,10);C3([.3,5.2,10.5-u*1.4],[.1,4.8,-6],42)}],
// la noche
[70.45,(t,u,d,g)=>{cua(g,{h:.6,s:.45,l:4});cobija.visible=true;cobija.position.set(0,.2,3);on(ram,0,-.6,2.3,0,t);ram.face('worry',0,.7);ram.head.rotation.x=.12;tel.visible=true;tel.pinta({h:'3:33',sp:1,rojo:1});tel.position.set(0,2.95,4.7);tel.rotation.set(.3,P,0);tel.scale.setScalar(.5);PT(p2,'#a8dcff',9,0,3.2,5.4,9);C3([.4,4.6,11.4-u*.9],[0,2.95,3],40)}],
[71.85,(t,u,d,g)=>{cua(g,{h:.75,s:.55,l:5});RC(t,2,'firm',0,.4,6.6-u*.5,36);aud.visible=true;aud.position.y=lerp(1.6,0,ss(0,.45,t));PT(p2,'#a8dcff',9,0,3,6,10)}],
[73.3,(t,u,d,g)=>{telef({h:'3:34',sp:1,rojo:1,nom:['Tomás','Inés','Jacinto','¿?'],ru:lerp(1.6,0,ss(.2,.9,t)),t,todo:1,sl:'Ruido',slv:lerp(1,.04,ss(.2,.9,t))},t,6.2)}],
[74.42,(t,u,d,g)=>{telef({h:'3:34',sp:1,rojo:1,nom:['Tomás','Inés','Jacinto','¿?'],ru:0,t,todo:1,sl:'Volumen',slc:'#ffd93d',slv:lerp(.3,.98,ss(.2,.9,t))},t,6-u*.5)}],
[75.6,(t,u,d,g)=>{cua(g,{h:.6,s:.45,l:3});RC(t,2,'fear',0,0,4.4-u*.8,28);aud.visible=true;PT(p2,'#a8dcff',8,0,3.2,6,10)}],
[77.38,(t,u,d,g)=>{can(g,{h:.85});ve[3].pinta('Lupe',0);fila(g,[1,1,1,1]);ve[3].luz(ss(.05,.25,t)*1.3,g,'#ff4a34');PT(p2,'#ff5a40',16*ss(.05,.25,t),5,3,0,12);if(t<.3)shake=.05;C3([4.6,3.0,4.0-u*.9],[5,1.15,-2.2],36)}],
[78.72,(t,u,d,g)=>{can(g,{h:.75});lo.pon(0,.2,.5,0,g,{hx:-.06,ojos:1,br:1.3,ab:-.15});PT(p2,'#cfeeff',13,-2,6,5,13);shake=.04;C3([0,6.0,6.0-u*1.6],[0,6.05,.5],38,.05)}],
// corre con la abuela
[80.1,(t,u,d,g)=>{pasi(g,{h:1.15});retr.visible=true;retr.scale.setScalar(.62);retr.position.set(-4.12,5.6,-7);retr.rotation.y=P/2;const z=-8+t*7;coro(on(ram,.5,0,z,0,t),t);ram.face('scream',0,0);C3([1.2,4.5,z+8.6],[-.2,3.6,z],46);shake=.03}],
[81.36,(t,u,d,g)=>{coc(g,{h:1.05});RC(t,3.6,tk(t)?'scream':'shock',0,-.2,6.6-u*.7,37);cocina.mesa.visible=false;ram.aL.rotation.x=ram.aR.rotation.x=-.9;shake=.025;PT(p2,'#ffc890',8,3,5,8,12)}],
[83.45,(t,u,d,g)=>{coc(g,{h:1});cocina.mesa.visible=false;on(ram,-.95,0,4,.12,t);ram.face(tk(t)?'scream':'shock',.2,-.2);ram.aR.rotation.x=-1.2;on(lupe,1.3,0,1.8,-.2,t);lupe.face('shock',-.5,0);lupe.head.rotation.y=Math.sin(t*9)*.28;PT(p2,'#ffc890',9,3,5,8,13);C3([.2,4.6,13.6-u*1],[.1,3.5,3],40)}],
[85.1,(t,u,d,g)=>{coc(g,{h:1});cocina.mesa.visible=false;on(chela,.9,0,1,-.25,t);chela.face('worry',-.5,.2);on(ram,-1.7,0,3.2,P-.55,t);PT(p2,'#ffc890',8,-3,6,6,13);C3([.2,5.2,11-u*.6],[.1,4,1.6],40)}],
[86.35,(t,u,d,g)=>{coc(g,{h:.95});cocina.mesa.visible=false;AC(t,1,'sad',t>.6?-.35:0,.1,6.2-u*.9,33);PT(p2,'#ffc890',7,-3,6,6,12)}],
[87.5,(t,u,d,g)=>{coc(g,{h:.95});cocina.mesa.visible=false;on(chela,1.3,0,1.2,-.45,t);chela.face('worry',-.6,.4);chela.b.rotation.x=.1;on(ram,-1.25,0,2.4,.5,t);ram.face('worry',.6,-.3);mC.visible=true;mC.position.set(-.35,3.1,3.1);mC.rotation.set(0,.25,-.12);mC.scale.setScalar(.58);chela.aR.visible=true;chela.aL.visible=false;PT(p2,'#ffc890',9,0,6,7,13);C3([0,4.9,11.2-u*.7],[0,3.75,2],38)}],
[89.55,(t,u,d,g)=>{coc(g,{h:.85,l:11});cocina.mesa.visible=false;AC(t,1,(t<.9||t>1.35)&&tk(t*.8)&&t<2.9?'talk':'sad',0,.1,6.6-u*2.3,33);PT(p2,'#ffb878',7,-3,5,6,12)}],
[92.75,(t,u,d,g)=>{coc(g,{h:.7,s:.4});cocina.mesa.visible=false;RC(t,3.6,'shock',0,0,5.6-u*.4,lerp(38,28,ss(0,.25,t)));PT(p2,'#a8c8ff',9,-3,5,8,12);if(t<.2)shake=.08}],
[93.45,(t,u,d,g)=>{coc(g,{h:1.05,l:16});cocina.mesa.mol.visible=false;PT(p2,'#ffb878',11,0,6,4.5,12);C3([.4,10.5-u*.8,16.5-u*2],[0,3,2.6],44)}],
[95.58,(t,u,d,g)=>{coc(g,{h:1.0,l:14});cocina.mesa.mol.visible=false;PT(p2,'#ffb878',10,0,6,4.5,12);const k=ss(.75,1.15,t),x=lerp(-2,2,k);C3([x,6.6,7.4-u*.3],[x,3.2,3.6],40)}],
[97.62,(t,u,d,g)=>{pasi(g,{h:1.0});retr.visible=true;retr.scale.setScalar(.62);retr.position.set(-4.12,5.6,.4);retr.rotation.y=P/2;PT(p2,'#ffc890',9,-1,7,2,10);const k=ss(0,1.9,t);C3([lerp(2.4,1.9,k),lerp(4.6,5.4,k),lerp(10,1.2,k)],[lerp(-2.5,-4.1,k),5.5,lerp(-2,.4,k)],lerp(50,46,k))}],
[99.66,(t,u,d,g)=>{vacio('#2a1018','#ffe0b8','#6a4a3a',1.7);PT(p1,'#ffc078',7,-3,3,5);retr.visible=true;C3([lerp(-.6,.4,u),.3,14.6-u*1.4],[0,-.25,0],40)}],
...[101.7,102.32,103.08].map((s,i)=>[s,(t,u)=>{vacio('#2a1018','#ffe0b8','#6a4a3a',1.7);PT(p1,'#ffc078',5,KID[i][0],2,4);retr.visible=true;const y=KID[i][1]-(i>1?.13:0);C3([KID[i][0],y-.1,4.0-u*.25],[KID[i][0],y-.3,0],36)}]),
[103.9,(t,u)=>{vacio('#2a1018','#ffe0b8','#6a4a3a',1.55);PT(p1,'#ffc078',5,KID[3][0],2,4);retr.visible=true;const k=ss(0,.5,t);shake=t<.3?.04:0;C3([KID[3][0],lerp(-.1,-.12,k),lerp(4.6,2.9,k)],[KID[3][0],lerp(-.3,-.28,k),0],36)}],
[104.66,(t,u,d,g)=>{pasi(g,{h:.8,l:7,l2:6});on(lupe,0,0,-7,0,t);lupe.idle(0,0);lupe.head.rotation.y=0;lupe.face('sad',0,0);gotea(g,0,2.2,-6.4,2,16,2.2);moja(0,-6.6,1.6,1.1);PT(p2,'#a8dcff',11,0,6,-3,11);C3([.2,4.3,3.6-u*1.8],[0,2.9,-7],42)}],
[106.5,(t,u,d,g)=>{vacio('#35121f','#c8b8e0','#4a2a38',1.35);PT(p1,'#ffb060',5,-4,3,4);PT(p2,'#a8dcff',8,3,3,4);const k=ss(.5,1.1,t);mR.visible=true;mR.position.set(-.5,.9,0);mR.rotation.set(0,0,P/2+.15);mR.rotation.z=-P/2-.1;mR.rotation.y=P;mR.scale.setScalar(1.1);mR.position.set(-.2,.5,0);mR.rotation.set(0,0,P/2);mL.visible=true;mL.position.set(lerp(4,.55,k),-.35,.5);mL.rotation.set(0,.05,.1);mL.scale.setScalar(.82);gotea(t,lerp(4,.4,k),-.6,.8,1.6,18,2.8);C3([.2,.9,8.6-u*.7],[.1,.45,0],42)}],
[109.0,(t,u,d,g)=>{pasi(g,{h:.85});on(ram,-.5,0,2,.1,t);ram.face('fear',lerp(0,.6,ss(.3,.8,t)),lerp(0,.8,ss(.3,.8,t)));ram.b.rotation.z=Math.sin(t*36)*.01;on(lupe,1.35,0,2.3,-.15,0);lupe.face('sad',-.3,-.4);PT(p2,'#a8dcff',9,3,5,7,12);C3([.2,4.6,10.6-u*.6],[.3,3.3,2],38)}],
[110.48,(t,u,d,g)=>{pasi(g,{h:.8});LC(t,2,tk(t)&&t<1.9?'talk':'sad',0,-.15,6-u*1.1,34);gotea(g,0,2.9,2.7,1.9,14,2);PT(p2,'#a8dcff',10,-3,5,6,12)}],
[113.05,(t,u,d,g)=>{pasi(g,{h:.8});RC(t,2,tk(t*.7)&&t<.9?'talk':'shock',0,0,6-u*.6,34);PT(p2,'#ffc890',8,3,5,7,12)}],
[114.2,(t,u,d,g)=>{can(g,{h:.85});const k=ss(.35,1.3,t);lo.pon(0,.2,-4,lerp(P,0,k),g,{ojos:k>.9,hx:.1,br:.3+k*.5});PT(p2,'#cfeeff',17,1,8,2,17);onda(g,0,-4,.07,9,.7,5);if(t>.9)shake=.03;C3([.2,5.2,9-u*1.6],[0,5,-4],42)}],
// la puerta
[115.95,(t,u,d,g)=>{pasi(g,{h:.85,lz:.9});const k=[.5,.8,1.1].reduce((a,b)=>a+(t>b&&t<b+.14?1:0),0);pas.pu.position.z=-16+k*.14;shake=k*.1;PT(p2,'#9fdcff',9,0,4,-12,12);C3([.2,5,-4.6-u*1.4],[0,4.5,-16],46)}],
[117.42,(t,u,d,g)=>{pasi(g,{h:.8,lz:1});const k=ss(.5,2,t);moja(0,-15.6,.6+k*2.6,.3+k*2.8);PT(p2,'#9fdcff',9,0,1.6,-13,10);C3([1.1-u*.5,2.4,-9.4+u*.3],[0,.6,-15.4],40)}],
[119.05,(t,u,d,g)=>{pasi(g,{h:.9,lz:.8});on(ram,-.85,0,-6,P,t);on(lupe,.95,0,-6,P,t);ram.aR.rotation.z=.25;lupe.aL.rotation.z=-.2;const k=ss(0,1.1,t);moja(0,lerp(-14,-9.4,k),3.6,lerp(3,6,k));PT(p2,'#9fdcff',12,0,3.5,-11,14);C3([.3,3.4+u*.4,4.4-u*.7],[0,3.1,-10],44)}],
[120.14,(t,u,d,g)=>{pasi(g,{h:.55,s:.3,l:4,l2:3,lz:1.3+Math.sin(t*9)*.2});moja(0,-12.5,3.8,5);PT(p2,'#9fdcff',12,0,5,-13.5,12);shake=.015;C3([0,4.9,-7.6-u*2.4],[0,4.6,-16],42)}],
[121.55,(t,u,d,g)=>{pasi(g,{h:.7,l:5,l2:5});on(ram,-.75,0,-4,.1,t);ram.face('fear',0,0);on(lupe,1.15,0,-4.4,-.15,t);lupe.face('fear',0,0);[ram,lupe].forEach((p,i)=>p.b.rotation.z=Math.sin(t*36+i)*.01);moja(0,-3,4,3.5);PT(p2,'#9fdcff',12,0,4,0,12);C3([0,4.4,5.4-u*1],[.15,3.1,-4],40)}],
[122.95,'final'],[125.4,'mini']];
const fin=(t,g,mini)=>{
 if(mini){can(7,{h:1.15});lo.pon(1.5,.5,-1.2,-.12,7,{hx:.12,br:.9,ab:.1,s:1.1,ojos:1});on(ram,-1.2,2.1,5.2,.15,0);ram.face('shock',.55,-.15);canal.muelle.visible=true;tel.visible=true;tel.pinta({h:'3:33',sp:1,rojo:1,todo:1});tel.position.set(-.15,3.5,6.2);tel.rotation.set(.1,P-.5,.1);tel.scale.setScalar(.01);PT(p2,'#cfeeff',18,3,9,4,17);PT(p1,'#ffcf9a',11,-4,5,9,14);C3([0,6.6,15],[.05,4.6,1],44);return}
 pasi(g,{h:.55,s:.3,l:5,l2:4,lz:1.4+Math.sin(g*7)*.25});on(ram,-.85,0,-8,P,t);on(lupe,.95,0,-8,P,t);moja(0,-10.5,4,7);pas.rj.scale.x=1+ss(.2,2,t)*3;PT(p2,'#9fdcff',16,0,5,-13,16);C3([0,5.6,1.2-t*.45],[0,4.5,-13],46)};
window.KEYS=SHOTS.map(s=>s[0]);
const nit=canal.lm.color.clone();
const reset=()=>{shake=0;all.forEach(p=>{p.reset();p.g.visible=false;p.aL.visible=p.aR.visible=p.lL.visible=p.lR.visible=true;p.b.scale.set(1,1,1);p.b.position.set(0,0,0);p.head.rotation.set(0,0,0)});lo.visible=loR.visible=false;lo.scale.setScalar(.9);ut.forEach(o=>o.visible=false);hud.visible=aud.visible=false;aud.position.y=0;
 canal.agua.material.color.set('#1d4a63');canal.agua.material.emissive.set('#0a2233');canal.agua.material.opacity=.8;canal.lm.color.copy(nit);canal.stm.opacity=1;canal.li.forEach(l=>l.visible=true);canal.re.material.opacity=.5;canal.muelle.visible=canal.muelleR.visible=false;cocina.mesa.visible=true;cocina.mesa.pl.forEach(p=>p.visible=true);cocina.mesa.mol.visible=true;cocina.mesa.mol.position.x=0;cocina.mesa.mol.man.rotation.y=0;pas.pu.position.z=-16;pas.rj.scale.x=1;ve[3].pinta('Lupe',0);retr.scale.setScalar(1);retr.position.set(0,0,0);retr.rotation.set(0,0,0);ram.g.scale.setScalar(.82);sun.intensity=0;p1.intensity=p2.intensity=p3.intensity=0;p1.distance=p2.distance=0;spot.intensity=0;spot.visible=false;[mR,mL,mC,mR2].forEach(m=>m.scale.setScalar(1))};
window.draw=(i,t,d,g)=>{reset();const f=SHOTS[i][1],u=cl(t/d);if(f=='final')fin(t,g);else if(f=='mini')fin(1,g,1);else f(t,u,d,g);
 if(shake){cam.position.x+=Math.sin(g*61)*shake;cam.position.y+=Math.sin(g*73+1)*shake;cam.rotateZ(Math.sin(g*47)*shake*.12)}R.render(sc,cam)};
window.frame=(i,t,d,g,q=.92)=>{draw(i,t,d,g);return R.domElement.toDataURL('image/jpeg',q)};
window.mini=()=>{reset();fin(1,1,1);R.render(sc,cam);return R.domElement.toDataURL('image/png')};
Promise.all([document.fonts.load('bold 40px "Comic Relief"'),document.fonts.load('bold 40px Poppins')]).finally(()=>{window.READY=1});
