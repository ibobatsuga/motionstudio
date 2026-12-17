// ---------- Rupa: bahan dan alat tiap gaya. Disisipkan ke dalam AIR di air.js ----------
const VPITA=GLSL+`layout(location=0)in vec2 p;layout(location=1)in vec4 e;out vec4 d;out vec2 P;void main(){d=e;P=p;gl_Position=vec4(p.x/R.x*2.-1.,1.-p.y/R.y*2.,0,1);}`;
const SUMBER={
// Latar cat air: sapuan basah di kertas, pinggir kosong, mekar dari tengah
basah:[VPENUH,`in vec2 P;out vec4 o;uniform vec3 a,b,c,kertas;uniform float t,m,buka,tepi,k;
void main(){float y=P.y/R.y+(nz(P/vec2(1900.,1300.)).r-.5)*.34;vec3 w=mix(a,b,smoothstep(-.05,m,y));w=mix(w,c,smoothstep(m-.05,m+.4,y));
  float g=nz(P/1500.+.2).r,v=nz(P/900.+hl(P/420.)*.24+vec2(t*.002,0)).r,h=nz(P/300.+.3).g;
  float D=.42+1.05*smoothstep(.22,.78,g)+(h-.5)*.28;D*=1.-.42*smoothstep(.50,.60,v);D+=.34*exp(-abs(v-.50)*70.)*smoothstep(.3,.6,nz(P/640.).g);
  vec2 q=min(P,R-P);float s=min(q.x,q.y)-tepi*(.35+1.2*nz(P/560.).r+.45*(nz(P/130.).g-.3));
  s=min(s,buka*length(R)*(.62+.5*nz(P/700.+.4).r)-length((P-R*vec2(.5,.52))*vec2(1.,.86))-(1.-buka)*60.);
  float i=smoothstep(-2.,2.5,s);D=(D+.75*exp(-max(s,0.)/13.))*i*k;o=vec4(kertas*exp(log(clamp(w/kertas,.03,1.))*D),1);}`],
// Noda: pigmen mekar di atas gambar (kali)
noda:[VPENUH,`in vec2 P;out vec4 o;uniform vec2 C;uniform vec3 w;uniform float r,ry,k,bibit,tepi,lembut,liar;
void main(){vec2 d=(P-C)*vec2(1.,r/ry);float n=(nz(P/760.+bibit).r-.5)*1.05+(nz(P/250.+bibit*1.7).g-.5)*.46+(nz(P/80.+bibit).g-.5)*.13;
  float e=r*(1.+n*liar)-length(d),i=smoothstep(-lembut,lembut,e);float D=k*i*(.38+.95*nz(P/560.+bibit*.31).r+(nz(P/170.).g-.5)*.2+tepi*exp(-max(e,0.)/(r*.035+5.)));
  o=vec4(exp(log(max(w,.02))*D),1);}`],
// Sapuan kuas basah sepanjang garis, ujungnya bisa kering
sapuan:[VPITA,`in vec4 d;in vec2 P;out vec4 o;uniform vec3 w;uniform float k,kering,bibit,tepi;
void main(){float T=max(d.w,1.),e=min(d.y,1.-d.y)*T+((nz(P/330.+bibit).r-.5)*.34+(nz(P/95.+bibit).g-.5)*.16)*min(T,160.)-2.;e=min(e,d.z-T*.34*pow(abs(d.y*2.-1.),2.)+(nz(P/70.+bibit).g-.5)*T*.35);float i=smoothstep(-1.5,1.5,e);
  float b=nz(vec2(d.z/1700.+bibit,d.y*1.3+bibit)).g*.55+nz(vec2(d.z/900.,d.y*3.1+bibit)).g*.45,z=kering*smoothstep(.15,1.,d.x);i*=smoothstep(z*.72-.06,z*.72+.06,b+.07);
  float D=k*i*(.5+.8*nz(P/520.+bibit).r+tepi*exp(-max(e,0.)/(T*.04+4.)));o=vec4(exp(log(max(w,.02))*D),1);}`],
// Gunung: pekat di punggung, larut jadi kabut di kaki
gunung:[VPITA,`in vec4 d;in vec2 P;out vec4 o;uniform vec3 w,kertas;uniform float k,pudar,garis,guratan,bibit,al,padat,buka;
void main(){float T=max(d.w,1.),q=d.y*T,n=nz(P/560.+bibit).r,g=nz(vec2(P.x/150.+q/1100.,P.y/900.)+bibit).g*.7+nz(vec2(P.x/60.-q/900.,P.y/420.)+bibit).g*.3;
  float D=exp(-q/pudar)*(.45+1.05*n)+garis*exp(-q/(4.+11.*nz(vec2(P.x/260.+bibit,.3)).r));D+=guratan*smoothstep(.53,.66,g)*exp(-q/(pudar*1.7));
  D*=k*(1.+.4*(nz(P/170.).g-.5));float A=smoothstep(-.8,.8,q)*mix(1.-smoothstep(.30,.97,d.y+(n-.5)*.6),1.,padat);
  A*=mix(smoothstep(60.,330.,T),1.,padat);A*=smoothstep(-.1,.1,buka*1.5-.2-d.y-(n-.5)*.7+.12);o=vec4(kertas*exp(log(clamp(w/kertas,.03,1.))*D)*A,A)*al;}`],
// Sinar memancar
sinar:[VPENUH,`in vec2 P;out vec4 o;uniform vec2 C;uniform vec3 w;uniform float n,s,r0,r1,al,lembut,tegas;
void main(){vec2 d=P-C;float L=length(d),a=atan(d.y,d.x)/6.28318*n+s+(nz(vec2(L/900.,.4)).r-.5)*.10,f=abs(fract(a)-.5)*2.;float z=max(6.28318*L/n,1.);
  float A=smoothstep(.5-1.6/z-lembut,.5+1.6/z+lembut,f)*smoothstep(r0,r0+30.,L)*mix(smoothstep(r1,r1*.45,L),smoothstep(r1+2.,r1-2.,L+mod(floor(a+.5),2.)*r1*.10+(nz(d/300.).g-.5)*22.),tegas)*al;o=vec4(w*A,A);}`],
// Tabir pergantian adegan: k 0..1 menutup, 1..2 membuka
tabir:[VPENUH,`in vec2 P;out vec4 o;uniform vec3 w0,w1,lis;uniform float k,arah,nl;
void main(){float n=nz(P/800.+.3).r-.5,m=nz(P/240.+.1).g-.5,f;if(arah<.5)f=length((P-R*.5)/R*vec2(1.,1.))*1.34+n*.34+m*.07;else if(arah>1.5)f=P.x/R.x+.15*sin(P.y/R.y*6.5+.6)+.05*sin(P.y/R.y*15.+2.);else f=P.x/R.x+(nz(vec2(P.x/1500.,P.y/90.)).g-.5)*.22+(nz(vec2(P.x/900.,P.y/900.)).r-.5)*.2;
  float e=min(k*1.5-.25-f,f-(k-1.)*1.5+.25)*R.x;float i=smoothstep(-1.5,1.5,e);vec3 K=mix(w0,w1,smoothstep(.25,.75,nz(P/900.+.6).r));K*=1.-.30*exp(-max(e,0.)/15.);
  float l=abs(fract(e/26.)-.5)*26.;K=mix(K,lis,smoothstep(4.2,2.8,l)*step(e,26.*nl)*step(.5,nl));o=vec4(K*i,i);}`],
// --- Cetak akhir per bahan ---
catair:[VPENUH,`in vec2 P;out vec4 o;uniform sampler2D S;uniform float t,tepi;uniform vec3 kertas;vec3 s(vec2 q){return texture(S,A(q)).rgb;}
void main(){vec2 q=P+hl(P/240.)*4.6+hl(P/75.)*1.6;vec3 c=s(q),b=vec3(0);for(int i=0;i<12;i++){float a=float(i)*2.3999;b+=s(q+vec2(cos(a),sin(a))*(4.+float(i)*1.5));}b/=12.;
  c*=1.-clamp((b-c)*1.15,0.,.34);vec2 z=min(P,R-P);float e=min(z.x,z.y)-tepi*(.35+1.2*nz(P/560.).r+.45*(nz(P/130.).g-.3)),i=smoothstep(-2.,2.,e);c=mix(kertas,c*(1.-(1.-c)*.55*exp(-max(e,0.)/12.)),i);vec3 w=1.-c;float m=nz(P/620.+.4).r,f=nz(P/330.).a,g=nz(P/205.+.3).a;w*=.80+.40*m;w*=1.+(g-.5)*.85*smoothstep(.02,.3,max(w.r,max(w.g,w.b)));
  c=1.-w;float h=nz(P/430.).a-nz((P+vec2(2.2,2.2))/430.).a;c*=1.+h*.20;c=mix(c,c*vec3(1.,.992,.97),.5);o=vec4(clamp(c,0.,1.)+(f-.5)*.018,1);}`],
tinta:[VPENUH,`in vec2 P;out vec4 o;uniform sampler2D S;uniform float t;uniform vec3 kertas,hitam,merah;vec3 s(vec2 q){return texture(S,A(q)).rgb;}
void main(){vec2 q=P+hl(P/260.)*4.4+hl(P/80.)*1.6;vec3 c=s(q),b=vec3(0);for(int i=0;i<10;i++){float a=float(i)*2.3999;b+=s(q+vec2(cos(a),sin(a))*(5.+float(i)*2.4));}b/=10.;
  vec3 l=vec3(.3,.59,.11);float L=dot(c,l),Lb=dot(b,l),pj=dot(kertas,l);float k=1.-clamp(L/pj,0.,1.),kb=1.-clamp(Lb/pj,0.,1.);k=max(k,kb*.2);k*=.84+.34*nz(P/540.+.2).r;k*=1.+(nz(P/190.).a-.5)*.45;k+=max(0.,k-kb)*.16;
  float R0=max(smoothstep(.10,.26,c.r-max(c.g,c.b)),1.-smoothstep(.10,.22,length(c-merah)));vec3 K=mix(kertas,hitam,clamp(k,0.,1.));K=mix(K,merah*(.92+.16*nz(P/300.).a),R0);
  float y=nz(P/vec2(900.,160.)+hl(P/600.)*.2).b;K*=1.+(y-.5)*.045+(nz(P/380.).a-.5)*.035;vec2 v=P/R-.5;K*=1.-.16*pow(dot(v,v)*1.6,1.5);o=vec4(clamp(K,0.,1.),1);}`],
// Kain batik: tenunan, rembesan lilin, retak halus
kain:[VPENUH,`in vec2 P;out vec4 o;uniform sampler2D S;uniform float t;uniform vec3 retak;vec3 s(vec2 q){return texture(S,A(q)).rgb;}
void main(){vec2 q=P+hl(P/300.)*4.+hl(P/90.)*1.6;vec3 c=s(q);c=mix(c,(s(q+vec2(2.6,0.))+s(q-vec2(2.6,0.))+s(q+vec2(0.,2.6))+s(q-vec2(0.,2.6)))*.25,.45);
  vec2 u=P/640.+hl(P/500.)*.30;float v=abs(nz(u).r-.5)+abs(nz(u*2.3+.4).g-.5)*.35;float r=smoothstep(.026,.006,v)*smoothstep(.42,.62,nz(P/900.+.7).r);float l=dot(c,vec3(.3,.59,.11));c=mix(c,retak,r*.40*smoothstep(.25,.8,l));
  float w=(sin(P.x*1.35)*.5+.5)*(sin(P.y*1.35)*.5+.5);float b=nz(P/vec2(1200.,70.)).g*.5+nz(P/vec2(70.,1200.)).g*.5;c*=.965+.05*w+(b-.5)*.16;c*=.93+.14*nz(P/760.).r;vec2 z=P/R-.5;c*=1.-.22*pow(dot(z,z)*1.6,1.5);o=vec4(clamp(c,0.,1.),1);}`],
// Poster cat atau litografi: butir batu, sapuan kering, kertas
poster:[VPENUH,`in vec2 P;out vec4 o;uniform sampler2D S;uniform float t,butir,sapu,hangat;vec3 s(vec2 q){return texture(S,A(q)).rgb;}
void main(){vec2 q=P+hl(P/320.)*3.6+hl(P/110.)*1.2;vec3 c=s(q);float l=dot(c,vec3(.3,.59,.11));float y=nz(P/vec2(1100.,300.)+hl(P/800.)*.12).b,m=nz(P/700.+.3).r,g=nz(P/330.).a;
  c*=1.+(y-.5)*sapu*smoothstep(1.,.35,l);c*=.95+.10*m;c*=1.+(g-.5)*butir*(1.2-l);c=mix(c,vec3(1.,.97,.89),smoothstep(.80,.92,nz(P/270.+.6).a)*butir*1.1*smoothstep(.7,.2,l));
  vec2 v=P/R-.5;c*=1.-.26*pow(dot(v,v)*1.55,1.6);c=mix(c,c*vec3(1.03,1.,.93),hangat);o=vec4(clamp(c,0.,1.),1);}`],
// Cukil: terang-gelap jadi guratan pahat yang mengikuti bentuk
cukil:[VPENUH,`in vec2 P;out vec4 o;uniform sampler2D S;uniform float t;uniform vec3 kertas,hitam,merah;vec3 s(vec2 q){return texture(S,A(q)).rgb;}
float me(vec3 c){return max(smoothstep(.16,.28,c.r-max(c.g,c.b)),1.-smoothstep(.10,.22,length(c-merah)));}
void main(){vec2 q=P+hl(P/210.)*4.4+hl(P/60.)*2.;vec3 c=s(q),b=(s(q+vec2(9.,0.))+s(q-vec2(9.,0.))+s(q+vec2(0.,9.))+s(q-vec2(0.,9.)))*.25;vec3 l=vec3(.3,.59,.11);
  float rm=me(s(q+vec2(3.5,-2.5))),L=dot(c,l)+.30*me(c),Lb=dot(b,l)+.30*me(b);float a=(nz(P/1500.+.2).r-.5)*2.4+.5;vec2 n=vec2(sin(a),cos(a));
  float u=(dot(P,n)+Lb*64.+(nz(P/520.).r-.5)*40.)/13.5,i=floor(u),f=abs(fract(u)-.5)*2.;float z=nz(vec2(dot(P,vec2(n.y,-n.x))/420.+i*.37,i*.21)).g;
  float w=smoothstep(.15,.80,L)*1.16-.08+(z-.5)*.62*smoothstep(.10,.3,L)*smoothstep(.92,.7,L);float x=smoothstep(-.13,.13,w-f);
  float sisa=smoothstep(.70,.74,nz(vec2(dot(P,vec2(n.y,-n.x))/300.+i*.53,i*.39)).g)*smoothstep(.35,.15,f)*step(L,.16)*.85;x=max(x,sisa);
  vec3 K=mix(kertas,merah*(.9+.2*nz(P/260.).a),rm);K*=.975+.05*nz(P/420.).a;vec3 T=mix(hitam,kertas,smoothstep(.72,.86,nz(P/300.+.4).a)*.62+.05*nz(P/700.).r);
  K=mix(T,K,x);o=vec4(clamp(K,0.,1.),1);}`]};
