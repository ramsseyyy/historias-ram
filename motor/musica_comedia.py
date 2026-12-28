"""Musica de comedia ORIGINAL (sin voz): pizzicato saltarin, tuba, palmas y marimba. Cada --semilla da otra pieza.
Uso: python3 musica_comedia.py SALIDA.wav --semilla X --dur D [--pausa P,Q;P,Q] [--marcha A,B] [--amor A,B] [--raro A]
  pausa: silencios cortos (antes del giro o de un remate). marcha: tramo del rey con metales. amor: tramo dulce. raro: desde A queda solo una caja de musica misteriosa.
"""
import argparse,zlib,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
p=argparse.ArgumentParser();p.add_argument('out');p.add_argument('--semilla',required=True);p.add_argument('--dur',type=float,required=True)
p.add_argument('--pausa',default='');p.add_argument('--marcha');p.add_argument('--amor');p.add_argument('--raro',type=float);a=p.parse_args()
R=lambda s:[tuple(map(float,x.split(','))) for x in s.split(';')] if s else []
pau,mar,amo=R(a.pausa),R(a.marcha),R(a.amor);raro=a.raro or 1e9
sr=44100;n=int(sr*a.dur);r=np.random.default_rng(zlib.crc32(a.semilla.encode()))
f=lambda x,c,b,o=2:sosfilt(butter(o,c,b,fs=sr,output='sos'),x)
bpm=r.uniform(148,162);c8=30/bpm;raiz=int(r.integers(-3,4));hz=lambda m:440*2**((m-69)/12)
en=lambda t,L:any(x<=t<y for x,y in L)
PRO=[[0,5,7,0],[0,9,2,7],[0,4,5,7],[0,10,5,7]][int(r.integers(4))];MENOR={9,2,4}
esc=[0,2,4,5,7,9,11]
# motivo propio de 2 compases, con respuesta variada
def motivo():
    rit=[[0,1,3,4,6],[0,2,3,5,6],[0,1,2,4,7],[0,3,4,6,7]][int(r.integers(4))];d=int(r.integers(0,5));o=[]
    for e in rit:o.append((e,d));d=int(np.clip(d+r.choice([-2,-1,1,2,3]),0,9))
    return o
A,B,C=motivo(),motivo(),motivo();forma=[A,B,A,C]
def env(L,at,dc):q=np.arange(int(L*sr))/sr;return q,np.minimum(1,q/at)*np.exp(-q*dc)*np.clip((L-q)/.02,0,1)
def piz(m):q,e=env(.42,.003,9);return e*sum(h*np.sin(2*np.pi*hz(m)*k*q+k) for k,h in((1,1),(2,.55),(3,.3),(4,.14)))
def marim(m):q,e=env(.6,.002,7);return e*(np.sin(2*np.pi*hz(m)*q)+.35*np.sin(2*np.pi*hz(m)*3.93*q)*np.exp(-q*22))
def tuba(m,L=.3):q,e=env(L,.018,3.2);return e*np.tanh(1.7*(np.sin(2*np.pi*hz(m)*q)+.45*np.sin(4*np.pi*hz(m)*q)+.2*np.sin(6*np.pi*hz(m)*q)))
def metal(m,L):q,e=env(L,.03,1.4);return e*f(np.tanh(2.2*sum(np.sin(2*np.pi*hz(m)*k*(1+.0016*np.sin(2*np.pi*5.5*q))*q)/k for k in range(1,7))),3200,'lowpass')
def caja(m):q,e=env(2.4,.002,2.1);return e*(np.sin(2*np.pi*hz(m)*q)+.3*np.sin(2*np.pi*hz(m)*2.76*q)*np.exp(-q*5)+.12*np.sin(2*np.pi*hz(m)*5.4*q)*np.exp(-q*9))
def cuerda(m,L):q=np.arange(int(L*sr))/sr;return np.clip(q/.25,0,1)*np.clip((L-q)/.3,0,1)*sum(np.sin(2*np.pi*hz(m)*(1+d)*k*q)/k**1.4 for d in(-.003,.003) for k in(1,2,3))
q=np.arange(int(.09*sr))/sr;PAL=f(r.normal(size=len(q)),[900,4200],'bandpass')*np.exp(-q*42)*2.4;q=np.arange(int(.05*sr))/sr;WOD=np.sin(2*np.pi*1150*q)*np.exp(-q*90)
q=np.arange(int(.2*sr))/sr;BOM=np.sin(2*np.pi*(58*q+3*(1-np.exp(-q*30))))*np.exp(-q*17)
q=np.arange(int(.05*sr))/sr;SHK=f(r.normal(size=len(q)),6000,'highpass')*np.exp(-q*80)
x=np.zeros((2,n))
def add(t,s,g,pan=0):
    i=int(t*sr)
    if 0<=i<n:s=s[:n-i];x[0,i:i+len(s)]+=s*g*(1-pan*.5);x[1,i:i+len(s)]+=s*g*(1+pan*.5)
