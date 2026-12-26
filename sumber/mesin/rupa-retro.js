// ---------- Piksel 8-bit, kaset VHS, lantai disko, iklan lima puluhan, jendela 1999, gelombang psikedelik. Lanjutan rupa-kisah.js ----------
// jm = bahan: 50 piksel tajam, 51 rekaman pita lembut, 52 kilap disko, 53 cetak meleset, 54 layar komputer tajam, 55 cat poster rata, 56 huruf polos
Object.assign(SUMBER,{
dasarR:[VPENUH,GLY+`in vec2 P;out vec4 o;uniform vec3 a,b,c,wb;uniform vec2 C;uniform float t,m,ny,gs;
vec3 G(vec2 q){float y=q.y/R.y;vec3 k=mix(a,b,smoothstep(0.,m,y));return mix(k,c,smoothstep(m,1.,y));}
float hR(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hR(i),hR(i+vec2(1,0)),f.x),mix(hR(i+vec2(0,1)),hR(i+1.),f.x),f.y);}
float fb2(vec2 p){return vn(p)*.55+vn(p*2.03+3.1)*.3+vn(p*4.01+7.7)*.15;}
vec3 P5(float i){i=mod(i,5.);return i<.5?a:i<1.5?b:i<2.5?u1:i<3.5?u2:u3;}
void main(){vec2 z=P/R-.5;vec3 k=G(P);float y=P.y/R.y,e=1.;
  if(jm<50.5){float s=12.;vec2 Q=floor(P/s)*s+s*.5,g=mod(floor(P/s),2.);float th=(g.x*2.+g.y*3.-g.x*g.y*4.)/4.+.125,yq=Q.y/R.y;
    k=mix(a,b,step(th,smoothstep(.46,.80,yq)));
    float cx=Q.x+gs*.25+t*8.,ci=floor(cx/460.),cf=cx-ci*460.-230.+(hR(vec2(ci,1.))-.5)*120.,cyy=R.y*(.33+.10*hR(vec2(ci,2.)));vec2 d=vec2(cf,Q.y-cyy);
    float cl=max(max(step(length(d-vec2(-70.,12.)),54.),step(length(d-vec2(0.,-14.)),74.)),step(length(d-vec2(72.,12.)),52.))*step(d.y,42.),
      cb=max(max(step(length(d-vec2(-70.,12.)),42.),step(length(d-vec2(0.,-14.)),62.)),step(length(d-vec2(72.,12.)),40.))*step(d.y,30.);
    k=mix(k,vec3(.063),cl*(1.-cb));k=mix(k,mix(vec3(1.),b,step(18.,d.y)),cb);
    float gy=R.y*.8125,hx=Q.x+gs*.5,hi=floor(hx/520.),hf=(hx-hi*520.)/520.-.5,hh=R.y*(.09+.07*hR(vec2(hi,3.)))*(1.-4.*hf*hf),top=gy-hh;
    if(Q.y>top&&Q.y<gy){k=u3*.82;if(Q.y<top+s*1.2)k=vec3(.063);vec2 dp=vec2(hx-hi*520.-260.,Q.y-top-hh*.45);if(abs(dp.x)<s*.6&&abs(dp.y)<s*1.6)k=vec3(.063);}
    if(Q.y>=gy){float bx=Q.x+gs,ry=Q.y-gy;if(ry<s*2.)k=u3;else if(ry<s*3.)k=vec3(.063);else{float rr=ry-s*3.,row=floor(rr/48.),cx2=mod(bx+mod(row,2.)*36.,72.),cy2=mod(rr,48.);
      k=c;if(cx2<12.||cy2<12.)k=c*.42;else if(cx2<24.&&cy2<24.)k=mix(c,vec3(1.),.25);}}}
  else if(jm<51.5){k*=1.+(nz(P/3.).g-.5)*.06;k+=u1*.05*exp(-length(P-C)/(R.y*.5));e=1.-.55*pow(dot(z,z)*1.7,1.2);}
  else if(jm<52.5){vec2 d=P-C;float an=atan(d.y,d.x)+t*.18,ry=step(.5,fract(an/6.28318*18.)),fd=smoothstep(.27,.42,y)*smoothstep(1.2,.2,length(d)/R.y);k=mix(k,k*1.35+u1*.10,ry*fd*.55);
    k+=u1*.16*exp(-length(d)/(R.y*.22))*smoothstep(.24,.34,y);
    if(y>.80){float dd=y-.80,zz=.06/max(dd,.0006);vec2 g=vec2((P.x-R.x*.5)/R.y*zz*35.,zz*7.),id=floor(g),f=fract(g);float on=smoothstep(.35,1.,.5+.5*sin(t*6.28318+hR(id)*6.28318)),ci=mod(id.x+id.y*2.,4.);
      vec3 tc=ci<.5?u1:ci<1.5?u2:ci<2.5?u3:vec3(1.,.94,.84),fc=mix(a*.6,tc,.25+.75*on);float ed=min(min(f.x,1.-f.x)/max(fwidth(g.x),1e-4),min(f.y,1.-f.y)/max(fwidth(g.y),1e-4));
      fc*=mix(.35,1.,smoothstep(.5,2.5,ed));fc=mix(mix(a*.6,(u1+u2+u3)/3.,.45),fc,smoothstep(.004,.05,dd));fc*=smoothstep(0.,.06,dd)*.6+.4;k=fc;}
    e=1.-.35*pow(dot(z,z)*1.7,1.25);}
  else if(jm<53.5){k*=1.+bulu(P)*.05;
    for(int i=0;i<4;i++){float f=float(i);vec2 cc=R*vec2(i==0?.14:i==1?.88:i==2?.20:.82,i==0?.52:i==1?.62:i==2?.88:.90)+vec2(sin(t*.3+f)*20.,cos(t*.25+f*2.)*16.);
      float r1=120.+f*18.,an=f*1.3+.4;vec2 q=P-cc;q=mat2(cos(an),-sin(an),sin(an),cos(an))*q;float d1=length(q-vec2(-r1*.55,0.))-r1*.62,d2=length(q-vec2(r1*.6,r1*.15))-r1*.5,h2=clamp(.5+.5*(d2-d1)/60.,0.,1.),sd=mix(d2,d1,h2)-60.*h2*(1.-h2);
      vec2 hg=mod(P,14.)-7.;k=mix(k,mix(u1,u1*.84,step(length(hg),2.6)*.7),smoothstep(1.,-1.,sd)*smoothstep(.30,.36,y));}
    for(int i=0;i<5;i++){float f=float(i);vec2 cc=R*vec2(fract(.17+f*.29),.40+fract(f*.37)*.5),q=abs(P-cc);float sz=26.*(.75+.25*sin(t*2.+f*1.7));k=mix(k,u3,step(q.x*q.y,sz*3.)*step(max(q.x,q.y),sz)*.9);}
    e=1.-.22*pow(dot(z,z)*1.7,1.25);}
  else if(jm<54.5){k=a*(1.+(hR(floor(P/2.))-.5)*.02);float ty=R.y-96.;if(P.y>ty){k=c;if(P.y<ty+3.)k=vec3(.875);else if(P.y<ty+6.)k=vec3(1.);}}
  else{vec2 q=P/R.y;float n1=fb2(q*2.2+vec2(t*.07,0.)),n2=fb2(q*2.2+vec2(5.2,1.3)-vec2(0.,t*.06));vec2 w2=q+(vec2(n1,n2)-.5)*.42+vec2(.035*sin(q.y*11.+t*.9),.025*sin(q.x*9.-t*.7));
    float r=length(w2-vec2(.5*R.x/R.y,.66))*13.-t*1.1,ri=floor(r),rf=fract(r),fw=max(fwidth(r),1e-4);k=mix(P5(ri),P5(ri+1.),smoothstep(1.-fw,1.,rf));k=mix(k,c,smoothstep(fw*1.6,0.,min(rf,1.-rf))*.55);
    float ed=R.y*(.285+.012*sin(P.x/70.+t*.6))+R.y*.06*pow(max(0.,sin(P.x/53.+1.3)),14.)*(.6+.4*sin(t*.4+P.x*.01));k=mix(k,c,smoothstep(ed+9.,ed+7.,P.y));k=mix(k,b,smoothstep(ed+1.,ed-1.,P.y));
    e=1.-.12*pow(dot(z,z)*1.7,1.25);}
  o=vec4(k*e,1);}`],
lekatR:[SUMBER.guntingan[0],GLY+`in vec2 P;out vec4 o;uniform sampler2D G;uniform vec4 m;uniform vec2 q0,z;uniform float al,bk,tt,tg,gel0,lod,sk;uniform vec3 wb;
vec2 L(vec2 p){vec2 d=p-q0;return vec2(m.w*d.x-m.z*d.y,m.x*d.y-m.y*d.x)/(m.x*m.w-m.z*m.y);}
bool PX(){return (jm>49.5&&jm<50.5)||(jm>53.5&&jm<54.5);}
vec4 S(vec2 p,float l){vec2 u=L(p)/z+.5,b=step(vec2(0.),u)*step(u,vec2(1.));float w=b.x*b.y;if(bk<1.)w*=smoothstep(0.,.05,bk*1.1-u.x-.05*nz(u*.9).g);if(tt>0.)w*=smoothstep(0.,.05,u.x-tt*1.1+.05*nz(u*.9).g);
  if(PX()){vec2 ts=vec2(textureSize(G,0));u=(floor(u*ts)+.5)/ts;l=0.;}return textureLod(G,vec2(u.x,1.-u.y),max(l,0.))*w;}
vec3 NB(float l,float e,float s){vec2 d=vec2(e,0.);return NM(S(P+d,l).a-S(P-d,l).a,S(P+d.yx,l).a-S(P-d.yx,l).a,s);}
void main(){vec2 v=L(P)*sk,so=-vec2(tg*.35,tg*.85);float by=0.,ls=lod+log2(max(tg*.55,1.));
  if(gel0>0.){for(int i=0;i<10;i++){float a=float(i)*2.4;by+=S(P+so+vec2(cos(a),sin(a))*tg*.8*sqrt(float(i)/9.),ls).a;}by*=.1*gel0;}
  vec4 c=S(P,lod);float a=c.a;vec3 h=c.rgb/max(a,.004),Lv=normalize(vec3(ld,1.1));
  if(jm>55.5||PX())c=vec4(h*a,a);
  else if(jm<51.5)c=mix(c,S(P,lod+1.4),.45);
  else if(jm<52.5){if(a>.004){float df=dot(NB(lod+2.,4.,1.2),Lv);h*=.94+.12*df;}c=vec4(h*a,a);}
  else if(jm<53.5){vec4 c1=S(P-vec2(6.,4.),lod);float dk=smoothstep(.32,.16,dot(h,vec3(.3,.59,.11)))*a;c=vec4(h*dk,dk)+c1*(1.-dk);c.rgb*=1.+gr(v)*.04;}
  else c=vec4(h*a,a);
  o=(c+vec4(wb*by,by)*(1.-c.a))*al;}`],
// Sinar lampu disko yang berputar
sinarR:[VPENUH,GLY+`in vec2 P;out vec4 o;uniform vec2 c0;uniform float n,rot,a,lb;uniform vec3 wr;void main(){vec2 d=P-c0;float an=atan(d.y,d.x)-rot,s=abs(fract(an/6.28318*n)-.5)*2.,bm=smoothstep(lb,lb*.35,1.-s),
  I=bm*exp(-length(d)/(R.y*.85))*a*smoothstep(.26,.36,P.y/R.y)*smoothstep(0.,60.,length(d));o=vec4(wr*I*.55,0.);}`],
// Cetak akhir tanpa perubahan
polosR:[VPENUH,`in vec2 P;out vec4 o;uniform sampler2D S;void main(){o=vec4(texture(S,A(P)).rgb,1);}`],
// Cetak akhir pita VHS: warna bergeser, lembut, garis lacak, gulung balik, garis pindai
vhs:[VPENUH,`in vec2 P;out vec4 o;uniform sampler2D S;uniform float t,gy,ga,gw;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){vec2 p=P;float fr=floor(t*30.),bd=ga*exp(-pow((P.y-gy)/38.,2.)),rw=gw*smoothstep(.45,.85,.5+.5*sin(P.y/17.+t*13.+3.*sin(P.y/111.-t*2.)));
  p.x+=bd*(hh(vec2(floor(P.y/3.),fr))-.5)*70.+rw*(16.+9.*sin(P.y/40.))+1.2*sin(P.y/90.+t*2.5);
  vec3 c=vec3(texture(S,A(p+vec2(3.5,0.))).r,texture(S,A(p)).g,texture(S,A(p-vec2(3.5,0.))).b);c=mix(c,(texture(S,A(p+vec2(2.,0.))).rgb+texture(S,A(p-vec2(2.,0.))).rgb)*.5,.35);
  c+=bd*(hh(P+fr)-.5)*.7+rw*.10;c*=.95+.05*sin(P.y*3.14159/2.);c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,.88)*.94+.035;
  float hs=smoothstep(R.y-34.,R.y,P.y);c=mix(c,vec3(hh(vec2(floor(P.x/6.),fr))*.6),hs*.8);vec2 z=P/R-.5;c*=1.-.28*pow(dot(z,z)*1.6,1.3);o=vec4(clamp(c,0.,1.),1);}`],
// Tirai: kotak piksel menutup acak, lalu terbuka acak
gPiksel:[VPENUH,GLW+`void main(){float u=k<1.?k:2.-k;vec2 id=floor(P/60.);float h=fract(sin(dot(id,vec2(12.9898,78.233)))*43758.5453),cv=step(h,u*1.06-.03)*step(.001,u),ci=floor(fract(h*7.13)*4.);
  vec3 col=ci<1.?w[0]:ci<2.?w[1]:ci<3.?w[2]:w[3];vec2 f=mod(P,60.);col*=f.x<6.||f.y<6.?.7:1.;o=vec4(col*cv,cv);}`],
// Tirai: salju pita kosong menutup baris demi baris, lalu hilang
gSalju:[VPENUH,GLW+`void main(){float u=k<1.?k:2.-k;u=u*u*(3.-2.*u);float h=fract(sin(floor(P.y/16.)*12.9898)*43758.5453),cv=step(h,u*1.08-.04)*step(.001,u),
  n=fract(sin(dot(floor(P/4.)+floor(t*30.)*vec2(7.,13.),vec2(12.9898,78.233)))*43758.5453);vec3 col=mix(w[0],w[1],n);col*=1.-.35*smoothstep(60.,0.,abs(mod(P.y-t*600.,R.y*1.2)-R.y*.6));o=vec4(col*cv,cv);}`],
// Tirai: busur pelangi melebar dari pojok kiri bawah, lalu terbuka dari pojok yang sama
gBusur:[VPENUH,GLW+`void main(){bool cl=k<1.;float u=cl?k:k-1.;u=u*u*(3.-2.*u);float r=length(P-vec2(0.,R.y)),fr=u*length(R)*1.08,cv=cl?smoothstep(fr+2.,fr-2.,r):smoothstep(fr-2.,fr+2.,r),si=mod(floor(r/110.),4.);
  vec3 col=si<1.?w[0]:si<2.?w[1]:si<3.?w[2]:w[3];o=vec4(col*cv,cv);}`],
// Tirai: ledakan bintang tumbuh dari tengah, lalu menyusut
gLedak:[VPENUH,GLW+`void main(){bool cl=k<1.;float u=cl?k:k-1.;u=u*u*(3.-2.*u);vec2 d=P-R*.5;float an=atan(d.y,d.x)+t*.4,sp=abs(fract(an/6.28318*14.)-.5)*2.,rr=mix(1.,.78,sp),D=length(R)*.5/.78*1.05,sc=cl?u:1.-u,L=length(d),cv=smoothstep(rr*D*sc+2.,rr*D*sc-2.,L);
  vec3 col=mod(floor(an/6.28318*28.),2.)<1.?w[0]:w[1];col=mix(col,w[3],smoothstep(.36*D*sc+2.,.36*D*sc-2.,L));col=mix(col,w[2],smoothstep(.30*D*sc+2.,.30*D*sc-2.,L));o=vec4(col*cv,cv);}`],
// Tirai: jendela abu-abu bertumpuk menurun, jendela terakhir memenuhi layar
gJendela:[VPENUH,GLW+`void main(){float u=k<1.?k:2.-k;vec3 col=vec3(0.);float cv=0.;
  for(int i=0;i<8;i++){float f=float(i),v=clamp((u-f/8.)*8.,0.,1.);v=v*v*(3.-2.*v);if(v<=.001)continue;vec4 r=i<7?vec4(50.+f*58.,150.+f*165.,R.x*.80*v,R.y*.40*v):vec4(0.,0.,R.x*v,R.y*v);vec2 q=P-r.xy;
    if(q.x>=0.&&q.y>=0.&&q.x<r.z&&q.y<r.w){cv=1.;col=w[1];if(q.y>8.&&q.y<62.&&q.x>8.&&q.x<r.z-8.)col=mix(w[0],w[2],q.x/r.z);if(q.x<4.||q.y<4.)col=vec3(1.);if(q.x>r.z-4.||q.y>r.w-4.)col=vec3(.25);}}
  o=vec4(col*cv,cv);}`],
// Tirai: cairan warna-warni naik dengan tetesan, lalu terus naik keluar
gCair:[VPENUH,GLW+`void main(){bool cl=k<1.;float u=cl?k:k-1.;u=u*u*(3.-2.*u);float wv=40.*sin(P.x/85.+t*3.)+25.*sin(P.x/37.-t*2.)+90.*pow(max(0.,sin(P.x/61.+1.7)),10.),
  lv=cl?mix(R.y+160.,-220.,u)+wv:mix(R.y+220.,-160.,u)-wv,cv=cl?smoothstep(lv-2.,lv+2.,P.y):smoothstep(lv+2.,lv-2.,P.y),bi=mod(floor((P.y+30.*sin(P.x/120.+t))/90.+t*.8),4.);
  vec3 col=bi<1.?w[0]:bi<2.?w[1]:bi<3.?w[2]:w[3];o=vec4(col*cv,cv);}`]});
