END=129.6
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

# musica dreamcore original (musica_terror.py, semilla mama-esta-abajo-8)
MU=wavfile.read('musica8.wav')[1].astype(float)/32767;MU=np.pad(MU,(0,max(0,N-len(MU))))[:N]
for a,b in((33.4,34.7),(45.95,47.0),(101.1,102.4),(104.15,105.4),(106.45,107.5)):MU*=1-.8*seg(a,b,.12)
MU*=1-.9*seg(124.9,125.5,.08);MU*=1-.68*seg(81.15,83.15,.12);MU*=1-.4*seg(123,124.4,.1)
fx+=.05*filt(no,120,600)*(.5+.5*np.sin(ti*.7))*(1-seg(79.55,81.0,.05))
abajo=sum(seg(x,y,.15) for x,y in ((14.95,16.05),(18.7,19.8),(22.85,24.4),(30,31.5),(40.6,41.7),(52,53.9),(55,56.75),(64.4,65.9)))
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
def toc(t,g=1.6):knock(t,g);boom(t,g*.35);click(t,.5*g)
stab(.03,.1);boom(.03,1.5);voces(0,2.2,.12);msg(.08,.09);msg(.95,.09);boom(2.46,.8);whoosh(4.7,.35,.2)
msg(6.08,.1);msg(7.48,.1);msg(8.48,.1);msg(9.18,.1);nino(9.95,(74,78,81));boom(11.05,1.0);whoosh(12.4,.4,.22)
lat(12.6,.7);lat(13.3,.7);boom(13.85,.8);whoosh(15.0,1.0,.6);boom(14.97,1.3);crujido(14.95,.6,.6)
tecla(16.1,11,.09);click(17.12,.7);msg(17.14,.08);click(17.74,.7);msg(17.75,.08)
roar(18.7,1.1,.12);boom(18.7,.9);msg(19.82,.1);msg(20.6,.1);boom(20.6,1.6);stab(20.62,.08);click(21.5,.7);boom(21.5,1.0)
voces(22.9,1.5,.12);boom(22.85,.9);whoosh(24.6,1.0,.4);nino(24.5,(93,90,86,81,78,74));boom(25.6,.5)
boom(26.6,.6);whoosh(28.42,.5,.2);nino(28.5,(74,78));crackle(30,.9,.2,10)
crujido(31.7,.6,.4)
for t in (33.62,33.97,34.32):toc(t,1.7)
boom(34.75,.7)
for t in (36.86,37.06,37.26,38.26,38.46,38.66,40.0,40.2,40.4):toc(t,1.5);crackle(t,.2,.25,5)
stab(40.65,.12);boom(40.65,1.7);voces(40.6,1.2,.14);boom(41.7,.7)
aliento(43.0,.8,.14);crujido(44.0,.9,.25)
toc(46.15,.9);toc(46.62,.9)
nino(47.65,(74,78,81,86));boom(48.68,.4)
for t in (50.12,50.38,50.64,51.15,51.5):toc(t,.7)
for t in (52.1,52.4,52.7,53.15,53.45,53.75):toc(t,1.2)
boom(52,1.1)
crujido(53.95,.6,1.0);crackle(54.1,.7,.8,30);boom(54.05,1.2);whoosh(55,.6,.35);crackle(55.1,1.4,.3,16);crujido(56.8,1.2,.6)
nino(58.95,(74,78,81,86));nino(60.95,(78,81,86,90));crujido(62.1,1.0,.35);aliento(62.3,.8,.1)
boom(64.4,1.0);voces(64.4,1.4,.1);boom(67.35,.4)
whoosh(68.9,1.6,.5);bocina(70.75,.07);boom(70.75,.8);boom(71.8,.9);boom(72.38,1.0);crujido(72.9,.6,.5);knock(72.95,.8)
for i in range(4):paso(73.98+i*.24,.5)
boom(74.95,.6);lat(76.3,.6);lat(77.1,.6);sube(77.4,79.5,.03);lat(77.9,.8);lat(78.7,.9)
stab(81.06,.13);boom(81.06,2.0);boom(82.32,1.4);voces(82.3,.8,.12)
crackle(85.1,.8,.4,14);crujido(86.0,1.2,.8);boom(86,1.0);roar(86.2,1.4,.12);msg(87.88,.1);boom(87.9,.8);boom(89.72,1.4);stab(89.74,.06)
boom(90.85,1.0);aliento(91,1.2,.13);whoosh(92.5,.3,.25);boom(94.35,1.0);stab(94.37,.07);boom(95.75,.8)
for t in np.arange(97.4,101,.92):lat(t,.65)
for t in (101.35,101.7,102.05):toc(t,1.7)
boom(102.5,1.0)
for t in (104.3,104.65,105.0):toc(t,1.7)
aliento(105.3,.4,.1)
for t in (106.62,107.04):toc(t,1.7)
nino(107.7,(74,81));nino(108.25,(78,81,86));boom(109.65,.9)
crackle(112.1,1.4,.5,26);crujido(112.4,1.1,.5);boom(113.7,1.7);crackle(113.7,1.2,.9,50);roar(113.7,1.0,.2)
nino(115.1,(74,78,81,86,90));glass(116.1,.03)
for t in (117.4,117.8,118.2,118.6):vibra(t,.28,.26);vibra(t+.06,.28,.16)
boom(119.05,.7);msg(120.16,.11);boom(120.2,1.2);whoosh(121.8,.4,.2);lat(122.0,.7);lat(122.8,.8);lat(123.6,.9)
click(124.42,.7);boom(124.5,1.9);stab(124.52,.12);voces(125.6,1.5,.09);boom(125.6,1.0);stab(127.1,.13);boom(127.12,1.7)
ir=rng.standard_normal(int(1.8*sr))*np.exp(-np.arange(int(1.8*sr))/sr*3.6);ir/=np.sqrt((ir**2).sum())
voz*=1+.38*seg(80.98,83.1,.08);mus=MU;fx=fx+.22*fftconvolve(fx,ir)[:N]
fx*=1-.25*seg(0,2.6,.05)-.3*seg(40.6,42,.1)-.35*seg(124.4,127,.1)-.72*seg(80.95,83.2,.1)-.3*seg(123,124.4,.1);env=filt(np.abs(voz),None,4);duck=1-.3*np.clip(env/.05,0,1)
rms=lambda x:np.sqrt((x**2).mean());print(rms(voz),rms(mus),rms(fx))
mus=mus*(.36*rms(voz)/rms(MU[:int(60*sr)]));mix=voz+duck*mus+(.5+.5*duck)*fx*.22
fade=np.clip((END-ti)/.25,0,1);mix*=fade;mix*=.89/max(.89,np.abs(mix).max())
wavfile.write('mixM8.wav',sr,(mix*32767).astype(np.int16))

A=lambda q,a,b:rms(q[int(a*sr):int(b*sr)])
for a,b in((0,5),(6,10),(11,16),(16,19),(19.8,22.8),(23,26),(26.7,31),(35,36.7),(40.6,42.4),(48.7,53.4),(54,58.6),(59,60.5),(63.3,67.2),(68.8,73.8),(74,79.5),(81.05,83),(83.2,84.5),(85,92),(92.6,97),(97.4,101.2),(108.3,111.8),(112.2,115),(117.4,122.9),(123.2,125),(125.6,127)):print(a,round(20*np.log10(A(voz,a,b)/A((duck*mus+(.5+.5*duck)*fx*.22),a,b)),1),'dB',end=' | ')
