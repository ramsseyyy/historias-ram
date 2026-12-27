// Kilómetro 88, Parte 2: El Güero, chaleco puesto, chaleco bordado, foto, cama
import {T,mat,box,rbox,cyl,sph,tex,group,person,rnd} from './libh.js';
import {cara,mkSenor} from './carretera.js';
const bas=(o)=>new T.MeshBasicMaterial(o),lam=(o)=>new T.MeshLambertMaterial(o);const P=Math.PI;const nos=(m)=>{m.castShadow=false;m.receiveShadow=false;return m};
const VY='#ffd21a',VS=bas({color:'#dfeaf2'});
export function mkGuero(){const S='#d9c4b0',Hh='#e9c65a';const p=cara(person({s:1,skin:S,shirt:'#3f6a9c',pants:'#33405a',shoes:'#3a2a1c',style:'none',hair:Hh}));const h=p.head;
 rbox(1.52,.42,1.46,Hh,0,1.32,-.02,h,.16);rbox(1.5,.85,.4,Hh,0,.78,-.56,h);[-1,1].forEach(d=>box(.12,.6,.55,Hh,d*.7,.75,.15,h));[[-.45,1.24,.5],[.0,1.3,-.3],[.45,1.22,.4]].forEach(([x,y,r])=>{const q=rbox(.6,.4,.3,Hh,x,y,.6,h,.1);q.rotation.z=r});
 box(.5,.3,.1,'#e9e2d0',0,3.92,.5,p.b);[-1,1].forEach(d=>rbox(.6,.55,.08,'#345a86',d*.5,3.25,.52,p.b,.05));cyl(.05,.05,1.9,'#f2ead8',0,3,.53,p.b,6);return p}
// el señor con chaleco que se puede quitar (Beto)
export function mkBeto(){const p=mkSenor(),v=p.b.children.slice(-6);p.chal=(k)=>v.forEach(m=>m.visible=!!k);return p}
// chaleco de adulto puesto en Ram: abierto, le llega a las rodillas
export function visteRam(p){const g=group(p.b);[-1,1].forEach(d=>{rbox(.56,3.1,.2,VY,d*.82,2.42,.62,g,.07);rbox(.2,3.1,1.3,VY,d*1.1,2.42,0,g,.07);nos(box(.58,.24,.03,VS,d*.82,1.5,.73,g));nos(box(.58,.24,.03,VS,d*.82,2.3,.73,g));nos(box(.03,.24,1.32,VS,d*1.21,1.5,0,g));nos(box(.03,.24,1.32,VS,d*1.21,2.3,0,g));nos(box(.2,1.3,.03,VS,d*.86,3.2,.73,g))});
 rbox(2.3,3.1,.2,VY,0,2.42,-.62,g,.07);[1.5,2.3].forEach(y=>nos(box(2.36,.24,.03,VS,0,y,-.73,g)));[-1,1].forEach(d=>nos(box(.2,1.3,.03,VS,d*.7,3.2,-.73,g)));g.visible=false;return g}
// tela del chaleco en primer plano con el nombre bordado
export function mkBord(){const g=group();rbox(5,5.4,.4,VY,0,0,0,g,.15);[1.75,-1.75].forEach(y=>nos(box(5.05,.75,.03,VS,0,y,.21,g)));for(let i=0;i<18;i++)[2.2,1.3,-1.3,-2.2].forEach(y=>nos(box(.18,.04,.03,'#b98f10',-2.4+i*.28,y,.215,g)));
 const m=nos(new T.Mesh(new T.PlaneGeometry(3.6,1.8),lam({transparent:true,map:tex(1080,540,(c,w,h)=>{c.fillStyle='#8a1f2a';c.beginPath();c.roundRect(20,20,w-40,h-40,60);c.fill();c.strokeStyle='#ffe9b0';c.lineWidth=10;c.setLineDash([34,20]);c.beginPath();c.roundRect(48,48,w-96,h-96,44);c.stroke();c.setLineDash([]);c.textAlign='center';c.font='bold 300px Poppins';c.fillStyle='#fff3cf';c.fillText('BETO',w/2,378);c.globalCompositeOperation='source-atop';c.strokeStyle='#8a1f2a55';c.lineWidth=4;for(let i=-60;i<130;i++){c.beginPath();c.moveTo(i*12,0);c.lineTo(i*12+300,h);c.stroke()}})})));m.position.z=.23;g.add(m);
 g.pol=[];for(let i=0;i<220;i++){const s=nos(sph(.05+rnd(i)*.13,['#8a7a62','#a5967c','#75664f'][i%3],0,0,0,g));s.userData={x:(rnd(i+3)-.5)*4.2,y:(rnd(i+8)-.5)*2.2};g.pol.push(s)}
 g.sac=(k)=>g.pol.forEach((s,i)=>{const w=(s.userData.x+2.1)/4.2,u=Math.min(1,Math.max(0,(k*1.6-w)/.55));s.visible=u<1;s.position.set(s.userData.x+u*3,s.userData.y+u*(rnd(i)-.2)*2.4,.3+u*1.5);s.scale.set(1-u*.5,1-u*.5,.35+u*.4)});return g}