// air: [jauh, dekat] masing-masing [terang, utama, gelap, kilau]. ori: aksen bawaan gaya, dasar geser warna merek
const RUPA={
'Cat Air Dongeng':{tinta:'#5b5a63',teduh:'#6d6a86',ori:'#7fb7be',geser:.55,cetak:'catair',cetakO:{tepi:40},perlu:['basah','noda','sapuan','gunung','tabir'],bidang:'basah',kertas:'#fbf6ec',tajam:.1,buih:['#fffdf7','#dcebe8','#a9cdd2'],surya:['#f2a7a0','#f2cf7b'],air:[['#dfeeea','#b5d8da','#8fc1c7','#fffdf7'],['#a5d0d4','#6fabb4','#4d8c98','#eef6f1']],tabir:['#8fc4c9','#c9e2dd','#fff',0,0],awan:[1.1,11,'#9dbcc3'],laut:'basah',gunung:{w:'#8fbf9f',k:1,guratan:.25,garis:.5}},
'Tinta Shanshui':{tinta:'#1c1c1c',teduh:'#1c1c1c',ori:'#4a4f4d',geser:0,merah:'#b8322a',cetak:'tinta',perlu:['noda','sapuan','gunung','tabir'],kertas:'#f4f1e8',langit:{atas:'#e9e6db',tengah:'#f6f3ea',bawah:'#eeebe0',kabut:.35},surya:['#b8322a','#c94a3c'],buih:['#fbf9f1','#e4e2d8','#b9bcb6'],air:[['#f3f0e6','#e6e3d8','#a9ada8','#fbf9f1'],['#dedbd0','#b5b8b2','#5c615f','#f6f3ea']],tajam:.85,tabir:['#4a4f4d','#8c918d','#fff',0,0],awan:[0,12,'#b9bcb6'],laut:'tinta',gunung:{w:'#23272a',k:1,guratan:.75,garis:.9}},
'Mega Mendung':{tinta:'#0b2347',teduh:'#0b2347',ori:'#5f9ddb',cetak:'kain',perlu:['sinar','tabir'],langit:{atas:'#0d2750',tengah:'#173f78',bawah:'#24599c',kabut:0},surya:['#d8472a','#ef7a4f'],buih:['#eef6ff','#a9d0f5','#5f9ddb'],air:[['#8fc0ee','#4a86c8','#1f4f91','#eef6ff'],['#4a86c8','#1f4f91','#0d2750','#a9d0f5']]},
'Pinisi Laut':{tinta:'#0a2c42',teduh:'#0f3550',ori:'#f2c57c',geser:0,cetak:'poster',cetakO:{butir:.20,sapu:.16,hangat:.5},perlu:['sinar','tabir'],langit:{atas:'#0f4c6e',tengah:'#3f97ae',bawah:'#f6c986',batas:.40,kabut:.30},surya:['#e8734f','#f8d58f'],buih:['#fffaf0','#cfe9e4','#7dbcc4'],air:[['#a8d8d2','#4fa5b5','#2a86a8','#f7ecd0'],['#3b97ae','#12597c','#0a3d5c','#a9dcd6']]},
'Art Nouveau':{tinta:'#2e3a24',teduh:'#3a4527',ori:'#6f8f4e',cetak:'poster',cetakO:{butir:.26,sapu:.05,hangat:.6},perlu:['sinar','tabir'],langit:{atas:'#c9cfa6',tengah:'#e8e1c5',bawah:'#efdcae',kabut:.2},surya:['#c97b4a','#e6b96a'],buih:['#fbf5df','#e3dcb8','#b8bf90'],air:[['#dfe0bd','#a9b883','#6f8f4e','#fbf5df'],['#9fb27a','#5c7a43','#34472a','#e9e2bf']],tabir:['#5c7a43','#7f9a5a','#e3c46f',2,5]},
'Cukil Kayu':{tinta:'#120e0a',teduh:'#120e0a',ori:'#17120d',geser:0,merah:'#b23a1f',cetak:'cukil',kertas:'#efe3cb',tegas:1,perlu:['sinar','tabir','gunung'],langit:{atas:'#fffdf8',tengah:'#f6f1e4',bawah:'#b9b2a2',kabut:0,batas:.5},surya:['#b23a1f','#c24a2c'],buih:['#ffffff','#b9b4a8','#55504a'],air:[['#d9d4c8','#8d877b','#26221d','#ffffff'],['#77716a','#3a352f','#0c0a08','#f4efe2']],tajam:.5,tabir:['#0d0a07','#0d0a07','#fff',1,0],gunung:{w:'#2a2520',k:1,guratan:.8,garis:1}}};
// Laut sapuan: cat air berlapis atau beberapa garis tinta
const lautSapuan=jenis=>(t,y0,am,o,d,b,h)=>{const tt=jenis=='tinta',n=110,A=[],B=[],ls=RP.air;for(let i=0;i<n;i++){const x=-90+(W+180)*i/(n-1),y=h(x);A.push([x,y]);B.push([x,Math.max(y+60,H+90)])}
  pita(A,B,{prog:__P.gunung,kertas:hex(RP.kertas),w:hex(campur(warna(ls[0][1]),warna(ls[1][tt?1:2]),d)),k:tt?.35+.35*d:(.72+.26*d),pudar:tt?150+90*d:420,garis:tt?.5:.55,guratan:0,bibit:(b*.7)%7,al:1,padat:1,buka:1});
  const m=tt?7:11;for(let i=0;i<m;i++){const u=(i+.4)/m,yy=Math.min(H-y0,560)*u**1.3+16,l=(90+250*rand(i+b))*(1+u),x=((rand(i*3+b)*(W+500)+t*(o.laju??1)*(12+26*d)*(i%2?1:-1))%(W+500)+W+500)%(W+500)-250,y=h(x)+yy;sapuan(t,[[x-l,y+5*Math.sin(t+i)],[x-l*.3,y-7-4*u],[x+l*.35,y+6],[x+l,y-3]],v=>(tt?5+6*d:7+11*u)*Math.sin(Math.PI*v)**.6,tt?'#3a3f3e':ls[1][2],{pekat:tt?.55:.42,kering:tt?.5:0,bibit:i*.7+b,tepi:.2})}return h};
