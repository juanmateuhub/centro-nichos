const PC='#C98A4B',PC2='#A86C33',MOR='#7A3FF2',VER='#17A398';
const HABLA=[2,5,7,10,13],dice=t=>HABLA.some(i=>t>=A(i)-.02&&t<=B(i)); // líneas que dice el perro
// perro de frente. mood: ok, listo, serio, triste, feliz, shock
function can(t,{mood='ok',look=0,looky=0,talk=dice(t),cr='',cuerpo=1,pata=null,gira=0}={}){const bk=(t%3.3)<.1,wg=Math.sin(t*(mood=='feliz'?16:5));let s='';
 if(cuerpo){s+=ln(`M100 290Q${190+wg*18} 270 ${200+wg*34} 170`,PC2,34)+`<path d="M-120 330Q-140 120 0 110Q140 120 120 330Z" fill="${PC}"/>`+el(0,265,62,70,PA);
  for(const d of[-1,1])if(!(pata&&d>0))s+=rr(d*66-30,200,60,136,30,PC2)+el(d*66,330,42,20,PA);
  if(pata)s+=ln(`M82 190L${pata[0]} ${pata[1]}`,PC2,52)+ci(pata[0],pata[1],36,PA)}
 s+=rr(-92,108,184,36,18,RED)+ci(0,154,23,YE)+ci(0,158,6,INK);
 let h='';const e=mood=='triste'?26:mood=='shock'?-46:0,f=Math.sin(t*3)*5;
 for(const d of[-1,1])h+=`<path d="M${d*100} -150Q${d*210} ${-170+e+f} ${d*196} ${10+e+f}Q${d*180} ${60+e} ${d*122} 20Z" fill="${PC2}"/>`;
 h+=`<path d="M-130 -60Q-134 -196 0 -200Q134 -196 130 -60Q124 90 0 96Q-124 90 -130 -60Z" fill="${PC}"/><path d="M20 -198Q134 -190 130 -60Q128 -14 92 -16Q30 -30 24 -90Z" fill="${PC2}" opacity=".45"/>`+el(0,36,80,62,PA);
 h+=talk?`<path d="M-44 40Q0 ${52} 44 40Q40 ${72+Math.abs(Math.sin(t*15))*44} 0 ${76+Math.abs(Math.sin(t*15))*46}Q-40 ${72+Math.abs(Math.sin(t*15))*44} -44 40Z" fill="#5A1420"/>`+el(0,66+Math.abs(Math.sin(t*15))*34,22,11,RED):
  {triste:ln('M-28 62Q0 40 28 62',INK,8),serio:ln('M-28 52H28',INK,8),shock:el(0,58,15,18,'#5A1420'),feliz:ln('M-40 38Q0 80 40 38',INK,8)+`<path d="M-15 58Q0 ${112+Math.sin(t*14)*8} 15 58Z" fill="${RED}"/>`}[mood]||ln('M0 20V42M-30 44Q-14 62 0 44Q14 62 30 44',INK,8);
 h+=el(0,2,31,23,INK)+el(-9,-5,9,5,'#6B5A76');
 for(const d of[-1,1]){const x=d*56;
  if(mood=='feliz')h+=ln(`M${x-24} -62Q${x} -98 ${x+24} -62`,INK,11);else if(bk)h+=ln(`M${x-24} -70Q${x} -56 ${x+24} -70`,INK,9);
  else h+=ci(x,-72,mood=='shock'?40:34,W)+ci(x+look*12,-68+looky*10,mood=='triste'?21:17,INK)+ci(x+look*12+6,-76+looky*10,6,W);
  const by={ok:-122,listo:d>0?-138:-116,serio:-116,triste:-124,feliz:-126,shock:-140}[mood],ti={triste:12,serio:-12,listo:-5}[mood]||0;h+=ln(`M${x-d*24} ${by-ti}L${x+d*24} ${by+ti}`,'#7A4A1F',13)}
 return s+g(h+cr,gira*10,Math.sin(t*3)*4,1,Math.sin(t*2)*3+gira*12)}
