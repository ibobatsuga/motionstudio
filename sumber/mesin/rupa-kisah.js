// ---------- Peta perjalanan, gotik bulan, arsip dokumenter, mimpi surealis, koboi berdebu, senja synthwave. Lanjutan rupa-layar.js ----------
// jm = bahan: 43 tinta cetak di kertas peta, 44 siluet bulan, 45 kertas arsip, 46 cat minyak mimpi, 47 cat pudar terik, 48 neon, 49 huruf polos
const GLK=GLY+`uniform vec3 cm;
float TW(float x){return 1.-abs(fract(x)-.5)*2.;}
`;
Object.assign(SUMBER,{
dasarK:[VPENUH,GLK+`in vec2 P;out vec4 o;uniform vec3 a,b,c,wb;uniform vec2 C;uniform float t,m,ny;
vec3 G(vec2 q){float y=q.y/R.y;vec3 k=mix(a,b,smoothstep(0.,m,y));return mix(k,c,smoothstep(m,1.,y));}
float MS(float x){float s=.5*sin(x/260.)+.3*sin(x/97.+1.3)+.2*sin(x/41.+.7);return smoothstep(.02,.22,s);}
float BT(vec2 p,float y0,float y1){vec2 g=p/64.,id=floor(g),f=fract(g)-.5;float h=H1(dot(id,vec2(1.7,9.3))),y=p.y/R.y;return step(.94,h)*step(y0,y)*step(y,y1)*smoothstep(.08,0.,length(f-(H2(id)-.5)*.6))*(.6+.4*sin(t*2.+h*40.));}
void main(){vec2 z=P/R-.5;vec3 k=G(P);float y=P.y/R.y,e=1.-.22*pow(dot(z,z)*1.7,1.25),dt=mix(.06,1.,smoothstep(.25,.31,y));
  if(jm<43.5){vec2 mp=(P-R*.5)/cm.z+cm.xy;float st=FB(mp/900.),l0=nz(mp/1700.+vec2(.31,.67)).r*.66+nz(mp/820.+vec2(.13,.41)).g*.34+.045*(nz(mp/170.).b-.5),sea=smoothstep(.506,.494,l0);
    k=mix(a,b,smoothstep(.40,.80,st));k*=1.+bulu(mp)*.05;k=mix(k,mix(k,u1,.32),sea*mix(.10,1.,smoothstep(.25,.32,y)));
    float fw=max(fwidth(l0),1e-5),cl=smoothstep(1.8,.5,abs(l0-.5)/fw),q=(.5-l0)*26.,cn=smoothstep(1.2,.2,abs(fract(q)-.5)/max(fwidth(q),1e-4))*step(.5,q)*step(q,3.5)*(1.-q/4.),
      q2=(l0-.60)*20.,cn2=smoothstep(1.,.2,abs(fract(q2)-.5)/max(fwidth(q2),1e-4))*step(0.,q2);
    vec2 gq=mp/360.,gd=abs(fract(gq)-.5)/max(fwidth(gq),vec2(1e-4));float gt=smoothstep(1.2,.2,min(gd.x,gd.y));k=mix(k,u2,(cl*.75+cn*.30+cn2*.16+gt*.12)*dt);
    vec2 fq=abs(fract(mp/vec2(540.,640.))-.5)*vec2(540.,640.)*cm.z;float fl=min(fq.x,fq.y);k*=1.-.10*smoothstep(4.,0.,fl)*dt;k*=1.+.04*smoothstep(4.,14.,fl)*smoothstep(40.,14.,fl)*dt;
    k=mix(k,k*vec3(.82,.68,.50),smoothstep(.28,.62,length(z))*.7);e=1.-.30*pow(dot(z,z)*1.7,1.25);}
  else if(jm<44.5){float rm=R.x*.29,dl=length(P-C);k+=u1*BT(P,.27,.62);k+=u1*.20*exp(-max(dl-rm,0.)/(rm*.55))+u2*.10*exp(-max(dl-rm,0.)/(rm*1.8));
    vec2 q=(P-C)/rm;float cr=FB(q*.9+vec2(3.1,1.7)),cr2=FB(q*2.3+.5),md=smoothstep(rm+1.5,rm-1.5,dl);vec3 mc=u1*(.80+.30*smoothstep(.40,.70,cr)-.14*smoothstep(.55,.72,cr2))*(1.-.22*pow(length(q),4.));k=mix(k,mc,md);
    for(int i=0;i<3;i++){float f=float(i),yc=.62+f*.12,n=FB(vec2(P.x/(900.-f*150.)+t*.012*(f+1.)+f*.3,P.y/220.+f*1.7)),fd=smoothstep(.38,.76,n)*exp(-pow((y-yc)/.075,2.));k=mix(k,u2*(.42+.12*f),fd*.42);}
    e=1.-.45*pow(dot(z,z)*1.7,1.25);}
  else if(jm<45.5){k*=1.+bulu(P)*.07-.06*smoothstep(.30,.85,FB(P/800.));float s1=length(P-R*vec2(.80,.80)),s2=length(P-R*vec2(.16,.64));k*=1.-.05*smoothstep(14.,3.,abs(s1-150.))-.04*smoothstep(12.,3.,abs(s2-105.));
    for(int i=0;i<2;i++){float f=float(i),an=(f-.5)*.42;vec2 q=P-R*vec2(.24+f*.54,.60+f*.14);q=mat2(cos(an),-sin(an),sin(an),cos(an))*q;vec2 dd=abs(q)-vec2(310.,410.);float sd=max(dd.x,dd.y);k*=1.-.16*smoothstep(36.,0.,sd-10.)*step(0.,sd);k=mix(k,k*1.07+.015,smoothstep(1.,-1.,sd));}
    e=1.-.42*pow(dot(z,z)*1.7,1.25);}
  else if(jm<46.5){float hz=.66;k+=vec3(1.,.88,.72)*.20*exp(-length(P-C)/(R.y*.20));
    for(int i=0;i<2;i++){float f=float(i),yc=.40+f*.10,n=FB(vec2(P.x/(820.-f*160.)+t*.006*(f+1.)+f*.41,P.y/(300.-f*60.)+f*2.3))+.22*exp(-pow((y-yc)/.07,2.))-.10,cv=smoothstep(.535,.625,n)*smoothstep(.27,.31,y)*step(y,hz);
      vec3 cc=mix(u1*1.03,mix(u1,b,.55)*.94,smoothstep(-.05,.06,y-yc));cc*=1.+(nz(vec2(P.x/280.,P.y/10.)).g-.5)*.08;k=mix(k,cc,cv);}
    if(y>hz){float d=y-hz,zz=.08/max(d,.0008);vec2 g=vec2((P.x-R.x*.5)/R.y*zz*5.,zz*1.3),f=fract(g)-.5;float ck=step(0.,f.x*f.y),am=smoothstep(0.,.10,d)*.10;vec3 fc=u1*(1.-am*ck);fc=mix(fc,c,exp(-d/.025));k=fc;}
    k*=1.+linen(P)*.05;e=1.-.25*pow(dot(z,z)*1.7,1.25);}
  else if(jm<47.5){float hz=.70,rs=R.x*.33,dl=length(P-C);k+=u1*.22*exp(-max(dl-rs,0.)/(rs*.6));
    float sd=smoothstep(rs+2.,rs-2.,dl);k=mix(k,u1*(1.-.05*smoothstep(.5,1.,dl/rs))+(FB((P-C)/300.)-.5)*.04,sd);
    float mh=MS(P.x+137.)*R.y*.075+MS(P.x*.7+900.)*R.y*.03,my=hz*R.y-mh;k=mix(k,mix(a,u3,.38),smoothstep(my-1.,my+1.,P.y)*.90);
    if(y>hz){float d=y-hz;vec3 gc=mix(c,c*vec3(.90,.80,.66),smoothstep(0.,.3,d));gc*=1.-.05*smoothstep(.3,1.,sin((P.y+24.*sin(P.x/170.))/(3.+d*70.)));
      vec2 g=P/18.,id=floor(g);gc*=1.-.25*step(.96,H1(dot(id,vec2(2.3,7.9))))*smoothstep(.3,.1,length(fract(g)-.5))*smoothstep(0.,.05,d);k=gc;}
    k+=(nz(vec2(P.x/30.,P.y/4.-t)).g-.5)*.035*exp(-pow((y-hz)/.02,2.));
    vec2 g2=(P+vec2(-t*70.,sin(P.x/80.+t)*6.))/34.,id2=floor(g2);k=mix(k,u1,.35*step(.985,H1(dot(id2,vec2(3.1,17.7))))*smoothstep(.3,.08,length(fract(g2)-.5))*smoothstep(.30,.36,y));
    e=1.-.28*pow(dot(z,z)*1.7,1.25);}
  else if(jm<48.5){float hz=.62,rs=R.x*.30,hy=hz*R.y;k+=u2*BT(P,.27,.55)*.9;k+=u1*.30*exp(-pow((y-hz)/.05,2.))+u1*.10*exp(-abs(y-hz)/.16);
    vec2 d=P-C;float dl=length(d),sy=d.y/rs,gp=0.;if(sy>-.55){float f=fract(sy*6.-t*.35);gp=step(f,mix(.04,.50,clamp((sy+.55)/1.4,0.,1.)));}
    float up=step(P.y,hy),sm=smoothstep(rs+1.5,rs-1.5,dl)*(1.-gp)*up;k+=u1*.28*exp(-max(dl-rs,0.)/(rs*.35))*up;k=mix(k,mix(u3,u1,smoothstep(-.9,.9,sy)),sm);
    float mh=(TW(P.x/340.)*.55+TW(P.x/150.+.3)*.22+TW(P.x/620.+.6)*.45)*R.y*.075*(.30+.70*smoothstep(.06,.36,abs(P.x/R.x-.5))),my=hy-mh,ms=smoothstep(my-1.,my+1.,P.y)*up;k=mix(k,mix(a,b,.5)*.75,ms);
    float rl=abs(P.y-my)/max(fwidth(P.y-my),.6);k+=u2*smoothstep(2.2,.6,rl)*up*.95;k+=u2*.18*ms*smoothstep(1.4,.3,abs(fract((hy-P.y)/16.)-.5)*16.);
    if(y>hz){float dd=y-hz,zz=.08/max(dd,.0005);vec2 g=vec2((P.x-R.x*.5)/R.y*zz*7.,zz*1.6-t*.8),fw=max(fwidth(g),vec2(1e-4)),f=abs(fract(g+.5)-.5)/fw/1.3;float ln=(1.-min(min(f.x,f.y),1.))*smoothstep(0.,.03,dd);
      vec3 fc=mix(a,b,.35)*.55;fc+=u1*ln*.95+u2*ln*.12;fc+=u1*.30*exp(-dd/.035);k=fc;}
    e=1.-.30*pow(dot(z,z)*1.7,1.25);}
  o=vec4(k*e,1);}`],
lekatK:[SUMBER.guntingan[0],GLY+`in vec2 P;out vec4 o;uniform sampler2D G;uniform vec4 m;uniform vec2 q0,z;uniform float al,bk,tt,tg,gel0,lod,sk;uniform vec3 wb;
vec2 L(vec2 p){vec2 d=p-q0;return vec2(m.w*d.x-m.z*d.y,m.x*d.y-m.y*d.x)/(m.x*m.w-m.z*m.y);}
vec4 S(vec2 p,float l){vec2 u=L(p)/z+.5,b=step(vec2(0.),u)*step(u,vec2(1.));float w=b.x*b.y;if(bk<1.)w*=smoothstep(0.,.05,bk*1.1-u.x-.05*nz(u*.9).g);if(tt>0.)w*=smoothstep(0.,.05,u.x-tt*1.1+.05*nz(u*.9).g);return textureLod(G,vec2(u.x,1.-u.y),max(l,0.))*w;}
vec3 NB(float l,float e,float s){vec2 d=vec2(e,0.);return NM(S(P+d,l).a-S(P-d,l).a,S(P+d.yx,l).a-S(P-d.yx,l).a,s);}
void main(){vec2 v=L(P)*sk,so=-vec2(tg*.35,tg*.85);float by=0.,ls=lod+log2(max(tg*.55,1.));
  if(gel0>0.){for(int i=0;i<10;i++){float a=float(i)*2.4;by+=S(P+so+vec2(cos(a),sin(a))*tg*.8*sqrt(float(i)/9.),ls).a;}by*=.1*gel0;}
  vec4 c=S(P,lod);float a=c.a;vec3 h=c.rgb/max(a,.004),Lv=normalize(vec3(ld,1.1)),E=vec3(0.,0.,1.);
  if(jm>48.5)c=vec4(h*a,a);
  else if(jm<43.5){if(a>.004){float sb=S(P,lod+1.6).a,ol=smoothstep(.97,.75,sb)*smoothstep(.3,.6,a),df=dot(NB(lod+2.4,5.,1.2),Lv);h*=1.+bulu(v)*.08+.06*df;h=mix(h,h*.55,ol*.45);}c=vec4(h*a,a);}
  else if(jm<44.5){if(a>.004){vec2 sd=normalize(kc-P+.001);vec3 n=normalize(NB(lod+1.6,3.,1.2)+NB(lod+3.4,9.,1.4)-E);float df=max(dot(n,normalize(vec3(sd,.8))),0.),rim=smoothstep(.03,.25,a-S(P+sd*6.,lod+.3).a)*smoothstep(.4,.7,a),
      wm=smoothstep(.45,.75,max(h.r,h.g))*smoothstep(.1,.3,h.r-h.b);vec3 g=h*(.55+.35*df)+u1*rim*.55;g=mix(g,h*1.15,wm);h=mix(g,u2*.6,.06*(1.-wm));}c=vec4(h*a,a);}
  else if(jm<45.5){if(a>.004){float l=dot(h,vec3(.3,.59,.11)),rd=smoothstep(.10,.28,h.r-max(h.g,h.b)),df=dot(NB(lod+2.4,5.,1.2),Lv);vec3 g=mix(mix(h,vec3(l)*vec3(1.03,1.,.93),.55),h,rd);h=g*(1.+.05*df+gr(v)*.05+bulu(v)*.04);}c=vec4(h*a,a);}
  else if(jm<46.5){if(a>.004){vec3 n=normalize(NB(lod+1.6,3.,1.2)+NB(lod+3.4,9.,1.4)-E);float df=dot(n,Lv);vec2 bq=vec2(dot(v,vec2(.8,.6))/70.,dot(v,vec2(-.6,.8))/11.);h*=1.+(nz(bq).g-.5)*.14;
      h=mix(h,h*mix(vec3(1.),u3*2.2,.35),smoothstep(.1,-.4,df)*.6);h*=.92+.14*smoothstep(-.3,.5,df);}c=vec4(h*a,a);}
  else if(jm<47.5){if(a>.004){float sb=S(P,lod+1.6).a,ol=smoothstep(.97,.75,sb)*smoothstep(.3,.6,a),df=dot(NB(lod+2.4,6.,1.3),Lv),sc=smoothstep(.62,.80,nz(v/vec2(70.,7.)).g);
      h=mix(h,h*.82+.18*u1,.22);h*=mix(.80,1.04,smoothstep(-.08,.08,df));h=mix(h,mix(h,u1,.35),sc*.5);h=mix(h,h*.5,ol*.5);}c=vec4(h*a,a);}
  else{vec4 gb=S(P,lod+4.);if(a>.004){float b1=S(P,lod+2.2).a,ed=smoothstep(.98,.55,b1)*smoothstep(.2,.6,a),fl=bk<1.?.72+.28*step(.4,H1(tk*1.37)):1.;vec3 nc=mix(u2,h*1.35,smoothstep(.25,.6,max(h.r,max(h.g,h.b))));h=(h*.9+nc*ed*.85)*fl;}
    c=vec4(h*a,a);c.rgb+=(gb.rgb*.55+u2*gb.a*.08)*(1.-a);}
  o=(c+vec4(wb*by,by)*(1.-c.a))*al;}`],
tanahK:[VPENUH,GLY+`in vec2 P;out vec4 o;uniform vec3 w0,w1,wb;uniform vec4 b;uniform float n,jr,tj,tg,al,gs;
float h(float x,float i){float u=(x-gs)/b.z+b.w+i*.37,s=.55*sin(u)+.30*sin(u*2.13+b.w*1.7+i)+.15*sin(u*4.7+b.w*.6),v=u*.3,f=fract(v);float a=(2.-4.*abs(f-.5))*(.72+.28*sin(floor(v)*5.1+b.w))-1.;
  if(jm>46.5&&jm<47.5)return b.x+i*jr-b.y*(2.*smoothstep(-.15,.20,s)-1.);return b.x+i*jr-b.y*mix(s,a,tj);}
void main(){vec4 A=vec4(0.);for(float i=0.;i<n;i++){float f=n>1.5?i/(n-1.):0.;vec3 w=mix(w0,w1,f),k=w;float y=h(P.x,i),sl=(h(P.x+2.,i)-h(P.x-2.,i))/4.,e=(P.y-y)/sqrt(1.+sl*sl),cv=smoothstep(-.8,.8,e);
  if(jm<43.5){k=w*(1.+bulu(P)*.06);k=mix(k,u2,smoothstep(2.5,.8,e)*.6);}
  else if(jm<44.5){k=w*.85+u1*.45*exp(-pow((e-2.)/2.5,2.));}
  else if(jm<45.5){k=w*(1.+gr(P)*.05);}
  else if(jm<46.5){k=w*(1.+(nz(vec2(P.x/240.,P.y/10.)).g-.5)*.10)*(1.-.10*smoothstep(0.,260.,e));k+=(u1-k)*.25*exp(-pow((e-3.)/4.,2.));}
  else if(jm<47.5){float sb=.88+.12*sin(P.y/13.+FB(vec2(P.x/400.,P.y/60.))*4.);k=w*sb*(1.-.12*smoothstep(0.,400.,e));k+=(u1-k)*.30*exp(-pow((e-3.)/5.,2.));k*=1.-.08*smoothstep(.55,.8,nz(vec2(P.x/14.,P.y/300.)).g);}
  else{k=w*.30+u2*1.1*exp(-pow((e-2.)/2.,2.))+u1*.12*exp(-e/60.);}
  A=A*(1.-cv)+vec4(k*cv,cv);}
  o=A*al;}`],
// Kabut malam di depan dan debu gurun yang tertiup
kabutK:[VPENUH,GLY+`in vec2 P;out vec4 o;uniform float t,a,y0,tb;void main(){float y=P.y/R.y,n=FB(vec2(P.x/850.+t*.025,P.y/240.-t*.01))*.7+FB(vec2(P.x/300.-t*.05,P.y/120.))*.3,
  A=smoothstep(.38,.80,n)*smoothstep(y0-tb,y0+tb*.4,P.y)*a*mix(.08,1.,smoothstep(.24,.30,y));o=vec4(u2*A,A*.85);}`],
debuK:[VPENUH,GLY+`in vec2 P;out vec4 o;uniform float t,a,y0;void main(){float y=P.y/R.y,n=FB(vec2((P.x-t*260.)/700.,P.y/110.))*.75+FB(vec2((P.x-t*420.)/220.,P.y/40.))*.25,A=smoothstep(.42,.85,n)*smoothstep(y0-500.,y0,P.y)*a*.6*mix(.08,1.,smoothstep(.24,.30,y));
  vec2 g=(P+vec2(-t*300.,sin(P.x/90.)*8.))/26.,id=floor(g);float sp=step(.985,H1(dot(id,vec2(3.1,17.7))))*smoothstep(.35,.1,length(fract(g)-.5))*smoothstep(y0-700.,y0,P.y)*a*mix(0.,1.,smoothstep(.24,.30,y));
  vec3 col=mix(u1,u2,.35);float q=A+sp*.7;o=vec4(col*q,q*.9);}`],
// Cetak akhir arsip: sedikit pudar, butir film, debu, goresan jarang
arsip:[VPENUH,`in vec2 P;out vec4 o;uniform sampler2D S;uniform float t;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){float fr=floor(t*12.),y=P.y/R.y;vec3 c=texture(S,A(P)).rgb;float l=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(l)*vec3(1.03,1.,.94),.18);c=mix(c,c*c*(3.-2.*c),.25);
  c*=.992+.008*hh(vec2(fr,.5));c+=(hh(floor(P/1.5)+fr*vec2(13.,7.))-.5)*.05;float sx=hh(vec2(fr*.37,.9))*R.x;c*=1.-.12*smoothstep(1.4,0.,abs(P.x-sx))*step(.80,hh(vec2(floor(t*3.),.2)))*smoothstep(.22,.30,y);
  vec2 g=P/80.,id=floor(g);c*=1.-.5*step(.997,hh(id+fr*1.7))*smoothstep(.2,.06,length(fract(g)-.5))*smoothstep(.22,.30,y);vec2 z=P/R-.5;c*=1.-.34*pow(dot(z,z)*1.6,1.3);o=vec4(clamp(c,0.,1.),1);}`],
// Tirai: peta terlipat empat masuk bilah demi bilah, lalu terbuka lagi
gLipat:[VPENUH,GLW+`void main(){float u=k<1.?k:2.-k,n=4.,sw=R.x/n,i=floor(P.x/sw),xc=(i+.5)*sw,v=clamp((u-i*.10)/.70,0.,1.);v=v*v*(3.-2.*v);float hw=sw*.5*sin(v*1.5708)+.5,dx=P.x-xc,cv=smoothstep(1.,-1.,abs(dx)-hw)*step(.001,v);
  float sd=mod(i,2.)<.5?1.:-1.,sh=mix(.80,1.,.5+.5*sd*dx/max(hw,1.))*mix(.75,1.,v);vec3 col=w[0]*(1.+(FB(P/700.)-.5)*.18)*sh;
  float ry=R.y*.52+sin(P.x/170.)*140.+cos(P.x/90.)*40.,dl=abs(P.y-ry);col=mix(col,w[1],smoothstep(7.,5.,dl)*step(.5,fract(P.x/36.)));
  vec2 gd=abs(fract(P/240.)-.5)*240.;col=mix(col,w[2],smoothstep(1.5,.5,min(gd.x,gd.y))*.18);col*=1.-.35*smoothstep(4.,0.,hw-abs(dx));o=vec4(col*cv,cv);}`],
// Tirai: kabut bergulung menelan layar, lalu menipis
gKabut:[VPENUH,GLW+`void main(){float u=k<1.?k:2.-k;u=u*u*(3.-2.*u);float n=FB(P/vec2(700.,420.)+vec2(t*.04,0.))*.75+FB(P/180.+vec2(0.,t*.05))*.25,vv=n*.6+u*1.25-.62,cv=smoothstep(-.03,.03,vv);
  vec3 col=mix(w[0],w[1],smoothstep(0.,1.,P.y/R.y))*(.85+.3*n);col+=w[2]*.25*smoothstep(.06,0.,abs(vv-.04));o=vec4(col*cv,cv);}`],
// Tirai: map arsip meluncur menutup dari kanan, lalu terus ke kiri
gMap:[VPENUH,GLW+`void main(){bool cl=k<1.;float u=cl?k:k-1.;u=u*u*(3.-2.*u);float tl=R.y*.10,tw=220.,xe,cv,cx;
  if(cl){xe=mix(R.x+tw+40.,-20.,u);cv=step(xe,P.x)+step(xe-tw,P.x)*step(P.x,xe)*step(tl,P.y)*step(P.y,tl+90.);cx=xe+R.x*.5;}
  else{xe=mix(R.x+20.,-tw-60.,u);cv=step(P.x,xe)+step(xe,P.x)*step(P.x,xe+tw)*step(tl,P.y)*step(P.y,tl+90.);cx=xe-R.x*.5;}
  cv=min(cv,1.);vec3 col=w[0]*(1.+bulu(P)*.08+(FB(P/600.)-.5)*.10);vec2 lb=abs(P-vec2(cx,R.y*.5))-vec2(250.,80.);float il=step(max(lb.x,lb.y),0.);col=mix(col,w[1],il*.9);
  col=mix(col,w[2],il*smoothstep(2.5,1.,abs(P.y-R.y*.5+22.))*step(abs(P.x-cx+40.),170.));col=mix(col,w[2],il*smoothstep(2.5,1.,abs(P.y-R.y*.5-22.))*step(abs(P.x-cx+70.),140.));
  col=mix(col,w[3],smoothstep(5.,2.,abs(length(P-vec2(cx+170.,R.y*.5))-48.))*.85);o=vec4(col*cv,cv);}`],
// Tirai: bingkai di dalam bingkai tumbuh dari tengah, lalu terbuka dari tengah
gBingkai:[VPENUH,GLW+`void main(){bool cl=k<1.;float u=cl?k:k-1.;u=u*u*(3.-2.*u);vec2 d=(P-R*.5)/(R*.5);float rr=max(abs(d.x),abs(d.y)*1.02),rc=mix(0.,1.08,u),cv=cl?smoothstep(rc+.004,rc-.004,rr):smoothstep(rc-.004,rc+.004,rr);
  float lg=log(max(rr,.003))*4.5-t*1.2,f=fract(lg),bi=mod(floor(lg),3.);vec3 col=bi<.5?w[0]:bi<1.5?w[1]:w[2];col*=.86+.14*smoothstep(0.,.15,f)*smoothstep(1.,.85,f);col=mix(col,w[3],smoothstep(.05,0.,f)*.8);
  col*=1.+(nz(vec2(dot(P,vec2(.8,.6))/80.,dot(P,vec2(-.6,.8))/12.)).g-.5)*.10;o=vec4(col*cv,cv);}`],
// Tirai: badai debu menyapu dari kiri, lalu pergi ke kanan
gDebu:[VPENUH,GLW+`void main(){bool cl=k<1.;float u=cl?k:k-1.;u=u*u*(3.-2.*u);float wv=(FB(vec2(P.y/360.,t*.25))-.45)*R.x*.45+(FB(vec2(P.y/90.,t*.6))-.5)*R.x*.10,fx=mix(-.40,1.40,u)*R.x+wv,cv=cl?smoothstep(fx+2.,fx-2.,P.x):smoothstep(fx-2.,fx+2.,P.x);
  float n=FB(vec2((P.x-t*300.)/520.,P.y/70.));vec3 col=mix(w[0],w[1],smoothstep(.2,.8,n))*(.9+.2*FB(P/240.));col=mix(col,w[2],smoothstep(0.,.6,P.y/R.y)*.35);
  float ed=cl?exp(-max(fx-P.x,0.)/120.):exp(-max(P.x-fx,0.)/120.);col=mix(col,w[3],ed*.35);o=vec4(col*cv,cv);}`],
// Tirai: pita neon mendatar meluncur bergantian dari kiri dan kanan
gNeon:[VPENUH,GLW+`void main(){float u=k<1.?k:2.-k,n=10.,bh=R.y/n,i=floor(P.y/bh),f=fract(P.y/bh),v=clamp((u-i*.035)/.62,0.,1.);v=v*v*(3.-2.*v);float ex=v*R.x*1.04,xx=mod(i,2.)<.5?P.x:R.x-P.x,cv=smoothstep(ex+1.,ex-1.,xx)*step(.001,v);
  vec3 col=mix(w[0],w[2],i/(n-1.))*(.75+.25*f);col=mix(col,w[1],smoothstep(10.,0.,ex-xx)*.9);col+=w[1]*.6*smoothstep(3.,0.,min(f,1.-f)*bh);o=vec4(col*cv,cv);}`]});