const rupaSiap=n=>{RP={...RUPA[n]};if(typeof RP.laut=='string')RP.laut=lautSapuan(RP.laut);TINTA=RP.tinta||'#0f2f5f';if(RP.warna&&P[3]!=RP.ori)RP.warna={...RP.warna,kain:RP.bidang=='kulit'?campur(P[3],RP.tinta,.35):P[3]};for(const k of [...(RP.perlu||[]),RP.cetak])if(k)__P[k]=program(SUMBER[k][0],GLSL+SUMBER[k][1]);if(RP.cetak){const g=RP;RP.u={kertas:hex(g.kertas||'#ffffff'),hitam:hex(g.tinta),merah:hex(g.merah?P[3]!=g.ori?P[3]:g.merah:P[4]),retak:hex(g.retak||'#12305c'),...g.cetakO}}};
// ---------- Alat cat dan tinta ----------
const noda=(t,x,y,r,c,o={})=>{const a=o.mulai??-9,u=(t-a)/(o.lama||1.6);if(u<=0)return;const j=1-Math.exp(-3.4*u),R=r*j;if(R<2)return;campurMode('kali');gl.enable(gl.SCISSOR_TEST);const ry=o.tinggi?o.tinggi*j:R;gunting(x-R*1.8-9,y-ry*1.8-9,x+R*1.8+9,y+ry*1.8+9);pakai(__P.noda,{C:[x,y],w:hex(c),r:R,ry,k:(o.pekat??.8)*mix(1.5,1,jp(u)),bibit:(o.bibit??(x*.0137+y*.0071))%7,tepi:o.tepi??.55,lembut:o.lembut??2,liar:o.liar??1});penuh();gl.disable(gl.SCISSOR_TEST);campurMode('lapis')};
const tepiPita=(v,lebar,j,n=120)=>{const a0=lengkung(titik(v),n),m=Math.max(6,Math.round(n*jp(j))),A=[],B=[];for(let i=0;i<m;i++){const q=a0[i],e=a0[Math.max(0,i-1)],f=a0[Math.min(n-1,i+1)],h=Math.hypot(f[0]-e[0],f[1]-e[1])||1,l=(typeof lebar=='function'?lebar(i/(n-1)):lebar)*.5,nx=-(f[1]-e[1])/h,ny=(f[0]-e[0])/h;A.push([q[0]+nx*l,q[1]+ny*l]);B.push([q[0]-nx*l,q[1]-ny*l])}return [A,B,a0]};
const sapuan=(t,v,lebar,c,o={})=>{const j=o.j??1;if(j<=.02)return;const [A,B]=tepiPita(v,lebar,j);pita(A,B,{prog:__P.sapuan,mode:'kali',w:hex(c),k:o.pekat??.85,kering:o.kering??.45,bibit:(o.bibit??(v[0][0]*.0091+v[0][1]*.0053))%7,tepi:o.tepi??.45})};
// Satu gugus gunung: x tengah, y kaki, lebar, tinggi
const gunung=(t,x,y,l,h,o={})=>{const n=170,b=o.bibit??1,z=o.tajam??RP.tajam??.4,A=[],B=[],pk=[[.06*(rand(b)-.5),1,.34]];for(let i=0;i<5;i++)pk.push([(i%2?1:-1)*(.20+.52*rand(b+i*3)),.28+.46*rand(b+i*5),.13+.17*rand(b+i*7)]);
  for(let i=0;i<n;i++){const u=i/(n-1)*2-1;let v=0;for(const [c,a,w] of pk){const q=Math.abs(u-c)/w,s=a*mix(Math.exp(-q*q*.55),Math.exp(-(q**3.2)*.42),z);v=v+s-v*s*(a<1?1:.9)}v=jp(v,0,1.05)*(1-u**6);v+=(1-u*u)*(.045*der(u*8+b,3)+.028*der(u*21+b,5)+.012*der(u*57,7))*(.5+z);const X1=x+u*l/2;A.push([X1,y-h*Math.max(0,v)]);B.push([X1,y+(o.kaki??(o.padat?H:0))])}
  pita(A,B,{prog:__P.gunung,kertas:hex(RP.kertas||'#ffffff'),w:hex(o.warna||RP.gunung?.w||'#333333'),k:o.pekat??RP.gunung?.k??1,pudar:o.pudar||h*.34,garis:o.garis??RP.gunung?.garis??.6,guratan:o.guratan??RP.gunung?.guratan??.4,bibit:(b*.73)%7,al:o.a??1,padat:o.padat?1:0,buka:o.buka??1})};
