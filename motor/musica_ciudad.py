"""Musica indie sonadora ORIGINAL, sin voz, para los videos "En esta ciudad todos..." (pedida por Ramssey el 2026-12-25).
Arpegio ondulante, bajo redondo, bateria suave y un sintetizador que lleva la melodia. Cada --semilla da otra cancion.
Uso: python3 musica_ciudad.py SALIDA.wav --semilla ciudad-1 --dur 118 [--entrada 8] [--pausa 70.5,72] [--final 112]
  entrada: segundo en que entran bajo y bateria; pausa: silencio justo antes del giro (regresa con todo); final: quedan solo arpegio y colchon
"""
import argparse,zlib,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
p=argparse.ArgumentParser();p.add_argument('out');p.add_argument('--semilla',required=True);p.add_argument('--dur',type=float,required=True)
p.add_argument('--entrada',type=float,default=8);p.add_argument('--pausa');p.add_argument('--final',type=float);a=p.parse_args()
pa=tuple(map(float,a.pausa.split(','))) if a.pausa else None
if pa:assert 0<pa[0]<pa[1]<a.dur
fin=a.final or a.dur-4;sr=44100;n=int(sr*a.dur);t=np.arange(n)/sr;r=np.random.default_rng(zlib.crc32(a.semilla.encode()))
def f(x,c,b,o=2):return sosfilt(butter(o,c,b,fs=sr,output='sos'),x)
bpm=r.uniform(87,98);cor=30/bpm;raiz=int(r.integers(-4,4));afin=r.uniform(-.3,.3);sw=r.uniform(0,.05)
hz=lambda m:440*2**((m-69+afin)/12)
PRO=[[[0,4,7,11],[9,12,16,19],[5,9,12,16],[7,11,14,16]],[[5,9,12,16],[4,7,11,14],[2,5,9,12],[7,11,14,17]],
     [[0,4,7,11],[4,7,11,14],[5,9,12,16],[5,8,12,14]],[[2,5,9,12],[7,11,14,17],[0,4,7,11],[9,12,16,19]],[[5,9,12,16],[7,11,14,16],[9,12,16,19],[0,4,7,14]]]
pr=PRO[int(r.integers(len(PRO)))]
PAT=[[0,2,3,1,2,4,3,2],[0,3,1,4,2,3,4,1],[2,0,3,4,1,3,2,4],[0,1,3,2,4,2,3,1],[0,4,2,3,1,4,3,2]]
i1,i2=r.choice(len(PAT),2,replace=False);pat=[PAT[i1],PAT[i2]]
KB=[[0,5],[0,3,5],[0,4,5],[0,5,7]][int(r.integers(4))];BB=[[0,3,5],[0,5,6],[0,3,4,7],[0,2,5]][int(r.integers(4))]
esc=[0,2,4,7,9]
# melodia propia: frases de 4 compases con respiros
mel=[];u=7
for c in range(4):
    ac=[x%12 for x in pr[c]];rit=[[0,2,3,5],[1,2,4],[0,3,4,6],[0,2,5]][int(r.integers(4))]
    for k,e in enumerate(rit):
        op=[o*12+x for o in(0,1) for x in(ac if k==0 else esc) if 2<=o*12+x<=19 and o*12+x!=u and abs(o*12+x-u)<=7];u=int(r.choice(op or [7]))
        mel.append((c*8+e,u,(rit[k+1] if k+1<len(rit) else 7.5)-e))
cs=8*cor;a.entrada=round(a.entrada/cs)*cs  # entra al inicio de un compas
cache={}
def cuerda(m):
    if m in cache:return cache[m]
    L=int(1.5*sr);q=np.arange(L)/sr;o=[]
    for lado in(-1,1):
        y=0
        for d in(-.0035,.0,.0035):
            ph=hz(m)*(1+d*(1+.25*lado))*(q+.0011*np.sin(2*np.pi*3.1*q+lado)+.0016*(1-np.exp(-q*14)))
            y=y+sum(h*np.sin(2*np.pi*ph*k+d*900*lado)*np.exp(-q*(1.8+.75*k)) for k,h in((1,1),(2,.5),(3,.34),(4,.13),(5,.10),(6,.04)))
        o.append(y*np.minimum(1,q/.004)*np.clip((L-np.arange(L))/3000,0,1)/3)
    cache[m]=np.array(o);return cache[m]
arp,pad,baj,lead,bat=[np.zeros((2,n)) for _ in range(5)];duck=np.ones(n)
def add(b,s,x,g):
    i=int(s*sr)
    if 0<=i<n:x=np.broadcast_to(x,(2,x.shape[-1]))[:,:n-i];b[:,i:i+x.shape[1]]+=g*x
