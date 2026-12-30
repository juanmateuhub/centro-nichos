# Uso: python3 voz.py guion.json   ->  voz.wav y t.json (tiempos por palabra)
# guion.json: {"voz":1,"lineas":["¿Y si...?","..."],"pausas":[0.3,...] (opcional)}. Números siempre en letra.
import sys,os,re,json,unicodedata,difflib,numpy as np,soundfile as sf,sherpa_onnx as s
from scipy.signal import resample_poly
M=os.path.expanduser('~/modelos/');d=M+'sherpa-onnx-supertonic-3-tts-int8-2026-05-11/';p=M+'sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8/'
VOCES={10:(0,1.2,1),11:(1,1.22,1),12:(2,1.2,1),1:(5,1.10,1),2:(6,1.0,1),3:(8,1.1,1),4:(9,.96,1),5:(7,1.14,1),6:(4,1.05,1),7:(1,1.1,1),8:(2,1.05,1),9:(5,.92,1.32)}
G=json.load(open(sys.argv[1]));sid,vel,tono=VOCES.get(int(G.get('voz') or 1),VOCES[1])
nv=d+'voice.bin'
if 10<=int(G.get('voz') or 1)<=12: # voces propias: mezcla de estilos del modelo
    b0=open(nv,'rb').read();q=np.frombuffer(b0[48:],'<f4').copy();a0,b1=q[:128000].reshape(10,-1),q[128000:].reshape(10,-1);A1,B1=a0.copy(),b1.copy()
    for k,r in {0:{5:.55,8:.45},1:{8:.5,7:.5},2:{6:.75,9:.25}}.items():A1[k]=sum(a0[i]*w for i,w in r.items());B1[k]=sum(b1[i]*w for i,w in r.items())
    nv='/tmp/voces-nuevas.bin';open(nv,'wb').write(b0[:48]+np.concatenate([A1.ravel(),B1.ravel()]).astype('<f4').tobytes())
t=s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig(*[nv if x=='voice.bin' else d+x for x in('duration_predictor.int8.onnx','text_encoder.int8.onnx','vector_estimator.int8.onnx','vocoder.int8.onnx','tts.json','unicode_indexer.bin','voice.bin')]),num_threads=2)))
R=s.OfflineRecognizer.from_transducer(p+'encoder.int8.onnx',p+'decoder.int8.onnx',p+'joiner.int8.onnx',p+'tokens.txt',model_type='nemo_transducer',num_threads=2)
def say(x):
    g=s.GenerationConfig();g.sid=sid;g.speed=vel;g.num_steps=20;g.extra={'lang':'es'};a=np.array(t.generate(x,g).samples,dtype='float32')
    return resample_poly(a,100,round(100*tono)).astype('f') if tono!=1 else a
PROPIA=10<=int(G.get('voz') or 1)<=12
def ceñir(a,mx=.13): # voces propias: acorta los silencios largos
    e=np.array([abs(a[k:k+441]).max() for k in range(0,len(a),441)])<.02;o=[];r=0
    for i,q in enumerate(e):
        r=r+1 if q else 0
        if r*.01<=mx:o.append(a[i*441:(i+1)*441])
    return np.concatenate(o)
nz=lambda x:re.sub(r'[^a-z0-9 ]','',unicodedata.normalize('NFD',x.lower()).encode('ascii','ignore').decode()).split()
sr=44100
def rec(a):
    st=R.create_stream();st.accept_waveform(sr,np.concatenate([np.zeros(int(.3*sr),'f'),a,np.zeros(sr//2,'f')]));R.decode_stream(st);W=[]
    for k,q in zip(st.result.tokens,st.result.timestamps):
        if k.startswith((' ','▁')) or not W:W.append([k.strip(' ▁'),q-.3])
        else:W[-1][0]+=k
    return st.result.text,W
out=[np.zeros(int(.1*sr))];pos=.1;T=[];L=G['lineas'];Z=G.get('pausas') or [.3]*(len(L)-1)+[1.3]
for x,pz in zip(L,Z):
    best=None
    for _ in range(4):
        a=say(x);i=np.where(abs(a)>.012)[0];a=a[max(0,i[0]-300):i[-1]+2500].copy();a=ceñir(a).astype('f') if PROPIA else a;txt,W=rec(a);m=difflib.SequenceMatcher(None,nz(x),nz(txt)).ratio()
        if best is None or m>best[0]:best=(m,a,txt,W)
    m,a,txt,W=best;n=min(300,len(a));a[-n:]*=np.linspace(1,0,n);a*=.13/np.sqrt((a**2).mean());ws=x.split()
    hw=[(nz(z[0]) or [''])[0] for z in W];sm=difflib.SequenceMatcher(None,[(nz(z) or ['-'])[0] for z in ws],hw);q=[None]*len(ws)
    for b in sm.get_matching_blocks():
        for j in range(b.size):q[b.a+j]=W[b.b+j][1]
    q[0]=0
    for j in range(len(ws)):
        if q[j] is None:
            e=next((z for z in range(j,len(ws)) if q[z] is not None),None);nx=q[e] if e else len(a)/sr;e=e or len(ws);q[j]=q[j-1]+(nx-q[j-1])/(e-j+1)
    T.append(dict(t=x,a=round(pos,3),b=round(pos+len(a)/sr,3),w=[round(pos+max(0,z),3) for z in q]));print(round(m,2),'|',txt)
    out+=[a,np.zeros(int(pz*sr))];pos+=len(a)/sr+int(pz*sr)/sr
sf.write('voz.wav',np.concatenate(out),sr)
if PROPIA: # voces propias: ecualización y compresión de locutor
    import subprocess;subprocess.run(['ffmpeg','-y','-loglevel','error','-i','voz.wav','-af','highpass=f=85,equalizer=f=180:t=q:w=1:g=2,equalizer=f=400:t=q:w=1.2:g=-2,equalizer=f=3600:t=q:w=1:g=3,treble=g=2:f=8500,acompressor=threshold=-20dB:ratio=3.5:attack=5:release=80:makeup=3,volume=-3dB,alimiter=limit=0.9','-ar',str(sr),'voz2.wav'],check=True);os.replace('voz2.wav','voz.wav')
json.dump(dict(dur=pos,l=T),open('t.json','w'),ensure_ascii=False);print('duración',round(pos,1))
for i,l in enumerate(T):print(i,l['a'],l['b'],list(enumerate(l['t'].split())))
