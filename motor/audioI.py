END=124.6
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

# ---- El señor del kilómetro 88, Parte 1 ----
def freno(t,d=1.5,g=.3):
    n=int(d*sr);x=np.arange(n)/sr;y=0
    for q in (1,1.34,1.9):
        fr=(980-260*x/d)*q*(1+.012*np.sin(x*70+q));y=y+np.tanh(2*np.sin(2*np.pi*np.cumsum(fr)/sr))
    y=y*(.7+.3*np.sin(x*110))+.8*filt(rng.standard_normal(n),700,4000)*3;add(fx,t,filt(y,500,5000)*np.minimum(1,x*12)*np.minimum(1,(d-x)*4),g)
def aire(t,g=.3):
    n=int(.8*sr);x=np.arange(n)/sr;add(fx,t,filt(rng.standard_normal(n),1800,9000)*np.exp(-x*5),g)
def cbocina(t,d=1.4,g=.2):
    n=int(d*sr);x=np.arange(n)/sr;y=sum(np.tanh(2.5*np.sin(2*np.pi*h*x*(1-.012*x))) for h in (155,196,233));add(fx,t,filt(y,120,2400)*np.minimum(1,x*20)*np.minimum(1,(d-x)*4),g)
def tela(t,d=.7,g=.3):
    n=int(d*sr);add(fx,t,filt(rng.standard_normal(n),900,5200)*np.hanning(n),g)
# motor del tráiler hasta que frena; luego ralentí muy bajo
mo=0
for h,a in ((1,1),(2,.7),(3,.35),(4.02,.2)):mo=mo+a*np.sin(2*np.pi*np.cumsum(36*h*(1+.35*seg(43.4,56,2)+.02*np.sin(ti*1.3)))/sr)
mo=mo*(1+.35*np.sin(2*np.pi*12*ti));fx+=.055*mo*(seg(4,79.6,.4)+.45*seg(82.8,109.5,.6)+.4*seg(113,124,.6))
fx+=.35*filt(no,60,420)*(seg(4,79.8,.5))*.35
fx+=.06*ns(200,900)*(.5+.5*np.sin(ti*.9))*(seg(79.8,109.6,.5)+seg(111.4,121,.4))
# interferencia de radio
est=ns(900,4200)
fx+=.10*est*(seg(35.8,38.3,.05)+.45*seg(38.3,43.3,.05)+.8*seg(104.6,105.8,.05)+.7*seg(117.6,121.2,.05))*(.6+.4*np.sign(np.sin(ti*37)+.3))
for t in (0,.72,1.4):whoosh(t+.5,.6,.55);boom(t+.02,.5)
stab(2.27,.12)
whoosh(6.3,.6,.35);cbocina(7.2,1.0,.05);click(8.85,1);boom(12.72,.9);sube(10.6,12.7,.05,300,900);whoosh(14.85,.5,.3);boom(16.4,.5)
whoosh(20.6,1.5,.7);cbocina(20.7,1.3,.12);boom(23.8,1);stab(23.85,.08)
boom(24.7,.7);boom(26.05,.7);boom(27.3,.7);boom(28.98,1.2);stab(28.98,.07)
for t in np.arange(30.6,37.5,.85):lat(t,.45)
click(35.15,1.6);knock(35.15,.4);click(37.9,1.5);click(43.25,1.5)
for t in np.arange(43.6,51.5,.62):lat(t,.55)
sube(43.5,46.8,.06,260,900);whoosh(44.6,.5,.5);whoosh(45.4,.6,.5);whoosh(46.25,.4,.4);boom(46.85,1.1);boom(50.0,.9)
for t in np.arange(53.4,56.2,.7):lat(t,.7)
tela(56.75,.8,.55);tela(57.2,.7,.45);click(57.0,.5)
boom(58.08,1.6);stab(58.08,.13)
for t in np.arange(62.8,69.5,.6):lat(t,.5)
aliento(63.1,.8,.16);aliento(66.35,.4,.14)
boom(70.0,.7)
for k in range(3):whoosh(71.9+k*.76,.5,.4)
boom(77.75,1.3);crujido(77.8,.9,.4);stab(77.72,.06)
freno(79.35,3.0,.26);boom(79.3,1.2);crackle(80.4,1.3,.5,50);boom(82.55,1.8);aire(82.75,.5);aire(83.3,.3)
crujido(84.5,1,.35);crujido(86.1,1,.35)
for k in range(16):knock(87.1+k*.15+rng.random()*.06,.28)
boom(91.8,.4)
for i,z in enumerate((69,74,78,81)):add(fx,91.7+i*.12,tone(z,1.8,.004,2.2),.045)
whoosh(93.4,.6,.2);boom(94.75,.9);tela(97.3,.5,.12)
click(99.5,1.3);knock(99.5,.5);click(100.75,1.6);boom(100.95,.6)
click(104.65,1.6);boom(106.9,.6)
for t in (108.0,108.8):lat(t,.7)
boom(111.45,1.6)
boom(116.25,1.3);knock(116.2,1.2);click(116.2,1.4);boom(117.0,.9)
sube(118.2,121.3,.09,240,760);roar(119.3,2.2,.3);cbocina(120.2,1.25,.2);whoosh(121.2,.9,.8);boom(121.4,1.6);stab(121.4,.1)
for t in np.arange(122.2,124.4,.62):lat(t,.7)
ir=rng.standard_normal(int(1.8*sr))*np.exp(-np.arange(int(1.8*sr))/sr*3.6);ir/=np.sqrt((ir**2).sum())
fx=fx+.22*fftconvolve(fx,ir)[:N]
_,mm=wavfile.read('musicaI.wav');mus=np.zeros(N);k=min(N,len(mm));mus[:k]=mm[:k]/32767
fx*=1-.92*seg(109.55,111.4,.12)
env=filt(np.abs(voz),None,4);duck=1-.3*np.clip(env/.05,0,1)
rms=lambda x:np.sqrt((x**2).mean());act=voz[np.abs(voz)>.01]
q=mus[:int(50*sr)];mus*=.36*rms(voz)/rms(q)
fx*=.30*rms(voz)/rms(fx) if rms(fx)*.22>.30*rms(voz) else .22
print('voz/mus/fx',rms(voz),rms(mus),rms(fx))
voz*=1+.45*seg(113.35,118.0,.12);mus*=1-.6*seg(113.35,117.95,.12);fx*=1-.45*seg(113.35,116.05,.12)
# la cortina: la música se calla un momento antes
mus*=1-seg(56.0,58.0,.15)
mix=voz+duck*mus+(.5+.5*duck)*fx
for x,y in ((38.3,43.2),(58.2,62.3),(69.7,78.8),(101,104.3),(110,113.2),(113.6,117.6),(118.1,121.2)):
    A,B=int(x*sr),int(y*sr);print(x,'voz sobre fondo dB',round(20*np.log10(rms(voz[A:B])/rms((mix-voz)[A:B])),1))
fade=np.clip((END-ti)/.25,0,1);mix*=fade;mix*=.89/max(.89,np.abs(mix).max())
wavfile.write('mixI.wav',sr,(mix*32767).astype(np.int16))