q=np.arange(int(.35*sr))/sr;BOM=np.sin(2*np.pi*(50*q+2.2*(1-np.exp(-q/.035))))*np.exp(-q*11)
q=np.arange(int(.25*sr))/sr;z=r.normal(size=(2,len(q)));CAJ=np.array([f(v,[900,6500],'bandpass') for v in z])*np.exp(-q*19)*.55+.4*np.sin(2*np.pi*185*q)*np.exp(-q*28)
q=np.arange(int(.06*sr))/sr;PLA=f(r.normal(size=len(q)),6500,'highpass')*np.exp(-q*75)
def viva(s):return not(pa and pa[0]-.01<=s<pa[1])
ncor=int(a.dur/cor)+1
# el compas se vuelve a alinear al salir de la pausa, para que todo entre exacto en el giro
base=[(0,pa[0]),(pa[1],a.dur)] if pa else [(0,a.dur)]
for z0,z1 in base:
    for c in range(ncor):
        s=z0+c*cor
        if s>=z1-.03:break
        s+=sw*cor*(c%2);k=c%8;co=(c//8)%4;ch=pr[co];bajo_on=a.entrada-.05<=s<fin;vuelta=(c//32)
        nots=sorted(ch+[ch[0]+12]);m=62+raiz+nots[pat[(c//8)%2][k]]
        while m>73:m-=12
        if m<54:m+=12
        add(arp,s,cuerda(m),(1 if k%4==0 else .78)*r.uniform(.9,1.05))
        if k==0:
            L=int(min(8*cor+.6,z1-s)*sr);w=np.arange(L)/sr;e=np.clip(w/.5,0,1)*np.clip((L/sr-w)/.5,0,1)
            for x in ch[:4]:
                x=62+raiz+x-(12 if x>7 else 0);add(pad,s,np.array([np.sin(2*np.pi*hz(x)*(1+d)*w+x)+.25*np.sin(4*np.pi*hz(x)*(1-d)*w) for d in(-.003,.003)])*e,.16)
        if bajo_on:
            if k in BB:
                nx=[b for b in BB if b>k];L=int(min(((nx[0] if nx else 8)-k)*cor*.92,z1-s)*sr);w=np.arange(L)/sr
                bn=38+raiz+(ch[0]%12);bn-=12 if bn>45 else 0;bn+=7 if k==BB[-1] and co%2 and bn<38 else 0
                add(baj,s,(np.sin(2*np.pi*hz(bn)*w)+.35*np.sin(4*np.pi*hz(bn)*w)+.12*np.sin(6*np.pi*hz(bn)*w))*np.minimum(1,w/.008)*np.exp(-w*1.3)*np.clip((L/sr-w)/.03,0,1),1)
            if k in KB:
                add(bat,s,BOM,.95);i=int(s*sr);d=1-.3*np.exp(-np.arange(int(.3*sr))/sr*12);d=d[:n-i];duck[i:i+len(d)]*=d
            if k in(2,6):add(bat,s,CAJ,.42)
            add(bat,s,np.array([.8,1.1])[:,None]*PLA,.3 if k%2 else .48)
            if (vuelta%2==1 or z0>0) and s>a.entrada+4:
                for e0,mm,du in mel:
                    if e0==c%32:
                        L=int(min(du*cor,1.6,z1-s)*sr);w=np.arange(L)/sr;ph=np.cumsum(hz(74+raiz+mm-12)*(1+.005*np.sin(2*np.pi*5*w)*np.clip(w/.3,0,1))*(1-.03*np.exp(-w*25)))/sr
                        add(lead,s,(np.sin(2*np.pi*ph)+.3*np.sin(6*np.pi*ph)/1.5+.12*np.sin(10*np.pi*ph))*np.minimum(1,w/.02)*np.clip((L/sr-w)/.08,0,1)*np.exp(-w*.6),1)
ir=[f(r.normal(size=int(1.6*sr))*np.exp(-np.arange(int(1.6*sr))/sr*4),[250,5000],'bandpass') for _ in(0,1)];ir=[v/np.sqrt((v**2).sum()) for v in ir]
N=lambda x:x/(x.std()+1e-9)
A=N(arp);LD=lead/(abs(lead).max()+1e-9);B=baj/(abs(baj).max()+1e-9);mu=.105*A+.034*N(pad)+.17*LD
out=[]
for c in(0,1):
    w=mu[c]+.30*fftconvolve(mu[c],ir[c])[:n];d=int(1.5*cor*sr);ec=np.zeros(n);ec[d:]=.16*mu[1-c][:-d]
    out.append((f(f(w+ec,6500,'lowpass'),110,'highpass'))*duck+.17*B[c]*duck+.36*bat[c])
x=np.array(out)
if pa:x*=1-np.clip((t-pa[0]+.02)/.04,0,1)*(t<pa[1])
x*=np.clip(t/.02,0,1)*np.clip((a.dur-t)/1.2,0,1);x=np.tanh(x*1.15)/1.15;x*=.89/max(.89,abs(x).max())
wavfile.write(a.out,sr,(x.T*32767).astype(np.int16))
print(f'semilla={a.semilla} bpm={bpm:.0f} tono={raiz:+d} acordes={pr} bajo={BB} bombo={KB} melodia={[m[1] for m in mel]}')
