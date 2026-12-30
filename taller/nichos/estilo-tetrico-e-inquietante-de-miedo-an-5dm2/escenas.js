// SALA EQUIVOCADA. Piezas fijas del nicho: yo, cajera (cara en blanco), cama, casa, hotel, hud (SALA, subtítulos, grano).
const VD='#5B8F7B',HU='#D9D4C3',GR='#2B3438',NG='#0E1214',RO='#C2452D',PI='#EDE8DB',SO='#A9A593',CLA='#A9E3CB',LV='#84AB9B';
const N1='411',N2='412',GIRO=WT(12,6)-.05; // número de sala y momento en que cambia
const lp=(d,f,c=NG,w=4,o='')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${o}/>`;
const fo=(d,w=40,c=HU)=>ln(d,NG,w+8)+ln(d,c,w);
const hat=(x,y,w,h,n,c=NG,o=.45,dx=-30)=>{let d='';for(let i=0;i<n;i++)d+=`M${x+w*i/n+rnd(i)*4} ${y+rnd(i+9)*14}l${dx} ${h*(.7+.3*rnd(i+4))}`;return ln(d,c,2.5,`opacity="${o}"`)};
const dib=(d,c,w,q)=>q<=0?'':`<path d="${d}" pathLength="1" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1" stroke-dashoffset="${1-cl(q)}"/>`;
const mt=(s,x,y,z,f,o='')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" text-anchor="middle" style="font-family:'DejaVu Sans Mono',monospace;font-weight:700" ${o}>${s}</text>`;
const cam=(s,t,a,d,k0,k1,cx=540,cy=800)=>{const k=mix(k0,k1,P(t,a,d));return g(s,cx-cx*k,cy-cy*k,k)};
// protagonista: pies en y=0, unos 760 de alto. hl/hr: manos. back: de espaldas
function yo(t,{mood='ok',look=0,hl=[-104,-300],hr=[104,-300],back:bk=0,walk=0,manos=1}={}){let s='';const w=walk?Math.sin(t*walk)*34:0,cu=Math.sin(t*1.6)*3;
 for(const d of[-1,1])s+=fo(`M${d*34} -270L${d*36} ${-30-Math.max(0,d*w)}`,34,'#39454A')+lp(`M${d*36-24} ${-34-Math.max(0,d*w)}h48l${d*8} 34h-60Z`,'#1B2326',LV,3);
 const brazo=(d,h)=>{const mx=(d*66+h[0])/2+d*34,my=(-545+h[1])/2+26;return(manos?ci(h[0],h[1],19,PI,`stroke="${NG}" stroke-width="4"`):'')+fo(`M${d*62} -545Q${mx} ${my} ${h[0]} ${h[1]}`,38)};
 const cuerpo=el(0,-590,88,36,SO,`stroke="${NG}" stroke-width="4"`)+lp('M-68 -588Q-102 -430 -118 -232Q0 -214 118 -232Q102 -430 68 -588Q0 -556 -68 -588Z',HU)+hat(60,-520,60,250,9)+(bk?ln('M-60 -580Q0 -470 60 -580',NG,4)+hat(-30,-570,70,60,7):ln('M0 -566V-226M-80 -340l46 8M80 -340l-46 8',NG,3.5));
 let h=lp('M-20 -640V-580H20V-640Z',SO)+lp('M-54 -700Q-56 -768 0 -768Q56 -768 54 -700Q54 -616 0 -606Q-54 -616 -54 -700Z',bk?NG:PI);
 h+=lp(bk?'M-60 -690L-66 -740L-50 -762L-44 -790L-14 -782L6 -800L24 -780L52 -782L54 -752L70 -734L58 -690L62 -650L40 -628L20 -640L0 -622L-22 -640L-44 -628L-60 -654Z':'M-60 -684L-68 -734L-52 -758L-46 -790L-16 -780L4 -802L22 -780L52 -784L54 -754L72 -736L60 -684L48 -722L30 -704L16 -734L-6 -708L-22 -732L-40 -702L-48 -720Z',NG,'#3D4A4E',3);
 if(!bk){const sus=mood=='susto',pz=mood=='duerme'||(t%3.7)<.1;for(const d of[-1,1]){const x=d*21+look*8;h+=pz?ln(`M${x-7} -676h14`,NG,4):ci(x,-677,sus?7.5:5.5,NG);h+=ln(`M${x-11} -660q11 8 22 0`,'#7F8A83',3)}
  h+=ln(`M${look*10} -664l${look<0?-5:5} 16`,SO,3);if(sus)h+=el(look*7,-630,8,11+Math.sin(t*9)*1.5,NG)}
 const atr=brazo(-1,hl)+brazo(1,hr);
 return s+(bk?atr+cuerpo:cuerpo+atr)+g(h,0,cu+Math.abs(w)*.1,1,look*2+Math.sin(t*1.1)*1.4)}
