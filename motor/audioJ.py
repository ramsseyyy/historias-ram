END=126.6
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
    n=int(d*sr);add(fx,t,filt(rng.standard_normal(n),900,5200)*np.hanning(n),g)# ---- El señor del kilómetro 88, Parte 2 ----
def fantasma(a,b,g=.1):  # zumbido hueco del tráiler que no hace ruido
    m=seg(a,b,.4);x=0
    for q in (98,147.3,196.8):x=x+np.sin(2*np.pi*q*ti+2*np.sin(2*np.pi*.31*ti+q))
    return m*filt(x*.4+.8*filt(no,500,1100)*3,90,1400)*g*(.7+.3*np.sin(2*np.pi*.7*ti))
def coro(t,d=3,g=.05,Q=(62,66,69,74)):
    for i,z in enumerate(Q):add(fx,t+i*.07,pad(z,d),g)
mo=0
for h,a in ((1,1),(2,.7),(3,.35),(4.02,.2)):mo=mo+a*np.sin(2*np.pi*np.cumsum(36*h*(1+.02*np.sin(ti*1.3)))/sr)
mo=mo*(1+.35*np.sin(2*np.pi*12*ti));fx+=.055*mo*(.5*seg(.5,2.4,.1)+.45*seg(10.5,15.8,.3)+.35*seg(17.6,34,.4)+.35*seg(42.6,59.6,.4)+.8*seg(105.2,111.3,.4))
fx+=.06*ns(200,900)*(.5+.5*np.sin(ti*.9))*(seg(0,80.3,.5)+.7*seg(83,100.5,.5)+seg(107.7,126.4,.4))
fx+=fantasma(0,10.4,.09)+fantasma(23.3,27,.07)+fantasma(29.2,31.3,.08)+fantasma(39,42.6,.07)+fantasma(75,80.3,.12)+fantasma(84,85.8,.05)
est=ns(900,4200)
fx+=.10*est*(seg(20.35,21.6,.05)+.4*seg(21.6,23.3,.05)+.6*seg(28.9,29.4,.05)+.5*seg(38.8,39.1,.03)+seg(110.4,111.4,.05)+.35*seg(111.4,118.2,.05))*(.6+.4*np.sign(np.sin(ti*37)+.3))
boom(.02,1.5);stab(.03,.09);whoosh(.6,.5,.6);freno(.6,1.7,.13);crackle(.7,.7,.4,26);boom(1.2,1.1);whoosh(1.25,.4,.4);knock(1.9,.6);crackle(1.9,.6,.45,26)
boom(2.45,.7);whoosh(4.35,.7,.35)
freno(6.3,1.7,.2);crackle(6.3,1.7,.4,50);crujido(7,1,.4);boom(8.15,.8);whoosh(8.4,1.2,.3);boom(9.6,.8)
crujido(10.6,.9,.45);freno(10.7,2.8,.1);knock(12.55,.8);boom(12.6,.9);crujido(12.9,.8,.45)
boom(13.8,1.1);crujido(13.9,.7,.5);crackle(14,.8,.35,20);boom(14.85,1.3);crujido(14.95,.7,.55);crackle(15,.7,.4,20)
click(15.85,1.6);whoosh(15.9,.4,.25);boom(17.7,.6)
click(20.35,1.7);knock(20.35,.5);boom(20.4,.7)
for t in np.arange(17.8,27,.92):lat(t,.4)
boom(23.35,.7);click(27.1,1.4);boom(29.3,1.1);boom(31.4,.9);coro(31.4,2.0,.018,(50,57,62))
boom(33.2,.5);boom(34.35,1.3);stab(34.35,.07);whoosh(34.3,.4,.4)
crujido(35.8,1.2,.6);boom(35.8,1.2);crackle(36,1.6,.4,30);crujido(37.5,1.2,.55);boom(37.5,.9);crackle(37.8,1.2,.4,24)
boom(39.1,.6);boom(41.15,.5);whoosh(44.4,.5,.25);boom(45.4,.6)
tela(47.35,.5,.5);tela(47.85,.5,.5);tela(48.35,.6,.45);boom(49.45,1.2)
for i,z in enumerate((69,72,76)):add(fx,49.45+i*.1,tone(z,2,.004,2),.04)
boom(50.5,.8);boom(52.95,.5)
for t in np.arange(55.1,57.6,.5):knock(t,.16)
whoosh(58.3,1.3,.8);cbocina(58.0,1.3,.13);boom(58.4,1.0)
boom(59.7,.6);whoosh(60.2,.6,.3);boom(61.4,1.1);crackle(61.8,1,.25,14)
whoosh(63.2,.4,.35);sube(63.2,64.9,.05,260,800);cbocina(64.3,1.3,.12);whoosh(65.3,1.0,.8);boom(65.3,1)
for k in range(3):whoosh(66.6+k*.92,.6,.5);cbocina(66.4+k*.92,.5,.05)
boom(69.1,.7);whoosh(70.2,1.2,.35)
tela(71.45,.45,.8);boom(71.72,1.2);whoosh(71.5,.4,.4)
for i,z in enumerate((76,79)):add(fx,73.3+i*.1,tone(z,.8,.004,5),.03)
click(74.2,1.6);knock(74.2,.8);boom(74.77,1.2);knock(74.77,.6)
for t in np.arange(75.2,76.6,.21):knock(t,.4)
boom(76.6,.9);whoosh(78.2,.5,.45);boom(78.02,.9);sube(78.6,80.3,.09,240,900);roar(78.4,2.0,.3)
for t in (80.75,81.35):lat(t,.75)
aliento(80.5,.9,.1)
freno(81.8,1.15,.09);boom(82.9,2.1);aire(83.0,.6);crackle(82.95,.5,.4,20);aire(83.5,.3)
boom(87.1,.6)
for t in np.arange(87.3,88.8,.42):knock(t,.14)
boom(89.5,.7);coro(94.5,3.2,.02);knock(96.45,.5);click(97.35,1.6);knock(97.37,1.0);boom(97.4,.8)
for i,z in enumerate((86,81,78,74,69)):add(fx,98.6+i*.16,tone(z,2,.004,1.8),.032)
whoosh(98.9,1.4,.3);coro(100.8,4,.02,(62,66,69,73))
for t,q in ((101.2,92),(101.32,95),(101.45,92),(103.9,94),(104.0,97),(104.12,94),(106.2,92),(106.33,95)):add(fx,t,tone(q,.11,.01,14,(1,.2)),.03)
tela(102.3,.5,.5);click(103,1.0);cbocina(106.2,.9,.04)
boom(107.75,1.3);stab(107.75,.05);click(110.4,1.7);knock(110.4,.5);boom(110.45,.8)
boom(112.8,.9);boom(114.05,.8);boom(115.5,.8);boom(117,1.1);aliento(117.2,.9,.12)
for t in np.arange(114.2,118.3,.66):lat(t,.5)
for k in range(8):click(118.5+k*.3,.35)
boom(120.77,1.6);stab(120.77,.11);boom(121.9,.8);crujido(122.1,.8,.4)
boom(123.6,1.8);stab(123.6,.09);roar(123.7,2.2,.2)
for t in np.arange(124.3,126.3,.62):lat(t,.7)
ir=rng.standard_normal(int(1.8*sr))*np.exp(-np.arange(int(1.8*sr))/sr*3.6);ir/=np.sqrt((ir**2).sum())
fx=fx+.22*fftconvolve(fx,ir)[:N]
_,mm=wavfile.read('musicaJ.wav');mus=np.zeros(N);k=min(N,len(mm));mus[:k]=mm[:k]/32767
fx*=1-.35*seg(92,100.6,.4)
env=filt(np.abs(voz),None,4);duck=1-.3*np.clip(env/.05,0,1)
rms=lambda x:np.sqrt((x**2).mean());act=voz[np.abs(voz)>.01]
q=mus[:int(50*sr)];mus*=.36*rms(voz)/rms(q)
fx*=.30*rms(voz)/rms(fx) if rms(fx)*.22>.30*rms(voz) else .22
print('voz/mus/fx',rms(voz),rms(mus),rms(fx))
mix=voz+duck*mus+(.5+.5*duck)*fx
for x,y in ((0,2.4),(2.4,10.4),(10.5,13.5),(13.8,20.8),(21.6,27),(27.1,29.2),(29.4,33),(35.7,38.6),(39.1,42.4),(60,71),(74,77.8),(78,80),(83.8,85.6),(85.9,91.9),(92.2,95.6),(100.8,107.4),(111.3,118.2),(118.5,123.4)):
    A,B=int(x*sr),int(y*sr);print(x,'voz sobre fondo dB',round(20*np.log10(rms(voz[A:B])/rms((mix-voz)[A:B])),1))
fade=np.clip((END-ti)/.25,0,1);mix*=fade;mix*=.89/max(.89,np.abs(mix).max())
wavfile.write('mixJ.wav',sr,(mix*32767).astype(np.int16))