const latarK=o=>{const t=o.t||0,bl=(RP.bola||[P[3],P[4],P[5]]).map(hex),la=(o.cahaya??RP.cahaya??-125)*Math.PI/180,ld=[Math.cos(la),Math.sin(la)],ga=hex(o.atas),gb=hex(o.tengah),gc=hex(o.bawah),gm=o.batas??.5,
  C=[o.x??W*(RP.cx??.5),o.y??H*(RP.cy??(H>W?.46:.5))],pu=o.pusat||[W/2,H/2],zm=Math.max(o.zoom??1,.05);RP.kam=[pu[0],pu[1],zm];const u={ld,kc:C,u1:bl[0],u2:bl[1],u3:bl[2],cm:RP.kam};
  for(const n of ['lekatK','tanahK',...(RP.layar||[])])if(__P[n])pakai(__P[n],u);campurMode('lapis');pakai(__P.dasarK,{...u,t,jm:RP.jm,tk:__tik(t),m:gm,a:ga,b:gb,c:gc,wb:hex(RP.teduh),C,ny:o.nyala??1});penuh()};
const KISAH={...SAINS,latar:latarK,pg:'lekatK',pb:'tanahK',jt:49};
const PERLU_K=['dasarK','lekatK','tanahK'];
const __sunyi=()=>{};
// ---------- Peta Perjalanan: koordinat peta lewat langit({pusat,zoom}) ----------
const __pk=p=>{const [cx,cy,z]=RP.kam||[W/2,H/2,1];return [(p[0]-cx)*z+W/2,(p[1]-cy)*z+H/2]};
const __kr=(pts,n=16)=>{const o=[];for(let i=0;i<pts.length-1;i++){const p0=pts[Math.max(i-1,0)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(i+2,pts.length-1)];
  for(let j=0;j<n;j++){const s=j/n,s2=s*s,s3=s2*s;o.push([0,1].map(c=>.5*(2*p1[c]+(-p0[c]+p2[c])*s+(2*p0[c]-5*p1[c]+4*p2[c]-p3[c])*s2+(-p0[c]+3*p1[c]-3*p2[c]+p3[c])*s3)))}}o.push(pts[pts.length-1]);return o};