const latarR=o=>{const t=o.t||0,bl=(RP.bola||[P[3],P[4],P[5]]).map(hex),la=(o.cahaya??RP.cahaya??-125)*Math.PI/180,ld=[Math.cos(la),Math.sin(la)],
  C=[o.x??W*(RP.cx??.5),o.y??H*(RP.cy??(H>W?.46:.5))],u={ld,kc:C,u1:bl[0],u2:bl[1],u3:bl[2]};if(RP.cetak=='vhs')RP.u={gy:-999,ga:0,gw:0};
  for(const n of ['lekatR',...(RP.layar||[])])if(__P[n])pakai(__P[n],u);campurMode('lapis');
  pakai(__P.dasarR,{...u,t,jm:RP.jm,tk:__tik(t),m:o.batas??.5,a:hex(o.atas),b:hex(o.tengah),c:hex(o.bawah),wb:hex(RP.teduh),C,ny:o.nyala??1,gs:o.geser??0});penuh();if(RP.jm==54)__bilah(t,o.jam||'10:30')};
const RETRO={...SAINS,latar:latarR,pg:'lekatR',pb:'tanahK',jt:56};
const PERLU_R=['dasarR','lekatR'];
// ---------- Piksel 8-Bit: sprite dari baris huruf, satu huruf satu kotak ----------
const __PW={k:'#101010',w:'#fcfcfc',s:'#fcbcb0',o:'#c88c00',d:'#7c2a14',l:'#9fc2ff',e:'#2038ec',a:'#a0a0a0'};
const __spr=(rows,s,map={})=>{const w=rows[0].length*s,h=rows.length*s;rows.forEach((r,j)=>{for(let i=0;i<r.length;i++){const ch=r[i];if(ch=='.')continue;
  X.fillStyle=map[ch]||__PW[ch]||(ch=='r'?P[3]:ch=='y'?P[4]:ch=='g'?P[5]:'#101010');X.fillRect(Math.round(-w/2+i*s),Math.round(-h/2+j*s),Math.ceil(s),Math.ceil(s))}})};
