from lib_sonido import *
Z=json.load(open('cortes.json'));C=Z['cut'][:-1];D=T['dur'];C.append(D);m=np.zeros(N);x=np.zeros(N);st=lambda n:220*2**(n/12)
def tono(d,fs,ruf=.4):t=tt(d);e=np.sin(np.pi*np.clip(t/d,0,1))**ruf;return sum(np.sin(2*np.pi*f*t+.8*np.sin(2*np.pi*.23*t+i)) for i,f in enumerate(fs))/len(fs)*e
def golpe():t=tt(1.7);return np.sin(2*np.pi*(42*t+7*(1-np.exp(-t*12))))*np.exp(-t*2.8)+lp(rng.normal(size=len(t)),1100)*np.exp(-t*17)*.6
def lead(f,d):t=tt(d);v=.012*np.sin(2*np.pi*5.4*t)*np.minimum(1,t*4)/5.4*f/1;return lp(sum(np.sin(2*np.pi*f*k*t+k*v*2*np.pi)/k for k in(1,2,3,5)),2600)*np.minimum(1,t*30)*np.minimum(1,(d-t)*20)*.55
def hum(f,d):t=tt(d);p=2*np.pi*f*t+.25*np.sin(2*np.pi*5*t);return lp(np.sin(p)+.5*np.sin(2*p)+.18*np.sin(3*p),900)*np.minimum(1,t*14)*np.minimum(1,(d-t)*14)
def scr(d=.4,a=500,b=3000,g=1):t=tt(d);f=a+(b-a)*np.sin(np.pi*t/d);return (np.sin(2*np.pi*np.cumsum(f)/sr)*.35+hp(rng.normal(size=len(t)),900)*.5)*np.sin(np.pi*t/d)**.7*g
def sube(d,a=200,b=1200):t=tt(d);q=t/d;return(lp(rng.normal(size=len(t)),3500)*.4+np.sin(2*np.pi*(a*t+(b-a)*t*t/d/2))*.35)*q**2.4
# ---- LA CANCIÓN del disco (melodía propia, swing) ----
bt=60/118;b=bt/2;S=np.zeros(N);H=np.zeros(N)
acor=[(0,(4,7,11)),(-3,(0,4,7)),(5,(9,12,16)),(-5,(5,9,11))]   # la, fa#m, re, mi
MEL=[(0,1.5,16),(1.5,.5,14),(2,1,12),(3,1,11), (4,1.5,12),(5.5,.5,14),(6,2,9), (8,1.5,21),(9.5,.5,19),(10,1,16),(11,1,14), (12,1.5,16),(13.5,.5,14),(14,2,11)]
k=0
while k*bt<D+8:
    t=k*bt;ba,ch=acor[(k//4)%4];q=k%4
    if t<D:
        add(S,bass(st(ba-12+(0 if q in(0,)else 7 if q==2 else 4 if q==1 else 9))),t,.42)
        if q in(1,3):
            for n in ch:add(S,pl(st(n),.2),t,.17)
            add(S,clap(),t,.32)
        else:add(S,kick(),t,.5)
        add(S,hat(),t,.35);add(S,hat(),t+bt*.66,.3)
    k+=1
for c in range(int(D/(16*bt))+1):
    for(o,d,n) in MEL:
        o2=o if o%1==0 else o+.16;add(S,lead(st(n),d*bt*.92),(c*16+o2)*bt,.34);add(H,hum(st(n-12),d*bt*.95),(c*16+o2)*bt,.5);add(H,hum(st(n-24)*1.004,d*bt*.95),(c*16+o2)*bt+.012,.35)
rad=lp(hp(S,260),3200) # sonido de radio vieja hasta que se descubre el disco
def sec(z,a,b,g,f=.04):
    i,j=int(a*sr),min(N,int(b*sr));q=z[i:j]*g;n=min(int(f*sr),len(q)//2);q=q.copy();q[:n]*=np.linspace(0,1,n);q[-n:]*=np.linspace(1,0,n);m[i:j]+=q
no=W(14,3)-.08;rev=C[30]
sec(rad,0,C[4],1.15);sec(lp(S,420),C[4],C[5],1.5);sec(rad,C[5],W(8,8)-.05,1.15);sec(rad,W(8,8)+.35,C[12],1.0)
sec(lp(S,900),C[12],C[13],1.2);sec(H,C[13],C[14],1.25);sec(rad,C[13],C[14],.35);sec(lp(H,700),C[14],C[15],.55);sec(rad,C[15],W(13,8)+.42,1.1);sec(lp(S,600),C[16],no,1.0)
bajo=lp(S,330)+.35*lp(H,800);sec(bajo,W(17,5)-.1,C[21],3.0,.25);sec(bajo,C[22],C[23],1.6,.1)
sec(S,C[24]+.08,W(20,6)-.1,1.75)
i0,i1=int((W(20,6)-.1)*sr),int(C[26]*sr);sec_=S[i0-(i1-i0):i0][::-1];m[i0:i1]+=sec_*1.5
sec(lp(S,700),C[27],C[28],1.6,.1)
# al revés, cada vez más rápido
n=int((C[31]-rev)*sr);u=np.arange(n)/sr;pos=(30*sr-(u*1.0+u*u*.42)*sr);g=np.interp(pos,np.arange(N),S+.6*H);g*=np.minimum(1,u*20);m[int(rev*sr):int(rev*sr)+n]+=g*1.7
sec(S,C[31],C[33],1.5);sec(S,C[33],W(25,7),1.3)
for q in range(3):
    a=W(25,7+q);z=W(25,8+q) if q<2 else C[34]-.02;p=0;sn=S[int(W(25,7)*sr):int((W(25,7)+.24)*sr)]
    while a+p<z-.05:add(m,sn,a+p,1.6);add(x,scr(.05,1500,5000),a+p,.8);p+=.24
sec(S,C[34],C[36]+.45,1.45)
# ---- crepitar del vinilo, pista escondida desde el segundo cero ----
cr=np.zeros(N)
for q in rng.random(int(D*13))*D:add(cr,hp(rng.normal(size=60),2500)*np.exp(-np.arange(60)/14),q,.25+rng.random()*.6)
niv=np.full(N,.55)
for a,z_,v_ in((no,C[18],.9),(C[19],C[23],1.5),(C[24],C[26],1.1)):niv[int(a*sr):int(z_*sr)]=v_
x+=cr*niv+lp(rng.normal(size=N),5000)*.006*niv
# ---- efectos ----
for i in(1,2,3,5,8,10,12,13,15,18,19,23,26,28,31,32,34):add(x,whoosh(),C[i]-.17,.8)
add(x,ding(500),.02,.3);add(x,scr(.18),W(0,7),.5)
add(x,pop(620),A[1]+.08,.4);add(x,pop(900),W(1,10)-.02,.5)
for i in range(9):add(x,pop(420+i*40),A[2]+i*.1*(W(2,4)-A[2])/1.0,.3)
add(x,pop(560),W(2,5),.4)
for i in range(3):add(x,golpe(),C[4]+max(0,i*.35-.0)+.02,.45)
for i in range(3):add(x,ding(2100),C[5]+.25+i*.16,.3)
add(x,pop(700),W(5,3)-.05,.4);t_=tt(.25);add(x,hp(rng.normal(size=len(t_)),2000)*(np.sin(2*np.pi*17*t_)>0)*np.exp(-t_*5),W(6,2)+.02,.8)
add(x,scr(.45,300,1500),C[7]+.25,1.0);add(x,golpe(),W(6,7)-.1,.6)
add(x,golpe(),W(7,2)+.42,.6);add(x,sube(.35,900,250)[::1],W(7,7)-.1,.6);add(x,golpe(),W(7,8)+.3,1.0)
for i in range(4):add(x,ding(1500+i*260),W(7,8)+.45+i*.11,.18)
for i,n in enumerate((0,4,7,12)):add(x,ding(st(n+24)),W(8,8)-.05+i*.055,.35)
add(x,scr(.25,2500,600)[::-1],W(8,8)-.2,.5)
add(x,tono(1.6,[st(0),st(6),st(11)]),C[11],.45)
add(x,tono(2.6,[st(-12),st(-6),st(1)]),C[14],.9)
for i in range(16):add(x,ding(3200+rng.random()*900),W(12,6)+i*.085,.07)
for i in range(4):add(x,pop(170),C[15]+.2+i*.5,.5)
add(x,sube(.4,900,300),W(13,8)-.02,.45);add(x,pop(620),C[16]+.1,.5)
for i in range(5):add(x,pop(170),C[17]+.1+i*.2,.6*.8**i)
add(x,golpe(),no,.8);add(x,tono(C[18]-no+.3,[st(-24),st(-17)]),no,.8)
add(x,tono(C[19]-C[18],[st(-24),st(-18),st(-12)]),C[18],.8);add(x,golpe(),W(15,4)-.05,.6)
add(x,tono(C[21]-C[19],[st(-24),st(-17),st(-9)],.3),C[19],.75)
for i in range(4):add(x,lp(noise(.09,100,900),900),C[19]+.2+i*.42,1.2)
for i in range(7):
    g_=tt(.35);add(x,np.sin(2*np.pi*4300*g_)*(np.sin(2*np.pi*24*g_)>0)*np.sin(np.pi*g_/.35),C[19]+i*.62,.045)
add(x,sube(C[22]-C[21],80,400),C[21],.7);add(x,golpe(),C[22],1.3);add(x,scr(.35,900,4200),C[22]-.03,.9)
d=C[24]-C[23];add(x,sube(d,120,900),C[23],1.0);add(x,golpe(),C[24],1.4);add(x,scr(.3,2600,400),C[24]-.02,.8)
add(x,tono(2.2,[st(0),st(7),st(12),st(16)]),C[24],.8)
add(x,scr(.55,300,3600),W(20,6)-.25,1.3);add(x,golpe(),W(20,6)-.1,.6);add(x,pop(300),W(20,9),.5)
add(x,ding(900),W(21,8)-.25,.35)
d=C[30]-C[28];k=0
while k*bt/2<d:add(x,snare(),C[28]+k*bt/2,.12+.4*(k*bt/2/d));k+=1
for i in range(int(d/bt)):add(x,kick(),C[28]+i*bt,.7)
add(x,sube(C[30]-C[29],150,1400),C[29],.9);add(x,scr(.5,300,4200),C[30]-.12,1.2)
for i in range(3):add(x,pop(500-i*70),C[30]+(i+1)*(W(23,5)-C[30])/3,.6)
add(x,golpe(),C[31],.9)
for i,n in enumerate((0,4,7,12,16)):add(x,ding(st(n+24)),C[31]+i*.06,.25)
add(x,pop(520),C[32]+.27,.4)
q=W(27,4)+.05;add(x,tono(C[36]-C[35]+.6,[st(-24),st(-17)]),C[35],.6);add(x,golpe(),q-.1,.8);add(x,scr(.42,3800,300),C[36]+.40,1.4);add(x,lp(whoosh(),1500),C[36]+.02,1.3);add(x,sube(D-q,200,700),q,.8)
e=np.clip(lp(np.abs(v),6)/.05,0,1);e=np.maximum(e,np.interp(np.arange(N)-int(.12*sr),np.arange(N),e))
M_=m-.75*(lp(hp(m,900),4200))*e  # hueco para la voz
y=v*1.12+M_*.2*(1-.72*e)+x*.22*(1-.5*e);f=int(.012*sr);y[-f:]*=np.linspace(1,0,f);y=np.tanh(y*1.3)/1.3;sf.write('mix.wav',np.stack([y,y],1),sr)
