// Mesin video. Jalan di Web Worker: mp4-muxer, lalu berkas ini, lalu kode dari model di dalam __buat().
// Halaman mengirim {cmd:'cek'|'rekam'}, mesin membalas siap, cek, maju, jadi, atau galat.
let W,H,D,P,F,B,X,K,AMAN,__TB={},__uji=null,__T=[];
let FPS=30,__A=null; // __A: mesin air, hanya untuk gaya yang memakainya
const lim=x=>Math.max(0,Math.min(1,x)),mix=(a,b,k)=>a+(b-a)*k;
const io=x=>x<.5?4*x**3:1-(-2*x+2)**3/2,out=x=>1-(1-x)**4,back=x=>1+2.4*(x-1)**3+1.4*(x-1)**2,lurus=x=>x;
const p=(t,a,b,e=io)=>(typeof e=='string'?{io,out,back,lurus}[e]||io:e)(lim((t-a)/(b-a)));
const rand=i=>{const x=Math.sin(i*127.1+7)*43758.5453;return x-Math.floor(x)};
const angka=(n,d=0)=>n.toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d});
const __hex=h=>{h=h.replace('#','');if(h.length<5)h=h.replace(/./g,'$&$&');return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
const campur=(a,b,k)=>'#'+__hex(a).map((v,i)=>Math.round(mix(v,__hex(b)[i],lim(k))).toString(16).padStart(2,'0')).join('');
// Gambar sekelompok benda di (x,y), diputar r derajat, diperbesar z (angka atau [zx,zy]), tembus a
const taruh=(x,y,r,z,fn,a=1)=>{if(a<=0)return;X.save();X.translate(x,y);if(r)X.rotate(r*Math.PI/180);if(z!==1){const [p,q]=[].concat(z);X.scale(p||1e-4,(q??p)||1e-4)}X.globalAlpha*=lim(a);fn();X.restore()};
// o: f isi, s garis, w tebal, a tembus, bayang [geserY, blur, warna], x y r z posisi
const __cat=(q,o)=>{
  X.save();X.globalAlpha*=o.a??1;if(o.x||o.y)X.translate(o.x||0,o.y||0);if(o.r)X.rotate(o.r*Math.PI/180);if(o.z!=null)X.scale(o.z||1e-4,o.z||1e-4);
  X.lineCap=X.lineJoin='round';if(o.bayang){const [y,b,c]=o.bayang;X.shadowOffsetY=y;X.shadowBlur=b;X.shadowColor=c||'rgba(0,0,0,.3)'}
  if(o.f){X.fillStyle=o.f;X.fill(q);X.shadowColor='transparent'}
  if(o.s){X.strokeStyle=o.s;X.lineWidth=o.w||4;X.stroke(q)}X.restore()};
const __jl=new Map(),__jalur=d=>{if(d instanceof Path2D)return d;let q=__jl.get(d);if(!q){q=new Path2D(d);if(__jl.size>4000)__jl.clear();__jl.set(d,q)}return q};
const bentuk=(d,o={})=>__cat(__jalur(d),o);
const kotak=(x,y,w,h,r,f,o={})=>{if(w<=0||h<=0)return;const q=new Path2D();q.roundRect(x,y,w,h,Math.min(r||0,w/2,h/2));__cat(q,{f,...o})};
const bulat=(x,y,r,f,o={})=>{if(r<=0)return;const q=new Path2D();q.arc(x,y,r,0,7);__cat(q,{f,...o})};
const lonjong=(x,y,rx,ry,f,o={})=>{if(rx<=0||ry<=0)return;const q=new Path2D();q.ellipse(x,y,rx,ry,0,0,7);__cat(q,{f,...o})};
// Garis lewat titik-titik, j 0..1 bagian yang sudah tergambar. Mengembalikan ujungnya {x,y,r}
const garis=(v,j,o={})=>{
  const n=[];if(o.halus&&v.length>2)for(let i=0;i<v.length-1;i++){const a=v[i-1]||v[i],b=v[i],c=v[i+1],d=v[i+2]||c;for(let k=0;k<12;k++){const t=k/12,u=t*t,w=u*t;n.push([0,1].map(m=>.5*(2*b[m]+(c[m]-a[m])*t+(2*a[m]-5*b[m]+4*c[m]-d[m])*u+(3*b[m]-a[m]-3*c[m]+d[m])*w)))}}else n.push(...v);
  if(o.halus&&v.length>2)n.push(v[v.length-1]);
  const L=n.slice(1).map((b,i)=>Math.hypot(b[0]-n[i][0],b[1]-n[i][1])),T=L.reduce((a,b)=>a+b,0)*lim(j??1),q=new Path2D();let s=0,[x,y]=n[0],r=0;q.moveTo(x,y);
  for(let i=0;i<L.length&&s<T;i++){const k=Math.min(1,(T-s)/(L[i]||1));r=Math.atan2(n[i+1][1]-n[i][1],n[i+1][0]-n[i][0])*180/Math.PI;x=mix(n[i][0],n[i+1][0],k);y=mix(n[i][1],n[i+1][1],k);q.lineTo(x,y);s+=L[i]}
  if(T>0)__cat(q,{s:'#fff',...o,f:null});return {x,y,r}};
const gradasi=(x0,y0,x1,y1,c)=>{const g=X.createLinearGradient(x0,y0,x1,y1);c.forEach((v,i)=>g.addColorStop(i/(c.length-1),v));return g};
const pendar=(x,y,r,c,a=1)=>{if(r<=0||a<=0)return;const g=X.createRadialGradient(x,y,0,x,y,r),[q,w,e]=__hex(c);g.addColorStop(0,c);g.addColorStop(1,`rgba(${q},${w},${e},0)`);X.save();X.globalAlpha*=lim(a);X.fillStyle=g;X.fillRect(x-r,y-r,r*2,r*2);X.restore()};
// Tekstur butir di seluruh layar, k 0..1
let __bt;const butir=(k=.12)=>{
  if(!__bt){__bt=new OffscreenCanvas(256,256);const c=__bt.getContext('2d'),d=c.createImageData(256,256);for(let i=0;i<65536;i++){const v=rand(i)*255|0;d.data.set([v,v,v,255],i*4)}c.putImageData(d,0,0)}
  X.save();X.setTransform(1,0,0,1,0,0);X.globalAlpha=k;X.globalCompositeOperation='overlay';X.fillStyle=X.createPattern(__bt,'repeat');X.fillRect(0,0,W,H);X.restore()};
// Teks dengan bungkus baris dan ukuran otomatis. Masuk di detik a, keluar di detik b (0 = tetap)
const __bk=new Map();
const teks=(s,x,y,z,t,a=0,b=0,o={})=>{
  s=String(s);const i=p(t,a,a+(o.lama||.5),lurus),q=b?p(t,b,b+.3,v=>v*v):0;if(!s.trim()||t<a||i<=0||q>=1)return null;
  const ra=o.r||'tengah',fm=o.f||F,tb=o.w||__TB[fm]||700,[L,,R]=AMAN,mk=Math.max(80,o.l||(ra=='kiri'?R-x:ra=='kanan'?x-L:2*Math.min(x-L,R-x))),n=o.baris||3,h=u=>`${o.miring?'italic ':''}${tb} ${u}px "${fm}"`,kc=[s,z,mk,n,h(0)].join('|');
  X.save();X.globalAlpha*=o.a??1;X.textBaseline='alphabetic';X.textAlign='left';
  let m=__bk.get(kc);if(!m){let u=z,v;for(;;){X.font=h(u);v=[];for(const g of s.split('\n')){let c='';for(const k of g.split(' ')){const e=c?c+' '+k:k;if(c&&X.measureText(e).width>mk){v.push(c);c=k}else c=e}v.push(c)}if(v.length<=Math.max(n,s.split('\n').length)&&v.every(k=>X.measureText(k).width<=mk)||u<24)break;u*=.95}
    m={u,v,w:v.map(k=>X.measureText(k).width)};if(__bk.size>3000)__bk.clear();__bk.set(kc,m)}
  const {u,v,w}=m,lh=u*(o.lh||1.1),lb=Math.max(...w),x0=ra=='kiri'?x:ra=='kanan'?x-lb:x-lb/2,y0=y-u*.78,tg=(v.length-1)*lh+u,gy=o.masuk||'naik',e=out(i);
  X.font=h(u);X.globalAlpha*=(gy=='ketik'||gy=='langsung'?1:lim(e*1.2))*(1-q);
  const cx=x0+lb/2,cy=y0+tg/2;
  if(gy=='pop'){const k=mix(.6,1,back(i));X.translate(cx,cy);X.scale(k,k);X.translate(-cx,-cy)}
  else if(gy=='naik')X.translate(0,(1-e)*u*.6-q*u*.4);else if(gy=='geser')X.translate((e-1)*u*1.2,0);
  if(o.latar){const d=o.latar.pad??u*.35;kotak(x0-d,y0-d*.7,lb+d*2,tg+d*1.4,o.latar.r??u*.2,o.latar.c)}
  const wr=o.c||P[2];
  if(__uji&&X.globalAlpha>.5&&i>.7){const M=X.getTransform(),A=[[x0,y0],[x0+lb,y0],[x0+lb,y0+tg],[x0,y0+tg]].map(([a,b])=>[M.a*a+M.c*b+M.e,M.b*a+M.d*b+M.f]),U=A.map(v=>v[0]),V=A.map(v=>v[1]);
    __uji({s,label:!!o.label,c:wr,tepi:!!o.garis,px:u*Math.hypot(M.c,M.d),k:[Math.min(...U),Math.min(...V),Math.max(...U),Math.max(...V)]})}
  let sisa=gy=='ketik'?Math.ceil(s.length*i):1e9;X.fillStyle=wr;X.lineJoin='round';
  v.forEach((g,j)=>{if(sisa<=0)return;const c=g.slice(0,sisa),gx=ra=='kiri'?x:ra=='kanan'?x-w[j]:x-w[j]/2,yy=y+j*lh;sisa-=g.length+1;
    if(o.bayang){const [oy,bl,bc]=o.bayang;X.shadowOffsetY=oy;X.shadowBlur=bl;X.shadowColor=bc||'rgba(0,0,0,.4)'}
    if(o.garis){X.strokeStyle=o.garis.c;X.lineWidth=o.garis.w||u*.14;X.strokeText(c,gx,yy);X.shadowColor='transparent'}
    X.fillText(c,gx,yy);X.shadowColor='transparent'});
  X.restore();if(__uji)for(const v of __T)if(!v.cap&&v.s==s)v.cap=__intip(v.k);return {x0,y0,x1:x0+lb,y1:y0+tg,z:u}};

let __K,__V,__k1;
// Warna 24×6 petak di kotak teks, untuk tahu apakah teks tertimpa benda sesudahnya
const __intip=([a,b,d,e])=>{const x=Math.max(0,a),y=Math.max(0,b),w=Math.min(W,d)-x,h=Math.min(H,e)-y;if(w<3||h<3)return null;__k1||=new OffscreenCanvas(24,6).getContext('2d',{willReadFrequently:true});__k1.imageSmoothingQuality='high';__k1.drawImage(__K,x,y,w,h,0,0,24,6);const q=__k1.getImageData(0,0,24,6).data,l=[];for(let i=0;i<576;i+=4)l.push([q[i],q[i+1],q[i+2]]);return l};
const __kirim=(o,t=[])=>self.postMessage(o,t);
// Alat sutradara. ancang: mundur dulu, melesat, lalu meluncur berhenti. susul: ayunan bagian lepas yang tertinggal dari gerak itu
const ancang=(t,a,b,besar=.12)=>{const u=lim((t-a)/(b-a)),w=.36;if(u<w){const x=u/w;return -besar*x*x*(3-2*x)}const x=(u-w)/(1-w);return mix(-besar,1,1-(1-x**1.4)**3.2)};
const susul=(t,a,b,{ayun=1.6,redam=.22}={})=>{const w=2*Math.PI*ayun,wd=w*Math.sqrt(1-redam*redam),L=Math.min(4,4.2/(redam*w));if(t<=a||t>=b+L)return 0;let s=0,n=0;for(let i=0;i<48;i++){const x=(i+.5)/48*L,y=Math.exp(-redam*w*x)*Math.sin(wd*x);s+=ancang(t-x,a,b)*y;n+=y}return s/n-ancang(t,a,b)};
const kamera=(...a)=>__A?.kamera(...a),fokus=(...a)=>__A?.fokus(...a);
const __lukis=(t,rekam)=>{if(__A){__A.lukis(t,__V.draw,rekam?1/FPS:0);if(!rekam)__A.salin();return}X.reset();X.fillStyle=P[0];X.fillRect(0,0,W,H);__V.draw(t)};
const __baris=e=>{const s=String(e?.stack||''),m=s.match(/:(\d+):(\d+)/),b=__A&&[...s.matchAll(/:(\d+):\d+/g)].find(v=>+v[1]>__AWAL);return b?+b[1]-__AWAL:m?+m[1]-__AWAL:0};
const __siap=async o=>{
  ({W,H,D,P,F,B,K,AMAN}=o);__TB=o.TB;__K=new OffscreenCanvas(W,H);X=__K.getContext('2d',{alpha:false,willReadFrequently:o.cmd=='cek'});
  if(o.air){AIR.nyala(o.rupa);__A=AIR}
  // Font: hanya potongan huruf yang dipakai
  await Promise.all(o.huruf.map(async f=>{try{const q=new FontFace(f.n,f.s,{weight:f.w,style:f.g,unicodeRange:f.u||'U+0-10FFFF'});self.fonts.add(await q.load())}catch{}}));
  try{__V=__buat();if(typeof __V?.draw!='function')throw Error('fungsi draw(t) tidak ada')}catch(e){throw {jenis:'kode',pesan:String(e?.message||e),baris:__baris(e)}}
};
const __lum=([r,g,b])=>{const f=v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4;return .2126*f(r)+.7152*f(g)+.0722*f(b)};
// Periksa tiap 1/8 detik seperti render.mjs --qa, lalu susun lembar contoh frame
// Judul di mesin air: cari benda (burung, buih, ranting) di belakang teks. Langit polos berubah pelan, benda berubah tajam
let __k2;const __belakang=(v,t,catat)=>{if(v.label||v.tepi||v.px<.07*Math.min(W,H))return;const [a,b,d,e]=v.k,w=96,h=36;__k2||=new OffscreenCanvas(w,h).getContext('2d',{willReadFrequently:true});__k2.drawImage(__K,a,b,d-a,e-b,0,0,w,h);const q=__k2.getImageData(0,0,w,h).data,l=Array.from({length:w*h},(_,i)=>q[i*4]*.3+q[i*4+1]*.59+q[i*4+2]*.11);let n=0,kx=4,ky=3;
  // Bahan bertekstur kasar (setik, manik, ubin): ratakan dulu selebar teksturnya supaya bahan itu sendiri tidak terbaca sebagai benda
  if(__A.kasar){const rx=Math.ceil(__A.kasar/(d-a)*w),ry=Math.ceil(__A.kasar/(e-b)*h),u=(n,m,s,r)=>{for(let k=0;k<n;k++){const v=Array.from({length:m},(_,i)=>l[s(k,i)]);for(let i=0;i<m;i++){let j=0,z=0;for(let e=Math.max(0,i-r);e<=Math.min(m-1,i+r);e++){j+=v[e];z++}l[s(k,i)]=j/z}}};u(h,w,(k,i)=>k*w+i,rx);u(w,h,(k,i)=>i*w+k,ry);kx=Math.min(30,4+2*rx);ky=Math.min(12,3+ry)}
  for(let y=ky;y<h-ky;y++)for(let x=kx;x<w-kx;x++){const i=y*w+x,r=(l[i-kx]+l[i+kx]+l[i-ky*w]+l[i+ky*w])/4;if(Math.abs(l[i]-r)>26)n++}if(n>w*h*.008)catat('ada benda di belakang judul, pindahkan bendanya',v.s,t)};
const __cek=async o=>{
  __A?.skala(.5);
  const temuan=new Map(),catat=(j,s,t)=>{const k=j+(s?': "'+s.slice(0,60)+'"':''),v=temuan.get(k);v?v.push(t):temuan.set(k,[t])};
  const kc=new OffscreenCanvas(36,64),c=kc.getContext('2d',{willReadFrequently:true}),k1=new OffscreenCanvas(8,4),c1=k1.getContext('2d',{willReadFrequently:true}),lama=new Map();
  const [L,T,R,S]=AMAN,J=.125;let lalu,diam=0,sepi=0;const ubah=[];
  for(let t=0;t<D-.01;t+=J){if(t%1==0)__kirim({maju:t/D});
    __T=[];__uji=v=>{const [a,b,d,e]=v.k,x=Math.max(0,a),y=Math.max(0,b),w=Math.min(W,d)-x,h=Math.min(H,e)-y;if(w>2&&h>2&&!v.tepi){c1.drawImage(__K,x,y,w,h,0,0,8,4);const q=c1.getImageData(0,0,8,4).data,l=[];for(let i=0;i<128;i+=4)l.push(__lum([q[i],q[i+1],q[i+2]]));const m=l.sort((a,b)=>a-b)[16];
      if(/^#/.test(v.c)){const z=__lum(__hex(v.c)),r=(Math.max(z,m)+.05)/(Math.min(z,m)+.05);if(r<2.6)catat('teks kurang kontras dengan latarnya',v.s,t)}}if(__A)__belakang(v,t,catat);__T.push(v)};
    try{__lukis(t)}catch(e){throw {jenis:'kode',pesan:`${e?.message||e} (saat t=${t})`,baris:__baris(e)}}
    __uji=null;
    for(const v of __T){const z=v.cap&&__intip(v.k);if(z&&z.filter((q,i)=>Math.max(...q.map((x,j)=>Math.abs(x-v.cap[i][j])))>45).length>2)catat('teks tertutup benda yang digambar sesudahnya',v.s,t)}
    const isi=__T.filter(v=>!v.label);
    for(const v of __T){const [a,b,d,e]=v.k;
      if(a<-2||b<-2||d>W+2||e>H+2)catat('teks terpotong tepi layar',v.s,t);else if(!v.label&&(a<L-8||d>R+8||b<T-8||e>S+8))catat('teks di luar zona aman',v.s,t);
      if(v.px<(v.label?26:38)*Math.min(W,H)/1080)catat('teks terlalu kecil ('+Math.round(v.px)+' px)',v.s,t)}
    __T.forEach((v,i)=>__T.slice(i+1).forEach(w=>{if(v.s==w.s)return;const a=Math.min(v.k[2],w.k[2])-Math.max(v.k[0],w.k[0]),b=Math.min(v.k[3],w.k[3])-Math.max(v.k[1],w.k[1]);if(a>6&&b>6&&a*b>.06*Math.min(...[v,w].map(({k})=>(k[2]-k[0])*(k[3]-k[1]))))catat('teks bertabrakan',v.s.slice(0,28)+'" dan "'+w.s.slice(0,28),t)}));
    for(const s of new Set(isi.map(v=>v.s)))lama.set(s,(lama.get(s)||0)+J);
    sepi=isi.length?0:sepi+J;if(sepi>=1.5)catat('layar tanpa teks lebih dari 1 detik','',t);if(t==.75&&!isi.length)catat('pembuka belum punya teks di detik 0,75','',t);
    c.drawImage(__K,0,0,36,64);const q=c.getImageData(0,0,36,64).data;let s=0,u=0,b=0;for(let i=0;i<q.length;i+=4){const g=(q[i]+q[i+1]+q[i+2])/3;s+=g;u+=g*g;if(lalu)b+=Math.abs(q[i]-lalu[i])+Math.abs(q[i+1]-lalu[i+1])+Math.abs(q[i+2]-lalu[i+2])}
    const n=q.length/4;if(Math.sqrt(Math.max(0,u/n-(s/n)**2))<3)catat('layar hampir kosong','',t);
    if(lalu)ubah.push(b/n);diam=lalu&&b/n<.12?diam+J:0;if(diam>=1.5&&t<D-3)catat('gambar tidak bergerak lebih dari 1,5 detik','',t);lalu=q;
  }
  // Mesin air: cari pergantian adegan yang patah, yaitu perubahan besar yang terjadi di satu bingkai saja
  if(__A){const cuplik=t=>{__lukis(t);c.drawImage(__K,0,0,36,64);return c.getImageData(0,0,36,64).data},beda=(a,b)=>{let s=0;for(let i=0;i<a.length;i+=4)s+=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);return s/a.length*4};
    for(let i=0;i<ubah.length;i++){const s=[ubah[i-1],ubah[i+1]].filter(v=>v!=null),b=ubah[i];if(b<(__A.patah||14)||b<2.2*Math.min(...s))continue;__kirim({maju:1});let a=i*J,e=a+J,A=cuplik(a),E=cuplik(e);const penuh=beda(A,E);while(e-a>.02){const m=(a+e)/2,M=cuplik(m);if(beda(A,M)>beda(M,E)){e=m;E=M}else{a=m;A=M}}const d=__A.langkah?1/__A.langkah:e-a,s1=Math.max(beda(cuplik(a-d),A),beda(E,cuplik(e+d)));if(beda(A,E)>Math.max(.6*penuh,3*s1+4))catat('adegan berganti mendadak tanpa peralihan','',Math.round(e*100)/100)}}
  for(const [s,d] of lama){const n=s.split(/\s+/).length;if(d<.3*n+.3)catat(`teks hanya terbaca ${d} detik untuk ${n} kata`,s,0)}
  // Lembar contoh: 12 frame
  const n=12,kol=W>H?3:W==H?4:6,br=n/kol,lw=Math.round(W>H?560:W==H?400:300),lh=Math.round(lw*H/W),g=new OffscreenCanvas(kol*lw,br*(lh+34)),G=g.getContext('2d');G.fillStyle='#fff';G.fillRect(0,0,g.width,g.height);
  for(let i=0;i<n;i++){const t=i==n-1?D-.1:(i+.35)*D/n;__lukis(t);const x=(i%kol)*lw,y=(i/kol|0)*(lh+34);G.drawImage(__K,x+3,y+34,lw-6,lh-6);G.fillStyle='#000';G.font='700 24px sans-serif';G.fillText('t='+t.toFixed(1),x+8,y+26)}
  return {temuan:[...temuan].map(([k,v])=>k+(v[0]||v.length>1?` (detik ${v[0]}${v.length>1?'–'+v[v.length-1]:''})`:'')),lembar:await g.convertToBlob({type:'image/jpeg',quality:.85})};
};
// Suara: satu saluran 48 kHz. AAC diputar di semua perangkat, Opus cadangannya
const __setelanSuara=async()=>{if(!self.AudioEncoder)return null;for(const [codec,c] of [['aac','mp4a.40.2'],['opus','opus']]){const q={codec:c,sampleRate:48000,numberOfChannels:1,bitrate:128000};if((await AudioEncoder.isConfigSupported(q).catch(()=>0))?.supported)return {codec,q}}return null};
const __rekamSuara=async(pcm,q,mx)=>{let rusak;const en=new AudioEncoder({output:(c,m)=>mx.addAudioChunk(c,m),error:e=>rusak=e});en.configure(q);
  for(let i=0;i<pcm.length;i+=4800){const data=pcm.subarray(i,i+4800),a=new AudioData({format:'f32-planar',sampleRate:48000,numberOfFrames:data.length,numberOfChannels:1,timestamp:Math.round(i*1e6/48000),data});en.encode(a);a.close()}
  await en.flush();en.close();if(rusak)throw {jenis:'alat',pesan:'Perekam suara berhenti: '+rusak.message}};
const __rekam=async pcm=>{
  // Mesin air merekam 60 fps. Di perangkat lambat kembali ke 30 fps
  const KV=__A?__A.c:__K;if(__A){__A.skala(1);const kecil=async()=>(await createImageBitmap(KV,{resizeWidth:8,resizeHeight:8})).close();let a=0;for(let i=0;i<8;i++){__lukis(D*(i+.4)/8,1);await kecil();const b=performance.now();__lukis(D*(i+.4)/8,1);await kecil();a+=performance.now()-b}FPS=__A.langkah?2*__A.langkah:a/8*D*60>24e4?30:60;__kirim({maju:0})}
  const dasar={width:W,height:H,bitrate:W*H*(FPS>30?6.4:4.6)|0,framerate:FPS,latencyMode:'quality'};let cfg,jn;
  for(const [c,m] of [['avc1.640033','avc'],['avc1.640028','avc'],['avc1.4d0028','avc'],['avc1.42e028','avc'],['vp09.00.41.08','vp9']]){const q={...dasar,codec:c,...(m=='avc'&&{avc:{format:'avc'}})};if((await VideoEncoder.isConfigSupported(q).catch(()=>0))?.supported){cfg=q;jn=m;break}}
  if(!cfg)throw {jenis:'alat',pesan:'Peramban ini tidak punya perekam MP4.'};
  const su=pcm&&await __setelanSuara();
  const mx=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:jn,width:W,height:H,frameRate:FPS},...(su&&{audio:{codec:su.codec,numberOfChannels:1,sampleRate:48000}}),fastStart:'in-memory'});let rusak;
  const en=new VideoEncoder({output:(c,m)=>mx.addVideoChunk(c,m),error:e=>rusak=e});en.configure(cfg);if(su)await __rekamSuara(pcm,su.q,mx);
  // Gaya stop motion: dua bingkai per langkah, yang kedua salinan yang pertama
  const n=Math.round(D*FPS),ganda=__A?.langkah;let dulu;
  for(let i=0;i<n;i++){
    if(!ganda||i%2==0)try{__lukis(i/FPS,1)}catch(e){throw {jenis:'kode',pesan:`${e?.message||e} (saat t=${(i/FPS).toFixed(2)})`,baris:__baris(e)}}
    const f=new VideoFrame(ganda&&i%2?dulu:KV,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});en.encode(f,{keyFrame:i%60==0});if(ganda){dulu?.close();dulu=f}else f.close();
    if(i%4==0){const b=await createImageBitmap(KV,{resizeWidth:Math.round(W/3),resizeHeight:Math.round(H/3)});__kirim({maju:i/n,b},[b])}
    while(en.encodeQueueSize>6&&!rusak)await new Promise(r=>setTimeout(r,4));
    if(rusak)throw {jenis:'alat',pesan:'Perekam berhenti: '+rusak.message};
  }
  dulu?.close();await en.flush();en.close();mx.finalize();const {buffer}=mx.target;__kirim({jadi:buffer,jn,bisu:!!pcm&&!su},[buffer]);
};
self.onmessage=async({data:o})=>{try{
  await __siap(o);if(o.cmd=='cek')__kirim({cek:await __cek(o)});else await __rekam(o.pcm);
}catch(e){__kirim({galat:e?.pesan?e:{jenis:'alat',pesan:String(e?.message||e)}})}};
