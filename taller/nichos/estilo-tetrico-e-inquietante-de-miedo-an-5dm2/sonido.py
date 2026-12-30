# Sala Equivocada: zumbido de fluorescente, grave que sube despacio, objetos cotidianos y piano desafinado en las pistas
from lib_sonido import *
m=np.zeros(N);x=np.zeros(N);t=np.arange(N)/sr;D=T['dur'];G=A[15]
def piano(f,d=2.2):
    q=tt(d);z=sum(np.sin(2*np.pi*f*k*(1+.0006*k*k)*r*q)/k**1.4*np.exp(-q*(1.3+k*.6)) for k in range(1,7) for r in(1,1.009));return z*np.minimum(1,q*400)
def pista(s,g=.5):
    for i,f in enumerate((311.1,293.7,233.1)):add(x,piano(f),s+i*.34,g)
def paso(s,g=.6):add(x,lp(rng.normal(size=int(.12*sr)),500)*np.exp(-tt(.12)*45),s,g*2.5)
def bip(s,g=.35):q=tt(.13);add(x,np.sin(2*np.pi*1980*q)*np.minimum(1,q*300)*np.minimum(1,(.13-q)*200),s,g)
def clac(s,g=.9):add(x,hp(rng.normal(size=int(.06*sr)),900)*np.exp(-tt(.06)*90),s,g);add(x,boom(),s,g*.5)
def gota(s):q=tt(.12);add(x,np.sin(2*np.pi*(900*q+3500*q*q))*np.exp(-q*35),s,.3)
def latido(s,g=1.3):add(x,kick(),s,g);add(x,kick(),s+.24,g*.65)
# música: zumbido + grave que sube + aire
fl=np.repeat(rng.random(N//4410+1)>.07,4410)[:N].astype(float);fl=lp(fl,30)
hum=(np.sin(2*np.pi*100*t)*.5+np.sin(2*np.pi*200*t)*.35+np.sin(2*np.pi*400*t)*.12+np.sin(2*np.pi*1200*t)*.03)*fl
f=np.interp(t,[0,G,D],[41,62,70]);ph=2*np.pi*np.cumsum(f)/sr
dr=(np.sin(ph)+.6*np.sin(ph*1.503)+.3*np.sin(ph*2.01))*np.interp(t,[0,8,G-1.2,D],[.3,.6,1.4,1.1])
m+=hum*.55+dr*.8+lp(rng.normal(size=N),260)*.7
cal=np.interp(t,[G-1.1,G-1.0,G-.05,G],[1,0,0,1]);m*=cal
# efectos
add(x,boom(),0,.7);clac(.02,.4);pista(W(0,3),.45)
for s in(1.0,A[1]+1.7,A[2]+1.5,A[9]+1.2,A[10]+2.2,A[17]+2):gota(s)
for i in(1,2,4):add(x,hp(pop(420),200),A[i]+.05,.4)
add(x,piano(466.2),W(2,3),.35);add(x,piano(392),W(1,4),.35)
for s in np.arange(A[3]-.1,B[3],.5):paso(s)
for i in range(5):clac(W(5,3)+(B[5]-W(5,3)+.2)*(i+1)/5.5,.6+i*.12)
for s in np.arange(A[5]-.1,B[5],.62):paso(s,.5)
for i,q in enumerate((660,523)):add(x,ding(q),A[6]-.1+i*.3,.35)
add(x,hp(noise(1.9,300,3200),500)*.35,A[6]+.2,.35);pista(W(6,3),.4)
for i in range(9):paso(W(7,1)-.1+i*.12,.35)
bip(A[8]-.05);bip(W(8,8)-.12)
pr=noise(1.6,900,7000)*(np.sin(2*np.pi*17*tt(1.6))>0)*.35;add(x,pr[:N],A[9]-.1,.8)
for i in range(6):bip(W(9,4)+i*.3,.25)
pista(W(10,4),.45);pista(W(11,2),.55)
for s in np.arange(W(12,2)-.1,WT0:=W(12,7),.21):paso(s,.9)
add(x,noise(.7,200,2500)*np.sin(np.pi*tt(.7)/.7)**2,WT0-.05,1.0);add(x,ding(880),WT0,.3)
clac(A[13]-.1,1.0);add(x,noise(1.2,300,4000)*.12,A[14],.8)
add(x,boom(),G,1.6);add(x,piano(116.5,3),G,.9);add(x,piano(123.5,3),G,.6);clac(G,.5)
pista(W(16,2),.35);add(x,boom(),W(17,3)-.1,.9);bip(W(17,6),.3)
for i in(18,19):clac(A[i]-.1,.7)
for s in np.arange(A[18]+.3,D-1.6,1.15):latido(s)
add(x,noise(.6,300,2600)*np.sin(np.pi*tt(.6)/.6)**2*.7,D-1.3,.9)
mezclar(m,x)