const __HERO=['.....yy.....','....yyy.....','...rrrrrr...','..rrrrrrrr..','..rkkkkkkr..','..rkwkkwkr..','..rrkkkkrr..','...rrrrrr...','..gggggggg..','.sggyyyyggs.','.sggggggggs.','...gggggg...'];
const pahlawan=(t,x,y,z=2,o={})=>{const k=jp(o.k??1),ps=o.pose||'diam',ar=o.arah??1,f=Math.floor(t*8)%2,s=8;if(k<=.005||z<=0)return [x,y-112*z];
  let R=[...__HERO,'...gg..gg...','..kkk..kkk..'];if(ps=='lari')R=[...__HERO,...(f?['..gg....gg..','.kkk....kkk.']:['....gggg....','....kkkk....'])];
  if(ps=='lompat'){R=[...__HERO.slice(0,7),'s..rrrrrr..s','sggggggggggs','..ggyyyygg..','..gggggggg..','...gggggg...','..gg....gg..','.kk......kk.'];}
  benda(112,128,()=>{X.scale(ar,1);__spr(R,s)},x,y-56*z,{z,a:k,tetap:'hr'+ps+(ps=='lari'?f:'')+ar});return [x,y-112*z]};
const koin=(t,x,y,o={})=>{const z=o.z??1.4,pop=!!o.pop,k=jp(o.k??1);if(z<=0)return;let dy=Math.sin(t*3+x*.01)*8,al=1;
  if(pop){if(k<=0||k>=1)return;dy=-Math.sin(k*Math.PI)*240*z/1.4-k*40;al=k>.8?(1-k)*5:1}
  const sp=[1,.6,.2,.6][Math.floor(t*10)%4],R=['..oooo..','.oyyyyo.','oyywyyyo','oyywyyyo','oyywyyyo','oyywyyyo','oyywyyyo','oyyyyyyo','.oyyyyo.','..oooo..'];
  benda(80,96,()=>{X.scale(sp,1);__spr(R,8)},x,y+dy,{z,a:al,tetap:'kn'+sp});
  if(pop&&o.nilai&&k>.35)benda(300,80,()=>{X.font=`32px "${F}"`;X.textAlign='center';X.textBaseline='middle';X.fillStyle='#101010';X.fillText('+'+o.nilai,3,3);X.fillStyle='#fcfcfc';X.fillText('+'+o.nilai,0,0)},x,y-130*z/1.4-k*120,{a:al,tetap:'kv'+o.nilai})};
const __BLOK={bata:()=>{X.fillStyle='#c84c0c';X.fillRect(-48,-48,96,96);X.fillStyle='#101010';for(const yy of [-48,-24,0,24])X.fillRect(-48,yy,96,6);for(let r=0;r<4;r++)for(const xx of (r%2?[-24,24]:[-48,0]))X.fillRect(xx,-48+r*24,6,24);X.fillStyle='#fca044';for(let r=0;r<4;r++)X.fillRect(r%2?-18:-42,-42+r*24,12,6)},
  batu:()=>{X.fillStyle='#a0a0a0';X.fillRect(-48,-48,96,96);X.fillStyle='#fcfcfc';X.fillRect(-48,-48,96,6);X.fillRect(-48,-48,6,96);X.fillStyle='#585858';X.fillRect(-48,42,96,6);X.fillRect(42,-48,6,96);X.fillStyle='#101010';X.fillRect(-12,-12,24,24)},
  peti:()=>{X.fillStyle='#7c2a14';X.fillRect(-48,-36,96,84);X.fillStyle='#c84c0c';X.fillRect(-42,-30,84,30);X.fillRect(-42,6,84,36);X.fillStyle=P[4];X.fillRect(-48,0,96,6);X.fillRect(-12,-6,24,24);X.fillStyle='#101010';X.fillRect(-6,0,12,12);X.strokeStyle='#101010';X.lineWidth=6;X.strokeRect(-45,-33,90,78)},
  permata:()=>{X.fillStyle=P[4];X.fillRect(-48,-48,96,96);X.fillStyle='#101010';X.fillRect(-48,-48,96,6);X.fillRect(-48,42,96,6);X.fillRect(-48,-48,6,96);X.fillRect(42,-48,6,96);X.fillStyle='#c88c00';[[-36,-36],[30,-36],[-36,30],[30,30]].forEach(([a,b])=>X.fillRect(a,b,6,6));
    X.fillStyle='#2038ec';X.fillRect(-12,-24,24,6);X.fillRect(-18,-18,36,6);X.fillRect(-24,-12,48,12);X.fillRect(-18,0,36,6);X.fillRect(-12,6,24,6);X.fillRect(-6,12,12,6);X.fillStyle='#fcfcfc';X.fillRect(-12,-18,6,6)}};
const blokPiksel=(t,x,y,o={})=>{const j=__BLOK[o.jenis]?o.jenis:'bata',z=o.z??1,k=jp(o.k??1),dy=-Math.sin(jp(o.pukul??0)*Math.PI)*24*z;if(k<=.005||z<=0)return;benda(100,100,()=>__BLOK[j](),x,y+dy,{z,a:k,tetap:'bl'+j+(j=='permata'||j=='peti'?P[4]:'')})};
const lendir=(t,x,y,z=1.6,o={})=>{const k=jp(o.k??1),f=Math.floor(t*4)%2,ar=o.arah??-1,c=o.warna||'#9c4cdc';if(k<=.005||z<=0)return;
  const R=f?['............','....gggg....','..gggggggg..','.gggwggwggg.','.gggkggkggg.','gggggggggggg','gwgggggggggg','.gggggggggg.']:['....gggg....','..gggggggg..','.gggggggggg.','.gggwggwggg.','.gggkggkggg.','gggggggggggg','gwgggggggggg','.gggggggggg.'];
  benda(104,72,()=>{X.scale(ar,1);__spr(R,8,{g:c})},x,y-32*z,{z,a:k,tetap:'ld'+f+ar+c})};
const barPiksel=(t,x,y,w,o={})=>{const k=jp(o.k??1),n=Math.max(4,Math.round(w/36)),v=Math.floor(jp(o.nilai??1)*n+.0001),c=o.warna||P[5];if(k<=.005)return;
  benda(w+40,o.label?150:90,()=>{const h=56,yy=o.label?18:0;X.fillStyle='#101010';X.fillRect(-w/2-10,yy-h/2-10,w+20,h+20);X.fillStyle='#fcfcfc';X.fillRect(-w/2-4,yy-h/2-4,w+8,h+8);X.fillStyle='#101010';X.fillRect(-w/2,yy-h/2,w,h);
    const sw=(w-6)/n;for(let i=0;i<v;i++){X.fillStyle=c;X.fillRect(Math.round(-w/2+3+i*sw),yy-h/2+6,Math.floor(sw-6),h-12);X.fillStyle='rgba(255,255,255,.35)';X.fillRect(Math.round(-w/2+3+i*sw),yy-h/2+6,Math.floor(sw-6),8)}
    if(o.label){X.font=`30px "${F}"`;X.textAlign='left';X.textBaseline='alphabetic';X.fillStyle='#101010';X.fillText(o.label,-w/2+3,yy-h/2-22);X.fillStyle='#fcfcfc';X.fillText(o.label,-w/2,yy-h/2-25)}},x,y,{a:k,tetap:'bp'+[w,v,n,c,o.label]})};
