// ---------- Hologram kawat, detektif malam, kartun sefia, anime senja, panel komik, panggung teater. Lanjutan rupa-bentuk.js ----------
// jm = bahan: 36 kawat cahaya, 37 noir hitam putih, 38 kartun bertinta, 39 cel senja, 40 tinta dan raster, 41 papan panggung dicat, 42 huruf polos
const GLY=GS+`uniform vec2 ld,kc;uniform vec3 u1,u2,u3;uniform float ka,kr;
float KR(vec2 p){vec2 d=p-kc;float c=cos(ka),s=sin(ka);vec2 q=vec2(c*d.x+s*d.y,-s*d.x+c*d.y);float m=smoothstep(R.x*.50,R.x*.34,abs(q.x))*smoothstep(R.y*.20,R.y*.12,abs(q.y-q.x*.30)),f=fract(q.y/52.);return m*smoothstep(0.,.05,f)*smoothstep(kr+.05,kr,f);}
float FB(vec2 q){return nz(q).r*.5+nz(q*2.03+.37).g*.25+nz(q*4.07+.71).b*.125+nz(q*8.1+.13).a*.0625;}
vec3 NM(float hx,float hy,float s){return normalize(vec3(-hx*s,-hy*s,1.));}
`;
const GLW=GLY+`uniform vec3 w[4];uniform vec3 wb;uniform float k,t;in vec2 P;out vec4 o;
float EB(float v){return v<=0.?0.:v>=1.?1.:1.-exp(-6.*v)*cos(9.*v);}
`;
// Awan cel senja: tepi keras, bawah teduh ungu, atas terang, tepi yang menghadap matahari menyala
const AWAN_S=`float AW(vec2 p,float f,float t){float yc=.40+f*.10;vec2 q=vec2(p.x/(1500.-f*250.)+t*.008*(f+1.)+f*.37,p.y/(420.-f*60.));float n=nz(q).r*.62+nz(q*2.03+.37).g*.28+nz(q*4.07+.71).b*.10;return n-.70+.32*exp(-pow((p.y/R.y-yc)/.07,2.));}`;
Object.assign(SUMBER,{
dasarL:[VPENUH,GLY+AWAN_S+`in vec2 P;out vec4 o;uniform vec3 a,b,c,wb;uniform vec2 C;uniform float t,m,ny;
vec3 G(vec2 q){float y=q.y/R.y;vec3 k=mix(a,b,smoothstep(0.,m,y));return mix(k,c,smoothstep(m,1.,y));}
void main(){vec2 z=P/R-.5;vec3 k=G(P);float y=P.y/R.y,e=1.-.22*pow(dot(z,z)*1.7,1.25);
  if(jm<36.5){float hz=.68;k+=u1*.16*exp(-pow((y-hz)/.018,2.))+u1*.05*exp(-pow((y-hz)/.09,2.));
    if(y>hz){float d=y-hz,zz=.08/d;vec2 g=vec2((P.x-R.x*.5)/R.y*zz*7.,zz*1.6+t*.45),fw=max(fwidth(g),vec2(1e-4)),f=abs(fract(g+.5)-.5)/fw/1.4;k+=u1*(1.-min(min(f.x,f.y),1.))*smoothstep(0.,.10,d)*.42;}
    k+=u2*.12*exp(-pow(length(P-C)/(R.y*.40),2.))+u1*.04*smoothstep(.97,1.,sin(y*9.-t*1.1));
    vec2 g2=(P+vec2(0.,t*26.))/70.,id=floor(g2),f2=fract(g2)-.5;float h=H1(dot(id,vec2(1.7,9.3)));if(h>.93&&y>.26)k+=u3*.55*smoothstep(.09,0.,length(f2-(H2(id)-.5)*.6))*(.5+.5*sin(t*3.+h*40.));
    e=1.-.40*pow(dot(z,z)*1.7,1.25);}
  else if(jm<37.5){float kl=KR(P);k+=vec3(.93,.91,.86)*.30*kl*ny+vec3(.8)*.04*smoothstep(.25,0.,abs(y-.55))*ny;
    vec2 g=vec2((P.x+P.y*.16)/7.,P.y/210.+t*2.6);float cx=floor(g.x),sd=H1(cx*7.13),ph=g.y+sd*9.,h=H1(cx*3.1+floor(ph)*17.3),fy=fract(ph);
    k+=vec3(.75)*.07*step(.80,h)*smoothstep(.5,.2,abs(fract(g.x)-.5))*smoothstep(0.,.1,fy)*smoothstep(.55,.15,fy)*(1.+3.*kl)*smoothstep(.22,.32,y);
    k+=vec3(.6)*.07*(FB(P/vec2(1400.,700.)+vec2(t*.015,0.))-.45);e=1.-.45*pow(dot(z,z)*1.7,1.25);}
  else if(jm<38.5){k*=1.+(FB(P/700.)-.5)*.08;float gy=.80+.012*sin(P.x/170.)+.006*sin(P.x/53.);k=mix(k,c*.80,smoothstep(gy,gy+.003,y));k=mix(k,c*.42,smoothstep(.0035,0.,abs(y-gy))*.8);k*=1.+gr(P)*.04;e=1.-.38*pow(dot(z,z)*1.7,1.25);}
  else if(jm<39.5){k+=u1*.60*exp(-pow(length(P-C)/(R.y*.10),2.))+u1*.28*exp(-length(P-C)/(R.y*.30));k+=u2*.10*exp(-pow((y-.80)/.08,2.));
    for(int i=0;i<3;i++){float f=float(i),n=AW(P,f,t);if(n<-.03)continue;vec2 sd=normalize(C-P+.001);float cv=smoothstep(0.,.012,n)*smoothstep(.20,.32,y)*(.75+.25*f/2.),
      tp=1.-smoothstep(0.,.012,AW(P+vec2(0.,-26.),f,t)),rm=1.-smoothstep(0.,.012,AW(P+sd*16.,f,t));
      vec3 cb=mix(mix(a,b,.5),u3,.50),cl=mix(b,u2,.35);k=mix(k,cb,cv);k=mix(k,cl,cv*tp*.85);k=mix(k,u1*1.05,cv*rm*.9);}
    e=1.-.20*pow(dot(z,z)*1.7,1.25);}
  else if(jm<40.5){vec2 q=mat2(.7071,-.7071,.7071,.7071)*P/18.,f=fract(q)-.5;float v=(.15+.55*smoothstep(.25,1.,y))*smoothstep(.20,.42,y),r=sqrt(v)*.42;k=mix(k,k*vec3(.95,.62,.30),smoothstep(r+.05,r-.05,length(f))*.55);
    vec2 d=P-C;float an=atan(d.y,d.x);k=mix(k,vec3(1.),smoothstep(.55,.95,sin(an*22.+t*.4))*smoothstep(R.y*.08,R.y*.45,length(d))*.10*smoothstep(.22,.42,y));k*=1.+gr(P)*.02;e=1.-.12*pow(dot(z,z)*1.7,1.25);}
  else if(jm<41.5){float fl=.79;vec3 wl=k*(1.+(FB(P/vec2(220.,900.))-.5)*.22)*(.84+.22*(.5+.5*cos(P.x/R.x*6.283*8.+FB(vec2(P.x/500.,.3))*3.)));
    wl+=u2*.16*exp(-pow(length((P-C)*vec2(1.,1.5))/(R.y*.30),2.))*ny+u2*.07*smoothstep(.35,.79,y);k=wl;
    if(y>fl){float dz=y-fl+.03,xw=(P.x-R.x*.5)/dz/R.y*.16;vec3 wd=vec3(.40,.25,.14)*(.82+.30*H1(floor(xw)*3.7))*(1.+(FB(vec2(xw*.4,dz*5.))-.5)*.35);
      wd*=1.-.55*smoothstep(.44,.49,abs(fract(xw)-.5));wd*=.50+.50*smoothstep(0.,.18,y-fl);wd+=u2*.45*exp(-pow(length(vec2((P.x-C.x)/R.x*2.2,(y-.87)/.05)),2.))*ny+u2*.30*exp(-(.955-y)/.035);
      k=mix(k,wd,smoothstep(fl,fl+.002,y));}
    float bx=(floor(P.x/96.)+.5)*96.,dd=length(P-vec2(bx,R.y*.955));k=mix(k,vec3(.10,.05,.03),smoothstep(.962,.966,y));k+=u2*(exp(-dd*dd/80.)*1.3+exp(-dd/55.)*.30);
    e=1.-.42*pow(dot(z,z)*1.7,1.25);}
  o=vec4(k*e,1);}`],
lekatL:[SUMBER.guntingan[0],GLY+`in vec2 P;out vec4 o;uniform sampler2D G;uniform vec4 m;uniform vec2 q0,z;uniform float al,bk,tt,tg,gel0,lod,sk;uniform vec3 wb;
vec2 L(vec2 p){vec2 d=p-q0;return vec2(m.w*d.x-m.z*d.y,m.x*d.y-m.y*d.x)/(m.x*m.w-m.z*m.y);}
vec4 S(vec2 p,float l){vec2 u=L(p)/z+.5,b=step(vec2(0.),u)*step(u,vec2(1.));float w=b.x*b.y;if(bk<1.)w*=smoothstep(0.,.05,bk*1.1-u.x-.05*nz(u*.9).g);if(tt>0.)w*=smoothstep(0.,.05,u.x-tt*1.1+.05*nz(u*.9).g);return textureLod(G,vec2(u.x,1.-u.y),max(l,0.))*w;}
vec3 NB(float l,float e,float s){vec2 d=vec2(e,0.);return NM(S(P+d,l).a-S(P-d,l).a,S(P+d.yx,l).a-S(P-d.yx,l).a,s);}
void main(){vec2 v=L(P)*sk,so=-vec2(tg*.35,tg*.85);float by=0.,ls=lod+log2(max(tg*.55,1.));
  if(gel0>0.){for(int i=0;i<10;i++){float a=float(i)*2.4;by+=S(P+so+vec2(cos(a),sin(a))*tg*.8*sqrt(float(i)/9.),ls).a;}by*=.1*gel0;}
  vec4 c=S(P,lod);float a=c.a;vec3 h=c.rgb/max(a,.004),Lv=normalize(vec3(ld,1.1)),E=vec3(0.,0.,1.);
  if(jm>41.5)c=vec4(h*a,a);
  else if(jm<36.5){float b1=S(P,lod+2.2).a,b2=S(P,lod+3.8).a,ar=S(P+vec2(3.,0.),lod).a,ab=S(P-vec2(3.,0.),lod).a,fi=1.-.65*smoothstep(.55,.95,b1),sl=.80+.20*sin(P.y*1.7-tk*1.3),fl=.93+.07*H1(tk*1.7);
    vec3 g=h*(a*1.25*fi+b1*.45+b2*.45)*sl*fl+vec3(1.)*smoothstep(.7,1.,a)*fi*.30;g.r+=h.r*ar*.30;g.b+=h.b*ab*.30;c=vec4(g,clamp(a*.50*fi+b1*.10,0.,1.));}
  else if(jm<37.5){if(a>.004){vec3 n=normalize(NB(lod+1.6,3.,1.3)+NB(lod+3.4,9.,1.5)-E);float df=max(dot(n,Lv),0.),l=dot(h,vec3(.3,.59,.11)),rd=smoothstep(.10,.28,h.r-max(h.g,h.b)),kl=KR(P),rim=smoothstep(.04,.30,a-S(P+ld*5.,lod).a);
      float lt=smoothstep(.12,.45,l);vec3 g=vec3(l*(.50+.40*df))+vec3(.93,.91,.86)*(kl*.50*lt+rim*.45);g=mix(g,h*(.70+.45*df)+vec3(1.,.9,.9)*(kl*.30*lt+rim*.3),rd);h=g*(1.+gr(v)*.04);}c=vec4(h*a,a);}
  else if(jm<38.5){if(a>.004){float sb=S(P,lod+2.).a,ol=smoothstep(.96,.78,sb)*smoothstep(.3,.6,a),df=dot(NB(lod+2.6,6.,1.4),Lv);h*=.90+.14*smoothstep(-.2,.2,df);h=mix(h,vec3(.09,.06,.03),ol*.9);h*=1.+gr(v)*.03;}c=vec4(h*a,a);}
  else if(jm<39.5){if(a>.004){vec2 sd=normalize(kc-P+.001);vec3 n=normalize(NB(lod+1.6,3.,1.2)+NB(lod+3.4,9.,1.4)-E);float df=dot(n,normalize(vec3(sd,.9))),sh=smoothstep(-.06,.06,df-.05),rim=smoothstep(.03,.22,a-S(P+sd*7.,lod+.4).a)*smoothstep(.4,.7,a);
      vec3 g=mix(h*mix(vec3(1.),u3,.40)*.66,h*1.04,sh);g+=(u1*1.15-g*.25)*rim*.90;h=g;}c=vec4(h*a,a);}
  else if(jm<40.5){if(a>.004){vec3 n=normalize(NB(lod+1.6,3.,1.2)+NB(lod+3.4,9.,1.4)-E);float df=dot(n,Lv)*.5+.5;vec2 q=mat2(.7071,-.7071,.7071,.7071)*P/10.,f=fract(q)-.5;float r=sqrt(max(.60-df,0.))*.70,ht=smoothstep(r+.06,r-.06,length(f))*step(.02,r),sb=S(P,lod+2.2).a,ol=smoothstep(.96,.75,sb)*smoothstep(.3,.6,a);
      h=mix(h,h*.55,ht*.85);h+=(1.-h)*.35*pow(max(dot(reflect(-Lv,n),E),0.),20.);h=mix(h,vec3(.05),ol);}c=vec4(h*a,a);}
  else{if(a>.004){float sb=S(P,lod+1.6).a,ol=smoothstep(.97,.75,sb)*smoothstep(.3,.6,a),df=dot(NB(lod+2.4,5.,1.3),Lv);h*=1.+(nz(v/7.).a-.5)*.10+(nz(v/38.).g-.5)*.12+.10*df;h*=.78+.32*smoothstep(.30,1.,P.y/R.y);h=mix(h,h*.45,ol*.7);}c=vec4(h*a,a);}
  o=(c+vec4(wb*by,by)*(1.-c.a))*al;}`],
tanahL:[VPENUH,GLY+`in vec2 P;out vec4 o;uniform vec3 w0,w1,wb;uniform vec4 b;uniform float n,jr,tj,tg,al,gs;
float h(float x,float i){float u=(x-gs)/b.z+b.w+i*.37,s=.55*sin(u)+.30*sin(u*2.13+b.w*1.7+i)+.15*sin(u*4.7+b.w*.6),v=u*.3,f=fract(v);float a=(2.-4.*abs(f-.5))*(.72+.28*sin(floor(v)*5.1+b.w))-1.;return b.x+i*jr-b.y*mix(s,a,tj);}
void main(){vec4 A=vec4(0.);for(float i=0.;i<n;i++){float f=n>1.5?i/(n-1.):0.;vec3 w=mix(w0,w1,f),k=w;float y=h(P.x,i),sl=(h(P.x+2.,i)-h(P.x-2.,i))/4.,e=(P.y-y)/sqrt(1.+sl*sl),cv=smoothstep(-.8,.8,e);
  if(jm<36.5){k=w*.22+w*1.3*exp(-pow(e/2.5,2.))+w*.25*exp(-e/40.);}
  else if(jm<37.5){k=vec3(dot(w,vec3(.3,.59,.11)))*.8+vec3(.9)*.35*exp(-pow((e-2.)/2.5,2.));}
  else if(jm<38.5){k=mix(w,vec3(.09,.06,.03),smoothstep(6.,3.,e));}
  else if(jm<39.5){k=w*(1.-.10*smoothstep(0.,300.,e));k+=(u1-k*.3)*.75*exp(-pow((e-3.)/3.5,2.));}
  else if(jm<40.5){vec2 q=mat2(.7071,-.7071,.7071,.7071)*P/10.,ff=fract(q)-.5;k=mix(w,w*.6,smoothstep(.30,.20,length(ff))*smoothstep(0.,200.,e));k=mix(k,vec3(.05),smoothstep(8.,5.,e));}
  else{k=w*(1.+(nz(P/vec2(40.,9.)).a-.5)*.12);k+=(u2-k*.4)*.30*exp(-pow((e-3.)/4.,2.));}
  A=A*(1.-cv)+vec4(k*cv,cv);}
  o=A*al;}`],
// Efek layar penuh: hujan, asap, iris, sorot lampu, tirai beludru
hujanL:[VPENUH,GLY+`in vec2 P;out vec4 o;uniform float t,a,lb,mr;void main(){float A=0.;for(int i=0;i<3;i++){float f=float(i),sc=1.+f*.55,cw=11.*sc;vec2 g=vec2((P.x+P.y*mr)/cw,P.y/(190.*sc)+t*(2.4+f*.5));float cx=floor(g.x),sd=H1(cx*7.13+f*31.),ph=g.y+sd*9.,h=H1(cx*3.1+floor(ph)*17.3+f*5.),fy=fract(ph),fx=abs(fract(g.x)-.5-(sd-.5)*.5)*cw;
  A+=step(1.-.24*lb,h)*smoothstep(1.4,.4,fx/sc)*smoothstep(0.,.12,fy)*smoothstep(.62,.18,fy)*(.32+.22*f);}A*=a*(1.+1.4*KR(P))*mix(.08,1.,smoothstep(.22,.30,P.y/R.y));o=vec4(vec3(.86,.88,.92)*A,A*.85);}`],
asapL:[VPENUH,GLY+`in vec2 P;out vec4 o;uniform vec2 C0;uniform float t,a,lb,tg;void main(){vec2 d=P-C0;float up=-d.y;if(up<-30.){o=vec4(0.);return;}
  float wd=lb*.25+max(up,0.)*.35,x=d.x+sin(up/90.-t*1.1)*max(up,0.)*.18,n=FB(vec2(x/(wd*2.2+60.),(d.y+t*55.)/260.))*1.2+FB(vec2(x/90.,(d.y+t*80.)/110.))*.35,
  A=smoothstep(.45,.95,n)*exp(-pow(x/(wd+10.),2.))*smoothstep(-30.,60.,up)*exp(-max(up,0.)/tg)*a*(1.+.7*KR(P));o=vec4(vec3(.82,.82,.84)*A,A*.75);}`],
irisL:[VPENUH,GLY+`in vec2 P;out vec4 o;uniform vec2 C0;uniform float r;void main(){float cv=smoothstep(-1.,1.,length(P-C0)-r);o=vec4(vec3(.06,.04,.02)*cv,cv);}`],
sorotL:[VPENUH,GLY+`in vec2 P;out vec4 o;uniform vec2 C0,C1;uniform vec3 w0;uniform float r,a,t;void main(){vec2 ax=C1-C0;float L=length(ax);vec2 dn=ax/L;float s=dot(P-C0,dn)/L,dp=abs(dot(P-C0,vec2(-dn.y,dn.x))),wd=mix(r*.10,r,clamp(s,0.,1.)),q=dp/wd,
  fy=smoothstep(.17,.27,P.y/R.y),bm=smoothstep(1.,.80,q)*smoothstep(0.,.08,s)*smoothstep(1.10,.98,s)*(.15+.06*(nz(vec2(dp/60.,s*3.-t*.2)).g-.5))*fy;vec2 g=(P+vec2(t*6.,-t*14.))/9.;float du=step(.93,H1(dot(floor(g),vec2(3.1,7.7))))*smoothstep(.5,.1,length(fract(g)-.5))*.5*smoothstep(1.,.6,q)*step(.08,s)*step(s,1.)*fy;
  vec2 e=(P-C1)/vec2(r*1.05,r*.30);float pl=smoothstep(1.,.70,length(e))*.42+exp(-dot(e,e)*1.2)*.25;o=vec4(w0*(bm+du+pl)*a,0.);}`],
tiraiL:[VPENUH,GLY+`in vec2 P;out vec4 o;uniform vec3 w0,w1;uniform float bk,t;void main(){float y=P.y/R.y,x0=P.x<R.x*.5?P.x:R.x-P.x,sd=P.x<R.x*.5?0.:.5,tie=.70,
  hw=R.x*mix(.5,.115,bk),pin=bk*.62*pow(sin(clamp(y/tie,0.,1.)*3.14159),.85),ed=hw*(1.-pin)+4.*sin(y*18.+t*.8)*bk,cv=smoothstep(ed+1.,ed-1.,x0),
  xf=x0/max(ed,1.)*13.+sd+.15*sin(y*3.+t*.5),fo=.5+.5*cos(xf*6.283),sh=.38+.55*pow(fo,1.4)+.22*pow(fo,12.);
  vec3 col=w0*sh*(1.-.40*smoothstep(ed-90.,ed,x0))*(.80+.25*smoothstep(0.,.5,y));col=mix(col,w1*(.8+.3*fo),smoothstep(R.y-34.,R.y-28.,P.y));
  float tb=smoothstep(11.,7.,abs(P.y-tie*R.y))*step(.01,bk)*smoothstep(ed-170.,ed-110.,x0);col=mix(col,w1*(.85+.25*sin(x0*.3)),tb);
  float hy=R.y*.245,hd=step(P.y,hy),tr=smoothstep(6.,3.,abs(P.y-hy));col=mix(col,w0*.13*(.85+.3*P.y/hy),hd);col=mix(col,w1*.9,tr);
  float vh=R.y*.07+18.*abs(sin(P.x/R.x*3.14159*7.)),vv=smoothstep(vh+1.,vh-1.,P.y),vf=.5+.5*cos(P.y/vh*3.14159*2.4);vec3 vc=w0*(.45+.5*vf);
  float fb=smoothstep(8.,5.,abs(P.y-vh)),ft=step(vh,P.y)*step(P.y,vh+24.)*step(fract(P.x/13.),.42),A=max(max(max(cv,vv),max(fb,ft)),max(hd,tr));
  col=mix(col,vc,vv);col=mix(col,w1,max(fb,ft));o=vec4(col*A,A);}`],
// Cetak akhir: hologram berpendar bergaris, noir hitam putih berbutir, film sefia bergoyang
holo:[VPENUH,`in vec2 P;out vec4 o;uniform sampler2D S;uniform float t;void main(){vec2 sh=vec2(1.6,0.);vec3 c=vec3(texture(S,A(P+sh)).r,texture(S,A(P)).g,texture(S,A(P-sh)).b),g=vec3(0.);float w=0.;
  for(int i=1;i<24;i++){float f=float(i),a=f*2.39996,r=3.+sqrt(f/24.)*54.;vec3 q=texture(S,A(P+vec2(cos(a),sin(a))*r)).rgb;float k=exp(-r*r/2000.);g+=max(q-.30,0.)*k;w+=k;}
  c+=g/w*1.4;c*=.94+.06*sin(P.y*2.2);vec2 z=P/R-.5;c*=1.-.30*pow(dot(z,z)*1.6,1.4);o=vec4(clamp(c,0.,1.)+(nz(P/330.).a-.5)*.012,1);}`],
noir:[VPENUH,`in vec2 P;out vec4 o;uniform sampler2D S;uniform float t;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){vec3 c=texture(S,A(P)).rgb;float l=dot(c,vec3(.3,.59,.11)),rd=smoothstep(.10,.30,c.r-max(c.g,c.b));l=mix(l,l*l*(3.-2.*l),.7);vec3 k=mix(vec3(l),c*(1.+.15*rd),rd);vec2 z=P/R-.5;k*=1.-.42*pow(dot(z,z)*1.6,1.3);
  k+=(hh(floor(P/1.5)+floor(t*24.)*vec2(37.,91.))-.5)*.06;o=vec4(clamp(k,0.,1.),1);}`],
film:[VPENUH,`in vec2 P;out vec4 o;uniform sampler2D S;uniform float t;float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){float fr=floor(t*12.);vec2 gw=vec2(hh(vec2(fr,.3))-.5,hh(vec2(fr,.7))-.5)*vec2(4.,6.);vec3 c=texture(S,A(P+gw)).rgb;float l=dot(c,vec3(.3,.59,.11));l=mix(l,l*l*(3.-2.*l),.5);
  vec3 k=mix(mix(vec3(.16,.10,.05),vec3(1.,.93,.78),l),c,.12);k*=.95+.05*hh(vec2(fr,.5));k+=(hh(floor(P/1.6)+fr*vec2(13.,7.))-.5)*.08;
  float sx=hh(vec2(fr*.37,.9))*R.x;k*=1.-.32*smoothstep(1.6,0.,abs(P.x-sx))*step(.72,hh(vec2(floor(t*3.),.2)));
  vec2 g=P/70.,id=floor(g);float h=hh(id+fr*1.7);k*=1.-.6*step(.996,h)*smoothstep(.22,.08,length(fract(g)-.5-(vec2(hh(id+.3),hh(id+.6))-.5)*.5));
  vec2 z=P/R-.5;k*=1.-.45*pow(dot(z,z)*1.6,1.2);vec2 b=abs(P-R*.5)-(R*.5-46.);k*=smoothstep(46.,40.,length(max(b,0.)));o=vec4(clamp(k,0.,1.),1);}`],
// Tirai: sinar pindai turun meninggalkan layar kisi, lalu pindai berikutnya membukanya
gPindai:[VPENUH,GLW+`void main(){float u=k<1.?k:k-1.;u=u*u*(3.-2.*u);float s=mix(-.15,1.15,u)*R.y,bl=H1(dot(floor(P/36.),vec2(3.1,7.7)))*140.,ed=k<1.?s-bl-P.y:P.y-s-bl,cv=smoothstep(-1.,1.,ed);
  vec2 f=abs(fract(P/60.)-.5);vec3 col=w[0]+w[1]*(.06+.12*(1.-P.y/R.y))+w[1]*.35*smoothstep(.47,.5,max(f.x,f.y))+w[1]*.9*exp(-max(ed,0.)/9.)+w[2]*.45*step(.88,H1(dot(floor(P/24.),vec2(1.,31.))+floor(t*10.)))*exp(-max(ed,0.)/160.);
  float bm=exp(-pow((P.y-s)/5.,2.))*.9*step(.001,u)*step(u,.999);o=vec4(col*cv+w[1]*bm*(1.-cv),cv+bm*(1.-cv));}`],
// Tirai: kerai menutup bilah demi bilah, lalu membuka lagi
gKerai:[VPENUH,GLW+`void main(){float n=12.,sh=R.y/n,i=floor(P.y/sh),f=fract(P.y/sh),u=k<1.?k:2.-k,v=clamp((u-i/n*.35)/.65,0.,1.);v=v*v*(3.-2.*v);float cv=smoothstep(.5,-.5,(abs(f-.5)-v*.5)*sh);
  vec3 col=w[0]*(.70+.45*(1.-f))*(.70+.35*v);col*=1.-.55*smoothstep(.035,0.,min(f,1.-f))*v;col*=1.-.45*smoothstep(3.,0.,min(abs(P.x-R.x*.22),abs(P.x-R.x*.78)));o=vec4(col*cv,cv);}`],
// Tirai: iris hitam menutup ke titik, lalu membuka
gIris:[VPENUH,GLW+`void main(){vec2 c0=R*.5;float Dm=length(R)*.56,u=k<1.?k:2.-k;u=u*u*(3.-2.*u);float r=Dm*(1.-u),cv=u>.999?1.:smoothstep(-1.,1.,length(P-c0)-r);
  vec2 z=P/R-.5;o=vec4(mix(w[0],w[3],.45*exp(-dot(z,z)*5.))*(1.+.06*(nz(P/3.).a-.5))*cv,cv);}`],
// Tirai: kelopak bunga tertiup angin menutup layar, lalu terbang pergi
gSenja:[VPENUH,GLW+`void main(){float u=k<1.?k:2.-k,s=150.;vec4 A=vec4(0.);
  for(int j=-2;j<3;j++)for(int i=-2;i<3;i++){vec2 id=floor(P/s)+vec2(i,j);float hs=H1(dot(id,vec2(3.7,11.3)));vec2 c0=(id+.5+(H2(id)-.5)*.6)*s+(1.-u)*vec2(-160.,70.);float dl=c0.x/R.x*.5+(1.-c0.y/R.y)*.25+hs*.15,q=clamp((u-dl*.5)/.5,0.,1.);if(q<=0.)continue;
    float rr=(1.-pow(1.-q,3.))*s*1.9,an=hs*6.283+(1.-u)*2.;vec2 d=mat2(cos(an),sin(an),-sin(an),cos(an))*(P-c0);float el=(length(d/vec2(rr,rr*.64))-1.)*rr*.64,nd=rr*.17-length(d-vec2(rr*.98,0.)),sd=max(el,nd),cv=smoothstep(1.,-1.,sd);
    vec3 col=w[int(hs*3.99)]*(1.+.18*clamp(d.x/rr,-1.,1.));col*=1.-.10*smoothstep(3.,0.,abs(d.y))*step(0.,d.x);A=A*(1.-cv)+vec4(col*cv,cv);}
  o=A;}`],
// Tirai: tiga panel miring menghantam dari kiri dan kanan, lalu terlempar keluar
gKomik:[VPENUH,GLW+`void main(){float u=k<1.?k:k-1.,band=R.y/3.,yy=P.y+(P.x-R.x*.5)*.18,i=floor(yy/band),f=fract(yy/band),dir=mod(i,2.)<.5?1.:-1.,v=clamp((u-i*.12)/.6,0.,1.),off=k<1.?(1.-EB(v))*R.x*1.3*dir:-v*v*R.x*1.3*dir,xx=P.x-off,
  cv=step(-20.,xx)*step(xx,R.x+20.)*step(.001,k<1.?v:1.-v);vec2 q=mat2(.7071,-.7071,.7071,.7071)*P/14.;float db=min(f,1.-f)*band;vec3 col=w[int(mod(i+3.,3.))];
  col=mix(col,col*.70,smoothstep(.30,.20,length(fract(q)-.5))*.8);col=mix(col,vec3(1.),smoothstep(.96,1.,sin(P.y*.8+H1(floor(P.y/7.))*6.))*.5);col=mix(col,vec3(.05),smoothstep(15.,13.,db));col=mix(col,vec3(1.),smoothstep(8.,6.,db));
  o=vec4(col*cv,cv);}`],
// Tirai: tirai beludru menutup dari dua sisi, lalu membuka
gTirai:[VPENUH,GLW+`void main(){float u=k<1.?k:2.-k;u=u*u*(3.-2.*u);float hw=R.x*.5*u+2.,x=P.x<R.x*.5?P.x:R.x-P.x,cv=smoothstep(hw+1.,hw-1.,x)*step(.001,u),xf=x/max(hw,1.)*13.+(P.x<R.x*.5?0.:.5),fo=.5+.5*cos(xf*6.283),
  sh=.38+.55*pow(fo,1.4)+.22*pow(fo,12.);vec3 col=w[0]*sh*(1.-.35*smoothstep(hw-120.,hw,x))*(.82+.22*smoothstep(0.,.4,P.y/R.y));col=mix(col,w[1],smoothstep(R.y-36.,R.y-30.,P.y));o=vec4(col*cv,cv);}`]});
