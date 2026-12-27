// Carretera de noche, tráiler (por fuera y cabina), puente caído, tío Chuy y el señor del chaleco
import {T,mat,box,rbox,cyl,sph,tex,group,person,rnd} from './libh.js';
import {face} from './ram.js';
import {nube} from './casa.js';
const bas=(o)=>new T.MeshBasicMaterial(o),lam=(o)=>new T.MeshLambertMaterial(o);const P=Math.PI;
const nos=(m)=>{m.castShadow=false;m.receiveShadow=false;return m};
// ---- personajes ----
export const cara=(p,s=1.24)=>{p.f.visible=false;const f=p.f=new T.Mesh(new T.PlaneGeometry(s,s),face('n'));f.position.set(0,.6,.665);p.head.add(f);p.face=(k,x=0,y=0)=>{p.f.material=face(k,0,x,y)};return p};
export function mkTio(){const p=cara(person({s:1,skin:'#a96d43',shirt:'#8c2f2f',pants:'#2b3550',shoes:'#3a2a1c',style:'none',hair:'#1a100d'}));const h=p.head;
 rbox(1.5,.8,.4,'#1a100d',0,.75,-.56,h);[-1,1].forEach(d=>box(.1,.42,.5,'#1a100d',d*.69,.72,.2,h));
 rbox(1.52,.5,1.46,'#1f4f7a',0,1.34,-.02,h,.16);rbox(1.4,.12,.8,'#173b5c',0,1.17,.98,h,.05);rbox(.7,.32,.08,'#e9e2d0',0,1.36,.72,h,.03);
 p.big=rbox(.74,.15,.12,'#1a100d',0,.42,.7,h,.05);
 // camisa a cuadros
 const m=lam({map:tex(256,256,(c)=>{c.fillStyle='#a33a34';c.fillRect(0,0,256,256);c.fillStyle='#0006';for(let i=0;i<4;i++){c.fillRect(i*64,0,26,256);c.fillRect(0,i*64,256,26)}c.fillStyle='#f3d9a055';for(let i=0;i<4;i++){c.fillRect(i*64+42,0,5,256);c.fillRect(0,i*64+42,256,5)}})});p.torso.material=m;[p.aL,p.aR].forEach(a=>a.children[0].material=m);box(.5,.3,.1,'#e9e2d0',0,3.92,.5,p.b);return p}
const VY='#ffd21a',VS=bas({color:'#dfeaf2'});
export function mkSenor(){const p=cara(person({s:1.06,skin:'#a79a8c',shirt:'#3b4048',pants:'#33302e',shoes:'#2a211b',style:'none',hair:'#8e8a84'}));const h=p.head;
 rbox(1.48,.8,.4,'#8e8a84',0,.7,-.55,h);[-1,1].forEach(d=>box(.12,.55,.6,'#8e8a84',d*.69,.62,.1,h));
 cyl(1.35,1.45,.12,'#b59a63',0,1.2,0,h,28);cyl(.62,.76,.62,'#c4a86e',0,1.52,0,h,24);cyl(.77,.78,.14,'#4a3222',0,1.3,0,h,24);
 rbox(.86,.17,.14,'#c9c5bd',0,.42,.7,h,.05);
 rbox(2.14,2.02,1.16,VY,0,2.98,0,p.b,.12);box(.12,1.96,.05,'#2a2a2a',0,2.98,.58,p.b);
 [2.45,3.0].forEach(y=>nos(box(2.17,.2,1.2,VS,0,y,0,p.b)));[-1,1].forEach(d=>nos(box(.2,1.1,1.19,VS,d*.66,3.52,0,p.b)));
 return p}
export function mkChaleco(){const g=group();rbox(2.5,.34,1.9,VY,0,.17,0,g,.12);rbox(2.4,.3,1.8,'#f0c312',0,.46,0,g,.12);nos(box(2.44,.02,.24,VS,0,.62,.35,g));nos(box(2.44,.02,.24,VS,0,.62,-.35,g));[-.5,.5].forEach(x=>nos(box(.22,.02,1.7,VS,x,.625,0,g)));nos(box(2.45,.12,.05,VS,0,.45,.9,g));
 for(let i=0;i<90;i++){const m=nos(sph(.015+rnd(i)*.035,i%2?'#8a7a62':'#a5967c',(rnd(i+3)-.5)*2.2,.62,(rnd(i+8)-.5)*1.6,g));m.scale.y=.3}return g}
