// SALA EQUIVOCADA. Piezas fijas del nicho: yo, pasillo, abrigo, tq (etiqueta), hud (SALA, subtítulos, grano), puerta (A y B).
const VD='#5B8F7B',HU='#D9D4C3',GR='#2B3438',NG='#0E1214',RO='#C2452D',PI='#EDE8DB',SO='#A9A593',CLA='#A9E3CB',LV='#84AB9B';
const N1='306',N2='307',GIRO=A(15)-.02; // número de sala y momento en que cambia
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
 if(!bk){const sus=mood=='susto',pz=(t%3.7)<.1;for(const d of[-1,1]){const x=d*21+look*8;h+=pz?ln(`M${x-7} -676h14`,NG,4):ci(x,-677,sus?7.5:5.5,NG);h+=ln(`M${x-11} -660q11 8 22 0`,'#7F8A83',3)}
  h+=ln(`M${look*10} -664l${look<0?-5:5} 16`,SO,3);if(sus)h+=el(look*7,-630,8,11+Math.sin(t*9)*1.5,NG)}
 const atr=brazo(-1,hl)+brazo(1,hr);
 return s+(bk?atr+cuerpo:cuerpo+atr)+g(h,0,cu+Math.abs(w)*.1,1,look*2+Math.sin(t*1.1)*1.4)}
// abrigo rojo vacío, apoyado como si alguien estuviera sentado. sl: 0-1 levanta la manga
function abrigo(t,{sl=0,dentro=''}={}){let s=fo('M-62 -150Q-104 -100 -98 -36',36,RO);
 s+=lp('M-60 -178Q-92 -80 -100 6Q0 22 100 6Q92 -80 60 -178Q0 -150 -60 -178Z',RO)+hat(56,-140,44,120,7)+ln('M0 -160V12',NG,3.5)+[-120,-74,-28].map(y=>ln(`M-20 ${y}H20`,HU,8)+ci(-20,y,6,HU)+ci(20,y,6,HU)).join('');
 s+=lp('M-66 -170Q-84 -290 0 -300Q84 -290 66 -170Q0 -140 -66 -170Z',RO)+(dentro||el(0,-222,44,56,'#1D0B08',`stroke="${NG}" stroke-width="4"`)+hat(-24,-262,60,60,7,RO,.5,-14));
 return s+fo(`M62 -150Q${mix(104,126,sl)} ${mix(-100,-130,sl)} ${mix(98,140,sl)} ${mix(-36,-236,sl)}`,36,RO)}
// carro de lado, con el abrigo en el asiento. ruedas en y=0
function carro(t,o={}){const c=o.c||'#B9C9C1';let s=ln('M-190 -400L-120 -90H170',c,7)+ln('M-250 -412H-176',c,14);
 s+=g(abrigo(t,o),-84,-212,.92);let d='M-172 -330L-136 -130L170 -160L220 -350Z';for(let i=1;i<9;i++)d+=`M${-172+392*i/9} ${-330-20*i/9}L${-136+306*i/9} ${-130-30*i/9}`;for(let i=1;i<4;i++)d+=`M${-172+36*i/4} ${-330+50*i}L${220-50*i/4} ${-350+190*i/4}`;
 s+=ln(d,NG,7,'opacity=".5"')+ln(d,c,3.5);for(const x of[-100,150])s+=ci(x,-22,22,NG,`stroke="${c}" stroke-width="5"`)+ci(x,-22,5,c);return s+ln('M-120 -90L-100 -40M170 -90L150 -40',c,6)}
