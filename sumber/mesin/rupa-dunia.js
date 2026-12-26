// ---------- Peta langit, lapisan bumi, lab cairan, botani, kota isometrik, voxel. Lanjutan rupa-sains.js ----------
// jm = bahan: 22 ukiran emas, 23 tanah tebal, 24 kaca dan cairan, 25 lempeng botani, 26 balok isometrik, 27 voxel, 28 huruf polos
Object.assign(SUMBER,{
dasarD:[VPENUH,GS+`in vec2 P;out vec4 o;uniform vec3 a,b,c,wb;uniform vec2 C;uniform float t,m,ny;
vec3 G(vec2 q){float y=q.y/R.y;vec3 k=mix(a,b,smoothstep(0.,m,y));return mix(k,c,smoothstep(m,1.,y));}
void main(){vec2 z=P/R-.5;vec3 k=G(P);float e=1.-.22*pow(dot(z,z)*1.7,1.25),y=P.y/R.y;
  if(jm<22.5){k*=1.+(nz(P/3.).a-.5)*.05+gr(P)*.05;vec2 d=P-C;float r=length(d),an=atan(d.y,d.x)*57.2958+t*.6,dr=abs(r-240.*floor(r/240.+.5)),da=abs(an-15.*floor(an/15.+.5))/57.2958*r;
    k=mix(k,vec3(.85,.69,.38),smoothstep(1.4,.3,dr)*step(150.,r)*.12+smoothstep(1.2,.2,da)*step(240.,r)*.06);
    for(int i=0;i<2;i++){float s=i==0?38.:83.;vec2 g=P/s+float(i)*5.1,f=fract(g)-.5,id=floor(g);float h=H1(dot(id,vec2(1.7,31.3))+float(i)*3.);
      if(h>.78){vec2 q0=(H2(id)-.5)*.6;float rr=length(f-q0)*s,tw=.5+.5*sin(t*(1.2+h*3.)+h*50.),sz=i==0?1.3:2.4;k=mix(k,vec3(1.,.94,.80),smoothstep(sz+1.,sz-.4,rr)*tw*(i==0?.55:.9));}}
    e=1.-.42*pow(dot(z,z)*1.7,1.25);}
  else if(jm<23.5){k*=1.+gr(P)*.025;float cl=smoothstep(.58,.75,nz(P/vec2(820.,190.)+vec2(t*.008,.3)).r*.7+nz(P/240.).g*.3);k=mix(k,vec3(1.),cl*.55*smoothstep(.55,.1,y)*smoothstep(.35,.6,lw(a)));e=1.-.12*pow(dot(z,z)*1.7,1.25);}
  else if(jm<24.5){float hz=.70,s=smoothstep(hz-.08,hz+.10,y);k=mix(k,mix(c,vec3(1.),.35),s);k*=1.-.06*exp(-pow((y-hz)/.05,2.));k+=.05*exp(-pow(length((P-C)/R.y),2.)*3.);k*=1.+gr(P)*.012;e=1.-.16*pow(dot(z,z)*1.7,1.25);}
  else if(jm<25.5){k*=1.+gr(P)*.08+(nz(P/3.).a-.5)*.04+(nz(P/vec2(2.,26.)).g-.5)*.03;float fx=smoothstep(.80,.93,nz(P/110.+5.).r)*smoothstep(.45,.8,nz(P/21.+2.).g);k=mix(k,k*vec3(.88,.80,.66),fx*.7);
    float d0=min(min(P.x,R.x-P.x),min(P.y,R.y-P.y));k=mix(k,vec3(.24,.21,.15),smoothstep(1.7,.5,abs(d0-40.))*.6+smoothstep(1.1,.3,abs(d0-50.))*.45);k*=1.-.035*smoothstep(30.,26.,d0);e=1.05-.30*pow(dot(z,z)*1.7,1.25);}
  else if(jm<26.5){k*=1.+gr(P)*.015;vec2 q=P-R*.5;float d1=abs(fract((q.x+2.*q.y)/220.)-.5),d2=abs(fract((2.*q.y-q.x)/220.)-.5);k*=1.-.045*max(smoothstep(1.3,.3,(.5-d1)*98.4),smoothstep(1.3,.3,(.5-d2)*98.4));
    k+=vec3(1.,.96,.88)*.06*exp(-length(P-vec2(R.x*.15,R.y*.08))/(R.y*.45));e=1.-.14*pow(dot(z,z)*1.7,1.25);}
  else{vec2 cp=floor(P/24.)*24.,c2=cp+vec2(0.,24.),dv=vec2(t*.004,.2);float n=nz(cp/vec2(560.,170.)+dv).r*.65+nz(cp/190.+3.).g*.35,n2=nz(c2/vec2(560.,170.)+dv).r*.65+nz(c2/190.+3.).g*.35;
    k=mix(k,mix(vec3(.86,.93,1.),vec3(1.),step(.60,n2)),step(.60,n)*smoothstep(.24,.34,y)*smoothstep(.68,.46,y)*.95);e=1.-.10*pow(dot(z,z)*1.7,1.25);}
  o=vec4(k*e,1);}`],
lekatD:[SUMBER.guntingan[0],GS+`in vec2 P;out vec4 o;uniform sampler2D G;uniform vec4 m;uniform vec2 q0,z;uniform float al,bk,tt,tg,gel0,lod,sk;uniform vec3 wb;
vec2 L(vec2 p){vec2 d=p-q0;return vec2(m.w*d.x-m.z*d.y,m.x*d.y-m.y*d.x)/(m.x*m.w-m.z*m.y);}
vec4 S(vec2 p,float l){vec2 u=L(p)/z+.5,b=step(vec2(0.),u)*step(u,vec2(1.));float w=b.x*b.y;if(bk<1.)w*=smoothstep(0.,.05,bk*1.1-u.x-.05*nz(u*.9).g);if(tt>0.)w*=smoothstep(0.,.05,u.x-tt*1.1+.05*nz(u*.9).g);return textureLod(G,vec2(u.x,1.-u.y),max(l,0.))*w;}
float tepi(float l){vec2 e=vec2(2.5,0.);return max(length(S(P+e,l)-S(P-e,l)),length(S(P+e.yx,l)-S(P-e.yx,l)));}
void main(){vec2 v=L(P)*sk,so=-vec2(tg*.35,tg*.85);float by=0.,ls=lod+log2(max(tg*.55,1.));
  if(gel0>0.){for(int i=0;i<10;i++){float a=float(i)*2.4;by+=S(P+so+vec2(cos(a),sin(a))*tg*.8*sqrt(float(i)/9.),ls).a;}by*=.1*gel0;}
  vec4 c=S(P,lod);float a=c.a;vec3 h=c.rgb/max(a,.004);
  if(jm>27.5)c=vec4(h*a,a);
  else if(jm<22.5){float in2=smoothstep(.88,1.,S(P,lod+2.2).a)*smoothstep(.9,1.,a);h*=mix(1.,.88+.24*smoothstep(-.3,1.,sin(dot(v,vec2(.6,.8))/60.)),smoothstep(.05,.25,h.r-h.b));
    float A=a*mix(1.,.28+.72*arsir(v,.62,6.5,1.7),in2*step(lw(h),.78));c=vec4(h*A,A);}
  else if(jm<23.5){if(a>.004){h*=.91+.18*pori(v);h=mix(h,h*.52,smoothstep(.06,.16,tepi(lod))*.8);}c=vec4(h*a,a);}
  else if(jm<24.5){if(a>.004){float in2=smoothstep(.80,1.,S(P,lod+2.5).a),ch=max(h.r,max(h.g,h.b))-min(h.r,min(h.g,h.b));h=mix(h,h*.84,(1.-in2)*smoothstep(.2,.4,ch)*step(.9,a));}c=vec4(h*a,a);}
  else if(jm<25.5){if(a>.004){vec2 D=vec2(.6,.8);float sd=0.;for(int i=0;i<3;i++){float s=10.*exp2(float(i));sd=max(sd,smoothstep(.7,.95,S(P-D*s*.5,lod+log2(s*.5)).a)*(1.-S(P+D*s*.35,lod).a));}
      float in2=smoothstep(.80,.98,S(P,lod+1.8).a),ht=clamp(arsir(v,.9,7.,1.3)*sd+arsir(v,-.7,9.,1.1)*smoothstep(.5,.9,sd),0.,1.);vec3 ink=h*.36,wash=mix(gp,h,.62)*(.94+.12*nz(v/40.).g);
      h=mix(mix(wash,ink,ht*.7),ink,(1.-in2)*.92);}c=vec4(h*a,a);}
  else if(jm<26.5){h*=1.+gr(v)*.015;c=vec4(h*a,a);}
  else{if(a>.004)h*=1.-.14*smoothstep(.05,.14,tepi(lod));c=vec4(h*a,a);}
  o=(c+vec4(wb*by,by)*(1.-c.a))*al;}`],
tanahD:[VPENUH,GS+`in vec2 P;out vec4 o;uniform vec3 w0,w1,wb;uniform vec4 b;uniform float n,jr,tj,tg,al,gs;
float h(float x,float i){float u=(x-gs)/b.z+b.w+i*.37,s=.55*sin(u)+.30*sin(u*2.13+b.w*1.7+i)+.15*sin(u*4.7+b.w*.6),v=u*.3,f=fract(v);float a=(2.-4.*abs(f-.5))*(.72+.28*sin(floor(v)*5.1+b.w))-1.;return b.x+i*jr-b.y*mix(s,a,tj);}
void main(){vec4 A=vec4(0.);for(float i=0.;i<n;i++){float f=n>1.5?i/(n-1.):0.;vec2 v=P-vec2(gs,0.)+i*vec2(91.,57.);vec3 w=mix(w0,w1,f),k=w;float cv;
  if(jm>26.5){float xs=floor((P.x-gs)/48.)*48.+24.+gs,y=floor(h(xs,i)/24.+.5)*24.,e=P.y-y,gx=abs(fract((P.x-gs)/48.)-.5)*48.,gy=abs(fract(e/24.)-.5)*24.;cv=smoothstep(-.5,.5,e);k=mix(w*1.18+.03,w,step(24.,e));k*=1.-.10*max(step(22.5,gx),step(10.5,gy)*step(24.,e));}
  else{float y=h(P.x,i),sl=(h(P.x+2.,i)-h(P.x-2.,i))/4.,e=(P.y-y)/sqrt(1.+sl*sl);
    if(jm<22.5){cv=smoothstep(-.8,.8,e);k=w*(1.-.18*smoothstep(0.,420.,e));k=mix(k,vec3(.85,.69,.38),smoothstep(2.6,.8,abs(e-1.5)));}
    else if(jm<23.5){cv=smoothstep(-.8,.8,e);k=w*(.9+.2*pori(v));k=mix(k,k*.52,smoothstep(5.,2.,abs(e-2.5)));}
    else if(jm<24.5){cv=smoothstep(-.8,.8,e);k=w*(1.-.10*smoothstep(0.,240.,e));k=mix(k,k*.88+.12,smoothstep(5.,0.,e)*step(-.8,e));}
    else if(jm<25.5){cv=max(smoothstep(2.2,.8,abs(e)),step(0.,e)*smoothstep(80.,45.,e)*arsir(v,.6,8.,1.4)*.85);k=w*.4;}
    else{cv=smoothstep(-.8,.8,e);k=mix(w*1.10+.03,w,smoothstep(22.,26.,e));}}
  A=A*(1.-cv)+vec4(k*cv,cv);}
  o=A*al;}`],
// Tirai: cakram peta bintang yang berputar membesar menutup layar, lalu lubangnya membuka
gRasi:[VPENUH,GSW+`void main(){vec2 c0=R*vec2(.5,.48),d=P-c0;float Dm=length(R)*.62,u=k<1.?k:k-1.;u=u*u*(3.-2.*u);float dd=length(d),an=atan(d.y,d.x)*57.2958+k*40.,cv,ed;
  vec3 col=mix(w[0],w[1],smoothstep(0.,Dm,dd));float dr=abs(dd-140.*floor(dd/140.+.5)),da=abs(an-10.*floor(an/10.+.5))/57.2958*dd;
  col=mix(col,w[2],smoothstep(1.6,.4,dr)*.55+smoothstep(1.2,.3,da)*smoothstep(26.,22.,mod(dd,140.))*.45);
  vec2 g=P/38.,id=floor(g);col=mix(col,w[3],step(.93,H1(dot(id,vec2(1.7,31.3))))*smoothstep(2.2,.4,length(fract(g)-.5-(H2(id)-.5)*.5)*38.)*.9);
  if(k<1.){float rr=max(u*Dm,1.);cv=smoothstep(rr+1.,rr-1.,dd)*step(.0005,u);col=mix(col,w[2],smoothstep(5.,2.,abs(dd-rr+8.))*smoothstep(40.,90.,rr));}
  else{float hr=u*Dm;cv=step(u,.9995)*smoothstep(hr-1.,hr+1.,dd);col=mix(col,w[2],smoothstep(5.,2.,abs(dd-hr-8.))*smoothstep(.0,.06,u));}
  o=vec4(col*cv,cv);}`],
// Tirai: lapisan tanah naik dari bawah menutup layar, lalu terus naik keluar
gGali:[VPENUH,GSW+`void main(){float u=k<1.?k:k-1.;u=u<.5?4.*u*u*u:1.-pow(-2.*u+2.,3.)/2.;float L0=R.y+160.,top,cv;
  if(k<1.){top=mix(R.y+80.,-80.,u);cv=smoothstep(-.8,.8,P.y-top-12.*sin(P.x/150.)-6.*sin(P.x/53.+1.));}
  else{float bt=mix(R.y+80.,-80.,u);top=bt-L0;cv=smoothstep(-.8,.8,bt-P.y+12.*sin(P.x/150.+2.)+6.*sin(P.x/47.));}
  float sy=P.y-top,bh=L0/4.,bi=floor((sy+26.*sin(P.x/190.)+12.*sin(P.x/71.+1.3))/bh),fb=fract((sy+26.*sin(P.x/190.)+12.*sin(P.x/71.+1.3))/bh)*bh;vec2 q=vec2(P.x,sy);
  vec3 col=bi<.5?w[0]:bi<1.5?w[1]:bi<2.5?w[2]:w[3];col*=.90+.20*pori(q);col=mix(col,col*.55,smoothstep(6.,2.,fb)*step(.5,bi));
  vec4 vr=vor(q,40.,1.);col=mix(col,col*1.2+.05,smoothstep(.35,.22,length(q-vr.xy)/40.)*step(.65,H1(vr.w*3.7))*.6);o=vec4(col*cv,cv);}`],
// Tirai: cairan naik dari bawah dengan gelembung, lalu surut ke bawah
gCairan:[VPENUH,GSW+`void main(){float u=k<1.?k:k-1.;u=u*u*(3.-2.*u);float s=k<1.?mix(R.y+70.,-70.,u):mix(-70.,R.y+70.,u),e=P.y-s-14.*sin(P.x/120.+t*3.)-7.*sin(P.x/53.-t*4.),cv=smoothstep(-1.,1.,e);
  vec3 col=mix(w[0],w[1],clamp(e/R.y,0.,1.));col=mix(col,mix(col,w[2],.6),smoothstep(9.,0.,e)*step(-1.,e));
  vec2 q=(P+vec2(0.,t*140.))/80.,id=floor(q),f=fract(q)-.5-(H2(id)-.5)*.4;float hh=H1(dot(id,vec2(3.1,17.7))),bd=abs(length(f)-.10-.14*H1(hh*9.))*80.;
  col=mix(col,w[2],step(.72,hh)*smoothstep(2.5,.5,bd)*.7*step(20.,e));o=vec4(col*cv,cv);}`],
// Tirai: lempeng botani baru bergeser masuk dari kanan, lalu terus ke kiri
gPlat:[VPENUH,GSW+`void main(){float u=k<1.?k:k-1.;u=u<.5?4.*u*u*u:1.-pow(-2.*u+2.,3.)/2.;float Wd=R.x+160.,lf,rt,cv,ed;
  if(k<1.){lf=mix(R.x+80.,-80.,u);rt=lf+Wd;cv=smoothstep(-.8,.8,P.x-lf);ed=P.x-lf;}else{rt=mix(R.x+80.,-80.,u);lf=rt-Wd;cv=smoothstep(-.8,.8,rt-P.x);ed=rt-P.x;}
  vec2 q=vec2(P.x-lf-80.,P.y);vec3 col=w[0]*(1.+gr(q)*.07+(nz(q/3.).a-.5)*.04);col=mix(col,col*vec3(.88,.80,.66),smoothstep(.80,.93,nz(q/110.+5.).r)*smoothstep(.45,.8,nz(q/21.+2.).g)*.7);
  float d0=min(min(q.x,R.x-q.x),min(q.y,R.y-q.y));col=mix(col,w[2],smoothstep(1.7,.5,abs(d0-40.))*.6+smoothstep(1.1,.3,abs(d0-50.))*.45);
  col*=1.-.14*smoothstep(50.,0.,ed);float sh=(1.-cv)*smoothstep(-50.,0.,ed)*.30;o=vec4(col*cv,cv)+vec4(wb*sh,sh)*(1.-cv);}`],
// Tirai: ubin belah ketupat isometrik muncul bergelombang dari atas, lalu menyusut
gIso:[VPENUH,GSW+`void main(){float L=200.;vec2 g=vec2((P.x+2.*P.y)/L,(2.*P.y-P.x)/L),id=floor(g),f=fract(g)-.5;float dl=clamp((id.x+id.y+1.)*L/4./R.y,0.,1.)*.5+H1(dot(id,vec2(3.1,7.7)))*.08,
  s=k<1.?clamp((k-dl)/.38,0.,1.):1.-clamp((k-1.-dl)/.38,0.,1.);s=s*s*(3.-2.*s);float hs=s*.505,cv=step(.0001,s)*smoothstep(hs+.008,hs-.008,max(abs(f.x),abs(f.y)));
  vec3 col=mix(w[0],w[1],step(.5,H1(dot(id,vec2(5.3,1.9))))*.5);col=mix(col,col*.80,step(hs-.07,max(f.x,f.y)));col=mix(col,col*1.12+.04,step(hs-.05,-min(f.x,f.y)));o=vec4(col*cv,cv);}`],
// Tirai: balok berjatuhan dari atas menumpuk sampai penuh, lalu runtuh ke bawah
gVoxel:[VPENUH,GSW+`void main(){float cs=R.x/9.,nr=ceil(R.y/cs),cx=floor(P.x/cs),fx=P.x/cs-cx,cv=0.,fy=0.,rid=0.;
  for(int j=0;j<24;j++){float r=float(j);if(r>=nr)break;float rb=nr-1.-r,s,off;
    if(k<1.){s=clamp((k-rb/nr*.5-H1(cx*3.1+r*7.7)*.1)/.36,0.,1.);off=-pow(1.-s,2.)*R.y*1.1;}else{s=1.-clamp((k-1.-rb/nr*.5-H1(cx*5.3+r*1.7)*.1)/.36,0.,1.);off=pow(1.-s,2.)*R.y*1.1;}
    float tp=r*cs+off;if(s>.0001&&P.y>=tp&&P.y<tp+cs){cv=1.;fy=(P.y-tp)/cs;rid=r;}}
  float hh=H1(cx*7.3+rid*3.9);vec3 col=hh<.25?w[0]:hh<.5?w[1]:hh<.75?w[2]:w[3];col=mix(col,col*1.2+.04,step(fy,.13));col=mix(col,col*.78,max(step(.87,fy),step(.87,fx)));col=mix(col,col*1.08,step(fx,.10));o=vec4(col*cv,cv);}`]});
