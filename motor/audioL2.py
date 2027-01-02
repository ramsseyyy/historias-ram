END=126.5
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

# musica dreamcore original (musica_terror.py, semilla la-llorona-2)
MU=wavfile.read('musicaL2.wav')[1].astype(float)/32767;MU=np.pad(MU,(0,max(0,N-len(MU))))[:N]
MU*=1-.5*seg(77.5,85,.05);MU*=1-.8*seg(35.3,38.0,.2);MU*=1-.7*seg(60.8,63.6,.2);MU*=1-.9*seg(85.0,88.7,.1)
CA=sum(seg(x,y,.2) for x,y in ((2.84,3.95),(8.98,10.5),(22.2,27.0),(36.7,38.1),(53.1,54.0),(59.3,62.5),(79,79.9),(92.1,93.8),(106.5,107.9),(110.9,118.6),(119.9,126.5)))
CASA=sum(seg(x,y,.3) for x,y in ((5.7,8.9),(12.9,16),(51,53),(66.5,78.9),(79.9,85.8)))
fx+=.15*filt(no,250,1400)*(.6+.4*np.sin(ti*1.7)*np.sin(ti*.63))*CA+.13*filt(rng.standard_normal(N),300,3400)*(.7+.3*np.sin(ti*21)*np.sin(ti*7.3))*CASA+.04*filt(no,120,600)*(1-seg(97.5,111,.5))
def plop(t,g=.25,f0=500):
    x=np.arange(int(.22*sr))/sr;add(fx,t,np.sin(2*np.pi*(f0*x+900*x**2*3))*np.exp(-x*24)*np.minimum(1,x/.004),g)
def grillo(a,b,g,fq=4300):
    t=a
    while t<b:
        for j in range(3):
            x=np.arange(int(.035*sr))/sr;y=np.sin(2*np.pi*fq*x)*np.sin(np.pi*x/.035)
            if t+j*.05<b:add(fx,t+j*.05,y,g)
        t+=.42+.05*rng.random()
def nino(t,q):
    for i,z in enumerate(q):add(fx,t+i*.13,tone(z,1.5,.004,2.4),.055)
def coro(t,d,g,q=(57,60,64)):# viento con tono, muy lejano
    n=int(d*sr);x=np.arange(n)/sr;y=0
    for z in q:y=y+np.sin(2*np.pi*f(z)*x+.9*np.sin(x*31+z))*(1+.3*np.sin(x*5+z))
    add(fx,t,(y+1.2*filt(rng.standard_normal(n),500,1500))*np.sin(np.pi*x/d)**1.3,g)
def chorro(a,b,g):
    fx[:]+=g*filt(rng.standard_normal(N),300,3800)*seg(a,b,.5)*(.7+.3*np.sin(ti*21)*np.sin(ti*7.3))
def toc(t,g=1.6):knock(t,g);boom(t,g*.5);crujido(t+.02,.2,.3*g)
def tecla(t,n,d=.07,g=.35):
    for i in range(n):click(t+i*d+rng.random()*.02,g)
def ruido(t,d,g):
    n=int(d*sr);add(fx,t,filt(rng.standard_normal(n),900,6000)*np.minimum(1,(d-np.arange(n)/sr)*20),g)
for k in range(70):
    t=rng.random()*125
    if CA[int(t*sr)]+CASA[int(t*sr)]>.5:plop(t,.06+.1*rng.random(),350+rng.random()*600)
def inv(a,b,g):# todo suena para atras
    n=int((b-a)*sr);x=np.arange(n)/n;add(fx,a,filt(rng.standard_normal(n),400,5000)*x**2.2*(.6+.4*np.sign(np.sin(x*150*(1+x)))),g)