const sinar=(t,x,y,o={})=>{const a=o.a??1;if(a<=0)return;campurMode('lapis');pakai(__P.sinar,{C:[x,y],w:hex(o.warna||P[5]),n:o.n||28,s:(o.putar??.12)*t,r0:o.r0||0,r1:o.r1||Math.hypot(W,H),al:a,lembut:o.lembut??0,tegas:RP.tegas||0});penuh()};
// Pengganti adegan berbahan gaya ini. Waktunya sama dengan sapuan buih
const tabir=(t,a)=>{siram();if(t<=a||t>=a+2.3)return;if(RP.ganti)return RP.ganti(t,2*lajuSapu(t,a));if(RP.cetak=='kain')return tirai(t,a);const [w0,w1,lis,arah,nl]=RP.tabir;campurMode('lapis');pakai(__P.tabir,{w0:hex(warna(w0)),w1:hex(w1),lis:hex(lis),k:2*lajuSapu(t,a),arah,nl});penuh()};
// Bidang cat air: pigmen tidak rata, tepi menumpuk, garis pensil ganda
let __PG;const pigmen=()=>{if(__PG)return __PG;const n=224,c=new OffscreenCanvas(n,n),x=c.getContext('2d'),d=x.createImageData(n,n),v=(a,b,m)=>{const i=Math.floor(a),j=Math.floor(b),s=u=>u*u*(3-2*u),q=(p,r)=>rand(((p%m+m)%m)*7.13+((r%m+m)%m)*91.7+m),f=s(a-i),g=s(b-j);return mix(mix(q(i,j),q(i+1,j),f),mix(q(i,j+1),q(i+1,j+1),f),g)};
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=i/n,b=j/n,w=v(a*6,b*6,6)*.10,l=.55*v((a+w)*4,(b+w)*4,4)+.28*v(a*9,b*9,9)+.17*v(a*24,b*24,24),e=Math.exp(-(((l-.52)/.012)**2)),k=255*Math.min(1,.86+.22*lim((l-.22)/.5)-.07*e),z=(j*n+i)*4;d.data[z]=d.data[z+1]=d.data[z+2]=k;d.data[z+3]=255}
  x.putImageData(d,0,0);return __PG=c};