const latarD=o=>{const t=o.t||0,gp=hex(RP.kertas||RP.langit.tengah);for(const n of ['lekatD','tanahD'])if(__P[n])pakai(__P[n],{gp});campurMode('lapis');pakai(__P.dasarD,{t,jm:RP.jm,tk:__tik(t),m:o.batas??.5,a:hex(o.atas),b:hex(o.tengah),c:hex(o.bawah),wb:hex(RP.teduh),C:[o.x??W/2,o.y??H*(H>W?.46:.50)],ny:o.nyala??1});penuh()};
const DUNIA={...SAINS,latar:latarD,pg:'lekatD',pb:'tanahD',jt:28};
const PERLU_D=['dasarD','lekatD','tanahD'];
Object.assign(RUPA,{
'Peta Langit':{...DUNIA,cetak:'pendar',tinta:'#f3e6c4',teduh:'#050b18',ori:'#d9b061',jm:22,jh:22,ganti:gantiAlas('gRasi',()=>({w:warnaGanti(1,0,3,2)})),perlu:[...PERLU_D,'gRasi'],langit:{atas:'#0b1730',tengah:'#0f1f42',bawah:'#142850'},surya:['#d9b061','#f3e6c4'],buih:['#f3e6c4','#7ea6d8','#0b1730']},
'Lapisan Bumi':{...DUNIA,tinta:'#2c1d14',teduh:'#1a100a',ori:'#7a4a2b',jm:23,jh:23,tinggi:4,ganti:gantiAlas('gGali',()=>({w:warnaGanti(3,4,5,2)})),perlu:[...PERLU_D,'gGali'],langit:{atas:'#9ed8e6',tengah:'#b8e5ee',bawah:'#cfeef2'},surya:['#f0c04c','#fff4c9'],buih:['#ffffff','#cfeef2','#9ed8e6']},
'Lab Cairan':{...DUNIA,tinta:'#16243a',teduh:'#8fa3bf',ori:'#ff5d8f',jm:24,jh:24,tinggi:10,pekat:.22,ganti:gantiAlas('gCairan',()=>({w:warnaGanti(3,4,0,5)})),perlu:[...PERLU_D,'gCairan'],langit:{atas:'#f1f7ff',tengah:'#e8f1fd',bawah:'#dbe9fb'},surya:['#ffc145','#ffffff'],buih:['#ffffff','#dbe9fb','#bcd2ee']},
'Ensiklopedia Botani':{...DUNIA,kertas:'#f5f0dc',tinta:'#26351f',teduh:'#6b5f45',ori:'#4b7a3d',jm:25,jh:25,ganti:gantiAlas('gPlat',()=>({w:warnaGanti(0,1,2,5)})),perlu:[...PERLU_D,'gPlat'],langit:{atas:'#f5f0dc',tengah:'#f1ebd3',bawah:'#e6e0c0'},surya:['#d6a73d','#f5f0dc'],buih:['#f5f0dc','#e6e0c0','#26351f']},
'Kota Isometrik':{...DUNIA,tinta:'#1b2547',teduh:'#7d8fc4',ori:'#4a6cf7',jm:26,jh:26,tinggi:6,pekat:.16,ganti:gantiAlas('gIso',()=>({w:warnaGanti(3,5,4,1)})),perlu:[...PERLU_D,'gIso'],langit:{atas:'#e9f0ff',tengah:'#dfe8fe',bawah:'#c9d8fb'},surya:['#ff9b54','#ffffff'],buih:['#ffffff','#e9f0ff','#c9d8fb']},
'Balok Voxel':{...DUNIA,tinta:'#1f2a44',teduh:'#3c5a7a',ori:'#4caf50',jm:27,jh:27,tinggi:5,pekat:.14,ganti:gantiAlas('gVoxel',()=>({w:warnaGanti(3,4,3,4)})),perlu:[...PERLU_D,'gVoxel'],langit:{atas:'#8fd3ff',tengah:'#b3e2ff',bawah:'#d6f1ff'},surya:['#ffe27a','#ffffff'],buih:['#ffffff','#d6f1ff','#8fd3ff']}});
const __hs=s=>{let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return h};
const __poly=(a,c)=>{X.fillStyle=X.strokeStyle=c;X.lineWidth=1.2;X.beginPath();a.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.closePath();X.fill();X.stroke()};
// ---------- Peta Langit ----------
const __bintang=(x,y,r,c,c2)=>{X.fillStyle=c;X.globalAlpha=.2;X.beginPath();X.arc(x,y,r*1.9,0,7);X.fill();X.globalAlpha=1;X.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,rr=i%2?r*.3:r;X.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}X.closePath();X.fill();X.fillStyle=c2;X.beginPath();X.arc(x,y,r*.3,0,7);X.fill()};
const rasi=(t,v,o={})=>{if(!v||!v.length)return;const g=o.garis||v.slice(1).map((_,i)=>[i,i+1]),j=jp(o.j??1);if(j<=.005)return;const J=Math.round(j*g.length*10),c=o.warna||P[3],c2=o.bintang||P[2],f=Math.round(t*5)%10,tb=o.tebal??3;
  bendaJalur(v.map(q=>[q[0],q[1]]),60,()=>{X.lineCap='round';X.strokeStyle=c;X.lineWidth=tb;g.forEach(([a,b],i)=>{const u=jp(J/10-i);if(u<=0||!v[a]||!v[b])return;X.beginPath();X.moveTo(v[a][0],v[a][1]);X.lineTo(mix(v[a][0],v[b][0],u),mix(v[a][1],v[b][1],u));X.stroke()});
    v.forEach((q,i)=>__bintang(q[0],q[1],(6+(q[2]??1)*8)*(1+.14*Math.sin(f/10*6.2832+i*2.1)),c,c2))},{a:jp(j*8),tetap:'rasi'+__hs(JSON.stringify([v,g]))+[J,f,c,c2,tb]})};
