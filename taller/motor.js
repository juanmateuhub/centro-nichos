// Motor: utilidades, tiempos por palabra, personajes (hormiga, general, humano) y fondos. No hace falta tocarlo.

const INK='#1C0F1E',RED='#F0402F',YE='#FFD23F',LIM='#B4E04E',SKY='#BDE9FF',OR='#FF8236',PA='#FFF3DC',W='#fff',AN='#46190F',AN2='#75301D';
const L=T.l,A=i=>L[i].a,B=i=>L[i].b,WT=(i,k)=>L[i].w[k];L.forEach(l=>l.ws=l.t.split(' '));
const cl=x=>Math.max(0,Math.min(1,x)),P=(t,a,d)=>cl((t-a)/d),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out=x=>1-Math.pow(1-x,4),
back=x=>x<=0?0:x>=1?1:1+2.9*Math.pow(x-1,3)+1.9*Math.pow(x-1,2),mix=(a,b,x)=>a+(b-a)*x,rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5;return x-Math.floor(x)};
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),lc=(a,b,q)=>{a=hx(a);b=hx(b);return`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],q)))})`};
const shake=(t,a,d,m)=>t<a||t>a+d?0:Math.sin((t-a)*75)*m*(1-(t-a)/d);
const tx=(s,x,y,z,f,o='')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" text-anchor="middle" ${o}>${s}</text>`;
const g=(s,x=0,y=0,k=1,r=0,o='')=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})" ${o}>${s}</g>`;
const rr=(x,y,w,h,r,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`;
const ci=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
const el=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
const ln=(d,c,w,o='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const bg=f=>rr(0,0,1080,1920,0,f);
const rays=(t,f,cx=540,cy=760)=>{let s='';for(let i=0;i<14;i++)s+=`<path d="M0 0L-150 -1700H150Z" fill="${f}" transform="rotate(${i*360/14})"/>`;return g(s,cx,cy,1,t*5)};
const stamp=(s,x,y,z,f,c,t,a,r=-7,w0)=>{const q=P(t,a,.16);if(q<=0)return'';const w=w0||s.length*z*.7+z*.9;return g(rr(-w/2,-z*.82,w,z*1.36,z*.22,f)+tx(s,0,z*.2,z,c),x,y,mix(2.4,1,out(q)),r+shake(t,a+.12,.25,3),`opacity="${cl(q*3)}"`)};
// hormiga lateral mirando a la derecha (~130 px). ph: fase de patas
function ant(ph,{c=AN,c2=AN2,eye=1,helm=0,bite=0,dead=0}={}){let s='';
 for(let i=0;i<3;i++){const x=-2+i*13,sw=dead?0:Math.sin(ph+i*2.1)*11,b=[-22,0,20][i];s+=ln(`M${x} 2L${x+b*.7+sw*.5} -14L${x+b+sw} 30`,c,5)+ln(`M${x} 2L${x+b*.7-sw*.5+5} -10L${x+b-sw+7} 30`,c2,4)}
 s+=ln('M46 -20L58 -44L78 -40',c,4.5)+ln('M40 -20L48 -48L66 -50',c2,4);
 s+=el(-40,-6,32,21,c)+el(-46,-12,17,8,c2)+ci(-6,0,8,c)+el(12,-3,19,12,c)+el(42,-10,21,18,c);
 s+=ln(`M56 -4Q${70-bite*3} ${-8-bite*5} 72 ${2-bite*3}`,c,6)+ln(`M54 2Q64 ${8+bite*6} 70 ${6+bite*3}`,c,6);
 if(eye)s+=dead?ln('M43 -19L53 -9M53 -19L43 -9',W,4):ci(49,-14,7,W)+ci(51,-14,3.6,INK);
 if(helm)s+=`<path d="M18 -18Q20 -44 44 -42Q66 -40 66 -20Z" fill="#4E6B2C"/>`+rr(14,-23,58,8,4,'#3B5220');
 return s}
const DEFS=`<defs><g id="a0">${ant(0,{eye:0})}</g><g id="a1">${ant(2,{eye:0})}</g><g id="a2">${ant(4,{eye:0})}</g></defs>`;
const mini=(t,i,x,y,k,r=0,fl=1)=>`<use href="#a${Math.floor(t*12+i)%3}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r}) scale(${k*fl} ${k})"/>`;
// general hormiga, de frente
function gen(t,{mood='ok',look=0,talk=0}={}){const w=Math.sin(t*3)*5,bk=(t%2.9)<.1;let s='';
 for(const d of[-1,1])s+=ln(`M${d*70} 150L${d*200} ${110+w}L${d*245} 330`,AN,26)+ln(`M${d*70} 230L${d*170} 230L${d*200} 420`,AN2,24);
 s+=el(0,420,150,190,AN)+el(0,205,96,120,AN2)+`<path d="M-70 130L0 200L70 130L52 285H-52Z" fill="#4E6B2C"/>`+[0,1,2].map(i=>rr(-46+i*32,232,26,14,3,[RED,YE,SKY][i])).join('');
 let h='';for(const d of[-1,1])h+=ln(`M${d*52} -160L${d*(108+w)} -290L${d*(190+w)} ${-262+w}`,AN,17)+ci(d*(190+w),-262+w,15,AN2);
 h+=`<path d="M-150 -90Q-160 -210 0 -210Q160 -210 150 -90Q140 60 0 88Q-140 60 -150 -90Z" fill="${AN}"/>`;
 const o=8+Math.sin(t*(talk?16:3))*7;
 for(const d of[-1,1])h+=`<path d="M${d*70} 48Q${d*(104+o)} 120 ${d*(18+o)} 138Q${d*(48+o)} 96 ${d*26} 70Z" fill="${AN2}"/>`;
 for(const d of[-1,1]){const x=d*64;
  if(mood=='ko')h+=ln(`M${x-26} -86L${x+26} -34M${x+26} -86L${x-26} -34`,W,14);
  else if(bk)h+=ln(`M${x-30} -58Q${x} -40 ${x+30} -58`,W,11);
  else h+=el(x,-60,40,46,W)+ci(x+look*15,-56,19,INK)+ci(x+look*15+7,-64,6,W);
  if(mood!='ko')h+=`<path d="M${x-d*52} -88L${x+d*50} ${mood=='feliz'?-112:-122}L${x+d*50} -150H${x-d*52}Z" fill="${AN}"/>`}
 h+=`<path d="M-168 -128Q-160 -296 0 -296Q160 -296 168 -128Z" fill="#6B8E3A"/><path d="M-168 -128Q-160 -296 0 -296Q-90 -250 -96 -128Z" fill="#7FA447"/>`+rr(-190,-144,380,34,17,'#4E6B2C')+`<path d="M0 -258L13 -226L47 -224L21 -202L30 -169L0 -188L-30 -169L-21 -202L-47 -224L-13 -226Z" fill="${YE}"/>`;
 return s+g(h,0,Math.sin(t*2.4)*5,1,Math.sin(t*1.6)*2.5)}
// humano
function man(t,{mood='ok',look=0}={}){const sk='#F2B58C',sh='#D9966B',ha='#33203A',c1='#7A3FF2',c2='#5A28C4',bk=((t+1.1)%2.7)<.1;
 let s=`<path d="M-230 1600V190Q-225 80 -90 62H90Q225 80 230 190V1600Z" fill="${c1}"/>`+ln('M-150 1600V265M150 1600V265',c2,12)+`<path d="M-100 58Q0 190 100 58Q60 20 0 20Q-60 20 -100 58Z" fill="${c2}"/>`+ln('M-34 118V190M34 118V178',W,8)+`<path d="M-46 -30H46V62Q0 112 -46 62Z" fill="${sh}"/>`;
 let h=ci(-126,-130,27,sk)+ci(126,-130,27,sk)+`<path d="M-124 -190Q-124 -290 0 -290Q124 -290 124 -190V-95Q118 26 0 30Q-118 26 -124 -95Z" fill="${sk}"/>`;
 h+=`<path d="M-134 -140Q-170 -260 -110 -300Q-90 -350 -30 -326Q20 -372 66 -326Q130 -330 132 -270Q164 -220 134 -140Q124 -200 96 -226Q40 -206 0 -230Q-50 -204 -96 -222Q-124 -200 -134 -140Z" fill="${ha}"/>`;
 const big={shock:1.35,grito:1.45}[mood]||1;
 for(const d of[-1,1]){const x=d*52;
  if(mood=='ko')h+=ln(`M${x-22} -158L${x+22} -114M${x+22} -158L${x-22} -114`,INK,12);
  else if(mood=='feliz')h+=ln(`M${x-22} -126Q${x} -160 ${x+22} -126`,INK,11);
  else if(bk&&big==1)h+=ln(`M${x-22} -134Q${x} -122 ${x+22} -134`,INK,9);
  else h+=el(x,-136,26*big,29*big,W)+ci(x+look*13,-134,big>1?11:16,INK);
  const by={ok:-186,feliz:-192,shock:-214,grito:-222,duda:-188,ko:-186,serio:-176}[mood],ti={ok:0,feliz:0,shock:-8,grito:-14,duda:d>0?-16:8,ko:-10,serio:13}[mood];
  h+=ln(`M${x-28*d} ${by+ti}Q${x} ${by-9} ${x+28*d} ${by-ti*.4}`,ha,13)}
 h+=ln('M-4 -118Q14 -92 -6 -86',sh,9);
 h+={feliz:`<path d="M-40 -50Q0 18 40 -50Z" fill="${W}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`,shock:el(0,-28,20,26,'#5A1420'),grito:el(0,-20,38,44+Math.sin(t*30)*4,'#5A1420')+el(0,8,24,13,RED),ko:ln('M-32 -30q11 -14 21 0t21 0t21 0',INK,9),serio:ln('M-28 -28Q0 -44 28 -28',INK,9),duda:ln('M-24 -30L24 -40',INK,9),ok:ln('M-26 -38Q2 -20 28 -38',INK,9)}[mood];
 return s+g(h,0,Math.sin(t*2.6)*4,1,Math.sin(t*1.7)*2.2+look*2)}
function dusk(t){let s=bg(OR)+rays(t,'#FF9147',540,900)+ci(540,900,400,'#FFC04A');
 s+='<path d="M0 1010Q270 930 540 985T1080 950V1920H0Z" fill="#8E2A3A"/>';
 for(let i=0;i<26;i++){const x=((i*47+t*26)%1180)-50,y=975+Math.sin(x/170)*18;s+=mini(t,i,x,y,.62);if(i%5==0)s+=ln(`M${x} ${y-10}V${y-120}`,AN,6)+`<path d="M${x} ${y-120}L${x+62} ${y-100+Math.sin(t*6+i)*5}L${x} ${y-76}Z" fill="${RED}"/>`}
 return s+'<path d="M0 1130Q300 1050 560 1110T1080 1080V1920H0Z" fill="#4A1530"/>'}
