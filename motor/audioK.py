END=122.6
O=0
import numpy as np,json,subprocess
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
    n=int(d*sr);add(fx,t,filt(rng.standard_normal(n),900,5200)*np.hanning(n),g)

# ---- La bolsa de las bolsas (comedia) ----
def coro(t,d=3,g=.05,Q=(62,66,69,74)):
    for i,z in enumerate(Q):add(fx,t+i*.07,pad(z,d),g)
def boing(t,g=.3,f0=180,f1=520,d=.32):
    n=int(d*sr);x=np.arange(n)/sr;fr=f0+(f1-f0)*(x/d)**.6*(1+.12*np.sin(x*70));add(fx,t,np.sin(2*np.pi*np.cumsum(fr)/sr)*np.exp(-x*6),g)
def pop(t,g=.4,h=620):
    n=int(.09*sr);x=np.arange(n)/sr;add(fx,t,np.sin(2*np.pi*(h*x+h*2.4*x*x*6))*np.exp(-x*45),g)
def plas(t,d=.35,g=.5,nn=22):  # bolsa de plastico
    for k in range(nn):
        m=int((.012+.03*rng.random())*sr);add(fx,t+rng.random()*d,filt(rng.standard_normal(m)*np.hanning(m),1800,11000),g*(.3+rng.random()))
def cruj(t,g=1):plas(t,.16,g,16);knock(t,.25*g);click(t+.02,g)
def slide(a,b,f0,f1,g=.12):
    n=int((b-a)*sr);x=np.arange(n)/n;fr=f0*(f1/f0)**x*(1+.012*np.sin(x*60));add(fx,a,np.sin(2*np.pi*np.cumsum(fr)/sr)*np.minimum(1,x*20)*np.minimum(1,(1-x)*12),g)
def ding(t,q=84,g=.12,d=1.6):add(fx,t,tone(q,d,.002,3,(1,.4,.25,.1)),g)
def tromp(t,q,d=.22,g=.16):
    n=int(d*sr);x=np.arange(n)/sr;y=np.tanh(2.6*sum(np.sin(2*np.pi*f(q)*k*x)/k for k in range(1,8)));add(fx,t,filt(y,300,4200)*np.minimum(1,x*60)*np.minimum(1,(d-x)*30),g)
def plop(t,g=.35):
    n=int(.12*sr);x=np.arange(n)/sr;add(fx,t,np.sin(2*np.pi*(260*x+900*x*x))*np.exp(-x*26),g)
def grillo(t,d,g=.05):
    n=int(d*sr);x=np.arange(n)/sr;add(fx,t,np.sin(2*np.pi*4300*x)*(np.sin(2*np.pi*28*x)>0)*((x%.55)<.28),g)