const cakram=(t,x,y,r,o={})=>{const j=jp(o.j??1);if(j<=.01||!(r>20))return;const c=o.warna||P[3],uk=Math.max(18,r*.06);
  benda(r*2+60,r*2+60,()=>{X.strokeStyle=X.fillStyle=c;for(const [rr,lw] of [[r,4],[r*.955,2],[r*.80,3],[r*.775,1.5]]){X.lineWidth=lw;X.beginPath();X.arc(0,0,rr,0,7);X.stroke()}
    for(let i=0;i<72;i++){const a=i*Math.PI/36,mj=i%6==0,l=mj?r*.07:r*.035;X.lineWidth=mj?3:1.6;X.beginPath();X.moveTo(Math.cos(a)*r*.955,Math.sin(a)*r*.955);X.lineTo(Math.cos(a)*(r*.955-l),Math.sin(a)*(r*.955-l));X.stroke()}
    X.font=`600 ${uk}px "${F}"`;X.textAlign='center';X.textBaseline='middle';for(let i=0;i<12;i++){X.save();X.rotate(i*Math.PI/6);X.fillText(i*30+'°',0,-r*.842);X.restore()}
    X.lineWidth=1.6;for(let i=0;i<12;i++){const a=i*Math.PI/6+Math.PI/12;X.beginPath();X.moveTo(Math.cos(a)*r*.775,Math.sin(a)*r*.775);X.lineTo(Math.cos(a)*r*.70,Math.sin(a)*r*.70);X.stroke()}
    X.setLineDash([2,12]);X.lineWidth=3;X.beginPath();X.arc(0,0,r*.70,0,7);X.stroke();X.setLineDash([]);
    for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4,px=Math.cos(a)*r*.7375,py=Math.sin(a)*r*.7375,s=r*.03;X.beginPath();X.moveTo(px+Math.cos(a)*s*1.6,py+Math.sin(a)*s*1.6);X.lineTo(px-Math.sin(a)*s,py+Math.cos(a)*s);X.lineTo(px-Math.cos(a)*s*1.6,py-Math.sin(a)*s*1.6);X.lineTo(px+Math.sin(a)*s,py-Math.cos(a)*s);X.closePath();X.fill()}},
    x,y,{r:(o.sudut||0)+t*(o.putar??2),a:j,z:.92+.08*j,tetap:'cakram'+[Math.round(r),c]})};
