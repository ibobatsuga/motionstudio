// ---------- Orbit datar, papan rumus, cetak biru, spidol, kapur, mikroba. Lanjutan rupa-nusa.js ----------
// jm = bahan: 15 vektor datar bersabit, 16 garis tipis berpendar, 17 garis putih cetak biru, 18 spidol, 19 kapur, 20 makhluk bening, 21 huruf polos
const GS=GB+`uniform vec3 gp;
float lw(vec3 c){return dot(c,vec3(.3,.59,.11));}
float pori(vec2 v){return nz(v/2.1).a*.5+nz(v/5.3+.4).g*.3+nz(v/19.).r*.2;}
float kisi(vec2 p,float s,float w){vec2 f=abs(fract(p/s+.5)-.5)*s;return smoothstep(w*.5+.7,w*.5-.7,min(f.x,f.y));}
float arsir(vec2 p,float a,float s,float w){float d=abs(fract(dot(p,vec2(cos(a),sin(a)))/s)-.5)*s;return smoothstep(w*.5+.7,w*.5-.7,d);}
`;
const GSW=GS+`uniform vec3 w[4];uniform vec3 wb;uniform float k,t;in vec2 P;out vec4 o;
`;
Object.assign(SUMBER,{
dasarS:[VPENUH,GS+`in vec2 P;out vec4 o;uniform vec3 a,b,c,wb;uniform vec2 C;uniform float t,m,ny;
vec3 G(vec2 q){float y=q.y/R.y;vec3 k=mix(a,b,smoothstep(0.,m,y));return mix(k,c,smoothstep(m,1.,y));}
void main(){vec2 z=P/R-.5;vec3 k=G(P);float e=1.-.22*pow(dot(z,z)*1.7,1.25),y=P.y/R.y;
  if(jm<15.5){for(int i=0;i<2;i++){float s=i==0?46.:97.;vec2 g=P/s+float(i)*7.3,f=fract(g)-.5,id=floor(g);float h=H1(dot(id,vec2(1.7,31.3))+float(i)*5.);
      if(h>.80){vec2 q0=(H2(id)-.5)*.6;float r=length(f-q0)*s,tw=.55+.45*sin(t*(1.5+h*3.)+h*40.),sz=i==0?1.6:2.8;k=mix(k,vec3(1.,.97,.9),smoothstep(sz+1.,sz-.5,r)*tw*(i==0?.7:1.));
        if(i==1&&h>.95){vec2 q=abs(f-q0)*s;float sp=max(smoothstep(1.4,.3,q.x)*smoothstep(15.,0.,q.y),smoothstep(1.4,.3,q.y)*smoothstep(15.,0.,q.x));k=mix(k,vec3(1.,.95,.85),sp*tw*.8);}}}
    float nb=nz(P/vec2(1300.,900.)+vec2(t*.003,0.)).r*.6+nz(P/500.+.3).g*.4;k=mix(k,mix(b,vec3(1.,.44,.49),.35),smoothstep(.55,.85,nb)*.20);}
  else if(jm<16.5){k*=1.+gr(P)*.04;vec2 q=P-R*.5;k+=vec3(.55,.70,.85)*(kisi(q,60.,1.2)*.035+kisi(q,300.,1.6)*.06);k+=vec3(.20,.35,.55)*.10*exp(-length(P-C)/(R.y*.5));e=1.-.40*pow(dot(z,z)*1.7,1.25);}
  else if(jm<17.5){float bl=nz(P/vec2(900.,700.)).r*.6+nz(P/260.).g*.4;k*=.91+.18*bl;k*=1.+gr(P)*.10+(nz(P/3.).a-.5)*.04;vec2 q=P-R*.5;k=mix(k,vec3(.80,.90,1.),kisi(q,30.,1.)*.10+kisi(q,150.,1.8)*.22);
    float fl=min(abs(P.x-R.x*.5),abs(P.y-R.y*.5));k*=1.-.04*smoothstep(4.,0.,fl);e=1.06-.34*pow(dot(z,z)*1.7,1.25);}
  else if(jm<18.5){k*=1.+(nz(P/vec2(1800.,600.)).r-.5)*.03;float sh=dot(P/R,normalize(vec2(1.,.55)));k+=.035*smoothstep(.25,.0,abs(sh-.55))+.02*smoothstep(.12,0.,abs(sh-.92));
    for(int i=0;i<3;i++){vec2 cc=vec2(H1(float(i)*3.1),H1(float(i)*7.7+1.))*R,d=P-cc;float r=length(d),w=R.x*(.18+.10*H1(float(i)*5.3)),an=atan(d.y,d.x);k=mix(k,vec3(.80,.83,.88),smoothstep(60.,0.,abs(r-w))*smoothstep(.3,.7,nz(vec2(an*2.,r/40.)+float(i)).g)*smoothstep(-.2,.4,sin(an+float(i)*2.))*.10);}
    e=1.-.10*pow(dot(z,z)*1.7,1.25);}
  else if(jm<19.5){k*=1.+gr(P)*.10+(nz(P/4.).a-.5)*.05+(nz(P/vec2(40.,600.)).g-.5)*.03;
    for(int i=0;i<4;i++){vec2 cc=vec2(H1(float(i)*3.1+.4),H1(float(i)*7.7+1.4))*R,d=P-cc;float r=length(d),w=R.x*(.20+.14*H1(float(i)*5.3)),an=atan(d.y,d.x);k=mix(k,vec3(.85,.88,.82),smoothstep(110.,0.,abs(r-w))*smoothstep(.35,.75,nz(vec2(an*1.5,r/18.)+float(i)*.7).g)*smoothstep(-.3,.5,sin(an*1.3+float(i)*2.))*.13);}
    k=mix(k,vec3(.9),step(.996,H1(dot(floor(P/3.),vec2(1.3,7.1))))*.22);e=1.04-.36*pow(dot(z,z)*1.7,1.25);}
  else{float tt=t*.02;k+=vec3(.15,.55,.55)*.10*smoothstep(.55,.0,y)*(.6+.4*nz(vec2(P.x/700.+tt,.5)).r);
    k+=vec3(.3,.8,.8)*.05*smoothstep(.55,.8,nz(vec2((P.x+P.y*.35)/260.+tt*2.,.2)).g)*smoothstep(.8,.0,y);
    for(int i=0;i<3;i++){float s=260.+float(i)*140.;vec2 q=(P+vec2(t*(6.+float(i)*4.),-t*(3.+float(i)*2.)))/s+float(i)*4.1,id=floor(q),f=fract(q)-.5;float h=H1(dot(id,vec2(3.1,17.3))+float(i));
      if(h>.72){float r=length(f-(H2(id)-.5)*.5)*s,rr=s*(.10+.10*H1(h*9.));vec3 cl=mix(vec3(.18,.95,.77),vec3(.48,.55,1.),step(.86,h));k+=cl*(.05*smoothstep(rr,rr*.6,r)+.07*smoothstep(4.,0.,abs(r-rr*.85)))*(.5+.25*float(i));}}
    vec2 g=(P+vec2(0.,-t*18.))/9.;k+=vec3(.7,1.,.95)*step(.997,H1(dot(floor(g),vec2(1.3,7.1))))*.35*smoothstep(.5,.1,length(fract(g)-.5));
    e=1.05-.55*pow(dot(z,z)*1.7,1.25);}
  o=vec4(k*e,1);}`],
lekatS:[SUMBER.guntingan[0],GS+`in vec2 P;out vec4 o;uniform sampler2D G;uniform vec4 m;uniform vec2 q0,z;uniform float al,bk,tt,tg,gel0,lod,sk;uniform vec3 wb;
vec2 L(vec2 p){vec2 d=p-q0;return vec2(m.w*d.x-m.z*d.y,m.x*d.y-m.y*d.x)/(m.x*m.w-m.z*m.y);}
vec4 S(vec2 p,float l){vec2 u=L(p)/z+.5,b=step(vec2(0.),u)*step(u,vec2(1.));float w=b.x*b.y;if(bk<1.)w*=smoothstep(0.,.05,bk*1.1-u.x-.05*nz(u*.9).g);if(tt>0.)w*=smoothstep(0.,.05,u.x-tt*1.1+.05*nz(u*.9).g);return textureLod(G,vec2(u.x,1.-u.y),max(l,0.))*w;}
void main(){vec2 v=L(P)*sk,so=-vec2(tg*.35,tg*.85);float by=0.,ls=lod+log2(max(tg*.55,1.));
  if(gel0>0.){for(int i=0;i<10;i++){float a=float(i)*2.4;by+=S(P+so+vec2(cos(a),sin(a))*tg*.8*sqrt(float(i)/9.),ls).a;}by*=.1*gel0;}
  vec4 c=S(P,lod);float a=c.a;vec3 h=c.rgb/max(a,.004);
  if(jm>20.5)c=vec4(h*a,a);
  else if(jm<15.5){if(a>.004){vec2 D=vec2(.6,.8),u=L(P)/z+.5;float sd=0.,f16=0.;
      for(int i=0;i<6;i++){float s=8.*exp2(float(i)),fl=smoothstep(.72,.95,S(P-D*s*.5,lod+log2(s*.5)).a);if(i==1)f16=fl;sd=max(sd,fl*(1.-S(P+D*s*.3,lod).a));}
      h*=1.08-.16*u.y;h=mix(h,mix(h,wb,.40)*.86,sd*.82);h+=(1.-h)*.30*(1.-S(P-D*3.5,lod).a)*f16;}
    c=vec4(h*a,a);}
  else if(jm<16.5){float in2=smoothstep(.90,1.,S(P,lod+2.).a)*smoothstep(.9,1.,a);h*=1.+.10*(1.-in2);h+=in2*.18*kisi(v,24.,1.5)*h;float A=a*mix(1.,.20,in2);c=vec4(h*A,A);}
  else if(jm<17.5){if(a>.004){float L0=lw(h);vec3 ink=vec3(.93,.97,1.);
      if(L0>.60)h=mix(h,ink,.25)*(.93+.10*nz(v/3.).a);
      else{float in2=smoothstep(.90,1.,S(P,lod+1.6).a);vec2 e=vec2(2.5,0.);float ce=smoothstep(.05,.14,max(length(S(P+e,lod)-S(P-e,lod)),length(S(P+e.yx,lod)-S(P-e.yx,lod))));
        vec3 f=mix(gp,h,.45);f=mix(f,ink,arsir(v,.785,15.,1.6)*.38*smoothstep(.32,.18,L0));h=mix(f,ink*(.92+.10*nz(v/3.).a),max(1.-in2,ce));}}
    c=vec4(h*a,a);}
  else if(jm<18.5){if(a>.004){float in2=smoothstep(.86,.99,S(P,lod+3.).a);vec2 d=vec2(.906,-.423);float al2=dot(v,d),u=dot(v,vec2(-d.y,d.x))/26.+(nz(vec2(al2/500.,.3)).r-.5)*.5,fu=fract(u),id=floor(u);
      float bd=1.-smoothstep(.0,.12,fu)*smoothstep(1.,.88,fu);h*=1.-.14*(1.-smoothstep(.75,1.,S(P,lod+1.).a));
      h=mix(h,h*(1.-.20*bd)*(1.+(nz(vec2(al2/70.,id*.37)).g-.5)*.12),in2);a*=1.-in2*step(.62,H1(id*3.7+1.))*smoothstep(.06,.0,fu)*.9;}
    c=vec4(h*a,a);}
  else if(jm<19.5){vec4 b1=S(P,lod+1.2),b3=S(P,lod+3.5);h=mix(b1.rgb/max(b1.a,.004),vec3(.97,.96,.92),.10);float g=pori(v),in2=smoothstep(.86,.99,S(P,lod+3.).a),aR=smoothstep(.28,.62,b1.a+(g-.5)*.55);
    vec2 d=normalize(vec2(1.,-.75));float u=dot(v,vec2(-d.y,d.x))/10.+(nz(v/110.).r-.5)*1.2,st=smoothstep(.95,.35,abs(fract(u)-.5)*2.);
    float cov=aR*mix(.40+.60*smoothstep(.20,.50,g),.20+.70*st*smoothstep(.18,.48,g+.08),in2),du=b3.a*(1.-cov)*.10;
    c=vec4(h*cov,cov)+vec4(b3.rgb/max(b3.a,.004)*du,du);}
  else{vec4 b2=S(P,lod+2.),b4=S(P,lod+4.);float in2=smoothstep(.80,.98,S(P,lod+3.).a),rim=a*smoothstep(.97,.55,b2.a);vec4 vr=vor(v,30.,1.);float gq=smoothstep(.40,.0,length(v-vr.xy)/30.);
    h=h*(.80+.30*gq*in2)+(h*.6+.45)*rim;float A=min(a*mix(1.,.60,in2)+rim*.25,1.),gl=b4.a*(1.-a)*.55;c=vec4(h*A,A)+vec4(b4.rgb/max(b4.a,.004)*gl,gl*.55)*(1.-A);}
  o=(c+vec4(wb*by,by)*(1.-c.a))*al;}`],
tanahS:[VPENUH,GS+`in vec2 P;out vec4 o;uniform vec3 w0,w1,wb;uniform vec4 b;uniform float n,jr,tj,tg,al,gs;
float h(float x,float i){float u=(x-gs)/b.z+b.w+i*.37,s=.55*sin(u)+.30*sin(u*2.13+b.w*1.7+i)+.15*sin(u*4.7+b.w*.6),v=u*.3,f=fract(v);float a=(2.-4.*abs(f-.5))*(.72+.28*sin(floor(v)*5.1+b.w))-1.;return b.x+i*jr-b.y*mix(s,a,tj);}
void main(){vec4 A=vec4(0.);for(float i=0.;i<n;i++){float f=n>1.5?i/(n-1.):0.;vec2 v=P-vec2(gs,0.)+i*vec2(91.,57.);float y=h(P.x,i),sl=(h(P.x+2.,i)-h(P.x-2.,i))/4.,e=(P.y-y)/sqrt(1.+sl*sl),cv;vec3 w=mix(w0,w1,f),k=w,ink=vec3(.93,.97,1.);
  if(jm<15.5){cv=smoothstep(-.8,.8,e);k*=1.06-.14*smoothstep(0.,320.,e);vec2 q=v/vec2(230.,90.),id=floor(q),fq=(fract(q)-.5-(H2(id)-.5)*.35)*vec2(230.,90.);float hh=H1(dot(id,vec2(1.3,7.7))),rr=26.+30.*H1(hh*7.),d=length(fq*vec2(1.,2.6)),kr=step(.45,hh)*smoothstep(30.,60.,e);
    k=mix(k,k*.80,kr*smoothstep(rr+1.,rr-1.,d));k=mix(k,k+(1.-k)*.18,kr*smoothstep(2.5,0.,abs(d-rr))*step(fq.y,0.));k+=(1.-k)*.25*smoothstep(7.,0.,e)*step(-.8,e);}
  else if(jm<16.5)cv=max(smoothstep(2.4,.8,abs(e)),step(0.,e)*.16*exp(-e/240.));
  else if(jm<17.5){cv=max(smoothstep(2.2,.8,abs(e)),step(0.,e)*smoothstep(80.,45.,e)*arsir(v,.785,17.,2.)*.85);k=mix(w,ink,.5);}
  else if(jm<18.5){float e2=e+(nz(vec2(P.x/340.,i*.3)).r-.5)*7.,ln=smoothstep(4.2,2.6,abs(e2));cv=max(ln,step(4.,e)*smoothstep(46.,30.,e)*arsir(v,-.95,30.,5.)*.8);k=w*(1.-.10*ln);}
  else if(jm<19.5){float g=pori(v),e2=e+(nz(vec2(P.x/300.,i*.3)).r-.5)*6.;cv=max(smoothstep(4.5,1.5,abs(e2))*smoothstep(.22,.5,g+.1),step(3.,e)*smoothstep(90.,20.,e)*arsir(v,-.75,10.,4.)*smoothstep(.25,.55,g)*.55);k=mix(w,vec3(.97,.96,.92),.1);}
  else{cv=smoothstep(-6.,6.,e)*.88;k=w*(.55+.45*exp(-max(e,0.)/220.))+(w*.6+.4)*.55*exp(-pow(e/9.,2.));}
  A=A*(1.-cv)+vec4(k*cv,cv);}
  o=A*al;}`],
// Tirai: planet raksasa bergelang menutup layar, lalu lubangnya membuka
gOrbit:[VPENUH,GSW+`void main(){vec2 c0=R*vec2(.70,.64),D=vec2(.6,.8);float Dm=length(R)*1.05,u=k<1.?k:k-1.;u=u*u*(3.-2.*u);float d=length(P-c0),rr=k<1.?max(u*Dm,1.):Dm,cv;
  vec3 col=mix(w[0],w[1],smoothstep(-.9,.9,(P.y-c0.y)/rr));col=mix(col,mix(col,wb,.35)*.85,smoothstep(rr-1.,rr+1.,length(P-c0+D*rr*.16)));
  if(k<1.){cv=smoothstep(rr+1.,rr-1.,d)*step(.0005,u);col=mix(col,w[2],smoothstep(9.,5.,abs(d-rr+24.))*smoothstep(40.,90.,rr));}
  else{float hr=u*Dm;cv=step(u,.9995)*smoothstep(hr-1.,hr+1.,d);col=mix(col,w[2],smoothstep(9.,5.,abs(d-hr-24.))*smoothstep(.0,.06,u));}
  o=vec4(col*cv,cv);}`],
// Tirai: petak kertas grafik gelap muncul berurutan, lalu menyusut
gPetak:[VPENUH,GSW+`void main(){float cs=R.x/8.,ni=ceil(R.x/cs),nj=ceil(R.y/cs);vec2 id=floor(P/cs),f=P/cs-id-.5;float dl=(id.x+id.y)/(ni+nj-2.)*.55,s=k<1.?clamp((k-dl)/.45,0.,1.):1.-clamp((k-1.-dl)/.45,0.,1.);s=s*s*(3.-2.*s);
  float hs=s*.52,ed=max(abs(f.x),abs(f.y)),cv=step(.0001,s)*smoothstep(hs+.004,hs-.004,ed);vec3 col=mix(w[0],w[1],H1(id.x*3.1+id.y*7.7)*.35);
  col=mix(col,w[2],max(smoothstep(.012,.0,abs(ed-hs+.012))*(1.-s)*.8,smoothstep(.008,.0,.5-ed)*.20));o=vec4(col*cv,cv);}`],
// Tirai: lembar cetak biru baru turun dari atas dengan gulungan di tepinya
gBiru:[VPENUH,GSW+`void main(){float u=k<1.?k:k-1.;u=u<.5?4.*u*u*u:1.-pow(-2.*u+2.,3.)/2.;float tot=R.y+140.,y0,e;
  if(k<1.){y0=mix(-70.,R.y+70.,u);e=y0-P.y;}else{float yt=mix(-70.,R.y+70.,u);y0=yt+tot;e=P.y-yt;}
  float cv=smoothstep(-.8,.8,e);vec2 q=vec2(P.x-R.x*.5,P.y-y0);vec3 col=mix(w[0],w[1],.5+.5*sin(q.y/R.y*3.));col*=1.+(nz(q/240.).r-.5)*.10+(nz(q/3.).a-.5)*.04;
  col=mix(col,w[2],kisi(q,30.,1.)*.10+kisi(q,150.,1.8)*.22);col=mix(col,w[1]*(.70+.50*sin(clamp(e/56.,0.,1.)*3.1416)),smoothstep(56.,40.,e)*.85);
  float sh=(1.-cv)*smoothstep(-40.,0.,e)*.35;o=vec4(col*cv,cv)+vec4(wb*sh,sh)*(1.-cv);}`],
// Tirai: penghapus menyapu papan baris demi baris, lalu papan bersih terbuka
gHapus:[VPENUH,GSW+`void main(){float nr=5.,rh=R.y/nr,r=floor(P.y/rh),cv;vec3 col=mix(w[0],w[1],.25);col=mix(col,w[1],smoothstep(.55,.8,nz(vec2(P.x/900.,P.y/22.)).g)*.45);float rag=(nz(vec2(P.y/26.,r*1.7)).r-.5)*40.;
  if(k<1.){float uu=k*k*(3.-2.*k),s=clamp(uu*nr-r,0.,1.),x0=s*(R.x+260.)-130.,ex=mod(r,2.)<.5?x0:R.x-x0;cv=smoothstep(-.8,.8,(mod(r,2.)<.5?x0-P.x:P.x-ex)+rag)*step(.0001,s);
    if(s>0.&&s<1.){float yy=P.y-(r+.5)*rh;vec2 bq=abs(vec2(P.x-ex,yy))-vec2(70.,rh*.42);float er=smoothstep(1.,-1.,max(bq.x,bq.y));col=mix(col,mix(w[3],w[2],step(rh*.24,yy))*(.85+.25*smoothstep(-24.,0.,max(bq.x,bq.y))),er);cv=max(cv,er);}}
  else{float u=k-1.,uu=u*u*(3.-2.*u);cv=smoothstep(-.8,.8,P.x-(uu*(R.x+260.)-130.)+rag);}
  o=vec4(col*cv,cv);}`],
// Tirai: sapuan penghapus kapur dari kiri ke kanan, meninggalkan papan bersih berbekas
gKapur:[VPENUH,GSW+`void main(){float u=k<1.?k:k-1.;u=u*u*(3.-2.*u);float x=u*(R.x+400.)-200.,bow=40.*sin(P.y/R.y*6.2832+1.)+(nz(vec2(P.y/40.,.3)).r-.5)*50.,e=k<1.?x+bow-P.x:P.x-(x+bow),cv=smoothstep(-.8,.8,e);
  vec3 col=mix(w[0],w[1],.5+.5*nz(P/700.).r);col*=1.+gr(P)*.08;col=mix(col,w[2],smoothstep(.45,.85,nz(vec2(P.x/40.+sin(P.y/260.)*2.,P.y/700.)).g)*.20+smoothstep(.5,.8,nz(P/vec2(160.,900.)+3.).r)*.10);
  col=mix(col,w[2],smoothstep(110.,0.,abs(e-40.))*step(k,1.)*.22*smoothstep(.3,.7,pori(P)));o=vec4(col*cv,cv);}`],
// Tirai: membran sel bergelombang membesar menutup layar, lalu lubangnya membuka
gSel:[VPENUH,GSW+`void main(){vec2 c0=R*vec2(.5,.56),d=P-c0;float Dm=length(R)*.62,u=k<1.?k:k-1.;u=u*u*(3.-2.*u);float an=atan(d.y,d.x),wv=1.+.07*sin(an*5.+t*2.)+.05*sin(an*9.-t*3.)+.03*sin(an*3.+1.),rr=u*Dm*1.25*wv,dd=length(d),cv,rim,gl;
  vec3 col=mix(w[0],w[1],smoothstep(0.,Dm*1.25,dd));vec4 vr=vor(P,46.,1.);col+=w[2]*.10*smoothstep(.45,.0,length(P-vr.xy)/46.);
  if(k<1.){cv=smoothstep(rr+1.5,rr-1.5,dd)*step(.0005,u);rim=smoothstep(36.,0.,rr-dd)*cv;gl=smoothstep(60.,0.,dd-rr)*(1.-cv)*step(.0005,u);}
  else{cv=step(u,.9995)*smoothstep(rr-1.5,rr+1.5,dd);rim=smoothstep(36.,0.,dd-rr)*cv;gl=smoothstep(60.,0.,rr-dd)*(1.-cv)*step(u,.9995);}
  col=mix(col,w[2],rim*.55);o=vec4(col*cv+w[2]*gl*.35,cv+gl*.25);}`]});
