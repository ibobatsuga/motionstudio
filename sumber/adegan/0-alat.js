// Alat gambar. Kanvas tiap adegan 400×500. c = palet gaya {g,h,k,a,b,d}, font {F,W}, dan c.L c.O c.K c.M
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const B=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const P=(d,f='none',s='none',w=2,e='')=>`<path d="${d}" fill="${f}" ${s=='none'?'':`stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`} ${e}/>`;
const E=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const G=(s,e='')=>`<g ${e}>${s}</g>`;
const R=i=>{const v=Math.sin(i*127.1+7)*43758.5453;return v-Math.floor(v)};
const at=(x,y,s,c='',r=0,z=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${z})"><g class="${c}">${s}</g></g>`;
const T=(s,x,y,z,f,ff,e='')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" font-family="${ff}" ${e}>${s}</text>`;
const mid='text-anchor="middle"',bold='font-weight="700"',op=v=>`opacity="${v}"`,sd='class="sd"';
const hx=h=>(h.length<5&&(h=h.replace(/\w/g,'$&$&')),[1,3,5]).map(i=>parseInt(h.slice(i,i+2),16));
const mx=(a,b,t)=>'#'+hx(a).map((v,i)=>Math.round(v+(hx(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
const dk=(a,t=.2)=>mx(a,'#000000',t),lt=(a,t=.2)=>mx(a,'#ffffff',t);
const pt=(r,t)=>(r*Math.cos(t)).toFixed(1)+' '+(r*Math.sin(t)).toFixed(1);
const pol=(n,r,o=-Math.PI/2)=>'M'+Array.from({length:n},(_,i)=>pt(r,o+i/n*2*Math.PI)).join('L')+'Z';
const star=(n,a,b)=>'M'+Array.from({length:n*2},(_,i)=>pt(i%2?b:a,i/n*Math.PI-Math.PI/2)).join('L')+'Z';
const gigi=(n,r,t=r*.16)=>'M'+Array.from({length:n},(_,i)=>[[-.32,0],[-.18,t],[.18,t],[.32,0]].map(([o,h])=>pt(r+h,(i+o)/n*2*Math.PI)).join('L')).join('L')+'Z';
const garis=(y,a,l,o=0)=>{let d=`M${-l+o} ${y}`;for(let x=-l+o;x<400+l;x+=l)d+=`q${l/4} ${-a} ${l/2} 0t${l/2} 0`;return d};
const ombak=(y,a,l,o=0,b=500)=>garis(y,a,l,o)+`V${b}H${-l+o}Z`;
const awan=(x,y,z,f,e='')=>`<g ${e}><path transform="translate(${x} ${y}) scale(${z})" d="M-46 14a18 18 0 0 1 4-35a26 26 0 0 1 48-9a22 22 0 0 1 34 18a14 14 0 0 1 4 26Z" fill="${f}"/></g>`;
const bintik=(n,f,y0=0,y1=500,r=1.6,s=0)=>N(n,i=>C((R(i+s)*400).toFixed(0),(y0+R(i+s+90)*(y1-y0)).toFixed(0),(r*(.5+R(i+s+50))).toFixed(1),f,i%5?'':'class="bl2"'));
// Isometrik: p=I(x0,y0,satuan), lalu bx(p, x,y,z, lebar,dalam,tinggi, warna) dan q(p,warna,[x,y,z]...)
const I=(X,Y,s)=>(x,y,z=0)=>(X+(x-y)*s*.866).toFixed(1)+' '+(Y+(x+y)*s*.5-z*s).toFixed(1);
const q=(p,f,...v)=>P('M'+v.map(a=>p(...a)).join('L')+'Z',f);
const bx=(p,x,y,z,w,d,h,t,l=dk(t,.14),r=dk(t,.3))=>q(p,t,[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h])+q(p,l,[x,y+d,z+h],[x+w,y+d,z+h],[x+w,y+d,z],[x,y+d,z])+q(p,r,[x+w,y,z+h],[x+w,y+d,z+h],[x+w,y+d,z],[x+w,y,z]);
const px=(rows,x,y,s,m)=>{const d={},n=v=>+v.toFixed(1);rows.forEach((r,j)=>{for(const k of r.matchAll(/(.)\1*/g)){const f=m[k[1]];if(f)d[f]=(d[f]||'')+`M${n(x+k.index*s)} ${n(y+j*s)}h${n(k[0].length*s+.4)}v${n(s+.4)}h${-n(k[0].length*s+.4)}Z`}});return Object.entries(d).map(([f,v])=>P(v,f)).join('')};
// Jendela: jk di sisi kiri (bidang y), jn di sisi kanan (bidang x). i kolom, j baris
const jk=(p,x,y,z,w,h,i,j,f)=>N(i*j,n=>{const a=n%i,b=n/i|0,X=x+(a+.22)*w/i,V=x+(a+.78)*w/i,Z=z+(b+.25)*h/j,U=z+(b+.75)*h/j;return q(p,f,[X,y,Z],[V,y,Z],[V,y,U],[X,y,U])});
const jn=(p,x,y,z,w,h,i,j,f)=>N(i*j,n=>{const a=n%i,b=n/i|0,X=y+(a+.22)*w/i,V=y+(a+.78)*w/i,Z=z+(b+.25)*h/j,U=z+(b+.75)*h/j;return q(p,f,[x,X,Z],[x,V,Z],[x,V,U],[x,X,U])});
// Siluet orang berdiri, tinggi ±61×s, kaki di (x,y)
const org=(x,y,s,f,k='')=>at(x,y,C(0,-52,9,f)+P('M-12 -40Q0 -46 12 -40L15 -14L9 -13L8 0H1.5V-14H-1.5V0H-8L-9 -13L-15 -14Z',f),k,0,s);
// A['Nama gaya']=[teks pembuka (*sorot*, | ganti baris), letak teks, gambar]
const A={};
let nomor=0;
const adegan=(s,teks,warna)=>{
  const [g,h,k,a,b,d]=s.pal,[hook,o,f]=A[s.name],u='z'+(++nomor);let def='',n=0;
  const stop=v=>v.map((x,i)=>{const [w,p=i/(v.length-1),t=1]=[].concat(x);return `<stop offset="${p}" stop-color="${w}"${t<1?` stop-opacity="${t}"`:''}/>`}).join('');
  const buat=(tag,isi)=>{const i=u+'_'+n++;def+=`<${tag.replace('#',`id="${i}"`)}>${isi}</${tag.split(' ')[0]}>`;return `url(#${i})`};
  const c={g,h,k,a:warna||a,b,d,F:`'${s.head}'`,W:`'${s.body}'`,
    L:(v,x=0,y=1)=>buat(`linearGradient # x1="0" y1="0" x2="${x}" y2="${y}"`,stop(v)),
    O:(v,x=.5,y=.5,r=.5)=>buat(`radialGradient # cx="${x}" cy="${y}" r="${r}"`,stop(v)),
    K:v=>`clip-path="${buat('clipPath #',v)}"`,
    M:(w,t,v,e='')=>buat(`pattern # width="${w}" height="${t}" patternUnits="userSpaceOnUse" ${e}`,v)};
  const w=v=>c[v]||v,aman=x=>x.replace(/[&<>"']/g,y=>'&#'+y.charCodeAt(0)+';');
  c.t=aman(teks||o.teks||hook.replace(/[*]/g,'').replace(/\|/g,' '));
  const t=teks?aman(teks):hook.replace(/\*(.+?)\*/g,'<b>$1</b>').replace(/\|/g,'<br>');
  const isi=f(c);
  const gaya=`left:${o.x??7}%;${o.b!=null?'bottom:'+o.b:'top:'+(o.y??6)}%;width:${o.w||86}%;font-family:'${o.f?s.body:s.head}',sans-serif;font-weight:${o.t||700};font-size:${o.z||12}cqw;line-height:${o.lh||1.06};color:${w(o.c||'k')};text-align:${o.al||'left'};--hc:${w(o.hc||o.c||'a')};--hb:${w(o.hb||'transparent')};${o.hb?'--pi:.14em;':''}--pb:${w(o.pb||'#ffffff')};${o.r?`rotate:${o.r}deg;`:''}${o.css||''}`;
  return `<span class="ad" aria-hidden="true" style="background:${w(o.bg||'g')}"><svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">${def?`<defs>${def}</defs>`:''}${isi}</svg>${o.tx?`<i class="tx ${o.tx}"></i>`:''}${hook?`<span class="hk ${o.p||''}" style="${gaya}"><span>${t}</span></span>`:''}</span>`};