const meteor=(t,x,y,o={})=>{const m0=o.mulai??0,ul=o.ulang??4,dur=o.lama??.9;if(t<m0)return;const u=((t-m0)%ul)/dur;if(u>=1)return;const an=(o.sudut??150)*Math.PI/180,L=o.panjang??420,c=o.warna||P[2],hx=x+Math.cos(an)*L*u,hy=y+Math.sin(an)*L*u,tl=Math.min(L*u,L*.45)*(1-u*.4),tx=hx-Math.cos(an)*tl,ty=hy-Math.sin(an)*tl;
  bendaJalur([[hx,hy],[tx,ty]],30,()=>{X.lineCap='round';X.strokeStyle=X.fillStyle=c;for(let i=0;i<10;i++){const a=i/10,b=(i+1)/10;X.globalAlpha=(1-a)*(1-u*.6);X.lineWidth=6*(1-a*.8);X.beginPath();X.moveTo(mix(hx,tx,a),mix(hy,ty,a));X.lineTo(mix(hx,tx,b),mix(hy,ty,b));X.stroke()}X.globalAlpha=1-u*.5;X.beginPath();X.arc(hx,hy,7,0,7);X.fill();X.globalAlpha=1},{})};
// ---------- Lapisan Bumi ----------
const __tabur=(a,b,gs,cs,i,fn)=>{for(let yw=Math.floor((a+gs)/cs)*cs;yw<b+gs+cs;yw+=cs)for(let xw=-cs;xw<W+cs;xw+=cs){const r=rand(xw*1.31+yw*7.17+i*13.7);fn(xw+rand(r*91)*cs,yw-gs+rand(r*37+1)*cs,r)}};
const __dot=(x,y,rx,ry,c)=>{X.fillStyle=c;X.beginPath();X.ellipse(x,y,rx,ry,0,0,7);X.fill()};
const __corak={
  tanah:(c,a,b,gs,i)=>__tabur(a,b,gs,46,i,(x,y,r)=>__dot(x,y,3+r*5,3+r*4,campur(c,r<.5?'#000000':'#ffffff',.16))),
  rumput:(c,a,b,gs,i)=>__tabur(a,b,gs,40,i,(x,y,r)=>r<.6&&__dot(x,y,5+r*6,3,campur(c,r<.3?'#ffffff':'#000000',.12))),
  pasir:(c,a,b,gs,i)=>__tabur(a,b,gs,22,i,(x,y,r)=>__dot(x,y,1.8+r*1.6,1.8+r*1.6,campur(c,r<.5?'#ffffff':'#000000',.2))),
  kerikil:(c,a,b,gs,i)=>__tabur(a,b,gs,64,i,(x,y,r)=>r<.75&&__dot(x,y,9+r*13,7+r*8,campur(c,'#ffffff',.18+.2*r))),
  batu:(c,a,b,gs,i)=>__tabur(a,b,gs,150,i,(x,y,r)=>{if(r>.6)return;X.fillStyle=campur(c,r<.3?'#ffffff':'#000000',.14);X.beginPath();for(let k=0;k<7;k++){const an=k/7*6.2832,rr=(30+30*r)*(.75+.5*rand(r*17+k));X.lineTo(x+Math.cos(an)*rr*1.3,y+Math.sin(an)*rr)}X.closePath();X.fill()}),
  air:(c,a,b,gs,i)=>{X.strokeStyle=campur(c,'#ffffff',.35);X.lineWidth=4;X.setLineDash([40,26]);for(let yw=Math.floor((a+gs)/36)*36;yw<b+gs+36;yw+=36){X.beginPath();for(let x=-20;x<=W+20;x+=20)X.lineTo(x,yw-gs+6*Math.sin(x/60+yw));X.stroke()}X.setLineDash([])},
  magma:(c,a,b,gs,i)=>__tabur(a,b,gs,170,i,(x,y,r)=>{if(r>.7)return;X.globalAlpha=.55;__dot(x,y,30+40*r,24+30*r,campur(c,'#ffe27a',.5));X.globalAlpha=.5;__dot(x,y,14+16*r,10+12*r,campur(c,'#fff4c9',.6));X.globalAlpha=1}),
  inti:(c,a,b,gs,i)=>__tabur(a,b,gs,200,i,(x,y,r)=>{if(r>.7)return;X.globalAlpha=.5;__dot(x,y,40+50*r,34+40*r,campur(c,'#ffffff',.35));X.globalAlpha=1})};