// Latar gaya sains: juga memasang warna kertas (gp) untuk benda dan tanah
const latarS=o=>{const t=o.t||0,gp=hex(RP.kertas||RP.langit.tengah);for(const n of ['lekatS','tanahS'])if(__P[n])pakai(__P[n],{gp});campurMode('lapis');pakai(__P.dasarS,{t,jm:RP.jm,tk:__tik(t),m:o.batas??.5,a:hex(o.atas),b:hex(o.tengah),c:hex(o.bawah),wb:hex(RP.teduh),C:[o.x??W/2,o.y??H*(H>W?.46:.50)],ny:o.nyala??1});penuh()};
// Garis tangan: lengkung halus dengan goyang kecil yang tetap
const goyang=(v,n,amp,s=0)=>{const a=lengkung(titik(v),n);return a.map((q,i)=>{const e=a[Math.max(0,i-1)],f=a[Math.min(n-1,i+1)],h=Math.hypot(f[0]-e[0],f[1]-e[1])||1,d=amp*der(i*.11+s,s);return [q[0]-(f[1]-e[1])/h*d,q[1]+(f[0]-e[0])/h*d]})};
const garisJ=(a,m)=>{X.beginPath();for(let i=0;i<m;i++)i?X.lineTo(a[i][0],a[i][1]):X.moveTo(a[i][0],a[i][1]);X.stroke()};
BIDANG.tangan=(v,c,o={})=>{const b=keliling(v).map((q,i)=>{const d=3*der(i*.07+q[0]*.003,q[1]*.01);return [q[0]+d,q[1]+d*.7]}),q=jalur(b);if(!c)return q;X.fillStyle=c;X.fill(q);if(o.tepi){X.save();X.strokeStyle=o.tepi;X.lineWidth=o.tebal||8;X.lineJoin='round';X.stroke(q);X.restore()}return q};
KUAS.tangan=(v,w,c)=>{const a=goyang(v,Math.min(240,30+v.length*20),w*.12+1.5,(v[0][0]*.013+v[0][1]*.007)%9);X.save();X.lineCap=X.lineJoin='round';X.strokeStyle=c;X.lineWidth=w;garisJ(a,a.length);X.restore()};
// Benda dari titik layar: kotak pembungkus, lalu gambar memakai koordinat layar
const bendaJalur=(a,pad,fn,o)=>{const xs=a.map(q=>q[0]),ys=a.map(q=>q[1]),x0=Math.min(...xs)-pad,x1=Math.max(...xs)+pad,y0=Math.min(...ys)-pad,y1=Math.max(...ys)+pad,cx=(x0+x1)/2,cy=(y0+y1)/2;benda(x1-x0,y1-y0,()=>{X.translate(-cx,-cy);fn()},cx,cy,o)};
const mentariS=(x,y,r,o={})=>{if(!(r>.5))return;const w=[o.w0||RP.surya[0],o.w1||RP.surya[1]];benda(r*3.2,r*3.2,()=>{X.globalAlpha=.16;for(let i=3;i>0;i--){X.fillStyle=w[0];X.beginPath();X.arc(0,0,r*(1+i*.16),0,7);X.fill()}X.globalAlpha=1;bulat(0,0,r,w[0]);bulat(-r*.16,-r*.18,r*.64,campur(w[0],w[1],.6))},x,y,{tetap:'mentariS'+w+Math.round(r)})};
const SAINS={...KRIYA,latar:latarS,pg:'lekatS',pb:'tanahS',tempelM:tempelMN,bidang:'rata',kuas:KUAS.rata,cetak:'sahaja',tinggi:3,pekat:0,tinggiTeks:3,pekatTeks:0,jt:21};
const PERLU_S=['dasarS','lekatS','tanahS'];
Object.assign(RUPA,{
'Orbit Datar':{...SAINS,mentari:mentariS,tinta:'#15123b',teduh:'#0b0920',ori:'#ffb347',jm:15,jh:21,ganti:gantiAlas('gOrbit',()=>({w:warnaGanti(3,4,2,0)})),perlu:[...PERLU_S,'gOrbit'],langit:{atas:'#15123b',tengah:'#241a55',bawah:'#3a2470'},surya:['#ffb347','#fff6e0'],buih:['#fff6e0','#3a2470','#15123b']},
'Papan Rumus':{...SAINS,cetak:'pendar',tinta:'#0c0f14',teduh:'#05070a',ori:'#58b4e8',jm:16,jh:16,tinggi:4,ganti:gantiAlas('gPetak',()=>({w:warnaGanti(0,1,3,2)})),perlu:[...PERLU_S,'gPetak'],langit:{atas:'#0c0f14',tengah:'#10141b',bawah:'#141a22'},surya:['#f4c95d','#f2f2ee'],buih:['#141a22','#10141b','#0c0f14']},
'Cetak Biru':{...SAINS,kertas:'#0f3d7a',tinta:'#ffffff',teduh:'#06203f',ori:'#ffffff',jm:17,jh:17,ganti:gantiAlas('gBiru',()=>({w:warnaGanti(0,1,4,3)})),perlu:[...PERLU_S,'gBiru'],langit:{atas:'#12467f',tengah:'#0f3d7a',bawah:'#0b2f61'},surya:['#ffd24a','#ffffff'],buih:['#eaf3ff','#9cc8ff','#0f3d7a']},
'Spidol Papan Putih':{...SAINS,bidang:'tangan',kuas:KUAS.tangan,tinta:'#1d2530',teduh:'#8a94a3',ori:'#1f6fd6',jm:18,jh:18,jt:18,ganti:gantiAlas('gHapus',()=>({w:warnaGanti(0,1,2,3)})),perlu:[...PERLU_S,'gHapus'],langit:{atas:'#fbfcfd',tengah:'#f6f8fa',bawah:'#eef1f4'},surya:['#f2b230','#e2473b'],buih:['#ffffff','#eef1f4','#d7dde5']},
'Kapur Kelas':{...SAINS,bidang:'tangan',kuas:KUAS.tangan,tinta:'#f4f1e6',teduh:'#0c1a16',ori:'#f7d774',jm:19,jh:19,jt:19,tinggi:6,tinggiTeks:6,ganti:gantiAlas('gKapur',()=>({w:warnaGanti(0,1,2,3)})),perlu:[...PERLU_S,'gKapur'],langit:{atas:'#22433a',tengah:'#1f3d34',bawah:'#18302a'},surya:['#f7d774','#f4f1e6'],buih:['#f4f1e6','#a8d8ea','#1f3d34']},
'Dunia Mikroba':{...SAINS,cetak:'pendar',tinta:'#e6fffa',teduh:'#02090d',ori:'#2ff3c5',jm:20,jh:20,tinggi:9,ganti:gantiAlas('gSel',()=>({w:warnaGanti(1,0,3,2)})),perlu:[...PERLU_S,'gSel'],langit:{atas:'#041a24',tengah:'#072a34',bawah:'#0a3540'},surya:['#2ff3c5','#e6fffa'],buih:['#0a3540','#072a34','#041a24']}});
// ---------- Orbit Datar ----------
const planet=(t,x,y,r,o={})=>{if(!(r>2))return;const c=o.warna||P[3],c2=o.warna2||campur(c,P[0],.25),g=o.gelang,np=o.pita??0,nk=o.kawah??0,sp=Math.round((((t*(o.putar??10))%360)+360)%360*2)/2,mr=o.miring??-16;
  const gelang=(a0,a1)=>{X.save();X.rotate(mr*Math.PI/180);X.fillStyle=g;X.beginPath();X.ellipse(0,0,r*1.78,r*.46,0,a0,a1);X.ellipse(0,0,r*1.32,r*.30,0,a1,a0,true);X.closePath();X.fill();X.restore()};
  benda(g?r*3.9:r*2.3,g?r*2.5:r*2.3,()=>{if(g)gelang(Math.PI,Math.PI*2);X.save();X.beginPath();X.arc(0,0,r,0,7);X.fillStyle=c;X.fill();X.clip();
    for(let i=0;i<np;i++){X.fillStyle=i%2?c2:campur(c,c2,.5);X.beginPath();X.ellipse(0,-r+(i+1)*2*r/(np+1)+r*.05*Math.sin(i*2.3),r*1.3,r*(.05+.04*(i*7%3)),0,0,7);X.fill()}
    for(let i=0;i<nk;i++){const u=((rand(i*3+1)*360+sp)%360)/360,rr=r*(.08+.10*rand(i*3+3));X.fillStyle=c2;X.beginPath();X.ellipse(-r*1.3+u*2.6*r,(rand(i*3+2)-.5)*1.4*r,rr,rr*.85,0,0,7);X.fill()}
    X.restore();if(g)gelang(0,Math.PI)},x,y,{tetap:'planet'+[c,c2,g,np,nk,Math.round(r),mr,nk?sp:0]})};
