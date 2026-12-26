END=105.55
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

# musica dreamcore original (musica_terror.py, semilla mama-esta-abajo-4)
MU=wavfile.read('musica.wav')[1].astype(float)/32767;MU=np.pad(MU,(0,max(0,N-len(MU))))[:N]
fx+=.05*filt(no,120,600)*(.5+.5*np.sin(ti*.7))*(1-seg(66.8,69.5,.1))
fx+=.8*filt(no,30,140)*(seg(0,2.8)+seg(12.3,19)+1.6*seg(73.9,83.6,.1))
fx+=.7*filt(no,40,220)*seg(83.6,91.6)+.7*filt(no,40,220)*seg(94.7,98.9)+.8*filt(no,40,220)*seg(100.1,105.4)
stab(.02,.12);boom(.02,.8);paso(1.0,.6);paso(1.9,.6)
boom(4.97,1.1);stab(6.3,.09);boom(6.3,1);aliento(9.0,.7,.12)
sube(10.6,14.2,.045,280,900)
for t,g in ((13.5,.8),(14.32,1.1),(15.22,1.25),(16.12,1.5)):paso(t,g)
crujido(17.05,1.0,.6);crujido(17.8,.9,.5);knock(18.75,.5)
stab(19.1,.13);whoosh(20.1,.35,.2);whoosh(21.25,.35,.2);crackle(22.3,2.2,.5,46)
boom(24.72,.9);whoosh(26.0,.4,.25)
aliento(27.9,1.0,.14);aliento(30.6,.6,.12)
boom(33.3,1.3);roar(33.35,1.6,.3)
for i,z in enumerate((74,77,81)):add(fx,36.0+i*.16,tone(z,1.8,.004,2.0),.05)
whoosh(38.65,.6,.22);boom(38.7,.7);whoosh(41.5,.4,.25);knock(41.95,.5)
aliento(46.95,.4,.1);whoosh(47.7,.4,.18)
for t in (48.8,49.15,49.5,49.85):knock(t,.35)
aliento(50.4,1.2,.24);boom(51.8,.9)
for t in np.arange(53.2,56.4,.72):lat(t,.7)
stab(55.35,.12);crujido(56.6,.6,.35);whoosh(57.6,.7,.22);knock(58.2,.4);boom(59.0,.7);boom(61.95,.8)
boom(64.1,1.5);whoosh(64.15,.4,.3)
boom(69.5,1.3);stab(69.5,.08)
for i,z in enumerate((74,78,81,86)):add(fx,69.95+i*.12,tone(z,1.6,.004,2.4),.05)
whoosh(72.6,.35,.25);boom(72.6,.6)
boom(74.2,2);crujido(74.2,1,.9);crujido(74.5,.8,.8);glass(74.25,.2);crackle(74.3,1.4,.9,60);roar(74.3,1.6,.4)
whoosh(75.6,.5,.5);boom(75.75,1.4);stab(75.75,.09);crackle(75.8,1.6,.5,30)
for k in range(8):knock(77.95+k*.165,.7)
aliento(79.3,.8,.12);whoosh(79.6,.5,.3);crujido(80.1,.6,.3);whoosh(80.9,.5,.4);crackle(80.9,1.3,.8,44)
whoosh(82.2,1.5,.7);n=int(1.5*sr);x=np.arange(n)/sr;add(fx,82.15,np.sin(2*np.pi*np.cumsum(720*np.exp(-x*.9))/sr)*np.sin(np.pi*x/1.5)**1.2,.06)
boom(83.65,2);knock(83.65,1.2);aliento(85.0,.7,.2)
for t in (84.4,86.6,88.7,90.9,95.6,97.9):add(fx,t,tone(93,.5,.002,12),.05)
boom(91.7,.6);boom(93.8,1.3);stab(93.8,.13)
boom(96.9,.6);aliento(98.1,.6,.12);boom(99.0,.7)
stab(100.12,.13);boom(100.12,1.3);roar(100.2,1.8,.3)
stab(102.25,.1);boom(102.25,1)
ir=rng.standard_normal(int(1.8*sr))*np.exp(-np.arange(int(1.8*sr))/sr*3.6);ir/=np.sqrt((ir**2).sum())
mus=MU;fx*=1-.5*seg(74.0,75.1,.12);fx=fx+.22*fftconvolve(fx,ir)[:N]
env=filt(np.abs(voz),None,4);duck=1-.3*np.clip(env/.05,0,1)
rms=lambda x:np.sqrt((x**2).mean());print(rms(voz),rms(mus),rms(fx))
mus=mus*(.36*rms(voz)/rms(MU[:int(60*sr)]));mix=voz+duck*mus+(.5+.5*duck)*fx*.22
fade=np.clip((END-ti)/.25,0,1);mix*=fade;mix*=.89/max(.89,np.abs(mix).max())
wavfile.write('mixH.wav',sr,(mix*32767).astype(np.int16))

A=lambda q,a,b:rms(q[int(a*sr):int(b*sr)])
for a,b in((0,2.6),(12.4,14),(36,38),(68.8,69.3),(69.9,71),(70,73.3),(74,75),(75.3,80),(85.8,89),(100.2,101.8)):print(a,round(20*np.log10(A(voz,a,b)/A((duck*mus+(.5+.5*duck)*fx*.22),a,b)),1),'dB')