const strata=(t,y,L,o={})=>{if(!L||!L.length)return;const gs=o.geser||0;let a=y-gs;const Bn=L.map((l,i)=>{const r=[a,a+(l.tebal??200),l,i];a+=l.tebal??200;return r}),V=Bn.filter(b=>b[1]>-30&&b[0]<H+30);if(!V.length)return;
  const y0=Math.max(-40,o.pudar!=null?o.pudar-100:-40,V[0][0]-(o.pohon?260:70)),y1=Math.min(H+40,V.at(-1)[1]+20),tp=(i,x,a)=>a+(i?14:4)*Math.sin(x/170+i*1.9)+(i?7:2)*Math.sin(x/61+i*3.1);
  benda(W+40,y1-y0,()=>{X.translate(-W/2,-(y0+y1)/2);
    V.forEach(([a,b,l,i])=>{const c=l.warna||P[3+i%3],pth=new Path2D();pth.moveTo(-20,tp(i,-20,a));for(let x=0;x<=W+20;x+=20)pth.lineTo(x,tp(i,x,a));pth.lineTo(W+20,b+40);pth.lineTo(-20,b+40);pth.closePath();
      X.fillStyle=c;X.fill(pth);X.save();X.clip(pth);(__corak[l.corak]||__corak.tanah)(c,a,b,gs,i);X.restore();
      if(l.corak=='rumput'){X.fillStyle=campur(c,'#ffffff',.1);for(let x=-10;x<W+20;x+=13){const r=rand(x*.71+i*3),e=tp(i,x,a);X.beginPath();X.moveTo(x-3,e+4);X.lineTo(x+3+r*8,e-10-r*18);X.lineTo(x+6,e+4);X.closePath();X.fill()}
        if(i==Bn[0][3])(o.pohon||[]).forEach((px,k)=>{const e=tp(i,px,a),s=.8+.4*rand(k+3);X.fillStyle='#7a4a2b';X.fillRect(px-9*s,e-90*s,18*s,92*s);const g=o.daun||'#4f9a45';__dot(px,e-120*s,62*s,56*s,g);__dot(px-18*s,e-138*s,30*s,26*s,campur(g,'#ffffff',.22))})}});
    if(o.pudar!=null){X.globalCompositeOperation='destination-in';const g=X.createLinearGradient(0,o.pudar-90,0,o.pudar+90);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'#000');X.fillStyle=g;X.fillRect(-40,y0-10,W+80,y1-y0+20);X.globalCompositeOperation='source-over'}},
    W/2,(y0+y1)/2,{tetap:o.geser==null?'strata'+__hs(JSON.stringify([L,o.pohon||0,o.daun||0,o.pudar??'']))+y:0})};
const penggaris=(t,x,y0,y1,o={})=>{const gs=o.geser||0,sk=o.skala??.01,nol=o.nol??y0,st=o.jarak??50,su=o.satuan??' m',c=o.warna||P[2],uk=o.ukuran??40,pd=o.penanda,cx=x+40;
  benda(380,y1-y0+80,()=>{X.translate(-cx,-(y0+y1)/2);X.strokeStyle=X.fillStyle=c;X.lineWidth=5;X.beginPath();X.moveTo(x,y0);X.lineTo(x,y1);X.stroke();X.font=`600 ${uk}px "${B}"`;X.textBaseline='middle';
    for(let yw=nol+Math.ceil((y0+gs-nol)/st)*st;yw<=y1+gs;yw+=st){const sy=yw-gs,mj=((Math.round((yw-nol)/st)%4)+4)%4==0;X.lineWidth=mj?5:3;X.beginPath();X.moveTo(x,sy);X.lineTo(x+(mj?34:18),sy);X.stroke();if(mj&&sy>y0+uk*.6&&sy<y1-uk*.6){X.textAlign='left';X.fillText(Math.round((yw-nol)*sk)+su,x+44,sy)}}
    if(pd!=null){X.beginPath();X.moveTo(x-6,pd);X.lineTo(x-26,pd-14);X.lineTo(x-26,pd+14);X.closePath();X.fill();X.textAlign='right';X.fillText(Math.round((pd+gs-nol)*sk)+su,x-34,pd)}},
    cx,(y0+y1)/2,{tetap:o.geser==null?'penggaris'+[x,y0,y1,sk,nol,st,su,c,uk,pd]:0})};
const rekahan=(t,x0,y0,x1,y1,o={})=>{const j=jp(o.j??1);if(j<=.01)return;const n=14,c=o.warna||'#1a100a',lb=o.lebar??10,J=Math.round(j*48),dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,pts=[];
  for(let i=0;i<=n;i++){const u=i/n,d=(der(i*.6+x0*.013,5)*lb*3.2+(i%2?1:-1)*lb*.7*rand(i+y0*.01))*Math.sin(Math.PI*Math.min(1,u*1.6+.15));pts.push([x0+dx*u-dy/L*d,y0+dy*u+dx/L*d])}const m=Math.max(2,Math.round((n+1)*J/48));
  bendaJalur(pts,lb*4+40,()=>{X.lineJoin='miter';X.lineCap='round';X.strokeStyle=c;for(let i=0;i<m-1;i++){X.lineWidth=lb*(1-.6*i/n);X.beginPath();X.moveTo(...pts[i]);X.lineTo(...pts[i+1]);X.stroke()}X.lineWidth=lb*.45;for(const i of [4,9])if(m>i+1){const p=pts[i],s=i==5?1:-1;X.beginPath();X.moveTo(p[0],p[1]);X.lineTo(p[0]-dy/L*s*lb*5+dx/L*lb*2,p[1]+dx/L*s*lb*5+dy/L*lb*2);X.stroke()}},{tetap:J>=48?'rekahan'+[x0,y0,x1,y1,lb,c]:0})};
// ---------- Lab Cairan ----------
const __LABU={
  erlenmeyer:{m:[-40,-410],t:-300,lb:150,hl:[[-60,-220],[-118,-80]],p:()=>{const q=new Path2D();q.moveTo(-40,-410);q.lineTo(-40,-270);q.lineTo(-158,-40);q.quadraticCurveTo(-170,0,-130,0);q.lineTo(130,0);q.quadraticCurveTo(170,0,158,-40);q.lineTo(40,-270);q.lineTo(40,-410);return q}},
  bulat:{m:[-32,-420],t:-250,lb:140,hl:[[-95,-210],[-118,-110]],p:()=>{const q=new Path2D();q.moveTo(-32,-420);q.lineTo(-32,-276);q.arc(0,-140,140,-1.8013,-1.3403,true);q.lineTo(32,-420);return q}},
  gelas:{m:[-150,-318],t:-280,lb:126,hl:[[-100,-270],[-100,-40]],p:()=>{const q=new Path2D();q.moveTo(-150,-318);q.lineTo(-126,-300);q.lineTo(-126,-16);q.quadraticCurveTo(-126,0,-110,0);q.lineTo(110,0);q.quadraticCurveTo(126,0,126,-16);q.lineTo(126,-312);return q}},
  tabung:{m:[-36,-360],t:-320,lb:36,hl:[[-18,-320],[-18,-60]],p:()=>{const q=new Path2D();q.moveTo(-36,-360);q.lineTo(-36,-36);q.arc(0,-36,36,Math.PI,0,true);q.lineTo(36,-360);return q}},
  botol:{m:[-34,-340],t:-225,lb:104,hl:[[-76,-220],[-76,-40]],p:()=>{const q=new Path2D();q.moveTo(-34,-340);q.lineTo(-34,-300);q.quadraticCurveTo(-104,-290,-104,-236);q.lineTo(-104,-14);q.quadraticCurveTo(-104,0,-90,0);q.lineTo(90,0);q.quadraticCurveTo(104,0,104,-14);q.lineTo(104,-236);q.quadraticCurveTo(104,-290,34,-300);q.lineTo(34,-340);return q}}};
