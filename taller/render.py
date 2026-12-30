import sys,json,subprocess,os
from playwright.sync_api import sync_playwright
T=json.load(open('t.json'));open('t.js','w').write('const T='+json.dumps(T))
m=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport=dict(width=1080,height=1920));pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('file://'+os.getcwd()+'/video.html');pg.evaluate("document.fonts.load('900 40px M').then(()=>draw(0))");pg.wait_for_timeout(300)
    if m=='s':
        for i,t in enumerate(map(float,sys.argv[2:])):pg.evaluate(f'draw({t})');pg.screenshot(path=f's{i:02}.jpg',type='jpeg',quality=85)
        print(pg.evaluate('SC'))
    else:
        k,n=int(sys.argv[2]),int(sys.argv[3]);N=round(T['dur']*30);r=range(N*k//n,N*(k+1)//n)
        f=subprocess.Popen(f'ffmpeg -y -loglevel error -f image2pipe -framerate 30 -c:v mjpeg -i - -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p tmp{k}.mp4'.split(),stdin=subprocess.PIPE)
        for i in r:pg.evaluate(f'draw({i/30})');f.stdin.write(pg.screenshot(type='jpeg',quality=92))
        f.stdin.close();assert f.wait()==0;os.rename(f'tmp{k}.mp4',f'p{k}.mp4');print(len(r))
    b.close()
