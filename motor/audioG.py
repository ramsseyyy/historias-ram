END=97.9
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

# colchon: oscuro hasta 63, calido 69.6-81.5, oscuro al final
men=[[38,45,50,53],[37,44,49,53],[34,41,46,53],[36,43,48,51]];cal_=[[50,57,62,66],[47,54,62,66],[43,55,59,62],[45,57,61,64]]
for i,t in enumerate(np.arange(0,END-1,5)):
    dulce=69.5<=t<79.5
    for q in (cal_[i%4] if dulce else men[i%4]):add(mus,t,pad(q,6.4),.05 if dulce else .045)
    if 25<t<62:add(mus,t,pad(men[i%4][3]+13,6.4),.012)
mel=[74,77,81,80,77,74,73,69]
for a,b,st,g in ((3.6,18,.62,.045),(63.4,67.4,.8,.05),(86.2,94.5,.78,.05)):
    for n,t in enumerate(np.arange(a,b,st)):caja(t,mel[n%8],g,-.35 if n%5==4 else 0)
for n,q in enumerate([74,78,81,86,85,81,78,81,83,81,78,74]):caja(72.0+n*.8,q,.085)
for a,b,st,g in ((0,9,.8,.5),(12.5,18.4,.75,.5),(23,29,.9,.4),(36.2,39.1,.62,.55),(40.4,46.4,.55,.65),(47.5,51,.5,.6),(83.4,94.4,.85,.5)):
    for t in np.arange(a,b,st):lat(t,g)
sube(7.2,10.1,.05);sube(24.4,27.0,.06,300,1100);sube(41.6,46.5,.06,300,1000);sube(49.0,51.9,.06);sube(81.6,83.6,.05,300,900)
fx+=.05*filt(no,120,600)*(.5+.5*np.sin(ti*.7))*(1-.7*seg(72,81))
fx+=.12*ns(250,1500)*(seg(0,18.6)+seg(33.9,50.9)+.8*seg(63.1,76.4))
fx+=.8*filt(no,30,140)*(seg(18.7,28)+1.6*seg(52,63,.1)+seg(83.4,86))
fx+=.12*ns(60,500)*seg(3.5,5.5,.2)
fx+=.10*filt(no,60,320)*seg(76.6,97,.5)*(.6+.4*np.sin(ti*1.9))
stab(.02,.1);aliento(1.1,.9,.16);boom(2.05,.8);bocina(3.9);bocina(4.7,.09,69);bocina(4.95,.09,64)
for t in np.arange(5.55,7.1,1/1.3):click(t,1.2);knock(t,.5)
for t in (9.0,9.25,9.5,9.75):whoosh(t,.3,.25);knock(t,.3)
stab(10.18,.13);aliento(12.0,.7,.16)
boom(15.0,.9)
n=int(1.6*sr);add(fx,15.0,filt(rng.standard_normal(n)*np.exp(-np.arange(n)/sr*2.4),3500,11000),.14)
for i in range(6):add(fx,15.05+i*.09,tone(96+i*2,.6,.002,9),.03)
crackle(16.6,1.9,.5,40);boom(18.7,.8)
for k in range(16):knock(19.0+k*.24+rng.random()*.05,.16)
boom(23.05,.6);whoosh(24.9,.6,.3);crujido(25.0,.5,.35);boom(27.12,1.2);stab(27.12,.09)
whoosh(29.3,.6,.25);boom(32.7,.9)
for i,z in enumerate((74,78,81,86)):add(fx,34.6+i*.09,tone(z,1.6,.004,2.4),.06)
aliento(35.9,1,.14);whoosh(39.2,.4,.3);boom(39.25,.8);boom(40.35,.6);aliento(41.3,1.3,.2);aliento(43.0,.9,.18)
whoosh(46.55,.4,.35);boom(46.65,1.1);aliento(47.7,.6,.1);boom(48.4,.5)
boom(50.98,1.1);stab(50.98,.08)
boom(52.1,2);crujido(52.1,1,.9);crujido(52.5,.8,.8);glass(52.15,.2);crackle(52.2,1.4,.9,60);roar(52.2,2,.4)
for k in range(11):knock(53.35+k*.17,.8);boom(53.35+k*.17,.25)
whoosh(55.2,.5,.55);knock(55.3,1);boom(55.3,1);roar(55.4,1.6,.3)
whoosh(56.9,1.2,.7);roar(56.8,2.6,.5);crackle(56.8,2.4,.7,70)
for t in (57.0,57.7,58.3):crujido(t,.6,.6)
stab(56.75,.11);roar(59.6,3.4,.4);whoosh(60.2,2.4,.7)
n=int(2.6*sr);x=np.arange(n)/sr;add(fx,60.3,np.sin(2*np.pi*np.cumsum(700*np.exp(-x*.7))/sr)*np.sin(np.pi*x/2.6)**1.2,.07)
boom(62.85,1.8);knock(62.85,1.2)
crackle(64.9,1.2,.2,12);boom(65.05,.4)
n=int(1.9*sr);x=np.arange(n)/sr;add(fx,67.55,filt(np.tanh(2*np.sin(2*np.pi*np.cumsum(62+30*np.exp(-x*1.2))/sr))+rng.standard_normal(n)*.5,50,700)*np.minimum(1,x*3)*np.minimum(1,(1.9-x)*4),.35)
crujido(69.0,.3,.4);knock(69.35,.9)
knock(69.6,1);whoosh(69.7,.5,.4)
for k in range(8):knock(69.7+k*.19,.45)
whoosh(72.1,.5,.2);boom(81.8,.5);crujido(82.2,.6,.4)
boom(83.6,1.1);stab(84.62,.17);boom(84.62,1.2);roar(84.7,1.4,.2)
boom(86.1,.6);boom(88.3,.8);aliento(88.35,.6,.2);whoosh(90.0,.7,.15);aliento(90.9,.5,.1)
crujido(92.6,.5,.35)
for t in (93.6,94.1):paso(t,.3)
stab(94.6,.12);boom(94.6,1);roar(95.2,2.4,.2)
for t in np.arange(95,97.6,.62):lat(t,.7)
ir=rng.standard_normal(int(1.8*sr))*np.exp(-np.arange(int(1.8*sr))/sr*3.6);ir/=np.sqrt((ir**2).sum())
mus=mus+.4*fftconvolve(mus,ir)[:N];fx=fx+.22*fftconvolve(fx,ir)[:N]
env=filt(np.abs(voz),None,4);duck=1-.45*np.clip(env/.05,0,1)
rms=lambda x:np.sqrt((x**2).mean());print(rms(voz),rms(mus),rms(fx))
mus*=.24*rms(voz)/rms(mus);mix=voz+duck*mus+(.5+.5*duck)*fx*.30
fade=np.clip((END-ti)/.25,0,1);mix*=fade;mix*=.89/max(.89,np.abs(mix).max())
wavfile.write('mixG.wav',sr,(mix*32767).astype(np.int16))