const labu=(t,x,y,z=1,o={})=>{if(z<=0)return;const bt=__LABU[o.bentuk]?o.bentuk:'erlenmeyer',S=__LABU[bt],pth=S.p(),c=o.warna||P[3],isi=jp(o.isi??.5),nb=o.gelembung??0,kc=o.kocok??0,f=t*15,sd=o.sudut||0,a=sd*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a),
    yb=Math.max(...[-1,1].map(g=>g*S.lb*sa)),yl=sd?yb+S.t*isi*(.45+.55*Math.abs(ca)):S.t*isi,anim=nb>0||kc>0,R=([u,v])=>[x+(u*ca-(v+215)*sa)*z,y-215*z+(u*sa+(v+215)*ca)*z];
  benda(380,470,()=>{X.translate(0,215);X.fillStyle='rgba(232,242,255,.45)';X.fill(pth);
    if(isi>.004){X.save();X.clip(pth);X.rotate(-a);const g=X.createLinearGradient(0,yl,0,yb),sw=a=>kc*10*Math.sin(a/40+f*.35);g.addColorStop(0,campur(c,'#ffffff',.12));g.addColorStop(1,campur(c,'#16243a',.22));X.fillStyle=g;
      X.beginPath();for(let a=-460;a<=460;a+=20)X.lineTo(a,yl+sw(a));X.lineTo(460,yb+40);X.lineTo(-460,yb+40);X.closePath();X.fill();X.strokeStyle=campur(c,'#ffffff',.5);X.lineWidth=6;X.beginPath();for(let a=-460;a<=460;a+=20)X.lineTo(a,yl+sw(a)+2);X.stroke();
      X.strokeStyle='#ffffff';X.lineWidth=3;for(let i=0;i<nb;i++){const ph=(t*(.30+.25*rand(i+1))+rand(i+3))%1,by=mix(yb-14,yl+16,ph),br=5+7*rand(i+11);X.globalAlpha=.85*(1-ph*.3);X.beginPath();X.arc((rand(i+7)-.5)*S.lb*1.2+Math.sin(t*3+i)*6,by,br,0,7);X.stroke()}X.globalAlpha=1;X.restore()}
    X.strokeStyle='#9fb4d0';X.lineWidth=9;X.stroke(pth);
    if(bt=='gelas'){X.lineWidth=3;for(let i=1;i<5;i++){X.beginPath();X.moveTo(60,-i*56);X.lineTo(100,-i*56);X.stroke()}}
    if(bt=='botol'){X.fillStyle=o.tutup||P[2];X.beginPath();X.roundRect(-44,-392,88,56,10);X.fill()}
    X.strokeStyle='rgba(255,255,255,.85)';X.lineWidth=bt=='tabung'?6:8;X.beginPath();X.moveTo(...S.hl[0]);X.lineTo(...S.hl[1]);X.stroke()},
    x,y-215*z,{z,r:sd,tetap:anim?0:'labu'+[bt,Math.round(isi*200),c,o.tutup||'',sd]});return R([sd>0?-S.m[0]:S.m[0],S.m[1]])};
const tuang=(t,x0,y0,x1,y1,o={})=>{const j=jp(o.j??1,0,2);if(j<=.01||j>=1.99)return;const c=o.warna||P[3],tb=o.tebal??18,n=40,pts=[];
  for(let i=0;i<=n;i++){const u=i/n,a=1-u;pts.push([a*a*a*x0+3*a*a*u*(x0+(x1-x0)*.55)+3*a*u*u*x1+u*u*u*x1,a*a*a*y0+3*a*a*u*y0+3*a*u*u*(y0+(y1-y0)*.4)+u*u*u*y1])}
  const h=Math.round(Math.min(j,1)*n),tl=Math.round(Math.max(0,j-1)*n);if(h-tl<1)return;
  bendaJalur(pts,tb*3+50,()=>{X.lineCap='round';X.strokeStyle=c;for(let i=tl;i<h;i++){X.lineWidth=tb*(1+.14*Math.sin(i*.9-t*16))*(i>h-3?.7:1);X.beginPath();X.moveTo(pts[i][0],pts[i][1]);X.lineTo(pts[i+1][0],pts[i+1][1]);X.stroke()}
    X.strokeStyle=campur(c,'#ffffff',.45);X.lineWidth=tb*.22;X.beginPath();for(let i=tl;i<=h;i++)X.lineTo(pts[i][0]-tb*.25,pts[i][1]);X.stroke();
    if(j>=1)for(let i=0;i<6;i++){const ph=(t*2.2+rand(i+2))%1;X.fillStyle=c;X.beginPath();X.arc(x1+(rand(i+5)-.5)*tb*5*ph,y1-Math.sin(ph*Math.PI)*tb*2.2,tb*.22*(1-ph*.5),0,7);X.fill()}},{})};
const gelembung=(t,x,y,w,h,o={})=>{const n=o.n??12,c=o.warna||'#ffffff',ls=o.laju??.25;
  benda(w+60,h+60,()=>{X.strokeStyle=X.fillStyle=c;X.lineWidth=3;for(let i=0;i<n;i++){const ph=(t*ls*(.7+.6*rand(i+1))+rand(i+3))%1,bx=(rand(i+7)-.5)*w+Math.sin(t*2+i*1.3)*10,by=h/2-ph*h,br=(6+12*rand(i+11))*(.6+.4*ph),al=Math.min(1,(1-ph)*4)*.9;
    X.globalAlpha=al;X.beginPath();X.arc(bx,by,br,0,7);X.stroke();X.globalAlpha=al*.25;X.fill();X.globalAlpha=al;X.beginPath();X.arc(bx-br*.35,by-br*.35,br*.22,0,7);X.fill()}X.globalAlpha=1},x,y,{})};
const tetes=(t,x,y0,y1,o={})=>{const m0=o.mulai??0,ul=o.ulang??1.4,c=o.warna||P[4];if(t<m0)return;const u=((t-m0)%ul)/ul,fl=jp((u-.25)/.45),gy=mix(y0,y1,fl*fl),sp=jp((u-.7)/.3),r=14*(u<.25?jp(u/.25):1);
  bendaJalur([[x-90,y0-(o.pipet?260:40)],[x+90,y1+30]],10,()=>{if(o.pipet){X.fillStyle='rgba(232,242,255,.6)';X.strokeStyle='#9fb4d0';X.lineWidth=6;X.beginPath();X.roundRect(x-20,y0-170,40,150,14);X.fill();X.stroke();X.beginPath();X.moveTo(x-8,y0-20);X.lineTo(x-3,y0);X.lineTo(x+3,y0);X.lineTo(x+8,y0-20);X.stroke();X.fillStyle=o.karet||P[2];X.beginPath();X.roundRect(x-26,y0-250,52,86,22);X.fill()}
    X.fillStyle=X.strokeStyle=c;if(u<.7){if(r>.5){X.beginPath();X.moveTo(x+r,gy);X.arc(x,gy,r,0,Math.PI);X.lineTo(x,gy-r*2.3);X.closePath();X.fill()}}else{X.lineWidth=4;X.globalAlpha=1-sp;X.beginPath();X.ellipse(x,y1,10+60*sp,4+16*sp,0,0,7);X.stroke();X.globalAlpha=1}},{})};
// ---------- Ensiklopedia Botani ----------
const __daun=(x,y,an,L,bt,c)=>{if(!(L>2))return;X.save();X.translate(x,y);X.rotate(an);const vc=campur(c,'#26351f',.5),lj=(len,wd)=>{X.beginPath();X.moveTo(0,0);X.bezierCurveTo(len*.25,-wd,len*.7,-wd*.75,len,0);X.bezierCurveTo(len*.7,wd*.75,len*.25,wd,0,0);X.fill()},
  urat=(len,wd)=>{X.strokeStyle=vc;X.lineWidth=2.4;X.beginPath();X.moveTo(0,0);X.lineTo(len*.95,0);X.stroke();X.lineWidth=1.6;for(let i=1;i<6;i++){const u=i/7,s=Math.sin(Math.min(1,u+.1)*Math.PI)*wd*.5;for(const g of [-1,1]){X.beginPath();X.moveTo(len*u,0);X.quadraticCurveTo(len*(u+.05),g*s*.5,len*(u+.1),g*s);X.stroke()}}};
  X.fillStyle=c;
  if(bt=='menjari'){const J=[[-1.1,.62],[-.55,.85],[0,1],[.55,.85],[1.1,.62]];J.forEach(([a,s])=>{X.save();X.rotate(a);lj(L*s,L*s*.2);X.restore()});J.forEach(([a,s])=>{X.save();X.rotate(a);urat(L*s,L*s*.2);X.restore()})}
  else if(bt=='jantung'){X.beginPath();X.moveTo(0,0);X.bezierCurveTo(-L*.15,-L*.5,L*.6,-L*.55,L,0);X.bezierCurveTo(L*.6,L*.55,-L*.15,L*.5,0,0);X.fill();urat(L,L*.42)}
  else if(bt=='pakis'){X.strokeStyle=vc;X.lineWidth=3;X.beginPath();X.moveTo(0,0);X.lineTo(L,0);X.stroke();for(let i=1;i<15;i++){const u=i/15,s=L*.2*(1-u*.8);for(const g of [-1,1]){X.save();X.translate(L*u,0);X.rotate(g*1.0);lj(s,s*.32);X.restore()}}}
  else if(bt=='jarum'){X.strokeStyle=c;X.lineWidth=4;for(let i=0;i<9;i++){const a=(i-4)*.16;X.beginPath();X.moveTo(0,0);X.lineTo(Math.cos(a)*L,Math.sin(a)*L);X.stroke()}}
  else{lj(L,L*.24);urat(L,L*.24)}
  X.restore()};