const orbit=(t,x,y,rx,ry,o={})=>{const j=o.j??1,mr=(o.miring??0)*Math.PI/180,cs=Math.cos(mr),sn=Math.sin(mr),c=o.warna||campur(P[2],P[1],.45),J=Math.round(jp(j)*90),w=o.tebal??5;
  if(J>0)benda(rx*2+w*4+20,ry*2+w*4+20,()=>{X.setLineDash([20,16]);X.lineWidth=w;X.strokeStyle=c;X.beginPath();X.ellipse(0,0,rx,ry,0,-Math.PI/2,-Math.PI/2+J/90*Math.PI*2);X.stroke()},x,y,{r:o.miring||0,tetap:'orbit'+[rx,ry,c,J,w]});
  return u=>{const a=u*Math.PI*2,px=Math.cos(a)*rx,py=Math.sin(a)*ry;return [x+px*cs-py*sn,y+px*sn+py*cs]}};
const roket=(t,x,y,z=1,o={})=>{if(z<=0)return;const c=o.warna||P[2],k1=P[4],k2=P[5],api=o.api??1,f=Math.round(t*12)%4,fl=api*(1+.18*Math.sin(f*1.7));
  benda(360,840,()=>{if(api>.02){bidang([[-46,196,1],[0,200+240*fl],[46,196,1]],P[3]);bidang([[-26,196,1],[0,200+150*fl],[26,196,1]],'#fff6e0')}
    for(const s of [-1,1])bidang([[s*96,150,1],[s*150,250,1],[s*150,160],[s*80,40,1]],k1);
    bidang([[-80,210,1],[-90,40],[-78,-150],[-40,-270],[0,-330,1],[40,-270],[78,-150],[90,40],[80,210,1]],c);bidang([[-60,-196,1],[-40,-270],[0,-330,1],[40,-270],[60,-196,1]],k1);
    kotak(-84,140,168,30,10,campur(c,RP.teduh,.2));kotak(-14,110,28,150,12,k1);bulat(0,-80,52,campur(c,P[1],.3));bulat(0,-80,38,k2);bulat(-12,-92,10,'#ffffff')},x,y,{z,r:o.r||0,tetap:'roket'+[c,api>.02?f+'_'+Math.round(api*4):'x']})};
