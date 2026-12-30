END=129.1
O=0
import numpy as np,subprocess
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
sr=44100;N=int(END*sr);rng=np.random.default_rng(3)
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','audio/voz.mp3','-af','loudnorm=I=-16:TP=-2','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32)
voz=np.zeros(N);k0=int(O*sr);m0=min(N-k0,len(v));voz[k0:k0+m0]=v[:m0]
mus=np.zeros(N);fx=np.zeros(N)
f=lambda m:440*2**((m-69)/12)
def filt(x,lo=None,hi=None):
    if hi:x=sosfilt(butter(2,hi,'low',fs=sr,output='sos'),x)
    if lo:x=sosfilt(butter(2,lo,'high',fs=sr,output='sos'),x)
    return x
def add(b,t,x,g):
    i=int(t*sr);x=x[:max(0,N-i)];b[i:i+len(x)]+=g*x
def tone(m,d,a=.01,r=2.,harm=(1,.35,.12)):
    t=np.arange(int(d*sr))/sr;return sum(h*np.sin(2*np.pi*f(m)*(k+1)*t) for k,h in enumerate(harm))*np.minimum(1,t/a)*np.exp(-t*r)
def pad(m,d):
    t=np.arange(int(d*sr))/sr;x=sum(np.sin(2*np.pi*f(m)*(1+q)*t+q*999) for q in(-.003,0,.0035))+.3*np.sin(4*np.pi*f(m)*t);return x*np.clip(t/1.2,0,1)*np.clip((d-t)/1.2,0,1)



no=rng.standard_normal(N);ti=np.arange(N)/sr
def seg(a,b,r=.3):return np.clip((ti-a)/r,0,1)*np.clip((b-ti)/r,0,1)
ns=lambda lo,hi:filt(rng.standard_normal(N),lo,hi)
def caja(t,q,g,d=0):add(mus,t,tone(q+d,1.9,.003,3,(1,.12,.4,.1)),g)
def lat(t,g):
    x=np.arange(int(.3*sr))/sr;y=np.sin(2*np.pi*(52*x+5*(1-np.exp(-x*30))))*np.exp(-x*16);add(fx,t,y,g);add(fx,t+.21,y,g*.7)
def sube(a,b,g,f0=520,f1=1100):
    n=int((b-a)*sr);x=np.arange(n)/n;y=0
    for dd in (1,1.06,1.5,1.59):
        fr=(f0+(f1-f0)*x**2)*dd*(1+.004*np.sin(np.arange(n)/sr*38+dd*9));y=y+np.tanh(1.5*np.sin(2*np.pi*np.cumsum(fr)/sr))
    add(fx,a,filt(y,300,3500)*x**1.6*np.minimum(1,(1-x)*40),g)
def whoosh(t,d=.5,g=.25):
    n=int(d*sr);x=rng.standard_normal(n)*np.hanning(n);add(fx,t-d*.6,filt(x,500,3000),g)
def boom(t,g=.6):
    x=np.arange(int(1.8*sr))/sr;add(fx,t,np.sin(2*np.pi*(42*x+18*(1-np.exp(-x*9))/3))*np.exp(-x*2.6),g)
def knock(t,g=.7):
    x=np.arange(int(.25*sr))/sr;add(fx,t,(np.sin(2*np.pi*150*x)+.5*np.sin(2*np.pi*410*x))*np.exp(-x*32)+.25*rng.standard_normal(len(x))*np.exp(-x*90),g)
def crackle(t,d,g,nn):
    for k in range(nn):
        n=int(.09*sr);add(fx,t+rng.random()*d,filt(rng.standard_normal(n)*np.exp(-np.arange(n)/sr*60),1200,7000),g*(.4+rng.random()))
def glass(t,g=.5):
    n=int(.9*sr);x=np.arange(n)/sr;add(fx,t,filt(rng.standard_normal(n)*np.exp(-x*9),1500,12000),g)
    for k in range(34):
        q=np.arange(int(.35*sr))/sr;add(fx,t+rng.random()**2*1.1,np.sin(2*np.pi*(1800+rng.random()*4200)*q)*np.exp(-q*22),g*.16)
def roar(t,d=2.2,g=.5):
    x=np.arange(int(d*sr))/sr;f0=46+16*np.sin(np.pi*np.clip(x/d,0,1));y=np.tanh(3*np.sin(2*np.pi*np.cumsum(f0)/sr)*(1+.6*np.sin(2*np.pi*23*x)))+.7*filt(rng.standard_normal(len(x)),80,700)*3;add(fx,t,filt(y,40,900)*np.sin(np.pi*np.clip(x/d,0,1))**.6,g)
