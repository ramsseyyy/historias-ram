import {T,mat,box,rbox,cyl,sph,tex,group,person} from './libh.js';
const I='#1d120d';
const wm=(w,h,H)=>tex(Math.round(w*300),Math.round(h*300),(c,W,Hh)=>{c.fillStyle=H;c.fillRect(0,0,W,Hh);const P=300,X=x=>x*P,Y=y=>Hh-y*P;
 const L=[[1.3/2*h,.95,'#8fe3f5',0,.2],[.98/2*h,.8,'#22a7d6',.42,.2],[.66/2*h,.72,'#1268b3',.1,.19],[.32/2*h,.66,'#0b3f86',.5,.18]];
 for(const[y,l,col,ph,a]of L)for(let n=-2;n<5;n++){const s=(n+ph)*l,p=()=>{c.beginPath();c.moveTo(X(s),Y(y-a*.35));c.bezierCurveTo(X(s+l*.35),Y(y-a*.4),X(s+l*.45),Y(y+a*1.05),X(s+l*.78),Y(y+a));c.bezierCurveTo(X(s+l*1.02),Y(y+a*.95),X(s+l*1.06),Y(y+a*.35),X(s+l*.88),Y(y+a*.22))};
  c.fillStyle=col;c.strokeStyle='#fff';c.lineWidth=13;c.lineJoin=c.lineCap='round';p();c.bezierCurveTo(X(s+l*.8),Y(y-a*.1),X(s+l*.9),Y(y-a*.35),X(s+l),Y(y-a*.35));c.lineTo(X(s+l)+2,Hh+9);c.lineTo(X(s)-2,Hh+9);c.closePath();c.fill();
  p();c.bezierCurveTo(X(s+l*.76),Y(y+a*.2),X(s+l*.74),Y(y+a*.6),X(s+l*.86),Y(y+a*.6));c.stroke();c.fillStyle='#fff';[[1.04,.95,7],[1.12,.6,5]].forEach(([q,z,r])=>{c.beginPath();c.arc(X(s+l*q),Y(y+a*z),r,0,7);c.fill()})}});
