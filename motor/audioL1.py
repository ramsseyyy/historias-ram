END=125.4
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

# musica dreamcore original (musica_terror.py, semilla la-llorona-1)
MU=wavfile.read('musicaL1.wav')[1].astype(float)/32767;MU=np.pad(MU,(0,max(0,N-len(MU))))[:N]
MU*=1-.85*seg(21.0,23.3,.15);MU*=1-.45*seg(23.3,28.3,.3);MU*=1-.8*seg(77.0,77.75,.1);MU*=1-.9*seg(119.9,122.9,.12)
# agua del canal: murmullo y gotitas
CA=sum(seg(x,y,.2) for x,y in ((0,5.9),(8.28,11.9),(18.1,22.4),(23.3,26.8),(35.5,39.5),(45,47.4),(49.4,55.9),(59.5,61.9),(77.4,80.0),(114.2,115.9)))
fx+=.16*filt(no,250,1400)*(.6+.4*np.sin(ti*1.7)*np.sin(ti*.63))*CA+.05*filt(no,120,600)*(1-seg(88.5,92.8,.05))
def plop(t,g=.25,f0=500):
    x=np.arange(int(.22*sr))/sr;add(fx,t,np.sin(2*np.pi*(f0*x+900*x**2*3))*np.exp(-x*24)*np.minimum(1,x/.004),g)
for k in range(60):
    t=rng.random()*124
    if CA[int(t*sr)]>.5:plop(t,.06+.1*rng.random(),350+rng.random()*600)
# grillos: se callan de golpe
def grillo(a,b,g,fq=4300):
    t=a
    while t<b:
        for j in range(3):
            x=np.arange(int(.035*sr))/sr;y=np.sin(2*np.pi*fq*x)*np.sin(np.pi*x/.035)
            if t+j*.05<b:add(fx,t+j*.05,y,g)
        t+=.42+.05*rng.random()
grillo(3.7,8.2,.05);grillo(3.9,8.2,.035,3900);grillo(12,20.72,.055);grillo(12.2,20.72,.04,3850);grillo(19.84,20.72,.16,4600)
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
stab(.02,.12);boom(.02,1.6);ruido(0,.3,.3);coro(0,3.4,.05);click(.02,.6);boom(1.5,1.3);ruido(1.5,.16,.3);ruido(2.2,.16,.25);boom(2.22,1.0);stab(2.24,.06)
nino(3.8,(69,72,76));whoosh(5.86,.4,.2);nino(6.0,(81,84));boom(8.3,.8);whoosh(8.5,.6,.4);stab(8.72,.1);boom(8.72,1.5)
plop(9.5,.3);coro(10.3,1.6,.05);plop(10.9,.5,300);plop(11.2,.5,240);boom(11.1,.7)
for i in range(4):knock(12.0+i*.33,.16)
aliento(14.45,.5,.1);crujido(16.9,.5,.2);whoosh(18.1,.4,.2);crujido(18.3,.4,.3);click(19.0,.6)
boom(20.74,1.1);boom(21.95,.5)
for t in (22.5,22.95,23.15):boom(t,.9)
coro(23.3,5.2,.10,(57,60,63.5));ruido(23.3,.2,.2);boom(23.35,1.1);boom(25.05,.9);whoosh(25.1,.8,.3);coro(25.3,3,.06,(69,72,75));boom(26.85,.9);aliento(27.4,.8,.14)
nino(28.65,(76,79,84));click(30.0,.6);sube(30.05,30.8,.02,900,400);boom(30.75,.8);boom(31.35,.6)
click(33.6,.5)
for i,t in enumerate((33.7,33.85,34.0,34.15)):tecla(t,1,.05,.5);add(fx,t,tone(69+i*3,.6,.004,5),.1)
for t,q in ((35.62,(69,76)),(36.75,(72,79)),(38.08,(76,84))):nino(t,q);boom(t,.6);whoosh(t,.3,.14)
def muele(a,b,g=.25):
    t=a
    while t<b:crujido(t,.3,g);t+=.26