const __kuntum=(x,y,r,n,c,c2,k,rot=0)=>{X.save();X.translate(x,y);X.rotate(rot);const e=.35+.65*k;X.fillStyle=c;for(let i=0;i<n;i++){X.save();X.rotate(i*Math.PI*2/n);X.beginPath();X.ellipse(r*.5*e,0,r*.52*e,r*(.20+.12*k),0,0,7);X.fill();X.restore()}
  X.strokeStyle=campur(c,'#26351f',.45);X.lineWidth=2;for(let i=0;i<n;i++){X.save();X.rotate(i*Math.PI*2/n);X.beginPath();X.moveTo(r*.18,0);X.lineTo(r*.85*e,0);X.stroke();X.restore()}
  X.fillStyle=c2;X.beginPath();X.arc(0,0,r*.2,0,7);X.fill();X.fillStyle=campur(c2,'#26351f',.4);for(let i=0;i<10;i++){const a=i*.628;X.beginPath();X.arc(Math.cos(a)*r*.27*e,Math.sin(a)*r*.27*e,r*.04,0,7);X.fill()}X.restore()};
const tangkai=(t,v,o={})=>{if(!v||v.length<2)return;const j=jp(o.j??1);if(j<=.005)return;const n=80,a=lengkung(titik(v),n),J=Math.round(j*60),m=Math.max(2,Math.round(n*J/60)),c=o.warna||P[3],tb=o.tebal??10,D=o.daun||[],bg=o.bunga,diam=J>=60&&(!bg||bg.k==null||bg.k>=1);
  bendaJalur(a,o.pad??190,()=>{X.lineCap='round';X.strokeStyle=c;for(let i=0;i<m-1;i++){X.lineWidth=tb*(1-.55*i/n);X.beginPath();X.moveTo(a[i][0],a[i][1]);X.lineTo(a[i+1][0],a[i+1][1]);X.stroke()}
    D.forEach(d=>{const u=jp(d.u??.5),g=jp((J/60-u)/.15);if(g<=0)return;const i=Math.min(n-2,Math.round(u*(n-1))),an=Math.atan2(a[i+1][1]-a[i][1],a[i+1][0]-a[i][0])+(d.sisi??1)*(d.sudut??55)*Math.PI/180,e=1-(1-g)**3,px=a[i][0]+Math.cos(an)*14*e,py=a[i][1]+Math.sin(an)*14*e;
      X.strokeStyle=c;X.lineWidth=tb*.35;X.beginPath();X.moveTo(a[i][0],a[i][1]);X.lineTo(px,py);X.stroke();__daun(px,py,an,(d.panjang??130)*(d.z??1)*e,d.bentuk||'lonjong',d.warna||c)});
    if(bg&&J>=57){const q=a[n-1];__kuntum(q[0],q[1],bg.r??70,bg.kelopak??5,bg.warna||P[4],bg.warna2||P[5],jp(bg.k??(J-57)/3),0)}},{tetap:diam?'tangkai'+__hs(JSON.stringify([v,D,bg||0]))+[c,tb]:0})};
const kuntum=(t,x,y,z=1,o={})=>{if(z<=0)return;const r=o.r??90,K=Math.round(jp(o.k??1)*30)/30,n=o.kelopak??5,c=o.warna||P[4],c2=o.warna2||P[5];benda(r*2.4,r*2.4,()=>__kuntum(0,0,r,n,c,c2,K,0),x,y,{z,r:o.sudut||0,tetap:'kuntum'+[r,n,c,c2,K]})};
const helai=(t,x,y,z=1,o={})=>{if(z<=0)return;const L=o.panjang??260,bt=o.bentuk||'lonjong',c=o.warna||P[3];benda(L*1.3,L*1.3,()=>__daun(-L/2,0,0,L,bt,c),x,y,{z,r:o.sudut??-30,buka:o.k,tetap:'helai'+[L,bt,c]})};
const penunjuk=(t,x0,y0,x1,y1,o={})=>{const j=jp(o.j??1);if(j<=.01)return;const c=o.warna||P[2],J=Math.round(j*40);bendaJalur([[x0,y0],[x1,y1]],20,()=>{X.strokeStyle=X.fillStyle=c;X.lineWidth=2.6;X.beginPath();X.arc(x0,y0,6,0,7);X.fill();X.beginPath();X.moveTo(x0,y0);X.lineTo(mix(x0,x1,J/40),mix(y0,y1,J/40));X.stroke()},{tetap:'penunjuk'+[x0,y0,x1,y1,c,J]})};
// ---------- Kota Isometrik dan Balok Voxel ----------
const iso=(cx,cy,s=110,o={})=>{const sd=o.sudut??45,a=sd*Math.PI/180,cs=Math.cos(a),sn=Math.sin(a),hz=o.tinggi??.82,f=(gx,gy,gz=0)=>[cx+(gx*cs-gy*sn)*s,cy+(gx*sn+gy*cs)*s*.5-gz*s*hz];
  return Object.assign(f,{cs,sn,s,d:(gx,gy)=>gx*sn+gy*cs,k:[cx,cy,s,sd,hz].map(v=>Math.round(v*100)/100).join('_')})};
const __balok=(q,x,y,z,w,d,h,c,o={})=>{const Bq=[[x,y],[x+w,y],[x+w,y+d],[x,y+d]],lo=Bq.map(p=>q(p[0],p[1],z)),hi=Bq.map(p=>q(p[0],p[1],z+h)),gp=o.gelap||'#1b2547',N=[[0,-1],[1,0],[0,1],[-1,0]],tn=(c0,nx,ny)=>campur(c0,gp,.34*(.5+.5*(nx*q.cs-ny*q.sn)));
  if(h>0)N.forEach(([nx,ny],i)=>{if(nx*q.sn+ny*q.cs<=.001)return;const j=(i+1)%4,fc=tn(c,nx,ny);__poly([lo[i],lo[j],hi[j],hi[i]],fc);
    if(o.jendela&&h>.35){const L=Math.hypot(Bq[j][0]-Bq[i][0],Bq[j][1]-Bq[i][1]),nc=Math.max(1,Math.round(L/.34)),nr=Math.max(1,Math.floor((h-.12)/.3)),kc=o.kaca||campur(fc,'#ffffff',.55),e=u=>[mix(Bq[i][0],Bq[j][0],u),mix(Bq[i][1],Bq[j][1],u)];
      for(let a=0;a<nc;a++)for(let b=0;b<nr;b++){const zb=z+.1+b*.3,zt=zb+.16;if(zt>z+h-.06)continue;const A1=e((a+.28)/nc),A2=e((a+.72)/nc);__poly([q(A1[0],A1[1],zb),q(A2[0],A2[1],zb),q(A2[0],A2[1],zt),q(A1[0],A1[1],zt)],kc)}}});
  __poly(hi,campur(c,'#ffffff',.2));
  if(o.atap){const tp=q(x+w/2,y+d/2,z+h+(o.atapT??.45)),fs=N.map((n,i)=>[n,i]).sort((A,B)=>(A[0][0]*q.sn+A[0][1]*q.cs)-(B[0][0]*q.sn+B[0][1]*q.cs));fs.forEach(([[nx,ny],i])=>__poly([hi[i],hi[(i+1)%4],tp],tn(o.atap,nx,ny)))}};
