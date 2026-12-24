import base64,os,subprocess,sys
# uso: python3 render5.py 0|1 [pagina] [carpeta]
PG=sys.argv[2] if len(sys.argv)>2 else 'index4.html';OUT=sys.argv[3] if len(sys.argv)>3 else 'sc5'
from playwright.sync_api import sync_playwright
FPS=30;m=int(sys.argv[1]);os.makedirs(OUT,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--ignore-gpu-blocklist','--allow-file-access-from-files']);pg=b.new_page(viewport={'width':200,'height':300})
    pg.goto('file:///home/claude/historias-ram/motor/'+PG+'?w=1080');pg.wait_for_function('window.READY');T=pg.evaluate('KEYS')[:-1]+[pg.evaluate('KEYS')[-1]];F=[round(t*FPS) for t in T]
    for i in (range(len(T)-1) if m==0 else reversed(range(len(T)-1))):
        o=f'{OUT}/{i:02d}.mp4';L=f'{OUT}/{i:02d}.lock'
        if os.path.exists(o):continue
        try:os.close(os.open(L,os.O_CREAT|os.O_EXCL))
        except FileExistsError:continue
        ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-vf','scale=out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-crf','15','-preset','ultrafast','-r','30',f'{OUT}/{i:02d}.tmp.mp4'],stdin=subprocess.PIPE)
        for f in range(F[i],F[i+1]):
            t=max(0,f/FPS-T[i]);ff.stdin.write(base64.b64decode(pg.evaluate(f'frame({i},{t},{T[i+1]-T[i]},{f/FPS})')[23:]))
        ff.stdin.close();assert ff.wait()==0;os.rename(f'{OUT}/{i:02d}.tmp.mp4',o);print(i,F[i+1]-F[i],flush=True)
print('LISTO')