const bidangBasah=(v,c,o={})=>{const a=keliling(v),q=jalur(a),xs=a.map(u=>u[0]),ys=a.map(u=>u[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),u=Math.min(x1-x0,y1-y0);
  if(c){X.save();const hx=/^#/.test(c);X.fillStyle=hx?campur(c,'#fffdf7',.30):c;X.fill(q);X.clip(q);if(hx&&u>10){const bl=(px,py,r,w,al)=>{const g=X.createRadialGradient(px,py,0,px,py,r),[e,f,h]=__hex(w);g.addColorStop(0,`rgba(${e},${f},${h},${al})`);g.addColorStop(.72,`rgba(${e},${f},${h},${al*.8})`);g.addColorStop(1,`rgba(${e},${f},${h},0)`);X.fillStyle=g;X.fillRect(px-r,py-r,r*2,r*2)},gl=campur(campur(c,RP.teduh,.16),c,.2);
      for(let i=0;i<7;i++)bl(mix(x0,x1,rand(i+x0)),mix(y0,y1,.25+.75*rand(i+y0+9)),u*(.3+.4*rand(i+3)),i%3?c:gl,.5);const tg=X.createLinearGradient(x0,y0,mix(x0,x1,.45),y1);tg.addColorStop(0,'rgba(255,253,247,.42)');tg.addColorStop(.6,'rgba(255,253,247,0)');X.fillStyle=tg;X.fillRect(x0,y0,x1-x0,y1-y0);X.globalCompositeOperation='multiply';const z=Math.max(x1-x0,y1-y0,220)*1.15;X.drawImage(pigmen(),x0-z*.12*rand(x0),y0-z*.12*rand(y0),z,z);X.globalCompositeOperation='source-over';
      X.lineJoin='round';for(const [w,al] of [[u*.10,.16],[u*.045,.26],[Math.min(5,u*.03),.5]]){X.globalAlpha=al;X.strokeStyle=campur(c.slice(0,7),RP.teduh,.36);X.lineWidth=w*2;X.stroke(q)}}X.restore()}
  const w=o.tinta??2.6;if(w>0){const b=[...a,a[0]].filter((_,i)=>i%2==0||a.length<60);X.save();X.globalAlpha*=.82;for(const s of [0,1])kuasX(X,b.map(([x,y],i)=>[x+(s?1.6:0)+1.6*der(i*.21,s+2),y+(s?-1.2:0)+1.6*der(i*.19,s+5)]),w*(s?.6:1),o.garis||TINTA,{n:Math.min(320,80+b.length),tebal:k=>.55+.45*Math.abs(der(k*13+x0,s+8))});X.restore()}return q};
