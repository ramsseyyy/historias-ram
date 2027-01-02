# Plan de voces de "La Llorona dijo un nombre, Parte 2" (carpeta vL2)
import json,subprocess as sp,numpy as np,re
K=1.15;A0=.0;V='vL2'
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
SI=[(float(a)+.07,float(b)-.06) for a,b in zip(re.findall(r'silence_start: ([\d.]+)',_o),re.findall(r'silence_end: ([\d.]+)',_o))]
def n(a,b):
    a=A0 if a==0 else c(a);b=c(b) if b<105 else 105.26/K;L=[]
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
def cs(f,a,b,col,fx='limpio',db=0,pre=.1,post=.12,l=1,r=1,hueco=.2):
    o=sp.run(['ffmpeg','-hide_banner','-i',f'{V}/{f}.mp3','-af','silencedetect=n=-38dB:d=0.3','-f','null','-'],capture_output=True,text=True).stderr
    S=[(float(x),float(y)) for x,y in zip(re.findall(r'silence_start: ([\d.]+)',o),re.findall(r'silence_end: ([\d.]+)',o))];S=[(x,y) for x,y in S if x>a+.15 and y<b-.15]
    E=[a]+[y-.05 for x,y in S];F=[x+.06 for x,y in S]+[b];n=len(E)
    return [ch(f,E[i],F[i],col,fx,db,pre if i==0 else 0,post if i==n-1 else max(0,hueco-.11),l,r) for i in range(n)]
p=lambda s:[["p",s]]
P=[n(0,4.76),n(4.82,15.66),p(.05),cs('y',.1,3.9,'falsa','falsa',1,.05,.1),
 n(15.68,19.95),cs('k',.06,8.5,'nina','susurro',1,.05,.1),
 n(19.97,24.52),n(24.55,29.84),
 [["c",[["y",6.0,8.5,"rio",0,1,.8]],.05,.1,[],"rio"]],
 n(29.86,35.48),n(35.52,40.55),cs('a',.12,4.0,'abu','limpio',1,.05,.1),
 n(40.58,43.07),cs('y',9.36,11.1,'falsa','falsa',2,.0,.08),[ch('y',12.44,13.25,'falsa','falsa',3,0,.15)],
 n(43.09,46.02),n(46.05,47.2),n(48.42,50.86),p(.3),cs('y',13.8,15.9,'rio','rio2',1,.0,.25),
 n(50.9,54.18),n(54.2,56.8),p(.1),cs('y',13.8,15.9,'falsa','falsa',2,.0,.12),
 n(56.82,58.63),p(.12),n(58.66,64.52),p(.12),n(64.6,69.9),n(69.93,74.2),p(.1),
 [["c",[["y",10.45,13.2,"reves",2,1,1]],.0,.05,[],"rio"]],
 n(74.2,79.78),p(.2),n(81.14,86.5),cs('k',9.05,11.3,'nina','limpio',1,.1,.05),cs('y',17.12,19.68,'rio','rio2',1,.05,.25),
 n(86.55,90.27),n(90.28,95.12),p(.12),n(95.14,101.1),
 [ch('k',11.88,12.66,'nina','abierto',1,.05,.05),ch('k',13.1,13.84,'nina','abierto',1,.0,.05),ch('k',14.3,15.1,'nina','abierto',1,.0,.12)],
 n(101.14,102.52),p(.1),[ch('k',15.55,16.22,'gente','nino1',0,.0,.1,1,.35),ch('k',16.6,17.44,'gente','nino2',0,.0,.1,.35,1)],p(.45),
 n(102.58,105.28),p(2.3)]
P=[y for z in P for y in z]
json.dump(P,open(V+'/plan.json','w'),ensure_ascii=False)