muele(39.5,42.25);knock(42.35,.6);boom(42.4,.5)
boom(43.2,.7);coro(45.0,2.5,.04,(64,67,72));nino(45.1,(72,69,64));boom(47.5,.6)
coro(49.4,6.4,.045);boom(51.45,.7)
for t in (53.0,53.5,54.0):plop(t,.3,320)
nino(56.0,(76,72,69))
# el cuarto nombre, borroso
GB=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','vL/y.mp3','-af','atrim=11.0:13.3,asetpts=PTS-STARTPTS,lowpass=f=520,tremolo=f=9:d=.7,aecho=.9:.8:60|140:.5|.4','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32)
add(fx,58.55,GB,1.1);add(fx,60.3,GB[:int(1.5*sr)],.9);ruido(58.5,.2,.2);boom(58.5,1.2);boom(59.6,.7);ruido(60.4,1.3,.05)
boom(62.0,.5);crujido(62.1,.5,.25);whoosh(63.5,.35,.3);knock(63.85,.4);plop(64.0,.3)
boom(66.7,.6);coro(68.6,1.9,.07);boom(68.75,1.1);whoosh(69.3,1.2,.35)
for i in range(8):boom(70.5+i*.86,.45)
click(72.2,.7);knock(72.25,.25);ruido(73.3,.9,.16);click(74.2,.5);sube(74.5,75.4,.025,300,900);boom(75.65,.8)
stab(77.72,.12);boom(77.72,2.0);whoosh(77.7,.4,.4);boom(78.75,1.5);stab(78.78,.08);coro(78.7,1.5,.08,(57,58,63))
for i in range(6):knock(80.15+i*.2,.5)
boom(81.4,.9);boom(83.5,.7)
for i in range(4):knock(85.3+i*.75,.13)
boom(86.4,.5)
stab(92.85,.1);boom(92.85,1.7)
boom(94.55,1.0);click(94.85,.3);boom(95.65,.7);knock(96.45,.3);boom(96.5,.8)
whoosh(98.6,1.0,.35);boom(99.7,.9)
for t,q in ((101.72,(69,76)),(102.36,(72,79)),(103.1,(76,84))):nino(t,q);boom(t,.9)
stab(104.05,.13);boom(104.02,2.0);coro(104.6,2.0,.05,(57,58,63))
for k in range(16):plop(104.7+k*.28+rng.random()*.1,.16,600+rng.random()*500)
aliento(106.6,.7,.1);whoosh(107.3,.45,.3);knock(107.65,.4);boom(107.65,1.0);boom(109.1,.8)
for k in range(8):plop(110.5+k*.33,.14,700)
boom(113.1,.7);coro(114.2,1.8,.09);boom(114.25,1.0);boom(115.3,1.6);stab(115.32,.08)
for t in (116.45,116.75,117.05):toc(t,1.7)
chorro(117.9,125.4,.11);plop(118.0,.4,300);crujido(119.4,1.0,.4);boom(119.05,.6)
crujido(120.9,.7,.5);boom(121.5,1.0);stab(123.0,.1);boom(123.0,1.8);toc(123.9,1.2);toc(124.2,1.2);crujido(124.5,.8,.7)
ir=rng.standard_normal(int(1.8*sr))*np.exp(-np.arange(int(1.8*sr))/sr*3.6);ir/=np.sqrt((ir**2).sum())
mus=MU;fx=fx+.22*fftconvolve(fx,ir)[:N]
fx*=1-.3*seg(0,3.5,.05)-.35*seg(119.9,122.9,.1);env=filt(np.abs(voz),None,4);duck=1-.3*np.clip(env/.05,0,1)
rms=lambda x:np.sqrt((x**2).mean());print(rms(voz),rms(mus),rms(fx))
mus=mus*(.36*rms(voz)/rms(MU[:int(60*sr)]));mix=voz+duck*mus+(.5+.5*duck)*fx*.22
fade=np.clip((END-ti)/.25,0,1);mix*=fade;mix*=.89/max(.89,np.abs(mix).max())
wavfile.write('mixL1.wav',sr,(mix*32767).astype(np.int16))
A=lambda q,a,b:rms(q[int(a*sr):int(b*sr)])
for a,b in((0,3.5),(3.8,8),(8.3,11.8),(12,14.2),(14.5,17.8),(18.2,20.7),(23.5,28),(28.6,31),(32,35),(35.7,39),(39.6,42),(43.3,49),(49.6,55.5),(57.5,61.6),(62.1,64),(66.7,70),(70.6,76.8),(77.7,79.5),(80.2,84.6),(85.2,88.5),(89.8,92.6),(93.5,97),(97.7,104.5),(106.6,110),(110.6,112.6),(113.2,115.6),(116,119.7),(120.3,122.6)):print(a,round(20*np.log10(A(voz,a,b)/A(duck*mus+(.5+.5*duck)*fx*.22,a,b)),1),end=' | ')