const __IKR={kapal:()=>{X.fillStyle='#f6ecd6';X.strokeStyle='#3a2b1a';X.lineWidth=5;X.beginPath();X.moveTo(44,0);X.quadraticCurveTo(12,-24,-36,-17);X.lineTo(-36,17);X.quadraticCurveTo(12,24,44,0);X.closePath();X.fill();X.stroke();X.fillStyle='#3a2b1a';X.beginPath();X.moveTo(20,0);X.lineTo(-16,-12);X.lineTo(-16,12);X.closePath();X.fill()},
  pesawat:()=>{X.fillStyle='#f6ecd6';X.strokeStyle='#3a2b1a';X.lineWidth=5;X.beginPath();[[48,0],[22,-7],[6,-46],[-8,-46],[0,-7],[-28,-6],[-38,-22],[-48,-22],[-42,0],[-48,22],[-38,22],[-28,6],[0,7],[-8,46],[6,46],[22,7]].forEach(([a,b],i)=>i?X.lineTo(a,b):X.moveTo(a,b));X.closePath();X.fill();X.stroke()},
  mobil:()=>{X.fillStyle='#b23a2e';X.strokeStyle='#3a2b1a';X.lineWidth=5;X.beginPath();X.roundRect(-36,-19,72,38,10);X.fill();X.stroke();X.fillStyle='#f6ecd6';X.fillRect(8,-14,12,28);X.fillRect(-24,-14,8,28)}};
const rute=(t,titik,o={})=>{const k=jp(o.k??1),c=o.warna||P[3],S=__kr(titik.map(__pk)),L=[0];if(S.length<2)return S[0]||[W/2,H/2];
  for(let i=1;i<S.length;i++)L.push(L[i-1]+Math.hypot(S[i][0]-S[i-1][0],S[i][1]-S[i-1][1]));const d=k*L[L.length-1];let j=1;while(j<S.length-1&&L[j]<d)j++;
  const u=jp((d-L[j-1])/Math.max(L[j]-L[j-1],1e-6)),hd=[mix(S[j-1][0],S[j][0],u),mix(S[j-1][1],S[j][1],u)],an=Math.atan2(S[j][1]-S[j-1][1],S[j][0]-S[j-1][0]);if(k<=.005)return S[0];
  const V=S.slice(0,j).concat([hd]),x0=Math.max(Math.min(...V.map(p=>p[0]))-90,-200),x1=Math.min(Math.max(...V.map(p=>p[0]))+90,W+200),y0=Math.max(Math.min(...V.map(p=>p[1]))-90,-200),y1=Math.min(Math.max(...V.map(p=>p[1]))+90,H+200);if(x1<=x0||y1<=y0)return hd;
  const cx=(x0+x1)/2,cy=(y0+y1)/2;
  benda(x1-x0,y1-y0,()=>{X.translate(-cx,-cy);X.lineCap=X.lineJoin='round';X.strokeStyle=X.fillStyle=c;X.lineWidth=o.tebal??11;X.setLineDash(o.bulat?[1,26]:[30,20]);X.beginPath();X.moveTo(S[0][0],S[0][1]);for(let i=1;i<j;i++)X.lineTo(S[i][0],S[i][1]);X.lineTo(hd[0],hd[1]);X.stroke();X.setLineDash([]);
    X.beginPath();X.arc(S[0][0],S[0][1],16,0,7);X.fill();X.fillStyle='#f6ecd6';X.beginPath();X.arc(S[0][0],S[0][1],7,0,7);X.fill();
    if(k>=.999&&o.akhir!==false){const [ex,ey]=S[S.length-1];X.lineWidth=12;X.beginPath();X.moveTo(ex-22,ey-22);X.lineTo(ex+22,ey+22);X.moveTo(ex+22,ey-22);X.lineTo(ex-22,ey+22);X.stroke()}
    else if(__IKR[o.ikon]){X.save();X.translate(hd[0],hd[1]);X.rotate(an);X.scale(1.5,1.5);__IKR[o.ikon]();X.restore()}},cx,cy,{});return hd};
const pin=(t,x,y,o={})=>{const k=jp(o.k??1),[sx,sy]=__pk([x,y]),c=o.warna||P[3],e=__e3(k,8,6);if(k<=.005)return [sx,sy-150];
  benda(160,60,()=>{X.fillStyle='rgba(58,43,26,.35)';X.beginPath();X.ellipse(0,0,24*jp(e),8*jp(e),0,0,7);X.fill()},sx+6,sy,{halus:1});
  if(k>.3){const r=jp((k-.3)/.7);benda(300,140,()=>{X.strokeStyle=c;X.globalAlpha=(1-r)*.8;X.lineWidth=5;X.beginPath();X.ellipse(0,0,30+r*100,10+r*34,0,0,7);X.stroke()},sx,sy,{halus:1})}
  benda(130,190,()=>{X.fillStyle=c;X.strokeStyle='#3a2b1a';X.lineWidth=5;X.beginPath();X.moveTo(0,84);X.bezierCurveTo(-18,40,-46,10,-46,-30);X.arc(0,-30,46,Math.PI,0);X.bezierCurveTo(46,10,18,40,0,84);X.closePath();X.fill();X.stroke();X.fillStyle='#f6ecd6';X.beginPath();X.arc(0,-30,17,0,7);X.fill()},sx,sy-84+(1-e)*-300,{a:Math.min(1,k*3),tetap:'pin'+c});return [sx,sy-150]};
