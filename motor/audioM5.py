END=129.65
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

# musica dreamcore original (musica_terror.py, semilla mama-esta-abajo-5)
MU=wavfile.read('musica5.wav')[1].astype(float)/32767;MU=np.pad(MU,(0,max(0,N-len(MU))))[:N]
fx+=.05*filt(no,120,600)*(.5+.5*np.sin(ti*.7))*(1-seg(102.8,105.4,.1))*(1-seg(74.4,77.2,.1))
abajo=sum(seg(x,y,.15) for x,y in ((5.8,10.7),(13.3,17.9),(19.9,30.6),(32.95,34.7),(37.75,46.7),(53.1,60.9),(70.4,74.6),(77.3,79.5),(84.95,102.2),(111.6,126.4)))
fx+=.75*filt(no,40,220)*abajo+.8*filt(no,30,140)*seg(120.5,126.4)
KN=np.zeros(N)
def toc(t,g=1.,lp=None):
    x=np.arange(int(.35*sr))/sr;y=(np.sin(2*np.pi*128*x)+.6*np.sin(2*np.pi*310*x)+.25*np.sin(2*np.pi*720*x))*np.exp(-x*24)+.35*rng.standard_normal(len(x))*np.exp(-x*110)
    if lp:y=filt(y,None,lp)
    add(KN,t,y,g)
for t in (49.8,50.15,50.75):toc(t,.6)
for t in (59.35,59.7,60.35):toc(t,1);crackle(t,.6,.3,8)
for t in (75.5,75.88,76.55):toc(t,1.15,1500);crackle(t,.7,.45,12)
for t in (98.8,99.15,99.8):toc(t,.6,900)
whoosh(.4,.5,.1);aliento(1.6,.6,.1);boom(4.65,.7);stab(5.12,.13);boom(5.85,1.2);whoosh(6.7,.6,.3)
crujido(7.4,.8,.3);boom(9.6,.6);stab(10.72,.1);boom(10.75,1.4);crujido(10.8,1,.6);whoosh(11.8,.8,.35)
stab(14.05,.12);knock(14.1,.4);aliento(15.7,.8,.15);boom(18.4,.8);boom(19.95,1)
crackle(21.1,1.6,.4,24)
for i,z in enumerate((86,90,93)):add(fx,22.9+i*.1,tone(z,1.3,.003,3),.04)
aliento(26.3,.7,.12);crujido(28.9,1.1,.4);boom(33,1.2);whoosh(34.7,.35,.2);whoosh(36.1,.35,.2);stab(37.08,.12)
for t in np.arange(37.9,41.4,.78):lat(t,.65)
aliento(41.65,.6,.12);boom(44.25,1.1)
for i,z in enumerate((74,78,81,86)):add(fx,46.75+i*.14,tone(z,1.7,.004,2.2),.05)
for i,z in enumerate((78,81,86)):add(fx,52.0+i*.14,tone(z,1.8,.004,2.0),.05)
boom(53.15,.7)
for t in np.arange(55.2,57.0,.42):crackle(t,.35,.55,14);knock(t,.22)
boom(61.0,.9);aliento(63.25,.5,.12);boom(65.7,.5);click(69.75,.9);boom(69.85,1.1);aliento(70.5,.8,.14)
crujido(71.7,.4,.4);whoosh(72.3,1.1,.6);boom(72.75,1.6);crackle(72.75,.9,.6,30)
boom(77.35,.8)
for i,z in enumerate((74,78,81,86,90)):add(fx,78.45+i*.1,tone(z,1.5,.004,2.4),.055)
for t in np.arange(82.6,83.9,.6):lat(t,.7)
stab(83.85,.14);boom(83.85,1)
crujido(85.1,.7,1.0);boom(85.32,1.7);knock(85.35,1);glass(85.35,.12);crackle(85.35,1.2,.8,40);whoosh(86.8,.6,.4);knock(87.5,.9);boom(87.5,1.2)
aliento(91.1,.8,.12);boom(92.8,.6);boom(95.15,1.2);boom(97.78,1);stab(97.78,.08)
crujido(101.3,.7,.35);boom(101.7,.7)
boom(104.36,.45);stab(105.45,.15);boom(105.45,1.7);roar(105.45,1.3,.3)
boom(107.35,1.1);whoosh(108.9,.5,.25);boom(110.4,1)
aliento(111.8,.6,.14);crackle(114.9,2.2,.7,50);boom(116.1,1.1)
boom(117.25,1.3);boom(119.05,1.3);roar(119.1,1.3,.25)
stab(121.0,.12);boom(121.0,1.4);crujido(121.05,.7,.5);boom(122.3,1.1);crujido(122.4,.6,.5);crackle(122.4,1,.5,20)
crujido(123.7,1.6,.5);boom(125.3,1.2);stab(126.42,.12);boom(126.42,1.3)
ir=rng.standard_normal(int(1.8*sr))*np.exp(-np.arange(int(1.8*sr))/sr*3.6);ir/=np.sqrt((ir**2).sum())
mus=MU;fx=fx+.22*fftconvolve(fx,ir)[:N]
env=filt(np.abs(voz),None,4);duck=1-.3*np.clip(env/.05,0,1)
rms=lambda x:np.sqrt((x**2).mean());print(rms(voz),rms(mus),rms(fx))
mus=mus*(.36*rms(voz)/rms(MU[:int(60*sr)]));KN=KN+.3*fftconvolve(KN,ir)[:N];KN*=.55/np.abs(KN).max();mix=voz+duck*mus+(.5+.5*duck)*fx*.22+KN
fade=np.clip((END-ti)/.25,0,1);mix*=fade;mix*=.89/max(.89,np.abs(mix).max())
wavfile.write('mixM5.wav',sr,(mix*32767).astype(np.int16))

A=lambda q,a,b:rms(q[int(a*sr):int(b*sr)])
for a,b in((0,2.7),(2.9,4.3),(11,13),(16,19),(37.8,41),(41.8,43.8),(63.4,65.2),(85,88),(95.3,97.5),(104.4,105.3),(106,111),(112,116.8),(117.3,120),(120.6,126)):print(a,round(20*np.log10(A(voz,a,b)/A((duck*mus+(.5+.5*duck)*fx*.22),a,b)),1),'dB')
