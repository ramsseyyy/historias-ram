"""Musica dreamcore ORIGINAL para las historias de terror (estilo aprobado por Ramssey el 2026-12-25).
Cada --semilla da otra tonalidad, velocidad, acordes, melodia y patron de golpes.
Uso: python3 musica_terror.py SALIDA.wav --semilla la-llorona-1 --dur 118 --silencio 70.5 --golpe 72 --fin-golpes 84 [--calma 90,100] [--remate 114]
  silencio: segundo en que la musica se calla (justo antes del giro)
  golpe: segundo exacto del giro, ahi entran los golpes graves
  calma: tramo calido en tono mayor (opcional); remate: golpe final (opcional)
"""
import argparse,zlib,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
p=argparse.ArgumentParser();p.add_argument('out');p.add_argument('--semilla',required=True);p.add_argument('--dur',type=float,required=True)
p.add_argument('--silencio',type=float,required=True);p.add_argument('--golpe',type=float,required=True);p.add_argument('--fin-golpes',type=float,required=True)
p.add_argument('--calma');p.add_argument('--remate',type=float);a=p.parse_args()
assert 0<a.silencio<a.golpe<a.fin_golpes<=a.dur,'revisar tiempos'
sr=44100;n=int(sr*a.dur);t=np.arange(n)/sr;r=np.random.default_rng(zlib.crc32(a.semilla.encode()))
def f(x,c,b,o=2):return sosfilt(butter(o,c,b,fs=sr,output='sos'),x)
# --- lo que cambia en cada video
raiz=int(r.integers(-4,5));paso=60/r.uniform(104,126);desaf=r.uniform(.1,.35);w1,w2=r.uniform(1.3,2.0),r.uniform(.4,.8)
arm=np.array([1,.55,.3,.32,.12,.05])*r.uniform(.6,1.4,6);corte=r.uniform(1200,1700)
MENOR=[[0,3,7],[8,12,15],[5,8,12],[7,11,14],[3,7,10],[10,14,17],[1,5,8]]
prog=[MENOR[0]]+[MENOR[i] for i in r.choice([1,2,4,5,6],2,replace=False)]+[MENOR[3]]
if r.random()<.5:prog[1],prog[2]=prog[2],prog[1]
MAYOR=[[0,4,7],[9,12,16],[5,9,12],[7,11,14]];esc=[0,2,3,5,7,8,10];escM=[0,2,4,5,7,9,11]
bomb=[[(0,1.5),(.25,)],[(0,),(0,1.25)],[(0,.75),(1.5,)],[(0,1),(.5,)]][int(r.integers(4))]
hz=lambda m:440*2**((m-69+desaf)/12)
def melodia(pr,es):
    out=[];ult=12+pr[0][0]
    for c in pr*2:
        for k in range(4):
            tonos=[x+o for x in c for o in(0,12)] if k in(0,2) else [x+o for x in es for o in(0,12)]
            q=[x for x in tonos if 5<=x<=21 and x!=ult and abs(x-ult)<=9] or tonos
            z=np.array([1/(1+abs(abs(x-ult)-3)) for x in q]);ult=int(r.choice(q,p=z/z.sum()));out.append(ult)
    return out
def nota(b,s,m,v,dec=1.1):
    i=int(s*sr)
    if i>=n:return
    L=min(n-i,4*sr);u=np.arange(L)/sr;y=sum(h*np.sin(2*np.pi*hz(m)*(k+1)*u)*np.exp(-u*dec*(1.18+.18*k)) for k,h in enumerate(arm))
    b[i:i+L]+=v*y*np.minimum(1,u/.012)
def tema(x0,x1,pr,mel):
    b=np.zeros(n);c=0;s=x0
    while s<x1-.05:
        nota(b,s,50+raiz+mel[c%len(mel)],.8 if c%4 else 1)
        if c%4==0:
            for m in pr[(c//4)%4]:nota(b,s,50+raiz+m-(12 if m>10 else 0),.3,.6)
        s+=paso;c+=1
    return b
ir=r.normal(size=int(2.2*sr))*np.exp(-np.arange(int(2.2*sr))/sr*2.6);ir=f(ir,[200,2000],'bandpass');ir/=np.sqrt((ir**2).sum())
def textura(x):
    x=x+.4*fftconvolve(x,ir)[:n];x=np.interp(t+.0016*np.sin(2*np.pi*w1*t)+.0016*np.sin(2*np.pi*w2*t+1),t,x)
    return f(f(x,corte,'lowpass'),110,'highpass')
def ven(x0,x1,fi,fo):return np.clip((t-x0)/fi,0,1)*np.clip((x1-t)/fo,0,1)
mel=melodia(prog,esc);mus=textura(tema(0,a.silencio,prog,mel))*ven(-1,a.silencio,.1,.03);R=mus[:int(a.silencio*sr)].std()
# remolino al reves antes del silencio
k=int(min(2.5,a.silencio/3)*sr);e=int(a.silencio*sr);mus[e-k:e]+=1.6*mus[:k][::-1]*np.linspace(0,1,k)**2
sub=np.zeros(n);clk=np.zeros(n);duck=np.ones(n)
def bombo(s):
    i=int(s*sr);L=min(n-i,int(.42*sr))
    if L<=0:return
    u=np.arange(L)/sr;ph=2*np.pi*(49*u+1.65*(1-np.exp(-u/.03)))
    sub[i:i+L]+=np.tanh(1.6*np.sin(ph))*np.exp(-u*12)*np.minimum(1,u/.002)*np.minimum(1,(L-np.arange(L))/400);duck[i:i+L]=np.minimum(duck[i:i+L],1-.6*np.exp(-u*7))
def golpes(x0,x1):
    s=x0;c=0
    while s<x1:
        for o in bomb[c%2] if c else (0,):
            if s+o*2*paso<x1:bombo(s+o*2*paso)
        i=int((s+2*paso)*sr);u=np.arange(int(.12*sr))/sr
        if s+2*paso<x1 and i+len(u)<n:clk[i:i+len(u)]+=r.normal(size=len(u))*np.exp(-u*45)
        s+=4*paso;c+=1
golpes(a.golpe,a.fin_golpes);m2=textura(tema(a.golpe,a.fin_golpes,prog,mel))*ven(a.golpe,a.fin_golpes,.005,.25);mus+=m2
ini=a.fin_golpes+1
if a.calma:
    c0,c1=map(float,a.calma.split(','));assert a.fin_golpes<=c0<c1<=a.dur
    mus+=.9*textura(tema(c0,c1,MAYOR,melodia(MAYOR,escM)))*ven(c0,c1,.6,1.5);ini=c1+.8
fin=(a.remate-.4) if a.remate else a.dur
if fin-ini>2:mus+=textura(tema(ini,fin,prog,mel[16:]+mel[:16]))*ven(ini,fin,.8,.08 if a.remate else 1.5)
if a.remate:golpes(a.remate,a.dur);mus+=textura(tema(a.remate,a.dur,prog,mel))*ven(a.remate,a.dur,.005,.4)
h=f(r.normal(size=n),[800,4500],'bandpass');h/=h.std()
x=.05*mus/R*duck+.62*sub+.10*f(clk,[900,3500],'bandpass')+.0011*h
x*=np.clip((a.dur-t)/.25,0,1);x*=min(1,.89/abs(x).max())
wavfile.write(a.out,sr,(x*32767).astype(np.int16))
print(f'semilla={a.semilla} tono={raiz:+d} bpm={60/paso:.0f} acordes={[c[0] for c in prog]} golpes={bomb}\nmelodia={mel}')
