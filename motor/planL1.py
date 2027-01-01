# Plan de voces de "La Llorona dijo un nombre, Parte 1" (carpeta vL)
import json,subprocess as sp,numpy as np,re
K=1.05;A0=.0;V='vL'
sp.run(['ffmpeg','-v','error','-y','-i',V+'/n_orig.mp3','-af',f'rubberband=tempo={K}','-ar','44100','-b:a','192k',V+'/n.mp3'],check=True)
o=[];q=0
for w in json.load(open(V+'/n0.json')):
    if w['text'].startswith('['):q=1
    if not q:o.append(dict(text=w['text'],start=round(w['start']/K,3),end=round(w['end']/K,3)))
    if w['text'].endswith(']'):q=0
json.dump(o,open(V+'/n.json','w'),ensure_ascii=False)
x=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',V+'/n.mp3','-ac','1','-ar','44100','-f','f32le','-'],capture_output=True).stdout,np.float32)
def c(t,r=.13):
    t/=K;b=[(np.sqrt((x[int((t+d)*44100)-600:int((t+d)*44100)+600]**2).mean()),d) for d in np.arange(-r,r,.01) if t+d>.02 and (t+d)*44100+600<len(x)]
    m=min(b)[0];d=np.median([d for e,d in b if e<=m*1.5+1e-4]);return round(float(t+d),3)
_o=sp.run(['ffmpeg','-hide_banner','-i',V+'/n.mp3','-af','silencedetect=n=-38dB:d=0.2','-f','null','-'],capture_output=True,text=True).stderr
SI=[(float(a)+.11,float(b)-.08) for a,b in zip(re.findall(r'silence_start: ([\d.]+)',_o),re.findall(r'silence_end: ([\d.]+)',_o))]
def n(a,b):
    a=A0 if a==0 else c(a);b=c(b) if b<92 else 92.25/K;L=[]
    for s,e in SI:
        if a+.05<s and e<b-.05 and e-s>.02:L.append(["n",a,round(s,3)]);a=round(e,3)
    return L+[["n",a,b]]
def LIM(W):
    o=[];q=0
    for w in W:
        if w['text'].startswith('['):q=1
        if not q:o.append(w)
        if w['text'].endswith(']'):q=0
    return o
ALL={k:json.load(open(f'{V}/{k}0.json')) for k in 'kay'}
def ch(f,a,b,col,fx='limpio',db=0,pre=.12,post=.15,l=1,r=1,extra=()):
    ws=[w for w in LIM(ALL[f]) if a-.02<=w['start']<b]
    return ["c",[[f,a,b,fx,db,l,r]]+list(extra),pre,post,[[w['text'],round(w['start']-a,3),round(w['end']-a,3)] for w in ws],col]
p=lambda s:[["p",s]]
P=[n(0,16.42),[ch('k',0.05,3.2,'nina','susurro',1,.1,.15)],
 n(16.48,22.45),p(.35),
 [["c",[["y",.02,4.62,"rio",-1,.8,1],["w",0,4.55,"rio",-7,1,.75]],.1,.3,[],"rio"]],
 n(22.55,30.05),
 [ch('y',5.78,6.95,'rio','rio2',1,.2,.02),ch('y',7.6,8.7,'rio','rio2',1,.1,.02),ch('y',9.28,10.42,'rio','rio2',1,.1,.3)],
 n(30.1,33.95),[ch('a',0.04,5.95,'abu','limpio',1,.15,.25)],
 n(34.0,40.7),p(.15),n(40.75,47.45),
 [ch('k',4.33,6.45,'nina','susurro',1,.1,.12)],n(47.53,49.95),
 [ch('k',7.5,10.95,'nina','susurro',1,.1,.25)],
 n(50.05,57.35),p(.35),[ch('y',11.0,13.3,'rio','rio2',1,.0,.25)],
 n(57.42,62.35),p(.15),n(62.45,66.85),[ch('a',6.95,9.84,'abu','limpio',1,.75,.45)],
 n(66.95,71.45),p(.12),n(71.5,80.9),p(.3),n(81.0,85.1),
 [ch('k',11.98,13.99,'nina','susurro',1,.35,.45)],
 n(85.18,87.99),p(.25),n(88.02,92.5),p(.35),
 [ch('y',14.2,16.47,'rio','rio2',2,.1,.1)],p(2.6)]
P=[y for z in P for y in z]
json.dump(P,open(V+'/plan.json','w'),ensure_ascii=False)
