"""Une al narrador con las voces de personajes y saca audio/voz.mp3 y audio/palabras.json.
Uso: python3 unir.py CARPETA   (la carpeta trae los .mp3, n.json con palabras del narrador y plan.json)
plan.json: lista de pasos. ["n",desde,hasta] narrador | ["c",[[archivo,desde,hasta,efecto,db,izq,der],...],pausa_antes,pausa_despues,[palabras con [texto,ini,fin] relativos],color] | ["p",segundos]"""
import subprocess as sp,numpy as np,sys,json,os
from scipy.io import wavfile
D=sys.argv[1];sr=44100;P=json.load(open(D+'/plan.json'));W=json.load(open(D+'/n.json'))
def rd(f,af=None,raw=None):
    c=['ffmpeg','-v','error']+(['-f','f32le','-ar',str(sr),'-ac','1','-i','-'] if raw is not None else ['-i',f])+(['-af',af] if af else [])+['-ac','1','-ar',str(sr),'-f','f32le','-']
    return np.frombuffer(sp.run(c,input=raw,capture_output=True,check=True).stdout,np.float32).astype(float)
S={};g=lambda f:S.setdefault(f,rd(f'{D}/{f}.mp3'))
act=lambda x:np.sqrt((x[np.abs(x)>.02]**2).mean())
def fade(x,a=.01,b=.03):
    x=x.copy();n,m=int(a*sr),int(b*sr);x[:n]*=np.linspace(0,1,n);x[-m:]*=np.linspace(1,0,m);return x
FX={'lejos':'highpass=f=160,lowpass=f=3600,aecho=0.85:0.75:55|120|210:0.32|0.22|0.14','susurro':'highpass=f=110,equalizer=f=4500:t=q:w=1.2:g=2,acompressor=threshold=-24dB:ratio=3:attack=5:release=80','cel':'highpass=f=330,lowpass=f=3400,acompressor=threshold=-22dB:ratio=3','puerta':'highpass=f=140,lowpass=f=1900,aecho=0.9:0.6:28|60:0.25|0.15,acompressor=threshold=-24dB:ratio=2.5','grave':'rubberband=pitch=0.93,highpass=f=100,lowpass=f=4200,aecho=0.85:0.8:70|150|260:0.4|0.3|0.2','grave2':'rubberband=pitch=0.96,acompressor=threshold=-24dB:ratio=3,aecho=0.9:0.7:40|90:0.2|0.12','limpio':'highpass=f=80','radio':'highpass=f=420,lowpass=f=2700,acompressor=threshold=-28dB:ratio=6:attack=2:release=60,acrusher=bits=9:mix=0.35:mode=log','falsa':'rubberband=pitch=0.86,highpass=f=90,lowpass=f=6200,chorus=0.8:0.85:38|61:0.35|0.28:0.5|0.8:2.4|3.1,equalizer=f=2600:t=q:w=1.2:g=5,acompressor=threshold=-24dB:ratio=3:attack=5:release=80,aecho=0.92:0.55:70|150:0.25|0.16','nino1':'rubberband=pitch=1.1,highpass=f=160,aecho=0.9:0.6:120|260:0.3|0.18','nino2':'rubberband=pitch=0.9,highpass=f=140,aecho=0.9:0.6:140|290:0.3|0.18','abierto':'highpass=f=120,aecho=0.9:0.6:110|240:0.28|0.16','reves':'areverse,rubberband=pitch=0.86,chorus=0.8:0.85:38|61:0.35|0.28:0.5|0.8:2.4|3.1,highpass=f=100,lowpass=f=6500,equalizer=f=2600:t=q:w=1.2:g=4','rio2':'highpass=f=120,lowpass=f=7000,equalizer=f=3000:t=q:w=1.2:g=3,acompressor=threshold=-24dB:ratio=3:attack=5:release=80,chorus=0.85:0.9:45:0.22:0.25:2,aecho=0.95:0.5:90|210|390:0.28|0.2|0.13','rio':'highpass=f=140,lowpass=f=5200,chorus=0.7:0.8:45|60:0.35|0.3:0.25|0.4:2|1.5,aecho=0.85:0.85:90|210|390:0.45|0.32|0.2'}
REF=act(g('n'));buf=np.zeros((int(200*sr),2));pos=0;out=[]
def put(x,t,l=1,r=1):
    i=int(t*sr);buf[i:i+len(x),0]+=x*l;buf[i:i+len(x),1]+=x*r
for s in P:
    if s[0]=='p':pos+=s[1]
    elif s[0]=='n':
        a,b=s[1:3];b=min(b,len(g('n'))/sr);put(fade(g('n')[int(a*sr):int(b*sr)],.006,.012),pos)
        out+=[dict(text=w['text'],start=round(w['start']-a+pos,3),end=round(w['end']-a+pos,3)) for w in W if a-.05<=w['start']<b];pos+=b-a
    else:
        pos+=s[2];d=0
        for f,a,b,fx,db,l,r in s[1]:
            x=np.concatenate([fade(g(f)[int(a*sr):int(b*sr)]),np.zeros(int(.7*sr))]);y=rd(None,FX[fx],x.astype(np.float32).tobytes());y=y/np.abs(y).max()*.8;y=np.tanh(y*REF/act(y)*10**(db/20)*1.05)/1.05;put(y,pos,l,r);d=max(d,b-a)
        out+=[dict(text=t,start=round(pos+i,3),end=round(pos+j,3),voz=s[5]) for t,i,j in s[4]];pos+=d+s[3]
buf=buf[:int((pos+.3)*sr)];buf*=.9/np.abs(buf).max();wavfile.write('/tmp/u.wav',sr,(buf*32767).astype(np.int16))
os.makedirs('audio',exist_ok=True);sp.run(['ffmpeg','-v','error','-y','-i','/tmp/u.wav','-af','loudnorm=I=-15:TP=-1.5','-ar','44100','-b:a','192k','audio/voz.mp3'],check=True)
json.dump(out,open('audio/palabras.json','w'),ensure_ascii=False)
print('dur',round(pos+.3,2));print(' '.join(f"{w['text']}[{w['start']:.1f}]" for w in out))
