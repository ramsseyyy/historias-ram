"""Version propia de La cucaracha (melodia tradicional, dominio publico), sintetizada desde cero.
Uso: python3 cucaracha.py  -> cuca_fondo.wav, cuca_golpe.wav, cuca_bebe.wav, cuca_fiesta.wav, cuca_tiempos.json
fondo = tranquila, se puede repetir en bucle | golpe = "me-nea-tu-CHA-pa" (5 notas) | bebe = estrofa completa | fiesta = con todo"""
import numpy as np,json
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
sr=44100;rng=np.random.default_rng(7);f=lambda m:440*2**((m-69)/12)
# (nota midi, corcheas)
MEL=[(60,1),(60,1),(60,1),(65,3),(69,2),(60,1),(60,1),(60,1),(65,3),(69,5),(65,2),(65,2),(64,1),(64,1),(62,1),(62,1),(60,5),
(60,1),(60,1),(60,1),(64,3),(67,2),(60,1),(60,1),(60,1),(64,3),(67,5),(72,2),(74,2),(72,1),(70,1),(69,1),(67,1),(65,5)]
SIL='Me nea tu cha pa me nea tu cha pa que la puer ta sea to ró da lea laiz quier da da lea laiz quier da y to doel pue blo sa lió'.split()
ACO=['F','F','F','C','C','C','C','F'];TR={'F':(41,[65,69,72]),'C':(36,[64,67,70])}
def env(t,d,a,r):return np.minimum(1,t/a)*np.exp(-t*r)*np.clip((d-t)/.02,0,1)
def nota(m,d,k):
    t=np.arange(int(d*sr))/sr;w=2*np.pi*f(m)*t
    if k=='pizz':return (np.sin(w)+.4*np.sin(2*w)+.15*np.sin(3*w))*env(t,d,.004,9)
    if k=='marimba':return (np.sin(w)+.35*np.sin(4*w)*np.exp(-t*18))*env(t,d,.003,5)
    if k=='tromp':
        v=.012*np.sin(2*np.pi*5.5*t)*np.clip(t/.2,0,1);b=min(1,.0+1)
        return sum(np.sin(h*(w+v*8))*(.8**h)*(1-np.exp(-t*(60/h))) for h in range(1,9))*env(t,d,.015,1.2)*.7
    if k=='bajo':return (np.sin(w)+.5*np.sin(2*w)+.2*np.sin(3*w))*env(t,d,.006,5)
def ruido(d,lo,hi,r):
    t=np.arange(int(d*sr))/sr;return sosfilt(butter(2,[lo,hi],'band',fs=sr,output='sos'),rng.standard_normal(len(t)))*np.exp(-t*r)
def bombo():
    t=np.arange(int(.25*sr))/sr;return np.sin(2*np.pi*(50*t+70*(1-np.exp(-t*30))/30))*np.exp(-t*14)
def tema(bpm,lead,nivel,notas=None,tr=0):
    e=30/bpm;ns=MEL[:notas] if notas else MEL;tot=sum(d for _,d in ns);N=int((tot*e+.5)*sr);b=np.zeros((N,2));T=[]
    def put(x,t,g,p=0):
        i=int(max(0,t)*sr);x=x[:N-i];b[i:i+len(x),0]+=x*g*(1-max(0,p));b[i:i+len(x),1]+=x*g*(1+min(0,p))
    c=0
    for m,d in ns:
        L=d*e*.95;T.append((round(c*e,3),round((c+d)*e,3)))
        for k,g,o,p in lead:put(nota(m+o+tr,L,k),c*e,g,p)
        c+=d
    for q in range(tot):                      # compas: la anacrusa dura 3 corcheas
        r=q-3
        if r<0 and not notas:
            if nivel>1:put(ruido(.05,2000,9000,60),q*e,.12)
            continue
        ba,ch=TR[ACO[(max(r,0)//8)%8]];s=r%8
        if s%4==0 and r>=0:put(nota((ba if s==0 else ba+7 if ba==36 else ba-5)+tr,e*1.8,'bajo'),q*e,.34)
        if s%2==1:
            for j,m in enumerate(ch):put(nota(m-12+tr,e*.7,'pizz'),q*e,.10,(-.4,0,.4)[j])
        if nivel>=1:put(ruido(.05,5000,12000,70),q*e,.10 if s%2 else .05,.3)
        if nivel>=2:
            if s%4==0:put(bombo(),q*e,.75)
            if s%4==2:put(ruido(.16,900,7000,24),q*e,.42)
    return b,T
def guarda(n,b,p):
    b=np.tanh(b/np.abs(b).max()*1.3);b*=p/np.abs(b).max();wavfile.write(n,sr,(b*32767).astype(np.int16));print(n,round(len(b)/sr,2),'s')
if __name__=='__main__':
    a,_=tema(150,[('pizz',.32,0,-.1)],1);guarda('cuca_fondo.wav',a,.45)
    g,tg=tema(190,[('tromp',.30,0,-.2),('marimba',.3,12,.2)],2,5);guarda('cuca_golpe.wav',g,.9)
    c,tb=tema(190,[('marimba',.34,12,.1),('pizz',.25,0,-.1)],2);guarda('cuca_bebe.wav',c,.8)
    h,tf=tema(200,[('tromp',.28,0,-.25),('tromp',.17,4,.25),('marimba',.25,12,0)],2,tr=2);guarda('cuca_fiesta.wav',h,.92)
    assert len(SIL)==len(MEL),(len(SIL),len(MEL))
    json.dump(dict(golpe=tg,bebe=[[s,*t] for s,t in zip(SIL,tb)],fiesta=tf),open('cuca_tiempos.json','w'),ensure_ascii=False)