def buzz(a,b,s,g=.05):
    x=seg(a,b,.01)*np.sign(np.sin(2*np.pi*120*ti));k=np.array([1 if (np.sin((j+s)*127.1)*43758.5)%1>.55 else .1 for j in range(int(END*14)+28)]);return filt(x*k[(ti*14).astype(int)],300,2800)*g

def stab(t,g=.16):
    n=int(1.5*sr);x=np.arange(n)/sr;y=0
    for q in (74,75,80,81,87):y=y+np.tanh(2*np.sin(2*np.pi*f(q)*x*(1+.004*np.sin(x*40))))
    add(fx,t,filt(y,300,4500)*np.exp(-x*3.2),g);boom(t,1.1)
def crujido(t,d=.45,g=.3):
    n=int(d*sr);x=np.arange(n)/sr;fr=95+70*np.sin(np.pi*x/d)+18*np.sin(x*31);p=(np.cumsum(fr)/sr)%1;y=np.exp(-p*14)*np.sin(p*60);add(fx,t,filt(y,220,3200)*np.sin(np.pi*x/d)**.5,g)
def paso(t,g=1):
    boom(t,g*.8);knock(t,g*.6);crujido(t+.03,.5,.5*g)
def vibra(t,d=.32,g=.2):
    n=int(d*sr);x=np.arange(n)/sr;y=np.sign(np.sin(2*np.pi*165*x))*(.6+.4*np.sign(np.sin(2*np.pi*27*x)));add(fx,t,filt(y,120,2200)*np.minimum(1,(d-x)*60),g)
def click(t,g=.6):
    n=int(.04*sr);add(fx,t,filt(rng.standard_normal(n)*np.exp(-np.arange(n)/sr*160),1200,9000),g)
def aliento(t,d=.9,g=.16):
    n=int(d*sr);add(fx,t,filt(rng.standard_normal(n)*np.hanning(n),500,2600),g)
def bocina(t,g=.12,q=66):
    for z in (q,q+4):add(fx,t,filt(np.tanh(3*tone(z,.42,.01,.4,(1,.6,.5,.3))),300,3000),g)

# musica dreamcore original (musica_terror.py, semilla mama-esta-abajo-7)
MU=wavfile.read('musica7.wav')[1].astype(float)/32767;MU=np.pad(MU,(0,max(0,N-len(MU))))[:N]
MU*=1-.92*seg(57.7,58.6,.08);MU*=1-.85*seg(73.3,74.0,.06);MU*=1-seg(102.3,103.3,.08);MU*=1-.85*seg(123.6,124.15,.06)
fx+=.05*filt(no,120,600)*(.5+.5*np.sin(ti*.7))*(1-seg(57.5,58.7,.05))*(1-seg(102.2,103.35,.05))
abajo=sum(seg(x,y,.15) for x,y in ((10.4,12.6),(34.1,35.8),(37.5,40),(79,82),(113.8,115),(122.9,124.1)))
fx+=.75*filt(no,40,220)*abajo
def nino(t,q):
    for i,z in enumerate(q):add(fx,t+i*.13,tone(z,1.5,.004,2.4),.055)
def pasos(t0,n,g=.3):
    for i in range(n):knock(t0+i*.42,g)
def tecla(t,n,d=.07,g=.35):
    for i in range(n):click(t+i*d+rng.random()*.02,g)
def msg(t,g=.1):add(fx,t,tone(83,.22,.003,14),g);add(fx,t+.07,tone(88,.3,.003,12),g)
def voces(t,d,g):
    n=int(d*sr);x=np.arange(n)/sr;y=0
    for q in (45,46.1,51.2):y=y+np.tanh(2*np.sin(2*np.pi*f(q)*x+2*np.sin(x*17+q)))
    add(fx,t,filt(y,90,1400)*np.sin(np.pi*x/d)**.7,g)
