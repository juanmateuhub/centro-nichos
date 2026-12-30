# EJEMPLO (hormigas): copia a sonido.py y cambia compás, acordes y momentos de los efectos
from lib_sonido import *
D1=W(2,2);CUT=W(3,2)+.42;WIFI=W(3,9);PAN=W(3,10);SHOT=W(4,8);MM=W(4,11)-.05;WIN=W(6,5)-.02;NO2=W(7,2)-.1;SU=W(7,5);SE=W(7,7);AM=W(7,13)
m=np.zeros(N);x=np.zeros(N);b=60/116/4;st=lambda n:220*2**(n/12)
ch=[(-7,-4,0),(-7,-4,0),(-11,-7,-4),(-9,-5,-2)]
A2=lambda i:A[i]
mute=[(CUT,PAN-.1),(A[7]-.12,NO2)]
k=0
while k*b<T['dur']-1:
    t=k*b;s=k%16;c=ch[(k//16)%4];k+=1
    if any(p<=t<q for p,q in mute):continue
    sad=NO2<=t<A[8]-.2;mapa=A[5]-.2<=t<A[6]-.2
    if not sad:
        if s in(0,8):add(m,kick(),t,.85)
        if s in(4,12) and not mapa:add(m,snare(),t,.8)
        if s in(3,6,7,10,14,15):add(m,snare(.06),t,.28)
    if s in(0,3,6,8,11,14):add(m,bass(st(c[0]-12)),t,.3 if not sad else .16)
    if s in(0,6,12) and not sad:add(m,brass(st(c[(s//6)%3])),t,.3)
    if s%2==0 and (sad or mapa):add(m,pl(st(c[(s//2)%3]+12)),t,.2)
for i in range(1,10):
    if i!=7:add(x,whoosh(),A[i]-.17,.5)
add(x,boom(),0,.6)
for i in range(70):add(x,hp(pop(900+rng.random()*900),600),A[1]+2.3*(i/70)**.7,.13)
add(x,ding(900),A[1]+2.3,.25)
for i in range(9):add(x,pop(600+i*20),D1+i*.27,.22)
add(x,pop(330),W(2,5),.6)
n=noise(.5,500,9000);n*=(rng.random(len(n)//600+1).repeat(600)[:len(n)]>.45)*np.exp(-np.arange(len(n))/sr*5);add(x,n,CUT,1.1);add(x,boom(),CUT,.7)
t=tt(.45);add(x,np.sin(2*np.pi*(420*t-330*t*t))*np.exp(-t*5),WIFI-.08,.4)
add(x,brass(233,.8),PAN-.05,.6);add(x,brass(311,.8),PAN-.05,.5)
add(x,noise(1.0,40,240)*np.linspace(0,1,sr)*.8,W(4,2),1.0)
add(x,boom(),SHOT,1.3);add(x,noise(.4,100,3000)*np.exp(-np.arange(int(.4*sr))/sr*9),SHOT,.7)
add(x,pop(700),MM,.7);add(x,ding(1500),MM+.05,.22)
for i in range(16):add(x,hat(),W(5,5)+.1+i*.13,.8)
add(x,ding(1200),W(5,18)-.05,.35)
add(x,hp(rng.normal(size=int(1.2*sr)),3500)*np.sin(np.pi*np.arange(int(1.2*sr))/(1.2*sr))**.5*.12,W(6,3),1)
for i,f in enumerate((0,4,7,12)):add(x,brass(st(f),.6),WIN+i*.09,.5)
add(x,boom(),A[7]-.08,1.0);t=tt(.35);add(x,np.sin(2*np.pi*(700*t-900*t*t))*np.exp(-t*6),A[7]-.12,.5)
for i in range(3):add(x,brass(196*2**(-i*2/12),.45),(SU,SE,AM)[i]-.05,.38)
add(x,pop(700),W(8,3)-.05,.6);add(x,pop(850),W(8,7),.6);add(x,boom(),W(8,11)-.08,1.0);add(x,ding(700),W(8,11)-.05,.35)
add(x,pop(600),W(9,3)-.05,.7);add(x,pop(780),W(9,5)-.05,.7);add(x,ding(1600),W(9,9)-.05,.25);add(x,pop(900),B[9]+.1,.5)
mezclar(m,x)