// ---------- Kaset VHS ----------
const __KENANG={ulangtahun:(t,w,h)=>{let g=X.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,'#5a3a2e');g.addColorStop(1,'#2b1d18');X.fillStyle=g;X.fillRect(-w/2,-h/2,w,h);
    for(const [bx,by,c] of [[-300,-170,'#ff4f79'],[-210,-220,'#38e8ff'],[280,-190,'#f6f930'],[350,-120,'#ff4f79']]){X.strokeStyle='rgba(255,255,255,.4)';X.lineWidth=2;X.beginPath();X.moveTo(bx,by+52);X.lineTo(bx+10,by+170);X.stroke();X.fillStyle=c;X.beginPath();X.ellipse(bx,by+Math.sin(t+bx)*6,40,50,0,0,7);X.fill()}
    X.fillStyle='#d9c3a5';X.fillRect(-w/2,150,w,h/2-150);X.fillStyle='#f3e3d0';X.fillRect(-150,40,300,120);X.fillStyle='#ff9ab5';X.fillRect(-150,40,300,26);X.fillStyle='#f3e3d0';X.fillRect(-110,-20,220,64);X.fillStyle='#ff9ab5';X.fillRect(-110,-20,220,18);
    for(let i=0;i<5;i++){const cx=-80+i*40;X.fillStyle=['#38e8ff','#f6f930','#ff4f79'][i%3];X.fillRect(cx-5,-70,10,52);const fl=6+Math.sin(t*14+i*2)*2;X.fillStyle='#ffd36b';X.beginPath();X.ellipse(cx,-82,fl,fl*2.2,0,0,7);X.fill();X.fillStyle='rgba(255,200,120,.18)';X.beginPath();X.arc(cx,-82,40,0,7);X.fill()}},
  pantai:(t,w,h)=>{let g=X.createLinearGradient(0,-h/2,0,40);g.addColorStop(0,'#5b3e8a');g.addColorStop(.6,'#ff7a6b');g.addColorStop(1,'#ffc27a');X.fillStyle=g;X.fillRect(-w/2,-h/2,w,h);X.fillStyle='#ffe2a0';X.beginPath();X.arc(120,20,70,0,7);X.fill();
    X.fillStyle='#3b4f8a';X.fillRect(-w/2,40,w,150);X.strokeStyle='rgba(255,226,160,.6)';X.lineWidth=4;for(let i=0;i<8;i++){const yy=60+i*16;X.beginPath();X.moveTo(120-40+Math.sin(t+i)*10-i*8,yy);X.lineTo(120+40-Math.sin(t+i)*10+i*8,yy);X.stroke()}
    X.fillStyle='#e8b27a';X.fillRect(-w/2,190,w,h/2-190);X.fillStyle='#1d1626';for(const [px,s] of [[-200,1],[-110,.92]]){X.beginPath();X.arc(px,120-150*s,26*s,0,7);X.fill();X.fillRect(px-26*s,150-150*s,52*s,140*s);X.fillRect(px-22*s,280-150*s,16*s,90*s);X.fillRect(px+6*s,280-150*s,16*s,90*s)}
    X.save();X.translate(-110,-10);X.rotate(-.5+Math.sin(t*4)*.3);X.fillRect(-8,-90,16,90);X.restore()},
  sekolah:(t,w,h)=>{let g=X.createLinearGradient(0,-h/2,0,0);g.addColorStop(0,'#7fb3d9');g.addColorStop(1,'#d8e6ee');X.fillStyle=g;X.fillRect(-w/2,-h/2,w,h);X.fillStyle='#6d8f4a';X.fillRect(-w/2,90,w,h/2-90);
    X.fillStyle='#f0ece0';X.fillRect(-380,-120,620,210);X.fillStyle='#b0463a';X.beginPath();X.moveTo(-400,-120);X.lineTo(-70,-200);X.lineTo(260,-120);X.closePath();X.fill();X.fillStyle='#4a6f8a';for(let i=0;i<6;i++){X.fillRect(-350+i*100,-80,60,50);X.fillRect(-350+i*100,0,60,50)}
    X.strokeStyle='#d0d0d0';X.lineWidth=6;X.beginPath();X.moveTo(330,90);X.lineTo(330,-230);X.stroke();X.fillStyle='#e03030';X.fillRect(333,-230+Math.sin(t*3)*3,90,30);X.fillStyle='#fafafa';X.fillRect(333,-200+Math.sin(t*3)*3,90,30);
    X.fillStyle='#24303a';for(let i=0;i<5;i++){const px=-300+i*150+Math.sin(t*2+i)*20;X.beginPath();X.arc(px,150,16,0,7);X.fill();X.fillRect(px-14,166,28,60)}},
  teman:(t,w,h)=>{let g=X.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,'#f6a75c');g.addColorStop(.7,'#d85f6a');g.addColorStop(1,'#5b3e8a');X.fillStyle=g;X.fillRect(-w/2,-h/2,w,h);X.fillStyle='rgba(255,236,180,.6)';X.beginPath();X.arc(0,-60,120,0,7);X.fill();
    X.fillStyle='#2b1d2e';X.fillRect(-w/2,180,w,h/2-180);for(const [px,s,wv] of [[-220,1,1],[0,1.1,0],[220,.95,1]]){X.beginPath();X.arc(px,30-120*s,34*s,0,7);X.fill();X.beginPath();X.moveTo(px-50*s,200);X.lineTo(px-40*s,40-100*s+60);X.quadraticCurveTo(px,-30*s,px+40*s,40-100*s+60);X.lineTo(px+50*s,200);X.closePath();X.fill();
      if(wv){X.save();X.translate(px+40*s,-10);X.rotate(-1.2+Math.sin(t*5+px)*.35);X.fillRect(-9,-110*s,18,110*s);X.restore()}}}};
const kenangan=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),is=__KENANG[o.isi]?o.isi:'teman';if(k<=.005||z<=0)return;
  benda(940,720,()=>{X.save();X.beginPath();X.rect(-450,-338,900,676);X.clip();X.filter='blur(2px)';__KENANG[is](t,900,676);X.filter='none';const g=X.createRadialGradient(0,0,200,0,0,560);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.45)');X.fillStyle=g;X.fillRect(-450,-338,900,676);X.restore()},x,y,{z,a:k})};
const tv=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),is=o.isi||'bar';if(k<=.005||z<=0)return;
  benda(900,860,()=>{X.strokeStyle='#4a4a55';X.lineWidth=8;X.beginPath();X.moveTo(-40,-330);X.lineTo(-190,-420);X.moveTo(40,-330);X.lineTo(170,-430);X.stroke();X.fillStyle='#3a3a45';X.beginPath();X.ellipse(0,-330,70,22,0,0,7);X.fill();
    X.fillStyle='#6b4a2e';X.beginPath();X.roundRect(-420,-320,840,620,40);X.fill();X.fillStyle='#57391f';for(let i=0;i<9;i++)X.fillRect(-420,-300+i*68,840,6);X.fillStyle='#2d2d3d';X.beginPath();X.roundRect(-390,-290,610,500,30);X.fill();
    X.save();X.beginPath();X.roundRect(-370,-270,570,460,60);X.clip();if(is=='bar'){['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'].forEach((c,i)=>{X.fillStyle=c;X.fillRect(-370+i*570/7,-270,570/7+1,330)});X.fillStyle='#101010';X.fillRect(-370,60,570,130)}
    else if(is=='salju'){for(let i=0;i<900;i++){X.fillStyle=`rgba(255,255,255,${rand(i+Math.floor(t*30)*999)})`;X.fillRect(-370+rand(i*3.1+Math.floor(t*30))*570,-270+rand(i*7.7+Math.floor(t*30))*460,8,4)}}
    else{X.translate(-85,-40);X.scale(.64,.68);(__KENANG[is]||__KENANG.teman)(t,900,676)}X.restore();X.fillStyle='rgba(255,255,255,.08)';X.beginPath();X.ellipse(-160,-160,220,90,-.3,0,7);X.fill();
    X.fillStyle='#1d1d25';for(const yy of [-200,-90]){X.beginPath();X.arc(320,yy,44,0,7);X.fill();X.fillStyle='#8a8a95';X.fillRect(316,yy-40,8,30);X.fillStyle='#1d1d25'}X.fillStyle='#3a3a45';for(let i=0;i<6;i++)X.fillRect(270,10+i*28,100,10);
    X.fillStyle='#2b1d12';X.fillRect(-380,300,60,60);X.fillRect(320,300,60,60)},x,y,{z,a:k,tetap:is=='bar'?'tvbar':0})};
const kaset=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),pu=o.putar??t*3;if(k<=.005||z<=0)return;
  benda(700,460,()=>{X.fillStyle='#1a1a1f';X.beginPath();X.roundRect(-310,-190,620,380,16);X.fill();X.fillStyle='#26262d';X.fillRect(-290,150,580,30);X.fillStyle='#f3f0e6';X.beginPath();X.roundRect(-230,-170,460,110,8);X.fill();
    X.fillStyle='#ff4f79';X.fillRect(-230,-170,460,18);X.fillStyle='#1d1a4b';X.font=`52px "${B}"`;X.textAlign='center';X.textBaseline='middle';X.fillText(o.label||'KENANGAN',0,-104,420);
    X.fillStyle='#0d0d10';X.beginPath();X.roundRect(-230,-20,460,130,40);X.fill();for(const cx of [-140,140]){X.fillStyle='#e8e8e8';X.beginPath();X.arc(cx,45,52,0,7);X.fill();X.fillStyle='#3a2a20';X.beginPath();X.arc(cx,45,cx<0?46:30,0,7);X.fill();
      X.fillStyle='#fafafa';X.beginPath();X.arc(cx,45,20,0,7);X.fill();X.strokeStyle='#1a1a1f';X.lineWidth=6;for(let i=0;i<6;i++){const a=pu+i*Math.PI/3;X.beginPath();X.moveTo(cx,45);X.lineTo(cx+Math.cos(a)*18,45+Math.sin(a)*18);X.stroke()}}
    X.fillStyle='rgba(255,255,255,.07)';X.fillRect(-300,-180,600,40)},x,y,{z,r:o.sudut??0,a:k})};
const hudRekam=(t,o={})=>{const md=o.mode||'REC',tg=o.tanggal||'JUL 17 1996',[hh,mm,ss]=(o.jam||'10:42:07').split(':').map(Number),d=hh*3600+mm*60+ss+Math.floor(t),
  tc=`${String(Math.floor(d/3600)%24).padStart(2,'0')}:${String(Math.floor(d/60)%60).padStart(2,'0')}:${String(d%60).padStart(2,'0')}`,bl=Math.floor(t*2)%2;
  const tl=(s,x,y,al,c)=>benda(560,100,()=>{X.font=`64px "${B}"`;X.textAlign=al;X.textBaseline='middle';X.fillStyle='rgba(0,0,0,.55)';X.fillText(s,4,4);X.fillStyle=c||'#f3f3f3';X.fillText(s,0,0)},x,y,{tetap:'rk'+s+al+c});
  if(md=='REC'){if(bl)benda(60,60,()=>{X.fillStyle='#ff2b2b';X.beginPath();X.arc(0,0,20,0,7);X.fill()},92,120,{tetap:'rkd'});tl('REC',130,120,'left')}else tl(md=='REW'?'◀◀ REW':md=='FF'?'▶▶ FF':'PLAY ▶',70,120,'left');
  benda(150,80,()=>{X.strokeStyle='#f3f3f3';X.lineWidth=5;X.strokeRect(-50,-20,92,40);X.fillStyle='#f3f3f3';X.fillRect(44,-8,10,16);for(let i=0;i<3;i++)X.fillRect(-42+i*30,-12,24,24)},960,120,{tetap:'rkb'});
  tl(tg,70,1800,'left');tl(tc,1010,1800,'right');
  if(md=='REC')benda(1000,1720,()=>{X.strokeStyle='rgba(243,243,243,.8)';X.lineWidth=6;for(const [sx,sy] of [[-1,-1],[1,-1],[-1,1],[1,1]]){X.beginPath();X.moveTo(sx*460,sy*800);X.lineTo(sx*460,sy*(800-70));X.moveTo(sx*460,sy*800);X.lineTo(sx*(460-70),sy*800);X.stroke()}},540,960,{tetap:'rkf'})};