// ---- letrero ----
export const letrero=()=>{const g=group();cyl(.14,.14,7,'#8d949c',0,3.5,0,g,10);const m=nos(new T.Mesh(new T.PlaneGeometry(3.6,4.4),lam({emissive:'#fff',emissiveIntensity:.42,map:tex(720,880,(c,w,h)=>{c.fillStyle='#0d6b3d';c.fillRect(0,0,w,h);c.strokeStyle='#fff';c.lineWidth=22;c.beginPath();c.roundRect(26,26,w-52,h-52,46);c.stroke();c.fillStyle='#fff';c.textAlign='center';c.font='bold 210px Poppins';c.fillText('KM',w/2,300);c.font='bold 430px Poppins';c.fillText('88',w/2,715);c.fillStyle='#3a240f55';for(let i=0;i<24;i++){c.beginPath();c.arc(rnd(i)*w,rnd(i+4)*h,rnd(i+7)*26,0,7);c.fill()}})})));m.material.emissiveMap=m.material.map;m.position.set(0,6.6,.2);g.add(m);box(3.6,4.4,.12,'#59626b',0,6.6,.1,g);return g};
// ---- carretera (se avanza hacia +z) ----
export const road=group();{const tx=tex(768,1024,(c,w,h)=>{c.fillStyle='#34363d';c.fillRect(0,0,w,h);for(let i=0;i<2600;i++){c.fillStyle=i%2?'#3e4149':'#2a2c33';c.fillRect(rnd(i)*w,rnd(i+.5)*h,3,3)}c.fillStyle='#e9e9e2';c.fillRect(34,0,14,h);c.fillRect(w-48,0,14,h);c.fillStyle='#e8b521';c.fillRect(w/2-9,0,18,h*.55)},[1,18]);
 const p=new T.Mesh(new T.PlaneGeometry(24,432),lam({map:tx}));p.rotation.x=-P/2;p.receiveShadow=true;road.add(p);road.asf=p;
 const gt=tex(256,256,(c)=>{c.fillStyle='#26352c';c.fillRect(0,0,256,256);for(let i=0;i<900;i++){c.fillStyle=['#1d2a23','#31443a','#3a4a3a'][i%3];c.fillRect(rnd(i)*256,rnd(i+.3)*256,4,7)}},[14,30]);const q=new T.Mesh(new T.PlaneGeometry(220,432),lam({map:gt}));q.rotation.x=-P/2;q.position.y=-.06;q.receiveShadow=true;road.add(q);
 road.pl=[];for(let i=0;i<54;i++){const g=group(road);const s=1+rnd(i)*.9;cyl(.35,.45,3,'#3a2a20',0,1.5,0,g,7);[[3,5,4],[2.4,4.4,6.8],[1.6,3.6,9.4]].forEach(([r,h,y])=>nos(M(r,h,y,g)));g.scale.setScalar(s);const d=i%2?1:-1;g.position.set(d*(19+rnd(i+2)*26),0,0);g.userData.z=i*8;road.pl.push(g)}
 function M(r,h,y,g){const m=new T.Mesh(new T.ConeGeometry(r,h,9),mat(['#1c3a30','#20433a','#18332b'][Math.round(r)%3]));m.position.y=y;g.add(m);return m}
 for(let i=0;i<30;i++){const g=group(road);box(.3,1.8,.3,'#7d858d',0,.9,0,g);box(.16,.75,8.1,'#a9b2ba',-.15,1.6,0,g);nos(box(.1,.3,.3,bas({color:'#ff9a2a'}),-.28,1.65,0,g));g.position.x=14.2;g.userData.z=i*8;g.userData.r=1;road.pl.push(g)}
 [-150,-80,-10,70,140].forEach((x,i)=>{const m=nos(new T.Mesh(new T.ConeGeometry(60+rnd(i)*30,60+rnd(i+1)*40,5),bas({color:'#0f1826',fog:false})));m.position.set(x,20,230);m.rotation.y=i;road.add(m)});
 road.scroll=(d)=>{tx.offset.y=-d/24;gt.offset.y=-d/14.4;road.pl.forEach(o=>{const L=o.userData.r?240:432;o.position.z=((o.userData.z-d)%L+L)%L-(o.userData.r?80:150)})}}