const latarL=o=>{const t=o.t||0,bl=(RP.bola||[P[3],P[4],P[5]]).map(hex),la=(o.cahaya??RP.cahaya??-125)*Math.PI/180,ld=[Math.cos(la),Math.sin(la)],ga=hex(o.atas),gb=hex(o.tengah),gc=hex(o.bawah),gm=o.batas??.5,
  C=[o.x??W*(RP.cx??.5),o.y??H*(RP.cy??(H>W?.46:.5))],u={ld,kc:C,ka:(o.kerai??RP.kerai??-18)*Math.PI/180,kr:o.celah??.55,u1:bl[0],u2:bl[1],u3:bl[2]};
  for(const n of ['lekatL','tanahL',...(RP.layar||[])])if(__P[n])pakai(__P[n],{...u,ga,gb,gc,gm});campurMode('lapis');pakai(__P.dasarL,{...u,t,jm:RP.jm,tk:__tik(t),m:gm,a:ga,b:gb,c:gc,wb:hex(RP.teduh),C,ny:o.nyala??1});penuh()};
const LAYAR={...SAINS,latar:latarL,pg:'lekatL',pb:'tanahL',jt:42};
const PERLU_L=['dasarL','lekatL','tanahL'];
// ---------- Hologram Kawat ----------
const __lingkar=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n*Math.PI*2));
const __rot3=(v,ay,ax)=>{const [x,y,z]=v,cy=Math.cos(ay),sy=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax),x1=x*cy+z*sy,z1=-x*sy+z*cy;return [x1,y*cx-z1*sx,y*sx+z1*cx]};
const __KAWAT={
  bola:()=>{const L=[];for(let i=-3;i<=3;i++){const ph=i*Math.PI/8,r=Math.cos(ph),y=Math.sin(ph);L.push(__lingkar(32,a=>[Math.cos(a)*r,y,Math.sin(a)*r]))}
    for(let j=0;j<8;j++){const a=j*Math.PI/8;L.push(__lingkar(48,q=>{const ph=q-Math.PI/2;return [Math.cos(a)*Math.cos(ph),Math.sin(ph),Math.sin(a)*Math.cos(ph)]}))}return {L,K:[[0,-1,0],[1,0,0],[0,0,-1],[0,1,0]]}},
  kubus:()=>{const L=[],s=.72,g=[-1,-1/3,1/3,1];for(const a of g)for(const b of g)if(Math.abs(a)==1||Math.abs(b)==1){L.push([[-s,a*s,b*s],[s,a*s,b*s]],[[a*s,-s,b*s],[a*s,s,b*s]],[[a*s,b*s,-s],[a*s,b*s,s]])}return {L,K:[[s,-s,-s],[-s,-s,s],[s,s,s],[-s,s,-s]]}},
  torus:()=>{const L=[],R0=.72,r0=.28;for(let i=0;i<18;i++){const th=i/18*Math.PI*2;L.push(__lingkar(20,ph=>[(R0+r0*Math.cos(ph))*Math.cos(th),r0*Math.sin(ph),(R0+r0*Math.cos(ph))*Math.sin(th)]))}
    for(const ph of [0,Math.PI/2,Math.PI,-Math.PI/2])L.push(__lingkar(48,th=>[(R0+r0*Math.cos(ph))*Math.cos(th),r0*Math.sin(ph),(R0+r0*Math.cos(ph))*Math.sin(th)]));return {L,K:[[R0+r0,0,0],[-R0-r0,0,0],[0,-r0,R0],[0,0,-R0-r0]]}},
  kristal:()=>{const f=(1+Math.sqrt(5))/2,V=[];for(const a of [-1,1])for(const b of [-1,1])V.push([0,a,b*f],[a,b*f,0],[b*f,0,a]);const n=Math.hypot(1,f),U=V.map(v=>v.map(x=>x/n*.95)),L=[];
    for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)if(Math.abs(Math.hypot(V[i][0]-V[j][0],V[i][1]-V[j][1],V[i][2]-V[j][2])-2)<.01)L.push([U[i],U[j]]);return {L,K:[U[0],U[4],U[8],U[10]]}},
  heliks:()=>{const L=[[],[]],n=64;for(let i=0;i<=n;i++){const y=-1+2*i/n,a=i/n*Math.PI*4;L[0].push([Math.cos(a)*.42,y,Math.sin(a)*.42]);L[1].push([-Math.cos(a)*.42,y,-Math.sin(a)*.42])}
    for(let i=2;i<n;i+=4)L.push([L[0][i],L[1][i]]);return {L,K:[L[0][4],L[1][24],L[0][44],L[1][60]]}},
  drone:()=>{const L=[],b=[.30,.09,.22],tp=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,z])=>[x*b[0],-b[1],z*b[2]]),bw=tp.map(([x,y,z])=>[x,-y,z]);L.push([...tp,tp[0]],[...bw,bw[0]]);tp.forEach((v,i)=>L.push([v,bw[i]]));
    const R=[[.72,-.12,.62],[-.72,-.12,.62],[.72,-.12,-.62],[-.72,-.12,-.62]];R.forEach(r=>{L.push([[Math.sign(r[0])*b[0],0,Math.sign(r[2])*b[2]],r],__lingkar(24,a=>[r[0]+Math.cos(a)*.30,r[1],r[2]+Math.sin(a)*.30]))});
    L.push(__lingkar(14,a=>[Math.cos(a)*.09,.16,Math.sin(a)*.09+.12]));[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([x,z])=>L.push([[x*.22,.09,z*.15],[x*.29,.34,z*.2]]));return {L,K:[...R,[0,.16,.12]],rotor:R}}};