// ---------- Mega Mendung ----------
// Awan bertingkat: tiap pita adalah garis luar yang menyusut ke dalam
const UJUNG=[[-1,.30,.5],[-.74,-.02,.85],[-.42,-.36,.95],[0,-.56,1],[.42,-.38,.95],[.74,-.04,.85],[1,.30,.45],[.60,.44,.42],[.18,.54,.40],[-.24,.54,.40],[-.64,.44,.42]];
const jalurMega=(l,h,b,t)=>{const n=UJUNG.length,v=UJUNG.map(([x,y,s],i)=>{const u=i==0||i==6?.03:.10;return [(x+u*(rand(b+i*3)-.5)+.012*Math.sin(t*.8+i*1.7+b))*l/2,(y+u*(rand(b+i*5)-.5)+.02*Math.sin(t*.9+i*2.3+b))*h/2,s*(.88+.3*rand(b+i*7))*(1+.06*Math.sin(t*1.1+i*1.9+b))]}),q=new Path2D();q.moveTo(v[0][0],v[0][1]);
  for(let i=0;i<n;i++){const [x,y,s]=v[i],[u,w]=v[(i+1)%n],L=Math.hypot(u-x,w-y)||1,tx=(u-x)/L,ty=(w-y)/L,nx=ty,ny=-tx,k=L*s*.98,m=(x+u)/2<0?-1:1,c=i<6?.20*m*L:0;q.bezierCurveTo(x+nx*k-tx*L*.16+tx*c,y+ny*k-ty*L*.16+ty*c,u+nx*k+tx*L*.16+tx*c,w+ny*k+ty*L*.16+ty*c,u,w)}q.closePath();return q};
const warnaMega=n=>{const d=['#f4f9ff',P[4],P[3],warna('#2f6db3'),P[1],warna('#123a70'),warna('#0b2347')];return Array.from({length:n},(_,i)=>{const u=i/(n-1)*(d.length-1),k=Math.min(d.length-2,Math.floor(u));return campur(d[k],d[k+1],u-k)})};
const megaX=(l,o={},t=0)=>{const h=l*(o.gepeng||.46),n=o.lapis||7,c=o.warna?.length>1?o.warna:warnaMega(n),m=c.length,q=jalurMega(l,h,o.bibit??1,t),e=h*.46/m;X.save();X.lineJoin='round';X.strokeStyle=o.garis||'#081a38';X.lineWidth=e*.5;X.stroke(q);X.clip(q);X.fillStyle=c[m-1];X.fill(q);
  for(let i=m-2;i>=0;i--){X.strokeStyle=c[i];X.lineWidth=2*e*(i+1)*(i?1:.78);X.stroke(q)}X.restore()};
const mega=(t,x,y,l,o={})=>{const k=o.k??1;if(k<=.01)return;benda(l*1.25,l*(o.gepeng||.46)*1.6,()=>megaX(l,o,t),x+(o.hanyut??l*.012)*Math.sin(t*.5+(o.bibit??1)*2),y+l*.008*Math.sin(t*.8+(o.bibit??1)),{z:k,r:o.r||0,a:o.a??1})};
const tirai=(t,a)=>{const k=lajuSapu(t,a),u=k<.5?1-k*2:(k-.5)*2,g=W/2*u*1.55,n=H>W?5:4;benda(W,H,()=>{for(const s of [-1,1]){X.fillStyle=warna('#123a70');const f=s*g;const e=W*(.03-.15*Math.min(1,u*4));X.fillRect(s<0?-W/2-9:f-e,-H/2-9,s<0?f+W/2+9+e:W/2-f+e+9,H+18);for(let i=0;i<n*2;i++){const j=i%2,y=-H/2+(i+.5)*H/n/2,l=Math.max(H/n*2.3,W*.46)*(j?.86:1);taruh(f+s*l*(j?.36:.16),y,0,1,()=>megaX(l,{bibit:i*1.7+s},t))}}},W/2,H/2)};
// ---------- Art Nouveau ----------
const gDaun=c=>gambar('daun'+c,300,170,(x,w,h)=>{const l=X;X=x;wadah++;x.translate(20,h/2);x.lineCap=x.lineJoin='round';bidang([[0,0,1],[40,-34],[110,-62],[190,-44],[262,0,1],[190,36],[110,56],[40,30]],c,{tinta:7,serat:6});kuasX(x,[[4,0],[90,-8],[180,-4],[250,0]],5,TINTA);for(let i=0;i<5;i++)for(const s of [-1,1])kuasX(x,[[46+i*36,-3],[66+i*36,s*(16+6*Math.sin(i))],[92+i*36,s*(26-2*i)]],2.6,TINTA);wadah--;X=l});
const gBunga=(c,j)=>gambar('bunga'+c+j,520,520,(x,w,h)=>{const l=X;X=x;wadah++;x.translate(w/2,h/2);x.lineCap=x.lineJoin='round';const pt=(n,r,lb,w0,off)=>{for(let i=0;i<n;i++){const a=i/n*360+off;taruh(0,0,a,1,()=>{const s=1+.10*Math.sin(i*2.1);bidang([[0,0,1],[-lb*.55,-r*.30],[-lb*s,-r*.68],[-lb*.62,-r*.98],[-lb*.10,-r*(j?1.10:.93)*s,j],[lb*.5,-r*1.0],[lb*.98,-r*.70],[lb*.5,-r*.30]],w0,{tinta:6.5,serat:7});for(const g of [-.42,0,.42])kuasX(x,[[0,-r*.16],[g*lb*.7,-r*.45],[g*lb*1.1,-r*.78]],3,campur(w0,TINTA,.55))})}};
  pt(j?6:5,222,j?66:104,c,0);pt(j?6:5,150,j?46:74,campur(c,'#fff3d6',.34),j?30:36);bidang([[0,-40],[34,-22],[40,14],[14,40],[-22,36],[-42,4],[-26,-30]],P[5],{tinta:6});for(let i=0;i<16;i++){const a=i/16*6.283,r=58+16*rand(i);kuasX(x,[[Math.cos(a)*30,Math.sin(a)*30],[Math.cos(a+.1)*r*.8,Math.sin(a+.1)*r*.8],[Math.cos(a)*r,Math.sin(a)*r]],3,TINTA,{tebal:()=>.8});bulat(Math.cos(a)*r,Math.sin(a)*r,6,P[5],{s:TINTA,w:2.5})}wadah--;X=l});