stab(.03,.1);boom(.03,1.5);voces(0,1.7,.12);boom(1.65,1.8);stab(1.65,.12);boom(2.7,.5)
aliento(4.9,.6,.14);whoosh(6.65,.4,.2)
for t in np.arange(6.8,12.4,.82):lat(t,.65)
boom(9.0,.6);whoosh(10.5,1.6,.6);crujido(10.4,.8,.7);boom(10.5,1.3);boom(12.62,.7)
boom(13.95,1.1);crujido(14.1,.6,.4);voces(15.2,2.6,.1);boom(16.4,1);stab(17.92,.08);boom(17.92,1.5);voces(17.9,1.6,.14)
boom(19.6,.5);boom(21.52,.9);lat(22.1,.6);lat(22.95,.6);boom(23.72,1.1);roar(23.7,1.8,.13)
whoosh(25.6,.4,.25);click(26.92,.6);add(fx,26.95,tone(86,.25,.003,14),.07);nino(28.85,(75,74));click(29.62,.5)
sube(31.6,33.25,.03);boom(33.3,1);nino(33.35,(78,81,86,90))
voces(34.15,1.6,.13);boom(34.15,1.1);nino(35.85,(74,78,81,86,90,93));whoosh(37.52,.5,.35);boom(37.6,.9);roar(38.0,1.6,.12)
tecla(40.05,18,.085);click(41.72,.7);msg(41.72,.08);click(42.72,.7);msg(42.72,.08)
vibra(43.98,.35,.26);vibra(44.55,.35,.24)
for t in np.arange(45.3,51,.95):lat(t,.5)
boom(48.15,.6);crujido(49.4,.8,.4);boom(51.2,.9)
crujido(52.2,1.6,.5);boom(52.2,.9);boom(53.5,1);aliento(54.2,.5,.14)
lat(56.45,.9);lat(57.15,.95)
boom(58.65,.8);whoosh(60.42,.3,.2);boom(60.42,.6)
for t in np.arange(61.2,62.8,.5):click(t,.8)
crujido(62.95,1.2,.8);boom(64.55,.6);aliento(64.7,.5,.12);boom(65.75,.8);voces(65.8,2.3,.09)
boom(68.35,.6);boom(69.42,1);sube(71.0,73.2,.028)
stab(73.98,.1);boom(73.98,1.5);boom(74.75,.6)
crujido(75.9,.8,1.1);boom(76.0,1.9);knock(76.0,1);glass(76.05,.1);crackle(76.0,1.3,.9,50)
roar(77.4,1.7,.3);boom(77.45,1.6);stab(77.45,.08)
for t in (79.05,79.9,80.75):whoosh(t+.3,.8,.5);boom(t,1.2)
boom(81.9,1.0);nino(82.05,(74,78));boom(84.3,.9);pasos(84.5,3,.2);boom(86.12,.9);crackle(86.2,.8,.3,14)
nino(88.65,(74,78,81));nino(93.0,(78,81,86,90));nino(95.2,(81,86))
whoosh(96.72,.5,.2);tecla(98.4,18,.09);click(100.22,.7);msg(100.22,.08)
click(102.0,.4);click(103.32,.6);msg(103.32,.1);msg(104.62,.1);msg(105.82,.1);boom(105.86,1.9);stab(105.88,.12)
crackle(107.7,1.8,.35,22);boom(107.68,.9);voces(109.9,2.0,.15);stab(109.9,.12);boom(109.9,1.7)
aliento(112.0,1.6,.16);boom(112.0,.6);boom(113.8,1.0);crackle(114,.8,.2,10)
vibra(115.05,.4,.26);vibra(115.85,.4,.26);click(116.75,.5);boom(118.25,.7);lat(119.3,.8);lat(120.1,.8)
whoosh(121.6,1.2,.55);boom(122.2,.7);boom(122.95,1.5);voces(122.95,1.2,.12)
msg(124.12,.1);boom(124.15,1.9);stab(124.17,.09);voces(124.3,2.2,.09);stab(126.5,.12);boom(126.52,1.6)
ir=rng.standard_normal(int(1.8*sr))*np.exp(-np.arange(int(1.8*sr))/sr*3.6);ir/=np.sqrt((ir**2).sum())
mus=MU;fx=fx+.22*fftconvolve(fx,ir)[:N]
fx*=1-.4*seg(73.9,77.3,.05)-.35*seg(107.6,111.8,.1)-.2*seg(0,2.6,.05);env=filt(np.abs(voz),None,4);duck=1-.3*np.clip(env/.05,0,1)
rms=lambda x:np.sqrt((x**2).mean());print(rms(voz),rms(mus),rms(fx))
mus=mus*(.36*rms(voz)/rms(MU[:int(60*sr)]));mix=voz+duck*mus+(.5+.5*duck)*fx*.22
fade=np.clip((END-ti)/.25,0,1);mix*=fade;mix*=.89/max(.89,np.abs(mix).max())
wavfile.write('mixM7.wav',sr,(mix*32767).astype(np.int16))

A=lambda q,a,b:rms(q[int(a*sr):int(b*sr)])
for a,b in((0,5),(5.2,6.4),(6.7,12.5),(18,19.4),(23.8,31),(34,39.6),(44,48),(58.6,60.2),(61,68),(71,74),(74,74.7),(76,81.8),(88.6,92.7),(103.3,107.4),(108,112),(115,123.7),(124.1,126.4)):print(a,round(20*np.log10(A(voz,a,b)/A((duck*mus+(.5+.5*duck)*fx*.22),a,b)),1),'dB')
