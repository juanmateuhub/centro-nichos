from lib_sonido import *
Z=json.load(open('cortes.json'));C=Z['cut'][:-1];D=T['dur'];C.append(D);m=np.zeros(N);x=np.zeros(N);st=lambda n:196*2**(n/12)
def tono(d,fs,ruf=.4):t=tt(d);e=np.sin(np.pi*np.clip(t/d,0,1))**ruf;return sum(np.sin(2*np.pi*f*t+.8*np.sin(2*np.pi*.23*t+i)) for i,f in enumerate(fs))/len(fs)*e
def golpe():t=tt(1.7);return np.sin(2*np.pi*(42*t+7*(1-np.exp(-t*12))))*np.exp(-t*2.8)+lp(rng.normal(size=len(t)),1100)*np.exp(-t*17)*.6
def sube(d,a=200,b=1200):t=tt(d);q=t/d;return(lp(rng.normal(size=len(t)),3500)*.4+np.sin(2*np.pi*(a*t+(b-a)*t*t/d/2))*.35)*q**2.4
def marimba(f,d=.6):t=tt(d);return(np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*3.93*f*t)*np.exp(-t*22))*np.exp(-t*8)*np.minimum(1,t*500)
def caja(f):t=tt(1.1);return(np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*2.76*f*t)*np.exp(-t*9))*np.exp(-t*4.5)
def plato(g=1):
    t=tt(.55);o=np.zeros(len(t))
    for f in(2100,2950,3870,5200,6400):o+=np.sin(2*np.pi*f*(1+rng.random()*.08)*t)*np.exp(-t*(9+rng.random()*14))
    return(o*.22+hp(rng.normal(size=len(t)),2500)*np.exp(-t*30)*.7)*g
def rasca(d=.4):t=tt(d);n=rng.normal(size=len(t));return(hp(lp(n,4200),900)*(.55+.45*np.sin(2*np.pi*38*t+3*np.sin(9*t))))*np.sin(np.pi*t/d)**.5
def temblor(d):t=tt(d);return lp(rng.normal(size=len(t)),110)*5*np.sin(np.pi*t/d)**.5+np.sin(2*np.pi*36*t)*.5*np.sin(np.pi*t/d)
def viento(d):t=tt(d);n=rng.normal(size=len(t));return(lp(n,700)-lp(n,220))*(.6+.4*np.sin(2*np.pi*.3*t))*np.minimum(1,t*3)*np.minimum(1,(d-t)*3)
def toc():t=tt(.14);return(np.sin(2*np.pi*410*t)+.5*np.sin(2*np.pi*930*t))*np.exp(-t*38)
def pum(g=1):t=tt(.5);return(np.sin(2*np.pi*(46*t+4*(1-np.exp(-t*30))))+.35*np.sin(2*np.pi*92*t))*np.exp(-t*10)*np.minimum(1,t*200)*g

def chirrido(d=.7):t=tt(d);return(np.sin(2*np.pi*(310*t+22*np.sin(2*np.pi*2.1*t)))+.5*np.sin(2*np.pi*(655*t+30*np.sin(2*np.pi*2.1*t))))*np.sin(np.pi*t/d)**2*.35
def eslabon(g=1):
    t=tt(.22);o=np.zeros(len(t))
    for f in(1250,1870,2640,3900):o+=np.sin(2*np.pi*f*(1+rng.random()*.05)*t)*np.exp(-t*(22+rng.random()*20))
    return o*.3*g
def siega():t=tt(.3);return hp(rng.normal(size=len(t)),3200)*np.sin(np.pi*t/.3)**3*.5
# --- el rodillo: rueda y clava pinchos sin parar (y la cadena tintinea: la pista). Calla cuando el pueblo se para ---
def nivel(t):
    for a,b,g in((0,2,1.0),(2,8,.42),(8,9,1.35),(9,11,.35),(11,14,.4),(14,16,.65),(16,17,1.2),(17,18,.5),(18,21,.3),(21,22,.45),(22,23,.9),(23,24,1.5),(24,25,1.7),(25,26,.8),(26,30,.55),(30,32,0),(32,34,.6),(34,35,.3),(35,40,0),(40,41,.55),(41,42,.35),(42,43,.8),(46,47,.16),(48,49,.32)):
        if C[a]<=t<(C[b] if b<len(C) else D):return g
    return 0