// persona a partir del chico, con otros colores y pelo
function gente(t,{mood='ok',look=0,c1=MOR,c2='#5A28C4',sk='#F2B58C',sh='#D9966B',ha='#33203A',atras='',del='',calvo=0,ropa=''}={}){let m=man(t,{mood,look});
 if(calvo)m=m.replace(/<path d="M-134 -140Q[^>]*>/,`<path d="M-128 -110Q-150 -200 -112 -214Q-116 -160 -128 -110ZM128 -110Q150 -200 112 -214Q116 -160 128 -110Z" fill="${ha}"/>`);
 m=m.replaceAll('#7A3FF2',c1).replaceAll('#5A28C4',c2).replaceAll('#F2B58C',sk).replaceAll('#D9966B',sh).replaceAll('#33203A',ha);
 const cab=x=>g(x,0,Math.sin(t*2.6)*4,1,Math.sin(t*1.7)*2.2+look*2);return cab(atras)+m+ropa+cab(del)}
const pareja=(t,o={})=>gente(t,{c1:'#FF7FA8',c2:'#D9527F',sk:'#E9A878',sh:'#C98450',ha:'#7A2E1D',atras:`<path d="M-150 -170Q-150 -330 0 -330Q150 -330 150 -170L176 90Q100 130 0 110Q-100 130 -176 90Z" fill="#7A2E1D"/>`,...o});
const suegra=(t,o={})=>gente(t,{c1:VER,c2:'#0F7F77',ha:'#D9D6E2',atras:ci(0,-350,62,'#C4C0D0'),del:[-1,1].map(d=>ci(d*52,-136,42,'none',`stroke="${RED}" stroke-width="11"`)+ci(d*128,-82,13,YE)).join('')+ln('M-10 -140H10',RED,10),ropa:[-3,-2,-1,0,1,2,3].map(i=>ci(i*27,98-Math.abs(i)*13,15,W)).join(''),...o});
const jefe=(t,o={})=>gente(t,{calvo:1,c1:'#2B3A67',c2:'#1C2749',sk:'#E9A878',sh:'#C98450',ha:'#5A4636',ropa:`<path d="M-62 48L0 150L62 48L40 30H-40Z" fill="${W}"/><path d="M-18 92H18L32 260L0 296L-32 260Z" fill="${RED}"/>`,...o});
const galle=(x,y,k=1)=>g(ci(0,0,44,'#C98A3F')+ci(0,0,44,'none','stroke="#9A6424" stroke-width="7"')+[[-16,-14],[14,-18],[18,12],[-8,16],[2,-2]].map(p=>ci(p[0],p[1],7,'#4A2712')).join(''),x,y,k);
const croq=(x,y,k=1,r=0)=>g(rr(-62,-30,124,60,30,'#D98B3F')+[-36,-10,18,40].map((a,i)=>ci(a,(i%2?10:-10),5,'#A8621F')).join(''),x,y,k,r);
const mic=(x,y,k=1,r=0)=>g(ln('M0 40V420','#4A3A4E',16)+rr(-26,-10,52,80,14,INK)+ci(0,-30,46,'#8A93A6')+ln('M-38 -46H38M-44 -26H44M-36 -6H36','#5B6478',5),x,y,k,r);
const suelo=(y,c)=>rr(0,y,1080,1920-y,0,c);
function cena(t,mp,mm,pop_,lp,lm){let s=bg('#17A398')+rr(0,300,1080,860,0,'#1DB3A7');for(let i=0;i<9;i++)s+=rr(i*135,300,60,860,0,'#17A398');
 s+=ln('M540 0V330',INK,8)+`<path d="M400 420Q410 320 540 320Q670 320 680 420Z" fill="${YE}"/><path d="M400 420H680L860 1130H220Z" fill="#FFF1A8" opacity=".16"/>`;
 s+=g(pareja(t,{mood:mp,look:lp}),215,870,.86)+g(man(t,{mood:mm,look:lm}),865,870,.86);
 s+=g(can(t,{mood:'listo',look:Math.sin(t*2)*.7}),540,mix(1500,900,pop_),1.12);
 s+=suelo(1160,'#8A4B22')+rr(-20,1130,1120,64,10,PA);for(const x of[215,865])s+=el(x,1130,130,26,W)+el(x,1122,86,16,'#D6DCE6')+[-30,0,30].map(a=>ci(x+a,1108,20,RED)).join('');
 return s}
const S=[
/*0*/[0,t=>{let s=bg(OR)+rays(t,'#FF9147',400,860)+ci(400,880,390,'#FFC04A')+suelo(1180,'#8E2A3A')+`<path d="M0 1180Q300 1130 560 1170T1080 1150V1300H0Z" fill="#8E2A3A"/>`;
 s+=g(man(t,{mood:t>WT(0,5)?'grito':'shock',look:-1}),845,1010,.92)+g(can(t,{talk:1,mood:'listo',look:.7}),370,mix(960,930,P(t,0,2)),1.55+t*.03)+mic(150,1040,1.1,8);
 return s+g(rr(-430,-92,860,248,34,INK)+tx('PERROS',0,18,122,YE)+tx('SIN SECRETOS',0,114,78,W),540,270,1+.03*Math.sin(t*5)*(1-P(t,.5,.5)),-2)}],
/*1*/[A(1)-.17,t=>{const q=back(P(t,WT(1,8)-.1,.35)),h=t>WT(1,10);return cena(t,h?'shock':'feliz',h?'shock':'ok',q,h?1:.6,h?-1:-.6)}],
/*2*/[A(2)-.17,t=>{const C1=WT(2,5)-.08,EB=WT(2,9)-.06;if(t<C1){let s=bg(YE)+rays(t,'#FFC61A',540,860);s+=g(can(t,{mood:'serio',look:.7}),390,900,1.4);
  return s+g(rr(-120,-150,240,300,40,'#DDF4FF','stroke="#9CC9DE" stroke-width="9"')+rr(-134,-196,268,60,18,RED)+rr(-96,-50,192,90,12,INK)+tx('GALLETAS',0,7,31,W)+[[-60,110],[0,122],[50,112]].map(p=>ci(p[0],p[1],8,'#C98A3F')).join(''),850,1010,1.15,Math.sin(t*5)*4)+stamp('VACÍO',850,720,88,RED,W,t,WT(2,2),8,320)}
 let s=bg('#5FD3E6');for(let i=0;i<9;i++)s+=ln(`M${i*135} 300V1180`,'#8FE3F0',7);for(let i=2;i<9;i++)s+=ln(`M0 ${i*135+20}H1080`,'#8FE3F0',7);
 s+=suelo(1160,'#2CA5BC')+rr(330,560,420,230,30,W)+rr(330,560,420,50,24,'#D6DCE6');
 s+=g(man(t,{mood:t<EB?'feliz':'shock',look:t<EB?0:-1}),540,930,1.05);
 const m=Math.sin(t*12);s+=ln(`M770 1220Q800 1130 ${650} ${925+m*14}`,MOR,74)+ci(650,920+m*14,40,'#F2B58C')+galle(622,892+m*14,1.1);
 for(let i=0;i<14;i++){const f=(t*1.3+rnd(i))%1;s+=ci(540+(rnd(i+3)-.5)*170,930+f*330,5+rnd(i)*7,'#C98A3F')}
 s+=galle(400,1200,.8);
 if(t>EB){const o=back(P(t,EB,.3));s+=g(rr(-150,-700,320,1400,0,'#8A4B22')+rr(-110,-640,220,560,14,'#A8622F')+ci(130,60,20,YE),mix(-250,20,o),900)+g(can(t,{mood:'serio',look:1}),mix(-200,225,o),760,.8)}
 s+=g(rr(-110,-60,220,120,18,RED)+tx('GALLETAS',0,14,38,W),230,1190,1.1,-6);return s+stamp('¡EN EL BAÑO!',560,410,118,RED,W,t,WT(2,11)-.05,-5,880)}],
/*3*/[A(3)-.17,t=>{const a=WT(3,7)-.1;let s=bg('#2A1B4A')+ci(540,860,430,'#3A2766');const w=['VEN','NO','CALLE','PREMIO','SIENTA','PARQUE','QUIETO','PELOTA','A COMER','VETERINARIO'];
 s+=g(can(t,{mood:t>a+3.4?'listo':'ok',look:Math.sin(t*3)*1}),540,920,1.08);w.forEach((x,i)=>{const L_=i%2,y=[640,640,800,800,960,960,1120,1120,1270,1270][i],q=back(P(t,(i<4?A(3)+.3:a-.4)+i*.22,.3)),k=x.length;if(q>0)s+=g(rr(-k*17-26,-40,k*34+52,80,40,[YE,LIM,'#5FD3E6','#FF7FA8',OR][i%5])+tx(x,0,17,46,INK),(L_?885:195)+Math.sin(t*2+i)*10-(x=='VETERINARIO'?45:0),y,q*.95,Math.sin(t*2.5+i)*4)});
  const n=Math.round(mix(0,89,out(P(t,a,WT(3,15)-a+.5))));return s+(t>a?g(tx(n,0,0,190,YE)+tx('palabras y frases',0,74,62,W),540,460,1+.1*Math.sin(P(t,WT(3,15)+.5,.3)*Math.PI)):stamp('LO OYE TODO',540,430,104,YE,INK,t,WT(3,4),-4,880))}],
/*4*/[A(4)-.17,t=>pantalla(t,0)],
/*5*/[A(5)-.17,t=>{const Z=WT(5,3)-.08;if(t<Z)return pantalla(t,1);let s=bg('#8E5BFF')+rr(620,360,330,360,20,'#BDE9FF')+ci(790,520,80,YE)+ln('M785 360V720M620 540H950','#6B3DE0',16);
 s+=rr(90,620,900,560,50,'#8A4B22')+rr(150,780,780,260,60,W)+g(man(t,{mood:'feliz'}).replace(/<path d="M-230 1600[^>]*>/,''),540,1010,1.0);
 s+=`<path d="M60 1080Q540 ${1010+Math.sin(t*3)*16} 1020 1080V1920H60Z" fill="${YE}"/>`+[0,1,2,3,4].map(i=>ln(`M${160+i*190} 1110V1900`,'#E0A81A',18)).join('');
 s+=g(ci(0,0,120,W,`stroke="${INK}" stroke-width="16"`)+ln('M0 0V-76',INK,13)+ln('M0 0L-42 -34',INK,16),250,480,1);
 for(let i=0;i<3;i++){const f=(t*.6+i/3)%1;s+=g(tx('Z',0,0,120,W),700+f*170,760-f*330,.4+f*.8,Math.sin(t*3+i)*14,`opacity="${1-f*f}"`)}return s+stamp('11:00',250,680,84,INK,YE,t,Z+.15,-5,300)}],
/*6*/[A(6)-.17,t=>{const a=A(6);let s=bg('#FF7FA8')+rr(330,330,560,850,0,'#D9527F')+rr(365,365,490,815,0,'#BDE9FF')+ci(760,470,50,YE)+`<path d="M365 900Q610 820 855 890V1180H365Z" fill="#93C43A"/>`+suelo(1180,'#A83A60');
 s+=g(suegra(t,{mood:t>WT(6,8)-.1?'duda':'feliz',look:-.8}),mix(1300,650,out(P(t,WT(6,2)-.15,.5))),870,.98);
 s+=rr(790,1090,220,250,24,'#8A4B22')+ln('M850 1090V1040H950V1090','#5A2F12',18)+rr(790,1170,220,26,0,YE);
 return s+g(can(t,{mood:'listo',look:.9,looky:-.3}),265,960,1.1)}],
/*7*/[A(7)-.17,t=>{const Q=WT(7,3)-.08;let s=bg(RED)+rays(t,'#DB3324',540,800);const v=t>Q?Math.sin(t*60)*5:0;
 s+=g(rr(-255,-450,510,960,60,INK)+rr(-225,-405,450,870,34,'#2A1B4A')+`<clipPath id="tl"><circle cx="0" cy="-90" r="165"/></clipPath>`+ci(0,-90,175,W)+ci(0,-90,165,'#FFC04A')+`<g clip-path="url(#tl)">${g(suegra(t,{mood:'serio'}),0,20,.72)}</g>`+tx('llamando…',0,-335,40,'#BDB3D6')+(t>Q?g(tx('LA INSPECTORA',0,0,47,YE),0,175,back(P(t,Q,.25))):tx('· · ·',0,175,60,W))+ci(-110,340,60,RED)+ci(110,340,60,VER)+ln('M-132 340H-88',W,14)+ln('M110 318V362M88 340H132',W,14),700+v,800,1.0,5);
 return s+g(can(t,{mood:'listo',look:.8,looky:-.2}),215,990,.98)}],
/*8*/[A(8)-.17,t=>{const a=A(8),E0=WT(8,6)-.1,V=WT(8,13)-.05,N=WT(8,15)-.1;let s=bg('#1769D6')+rays(t,'#2375E2',540,800);if(t<E0){return s+g(can(t,{mood:'serio',look:-1,gira:.4}),285,930,1.2)+g(man(t,{mood:'feliz',look:-1}),830,1000,.95)+galle(640,960+Math.sin(t*5)*8,1.2)+ln('M560 830L720 1080',RED,24)+ln('M720 830L560 1080',RED,24)}
 s+=suelo(1150,'#0D3E8C');const e=back(P(t,V,.3)),n=io(P(t,N,.6));
 s+=g(gente(t,{c1:W,c2:'#C9D3E6',ha:'#5A2F12',sk:'#C98A5C',sh:'#A86C40',mood:t>N+.3?'shock':'ok',look:t>N?1:-.9}),540,760,.78);
 s+=ln('M390 880Q250 850 245 925',W,64)+ci(245,935,34,'#C98A5C')+ln('M245 940V990','#C98A5C',26);
 for(const[x,l]of[[230,0],[850,1]])s+=rr(x-125,1090,250,190,26,l?VER:OR)+rr(x-140,1070,280,44,20,l?'#0F7F77':'#C95B17')+tx(l?'B':'A',x,1230,100,W);
 if(e>0)s+=stamp('VACÍO',230,1010,74,RED,W,t,V,-6,270);
 s+=g(can(t,{mood:n>.5?'listo':'ok',look:mix(-1,1,n),gira:mix(-.8,.8,n)}),mix(500,610,n),1110,.8);
 return s+(t>N?stamp('NO CUELA',540,410,120,YE,INK,t,WT(8,18)-.1,-4,800):'')}],
/*9*/[A(9)-.17,t=>juicio(t)],
/*10*/[A(10)-.17,t=>{const H=WT(10,2)-.08;let s=bg('#E0A81A')+rays(t,'#EBB62C',540,850);const o=back(P(t,WT(10,4)-.1,.35));
 s+=g(gente(t,{c1:'#5B6478',c2:'#434B5C',ha:'#1C0F1E',mood:t<H?'shock':'grito',look:-.8}),800,900,1.02)+(o>0?croq(800,1200,1.2*o,Math.sin(t*9)*10)+[0,1,2].map(i=>ln(`M${745+i*55} ${1135-((t*60)%20)}q-18 -26 0 -50t0 -50`,W,9,'opacity=".75"')).join(''):'');
 s+=g(can(t,{mood:'serio',look:1,pata:[230,mix(260,70,back(P(t,A(10),.25)))]}),290,920,1.2);
 return s+stamp('¡CULPABLE!',540,410,120,RED,W,t,WT(10,5),-5,860)}],
/*11*/[A(11)-.17,t=>{const V=WT(11,5)-.1,U=WT(11,9)-.08;let s=bg('#7A2E3A')+rr(0,300,1080,240,0,'#93404D');for(let i=0;i<7;i++)s+=rr(40+i*165,300,44,260,0,'#B8616E');
 for(let f=0;f<4;f++){const n=5+(f%2),y=610+f*150;for(let i=0;i<n;i++){const x=540+(i-(n-1)/2)*(1000/n+f*8),j=f*7+i,up=back(P(t,V+rnd(j)*.7,.25)),c=['#2B3A67','#5B6478',VER,MOR,'#8A4B22'][j%5],sk=['#F2B58C','#8A5638','#E9A878','#C98A5C'][j%4];
  s+=(up>0?ln(`M${x+40} ${y+50}L${x+62} ${y+50-110*up}`,c,28)+ci(x+62,y+40-112*up,18,sk):'')+rr(x-52,y+28,104,130,40,c)+ci(x,y,42,sk)+`<path d="M${x-44} ${y-4}Q${x-40} ${y-54} ${x} ${y-52}Q${x+40} ${y-54} ${x+44} ${y-4}Q${x} ${y-34} ${x-44} ${y-4}Z" fill="${['#33203A','#D9D6E2','#7A2E1D','#5A4636'][(j*3)%4]}"/>`+ci(x-14,y+2,5,INK)+ci(x+14,y+2,5,INK)+ln(`M${x-12} ${y+20}H${x+12}`,INK,5)}s+=rr(-20,y+96,1120,58,12,f%2?'#8A4B22':'#9C5A2C')}
 s+=suelo(1200,'#5A2F12');const k=back(P(t,WT(11,7)-.1,.3));if(k>0&&t<U)s+=g(ci(0,0,235,W)+g(can(t,{mood:'triste',cuerpo:0,talk:0}),0,30,.85)+ci(0,0,220,'none',`stroke="${RED}" stroke-width="36"`)+ln('M-155 -155L155 155',RED,34),540,800,k);
 return s+stamp('UNANIMIDAD',540,800,124,YE,INK,t,U,-6,960)}],
/*12*/[A(12)-.17,t=>{const z=mix(1,1.07,P(t,A(12),4));return g(noche(t)+rr(110,820,860,420,70,'#3E5C9E')+rr(60,930,150,330,60,'#34508C')+rr(870,930,150,330,60,'#34508C')+g(man(t,{mood:t>WT(12,6)?'duda':'ok',look:-1}),690,930,.86)+rr(200,1130,680,150,30,'#4A6BB3')+g(can(t,{mood:'ok',look:t>WT(12,6)?.9:.2}),350,900,1.0),540-540*z,800-800*z,z)}],
/*13*/[A(13)-.17,t=>{const Y=WT(13,7)-.12;if(t<Y){const q=P(t,A(13),Y-A(13)),d=.5-.5*Math.cos(q*Math.PI*4);let s=bg(lc('#1B2550','#FFB870',d))+rr(90,390,330,400,18,lc('#0E1536','#BDE9FF',d),`stroke="${PA}" stroke-width="18"`)+`<clipPath id="ve"><rect x="99" y="399" width="312" height="382"/></clipPath><g clip-path="url(#ve)">`+g(ci(0,-260,52,YE)+ci(0,260,46,'#F3EFC9'),255,800,1,q*720+180)+'</g>'+ln('M255 390V790',PA,12);
  s+=rr(590,400,370,790,14,'#8A4B22')+rr(630,450,290,300,12,'#A8622F')+rr(630,800,290,330,12,'#A8622F')+ci(640,790,24,YE)+suelo(1190,lc('#121A3C','#B9703A',d))+el(540,1240,330,34,INK,'opacity=".25"');
  return s+g(can(t,{mood:'triste',look:.8,looky:-.4}),420,920,1.12)}
 const q=out(P(t,Y,.6));let s=noche(t)+ci(540,880,mix(0,520,q),'#FFC04A','opacity=".35"');s+=g(man(t,{mood:'ok',look:-1}),720,900,1.05)+ [0,1].map(i=>{const f=((t-Y)*.55+i*.5)%1;return t>Y+.5?`<path d="M0 -20Q15 6 0 14Q-15 6 0 -20Z" fill="#6FC3F5" transform="translate(${665+i*110} ${790+f*150}) scale(1.6)" opacity="${1-f}"/>`:''}).join('');
 s+=g(can(t,{mood:t>B(13)?'feliz':'ok',look:.8,looky:-.3}),390,950,1.2)+ln('M905 1130Q760 1260 480 1140',MOR,84)+ci(462,1132,44,'#F2B58C');
 const k=back(P(t,WT(13,9)-.1,.35));if(k>0)s+=g(`<path d="M0 60C-110 -20 -70 -100 0 -46C70 -100 110 -20 0 60Z" fill="${RED}"/>`,540,480,k*(1.7+.12*Math.sin(t*8)));return s}],
/*14*/[A(14)-.17,t=>{const al=WT(14,4)-.05,en=WT(14,7)-.05,on=t<al?0:t<en?1:2,cm=B(14)+.15;let s=bg('#1E7BEA')+rays(t,'#3389F2',540,900)+ci(540,900,400,'#4FA0FF')+suelo(1180,'#0D3E8C');
 s+=g(can(t,{look:.7,talk:on==1,mood:on==2?'triste':'listo'}),300,mix(1500,860,back(P(t,A(14)-.15,.4))),1.15)+(on==2?g(rr(-86,-22,172,46,14,W)+[-50,-16,18,52].map(x=>ln(`M${x} -22V24`,'#D6DCE6',5)).join(''),300,912,1,-3):'')+g(gente(t,{mood:on==1?'grito':on==2?'feliz':'duda',look:-1}),800,mix(1700,940,back(P(t,A(14)-.1,.4))),.98);
 const bt=(l,x,c,o)=>g(rr(-232,-70,464,140,40,o?c:INK,`stroke="${W}" stroke-width="${o?10:5}"`)+tx(l,0,22,58,W),x,1215,(o?1.08:.96)*back(P(t,A(14),.35)),o?Math.sin(t*14)*1.2:0);
 if(t<cm)s+=on==1?bt('QUE SE CALLE',785,RED,0)+bt('QUE HABLE',295,VER,1):bt('QUE HABLE',295,VER,0)+bt('QUE SE CALLE',785,RED,on==2);
 else{const q=t-cm,w=['Que hable','Que se calle'][Math.floor(q/.7)%2],n=Math.ceil(cl((q%.7)/.3)*w.length);s+=g(rr(-430,-78,860,156,78,W)+`<text x="-370" y="24" font-size="66" fill="${INK}">${w.slice(0,n)}${t*3%1<.6?'|':''}</text>`+ci(350,0,56,RED)+ln('M330 6L350 -18L370 6M350 -14V24',W,12),540,1240,back(P(t,cm,.3)))+tx('¿QUÉ CONTARÍA EL TUYO?',540,1400,64,W,`stroke="${INK}" stroke-width="18" paint-order="stroke" stroke-linejoin="round"`)}
 return s}]];
function pantalla(t,m){let s=bg('#BDE9FF')+rays(t,'#CBEEFF',540,800)+suelo(1200,'#8A4B22');s+=rr(70,360,940,760,34,INK)+`<clipPath id="pt"><rect x="100" y="390" width="880" height="700" rx="14"/></clipPath><g clip-path="url(#pt)">`+rr(100,390,880,700,0,'#3E5C9E');
 const jf=(x,y,k)=>g(jefe(t,{mood:m?'serio':t>WT(4,6)?'duda':'ok',look:.6}),x,y,k);
 if(m)s+=rr(100,390,880,700,0,YE)+rays(t,'#FFC61A',540,800)+g(can(t,{mood:'serio',look:-.4}),500,850,1.45)+rr(700,410,260,260,18,'#3E5C9E',`stroke="${W}" stroke-width="8"`)+`<clipPath id="jm"><rect x="704" y="414" width="252" height="252"/></clipPath><g clip-path="url(#jm)">${jf(830,600,.5)}</g>`;
 else{s+=rr(140,420,250,190,10,'#6FC3F5')+jf(345,860,1.1)+rr(655,740,305,330,18,VER,`stroke="${W}" stroke-width="8"`)+`<clipPath id="ym"><rect x="659" y="744" width="297" height="322"/></clipPath><g clip-path="url(#ym)">${g(man(t,{mood:'feliz',look:-.4}),805,960,.6)}${g(can(t,{mood:'listo',look:.8}),700,mix(1300,1010,back(P(t,WT(4,8)-.1,.35))),.45)}</g>`;const k=back(P(t,WT(4,6)-.05,.3));if(k>0)s+=g(rr(-200,-70,400,140,40,W)+`<path d="M60 60L110 120L130 50Z" fill="${W}"/>`+tx('¡Atasco!',0,22,66,INK),775,625,k*.95)}
 return s+`</g>`+rr(20,1120,1040,64,20,'#8A93A6')+rr(430,1120,220,20,10,'#6C7588')+(m?stamp('MENTIRA',330,460,92,RED,W,t,WT(5,2),-7,470):'')}
function juicio(t){let s=bg('#17A398')+rr(0,300,1080,900,0,'#0F7F77');for(const x of[60,900])s+=rr(x,330,120,870,0,PA)+rr(x-20,320,160,50,8,W);
 const gv=WT(9,5)-.05,k=t>A(9)+.3?Math.abs(Math.sin((t-A(9))*7)):0;
 s+=g(gente(t,{c1:INK,c2:'#3A2542',ha:'#E9E6F2',mood:'serio',look:.7,atras:`<path d="M-160 -170Q-150 -340 0 -340Q150 -340 160 -170L170 40H-170Z" fill="#E9E6F2"/>`+[-1,1].map(d=>[-120,-60,0].map(y=>ci(d*158,y,32,'#D9D6E2')).join('')).join(''),ropa:`<path d="M-40 60H40L26 200H-26Z" fill="${W}"/>`}),400,740,.85)+rr(150,930,500,330,16,'#8A4B22')+rr(120,900,560,50,12,'#A8622F')+tx('JUEZ',400,1120,90,YE);
 s+=g(rr(-70,-40,140,80,16,'#C9762E')+ln('M0 40V190','#8A4B22',24),650,790+k*60,.9,40+k*30)+rr(585,884,110,20,8,INK);
 const o=back(P(t,WT(9,2)-.1,.35));s+=g(can(t,{mood:'serio',look:-.6,cr:''})+`<path d="M0 158L-46 132V186ZM0 158L46 132V186Z" fill="${INK}"/>`,800,mix(1500,960,o),.95)+rr(620,1140,380,260,16,'#A8622F')+rr(600,1110,420,50,12,'#C98A4B')+tx('TESTIGO',810,1240,72,W)+suelo(1290,'#0A5650');
 return s+stamp('JURA DECIR GUAU',540,410,88,INK,YE,t,gv,-3,900)}
function noche(t){let s=bg('#1B2550')+rr(600,360,340,400,18,'#0E1536','stroke="#34508C" stroke-width="18"')+ci(800,500,62,'#F3EFC9')+ci(826,484,54,'#0E1536')+ln('M770 360V760','#34508C',12);for(let i=0;i<8;i++)s+=ci(625+rnd(i)*290,390+rnd(i+5)*330,3+2*Math.sin(t*3+i),W);return s+rr(150,480,60,740,10,'#34508C')+`<path d="M80 560L120 420H240L280 560Z" fill="${YE}"/><path d="M80 560H280L460 1240H-100Z" fill="#FFF1A8" opacity=".12"/>`+suelo(1230,'#121A3C')}
const kf=(t,K)=>{let v=K[0][1];for(const[a,b,d]of K.slice(1))v=mix(v,b,io(P(t,a,d||.5)));return v};
function hud(t){const s0=A(1)-.1,f0=A(13)-.2,f1=A(14)-.1;if(t<s0)return'';const k=t<f1?out(P(t,s0,.35))*(1-io(P(t,f0,.3))):out(P(t,f1,.35));if(k<=0)return'';
 const hu=kf(t,[[0,1],[WT(2,5),.78],[WT(3,15),.7],[WT(5,3),.52],[WT(7,3),.38],[WT(8,18),.3],[WT(10,5),.12],[WT(11,9),.4],[f0,.5]]),pe=kf(t,[[0,.05],[WT(2,5),.25],[WT(3,15),.38],[WT(5,3),.55],[WT(7,3),.7],[WT(8,18),.8],[WT(10,5),1],[WT(11,9),.6],[f0,.5]]);
 const D=[[1,'DÍA 1'],[3,'DATO'],[4,'DÍA 2'],[6,'DÍA 3'],[8,'DATO'],[9,'SEMANA 2'],[11,'MES 1'],[12,'DE NOCHE'],[14,'¿Y TÚ?']];let d=D[0];for(const x of D)if(t>=A(x[0])-.1)d=x;const st=A(d[0])-.1,bl=d[1].length>7;
 const bar=(x,v,c,r)=>rr(x,204,355,46,12,'#4A3A4E')+(v>.004?rr(r?x:x+355*(1-v),204,355*v,46,12,v<.3&&Math.sin(t*16)>0&&!r?W:c):'');
 return g(rr(60,140,960,132,34,INK)+tx('HUMANOS',240,189,33,W)+tx('PERROS',840,189,33,W)+bar(82,hu,'#8E5BFF',0)+bar(643,pe,OR,1)+g(rr(-142,-62,284,124,26,YE)+tx(d[1],0,bl?17:20,bl?48:60,INK),540,206,1+.35*(1-P(t,st,.25))),0,mix(-330,0,k))}
const SRC=[[WT(3,7)-.1,B(3)+.1,'Media de 165 perros. Fuente: Universidad Dalhousie, 2021'],[WT(8,6)-.1,B(8)+.1,'Fuente: Takaoka et al., Animal Cognition, 2015'],[A(1),A(3)-.2,'Caso hipotético'],[A(4),A(8)-.2,'Caso hipotético'],[A(9),A(12)-.2,'Caso hipotético']];
const C=[[0,2,4,7],[0,2,4,7,10],[0,2,5,9],[0,2,4,7,10,12,15,18],[0,2,4,6,8],[0,3],[0,2,5,7,9],[0,3],[0,2,5,8,10,12,15,17],[0,2,4],[0,2,4],[0,2,5,7,9],[0,2,4,6,7],[0,3,5,7,9],[0,2,4,6]];
const CORTE=[2,5,7,10];