// cajera: cara en blanco. origen: mostrador
function cajera(t,{lad=0}={}){let s=lp('M-190 40Q-196 -210 -70 -240H70Q196 -210 190 40Z',VD)+lp('M-96 40V-120H96V40Z','#3F6658')+ln('M-70 -240Q0 -170 70 -240',NG,4)+rr(54,-190,84,34,4,HU,`stroke="${NG}" stroke-width="3"`)+hat(120,-190,70,190,10);
 let h=lp('M-26 -300V-226Q0 -206 26 -226V-300Z',SO)+ci(0,-520,46,'#1C2528',`stroke="${LV}" stroke-width="3"`)+lp('M-92 -380Q-104 -506 0 -510Q104 -506 92 -380Q90 -300 60 -290H-60Q-90 -300 -92 -380Z','#1C2528',LV,3)+lp('M-68 -400Q-66 -476 0 -478Q66 -476 68 -400Q66 -286 0 -270Q-66 -286 -68 -400Z',PI)+ln('M-68 -410Q-30 -470 30 -474M68 -410Q56 -456 8 -476','#1C2528',9);
 return s+g(h,0,0,1,lad+Math.sin(t*.9)*2)}
const caja=(t,x=540,y=1080,w=900,h=600)=>rr(x-w/2,y,w,h,0,'#26343A',`stroke="${LV}" stroke-width="3.5"`)+rr(x-w/2-24,y-26,w+48,40,8,'#3A4D50',`stroke="${LV}" stroke-width="3.5"`)+hat(x-w/2+60,y+40,w-60,Math.min(260,h-60),34,LV,.22)+ln(`M${x-w/2+30} ${y-6}H${x+w*.18}`,NG,10,`stroke-dasharray="26 12" stroke-dashoffset="${t*30}"`);
const dedo=()=>fo('M1000 1900Q960 1500 800 1270',150)+lp('M760 1330Q640 1250 560 1180Q520 1130 570 1110Q630 1100 720 1170Q850 1190 870 1290Q850 1380 760 1330Z',PI)+ln('M566 1128q14 26 44 30',SO,4);
// ---- piezas de este vídeo (hotel) ----
const FON='#172024',CAL='#CFC9B4'; // FON: hotel. CAL: la casa, siempre clara
const osc=(s,b)=>`<g style="filter:brightness(${b})">${s}</g>`;
const sonr=(x=0)=>ln(`M${x-19} -640Q${x} -618 ${x+19} -640`,NG,4);
const otro=(t,o={})=>yo(t,o)+g(sonr((o.look||0)*7),0,0,1);
const auri=(x,y,k=1,r=0)=>g(lp('M-24 -78Q-46 -78 -46 -48Q-46 -26 -20 -28Q-6 0 -20 28Q-46 26 -46 48Q-46 78 -24 78Q22 60 22 0Q22 -60 -24 -78Z',RO)+ln('M4 -34Q10 0 4 34','#E58A6E',4),x,y,k,r);
const cable=(x1,y1,x2,y2,n=16)=>{let d=`M${x1} ${y1}`;for(let i=1;i<=n;i++){const q=i/n,x=mix(x1,x2,q),y=mix(y1,y2,q)+Math.sin(q*Math.PI)*60;d+=`Q${x+20} ${y-16} ${x} ${y}`}return ln(d,NG,11)+ln(d,RO,5)};
const maleta=(x,y,k=1,c='#4F6E63')=>g(ln('M-26 -150V-186H26V-150',LV,8)+rr(-86,-150,172,140,12,c,`stroke="${NG}" stroke-width="5"`)+ln('M-50 -150V-10M50 -150V-10',NG,4)+hat(40,-140,40,110,6)+ci(-60,-6,9,LV)+ci(60,-6,9,LV),x,y,k);
const chub=(x,y,k,r=0,c=HU)=>g(ln('M0 -30Q4 -62 22 -48',LV,6)+lp('M-20 -30Q0 -44 20 -30L74 6Q100 150 112 380Q0 400 -112 380Q-100 150 -74 6Z',c)+fo('M-70 14Q-96 130 -92 250',34,c)+fo('M70 14Q96 130 92 250',34,c)+el(0,2,56,26,SO,`stroke="${NG}" stroke-width="4"`)+ln('M0 26V388',NG,3.5)+hat(56,60,54,270,8),x,y,k,r);
const luna=(x,y,r)=>ci(x,y,r,HU)+ci(x+r*.45,y-r*.25,r*.9,'#131B20');
// pasillo de hotel con puertas
function hotel(t,{vx=540,vy=600,fin=''}={}){const p=(X,Y,Z)=>`${(vx+X/Z).toFixed(1)} ${(vy+Y/Z).toFixed(1)}`,qd=(a,b,c,d)=>`M${a}L${b}L${c}L${d}Z`,Zf=8,co=(a,Z)=>lc('#0E1214',a,Math.min(1,1.3/(Z*.5+.7)));
 let s=bg(NG)+`<path d="${qd(p(-430,-360,.5),p(430,-360,.5),p(430,-360,Zf),p(-430,-360,Zf))}" fill="#182024"/><path d="${qd(p(-430,760,.5),p(430,760,.5),p(430,760,Zf),p(-430,760,Zf))}" fill="#1E282B"/>`+lp(qd(p(-230,760,.5),p(230,760,.5),p(230,760,Zf),p(-230,760,Zf)),'#35534A',LV,3);
 let d='';for(let i=0;i<16;i++){const Z=.6*Math.pow(1.2,i);d+=`M${p(-230,760,Z)}L${p(0,760,Z*1.1)}L${p(230,760,Z)}`}s+=ln(d,VD,3,'opacity=".7"');
 for(const sd of[-1,1]){const X=sd*430;s+=`<path d="${qd(p(X,-360,.5),p(X,760,.5),p(X,760,Zf),p(X,-360,Zf))}" fill="#1B2629"/>`+ln(`M${p(X,-360,.5)}L${p(X,-360,Zf)}M${p(X,760,.5)}L${p(X,760,Zf)}M${p(X,330,.5)}L${p(X,330,Zf)}`,'#7FA294',3,'opacity=".7"');
  [[5.4,7],[3.6,4.6],[2.3,3],[1.42,1.9],[.88,1.17]].forEach(([a,b],i)=>{s+=lp(qd(p(X,-190,a),p(X,-190,b),p(X,760,b),p(X,760,a)),co('#4F6E63',a),co('#B9D3C6',a),4);const m=a*.86+b*.14,q=(a+b)/2;s+=lp(qd(p(X,-120,a*1.05),p(X,-120,b*.96),p(X,200,b*.96),p(X,200,a*1.05)),'none',co('#8FB5A6',a),2.5)+ci(vx+X/m,vy+300/m,9/a,co(HU,a));
   const z=b*1.12,on=!(i==2&&rnd(Math.floor(t*11))>.8);s+=ci(vx+X/z,vy-90/z,30/z,on?'#DDF3E4':'#33413f')+(on?ci(vx+X/z,vy-90/z,95/z,'#CFEFDC','opacity=".12"'):'')})}
 return s+rr(vx-430/Zf,vy-360/Zf,860/Zf,1120/Zf,0,'#0A0E10',`stroke="${LV}" stroke-width="3"`)+fin}
