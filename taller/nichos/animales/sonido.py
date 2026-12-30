from lib_sonido import *
import subprocess
# voz del perro: más grave, misma duración
HABLA=(2,5,7,10,13);PT=.8
for i in HABLA:
    a=int((A[i]-.03)*sr);z=int((B[i]+.06)*sr);sf.write('_p.wav',v[a:z],sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','_p.wav','-af',f'asetrate={int(sr*PT)},aresample={sr},atempo={1/PT}','_q.wav'],check=True)
    q,_=sf.read('_q.wav');n=z-a;q=np.pad(q,(0,max(0,n-len(q))))[:n];f=min(400,n//4);q[:f]*=np.linspace(0,1,f);q[-f:]*=np.linspace(1,0,f)
    q*=np.sqrt((v[a:z]**2).mean()/((q**2).mean()+1e-9))*1.05;v[a:z]=q
m=np.zeros(N);x=np.zeros(N);b=60/108/4;st=lambda n:220*2**(n/12)
ch=[(-12,-8,-5),(-3,0,4),(-7,-3,0),(-5,-1,2)]
BOCA=W(1,10)-.1;EB=W(2,9)-.06;SI=W(5,3)-.08;INS=W(7,3)-.08;VAC=W(8,13)-.05;NOC=W(8,15)-.1;CRO=W(10,4)-.1;VOT=W(11,5)-.1;UNA=W(11,9)-.08;IG=W(13,7)-.12
mute=[(BOCA,A[2]+.1),(B[4],A[5]+.05),(B[6],A[7]),(UNA-.05,A[12]-.1)]
def cor(a,z,d=.4):t=tt(d);return np.sin(2*np.pi*(a*t+(z-a)*t*t/d/2))*np.sin(np.pi*t/d)**.6
def guau(f=330):t=tt(.17);return lp(np.tanh(3*np.sin(2*np.pi*(f*t-f*1.6*t*t)))*np.sin(np.pi*t/.17)**.7+rng.normal(size=len(t))*.25*np.exp(-t*30),1700)
k=0
while k*b<T['dur']:
    t=k*b;s=k%16;c=ch[(k//16)%4];k+=1
    if any(p<=t<q for p,q in mute):continue
    if A[12]-.1<=t<A[14]-.2: # noche: solo notas suaves
        if s%4==0:add(m,pl(st(c[(s//4)%3]+12),1.1),t,.32)
        if t>=IG and s%4==2:add(m,pl(st(c[(s//4)%3]+24),.9),t,.22)
        if s==0:add(m,bass(st(c[0])),t,.14)
        continue
    if s in(0,7,8):add(m,kick(),t,.8)
    if s in(4,12):add(m,clap(),t,.75)
    if s%4==2:add(m,hat(),t,.7)
    if s in(0,3,6,8,11,14):add(m,bass(st(c[0])),t,.3)
    if s in(2,5,8,10,13):add(m,pl(st(c[(s//2)%3]+24),.2),t,.2)
    if s in(4,12):
        for n in c:add(m,pl(st(n+12),.12),t,.12)
for i in range(1,15):add(x,whoosh(),A[i]-.17,.5)
add(x,boom(),0,.5);add(x,guau(),.02,.5);add(x,ding(700),.05,.2)
for i in range(3):add(x,ding(1900+i*200),A[1]+.6+i*.5,.12)
add(x,pop(300),W(1,8)-.1,.9);add(x,brass(st(-9),.6),BOCA+.1,.4)
add(x,boom(),W(2,2),.7);add(x,cor(900,300,.5),W(2,5)-.1,.35)
for i in range(6):add(x,noise(.07,1500,7000),W(2,5)+.05+i*.17,.7)
add(x,noise(.25,200,1500),EB,1);add(x,boom(),EB+.1,.7);add(x,brass(st(-6),.6),W(2,11),.45)
add(x,pop(700),W(3,4),.8)
for i in range(4):add(x,pop(500+i*90),A[3]+.3+i*.22,.35)
for i in range(6):add(x,pop(560+i*90),W(3,7)-.1+.48+i*.22,.35)
for i in range(16):add(x,noise(.02,2000,8000),W(3,7)+i*.12,.8)
add(x,ding(1500),W(3,17)+.2,.4)
for i in range(3):add(x,ding(900+(i%2)*300),A[4]+.15+i*.16,.25)
add(x,pop(600),W(4,6),.6);add(x,pop(300),W(4,8)-.1,.7);add(x,boom(),W(5,2),.8)
for i in range(2):add(x,lp(noise(.6,80,700),600)*np.sin(np.pi*np.arange(int(.6*sr))/(.6*sr)),SI+.1+i*.65,1.1)
for i,n in enumerate((7,4)):add(x,ding(st(n+12)),W(6,2)-.1+i*.22,.45)
for i in range(4):add(x,ding(1100+(i%2)*260),A[7]-.1+i*.13,.22)
add(x,brass(st(-6),.7),INS,.5);add(x,boom(),INS,.8)
add(x,noise(.12,300,3000),W(8,3),.7);add(x,cor(320,180,.18),W(8,4),.5)
add(x,pop(300),VAC,.9);add(x,brass(st(-10),.4),VAC+.1,.3);add(x,cor(300,900,.25),NOC,.4);add(x,ding(1700),W(8,18),.3)
for i in range(3):add(x,noise(.09,150,1400),A[9]+.52+i*.449,1.6);add(x,boom(),A[9]+.52+i*.449,.4)
add(x,guau(),W(9,6)-.02,.35)
add(x,boom(),A[10],.8);add(x,cor(300,800,.22),CRO,.5);add(x,brass(st(-5),.6),W(10,5),.4)
for i in range(16):add(x,pop(400+rng.random()*500),VOT+rng.random()*.8,.2)
add(x,brass(st(-7),.4),W(11,7),.4);add(x,boom(),UNA,1)
for i in range(60):add(x,clap(),UNA+.25+rng.random()*.85,.16)
for i in range(14):add(x,noise(.02,1500,5000),A[13]+i*.13,.6)
add(x,noise(.2,200,1500),IG,.5)
for i,n in enumerate((0,4,7,12)):add(x,pl(st(n+12),.9),W(13,9)-.1+i*.09,.5)
add(x,guau(300),B[13]+.35,.35)
add(x,pop(600),W(14,4)-.05,.7);add(x,pop(780),W(14,7)-.05,.7);add(x,pop(900),B[14]+.15,.5)
for i in range(7):add(x,noise(.02,2000,8000),B[14]+.2+i*.05,.8)
mezclar(m,x)