const gangguan=(t,o={})=>{const a=o.a??.8;if(!RP.u||a<=0)return;RP.u.ga=a;RP.u.gy=o.y??((t*420)%(H+200)-100)};
const putarBalik=(t,o={})=>{const a=o.a??.8;if(!RP.u||a<=0)return;RP.u.gw=a};
// ---------- Lantai Disko ----------
const bolaDisko=(t,x,y,r=160,o={})=>{const k=jp(o.k??1),pu=o.putar??t*.8,tl=o.tali??40;if(k<=.005||r<=0)return;
  benda(r*2.6,r*2.6+tl*2,()=>{if(tl>0){X.strokeStyle='#d8c8b0';X.lineWidth=4;X.beginPath();X.moveTo(0,-r-tl);X.lineTo(0,-r);X.stroke()}
    X.fillStyle='#2a2430';X.beginPath();X.arc(0,0,r,0,7);X.fill();const n=12,mx=24;
    for(let i=0;i<n;i++){const la0=-Math.PI/2+i*Math.PI/n,la1=la0+Math.PI/n,lm=(la0+la1)/2,cm=Math.cos(lm),m2=Math.max(6,Math.round(mx*cm));
      for(let j=0;j<m2;j++){const lo=pu+j*2*Math.PI/m2,lo1=lo+2*Math.PI/m2,c0=Math.cos(lo),c1=Math.cos(lo1);if(Math.cos(lo+Math.PI/m2)<=0)continue;
        const xa=r*Math.cos(la0)*Math.sin(lo),xb=r*Math.cos(la0)*Math.sin(lo1),xc=r*Math.cos(la1)*Math.sin(lo1),xd=r*Math.cos(la1)*Math.sin(lo),ya=r*Math.sin(la0),yc=r*Math.sin(la1);
        const nz=Math.cos(lm)*Math.cos(lo+Math.PI/m2),sh=.35+.55*nz-.25*Math.sin(lm),sp=rand(i*97+j*13+Math.floor(t*6)%5)>.93?1:0,v=Math.round(jp(sh+sp*.5)*235+20);
        X.fillStyle=sp?['#fff0d6','#f2c14e','#f28f3b'][(i+j)%3]:`rgb(${v},${v-8},${v+6})`;X.beginPath();X.moveTo(xa,ya);X.lineTo(xb,ya);X.lineTo(xc,yc);X.lineTo(xd,yc);X.closePath();X.fill();X.strokeStyle='#2a2430';X.lineWidth=2;X.stroke()}}
    const g=X.createRadialGradient(-r*.35,-r*.4,0,-r*.35,-r*.4,r*.9);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');X.fillStyle=g;X.beginPath();X.arc(0,0,r,0,7);X.fill();
    for(let i=0;i<4;i++){const a=t*1.3+i*1.7,sx=Math.cos(a*1.1)*r*.6,sy=Math.sin(a*.9)*r*.6,s=(.5+.5*Math.sin(t*5+i*2))*r*.22;X.fillStyle='#ffffff';X.beginPath();X.moveTo(sx,sy-s);X.lineTo(sx+s*.18,sy);X.lineTo(sx,sy+s);X.lineTo(sx-s*.18,sy);X.closePath();X.fill();X.beginPath();X.moveTo(sx-s,sy);X.lineTo(sx,sy+s*.18);X.lineTo(sx+s,sy);X.lineTo(sx,sy-s*.18);X.closePath();X.fill()}},x,y,{a:k})};
const sinarLampu=(t,x,y,o={})=>{const a=o.a??1;if(a<=.005)return;campurMode('tambah');pakai(__P.sinarR,{c0:[x,y],n:o.n??8,rot:o.putar??t*.5,a,lb:o.lebar??.14,wr:hex(o.warna||P[4])});penuh()};
const pelangi=(t,x,y,r=420,o={})=>{const k=jp(o.k??1),tb=o.tebal??r*.13,C=o.warna||[P[1],P[5],P[3],P[4],P[2]];if(k<=.005||r<=0)return;
  benda(r*2+60,r+60,()=>{X.translate(0,r/2);C.forEach((c,i)=>{const rr=r-i*tb-tb/2;if(rr<=tb/2)return;X.strokeStyle=c;X.lineWidth=tb+1;X.beginPath();X.arc(0,0,rr,Math.PI,Math.PI+Math.PI*k);X.stroke()})},x,y-r/2,{tetap:k>=1?'pl'+[r,tb,C]:0})};
const penari=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),ps=o.pose||'goyang',kt=o.ketuk??1,c=o.warna||'#2a0f26',ar=o.arah??1,bt=Math.abs(Math.sin(t*Math.PI*kt)),sw=Math.sin(t*Math.PI*kt);if(k<=.005||z<=0)return [x,y-900*z];
  const c4=Math.cos(t*4),sx=ps=='putar'?Math.sign(c4||1)*Math.max(.4,Math.abs(c4)):1;
  benda(900,1000,()=>{X.translate(0,500-bt*20);X.scale(ar*sx,1);X.fillStyle=X.strokeStyle=c;X.lineCap=X.lineJoin='round';const hip=-430;
    for(const s of [-1,1]){X.beginPath();X.moveTo(s*20,hip);X.lineTo(s*(40+(ps=='goyang'?sw*s*20:0)),-140);X.lineTo(s*95,0);X.lineTo(s*15,0);X.lineTo(s*10,hip);X.closePath();X.fill()}
    X.beginPath();X.moveTo(-70,hip);X.lineTo(-90,-700);X.lineTo(90,-700);X.lineTo(70,hip);X.closePath();X.fill();X.beginPath();X.moveTo(-40,-700);X.lineTo(0,-640);X.lineTo(40,-700);X.closePath();X.fillStyle='#fff0d6';X.fill();X.fillStyle=c;
    X.beginPath();X.ellipse(0,-770,46,56,0,0,7);X.fill();X.beginPath();X.arc(0,-800,98,0,7);X.fill();X.lineWidth=40;
    const arm=(pts)=>{X.beginPath();pts.forEach(([a,b],i)=>i?X.lineTo(a,b):X.moveTo(a,b));X.stroke()};
    if(ps=='tunjuk'){arm([[70,-680],[170,-800],[260,-930]]);arm([[-70,-680],[-130,-560],[-60,-470]])}
    else{arm([[70,-680],[150,-600+sw*40],[110,-520+sw*60]]);arm([[-70,-680],[-150,-600-sw*40],[-110,-520-sw*60]])}},x,y-500*z,{z,a:k});return [x,y-900*z]};
// ---------- Iklan Lima Puluhan ----------
const ledakBintang=(t,x,y,r=170,o={})=>{const k=jp(o.k??1),e=__e3(k,7,6),n=o.duri??16,c=o.warna||P[3],ct=o.warnaTeks||'#fff8ea';if(k<=.005||r<=0)return;
  benda(r*2.4,r*2.4,()=>{X.fillStyle=c;X.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n,rr=i%2?r*.78:r;X.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}X.closePath();X.fill();X.strokeStyle='#24323d';X.lineWidth=6;X.stroke();
    X.strokeStyle=ct;X.lineWidth=4;X.setLineDash([10,10]);X.beginPath();X.arc(0,0,r*.66,0,7);X.stroke();X.setLineDash([]);if(o.teks){const L=String(o.teks).split('\n'),fs=r*(L.length>1?.30:.38);X.fillStyle=ct;X.font=`${__TB[F]||400} ${fs|0}px "${F}"`;X.textAlign='center';X.textBaseline='middle';L.forEach((s,i)=>X.fillText(s,0,(i-(L.length-1)/2)*fs*1.05,r*1.2))}},
    x,y,{z:mix(.2,1,e),r:(o.sudut??-12)+Math.sin(t*2)*4+(1-e)*-90,a:Math.min(1,k*3),tetap:'lb'+[r,n,c,ct,o.teks]})};
const atom=(t,x,y,r=200,o={})=>{const k=jp(o.k??1),c=o.warna||'#24323d',c2=o.warna2||P[3];if(k<=.005||r<=0)return;
  benda(r*2.3,r*2.3,()=>{X.strokeStyle=c;X.lineWidth=r*.04;for(let i=0;i<3;i++){X.save();X.rotate(i*Math.PI/3);X.beginPath();X.ellipse(0,0,r,r*.36,0,0,7);X.stroke();const a=t*(2+i*.4)+i*2;X.fillStyle=c2;X.beginPath();X.arc(Math.cos(a)*r,Math.sin(a)*r*.36,r*.08,0,7);X.fill();X.restore()}
    X.fillStyle=c2;X.beginPath();X.arc(0,0,r*.14,0,7);X.fill();X.strokeStyle=c;X.lineWidth=r*.03;X.stroke()},x,y,{z:mix(.3,1,1-(1-k)**3),a:Math.min(1,k*2)})};
