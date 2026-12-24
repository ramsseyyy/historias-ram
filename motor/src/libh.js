import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export {T};
const mc={};
export const mat=(c,o)=>{ if(o)return new T.MeshLambertMaterial({color:c,...o}); return mc[c]||(mc[c]=new T.MeshLambertMaterial({color:c}))};
const M=(g,m,x,y,z,p,sh=true)=>{const o=new T.Mesh(g,typeof m==='object'?m:mat(m));o.position.set(x,y,z);o.castShadow=o.receiveShadow=sh;p&&p.add(o);return o};
export const box=(w,h,d,c,x,y,z,p,sh)=>M(new T.BoxGeometry(w,h,d),c,x,y,z,p,sh);
export const rbox=(w,h,d,c,x,y,z,p,r=.12)=>M(new RoundedBoxGeometry(w,h,d,3,r),c,x,y,z,p);
export const cyl=(a,b,h,c,x,y,z,p,s=24,open=false)=>M(new T.CylinderGeometry(a,b,h,s,1,open),c,x,y,z,p);
export const sph=(r,c,x,y,z,p)=>M(new T.SphereGeometry(r,28,18),c,x,y,z,p);
export const tex=(w,h,f,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...rep)}return t};
export const group=(p)=>{const g=new T.Group();p&&p.add(g);return g};
export const rnd=(s)=>{const x=Math.sin(s*127.1+11.7)*43758.5453;return x-Math.floor(x)};
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
export const lerp=(a,b,k)=>a+(b-a)*k;
export const L3=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));