const balok=(t,q,gx,gy,o={})=>{if(!q||!q.k)return;const w=o.w??1,d=o.d??1,h0=o.h??1,gz=o.z??0,nk=jp(o.naik??1),h=h0*(1-(1-nk)**3),c=o.warna||P[3];if(nk<=0||(h<=.004&&!o.atap))return;
  const cs=[];for(const x of [gx,gx+w])for(const y of [gy,gy+d])for(const z of [gz,gz+h+(o.atap?(o.atapT??.45):0)])cs.push(q(x,y,z));
  bendaJalur(cs,6,()=>__balok(q,gx,gy,gz,w,d,h,c,o),{tetap:nk>=1?'balok'+q.k+[gx,gy,gz,w,d,h0,c,o.jendela?1:0,o.kaca||'',o.atap||'',o.atapT??'']:0})};
const ruas=(t,q,v,o={})=>{if(!q||!q.k||!v||v.length<2)return()=>[0,0,0];const lb=(o.lebar??.8)/2,c=o.warna||'#5b6688',gc=o.garis||'#ffffff',sg=[];let T=0;
  for(let i=0;i<v.length-1;i++){const [x0,y0]=v[i],[x1,y1]=v[i+1],L=Math.hypot(x1-x0,y1-y0);if(L>0){sg.push([x0,y0,x1,y1,L,T]);T+=L}}if(!sg.length)return()=>[v[0][0],v[0][1],0];
  const rc=(x0,y0,x1,y1,e)=>{const L=Math.hypot(x1-x0,y1-y0)||1,ux=(x1-x0)/L,uy=(y1-y0)/L,nx=-uy*e,ny=ux*e,a=x0-ux*e,b=y0-uy*e,c2=x1+ux*e,d2=y1+uy*e;return [[a+nx,b+ny],[c2+nx,d2+ny],[c2-nx,d2-ny],[a-nx,b-ny]].map(p=>q(p[0],p[1],0))};
  bendaJalur(sg.flatMap(s=>rc(s[0],s[1],s[2],s[3],lb)),6,()=>{sg.forEach(s=>__poly(rc(s[0],s[1],s[2],s[3],lb),c));sg.forEach(s=>{for(let u=.25;u<s[4]-.1;u+=.5){const a=u/s[4],b=Math.min(1,(u+.22)/s[4]);__poly(rc(mix(s[0],s[2],a),mix(s[1],s[3],a),mix(s[0],s[2],b),mix(s[1],s[3],b),.035),gc)}})},{tetap:'ruas'+q.k+__hs(JSON.stringify(v))+[lb,c,gc]});
  return u=>{const d=(((u%1)+1)%1)*T,s=sg.find(s=>d<=s[5]+s[4])||sg.at(-1),f=(d-s[5])/s[4],dx=s[2]-s[0],dy=s[3]-s[1];return [mix(s[0],s[2],f),mix(s[1],s[3],f),Math.abs(dx)>Math.abs(dy)?(dx>0?0:2):(dy>0?1:3)]}};
const mobil=(t,q,gx,gy,o={})=>{if(!q||!q.k)return;const ar=((Math.round(o.arah??0)%4)+4)%4,c=o.warna||P[4],ax=ar%2==0,w=ax?.56:.30,d=ax?.30:.56,x0=gx-w/2,y0=gy-d/2,cw=ax?w*.5:w,cd=ax?d:d*.5,fx=ar==0?.05:ar==2?-.05:0,fy=ar==1?.05:ar==3?-.05:0,cs=[];
  for(const x of [x0-.05,x0+w+.05])for(const y of [y0-.05,y0+d+.05])for(const z of [0,.36])cs.push(q(x,y,z));
  bendaJalur(cs,8,()=>{__balok(q,x0,y0,.05,w,d,.15,c);__balok(q,x0+(w-cw)/2-fx,y0+(d-cd)/2-fy,.2,cw,cd,.11,campur(c,'#ffffff',.55))},{tetap:'mobil'+q.k+[ar,c]})};
const warga=(t,q,gx,gy,o={})=>{if(!q||!q.k)return;const c=o.warna||P[5],jl=o.jalan?1:0,b=Math.abs(Math.sin(t*8+gx*3+gy*5))*.03*jl,kl=o.kulit||['#f2c9a0','#c68e5f','#8d5a3b'][Math.abs(Math.round(gx*7+gy*3))%3],cs=[];
  for(const x of [gx-.12,gx+.12])for(const y of [gy-.12,gy+.12])for(const z of [0,.48])cs.push(q(x,y,z));
  bendaJalur(cs,10,()=>{__balok(q,gx-.07,gy-.07,b,.14,.14,.22,c);const hd=q(gx,gy,.33+b);X.fillStyle=kl;X.beginPath();X.arc(hd[0],hd[1],q.s*.075,0,7);X.fill()},{tetap:jl?0:'warga'+q.k+[c,kl]})};
const pohonIso=(t,q,gx,gy,o={})=>{if(!q||!q.k)return;const z=o.z??1,c=o.warna||'#2fc4b2';if(z<=0)return;const p=q(gx,gy,.62*z),r=q.s*.30*z,cs=[q(gx-.1,gy-.1,0),q(gx+.1,gy+.1,0),[p[0]-r,p[1]-r],[p[0]+r,p[1]+r]];
  bendaJalur(cs,8,()=>{__balok(q,gx-.05*z,gy-.05*z,0,.1*z,.1*z,.4*z,'#8a5a3c');X.fillStyle=c;X.beginPath();X.arc(p[0],p[1],r,0,7);X.fill();X.fillStyle=campur(c,'#ffffff',.25);X.beginPath();X.arc(p[0]-r*.25,p[1]-r*.25,r*.55,0,7);X.fill()},{tetap:'pohonIso'+q.k+[z,c]})};
const voxel=(t,q,K,o={})=>{if(!q||!q.k||!K||!K.length)return;const m0=o.mulai??0,gw=o.gelombang??.05,dur=o.lama??.6,tj=o.jatuh??7,lp=o.lepas,st=[],mn=Math.min(...K.map(b=>b[0]+b[1]));let akhir=0;
  K.forEach((b,i)=>{const [x,y,z,c]=b,dl=m0+(x+y-mn+z*.6)*gw+rand(i+1)*.06;akhir=Math.max(akhir,dl+dur);const u=jp((t-dl)/dur);if(u<=0)return;let zz=z+(1-u)**2*tj;
    if(lp!=null){const v=jp((t-lp-(x+y-mn)*gw-rand(i+5)*.06)/dur);if(v>=1)return;zz-=v*v*tj*1.6}st.push([x,y,zz,c||P[3]])});
  if(!st.length)return;st.sort((A,Bv)=>(q.d(A[0]+.5,A[1]+.5)-q.d(Bv[0]+.5,Bv[1]+.5))||A[2]-Bv[2]);
  const cs=[];st.forEach(([x,y,z])=>{for(const a of [0,1])for(const b of [0,1])for(const c of [0,1])cs.push(q(x+a,y+b,z+c))});
  bendaJalur(cs,6,()=>st.forEach(([x,y,z,c])=>__balok(q,x,y,z,1,1,1,c)),{tetap:t>=akhir&&(lp==null||t<lp)?'voxel'+q.k+__hs(JSON.stringify(K)):0})};
const bukitVoxel=(t,q,o={})=>{const n=o.n??8,m=o.m??n,th=o.tinggi??3,bb=o.bibit??1,cw=[].concat(o.warna||[P[3],P[4]]),ox=o.x??-n/2,oy=o.y??-m/2,K=[];
  for(let x=0;x<n;x++)for(let y=0;y<m;y++){const v=(der(x*.45+bb*3.7,1)+der(y*.45+bb*1.3,2)+der((x+y)*.3+bb,3))/3,hh=Math.max(1,Math.round(1+th*(.5+.5*v)));for(let z=0;z<hh;z++)K.push([ox+x,oy+y,z,z==hh-1?cw[0]:cw[1]||cw[0]])}
  voxel(t,q,K,o);return K};