const fase=(t,x,y,r,o={})=>{const ks=Math.round((((o.k??.5)%1)+1)%1*120)/120,c=o.warna||P[2],d=o.gelap||campur(P[0],P[1],.6),wax=ks<.5,cres=ks<.25||ks>.75,rx=Math.max(Math.abs(Math.cos(ks*Math.PI*2))*r,.01);
  benda(r*2+24,r*2+24,()=>{bulat(0,0,r,d);if(ks>.004&&ks<.996){X.fillStyle=c;X.beginPath();X.arc(0,0,r,-Math.PI/2,Math.PI/2,!wax);X.ellipse(0,0,rx,r,0,Math.PI/2,-Math.PI/2,wax?cres:!cres);X.closePath();X.fill()}
    X.globalAlpha=.22;for(let i=0;i<5;i++)bulat((rand(i+3)-.5)*r*1.2,(rand(i+9)-.5)*r*1.2,r*(.08+.07*rand(i+5)),RP.teduh);X.globalAlpha=1},x,y,{halus:1,tetap:'fase'+[c,d,Math.round(r),ks]})};
// ---------- Papan Rumus ----------
const grafik=(t,x,y,w,h,o={})=>{const f=o.f||Math.sin,x0=o.xmin??0,x1=o.xmax??6.2832,c=o.warna||P[3],ax=o.sumbu||campur(P[2],P[0],.55),n=160,ys=[];for(let i=0;i<=n;i++)ys.push(+f(x0+(x1-x0)*i/n)||0);
  let y0=o.ymin??Math.min(...ys),y1=o.ymax??Math.max(...ys);if(y1-y0<1e-6){y0-=1;y1+=1}const px=u=>x-w/2+(u-x0)/(x1-x0)*w,py=v=>y+h/2-(jp(v,y0-(y1-y0)*.06,y1+(y1-y0)*.06)-y0)/(y1-y0)*h,J=Math.round(jp(o.j??1)*n),cx=x+20,cy=y-20,hs=ys.reduce((s,v,i)=>s+v*(i%7+1),0).toFixed(3);
  benda(w+160,h+160,()=>{X.translate(-cx,-cy);X.strokeStyle=ax;X.lineWidth=3;const zy=py(jp(0,y0,y1)),zx=px(jp(0,x0,x1));X.beginPath();X.moveTo(x-w/2,zy);X.lineTo(x+w/2+34,zy);X.moveTo(zx,y+h/2);X.lineTo(zx,y-h/2-34);X.stroke();
    for(let i=1;i<=4;i++){const xx=x-w/2+w*i/4,yy=y+h/2-h*i/4;X.beginPath();X.moveTo(xx,zy-8);X.lineTo(xx,zy+8);X.moveTo(zx-8,yy);X.lineTo(zx+8,yy);X.stroke()}
    if(o.isi&&J>1){X.fillStyle=c;X.globalAlpha=.22;X.beginPath();X.moveTo(px(x0),zy);for(let i=0;i<=J;i++)X.lineTo(px(x0+(x1-x0)*i/n),py(ys[i]));X.lineTo(px(x0+(x1-x0)*J/n),zy);X.closePath();X.fill();X.globalAlpha=1}
    if(J>0){X.strokeStyle=c;X.lineWidth=o.tebal??7;X.beginPath();for(let i=0;i<=J;i++){const a=px(x0+(x1-x0)*i/n),b=py(ys[i]);i?X.lineTo(a,b):X.moveTo(a,b)}X.stroke();if(J<n&&o.titik!==0){X.fillStyle=c;X.beginPath();X.arc(px(x0+(x1-x0)*J/n),py(ys[J]),13,0,7);X.fill()}}},cx,cy,{tetap:'grafik'+[x,y,w,h,c,ax,J,o.isi?1:0,o.tebal,hs,y0,y1]});
  return (u,v)=>[px(u),py(v)]};