function faceTex(kind,old){return tex(1024,1024,(c)=>{c.scale(4,4);
 c.clearRect(0,0,256,256);c.lineCap='round';c.strokeStyle='#22160f';c.fillStyle='#22160f';
 const eye=(x,y,rx,ry)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+4,y-ry*.4,5,0,7);c.fill();c.fillStyle='#22160f'};
 const arc=(x,y,r,a,b,w=9)=>{c.lineWidth=w;c.beginPath();c.arc(x,y,r,a,b);c.stroke()};
 const ln=(a,b,d,e,w=9)=>{c.lineWidth=w;c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()};
 const E=[82,174],y=122;
 if(kind=='closed'||kind=='cry'){E.forEach(x=>arc(x,y-4,17,.3,2.84))}
 else if(kind=='shock'){E.forEach(x=>{c.fillStyle='#fff';c.beginPath();c.ellipse(x,y,24,29,0,0,7);c.fill();c.lineWidth=5;c.stroke();c.fillStyle='#22160f';c.beginPath();c.arc(x,y-6,10,0,7);c.fill()})}
 else if(kind=='evil'){E.forEach(x=>{c.fillStyle='#fff';c.beginPath();c.ellipse(x,y,25,25,0,0,7);c.fill();c.lineWidth=5;c.stroke();c.fillStyle='#8a0f0f';c.beginPath();c.arc(x,y,8,0,7);c.fill()})}
 else E.forEach(x=>eye(x,y,14,20));
 if(kind=='worry'||kind=='sad'||kind=='cry'||kind=='shock'){const o=kind=='shock'?-14:0;ln(60,88+o,102,74+o);ln(196,88+o,154,74+o)}
 else if(kind=='serious'||kind=='evil'||kind=='firm'){ln(60,78,104,90);ln(196,78,152,90)}
 else {ln(62,82,102,80);ln(154,80,194,82)}
 if(kind=='evil'){c.beginPath();c.moveTo(66,160);c.quadraticCurveTo(128,246,190,160);c.quadraticCurveTo(128,196,66,160);c.fill();c.fillStyle='#fff';for(let i=0;i<7;i++)c.fillRect(88+i*12,182-Math.abs(i-3)*3,9,11)}
 else if(kind=='smile'){c.beginPath();c.arc(128,168,30,0,Math.PI);c.closePath();c.fill();c.fillStyle='#fff';c.fillRect(104,168,48,8)}
 else if(kind=='shock'){c.beginPath();c.ellipse(128,190,15,20,0,0,7);c.fill()}
 else if(kind=='sad'||kind=='cry'||kind=='worry')arc(128,206,22,3.6,5.82)
 else if(kind=='talk'){c.beginPath();c.ellipse(128,184,20,13,0,0,7);c.fill()}
 else if(kind=='closed')ln(112,186,144,186)
 else if(kind=='firm')ln(104,186,152,186)
 else arc(128,166,24,.5,2.64);
 if(kind=='cry'){c.fillStyle='#7fd0ff';[[82,168],[174,172]].forEach(([x,y])=>{c.beginPath();c.ellipse(x,y,9,18,0,0,7);c.fill()})}
 if(old){c.strokeStyle='#c9a24a';E.forEach(x=>{c.lineWidth=8;c.beginPath();c.arc(x,y,34,0,7);c.stroke()});ln(116,y-4,140,y-4,7);c.globalAlpha=.35;c.strokeStyle='#7a4a30';ln(38,160,54,172,4);ln(218,160,202,172,4)}
})}
const fc={};const face=(k,o)=>fc[k+!!o]||(fc[k+!!o]=new T.MeshLambertMaterial({map:faceTex(k,o),transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));
export function person(o){
 const g=group(),b=group(g),sk=o.skin||'#f0bd94';
 const leg=(s)=>{const h=group(b);h.position.set(s*.5,2,0);box(.94,1.62,.96,o.pants,0,-.81,0,h);box(1,.38,1.16,o.shoes||'#2b2b33',0,-1.81,.06,h);return h};
 const arm=(s)=>{const h=group(b);h.position.set(s*1.5,3.75,0);rbox(.94,1.35,.94,o.shirt,0,-.42,0,h);rbox(.88,.8,.88,o.glove||sk,0,-1.4,0,h);const hand=group(h);hand.position.set(0,-1.9,.1);h.hand=hand;return h};
 const p={g,b,o};p.lL=leg(-1);p.lR=leg(1);
 p.torso=rbox(2,2,1.02,o.shirt,0,3,0,b,.1);
 if(o.skirt){box(2.1,1.5,1.2,o.skirt,0,1.55,0,b)}
 if(o.stripe){box(2.03,.3,1.05,o.stripe,0,3.1,0,b)}
 if(o.zip){box(.1,1.9,.05,o.zip,0,3,.52,b);box(.9,.5,.06,o.zip,0,2.45,.5,b);box(1.3,.35,1.2,o.shirt,0,4.05,-.12,b)}
 if(o.shawl){rbox(2.3,.75,1.35,o.shawl,0,3.75,0,b,.2);box(.35,.35,.1,'#f3d27a',0,3.6,.7,b)}
 if(o.apron)box(1.3,1.8,.06,o.apron,0,2.7,.54,b);
 p.aL=arm(-1);p.aR=arm(1);
 const h=p.head=group(b);h.position.set(0,4.02,0);
 rbox(1.36,1.3,1.3,sk,0,.66,0,h,.2);
 p.f=M(new T.PlaneGeometry(1.2,1.2),face('n',o.old),0,.66,.665,h,false);
 const H=o.hair;
 if(o.style=='messy'){rbox(1.5,.5,1.45,H,0,1.32,-.03,h);rbox(1.5,.9,.4,H,0,.95,-.6,h);[[-.5,1.62,.3,.3],[.05,1.7,.25,-.2],[.5,1.6,.2,.4],[-.2,1.66,-.35,.1],[.4,1.62,-.4,-.3]].forEach(([x,y,z,r])=>{const q=rbox(.5,.4,.5,H,x,y,z,h);q.rotation.set(r,r*2,r)});const q=rbox(.95,.32,.3,H,-.15,1.2,.64,h);q.rotation.z=.12;box(.18,.5,.6,H,-.7,.95,.1,h);box(.18,.5,.6,H,.7,.95,.1,h)}
 else if(o.style=='bun'){rbox(1.5,.5,1.45,H,0,1.3,-.03,h);rbox(1.5,1,.35,H,0,.85,-.6,h);sph(.45,H,0,1.75,-.35,h);box(.18,.7,.7,H,-.7,.95,0,h);box(.18,.7,.7,H,.7,.95,0,h)}
 else if(o.style=='long'){rbox(1.5,.45,1.45,H,0,1.32,-.03,h);rbox(1.56,1.7,.45,H,0,.55,-.6,h);box(.2,1.3,.8,H,-.72,.7,-.1,h);box(.2,1.3,.8,H,.72,.7,-.1,h)}
 else if(o.style=='cap'){rbox(1.5,.45,1.45,H,0,1.3,0,h);box(1.3,.12,.7,H,0,1.16,.95,h)}
 else if(o.style=='flat'){rbox(1.48,.4,1.42,H,0,1.28,-.02,h);rbox(1.46,.8,.35,H,0,.95,-.58,h)}
 p.face=(k)=>{p.f.material=face(k,o.old)};
 p.reset=()=>{g.visible=true;g.position.set(0,0,0);g.rotation.set(0,0,0);g.scale.setScalar(o.s||1);b.position.set(0,0,0);b.rotation.set(0,0,0);[p.lL,p.lR,p.aL,p.aR,h].forEach(q=>q.rotation.set(0,0,0));p.face('n');return p};
 p.at=(x,y,z,r=0)=>{g.position.set(x,y,z);g.rotation.y=r;return p};
 p.idle=(t,k=0)=>{const s=Math.sin(t*2.2+k*1.7);b.scale.y=1+s*.008;p.aL.rotation.z=-.05-s*.02;p.aR.rotation.z=.05+s*.02;p.aL.rotation.x=s*.05;p.aR.rotation.x=-s*.05;h.rotation.y=Math.sin(t*.8+k)*.12;return p};
 p.walk=(t,sp=9,a=.65)=>{const s=Math.sin(t*sp);p.lL.rotation.x=s*a;p.lR.rotation.x=-s*a;p.aL.rotation.x=-s*a*.9;p.aR.rotation.x=s*a*.9;b.position.y=Math.abs(Math.cos(t*sp))*.12;return p};
 p.sit=()=>{p.lL.rotation.x=p.lR.rotation.x=-1.5;return p};
 return p}