const olas=(o,w,h,H)=>{const m=new T.MeshLambertMaterial({map:wm(w,h,H)}),y=mat(H),g=o.geometry,n=g.attributes.position.count/6;g.clearGroups();for(let i=0;i<6;i++)g.addGroup(i*n,n,i);o.material=[m,m,y,y,m,m]};
const cache={};
export function face(kind,mm,lx=0,ly=0,cold=0){const key=[kind,mm,lx,ly].join();return cache[key]||(cache[key]=new T[kind=='sombra'?'MeshBasicMaterial':'MeshLambertMaterial']({transparent:true,polygonOffset:true,polygonOffsetFactor:-2,map:tex(1024,1024,(c)=>{c.lineCap=c.lineJoin='round';
 const E=[[318,470,-1],[706,470,1]];
 if(kind=='sombra'){c.shadowColor='#ff2a1a';E.forEach(([x,y])=>{for(let k=0;k<3;k++){c.shadowBlur=70;c.fillStyle='#ff4a34';c.beginPath();c.ellipse(x,y,64,78,0,0,7);c.fill()}c.shadowBlur=0;c.fillStyle='#fff3e0';c.beginPath();c.arc(x,y,20,0,7);c.fill()});c.shadowBlur=40;c.fillStyle='#ff4a34';c.beginPath();c.moveTo(210,650);c.quadraticCurveTo(512,940,814,650);c.quadraticCurveTo(512,820,210,650);c.fill();c.shadowBlur=0;c.strokeStyle='#160303';c.lineWidth=12;for(let i=1;i<12;i++){c.beginPath();c.moveTo(210+i*50,640);c.lineTo(230+i*47,900);c.stroke()}return}
 const small=['shock','blank','grin','fear'].includes(kind);
 if(['closed','tender','brave','sleep','sleeptalk'].includes(kind))E.forEach(([x,y])=>{c.strokeStyle=I;c.lineWidth=30;c.beginPath();kind=='tender'?c.arc(x,y+40,84,3.5,5.92):c.arc(x,y-20,84,.4,2.74);c.stroke()});
 else E.forEach(([x,y,d])=>{const w=small?112:104,h=small?132:122;c.fillStyle='#fff';c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill();c.lineWidth=15;c.strokeStyle=I;c.stroke();
  const rx=small?(kind=='shock'||kind=='fear'?44:30):74,ry=small?(kind=='shock'||kind=='fear'?54:36):90,ax=x+lx*(w-rx-6)+(small?0:(lx?0:10)),ay=y+ly*(h-ry-6)+(ly||small?0:6);c.fillStyle='#09080d';c.beginPath();c.ellipse(ax,ay,rx,ry,0,0,7);c.fill();
  if(kind!='blank'&&kind!='grin'){c.fillStyle='#fff';c.beginPath();c.arc(ax+rx*.36,ay-ry*.4,rx*.3,0,7);c.fill();if(!small){c.beginPath();c.arc(ax-24,ay+36,11,0,7);c.fill()}}
  if(mm){c.strokeStyle=I;c.lineWidth=17;[[.62,.9],[.95,.62]].forEach(([p,q])=>{c.beginPath();c.moveTo(x+d*w*p*.95,y-h*q*.8);c.lineTo(x+d*(w*p*.95+42),y-h*q*.8-38);c.stroke()})}});
 c.strokeStyle=I;c.lineWidth=mm?26:40;const br=(a,b,e)=>{c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...b,...e);c.stroke()};
 const sadb=['worry','shock','sad','fear','closed'].includes(kind),up=kind=='shock'?-36:0;
 if(sadb){br([208,330+up],[300,290+up],[408,258+up]);br([816,330+up],[724,290+up],[616,258+up])}else if(kind=='brave'||kind=='firm'){br([208,280],[310,300],[416,350]);br([816,280],[714,300],[608,350])}else if(kind=='smile'&&!mm){br([212,330],[310,298],[420,352]);br([606,300],[716,214],[826,290])}else{br([214,306],[310,262],[416,300]);br([810,306],[714,262],[608,300])}
 if(!mm){c.fillStyle='#a8452e';c.globalAlpha=.4;[[200,650],[824,650]].forEach(([x,y])=>{c.beginPath();c.ellipse(x,y,62,34,0,0,7);c.fill()});c.globalAlpha=1}
 const red=mm?'#a3262e':I;c.fillStyle=I;c.strokeStyle=red;c.lineWidth=mm?24:32;
 if(kind=='smile'||kind=='tender'){c.beginPath();c.moveTo(370,690);c.quadraticCurveTo(512,740,654,690);c.quadraticCurveTo(630,850,512,850);c.quadraticCurveTo(394,850,370,690);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(392,704);c.quadraticCurveTo(512,748,632,704);c.quadraticCurveTo(512,800,392,704);c.fill();if(mm){c.beginPath();c.moveTo(370,690);c.quadraticCurveTo(512,740,654,690);c.quadraticCurveTo(630,850,512,850);c.quadraticCurveTo(394,850,370,690);c.stroke()}}
 else if(kind=='grin'){c.beginPath();c.moveTo(150,610);c.quadraticCurveTo(512,760,874,610);c.quadraticCurveTo(800,930,512,935);c.quadraticCurveTo(224,930,150,610);c.fill();c.save();c.clip();c.fillStyle='#f6efdc';for(let i=0;i<14;i++){c.beginPath();c.roundRect(164+i*51,600,44,170-Math.abs(i-6.5)*8,10);c.fill();c.beginPath();c.roundRect(164+i*51,830-Math.abs(i-6.5)*14,44,150,10);c.fill()}c.restore();c.beginPath();c.moveTo(150,610);c.quadraticCurveTo(512,760,874,610);c.quadraticCurveTo(800,930,512,935);c.quadraticCurveTo(224,930,150,610);c.stroke()}
 else if(kind=='talk'||kind=='scream'){const h=kind=='talk'?56:100;c.beginPath();c.ellipse(512,760,h==56?86:104,h,0,0,7);c.fill();c.fillStyle='#e2554d';c.beginPath();c.ellipse(512,760+h*.55,56,h*.34,0,0,7);c.fill();if(mm){c.beginPath();c.ellipse(512,760,86,h,0,0,7);c.stroke()}}
 else if(kind=='shock'){c.beginPath();c.ellipse(512,780,58,78,0,0,7);c.fill()}
 else if(kind=='sleep'){c.beginPath();c.ellipse(512,775,40,30,0,0,7);c.fill()}
 else if(kind=='sleeptalk'){c.beginPath();c.ellipse(512,770,86,64,0,0,7);c.fill()}
 else if(kind=='fear'){c.beginPath();c.moveTo(396,790);for(let i=1;i<=6;i++)c.lineTo(396+i*39,790+(i%2?-26:20));c.stroke()}
 else if(kind=='worry'||kind=='sad'||kind=='closed'){c.beginPath();c.arc(512,850,96,3.8,5.62);c.stroke()}
 else if(kind=='blank'||kind=='firm'||kind=='brave'){c.beginPath();c.moveTo(430,765);c.lineTo(594,765);c.stroke()}
 else{c.beginPath();c.arc(512,680,100,.55,2.59);c.stroke()}
 if(kind=='sad'){c.fillStyle='#7fd0ff';[[270,650],[760,680]].forEach(([x,y])=>{c.beginPath();c.moveTo(x,y-70);c.quadraticCurveTo(x+46,y+10,x,y+34);c.quadraticCurveTo(x-46,y+10,x,y-70);c.fill()})}
})}))}
export function mkRam(s=.82){const H='#ffbe1a',H2='#e09a0c',sk='#b97a4c',hr='#1a100d';
 const p=person({s,skin:sk,shirt:H,pants:'#2b3550',shoes:'#e8222e',hair:hr,style:'none'});
 olas(p.torso,2,2,H);[p.aL,p.aR].forEach(a=>olas(a.children[0],.94,1.35,H));
 const h=p.head;h.children.slice().forEach(o=>o.visible=false);const g=group(h);g.scale.setScalar(.72);g.position.y=.16;
 rbox(2.62,2.5,1.5,H,0,.86,-.62,g,.42);rbox(2.7,.5,1.75,H,0,2,-.22,g,.22);[-1,1].forEach(d=>rbox(.36,2.2,1.5,H,d*1.2,.8,-.1,g,.17));rbox(2.5,.5,1.7,H2,0,-.36,.05,g,.22);
 rbox(2,1.92,1.9,sk,0,.72,.05,g,.3);rbox(2.08,.42,.6,hr,0,1.56,.86,g,.16);
 [[-.72,1.36,1.06,.34],[-.24,1.3,1.12,.1],[.26,1.38,1.1,-.16],[.72,1.42,1.02,-.4]].forEach(([x,y,z,r],i)=>{const q=rbox(.56,.52,.34,i==1?'#e8222e':hr,x,y,z,g,.12);q.rotation.z=r});
 [-1,1].forEach(d=>rbox(.16,.9,.5,hr,d*.98,.98,.7,g,.07));
 [-1,1].forEach(d=>{cyl(.035,.035,.42,'#fff6e6',d*.55,3.72,.57,p.b,8);sph(.07,'#fff6e6',d*.55,3.5,.57,p.b)});
 const e=new T.Mesh(new T.PlaneGeometry(.75,.47),new T.MeshLambertMaterial({transparent:true,polygonOffset:true,polygonOffsetFactor:-3,map:tex(512,324,(c,w,h)=>{c.font='bold 220px Poppins';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=36;c.strokeStyle=I;c.strokeText('RAM',w/2,h/2+14);c.fillStyle='#fff';c.fillText('RAM',w/2,h/2+14)})}));e.position.set(0,3.62,.525);p.b.add(e);
 const f=p.f=new T.Mesh(new T.PlaneGeometry(1.8,1.8),face('n'));f.position.set(0,.6,1.013);g.add(f);
 p.face=(k,x=0,y=0)=>{p.f.material=face(k,0,x,y)};p.cel=null;return p}
