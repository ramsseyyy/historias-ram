import json,re
from PIL import ImageFont
W=json.load(open('audio/palabras.json'))
FP='/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'
FS=196;PX=FS/1.6
f=ImageFont.truetype(FP,1000)
from fontTools.ttLib import TTFont
o=TTFont(FP)['OS/2'];PX=FS*1000/(o.usWinAscent+o.usWinDescent)
KEY={}
def k(c,s):
    for x in s.split():KEY[x]=c
k('luz','regla dos contestó contestara fui salió chamarra mechón')
k('mar','voz oscuro frío')
k('rojo','tierra tronaron uno tres heladas tronó sonrió pies resbalaron traen contesta')
k('gente','mamá')
k('verde','regalado')
VOZ=[]
C=dict(luz='FFD93D',mar='3DE0FF',rojo='FF4D5E',gente='FF8AE2',verde='7CFF6B',act='FFE45C')
bgr=lambda h:h[4:6]+h[2:4]+h[0:2]
cln=lambda t:re.sub(r'["“”.,:;¿?¡!]','',t)
SP=48;items=[]
for i,x in enumerate(W):
    t=cln(x['text']).upper()
    pass
    t=t;key=x.get('voz') or KEY.get(cln(x['text']).lower());sc=1.14 if key else 1
    items.append(dict(t=t,key=key,sc=sc,w=f.getlength(t)/1000*PX*sc,s=x['start'],e=x['end'],p=x['text'][-1] in '.,:?!"' or (i+1<len(W) and W[i+1]['text']=='y')))
YT=[(0,1500),(2.83,1560),(4.9,1660),(7.6,1500),(12.3,1500),(14.2,1640),(16.9,1500),(19.05,1660),(24.65,1660),(27.8,1500),(35.0,1660),(36.75,1560),(38.6,1690),(41.05,1700),(44.35,1500),(48.65,1640),(50.2,1560),(53.15,1800),(56.0,1700),(58.95,1500),(61.9,340),(64.0,1500),(65.7,1810),(67.45,1500),(69.85,1660),(72.5,1560),(73.7,1690),(75.2,480),(77.85,1660),(83.6,1660),(91.6,1660),(94.7,1660),(98.8,1500),(100.05,1660)]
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
with open('subsH.ass','w') as fo:
    fo.write(H)
    for l,s,e,t in L:
        if e>s:fo.write(f"Dialogue: {l},{ts(s)},{ts(e)},S,,0,0,0,,{t}\n")
print(len(G),max(sum(c['w'] for c in g)+SP*(len(g)-1) for g in G));print(' | '.join(' '.join(c['t'] for c in g) for g in G))

def ev(a,y,fs,c,t,sh='',e=105.55):
    p="\\fscx40\\fscy40\\t(0,110,\\fscx118\\fscy118)\\t(110,230,\\fscx100\\fscy100)"+sh
    return (f"Dialogue: 0,{ts(a)},{ts(e)},S,,0,0,0,,{{\\pos(540,{y})\\fs{fs}\\1a&HFF&\\3c&H{c}&\\3a&H40&\\bord30\\blur22\\shad0{p}}}{t}\n"
            f"Dialogue: 1,{ts(a)},{ts(e)},S,,0,0,0,,{{\\pos(540,{y})\\fs{fs}\\1c&H{c}&{p}}}{t}\n")
pul="\\t(800,1000,\\fscx108\\fscy108)\\t(1000,1200,\\fscx100\\fscy100)\\t(1400,1600,\\fscx108\\fscy108)\\t(1600,1800,\\fscx100\\fscy100)"
with open('subsH.ass','a') as fo:
    fo.write(ev(102.45,170,130,'FFFFFF','¿TÚ LA')+ev(102.65,310,190,bgr('FFE45C'),'LLAMARÍAS?',pul)+ev(103.4,1680,200,bgr('FF4D5E'),'PARTE 5',pul)+ev(103.6,1830,95,'FFFFFF','EN MI PERFIL'))
