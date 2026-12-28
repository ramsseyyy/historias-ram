import base64
from playwright.sync_api import sync_playwright
D=[('ME TRAGÓ','¿Quién me jaló?','#ffd93d','#2a0a1e')]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--ignore-gpu-blocklist','--allow-file-access-from-files']);q=b.new_page();q.goto('file:///home/claude/historias-ram/motor/index10.html?w=1080');q.wait_for_function('window.READY');open('thK.png','wb').write(base64.b64decode(q.evaluate('mini()')[22:]));pg=b.new_page(viewport={'width':1080,'height':1920})
    for n,t,c,d in D:
        im=base64.b64encode(open('thK.png','rb').read()).decode()
        pg.set_content(f'''<style>*{{margin:0}}body{{width:1080px;height:1920px;position:relative;overflow:hidden;background:url(data:image/png;base64,{im}) center/cover;font-family:Poppins;font-weight:800;text-align:center;text-transform:uppercase}}
.g{{position:absolute;left:0;right:0;bottom:0;height:860px;background:linear-gradient(transparent,{d}99 45%,{d}e6 75%,{d})}}div.x{{position:absolute;left:0;right:0;line-height:1;paint-order:stroke fill;white-space:nowrap}}
.s{{top:1130px;font-size:80px;color:#fff;-webkit-text-stroke:14px #0a0a14;letter-spacing:1px}}
.p{{top:1235px;font-size:186px;color:{c};-webkit-text-stroke:40px #0a0a14;filter:drop-shadow(0 0 34px {c}aa) drop-shadow(0 12px 0 #0008);transform:rotate(-3deg);letter-spacing:-4px}}
.t{{top:1495px;font-size:104px;color:#fff;-webkit-text-stroke:24px #0a0a14;filter:drop-shadow(0 8px 0 #0008)}}</style>
<div class=g></div><div class="x s">La bolsa de las bolsas</div><div class="x p">{n}</div><div class="x t">{t}</div>''')
        pg.wait_for_timeout(400);pg.screenshot(path='../videos/bolsa-de-bolsas.png')
        print(pg.evaluate("[...document.querySelectorAll('.x')].map(e=>{const r=document.createRange();r.selectNodeContents(e);return Math.round(r.getBoundingClientRect().width)})"))