const bunga=(t,x,y,r,o={})=>{const k=o.k??1;if(k<=.02)return;tempel(gBunga(o.warna||P[4],o.runcing?1:0),x,y,{z:r/240*k*(1+.015*Math.sin(t*1.3+x)),r:(o.r||0)+3*Math.sin(t*.7+x*.01)+(1-Math.min(1,k))*-60})};
// Sulur tumbuh sepanjang titik, daun berseling, bunga di ujung
const sulur=(t,v,tebal=26,o={})=>{const j=o.j??1;if(j<=.01)return;const n=160,a=lengkung(titik(v),n),c=o.warna||P[3],L=a.T,nd=o.daun??Math.round(L/170),D=gDaun(o.daunWarna||c);
  for(let i=0;i<nd;i++){const s=(i+.7)/(nd+.4),g=jp((j-s)/.10);if(g<=0)continue;const m=Math.min(n-2,Math.round(s*(n-1))),q=a[m],w=a[m+1],b=Math.atan2(w[1]-q[1],w[0]-q[0])*180/Math.PI+(i%2?1:-1)*(44+8*Math.sin(t*1.1+i))+(1-g)*(i%2?-30:30),z=tebal/26*(.46+.22*rand(i+v[0][0]))*(1-.3*s)*(1-Math.exp(-4*g)*Math.cos(5*g)),e=b*Math.PI/180;tempel(D,q[0]+Math.cos(e)*130*z,q[1]+Math.sin(e)*130*z,{z,r:b})}
  arus(t,v,u=>tebal*(1-.72*u),{j,warna:[campur(c,'#fff3d6',.40),c,campur(c,TINTA,.45),campur(c,'#fff8e2',.7)],garis:3,laju:0,tinta:5,bibit:v[0][0]*.01});
  if(o.bunga){const m=a[Math.round(jp(j)*(n-1))],k=jp((j-.82)/.18);bunga(t,m[0],m[1],o.bunga,{k:1-Math.exp(-4*k)*Math.cos(4.5*k),warna:o.bungaWarna,runcing:o.runcing})}};
const halo=(t,x,y,r,o={})=>{const k=o.k??1;if(k<=.02)return;const g=gambar('halo'+(o.warna||''),1100,1100,(q,w,h)=>{const l=X;X=q;wadah++;q.translate(w/2,h/2);q.lineCap=q.lineJoin='round';bulat(0,0,530,o.warna||P[5],{s:TINTA,w:12});bulat(0,0,498,campur(P[0],'#ffffff',.2),{s:TINTA,w:5});for(let i=0;i<24;i++)taruh(0,0,i*15,1,()=>{bidang([[-50,-492],[-40,-440],[0,-408,1],[40,-440],[50,-492],[0,-497]],i%2?P[3]:P[4],{tinta:5});bulat(0,-456,12,P[5],{s:TINTA,w:3.5})});bulat(0,0,398,P[5],{s:TINTA,w:8});bulat(0,0,374,o.isi||campur(P[1],'#fff7dd',.45),{s:TINTA,w:6});for(let i=0;i<72;i++)taruh(0,0,i*5,1,()=>bulat(0,-386,5,TINTA));wadah--;X=l});tempel(g,x,y,{z:r/530*k,r:t*(o.putar??2.2)+(1-Math.min(1,k))*40})};
// Panel lengkung klasik di tepi layar
const bingkai=(t,o={})=>{const g=gambar('bingkai'+(o.warna||''),W,H,(q,w,h)=>{const l=X;X=q;wadah++;q.lineCap=q.lineJoin='round';const u=Math.min(W,H)/1080,m=34*u,r=(H>W?210:130)*u,ly=new Path2D();const dalam=k=>{const a=m+k,b=new Path2D();b.moveTo(a,h-a-r*.5);b.quadraticCurveTo(a,h-a,a+r*.5,h-a);b.lineTo(w-a-r*.5,h-a);b.quadraticCurveTo(w-a,h-a,w-a,h-a-r*.5);b.lineTo(w-a,a+r);b.bezierCurveTo(w-a,a+r*.35,w-a-r*.55,a+r*.42,w-a-r*.9,a);b.lineTo(a+r*.9,a);b.bezierCurveTo(a+r*.55,a+r*.42,a,a+r*.35,a,a+r);b.closePath();return b};ly.rect(-9,-9,w+18,h+18);ly.addPath(dalam(0));q.fillStyle=o.warna||P[1];q.fill(ly,'evenodd');const e=new Path2D();e.addPath(dalam(-15*u));e.addPath(dalam(0));q.fillStyle=P[5];q.fill(e,'evenodd');for(const [k,z] of [[-15*u,5],[0,7],[11*u,3]]){q.strokeStyle=TINTA;q.lineWidth=z*u;q.stroke(dalam(k))}
  for(const [sx,sy] of [[1,1],[-1,1],[1,-1],[-1,-1]])taruh(sx>0?0:w,sy>0?0:h,0,[sx*u,sy*u],()=>{const z=sy>0?1:.62;for(const [a,b,c] of [[0,10,P[3]],[26,7,P[4]]])kuasX(q,[[18+a,(r/u*1.55+a)*z],[14+a*.8,(r/u*.8)*z],[46+a*.5,52+a*.2],[(r/u*.75)*z,16+a*.7],[(r/u*1.3+a)*z,20+a*.5]],b,c);kuasX(q,[[60,60],[84,40],[104,62],[86,84],[68,72],[78,60]],7,TINTA);bulat(44,44,15,P[4],{s:TINTA,w:4})});wadah--;X=l});tempel(g,W/2,H/2,{al:o.a??1,buka:(o.buka??1)*2})};