const __GBR={gunung:()=>{X.fillStyle='#f6ecd6';X.beginPath();X.arc(-44,-70,16,0,7);X.fill();X.fillStyle='#3a2b1a';X.beginPath();X.moveTo(-95,90);X.lineTo(-35,-30);X.lineTo(5,25);X.lineTo(45,-55);X.lineTo(95,90);X.closePath();X.fill();X.fillStyle='#f6ecd6';X.beginPath();X.moveTo(45,-55);X.lineTo(30,-28);X.lineTo(45,-36);X.lineTo(58,-26);X.closePath();X.fill()},
  kapal:()=>{X.fillStyle='#f6ecd6';X.beginPath();X.arc(50,-75,14,0,7);X.fill();X.fillStyle='#3a2b1a';X.beginPath();X.moveTo(-70,40);X.lineTo(70,40);X.lineTo(50,64);X.lineTo(-52,64);X.closePath();X.fill();X.fillRect(-4,-80,6,122);X.fillStyle='#f6ecd6';X.beginPath();X.moveTo(6,-76);X.lineTo(60,30);X.lineTo(6,30);X.closePath();X.fill();X.beginPath();X.moveTo(-6,-60);X.lineTo(-56,30);X.lineTo(-6,30);X.closePath();X.fill();
    X.strokeStyle='#3a2b1a';X.lineWidth=4;for(let i=0;i<2;i++){X.beginPath();for(let s=-90;s<=90;s+=6)X.lineTo(s,74+i*10+Math.sin(s/9)*3);X.stroke()}},
  candi:()=>{X.fillStyle='#3a2b1a';[[-80,60,160,26],[-62,36,124,26],[-46,12,92,26],[-32,-12,64,26]].forEach(([a,b,c,d])=>X.fillRect(a,b,c,d));X.beginPath();X.moveTo(-22,-12);X.lineTo(0,-80);X.lineTo(22,-12);X.closePath();X.fill();X.fillStyle='#f6ecd6';X.beginPath();X.arc(52,-70,14,0,7);X.fill()},
  kelapa:()=>{X.fillStyle='#f6ecd6';X.beginPath();X.ellipse(0,82,92,24,0,Math.PI,0);X.fill();X.strokeStyle='#3a2b1a';X.lineWidth=9;X.lineCap='round';X.beginPath();X.moveTo(-10,72);X.quadraticCurveTo(-4,0,20,-50);X.stroke();X.fillStyle='#3a2b1a';
    for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.55;X.beginPath();X.moveTo(20,-50);X.quadraticCurveTo(20+Math.cos(a)*40,-64+Math.sin(a)*40,20+Math.cos(a)*74,-32+Math.sin(a)*60);X.quadraticCurveTo(20+Math.cos(a)*36,-44+Math.sin(a)*36,20,-50);X.fill()}},
  burung:()=>{X.strokeStyle='#3a2b1a';X.lineWidth=7;X.lineCap='round';for(const [bx,by,s] of [[-20,-10,1.4],[40,-50,.8],[-55,-65,.6]]){X.beginPath();X.moveTo(bx-30*s,by);X.quadraticCurveTo(bx-14*s,by-18*s,bx,by);X.quadraticCurveTo(bx+14*s,by-18*s,bx+30*s,by);X.stroke()}}};
const prangko=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),g=__GBR[o.gambar]?o.gambar:'gunung',c=o.warna||P[4],e=__e3(k,8,6),cp=o.cap?jp((k-.6)/.4):0;if(k<=.005||z<=0)return;
  benda(300,360,()=>{const w=220,h=270;X.fillStyle='#f6ecd6';X.fillRect(-w/2,-h/2,w,h);X.globalCompositeOperation='destination-out';for(let i=0;i<=11;i++){const px=-w/2+i*w/11;X.beginPath();X.arc(px,-h/2,8,0,7);X.arc(px,h/2,8,0,7);X.fill()}
    for(let i=0;i<=13;i++){const py=-h/2+i*h/13;X.beginPath();X.arc(-w/2,py,8,0,7);X.arc(w/2,py,8,0,7);X.fill()}X.globalCompositeOperation='source-over';
    X.fillStyle=c;X.fillRect(-88,-113,176,200);X.save();X.beginPath();X.rect(-88,-113,176,200);X.clip();__GBR[g]();X.restore();X.strokeStyle='#3a2b1a';X.lineWidth=3;X.strokeRect(-88,-113,176,200);
    X.fillStyle='#3a2b1a';X.font=`700 30px "${B}"`;X.textAlign='right';X.fillText(o.nilai||'50',86,121);
    if(cp>0){X.globalAlpha=cp*.75;X.strokeStyle='#3a2b1a';X.lineWidth=5;X.beginPath();X.arc(-40,30,66,0,7);X.stroke();X.lineWidth=4;for(let i=0;i<4;i++){X.beginPath();for(let s=0;s<=10;s++)X.lineTo(30+s*13,-6+i*20+Math.sin(s*1.3)*5);X.stroke()}X.globalAlpha=1}},
    x,y,{z:z*mix(.4,1,e),r:(o.sudut??-6)+(1-e)*20,a:Math.min(1,k*2),tetap:cp>0&&cp<1?0:'pr'+[g,c,o.nilai,cp>0]})};
const __PEMANDANGAN={pantai:()=>{const g=X.createLinearGradient(0,-147,0,83);g.addColorStop(0,'#9cc0c0');g.addColorStop(.6,'#e8d7b0');X.fillStyle=g;X.fillRect(-122,-147,244,230);X.fillStyle='#f2e6c4';X.beginPath();X.arc(50,-70,24,0,7);X.fill();X.fillStyle='#5f8f8c';X.fillRect(-122,-10,244,44);
    X.fillStyle='#e6cf98';X.beginPath();X.moveTo(-122,83);X.lineTo(-122,40);X.quadraticCurveTo(0,14,122,48);X.lineTo(122,83);X.closePath();X.fill();X.strokeStyle='#4a3a26';X.lineWidth=8;X.beginPath();X.moveTo(-70,62);X.quadraticCurveTo(-62,0,-40,-50);X.stroke();X.fillStyle='#3f5a3a';
    for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.7;X.beginPath();X.ellipse(-40+Math.cos(a)*34,-46+Math.sin(a)*22,40,9,a,0,7);X.fill()}},
  gunung:()=>{const g=X.createLinearGradient(0,-147,0,83);g.addColorStop(0,'#a9c2c8');g.addColorStop(1,'#e6dcc2');X.fillStyle=g;X.fillRect(-122,-147,244,230);X.fillStyle='#6f7f78';X.beginPath();X.moveTo(-122,30);X.lineTo(-50,-80);X.lineTo(0,-20);X.lineTo(50,-100);X.lineTo(122,20);X.lineTo(122,83);X.lineTo(-122,83);X.closePath();X.fill();
    X.fillStyle='#f4f0e4';X.beginPath();X.moveTo(50,-100);X.lineTo(32,-70);X.lineTo(50,-78);X.lineTo(66,-68);X.closePath();X.fill();X.beginPath();X.moveTo(-50,-80);X.lineTo(-64,-58);X.lineTo(-48,-64);X.lineTo(-36,-60);X.closePath();X.fill();X.fillStyle='#7fa3a6';X.fillRect(-122,40,244,43);X.fillStyle='#4f6a5a';X.fillRect(-122,30,244,12)},
  kota:()=>{const g=X.createLinearGradient(0,-147,0,83);g.addColorStop(0,'#e7c9a0');g.addColorStop(1,'#efe2c6');X.fillStyle=g;X.fillRect(-122,-147,244,230);X.fillStyle='#6d5a48';[[-122,-30,50],[-74,-70,40],[-36,-10,46],[8,-90,44],[50,-40,36],[84,-60,40]].forEach(([bx,by,bw])=>{X.fillRect(bx,by,bw,200)});
    X.fillStyle='#f2d58a';for(let i=0;i<26;i++){X.fillRect(-116+rand(i*3.1)*228,-60+rand(i*7.7)*120,6,8)}}};
const fotoTempel=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),s=__PEMANDANGAN[o.isi]?o.isi:'pantai',e=__e3(k,7,6);if(k<=.005||z<=0)return;
  benda(360,400,()=>{X.fillStyle='#f6f1e6';X.fillRect(-140,-165,280,320);X.save();X.beginPath();X.rect(-122,-147,244,230);X.clip();__PEMANDANGAN[s]();X.restore();
    X.fillStyle='rgba(240,228,190,.80)';for(const [tx,ty,r] of [[-112,-160,-.55],[112,-160,.55]]){X.save();X.translate(tx,ty);X.rotate(r);X.fillRect(-46,-16,92,32);X.restore()}
    if(o.keterangan){X.fillStyle='#3a2b1a';X.font=`400 30px "${F}"`;X.textAlign='center';X.fillText(o.keterangan,0,128,250)}},x,y,{z:z*mix(.5,1,e),r:(o.sudut??5)-(1-e)*14,a:Math.min(1,k*2),tetap:'ft'+[s,o.keterangan]})};
const kompas=(t,x,y,r=150,o={})=>{const k=jp(o.k??1),c=o.warna||P[3],e=__e3(k,7,6),an=((o.arah??0)+(1-e)*300+Math.sin(t*1.5)*4)*Math.PI/180;if(k<=.005)return;
  benda(r*2.7,r*2.7,()=>{X.lineJoin='round';X.strokeStyle='#3a2b1a';X.lineWidth=4;X.fillStyle='rgba(246,236,214,.75)';X.beginPath();X.arc(0,0,r,0,7);X.fill();X.stroke();X.beginPath();X.arc(0,0,r*.86,0,7);X.stroke();
    for(let i=0;i<32;i++){const a=i/32*Math.PI*2,l=i%4?6:14;X.beginPath();X.moveTo(Math.cos(a)*r*.86,Math.sin(a)*r*.86);X.lineTo(Math.cos(a)*(r*.86-l),Math.sin(a)*(r*.86-l));X.stroke()}
    X.rotate(an);for(let i=0;i<8;i++){const a=i/8*Math.PI*2-Math.PI/2,l=i%2?r*.42:r*.78;for(const s of [-1,1]){X.beginPath();X.moveTo(0,0);X.lineTo(Math.cos(a)*l,Math.sin(a)*l);X.lineTo(Math.cos(a+s*.5)*l*.22,Math.sin(a+s*.5)*l*.22);X.closePath();X.fillStyle=s>0?'#3a2b1a':(i==0?c:'#f6ecd6');X.fill();X.stroke()}}
    X.fillStyle='#3a2b1a';X.font=`700 ${r*.26|0}px "${F}"`;X.textAlign='center';X.textBaseline='middle';X.fillText('U',0,-r*1.12)},x,y,{z:mix(.5,1,e),a:Math.min(1,k*2)})};
