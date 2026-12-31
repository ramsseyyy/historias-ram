import sys,base64,os
from playwright.sync_api import sync_playwright
D=sys.argv[1];w=int(sys.argv[2]);os.makedirs(D,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--ignore-gpu-blocklist','--allow-file-access-from-files']);pg=b.new_page(viewport={'width':200,'height':300})
    pg.on('console',lambda m:print('C',m.text[:900]) if m.type=='error' else None);pg.on('pageerror',lambda e:print('E',str(e)[:400]))
    pg.goto(f'file:///home/claude/historias-ram/motor/indexM8.html?w={w}');pg.wait_for_function('window.READY');T=pg.evaluate('KEYS')+[130.1]
    a=sys.argv[3:]
    if a==['all']:a=[T[i]+(T[i+1]-T[i])*.62 for i in range(len(T)-1)]
    for g in map(float,a):
        i=max(k for k in range(len(T)-1) if T[k]<=g);open(f'{D}/{g:06.2f}.jpg','wb').write(base64.b64decode(pg.evaluate(f'frame({i},{g-T[i]},{T[i+1]-T[i]},{g})')[23:]))