gr=lambda d:12*(d//7)+esc[d%7]
bordes=sorted({0,*[y for _,y in pau],*[t for L in(mar,amo) for t in L[0:1] for t in t],min(raro,a.dur)});bordes=[b for b in bordes if b<min(raro,a.dur)]+[min(raro,a.dur)]
for z0,z1 in zip(bordes,bordes[1:]):
    k=0
    while z0+k*c8<z1-.05:
        t=z0+k*c8;k8=k%8;co=(k//8)%4;ac=PRO[co];ter=3 if ac in MENOR else 4;k+=1
        if en(t,pau):continue
        am,ma=en(t,amo),en(t,mar)
        if am:
            if k8%2==0:add(t,marim(60+raiz+ac+[0,ter,7,12][k8//2]),.30,.3)
            if k8==0:
                for z in(0,ter,7):add(t,cuerda(60+raiz+ac+z,min(8*c8,z1-t)),.055)
            if k8 in(0,3,6):add(t,marim(72+raiz+gr(A[(k8+co)%5][1])),.34,-.3)
            continue
        if k8%4==0:add(t,tuba(36+raiz+ac+(7 if k8==4 else 0),.34 if ma else .26),.44);add(t,BOM,.5)
        if k8%2:
            for z in(0,ter,7):add(t,piz(60+raiz+ac+z),.115,.35)
        if k8 in(2,6):add(t,PAL,.24,-.2)
        add(t,SHK,.10,.4 if k%2 else -.4)
        if r.random()<.16:add(t+c8/2,WOD,.13,.5)
        for e,d in forma[co]:
            if e==k8:
                m=72+raiz+gr(d)
                if ma:add(t,metal(m-12,min(1.7*c8,.5)),.11,-.2)
                else:add(t,marim(m),.27,-.25);add(t,piz(m-12),.12,.1)
if raro<a.dur:
    t=raro;d=[0,3,6,5,2,3,-1,0];i=0
    while t<a.dur-1:
        add(t,caja(76+raiz+d[i%8]),.2,.5*(-1)**i);t+=.62+.05*(i%3);i+=1
    L=a.dur-raro
    for z in(0,6,7.03):add(raro,cuerda(43+raiz+z,L),.075)
ir=[f(r.normal(size=int(.9*sr))*np.exp(-np.arange(int(.9*sr))/sr*7),[300,6000],'bandpass') for _ in(0,1)]
for c in(0,1):v=ir[c]/np.sqrt((ir[c]**2).sum());x[c]+=.16*fftconvolve(x[c],v)[:n]
t=np.arange(n)/sr
for P,Q in pau:x*=1-np.clip((t-P+.03)/.03,0,1)*(t<Q)
x=f(x,70,'highpass');x*=np.clip((a.dur-t)/.8,0,1);x=np.tanh(x*1.1)/1.1;x*=.89/abs(x).max()
wavfile.write(a.out,sr,(x.T*32767).astype(np.int16));print(f'semilla={a.semilla} bpm={bpm:.0f} tono={raiz:+d} acordes={PRO}')