// ---------- Gotik Bulan ----------
const kastel=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),c=o.warna||'#0b0e18',lm=o.lampu??1,m=jp(o.menara??5,1,5)|0;if(k<=.005||z<=0)return [x,y-1060*z];
  benda(960,1180,()=>{X.translate(0,580);X.fillStyle=c;const tw=(tx,w,h,sp)=>{X.fillRect(tx-w/2,-h,w,h);X.beginPath();X.moveTo(tx-w/2-14,-h);X.lineTo(tx,-h-sp);X.lineTo(tx+w/2+14,-h);X.closePath();X.fill();X.fillRect(tx-w/2-14,-h-8,w+28,14)};
    X.fillRect(-380,-300,760,300);for(let i=-380;i<380;i+=48)X.fillRect(i,-334,28,36);const T=[[0,170,820,240],[-250,120,600,170],[250,120,640,180],[-400,84,430,120],[400,84,470,130]].slice(0,m);T.forEach(a=>tw(...a));
    const win=(wx,wy,ww,wh)=>{X.beginPath();X.moveTo(wx-ww/2,wy);X.lineTo(wx-ww/2,wy-wh*.6);X.quadraticCurveTo(wx-ww/2,wy-wh*.9,wx,wy-wh);X.quadraticCurveTo(wx+ww/2,wy-wh*.9,wx+ww/2,wy-wh*.6);X.lineTo(wx+ww/2,wy);X.closePath();X.fill()};
    T.forEach(([tx,w,h],i)=>{for(let j=0;j<3;j++){const f=.5+.5*Math.sin(t*3+i*2.1+j*1.3);X.fillStyle=lm>0&&rand(i*7+j)>.3?`rgba(255,${190+f*30|0},90,${(.7+.3*f)*jp(lm)})`:'#1a1f2e';win(tx,-h*(.30+j*.20),w*.24,w*.40)}});
    X.fillStyle='#1a1f2e';X.beginPath();X.moveTo(-60,0);X.lineTo(-60,-110);X.arc(0,-110,60,Math.PI,0);X.lineTo(60,0);X.closePath();X.fill()},x,y-580*z,{z,a:k});return [x,y-1060*z]};
const gagak=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),ar=o.arah??1,fl=o.pose!='hinggap',ph=t*8+x*.013;if(k<=.005||z<=0)return;
  benda(320,280,()=>{X.scale(ar,1);X.fillStyle=X.strokeStyle=o.warna||'#07080d';
    if(fl){const wv=Math.sin(ph);X.beginPath();X.ellipse(0,0,58,20,-.08,0,7);X.fill();X.beginPath();X.arc(54,-10,17,0,7);X.fill();X.beginPath();X.moveTo(66,-14);X.lineTo(100,-4);X.lineTo(64,2);X.closePath();X.fill();
      X.beginPath();X.moveTo(-48,-6);X.lineTo(-104,-20);X.lineTo(-108,8);X.lineTo(-48,10);X.closePath();X.fill();
      for(const [ox,al] of [[-8,.75],[10,1]]){X.globalAlpha=al;X.beginPath();X.moveTo(-26+ox,-4);X.quadraticCurveTo(-30+ox,-70*wv-10,-70+ox,-118*wv);X.quadraticCurveTo(ox,-70*wv,28+ox,-4);X.closePath();X.fill()}X.globalAlpha=1}
    else{const bb=Math.sin(t*2.2)*.15;X.beginPath();X.ellipse(0,10,40,56,.35,0,7);X.fill();X.save();X.translate(28,-40);X.rotate(bb);X.beginPath();X.arc(0,0,22,0,7);X.fill();X.beginPath();X.moveTo(16,-6);X.lineTo(52,2);X.lineTo(16,10);X.closePath();X.fill();X.restore();
      X.beginPath();X.moveTo(-26,40);X.lineTo(-70,96);X.lineTo(-44,100);X.lineTo(-8,52);X.closePath();X.fill();X.lineWidth=5;X.beginPath();X.moveTo(0,60);X.lineTo(-4,104);X.moveTo(12,58);X.lineTo(12,104);X.stroke()}},x,y,{z,a:k})};
const pohonMati=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),sd=o.bibit??1,c=o.warna||'#0b0e18',sw=Math.sin(t*1.1+sd)*.02*(o.angin??1);if(k<=.005||z<=0)return;
  benda(1000,1100,()=>{X.translate(0,520);X.strokeStyle=X.fillStyle=c;X.lineCap='round';let n=0;
    const br=(px,py,a,l,w,d)=>{if(d>7||l<14)return;n++;const r=rand(sd*97+n*13.7),a2=a+(r-.5)*.5+sw*d,ex=px+Math.cos(a2)*l,ey=py+Math.sin(a2)*l,mx=px+Math.cos(a2+(r-.5)*.8)*l*.5,my=py+Math.sin(a2+(r-.5)*.8)*l*.5;
      X.lineWidth=w;X.beginPath();X.moveTo(px,py);X.quadraticCurveTo(mx,my,ex,ey);X.stroke();const nb=d<2?3:2;for(let i=0;i<nb;i++){const r2=rand(sd*31+n*7.1+i*3.3);br(ex,ey,a2+(i-(nb-1)/2)*(.55+r2*.35),l*(.62+r2*.22),w*.62,d+1)}};
    X.beginPath();X.moveTo(-64,0);X.quadraticCurveTo(-30,-60,-26,-120);X.lineTo(26,-120);X.quadraticCurveTo(30,-60,72,0);X.closePath();X.fill();br(0,-110,-Math.PI/2,230,50,0)},x,y-520*z,{z,a:k})};
const halimun=(t,o={})=>{const a=o.a??.8;if(a<=.005)return;campurMode('lapis');pakai(__P.kabutK,{t,a,y0:o.y??1500,tb:o.tebal??500});penuh()};
// ---------- Arsip Dokumenter ----------
const dokumen=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),e=1-(1-k)**3,n=o.baris??11,ns=o.sensor??3,sk=jp(o.coret??1),j=o.jenis||'ketik';if(k<=.005||z<=0)return;
  benda(720,900,()=>{const w=600,h=780;X.fillStyle='#ebe5d6';X.beginPath();X.moveTo(-w/2,-h/2);X.lineTo(w/2,-h/2);X.lineTo(w/2,h/2-34);X.lineTo(w/2-34,h/2);X.lineTo(-w/2,h/2);X.closePath();X.fill();
    X.fillStyle='rgba(120,100,70,.10)';X.beginPath();X.arc(150,220,90,0,7);X.fill();X.fillStyle='#23211d';let yy=-h/2+80;const ys=[];
    if(j=='surat'){X.beginPath();X.arc(-w/2+80,yy,30,0,7);X.fill();X.fillRect(-w/2+130,yy-14,240,10);X.fillRect(-w/2+130,yy+6,160,8);yy+=60;X.fillRect(-w/2+50,yy,w-100,4);yy+=40}
    if(o.judul){X.font=`700 40px "${B}"`;X.textAlign='left';X.textBaseline='alphabetic';X.fillText(o.judul,-w/2+50,yy+24,w-100);yy+=80}
    for(let i=0;i<n&&yy<h/2-50;i++){let xx=-w/2+50;const lim=w/2-50-(i%4==3?160:0);ys.push(yy);X.globalAlpha=.75;while(xx<lim){const ww=30+rand(i*31+xx*.13)*90;if(xx+ww>lim)break;X.fillRect(xx,yy,ww,12);xx+=ww+16}X.globalAlpha=1;yy+=44}
    X.fillStyle='#0d0c0a';for(let i=0;i<ns&&ys.length>2;i++){const q=jp((sk*(ns+.6)-i)*1.2),li=1+Math.floor(rand(i*5.3+1)*(ys.length-2)),x0=-w/2+50+rand(i*2.1)*90,ww=(w-190-rand(i*8.7)*150)*q;if(ww>2)X.fillRect(x0,ys[li]-8,ww,28)}
    if(o.klip){X.strokeStyle='#8a8f94';X.lineWidth=7;X.beginPath();X.moveTo(-w/2+90,-h/2+90);X.lineTo(-w/2+90,-h/2-40);X.arc(-w/2+112,-h/2-40,22,Math.PI,0);X.lineTo(-w/2+134,-h/2+60);X.arc(-w/2+118,-h/2+60,16,0,Math.PI);X.lineTo(-w/2+102,-h/2-20);X.stroke()}
    X.fillStyle='#d6cfbd';X.beginPath();X.moveTo(w/2,h/2-34);X.lineTo(w/2-34,h/2-34);X.lineTo(w/2-34,h/2);X.closePath();X.fill()},x,y+(1-e)*500,{z,r:(o.sudut??-3)+(1-e)*12,a:Math.min(1,k*2),tetap:sk>=1||ns==0?'dk'+[n,ns,o.judul,o.klip,j]:0})};
const __ARSIP={tokoh:()=>{X.fillStyle='#3a3834';X.beginPath();X.moveTo(-170,160);X.quadraticCurveTo(-160,20,-70,0);X.lineTo(70,0);X.quadraticCurveTo(160,20,170,160);X.closePath();X.fill();X.fillStyle='#e9e6df';X.beginPath();X.moveTo(-30,0);X.lineTo(0,60);X.lineTo(30,0);X.closePath();X.fill();
    X.fillStyle='#8d8981';X.beginPath();X.ellipse(0,-80,62,76,0,0,7);X.fill();X.fillRect(-26,-20,52,30);X.fillStyle='#1d1c1a';X.beginPath();X.moveTo(-64,-118);X.lineTo(-58,-176);X.quadraticCurveTo(0,-190,58,-176);X.lineTo(64,-118);X.quadraticCurveTo(0,-130,-64,-118);X.closePath();X.fill();X.fillStyle='#5b5852';X.fillRect(-36,-88,22,8);X.fillRect(14,-88,22,8)},
  gedung:()=>{X.fillStyle='#dcd8cf';X.fillRect(-170,-60,340,220);X.fillStyle='#a8a399';X.beginPath();X.moveTo(-190,-60);X.lineTo(0,-150);X.lineTo(190,-60);X.closePath();X.fill();X.fillStyle='#f2f0ea';for(let i=-3;i<=3;i++)X.fillRect(i*48-9,-50,18,170);
    X.fillStyle='#4e4b45';for(let i=-3;i<3;i++){X.fillRect(i*48+15,-20,18,40);X.fillRect(i*48+15,50,18,40)}X.fillStyle='#6e6a62';X.fillRect(-180,120,360,40)},
  kerumunan:()=>{for(let r=0;r<4;r++){X.fillStyle=['#8d8981','#6d6a63','#4e4b45','#2f2d2a'][r];for(let i=-6;i<=6;i++){const hx=i*30+(r%2)*15+(rand(i*3+r)-.5)*8,hy=-30+r*48;X.beginPath();X.arc(hx,hy,15+r*2,0,7);X.fill();X.fillRect(hx-18-r,hy+12,36+r*2,60)}}
    X.fillStyle='#e9e6df';X.fillRect(-60,-150,6,120);X.fillStyle='#5b5852';X.fillRect(-54,-150,90,30);X.fillStyle='#e9e6df';X.fillRect(-54,-120,90,30)},
  jalan:()=>{X.fillStyle='#8d8981';X.beginPath();X.moveTo(-180,160);X.lineTo(-10,-40);X.lineTo(10,-40);X.lineTo(180,160);X.closePath();X.fill();X.fillStyle='#5b5852';X.beginPath();X.moveTo(-180,-140);X.lineTo(-30,-40);X.lineTo(-30,0);X.lineTo(-180,120);X.closePath();X.fill();
    X.beginPath();X.moveTo(180,-160);X.lineTo(30,-40);X.lineTo(30,0);X.lineTo(180,120);X.closePath();X.fill();X.fillStyle='#2f2d2a';X.fillRect(-60,10,90,56);X.fillStyle='#cfcac0';X.fillRect(-52,18,20,16);X.fillRect(-26,18,20,16);X.fillRect(0,18,20,16);X.strokeStyle='#2f2d2a';X.lineWidth=3;X.beginPath();X.moveTo(-15,10);X.lineTo(-15,-40);X.stroke()}};