const tokohIklan=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),ps=o.pose||'pegang',c=o.warna||P[3],rb=o.rambut||'#6b3e26',e=1-(1-k)**3,wv=Math.sin(t*6)*.25;if(k<=.005||z<=0)return [x,y-600*z];
  const hand=ps=='lambai'?[250,-780]:ps=='tunjuk'?[330,-560]:[300,-360];
  benda(900,1000,()=>{X.translate(0,500);X.lineJoin=X.lineCap='round';const ink='#24323d';X.strokeStyle=ink;X.lineWidth=7;
    X.fillStyle=c;X.beginPath();X.moveTo(-300,0);X.quadraticCurveTo(-300,-300,-130,-340);X.lineTo(130,-340);X.quadraticCurveTo(300,-300,300,0);X.closePath();X.fill();X.stroke();
    X.fillStyle='#fff8ea';X.beginPath();X.moveTo(-130,-340);X.quadraticCurveTo(-60,-280,0,-300);X.quadraticCurveTo(60,-280,130,-340);X.lineTo(70,-360);X.lineTo(0,-330);X.lineTo(-70,-360);X.closePath();X.fill();X.stroke();
    X.fillStyle='#f6c9a8';X.beginPath();X.moveTo(-40,-400);X.lineTo(-40,-330);X.lineTo(40,-330);X.lineTo(40,-400);X.closePath();X.fill();X.stroke();
    X.fillStyle=rb;X.beginPath();X.ellipse(0,-580,170,150,0,0,7);X.fill();X.stroke();X.beginPath();X.ellipse(-150,-470,50,70,-.3,0,7);X.fill();X.stroke();X.beginPath();X.ellipse(150,-470,50,70,.3,0,7);X.fill();X.stroke();
    X.fillStyle='#f6c9a8';X.beginPath();X.ellipse(0,-500,115,135,0,0,7);X.fill();X.stroke();X.fillStyle=rb;X.beginPath();X.moveTo(-120,-540);X.quadraticCurveTo(-60,-660,40,-640);X.quadraticCurveTo(120,-630,125,-540);X.quadraticCurveTo(40,-600,-120,-540);X.closePath();X.fill();
    X.lineWidth=7;for(const s of [-1,1]){X.beginPath();X.arc(s*45,-505,20,Math.PI*1.1,Math.PI*1.9);X.stroke();X.beginPath();X.arc(s*45,-545,24,Math.PI*1.15,Math.PI*1.85);X.stroke();X.fillStyle='rgba(226,78,59,.35)';X.beginPath();X.arc(s*72,-460,22,0,7);X.fill()}
    X.fillStyle='#e24e3b';X.beginPath();X.moveTo(-58,-440);X.quadraticCurveTo(0,-370,58,-440);X.quadraticCurveTo(0,-420,-58,-440);X.closePath();X.fill();X.stroke();X.fillStyle='#fff';X.beginPath();X.moveTo(-44,-434);X.quadraticCurveTo(0,-420,44,-434);X.lineTo(38,-420);X.quadraticCurveTo(0,-410,-38,-420);X.closePath();X.fill();
    X.fillStyle='#fff8ea';for(const s of [-1,1]){X.beginPath();X.arc(s*118,-450,12,0,7);X.fill();X.stroke()}
    X.lineWidth=58;X.strokeStyle=c;X.beginPath();X.moveTo(200,-250);if(ps=='lambai'){X.quadraticCurveTo(300,-450,hand[0],hand[1]+60)}else if(ps=='tunjuk'){X.lineTo(hand[0]-40,hand[1])}else{X.quadraticCurveTo(320,-200,hand[0],hand[1]+40)}X.stroke();
    X.save();X.translate(...hand);if(ps=='lambai')X.rotate(wv);X.fillStyle='#f6c9a8';X.strokeStyle=ink;X.lineWidth=7;X.beginPath();X.ellipse(0,0,40,50,ps=='tunjuk'?1.4:0,0,7);X.fill();X.stroke();
    if(ps=='tunjuk'){X.beginPath();X.ellipse(55,-10,34,12,0,0,7);X.fill();X.stroke()}else if(ps=='lambai'){for(let i=0;i<4;i++){X.beginPath();X.ellipse(-24+i*16,-52,8,24,0,0,7);X.fill();X.stroke()}}X.restore()},x,y-500*z,{z:z*mix(.9,1,e),a:Math.min(1,k*2)});
  return [x+hand[0]*z,y+(hand[1]+500-500)*z]};
const __PRODUK={sabun:(c,l)=>{X.fillStyle=c;X.beginPath();X.roundRect(-150,-90,300,180,40);X.fill();X.stroke();X.fillStyle='#fff8ea';X.beginPath();X.ellipse(0,0,110,58,0,0,7);X.fill();X.stroke();return [0,6,40]},
  kaleng:(c,l)=>{X.fillStyle='#c9ccc8';X.beginPath();X.ellipse(0,-170,110,28,0,0,7);X.fill();X.stroke();X.fillStyle=c;X.fillRect(-110,-170,220,340);X.strokeRect(-110,-170,220,340);X.fillStyle='#fff8ea';X.fillRect(-110,-70,220,140);X.strokeRect(-110,-70,220,140);X.fillStyle='#c9ccc8';X.beginPath();X.ellipse(0,170,110,28,0,0,Math.PI);X.fill();X.stroke();return [0,6,46]},
  botol:(c,l)=>{X.fillStyle=c;X.beginPath();X.moveTo(-40,-230);X.lineTo(40,-230);X.lineTo(40,-150);X.quadraticCurveTo(110,-120,110,-40);X.lineTo(110,200);X.quadraticCurveTo(110,230,80,230);X.lineTo(-80,230);X.quadraticCurveTo(-110,230,-110,200);X.lineTo(-110,-40);X.quadraticCurveTo(-110,-120,-40,-150);X.closePath();X.fill();X.stroke();
    X.fillStyle='#24323d';X.fillRect(-46,-270,92,44);X.fillStyle='#fff8ea';X.beginPath();X.roundRect(-90,-10,180,150,20);X.fill();X.stroke();return [0,66,40]},
  kotak:(c,l)=>{X.fillStyle=c;X.fillRect(-140,-210,280,420);X.strokeRect(-140,-210,280,420);X.fillStyle=P[4];X.beginPath();X.moveTo(-140,-210);X.lineTo(-100,-250);X.lineTo(180,-250);X.lineTo(140,-210);X.closePath();X.fill();X.stroke();X.beginPath();X.moveTo(140,-210);X.lineTo(180,-250);X.lineTo(180,170);X.lineTo(140,210);X.closePath();X.fillStyle=campur(c,'#24323d',.3);X.fill();X.stroke();
    X.fillStyle='#fff8ea';X.beginPath();X.arc(0,-40,110,0,7);X.fill();X.stroke();return [0,-34,48]}};
const produk=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),j=__PRODUK[o.jenis]?o.jenis:'sabun',c=o.warna||P[4],e=__e3(k,7,6);if(k<=.005||z<=0)return;
  benda(460,600,()=>{X.lineJoin='round';X.strokeStyle='#24323d';X.lineWidth=7;const [lx,ly,fs]=__PRODUK[j](c,o.label);if(o.label){X.fillStyle=P[3];X.font=`${__TB[F]||400} ${fs}px "${F}"`;X.textAlign='center';X.textBaseline='middle';X.fillText(o.label,lx,ly,j=='sabun'?200:170)}
    if(j=='sabun'){X.strokeStyle='#24323d';X.lineWidth=4;X.fillStyle='rgba(255,255,255,.7)';for(const [bx,by,br] of [[-130,-150,30],[-70,-190,20],[120,-160,24]]){X.beginPath();X.arc(bx,by,br,0,7);X.fill();X.stroke()}}},x,y,{z:z*mix(.4,1,e),r:(o.sudut??0)+(1-e)*-40,a:Math.min(1,k*2),tetap:'pd'+[j,c,o.label]})};
// ---------- Jendela 1999 ----------
const __bevel=(x0,y0,w,h,inv)=>{X.fillStyle=inv?'#808080':'#ffffff';X.fillRect(x0,y0,w,4);X.fillRect(x0,y0,4,h);X.fillStyle=inv?'#ffffff':'#000000';X.fillRect(x0,y0+h-4,w,4);X.fillRect(x0+w-4,y0,4,h);
  X.fillStyle=inv?'#000000':'#dfdfdf';X.fillRect(x0+4,y0+4,w-8,4);X.fillRect(x0+4,y0+4,4,h-8);X.fillStyle=inv?'#dfdfdf':'#808080';X.fillRect(x0+4,y0+h-8,w-8,4);X.fillRect(x0+w-8,y0+4,4,h-8)};
const __jendela2d=(w,h,judul,aktif,latar)=>{X.fillStyle='#c0c0c0';X.fillRect(-w/2,-h/2,w,h);__bevel(-w/2,-h/2,w,h);const g=X.createLinearGradient(-w/2,0,w/2,0);g.addColorStop(0,aktif?'#000080':'#808080');g.addColorStop(1,aktif?'#1084d0':'#b5b5b5');
  X.fillStyle=g;X.fillRect(-w/2+10,-h/2+10,w-20,52);X.fillStyle='#ffffff';X.font=`700 32px "${B}"`;X.textAlign='left';X.textBaseline='middle';X.fillText(judul||'',-w/2+26,-h/2+37,w-220);
  for(let i=0;i<3;i++){const bx=w/2-62-i*50,by=-h/2+16;X.fillStyle='#c0c0c0';X.fillRect(bx,by,42,38);__bevel(bx,by,42,38);X.fillStyle='#000';if(i==0){X.fillRect(bx+12,by+12,4,4);for(let j=0;j<5;j++){X.fillRect(bx+12+j*4,by+12+j*4,4,4);X.fillRect(bx+28-j*4,by+12+j*4,4,4)}}else if(i==1){X.fillRect(bx+11,by+10,20,4);X.fillRect(bx+11,by+10,3,18);X.fillRect(bx+28,by+10,3,18);X.fillRect(bx+11,by+25,20,3)}else X.fillRect(bx+12,by+25,16,4)}
  if(latar!=='abu'){X.fillStyle='#ffffff';X.fillRect(-w/2+14,-h/2+74,w-28,h-88);__bevel(-w/2+14,-h/2+74,w-28,h-88,1)}};
