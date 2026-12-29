END=128.1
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

# musica dreamcore original (musica_terror.py, semilla mama-esta-abajo-6)
MU=wavfile.read('musica6.wav')[1].astype(float)/32767;MU=np.pad(MU,(0,max(0,N-len(MU))))[:N]
MU*=1-seg(98.45,99.7,.06);MU*=1-.9*seg(121.75,122.55,.1)
fx+=.05*filt(no,120,600)*(.5+.5*np.sin(ti*.7))*(1-seg(98.45,99.7,.05))*(1-seg(76.9,78.3,.1))
abajo=sum(seg(x,y,.15) for x,y in ((0,12.5),(17.05,18.2),(20.1,34.6),(48.9,56.9),(79.6,81.9),(106.2,115.1)))
fx+=.75*filt(no,40,220)*abajo
KN=np.zeros(N)
def toc(t,g=1.,lp=None):
    x=np.arange(int(.35*sr))/sr;y=(np.sin(2*np.pi*128*x)+.6*np.sin(2*np.pi*310*x)+.25*np.sin(2*np.pi*720*x))*np.exp(-x*24)+.35*rng.standard_normal(len(x))*np.exp(-x*110)
    if lp:y=filt(y,None,lp)
    add(KN,t,y,g)
for t in (95.7,96.08,96.62):toc(t,.75,1500)
def nino(t,q):
    for i,z in enumerate(q):add(fx,t+i*.13,tone(z,1.5,.004,2.4),.055)
def pasos(t0,n,g=.3):
    for i in range(n):knock(t0+i*.42,g)
stab(.05,.1);boom(.05,1.5);crujido(.3,.9,.7);crackle(0,3.6,.5,40);whoosh(1.85,.5,.35);boom(1.95,1.2);crujido(2.2,.9,.6);stab(4.0,.1);boom(4.0,1)
crujido(5.6,.6,.4);boom(6.95,.6);boom(8.85,1.1);whoosh(8.8,.4,.3);crujido(10.8,1.2,.6)
for t in np.arange(12.6,19.8,.82):lat(t,.6)
boom(14.45,.6);boom(17.05,1);stab(18.2,.12);boom(18.2,1.4);crackle(21.45,2.3,.6,45);boom(23.85,.5);aliento(25.7,.9,.14);boom(27.4,.6);aliento(28.4,.6,.12)
boom(31.05,1.3);stab(31.05,.08);whoosh(32.45,.5,.25)
nino(32.7,(78,81,86));nino(34.7,(74,78,81,86,90))
boom(36.25,1.2);crujido(36.4,1.4,.6);lat(37.4,.8);lat(38.2,.8);boom(39.1,.8)
crujido(40.6,.7,1);boom(40.7,1.7);crackle(40.7,1.1,.7,34);knock(40.7,.9);whoosh(41.0,.6,.4)
boom(41.85,.5);whoosh(43.6,.4,.2)
for t in np.arange(45.7,48.8,.44):crackle(t,.3,.5,12);knock(t,.2)
nino(49.0,(74,78,81));boom(50.2,.6);boom(52.45,.8)
crujido(54.5,1,.9);boom(54.6,1.2);whoosh(55.7,1.1,.6);boom(56.95,1.5);knock(56.95,.9);crackle(56.95,.8,.7,26)
crujido(58.2,.8,.6);boom(58.4,1.1);crujido(59.7,1.5,.9);boom(61.42,1.6);knock(61.42,.8);paso(62.3,.6)
boom(63.05,.8)
for t in (64.5,67.0,72.9):aliento(t,1.0,.12)
boom(66.1,.5);boom(68.28,.7);aliento(68.5,.5,.12);boom(70.55,.9);nino(72.5,(81,86));pasos(73.6,4,.22);aliento(74.9,.5,.1)
boom(77.3,.6)
crujido(78.2,.7,1.1);boom(78.36,1.9);roar(78.4,1.6,.35);knock(78.4,1);glass(78.45,.1);crackle(78.4,1.4,.9,55);whoosh(79.7,1.4,.6);boom(80.9,1.5)
nino(82.1,(74,78,81,86,90));nino(86.1,(78,81,86));crackle(84.6,.6,.12,8);crackle(86.6,1.6,.12,14)
vibra(88.75,.4,.24);vibra(89.45,.4,.24);click(90.4,.6);add(fx,92.1,tone(86,.25,.003,14),.08)
boom(95.65,.5);click(98.35,.6)
boom(99.75,1.9);stab(99.75,.13);boom(102.45,1.1);boom(105.12,1);lat(105.3,.9);lat(105.95,.9)
roar(106.25,1.6,.18);boom(106.25,1.3);stab(108.95,.13);boom(108.95,1.6);boom(109.8,.6);aliento(110.4,.7,.14);boom(111.3,.9)
whoosh(113.5,1.3,.6);boom(114.75,1.6);crujido(114.4,.6,.5)
crujido(115.2,1.4,.4);lat(116.0,.8);boom(116.8,.9);boom(118.8,1.0);stab(120.5,.08);boom(120.5,1.3);boom(121.2,1)
boom(122.32,1.7);roar(122.4,2.2,.2);stab(124.77,.13);boom(124.77,1.6)
ir=rng.standard_normal(int(1.8*sr))*np.exp(-np.arange(int(1.8*sr))/sr*3.6);ir/=np.sqrt((ir**2).sum())
mus=MU;fx=fx+.22*fftconvolve(fx,ir)[:N]
env=filt(np.abs(voz),None,4);duck=1-.3*np.clip(env/.05,0,1)
rms=lambda x:np.sqrt((x**2).mean());print(rms(voz),rms(mus),rms(fx))
mus=mus*(.36*rms(voz)/rms(MU[:int(60*sr)]));KN=KN+.3*fftconvolve(KN,ir)[:N];KN*=.55/np.abs(KN).max();mix=voz+duck*mus+(.5+.5*duck)*fx*.22+KN
fade=np.clip((END-ti)/.25,0,1);mix*=fade;mix*=.89/max(.89,np.abs(mix).max())
wavfile.write('mixM6.wav',sr,(mix*32767).astype(np.int16))

A=lambda q,a,b:rms(q[int(a*sr):int(b*sr)])
for a,b in((0,5.4),(5.6,10.5),(12.6,19.8),(29.3,30.6),(34.7,41),(45.7,49.8),(50.4,54.3),(56.9,62.8),(78.4,81.8),(82,87.9),(92.4,98.3),(99.8,105),(106,114.9),(118.8,121.7),(122.6,124.8)):print(a,round(20*np.log10(A(voz,a,b)/A((duck*mus+(.5+.5*duck)*fx*.22+KN),a,b)),1),'dB')
