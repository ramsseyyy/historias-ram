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
k('luz','ram celular letras mensaje grupo mesa cenar cenamos yo dos una foto tú soy piso trampa creyera creerle')
k('mar','abajo hoyo escribí escribieron luces casa puesta')
k('rojo','otro tres voces robado robaron golpes contestaron conteste llevan sacaron repitió sonrió alguien tierra misma mismo veces vengan nadie')
k('gente','mamá tía familia todos juntos')
k('abu','abuela')
VOZ=[]
C=dict(tia='FFD9A0',otro='FF8A3D',abu='C9A6FF',nina='FFA24D',luz='FFD93D',mar='3DE0FF',rojo='FF4D5E',gente='FF8AE2',verde='7CFF6B',act='FFE45C')
bgr=lambda h:h[4:6]+h[2:4]+h[0:2]
cln=lambda t:re.sub(r'["“”.,:;¿?¡!]','',t)
SP=48;items=[]
for i,x in enumerate(W):
    t=cln(x['text']).upper()
    pass
    t=t;key={'luz':'nina'}.get(x.get('voz'),x.get('voz')) or KEY.get(cln(x['text']).lower());sc=1.14 if key else 1
    items.append(dict(t=t,key=key,sc=sc,w=f.getlength(t)/1000*PX*sc,s=x['start'],e=x['end'],p=x['text'][-1] in '.,:?!"' or (i+1<len(W) and W[i+1]['text']=='y')))
YT=[(0,1620),(2.4,1500),(12.35,1730),(13.8,1500),(40.55,1195),(41.6,1500),(54.95,1690),(56.7,1500),(58.9,1560),(85.9,1730),(87.8,1500),(94.3,1015),(95.7,1500),(113.6,1740),(115,1660),(117.3,1560),(120.1,1500),(124.38,1730),(125.5,1560)]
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
with open('subsM8.ass','w') as fo:
    fo.write(H)
    for l,s,e,t in L:
        if e>s:fo.write(f"Dialogue: {l},{ts(s)},{ts(e)},S,,0,0,0,,{t}\n")
print(len(G),max(sum(c['w'] for c in g)+SP*(len(g)-1) for g in G));print(' | '.join(' '.join(c['t'] for c in g) for g in G))

def ev(a,y,fs,c,t,sh='',e=129.1):
    p="\\fscx40\\fscy40\\t(0,110,\\fscx118\\fscy118)\\t(110,230,\\fscx100\\fscy100)"+sh
    return (f"Dialogue: 0,{ts(a)},{ts(e)},S,,0,0,0,,{{\\pos(540,{y})\\fs{fs}\\1a&HFF&\\3c&H{c}&\\3a&H40&\\bord30\\blur22\\shad0{p}}}{t}\n"
            f"Dialogue: 1,{ts(a)},{ts(e)},S,,0,0,0,,{{\\pos(540,{y})\\fs{fs}\\1c&H{c}&{p}}}{t}\n")
pul="\\t(800,1000,\\fscx108\\fscy108)\\t(1000,1200,\\fscx100\\fscy100)\\t(1400,1600,\\fscx108\\fscy108)\\t(1600,1800,\\fscx100\\fscy100)"
Y_,Rj,Ti,Ab=bgr('FFD93D'),bgr('FF4D5E'),bgr('FFD9A0'),bgr('C9A6FF')
def tocs(ts_,col,xs,y,fin,fs=150):
    return ''.join(ev(a,y+(i%2)*26,fs,col,'TOC',e=fin).replace('pos(540,',f'pos({x},') for i,(a,x) in enumerate(zip(ts_,xs)))
with open('subsM8.ass','a') as fo:
    fo.write(tocs((33.62,33.97,34.32),Y_,(210,540,870),300,34.7))
    fo.write(tocs((36.86,37.06,37.26),Rj,(200,520,840),1420,37.48,130)+tocs((38.26,38.46,38.66),Rj,(240,560,880),1420,38.86,130)+tocs((40.0,40.2,40.4),Rj,(220,540,860),1650,40.58,140))
    fo.write(tocs((46.15,46.62),Ti,(340,740),420,47.06,120))
    fo.write(tocs((101.35,101.7,102.05),Ab,(210,540,870),1650,102.43)+tocs((104.3,104.65,105.0),Rj,(210,540,870),250,105.56)+tocs((106.62,107.04),Y_,(340,740),250,107.53))
    fo.write(ev(127.2,170,190,'FFFFFF','¿TÚ VAS',e=129.6)+ev(127.4,345,190,bgr('FFE45C'),'A CENAR?',pul,e=129.6)+ev(127.8,1610,110,'FFFFFF','MAÑANA:',e=129.6)+ev(128.0,1765,170,Rj,'LA LLORONA',pul,e=129.6))
