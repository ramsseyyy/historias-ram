import json,re
from PIL import ImageFont
W=[w for w in json.load(open('audio/palabras.json')) if w['start']<121.3]
FP='/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'
FS=196;PX=FS/1.6
f=ImageFont.truetype(FP,1000)
from fontTools.ttLib import TTFont
o=TTFont(FP)['OS/2'];PX=FS*1000/(o.usWinAscent+o.usWinDescent)
KEY={}
def k(c,s):
    for x in s.split():KEY[x]=c
k('luz','chaleco amarillo faros luces')
k('mar','ram neblina curva recta')
k('rojo','kilómetro ochenta ocho cortina vacío caído blanco nunca frenó')
k('verde','salvando gracias')
VOZ=[]
C=dict(tio='7CFF6B',radio='3DE0FF',senor='FF9A3D',luz='FFD93D',mar='3DE0FF',rojo='FF4D5E',gente='FF8AE2',verde='7CFF6B',act='FFE45C')
bgr=lambda h:h[4:6]+h[2:4]+h[0:2]
cln=lambda t:re.sub(r'["“”.,:;¿?¡!]','',t)
SP=48;items=[]
for i,x in enumerate(W):
    t=cln(x['text']).upper()
    pass
    t=t;key=x.get('voz') or KEY.get(cln(x['text']).lower());sc=1.14 if key else 1
    items.append(dict(t=t,key=key,sc=sc,w=f.getlength(t)/1000*PX*sc,s=x['start'],e=x['end'],p=x['text'][-1] in '.,:?!"' or (i+1<len(W) and W[i+1]['text']=='y')))
YT=[(0,1500),(2.2,1560),(4.05,1400),(6.2,1500),(12.0,1560),(12.65,1500),(18.2,1560),(22.2,1400),(24.6,1640),(26,1640),(27.2,1640),(28.9,1640),(30.3,1500),(33,1560),(34.4,1480),(41,1450),(43.4,1500),(46.75,1640),(48.7,1500),(50.3,1580),(51.7,1500),(56.3,1500),(58,1500),(60.3,1560),(62.6,1580),(64.2,1500),(66.5,1560),(69.6,1560),(71.7,1600),(73.95,1500),(77.5,1560),(78.9,1500),(85.2,1560),(87,1640),(89.7,1580),(93,1500),(97,1640),(98.7,1560),(102.7,1450),(104.6,1500),(105.7,1580),(107.7,1450),(109.7,1580),(111.4,1660),(113.4,1500),(119.1,1450),(120.3,1560),(121.3,1650)]
YS=lambda q:[y for t,y in YT if t<=q+.03][-1]
G=[];cur=[]
for it in items:
    if cur and (sum(c['w'] for c in cur)+it['w']+SP*len(cur)>900 or len(cur)>=4):G.append(cur);cur=[]
    cur.append(it)
    if it['p']:G.append(cur);cur=[]
if cur:G.append(cur)
# evita palabras cortas sueltas al final
ts=lambda t:f"{int(t//3600)}:{int(t%3600//60):02d}:{t%60:05.2f}"
H=f"""[Script Info]
PlayResX: 1080
PlayResY: 1920
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding
Style: S,Poppins,{FS},&H00FFFFFF,&H0,&H00140A06,&H78000000,-1,0,0,0,100,100,0,0,1,12,7,5,0,0,0,1

[Events]
Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text
"""
L=[]
for gi,g in enumerate(G):
    tw=sum(c['w'] for c in g)+SP*(len(g)-1);x=540-tw/2;q=g[0]['s'];Y=YS(q)
    ns=G[gi+1][0]['s'] if gi+1<len(G) else g[-1]['e']+.3
    end=min(ns,g[-1]['e']+.32)
    for j,c in enumerate(g):
        cx=x+c['w']/2;x+=c['w']+SP;s=c['s'];n=g[j+1]['s'] if j+1<len(g) else end;n=max(n,s+.06)
        b=int(c['sc']*100);col=C[c['key'] or 'act'];tilt=(-5 if (gi+j)%2 else 5) if c['key'] else 0
        d=int((end-s)*1000);out=f"\\t({max(0,d-90)},{d},\\alpha&HFF&\\fscx{int(b*.8)}\\fscy{int(b*.8)})" if end-s>.25 else ''
        pop=f"\\fscx{int(b*.45)}\\fscy{int(b*.45)}\\frz{tilt}\\t(0,90,\\fscx{int(b*1.2)}\\fscy{int(b*1.2)})\\t(90,190,\\fscx{b}\\fscy{b}\\frz0)"
        back='' if c['key'] else f"\\t({int((n-s)*1000)},{int((n-s)*1000)+80},\\1c&HFFFFFF&)"
        # brillo de color detrás de la palabra activa
        ge=max(n,s+.2) if not c['key'] else end
        L.append((0,s,ge,f"{{\\move({cx:.0f},{Y+34},{cx:.0f},{Y},0,110)\\1a&HFF&\\3c&H{bgr(col)}&\\3a&H50&\\bord26\\blur18\\shad0{pop}}}{c['t']}"))
        L.append((1,s,end,f"{{\\move({cx:.0f},{Y+34},{cx:.0f},{Y},0,110)\\1c&H{bgr(col)}&{pop}{back}{out}}}{c['t']}"))
with open('subsI.ass','w') as fo:
    fo.write(H)
    for l,s,e,t in L:
        if e>s:fo.write(f"Dialogue: {l},{ts(s)},{ts(e)},S,,0,0,0,,{t}\n")
print(len(G),max(sum(c['w'] for c in g)+SP*(len(g)-1) for g in G));print(' | '.join(' '.join(c['t'] for c in g) for g in G))

def ev(a,y,fs,c,t,sh='',e=124.6):
    p="\\fscx40\\fscy40\\t(0,110,\\fscx118\\fscy118)\\t(110,230,\\fscx100\\fscy100)"+sh
    return (f"Dialogue: 0,{ts(a)},{ts(e)},S,,0,0,0,,{{\\pos(540,{y})\\fs{fs}\\1a&HFF&\\3c&H{c}&\\3a&H40&\\bord30\\blur22\\shad0{p}}}{t}\n"
            f"Dialogue: 1,{ts(a)},{ts(e)},S,,0,0,0,,{{\\pos(540,{y})\\fs{fs}\\1c&H{c}&{p}}}{t}\n")
pul="\\t(800,1000,\\fscx108\\fscy108)\\t(1000,1200,\\fscx100\\fscy100)\\t(1400,1600,\\fscx108\\fscy108)\\t(1600,1800,\\fscx100\\fscy100)"
with open('subsI.ass','a') as fo:
    fo.write(ev(121.45,185,130,'FFFFFF','¿QUIÉN VIENE')+ev(121.65,330,215,bgr('FF4D5E'),'ATRÁS?',pul)+ev(122.35,1630,205,bgr('FFE45C'),'PARTE 2',pul)+ev(122.55,1770,120,'FFFFFF','MAÑANA'))