// etiqueta de precio colgada
function tq(l,x,y,k=1,r=0,c=NG){const w=Math.max(...l.map(a=>a.length))*31+70,h=l.length*60+44;return g(ln('M0 -70Q8 -30 0 6',LV,3)+lp(`M${-w/2} 26L${-w/2+26} 0H${w/2-26}L${w/2} 26V${h}H${-w/2}Z`,HU)+ci(0,18,8,NG)+l.map((a,i)=>mt(a,0,78+i*60,50,c)).join(''),x,y,k,r)}
// pasillo en perspectiva. off: cuántas lámparas apagadas, empezando por el fondo
const LAMP=[.95,1.35,1.95,2.9,4.4,6.8];
function pasillo(t,{vx=540,vy=600,off=0,fin='',ab=430}={}){const p=(X,Y,Z)=>`${(vx+X/Z).toFixed(1)} ${(vy+Y/Z).toFixed(1)}`,qd=(a,b,c,d)=>`M${a}L${b}L${c}L${d}Z`,Zf=10,luz=Z=>{let n=0;while(n<5&&Z>LAMP[n]*1.2)n++;return n<6-off?1:.16};
 const co=(a,Z,m=1)=>lc('#0E1214',a,Math.min(1,(1.25/(Z*.55+.7)))*luz(Z)*m);
 let s=bg(NG)+`<path d="${qd(p(-900,-520,.6),p(900,-520,.6),p(900,-520,Zf),p(-900,-520,Zf))}" fill="#182024"/><path d="${qd(p(-ab,760,.5),p(ab,760,.5),p(ab,760,Zf),p(-ab,760,Zf))}" fill="#1E282B"/>`,d='';
 for(let i=0;i<12;i++){const Z=.6*Math.pow(1.27,i);d+=`M${p(-ab,760,Z)}L${p(ab,760,Z)}`}for(let i=-2;i<3;i++)d+=`M${p(ab*i/2.5,760,.5)}L${p(ab*i/2.5,760,Zf)}`;s+=ln(d,'#4A5E5A',2.5,'opacity=".8"');
 LAMP.forEach((Z,i)=>{const on=i<6-off,par=on&&i==1&&rnd(Math.floor(t*11))>.8;s+=lp(qd(p(-120,-520,Z),p(120,-520,Z),p(120,-520,Z*1.22),p(-120,-520,Z*1.22)),on&&!par?'#DDF3E4':'#263135',on?LV:'#33413f',3)+(on&&!par?`<path d="${qd(p(-110,-520,Z),p(110,-520,Z),p(330,760,Z*1.1),p(-330,760,Z*1.1))}" fill="#CFEFDC" opacity=".05"/>`:'')});
 for(const sd of[-1,1]){const X=sd*ab;s+=`<path d="${qd(p(X,-400,.5),p(X,760,.5),p(X,760,Zf),p(X,-400,Zf))}" fill="#151C1F"/>`;
  for(let j=0;j<5;j++){const y=-170+j*232;for(let i=22;i>=0;i--){const Z=.56*Math.pow(1.135,i),Z2=Z*1.105,h=110+rnd(i*7+j*3+(sd>0?50:0))*86,r=rnd(i*3+j*11+sd);if(r<.1)continue;
    s+=lp(qd(p(X,y-h,Z),p(X,y,Z),p(X,y,Z2),p(X,y-h,Z2)),co(r>.7?'#5B8F7B':r>.4?'#46605A':'#77877D',Z),co('#B9D3C6',Z,.8),2.5);
    if(i<13&&r>.35)s+=`<path d="${qd(p(X,y+8,Z*1.02),p(X,y+44,Z*1.02),p(X,y+44,Z*1.07),p(X,y+8,Z*1.07))}" fill="${co('#D9D4C3',Z)}"/>`}
   s+=ln(`M${p(X,y+4,.5)}L${p(X,y+4,Zf)}`,'#7FA294',3,`opacity="${off>4?.25:.7}"`)}
  s+=ln(`M${p(X,-400,.5)}L${p(X,-400,Zf)}`,'#7FA294',3,`opacity="${off>4?.25:.7}"`)}
 return s+rr(vx-ab/Zf,vy-520/Zf,ab*2/Zf,1280/Zf,0,off>0?'#07090A':'#33453F')+fin}
// tique. l: líneas [texto, color]; origen arriba al centro
const tique=(l,h,w=720,z=48,sep=92)=>{let z_='M'+-w/2+' 0';for(let i=1;i<=18;i++)z_+=`L${-w/2+w*i/18} ${i%2?-14:0}`;return lp(z_+`V${h}H${-w/2}Z`,HU)+l.map((a,i)=>a?mt(a[0],0,110+i*sep,a[2]||z,a[1]||NG):'').join('')};
// cajera: cara en blanco. origen: mostrador
function cajera(t,{lad=0}={}){let s=lp('M-190 40Q-196 -210 -70 -240H70Q196 -210 190 40Z',VD)+lp('M-96 40V-120H96V40Z','#3F6658')+ln('M-70 -240Q0 -170 70 -240',NG,4)+rr(54,-190,84,34,4,HU,`stroke="${NG}" stroke-width="3"`)+hat(120,-190,70,190,10);
 let h=lp('M-26 -300V-226Q0 -206 26 -226V-300Z',SO)+ci(0,-520,46,'#1C2528',`stroke="${LV}" stroke-width="3"`)+lp('M-92 -380Q-104 -506 0 -510Q104 -506 92 -380Q90 -300 60 -290H-60Q-90 -300 -92 -380Z','#1C2528',LV,3)+lp('M-68 -400Q-66 -476 0 -478Q66 -476 68 -400Q66 -286 0 -270Q-66 -286 -68 -400Z',PI)+ln('M-68 -410Q-30 -470 30 -474M68 -410Q56 -456 8 -476','#1C2528',9);
 return s+g(h,0,0,1,lad+Math.sin(t*.9)*2)}