const jendela=(t,x,y,w=760,h=560,o={})=>{const k=jp(o.k??1),r=[x-w/2+22,y-h/2+82,x+w/2-22,y+h/2-18];if(k<=.005)return r;
  if(k<.4){const s=jp(k/.4),ww=mix(80,w,s),hh=mix(60,h,s),ox=o.dari?mix(o.dari[0],x,s):x,oy=o.dari?mix(o.dari[1],y,s):y;benda(ww+20,hh+20,()=>{X.strokeStyle='#000';X.lineWidth=4;X.setLineDash([8,8]);X.strokeRect(-ww/2,-hh/2,ww,hh)},ox,oy,{})}
  else{const is=o.isi?String(o.isi):'',n=Math.floor(jp(o.ketik??1)*is.length+.0001),kd=is?Math.floor(t*2.5)%2:0;
    benda(w+4,h+4,()=>{__jendela2d(w,h,o.judul,o.aktif!==false,o.latar);if(is){X.fillStyle='#000';X.font=`38px "${B}"`;X.textAlign='left';X.textBaseline='top';const L=is.slice(0,n).split('\n');L.forEach((s,i)=>X.fillText(s,-w/2+34,-h/2+96+i*50,w-70));
      if(kd)X.fillRect(Math.min(-w/2+38+X.measureText(L[L.length-1]).width,w/2-40),-h/2+94+(L.length-1)*50,4,42)}},x,y,{a:jp((k-.4)/.6),tetap:'jd'+[w,h,o.judul,o.aktif,o.latar,is,n,kd]})}
  return r};
const __IKONW={info:()=>{X.fillStyle='#0000c0';X.beginPath();X.arc(0,0,36,0,7);X.fill();X.fillStyle='#fff';X.fillRect(-5,-6,10,26);X.fillRect(-5,-22,10,10)},peringatan:()=>{X.fillStyle='#ffff00';X.beginPath();X.moveTo(0,-38);X.lineTo(40,32);X.lineTo(-40,32);X.closePath();X.fill();X.strokeStyle='#000';X.lineWidth=4;X.stroke();X.fillStyle='#000';X.fillRect(-4,-16,8,30);X.fillRect(-4,18,8,8)},
  tanya:()=>{X.fillStyle='#0000c0';X.beginPath();X.arc(0,0,36,0,7);X.fill();X.fillStyle='#fff';X.font=`700 52px "${B}"`;X.textAlign='center';X.textBaseline='middle';X.fillText('?',0,4)},galat:()=>{X.fillStyle='#ff0000';X.beginPath();X.arc(0,0,36,0,7);X.fill();X.strokeStyle='#fff';X.lineWidth=9;X.beginPath();X.moveTo(-16,-16);X.lineTo(16,16);X.moveTo(16,-16);X.lineTo(-16,16);X.stroke()}};
const dialog=(t,x,y,o={})=>{const k=jp(o.k??1),w=o.lebar??760,h=340,tk=jp(o.tekan??0)>0&&jp(o.tekan??0)<1,tb=[x,y+h/2-57];if(k<=.005)return tb;
  if(k<.4){jendela(t,x,y,w,h,{k});return tb}
  benda(w+4,h+4,()=>{__jendela2d(w,h,o.judul,true,'abu');X.save();X.translate(-w/2+80,-h/2+150);(__IKONW[o.ikon]||__IKONW.info)();X.restore();X.fillStyle='#000';X.font=`32px "${B}"`;X.textAlign='left';X.textBaseline='middle';
    String(o.pesan||'').split('\n').forEach((s,i)=>X.fillText(s,-w/2+150,-h/2+130+i*42,w-190));const bw=170,bx=-bw/2,by=h/2-86;X.fillStyle='#c0c0c0';X.fillRect(bx,by,bw,58);__bevel(bx,by,bw,58,tk);X.strokeStyle='#000';X.lineWidth=2;X.setLineDash([3,3]);X.strokeRect(bx+12,by+12,bw-24,34);X.setLineDash([]);
    X.fillStyle='#000';X.font=`32px "${B}"`;X.textAlign='center';X.fillText(o.tombol||'OK',(tk?2:0),by+30+(tk?2:0))},x,y,{a:jp((k-.4)/.6),tetap:'dl'+[w,o.judul,o.pesan,o.ikon,o.tombol,tk]});return tb};
const kursor=(t,x,y,o={})=>{const kl=jp(o.klik??0),j=o.jenis||'panah';
  if(kl>0&&kl<1)benda(240,240,()=>{X.strokeStyle='rgba(255,255,102,'+(1-kl)+')';X.lineWidth=6;X.beginPath();X.arc(0,0,20+kl*80,0,7);X.stroke()},x,y,{});
  const R=j=='tunggu'?['kkkkkkkkk','kwwwwwwwk','.kwwwwwk.','..kwwwk..','...kwk...','..kwwwk..','.kwwywwk.','kwwyyywwk','kkkkkkkkk']:['k..........','kk.........','kwk........','kwwk.......','kwwwk......','kwwwwk.....','kwwwwwk....','kwwwwwwk...','kwwwwwwwk..','kwwwwwwwwk.','kwwwwwkkkkk','kwwkwwk....','kwk.kwwk...','kk..kwwk...','k....kwwk..','.....kwwk..','......kk...'];
  benda(R[0].length*5+8,R.length*5+8,()=>__spr(R,5),x+R[0].length*2.5*(j=='tunggu'?0:1),y+R.length*2.5*(j=='tunggu'?0:1),{z:o.z??1,tetap:'ks'+j})};
const progres=(t,x,y,w=600,o={})=>{const k=jp(o.k??1),n=Math.max(6,Math.round((w-16)/28)),v=Math.floor(jp(o.nilai??1)*n+.0001);if(k<=.005)return;
  benda(w+20,o.label?130:70,()=>{const yy=o.label?22:0;if(o.label){X.fillStyle='#000';X.font=`32px "${B}"`;X.textAlign='left';X.textBaseline='alphabetic';X.fillText(o.label,-w/2,yy-36,w)}X.fillStyle='#ffffff';X.fillRect(-w/2,yy-24,w,48);__bevel(-w/2,yy-24,w,48,1);
    X.fillStyle='#000080';for(let i=0;i<v;i++)X.fillRect(Math.round(-w/2+10+i*28),yy-16,22,32)},x,y,{a:k,tetap:'pg'+[w,v,o.label]})};
const __IKD={komputer:()=>{__spr(['................','.kkkkkkkkkkkkkk.','.kaaaaaaaaaaaak.','.kakkkkkkkkkkak.','.kaklllllllllak.','.kaklllllllllak.','.kakllllllllak..','.kakkkkkkkkkkak.','.kaaaaaaaaaaaak.','.kkkkkkkkkkkkkk.','.....kaaaak.....','...kkkkkkkkkk...','..kaaaaaaaaaak..','..kaaaaaaaaakk..','..kkkkkkkkkkk...','................'],6,{l:'#008080'})},
  folder:()=>{__spr(['................','..kkkkk.........','.kyyyyyk........','.kyyyyyykkkkkkk.','.kyyyyyyyyyyyyk.','.kooooooooooook.','.kyyyyyyyyyyyyk.','.kyyyyyyyyyyyyk.','.kyyyyyyyyyyyyk.','.kyyyyyyyyyyyyk.','.kyyyyyyyyyyyyk.','.kooooooooooook.','.kkkkkkkkkkkkkk.','................','................','................'],6,{y:'#ffff66',o:'#c8a000'})},
  dokumen:()=>{__spr(['...kkkkkkkk.....','...kwwwwwwkk....','...kwwwwwwkwk...','...kwkkkkwkkkk..','...kwwwwwwwwwk..','...kwkkkkkkkwk..','...kwwwwwwwwwk..','...kwkkkkkkkwk..','...kwwwwwwwwwk..','...kwkkkkkkkwk..','...kwwwwwwwwwk..','...kwkkkkkwwwk..','...kwwwwwwwwwk..','...kkkkkkkkkkk..','................','................'],6)},
  sampah:()=>{__spr(['.....kkkkkk.....','..kkkkkkkkkkkk..','..kaaaaaaaaaak..','..kkkkkkkkkkkk..','...kaakaakaak...','...kaakaakaak...','...kaakaakaak...','...kaakaakaak...','...kaakaakaak...','...kaakaakaak...','...kaakaakaak...','...kaaaaaaaak...','...kkkkkkkkkk...','................','................','................'],6)},
  internet:()=>{__spr(['.....kkkkkk.....','...kkeegggekk...','..keeegggeeeek..','.keggggeeeegggk.','.kgggggeeegggek.','keggggeeeeggeeek','keegggeeeeeeeeek','keeeggeeeeeeeeek','keeeeegggeeeeeek','keeeeeggggeeeeek','.keeeeggggeeeek.','.keeeeegggeeeek.','..keeeeeggeeek..','...kkeeeeeekk...','.....kkkkkk.....','................'],6,{e:'#2038ec',g:'#00a844'})},
  surat:()=>{__spr(['................','................','.kkkkkkkkkkkkkk.','.kwwkwwwwwwkwwk.','.kwwwkwwwwkwwwk.','.kwwwwkwwkwwwwk.','.kwwwwwkkwwwwwk.','.kwwwwwwwwwwwwk.','.kwwwwwwwwwwwwk.','.kwwwwwwwwwwwwk.','.kkkkkkkkkkkkkk.','................','................','................','................','................'],6)}};