// habitación: techo bajo y paredes torcidas
function habit(t){let s=bg(FON)+lp('M150 470L940 430L950 1090L130 1120Z','#22302F',LV,4)+lp('M130 1120L950 1090L1240 1920H-160Z','#1B2528',LV,4)+ln('M150 470L-60 300M940 430L1140 250',LV,4)+hat(190,490,740,400,34,LV,.14);
 s+=rr(250,560,190,260,4,'#131B20',`stroke="${HU}" stroke-width="6"`)+luna(350,650,36)+ln('M345 560V820M250 690H440',HU,4);
 s+=lp('M560 900H1010V760Q1010 730 980 730H590Q560 730 560 760Z','#3C534D',LV,4)+lp('M540 1010H1040L1100 1230H500Z','#A9A593',NG,4)+lp('M524 1110H1070L1100 1230V1300H500V1230Z','#5B8F7B',NG,4)+lp('M600 1010Q596 930 690 926H880Q970 930 966 1010Z',HU)+hat(560,1130,500,90,18);
 return s}
const cuadro=(id,x,y,w,h,r,s,c=HU)=>g(`<clipPath id="${id}"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}"/></clipPath>`+rr(-w/2-18,-h/2-18,w+36,h+36,4,c,`stroke="${NG}" stroke-width="5"`)+rr(-w/2,-h/2,w,h,0,'#4F6E63')+`<g clip-path="url(#${id})">${s}</g>`+rr(-w/2,-h/2,w,h,0,'none',`stroke="${NG}" stroke-width="4"`),x,y,1,r);
// recepción: casillero de llaves, la 412 en rojo
function recep(t,{lad=0,sin=0,k=1.2}={}){let s=bg(FON)+ln('M0 320L1080 290',LV,4)+hat(0,340,1080,640,34,LV,.13)+rr(90,400,900,480,6,'#22302F',`stroke="${LV}" stroke-width="4"`);
 for(let j=0;j<3;j++)for(let i=0;i<7;i++){const x=155+i*128,y=440+j*150,r=j==1&&i==6;s+=rr(x-52,y-14,104,126,4,'#131B1E',`stroke="#58706B" stroke-width="3"`)+ln(`M${x} ${y}v34`,HU,4)+rr(x-15,y+34,30,50,6,r?RO:'#58706B',`stroke="${NG}" stroke-width="3"`)}
 return s+g(cajera(t,{lad}),540,1050,k)+caja(t,540,1080,1000,700).replace(/<path d="M70 \d+[^>]*dasharray[^>]*>/,'')+(sin?'':g(lp('M-50 0Q-50 -48 0 -50Q50 -48 50 0Z',HU)+ci(0,-56,9,HU,`stroke="${NG}" stroke-width="3"`)+rr(-60,-4,120,12,4,LV),850,1052))}
const firma=(x,y,k,c,q)=>g(dib('M-120 20C-90 -60 -60 -60 -76 10C-90 60 -40 20 -30 -10C-20 -30 -10 20 6 10C24 0 20 -30 34 -20C44 0 40 20 60 6C80 -10 76 -46 96 -40C104 0 60 40 130 -14M-110 40Q0 20 120 30',c,6,q),x,y,k);
const libro=(t,n0,fs,yy=390)=>{let s=bg(FON)+hat(0,300,1080,900,34,LV,.12)+lp(`M60 ${yy}L1000 ${yy-24}L1040 1920H20Z`,HU)+lp(`M60 ${yy}L30 ${yy+18}L-10 1920H20Z`,SO)+mt('HAB. 412',540,yy+88,60,NG)+ln(`M90 ${yy+122}L990 ${yy+110}`,NG,5);
 fs.forEach((q,i)=>{const y=yy+200+i*128;s+=mt('NOCHE '+(n0+i).toLocaleString('de-DE'),300,y+16,44,'#3F6658')+ln(`M80 ${y+54}H1000`,'#8E9A8C',3)+firma(750,y,1.15,q[1],q[0])});return s};
// casa de él: pared clara
const casa=t=>bg(CAL)+rr(0,1150,1080,770,0,'#A9A084')+ln('M0 1150H1080M0 330H1080',NG,4)+hat(0,350,1080,700,36,NG,.12)+rr(90,470,230,300,4,'#8FB5A6',`stroke="${NG}" stroke-width="6"`)+ln('M205 470V770M90 620H320',NG,5)+ln('M880 330V480',NG,5)+lp('M800 560L840 480H920L960 560Z',VD)+el(880,562,78,12,'#F4F0E4',`stroke="${NG}" stroke-width="4"`);
// cama desde arriba. n: 1 o 2 cabezas; sab: 0 tapa la segunda, 1 la descubre
function cama(t,{n=1,sab=1,luz=0,mood='duerme',mira=0}={}){let s=bg(luz?'#4F6E63':'#131B1E')+hat(0,300,1080,1300,40,luz?NG:LV,.13)+rr(130,350,820,90,16,'#3C534D',`stroke="${NG}" stroke-width="5"`)+rr(150,420,780,1500,20,luz?'#DAD6C6':'#7F8A83',`stroke="${NG}" stroke-width="5"`);
 for(const x of[345,735])s+=rr(x-160,450,320,230,50,luz?'#F4F0E4':'#A9A593',`stroke="${NG}" stroke-width="5"`)+hat(x+80,480,80,150,8);
 s+=g(yo(t,{mood,look:mira,manos:0}),345,1500,1.32,-3);if(n>1)s+=g(yo(t+.8,{mood,look:-mira,manos:0}),735,1500,1.32,3);
 const a=mix(470,830,sab),lf=n>1?a:760;s+=lp(`M140 830Q250 790 345 800Q450 800 540 ${mix(700,810,sab)}${n>1&&sab<1?`C600 ${mix(420,800,sab)} 660 ${mix(415,806,sab)} 735 ${mix(415,806,sab)}S900 ${mix(420,810,sab)} 944 ${mix(520,830,sab)}`:`Q640 ${lf-20} 735 ${lf-24}Q850 ${lf-10} 944 830`}V1920H140Z`,luz?VD:'#33524A',NG,5)+hat(180,900,740,300,24,NG,.35)+ln(`M560 900Q520 1200 560 1500M300 980Q340 1200 280 1400`,NG,4,'opacity=".5"');return s}
const gente=(x,y,k,c)=>g(lp('M-150 260Q-160 20 -60 -10H60Q160 20 150 260Z',c)+hat(80,40,70,180,8)+lp('M-26 -40V6H26V-40Z',SO)+lp('M-72 -110Q-76 -210 0 -212Q76 -210 72 -110Q66 -26 0 -14Q-66 -26 -72 -110Z',PI)+lp('M-76 -100Q-100 -236 0 -236Q100 -236 76 -100Q60 -176 0 -180Q-60 -176 -76 -100Z','#1C2528'),x,y,k);
const recibo=(n,x,y,r)=>g(lp('M-270 -190H270V190H-270Z',HU)+mt('HOTEL · HAB. 412',0,-116,42,NG)+ln('M-220 -86H220',NG,3)+mt('MES '+n,0,0,76,'#3F6658')+g(rr(-170,-48,340,92,10,'none',`stroke="${RO}" stroke-width="8"`)+tx('PAGADO',0,22,64,RO),0,104,1,-5),x,y,1.1,r);
const inicio=(t,a)=>{const K=a+WT(0,4)-WT(0,0)-.1;return t<K?cam(hotel(t)+maleta(700,1340,1.05)+g(yo(t,{back:1,hr:[128,-215]}),545,1340,1.02),t,a,3,1,1.09,540,900):cam(habit(t)+maleta(440,1390,1)+g(yo(t,{look:.6,hr:[126,-190]}),300,1390,1),t,K,3,1.02,1.1,400,900)};
const FF=A(20)+3.0; // la última firma
const S0=[
/*0*/[0,t=>inicio(t,0)],
/*1*/[A(1)-.12,t=>{const q=io(P(t,WT(1,1),.7)),w=mix(330,70,q);let s=bg(FON)+hat(0,320,1080,900,34,LV,.13)+ln('M0 1270H1080',LV,4)+rr(190,370,700,900,6,'#0E1517',`stroke="${LV}" stroke-width="6"`)+ln('M200 450H880',HU,9);
  for(let i=0;i<6;i++)s+=chub(300+i*96,520,1,Math.sin(t*1.7+i)*(1.6+2*(1-P(t,WT(1,3),1))),i%2?HU:'#C9C4B2');
  s+=lp(`M190 370L${190+w} ${370-60*q}V${1270+60*q}L190 1270Z`,'#3C534D',HU,5)+lp(`M890 370L${890-w} ${370-60*q}V${1270+60*q}L890 1270Z`,'#3C534D',HU,5)+(q<.6?ci(190+w-30,830,11,HU)+ci(890-w+30,830,11,HU):'');
  return cam(s,t,A(1),2.6,1,1.12,540,760)+g(yo(t,{back:1}),150,1800,1.15)}],
/*2*/[A(2)-.12,t=>{const Q=WT(2,6)-.1,fig=(o,x,y,k)=>g(yo(t*.0+1,o),x,y,k);let s=bg(FON)+hat(0,320,1080,700,34,LV,.13);
  if(t>Q)return cam(s+cuadro('f9',540,800,620,760,-3,rr(-310,-380,620,760,0,'#35534A')+rr(-150,-350,300,90,6,NG,`stroke="${HU}" stroke-width="4"`)+tx('HOTEL',0,-282,70,RO)+fig({},0,570,.98)+hat(-300,-200,600,420,24,NG,.25)),t,Q,2,1,1.12);
  s+=lp('M250 640L400 640L720 1000H60Z','#CFEFDC','none',0,'opacity=".09"')+ln('M250 1000V650',LV,9)+lp('M170 660L210 520H290L330 660Z','#DDF3E4')+rr(60,1000,960,50,6,'#4F6E63',`stroke="${LV}" stroke-width="4"`)+rr(110,1050,860,560,0,'#33474A',`stroke="${LV}" stroke-width="4"`)+rr(170,1100,740,180,4,'#3C534D',`stroke="${LV}" stroke-width="4"`)+ci(540,1190,16,HU);
  s+=cuadro('f1',460,850,170,220,-5,fig({look:-.5},0,290,.42))+cuadro('f2',680,810,210,300,3,fig({},0,500,.72))+cuadro('f3',900,870,150,190,7,fig({back:1},0,260,.4));
  return cam(s,t,A(2),2,1,1.1,640,850)}],
/*3*/[A(3)-.12,t=>cam(recep(t)+rr(330,318,420,72,6,NG,`stroke="${HU}" stroke-width="4"`)+tx('RECEPCIÓN',540,370,48,HU,'font-weight="700"'),t,A(3),3,1,1.08,540,700)+g(yo(t,{back:1,walk:t<A(3)+.9?9:0}),300,mix(2050,1800,out(P(t,A(3)-.1,1))),1.2)],
/*4*/[A(4)-.12,t=>{const Q=WT(4,4)-.12;if(t<Q)return cam(recep(t,{lad:9*out(P(t,A(4)+.1,.3)),k:1.45}),t,A(4),1.6,1.12,1.2,540,560);
  return bg(FON)+hat(0,320,1080,900,34,LV,.13)+g(lp('M-380 -260H380V260H-380Z',HU)+mt('HABITACIÓN 412',0,-166,58,NG)+ln('M-330 -124H330',NG,4)+mt('LLEVA AQUÍ',0,-36,50,'#3F6658')+(t>WT(4,6)-.1?g(tx('11 AÑOS',0,0,150,RO),0,142,mix(1.6,1,out(P(t,WT(4,6)-.1,.2)))):''),540,mix(1100,800,out(P(t,Q,.45))),1.12,-3)}],
/*5*/[A(5)-.12,t=>cam(libro(t,4012,[0,1,2,3,4,5].map(i=>[1,t>WT(5,4)-.1+i*.13?RO:NG])),t,A(5),3,1,1.08,540,900)+(t<WT(5,4)?g(dedo(),60,120*P(t,WT(5,3),.6)):'')],
/*6*/[A(6)-.12,t=>{let s=bg(FON)+hat(0,320,1080,900,34,LV,.13)+ln('M0 1180H1080',LV,4);const f=t*1.1;for(let i=0;i<3;i++){const q=(f+i/3)%1;s+=ln(`M${770+q*190} ${640-q*90}Q${820+q*230} 700 ${770+q*190} ${760+q*90}`,CLA,5,`opacity="${1-q}"`)}
  return cam(s+g(llama(t,yo,{look:-.3}),520,1830,1.65),t,A(6),3,1,1.08,540,700)}],
/*7*/[A(7)-.12,t=>{const q=out(P(t,WT(7,1)-.1,.4)),x=mix(1080,540,q);return g(bg(FON)+hat(0,320,1080,900,34,LV,.13)+g(llama(t,yo,{look:.6}),mix(540,270,q),1700,1.35))+`<clipPath id="mi"><path d="M${x+40} 0H1080V1920H${x-40}Z"/></clipPath><g clip-path="url(#mi)">${g(casa(t),270,0)+g(osc(llama(t,yo,{look:.6}),.13),810,1700,`-1.35 1.35`)}</g>`+(q>0?ln(`M${x+40} 0L${x-40} 1920`,HU,8):'')}],
/*8*/[A(8)-.12,t=>cam(casa(t)+g(osc(llama(t,yo,{look:0}),.13)+dib('M-24 -642Q0 -610 24 -642',HU,5,P(t,WT(8,2),.8)),540,1880,1.75),t,A(8),2,1,1.14,540,740)],
/*9*/[A(9)-.12,t=>cam(bg(FON)+hat(0,320,1080,900,34,LV,.13)+g(llama(t,yo,{mood:'susto',look:.2}),540,2230,2.2),t,A(9),1.8,1,1.1,540,740)],
/*10*/[A(10)-.12,t=>{const q=P(t,WT(10,0),.7);return cam(casa(t)+g(osc(llama(t,otro,{}),mix(.13,1,q)),540,1830,1.65),t,A(10),3,1.05,1.14,540,740)}],
/*11*/[A(11)-.12,t=>cam(cama(t),t,A(11),2.6,1,1.07,345,620)],
/*12*/[A(12)-.12,t=>{const D=WT(12,5)-.05,q=out(P(t,D,.35));return cam(cama(t,{n:2,sab:q,luz:1,mood:t>D+.12?'ok':'duerme',mira:t>GIRO+.35?.9:0}),t,A(12),2.2,1.04,1.12,540,680)}],
/*13*/[A(13)-.12,t=>{const q=io(P(t,WT(13,2),1));return cam(bg('#33474A')+rr(0,1290,1080,630,0,'#22302F')+ln('M0 1290H1080',LV,4)+hat(0,340,1080,800,34,LV,.16)+rr(420,520,240,770,0,CAL,`stroke="${NG}" stroke-width="8"`)+maleta(540,1350,1.25,RO)+g(yo(t,{look:.8,hr:[mix(104,176,q),mix(-300,-215,q)]}),320,1350,1.06)+g(yo(t+.7,{look:.8,hr:[mix(104,176,q),mix(-300,-215,q)]}),760,1350,'-1.06 1.06'),t,A(13),2.6,1,1.1,540,1000)}],
/*14*/[A(14)-.12,t=>{const Q=WT(14,4)-.1,R=WT(14,6)-.1,C=WT(14,8)-.1;
  if(t<Q){const q=P(t,A(14),1.6);return bg('#8FA79A')+rr(0,1290,1080,630,0,CAL)+rr(60,330,560,960,0,FON,`stroke="${NG}" stroke-width="8"`)+rr(130,420,420,870,0,'#22302F',`stroke="${LV}" stroke-width="6"`)+g(osc(yo(t,{mood:'susto',look:.9,hl:[-90,-470],hr:[90,-470]}),.6),340,1290,.95)+ln('M170 470L330 720M200 440L270 550',CLA,5,'opacity=".5"')+rr(180,336,320,70,4,NG)+tx('HOTEL',340,390,54,HU)+g(otro(t,{walk:7,look:.4,hr:[126,-190]})+maleta(126,-4,1,RO),mix(660,800,q),1400,1.1)}
  if(t<R)return cam(bg('#8FA79A')+rr(0,1200,1080,720,0,'#5B8F7B')+lp('M150 700L540 400L930 700Z','#4F6E63')+rr(200,700,680,520,0,PI,`stroke="${NG}" stroke-width="5"`)+hat(240,730,620,300,20,NG,.2)+[290,690].map(x=>rr(x,800,130,150,0,'#CFEFDC',`stroke="${NG}" stroke-width="5"`)+ln(`M${x+65} 800v150M${x} 875h130`,NG,4)).join('')+rr(465,850,150,370,0,NG)+g(otro(t,{hr:[150,-560]}),540,1240,.5),t,Q,1,1,1.1);
  const v=t>C;return cam(casa(t)+gente(230,900,1.1,'#4F6E63')+gente(850,900,1.1,'#66776E')+g(otro(t,{}),540,1560,1.15)+rr(-20,1120,1120,60,6,'#4F6E63',`stroke="${NG}" stroke-width="5"`)+rr(0,1180,1080,740,0,HU,`stroke="${NG}" stroke-width="4"`)+hat(40,1200,1040,260,34,NG,.2)+(v?g(rr(-170,-130,340,130,14,PI,`stroke="${NG}" stroke-width="5"`)+ln('M-168 -80q28 40 56 0t56 0t56 0t56 0t56 0t56 0',RO,9)+[-110,-55,0,55,110].map((x,i)=>ln(`M${x} -134v-50`,VD,11)+el(x,-206+Math.sin(t*14+i)*2,9,17,RO)).join(''),540,1122,mix(.4,1.05,back(P(t,C,.3)))):''),t,R,2,1,1.08,540,850)}],
/*15*/[A(15)-.12,t=>{let s=bg(FON)+hat(0,320,1080,900,34,LV,.13);[[129,430,640,-9],[130,640,740,6],[131,460,860,-4],[132,550,900,3]].forEach(([n,x,y,r],i)=>{const a=A(15)-.1+[0,.35,.75,1.15][i],q=out(P(t,a,.28));if(t>=a)s+=recibo(n,x,mix(y+700,y,q),r)});return cam(s,t,A(15),3,1,1.06)}],
/*16*/[A(16)-.12,t=>{const q=1-P(t,WT(16,6)-.1,1.3),e=1-P(t,WT(16,6)+.3,1.3),n=P(t,A(16),.9),m=(a,b)=>Math.min(a,b);
  return bg('#131B1E')+g(cama(t),200,200)+rr(190,600,24,1320,0,'#131B1E')+rr(0,0,1080,620,0,'#131B1E')+hat(0,300,1080,300,30,LV,.1)+ln('M520 640q20 -30 -6 -50',CLA,5)+g(dib('M-24 -78Q-46 -78 -46 -48Q-46 -26 -20 -28Q-6 0 -20 28Q-46 26 -46 48Q-46 78 -24 78Q22 60 22 0Q22 -60 -24 -78Z',RO,6,m(n,q)),250,440,1.2,30)+g(dib('M-80 -90H80V90H-80ZM-34 20A34 40 0 1 1 34 20A34 40 0 1 1 -34 20M-60 90Q0 30 60 90',CLA,6,m(n,e)),530,440)+g(dib('M0 70Q-60 40 -120 60V-60Q-60 -80 0 -50Q60 -80 120 -60V60Q60 40 0 70V-50M-90 -20L-30 -30M-90 10L-30 0M30 -30L90 -20M30 0L90 10',CLA,6,m(n,q*.5+e*.5)),830,440)}],
/*17*/[A(17)-.12,t=>{const Q=WT(17,4)-.1;if(t<Q){let s=hotel(t);for(let i=6;i>=0;i--){const Z=1+i*.62;if(t>A(17)-.12+(6-i)*.13)s+=osc(g(yo(t+i,{back:1,hr:[128,-215]})+maleta(150,0,1),540-40/Z,600+740/Z,1/Z),Math.max(.3,1-i*.12))}return s}
  let s=bg(FON)+hat(0,320,1080,900,34,LV,.13);for(let i=0;i<9;i++){if(t<Q+i*.11)break;s+=`<clipPath id="m${i}"><rect x="${70+i%3*320}" y="${300+Math.floor(i/3)*345}" width="300" height="325"/></clipPath><g clip-path="url(#m${i})">${rr(70+i%3*320,300+Math.floor(i/3)*345,300,325,0,i%2?'#22302F':'#2B3B3A')+g(llama(t+i*.37,yo,{look:-.3}),210+i%3*320,300+Math.floor(i/3)*345+850,1)}</g>`+rr(70+i%3*320,300+Math.floor(i/3)*345,300,325,0,'none',`stroke="${LV}" stroke-width="4"`)}return s}],
/*18*/[A(18)-.12,t=>{const q=io(P(t,WT(18,3)-.15,1.3)),x=mix(330,770,q),y=mix(1090,800,q);return cam(recep(t,{lad:-7,sin:1,k:1.45})+cable(900,1050,x,y+60)+rr(840,1020,150,50,10,RO,`stroke="${NG}" stroke-width="5"`)+fo(`M740 800Q${x+170} ${y+130} ${x+44} ${y+20}`,60,VD)+fo(`M-40 1650Q120 1400 ${mix(300,250,q)} ${mix(1130,1230,q)}`,80)+ci(mix(306,254,q),mix(1112,1206,q),42,PI,`stroke="${NG}" stroke-width="5"`)+auri(x,y,1.35,20)+ci(x+34,y+14,34,PI,`stroke="${NG}" stroke-width="5"`),t,A(18),3,1,1.06)}],
/*19*/[A(19)-.12,t=>{return cam(bg(FON)+hat(0,320,1080,900,34,LV,.13)+g(cajera(t*.6,{lad:12*out(P(t,WT(19,2)-.1,.25))}),540,1560,2.25)+caja(t,540,1500,1200,500),t,A(19),2.2,1,1.16,540,700)}],
/*20*/[A(20)-.12,t=>t<FF?inicio(t,A(20)):cam(libro(t,4014,[0,1,2,3,4].map(i=>i<4?[1,NG]:[P(t,FF+.5,1.1),RO])),t,FF,2.6,1,1.12,600,1050)]];
function llama(t,f,o){return f(t,{hr:[78,-655],hl:[-104,-300],...o})+cable(84,-600,300,-60,18)+auri(74,-672,.72,6)}
// grano, temblor y subtítulos propios
const GRANO=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),d=x.createImageData(256,256);let r=7;for(let i=0;i<d.data.length;i+=4){r=r*16807%2147483647;const v=r%256;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=26}x.putImageData(d,0,0);return c.toDataURL()})();
const S=S0.map(([a,f])=>[a,t=>`<defs><filter id="tmb" x="0" y="0" width="1080" height="1920" filterUnits="userSpaceOnUse"><feTurbulence type="turbulence" baseFrequency=".014" numOctaves="1" seed="${Math.floor(t*7)%5}"/><feDisplacementMap in="SourceGraphic" scale="9"/></filter></defs>${bg(NG)}<g transform="translate(-11 -19) scale(1.02)"><g filter="url(#tmb)">${f(t)}</g></g>`]);
const CORTE=S.map((x,i)=>i),SRC=[];
const CC=[[0,4,7],[0,3,6],[0,3,6,9],[0,3,5],[0,2,4,6],[0,2,4,7],[0,2,4,7],[0,3],[0,3],[0,2],[0,2,4],[0,3,5],[0,4,6],[0,2,5],[0,4,6,8],[0,3,6],[0,2,4,7],[0,4],[0,2,4,6],[0,2],[0,4,7]],C=L.map(()=>[]);
function sub(t){for(let i=0;i<L.length;i++){const l=L[i],c=CC[i];for(let j=0;j<c.length;j++){const e=c[j+1]??l.ws.length,a=l.w[c[j]]-.05,b=e<l.ws.length?l.w[e]-.05:l.b+(i==20?.5:.15);if(t<a||t>=b)continue;const wr=[[]];let n=0;for(let k=c[j];k<e;k++){const q=l.ws[k].length;if(n+q>16&&n){wr.push([]);n=0}wr.at(-1).push(k);n+=q+1}
 return g(wr.map((x,q)=>`<text x="0" y="${q*94}" text-anchor="middle" font-size="82" stroke="${NG}" stroke-width="22" paint-order="stroke" stroke-linejoin="round">`+x.map(k=>`<tspan fill="${t>=l.w[k]-.04&&t<(l.w[k+1]??l.b)-.04?CLA:'#F4F0E4'}">${l.ws[k]}</tspan>`).join(' ')+'</text>').join(''),540,1410,1,0,`opacity="${P(t,a,.08)}"`)}}return''}
