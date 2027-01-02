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
k('luz','ram grabación vela platos brazo revés derecho ventana tú entendí hambre')
k('mar','canal agua río eco lista forma')
k('rojo','llorona peligro tocaba llevaba nadie oyó acerques dos escondida puerta llanto sola falsa')
k('gente','niña mamá cien mujer verdad')
k('abu','abuela')
k('nina','lupe')
VOZ=[]
C=dict(falsa='35C8FF',rio='E6F7FF',abu='C9A6FF',nina='FF9ADF',luz='FFD93D',mar='3DE0FF',rojo='FF4D5E',gente='7CFF6B',act='FFE45C')
bgr=lambda h:h[4:6]+h[2:4]+h[0:2]
cln=lambda t:re.sub(r'["“”.,:;¿?¡!]','',t)
SP=48;items=[]
for i,x in enumerate(W):
    x['text']=re.sub(r'e{2,}','e',x['text']) if 'upee' in x['text'] else x['text'];t=cln(x['text']).upper()
    pass
    t=t;key={'luz':'nina'}.get(x.get('voz'),x.get('voz')) or KEY.get(cln(x['text']).lower());sc=1.14 if key else 1
    items.append(dict(t=t,key=key,sc=sc,w=f.getlength(t)/1000*PX*sc,s=x['start'],e=x['end'],p=x['text'][-1] in '.,:?!"' or (i+1<len(W) and W[i+1]['text']=='y')))
YT=[(0,1520),(2.84,1600),(3.95,1560),(8.98,1620),(10.58,1560),(15.98,1560),(17.48,1500),(22.2,1560),(24.66,330),(27.1,1560),(29.34,1500),(32.3,1560),(36.72,1560),(38.12,1060),(40.2,1640),(41.3,1500),(43.05,1560),(46.08,1600),(47.4,1500),(49.36,1600),(51.05,1500),(53.1,1680),(53.98,1560),(56.78,1600),(61.5,1620),(62.56,1500),(66.54,1560),(69.76,1500),(70.76,1600),(76.64,1500),(77.64,1560),(82.14,1560),(83.36,1620),(88.8,1560),(97.5,1640),(98.62,1500),(101.96,1640),(103.36,1660),(104.7,1500),(107.9,1620),(109.14,1500),(110.84,1560),(114.26,1500),(116.1,1600),(119.96,520),(122.06,1560),(122.7,520)]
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
with open('subsL2.ass','w') as fo:
    fo.write(H)
    for l,s,e,t in L:
        if e>s:fo.write(f"Dialogue: {l},{ts(s)},{ts(e)},S,,0,0,0,,{t}\n")
print(len(G),max(sum(c['w'] for c in g)+SP*(len(g)-1) for g in G));print(' | '.join(' '.join(c['t'] for c in g) for g in G))

def ev(a,y,fs,c,t,sh='',e=126.5):
    p="\\fscx40\\fscy40\\t(0,110,\\fscx118\\fscy118)\\t(110,230,\\fscx100\\fscy100)"+sh
    return (f"Dialogue: 0,{ts(a)},{ts(e)},S,,0,0,0,,{{\\pos(540,{y})\\fs{fs}\\1a&HFF&\\3c&H{c}&\\3a&H40&\\bord30\\blur22\\shad0{p}}}{t}\n"
            f"Dialogue: 1,{ts(a)},{ts(e)},S,,0,0,0,,{{\\pos(540,{y})\\fs{fs}\\1c&H{c}&{p}}}{t}\n")
pul="\\t(800,1000,\\fscx108\\fscy108)\\t(1000,1200,\\fscx100\\fscy100)\\t(1400,1600,\\fscx108\\fscy108)\\t(1600,1800,\\fscx100\\fscy100)"
Y_,Rj,Ti,Ab=bgr('FFD93D'),bgr('FF4D5E'),bgr('FFD9A0'),bgr('C9A6FF')
with open('subsL2.ass','a') as fo:
    for t,x in ((4.25,250),(4.55,540),(4.85,830)):fo.write(ev(t,330,150,Rj,'TOC',e=5.3).replace('pos(540,',f'pos({x},'))
    for t,e in ((85.95,87.15),(87.25,88.7)):fo.write(ev(t,1500,210,bgr('35C8FF'),'¡ÁBREME!',e=e).replace('\\pos(','\\fry180\\pos('))
    fo.write(ev(124.65,230,190,'FFFFFF','¿QUIÉN')+ev(124.85,430,215,bgr('FFE45C'),'FALTA?',pul)+ev(125.15,1530,100,bgr('7CFF6B'),'MAÑANA:')+ev(125.3,1655,118,'FFFFFF','LA LICUADORA')+ev(125.45,1775,118,'FFFFFF','DE MI ABUELA'))