const ikonDesktop=(t,x,y,o={})=>{const k=jp(o.k??1),j=__IKD[o.jenis]?o.jenis:'komputer';if(k<=.005)return;
  benda(240,190,()=>{X.translate(0,-30);__IKD[j]();if(o.label){X.font=`28px "${B}"`;X.textAlign='center';X.textBaseline='middle';const tw=Math.min(X.measureText(o.label).width,220);if(o.pilih){X.fillStyle='#000080';X.fillRect(-tw/2-6,58,tw+12,36)}X.fillStyle='#ffffff';X.fillText(o.label,0,77,220)}},x,y,{a:k,tetap:'ik'+[j,o.label,!!o.pilih]})};
const __bilah=(t,jam)=>benda(W,96,()=>{X.fillStyle='#c0c0c0';X.fillRect(-W/2+8,-38,190,76);__bevel(-W/2+8,-38,190,76);X.fillStyle='#008080';X.fillRect(-W/2+26,-14,28,28);X.fillStyle='#ffff66';X.fillRect(-W/2+30,-10,10,10);X.fillStyle='#000';X.font=`700 34px "${B}"`;X.textAlign='left';X.textBaseline='middle';X.fillText('Mulai',-W/2+66,2);
  X.fillStyle='#c0c0c0';X.fillRect(W/2-168,-32,160,64);__bevel(W/2-168,-32,160,64,1);X.fillStyle='#000';X.font=`30px "${B}"`;X.textAlign='center';X.fillText(jam,W/2-88,2)},W/2,H-46,{tetap:'bilah'+jam});
// ---------- Gelombang Psikedelik ----------
const bungaPsiko=(t,x,y,r=280,o={})=>{const k=jp(o.k??1),n=o.kelopak??10,c=o.warna||P[1],c2=o.warna2||P[3],ink=P[2],pu=(o.putar??t*10)*Math.PI/180,e=__e3(k,7,6);if(k<=.005||r<=0)return;
  benda(r*2.5,r*2.5,()=>{X.lineJoin='round';X.strokeStyle=ink;X.lineWidth=r*.035;X.rotate(pu);for(const [rr,cc,off] of [[1,c,0],[.72,c2,Math.PI/n]]){for(let i=0;i<n;i++){const a=i*2*Math.PI/n+off,pl=r*rr*(.92+.08*Math.sin(t*3+i));X.save();X.rotate(a);X.fillStyle=cc;X.beginPath();X.ellipse(pl*.55,0,pl*.5,pl*.2,0,0,7);X.fill();X.stroke();X.restore()}}
    const cs=[P[5],P[0],P[4],P[1]];for(let i=0;i<4;i++){const rr=r*.36*(1-i/4.2),ph=((t*.8+i/4)%1);X.fillStyle=cs[(i+Math.floor(t*.8))%4];X.beginPath();X.arc(0,0,rr,0,7);X.fill();X.stroke()}},x,y,{z:mix(.2,1,e),a:Math.min(1,k*2)})};
const cincinPsiko=(t,x,y,r=300,o={})=>{const k=jp(o.k??1),n=o.n??7,cs=[P[0],P[1],P[3],P[4],P[5]];if(k<=.005||r<=0)return;
  benda(r*2.2,r*2.2,()=>{const rw=r/n,of=(t*rw*.9)%rw,s0=Math.floor(t*.9);for(let i=n+1;i>=0;i--){const rr=i*rw+of;if(rr>r||rr<=0)continue;X.fillStyle=cs[((i-s0)%5+5)%5];X.beginPath();for(let a=0;a<=64;a++){const an=a/64*Math.PI*2,w=rr*(1+.05*Math.sin(an*6+t*2+i));X.lineTo(Math.cos(an)*w,Math.sin(an)*w)}X.closePath();X.fill()}
    X.strokeStyle=P[2];X.lineWidth=r*.03;X.beginPath();X.arc(0,0,r*1.05,0,7);X.stroke()},x,y,{z:mix(.3,1,1-(1-k)**3),a:Math.min(1,k*2)})};
const merpati=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),ar=o.arah??1,f=Math.sin(t*7+x*.01);if(k<=.005||z<=0)return;
  benda(460,360,()=>{X.scale(ar,1);X.lineJoin='round';X.fillStyle='#fff8ea';X.strokeStyle=P[2];X.lineWidth=7;X.beginPath();X.moveTo(-150,10);X.quadraticCurveTo(-40,-40,80,-20);X.quadraticCurveTo(130,-40,160,-20);X.lineTo(185,-10);X.lineTo(155,0);X.quadraticCurveTo(110,40,0,40);X.lineTo(-170,60);X.lineTo(-150,10);X.closePath();X.fill();X.stroke();
    X.beginPath();X.moveTo(-20,0);X.quadraticCurveTo(-60,-60-f*60,-120,-90-f*90);X.quadraticCurveTo(0,-90-f*50,60,-10);X.closePath();X.fill();X.stroke();X.fillStyle=P[2];X.beginPath();X.arc(140,-24,6,0,7);X.fill();
    X.strokeStyle=P[5];X.lineWidth=6;X.beginPath();X.moveTo(180,-6);X.quadraticCurveTo(210,10,230,30);X.stroke();X.fillStyle=P[5];for(let i=0;i<3;i++){X.beginPath();X.ellipse(195+i*12,4+i*9,12,6,.6,0,7);X.fill()}},x,y,{z,a:k})};
Object.assign(RUPA,{
'Piksel 8-Bit':{...RETRO,cetak:'polosR',mentari:__sunyi,tinta:'#101010',teduh:'#101010',ori:'#e03c28',jm:50,jh:50,tinggi:0,pekat:0,ganti:gantiAlas('gPiksel',()=>({w:warnaGanti(3,4,5,'#101010')})),perlu:[...PERLU_R,'gPiksel'],langit:{atas:'#5c94fc',tengah:'#9fc2ff',bawah:'#c84c0c'},surya:['#f8d820','#fcfcfc'],buih:['#9fc2ff','#5c94fc','#101010'],bola:['#fcfcfc','#101010','#00a844']},
'Kaset VHS':{...RETRO,cetak:'vhs',mentari:__sunyi,tinta:'#f3f3f3',teduh:'#05050a',ori:'#ff4f79',jm:51,jh:51,tinggi:8,pekat:.35,ganti:gantiAlas('gSalju',()=>({w:warnaGanti('#2d2d3d','#f3f3f3',0,0)})),perlu:[...PERLU_R,'gSalju'],langit:{atas:'#16161d',tengah:'#1e1e28',bawah:'#2d2d3d'},surya:['#f3f3f3','#38e8ff'],buih:['#2d2d3d','#16161d','#ff4f79'],bola:['#ff4f79','#38e8ff','#f6f930']},
'Lantai Disko':{...RETRO,cetak:'pendar',mentari:__sunyi,tinta:'#fff0d6',teduh:'#1a0816',ori:'#f28f3b',cahaya:-90,jm:52,jh:52,tinggi:0,pekat:0,cy:.36,ganti:gantiAlas('gBusur',()=>({w:warnaGanti(1,5,3,4)})),perlu:[...PERLU_R,'gBusur','sinarR'],langit:{atas:'#2a0d26',tengah:'#4a1c40',bawah:'#8c2f39',batas:.6},surya:['#f2c14e','#f28f3b'],buih:['#8c2f39','#4a1c40','#f2c14e'],bola:['#f2c14e','#f28f3b','#c8553d']},
'Iklan Lima Puluhan':{...RETRO,cetak:'sahaja',mentari:__sunyi,tinta:'#24323d',teduh:'#24323d',ori:'#e24e3b',jm:53,jh:53,tinggi:6,pekat:.18,ganti:gantiAlas('gLedak',()=>({w:warnaGanti(3,'#f5e6c8',4,5)})),perlu:[...PERLU_R,'gLedak'],langit:{atas:'#f5e6c8',tengah:'#f3e2c0',bawah:'#efd9b0'},surya:['#f2b632','#e24e3b'],buih:['#bfe0d8','#f5e6c8','#2a9d8f'],bola:['#bfe0d8','#2a9d8f','#f2b632']},
'Jendela 1999':{...RETRO,cetak:'polosR',mentari:__sunyi,tinta:'#000000',teduh:'#000000',ori:'#000080',jm:54,jh:54,tinggi:0,pekat:0,ganti:gantiAlas('gJendela',()=>({w:warnaGanti('#000080','#c0c0c0','#1084d0',0)})),perlu:[...PERLU_R,'gJendela'],langit:{atas:'#008080',tengah:'#008080',bawah:'#c0c0c0'},surya:['#ffff66','#ffffff'],buih:['#008080','#2f9c9c','#c0c0c0'],bola:['#c0c0c0','#000080','#ffff66']},
'Gelombang Psikedelik':{...RETRO,cetak:'sahaja',mentari:__sunyi,tinta:'#2a0a3a',teduh:'#2a0a3a',ori:'#d7263d',jm:55,jh:55,tinggi:0,pekat:0,ganti:gantiAlas('gCair',()=>({w:warnaGanti(0,1,3,4)})),perlu:[...PERLU_R,'gCair'],langit:{atas:'#ff5d3a',tengah:'#ffb400',bawah:'#2a0a3a'},surya:['#ffb400','#ff5d3a'],buih:['#ffb400','#ff5d3a','#7b2cbf'],bola:['#d7263d','#7b2cbf','#00b4a0']}});