const fotoArsip=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),s=__ARSIP[o.isi]?o.isi:'tokoh',e=1-(1-k)**3;if(k<=.005||z<=0)return;
  benda(520,600,()=>{X.fillStyle='#f0ece2';X.fillRect(-210,-250,420,480);X.save();X.beginPath();X.rect(-180,-220,360,380);X.clip();const g=X.createLinearGradient(0,-220,0,160);g.addColorStop(0,'#cfcac0');g.addColorStop(1,'#77736b');X.fillStyle=g;X.fillRect(-180,-220,360,380);__ARSIP[s]();X.restore();
    X.fillStyle='#1c1b19';for(const [cx,cy,sx,sy] of [[-180,-220,1,1],[180,-220,-1,1],[-180,160,1,-1],[180,160,-1,-1]]){X.beginPath();X.moveTo(cx-sx*12,cy-sy*12);X.lineTo(cx+sx*58,cy-sy*12);X.lineTo(cx-sx*12,cy+sy*58);X.closePath();X.fill()}
    if(o.keterangan){X.fillStyle='#23211d';X.font=`400 28px "${B}"`;X.textAlign='center';X.fillText(o.keterangan,0,205,380)}},x,y,{z:z*mix(.6,1,e),r:(o.sudut??4)-(1-e)*10,a:Math.min(1,k*2.5),tetap:'fa'+[s,o.keterangan]})};
const stempel=(t,x,y,teks,o={})=>{const k=jp(o.k??1),c=o.warna||P[3],uk=o.ukuran??64,s=String(teks??'').toUpperCase();if(k<=.005||!s)return;const e=jp(k/.35),sc=mix(1.8,1,e*e),sh=k<.5?Math.sin(k*60)*(1-k*2)*6:0;
  ukurX.font=`700 ${uk}px "${B}"`;const w=ukurX.measureText(s).width+uk*1.2,h=uk*1.9;
  benda(w+60,h+60,()=>{X.strokeStyle=X.fillStyle=c;X.lineWidth=uk*.10;X.strokeRect(-w/2,-h/2,w,h);X.lineWidth=uk*.04;X.strokeRect(-w/2+uk*.16,-h/2+uk*.16,w-uk*.32,h-uk*.32);X.font=`700 ${uk}px "${B}"`;X.textAlign='center';X.textBaseline='middle';X.fillText(s,0,uk*.05);
    X.globalCompositeOperation='destination-out';for(let i=0;i<90;i++){X.globalAlpha=.5+.5*rand(i*1.3);X.beginPath();X.arc((rand(i*3.1+uk)-.5)*w,(rand(i*7.7+1)-.5)*h,1.5+rand(i*5.1)*uk*.06,0,7);X.fill()}X.globalCompositeOperation='source-over'},
    x,y,{z:sc,r:(o.sudut??-8)+sh,a:Math.min(1,e*1.5)*.92,tetap:'stp'+[s,c,uk]})};
const tandai=(t,x,y,w,o={})=>{const k=jp(o.k??1),c=o.warna||P[3],j=o.jenis||'garis',tb=o.tebal??10;if(k<=.005)return;
  benda(w+140,j=='lingkar'?w*.7+140:160,()=>{X.strokeStyle=c;X.lineWidth=tb;X.lineCap=X.lineJoin='round';X.beginPath();
    if(j=='lingkar'){const n=64;for(let i=0;i<=Math.round(n*k);i++){const a=-2.6+i/n*Math.PI*2.16,rr=1+.04*Math.sin(i*.7);const px=Math.cos(a)*w/2*rr,py=Math.sin(a)*w*.28*rr;i?X.lineTo(px,py):X.moveTo(px,py)}}
    else{const n=40;for(let i=0;i<=Math.round(n*k);i++){const px=-w/2+i/n*w,py=Math.sin(i*.9+x*.01)*3-(i/n)*6;i?X.lineTo(px,py):X.moveTo(px,py)}}X.stroke()},x,y,{halus:1})};
// ---------- Mimpi Surealis ----------
const __BALIK={malam:(t,w,h)=>{const g=X.createLinearGradient(0,-h,0,0);g.addColorStop(0,'#1b1d3f');g.addColorStop(1,'#3f4e7a');X.fillStyle=g;X.fillRect(-w/2,-h,w,h);X.fillStyle='#f6e7cb';for(let i=0;i<22;i++){X.beginPath();X.arc((rand(i*2.7)-.5)*w,-rand(i*5.3)*h,1.5+rand(i*1.1)*2.5*(.6+.4*Math.sin(t*3+i)),0,7);X.fill()}
    X.beginPath();X.arc(w*.18,-h*.72,30,0,7);X.fill();X.fillStyle='#1b1d3f';X.beginPath();X.arc(w*.18+14,-h*.72-8,26,0,7);X.fill()},
  laut:(t,w,h)=>{const g=X.createLinearGradient(0,-h,0,0);g.addColorStop(0,'#bfe0ef');g.addColorStop(1,'#f6e7cb');X.fillStyle=g;X.fillRect(-w/2,-h,w,h);X.fillStyle='#3f7fa6';X.fillRect(-w/2,-h*.42,w,h*.42);X.strokeStyle='#bfe0ef';X.lineWidth=4;
    for(let r=0;r<5;r++){X.beginPath();for(let s=-w/2;s<=w/2;s+=8)X.lineTo(s,-h*.36+r*h*.08+Math.sin(s/22+t*2+r)*4);X.stroke()}},
  awan:(t,w,h)=>{X.fillStyle='#8fb8d9';X.fillRect(-w/2,-h,w,h);X.fillStyle='#f6e7cb';for(let i=0;i<4;i++){const cx=((rand(i*3.3)*w+t*14*(i+1))%(w+160))-w/2-80,cy=-h*(.2+i*.2);for(const [dx,dy,r] of [[-30,0,26],[0,-14,32],[32,0,24]]){X.beginPath();X.arc(cx+dx,cy+dy,r,0,7);X.fill()}}},
  terang:(t,w,h)=>{const g=X.createRadialGradient(0,-h/2,10,0,-h/2,h*.7);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#f3c98a');X.fillStyle=g;X.fillRect(-w/2,-h,w,h)}};
const pintu=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),b=jp(o.buka??0),c=o.warna||'#7a4a3a',is=__BALIK[o.isi]?o.isi:'malam',w=260,h=560;if(k<=.005||z<=0)return [x,y-h*z];
  if(o.bayang!==false)benda(1000,320,()=>{X.translate(-310,75);X.fillStyle='rgba(42,36,68,.28)';X.beginPath();X.moveTo(-w/2-26,0);X.lineTo(w/2+26,0);X.lineTo(w/2+26+620,-150);X.lineTo(-w/2-26+620,-150);X.closePath();X.fill()},x+310*z,y-75*z,{z,a:k,halus:1});
  benda(w+140,h+100,()=>{X.translate(0,h/2+30);X.fillStyle=c;X.fillRect(-w/2-26,-h-26,w+52,h+26);X.save();X.beginPath();X.rect(-w/2,-h,w,h);X.clip();__BALIK[is](t,w,h);X.restore();
    const pw=w*Math.cos(b*1.35);X.fillStyle=campur(c,'#ffffff',.14);X.beginPath();X.moveTo(-w/2,-h);X.lineTo(-w/2+pw,-h+b*26);X.lineTo(-w/2+pw,-b*26);X.lineTo(-w/2,0);X.closePath();X.fill();X.strokeStyle=campur(c,'#000000',.3);X.lineWidth=5;X.stroke();
    if(pw>40){X.strokeRect(-w/2+pw*.15,-h*.88+b*10,pw*.7,h*.32);X.strokeRect(-w/2+pw*.15,-h*.46+b*4,pw*.7,h*.34);X.fillStyle='#e8c070';X.beginPath();X.arc(-w/2+pw*.86,-h*.5+b*8,10,0,7);X.fill()}},x,y-(h/2+30)*z,{z,a:k});return [x,y-h*z]};
const tangga=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),ar=o.arah??1,n=o.anak??14,c=o.warna||'#f6e7cb',sw=72,sh=48,off=(((o.naik??t*.5)%1)+1)%1;if(k<=.005||z<=0)return;const m=Math.ceil(n*k);
  benda(n*sw+220,n*sh+320,()=>{X.translate(-ar*n*sw/2,n*sh/2);X.scale(ar,1);for(let i=m-1;i>=-1;i--){const f=i+off,px=f*sw,py=-(f+1)*sh,al=jp(Math.min(f+1,(n-f)/3));if(al<=0)continue;X.globalAlpha=al;
    X.fillStyle=campur(c,'#3f4e7a',.32);X.fillRect(px,py,sw+1,sh+46);X.fillStyle=campur(c,'#3f4e7a',.12);X.fillRect(px,py,sw+1,sh);X.fillStyle=c;X.fillRect(px,py,sw+1,11)}X.globalAlpha=1},x+ar*n*sw/2*z,y-n*sh/2*z,{z,a:k})};
const __MELAYANG={apel:()=>{X.fillStyle='#7fae5a';X.beginPath();X.moveTo(0,-110);X.bezierCurveTo(60,-150,150,-90,130,10);X.bezierCurveTo(115,110,40,140,0,120);X.bezierCurveTo(-40,140,-115,110,-130,10);X.bezierCurveTo(-150,-90,-60,-150,0,-110);X.closePath();X.fill();
    X.fillStyle='#a6cc7a';X.beginPath();X.ellipse(-55,-40,26,44,-.4,0,7);X.fill();X.strokeStyle='#5a3a24';X.lineWidth=10;X.lineCap='round';X.beginPath();X.moveTo(0,-108);X.quadraticCurveTo(6,-140,-6,-168);X.stroke();X.fillStyle='#5f8f3a';X.beginPath();X.ellipse(36,-150,40,16,-.5,0,7);X.fill()},
  jam:t=>{X.fillStyle='#e9c46a';X.beginPath();X.moveTo(-120,-80);X.bezierCurveTo(-60,-130,90,-120,130,-60);X.bezierCurveTo(150,-10,120,40,60,60);X.bezierCurveTo(30,70,20,150,0,180);X.bezierCurveTo(-20,150,-10,60,-50,50);X.bezierCurveTo(-130,30,-160,-30,-120,-80);X.closePath();X.fill();
    X.fillStyle='#f6e7cb';X.beginPath();X.ellipse(0,-30,104,74,-.05,0,7);X.fill();X.strokeStyle='#2a2444';X.lineWidth=6;X.lineCap='round';for(let i=0;i<12;i++){const a=i/12*Math.PI*2;X.beginPath();X.moveTo(Math.cos(a)*86,-30+Math.sin(a)*58);X.lineTo(Math.cos(a)*76,-30+Math.sin(a)*51);X.stroke()}
    X.lineWidth=7;X.beginPath();X.moveTo(0,-30);X.lineTo(Math.cos(t*.5)*60,-30+Math.sin(t*.5)*40);X.moveTo(0,-30);X.lineTo(Math.cos(t*.04-1)*40,-30+Math.sin(t*.04-1)*28);X.stroke()},
  batu:()=>{X.fillStyle='#8a7a6a';X.beginPath();[[-150,-20],[150,-20],[110,40],[60,60],[30,130],[-10,70],[-70,60],[-120,20]].forEach(([a,b],i)=>i?X.lineTo(a,b):X.moveTo(a,b));X.closePath();X.fill();X.fillStyle='#6a5c50';X.beginPath();X.moveTo(30,130);X.lineTo(-10,70);X.lineTo(20,30);X.lineTo(60,60);X.closePath();X.fill();
    X.fillStyle='#7fae5a';X.beginPath();X.ellipse(0,-22,156,22,0,0,7);X.fill();X.strokeStyle='#5a3a24';X.lineWidth=12;X.beginPath();X.moveTo(40,-30);X.lineTo(40,-120);X.stroke();X.fillStyle='#5f8f3a';X.beginPath();X.arc(40,-150,50,0,7);X.fill()},
  ikan:t=>{const f=Math.sin(t*5)*16;X.fillStyle='#d66b6b';X.beginPath();X.moveTo(140,0);X.bezierCurveTo(80,-80,-60,-70,-100,0);X.bezierCurveTo(-60,70,80,80,140,0);X.closePath();X.fill();X.beginPath();X.moveTo(-90,0);X.lineTo(-170,-60+f);X.lineTo(-150,0);X.lineTo(-170,60+f);X.closePath();X.fill();
    X.fillStyle='#f6e7cb';X.beginPath();X.arc(90,-12,13,0,7);X.fill();X.fillStyle='#2a2444';X.beginPath();X.arc(93,-12,6,0,7);X.fill();X.strokeStyle='#b54f4f';X.lineWidth=5;for(let i=0;i<3;i++){X.beginPath();X.arc(20-i*40,0,40,-.9,.9);X.stroke()}},
  payung:()=>{X.fillStyle='#d66b6b';X.beginPath();X.moveTo(-160,0);X.quadraticCurveTo(-150,-150,0,-150);X.quadraticCurveTo(150,-150,160,0);for(let i=0;i<5;i++){const x0=160-i*64;X.quadraticCurveTo(x0-32,-34,x0-64,0)}X.closePath();X.fill();
    X.strokeStyle='#b54f4f';X.lineWidth=4;for(const dx of [-96,-32,32,96]){X.beginPath();X.moveTo(0,-150);X.quadraticCurveTo(dx*.6,-90,dx,-4);X.stroke()}X.strokeStyle='#2a2444';X.lineWidth=9;X.lineCap='round';X.beginPath();X.moveTo(0,-150);X.lineTo(0,120);X.arc(-24,120,24,0,Math.PI);X.stroke()},
  topi:()=>{X.fillStyle='#1d1b2e';X.beginPath();X.ellipse(0,40,170,34,0,0,7);X.fill();X.beginPath();X.moveTo(-110,40);X.bezierCurveTo(-120,-140,120,-140,110,40);X.closePath();X.fill();X.fillStyle='#3a3656';X.fillRect(-112,6,224,24)}};