const kawat=(t,x,y,z=1,o={})=>{const b=__KAWAT[o.bentuk]?o.bentuk:'bola',M=__KAWAT[b](),k=jp(o.k??1),ay=(o.putar??t*30)*Math.PI/180,ax=(o.miring??-18)*Math.PI/180,R0=260*z,c=o.warna||P[3],f=3.2;
  const pr=v=>{const q=__rot3(v,ay,ax),s=f/(f+q[2]);return [q[0]*s*R0,q[1]*s*R0,q[2]]},K=M.K.map(v=>{const q=pr(v);return [x+q[0],y+q[1]]});if(z<=0||k<=.005)return K;
  if(M.rotor)M.rotor.forEach((r,i)=>{const a=t*24+i;for(const s of [0,Math.PI])M.L.push([[r[0],r[1]-.01,r[2]],[r[0]+Math.cos(a+s)*.28,r[1]-.01,r[2]+Math.sin(a+s)*.28]])});
  const T3=M.L.flat(),y0=Math.min(...T3.map(v=>v[1])),y1=Math.max(...T3.map(v=>v[1])),ys=mix(y1+.03,y0-.03,k),sc=o.pindai?y0+(.5-.5*Math.cos(t*2.2))*(y1-y0):null,cin=yy=>{let r=0;for(const v of T3)if(Math.abs(v[1]-yy)<.12)r=Math.max(r,Math.hypot(v[0],v[2]));if(r<.05)return;const E=__lingkar(40,a=>pr([Math.cos(a)*r*1.06,yy,Math.sin(a)*r*1.06]));X.beginPath();E.forEach(([px,py],i)=>i?X.lineTo(px,py):X.moveTo(px,py));X.stroke()};
  benda(R0*3.6,R0*3.6,()=>{X.lineCap='round';X.strokeStyle=X.fillStyle=c;
    for(const ln of M.L)for(let i=0;i+1<ln.length;i++){let a=ln[i],q=ln[i+1];const va=a[1]>=ys,vb=q[1]>=ys;if(!va&&!vb)continue;if(!va||!vb){const u=(ys-a[1])/(q[1]-a[1]),m=a.map((v,j)=>v+(q[j]-v)*u);if(!va)a=m;else q=m}
      const A=pr(a),B=pr(q);X.globalAlpha=mix(1,.22,((A[2]+B[2])/2+1)/2);X.lineWidth=3.2+(sc!=null?5*Math.exp(-((((a[1]+q[1])/2-sc)/.09)**2)):0);X.beginPath();X.moveTo(A[0],A[1]);X.lineTo(B[0],B[1]);X.stroke()}
    X.globalAlpha=1;for(const v of M.K){const q=pr(v);if(v[1]>=ys){X.beginPath();X.arc(q[0],q[1],6,0,7);X.fill()}}
    X.strokeStyle='#ffffff';if(k<1){X.lineWidth=5;X.globalAlpha=.9;cin(ys)}if(sc!=null){X.lineWidth=3;X.globalAlpha=.55;cin(sc)}},x,y,{});return K};