plas(0,1.3,.7,70);slide(0,1.3,300,620,.10);boing(.02,.35);whoosh(1.45,.4,.5);slide(1.4,2.2,700,140,.16);plop(2.25,.7);plas(2.2,.3,.8,26)
ding(3.6,88,.10);boing(4.8,.25);pop(5.8);whoosh(6.85,.5,.35);cruj(9.1,1.1);pop(9.75,.5,420);plas(9.75,.5,.6,26)
for k in range(5):knock(10.75+k*.22,.12)
plas(11.9,.8,.35,24)
for k in range(3):pop(13+k*.37,.45,480+k*140);plas(13+k*.37,.2,.4,10)
for t in(14.1,14.8,15.6,16.4,17.1):plas(t,.6,.6,34)
for k in range(7):pop(14.85+k*.09,.3,500+60*k)
for k in range(10):pop(16.38+k*.06,.3,450+50*k)
boom(17.97,1.0);whoosh(18.02,.35,.7);boing(18.05,.4,520,160);slide(18.45,18.85,800,160,.18);plop(18.82,.8)
slide(18.9,20.55,1500,420,.11);whoosh(19.2,.8,.3);whoosh(20.2,.8,.3);boom(21.03,1.1);boing(21.05,.4);boing(21.4,.28);boing(21.7,.2)
whoosh(22,.6,.25);pop(23.35);pop(23.7,.4,480);ding(24.0,86);ding(24.12,91)
whoosh(24.8,.35,.5);boing(24.82,.35);pop(26.75);pop(29.45,.6,380);plop(29.5,.6);boing(30.5,.45,200,700);plas(30.5,.3,.7,20)
boom(31.5,.7);sube(33.4,35.6,.02,260,420)
cruj(36.46,1.6);boom(36.47,.6)
for k in range(8):knock(37.3+k*.135,.22)
whoosh(38.5,.8,.35)
for t,q in((39.6,79),(40.25,81),(40.95,88),(41.8,84)):ding(t,q,.07);whoosh(t,.3,.3)
for k in range(5):ding(40.95+k*.07,88+[0,4,7,12,16][k],.05)
for k in range(4):boing(41.85+k*.32,.22,240,560,.25)
pop(43.05);
for k in range(4):plop(44.1+k*.13,.2)
whoosh(45.6,.7,.3);whoosh(46.8,.9,.35);pop(47.9)
for t,q,d in((48.5,67,.13),(48.66,67,.13),(48.82,67,.13),(48.98,72,.42),(49.42,76,.22)):tromp(t,q,d,.13);tromp(t,q+4,d,.08)
for k in range(5):knock(49.7+k*.22,.2)
boom(50.86,1.5);boom(51.45,1.6);knock(51.45,1);plas(51.45,.2,.4,10)
boom(52.15,1.3);roar(52.15,.8,.15)
for t,q,d in((53.1,72,.2),(53.32,76,.2),(53.54,79,.5)):tromp(t,q,d,.06)
for k in range(14):plop(55.7+k*.17+rng.random()*.06,.12)
whoosh(57.95,.7,.5);slide(58.4,59.8,380,1200,.08);boom(58.4,.6)
for k in range(9):plop(60.1+k*.13,.2)
boom(61.35,1.0)
for k in range(26):knock(62.7+rng.random()*1.5,.13);plop(62.7+rng.random()*1.5,.1)
fx+=.10*ns(300,1800)*seg(64.45,66,.2)*(.6+.4*np.sin(ti*9))
for t in(66.05,67.68):boom(t,.7);boing(t,.3,300,110)
for k in range(8):knock(66.55+k*.13,.2)
whoosh(68.2,.8,.35)
for k,t in enumerate((69.6,70.03,70.5,70.86)):knock(t+.06,.7);boing(t+.08,.25,320-40*k,120)
cruj(72.57,1.7)
coro(73.7,3.4,.05,(60,64,67,72,76));sube(73.7,74.8,.012,300,700)
for k in range(6):ding(74.9+k*.12,[72,76,79,84,88,91][k],.06)
whoosh(75.2,.9,.4)
for k in range(5):knock(76.12+k*.2,.2)
boom(77.26,1.6);stab(77.26,.04);slide(80.55,81.6,760,240,.10);boom(81.78,.7);ding(82.45,93,.10,1.2)
boom(83.08,1.7);stab(83.08,.10);roar(83.1,1.2,.2);boom(85.42,.6);whoosh(85.4,.4,.3)
for k in range(6):plop(88+k*.18,.14)
boom(87.92,1.0);pop(89.25)
for t in(90.75,91.45,92.35):pop(t,.5);plas(t,.15,.4,8)
slide(93.45,94.35,300,1900,.13);whoosh(93.9,.9,.7);boom(94.3,1.4);plas(94.3,.6,1,44);boing(94.6,.4);boing(94.8,.3)
for t in(95.0,95.97,96.53):pop(t,.4)
click(97.34,.8);grillo(97.95,.68,.045);boing(99.55,.18,300,120)
for t in(99.8,100.0,100.42,100.6):knock(t,1.1)
crujido(100.98,.35,.4);ding(101.1,84);boing(101.2,.2);grillo(104.6,.95,.045)
for k in range(8):knock(105.75+k*.11,.14)
for k,q in enumerate((72,76,79,84)):ding(106.6+k*.1,q,.07)
click(107.83,2.6);knock(107.83,.5)
for k,q in enumerate((84,88,91,96)):ding(107.86+k*.06,q,.10,2.2)
pop(109.75,.4);boom(110.75,1.0);aliento(111.2,1,.09)
for t in np.arange(111.7,118.2,.95):lat(t,.38)
boom(112.88,1.2);whoosh(112.9,.4,.4);plas(113.6,.85,.7,44);boom(114.45,.8);plas(114.45,.5,.6,24);ding(115.1,93,.09)
boom(116.25,1.2);plas(116.25,.5,.6,20);crujido(117.3,.7,.25);boom(118.27,1.1)
boom(119.62,1.6);stab(119.62,.07);boing(119.8,.2,500,150)
ir=rng.standard_normal(int(.8*sr))*np.exp(-np.arange(int(.8*sr))/sr*8);ir/=np.sqrt((ir**2).sum());fx=fx+.14*fftconvolve(fx,ir)[:N]
_,mm=wavfile.read('musicaK.wav');mm=mm.mean(1)/32767;mus=np.zeros(N);k=min(N,len(mm));mus[:k]=mm[:k]
env=filt(np.abs(voz),None,4);duck=1-.3*np.clip(env/.05,0,1)
rms=lambda x:np.sqrt((x**2).mean());act=voz[np.abs(voz)>.01]
mus*=.27*rms(voz)/rms(mus[:int(50*sr)]);fx*=.26
print('voz/mus/fx',rms(voz),rms(mus),rms(fx))
fxd=(.45+.55*duck)*fx;mix=voz+duck*mus+fxd
W=json.load(open('audio/palabras.json'))
for i in range(0,len(W),14):
    A,B=int(W[i]['start']*sr),int(W[min(i+13,len(W)-1)]['end']*sr);print(round(W[i]['start'],1),round(20*np.log10(rms(voz[A:B])/rms((mix-voz)[A:B])),1),end=' | ')
fade=np.clip((END-ti)/.25,0,1);mix*=fade;mix=np.tanh(mix*1.02);mix*=.89/max(.89,np.abs(mix).max());wavfile.write('mixK.wav',sr,(mix*32767).astype(np.int16))
