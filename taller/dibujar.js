// Subtítulos y dibujo de cada fotograma. No hace falta tocarlo.
function cap(t){for(let i=0;i<L.length;i++){const l=L[i],c=C[i];for(let j=0;j<c.length;j++){const e=c[j+1]??l.ws.length,a=l.w[c[j]]-.05,b=e<l.ws.length?l.w[e]-.05:l.b+.12;if(t>=a&&t<b){
 const wr=[];let li=[],n=0;for(let k=c[j];k<e;k++){const w=l.ws[k];if(n+w.length>15&&li.length){wr.push(li);li=[];n=0}li.push(k);n+=w.length+1}wr.push(li);
 return g(wr.map((x,q)=>`<text x="0" y="${q*100}" text-anchor="middle" font-size="88" stroke="${INK}" stroke-width="22" paint-order="stroke" stroke-linejoin="round" letter-spacing="-1">`+x.map(k=>`<tspan fill="${t>=l.w[k]-.04&&t<(l.w[k+1]??l.b)-.04?YE:W}">${l.ws[k].toUpperCase()}</tspan>`).join(' ')+'</text>').join(''),540,1400,mix(.82,1,back(P(t,a,.14))))}}}return''}
function draw(t){let i=S.length-1;while(t<S[i][0])i--;const q=P(t,S[i][0],.26);let s='';
 if(i&&!(typeof CORTE!='undefined'&&CORTE.includes(i))&&q<1)s+=S[i-1][1](S[i][0]-.001)+`<clipPath id="wp"><circle cx="540" cy="800" r="${io(q)*1400}"/></clipPath><g clip-path="url(#wp)">${S[i][1](t)}</g>`;else s+=S[i][1](t);
 const f=SRC.find(x=>t>=x[0]&&t<x[1]);
 document.getElementById('r').innerHTML=`<svg width="1080" height="1920" viewBox="0 0 1080 1920">${typeof DEFS=='undefined'?'':DEFS}${s}${typeof hud=='function'?hud(t):''}${cap(t)}${f?tx(f[2],540,1590,32,W,`stroke="${INK}" stroke-width="9" paint-order="stroke" font-weight="700"`):''}</svg>`}
const SC=S.map(x=>x[0]);