const cincinHud=(t,x,y,r=220,o={})=>{const k=jp(o.k??1),c=o.warna||P[3],c2=o.warna2||P[5],pu=(o.putar??t*20)*Math.PI/180,sp=k*Math.PI*2,a0=-Math.PI/2;if(k<=.005)return;
  benda(r*2.7,r*2.7,()=>{X.lineCap='round';X.strokeStyle=X.fillStyle=c;X.lineWidth=3;X.beginPath();X.arc(0,0,r,a0,a0+sp);X.stroke();
    for(let i=0;i<72;i++){const a=i/72*Math.PI*2;if(a>sp)break;const l=i%6?10:22,ca=Math.cos(a+a0),sa=Math.sin(a+a0);X.lineWidth=i%6?2:3;X.beginPath();X.moveTo(ca*(r+8),sa*(r+8));X.lineTo(ca*(r+8+l),sa*(r+8+l));X.stroke()}
    X.lineWidth=7;X.strokeStyle=c2;for(let i=0;i<3;i++){const a=pu+i*2.094;X.beginPath();X.arc(0,0,r*.84,a,a+.75*k);X.stroke()}
    X.lineWidth=3;X.strokeStyle=c;X.setLineDash([6,10]);X.beginPath();X.arc(0,0,r*.68,-pu*1.6,-pu*1.6+sp);X.stroke();X.setLineDash([]);
    X.globalAlpha=.7;X.lineWidth=2;[[-1,0],[1,0],[0,-1],[0,1]].forEach(([dx,dy])=>{X.beginPath();X.moveTo(dx*r*.18,dy*r*.18);X.lineTo(dx*r*.34,dy*r*.34);X.stroke()})},x,y,{})};
const kunci=(t,x,y,o={})=>{const k=jp(o.k??1),c=o.warna||P[5],ke=o.ke||[x+220,y-160];if(k<=.005)return ke;const a=jp(k/.55),e=1-(1-a)**3,s=mix(120,30,e),rt=mix(Math.PI/4,0,e),l=jp((k-.5)/.5),hz=ke[0]>=x?1:-1,
  x0=Math.min(x,ke[0])-150,x1=Math.max(x,ke[0])+150,y0=Math.min(y,ke[1])-150,y1=Math.max(y,ke[1])+150,cx=(x0+x1)/2,cy=(y0+y1)/2;
  benda(x1-x0,y1-y0,()=>{X.strokeStyle=X.fillStyle=c;X.lineCap='round';X.lineWidth=4;X.save();X.translate(x-cx,y-cy);X.rotate(rt);for(const [sx,sy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){X.beginPath();X.moveTo(sx*s,sy*s*.45);X.lineTo(sx*s,sy*s);X.lineTo(sx*s*.45,sy*s);X.stroke()}X.restore();
    X.globalAlpha=a;X.beginPath();X.arc(x-cx,y-cy,7,0,7);X.fill();X.globalAlpha=1;
    if(l>0){const mx=ke[0]-hz*60,my=ke[1],L1=Math.hypot(mx-x,my-y),d=l*(L1+60);X.lineWidth=3;X.beginPath();X.moveTo(x-cx,y-cy);if(d<=L1)X.lineTo(x-cx+(mx-x)*d/L1,y-cy+(my-y)*d/L1);else{X.lineTo(mx-cx,my-cy);X.lineTo(mx-cx+hz*(d-L1),my-cy)}X.stroke();
      if(l>=1){X.beginPath();X.arc(ke[0]-cx,ke[1]-cy,6,0,7);X.fill()}}},cx,cy,{});return ke};
// ---------- Detektif Malam ----------
const detektif=(t,x,y,z=1,o={})=>{const k=jp(o.k??1),ar=o.arah??1,c=o.warna||'#0e0e10',jl=o.pose=='jalan',ph=t*4.2;if(k<=.005||z<=0)return [x,y-852*z];
  benda(560,1000,()=>{X.translate(0,80);X.scale(ar,1);X.fillStyle=X.strokeStyle=c;X.lineCap=X.lineJoin='round';
    const kaki=(sx,a)=>{const fx=sx+Math.sin(a)*90;X.lineWidth=42;X.beginPath();X.moveTo(sx,140);X.lineTo(fx,378);X.stroke();X.beginPath();X.ellipse(fx+20,392,46,16,0,0,7);X.fill()};
    kaki(-28,jl?Math.sin(ph)*.42:-.04);kaki(28,jl?-Math.sin(ph)*.42:.04);
    const fl=jl?Math.sin(ph*2)*14:Math.sin(t*1.3)*4,lg=(sx,a)=>{X.lineWidth=46;X.beginPath();X.moveTo(sx*78,-228);X.lineTo(sx*96+Math.sin(a)*70,-12);X.stroke()};
    lg(-1,jl?-Math.sin(ph)*.5:-.12);
    X.beginPath();X.moveTo(-72,-252);X.quadraticCurveTo(-120,-60,-114+fl,196);X.lineTo(116+fl*.6,200);X.quadraticCurveTo(120,-60,74,-252);X.quadraticCurveTo(0,-276,-72,-252);X.fill();
    X.beginPath();X.moveTo(-76,-254);X.lineTo(-54,-322);X.lineTo(-8,-262);X.lineTo(8,-262);X.lineTo(54,-322);X.lineTo(76,-254);X.closePath();X.fill();lg(1,jl?Math.sin(ph)*.5:.12);
    X.beginPath();X.ellipse(6,-334,40,48,0,0,7);X.fill();X.beginPath();X.ellipse(0,-366,106,17,-.06,0,7);X.fill();
    X.beginPath();X.moveTo(-60,-370);X.quadraticCurveTo(-58,-444,-8,-440);X.quadraticCurveTo(8,-424,22,-440);X.quadraticCurveTo(62,-442,60,-370);X.closePath();X.fill();
    X.fillStyle=campur(c,'#ffffff',.18);X.fillRect(-60,-386,120,12)},x,y-488*z,{z,a:k});return [x,y-852*z]};
const __BUKTI={kunci:()=>{X.lineWidth=12;X.beginPath();X.arc(-70,0,34,0,7);X.stroke();X.beginPath();X.arc(-70,0,12,0,7);X.stroke();X.beginPath();X.moveTo(-36,0);X.lineTo(90,0);X.stroke();X.lineWidth=11;[[54,30],[78,22]].forEach(([bx,l])=>{X.beginPath();X.moveTo(bx,0);X.lineTo(bx,l);X.stroke()})},
  sidik:()=>{X.lineWidth=5;for(let i=0;i<9;i++){const r=12+i*10;X.beginPath();X.ellipse(0,4,r*.78,r,0,.4+i*.35,.4+i*.35+5.5);X.stroke()}},
  surat:()=>{X.fillRect(-92,-60,184,120);X.strokeStyle=X.fillStyle=campur(X.fillStyle,'#000000',.55);X.lineWidth=6;X.strokeRect(-92,-60,184,120);X.beginPath();X.moveTo(-92,-60);X.lineTo(0,12);X.lineTo(92,-60);X.stroke();X.beginPath();X.arc(0,12,19,0,7);X.fill()},
  foto:()=>{X.save();X.rotate(-.07);X.fillRect(-84,-100,168,200);X.fillStyle='#2a2a2d';X.fillRect(-68,-84,136,136);X.fillStyle='#8a8a8a';X.beginPath();X.arc(0,-32,24,0,7);X.fill();X.beginPath();X.ellipse(0,40,50,34,0,Math.PI,0);X.fill();X.restore()},
  mawar:()=>{const c=X.fillStyle,d=campur(c,'#000000',.5);X.lineWidth=8;X.beginPath();X.moveTo(0,30);X.quadraticCurveTo(-14,100,6,160);X.stroke();for(const [lx,ly,a] of [[-24,100,-.6],[22,128,.5]]){X.beginPath();X.ellipse(lx,ly,28,11,a,0,7);X.fill()}
    X.beginPath();X.moveTo(-58,-30);X.bezierCurveTo(-62,26,-22,48,0,48);X.bezierCurveTo(22,48,62,26,58,-30);X.bezierCurveTo(44,-46,32,-28,20,-46);X.bezierCurveTo(10,-68,-10,-68,-20,-46);X.bezierCurveTo(-32,-28,-44,-46,-58,-30);X.closePath();X.fill();
    X.fillStyle=campur(c,'#ffffff',.15);X.beginPath();X.ellipse(0,-36,26,17,0,0,7);X.fill();X.strokeStyle=d;X.lineWidth=5;X.beginPath();X.arc(-2,-36,11,.4,4.4);X.stroke();X.beginPath();X.moveTo(-44,-18);X.quadraticCurveTo(-10,28,34,-8);X.stroke();X.beginPath();X.moveTo(-34,8);X.quadraticCurveTo(0,36,44,2);X.stroke()},
  lup:()=>{X.lineWidth=14;X.beginPath();X.arc(-22,-22,58,0,7);X.stroke();X.globalAlpha=.25;X.fill();X.globalAlpha=1;X.lineWidth=22;X.beginPath();X.moveTo(22,22);X.lineTo(86,86);X.stroke()},
  jam:()=>{X.lineWidth=9;X.beginPath();X.arc(0,10,70,0,7);X.stroke();X.beginPath();X.arc(0,-74,14,0,7);X.stroke();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;X.beginPath();X.moveTo(Math.cos(a)*52,10+Math.sin(a)*52);X.lineTo(Math.cos(a)*60,10+Math.sin(a)*60);X.stroke()}
    X.lineWidth=7;X.beginPath();X.moveTo(0,10);X.lineTo(0,-30);X.moveTo(0,10);X.lineTo(30,22);X.stroke()}};
const bukti=(t,x,y,z=1,o={})=>{const b=__BUKTI[o.bentuk]?o.bentuk:'kunci',k=jp(o.k??1),c=o.warna||(b=='mawar'?P[5]:'#e8e6e0'),e=__e3(k,8,6);if(k<=.005||z<=0)return;
  benda(260,330,()=>{X.fillStyle=X.strokeStyle=c;X.lineCap=X.lineJoin='round';__BUKTI[b]()},x,y,{z:z*mix(.4,1,e),r:(o.sudut??0)+(1-e)*25+Math.sin(t*1.1)*2,a:Math.min(1,k*2),tetap:'bk'+[b,c]})};