export function mkMama(apron=1,cold=0){const sk=cold?'#a8877c':'#b97a4c',hr='#1c100c';
 const p=person({s:1.04,skin:sk,shirt:'#b8344f',pants:'#3a3350',shoes:'#5a3a2a',skirt:'#3d2f55',apron:apron?'#f1e4c8':0,style:'long',hair:hr});
 const h=p.head;rbox(1.62,2.3,.5,hr,0,.3,-.62,h,.16);[-1,1].forEach(d=>rbox(.26,1.9,.62,hr,d*.74,.5,-.02,h,.1));const q=rbox(1.1,.34,.26,hr,-.26,1.2,.6,h,.1);q.rotation.z=.16;const q2=rbox(.6,.32,.26,hr,.46,1.22,.6,h,.1);q2.rotation.z=-.3;
 if(apron){[-1,1].forEach(d=>box(.18,1,.05,'#f1e4c8',d*.55,3.6,.54,p.b));box(.7,.45,.05,'#e0b23a',0,2.5,.585,p.b)}[-1,1].forEach(d=>sph(.09,'#ffd34d',d*.72,.28,.36,h));
 p.f.visible=false;const f=p.f=new T.Mesh(new T.PlaneGeometry(1.24,1.24),face('n',1));f.position.set(0,.6,.665);h.add(f);
 const hd=h.children[0];p.face=(k,x=0,y=0)=>{hd.material=mat(k=='sombra'?'#120a12':sk);p.f.material=face(k,1,x,y)};return p}
