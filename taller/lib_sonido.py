# Voz ya cargada en v; T tiempos; A/B inicio y fin de cada línea; instrumentos y efectos
import numpy as np,json,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt
T=json.load(open('t.json'));A=[x['a'] for x in T['l']];B=[x['b'] for x in T['l']];sr=44100;N=int(T['dur']*sr);rng=np.random.default_rng(3)
def tt(d):return np.arange(int(d*sr))/sr
def add(o,s,t,g=1):
    i=int(t*sr)
    if i<0 or i>=N:return
    s=s[:N-i];o[i:i+len(s)]+=s*g
def hp(x,f):return sosfilt(butter(2,f,'hp',fs=sr,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'lp',fs=sr,output='sos'),x)
def kick():t=tt(.3);return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*28))))*np.exp(-t*11)
def clap():t=tt(.16);return hp(rng.normal(size=len(t)),1200)*np.exp(-t*30)*.4
def hat():t=tt(.05);return hp(rng.normal(size=len(t)),7000)*np.exp(-t*80)*.3
def pl(f,d=.35):t=tt(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)*np.exp(-t*12)+.15*np.sin(6*np.pi*f*t))*np.exp(-t*8)*np.minimum(1,t*300)
def bass(f):t=tt(.3);return np.tanh(2*np.sin(2*np.pi*f*t))*np.exp(-t*6)*np.minimum(1,t*200)
def pop(f=500):t=tt(.1);return np.sin(2*np.pi*(f*t+f*3*t*t))*np.exp(-t*35)
def whoosh():t=tt(.35);n=rng.normal(size=len(t));return (lp(n,2500)-lp(n,400))*np.sin(np.pi*t/.35)**2*.5
def boom():t=tt(1);return np.sin(2*np.pi*(38*t+6*(1-np.exp(-t*14))))*np.exp(-t*4)+lp(rng.normal(size=len(t)),700)*np.exp(-t*14)*.6
def ding(f=1400):t=tt(.7);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.5*t))*np.exp(-t*7)
v,_=sf.read('voz.wav');v=hp(v,75);v=np.pad(v,(0,N))[:N]

W=lambda i,k:T['l'][i]['w'][k]  # instante en que empieza la palabra k de la línea i
def snare(d=.12):t=tt(d);return (hp(rng.normal(size=len(t)),1500)*.35+np.sin(2*np.pi*190*t)*.4)*np.exp(-t*32)
def brass(f,d=.5):
    t=tt(d);z=sum(np.sin(2*np.pi*f*k*t)/k*np.exp(-t*k*.8) for k in range(1,9));return lp(z,1800)*np.minimum(1,t*25)*np.exp(-t*3.5)*.5
def noise(d,lo,hi):n=rng.normal(size=int(d*sr));return (lp(n,hi)-lp(n,lo))

def mezclar(m,x):
    """m: música, x: efectos. Baja la música bajo la voz y guarda mix.wav"""
    e=lp(np.abs(v),6);duck=1-.55*np.clip(e/.06,0,1)
    y=v*1.05+m*.2*duck+x*.28;fo=int(.5*sr);y[-fo:]*=np.linspace(1,0,fo)
    y=np.tanh(y*1.4)/1.4;sf.write('mix.wav',np.stack([y,y],1),sr)