const hujan=(t,o={})=>{const a=o.a??1;if(a<=.005)return;campurMode('lapis');pakai(__P.hujanL,{t,a,lb:o.lebat??1,mr:o.miring??.16});penuh()};
const asap=(t,x,y,o={})=>{const a=o.a??.8;if(a<=.005)return;campurMode('lapis');pakai(__P.asapL,{t,a,C0:[x,y],lb:o.lebar??120,tg:o.tinggi??700});penuh()};
// ---------- Kartun Sefia ----------
const __TINTA='#1b130a';
const __wajah=(x,y,s,o)=>{const kd=o.aksi=='kaget',bl=!kd&&(o.t*.7+o.sd)%3<.12;X.lineCap='round';
  for(const sx of [-1,1]){const ex=x+sx*22*s;if(bl){X.strokeStyle=__TINTA;X.lineWidth=6*s;X.beginPath();X.moveTo(ex-9*s,y);X.lineTo(ex+9*s,y);X.stroke();continue}
    X.fillStyle=__TINTA;X.beginPath();X.ellipse(ex,y,(kd?12:9)*s,(kd?26:19)*s,0,0,7);X.fill();X.fillStyle=o.kulit;X.beginPath();X.moveTo(ex+2*s,y-3*s);X.lineTo(ex-8*s,y-(kd?22:16)*s);X.lineTo(ex+4*s,y-(kd?25:19)*s);X.closePath();X.fill()}
  X.fillStyle=X.strokeStyle=__TINTA;X.lineWidth=6*s;if(kd){X.beginPath();X.ellipse(x,y+46*s,12*s,16*s,0,0,7);X.fill()}else{X.beginPath();X.arc(x,y+16*s,30*s,.3,Math.PI-.3);X.stroke();X.fillStyle='#8a4a3a';X.beginPath();X.arc(x,y+43*s,8*s,0,Math.PI);X.fill()}
  X.fillStyle=__TINTA;X.beginPath();X.ellipse(x,y+15*s,7*s,5*s,0,0,7);X.fill()};
const __sarung=(x,y,a)=>{X.fillStyle='#ffffff';X.strokeStyle=__TINTA;X.lineWidth=5;X.beginPath();X.arc(x,y,21,0,7);X.fill();X.stroke();X.lineWidth=3;for(const d of [-.55,0,.55]){X.beginPath();X.moveTo(x+Math.cos(a+d)*7,y+Math.sin(a+d)*7);X.lineTo(x+Math.cos(a+d)*17,y+Math.sin(a+d)*17);X.stroke()}};
const __selang=(x0,y0,x1,y1,b,w=13)=>{const mx=(x0+x1)/2,my=(y0+y1)/2,l=Math.hypot(x1-x0,y1-y0)||1;X.strokeStyle=__TINTA;X.lineWidth=w;X.lineCap='round';X.beginPath();X.moveTo(x0,y0);X.quadraticCurveTo(mx-(y1-y0)/l*b*34,my+(x1-x0)/l*b*34,x1,y1);X.stroke()};
const __isi=(c,l=8)=>{X.fillStyle=c;X.strokeStyle=__TINTA;X.lineWidth=l;X.fill();X.stroke()},__gumpal=(c,l=8)=>{X.strokeStyle=__TINTA;X.lineWidth=l*2;X.lineJoin='round';X.stroke();X.fillStyle=c;X.fill()};
// jenis: [lebar bahu, y bahu, y pinggul, y wajah, gambar tubuh]
const __TUBUH={
  koki:[98,-210,-100,-250,(o)=>{for(const [cx,cy,r] of [[-50,-382,42],[50,-382,42],[0,-404,50]]){X.beginPath();X.arc(cx,cy,r,0,7);__isi('#ffffff')}X.beginPath();X.rect(-64,-352,128,44);__isi('#ffffff');X.beginPath();X.ellipse(0,-215,105,125,0,0,7);__isi(o.kulit);
    X.fillStyle=__TINTA;X.beginPath();X.moveTo(0,-112);X.lineTo(-30,-130);X.lineTo(-30,-94);X.closePath();X.moveTo(0,-112);X.lineTo(30,-130);X.lineTo(30,-94);X.closePath();X.fill()}],
  roti:[116,-190,-100,-215,(o)=>{X.beginPath();X.moveTo(-122,-130);X.lineTo(-122,-235);X.quadraticCurveTo(-122,-330,0,-332);X.quadraticCurveTo(122,-330,122,-235);X.lineTo(122,-130);X.quadraticCurveTo(122,-96,90,-96);X.lineTo(-90,-96);X.quadraticCurveTo(-122,-96,-122,-130);X.closePath();__isi('#ead2a0');
    X.lineWidth=6;for(const dx of [-60,0,60]){X.beginPath();X.moveTo(dx-22,-296);X.quadraticCurveTo(dx,-312,dx+22,-300);X.stroke()}}],
  jam:[104,-220,-110,-232,(o)=>{X.fillStyle=__TINTA;for(const sx of [-1,1]){X.save();X.translate(sx*74,-306);X.rotate(sx*.55);X.beginPath();X.arc(0,0,38,Math.PI,0);X.closePath();X.fill();X.restore()}X.fillRect(-6,-344,12,28);
    X.beginPath();X.arc(0,-215,108,0,7);__isi('#ffffff',14);X.lineWidth=7;for(let i=0;i<12;i+=3){const a=i/12*Math.PI*2;X.beginPath();X.moveTo(Math.cos(a)*84,-215+Math.sin(a)*84);X.lineTo(Math.cos(a)*96,-215+Math.sin(a)*96);X.stroke()}}],
  cangkir:[96,-230,-100,-210,(o)=>{X.lineWidth=16;X.strokeStyle=__TINTA;X.beginPath();X.arc(104,-212,44,-1.3,1.3);X.stroke();X.beginPath();X.moveTo(-104,-312);X.lineTo(104,-312);X.lineTo(80,-118);X.quadraticCurveTo(76,-96,50,-96);X.lineTo(-50,-96);X.quadraticCurveTo(-76,-96,-80,-118);X.closePath();__isi(o.kulit);
    X.beginPath();X.ellipse(0,-312,98,16,0,0,7);__isi('#3a2614',6);X.lineWidth=6;X.strokeStyle=__TINTA;for(const dx of [-40,0,40]){const u=(o.t*.8+dx*.01)%1;X.globalAlpha=1-u;X.beginPath();for(let i=0;i<5;i++){const yy=-340-u*70-i*14;X.lineTo(dx+Math.sin(i*1.4+o.t*4)*9,yy)}X.stroke()}X.globalAlpha=1}],
  kucing:[56,-188,-96,-284,(o)=>{__selang(48,-112,150,-262,.8,16);X.beginPath();X.ellipse(0,-150,64,70,0,0,7);__isi(__TINTA);
    for(const sx of [-1,1]){X.beginPath();X.moveTo(sx*30,-360);X.lineTo(sx*78,-400);X.lineTo(sx*84,-320);X.closePath();__isi(__TINTA)}X.beginPath();X.arc(0,-290,92,0,7);__isi(__TINTA);X.beginPath();X.ellipse(0,-268,66,54,0,0,7);X.fillStyle=o.kulit;X.fill();
    X.strokeStyle=__TINTA;X.lineWidth=3;for(const sx of [-1,1])for(const dy of [-6,6]){X.beginPath();X.moveTo(sx*30,-262+dy);X.lineTo(sx*92,-266+dy*2);X.stroke()}}],
  awan:[118,-215,-115,-220,(o)=>{X.beginPath();for(const [cx,cy,r] of [[-80,-190,62],[80,-190,62],[-40,-250,72],[40,-256,70],[0,-170,80]])X.moveTo(cx+r,cy),X.arc(cx,cy,r,0,7);__gumpal(o.kulit)}]};
const kartun=(t,x,y,z=1,o={})=>{const j=__TUBUH[o.jenis]?o.jenis:'koki',[bw,sy,hy,fy,tub]=__TUBUH[j],ak=o.aksi||'joget',k=jp(o.k??1),ar=o.arah??1,tb=t*(o.ketuk??2),s2=Math.sin(Math.PI*tb),bt=Math.abs(s2),
  f={t,sd:x*.013,aksi:ak,kulit:o.warna||'#f6efdf'};if(z<=0||k<=.005)return [x,y+(fy-60)*z];const e=__e3(k,9,6);
  benda(560,660,()=>{X.translate(0,260);X.scale(ar,1);let by=ak=='kaget'?-60*Math.abs(Math.sin(t*6)):-bt*(ak=='jalan'?12:22);const sq=ak=='kaget'?1:1-.07*(1-bt);
    const kk=ak=='jalan'?[[-20+60*s2,-Math.max(0,-Math.cos(Math.PI*tb))*26],[20-60*s2,-Math.max(0,Math.cos(Math.PI*tb))*26]]:ak=='kaget'?[[-70,by*.6],[70,by*.6]]:[[-58,0],[58,0]];
    kk.forEach(([fx,fy2],i)=>{const hx=(i?1:-1)*38;__selang(hx,hy+by,fx,fy2-10,(i?-1:1)*(ak=='joget'?.6*s2:.3),14);X.fillStyle=__TINTA;X.beginPath();X.ellipse(fx+(i?10:-10),fy2-12,40,20,0,0,7);X.fill();X.fillStyle='#ffffff';X.beginPath();X.ellipse(fx+(i?22:-22),fy2-20,9,5,0,0,7);X.fill()});
    X.save();X.translate(0,by+hy);X.scale(2-sq,sq);X.translate(0,-hy);tub(f);__wajah(0,fy,1,f);X.restore();
    const tg=ak=='joget'?[[-bw-60,sy+20-80*s2],[bw+60,sy+20+80*s2]]:ak=='jalan'?[[-bw-30+46*s2,sy+96],[bw+30-46*s2,sy+96]]:ak=='lambai'?[[-bw-34,sy+92],[bw+50+26*Math.sin(t*9),sy-120]]:ak=='kaget'?[[-bw-80,sy-120+Math.sin(t*30)*4],[bw+80,sy-120-Math.sin(t*30)*4]]:[[-bw-36,sy+90],[bw+36,sy+90]];
    tg.forEach(([hx,hy2],i)=>{const sx=(i?1:-1)*bw;__selang(sx,sy+by,hx,hy2+by,(i?1:-1)*.5,13);__sarung(hx,hy2+by,Math.atan2(hy2-sy,hx-sx))})},x,y-260*z,{z:z*mix(.3,1,e),a:Math.min(1,k*2)});return [x,y+(fy-60)*z]};
const __DEKOR={rumah:[300,400,(o)=>{X.beginPath();X.rect(-120,-230,240,230);__isi('#efe3c8');X.beginPath();X.moveTo(-150,-226);X.lineTo(0,-380);X.lineTo(150,-226);X.closePath();__isi('#8a6a48');X.beginPath();X.rect(60,-360,34,74);__isi('#8a6a48');
    X.beginPath();X.rect(-30,-124,60,124);__isi(__TINTA,6);for(const wx of [-95,45]){X.beginPath();X.rect(wx,-196,50,50);__isi('#f7ecd0',6);X.beginPath();X.moveTo(wx+25,-196);X.lineTo(wx+25,-146);X.moveTo(wx,-171);X.lineTo(wx+50,-171);X.stroke()}
    for(let i=0;i<3;i++){const u=(o.t*.5+i/3)%1;X.globalAlpha=1-u;X.beginPath();X.arc(77+Math.sin(u*6)*10,-380-u*120,14+u*18,0,7);__isi('#f6efdf',5)}X.globalAlpha=1}],
  pohon:[300,420,(o)=>{X.beginPath();X.moveTo(-26,0);X.lineTo(-18,-190);X.lineTo(18,-190);X.lineTo(26,0);X.closePath();__isi('#6b4423');X.beginPath();for(const [cx,cy,r] of [[-74,-220,72],[74,-220,72],[0,-300,104],[0,-210,80]])X.moveTo(cx+r,cy),X.arc(cx,cy,r,0,7);__gumpal('#9b8a62')}],
  bunga:[240,400,(o)=>{X.strokeStyle=__TINTA;X.lineWidth=10;X.beginPath();X.moveTo(0,0);X.quadraticCurveTo(-20,-120,0,-230);X.stroke();for(const sx of [-1,1]){X.beginPath();X.ellipse(sx*34,-100-sx*20,34,14,sx*-.5,0,7);__isi('#9b8a62',6)}
    for(let i=0;i<8;i++){const a=i/8*Math.PI*2;X.beginPath();X.ellipse(Math.cos(a)*62,-270+Math.sin(a)*62,34,22,a,0,7);__isi('#ffffff',6)}X.beginPath();X.arc(0,-270,52,0,7);__isi('#d9b26a',7);__wajah(0,-282,.62,{...o,kulit:'#d9b26a'})}],
  oven:[360,380,(o)=>{X.beginPath();X.moveTo(-170,0);X.lineTo(-170,-120);X.arc(0,-120,170,Math.PI,0);X.lineTo(170,0);X.closePath();__isi('#b08060');X.lineWidth=4;for(let r=0;r<4;r++)for(let i=-3;i<3;i++){X.strokeRect(i*56+(r%2)*28,-r*40-40,56,40)}
    X.beginPath();X.moveTo(-80,0);X.lineTo(-80,-80);X.arc(0,-80,80,Math.PI,0);X.lineTo(80,0);X.closePath();__isi(__TINTA,7);X.fillStyle='#f6efdf';for(let i=-2;i<=2;i++){const h=60+30*Math.abs(Math.sin(o.t*7+i*1.7));X.beginPath();X.moveTo(i*28-16,-6);X.quadraticCurveTo(i*28-6,-h*.6,i*28,-h);X.quadraticCurveTo(i*28+8,-h*.6,i*28+16,-6);X.fill()}}],
  toko:[380,400,(o)=>{X.beginPath();X.rect(-170,-300,340,300);__isi('#efe3c8');X.beginPath();X.rect(-130,-290,260,56);__isi('#f6efdf',6);for(let i=0;i<8;i++){X.beginPath();X.moveTo(-180+i*45,-226);X.lineTo(-135+i*45,-226);X.lineTo(-135+i*45,-196);X.arc(-157+i*45,-196,22,0,Math.PI);X.closePath();__isi(i%2?'#f6efdf':'#6b4423',5)}
    X.beginPath();X.rect(-140,-170,150,110);__isi('#f7ecd0',6);X.beginPath();X.rect(50,-160,80,160);__isi('#6b4423',6)}],
  awan:[300,240,(o)=>{X.beginPath();for(const [cx,cy,r] of [[-80,-70,56],[80,-70,56],[-30,-110,66],[40,-116,62],[0,-60,70]])X.moveTo(cx+r,cy),X.arc(cx,cy,r,0,7);__gumpal('#f6efdf')}]};