// ---------- Pinisi ----------
// Kapal layar Bugis: dua tiang, tujuh layar. y = garis air. Lebar 1100×z, tinggi 1000×z
const pinisi=(t,x,y,z=.8,r=0,o={})=>{const k=o.layar??1,s=(1+.35*Math.sin(t*1.3))*(o.angin??1),kr=o.warna||'#f7ecd2',ky='#7a3f24';benda(1300,1180,()=>{X.translate(-60,90);
  const tali=(a,b,w=3)=>garis([a,b],1,{s:TINTA,w});const layar=(a,b,c,d,w,m=1)=>{if(k<=.02)return;const q=(P,u=1)=>[P[0],mix(a[1],P[1],mix(k,1,1-u))],g=26*s*m,L=(p,q,f)=>[mix(p[0],q[0],f),mix(p[1],q[1],f)],A=a,B=q(b),C=q(c),E=d&&q(d),t2=(p,q,e)=>{const n=L(p,q,.5);return [n[0]+g*e,n[1]+g*.16]};const v=E?[[...A,1],t2(A,B,.15),[...B,1],t2(B,C,.8),[...C,1],t2(C,E,.45),[...E,1],t2(E,A,.12)]:[[...A,1],t2(A,B,1.05),[...B,1],t2(B,C,.6),[...C,1],t2(C,A,.35)];bidang(v,w,{tinta:6,serat:8,gelap:'#d9a86c'});const O=E||C;for(let i=1;i<4;i++){const f=i/4,m1=L(A,B,f),m2=L(O,E?C:B,f);kuasX(X,[m1,[(m1[0]+m2[0])/2+g*.5,(m1[1]+m2[1])/2],m2],2.6,'rgba(110,70,40,.45)',{tebal:()=>.8})}};
  garis([[430,120],[705,20]],1,{s:ky,w:15});garis([[432,116],[703,17]],1,{s:'#b06a3c',w:5});
  tali([170,-520],[700,20]);tali([-190,-430],[170,-520]);tali([-190,-430],[-420,130]);tali([170,-380],[560,74]);
  layar([185,-470],[640,34],[452,66],null,kr);layar([182,-380],[500,74],[340,92],null,campur(kr,'#f2c57c',.28));layar([180,-280],[372,96],[222,104],null,kr,.8);
  for(const [mx,my] of [[170,-540],[-190,-450]]){garis([[mx,130],[mx,my]],1,{s:TINTA,w:21});garis([[mx,130],[mx,my]],1,{s:ky,w:14});garis([[mx-3,130],[mx-3,my]],1,{s:'#b06a3c',w:4})}
  layar([160,-262],[-22,-352],[-96,104],[158,104],kr);layar([162,-510],[-14,-366],[160,-284],null,campur(kr,'#f2c57c',.28),.5);layar([-200,-196],[-366,-268],[-432,92],[-202,92],kr);layar([-198,-424],[-358,-282],[-200,-216],null,campur(kr,'#f2c57c',.28),.5);
  for(const [a,b] of [[[166,-262],[-40,-362]],[[164,112],[-112,112]],[[-196,-196],[-380,-276]],[[-198,100],[-446,100]]]){garis([a,b],1,{s:TINTA,w:14});garis([a,b],1,{s:ky,w:8})}
  const b1=Math.sin(t*3);for(const [mx,my,c] of [[170,-540,P[4]],[-190,-450,P[4]]])bidang([[mx,my,1],[mx+46,my+8+6*b1],[mx+92,my-6-7*b1],[mx+128,my+4,1],[mx+90,my+26-6*b1],[mx+44,my+34+6*b1],[mx,my+30,1]],c,{tinta:4.5});
  bidang([[-470,96,1],[-486,168],[-424,262],[-250,330],[60,344],[290,302],[430,206],[520,86,1],[400,132],[160,164],[-120,166],[-330,140]],'#8a4526',{tinta:9,serat:22});
  bidang([[-474,130],[-330,176],[-120,202],[160,200],[400,166],[498,116],[474,150],[396,200],[160,236],[-120,238],[-330,212],[-470,166]],'#f7ecd2',{tinta:5,bayang:0});
  kuas([[-456,214],[-300,268],[0,290],[260,262],[420,190]],13,P[4]);kuas([[-420,252],[-250,308],[40,322],[270,284]],7,'#5d2c18');
  bidang([[-452,96,1],[-440,30],[-300,26],[-250,40,1],[-246,138],[-330,132]],'#b4703f',{tinta:6,serat:8});for(let i=0;i<3;i++)bidang([[-424+i*52,56,1],[-392+i*52,56,1],[-392+i*52,92,1],[-424+i*52,92,1]],'#f2c57c',{tinta:4,bayang:0});
  bidang([[-40,150],[-32,112],[30,108],[70,120],[74,160]],'#b4703f',{tinta:5});
  for(const [ox,w,c] of [[-196,P[4],'#f2c57c'],[96,'#f7ecd2','#d1495b'],[300,P[4],'#f2c57c']]){const oy=ox>200?84:118;bidang([[ox-17,oy+34],[ox-19,oy-6],[ox-8,oy-24],[ox+9,oy-24],[ox+19,oy-6],[ox+17,oy+34]],w,{tinta:4});bulat(ox,oy-38,13,'#c98a5e',{s:TINTA,w:3.5});bidang([[ox-17,oy-42],[ox-12,oy-58],[ox+12,oy-58],[ox+17,oy-42]],c,{tinta:3.5})}
},x,y-250*z,{z,r})};