const rumus=(t,x,y,s,o={})=>{const k=o.k??1,kl=o.keluar??0;if(k<=.01||kl>=.99)return;s=String(s);const u=o.ukuran??84,cw=o.warna||{},c0=o.c||P[2],tk=[],op=/^[=+\-−×÷<>≈·]$/;
  for(let i=0;i<s.length;i++){let ch=s[i],sup=0;if(ch=='^'){sup=1;i++;if(s[i]=='{'){const e=s.indexOf('}',i);ch=s.slice(i+1,e<0?s.length:e);i=e<0?s.length:e}else{ch=s[i]||'';while(/\d/.test(ch)&&/\d/.test(s[i+1]||''))ch+=s[++i]}}tk.push([ch,sup])}
  benda(s.length*u*.66+u*1.6,u*2.2,()=>{const fn=(it,sz)=>`${it?'italic ':''}500 ${sz}px "${F}"`,ws=tk.map(([ch,sup])=>{let a=0;for(const q of ch){X.font=fn(/[a-zA-Z]/.test(q),sup?u*.62:u);a+=X.measureText(q).width}return a+(op.test(ch)?u*.36:0)});
    let px=-ws.reduce((a,b)=>a+b,0)/2;tk.forEach(([ch,sup],n)=>{let qx=px+(op.test(ch)?u*.18:0);for(const q of ch){const it=/[a-zA-Z]/.test(q);X.font=fn(it,sup?u*.62:u);X.fillStyle=it?cw[q]||c0:c0;X.fillText(q,qx,sup?-u*.08:u*.34);qx+=X.measureText(q).width}px+=ws[n]})},x,y,{buka:k*.5,tutup:kl,tetap:'rumus'+[s,u,JSON.stringify(cw),c0]})};