const dekor=(t,x,y,z=1,o={})=>{const j=__DEKOR[o.jenis]?o.jenis:'rumah',[w,h,gb]=__DEKOR[j],k=jp(o.k??1),tb=t*(o.ketuk??2),bt=Math.abs(Math.sin(Math.PI*tb)),e=__e3(k,9,6);if(z<=0||k<=.005)return [x,y-h*z];
  benda(w+80,h+200,()=>{X.translate(0,h/2+60);X.lineJoin='round';const sw=(j=='bunga'||j=='pohon')?Math.sin(Math.PI*tb)*.06:0;X.rotate(sw);X.scale(1-.04*bt,1+.06*bt);gb({t,sd:x*.01,aksi:'diam'})},x,y-(h/2+60)*z,{z:z*mix(.2,1,e),a:Math.min(1,k*2)});return [x,y-h*z]};
const mentariKartun=(x,y,r,o={})=>{if(!(r>.5))return;const tt=o.t??TK;benda(r*3.4,r*3.4,()=>{X.rotate(tt*.4);for(let i=0;i<12;i++){const a=i/12*Math.PI*2,l=i%2?1.38:1.62;X.beginPath();X.moveTo(Math.cos(a-.13)*r*1.08,Math.sin(a-.13)*r*1.08);X.lineTo(Math.cos(a)*r*l,Math.sin(a)*r*l);X.lineTo(Math.cos(a+.13)*r*1.08,Math.sin(a+.13)*r*1.08);X.closePath();__isi('#f6efdf',6)}
  X.rotate(-tt*.4);X.beginPath();X.arc(0,0,r,0,7);__isi('#f6efdf',8);__wajah(0,-r*.12,r/100,{t:tt,sd:1,aksi:'diam',kulit:'#f6efdf'})},x,y,{})};
const iris=(t,o={})=>{const b=jp(o.buka??1);if(b>=.999)return;const x=o.x??W/2,y=o.y??H/2,Dm=Math.hypot(Math.max(x,W-x),Math.max(y,H-y))+20;campurMode('lapis');pakai(__P.irisL,{C0:[x,y],r:Dm*b*b*(3-2*b)});penuh()};
// ---------- Anime Senja ----------
const siluet=(t,x,y,z=1,o={})=>{const c=o.warna||P[5],an=o.angin??.6,ps=o.pose||'berdiri',ar=o.arah??1,k=jp(o.k??1);if(z<=0||k<=.005)return [x,y-708*z];
  benda(680,1000,()=>{X.translate(0,480);X.scale(ar,1);X.fillStyle=X.strokeStyle=c;X.lineCap=X.lineJoin='round';const w=(i,f=1)=>Math.sin(t*3.2+i*.9)*an*f;
    for(const sx of [-1,1]){X.beginPath();X.moveTo(sx*14,-380);X.lineTo(sx*44,-380);X.lineTo(sx*36,-24);X.lineTo(sx*20,-24);X.closePath();X.fill();X.beginPath();X.ellipse(sx*30,-12,26,12,0,0,7);X.fill()}
    X.beginPath();X.moveTo(-58,-470);X.quadraticCurveTo(-90,-400,-106+w(0,16),-330);X.quadraticCurveTo(-40,-312+w(1,8),0,-322);X.quadraticCurveTo(50,-314+w(2,8),104+w(3,16)+an*24,-338);X.quadraticCurveTo(86,-404,58,-470);X.closePath();X.fill();
    X.beginPath();X.moveTo(-60,-468);X.lineTo(-84,-606);X.quadraticCurveTo(0,-640,84,-606);X.lineTo(60,-468);X.closePath();X.fill();X.fillRect(-16,-664,32,48);X.beginPath();X.ellipse(0,-708,52,60,0,0,7);X.fill();
    X.lineWidth=26;X.beginPath();X.moveTo(-80,-600);X.lineTo(-100,-420);X.stroke();X.beginPath();X.moveTo(80,-600);
    if(ps=='lambai'){const a=Math.sin(t*8)*.25;X.lineTo(150,-700);X.lineTo(150+Math.sin(a)*130,-700-Math.cos(a)*130)}else if(ps=='raih')X.lineTo(220,-760);else X.lineTo(100,-420);X.stroke();
    if(o.syal!==false){const e1=w(11,24),e2=w(12,40);X.beginPath();X.moveTo(-34,-648);X.bezierCurveTo(30,-662,90+an*40,-640+e1,176+an*90,-628+e2);X.lineTo(182+an*90,-594+e2);X.bezierCurveTo(100+an*40,-606+e1,40,-614,18,-610);X.closePath();X.fill()}
    X.beginPath();X.moveTo(-58,-716);X.quadraticCurveTo(-62,-790,0,-792);X.quadraticCurveTo(64,-790,60,-716);
    if(o.rambut=='pendek'){X.quadraticCurveTo(72,-690,66+an*16+w(4,6),-648);X.quadraticCurveTo(30,-664,0,-660);X.quadraticCurveTo(-40,-664,-64+w(5,4),-652);X.quadraticCurveTo(-72,-690,-58,-716)}
    else{X.quadraticCurveTo(70,-620,76+an*44+w(4,40),-520);X.quadraticCurveTo(40,-560,30+an*30+w(5,30),-528);X.quadraticCurveTo(10,-560,-12+an*20+w(6,30),-520);X.quadraticCurveTo(-34,-560,-52+w(7,26),-540);X.quadraticCurveTo(-64,-620,-58,-716)}X.closePath();X.fill();
    if(o.rambut!='pendek')for(let i=0;i<3;i++){X.beginPath();X.moveTo(40,-660+i*40);X.quadraticCurveTo(110+an*50,-650+i*40+w(8+i,26),150+an*100+w(9+i,40),-610+i*44+w(10+i,26));X.quadraticCurveTo(100+an*40,-630+i*40,40,-630+i*40);X.closePath();X.fill()}},x,y-480*z,{z,a:k});return [x,y-708*z]};
const kereta=(t,x,y,z=1,o={})=>{const n=jp(o.gerbong??3,1,8)|0,c=o.warna||P[5],lm=o.lampu||P[3],Lc=560,hh=170,gp=18,tot=n*Lc+(n-1)*gp,vb=Math.sin(t*31)*1.2;
  if(o.rel!==false)benda(W+40,70,()=>{X.fillStyle=c;X.fillRect(-W/2-20,-12,W+40,18);for(let i=-W/2+40;i<W/2+20;i+=300)X.fillRect(i,6,30,30)},W/2,y+16*z,{tetap:'rel'+[c,W,z]});
  benda(tot+100,hh+120,()=>{for(let i=0;i<n;i++){const x0=-tot/2+i*(Lc+gp),dpn=i==n-1;X.fillStyle=c;X.beginPath();X.roundRect(x0,-hh/2-10,Lc,hh,dpn?[14,70,14,14]:14);X.fill();
      for(let j=0;j<7;j++){const wx=x0+26+j*72;if(dpn&&j>5)break;X.fillStyle=lm;X.beginPath();X.roundRect(wx,-hh/2+16,52,58,8);X.fill();if(rand(i*9+j+3)>.5){X.fillStyle=c;X.beginPath();X.ellipse(wx+26,-hh/2+52,12,15,0,0,7);X.fill();X.fillRect(wx+10,-hh/2+64,32,12)}}
      X.fillStyle=campur(c,P[4],.55);X.fillRect(x0,hh/2-58,Lc,9);X.fillStyle=c;for(const bx of [40,Lc-150]){X.fillRect(x0+bx,hh/2-12,110,22);for(const wx of [24,86]){X.beginPath();X.arc(x0+bx+wx,hh/2+10,15,0,7);X.fill()}}
      if(dpn){X.fillStyle=lm;X.beginPath();X.ellipse(x0+Lc-14,hh/2-40,10,7,0,0,7);X.fill()}if(i==0){X.strokeStyle=c;X.lineWidth=5;X.beginPath();X.moveTo(x0+200,-hh/2-10);X.lineTo(x0+250,-hh/2-56);X.lineTo(x0+300,-hh/2-10);X.moveTo(x0+210,-hh/2-56);X.lineTo(x0+330,-hh/2-56);X.stroke()}}},x,y-(hh/2+10)*z+vb,{z});
  return [x+tot/2*z,y-hh*z]};
const tiangListrik=(t,o={})=>{const y=o.y??1500,jr=o.jarak??480,g=o.geser??0,c=o.warna||P[5],h=o.tinggi??1050,n=Math.ceil(W/jr)+3,off=((g%jr)+jr)%jr,b0=Math.floor(g/jr);
  benda(W+40,h+60,()=>{X.translate(0,h/2+20);X.strokeStyle=X.fillStyle=c;X.lineCap='round';const xs=[];for(let i=0;i<n;i++)xs.push(-W/2-jr+i*jr-off+jr*.5);const at=[[-72,-h+70],[72,-h+70],[-50,-h+150],[50,-h+150]];
    X.lineWidth=2.5;for(let i=0;i+1<xs.length;i++)for(const [dx,dy] of at){const a=xs[i]+dx,b=xs[i+1]+dx;X.beginPath();X.moveTo(a,dy);X.quadraticCurveTo((a+b)/2,dy+70,b,dy);X.stroke()}
    xs.forEach((px,i)=>{X.lineWidth=20;X.beginPath();X.moveTo(px,0);X.lineTo(px,-h);X.stroke();X.lineWidth=12;X.beginPath();X.moveTo(px-92,-h+70);X.lineTo(px+92,-h+70);X.moveTo(px-66,-h+150);X.lineTo(px+66,-h+150);X.stroke();
      X.lineWidth=6;X.beginPath();X.moveTo(px-52,-h+70);X.lineTo(px,-h+132);X.lineTo(px+52,-h+70);X.stroke();for(const [dx,dy] of at){X.beginPath();X.arc(px+dx,dy-8,7,0,7);X.fill()}if((i+b0)%3==0)X.fillRect(px+12,-h+250,46,82)})},W/2,y-h/2-20,{})};
const sakura=(t,o={})=>{const n=o.n??36,cs=[].concat(o.warna||['#ffd1dc','#ffb7c9','#fff0f3']),an=o.angin??1,a=o.a??1,y0=o.atas??460,hh=H-y0;if(a<=.005)return;
  benda(W,hh,()=>{X.globalAlpha=a;for(let i=0;i<n;i++){const r=rand(i*7.3+1),sz=10+16*rand(i*3.1),sp=.6+.8*r,px=((rand(i*5.1)*(W+300)+t*140*an*sp)%(W+300))-W/2-150+Math.sin(t*1.7+i)*30,py=((rand(i*9.7)*(hh+200)+t*90*sp)%(hh+200))-hh/2-100;
    X.save();X.translate(px,py);X.rotate(t*(1+2*r)+i);X.scale(1,Math.max(.15,Math.abs(Math.cos(t*(2+3*r)+i))));X.fillStyle=cs[i%cs.length];X.beginPath();X.moveTo(-sz*.2,-sz);X.lineTo(0,-sz*.78);X.lineTo(sz*.2,-sz);X.quadraticCurveTo(sz*.9,-sz*.2,0,sz);X.quadraticCurveTo(-sz*.9,-sz*.2,-sz*.2,-sz);X.fill();X.restore()}},W/2,y0+hh/2,{halus:1})};