// chaleco colgado del poste
export function mkColg(){const g=group();rbox(2.3,2.9,.35,VY,0,-1.5,0,g,.12);[-.9,-1.9].forEach(y=>nos(box(2.36,.24,.38,VS,0,y-.4,0,g)));[-1,1].forEach(d=>nos(box(.2,1.1,.38,VS,d*.7,-.62,0,g)));box(.1,2.85,.38,'#2a2a2a',0,-1.5,0,g);const c=cyl(.05,.05,1.3,'#59626b',0,.05,0,g,8);c.rotation.z=P/2;return g}
export const clavo=()=>{const g=group();const c=cyl(.09,.09,.7,'#c9ced4',0,0,.3,g,10);c.rotation.x=P/2;sph(.16,'#c9ced4',0,0,.66,g);return g}
// cola del tráiler
export function cola(tr){const g=group(tr);g.position.set(0,8.1,-53.6);box(.12,10,.1,'#8b939c',0,0,-.02,g);[-1,1].forEach(d=>{box(3.5,9.6,.06,'#c5cbd1',d*1.85,0,-.03,g);cyl(.07,.07,9.6,'#7d858d',d*.7,0,-.14,g,8);nos(box(.8,.4,.1,bas({color:'#ff3a2a'}),d*3.2,-5.3,-.1,g));box(1.3,1.7,.1,'#1a1a1f',d*3,-6.3,0,g)});rbox(6.6,.5,.4,'#c3cad2',0,-6.0,.1,g,.08);return g}
// foto vieja de los tres
export function mkFoto(){const g=group();const cielo=nos(new T.Mesh(new T.PlaneGeometry(14,10),bas({fog:false,map:tex(700,500,(c,w,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#7fb6d8');q.addColorStop(.6,'#f0d9a8');q.addColorStop(.61,'#a88a5a');q.addColorStop(1,'#7f6540');c.fillStyle=q;c.fillRect(0,0,w,h);c.fillStyle='#b3262e';c.fillRect(170,190,380,200);c.fillStyle='#22323c';c.fillRect(215,215,290,80);c.fillStyle='#fff3cf';[220,500].forEach(x=>{c.beginPath();c.arc(x,350,20,0,7);c.fill()})})})));cielo.position.set(0,4,-2.5);g.add(cielo);
 const w='#f4efe2';[[0,8.35,20,5.5],[0,-1.45,20,5.5]].forEach(([x,y,a,b])=>nos(box(a,b,.1,bas({color:w,fog:false}),x,y,2.4,g)));[-1,1].forEach(s=>nos(box(6,14,.1,bas({color:w,fog:false}),s*5.75,4,2.4,g)));return g}
// cama de Ram
export const cama=group();{box(30,.3,26,'#3a2f4a',0,-.15,-2,cama);box(30,16,.3,'#33406a',0,8,-7.6,cama);rbox(5.2,1.3,8.4,'#6b4530',0,.65,-2.6,cama,.15);rbox(4.9,.7,8,'#e8e4f2',0,1.5,-2.6,cama,.25);rbox(5.4,4.2,.5,'#6b4530',0,2.1,-7,cama,.2);rbox(3.4,.6,1.9,'#ffffff',0,2,-5.3,cama,.28);cama.cob=rbox(5.2,1.5,5.0,'#2f7fb8',0,2.15,-.9,cama,.35);rbox(5.24,.4,.9,'#8fd4ef',0,2.8,-3.1,cama,.18);
 for(let i=0;i<9;i++)nos(sph(.22,'#ffd21a',-1.8+(i%3)*1.8,2.86,-1.9+Math.floor(i/3)*1.2,cama)).scale.y=.2;
 rbox(2,2.4,2,'#6b4530',4.3,1.2,-5.6,cama,.12);cyl(.5,.8,.9,'#ffdf9a',4.3,3.3,-5.6,cama,16);const v=nos(new T.Mesh(new T.PlaneGeometry(4,4.4),bas({map:tex(400,440,(c,w,h)=>{c.fillStyle='#0f1c40';c.fillRect(0,0,w,h);c.fillStyle='#fff6d0';c.beginPath();c.arc(270,130,58,0,7);c.fill();for(let i=0;i<26;i++)c.fillRect(rnd(i)*w,rnd(i+4)*h,5,5);c.fillStyle='#e9e2d0';c.fillRect(w/2-8,0,16,h);c.fillRect(0,h/2-8,w,16);c.strokeStyle='#e9e2d0';c.lineWidth=24;c.strokeRect(0,0,w,h)})})));v.position.set(-5,8.6,-7.4);cama.add(v)}