function hud(t){const i=S0.findLastIndex(x=>t>=x[0]),q=i?1-P(t,S0[i][0],.14):0,par=rnd(Math.floor(t*10)+3)>.93?.22:0,f=Math.floor(t*10),gi=t>=GIRO&&t<A(20)-.12,n=gi?N2:N1,rg=gi&&t<GIRO+2.2;
 let s=`<defs><pattern id="gr" width="512" height="512" patternUnits="userSpaceOnUse" x="${Math.floor(rnd(f)*512)}" y="${Math.floor(rnd(f+5)*512)}"><image href="${GRANO}" width="512" height="512"/></pattern><radialGradient id="vi" cy=".42" r=".75"><stop offset=".5" stop-color="${NG}" stop-opacity="0"/><stop offset="1" stop-color="${NG}" stop-opacity=".85"/></radialGradient></defs>`+rr(0,0,1080,1920,0,'url(#vi)')+rr(0,0,1080,1920,0,'url(#gr)')+rr(0,0,1080,1920,0,NG,`opacity="${Math.max(q*.9,par)}"`);
 s+=g(rr(-125,-44,250,66,4,NG,`stroke="${rg?RO:LV}" stroke-width="3"`)+`<text x="0" y="4" text-anchor="middle" font-size="38" font-weight="600" letter-spacing="5" fill="${HU}">SALA ${n.slice(0,2)}<tspan fill="${rg?RO:HU}">${n[2]}</tspan></text>`,540,190);
 if(t<A(1)-.12)s+=g(['UNA NOCHE','DE HOTEL'].map((a,j)=>tx(a,0,j*108,104,j?CLA:'#F4F0E4',`stroke="${NG}" stroke-width="22" paint-order="stroke" stroke-linejoin="round"`)).join(''),540,345);
 return s+sub(t)}
