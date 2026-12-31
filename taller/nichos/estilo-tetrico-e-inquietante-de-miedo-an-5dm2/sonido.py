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
# efectos (observatorio)
def timbre(s,g=.3):q=tt(1.0);add(x,(np.sin(2*np.pi*440*q)+np.sin(2*np.pi*480*q))*(np.sin(2*np.pi*20*q)>0)*np.minimum(1,(1-q)*20)*.5,s,g)
def roce(s,d=.6,g=.6):add(x,noise(d,300,3000)*np.sin(np.pi*tt(d)/d)**2,s,g)
def viento(s,d,g=.5):q=tt(d);add(x,noise(d,200,700)*(.6+.4*np.sin(2*np.pi*.7*q))*np.minimum(1,q*2)*np.minimum(1,(d-q)*2),s,g)
def llama(s,d,g=.4): # estufa crepitando
    for k in rng.random(int(d*9))*d:add(x,hp(rng.normal(size=int(.02*sr)),1500)*np.exp(-tt(.02)*200),s+k,g*rng.random())
def tecla(s,n=6,d=.09,g=.35):
    for i in range(n):add(x,hp(rng.normal(size=int(.03*sr)),1800)*np.exp(-tt(.03)*150),s+i*d,g*(.7+.6*rng.random()))
def estatica(s,d,g=.35):q=tt(d);add(x,noise(d,900,5000)*(.5+.5*np.sin(2*np.pi*3.1*q)**2)*np.minimum(1,q*6)*np.minimum(1,(d-q)*6),s,g)
def apaga(s,g=.6):q=tt(.7);add(x,np.sin(2*np.pi*(220*q-130*q*q))*np.exp(-q*4),s,g)
add(x,boom(),0,.7);bip(.12);bip(.3);estatica(0,2.2,.25);pista(W(0,9),.4)
tecla(A[1],8);viento(W(1,3)-.1,1.6,.5)
for i in range(0,20,2):add(x,ding(700+rng.random()*500),A[2]+.1+i*.07,.1)
roce(A[3],1.2,.5);estatica(W(3,4)-.1,1.5,.3)
clac(W(4,2)-.1,1);bip(W(4,2)-.1,.5);tecla(W(4,3)-.1,8,.08,.5);pista(W(4,6),.45)
for i in range(6):clac(W(5,0)+i*.17,.45)
timbre(W(5,1),.18)
for i in range(3):roce(W(6,2)-.1+i*.25,.5,.8)
for i in range(7):apaga(W(6,4)+.05+i*.2,.35);clac(W(6,4)+.05+i*.2,.3)
viento(A[7]-.1,2.4,.6);tecla(W(7,5)-.1,9)
tecla(A[8],10);clac(W(8,5),1.3);add(x,boom(),W(8,5),.8)
bip(A[9]-.05,.25);bip(W(9,2)-.1,.7);estatica(W(9,2)-.1,.9,.5);add(x,boom(),W(9,2)-.1,1.3);pista(W(9,3),.5)
viento(A[10]-.1,2,.4)
for i in range(4):bip(W(10,5)+i*.33,.12+i*.07)
roce(A[11]-.1,1.4,.9);estatica(W(11,6)-.1,2,.4);bip(W(11,9)-.1,.5)
for i in range(7):bip(A[12]+.8+i*.24,.16)
pista(W(12,7),.35)
for i in range(7):bip(W(13,2)+i*.15,.22)
for i in range(7):apaga(A[14]+.2+i*.22,.45)
add(x,boom(),G,1.7);add(x,piano(116.5,3),G,.9);add(x,piano(123.5,3),G,.6);roce(W(15,4)-.2,1.1,.8);add(x,boom(),W(15,6),1.3)
add(x,piano(116.5,3),W(16,9),.6);pista(W(16,9),.35)
viento(A[17]-.1,2.4,.6);tecla(W(17,7)-.1,12,.06)
roce(W(18,2)-.1,.5,.8);roce(W(18,4)-.1,.7,.8);add(x,boom(),W(18,4),.8)
for i in range(2):bip(W(19,4)+i*.7,.15)
tecla(W(20,4),6);bip(W(20,7)-.12,.6);add(x,boom(),W(20,8)-.1,1.4);roce(W(20,8)-.1,1.3,.7);pista(W(20,10),.45)
bip(W(21,3),.35);clac(W(21,7)-.1,.8);clac(W(21,9)-.1,.8)
for s in np.arange(A[21]+.2,D-.5,1.1):latido(s)
mezclar(m,x)
