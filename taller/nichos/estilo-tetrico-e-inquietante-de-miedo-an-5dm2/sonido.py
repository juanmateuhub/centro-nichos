# Sala Equivocada: zumbido de fluorescente, grave que sube despacio, objetos cotidianos y piano desafinado cuando algo empeora
from lib_sonido import *
m=np.zeros(N);x=np.zeros(N);t=np.arange(N)/sr;D=T['dur'];G=A[11]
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
# efectos (estación)
def timbre(s,g=.3):q=tt(1.0);add(x,(np.sin(2*np.pi*440*q)+np.sin(2*np.pi*480*q))*(np.sin(2*np.pi*20*q)>0)*np.minimum(1,(1-q)*20)*.5,s,g)
def roce(s,d=.6,g=.6):add(x,noise(d,300,3000)*np.sin(np.pi*tt(d)/d)**2,s,g)
def mega(s,g=.3): # aviso de megafonía
    for i,f in enumerate((659,523,587)):add(x,ding(f),s+i*.28,g)
def traca(s,d,g=.7): # tren pasando
    k=0
    while k<d:paso(s+k,g);paso(s+k+.11,g*.7);k+=.42
    q=tt(d);add(x,noise(d,60,700)*np.minimum(1,q*2)*np.minimum(1,(d-q)*2),s,g*.8)
add(x,boom(),0,.7);mega(.05);pista(W(0,6),.45)
for i in range(7):clac(A[1]+i*(.42-.04*i),.35)
clac(W(1,2)-.05,.9);pista(W(1,3),.3)
add(x,boom(),A[2]-.1,.9);pista(W(2,3),.45)
for i in range(6):paso(W(2,6)+i*.15,.8)
roce(A[3]-.1,.5,.7);add(x,piano(116.5,3),W(3,2),.7)
clac(W(4,3)-.1,1)
for i in range(4):paso(W(4,5)+i*.3,.7)
for i in range(4):clac(A[5]-.1+i*(W(5,5)-A[5])/4,.5)
pista(W(5,7),.4);add(x,ding(1250),W(6,2),.3)
for i in range(4):add(x,pop(700+i*90),W(6,8)+i*.12,.35)
roce(W(7,1),.4,.5);add(x,boom(),W(7,7)-.1,.8);pista(W(8,1),.4);roce(W(8,3),1,.6)
paso(W(9,1),1);paso(W(9,3),1)
for i in range(9):paso(W(9,5)+i*.14,.9)
roce(A[10]-.1,.6,.5);add(x,piano(233.1),W(10,4),.5);pista(W(10,7),.5)
add(x,boom(),G,1.7);add(x,piano(116.5,3),G,.9);add(x,piano(123.5,3),G,.6)
for i in range(18):paso(A[12]-.1+i*.15,.9)
pista(W(12,6),.45)
bip(W(13,5)-.5);bip(W(13,5)-.3);roce(W(13,5)-.1,.55,1);clac(W(13,5)+.42,1.1);traca(W(13,5)+.8,1.5)
gota(A[14]);gota(A[14]+1.1);roce(W(14,8)-.05,.45,1.6)
roce(W(15,3)-.1,1,.6);clac(A[16]-.1,.5);pista(W(16,5),.45)
for i in range(9):roce(A[17]-.2+i*.17,.15,.7)
add(x,piano(233.1),W(17,8),.4);add(x,boom(),W(18,1)-.1,1.2);pista(W(18,1),.5)
for i in range(4):clac(A[19]-.1+i*.3,.4)
roce(W(20,2)-.1,.5,.8);roce(W(20,5)-.1,.8,.8);add(x,boom(),W(20,5),.8);pista(W(21,6),.45)
traca(A[22]-.1,B[22]-A[22]+.3,.8);mega(A[23]-.3,.15)
clac(W(23,6)-.1,.8);clac(W(23,8)-.1,.8)
for s in np.arange(A[23]+.2,D-.5,1.1):latido(s)
mezclar(m,x)
