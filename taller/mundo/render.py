# python3 render.py s 0.5 3 ...  -> fotogramas sueltos s00.jpg   |  python3 render.py v -> p.mp4 completo (reparte entre los núcleos)
import sys,json,subprocess,os,time,base64
from playwright.sync_api import sync_playwright
T=json.load(open('t.json'));m=sys.argv[1]
def abrir(p):
    b=p.chromium.launch(args=['--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--allow-file-access-from-files']);g=b.new_page(viewport=dict(width=1080,height=1920));g.on('pageerror',lambda e:print('ERR',e,flush=True));g.on('console',lambda e:print('·',e.text[:300],flush=True) if e.type in('error','log') else None);g.set_default_timeout(240000);g.goto('file://'+os.getcwd()+'/video.html');g.wait_for_function('window.listo');return b,g
if m in 'sv':open('t.js','w').write('const TT='+json.dumps(T));subprocess.run('npx esbuild escenas.js --bundle --minify --format=iife --outfile=b.js --log-level=warning'.split(),check=True)
if m=='s':
    with sync_playwright() as p:
        b,g=abrir(p);json.dump(dict(cut=g.evaluate('CUT'),golpes=g.evaluate('GOLPES')),open('cortes.json','w'))
        q=time.time();ts=sys.argv[2:]
        for i,t in enumerate(ts):open(f's{i:02}.jpg','wb').write(base64.b64decode(g.evaluate(f'jpg({t})')))
        print('ms por imagen',round((time.time()-q)/len(ts)*1000));b.close()
elif m=='v':
    q=time.time();n=os.cpu_count() or 2;P=[subprocess.Popen([sys.executable,'render.py','k',str(k),str(n)]) for k in range(n)];assert not any([x.wait() for x in P])
    open('c.txt','w').write(''.join(f'file p{k}.mp4\n' for k in range(n)));subprocess.run('ffmpeg -y -loglevel error -f concat -i c.txt -c copy p.mp4'.split(),check=True);print('render',round(time.time()-q),'s')
else:
    k,n=int(sys.argv[2]),int(sys.argv[3]);N=round(T['dur']*30);r=range(N*k//n,N*(k+1)//n)
    with sync_playwright() as p:
        b,g=abrir(p);f=subprocess.Popen(f'ffmpeg -y -loglevel error -f image2pipe -framerate 30 -c:v mjpeg -i - -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p tmp{k}.mp4'.split(),stdin=subprocess.PIPE)
        for i in range(r.start,r.stop,8):
            for x in g.evaluate(f'[...Array({min(8,r.stop-i)})].map((_,j)=>jpg(({i}+j)/30))'):f.stdin.write(base64.b64decode(x))
        f.stdin.close();assert f.wait()==0;os.rename(f'tmp{k}.mp4',f'p{k}.mp4');b.close()