const vektor=(t,x0,y0,x1,y1,o={})=>{const j=jp(o.j??1);if(j<=.01)return;const c=o.warna||P[4],w=o.tebal??7,dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,J=Math.round(j*60),ex=x0+dx*J/60,ey=y0+dy*J/60,hl=w*4.2;
  bendaJalur([[x0,y0],[x1,y1]],hl+20,()=>{X.strokeStyle=c;X.lineWidth=w;X.beginPath();X.moveTo(x0,y0);X.lineTo(ex-ux*hl*.6,ey-uy*hl*.6);X.stroke();X.fillStyle=c;X.beginPath();X.moveTo(ex,ey);X.lineTo(ex-ux*hl-uy*hl*.55,ey-uy*hl+ux*hl*.55);X.lineTo(ex-ux*hl+uy*hl*.55,ey-uy*hl-ux*hl*.55);X.closePath();X.fill()},{tetap:'vektor'+[x0,y0,x1,y1,c,w,J]})};
const batang=(t,x,y,w,h,o={})=>{const v=o.nilai||[1,2,3],n=v.length,mx=o.maks??Math.max(...v,1e-6),cs=[].concat(o.warna||[P[3],P[4],P[5]]),g=w/n,bw=g*(o.lebar??.62),J=Math.round(jp(o.j??1)*48);
  benda(w+60,h+60,()=>{X.strokeStyle=campur(P[2],P[0],.55);X.lineWidth=3;X.beginPath();X.moveTo(-w/2-10,h/2);X.lineTo(w/2+10,h/2);X.stroke();
    v.forEach((q,i)=>{const s=jp((J/48*(n+1)-i)/2),bh=h*Math.max(q,0)/mx*(1-(1-s)**3);if(bh>1)kotak(-w/2+g*i+(g-bw)/2,h/2-bh,bw,bh,Math.min(10,bh/2),cs[i%cs.length])})},x,y,{tetap:'batang'+[w,h,v,mx,J,cs]});
  return i=>[x-w/2+g*(i+.5),y+h/2-h*Math.max(v[i]||0,0)/mx]};
// ---------- Cetak Biru ----------
const plot=(t,v,o={})=>{const j=jp(o.j??1);if(j<=.005)return;if(!Array.isArray(v[0])){const [cx,cy,r]=v;v=Array.from({length:73},(_,i)=>[cx+r*Math.cos(i/72*6.2832-1.5708),cy+r*Math.sin(i/72*6.2832-1.5708)])}
  const c=o.warna||P[3],w=o.tebal??5,a=o.tutup?[...v,v[0]]:v,J=Math.round(j*120),L=[0];for(let i=1;i<a.length;i++)L.push(L[i-1]+Math.hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1]));const T=L.at(-1)*J/120;
  bendaJalur(a,44,()=>{X.strokeStyle=c;X.lineWidth=w;X.lineJoin=a.length>40?'round':'miter';X.lineCap='square';X.beginPath();X.moveTo(a[0][0],a[0][1]);let e=a[0];
    for(let i=1;i<a.length;i++){if(L[i]<=T){X.lineTo(a[i][0],a[i][1]);e=a[i]}else{const f=(T-L[i-1])/(L[i]-L[i-1]||1);e=[mix(a[i-1][0],a[i][0],f),mix(a[i-1][1],a[i][1],f)];X.lineTo(e[0],e[1]);break}}X.stroke();
    if(J<120){X.lineWidth=3;X.strokeStyle=P[5];X.beginPath();X.arc(e[0],e[1],14,0,7);X.moveTo(e[0]-26,e[1]);X.lineTo(e[0]+26,e[1]);X.moveTo(e[0],e[1]-26);X.lineTo(e[0],e[1]+26);X.stroke()}},{tetap:'plot'+[a.flat().map(Math.round),c,w,J]})};