// ---- tráiler por fuera: frente en z=0, hacia +z ----
export function mkTruck(C='#b3262e',D='#d7dbe0',luz='#fff3cf'){const g=group();const cr='#c3cad2';
 rbox(4.9,3.5,6,C,0,4.7,-3.1,g,.4);[-1,1].forEach(s=>{rbox(1.7,1.7,4.6,C,s*3,3.5,-2.9,g,.4)});
 rbox(3.7,3.5,.3,cr,0,4.6,-.02,g,.12);for(let i=0;i<7;i++)box(3.2,.16,.12,'#2a2d33',0,3.3+i*.42,.16,g);rbox(7.8,1.1,.9,cr,0,1.7,.1,g,.2);
 g.faros=[-1,1].map(s=>{rbox(1.4,1.3,.3,cr,s*3,3.7,-.55,g,.15);const f=nos(sph(.52,bas({color:luz,fog:false}),s*3,3.7,-.4,g));f.scale.z=.5;return f});
 rbox(7.3,6.6,4.8,C,0,7.0,-8.2,g,.35);rbox(7.3,8,4.4,C,0,7.7,-12.2,g,.35);box(7.36,.5,9.2,D,0,5.6,-10.1,g);
 g.vid=nos(box(6.3,2.5,.12,lam({color:'#1b3a38',emissive:'#1c4a3c',emissiveIntensity:.5}),0,8.6,-5.78,g));box(.16,2.5,.2,C,0,8.6,-5.74,g);[-1,1].forEach(s=>nos(box(.1,2.3,2.8,'#1b2c33',s*3.66,8.6,-8,g)));
 for(let i=-2;i<3;i++)nos(sph(.17,bas({color:'#ffab3a'}),i*1.2,10.45,-6,g));
 [-1,1].forEach(s=>{cyl(.3,.3,10,cr,s*4,8.4,-13.6,g,14);rbox(.9,1.9,.35,'#2a2d33',s*4.8,8.4,-6.1,g,.1);box(1.3,.12,.12,'#2a2d33',s*4.2,9.1,-6.2,g)});
 box(7.8,10.4,38,D,0,8.1,-34.5,g);box(7.9,.4,38.1,'#8b2430',0,3.1,-34.5,g);for(let i=0;i<14;i++)[-1,1].forEach(s=>{box(.06,9.8,.12,'#b5bbc2',s*3.92,8.2,-17.5-i*2.7,g);if(i%3==0)nos(box(.1,.24,.5,bas({color:'#ff8a2a'}),s*3.98,3.15,-17-i*2.7,g))});
 g.ru=[];const R=(x,z)=>{const w=group(g);w.position.set(x,1.65,z);const c=cyl(1.65,1.65,1.1,'#18181c',0,0,0,w,26);c.rotation.z=P/2;const q=cyl(.85,.85,1.16,cr,0,0,0,w,10);q.rotation.z=P/2;for(let i=0;i<5;i++)box(1.22,.24,.24,'#4a4f57',0,Math.cos(i*1.257)*.5,Math.sin(i*1.257)*.5,w);g.ru.push(w)};
 [-1,1].forEach(s=>[-3,-14.5,-18.2,-45,-48.8].forEach(z=>R(s*3.4,z)));
 g.haz=[-1,1].map(s=>{const m=nos(new T.Mesh(new T.ConeGeometry(7,34,24,1,true),bas({color:luz,transparent:true,opacity:.07,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,fog:false})));m.rotation.x=-P/2+.06;m.position.set(s*3,2.9,16.8);g.add(m);return m});return g}