const caja=(t,x=540,y=1080,w=900,h=600)=>rr(x-w/2,y,w,h,0,'#26343A',`stroke="${LV}" stroke-width="3.5"`)+rr(x-w/2-24,y-26,w+48,40,8,'#3A4D50',`stroke="${LV}" stroke-width="3.5"`)+hat(x-w/2+60,y+40,w-60,Math.min(260,h-60),34,LV,.22)+ln(`M${x-w/2+30} ${y-6}H${x+w*.18}`,NG,10,`stroke-dasharray="26 12" stroke-dashoffset="${t*30}"`);
const luzcaja=(x,y,on)=>ln(`M${x} ${y+60}V${y+520}`,LV,6)+rr(x-88,y-60,176,120,10,on?'#CFEFDC':GR,`stroke="${LV}" stroke-width="4"`)+tx('CAJA 1',x,y+15,42,NG,'font-weight="700"');
// marco de puerta rojo para las opciones
function puerta(l,id,x,y,w,h,dentro){return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${dentro}</g>`+rr(x,y,w,h,0,'none',`stroke="${NG}" stroke-width="34"`)+rr(x,y,w,h,0,'none',`stroke="${RO}" stroke-width="22"`)+ln(`M${x-22} ${y-20}H${x+w+22}M${x-14} ${y-10}V${y+h+10}M${x+w+14} ${y-10}V${y+h+10}`,HU,3)+g(ci(0,0,62,NG,`stroke="${RO}" stroke-width="8"`)+tx(l,0,28,80,HU),x+w/2,y-14)}
function calle(t,q){let s=bg('#131B20')+ci(800,440,54,HU)+ci(824,424,48,'#131B20');for(let i=0;i<5;i++)s+=rr(-60+i*250,[470,400,520,430,490][i],230,700,0,'#1D282D',`stroke="#58706B" stroke-width="3"`)+[0,1,2,3].map(j=>rr(-20+i*250+(j%2)*90,560+Math.floor(j/2)*130,46,70,0,(i*3+j)%7==2?'#A9B79A':'#10171A')).join('');
 s+=lp('M-40 1010H1120V1920H-40Z','#1A2327',LV,3)+ln('M540 1010L300 1920M540 1010L780 1920','#58706B',3)+hat(0,1100,1080,260,40,LV,.16);return s+g(yo(t,{back:1,walk:4}),540,mix(1330,1200,q),mix(.95,.62,q))}
function nina(t){return g(abrigo(t,{dentro:' '})+lp('M-52 -190Q-70 -300 0 -306Q70 -300 52 -190L44 -96Q0 -76 -44 -96Z',NG,'#3D4A4E',3)+ln('M0 -300V-90M-22 -290Q-34 -200 -24 -96M22 -290Q34 -200 24 -96','#33413f',3),0,-80,1.12)+fo('M-34 -70V-14',26,'#39454A')+fo('M34 -70V-14',26,'#39454A')}
const dentroB=(t,off)=>pasillo(t,{off,vy:620})+g(yo(t,{back:1,hl:[-118,-300],hr:[132,-282]}),430,1330,.98)+g(nina(t),648,1330,.98);
const pis=(x,y,r,k=1)=>g(el(0,0,13,22,'#8FC4B0','opacity=".75"')+el(0,38,10,9,'#8FC4B0','opacity=".75"'),x,y,k,r);
const TIQ=[['SUPERMERCADO',,54],['ABIERTO SIEMPRE',,36],['- - - - - - - - - -'],['VISITA 1'],['VISITA 2'],['VISITA 3'],['VISITA 4'],['VISITA 5'],['VISITA 6']];
const S0=[
/*0*/[0,t=>{const K=WT(0,6)-.1;if(t<K)return cam(pasillo(t)+g(carro(t),335,1335,1.12)+g(yo(t,{look:-.5,hl:[-150,-385]}),655,1330,1),t,0,5,1,1.08,400,1000);
  let s=bg('#141B1E');for(let j=0;j<3;j++){const y=560+j*330;for(let i=0;i<6;i++){const h=170+rnd(i+j*7)*90;s+=lp(`M${40+i*172} ${y}v${-h}h${120+rnd(i*3+j)*30}V${y}Z`,['#3C534D','#46605A','#4F6E63','#66776E'][(i*2+j)%4],LV,3)}s+=rr(-20,y,1120,66,0,'#2B3A3E',`stroke="${LV}" stroke-width="3.5"`)}
  return cam(s+tq(['tu risa'],270,555,.95,Math.sin(t*2)*3)+tq(['un domingo'],700,885,.95,Math.sin(t*2+1)*3)+tq(['su voz'],340,1200,.95,Math.sin(t*2+2)*3),t,K,2.5,1.02,1.12)}],
/*1*/[A(1)-.12,t=>{let s=bg('#141B1E')+rr(-20,1130,1120,70,0,'#2B3A3E',`stroke="${LV}" stroke-width="3.5"`);for(const x of[110,970])s+=leche(x,1130,.8,'#46605A');
  s+=leche(540,1130,1.12,HU)+tq(['el olor','de tu abuela'],540,960,1.05,Math.sin(t*2)*2.5);const q=P(t,A(1)+.1,1.3);
  s+=g(dib('M540 640C470 600 610 560 540 520',CLA,4,q*3)+dib('M380 520Q390 390 480 372Q440 330 470 290Q440 230 500 214Q540 170 580 214Q640 230 610 290Q640 330 600 372Q690 390 700 520',CLA,4,q*1.4-.3)+dib('M500 236Q540 262 580 236M462 420Q540 470 618 420M540 446V516',CLA,3,q*2-1),108,128,.8);
  return cam(s,t,A(1),2.4,1,1.12)}],
/*2*/[A(2)-.12,t=>{const q=P(t,A(2),1);let s=bg('#141B1E')+rr(-20,1080,1120,70,0,'#2B3A3E',`stroke="${LV}" stroke-width="3.5"`);
  s+=lp('M170 1080Q120 1010 170 930Q200 850 330 846H750Q880 850 910 930Q960 1010 910 1080Z','#8E9680')+[0,1,2,3].map(i=>ln(`M${330+i*140} 868q-46 50 -30 110`,NG,5)).join('')+hat(700,900,210,150,16);
  s+=dib('M120 700Q200 660 280 700T440 700T600 700T760 700T960 700',CLA,4,q)+dib('M620 420A80 80 0 1 1 780 420A80 80 0 1 1 620 420M700 310V270M808 420H850M592 420H550M778 342L806 314M622 342L594 314',CLA,4,q*1.3);
  for(const[x,k]of[[330,1],[440,.74]])s+=g(dib('M-24 -150A24 26 0 1 1 24 -150A24 26 0 1 1 -24 -150M0 -122V-50L-22 0M0 -50L22 0M0 -104L-38 -66M0 -104L44 -70',CLA,4/k,q*1.6-.4),x,650,k*1.15);
  return cam(s+tq(['tu primer verano'],540,1100,1,Math.sin(t*2)*2.5),t,A(2),2.6,1.05,1)}],
/*3*/[A(3)-.12,t=>cam(pasillo(t,{vy:760})+g(yo(t,{back:1,walk:4}),540,1330,.72)+g(ln('M-300 -420V0M300 -420V0',LV,4)+rr(-410,0,820,330,8,'#1B2629',`stroke="${HU}" stroke-width="5"`)+tx('SE PAGA CON RECUERDOS',0,96,54,HU,'font-weight="700"')+ln('M-330 142H330',LV,3)+(t>WT(3,5)-.1?tx('NADIE SALE',0,220,72,CLA)+tx('SIN PAGAR',0,294,72,CLA):''),540,320,1,Math.sin(t*1.3)*1.3),t,A(3),4,1,1.05,540,500)],
/*4*/[A(4)-.12,t=>{let s=bg('#141B1E');for(let j=0;j<3;j++){for(let i=0;i<7;i++)s+=rr(20+i*152,330+j*250,120,150,8,['#3C534D','#46605A','#33474A'][(i+j)%3],`stroke="${LV}" stroke-width="3"`);s+=ln(`M0 ${500+j*250}H1080`,LV,4)}
  const q=out(P(t,A(4),.9));s+=g(fo('M-520 760Q-300 420 -110 130',150)+ln('M-190 190L-90 250',NG,4)+lp('M-150 150Q-170 40 -90 0L60 -6Q92 6 70 34L-10 44Q60 60 40 96Q30 130 -30 140Q-90 210 -150 150Z',PI)+g(rr(-150,-62,300,124,12,VD,`stroke="${NG}" stroke-width="5"`)+rr(-150,-62,60,124,12,HU,`stroke="${NG}" stroke-width="4"`)+tx('CHICLE',30,20,54,PI),70,-20,1.15,-8)+lp('M-60 40Q-20 10 30 26Q44 50 10 60Q-30 62 -60 84Z',PI),540,mix(1300,760,q));
  return cam(s+(t>WT(4,6)-.15?tq(['una tarde','cualquiera'],650,850,1.05,Math.sin(t*3)*4*(1.3-P(t,WT(4,6),2))):''),t,A(4),4,1,1.07)}],
/*5*/[A(5)-.12,t=>{const n=Math.min(5,Math.floor(P(t,WT(5,3),B(5)-WT(5,3)+.2)*5.5));return g(pasillo(t,{off:n})+g(carro(t),330,1370,1.1)+g(yo(t,{walk:5,look:t>WT(5,5)?-.9:0,mood:n>3?'susto':'ok',hl:[-160,-385]}),650,1370,1.02+.03*P(t,A(5),3)))}],
/*6*/[A(6)-.12,t=>{const N=WT(6,3)-.1;if(t<N){let s=bg('#172024')+ln('M0 330L1080 250M300 0V310M760 0V270','#4A5E5A',3)+hat(0,360,1080,500,30,LV,.13);const v=Math.sin(t*50)*2;
   s+=g(ln('M0 -330V-90',LV,10)+lp('M-60 -100H60V40H-60Z','#33474A',LV,4)+lp('M-60 -60L-250 -170Q-300 -30 -250 110L-60 0Z','#4F6E63',LV,4)+el(-262,-30,40,140,NG,`stroke="${LV}" stroke-width="4"`),700+v,680,1.15,-8);
   for(let i=0;i<4;i++){const f=(t*.9+i/4)%1;s+=ln(`M${330-f*330} ${600-f*150}Q${270-f*360} 720 ${330-f*330} ${840+f*150}`,CLA,4,`opacity="${1-f}"`)}return s}
  return cam(pasillo(t,{off:3,vy:660})+luz2(t)+(t>WT(6,5)-.05?g(nina(t).replaceAll(RO,NG).replaceAll(HU,NG),540,960,.42,0,`opacity="${rnd(Math.floor(t*9))>.25?.95:.1}"`):''),t,N,2.6,1,1.25,540,860)}],
/*7*/[A(7)-.12,t=>{let s=bg('#172024')+rr(0,1180,1080,740,0,'#1E282B')+ln('M0 1180H1080M0 330H1080','#4A5E5A',3)+hat(0,380,1080,600,30,LV,.12);s+=luzcaja(250,480,rnd(Math.floor(t*8))>.2)+caja(t,360,980,620,250)+rr(470,850,150,110,8,'#33474A',`stroke="${LV}" stroke-width="3.5"`);
  const n=Math.floor(P(t,WT(7,1)-.1,1.1)*9);for(let i=0;i<n;i++)s+=pis(150+i*62,1290-i*3+(i%2?24:-16),84,.95);
  return cam(s+g(carro(t),850,1290,.95),t,A(7),2.6,1,1.14,850,1050)}],
/*8*/[A(8)-.12,t=>{const Q=WT(8,8)-.1;let s=bg('#172024')+ln('M0 330H1080M160 330V1080M920 330V1080','#4A5E5A',3)+hat(0,360,1080,600,34,LV,.13)+luzcaja(880,480,1);
  s+=g(cajera(t,{lad:t>Q?13*out(P(t,Q,.18)):0}),500,1050,1.35)+caja(t);if(t>Q)s+=g(lp('M-250 -60H250V70H-120L-170 130L-180 70H-250Z',NG,HU,4)+tx('¿Lo de siempre?',0,24,56,HU,'font-weight="700"'),720,mix(300,310,P(t,Q,.3)),.95);
  return cam(s,t,A(8),5,1,1.12,500,560)}],
/*9*/[A(9)-.12,t=>{const y=mix(1000,400,out(P(t,A(9),1.6)))-P(t,WT(9,4),2.4)*150,l=TIQ.map((a,i)=>i<3||t>WT(9,4)+(i-3)*.3?(i==8?[a[0],'#3F6658',62]:a):null);
  return bg('#172024')+hat(0,300,1080,900,34,LV,.12)+g(tique(l,2400),540,y,1.05,-2+Math.sin(t)*.6)+fo('M-60 1900Q0 1500 130 1290',130)+lp('M90 1330Q80 1200 180 1180Q240 1180 230 1230L200 1330Q150 1390 90 1330Z',PI)}],
/*10*/[A(10)-.12,t=>{const Li=WT(10,4)-.12,Q=WT(10,8)-.12;let s=bg('#172024');const it=(a,b)=>rr(140,1040,800,190,0,HU,`stroke="${NG}" stroke-width="4"`)+mt(a,540,1118,46,NG)+mt(b,540,1185,46,NG);
  if(t<Li)return cam(s+hat(0,330,1080,500,30,LV,.13)+ln('M0 960H1080',LV,4)+cepillos(540,960,1.25)+it('2 CEPILLOS','DE DIENTES'),t,A(10),2,1,1.06);
  if(t<Q)return cam(s+hat(0,330,1080,500,30,LV,.13)+litera(t)+it('LA LITERA','DE ARRIBA'),t,Li,2,1.06,1);
  return g(s+hat(0,330,1080,900,30,LV,.13)+g(cepillos(0,0,.8),270,900)+g(litera(t),410,360,.55)+g(yo(t,{look:Math.sin(t*3)*.5}),540,1700,.85))}],
/*11*/[A(11)-.12,t=>cam(pasillo(t,{off:4})+g(carro(t),560,1420,2),t,A(11),3.4,1,1.28,400,840)],
/*12*/[A(12)-.12,t=>{const D=WT(12,7)-.05,o=io(P(t,D,.5))*230;let s=bg('#172024')+ln('M0 300H1080M0 1160H1080','#4A5E5A',3)+hat(0,330,1080,800,34,LV,.13)+rr(290,400,500,780,0,o>5?'#CFEFDC':NG);
  s+=`<clipPath id="pu"><rect x="290" y="400" width="500" height="780"/></clipPath><g clip-path="url(#pu)">`+[[-o,290],[o,540]].map(a=>rr(a[1]+a[0],400,250,780,0,'#2F4346',`stroke="${LV}" stroke-width="6"`)+hat(a[1]+a[0]+130,440,110,600,8,CLA,.35)).join('')+'</g>'+rr(290,400,500,780,0,'none',`stroke="${HU}" stroke-width="10"`)+rr(370,300,340,84,6,VD,`stroke="${HU}" stroke-width="4"`)+tx('SALIDA',540,362,58,PI);
  const q=out(P(t,WT(12,2)-.1,1.2));return s+g(yo(t,{back:1,walk:t<D?15:0,hl:[-150,-420],hr:[150,-420]}),mix(150,540,q),mix(1700,1370,q),mix(1.5,.92,q))}],
/*13*/[A(13)-.12,t=>cam(pasillo(t,{off:2})+g(carro(t,{c:'#D5E3DC'}),565,1130,.82),t,A(13)-.1,2.6,1,1.2,540,850)+g(yo(t,{back:1}),810,1720,1.25)],
/*14*/[A(14)-.12,t=>{const y=mix(-300,-1010,io(P(t,A(14),2)));return bg('#172024')+hat(0,300,1080,900,34,LV,.12)+g(tique([,,,['VISITA 1'],['quién te enseñó a nadar',,42],['VISITA 2'],['a quién llamabas',,42],['VISITA 3'],['una canción a dos voces',,42],['VISITA 4'],['2 cepillos de dientes',,42],['VISITA 5'],['la litera de arriba',,42],['VISITA 6']],2200),540,y+330,1.05,-1)+dedo()}],
/*15*/[A(15)-.12,t=>t<GIRO?bg(NG):cam(bg('#172024')+hat(0,300,1080,900,34,LV,.12)+g(tique([['la litera de arriba',,42],['VISITA 6']],1500),540,430,1.05,-1)+g(mt('TU HERMANA',0,0,104,RO)+dib('M-320 40Q0 20 320 44',RO,5,P(t,A(15)+.3,.4)),540,850),t,A(15),1.6,1,1.12,540,820)],
/*16*/[A(16)-.12,t=>cam(pasillo(t,{off:3})+g(carro(t),250,1090,.72)+g(yo(t,{mood:'susto',look:t>WT(16,2)?-1:0}),690,2330,2.05),t,A(16),2.4,1,1.06,690,850)],
/*17*/[A(17)-.12,t=>{const R=WT(17,3)-.1;return cam(bg('#172024')+hat(0,300,1080,900,34,LV,.12)+g(tique([['TU HERMANA',RO,70],['- - - - - - - - - -']],760),540,400,1.05,-1)+(t>R?g(rr(-350,-130,700,260,14,'none',`stroke="${RO}" stroke-width="9"`)+tx('SE ADMITEN',0,-50,62,RO)+tx('DEVOLUCIONES',0,20,68,RO)+(t>WT(17,6)-.1?tx('HASTA HOY',0,96,72,RO):''),540,840,mix(1.5,1,out(P(t,R,.2))),-4):''),t,A(17),3.6,1,1.08)}],
/*18*/[A(18)-.12,t=>bg(NG)+puerta('A','pA',150,360,780,900,calle(t,P(t,A(18),4)))],
/*19*/[A(19)-.12,t=>bg(NG)+puerta('B','pB',150,360,780,900,dentroB(t,Math.min(5,Math.floor(P(t,WT(19,7),2)*4))))],
/*20*/[A(20)-.12,t=>{const m=P(t,T.dur-1.35,.5)*(.8+.2*Math.sin(t*9));let s=bg(NG);
  s+=puerta('A','qA',50,400,450,760,g(calle(t,1),-240,60,.95))+puerta('B','qB',580,400,450,760,g(dentroB(t,3),275,-60,.98));
  s+=g(ln('M0 -300V-330',HU,4)+abrigo(t,{sl:io(cl(m))}),160,1150,.8);
  return s+tx('SALES',275,1222,44,HU)+tx('sin saber quién era',275,1268,34,CLA,'font-weight="600"')+tx('LA RECUERDAS',805,1222,44,HU)+tx('pero te quedas dentro',805,1268,34,CLA,'font-weight="600"')}]];
function leche(x,y,k,c){return g(lp('M-120 0V-330L-70 -430H70L120 -330V0Z',c)+lp('M-70 -430V-470H70V-430Z',c)+ln('M-120 -330H120',NG,4)+hat(80,-310,50,250,7)+tx('LECHE',0,-240,54,NG),x,y,k)}
function luz2(t){return g(luzcaja(0,0,rnd(Math.floor(t*7))>.3)+caja(t,150,390,420),440,760,.42)}
function cepillos(x,y,k){return g(fo('M-30 -60L-80 -420',22,CLA)+rr(-104,-446,66,70,6,HU,`stroke="${NG}" stroke-width="4" transform="rotate(-8 -80 -420)"`)+fo('M30 -60L74 -340',22,VD)+rr(48,-366,54,60,6,HU,`stroke="${NG}" stroke-width="4" transform="rotate(8 74 -340)"`)+lp('M-100 -240H100L80 0H-80Z','#7FA294',HU,4,'fill-opacity=".55"')+hat(50,-220,50,190,6,NG,.4,-14),x,y,k)}
function litera(t){let s='';for(const y of[560,860])s+=lp(`M200 ${y}H880V${y+60}H200Z`,'#4F6E63',HU,4)+lp(`M220 ${y}Q250 ${y-66} 340 ${y-56}Q380 ${y-50} 380 ${y}Z`,HU);s+=lp('M390 560Q600 500 870 548V600H390Z','#7FA294')+lp('M390 860Q600 830 870 850V900H390Z','#46605A');return s+ln('M200 420V1000M880 420V1000',HU,14)+ln('M740 560V1000M830 560V1000M740 660H830M740 750H830M740 840H830M740 930H830',HU,7)}
const dedo=()=>fo('M1000 1900Q960 1500 800 1270',150)+lp('M760 1330Q640 1250 560 1180Q520 1130 570 1110Q630 1100 720 1170Q850 1190 870 1290Q850 1380 760 1330Z',PI)+ln('M566 1128q14 26 44 30',SO,4);
// grano, temblor y subtítulos propios
const GRANO=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),d=x.createImageData(256,256);let r=7;for(let i=0;i<d.data.length;i+=4){r=r*16807%2147483647;const v=r%256;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=26}x.putImageData(d,0,0);return c.toDataURL()})();
const S=S0.map(([a,f])=>[a,t=>`<defs><filter id="tmb" x="0" y="0" width="1080" height="1920" filterUnits="userSpaceOnUse"><feTurbulence type="turbulence" baseFrequency=".014" numOctaves="1" seed="${Math.floor(t*7)%5}"/><feDisplacementMap in="SourceGraphic" scale="9"/></filter></defs>${bg(NG)}<g transform="translate(-11 -19) scale(1.02)"><g filter="url(#tmb)">${f(t)}</g></g>`]);
const CORTE=S.map((x,i)=>i),SRC=[];
const CC=[[0,3,5,7],[0,4,7],[0,3],[0,4,6,8],[0,4,6],[0,3,6],[0,3,5,7],[0,1,3],[0,3,6,8,11],[0,3,5,8],[0,2,4,8],[0,3,7],[0,2,4,7],[0,3],[0,3],[0],[0,2],[0,3,6],[0,2,5,7,9],[0,2,5,8,10],[0,3]],C=L.map(()=>[]);
function sub(t){for(let i=0;i<L.length;i++){const l=L[i],c=CC[i];for(let j=0;j<c.length;j++){const e=c[j+1]??l.ws.length,a=l.w[c[j]]-.05,b=e<l.ws.length?l.w[e]-.05:l.b+(i==20?3:.15);if(t<a||t>=b)continue;const wr=[[]];let n=0;for(let k=c[j];k<e;k++){const q=l.ws[k].length;if(n+q>16&&n){wr.push([]);n=0}wr.at(-1).push(k);n+=q+1}
 return g(wr.map((x,q)=>`<text x="0" y="${q*94}" text-anchor="middle" font-size="82" stroke="${NG}" stroke-width="22" paint-order="stroke" stroke-linejoin="round">`+x.map(k=>`<tspan fill="${t>=l.w[k]-.04&&t<(l.w[k+1]??l.b)-.04?(i==15?RO:CLA):'#F4F0E4'}">${l.ws[k]}</tspan>`).join(' ')+'</text>').join(''),540,1410,1,0,`opacity="${P(t,a,.08)}"`)}}return''}
function hud(t){const i=S0.findLastIndex(x=>t>=x[0]),q=i?1-P(t,S0[i][0],.14):0,par=rnd(Math.floor(t*10)+3)>.93?.22:0,f=Math.floor(t*10),gi=t>=GIRO,n=gi?N2:N1,rg=gi&&t<GIRO+2.2;
 let s=`<defs><pattern id="gr" width="512" height="512" patternUnits="userSpaceOnUse" x="${Math.floor(rnd(f)*512)}" y="${Math.floor(rnd(f+5)*512)}"><image href="${GRANO}" width="512" height="512"/></pattern><radialGradient id="vi" cy=".42" r=".75"><stop offset=".5" stop-color="${NG}" stop-opacity="0"/><stop offset="1" stop-color="${NG}" stop-opacity=".85"/></radialGradient></defs>`+rr(0,0,1080,1920,0,'url(#vi)')+rr(0,0,1080,1920,0,'url(#gr)')+rr(0,0,1080,1920,0,NG,`opacity="${Math.max(q*.9,par)}"`);
 s+=g(rr(-125,-44,250,66,4,NG,`stroke="${rg?RO:LV}" stroke-width="3"`)+`<text x="0" y="4" text-anchor="middle" font-size="38" font-weight="600" letter-spacing="5" fill="${HU}">SALA ${n.slice(0,2)}<tspan fill="${rg?RO:HU}">${n[2]}</tspan></text>`,540,190);
 if(t<WT(0,6)-.1)s+=g(['EL SUPERMERCADO','DONDE SE PAGA','CON RECUERDOS'].map((a,j)=>tx(a,0,j*86,78,j==2?CLA:'#F4F0E4',`stroke="${NG}" stroke-width="20" paint-order="stroke" stroke-linejoin="round"`)).join(''),540,322);
 return s+sub(t)}