const dimensi=(t,x0,y0,x1,y1,o={})=>{const j=jp(o.j??1);if(j<=.01)return;const c=o.warna||P[3],c2=o.angka||P[5],dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,d=o.jarak??0,nx=-uy*d,ny=ux*d,ax=x0+nx,ay=y0+ny,bx=x1+nx,by=y1+ny,J=Math.round(j*60),q=1-(1-jp(J/60*1.25))**3,
  nl=(o.nilai??Math.round(L))*jp(J/60*1.25-.25),lab=(o.desimal?nl.toFixed(o.desimal):Math.round(nl))+(o.satuan||''),uk=o.ukuran??44,an=Math.atan2(dy,dx),up=Math.abs(an)>Math.PI/2?an+Math.PI:an,mx2=(ax+bx)/2,my2=(ay+by)/2,hl=q*L/2,sg=d<0?-1:1;
  bendaJalur([[x0,y0],[x1,y1],[ax,ay],[bx,by]],uk*1.4+40,()=>{X.strokeStyle=c;X.fillStyle=c;X.lineWidth=3;if(d){X.beginPath();X.moveTo(x0+nx*.12,y0+ny*.12);X.lineTo(ax-uy*16*sg,ay+ux*16*sg);X.moveTo(x1+nx*.12,y1+ny*.12);X.lineTo(bx-uy*16*sg,by+ux*16*sg);X.stroke()}
    X.beginPath();X.moveTo(mx2-ux*hl,my2-uy*hl);X.lineTo(mx2+ux*hl,my2+uy*hl);X.stroke();if(q>.9)for(const [px,py,s] of [[ax,ay,1],[bx,by,-1]]){X.beginPath();X.moveTo(px,py);X.lineTo(px+(ux*26-uy*9)*s,py+(uy*26+ux*9)*s);X.lineTo(px+(ux*26+uy*9)*s,py+(uy*26-ux*9)*s);X.closePath();X.fill()}
    if(J>3){X.save();X.translate(mx2+Math.sin(up)*uk*.62,my2-Math.cos(up)*uk*.62);X.rotate(up);X.font=`600 ${uk}px "${B}"`;X.textAlign='center';X.textBaseline='middle';X.fillStyle=c2;X.fillText(lab,0,0);X.restore()}},{tetap:'dimensi'+[x0,y0,x1,y1,d,c,c2,J,lab,uk]})};
const potongan=(t,x,y,o={})=>{const k=jp(o.k??1);if(k<=.01)return;const c=o.warna||P[3],r=o.ukuran??56;
  benda(r*4.2,r*2.6,()=>{X.rotate((o.r??0)*Math.PI/180);X.fillStyle=c;X.beginPath();X.moveTo(r*.5,-r*.86);X.lineTo(r*1.8,0);X.lineTo(r*.5,r*.86);X.closePath();X.fill();X.fillStyle=P[0];X.strokeStyle=c;X.lineWidth=5;X.beginPath();X.arc(0,0,r,0,7);X.fill();X.stroke();
    X.beginPath();X.moveTo(-r,0);X.lineTo(r,0);X.stroke();X.fillStyle=c;X.textAlign='center';X.textBaseline='middle';X.font=`700 ${r*.72}px "${F}"`;X.fillText(o.label||'A',0,-r*.42);X.font=`500 ${r*.52}px "${B}"`;X.fillText(o.no||'1',0,r*.45)},x,y,{z:1-(1-k)**3,a:Math.min(1,k*2),tetap:'potongan'+[c,r,o.label,o.no,o.r]})};
const rodaGigi=(t,x,y,r,o={})=>{if(!(r>4))return;const n=o.gigi??Math.max(8,Math.round(r/14)),c=o.warna||P[0],lb=o.lubang??.30;
  benda(r*2.5,r*2.5,()=>{const q=new Path2D();for(let i=0;i<n;i++){const a0=i/n*Math.PI*2;for(const [f,rr] of [[-.30,.86],[-.17,1.13],[.17,1.13],[.30,.86]]){const a=a0+f*Math.PI*2/n;i||f>-.3?q.lineTo(Math.cos(a)*r*rr,Math.sin(a)*r*rr):q.moveTo(Math.cos(a)*r*rr,Math.sin(a)*r*rr)}}q.closePath();
    q.moveTo(r*lb,0);q.arc(0,0,r*lb,0,7);for(let i=0;i<4;i++){const a=i*Math.PI/2+.785,cx=Math.cos(a)*r*.6,cy=Math.sin(a)*r*.6;q.moveTo(cx+r*.13,cy);q.arc(cx,cy,r*.13,0,7)}X.fillStyle=c;X.fill(q,'evenodd');
    X.strokeStyle=P[3];X.lineWidth=4;X.beginPath();X.arc(0,0,r*.72,0,7);X.stroke()},x,y,{r:(o.sudut||0)+t*(o.putar??20),tetap:'gigi'+[n,c,Math.round(r),lb]})};
// ---------- Spidol dan kapur ----------
const panah=(t,v,o={})=>{const j=jp(o.j??1);if(j<=.01||v.length<2)return;const c=o.warna||P[3],w=o.tebal??10,n=Math.min(200,40+v.length*30),a=goyang(v,n,w*.18+1.2,(v[0][0]*.013+v[0][1]*.007)%9),J=Math.round(j*48),m=Math.max(2,Math.round(n*J/48));
  bendaJalur(a,w*5+30,()=>{X.lineCap=X.lineJoin='round';X.strokeStyle=c;X.lineWidth=w;garisJ(a,m);if(J>=47&&o.kepala!==0){const e=a[n-1],f=a[Math.max(0,n-7)],an=Math.atan2(e[1]-f[1],e[0]-f[0]),hl=w*3.4;
    for(const s of [-1,1]){X.beginPath();X.moveTo(e[0],e[1]);X.lineTo(e[0]-Math.cos(an+s*.5)*hl,e[1]-Math.sin(an+s*.5)*hl);X.stroke()}}},{tetap:'panah'+[v.flat().map(Math.round),c,w,J]})};
const kotakGores=(t,x,y,w,h,o={})=>{const j=jp(o.j??1);if(j<=.01)return;const c=o.warna||P[2],tb=o.tebal??9,s=(x*.011+y*.017)%7,J=Math.round(j*48),ov=tb*1.8,L=x-w/2,R2=x+w/2,T=y-h/2,Bw=y+h/2,
  sisi=[[[L-ov,T],[x,T-ov*.4],[R2+ov*.5,T-ov*.2]],[[R2,T-ov],[R2+ov*.4,y],[R2+ov*.3,Bw+ov*.6]],[[R2+ov*.4,Bw],[x,Bw+ov*.3],[L-ov*.6,Bw+ov*.2]],[[L,Bw+ov*.5],[L-ov*.3,y],[L-ov*.2,T-ov*.8]]];
  bendaJalur([[L,T],[R2,Bw]],ov+tb*3+20,()=>{X.lineCap=X.lineJoin='round';X.strokeStyle=c;X.lineWidth=tb;sisi.forEach((sg,i)=>{const f=jp(J/48*4-i);if(f>0){const a=goyang(sg,40,tb*.2+1.4,s+i*1.7);garisJ(a,Math.max(2,Math.round(40*f)))}})},{tetap:'kotakG'+[x,y,w,h,c,tb,J]})};