const mentariSenja=(x,y,r,o={})=>{if(!(r>.5))return;benda(r*6,r*6,()=>{const g=X.createRadialGradient(0,0,r*.9,0,0,r*3);g.addColorStop(0,__rgba(P[3],.55));g.addColorStop(1,__rgba(P[3],0));X.fillStyle=g;X.fillRect(-r*3,-r*3,r*6,r*6);X.fillStyle='#fff6dc';X.beginPath();X.arc(0,0,r,0,7);X.fill()},x,y,{halus:1,tetap:'mSenja'+[r,P[3]]})};
// ---------- Panel Komik ----------
const panelKomik=(t,x,y,w,h,o={})=>{const k=jp(o.k??1),c=o.warna||P[1],lt=o.latar||'titik',tb=o.tebal??10,sk=Math.tan((o.miring??0)*Math.PI/180);if(k<=.005)return [x,y];
  const e=__e3(k,10,7),sh=k>.5&&k<1?(1-k)*28*Math.sin(t*90):0;
  benda(w+Math.abs(sk)*h+90,h+90,()=>{X.transform(1,0,-sk,1,0,0);X.fillStyle='#ffffff';X.fillRect(-w/2-tb*2,-h/2-tb*2,w+tb*4,h+tb*4);X.fillStyle=c;X.fillRect(-w/2,-h/2,w,h);X.save();X.beginPath();X.rect(-w/2,-h/2,w,h);X.clip();
    if(lt=='titik'){X.fillStyle=campur(c,'#000000',.2);for(let yy=-h/2,r=0;yy<h/2+20;yy+=18,r++)for(let xx=-w/2-sk*h+(r%2)*9;xx<w/2+sk*h+20;xx+=18){X.beginPath();X.arc(xx,yy,2+7*jp((yy+h/2)/h),0,7);X.fill()}}
    else if(lt=='laju'){X.strokeStyle='#ffffff';X.globalAlpha=.75;X.lineCap='round';for(let i=0;i<28;i++){const yy=(rand(i*3.3)-.5)*h,l=w*(.3+.5*rand(i*7.7)),x0=((t*900*(1+rand(i))+rand(i*5.1)*w*1.6)%(w*1.6))-w*.8;X.lineWidth=2+5*rand(i*1.9);X.beginPath();X.moveTo(x0,yy);X.lineTo(x0-l,yy);X.stroke()}}
    else if(lt=='ledak'){X.fillStyle='#ffffff';X.globalAlpha=.5;for(let i=0;i<24;i++){const a0=i/24*Math.PI*2+t*.2;X.beginPath();X.moveTo(0,0);X.lineTo(Math.cos(a0)*w,Math.sin(a0)*w);X.lineTo(Math.cos(a0+.1)*w,Math.sin(a0+.1)*w);X.fill()}}
    X.restore();X.lineWidth=tb;X.strokeStyle='#141414';X.strokeRect(-w/2,-h/2,w,h)},x+sh,y,{z:mix(1.35,1,e),a:Math.min(1,k*3),tetap:k>=1&&lt!='laju'&&lt!='ledak'?'pk'+[w,h,c,lt,tb,sk]:0});return [x+sh,y]};
const ledakan=(t,x,y,s,o={})=>{s=String(s??'POW!');const k=jp(o.k??1),c=o.warna||P[0],c2=o.warna2||P[3],u=o.ukuran??170,n=o.duri??14,sd=[...s].reduce((a,ch)=>a+ch.charCodeAt(0),0),fn=`${__TB[F]||400} ${u}px "${F}"`;if(k<=.005)return;
  ukurX.font=fn;const R1=Math.max(ukurX.measureText(s).width*.62+50,u*1.1),e=__e3(k,11,6);
  benda(R1*2.4,R1*2.1,()=>{const spk=sc=>{X.beginPath();for(let i=0;i<n*2;i++){const a=i/(n*2)*Math.PI*2,r=R1*sc*(i%2?mix(.62,.72,rand(sd+i*3.1)):mix(.9,1.06,rand(sd+i*7.7)));i?X.lineTo(Math.cos(a)*r,Math.sin(a)*r*.8):X.moveTo(Math.cos(a)*r,Math.sin(a)*r*.8)}X.closePath()};
    X.lineJoin='miter';spk(1);X.fillStyle=c2;X.fill();X.lineWidth=10;X.strokeStyle='#141414';X.stroke();spk(.8);X.fillStyle=c;X.fill();
    X.font=fn;X.textAlign='center';X.textBaseline='middle';X.rotate(-.08);X.lineJoin='round';X.lineWidth=u*.13;X.strokeText(s,0,u*.06);X.fillStyle=o.warnaTeks||'#ffffff';X.fillText(s,0,u*.06)},x,y,{z:mix(.2,1,e),r:(o.sudut??-6)+Math.sin(t*6)*2.5,tetap:'ld'+[s,c,c2,u,n,o.warnaTeks]})};
const garisLaju=(t,x,y,o={})=>{const k=jp(o.k??1),c=o.warna||'#141414',n=o.n??40;if(k<=.005)return;
  if(o.arah==null){const r0=o.jari??200,ro=Math.hypot(W,H);benda(W,H,()=>{X.beginPath();X.rect(-W/2,460-H/2,W,H);X.clip();X.translate(x-W/2,y-H/2);X.fillStyle=c;for(let i=0;i<n;i++){const a=i/n*Math.PI*2+rand(i*3.7)*.12,ri=r0+rand(i*7.1+Math.floor(t*12))*70,wd=(.006+.012*rand(i*5.3))*k;
      X.beginPath();X.moveTo(Math.cos(a)*ri,Math.sin(a)*ri);X.lineTo(Math.cos(a-wd)*ro,Math.sin(a-wd)*ro);X.lineTo(Math.cos(a+wd)*ro,Math.sin(a+wd)*ro);X.fill()}},W/2,H/2,{a:Math.min(1,k*2),halus:1});return}
  const a=o.arah*Math.PI/180,L=o.panjang??700,lb=o.lebar??360;benda(L*2+lb,L*2+lb,()=>{X.rotate(a);X.strokeStyle=c;X.lineCap='round';for(let i=0;i<n;i++){const yy=(rand(i*3.3)-.5)*lb,l=L*(.3+.6*rand(i*7.7)),x0=-((t*1400*(1+rand(i*2.1))+rand(i*4.4)*L)%L)-60;X.lineWidth=2+6*rand(i*1.9);X.globalAlpha=.85*k;X.beginPath();X.moveTo(x0,yy);X.lineTo(x0-l,yy);X.stroke()}},x,y,{halus:1})};
const balonKata=(t,x,y,s,o={})=>{s=String(s);const k=jp(o.k??1),u=o.ukuran??52,lw=o.lebar??520,ek=o.ekor||[-120,170],fn=`${__TB[B]||700} ${u}px "${B}"`;if(k<=.005)return;ukurX.font=fn;
  const bs=[];let cur='';for(const kt of s.split(/\s+/)){const c2=cur?cur+' '+kt:kt;if(cur&&ukurX.measureText(c2).width>lw){bs.push(cur);cur=kt}else cur=c2}bs.push(cur);
  const tw=Math.max(...bs.map(b=>ukurX.measureText(b).width)),th=bs.length*u*1.15,rw=tw/2+60,rh=th/2+48,e=__e3(k,10,6),nc=Math.round(s.length*jp((k-.2)/.6));
  benda((rw+Math.abs(ek[0]))*2+60,(rh+Math.abs(ek[1]))*2+60,()=>{const ekor=()=>{X.beginPath();X.moveTo(-rw*.18,rh*.55);X.lineTo(ek[0],ek[1]);X.lineTo(rw*.12,rh*.7);X.closePath()},el=()=>{X.beginPath();X.ellipse(0,0,rw,rh,0,0,7)};
    X.strokeStyle='#141414';X.lineWidth=14;X.lineJoin='round';ekor();X.stroke();el();X.stroke();X.fillStyle='#ffffff';ekor();X.fill();el();X.fill();
    X.font=fn;X.fillStyle='#141414';X.textAlign='left';X.textBaseline='middle';let sisa=nc;bs.forEach((b,i)=>{if(sisa<=0)return;X.fillText(b.slice(0,sisa),-X.measureText(b).width/2,(i-(bs.length-1)/2)*u*1.15);sisa-=b.length+1})},x,y,{z:mix(.3,1,e),halus:1})};
const jagoan=(t,x,y,z=1,o={})=>{const ps=o.pose||'berdiri',k=jp(o.k??1),cb=o.warna||P[4],cj=o.jubah||P[3],ca=o.aksen||P[0],kl='#f2c39b',lm=o.lambang??'',e=__e3(k,9,6);if(z<=0||k<=.005)return [x,y-650*z];
  const ln=(pts,w,c)=>{X.lineCap=X.lineJoin='round';for(const [ww,cc] of [[w+14,'#141414'],[w,c]]){X.strokeStyle=cc;X.lineWidth=ww;X.beginPath();pts.forEach(([px,py],i)=>i?X.lineTo(px,py):X.moveTo(px,py));X.stroke()}};
  const bulat=(px,py,r,c)=>{X.beginPath();X.arc(px,py,r,0,7);X.fillStyle=c;X.fill();X.lineWidth=7;X.strokeStyle='#141414';X.stroke()};
  benda(900,1000,()=>{X.translate(0,ps=='terbang'?0:470);X.scale(o.arah??1,1);const kb=Math.sin(t*5);
    if(ps=='terbang'){X.beginPath();X.moveTo(110,-30);X.quadraticCurveTo(-120,-110+kb*20,-400,-60+kb*40);X.quadraticCurveTo(-300,10+kb*20,-420,70+kb*30);X.quadraticCurveTo(-140,60,90,20);X.closePath();X.fillStyle=cj;X.fill();X.lineWidth=7;X.strokeStyle='#141414';X.stroke();
      ln([[-80,10],[-330,0+kb*6]],46,cb);ln([[-80,-10],[-300,40+kb*6]],46,cb);X.beginPath();X.ellipse(10,0,120,62,0,0,7);X.fillStyle=cb;X.fill();X.lineWidth=7;X.strokeStyle='#141414';X.stroke();ln([[90,-30],[220,-40],[330,-40]],40,cb);bulat(345,-40,30,kl);ln([[60,20],[-40,60]],38,cb);
      bulat(190,-30,54,kl);X.fillStyle='#141414';X.fillRect(150,-50,90,22);X.fillStyle='#ffffff';X.fillRect(196,-46,24,10);X.fillStyle=ca;X.fillRect(-60,-52,16,104);return}
    X.beginPath();X.moveTo(-78,-560);X.quadraticCurveTo(-170+kb*10,-300,-150+kb*20,-30);X.quadraticCurveTo(0,-10+kb*10,150+kb*24,-40);X.quadraticCurveTo(170+kb*10,-300,78,-560);X.closePath();X.fillStyle=cj;X.fill();X.lineWidth=7;X.strokeStyle='#141414';X.stroke();
    const ki=ps=='tinju'?[[-30,-330],[-90,-180],[-130,-10]]:[[-30,-330],[-48,-170],[-60,-10]],ka=ps=='tinju'?[[30,-330],[90,-190],[110,-10]]:[[30,-330],[48,-170],[60,-10]];ln(ki,50,cb);ln(ka,50,cb);
    X.beginPath();X.moveTo(-82,-570);X.lineTo(82,-570);X.lineTo(56,-330);X.lineTo(-56,-330);X.closePath();X.fillStyle=cb;X.fill();X.lineWidth=7;X.strokeStyle='#141414';X.stroke();X.fillStyle=ca;X.fillRect(-58,-372,116,24);X.strokeRect(-58,-372,116,24);
    bulat(0,-490,40,ca);if(lm){X.fillStyle='#141414';X.font=`${__TB[F]||400} 54px "${F}"`;X.textAlign='center';X.textBaseline='middle';X.fillText(lm,0,-486)}
    if(ps=='tinju'){ln([[-72,-550],[-140,-470],[-90,-420]],40,cb);bulat(-86,-420,26,kl);ln([[72,-550],[200,-556],[310,-560]],40,cb);bulat(330,-560,36,kl)}else{ln([[-72,-550],[-140,-450],[-62,-372]],40,cb);ln([[72,-550],[140,-450],[62,-372]],40,cb)}
    bulat(0,-640,56,kl);X.fillStyle='#141414';X.beginPath();X.moveTo(-58,-664);X.lineTo(58,-664);X.lineTo(52,-636);X.lineTo(-52,-636);X.closePath();X.fill();X.fillStyle='#ffffff';X.fillRect(-36,-658,22,10);X.fillRect(14,-658,22,10);
    X.fillStyle='#141414';X.beginPath();X.arc(0,-660,58,Math.PI*1.05,Math.PI*1.95);X.fill()},x,ps=='terbang'?y:y-470*z,{z:z*mix(.3,1,e),a:Math.min(1,k*2)});return [x,y-650*z]};
