// ---------- Kaca, keramik, rajut, manik, mosaik, tanah liat. Lanjutan rupa-kertas.js ----------
// jm = bahan: 0 kaca patri, 1 keramik, 2 rajut, 3 manik, 4 mosaik, 5 tanah liat, 6 benda halus berkilap, 7 wol halus, 8 huruf polos
const GB=GK+`uniform float jm,tk;vec2 cF;float cI,cB;
vec2 H2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
vec4 vor(vec2 p,float s,float j){vec2 u=p/s,i=floor(u),f=u-i,mr=vec2(0.),mg=vec2(0.);float d=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),r=g+mix(vec2(.5),H2(i+g),j)-f;float l=dot(r,r);if(l<d){d=l;mr=r;mg=g;}}
  for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=mg+vec2(x,y),r=g+mix(vec2(.5),H2(i+g),j)-f,q=r-mr;if(dot(q,q)>1e-4)b=min(b,dot(.5*(mr+r),normalize(q)));}return vec4((f+mr+i)*s,b*s,H1(dot(i+mg,vec2(1.31,7.77))));}
// Titik tempat warna diambil: pusat tusukan, manik, atau keping
vec2 pusat(vec2 v){if(jm>1.5&&jm<2.5){float u=v.x/18.,i=floor(u),f=u-i-.5,y=v.y/15.-(.5-abs(f))*2.,j=floor(y);cF=vec2(f,y-j-.5);cI=H1(i*1.7+j*31.3);return vec2((i+.5)*18.,(j+1.)*15.);}
  if(jm>2.5&&jm<3.5){vec2 i=floor(v/18.);cF=v/18.-i-.5;cI=H1(dot(i,vec2(1.7,31.3)));return (i+.5)*18.;}
  if(jm>3.5&&jm<4.5){vec4 q=vor(v,23.,.40);cB=q.z;cI=q.w;cF=(v-q.xy)/23.;return q.xy;}return v;}
float gel(vec2 v,float id){float a=id*6.28;vec2 d=vec2(cos(a),sin(a)),n=vec2(-d.y,d.x);v+=hl(v/900.)*110.;return (nz(vec2(dot(v,d)/1300.,dot(v,n)/240.)+id*3.).g-.5)*1.5+(nz(v/330.+id).r-.5)*.7;}
float sjb=.42;
float sj(vec2 v){vec2 u=v/210.,i=floor(u);float s=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=i+vec2(x,y),h=H2(g+3.7);if(h.x<sjb)continue;vec2 d=(u-g-.2-.6*H2(g))*210.;float a=h.y*6.28;d=mat2(cos(a),sin(a),-sin(a),cos(a))*d;d.y*=.74;s+=smoothstep(64.,30.,length(d))*sin(length(d+vec2(5.,17.))*1.02+(nz(v/260.).r-.5)*11.);}return s;}
float bj(vec2 v){return nz(v/560.).r*1.25+nz(v/250.+.3).r*.34;}
// Warna bahan di titik v (px). S = letak di layar, untuk kilau yang berjalan
vec3 poles(vec3 c,vec2 v,vec2 S){
  if(jm<.5){float mn=min(c.r,min(c.g,c.b)),mx=max(c.r,max(c.g,c.b));vec3 hu=floor((c-mn)/max(mx-mn,.02)+.5);float g=gel(v,dot(hu,vec3(.137,.291,.473)));c*=.98+.62*g;c+=c*.55*smoothstep(.25,.75,g);float b=smoothstep(.735,.775,nz(v/190.+.2).g);return c*(1.+.35*b);}
  if(jm<1.5){float s=nz(v/330.).a*.55+nz(v/170.+.4).a*.45;c*=1.+gr(v)*.10+(nz(v/700.).r-.5)*.16;return mix(c,c*vec3(.40,.31,.25),smoothstep(.63,.69,s)*.75);}
  if(jm<2.5){float a=abs(cF.x),s=pow(max(cos(cF.y*2.9),0.),.7)*(.50+.50*smoothstep(0.,.13,a)*smoothstep(.5,.37,a));float w=sin((a*18.*1.35+cF.y*15.*.55)*2.05)*.5+sin((a*18.*.6-cF.y*15.*1.3)*1.7+cI*6.)*.25;c*=(.42+.68*s)*(1.+.12*w*s)*(.94+.12*cI)*(1.+(nz(v/640.).r-.5)*.14);return c+(1.-c)*.10*smoothstep(.75,1.,s)*(.6+.4*cF.x*-2.);}
  if(jm<3.5){vec2 f=cF/.49;float r=length(f);vec3 n=vec3(f,sqrt(max(1.-r*r,0.)));float l=dot(n,normalize(vec3(-.45,-.62,.64)));vec3 k=c*(.30+.78*max(l,0.))*(.92+.16*cI)+c*(.16+.8*c)*.42*smoothstep(-.1,-.75,l)*smoothstep(1.05,.75,r);k+=.80*smoothstep(.135,.065,length(cF-vec2(-.155,-.175)))+.16*smoothstep(.10,.03,length(cF-vec2(.20,.24)));return mix(c*.10+vec3(.018),k,smoothstep(1.02,.92,r));}
  if(jm<4.5){float e=min(cB,8.);vec3 k=c*(.80+.34*cI)*(1.+(nz(v/210.).g-.5)*.28);float l=dot(normalize(cF+1e-4),normalize(vec2(-.5,-.8)));k*=1.+smoothstep(6.,1.6,cB)*l*.34;k+=.50*smoothstep(.93,1.,sin(cI*41.+S.x*.0031+S.y*.0047+tk*.06))*smoothstep(2.,5.,cB)*(.35+.65*smoothstep(.2,-.3,cF.x+cF.y));vec3 g=mix(vec3(.90,.85,.74),c,.22)*(.74+.2*nz(v/90.).a);return mix(g,k,smoothstep(1.2,2.2,cB));}
  if(jm<5.5){vec2 q=v,d=vec2(7.,10.),bo=vec2(sin(floor(tk*.34)*2.4),cos(floor(tk*.34)*1.7))*1.1;float h=bj(q+bo)-bj(q+bo+d);c*=1.+h*1.25+sj(q)*.060+gr(q)*.045;return c+(1.-c)*.13*smoothstep(.03,.12,h);}
  if(jm<6.5)return c*(1.+gr(v)*.05);
  if(jm<7.5)return c*(1.+bulu(v)*.42);
  return c;}
`;
Object.assign(SUMBER,{
// Latar dari bahan gaya
dasar:[VPENUH,GB+`in vec2 P;out vec4 o;uniform vec3 a,b,c,wb;uniform vec2 C;uniform float t,m,ny;
vec3 G(vec2 q){float y=q.y/R.y+(nz(q/1900.).r-.5)*.07;vec3 k=mix(a,b,smoothstep(0.,m,y));return mix(k,c,smoothstep(m,1.,y));}
void main(){vec2 z=P/R-.5;vec3 k;float e=1.06-.34*pow(dot(z,z)*1.7,1.25);
  if(jm<.5){vec2 d=P-C+(vec2(nz(P/760.).r,nz(P/760.+.4).r)-.5)*130.;float S=max(R.x,R.y*.62),r=length(d)+1.,a0=atan(d.y,d.x)/6.28318+.5,u=pow(r/S,.70)*5.4,i=floor(u),f=u-i,n=i<1.?8.:i<3.?14.:i<5.?22.:30.,w=a0*n+H1(i*3.1)*.9,j=mod(floor(w),n),g=fract(w),id=H1(i*17.3+j*3.71),id2=H1(i*5.1+j*9.3+2.);
    float dr=min(f,1.-f)/(5.4*.70*pow(r/S,-.30)/S),da=min(g,1.-g)/n*6.28318*r,ld=min(dr,da);vec2 ce=C+normalize(d)*min(r,S*1.4);k=G(ce)*(.72+.46*id);k=mix(k,k.gbr*1.12,(id2-.4)*.26);k=poles(k,P+id*700.,P);
    float on=smoothstep(0.,.16,ny*1.35-r/(S*1.9)-id2*.18);k*=mix(.16,1.,on)*(1.+.16*sin(r*.0052-t*1.0+id*5.)*on)+.5*on*(1.-smoothstep(0.,.30,ny*1.35-r/(S*1.9)-id2*.18))*step(ny,.999);k*=1.+.75*exp(-r/(S*.42));k*=.70+.30*smoothstep(0.,16.,ld);
    vec3 pb=vec3(.050,.046,.075)+vec3(.20,.19,.26)*smoothstep(2.4,.4,ld);k=mix(pb,k,smoothstep(4.3,5.6,ld));}
  else if(jm<1.5){vec2 d=vec2(5.,7.);float h=nz(P/1500.).r-nz((P+d)/1500.).r+(nz(P/vec2(1400.,420.)).g-nz((P+d)/vec2(1400.,420.)).g)*.16;k=G(P)*(1.+h*1.3+gr(P)*.06);vec2 q=mat2(.95,-.31,.31,.95)*(P-C)/vec2(R.x*.62,R.y*.46),w=abs(q);float ca=smoothstep(.56,.36,w.x)*smoothstep(.56,.36,w.y)*(1.-.55*smoothstep(.07,.03,w.x))*(1.-.55*smoothstep(.05,.02,abs(w.y-.17)));ca*=.75+.5*nz(P/820.+vec2(t*.010,t*.006)).r;k*=.93+.17*ca;}
  else if(jm<3.5&&jm>2.5){vec2 s=pusat(P);float y=s.y/R.y+(nz(s/900.).r-.5)*.10+(cI-.5)*.16;vec3 q=y<m*.55?a:y<m*1.25?b:c;k=poles(q*(.92+.16*H1(cI*91.)),P,P);}
  else{vec2 s=pusat(P);sjb=.80;k=poles(G(s),P,P);if(jm>4.5)k*=.97+.06*nz(P/1200.).r;}
  o=vec4(k*e,1);}`],
// Benda 2D menjadi bahan gaya ini
lekat:[SUMBER.guntingan[0],GB+`in vec2 P;out vec4 o;uniform sampler2D G;uniform vec4 m;uniform vec2 q0,z;uniform float al,bk,tt,tg,gel0,lod,sk;uniform vec3 wb;
vec2 L(vec2 p){vec2 d=p-q0;return vec2(m.w*d.x-m.z*d.y,m.x*d.y-m.y*d.x)/(m.x*m.w-m.z*m.y);}
vec2 Bk(vec2 l){return q0+vec2(m.x*l.x+m.z*l.y,m.y*l.x+m.w*l.y);}
vec4 S(vec2 p,float l){vec2 u=L(p)/z+.5,b=step(vec2(0.),u)*step(u,vec2(1.));float w=b.x*b.y;if(bk<1.)w*=smoothstep(0.,.05,bk*1.1-u.x-.05*nz(u*.9).g);if(tt>0.)w*=smoothstep(0.,.05,u.x-tt*1.1+.05*nz(u*.9).g);return textureLod(G,vec2(u.x,1.-u.y),max(l,0.))*w;}
vec2 gd(float r){vec2 g=vec2(0.);for(int i=0;i<8;i++){float a=float(i)*.7854+.2;vec2 d=vec2(cos(a),sin(a));g+=d*S(P+d*r,lod+log2(max(r*.55,1.))).a;}return g*.25;}
void main(){vec2 v=L(P)*sk;float by=0.,ls=lod+log2(max(tg*.55,1.));if(gel0>0.){for(int i=0;i<10;i++){float a=float(i)*2.4;by+=S(P-vec2(tg*.35,tg*.85)+vec2(cos(a),sin(a))*tg*.8*sqrt(float(i)/9.),ls).a;}by*=.1*gel0;by=max(by,S(P-vec2(1.2,2.6),lod+1.3).a*gel0*.75);}vec4 c;
  if(jm>1.5&&jm<4.5){bool ly=jm>2.5&&jm<3.5;vec2 w=ly?P:v,s=pusat(w);c=S(ly?s:Bk(s/sk),lod+(jm>3.5?1.:1.6));float a=jm>3.5?S(P,lod).a:step(.5,c.a);if(jm>3.5&&c.a<.45)c=S(P,lod+1.);c=vec4(poles(c.rgb/max(c.a,.02),w,P)*a,a);if(jm>3.5&&a>.01){vec2 g=gd(5.);c.rgb*=1.+.5*dot(-g,vec2(-.5,-.8));}}
  else{vec2 dp=jm>6.5&&jm<7.5?vec2(nz(v/120.).g-.5,nz(v/120.+.5).g-.5)*6.+vec2(nz(v/260.).a-.5,nz(v/260.+.4).a-.5)*5.:vec2(0.);c=S(P+dp,lod);if(c.a>.004){vec3 h=c.rgb/c.a;float lm=max(h.r,max(h.g,h.b));
    if(jm<.5)h=mix(h,poles(h,v,P),smoothstep(.17,.26,lm));else h=poles(h,v,P);
    if(jm>4.5&&jm<5.5){vec2 g=gd(5.)*.40+gd(13.)*.42+gd(28.)*.36;float l=dot(-g,normalize(vec2(-.55,-.83)));h*=1.+(l>0.?.34:.62)*l;h+=(1.-h)*.30*smoothstep(.22,.55,l);}
    else if(jm>.5&&jm<1.5||jm>5.5&&jm<6.5){vec2 g=gd(3.)*.6+gd(8.)*.5;float l=dot(-g,normalize(vec2(-.55,-.83)));h*=1.+(l>0.?.12:.34)*l;h+=(1.-h)*.62*smoothstep(.22,.50,l);}
    else if(jm>6.5&&jm<7.5){vec2 g=gd(4.);float l=dot(-g,normalize(vec2(-.5,-.85)));h*=1.+.36*l;}
    c.rgb=h*c.a;}}
  o=(c+vec4(wb*by,by)*(1.-c.a))*al;}`],
// Lapis tanah dari bahan gaya ini
tanah:[VPENUH,GB+`in vec2 P;out vec4 o;uniform vec3 w0,w1,bn,wb;uniform vec4 b;uniform float n,jr,tj,tg,al,gs,tr;
float h(float x,float i){float u=(x-gs)/b.z+b.w+i*.37,s=.55*sin(u)+.30*sin(u*2.13+b.w*1.7+i)+.15*sin(u*4.7+b.w*.6),v=u*.3,f=fract(v);float a=(2.-4.*abs(f-.5))*(.72+.28*sin(floor(v)*5.1+b.w))-1.;return b.x+i*jr-b.y*mix(s,a,tj);}
void main(){vec4 A=vec4(0.);bool kt=jm>1.5&&jm<4.5,ly=jm>2.5&&jm<3.5;for(float i=0.;i<n;i++){float f=n>1.5?i/(n-1.):0.;vec2 v=ly?P:P-vec2(gs,0.)+i*vec2(91.,57.),s=pusat(v),q=kt?P+s-v:P;
  float y=h(q.x,i),sl=(h(q.x+2.,i)-h(q.x-2.,i))/4.,nr=1./sqrt(1.+sl*sl),e=(q.y-y)*nr,e0=(P.y-h(P.x,i))*nr,cv,sh=smoothstep(-tg*1.5,tg*.5,e0)*.34;vec3 k=mix(w0,w1,f);
  if(jm<.5){cv=smoothstep(-.8,.8,e);float u=(v.x+(q.y-y)*.42*sin(i*2.+b.w*3.))/(150.+30.*i)+.35*sin(v.x/310.),j=floor(u),g=fract(u),w=(e+26.*sin(v.x/170.+i))/165.+H1(j+i*7.)*.8,r=floor(w),id=H1(j*3.7+r*13.1+i*5.);float ld=min(min(min(g,1.-g)*150.,min(fract(w),1.-fract(w))*165.),e);if(w<1.)ld=min(min(g,1.-g)*150.,e);k*=.66+.62*id;k=mix(k,k.gbr*1.1,(H1(id*37.)-.5)*.30);k=poles(k,v+id*600.,P)*(1.12-.30*smoothstep(0.,420.,e));k*=.70+.30*smoothstep(0.,16.,ld);vec3 pb=vec3(.050,.046,.075)+vec3(.20,.19,.26)*smoothstep(2.6,.4,abs(ld-2.4));k=mix(pb,k,smoothstep(5.,6.4,ld));}
  else if(jm<1.5){e+=(nz(v/260.).g-.5)*10.;cv=smoothstep(-.8,.8,e);k=poles(k,v,P)*(1.06-.30*smoothstep(0.,260.,e));k=mix(k,k*.62,.7*smoothstep(26.,2.,e));k+=.36*smoothstep(5.,9.,e)*smoothstep(22.,13.,e)*smoothstep(.40,.56,nz(vec2(v.x/900.,.3+i*.2)).g);}
  else if(jm<2.5||ly){cv=step(0.,e);float rw=floor(e/(ly?18.:15.));if(tr>.5&&rw<(ly?1.:2.))k=bn;else k*=1.04-.16*smoothstep(0.,420.,e);k=poles(k,v,P);}
  else if(jm<4.5){float ee=min(e,e0+9.);cv=smoothstep(-.8,.8,e0);k*=1.08-.22*smoothstep(0.,380.,e);if(tr>.5&&e<26.)k=bn;k=poles(k,v,P);}
  else{e+=(nz(v/300.).r-.5)*16.+(nz(v/120.).g-.5)*7.;cv=smoothstep(-.8,.8,e);k=poles(k,v,P);k*=1.-.22*smoothstep(30.,330.,e);float l=exp(-pow((e-15.)/13.,2.));k+=(1.-k)*.34*l;k*=1.-.12*smoothstep(7.,0.,e);}
  A=A*(1.-sh*(1.-cv))*(1.-cv)+vec4(wb*sh*(1.-cv)+k*cv,0.)+vec4(0.,0.,0.,sh*(1.-cv)+cv);}
  o=A*al;}`],
// Cetak akhir kaca: cahaya meluber dari kaca terang
pendar:[VPENUH,`in vec2 P;out vec4 o;uniform sampler2D S;uniform float t;void main(){vec3 c=texture(S,A(P)).rgb,g=vec3(0.);float w=0.;for(int i=1;i<30;i++){float f=float(i),a=f*2.39996+nz(P/61.).a*.9,r=3.+sqrt(f/30.)*62.;vec3 q=texture(S,A(P+vec2(cos(a),sin(a))*r)).rgb;float k=exp(-r*r/2600.);g+=max(q-.46,0.)*k;w+=k;}c+=g/w*.95*(1.-c*.5);vec2 z=P/R-.5;c*=1.-.24*pow(dot(z,z)*1.6,1.4);o=vec4(clamp(c,0.,1.)+(nz(P/330.).a-.5)*.012,1);}`]});
// Huruf dan benda halus memakai bahan kedua gaya (jh)
const tulisBaru=(g,x,y,o)=>tempelBahan(g,x,y,{...o,halus:1,jm:RP.jt,tinggi:RP.tinggiTeks??5,gelap:RP.pekatTeks??.34});
const latarBaru=o=>{const t=o.t||0;pakai(__P.dasar,{t,jm:RP.jm,tk:__tik(t),m:o.batas??.5,a:hex(o.atas),b:hex(o.tengah),c:hex(o.bawah),wb:hex(RP.teduh),C:[o.x??W/2,o.y??H*(H>W?.46:.50)],ny:o.nyala??1});penuh()};
// Volume tanah liat: sisi terang dan gelap yang kabur di dalam garis tepi
const gembung=(q,c,u,a)=>{const m=X.getTransform(),s=Math.hypot(m.a,m.b)||1,b=jp(u*.16,3,34),xs=a.map(p=>p[0]),ys=a.map(p=>p[1]),r=b*4,x0=Math.min(...xs)-r,y0=Math.min(...ys)-r,L=new Path2D();L.rect(x0,y0,Math.max(...xs)+r-x0,Math.max(...ys)+r-y0);L.addPath(q);const isi=(w,al,dx,dy)=>{const [R,g,B]=__hex(w);X.shadowColor=`rgba(${R},${g},${B},${al})`;X.shadowBlur=b*1.7*s;X.shadowOffsetX=dx*s+9000;X.shadowOffsetY=dy*s;X.setTransform(m.a,m.b,m.c,m.d,m.e-9000,m.f);X.fill(L,'evenodd');X.setTransform(m)};X.save();X.clip(q);X.fillStyle='#000';isi(campur(c,RP.teduh,.85),.62,-b*.55,-b*.80);isi(campur(c,'#fffaf0',.62),.50,b*.34,b*.46);X.restore()};
// Garis timah: gelap, dengan kilau tipis di tengah
const timah=(q,w)=>{X.save();X.lineJoin=X.lineCap='round';X.strokeStyle='#121019';X.lineWidth=w;X.stroke(q);X.strokeStyle='#3b3750';X.lineWidth=w*.30;X.stroke(q);X.restore()};
const tengahX=a=>{const n=a.length;return [a.reduce((s,q)=>s+q[0],0)/n,a.reduce((s,q)=>s+q[1],0)/n]};
const datarX=(v,c,o={})=>{const a=keliling(v),q=jalur(a),u=ukur(a);if(!c)return q;X.fillStyle=c;X.fill(q);if(/^#/.test(c)&&o.bayang!==0&&u>70){const k=jp(u*.13,18,44);X.save();X.clip(q);X.fillStyle=campur(c,RP.teduh,.26);X.fill(geserJalur(q,-k*.7,-k),'evenodd');X.fillStyle=campur(c,'#ffffff',.22);X.fill(geserJalur(q,k*.6,k*.75),'evenodd');X.restore()}if(o.tepi){X.save();X.strokeStyle=o.tepi;X.lineWidth=o.tebal||20;X.lineJoin='round';X.stroke(q);X.restore()}return q};
Object.assign(BIDANG,{
patri:(v,c,o={})=>{const a=keliling(v),q=jalur(a),u=ukur(a);if(!c)return q;const [mx,my]=tengahX(a),w=o.tinta??jp(u*.045,5,9);if(!/^#/.test(c)){X.fillStyle=c;X.fill(q);if(w)timah(q,w);return q}
  const g=(x,y,r,k)=>{const d=X.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,campur(k,'#ffffff',.34));d.addColorStop(.45,k);d.addColorStop(1,campur(k,'#160c2c',.34));return d},n=o.belah??(u>250?6:u>130?4:u>84?2:0);X.save();X.clip(q);if(n<2){X.fillStyle=g(mx-u*.1,my-u*.15,u*.95,c);X.fill(q)}else{const b=(v[0][0]*.013+v[0][1]*.007)%6,s=rand(b*3)*6.28,A=i=>s+(i+.5*(rand(i+b*7)-.5))/n*6.283,ox=mx+(rand(b)-.5)*u*.22,oy=my+(rand(b+2)-.5)*u*.22,L=3e3,T=new Path2D();for(let i=0;i<n;i++){const p=A(i),r=i==n-1?A(0)+6.283:A(i+1),z=new Path2D();z.moveTo(ox,oy);z.lineTo(ox+Math.cos(p)*L,oy+Math.sin(p)*L);z.lineTo(ox+Math.cos((p+r)/2)*L*2,oy+Math.sin((p+r)/2)*L*2);z.lineTo(ox+Math.cos(r)*L,oy+Math.sin(r)*L);z.closePath();const k=(rand(i*5+b)-.5)*.5,e=k<0?campur(c,'#1a1035',-k*.9):campur(c,'#ffffff',k*.62),m=(p+r)/2;X.fillStyle=g(ox+Math.cos(m)*u*.34,oy+Math.sin(m)*u*.34,u*.62,e);X.fill(z);T.moveTo(ox,oy);T.quadraticCurveTo(ox+Math.cos(p+.25)*u*.5,oy+Math.sin(p+.25)*u*.5,ox+Math.cos(p)*L,oy+Math.sin(p)*L)}if(w)timah(T,w*.72)}X.restore();if(w)timah(q,w);return q},
glasir:(v,c,o={})=>{const a=keliling(v),q=jalur(a),u=ukur(a);if(!c)return q;if(!/^#/.test(c)){X.fillStyle=c;X.fill(q);return q}if(o.bayang!==0&&u>12)bayangX(q,jp(u*.05,2,9),.32);const ys=a.map(z=>z[1]),y0=Math.min(...ys),y1=Math.max(...ys),g=X.createLinearGradient(0,y0,0,y1);g.addColorStop(0,campur(c,'#ffffff',.20));g.addColorStop(.6,c);g.addColorStop(1,campur(c,RP.teduh,.28));X.fillStyle=g;X.fill(q);if(u>12){X.save();X.clip(q);X.strokeStyle=campur(c,RP.teduh,.55);X.globalAlpha*=.34;X.lineWidth=jp(u*.10,3,18);X.stroke(q);X.restore()}return q},
rajut:datarX,manik:datarX,mosaik:datarX,
liat:(v,c,o={})=>{const a=keliling(v),q=jalur(a),u=ukur(a);if(!c)return q;if(o.bayang!==0&&u>9)bayangX(q,o.tebal??jp(u*.07,2.5,13),.40);X.fillStyle=c;X.fill(q);if(/^#/.test(c)&&u>7)gembung(q,c,u,a);return q}});
const garisDatar=m=>(v,w,c)=>kuasX(X,titik(v),Math.max(m,w),c,{n:Math.min(200,30+v.length*18),tebal:()=>1});
Object.assign(KUAS,{
patri:(v,w,c)=>{const q=new Path2D();lengkung(titik(v),Math.min(160,24+v.length*14)).forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));if(c==TINTA||__hex(c).every(z=>z<60))return timah(q,Math.max(5,w));X.save();X.lineCap='butt';X.lineJoin='round';X.strokeStyle='#121019';X.lineWidth=w+9;X.stroke(q);X.strokeStyle=c;X.lineWidth=w;X.stroke(q);X.restore()},
glasir:(v,w,c)=>{const q=new Path2D();lengkung(titik(v),Math.min(160,24+v.length*14)).forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));X.save();X.lineCap=X.lineJoin='round';X.strokeStyle=campur(c,RP.teduh,.42);X.lineWidth=w;X.stroke(q);X.strokeStyle=c;X.lineWidth=w*.78;X.translate(-w*.05,-w*.08);X.stroke(q);X.restore()},
rajut:garisDatar(20),manik:garisDatar(20),mosaik:garisDatar(15),
liat:(v,w,c)=>{const q=new Path2D();lengkung(titik(v),Math.min(200,24+v.length*16)).forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));X.save();X.lineCap=X.lineJoin='round';for(const [k,s,d] of [[campur(c,RP.teduh,.38),1,0],[campur(c,RP.teduh,.14),.84,.05],[c,.66,.09],[campur(c,'#fffaf0',.12),.44,.12],[campur(c,'#fffaf0',.24),.24,.17]]){X.strokeStyle=k;X.lineWidth=w*s;X.setTransform(X.getTransform());X.save();X.translate(-w*d*.7,-w*d);X.stroke(q);X.restore()}X.restore()}});
