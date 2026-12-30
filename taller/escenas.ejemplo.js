// EJEMPLO COMPLETO (hormigas). Para cada vídeo se escribe un escenas.js nuevo con la misma forma: S, hud(t), SRC, C.
const PT=[];for(let i=0;i<620;i++)PT.push([rnd(i)*1160-40,rnd(i+999)*1250+690,rnd(i+77)*50-25,rnd(i+5)>.5?1:-1,.9+rnd(i+31)*.5]);PT.sort((a,b)=>b[1]-a[1]);
const fmt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'.');
const D1=WT(2,2),CUT=WT(3,2)+.42,WIFI=WT(3,9),PAN=WT(3,10),SHOT=WT(4,8),MM=WT(4,11)-.05,WIN=WT(6,5)-.02,NO2=WT(7,2)-.1,SU=WT(7,5),SE=WT(7,7),AM=WT(7,13);
const S=[
[0,t=>dusk(t)+g(gen(t,{mood:'ok',look:Math.sin(t*1.5)*.6,talk:1}),540,mix(900,870,P(t,0,2.4)),1.28+t*.03)+g(rr(-430,-88,860,240,34,INK)+tx('HORMIGAS',0,18,104,YE)+tx('CONTRA HUMANIDAD',0,112,65,W),540,278,1+.03*Math.sin(t*5)*(1-P(t,.5,.5)),-2)],
[A(1)-.17,t=>{const a=A(1),q=io(P(t,a,2.3)),n=Math.floor(PT.length*q);let s=bg(SKY)+ci(540,820,430,'#DDF4FF');
 s+=g(man(t,{mood:q>.35?'grito':'shock',look:q<.35?Math.sin(t*4):0}),540+(q>.5?Math.sin(t*40)*3:0),960,1.25);
 for(let i=0;i<n;i++){const p=PT[i],e=Math.min(1,(q*PT.length-i)/12);if(Math.abs(p[0]-540)<190&&p[1]<985)continue;s+=mini(t,i,p[0]+Math.sin(t*3+i)*4,p[1]-(1-e)*60,p[4],p[2],p[3])}
 return s+g(tx(fmt(2.5e6*q),0,0,168,INK,'letter-spacing="-5"')+tx('hormigas por persona',0,70,54,RED),540,390,1+.05*Math.sin(P(t,a+2.2,.3)*Math.PI))}],
[A(2)-.17,t=>{const u=A(2),q=io(P(t,D1-.1,2.3));let s=bg('#17A398');for(let i=0;i<9;i++)s+=ln(`M${i*135} 0V1160`,'#1DB3A7',6);for(let i=1;i<9;i++)s+=ln(`M0 ${i*135}H1080`,'#1DB3A7',6);
 s+=g(man(t,{mood:'duda',look:t<WT(2,7)?.6:-1}),770,900,1.1);if(t>WT(2,5))s+=g(tx('?',0,0,190,YE),965,560,back(P(t,WT(2,5),.3)),Math.sin(t*5)*8);
 s+=rr(0,1140,1080,800,0,'#0D5E5A')+rr(0,1140,1080,44,0,PA);
 const lv=mix(380,14,q);s+=g(rr(-150,-470,300,470,44,W,'opacity=".35"')+rr(-132,-18-lv,264,lv+4,14,W)+rr(-168,-520,336,74,20,RED)+rr(-120,-300,240,90,14,INK)+tx('AZÚCAR',0,-238,52,W),290,1140);
 for(let i=0;i<9;i++){const x=((i*170+(t-u)*300)%1530)-210+0,c=x>290;s+=g(ant(t*22+i)+(c?rr(20,-78,44,44,7,W,'stroke="#C9DDE0" stroke-width="4"'):''),x,1108,1)}
 return s}],
[A(3)-.17,t=>{const c=t>=CUT,f=1-P(t,CUT,.35);
 if(t<WIFI-.1||0){let s=bg(c?lc('#1C0F1E','#FFFFFF',f*.9):YE)+(c?'':ci(540,760,470,'#FFE07A'));const o=c?out(P(t,CUT,.3)):0;
  s+=g(ln('M-700 0H-20',c?'#4B3A55':'#333',62)+ln('M-700 -12H-30','#6B5A76',10)+(c?ln('M-20 -12L18 -26M-20 0H26M-20 12L16 28','#FF9A3D',9):''),540-o*70,860,1,o*9)+g(ln('M20 0H700',c?'#4B3A55':'#333',62)+ln('M30 -12H700','#6B5A76',10)+(c?ln('M20 -12L-18 -26M20 0H-26M20 12L-16 28','#FF9A3D',9):''),540+o*70,860,1,-o*9);
  if(c){let z='';for(let i=0;i<12;i++){const r=i*30+t*200,l=120+rnd(i+Math.floor(t*20))*150;z+=`<path d="M0 -60L${l*.12} -90L0 -${l}L-${l*.12} -90Z" fill="${YE}" transform="rotate(${r})"/>`}s+=g(z+ci(0,0,70,W),540,860,mix(1.5,.55,P(t,CUT,.6)),0,`opacity="${1-P(t,CUT+.35,.5)}"`)}
  s+=g(ant(t*(c?26:8),{helm:1,bite:c?0:Math.abs(Math.sin(t*14)),c:c?'#8A3A24':AN,c2:c?'#B4553A':AN2}),mix(300,330,P(t,A(3),CUT-A(3)))-(c?0:0),740+shake(t,CUT,.3,8),4.2,16);
  return s}
 const p=t>PAN-.08;let s=bg(INK);for(let i=0;i<30;i++){const x=rnd(i+3)*1040+20,y=rnd(i+50)*950+320;if(((t*1.3+rnd(i))%1.6)<.12)continue;const k=.7+rnd(i+9)*.7;s+=g(ci(-15,0,12,YE)+ci(15,0,12,YE)+ci(-13,1,5,INK)+ci(17,1,5,INK),x,y,k*back(P(t,WIFI-.1+rnd(i)*.4,.25)))}
 if(!p){const k=back(P(t,WIFI-.12,.25));return s+g(ci(0,-20,300,'#2E1C33')+ln('M-190 -70Q0 -230 190 -70M-122 5Q0 -95 122 5M-58 76Q0 34 58 76',W,40)+ci(0,130,30,W)+ln('M-190 170L190 -210',RED,44),540,790,k)}
 s+=ci(540,820,420,'#3A2542')+g(man(t,{mood:'grito'}),540+Math.sin(t*46)*6,980,1.42+.12*P(t,PAN,.8));return s}],
[A(4)-.17,t=>{let s=bg(LIM)+ci(850,470,110,'#FFF1A8')+'<path d="M0 960Q260 860 560 940T1080 900V1920H0Z" fill="#93C43A"/><path d="M0 1120H1080V1920H0Z" fill="#5F8A24"/>';
 const tk=mix(-700,300,out(P(t,WT(4,2),.9))),rc=t>SHOT?Math.exp(-(t-SHOT)*7)*46:0;let wh='';for(let i=0;i<5;i++)wh+=g(ci(0,0,46,'#2F3D18')+ci(0,0,20,'#8AA05A')+rr(-5,-40,10,30,3,'#8AA05A'),-200+i*100,60,1,tk*.9);
 s+=g(rr(120-rc,-205,330,42,14,'#3F5320')+rr(420-rc,-216,46,64,10,'#2F3D18')+`<path d="M-150 -110Q-140 -260 0 -260H70Q160 -250 170 -110Z" fill="#55702A"/>`+rr(-280,-120,560,140,46,'#6B8E3A')+rr(-270,-2,540,124,62,'#1F2910')+wh+ln('M-60 -260V-380',INK,8)+`<path d="M-60 -380L40 -350L-60 -318Z" fill="${W}"/>`,tk-rc*.5,1050,.98);
 if(t>SHOT){const q=P(t,SHOT,.45);if(q<1)s+=g(rays(0,YE,0,0).replace(/-1700/g,'-150').replace(/150Z/g,'30Z').replace(/L-150/g,'L-30')+ci(0,0,50,W),790,865,1.3*(1-q)+.2);for(let i=0;i<7;i++)s+=ci(880+Math.cos(i)*90*out(q),1060-out(P(t,SHOT,1))*(50+rnd(i)*160),46+rnd(i+4)*34,'#E9E2CF',`opacity="${.9*(1-P(t,SHOT+.3,.9))}"`)}
 const ax=905;s+=g(ant(t*6,{helm:1}),ax,1108,.42,0).replace('scale(0.42)','scale(-0.42 0.42)');
 if(t>MM){const k=back(P(t,MM,.3));s+=g(rr(-28,250,56,330,28,INK)+ci(0,0,290,INK)+ci(0,0,256,'#EAF9FF')+g(ant(t*5,{helm:1}),-10,10,2.5)+ln('M-150 118H150M-150 98V138M150 98V138',INK,9)+tx('3 mm',0,205,78,RED),560,650,k,mix(-20,-9,k))}
 else if(t>WT(4,4))s+=g(tx('?',0,0,200,INK),300,690,back(P(t,WT(4,5),.3)),Math.sin(t*6)*8);
 return s}],
[A(5)-.17,t=>{const a=WT(5,5),q=io(P(t,a+.1,2.1)),es=P(t,WT(5,18)-.1,.3);let s=bg('#1769D6');for(let i=0;i<9;i++)s+=ln(`M${(i*260)%1000-60} ${330+i*120+Math.sin(t*2+i)*8}q40 -26 80 0t80 0`,'#2F7DE6',9);
 const z=mix(.98,1.12,P(t,A(5),6));let m=`<path d="${MAP.land}" fill="${PA}" stroke="#E2CFA6" stroke-width="4" stroke-linejoin="round"/><path d="${MAP.es}" fill="${lc('#FFE59A','#FFD23F',es)}" stroke="#C99A17" stroke-width="${3+es*5}" stroke-linejoin="round"/>`;
 m+=`<path id="sc" d="${MAP.sc}" pathLength="1000" fill="none" stroke="${RED}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${1000*q} 2000"/>`;
 if(q>0)for(let i=0;i<22;i++){const f=((i/22+t*.03)%1);if(f<q){const p=SP(f);m+=mini(t,i,p[0],p[1]-14,.62,0)}}
 s+=g(m,540-(t>0?540*z:0)+mix(0,60,es),340-20*(z-1),z);
 s+=g(rr(-270,-92,540,150,30,INK)+tx(fmt(6000*q)+' km',0,18,104,YE,'letter-spacing="-3"'),540,1180,back(P(t,WT(5,10)-.6,.3)));
 if(es>0)s+=g(`<path d="M0 0C-90 -110 -90 -210 0 -210C90 -210 90 -110 0 0Z" fill="${RED}"/>`+ci(0,-132,34,W),350,900+Math.sin(t*8)*6-(1-back(es))*300,1.1);
 if(t<a){s+=g(gen(t,{look:0,talk:1}),540,mix(1900,1010,back(P(t,A(5)-.1,.4)))+1300*io(P(t,a-.25,.35)),1.15)}
 return s}],
[A(6)-.17,t=>{const w=t>=WIN;let s=bg(w?YE:'#FF9F43')+rays(t,w?'#FFC61A':'#FFAC5C',540,800);
 const sp=P(t,WT(6,3),.2);
 for(let i=0;i<16;i++){const x=470+(i%4)*165+rnd(i)*50,y=720+Math.floor(i/4)*135+rnd(i+8)*30,d=WT(6,4)+.05+rnd(i)*.8,q=P(t,d,.3);s+=g(ant(t*20+i,{dead:q>.5}),x,y-Math.sin(q*Math.PI)*90,1.25,-q*180)}
 if(sp>0)for(let i=0;i<26;i++){const f=((t*1.1+i/26)%1);s+=ci(390+f*760,560+f*330+(rnd(i)-.5)*520*f,20+f*90,W,`opacity="${.75*(1-f)*(1-P(t,WIN-.1,.3))}"`)}
 const cx=mix(-300,205,back(P(t,WT(6,2)-.1,.4)));s+=g(rr(-120,-130,240,560,44,RED)+rr(-120,20,240,180,0,W)+tx('ADIÓS',0,95,56,INK)+tx('BICHOS',0,155,52,INK)+rr(-86,-205,172,90,20,'#C9CDD6')+rr(-52,-270,104,76,16,INK)+rr(40,-252,38,30,6,W),cx+shake(t,WT(6,3),1.2,5),690,1.12,-8);
 if(w){for(let i=0;i<60;i++){const q=t-WIN,x=rnd(i)*1080,y=-60+q*(500+rnd(i+2)*700)-rnd(i+7)*300;s+=g(rr(-13,-20,26,40,5,[RED,'#7A3FF2','#17A398',W][i%4]),x,y,1,t*200+i*40)}
  s+=g(man(t,{mood:'feliz'}),540,mix(1700,1010,back(P(t,WIN,.35))),1.3)+stamp('¡VICTORIA!',540,480,140,INK,YE,t,WIN,-5,960)}
 return s}],
[A(7)-.1,t=>{ if(t<NO2)return bg(RED)+rays(0,'#DB3324')+g(tx('NO.',0,0,430,W,'letter-spacing="-12"'),540+shake(t,A(7),.35,18),760,mix(1.7,1,out(P(t,A(7)-.1,.18))),-6)+g(man(t,{mood:'shock'}),540,1230,.95);
 const e=io(P(t,SU,.9)),n=io(P(t,SE,.8)),m=back(P(t,AM-.1,.35));let s=bg(lc('#BDE9FF','#D8B98C',mix(e*.6,1,n)))+ci(840,480,105,lc('#FFD23F','#F0803A',e));
 s+=`<path d="M0 900Q260 800 560 880T1080 850V1300H0Z" fill="${lc('#93C43A','#B98A4E',e)}"/>`+rr(0,1060,1080,900,0,lc('#7A4A2A','#6B5442',e))+rr(0,1050,1080,40,0,lc('#6FA32B','#9C7B45',e));
 for(let i=0;i<6;i++){const x=95+i*178,w=io(P(t,SU+i*.1,.8)),f=['#F0402F','#FFD23F','#7A3FF2'][i%3];s+=g(ln(`M0 0Q0 -90 ${w*50} ${-170+w*80}`,lc('#4E8A1E','#8A6B3A',w),13)+g(w<.98?[0,72,144,216,288].map(r=>el(0,-30,19,28,lc(f,'#8F7355',w),`transform="rotate(${r})"`)).join('')+ci(0,0,17,lc('#FFF3DC','#5E4A35',w)):[0,72,144,216,288].map(r=>el(0,-30,19,28,'#8F7355',`transform="rotate(${r})"`)).join('')+ci(0,0,17,'#5E4A35'),w*50,-170+w*85,1.1-w*.25,w*90),x,1056)}
 if(e>0)s+=ln('M150 1100l40 60l-30 50l50 70M520 1100l-30 70l50 50l-20 60M880 1100l30 50l-40 60l30 60','#3E2A1E',9,`opacity="${e}"`);
 if(t>SE)for(let i=0;i<9;i++){const q=P(t,SE+i*.05,.45);s+=el(110+i*108,mix(300,1032-(i%2)*14,q*q),17,25,'#5B3413',`transform="rotate(${q*70+i*20} ${110+i*108} ${mix(300,1032-(i%2)*14,q*q)})"`)}
 if(m>0){s+=g(el(0,250,250,40,'#00000033')+`<path d="M-150 60Q-280 10 -300 90Q-220 110 -140 120Z" fill="#2563C9"/>`+el(0,60,185,175,'#3B82F0')+el(30,110,120,112,PA)+ci(70,-130,115,'#3B82F0')+`<path d="M170 -140L268 -108L172 -84Z" fill="#FF9F1C"/>`+ci(100,-146,36,W)+ci(104,-134,17,INK)+ln('M62 -196L132 -180','#1B4C9C',13)+ln('M-30 228V270M40 228V270','#FF9F1C',14)+`<path d="M160 -60q20 32 0 44q-20 -12 0 -44Z" fill="${W}" opacity="${.5+.5*Math.sin(t*5)}"/>`+el(330,262,130,26,W)+el(330,256,84,14,'#D6DCE6')+tx('0',330,215,170,RED,''),400,mix(1500,790,m),1.05)}
 return s}],
[A(8)-.17,t=>{const a=WT(8,3),b=WT(8,5)-.05,c=WT(8,7)-.05,d=WT(8,11)-.08;let s=bg('#7A3FF2')+`<path d="M0 0H610L470 1920H0Z" fill="${RED}"/>`;
 const mL=t<c?'ok':'ko',mR=t<b?'serio':t<c?'ko':t<d?'feliz':'ko';
 s+=g(gen(t,{mood:mL,look:.6}),270,890,1.02,mL=='ko'?-8:0)+g(man(t,{mood:mR,look:mR=='serio'?-1:0}),815,985,1.02,mR=='ko'?8:0);
 const cr=`<path d="M-90 40L-104 -52L-46 -10L0 -78L46 -10L104 -52L90 40Z" fill="${YE}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
 const k=back(P(t,a-.05,.25)),mv=io(P(t,c,.35)),fa=P(t,d,.7);if(k>0)s+=g(cr,mix(270,815,mv)+fa*170,mix(530,600,mv)-Math.sin(mv*Math.PI)*170+fa*fa*1300-Math.sin(fa*3)*60,k*1.05,fa*260);
 return s+stamp('DOBLE K.O.',540,1150,150,YE,INK,t,d,-5,980)}],
[A(9)-.17,t=>{const f=WT(9,3)-.05,r=WT(9,5)-.05,az=WT(9,9),on=t<f?0:t<r?1:2,cm=B(9)+.1;let s=dusk(t);
 s+=g(gen(t,{look:.8,mood:on==2?'feliz':'ok'}),285,mix(1500,850,back(P(t,A(9)-.15,.4))),1)+g(man(t,{mood:on==2?'duda':'serio',look:-1}),810,mix(1700,940,back(P(t,A(9)-.1,.4))),1.0);
 if(t>az-.1)s+=g(rr(-60,-60,120,120,20,W,'stroke="#D9CDB8" stroke-width="8"')+rr(-36,-36,30,14,7,'#EFE6D6'),mix(800,545,out(P(t,az-.1,.4))),860-Math.sin(P(t,az-.1,.4)*Math.PI)*90,1,t*30);
 const bt=(l,x,c,o)=>g(rr(-222,-70,444,140,40,o?c:INK,`stroke="${W}" stroke-width="${o?10:5}"`)+tx(l,0,22,60,W),x,1215,(o?1.1:.96)*back(P(t,A(9),.35)),o?Math.sin(t*14)*1.2:0);
 if(t<cm)s+=on==1?bt('RENDIRTE',785,'#17A398',0)+bt('LUCHAR',295,RED,1):bt('LUCHAR',295,RED,0)+bt('RENDIRTE',785,'#17A398',on==2);
 else{const q=t-cm,w=['Yo lucho','Yo me rindo'][Math.floor(q/.62)%2],n=Math.ceil(cl((q%.62)/.3)*w.length);s+=g(rr(-430,-78,860,156,78,W)+`<text x="-370" y="24" font-size="66" fill="${INK}">${w.slice(0,n)}${t*3%1<.6?'|':''}</text>`+ci(350,0,56,RED)+ln('M330 6L350 -18L370 6M350 -14V24',W,12),540,1240,back(P(t,cm,.3)))+tx('TE LEO EN COMENTARIOS',540,1400,64,W,`stroke="${INK}" stroke-width="18" paint-order="stroke" stroke-linejoin="round"`)}
 return s}]];
let SPP=null;const SP=f=>{if(!SPP){const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',MAP.sc);const l=p.getTotalLength();SPP=[];for(let i=0;i<=400;i++){const q=p.getPointAtLength(l*i/400);SPP.push([q.x,q.y])}}return SPP[Math.floor(f*400)]};
// marcador tipo videojuego de lucha
const kf=(t,K)=>{let v=K[0][1];for(const[a,b,d]of K.slice(1))v=mix(v,b,io(P(t,a,d||.5)));return v};
function hud(t){const s0=A(2)-.1;if(t<s0)return'';const k=out(P(t,s0,.35));
 const hu=kf(t,[[0,1],[WT(2,9),.9],[CUT,.68],[PAN,.55],[MM,.4],[SU,.27],[SE,.14],[AM,.05],[WT(8,0)-.1,1,.3],[WT(8,5),0,.3],[WT(8,7)-.1,1,.3],[WT(8,11),0,.3],[A(9)-.1,1]]);
 const an=kf(t,[[0,1],[WT(6,4),0,1.1],[WT(8,0)-.1,1,.3],[WT(8,7)-.1,0,.3],[A(9)-.1,1]]);
 const d=t<A(3)-.1?'DÍA 1':t<A(4)-.1?'DÍA 2':t<A(5)-.1?'DÍA 3':t<A(6)-.1?'DATO':t<A(8)-.1?'DÍA 7':'FINAL',st=[A(2),A(3),A(4),A(5),A(6),A(8)].reduce((m,a)=>t>=a-.1?a-.1:m,0);
 const bar=(x,v,c,r)=>rr(x,204,375,46,12,'#4A3A4E')+(v>.004?rr(r?x:x+375*(1-v),204,375*v,46,12,v<.3&&Math.sin(t*16)>0?W:c):'');
 return g(rr(60,140,960,132,34,INK)+tx('HUMANOS',250,189,33,W)+tx('HORMIGAS',830,189,33,W)+bar(82,hu,'#8E5BFF',0)+bar(623,an,RED,1)+g(rr(-122,-62,244,124,26,YE)+tx(d,0,20,60,INK),540,206,1+.35*(1-P(t,st,.25))),0,mix(-330,0,k))}
const SRC=[[A(1),B(1),'Fuente: Schultheiss et al., PNAS 2022'],[WT(5,5),B(5)+.1,'Fuente: Giraud et al., PNAS 2002']];
const C=[[0,3,5,7],[0,4,7,8,10],[0,2,5,7],[0,2,5,7,10,13],[0,2,5,8,10],[0,2,4,6,9,12,15],[0,2,5],[0,2,4,7,9,12,14,17],[0,3,6,7,9,11],[0,3,4,7]];

const CORTE=[7]; // escenas que entran por corte seco, sin transición circular