# gancho
stab(.02,.1);boom(.02,1.5);crujido(.05,.8,.7);whoosh(.3,.5,.35);knock(.72,.8);coro(.6,2.2,.06);boom(1.74,1.5);stab(1.76,.07);whoosh(2.9,.8,.4);boom(3.1,1.6);roar(2.9,1.1,.2)
for t in (4.25,4.55,4.85):toc(t,1.5)
boom(5.8,.6);whoosh(7.9,.5,.2);knock(8.5,.35);boom(8.95,1.2);whoosh(9.3,1,.35);coro(9.1,1.5,.05)
nino(10.65,(69,72,76));ruido(11.72,.16,.3);boom(11.74,1.0);plop(12.0,.4,300)
boom(12.9,.8);coro(13,2.8,.05,(57,58,63));boom(14.65,.8);crujido(15.0,.6,.35)
whoosh(16.0,.3,.25);knock(16.25,.3);boom(19.55,.5);boom(22.2,.9);whoosh(22.3,1,.3);stab(23.25,.05);boom(23.25,1.0)
coro(24.7,2.3,.06,(60,64,67));nino(24.8,(72,69,64));boom(27.1,.5);crujido(28,.4,.15);boom(29.4,.5)
boom(31.2,.8);sube(31.3,32.3,.02,900,400);boom(32.35,.7);whoosh(34.5,.4,.45);boom(34.9,1.1);stab(34.92,.06)
coro(35.3,2.8,.05,(64,67,72));boom(36.75,.7)
for t in (38.2,38.55):toc(t,1.1)
boom(38.12,1.2);whoosh(38.1,.3,.3);toc(39.2,1.3);toc(39.5,1.3);whoosh(39.1,.25,.25);whoosh(40.2,.25,.3);boom(40.25,.8);boom(41.3,.5)
for i in range(6):knock(43.2+i*.45,.22)
crujido(43.3,.5,.2);boom(46.1,.6);whoosh(49.4,.3,.15)
for i in range(3):plop(51.1+i*.4,.4,280);knock(51.1+i*.4,.2)
boom(53.1,1.2);whoosh(53.1,.6,.3)
for t in (54.0,54.34):toc(t,2.0)
for i in range(8):toc(54.8+i*.11,1.3)
stab(54.8,.08)
for i in range(6):knock(55.7+i*.19,.5)
boom(56.8,.5);coro(58.3,2.9,.04,(60,64,67));boom(58.3,.6);nino(61.5,(76,79,84));nino(62.6,(72,76));boom(63.75,.6);nino(65.3,(69,76,81));whoosh(65.4,.5,.15)
boom(66.6,1.1);sube(67.0,68.6,.018,200,600);boom(67.8,.8);crujido(68.8,1.2,.5);boom(68.75,1.2);plop(69.3,.4,260);boom(69.8,.9)
crujido(70.8,1.3,.8);whoosh(71.0,.9,.4);boom(71.95,1.2);knock(72.1,.6);coro(72.4,1.3,.05);whoosh(73.8,.9,.4)
for k in range(14):plop(73.8+k*.17,.2,500+rng.random()*500)
boom(74.6,1.2);roar(74.6,1.9,.16)
stab(77.7,.07);boom(77.7,1.5);boom(79.0,.9)
for i,g in enumerate((.5,.35,.25)):boom(79.0+i*.22,g);nino(79.0+i*.22,(84,))
boom(79.95,.7);whoosh(81.2,.8,.4);roar(81.1,1.1,.22);boom(81.15,1.1)
whoosh(82.2,.3,.3);click(82.4,.6);click(83.4,.5);tecla(85.3,1,.05,.9);boom(85.35,1.0)
inv(85.5,88.8,.16);boom(88.82,1.5);inv(88.9,90.4,.12);inv(90.5,91.5,.12);knock(91.58,1.3);boom(91.6,1.7);inv(92.1,93.3,.12);plop(93.35,.6,240)
boom(94.0,.4);knock(94.6,.35);crujido(95.0,1.1,.5);nino(95.3,(69,72,76,81));coro(96.0,2.4,.05,(60,64,67,72));whoosh(97.6,.7,.15);boom(98.2,.5)
nino(101.9,(72,76,79,84));coro(102,2,.05,(60,64,67))
for t in (105.15,105.75):knock(t,.45);add(fx,t,tone(93,.5,.002,9),.06)
nino(106.7,(64,67,72));grillo(106.6,110.8,.05);grillo(106.8,110.8,.035,3900);nino(109.2,(76,79,84))
grillo(110.9,118.6,.03);click(112.56,.5);click(114.3,.5)
for t,q in ((116.2,(69,76)),(117.0,(72,79)),(117.8,(76,84))):nino(t,q)
whoosh(118.7,.3,.12);nino(120.05,(81,88));nino(120.85,(76,83));boom(122.1,.9);whoosh(123.1,.7,.2);boom(123.9,1.4);coro(123.9,2.4,.05,(57,58,63));boom(124.65,1.5);plop(125.2,.4,260)
ir=rng.standard_normal(int(1.8*sr))*np.exp(-np.arange(int(1.8*sr))/sr*3.6);ir/=np.sqrt((ir**2).sum())
mus=MU;fx=fx+.22*fftconvolve(fx,ir)[:N]
fx*=1-.3*seg(0,3.8,.05)-.3*seg(122,124.4,.1);env=filt(np.abs(voz),None,4);duck=1-.3*np.clip(env/.05,0,1)
rms=lambda x:np.sqrt((x**2).mean());print(rms(voz),rms(mus),rms(fx))
mus=mus*(.36*rms(voz)/rms(MU[:int(60*sr)]));mix=voz+duck*mus+(.5+.5*duck)*fx*.22
fade=np.clip((END-ti)/.25,0,1);mix*=fade;mix*=.89/max(.89,np.abs(mix).max())
wavfile.write('mixL2.wav',sr,(mix*32767).astype(np.int16))
A=lambda q,a,b:rms(q[int(a*sr):int(b*sr)])
for a,b in((0,3.8),(4,8.8),(9,12.8),(13,15.6),(16,19.4),(19.6,27),(27.2,31),(31.2,35),(38.2,42.9),(43.1,47.3),(47.4,50.9),(51,52.9),(53.2,55.4),(55.7,58),(58.3,61.1),(61.7,63.3),(63.8,66.4),(66.6,68.7),(68.8,70.4),(70.8,72.3),(72.5,77.2),(77.7,79.8),(79.9,82),(82.2,85.8),(88.8,93.6),(94,98.3),(98.7,102.9),(103.4,106.4),(106.6,110.6),(110.9,116),(116.2,118.5),(118.7,121.3),(122.2,124.4)):print(a,round(20*np.log10(A(voz,a,b)/A(duck*mus+(.5+.5*duck)*fx*.22,a,b)),1),end=' | ')