env=np.interp(np.arange(N)/sr,np.arange(0,D,.05),[nivel(q) for q in np.arange(0,D,.05)]);env=lp(env,4)
stop=W(28,3);i0,i1=int(C[42]*sr),int(C[43]*sr);tr=np.arange(i0,i1)/sr;env[i0:i1]*=np.clip((stop+.05-tr)/max(.1,stop-C[42]),0,1)
x+=(lp(rng.normal(size=N),95)*4.2+np.sin(2*np.pi*34*np.arange(N)/sr)*.35)*env*.8
t=0.
while t<D:
    g=nivel(t);rap=.24 if C[16]<=t<C[17] else(.95 if C[17]<=t<C[18] else .48)
    if g and not(C[42]<=t and t>stop and t<C[43]):
        add(x,pum(g),t,1.3)
        if rng.random()<.6:add(x,eslabon(),t+.17,.16+.1*g)
    t+=rap
# --- música: marimba y caja de música, en menor, a paso de marcha ---
MEL=[0,3,7,3,8,7,3,2, 0,3,7,10,8,7,5,3, -2,2,5,2,7,5,2,-2, -4,0,3,0,-5,-1,2,-1];BA=[-12,-14,-16,-17]
def musica(a,b,g=1,mb=1,cj=0,ba=1,p=.48):
    k=int(np.ceil(a/p-1e-6))
    while k*p<b-.05:
        t=k*p;n=MEL[k%32]
        if mb:
            add(m,marimba(st(n)),t,.55*g)
            if k%2:add(m,marimba(st(n+12),.3),t+p/2,.2*g)
        if cj and k%2==0:add(m,caja(st(n+24)),t,.3*g)
        if ba and k%2==0:add(m,bass(st(BA[(k//8)%4]-12)),t,.42*g)
        if ba:add(m,hat(),t+p/2,.28*g)
        k+=1
musica(0,C[8],1.05,1,0);musica(C[9],C[10],.7,0,1,0);musica(C[12],C[14],.8,1,0);musica(C[16],C[17],1.0,1,0,1,.24);musica(C[17],C[18],.6,1,0,0,.96);musica(C[18],C[21],.75,1,1);musica(C[27],C[28],.7,0,1,0);musica(C[34],C[35],.9,1,1);musica(C[35],C[36],.8,0,1,0,.96);musica(C[40],C[41],1.0,1,0);musica(C[43],C[44],1.0,1,0,1,.24);musica(C[44],C[45],.8,1,1,0,.96)
def fondo(a,b,ns,g):add(m,tono(b-a,[st(n) for n in ns],.3),a,g)
fondo(C[8],C[9],(-24,-18,-11),1.2);fondo(C[9],C[12],(-24,-17,-9),.9);fondo(C[14],C[16],(-24,-18,-12),1.0);fondo(C[21],C[23],(-24,-17,-9),1.1);fondo(C[23],C[25],(-28,-22,-15),1.4);fondo(C[26],C[28],(-24,-16,-9),.9);fondo(C[29],C[30],(-28,-21,-16),1.3);fondo(C[30],C[32],(-24,-17,-14),.8);fondo(C[32],C[34],(-26,-19,-10),1.1);fondo(C[35],C[38],(-24,-16,-9,-5),.9);fondo(C[38],C[40],(-28,-22,-15,-14),1.3);fondo(C[45],C[46],(-24,-17,-9),.7);fondo(C[46],D,(-28,-21,-13),1.2)
# --- efectos ---
for i in(1,2,3,4,5,6,7,9,12,13,14,16,18,19,21,26,30,34,35,38,40,43,44,46):add(x,whoosh(),C[i]-.17,.75)
add(x,golpe(),W(0,6)-.05,1.1)
for i in(2,3,33):add(x,chirrido(),C[i]+.1,.5)
for i in range(4):add(x,lp(hp(rng.normal(size=int(.25*sr)),300),900)*np.sin(np.pi*tt(.25)/.25),C[4]+i*.28,.5)
for i in range(2):t_=tt(.6);add(x,lp(rng.normal(size=len(t_)),500)*np.sin(np.pi*t_/.6)**2*(1+.6*np.sin(2*np.pi*26*t_)),C[5]+.15+i*.75,1.2)
for i in range(6):add(x,ding(st(24+[0,4,7,12,7,4][i])),C[6]+.1+i*.2,.2)
add(x,golpe(),W(4,4)-.05,1.0);add(x,golpe(),W(5,7)-.02,1.5);add(x,sube(C[9]-C[8],80,500),C[8],.7)
add(x,whoosh(),C[11]-.3,1.2);add(x,golpe(),C[11],.8);add(x,pop(300),W(8,8),.6);add(x,sube(.8,120,500),W(9,3)-.1,.6)
add(x,toc(),W(11,0)+.2,.9);add(x,golpe(),W(11,4),.6)
for i,n in enumerate((0,3,6)):add(x,ding(st(n+24)),W(12,5)+i*.15,.25)
add(x,golpe(),W(13,8)-.05,1.2);add(x,sube(W(15,5)-C[23],60,900),C[23],1.2)
add(x,whoosh(),W(15,5)-.1,1.6);add(x,whoosh(),W(15,5)+.1,1.3);add(x,golpe(),W(16,0)-.05,1.3)
for i in range(9):add(x,eslabon(1.4),W(18,3)-.35+i*.1,.55)
add(x,golpe(),W(18,3)-.03,.9)
for i in range(16):add(x,eslabon(1.2),W(19,1)+i*(W(19,5)-W(19,1))/16,.45)
add(x,golpe(),W(19,5)-.03,1.1);add(x,golpe(),W(20,3)-.03,1.5);add(x,tono(2.0,[st(-24),st(-18),st(-13)]),W(20,3),1.0)
for i,n in enumerate((0,7,12)):add(x,ding(st(n+24)),W(21,8)-.05+i*.07,.3)
add(x,golpe(),W(22,6)-.05,.9);add(x,golpe(),W(22,10)-.05,1.3)
for i in range(10):add(x,pop(700+rng.random()*500),W(22,4)+i*.13,.25)
a=C[35]+.1
while a<C[38]:add(x,siega(),a,.45);a+=.63
add(x,viento(C[40]-C[35]),C[35],.6);add(x,golpe(),W(24,7)-.05,.8)
for i in range(6):add(x,eslabon(1.3),W(26,10)-.2+i*.12,.5)
add(x,golpe(),W(26,12)-.05,1.1)
for i in range(12):add(x,eslabon(1.6),W(27,5)+i*.07+.0,.7)
add(x,golpe(),W(27,5),1.4);add(x,chirrido(1.0),stop-.8,.9);add(x,golpe(),stop,1.3)
for i in range(12):add(x,toc(),C[43]+.05+i*.13,.35)
for i in range(3):add(x,ding(2600+i*330),C[44]+.3+i*.5,.07)
add(x,viento(C[46]-C[45]),C[45],.5);add(x,viento(D-C[46]),C[46],.9);add(x,sube(D-C[48],45,200),C[48],.9);add(x,golpe(),D-.7,1.0)
e=np.clip(lp(np.abs(v),6)/.05,0,1);e=np.maximum(e,np.interp(np.arange(N)-int(.12*sr),np.arange(N),e))
M_=m-.7*(lp(hp(m,900),4200))*e
y=v*1.12+M_*.2*(1-.6*e)+x*.22*(1-.55*e);f=int(.012*sr);y[-f:]*=np.linspace(1,0,f);y=np.tanh(y*1.3)/1.3;sf.write('mix.wav',np.stack([y,y],1),sr)
