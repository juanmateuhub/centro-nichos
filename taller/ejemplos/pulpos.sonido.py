from lib_sonido import *
m=np.zeros(N);x=np.zeros(N);b=60/112/4;st=lambda n:220*2**(n/12)
DOS=W(1,5)-.08;MEN=W(1,6)-.06;PER=W(2,5)-.08;OCH=W(2,8)-.06;FUG=W(3,4)+.02;TUB=W(3,10)-.05;MUE=W(5,3)-.08;NAC=W(5,5)-.05;NAD=W(5,8)-.1;CLA=W(6,6)-.08;ABR=W(7,4)-.1;SAL=W(11,7)-.1;FIR=W(11,13)-.08
ch=[(-12,-9,-5),(-12,-9,-5),(-7,-4,0),(-5,-1,2)]
mute=[(DOS-.05,MEN),(MUE,NAD-.05)]
def cor(a,z,d=.4):t=tt(d);return np.sin(2*np.pi*(a*t+(z-a)*t*t/d/2))*np.sin(np.pi*t/d)**.6
def bub():return cor(380+rng.random()*200,1100+rng.random()*500,.09)
k=0
while k*b<T['dur']:
    t=k*b;s=k%16;c=ch[(k//16)%4];k+=1
    if any(p<=t<q for p,q in mute):continue
    sad=NAD-.1<=t<A[6]-.2;furt=FUG<=t<TUB
    if not sad and not furt:
        if s in(0,8):add(m,kick(),t,.8)
        if s in(4,12):add(m,clap(),t,.75)
        if s%4==2:add(m,hat(),t,.7)
    if s in(0,3,6,10,12):add(m,bass(st(c[0])),t,.32 if not sad else .16)
    if s in(2,5,7,10,14):add(m,pl(st(c[(s*3)%3 if s%2 else (s//2)%3]+24),.22),t,.2)
    if s in(4,12) and not sad and not furt:
        for n in c:add(m,pl(st(n+12),.12),t,.12)
for i in range(1,13):add(x,whoosh(),A[i]-.17,.5)
for i in range(46):add(x,bub(),rng.random()*T['dur'],.07)
add(x,boom(),0,.5);add(x,ding(700),.03,.25)
for i in range(12):add(x,pop(900-i*50),A[1]+.15+(DOS-A[1]-.15)*(i/12)**.8,.22)
add(x,boom(),DOS,.9);add(x,brass(st(-5),.5),DOS,.35)
for i,n in enumerate((0,4,7)):add(x,brass(st(n),.5),MEN+i*.07,.45)
for i in range(26):add(x,ding(1300+rng.random()*1500),A[2]+i*.055,.06)
add(x,ding(1000),A[2]+1.5,.25)
for q in(PER+.18,PER+.42):add(x,cor(420,230,.13),q,.7);add(x,noise(.1,300,1800)*.8,q,.4)
for i in range(8):add(x,cor(300+i*60,700+i*80,.12),OCH+i*.07,.4)
add(x,boom(),W(2,10)-.05,.9)
for i in range(3):add(x,noise(.12,900,4000),A[3]+.1+i*.17,.5)
add(x,pop(300),W(3,2)+.08,1.1);add(x,ding(1500),W(3,2)+.25,.2)
for i in range(6):add(x,pl(st([-12,-9,-6][i%3]),.16),FUG+.05+i*.2,.5);add(x,lp(noise(.08,100,900),800),FUG+.1+i*.2,.8)
add(x,cor(900,200,.7),TUB+.1,.35);add(x,noise(.7,200,1600)*np.linspace(0,1,int(.7*sr)),TUB+.1,.5);add(x,noise(.4,300,6000)*np.exp(-np.arange(int(.4*sr))/sr*9),A[4]-.32,.9)
for i in range(3):add(x,pop(500+i*130),W(4,1)+i*.14,.5)
for i,n in enumerate((0,4,7)):add(x,brass(st(n),.35),W(4,4)-.1+i*.05,.3)
for i,n in enumerate((0,-1,-3)):add(x,brass(st(n-5),.5),MUE+i*.2,.4)
add(x,ding(2100),MUE+.5,.2)
for i in range(14):add(x,pop(700+rng.random()*600),NAC+.1+rng.random()*.55,.3)
for i in range(3):add(x,pop(420-i*50),NAD+.1+i*.13,.5)
add(x,boom(),W(5,10)-.05,.7)
for i,n in enumerate((0,4,7,12)):add(x,brass(st(n),.5),W(6,4)-.1+i*.08,.42)
for i in range(3):add(x,ding(1900),CLA+.1+i*.13,.28)
add(x,pop(700),W(7,3)-.1,.5)
for i in range(8):q=ABR+.14+i*.13;add(x,noise(.03,2000,9000),q,1.2);add(x,pop(1100+i*70),q+.03,.4)
for i in range(5):add(x,pop(300+i*90),A[8]+.17+i*.12,.5)
add(x,ding(1200),W(8,3)-.05,.3);add(x,cor(420,420,.12),W(8,5),.25)
add(x,pop(330),W(9,4)-.02,.8);add(x,pop(800),W(9,7)-.08,.6)
for i in range(15):add(x,pop(520+i*45),W(9,9)-.2+i*1.1/16,.2)
for k_ in(5,7,9,12):q=W(10,k_)-.12;add(x,cor(260,900,.22),q,.55);add(x,noise(.07,300,3000),q+.27,.9);add(x,cor(800,300,.3),q+.32,.35)
add(x,brass(st(-7),.6),W(10,13)-.1,.45);add(x,boom(),W(10,16)-.05,1.0)
for i,n in enumerate((0,0,0,4,7)):add(x,brass(st(n),.3),A[11]-.05+[0,.15,.3,.4,.55][i],.42)
add(x,ding(1500),W(11,6)-.05,.35)
for i in range(8):add(x,pop(600+i*70),SAL+i*.07,.4)
add(x,noise(1.2,400,4500)*(.4+.6*(np.sin(2*np.pi*7*np.arange(int(1.2*sr))/sr)>0)),SAL+.2,.16)
for i in range(6):add(x,noise(.17,1500,6500)*np.sin(np.pi*np.arange(int(.17*sr))/(.17*sr)),FIR+.2+i*.21,.7)
add(x,boom(),FIR+1.5,.7)
add(x,pop(600),W(12,3)-.05,.7);add(x,pop(780),W(12,5)-.05,.7);add(x,pop(900),B[12]+.15,.5)
for i in range(7):add(x,noise(.02,2000,8000),B[12]+.2+i*.05,.8)
mezclar(m,x)
