END=84.9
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
# colchon oscuro
men=[[38,45,50,53],[37,44,49,53],[34,41,46,53],[36,43,48,51]]
for i,t in enumerate(np.arange(0,END-1,5)):
    dulce=52.5<=t<60
    for q in ([50,57,62,66] if dulce else men[i%4]):add(mus,t,pad(q,6.4),.045)
    if t>34:add(mus,t,pad(men[i%4][3]+13,6.4),.012)
# cajita de musica desafinada
mel=[74,77,81,80,77,74,73,69]
def caja(t,q,g,d=0):add(mus,t,tone(q+d,1.9,.003,3,(1,.12,.4,.1)),g)
for a,b,st,g in ((4.6,18,.62,.05),(61,76,.7,.045)):
    for n,t in enumerate(np.arange(a,b,st)):caja(t,mel[n%8],g,-.35 if n%5==4 else 0)
for n,q in enumerate([74,78,81,86,85,81,78,81]):caja(52.9+n*.8,q,.09)
# latido
def lat(t,g):
    x=np.arange(int(.3*sr))/sr;y=np.sin(2*np.pi*(52*x+5*(1-np.exp(-x*30))))*np.exp(-x*16);add(fx,t,y,g);add(fx,t+.21,y,g*.7)
for a,b,st,g in ((4.6,18.2,.9,.5),(24.9,29,.55,.6),(36,39,.8,.45),(43.4,51.8,.72,.55),(61,70.5,.85,.5),(76.5,80.3,.6,.65)):
    for t in np.arange(a,b,st):lat(t,g)
# violines tensos que suben
def sube(a,b,g,f0=520,f1=1100):
    n=int((b-a)*sr);x=np.arange(n)/n;y=0
    for dd in (1,1.06,1.5,1.59):
        fr=(f0+(f1-f0)*x**2)*dd*(1+.004*np.sin(np.arange(n)/sr*38+dd*9));y=y+np.tanh(1.5*np.sin(2*np.pi*np.cumsum(fr)/sr))
    add(fx,a,filt(y,300,3500)*x**1.6*np.minimum(1,(1-x)*40),g)
sube(13.6,16.6,.07,300,1200);sube(25,28.8,.06);sube(48,50.6,.045);sube(64,68.4,.06);sube(77.3,79.1,.1,400,1600)
fx+=.05*filt(no,120,600)*(.5+.5*np.sin(ti*.7))
fx+=.15*ns(250,1500)*(seg(52.2,61,.4)+.5*seg(68.5,70.7)+.8*seg(76.4,80.4))+.13*ns(60,500)*seg(74.3,76.4,.2)
fx+=.7*filt(no,30,140)*(seg(24.9,29)+.7*seg(61,68.5)+seg(77.8,84))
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
stab(.02,.1);boom(4.55,.7);boom(8,.8);aliento(8.6,1.2,.14)
whoosh(9.7,.6,.15);aliento(11,1.1,.14);aliento(12.8,1.1,.14);stab(15.25,.17);roar(16.4,1.6,.15)
boom(18.6,1);crujido(18.65,.35,.5);whoosh(18.7,.4,.4);aliento(19.2,.5,.2)
for k in range(9):crujido(21.3+k*.17,.12,.22)
boom(21.25,.7);knock(23.0,1);boom(23.0,1);whoosh(23.1,.5,.5)
for k in range(7):knock(23.5+k*.2,.4)
stab(25.0,.12);roar(25.2,1.8,.25);aliento(27.2,1.4,.18);roar(27,1.8,.22);stab(27.8,.1)
whoosh(29.4,.5,.5);whoosh(30.3,.9,.45);boom(30.9,1.3);knock(30.9,1);knock(31.0,.6)
for t in (34.05,34.65,35.28):
    for q in (0,.012):knock(t+q,1.5)
    boom(t,.7)
for k in range(11):knock(36.25+k*.21,.18)
for i,z in enumerate((74,78,81)):add(fx,40.6+i*.1,tone(z,1.6,.004,2.4),.07)
for k in range(6):knock(41.45+k*.19,.4)
boom(43.35,.8);boom(46.0,.9)
for t in (48.25,49.15,50.0):
    click(t,1.1);knock(t,.55);boom(t,.35)
crujido(52.15,.7,.5);whoosh(52.4,.6,.2);boom(52.2,.4)
boom(59.8,.5);boom(61.05,.9);roar(61.4,2,.14);boom(65.75,.7);stab(67.15,.1)
for t in (69.55,70.05,70.55):vibra(t)
for t in (72.45,74.1):
    add(fx,t,tone(88,.5,.003,8),.16);add(fx,t+.09,tone(93,.7,.003,7),.16)
bocina(74.5);bocina(75.2,.09,69);bocina(75.45,.1,64)
boom(78.2,.6);stab(78.95,.19);crujido(79.0,.8,.45);roar(79,1.4,.35);aliento(79.3,.8,.2)
stab(80.5,.14);boom(81.2,.8);roar(81.4,2.6,.2)
for t in np.arange(81.6,84.6,.62):lat(t,.7)
ir=rng.standard_normal(int(1.8*sr))*np.exp(-np.arange(int(1.8*sr))/sr*3.6);ir/=np.sqrt((ir**2).sum())
mus=mus+.4*fftconvolve(mus,ir)[:N];fx=fx+.22*fftconvolve(fx,ir)[:N]
env=filt(np.abs(voz),None,4);duck=1-.45*np.clip(env/.05,0,1)
rms=lambda x:np.sqrt((x**2).mean());print(rms(voz),rms(mus),rms(fx))
mus*=.24*rms(voz)/rms(mus);mix=voz+duck*mus+(.5+.5*duck)*fx*.30
fade=np.clip((END-ti)/.25,0,1);mix*=fade;mix*=.89/max(.89,np.abs(mix).max())
wavfile.write('mixF.wav',sr,(mix*32767).astype(np.int16))