// ---- cabina por dentro: ellos miran hacia +z ----
export const cab=group();{const W='#54464e',O='#2a2a33';[-1,1].forEach(s=>{box(2.5,9.6,.3,W,s*2.95,3.9,-2.5,cab);for(let i=0;i<4;i++)box(2.4,.05,.34,'#3a2f37',s*2.95,1.4+i*1.9,-2.48,cab)});box(3.6,1.1,.3,W,0,8,-2.5,cab);
 cab.cor=[-1,1].map(s=>{const g=group(cab);g.position.set(s*1.75,0,-2.35);for(let i=0;i<6;i++){const f=cyl(.2,.23,7.6,i%2?'#8a3030':'#6d2226',-s*(.16+i*.3),3.7,(i%2)*.14,g,10)}return g});const r=cyl(.07,.07,3.6,'#c3cad2',0,7.5,-2.3,cab);r.rotation.z=P/2;
 box(8,10,.3,'#2f2a3a',0,4,-7.4,cab);[-1,1].forEach(s=>box(.3,10,5,'#2f2a3a',s*3.9,4,-5,cab));rbox(7.4,.9,3.4,'#3d5f8f',0,2.1,-5.6,cab,.3);rbox(2,.6,2,'#e9e2d0',-2.6,2.8,-5.6,cab,.25);box(8,.3,5,'#2f2a3a',0,8.6,-5,cab);
 [-1,1].forEach(s=>{rbox(2.7,5,.9,O,s*1.95,2.5,-1.55,cab,.3);rbox(1.5,1.1,.7,O,s*1.95,5.5,-1.6,cab,.25);box(.3,4.8,7.6,W,s*4.1,1.1,.4,cab);box(.3,5,.5,W,s*4.1,6,-2.1,cab);const p=box(.32,5.4,.4,W,s*4.05,5.8,3.7,cab);p.rotation.x=-.12});
 box(8.6,.3,7,W,0,8.5,.8,cab);box(8.4,.8,.4,W,0,8.1,3.6,cab);
 rbox(8.2,2.2,2,'#23232b',0,1.55,3.5,cab,.3);rbox(3.3,1,1.4,'#1c1c23',1.9,2.75,3.4,cab,.25);
 // tablero (se ve desde atrás)
 const cv=document.createElement('canvas');cv.width=1000;cv.height=300;const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;const c=cv.getContext('2d');
 cab.tab=(v=.4,hora='2:00',st=1)=>{c.fillStyle='#0a1210';c.fillRect(0,0,1000,300);const G=(x,r,k,l)=>{c.strokeStyle='#3dff9a';c.lineWidth=7;c.beginPath();c.arc(x,155,r,2.4,7.02);c.stroke();for(let i=0;i<=8;i++){const a=2.4+i*.5775;c.lineWidth=5;c.beginPath();c.moveTo(x+Math.cos(a)*r*.82,155+Math.sin(a)*r*.82);c.lineTo(x+Math.cos(a)*r*.96,155+Math.sin(a)*r*.96);c.stroke()}const a=2.4+k*4.62;c.strokeStyle='#ff4a2a';c.lineWidth=10;c.beginPath();c.moveTo(x,155);c.lineTo(x+Math.cos(a)*r*.78,155+Math.sin(a)*r*.78);c.stroke();c.fillStyle='#3dff9a';c.textAlign='center';c.font='bold 30px Poppins';c.fillText(l,x,155+r*.72)};
  G(150,122,v,'km/h');G(420,122,v*.8+.1,'rpm');c.fillStyle='#06201a';c.fillRect(580,40,390,130);c.fillStyle='#57ffb0';c.font='bold 118px Poppins';c.textAlign='center';c.fillText(hora,775,147);c.fillStyle=st?'#3a2200':'#0c0c0e';c.fillRect(580,190,390,84);if(st){c.fillStyle='#ffb02a';c.font='bold 52px Poppins';c.fillText('♪ MÚSICA',775,250)}t.needsUpdate=true};cab.tab();
 const m=nos(new T.Mesh(new T.PlaneGeometry(3.6,1.08),bas({map:t})));m.position.set(1.9,2.78,2.66);m.rotation.set(0,P,0);cab.add(m);cab.m=m;
 cab.vol=group(cab);cab.vol.position.set(1.95,2.75,2.05);cab.vol.rotation.x=.5;const to=new T.Mesh(new T.TorusGeometry(1.05,.13,12,36),mat('#15151a'));to.castShadow=true;cab.vol.add(to);box(2,.2,.14,'#15151a',0,0,0,cab.vol);box(.2,1,.14,'#15151a',0,-.5,0,cab.vol);cyl(.28,.28,.2,'#2a2d33',0,0,0,cab.vol).rotation.x=P/2;
 // radio CB colgado del techo
 const R=cab.rad=group(cab);R.position.set(0,7.55,2.6);rbox(2.5,.95,1.1,'#2b2e36',0,0,0,R,.1);const cr=document.createElement('canvas');cr.width=600;cr.height=220;const tr=new T.CanvasTexture(cr);tr.colorSpace=T.SRGBColorSpace;const k=cr.getContext('2d');
 cab.pinta=(on=0,rojo=0,g=0)=>{k.fillStyle='#17191f';k.fillRect(0,0,600,220);k.fillStyle='#0b0c10';for(let i=0;i<9;i++)k.fillRect(28,30+i*18,210,9);k.fillStyle=rojo?'#3a0505':'#2a1800';k.fillRect(270,28,190,100);k.fillStyle=rojo?'#ff3a2a':'#ffa52a';k.font='bold 88px Poppins';k.textAlign='center';k.fillText(rojo?'88':'19',365,110);k.fillStyle='#07130c';k.fillRect(270,146,300,48);for(let i=0;i<12;i++){k.fillStyle=i/12<on*(.55+.45*Math.sin(g*31+Math.sin(g*17)*2))?(i>8||rojo?'#ff3a2a':'#4dff8a'):'#12301f';k.fillRect(278+i*24,154,18,32)}k.fillStyle=on?'#ff2a1a':'#4a100c';k.beginPath();k.arc(520,78,24,0,7);k.fill();tr.needsUpdate=true};cab.pinta();
 const s=nos(new T.Mesh(new T.PlaneGeometry(2.3,.84),bas({map:tr})));s.position.z=-.56;s.rotation.y=P;R.add(s);
 cab.mic=group(cab);rbox(.62,.95,.42,'#17181d',0,0,0,cab.mic,.14);for(let i=0;i<4;i++)box(.4,.05,.02,'#50545e',0,.12+i*.1,-.22,cab.mic);
 cab.cable=group(cab);cab.cab_=(ax,ay,az,bx,by,bz)=>{cab.cable.children.forEach((o,i)=>{const u=i/239;o.position.set(ax+(bx-ax)*u+Math.cos(i*.4)*.07,ay+(by-ay)*u-Math.sin(u*P)*.7+Math.sin(i*.4)*.07,az+(bz-az)*u)})};for(let i=0;i<240;i++)nos(sph(.035,'#0f1014',0,0,0,cab.cable));
 cab.micEn=(x=1.0,y=6.6,z=2.4)=>{cab.mic.position.set(x,y,z);cab.cab_(.9,7.2,2.4,x,y-.45,z)};
 cab.abre=(k)=>cab.cor.forEach((g,i)=>{g.scale.x=1-k*.72});}