// mano con dedos (brazo desde +x hacia la izquierda)
export function mkMano(c='#9fb4c4',sl='#b8344f'){const g=group();rbox(.8,.86,.42,c,0,0,0,g,.14);for(let i=0;i<4;i++){const f=rbox(.72,.2,.26,c,-.62,.32-i*.215,.02,g,.09);f.rotation.y=.12;rbox(.14,.15,.08,'#e8eef4',-.9,.32-i*.215,.14,g,.03)}const th=rbox(.6,.24,.28,c,-.1,.5,.05,g,.1);th.rotation.z=-.5;rbox(.5,.7,.42,c,.55,0,0,g,.14);rbox(2.4,.94,.7,sl,1.9,0,-.02,g,.16);return g}
export function mkCel(){const g=group();const cv=document.createElement('canvas');cv.width=720;cv.height=1440;const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;rbox(1.1,2.2,.12,'#15151c',0,0,0,g,.05);const s=new T.Mesh(new T.PlaneGeometry(1,2),new T.MeshBasicMaterial({map:t}));s.position.z=.066;g.add(s);const c=cv.getContext('2d');
 g.pinta=(a,b,esc,M=[['Cabezón, ya','casi llego','a la casa'],['No le abras','a nadie']],mio='¿Ya vienes?',refl=0)=>{c.fillStyle='#0d1420';c.fillRect(0,0,720,1440);c.fillStyle='#1b2740';c.fillRect(0,0,720,230);c.fillStyle='#8fa3c4';c.font='bold 34px Poppins';c.textAlign='left';c.fillText('11:47',40,54);c.fillRect(620,30,56,26);
  c.fillStyle='#b8344f';c.beginPath();c.arc(110,150,56,0,7);c.fill();c.fillStyle='#b97a4c';c.beginPath();c.arc(110,150,34,0,7);c.fill();c.fillStyle='#1c100c';c.beginPath();c.arc(110,140,38,3.1,6.3);c.fill();c.fillStyle='#fff';c.font='bold 60px Poppins';c.fillText('Mamá',195,150);c.fillStyle='#7cff6b';c.font='32px Poppins';c.fillText(esc?'escribiendo…':'en línea',195,198);
  const bub=(y,h,L,k,me)=>{if(k<=0)return;c.save();c.translate(me?690:30,y+h);c.scale(k,k);c.translate(me?-690:-30,-y-h);c.fillStyle=me?'#1d6b55':'#2b3a5c';c.beginPath();c.roundRect(me?250:30,y,me?440:640,h,44);c.fill();c.fillStyle='#fff';c.font=(me?'44px':'bold 66px')+' Poppins';L.forEach((l,i)=>c.fillText(l,me?290:74,y+(me?74:98)+i*86));c.restore()};
  bub(280,120,[mio],1,1);bub(450,92+M[0].length*86,M[0],a);bub(592+M[0].length*86,92+M[1].length*86,M[1],b);if(refl>0){c.save();c.globalAlpha=refl;const y=1195;c.fillStyle='#d9dde8';[250,470].forEach(x=>{c.beginPath();c.ellipse(x,y,56,64,0,0,7);c.fill()});c.fillStyle='#05060a';[250,470].forEach(x=>{c.beginPath();c.arc(x,y,15,0,7);c.fill()});c.fillStyle='#d9dde8';c.beginPath();c.moveTo(170,1275);c.quadraticCurveTo(360,1375,550,1275);c.quadraticCurveTo(500,1438,360,1438);c.quadraticCurveTo(220,1438,170,1275);c.fill();c.strokeStyle='#0a0c14';c.lineWidth=7;for(let i=1;i<12;i++){c.beginPath();c.moveTo(170+i*32,1262);c.lineTo(185+i*29,1440);c.stroke()}c.restore()}t.needsUpdate=true};g.pinta(0,0,1);return g}