// ---------- Panggung Teater ----------
const tiraiPanggung=(t,o={})=>{campurMode('lapis');pakai(__P.tiraiL,{t,bk:jp(o.buka??1),w0:hex(o.warna||P[3]),w1:hex(o.emas||P[4])});penuh()};
const sorotPanggung=(t,x,y,o={})=>{const a=o.a??1;if(a<=.005)return;campurMode('tambah');pakai(__P.sorotL,{t,a,C0:o.dari||[x+(o.miring??-160),-80],C1:[x,y],r:o.r??240,w0:hex(o.warna||'#fff0d9')});penuh()};
const __SET={pohon:[340,520,()=>{X.beginPath();X.moveTo(-30,250);X.lineTo(-22,40);X.lineTo(22,40);X.lineTo(30,250);X.closePath();__isi('#5a3a22',7);X.beginPath();for(const [cx,cy,r] of [[-90,-20,92],[90,-20,92],[0,-120,118],[0,10,100]])X.moveTo(cx+r,cy),X.arc(cx,cy,r,0,7);__gumpal('#3f6b3a',7)}],
  rumah:[420,420,()=>{X.beginPath();X.rect(-170,-60,340,270);__isi('#e8d6b8',7);X.beginPath();X.moveTo(-200,-56);X.lineTo(0,-200);X.lineTo(200,-56);X.closePath();__isi('#7b1e2b',7);X.beginPath();X.rect(-40,80,80,130);__isi('#3d2014',6);
    for(const wx of [-140,70]){X.beginPath();X.rect(wx,0,70,64);__isi('#f2b84b',6)}}],
  bulan:[300,300,()=>{X.beginPath();X.arc(0,0,130,0,7);__isi('#fff0d9',14);X.globalCompositeOperation='destination-out';X.beginPath();X.arc(58,-32,108,0,7);X.fill();X.globalCompositeOperation='source-over';X.save();X.beginPath();X.arc(0,0,130,0,7);X.clip();X.lineWidth=7;X.beginPath();X.arc(58,-32,108,0,7);X.stroke();X.restore()}],
  awan:[440,220,()=>{X.beginPath();for(const [cx,cy,r] of [[-120,20,70],[120,20,70],[-50,-30,88],[50,-36,84],[0,30,90]])X.moveTo(cx+r,cy),X.arc(cx,cy,r,0,7);__gumpal('#f3e6cf',7)}],
  istana:[460,520,()=>{X.beginPath();X.rect(-150,-40,300,290);__isi('#c9b79a',7);for(const tx of [-190,150]){X.beginPath();X.rect(tx,-160,70,410);__isi('#bba88a',7);X.beginPath();X.moveTo(tx-12,-160);X.lineTo(tx+35,-250);X.lineTo(tx+82,-160);X.closePath();__isi('#7b1e2b',7)}
    X.beginPath();X.moveTo(-50,250);X.lineTo(-50,120);X.arc(0,120,50,Math.PI,0);X.lineTo(50,250);X.closePath();__isi('#3d2014',6)}],
  ombak:[900,240,(t)=>{for(let r=0;r<2;r++){const dx=Math.sin(t*1.6+r*2)*40+r*60;X.beginPath();X.moveTo(-460,120);for(let x=-460;x<=460;x+=8)X.lineTo(x,-20+r*50+Math.sin((x+dx)/60)*26);X.lineTo(460,120);X.closePath();__isi(r?'#1f4f7a':'#2f6f9f',7)}}],
  bintang:[260,260,()=>{X.beginPath();for(let i=0;i<10;i++){const a=i/10*Math.PI*2-Math.PI/2,r=i%2?52:120;X.lineTo(Math.cos(a)*r,Math.sin(a)*r)}X.closePath();__isi('#f2b84b',7)}]};
const setPanggung=(t,x,y,z=1,o={})=>{const j=__SET[o.jenis]?o.jenis:'pohon',[w,h,gb]=__SET[j],k=jp(o.k??1),dr=o.dari||'atas';if(k<=.005||z<=0)return [x,y];const e=dr=='atas'?__e3(k,7,6):1-(1-k)**3;
  let px=x,py=y;if(dr=='atas')py=mix(-h*z,y,e);else px=mix(dr=='kiri'?-w*z:W+w*z,x,e);const sw=dr=='atas'?Math.sin(t*1.6+x*.01)*1.5:0,rl=Math.min(py-h*z/2+60,1100);
  if(dr=='atas'&&rl>0)benda(w*.7*z+20,rl*2+20,()=>{X.strokeStyle='#2a1a10';X.lineWidth=4;for(const sx of [-1,1]){X.beginPath();X.moveTo(sx*w*.3*z,0);X.lineTo(sx*w*.3*z,-rl);X.stroke()}},px,py-h*z/2,{halus:1,z:1});
  benda(w+60,h+60,()=>{X.lineJoin='round';gb(t)},px,py,{r:sw,z,tetap:j=='ombak'?0:'st'+j});return [px,py]};
const aktor=(t,x,y,z=1,o={})=>{const c=o.warna||P[1],cj=o.jubah||'#3d0c11',ca=o.aksen||P[4],kl='#e8c4a0',ps=o.pose||'berdiri',k=jp(o.k??1);if(z<=0||k<=.005)return [x,y-690*z];
  benda(760,1000,()=>{X.translate(0,480);X.scale(o.arah??1,1);X.lineCap=X.lineJoin='round';const br=Math.sin(t*1.8)*4,ln=(pts,w,cc)=>{X.strokeStyle=cc;X.lineWidth=w;X.beginPath();pts.forEach(([px,py],i)=>i?X.lineTo(px,py):X.moveTo(px,py));X.stroke()};
    X.beginPath();X.moveTo(-70,-600);X.quadraticCurveTo(-180+br*3,-300,-160+br*4,-10);X.lineTo(160-br*4,-10);X.quadraticCurveTo(180-br*3,-300,70,-600);X.closePath();X.fillStyle=cj;X.fill();
    X.fillStyle='#2a1418';X.fillRect(-46,-330,34,310);X.fillRect(12,-330,34,310);X.beginPath();X.ellipse(-30,-14,34,16,0,0,7);X.ellipse(30,-14,34,16,0,0,7);X.fill();
    X.save();if(ps=='bungkuk'){X.translate(0,-330);X.rotate(.55*jp(o.tunduk??1));X.translate(0,330)}
    X.beginPath();X.moveTo(-74,-600);X.lineTo(74,-600);X.lineTo(96,-320);X.lineTo(-96,-320);X.closePath();X.fillStyle=c;X.fill();X.fillStyle=ca;X.fillRect(-92,-384,184,18);
    const tg=ps=='rentang'?[[[-78,-580],[-200,-660],[-300,-720]],[[78,-580],[200,-660],[300,-720]]]:ps=='tunjuk'?[[[-78,-580],[-120,-480],[-40,-440]],[[78,-580],[150,-700],[190,-840]]]:ps=='bungkuk'?[[[-78,-580],[-110,-470],[-60,-420]],[[78,-580],[170,-520],[230,-430]]]:[[[-78,-580],[-104,-440],[-96,-330]],[[78,-580],[104,-440],[96,-330]]];
    tg.forEach(p=>{ln(p,40,c);X.fillStyle=kl;X.beginPath();X.arc(p[2][0],p[2][1],20,0,7);X.fill()});
    X.fillStyle='#f3e6cf';for(let i=-4;i<=4;i++){X.beginPath();X.arc(i*17,-612,16,0,7);X.fill()}X.fillStyle=kl;X.beginPath();X.ellipse(0,-690,48,56,0,0,7);X.fill();
    X.fillStyle='#2a1418';X.beginPath();X.ellipse(0,-736,64,16,0,0,7);X.fill();X.beginPath();X.arc(0,-740,44,Math.PI,0);X.fill();X.strokeStyle=ca;X.lineWidth=8;X.beginPath();X.moveTo(30,-770);X.quadraticCurveTo(90,-850+br*3,130,-800);X.stroke();X.restore()},x,y-480*z,{z,a:k});return [x,y-690*z]};
Object.assign(RUPA,{
'Hologram Kawat':{...LAYAR,cetak:'holo',tinta:'#d8f8ff',teduh:'#000000',ori:'#27d3ff',jm:36,jh:36,tinggi:0,pekat:0,ganti:gantiAlas('gPindai',()=>({w:warnaGanti(1,3,5,4)})),perlu:[...PERLU_L,'gPindai'],langit:{atas:'#020b14',tengah:'#041522',bawah:'#06202f'},surya:['#27d3ff','#d8f8ff'],buih:['#06202f','#041522','#020b14'],bola:['#27d3ff','#8b6bff','#27ffb0']},
'Detektif Malam':{...LAYAR,cetak:'noir',tinta:'#f1f0ec',teduh:'#000000',ori:'#d9d7d0',cahaya:-40,jm:37,jh:37,tinggi:12,pekat:.55,cx:.62,cy:.52,layar:['hujanL','asapL'],ganti:gantiAlas('gKerai',()=>({w:warnaGanti(3,1,4,2)})),perlu:[...PERLU_L,'gKerai','hujanL','asapL'],langit:{atas:'#0c0c0d',tengah:'#161618',bawah:'#2a2a2d'},surya:['#d9d7d0','#f1f0ec'],buih:['#2a2a2d','#161618','#0c0c0d'],bola:['#d9d7d0','#8a8a8a','#c81d25']},
'Kartun Sefia':{...LAYAR,cetak:'film',mentari:mentariKartun,tinta:'#2b1d10',teduh:'#6b4423',ori:'#6b4423',jm:38,jh:38,tinggi:8,pekat:.35,layar:['irisL'],ganti:gantiAlas('gIris',()=>({w:warnaGanti(2,3,4,1)})),perlu:[...PERLU_L,'gIris','irisL'],langit:{atas:'#f1e4c6',tengah:'#e8d5ae',bawah:'#cdb07a'},surya:['#f6efdf','#e8d5ae'],buih:['#f1e4c6','#e8d5ae','#cdb07a'],bola:['#f6efdf','#a56a35','#6b4423']},
'Anime Senja':{...LAYAR,cetak:'pendar',mentari:mentariSenja,tinta:'#fff3e6',teduh:'#2b2250',ori:'#ffd166',jm:39,jh:42,tinggi:0,pekat:0,cy:.70,ganti:gantiAlas('gSenja',()=>({w:warnaGanti('#ffd1dc','#ffb7c9',4,0)})),perlu:[...PERLU_L,'gSenja'],langit:{atas:'#3b2a6e',tengah:'#c4557a',bawah:'#ff9a6c',batas:.52},surya:['#fff6dc','#ffd166'],buih:['#ffd1dc','#ffb7c9','#ff9a6c'],bola:['#ffd166','#fff3e6','#6a4c93']},
'Panel Komik':{...LAYAR,tinta:'#141414',teduh:'#141414',ori:'#e6322e',jm:40,jh:40,tinggi:9,pekat:.75,tinggiTeks:9,pekatTeks:.85,ganti:gantiAlas('gKomik',()=>({w:warnaGanti(3,4,0,5)})),perlu:[...PERLU_L,'gKomik'],langit:{atas:'#ffe14d',tengah:'#ffe866',bawah:'#fff5bf'},surya:['#ffffff','#ffe14d'],buih:['#ffffff','#fff5bf','#ffe14d'],bola:['#e6322e','#1c7ed6','#ffe14d']},
'Panggung Teater':{...LAYAR,cetak:'pendar',tinta:'#fff0d9',teduh:'#1c0508',ori:'#c9303e',cahaya:-100,jm:41,jh:41,tinggi:12,pekat:.45,layar:['sorotL','tiraiL'],ganti:gantiAlas('gTirai',()=>({w:warnaGanti(3,4,1,0)})),perlu:[...PERLU_L,'gTirai','sorotL','tiraiL'],langit:{atas:'#1c0508',tengah:'#3d0c11',bawah:'#5a1520'},surya:['#fff0d9','#f2b84b'],buih:['#5a1520','#3d0c11','#1c0508'],bola:['#f2b84b','#f2b84b','#7b1e2b']}});
