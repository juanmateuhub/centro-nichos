# Sala Equivocada: zumbido de fluorescente, grave que sube despacio, objetos cotidianos y piano desafinado cuando algo empeora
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
# efectos (casa)
def timbre(s,g=.3):q=tt(1.0);add(x,(np.sin(2*np.pi*440*q)+np.sin(2*np.pi*480*q))*(np.sin(2*np.pi*20*q)>0)*np.minimum(1,(1-q)*20)*.5,s,g)
def roce(s,d=.6,g=.6):add(x,noise(d,300,3000)*np.sin(np.pi*tt(d)/d)**2,s,g)
def viento(s,d,g=.5):q=tt(d);add(x,noise(d,200,700)*(.6+.4*np.sin(2*np.pi*.7*q))*np.minimum(1,q*2)*np.minimum(1,(d-q)*2),s,g)
def llama(s,d,g=.4): # estufa crepitando
    for k in rng.random(int(d*9))*d:add(x,hp(rng.normal(size=int(.02*sr)),1500)*np.exp(-tt(.02)*200),s+k,g*rng.random())
add(x,boom(),0,.7);clac(W(0,3)-.05,.8);roce(W(0,4)+.1,.4,.8);pista(W(0,7),.4)
llama(A[1]-.1,B[1]-A[1]+.3);viento(A[2]-.1,2.2,.9)
for i in range(3):clac(W(2,5)+i*.22,.45)
for i,k in enumerate((3,6,9)):clac(W(3,k)+.07,.9);add(x,piano((311.1,293.7,233.1)[i]),W(3,k)+.07,.5)
for i in range(6):paso(A[4]+i*.24,1)
pista(W(4,7),.4);add(x,boom(),W(5,4)-.1,1);roce(W(5,5)-.1,1,.6);pista(W(5,8),.45)
for i in range(4):add(x,boom(),W(6,2)-.05+i*.39,.9)
for i in range(4):clac(W(6,7)-.05+i*.17,.5)
for i in range(11):paso(W(7,2)-.2+i*.13,.9)
clac(W(7,3)+.6,1.1)
for i in range(5):paso(A[8]-.1+i*.33,1)
roce(W(8,4)+.1,.35,1.4);roce(W(8,4)+.5,.35,1.4);pista(W(8,11),.4)
add(x,boom(),W(9,3)-.1,1);pista(W(9,3),.4)
for i in range(4):roce(W(9,4)+.05+i*.22,.18,1.3)
for i in range(3):add(x,boom(),W(10,0)+i*.4,1.4);roce(W(10,0)+i*.4,.5,1.3)
for i in range(7):clac(W(10,3)-.1+i*.13,.7)
roce(W(11,1)-.1,1,1.2);add(x,ding(1250),W(11,6)-.1,.3);pista(W(11,7),.4)
roce(W(12,1)-.1,.7,.7);clac(W(12,3)-.1,.7);viento(A[13]-.1,B[13]-A[13],.6);llama(A[13]-.1,B[13]-A[13])
roce(A[14]-.05,.8,.4);add(x,piano(116.5,3),W(14,2),.5)
add(x,boom(),G,1.7);add(x,piano(116.5,3),G,.9);add(x,piano(123.5,3),G,.6);roce(W(15,1),.8,.6)
for i in range(3):clac(W(16,2)+i*.2,.4)
pista(W(16,6),.35);roce(W(16,8)-.1,1.2,.8);add(x,boom(),W(16,9),.9)
clac(W(17,5)-.1,1.1);clac(W(17,8),.9);pista(W(17,8),.45)
roce(W(18,2)-.1,.5,.8);roce(W(18,4)-.1,.8,.8);add(x,boom(),W(18,4),.8)
q0=A[18]+.5;q1=W(19,5)
for i in range(1,12):clac(q0+(q1-q0)*i/12,.35)
viento(A[20]-.1,B[20]-A[20]+.3,.6)
clac(W(21,10)-.1,.8);clac(W(21,12)-.1,.8)
for s in np.arange(A[21]+.2,D-.5,1.1):latido(s)
mezclar(m,x)
