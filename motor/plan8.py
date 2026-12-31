import json,subprocess as sp,numpy as np
K=1.18;J=1.06
sp.run(['ffmpeg','-v','error','-y','-i','v8/n_orig.mp3','-af',f'rubberband=tempo={K}','-ar','44100','-b:a','192k','v8/n.mp3'],check=True)
W=[w for w in json.load(open('v8/n0.json'))]
# quitar etiquetas entre corchetes
o=[];q=0
for w in W:
    if w['text'].startswith('['):q=1
    if not q:o.append(dict(text=w['text'],start=round(w['start']/K,3),end=round(w['end']/K,3)))
    if w['text'].endswith(']'):q=0
json.dump(o,open('v8/n.json','w'),ensure_ascii=False)
x=np.frombuffer(sp.run(['ffmpeg','-v','error','-i','v8/n.mp3','-ac','1','-ar','44100','-f','f32le','-'],capture_output=True).stdout,np.float32)
def c(t,r=.12):# punto más callado cerca de t (tiempo original)
    t/=K;b=[(np.sqrt((x[int((t+d)*44100)-600:int((t+d)*44100)+600]**2).mean()),d) for d in np.arange(-r,r,.01) if t+d>.02 and (t+d)*44100+600<len(x)]
    m=min(b)[0];d=np.median([d for e,d in b if e<=m*1.5+1e-4]);return round(float(t+d),3)
import re
_o=sp.run(['ffmpeg','-hide_banner','-i','v8/n.mp3','-af','silencedetect=n=-38dB:d=0.2','-f','null','-'],capture_output=True,text=True).stderr
SI=[(float(a)+.09,float(b)-.07) for a,b in zip(re.findall(r'silence_start: ([\d.]+)',_o),re.findall(r'silence_end: ([\d.]+)',_o))]
def n(a,b):
    a=0 if a==0 else c(a);b=c(b);L=[];
    for s,e in SI:
        if a+.05<s and e<b-.05 and e-s>.02:L.append(["n",a,round(s,3)]);a=round(e,3)
    return L+[["n",a,b]]
def ch(f,a,b,ws,col,fx='limpio',db=0,pre=.12,post=.15,k=1,l=1,r=1):
    return ["c",[[f,round(a/k,3),round(b/k,3),fx,db,l,r]],pre,post,[[t,round((i-a)/k,3),round((j-a)/k,3)] for t,i,j in ws],col]
P=[n(0,12.24),n(14.45,35.2),
 ch('m',0,5.05,[("Los",.08,.32),("golpes,",.4,.92),("Cabezón.",.96,1.5),("Hay",2,2.16),("que",2.2,2.24),("sacar",2.32,2.56),("a",2.64,2.68),("mi",2.72,2.76),("hermana.",2.8,3.3),("Ella",3.6,3.84),("sabe",3.92,4.16),("cómo",4.2,4.4),("pararlas.",4.48,5)],'verde','limpio',1,.12,.12,J),
 n(36.74,38.97),["p",1.2],n(38.97,41.45),["p",.64],n(41.45,42.44),["p",.64],n(42.44,43.72),["p",.64],n(43.72,46.12),["p",.35],n(46.12,49.62),["p",1.0],n(49.62,50.4),
 ch('m',6.12,12.5,[("¡Es",6.213,6.48),("ella!",6.56,6.96),("Tu",7.40,7.48),("abuela",7.52,7.76),("nos",7.84,7.92),("enseñó:",8,8.45),("tres",8.72,8.96),("preguntan,",9.08,9.76),("dos",9.84,9.92),("contestan.",10,10.55),("¡Las",10.88,10.96),("copias",11.04,11.28),("nomás",11.36,11.68),("repiten!",11.76,12.44)],'verde','limpio',1,.12,.12,J),
 n(50.4,56.4),ch('t',0,1.68,[("Te",.08,.16),("tardaste,",.24,.933),("hermanita.",.987,1.62)],'tia','limpio',0,.2,.2,k=J),
 n(56.4,57.6),n(58.95,60.55),
 ch('t',3.27,7.44,[("Óiganme",3.352,3.68),("bien.",3.72,4.24),("Una",4.48,4.64),("copia",4.72,5.12),("solo",5.2,5.44),("dura...",5.48,5.8),("mientras",6.08,6.48),("alguien",6.56,6.8),("le",6.88,6.96),("crea.",7.08,7.42)],'tia','limpio',1,.1,.15,k=J),
 n(60.55,75.35),["p",1.15],n(75.5,78.05),
 ch('n',119.0,120.95,[("Abuela...",119.12,119.65),("¿quién",120.03,120.24),("es",120.32,120.40),("ese?",120.56,120.80)],'otro','grave2',0,.15,.2,K),
 n(78.05,90.68),ch('n',121.24,122.8,[("¡Abuela,",121.35,122),("soy",122.08,122.24),("yo!",122.32,122.72)],'otro','grave2',1,.05,.25,K),
 n(90.68,92.75),n(93.9,96.65),["p",1.15],n(96.65,98.95),["p",1.1],n(98.95,100.06),["p",.95],n(100.06,100.96),
 ch('a',0.05,4.0,[("Ven",.217,.28),("acá,",.32,.52),("mijo.",.56,.88),("Ese",1.6,1.84),("otro...",1.92,2.33),("nomás",2.8,3.2),("repite.",3.32,3.95)],'abu','limpio',1,.25,.15,k=J),
 n(100.96,106.9),["p",.25],n(106.9,108.95),n(109.72,114.45),n(115.88,118.85),
 ["c",[["k",.02,1.45,"limpio",0,.8,1],["m",round(13.55/J,3),round(14.98/J,3),"susurro",-3,1,.7],["n",round(123.24/K,3),round(124.35/K,3),"grave",-3,.9,.9]],.45,.1,[["¿Ya",.1,.38],["cenaste?",.46,1.4]],"rojo"],["p",2.45]]
P=[y for z in P for y in (z if isinstance(z[0],list) else [z])]
json.dump(P,open('v8/plan.json','w'),ensure_ascii=False)
