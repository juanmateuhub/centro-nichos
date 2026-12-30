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
# --- latido: a compás desde el principio (la pista), calla ante el corazón parado y vuelve desde abajo ---
def nivel(t):
    if t<C[10]:return .32
    if t<C[14]:return .55
    if t<C[16]:return .6+.7*(t-C[14])/(C[16]-C[14])
    if t<C[18]-.1:return 1.2
    if t<C[21]:return 0
    if t<C[25]:return 1.0
    if t<C[31]:return .75
    if t<C[33]:return .25
    if t<C[36]:return 1.2
    if t<C[41]:return .35
    return 1.1 if t<C[42] or t>=C[44] else .6
for k in range(int(D)+1):
    for o,g in((0,1),(.26,.65)):add(x,pum(g),k+o,nivel(k+o)*1.5)
# --- música: marimba y caja de música en sol menor, a 120 (dos golpes por latido) ---
MEL=[0,7,3,7,8,7,3,2, 0,7,3,7,10,8,7,3, -2,5,2,5,7,5,2,0, -4,3,0,3,7,3,2,-1];BA=[-12,-12,-14,-16]
def musica(a,b,g=1,mb=1,cj=0,ba=1):
    k=int(np.ceil(a*2-1e-6))
    while k/2<b-.05:
        t=k/2;n=MEL[k%32]
        if mb:
            add(m,marimba(st(n)),t,.55*g)
            if k%2:add(m,marimba(st(n+12),.3),t+.25,.22*g)
        if cj and k%2==0:add(m,caja(st(n+24)),t,.28*g)
        if ba and k%2==0:add(m,bass(st(BA[(k//8)%4]-12)),t,.4*g)
        if ba:add(m,hat(),t+.25,.3*g)
        k+=1
musica(0,C[10],1.1,1,1);musica(C[10],C[11],.8,1,0,0);musica(C[13],C[16],.55,0,1,0);musica(C[31],C[32]+.3,.9,0,1,0);musica(C[37],C[38],1.0,1,1);musica(C[43],C[44],.8,0,1,0)
def fondo(a,b,ns,g):add(m,tono(b-a,[st(n) for n in ns],.3),a,g)
fondo(C[11],C[16],(-24,-17,-9),.9);fondo(C[16],C[18]-.12,(-24,-18,-12),1.1);fondo(C[19],C[21],(-24,-17,-14),.7);fondo(C[21],C[25],(-26,-19,-13),1.1);fondo(C[25],C[28],(-24,-16,-9),1.0);fondo(C[28],C[30]-.1,(-24,-18,-11),1.0);fondo(C[33],C[35],(-28,-21,-16,-15),1.4);fondo(C[35],C[37],(-24,-18),1.0);fondo(C[40],C[42],(-24,-17,-11),.9);fondo(C[42],C[44],(-24,-16,-9),.8);fondo(C[44],D,(-28,-21,-15),1.5)
# --- efectos ---
for i in(1,2,3,4,6,7,8,10,13,19,20,26,27,31,33,36,37,42,43):add(x,whoosh(),C[i]-.17,.8)
add(x,viento(C[2]),0,.8);add(x,viento(C[4]-C[3]),C[3],.6);add(x,golpe(),W(0,7)-.05,.7)
t_=tt(C[3]-C[2]);add(x,hp(rng.normal(size=len(t_)),3500)*(.5+.5*rng.random(len(t_)))*np.minimum(1,t_*8)*.25,C[2],.7)
for i in range(3):t_=tt(.3);add(x,np.sin(2*np.pi*(150+50*np.sin(2*np.pi*4*t_))*t_)*np.sin(np.pi*t_/.3)*.5,C[3]+.2+i*.55,.35)
add(x,temblor(1.4),W(3,2)-.1,.9)
for i in range(7):add(x,plato(),W(3,2)+.85+i*.13,.5)
for i in range(3):add(x,toc(),W(4,4)+.12+i*.48,1.3)
add(x,golpe(),W(5,4)-.05,.7);add(x,pop(300),W(5,5),.5)
for i in range(4):add(x,pop(520+i*90),W(6,3)-.3+i*.12,.45)
add(x,sube(C[10]-C[9],250,1300),C[9]-.05,1.0);add(x,golpe(),C[9],.6)
for i,n in enumerate((0,3,7,12)):add(x,ding(st(n+24)),W(8,3)-.05+i*.06,.22)
add(x,temblor(.7),W(9,4),1.0);add(x,golpe(),W(9,5),.7);add(x,sube(1.0,700,120)[::1],C[12]-.05,.7)
for i in range(2):add(x,lp(hp(rng.normal(size=int(.3*sr)),1500),5000)*np.sin(np.pi*tt(.3)/.3),W(10,1)+i*.42-.2,.18)
for a,b,p in((C[14],C[15],.4),(C[16],C[16]+.7,.35)):
    t=a+.1
    while t<b:add(x,lp(noise(.09,100,900),900),t,1.4);t+=p
add(x,sube(C[17]-C[16],70,300),C[16],.8);add(x,golpe(),C[17],1.4)
add(x,tono(2.2,[st(-24),st(-18),st(-13)]),C[17],1.0)
add(x,golpe(),W(14,3)-.1,.7);add(x,golpe(),W(14,5),.9)
for a in(C[20]+.1,W(15,7)-.1,W(15,10)):add(x,rasca(.6),a,.35)
add(x,sube(C[25]-C[24],50,220),C[24],1.0);add(x,temblor(C[25]-C[24]),C[24],.8)
for i,n in enumerate((0,6,11)):add(x,ding(st(n+12)),W(18,4)-.05+i*.08,.3)
add(x,viento(C[27]-C[26]),C[26],1.1);add(x,golpe(),C[27],1.0);add(x,viento(C[28]-C[27])*1.4,C[27],1.6)
for i in range(5):add(x,rasca(.22),C[29]+i*.12-.02,.55)
add(x,golpe(),C[30]+.05,1.3);add(x,rasca(.55),C[30]+.08,1.2)
for i in range(6):add(x,ding(1800+rng.random()*1500),W(22,7)-.1+i*.07,.12)
add(x,whoosh(),W(23,0),1.2);add(x,whoosh(),W(23,3)-.1,1.2);add(x,golpe(),W(23,6),.6)
add(x,sube(C[34]-C[33],50,260),C[33],.9);add(x,temblor(C[36]-C[34]),C[34],1.0);add(x,golpe(),W(24,6)-.05,1.0);add(x,rasca(.7),W(24,4),.5)
for i in range(7):add(x,plato(),C[35]+.75+i*.2,.5)
for i in range(5):add(x,lp(noise(.08,100,900),900),C[36]+.05+i*.19,1.5)
for i in range(4):add(x,ding(2600+i*330),C[37]+.2+i*.33,.09)
add(x,temblor(C[39]-C[38]+.4),C[38],1.4);add(x,plato(1.4),W(28,5)+.2,1.0);add(x,golpe(),W(28,5)+.2,.6)
add(x,sube(D-C[44],45,240),C[44],1.1);add(x,temblor(D-C[44]),C[44],.8);add(x,rasca(.5),D-.75,.7)
e=np.clip(lp(np.abs(v),6)/.05,0,1);e=np.maximum(e,np.interp(np.arange(N)-int(.12*sr),np.arange(N),e))
M_=m-.7*(lp(hp(m,900),4200))*e
y=v*1.12+M_*.2*(1-.6*e)+x*.22*(1-.5*e);f=int(.012*sr);y[-f:]*=np.linspace(1,0,f);y=np.tanh(y*1.3)/1.3;sf.write('mix.wav',np.stack([y,y],1),sr)