const melayang=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),j=__MELAYANG[o.jenis]?o.jenis:'apel',bb=Math.sin(t*1.3+x*.01)*18*(o.ayun??1),ly=o.lantai===false?null:o.lantai??1650;if(k<=.005||z<=0)return;
  if(ly!=null&&ly>y){const d=ly-y,s=mix(1,.4,jp(d/900));benda(420,140,()=>{X.fillStyle='rgba(42,36,68,.26)';X.beginPath();X.ellipse(0,0,150*s,30*s,0,0,7);X.fill()},x+d*.35,ly,{z,a:k,halus:1})}
  benda(440,440,()=>{__MELAYANG[j](t)},x,y+bb,{z:z*mix(.3,1,1-(1-k)**3),r:Math.sin(t*.9+x)*5,a:Math.min(1,k*2)})};
const arkade=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),n=jp(o.n??4,1,7)|0,c=o.warna||'#e9c9a0',w=n*130+60,h=420;if(k<=.005||z<=0)return;
  if(o.bayang!==false)benda(w+760,320,()=>{X.translate(-350,75);X.fillStyle='rgba(42,36,68,.28)';X.beginPath();X.moveTo(-w/2,0);X.lineTo(w/2,0);X.lineTo(w/2+560,-140);X.lineTo(-w/2+560,-140);X.closePath();X.fill()},x+350*z,y-75*z,{z,a:k,halus:1});
  benda(w+80,h+100,()=>{X.translate(0,h/2+20);X.fillStyle=c;X.fillRect(-w/2,-h,w,h);X.fillStyle=campur(c,'#3f4e7a',.25);X.fillRect(-w/2,-h,w,40);X.fillStyle='#2a2444';for(let i=0;i<n;i++){const ax=-w/2+40+i*130+45;X.beginPath();X.moveTo(ax-45,0);X.lineTo(ax-45,-200);X.arc(ax,-200,45,Math.PI,0);X.lineTo(ax+45,0);X.closePath();X.fill()}
    X.fillStyle=campur(c,'#3f4e7a',.45);X.fillRect(w/2-16,-h,16,h)},x,y-(h/2+20)*z,{z,a:k,tetap:'ark'+[n,c]})};
// ---------- Koboi Berdebu ----------
const koboi=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),ar=o.arah??1,c=o.warna||'#2d1a12',ps=o.pose||'berdiri',tr=jp(o.tarik??1),ph=t*4;if(k<=.005||z<=0)return [x,y-880*z];
  benda(900,1000,()=>{X.translate(0,500);X.scale(ar,1);X.fillStyle=X.strokeStyle=c;X.lineCap=X.lineJoin='round';const jl=ps=='jalan';
    const kaki=(sx,a)=>{const fx=sx+Math.sin(a)*80;X.lineWidth=40;X.beginPath();X.moveTo(sx,-380);X.lineTo(fx,-30);X.stroke();X.beginPath();X.moveTo(fx-26,-40);X.lineTo(fx+46,-30);X.lineTo(fx+50,0);X.lineTo(fx-30,0);X.closePath();X.fill()};
    kaki(-34,jl?Math.sin(ph)*.4:-.06);kaki(34,jl?-Math.sin(ph)*.4:.08);
    X.beginPath();X.moveTo(-80,-640);X.lineTo(80,-640);X.lineTo(70,-380);X.lineTo(-70,-380);X.closePath();X.fill();X.fillRect(-82,-420,164,30);X.beginPath();X.moveTo(60,-410);X.lineTo(96,-410);X.lineTo(100,-320);X.lineTo(70,-320);X.closePath();X.fill();
    const arm=pts=>{X.lineWidth=36;X.beginPath();pts.forEach(([px,py],i)=>i?X.lineTo(px,py):X.moveTo(px,py));X.stroke()};arm([[-74,-620],[-104,-500],[-92,-400]]);
    if(ps=='tarik'){const ex=mix(96,210,tr),ey=mix(-360,-610,tr);arm([[74,-620],[mix(110,200,tr),mix(-500,-590,tr)],[ex,ey]]);X.save();X.translate(ex,ey);X.rotate(mix(1.4,0,tr));X.fillRect(-10,-14,92,22);X.fillRect(-14,-10,30,46);X.restore()}
    else arm([[74,-620],[104,-500],[92,-400]]);
    X.fillRect(-20,-690,40,60);X.beginPath();X.ellipse(4,-730,44,52,0,0,7);X.fill();X.fillStyle=o.syal||'#a23b1e';X.beginPath();X.moveTo(-52,-662);X.lineTo(56,-662);X.lineTo(0,-588);X.closePath();X.fill();X.fillStyle=c;
    X.beginPath();X.moveTo(-150,-770);X.quadraticCurveTo(-120,-800,-60,-790);X.lineTo(-52,-860);X.quadraticCurveTo(0,-890,52,-860);X.lineTo(60,-790);X.quadraticCurveTo(120,-800,150,-770);X.quadraticCurveTo(0,-742,-150,-770);X.closePath();X.fill()},x,y-500*z,{z,a:k});return [x,y-880*z]};
const kaktus=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),n=jp(o.lengan??2,0,3)|0,c=o.warna||'#7d8a4a',d=campur(c,'#2d1a12',.35);if(k<=.005||z<=0)return;
  benda(520,760,()=>{X.translate(0,360);X.fillStyle=c;X.beginPath();X.moveTo(-50,0);X.lineTo(-50,-560);X.arc(0,-560,50,Math.PI,0);X.lineTo(50,0);X.closePath();X.fill();const A=[[-1,-260,-150,-390],[1,-340,150,-480],[-1,-430,-118,-510]].slice(0,n);
    X.lineCap=X.lineJoin='round';X.strokeStyle=c;X.lineWidth=72;A.forEach(([s,ay,ax,top])=>{X.beginPath();X.moveTo(s*20,ay);X.lineTo(ax,ay);X.lineTo(ax,top);X.stroke()});
    X.strokeStyle=d;X.lineWidth=4;for(const dx of [-26,0,26]){X.beginPath();X.moveTo(dx,-10);X.lineTo(dx,-560-Math.sqrt(2500-dx*dx)+16);X.stroke()}A.forEach(([s,ay,ax,top])=>{for(const dx of [-16,16]){X.beginPath();X.moveTo(ax+dx,ay-12);X.lineTo(ax+dx,top+8);X.stroke()}})},
    x,y-360*z,{z:z*mix(.5,1,1-(1-k)**3),a:Math.min(1,k*2),tetap:'kk'+[n,c]})};
const __WAJAH_POSTER={koboi:()=>{X.fillStyle='#2d1a12';X.beginPath();X.moveTo(-150,110);X.quadraticCurveTo(-140,30,-60,10);X.lineTo(60,10);X.quadraticCurveTo(140,30,150,110);X.closePath();X.fill();X.beginPath();X.ellipse(0,-40,52,64,0,0,7);X.fill();
    X.beginPath();X.moveTo(-130,-80);X.quadraticCurveTo(0,-60,130,-80);X.quadraticCurveTo(110,-100,60,-96);X.lineTo(50,-150);X.quadraticCurveTo(0,-170,-50,-150);X.lineTo(-60,-96);X.quadraticCurveTo(-110,-100,-130,-80);X.closePath();X.fill();X.fillStyle='#a23b1e';X.beginPath();X.moveTo(-42,2);X.lineTo(42,2);X.lineTo(0,54);X.closePath();X.fill()},
  kuda:()=>{X.fillStyle='#2d1a12';X.beginPath();X.moveTo(70,110);X.lineTo(50,10);X.quadraticCurveTo(40,-60,-10,-100);X.lineTo(0,-146);X.lineTo(-34,-112);X.quadraticCurveTo(-90,-92,-122,-20);X.quadraticCurveTo(-132,12,-100,22);X.quadraticCurveTo(-60,12,-36,-8);X.lineTo(-30,110);X.closePath();X.fill();X.fillStyle='#e9cfa0';X.beginPath();X.arc(-40,-60,8,0,7);X.fill()},
  kantong:()=>{X.fillStyle='#5c3321';X.beginPath();X.ellipse(0,40,110,80,0,0,7);X.fill();X.beginPath();X.moveTo(-40,-30);X.lineTo(-60,-110);X.lineTo(60,-110);X.lineTo(40,-30);X.closePath();X.fill();X.fillStyle='#2d1a12';X.fillRect(-50,-46,100,16);X.fillStyle='#f3dca8';X.font=`${__TB[F]||400} 110px "${F}"`;X.textAlign='center';X.textBaseline='middle';X.fillText('$',0,50)}};