const lingkari=(t,x,y,rx,ry,o={})=>{const j=jp(o.j??1);if(j<=.01)return;const c=o.warna||P[4],tb=o.tebal??8,J=Math.round(j*48),n=90,v=[];for(let i=0;i<=n;i++){const u=i/n,a=-2.3+u*Math.PI*2*1.12,g=1+.06*Math.sin(u*9+x*.01)+.05*u;v.push([x+Math.cos(a)*rx*g,y+Math.sin(a)*ry*g])}
  benda(rx*2.4+tb*2+30,ry*2.4+tb*2+30,()=>{X.translate(-x,-y);X.lineCap=X.lineJoin='round';X.strokeStyle=c;X.lineWidth=tb;garisJ(v,Math.max(2,Math.round((n+1)*J/48)))},x,y,{tetap:'lingkari'+[x,y,rx,ry,c,tb,J]})};
const garisBawah=(t,x,y,w,o={})=>{const j=jp(o.j??1);if(j<=.01)return;const c=o.warna||P[4],tb=o.tebal??9,J=Math.round(j*40),n2=o.dobel?2:1;
  bendaJalur([[x-w/2,y],[x+w/2,y+tb*3]],tb*3+20,()=>{X.lineCap=X.lineJoin='round';X.strokeStyle=c;X.lineWidth=tb;for(let i=0;i<n2;i++){const f=jp(J/40*n2-i);if(f<=0)continue;const yy=y+i*tb*2.4,a=goyang([[x-w/2,yy+tb*.4],[x,yy-tb*.25],[x+w/2,yy+tb*.2]],60,tb*.15+1,i*3.1+x*.01);garisJ(a,Math.max(2,Math.round(60*f)))}},{tetap:'gbawah'+[x,y,w,c,tb,J,n2]})};
const POSE_LIDI={diam:[[-55,-30],[-75,40],[55,-30],[75,40]],tunjuk:[[-55,-30],[-75,40],[80,-110],[165,-140]],lambai:[[-55,-30],[-75,40],[75,-160],[80,-250]],senang:[[-65,-160],[-105,-240],[65,-160],[105,-240]],bingung:[[-55,-30],[-75,40],[85,-150],[40,-225]]};
const tokohLidi=(t,x,y,z=1,o={})=>{if(z<=0)return;const c=o.warna||P[2],tb=o.tebal??10,ak=POSE_LIDI[o.aksi]?o.aksi:'diam',u=Math.round(jp(o.u??1)*12)/12,f=ak=='lambai'?Math.round(t*8)%8:0,b=Math.sin(f/8*Math.PI*2),pz=POSE_LIDI[ak].map((q,i)=>[mix(POSE_LIDI.diam[i][0],q[0],u),mix(POSE_LIDI.diam[i][1],q[1],u)+(ak=='lambai'&&i==3?b*30*u:0)]);
  benda(420,700,()=>{X.lineCap=X.lineJoin='round';X.strokeStyle=c;X.lineWidth=tb;X.beginPath();X.arc(0,-210,62,0,7);X.stroke();kuas([[0,-148],[0,60]],tb,c);kuas([[0,60],[-60,290]],tb,c);kuas([[0,60],[60,290]],tb,c);
    for(const s of [0,2])kuas([[0,-100],pz[s],pz[s+1]],tb,c);X.fillStyle=c;for(const s of [-1,1]){X.beginPath();X.arc(s*22,-222,tb*.7,0,7);X.fill()}X.lineWidth=tb*.8;X.beginPath();
    if(ak=='bingung'&&u>.5){X.arc(0,-178,10,0,7)}else{const sm=ak=='senang'||ak=='lambai'?u:0;X.arc(0,-200-sm*6,26+sm*6,.35,Math.PI-.35)}X.stroke()},x,y-300*z+Math.sin(t*2+x*.01)*4*z,{z,tetap:'lidi'+[c,tb,ak,u,f]})};
// ---------- Dunia Mikroba ----------
const sel=(t,x,y,r,o={})=>{if(!(r>2))return;const c=o.warna||P[3],ci=o.inti||P[4],bg=Math.round(jp(o.bagi??0)*40)/40,dn=o.denyut??1,f=Math.round(t*10),d=bg*r*.98,rr=r*(1-.29*bg),xs=bg>.001?[-1,1]:[0];
  const kulit=(cx,ph)=>{const v=[];for(let i=0;i<14;i++){const a=i/14*Math.PI*2,g=1+.05*dn*Math.sin(a*3+f*.18+ph)+.03*dn*Math.sin(a*5-f*.25+ph*2);v.push([cx+Math.cos(a)*rr*g,Math.sin(a)*rr*g])}return v};
  benda(r*3.4+40,r*2.4+40,()=>{for(const s of xs)bidang(kulit(s*d,s*2),c);for(const s of xs)for(let i=0;i<5;i++){const a=rand(i*3+(s>0?7:0))*6.283+f*.02,q=rr*(.35+.4*rand(i*5+2));bulat(s*d+Math.cos(a)*q,Math.sin(a)*q,rr*.07,campur(c,'#ffffff',.35))}
    if(bg<.35){const e=1+bg*2;X.fillStyle=ci;X.beginPath();X.ellipse(0,0,rr*.34*e,rr*.34/Math.sqrt(e),0,0,7);X.fill()}else for(const s of [-1,1])bulat(s*d,0,rr*.3,ci)},x,y,{r:o.r||0,tetap:'sel'+[c,ci,Math.round(r),bg,dn,f%600]})};
const bakteri=(t,x,y,z=1,o={})=>{if(z<=0)return;const c=o.warna||P[5],n=o.flagel??3,f=Math.round(t*12),ph=f*.5;
  benda(660,320,()=>{for(let i=0;i<n;i++){const v=[];for(let q=0;q<=12;q++){const u=q/12;v.push([-150-u*170,(i-(n-1)/2)*22+Math.sin(u*8-ph+i)*22*u])}kuas(v,6,campur(c,'#ffffff',.2))}
    kotak(-160,-62,320,124,62,c);for(let i=0;i<4;i++)bulat(-90+i*60,i%2?14:-12,10,campur(c,'#ffffff',.4));X.strokeStyle=campur(c,RP.teduh,.35);X.lineWidth=5;X.beginPath();X.moveTo(-100,0);X.bezierCurveTo(-40,-30,40,30,100,0);X.stroke()},x,y,{z,r:(o.r||0)+3*Math.sin(t*2+x*.01),tetap:'bakteri'+[c,n,f%24]})};
const virus=(t,x,y,r,o={})=>{if(!(r>2))return;const c=o.warna||P[4],n=o.duri??14;
  benda(r*2.9,r*2.9,()=>{for(let i=0;i<n;i++){X.save();X.rotate(i/n*Math.PI*2);kotak(-r*.05,-r*1.32,r*.1,r*.42,r*.05,c);bulat(0,-r*1.32,r*.12,campur(c,'#ffffff',.35));X.restore()}bulat(0,0,r,c);for(let i=0;i<6;i++){const a=i*1.05+.4;bulat(Math.cos(a)*r*.55,Math.sin(a)*r*.55,r*.13,campur(c,RP.teduh,.25))}},x,y,{r:t*(o.putar??12),tetap:'virus'+[c,n,Math.round(r)]})};
const antibodi=(t,x,y,z=1,o={})=>{if(z<=0)return;const c=o.warna||P[2],c2=o.warna2||P[3];
  benda(380,440,()=>{kuas([[0,180],[0,20]],30,c);for(const s of [-1,1]){kuas([[s*4,24],[s*112,-120]],30,c);kuas([[s*46,8],[s*144,-118]],18,c2);bulat(s*120,-130,22,c2)}},x,y,{z,r:(o.r||0)+4*Math.sin(t*1.7+x*.01),tetap:'antibodi'+[c,c2]})};