// ---- puente caído: orilla en z=0, abismo hacia +z ----
export const puente=group();{const r='#6b6f78',R2='#565a63';const tx=road.asf.material.map.clone();tx.repeat.set(1,4);tx.needsUpdate=true;box(24,2.4,96,r,0,-1.25,-49.5,puente);const p=new T.Mesh(new T.PlaneGeometry(24,96),lam({map:tx}));p.rotation.x=-P/2;p.position.set(0,.02,-49.5);p.receiveShadow=true;puente.add(p);
 for(let i=0;i<16;i++){const x=-11.2+i*1.5,d=.6+rnd(i)*2.6;const b=box(1.5,2.2,d,i%2?r:R2,x,-1.2,-1.5+d/2,puente);b.rotation.z=(rnd(i+3)-.5)*.1;if(i%2){const c=cyl(.07,.07,2.6+rnd(i),'#7a4a34',x,-1.1,-1+d+.6,puente,6);c.rotation.x=P/2+.3*rnd(i+1)+.1}}
 [-1,1].forEach(s=>{box(130,90,60,'#2d2a30',s*77,-46,-31,puente);box(.4,1.6,86,'#a9b2ba',s*11.8,1.2,-48,puente)});box(26,90,8,'#38343a',0,-47.5,-9,puente);
 const q=group(puente);q.position.z=52;box(24,2.4,60,r,0,-1.2,32,q);for(let i=0;i<14;i++){const d=1+rnd(i+20)*3;box(1.7,2.2,d,i%2?r:R2,-11+i*1.7,-1.2,2-d/2,q)}box(200,90,50,'#2a272d',0,-47.6,30,q);
 const l=box(10,1.2,16,R2,4,-17,20,puente);l.rotation.set(.8,.3,.5);[[-6,16],[5,34]].forEach(([x,z])=>cyl(2,2.4,46,'#4a464d',x,-38,z,puente,12));puente.ot=q}
// ---- cruz a la orilla del camino ----
export const cruz=group();{box(.5,4.4,.4,'#efe9dc',0,2.6,0,cruz);box(2.8,.5,.4,'#efe9dc',0,3.6,0,cruz);rbox(2.4,.7,1.6,'#8d8a85',0,.35,.1,cruz,.08);const m=nos(new T.Mesh(new T.PlaneGeometry(2.3,.9),lam({map:tex(690,270,(c,w,h)=>{c.fillStyle='#efe9dc';c.fillRect(0,0,w,h);c.strokeStyle='#4a2c1a';c.lineWidth=10;c.strokeRect(12,12,w-24,h-24);c.fillStyle='#2a1a12';c.textAlign='center';c.font='bold 118px Poppins';c.fillText('EL GÜERO',w/2,172)})})));m.position.set(0,2.35,.24);cruz.add(m);
 for(let i=0;i<14;i++){const a=i*.449;nos(sph(.2,['#ff8a1a','#ffb52a','#e0561a'][i%3],Math.cos(a)*.72,3.6+Math.sin(a)*.72,.3,cruz))}
 [-1,0,1].forEach((x,i)=>{cyl(.16,.16,.6,'#c8473f',x*.8,1,.6,cruz,12);const f=nos(sph(.11,bas({color:'#ffd36a'}),x*.8,1.45,.6,cruz));f.scale.y=1.8})}
export const nieblas=[];for(let i=0;i<34;i++){const s=nube(0);s.material.color.set('#b9c6da');nieblas.push(s)}