const poster=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),e=__e3(k,7,6),j=o.judul||'DICARI',is=__WAJAH_POSTER[o.isi]?o.isi:'koboi';if(k<=.005||z<=0)return;
  benda(640,860,()=>{const w=520,h=740,rn=(i,s)=>(rand(i*s)-.5);X.fillStyle='#f3dca8';X.beginPath();for(let i=0;i<=20;i++)X.lineTo(-w/2+i*w/20,-h/2+rn(i,1.7)*10);for(let i=0;i<=26;i++)X.lineTo(w/2+rn(i,2.3)*10,-h/2+i*h/26);for(let i=20;i>=0;i--)X.lineTo(-w/2+i*w/20,h/2+rn(i,3.1)*12);for(let i=26;i>=0;i--)X.lineTo(-w/2+rn(i,4.3)*10,-h/2+i*h/26);X.closePath();X.fill();
    X.fillStyle='rgba(140,90,40,.16)';X.beginPath();X.arc(-140,260,120,0,7);X.fill();X.beginPath();X.arc(170,-250,90,0,7);X.fill();X.fillStyle='#2d1a12';X.textAlign='center';X.textBaseline='alphabetic';X.font=`${__TB[F]||400} 110px "${F}"`;X.fillText(j,0,-h/2+140,w-60);X.fillRect(-w/2+40,-h/2+168,w-80,6);
    X.fillStyle='#e9cfa0';X.fillRect(-150,-170,300,280);X.save();X.beginPath();X.rect(-150,-170,300,280);X.clip();__WAJAH_POSTER[is]();X.restore();X.strokeStyle='#2d1a12';X.lineWidth=6;X.strokeRect(-150,-170,300,280);
    X.fillStyle='#2d1a12';X.font=`700 44px "${B}"`;if(o.nama)X.fillText(o.nama,0,h/2-170,w-60);X.font=`${__TB[F]||400} 64px "${F}"`;X.fillStyle='#a23b1e';if(o.hadiah)X.fillText(o.hadiah,0,h/2-82,w-60);
    X.fillStyle='#2d1a12';for(const nx of [-w/2+30,w/2-30]){X.beginPath();X.arc(nx,-h/2+28,9,0,7);X.fill()}},x,y,{z:z*mix(.5,1,e),r:(o.sudut??-3)+Math.sin(t*1.4)*.8+(1-e)*14,a:Math.min(1,k*2),tetap:'ps'+[j,o.nama,o.hadiah,is]})};
const rumputGuling=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),r=110,an=x/(r*z),bh=Math.abs(Math.sin(x/(r*z*1.7)))*60*z;if(k<=.005||z<=0)return;
  benda(320,120,()=>{X.fillStyle='rgba(45,26,18,.22)';X.beginPath();X.ellipse(0,0,r*.9*(1-bh/(220*z)),18,0,0,7);X.fill()},x,y,{z,a:k,halus:1});
  benda(300,300,()=>{X.strokeStyle=o.warna||'#8a5a2b';X.lineCap='round';for(let i=0;i<46;i++){const a0=rand(i*3.7)*6.28,a1=a0+1+rand(i*1.9)*2.5,rr=r*(.45+rand(i*5.1)*.55);X.lineWidth=3+rand(i*2.3)*4;X.beginPath();X.arc((rand(i*8.1)-.5)*40,(rand(i*6.7)-.5)*40,rr,a0,a1);X.stroke()}},
    x,y-r*z-bh,{z,r:an*180/Math.PI,a:k,tetap:'rg'+[o.warna]})};
const debu=(t,o={})=>{const a=o.a??.7;if(a<=.005)return;campurMode('lapis');pakai(__P.debuK,{t,a,y0:o.y??1700});penuh()};
// ---------- Senja Synthwave ----------
const mobilRetro=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),c=o.warna||'#1a0b3b',l=o.lampu||P[3],bb=Math.sin(t*9)*2;if(k<=.005||z<=0)return;
  benda(900,460,()=>{X.translate(0,160+bb);X.lineJoin='round';X.fillStyle='#07030f';X.fillRect(-370,-40,110,80);X.fillRect(260,-40,110,80);
    X.fillStyle=c;X.beginPath();X.moveTo(-400,20);X.lineTo(-410,-120);X.lineTo(-300,-170);X.lineTo(300,-170);X.lineTo(410,-120);X.lineTo(400,20);X.closePath();X.fill();X.beginPath();X.moveTo(-250,-170);X.lineTo(-190,-290);X.lineTo(190,-290);X.lineTo(250,-170);X.closePath();X.fill();
    X.fillStyle=P[4];X.globalAlpha=.55;X.beginPath();X.moveTo(-220,-180);X.lineTo(-175,-275);X.lineTo(175,-275);X.lineTo(220,-180);X.closePath();X.fill();X.globalAlpha=1;
    X.fillStyle=l;X.fillRect(-380,-110,760,50);X.fillStyle=c;for(let i=-370;i<370;i+=28)X.fillRect(i,-110,10,50);
    X.fillStyle='#ffe9ff';X.fillRect(-72,-40,144,40);X.fillStyle=c;X.font=`700 30px "${B}"`;X.textAlign='center';X.textBaseline='middle';X.fillText(o.plat||'1985',0,-20,130);
    X.strokeStyle=P[4];X.lineWidth=6;X.beginPath();X.moveTo(-410,-120);X.lineTo(-300,-170);X.lineTo(300,-170);X.lineTo(410,-120);X.stroke()},x,y-160*z,{z:z*mix(.3,1,1-(1-k)**3),a:Math.min(1,k*2)})};
const palem=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),c=o.warna||'#120728',ar=o.arah??1,sw=Math.sin(t*1.2+x*.01)*.04*(o.angin??1),ne=o.neon||P[3];if(k<=.005||z<=0)return;
  benda(1000,1200,()=>{X.translate(0,560);X.scale(ar,1);X.lineCap=X.lineJoin='round';const tx=90,ty=-900;X.strokeStyle=c;X.lineWidth=46;X.beginPath();X.moveTo(0,0);X.quadraticCurveTo(10,-500,tx,ty);X.stroke();
    X.strokeStyle=ne;X.lineWidth=5;for(let i=1;i<16;i++){const s=i/16,px=2*(1-s)*s*10+s*s*tx,py=2*(1-s)*s*-500+s*s*ty;X.beginPath();X.moveTo(px-20,py);X.lineTo(px+20,py-6);X.stroke()}
    for(let i=0;i<8;i++){const a=-Math.PI/2+(i-3.5)*.42+sw*(i%2?3:-3),l=300+rand(i*3.3)*120,ex=tx+Math.cos(a)*l,ey=ty+Math.sin(a)*l*.55+l*.35,mx=tx+Math.cos(a)*l*.5,my=ty+Math.sin(a)*l*.5-40;
      X.fillStyle=c;X.beginPath();X.moveTo(tx,ty);X.quadraticCurveTo(mx,my-34,ex,ey);X.quadraticCurveTo(mx,my+20,tx,ty);X.fill();X.strokeStyle=ne;X.lineWidth=5;X.beginPath();X.moveTo(tx,ty);X.quadraticCurveTo(mx,my-34,ex,ey);X.stroke()}},x,y-560*z,{z,a:k})};
const bentukNeon=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),j=o.jenis||'segitiga',c=o.warna||P[4],an=(o.putar??t*15),fl=k<1?(rand(Math.floor(t*14))>.35?1:.6):1;if(k<=.005||z<=0)return;
  benda(560,560,()=>{X.strokeStyle=c;X.lineWidth=16;X.lineJoin=X.lineCap='round';X.beginPath();
    if(j=='lingkar')X.arc(0,0,180,0,7);else if(j=='kotak')X.rect(-160,-160,320,320);else if(j=='petir'){[[40,-220],[-90,20],[10,20],[-40,220],[100,-40],[0,-40]].forEach(([a,b],i)=>i?X.lineTo(a,b):X.moveTo(a,b));X.closePath()}
    else if(j=='berlian'){X.moveTo(0,-220);X.lineTo(170,0);X.lineTo(0,220);X.lineTo(-170,0);X.closePath()}else{X.moveTo(0,-210);X.lineTo(190,130);X.lineTo(-190,130);X.closePath()}X.stroke();X.strokeStyle='#ffffff';X.lineWidth=5;X.stroke()},
    x,y,{z:z*mix(.6,1,k),r:an,a:Math.min(1,k*2)*fl,tetap:'bn'+[j,c]})};
Object.assign(RUPA,{
'Peta Perjalanan':{...KISAH,mentari:__sunyi,tinta:'#3a2b1a',teduh:'#3a2b1a',ori:'#b23a2e',jm:43,jh:43,tinggi:7,pekat:.32,ganti:gantiAlas('gLipat',()=>({w:warnaGanti(0,3,2,1)})),perlu:[...PERLU_K,'gLipat'],langit:{atas:'#ead9b5',tengah:'#e4d0a4',bawah:'#d3bb88'},surya:['#f6ecd6','#ead9b5'],buih:['#ead9b5','#d3bb88','#8a6b3d'],bola:['#3f6b6b','#3a2b1a','#b23a2e']},
'Gotik Bulan':{...KISAH,cetak:'pendar',mentari:__sunyi,tinta:'#e7ebf5',teduh:'#05070d',ori:'#aebbe0',cahaya:-60,jm:44,jh:44,tinggi:0,pekat:0,cy:.43,layar:['kabutK'],ganti:gantiAlas('gKabut',()=>({w:warnaGanti(3,1,5,4)})),perlu:[...PERLU_K,'gKabut','kabutK'],langit:{atas:'#0a0e1c',tengah:'#161d36',bawah:'#2c3654'},surya:['#e3e7c9','#aebbe0'],buih:['#2c3654','#161d36','#0a0e1c'],bola:['#e3e7c9','#aebbe0','#7a5c99']},
'Arsip Dokumenter':{...KISAH,cetak:'arsip',mentari:__sunyi,tinta:'#23211d',teduh:'#23211d',ori:'#7c2d26',jm:45,jh:45,tinggi:10,pekat:.42,ganti:gantiAlas('gMap',()=>({w:warnaGanti('#b9a77e',0,2,3)})),perlu:[...PERLU_K,'gMap'],langit:{atas:'#a39a86',tengah:'#b0a792',bawah:'#978e7a'},surya:['#d8d2c4','#b9b09c'],buih:['#d8d2c4','#b9b09c','#a08553'],bola:['#d8d2c4','#23211d','#7c2d26']},
'Mimpi Surealis':{...KISAH,mentari:__sunyi,tinta:'#2a2444',teduh:'#2a2444',ori:'#d66b6b',cahaya:-150,jm:46,jh:49,tinggi:0,pekat:0,cy:.64,ganti:gantiAlas('gBingkai',()=>({w:warnaGanti(1,0,3,2)})),perlu:[...PERLU_K,'gBingkai'],langit:{atas:'#8fb8d9',tengah:'#c9bfd0',bawah:'#f3b8a6',batas:.45},surya:['#fff4e0','#f3b8a6'],buih:['#f6e7cb','#f3b8a6','#8fb8d9'],bola:['#f6e7cb','#d66b6b','#3f4e7a']},
'Koboi Berdebu':{...KISAH,mentari:__sunyi,tinta:'#2d1a12',teduh:'#2d1a12',ori:'#a23b1e',cahaya:-150,jm:47,jh:49,tinggi:0,pekat:0,cy:.62,layar:['debuK'],ganti:gantiAlas('gDebu',()=>({w:warnaGanti(1,0,5,4)})),perlu:[...PERLU_K,'gDebu','debuK'],langit:{atas:'#d96f37',tengah:'#e89a5a',bawah:'#f2c078',batas:.55},surya:['#f7e3b5','#f2c078'],buih:['#f2c078','#e07a3f','#a23b1e'],bola:['#f7e3b5','#a23b1e','#5c3321']},
'Senja Synthwave':{...KISAH,cetak:'pendar',mentari:__sunyi,tinta:'#ffe9ff',teduh:'#07030f',ori:'#ff3cac',jm:48,jh:48,jt:48,tinggi:0,pekat:0,cy:.55,ganti:gantiAlas('gNeon',()=>({w:warnaGanti(3,4,5,1)})),perlu:[...PERLU_K,'gNeon'],langit:{atas:'#120728',tengah:'#2e0e58',bawah:'#6a1a7e',batas:.55},surya:['#ffb347','#ff3cac'],buih:['#ff3cac','#5b1a78','#1a0b3b'],bola:['#ff3cac','#2bd2ff','#ffb347']}});
