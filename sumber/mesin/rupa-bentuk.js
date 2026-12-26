// ---------- Lembah low-poly, mainan pastel, kaca buram, krom cair, balon tiup, mesin roda gigi. Lanjutan rupa-dunia.js ----------
// jm = bahan: 29 segi rata bercahaya tepi, 30 plastik mengilap, 31 kaca buram, 32 krom cair, 33 balon foil, 34 kuningan dan baja, 35 huruf polos
const GBN=GS+`uniform vec2 ld;
vec3 ENV(vec3 r,vec3 ac){float y=r.y/(abs(r.z)+.35);vec3 sky=mix(vec3(.95,.96,.99),vec3(.40,.43,.50),smoothstep(-.05,-1.3,y)),gnd=mix(vec3(.24,.24,.27),vec3(.03,.03,.04),smoothstep(0.,1.1,y)),k=mix(gnd,sky,smoothstep(.03,-.03,y+.12));
  return k+ac*1.1*exp(-pow(length(r.xy-vec2(.62,-.18))/.20,2.))+vec3(1.3)*exp(-pow(length(r.xy-vec2(-.48,-.58))/.14,2.));}
vec3 NM(float hx,float hy,float s){return normalize(vec3(-hx*s,-hy*s,1.));}
vec3 BOLA(vec2 p,float t,float s,vec3 k,vec3 c1,vec3 c2,vec3 c3){for(int i=0;i<4;i++){float f=float(i);vec2 c0=R*vec2(.5+.40*sin(t*.10+f*2.1),.5+.38*cos(t*.08+f*1.7));float r=R.x*(.40+.08*sin(t*.13+f*1.3))*s;vec3 cl=i==0?c1:i==1?c2:i==2?c3:mix(c1,c2,.5);k=mix(k,cl,exp(-pow(length(p-c0)/r,2.)*1.7)*.82);}return k;}
`;
const GBW=GBN+`uniform vec3 w[4];uniform vec3 wb;uniform float k,t;in vec2 P;out vec4 o;
`;
Object.assign(SUMBER,{
dasarB:[VPENUH,GBN+`in vec2 P;out vec4 o;uniform vec3 a,b,c,wb,u1,u2,u3;uniform vec2 C;uniform float t,m,ny;
vec3 G(vec2 q){float y=q.y/R.y;vec3 k=mix(a,b,smoothstep(0.,m,y));return mix(k,c,smoothstep(m,1.,y));}
void main(){vec2 z=P/R-.5;vec3 k=G(P);float e=1.-.22*pow(dot(z,z)*1.7,1.25),y=P.y/R.y;
  if(jm<29.5){vec2 q=P/vec2(260.,225.)+vec2(t*.01,0.),id=floor(q),f=fract(q);float tr=step(f.y,f.x),h=H1(dot(id,vec2(3.1,17.7))+tr*7.3);k*=1.+(h-.5)*.05*smoothstep(.8,.2,y);
    k+=mix(u1,vec3(1.),.4)*.16*exp(-pow(length(P-C)/R.y,2.)*7.)*ny;
    for(int i=0;i<3;i++){float f2=float(i),yb=.50+f2*.13,n=nz(vec2(P.x/1100.+t*.005*(f2+1.)+f2*.31,f2*.27)).r;k=mix(k,mix(c,vec3(1.),.6),smoothstep(.07,0.,abs(y-yb-(n-.5)*.10))*.20);}
    k*=1.+gr(P)*.02;e=1.-.16*pow(dot(z,z)*1.7,1.25);}
  else if(jm<30.5){float fl=.72,s=smoothstep(fl-.05,fl+.12,y);k=mix(mix(k,vec3(1.),.10),mix(c,wb,.12),s);k*=1.-.05*exp(-pow((y-fl-.02)/.035,2.));k+=.07*exp(-pow(length((P-C)/R.y),2.)*2.2);k*=1.+gr(P)*.008;e=1.-.14*pow(dot(z,z)*1.7,1.25);}
  else if(jm<31.5){k=BOLA(P,t,1.,k,u1,u2,u3);k*=1.+gr(P)*.025;k+=vec3(1.)*.05*smoothstep(.3,0.,abs(fract((P.x+P.y)/1400.+t*.01)-.5));e=1.-.12*pow(dot(z,z)*1.7,1.25);}
  else if(jm<32.5){k+=vec3(.75,.80,.90)*.05*exp(-pow((y-.72)/.03,2.));k+=u1*.16*exp(-pow(length(P-C)/(R.y*.38),2.));k+=vec3(.5,.55,.65)*.05*exp(-pow(length(P-R*vec2(.2,.25))/(R.y*.45),2.));k*=1.+gr(P)*.03;e=1.-.50*pow(dot(z,z)*1.7,1.25);}
  else if(jm<33.5){k+=vec3(1.)*.06*smoothstep(.25,0.,abs(fract((P.x*.6-P.y)/900.)-.5))*smoothstep(.9,.1,y);
    vec2 g=(P+vec2(0.,-t*25.))/70.,id=floor(g),f=fract(g)-.5;float h=H1(dot(id,vec2(1.7,9.3)));
    if(h>.86){float an=h*40.+t*(1.+h);vec2 q=mat2(cos(an),-sin(an),sin(an),cos(an))*(f-(H2(id)-.5)*.5);vec3 cl=h>.95?u1:h>.905?u2:u3;k=mix(k,cl,smoothstep(.02,0.,max(abs(q.x)-.10,abs(q.y)-.04))*.45);}
    k*=1.+gr(P)*.015;e=1.-.16*pow(dot(z,z)*1.7,1.25);}
  else{k*=1.+gr(P)*.08+(nz(P/3.).a-.5)*.04;vec2 q=P-R*.5;k=mix(k,k*vec3(.86,.80,.72),kisi(q,40.,1.)*.10+kisi(q,200.,1.6)*.16);e=1.05-.30*pow(dot(z,z)*1.7,1.25);}
  o=vec4(k*e,1);}`],
lekatB:[SUMBER.guntingan[0],GBN+`in vec2 P;out vec4 o;uniform sampler2D G;uniform vec4 m;uniform vec2 q0,z;uniform float al,bk,tt,tg,gel0,lod,sk,gm;uniform vec3 wb,ga,gb,gc,u1,u2,u3;
vec2 L(vec2 p){vec2 d=p-q0;return vec2(m.w*d.x-m.z*d.y,m.x*d.y-m.y*d.x)/(m.x*m.w-m.z*m.y);}
vec4 S(vec2 p,float l){vec2 u=L(p)/z+.5,b=step(vec2(0.),u)*step(u,vec2(1.));float w=b.x*b.y;if(bk<1.)w*=smoothstep(0.,.05,bk*1.1-u.x-.05*nz(u*.9).g);if(tt>0.)w*=smoothstep(0.,.05,u.x-tt*1.1+.05*nz(u*.9).g);return textureLod(G,vec2(u.x,1.-u.y),max(l,0.))*w;}
float tepi(float l){vec2 e=vec2(2.5,0.);return max(length(S(P+e,l)-S(P-e,l)),length(S(P+e.yx,l)-S(P-e.yx,l)));}
vec3 GL(vec2 q){float y=q.y/R.y;vec3 k=mix(ga,gb,smoothstep(0.,gm,y));return mix(k,gc,smoothstep(gm,1.,y));}
vec3 NB(float l,float e,float s){vec2 d=vec2(e,0.);return NM(S(P+d,l).a-S(P-d,l).a,S(P+d.yx,l).a-S(P-d.yx,l).a,s);}
void main(){vec2 v=L(P)*sk,so=-vec2(tg*.35,tg*.85);float by=0.,ls=lod+log2(max(tg*.55,1.));
  if(gel0>0.){for(int i=0;i<10;i++){float a=float(i)*2.4;by+=S(P+so+vec2(cos(a),sin(a))*tg*.8*sqrt(float(i)/9.),ls).a;}by*=.1*gel0;}
  vec4 c=S(P,lod);float a=c.a;vec3 h=c.rgb/max(a,.004),Lv=normalize(vec3(ld,1.1)),E=vec3(0.,0.,1.);
  if(jm>34.5)c=vec4(h*a,a);
  else if(jm<29.5){if(a>.004){float ed=smoothstep(.04,.30,a-S(P+ld*3.5,lod).a)*step(.85,a);h+=(vec3(1.,.90,.70)-h)*ed*.50;h*=1.+gr(v)*.025;}c=vec4(h*a,a);}
  else if(jm<30.5){if(a>.004){vec3 n=normalize(NB(lod+1.6,2.5,1.)+NB(lod+3.2,7.,1.2)+NB(lod+4.6,18.,1.4)-2.*E);float df=dot(n,Lv)*.5+.5,sp=pow(max(dot(reflect(-Lv,n),E),0.),30.),sb=pow(df,8.);
      h=h*(.70+.42*df)+(1.-h)*sb*.35+vec3(1.)*sp*.55;}c=vec4(h*a,a);}
  else if(jm<31.5){if(a>.004){float gw=1.-smoothstep(.72,.95,a),gA=.90*smoothstep(0.,.40,a);vec3 bq=BOLA(P,tk/12.,1.4,GL(P),u1,u2,u3),fr=vec3(nz(P/2.6).a*.6+nz(P/8.).g*.4-.5);
      vec3 g=mix(bq,vec3(1.),.34)*mix(vec3(1.),h,.30)+fr*.045;float rim=smoothstep(.03,.25,a-S(P+ld*5.,lod).a),sh=exp(-pow(dot(v,vec2(.75,.66))/(z.x*.22+60.),2.));
      g+=(1.-g)*(.55*rim+.10*sh);h=mix(h*(1.+.06*(dot(NB(lod+1.,2.,1.),Lv)-.7)),g,gw);a=mix(a,gA,gw);}c=vec4(h*a,a);}
  else if(jm<32.5){float w2=fwidth(a)*.8+.003,A=smoothstep(.5-w2,.5+w2,a);if(A>.002){vec3 n=normalize(NB(lod+1.,2.,1.)+NB(lod+2.6,6.,2.)+NB(lod+4.,15.,2.5)+NB(lod+5.5,40.,2.4)-3.*E+vec3(L(P)/z*vec2(.7,1.5),0.)),r=reflect(-E,n);
      h=ENV(r,u1)*mix(vec3(1.),h,.20)+vec3(1.)*pow(max(dot(reflect(-Lv,n),E),0.),60.)*.6;}c=vec4(h*A,A);}
  else if(jm<33.5){if(a>.004){vec2 cr=vec2(nz(v/46.).r,nz(v/46.+.5).g)-.5;vec3 n=normalize(NB(lod+1.4,2.5,.9)+NB(lod+3.,7.,1.3)+NB(lod+4.6,18.,1.6)+NB(lod+5.8,44.,1.3)-3.*E+vec3(cr*.16,0.)),r=reflect(-E,n);
      float df=dot(n,Lv)*.5+.5,st=smoothstep(.35,.95,.5+.5*sin(r.x*5.+r.y*8.+cr.x*2.)),sp=pow(max(dot(reflect(-Lv,n),E),0.),36.);
      h=h*(.50+.62*df)+(1.-h)*st*.30*df+vec3(1.)*sp*.85;}c=vec4(h*a,a);}
  else{if(a>.004){vec3 n=NB(lod+1.8,3.,2.2);vec2 d=P-q0;float rr=length(d),df=max(dot(n,Lv),0.),br=nz(vec2(rr/2.3,.37)).g-.5+.5*(nz(vec2(rr/9.,.71)).r-.5),
      bw=pow(abs(cos(atan(d.y,d.x)-atan(ld.y,ld.x)-1.5708)),14.)*smoothstep(8.,70.,rr),sp=pow(max(dot(reflect(-Lv,n),E),0.),22.);
      h=h*(.58+.52*df)*(1.+br*.14)+(h*.5+.5)*.26*bw+vec3(1.,.95,.86)*sp*.45;h*=1.-.22*smoothstep(.05,.14,tepi(lod));}c=vec4(h*a,a);}
  o=(c+vec4(wb*by,by)*(1.-c.a))*al;}`],
tanahB:[VPENUH,GBN+`in vec2 P;out vec4 o;uniform vec3 w0,w1,wb;uniform vec4 b;uniform float n,jr,tj,tg,al,gs;
float h(float x,float i){float u=(x-gs)/b.z+b.w+i*.37,s=.55*sin(u)+.30*sin(u*2.13+b.w*1.7+i)+.15*sin(u*4.7+b.w*.6),v=u*.3,f=fract(v);float a=(2.-4.*abs(f-.5))*(.72+.28*sin(floor(v)*5.1+b.w))-1.;return b.x+i*jr-b.y*mix(s,a,tj);}
void main(){vec4 A=vec4(0.);for(float i=0.;i<n;i++){float f=n>1.5?i/(n-1.):0.;vec2 v=P-vec2(gs,0.)+i*vec2(91.,57.);vec3 w=mix(w0,w1,f),k=w;float cv;
  if(jm<29.5){float sx=120.+30.*i,xa=floor((P.x-gs)/sx)*sx+gs,y0=h(xa,i),y1=h(xa+sx,i),fx=(P.x-xa)/sx,y=mix(y0,y1,fx),sl=(y1-y0)/sx,yb0=y0+150.+60.*H1(xa*.013+i*3.),yb1=y1+150.+60.*H1((xa+sx)*.013+i*3.),tr=step(mix(y0,yb1,fx),P.y),sl2=(yb1-yb0)/sx;
    cv=smoothstep(-.8,.8,P.y-y);float fc=tr<.5?clamp(sl*ld.x*2.2,-1.,1.):clamp(sl2*ld.x*2.2,-1.,1.)*.6-.25;k=w*(1.+.20*fc)*(1.-.06*smoothstep(150.,500.,P.y-y));
    k+=(vec3(1.,.9,.72)-k)*.35*smoothstep(2.5,.5,P.y-y)*step(-.8,P.y-y)*step(0.,sl*ld.x);}
  else{float y=h(P.x,i),sl=(h(P.x+2.,i)-h(P.x-2.,i))/4.,e=(P.y-y)/sqrt(1.+sl*sl);cv=smoothstep(-.8,.8,e);
    if(jm<30.5||jm>32.5&&jm<33.5){k=w*(1.04-.14*smoothstep(0.,320.,e));k+=(1.-k)*.30*exp(-pow((e-9.)/6.,2.));}
    else if(jm<31.5){k=mix(w,vec3(1.),.25)*(1.-.08*smoothstep(0.,300.,e));k+=(1.-k)*.6*smoothstep(3.,.5,e)*step(-.8,e);}
    else if(jm<32.5){k=w*(.30+.25*exp(-e/90.));k+=vec3(.9,.92,.96)*.85*exp(-pow((e-2.5)/2.,2.));}
    else{k=w*(.92+.10*pori(v));k=mix(k,k*.6,smoothstep(3.,1.,abs(e-4.)));vec2 rv=vec2(mod(P.x-gs,64.)-32.,e-20.);k=mix(k,k*1.25+.05,smoothstep(7.,5.,length(rv)));}}
  A=A*(1.-cv)+vec4(k*cv,cv);}
  o=A*al;}`],
// Tirai: segitiga low-poly membalik bergelombang menutup layar, lalu membalik pergi
gSegi:[VPENUH,GBW+`void main(){float s=200.;vec2 q=P/s,id=floor(q),f=fract(q);float up=step(f.y,f.x);vec2 ce=up>.5?vec2(2./3.,1./3.):vec2(1./3.,2./3.);float nn=ceil(R.x/s)+ceil(R.y/s),hs=H1(dot(id,vec2(3.1,7.7))+up*5.),dl=(id.x+id.y)/nn*.55+hs*.08,
  u=k<1.?clamp((k-dl)/.36,0.,1.):1.-clamp((k-1.-dl)/.36,0.,1.);u=u*u*(3.-2.*u);if(u<.001){o=vec4(0.);return;}vec2 p=ce+(f-ce)/u;float d=up>.5?min(min(1.-p.x,p.y),(p.x-p.y)*.7071):min(min(p.x,1.-p.y),(p.y-p.x)*.7071),cv=u>.995?1.:smoothstep(-.5,.9,d*s*u);
  float hc=H1(dot(id,vec2(5.3,1.9))+up*2.);vec3 col=hc<.25?w[0]:hc<.5?w[1]:hc<.75?w[2]:w[3];col*=up>.5?1.08:.86;col*=1.+(hs-.5)*.10;o=vec4(col*cv,cv);}`],
// Tirai: tiang mainan pastel jatuh memantul menutup layar, lalu jatuh ke bawah
gMainan:[VPENUH,GBW+`void main(){float nc=6.,cw=R.x/nc,ci=floor(P.x/cw),fx=P.x-ci*cw-cw*.5,dl=H1(ci*3.7)*.10+ci/nc*.30,s=k<1.?clamp((k-dl)/.55,0.,1.):clamp((k-1.-dl)/.55,0.,1.),y0;
  if(k<1.)y0=s>=1.?0.:mix(-R.y-cw,0.,1.-exp(-5.*s)*cos(9.*s));else y0=s*s*(R.y+cw)*1.1;
  float rd=cw*.3,y1=y0+R.y+cw*.5,dd=length(max(vec2(abs(fx)-(cw*.5-rd),P.y-(y1-rd)),0.))-rd,cv=smoothstep(1.,-1.,dd)*smoothstep(y0-1.,y0+1.,P.y);
  vec3 col=w[int(mod(ci,4.))];col*=1.-.14*smoothstep(cw*.15,cw*.5,fx);col+=(1.-col)*.42*exp(-pow((fx+cw*.24)/(cw*.07),2.));col*=1.-.22*smoothstep(4.,0.,cw*.5-abs(fx));col+=(1.-col)*.25*smoothstep(-cw*.1,0.,P.y-(y1-rd*1.6))*smoothstep(0.,-cw*.1,P.y-y1+rd*.3);
  o=vec4(col*cv,cv);}`],
// Tirai: panel kaca buram meluncur miring menutup layar, lalu terus keluar
gBuram:[VPENUH,GBW+`void main(){float u=k<1.?k:k-1.;u=u<.5?4.*u*u*u:1.-pow(-2.*u+2.,3.)/2.;vec2 n=normalize(vec2(1.,1.2));float L=dot(R,n)+320.,s=dot(P-R*.5,n),fr=mix(L*.5,-L*.5,u),ed=k<1.?s-fr:fr-s,cv=smoothstep(-1.,1.,ed);
  vec3 col=mix(BOLA(P,t,1.6,w[0],w[1],w[2],w[3]),vec3(1.),.36)+vec3(nz(P/2.6).a*.6+nz(P/8.).g*.4-.5)*.045;col+=(1.-col)*(.75*exp(-max(ed,0.)/5.)+.12*exp(-pow((ed-120.)/90.,2.)));
  float sh=(1.-cv)*exp(min(ed,0.)/50.)*.22*step(.001,u)*step(u,.999);o=vec4(col*cv+wb*sh,cv+sh);}`],
// Tirai: tetes krom membesar dan menyatu menutup layar, lalu menyusut
gRaksa:[VPENUH,GBW+`void main(){float u=k<1.?k:2.-k;u=u*u*(3.-2.*u);float F=0.;vec2 gF=vec2(0.);
  for(int i=0;i<7;i++){float fi=float(i);vec2 c0=R*vec2(.12+.76*H1(fi*3.1+.2),.10+.80*H1(fi*7.3+.9))+vec2(sin(t*1.3+fi),cos(t*1.1+fi*2.))*40.,d=P-c0;float r=R.y*(.42+.20*H1(fi*5.7))*u+.001,dd=dot(d,d)+1.;F+=r*r/dd;gF+=-2.*r*r*d/(dd*dd);}
  vec2 gH=gF/(F*F);float w2=fwidth(F)*.7+.01,cv=step(.001,u)*smoothstep(1.-w2,1.+w2,F);vec3 n=normalize(vec3(-gH*R.y*.16+.22*vec2(sin(P.y/150.+P.x/400.+t*1.8),cos(P.x/180.-P.y/500.-t*1.4)),1.)),r=reflect(vec3(0.,0.,-1.),n);
  vec3 col=ENV(r,w[2])*mix(vec3(1.),w[0],.15);o=vec4(col*cv,cv);}`],
// Tirai: balon foil menggembung memantul sampai penuh, lalu meletus
gBalon:[VPENUH,GBW+`void main(){float s=190.;vec2 g=P/vec2(s,s*.866);vec4 A=vec4(0.);
  for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 id=floor(g)+vec2(i,j),c0=vec2((id.x+.5+.5*mod(id.y,2.))*s,(id.y+.5)*s*.866);float hs=H1(dot(id,vec2(3.7,11.3))),dl=hs*.35+(1.-clamp(c0.y/R.y,0.,1.))*.15,
    q=k<1.?clamp((k-dl)/.45,0.,1.):clamp((k-1.-dl)/.25,0.,1.),rr=k<1.?s*.80*(1.-exp(-6.*q)*cos(10.*q)):s*.80*(1.-q*q)*(1.+.25*q);if(rr<1.)continue;
    vec2 d=P-c0;d.y*=1.08;float l=length(d),cv=smoothstep(rr+1.2,rr-1.2,l);if(cv<=0.)continue;vec2 nq=d/rr;vec3 n=normalize(vec3(nq,sqrt(max(1.-dot(nq,nq),0.))+.15));
    vec3 col=w[int(hs*3.99)],r=reflect(vec3(0.,0.,-1.),n);float df=dot(n,normalize(vec3(-.6,-.8,1.)))*.5+.5,st=smoothstep(.4,.95,.5+.5*sin(r.x*5.+r.y*8.));
    col=col*(.55+.6*df)+(1.-col)*st*.28+vec3(1.)*pow(max(dot(reflect(normalize(vec3(.6,.8,-1.)),n),vec3(0.,0.,1.)),0.),30.)*.8;col*=1.-.25*smoothstep(.80,1.,length(nq));A=A*(1.-cv)+vec4(col*cv,cv);}
  o=A;}`],
// Tirai: roda gigi raksasa berputar membesar menutup layar, lalu lubang bergerigi membuka
gGigi:[VPENUH,GBW+`void main(){vec2 c0=R*.5,d=P-c0;float Dm=length(R)*.58,u=k<1.?k:k-1.;u=u*u*(3.-2.*u);float an=atan(d.y,d.x),dd=length(d),nt=30.,th=smoothstep(-.3,.3,cos((an+k*1.2)*nt)),cv;
  if(k<1.){float rr=max(u*Dm*1.08,1.);cv=step(.0005,u)*smoothstep(1.,-1.,dd-rr*(1.+.045*th));}
  else{float hr=u*Dm*1.12;cv=step(u,.9995)*smoothstep(-1.,1.,dd-hr*(1.+.045*smoothstep(-.3,.3,cos((an-k*1.5)*nt))));}
  vec3 col=w[0]*(.86+.14*nz(vec2(dd/2.5,.3)).g+.06*(nz(vec2(dd/9.,.7)).r-.5));col+=(col*.5+.5)*.28*pow(abs(cos(an+.6)),14.)*smoothstep(10.,80.,dd);
  float rg=k<1.?u*Dm*.72:u*Dm*1.6;col=mix(col,w[3]*.8,smoothstep(3.,1.,abs(dd-rg))*.5*step(.001,u));vec2 bq=vec2(mod(an*rg/90.+.5,1.)-.5,(dd-rg-26.)/90.)*90.;col=mix(col,w[1],smoothstep(10.,8.,length(bq)));
  o=vec4(col*cv,cv);}`]});
const latarB=o=>{const t=o.t||0,bl=(RP.bola||[P[3],P[4],P[5]]).map(hex),la=(o.cahaya??RP.cahaya??-125)*Math.PI/180,ld=[Math.cos(la),Math.sin(la)],ga=hex(o.atas),gb=hex(o.tengah),gc=hex(o.bawah),gm=o.batas??.5,u={ld,u1:bl[0],u2:bl[1],u3:bl[2]};
  for(const n of ['lekatB','tanahB'])if(__P[n])pakai(__P[n],{...u,ga,gb,gc,gm});campurMode('lapis');pakai(__P.dasarB,{...u,t,jm:RP.jm,tk:__tik(t),m:gm,a:ga,b:gb,c:gc,wb:hex(RP.teduh),C:[o.x??W/2,o.y??H*(H>W?.46:.50)],ny:o.nyala??1});penuh()};
const BENTUK={...SAINS,latar:latarB,pg:'lekatB',pb:'tanahB',jt:35};
const PERLU_B=['dasarB','lekatB','tanahB'];
// ---------- Alat bersama ----------
const __e3=(k,f=9,d=6)=>k<=0?0:k>=1?1:1-Math.exp(-d*k)*Math.cos(f*k);
const __rgba=(c,a)=>'rgba('+__hex(c).join(',')+','+a+')';
const __sinar=(a=-125,el=.75)=>{const r=a*Math.PI/180,v=[Math.cos(r),Math.sin(r),el],l=Math.hypot(...v);return v.map(x=>x/l)};
const __segi=(a,b,c,L)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;n=n.map(x=>x/l);if(n[2]<0)n=n.map(x=>-x);return n[0]*L[0]+n[1]*L[1]+n[2]*L[2]};
const __nada=(c,s,o={})=>{s=jp(s,-1,1);const k=s>0?campur(c,o.terang||'#fff0d2',.42*s):campur(c,o.gelap||RP.teduh||'#000000',-.5*s);return o.kabut?campur(k,o.kabutW||RP.langit.bawah,o.kabut):k};
const __tri=(v,c)=>{X.fillStyle=X.strokeStyle=c;X.beginPath();X.moveTo(v[0][0],v[0][1]);X.lineTo(v[1][0],v[1][1]);X.lineTo(v[2][0],v[2][1]);X.closePath();X.fill();X.stroke()};
// Segitiga yang mendarat: skala dari pusatnya dan turun dari atas
const __mendarat=(v,u)=>{if(u>=1)return v;const e=1-(1-u)**3,cx=(v[0][0]+v[1][0]+v[2][0])/3,cy=(v[0][1]+v[1][1]+v[2][1])/3;return v.map(q=>[cx+(q[0]-cx)*e,cy+(q[1]-cy)*e-(1-e)*90])};
// ---------- Lembah Low-Poly ----------
const gunungPoli=(t,x,y,w,h,o={})=>{const n=o.baris??5,bb=o.bibit??1,c=o.warna||P[3],L=__sinar(o.cahaya??RP.cahaya??-125),j=o.j??1,sj=o.salju??0,kb=o.kabut||0,px=x+(o.puncak??.08)*w,V=[];if(j<=.005)return [px,y-h];
  for(let r=0;r<=n;r++){const row=[],u=r/n;for(let i=0;i<=r;i++){const v=r?i/r:.5,ed=i==0||i==r,x0=mix(px,x-w/2,u),x1=mix(px,x+w/2,u),jx=r==n||r==0?0:(rand(bb*7+r*13+i)-.5)*w/n*(ed?.22:.5),jy=r==0||r==n?0:(rand(bb*3+r*7+i*5)-.5)*h/n*.45;
    row.push([x0+(x1-x0)*v+jx,y-h+h*u+jy,(1-Math.abs(v-.5)*2)*h*.55*u+(rand(bb+r*3+i*11)-.5)*h*.12])}V.push(row)}
  const T=[];for(let r=0;r<n;r++){const A=V[r],Bv=V[r+1];for(let i=0;i<=r;i++){T.push([A[i],Bv[i],Bv[i+1]]);if(i<r)T.push([A[i],A[i+1],Bv[i+1]])}}
  const J=Math.round(jp(j)*40);bendaJalur([[x-w/2,y],[x+w/2,y],[px,y-h-100]],24,()=>{X.lineJoin='round';X.lineWidth=1.2;T.forEach((v,i)=>{const u=jp((J/40)*1.5-rand(i*1.7+bb)*.5);if(u<=0)return;const cy=(v[0][1]+v[1][1]+v[2][1])/3,sn=sj>0&&cy<y-h+h*sj;
    __tri(__mendarat(v,u),__nada(sn?campur(c,'#ffffff',.82):c,(__segi(...v,L)-.45)*2.2,{kabut:kb}))})},{tetap:'gp'+[x,y,w,h,n,bb,c,o.cahaya??'',sj,kb,J].map(q=>typeof q=='number'?Math.round(q*10)/10:q)});return [px,y-h]};
const lembah=(t,o={})=>{const Ls=o.lapis||[{y:H*.56,tinggi:260,warna:P[3]},{y:H*.70,tinggi:220,warna:P[4]},{y:H*.84,tinggi:180,warna:'#7a5a8a'}],gs=o.geser||0,L=__sinar(o.cahaya??RP.cahaya??-125,.25),rf=-.55*L[1]+.83*L[2],j=o.j??1,kb=o.kabut??.5,n=Ls.length,J=Math.round(jp(j)*40);if(J<=0)return;
  const y0=Math.min(...Ls.map(l=>l.y-(l.tinggi??200)))-60;
  benda(W+80,H-y0+60,()=>{X.translate(-W/2,-(H+y0)/2);X.lineJoin='round';X.lineWidth=1.2;let id=0;
    Ls.forEach((l,i)=>{const d=n>1?i/(n-1):1,sx=l.jarak??(110+90*d),pr=gs*(.25+.75*d),hh=l.tinggi??200,bb=l.bibit??i+1,c=l.warna||P[3+i%3],fg=kb*(1-d)*.8,k0=Math.floor((pr-80)/sx)-1,k1=Math.ceil((pr+W+80)/sx)+1,gp=l.lembah??(130+60*d);
      const pt=(k,row)=>[k*sx+(row==1?sx*.5:0)-pr+(row<2?(rand(k*1.7+row*5+bb)-.5)*sx*.3:0),row==0?l.y-hh*(.5+.5*der(k*.37+bb*3.1,bb)):row==1?l.y+gp*(.55+.3*rand(k*3.3+bb)):H+60,row==0?0:row==1?gp*.9:gp*2.2];
      for(let k=k0;k<k1;k++){const r0=pt(k,0),r1=pt(k+1,0),m0=pt(k,1),m1=pt(k+1,1),b0=pt(k,2),b1=pt(k+1,2);
        for(const v of [[r0,m0,r1],[m0,r1,m1],[b0,m0,b1],[m0,m1,b1]]){const u=jp((J/40)*1.5-rand(id++*1.3+bb)*.5);if(u<=0)continue;__tri(__mendarat(v,u),__nada(c,(__segi(...v,L)-rf)*4+.15,{kabut:fg,terang:'#ffc9a0'}))}}})},
    W/2,(H+y0)/2,{tetap:J>=40?'lembah'+__hs(JSON.stringify(Ls))+[Math.round(gs),o.cahaya??'',kb]:0})};
const pohonPoli=(t,x,y,z=1,o={})=>{const c=o.warna||'#3f7d5c',L=__sinar(o.cahaya??RP.cahaya??-125),s=__e3(jp(o.k??1)),kb=o.kabut||0;if(z<=0||s<=.01)return;const lit=L[0]<0?-1:1;
  benda(280,440,()=>{X.lineJoin='round';X.lineWidth=1.2;__tri([[-16,120],[0,120],[0,200]],__nada('#7a5236',.4*-lit*-1,{kabut:kb}));X.fillStyle=X.strokeStyle=__nada('#7a5236',-.4,{kabut:kb});X.fillRect(0,110,16,92);X.fillStyle=X.strokeStyle=__nada('#7a5236',.3,{kabut:kb});X.fillRect(-16,110,16,92);
    [[-200,130,120],[-120,105,40],[-45,80,-30]].forEach(([ty,bw,by],i)=>{const mid=[4*(i%2?1:-1),by+14];__tri([[0,ty],[-bw,by],mid],__nada(c,.55*-lit,{kabut:kb}));__tri([[0,ty],mid,[bw,by]],__nada(c,-.55*-lit,{kabut:kb}))})},
    x,y-200*z*s,{z:z*s,r:(o.goyang??2)*Math.sin(t*1.3+x*.01),tetap:'pohonPoli'+[c,o.cahaya??'',kb]})};
const awanPoli=(t,x,y,z=1,o={})=>{if(z<=0)return;const c=o.warna||'#ffffff',L=__sinar(o.cahaya??RP.cahaya??-125),bb=o.bibit??1,v=[];
  for(let i=0;i<=10;i++){const a=Math.PI+i/10*Math.PI,bump=1+.35*Math.max(0,Math.sin(i*1.9+bb))*(i>1&&i<9?1:0);v.push([Math.cos(a)*230*(i==0||i==10?1:bump*.92),Math.sin(a)*120*bump])}
  benda(560,320,()=>{X.lineJoin='round';X.lineWidth=1.2;const ce=[0,36];for(let i=0;i<10;i++){const a=v[i],b=v[i+1],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,l=Math.hypot(mx,my)||1;__tri([ce,a,b],__nada(c,(mx/l*L[0]+my/l*L[1])*1.1,{gelap:campur(RP.teduh,'#ffffff',.45)}))}
    __tri([[-230,0],[230,0],ce],__nada(c,-.6,{gelap:campur(RP.teduh,'#ffffff',.45)}))},x,y,{z,tetap:'awanPoli'+[c,bb,o.cahaya??'']})};
const mentariPoli=(x,y,r,o={})=>{if(!(r>.5))return;const w=[o.w0||RP.surya[0],o.w1||RP.surya[1]];benda(r*3.4,r*3.4,()=>{X.lineJoin='round';X.lineWidth=1.2;
    for(const [s,a] of [[1.55,.12],[1.25,.2]]){X.globalAlpha=a;X.fillStyle=w[0];X.beginPath();for(let i=0;i<12;i++){const an=i/12*6.2832;X.lineTo(Math.cos(an)*r*s,Math.sin(an)*r*s)}X.closePath();X.fill()}X.globalAlpha=1;
    for(let i=0;i<12;i++){const a0=i/12*6.2832,a1=(i+1)/12*6.2832;__tri([[0,0],[Math.cos(a0)*r,Math.sin(a0)*r],[Math.cos(a1)*r,Math.sin(a1)*r]],campur(w[0],w[1],i%2?.15:.55))}},x,y,{tetap:'mentariPoli'+w+Math.round(r)})};
// ---------- Mainan Pastel ----------
const __bulatSudut=(q,v,r)=>{const n=v.length;for(let i=0;i<n;i++){const a=v[(i+n-1)%n],b=v[i],c=v[(i+1)%n];if(!i)q.moveTo((a[0]+b[0])/2,(a[1]+b[1])/2);q.arcTo(b[0],b[1],(b[0]+c[0])/2,(b[1]+c[1])/2,r)}q.closePath()};
const __bintangV=(n,R1,R2,ro=-Math.PI/2)=>Array.from({length:n*2},(_,i)=>{const a=ro+i*Math.PI/n,r=i%2?R2:R1;return [Math.cos(a)*r,Math.sin(a)*r]});
const __MAINAN={bola:s=>{const q=new Path2D();q.arc(0,0,s/2,0,7);return [q,s/2]},kubus:s=>{const q=new Path2D();q.roundRect(-s/2,-s/2,s,s,s*.2);return [q,s/2]},
  silinder:s=>{const q=new Path2D();q.roundRect(-s*.36,-s*.55,s*.72,s*1.1,s*.26);return [q,s*.55]},segitiga:s=>{const q=new Path2D();__bulatSudut(q,[[0,-s*.5],[s*.56,s*.46],[-s*.56,s*.46]],s*.12);return [q,s*.48]},
  cincin:s=>{const q=new Path2D();q.arc(0,0,s/2,0,7);q.moveTo(s*.23,0);q.arc(0,0,s*.23,0,7);return [q,s/2,1]},bintang:s=>{const q=new Path2D();__bulatSudut(q,__bintangV(5,s*.56,s*.27),s*.06);return [q,s*.5]},
  hati:s=>{const q=new Path2D();q.moveTo(0,s*.44);q.bezierCurveTo(-s*.66,s*.02,-s*.52,-s*.54,0,-s*.24);q.bezierCurveTo(s*.52,-s*.54,s*.66,s*.02,0,s*.44);q.closePath();return [q,s*.46]}};
const __mainan=(x,y,s,b,c,o,sq=1,z=1,rot=0)=>{const J=(__MAINAN[b]||__MAINAN.bola)(s);benda(s*1.5,s*1.5,()=>{X.fillStyle=c;X.fill(J[0],J[2]?'evenodd':'nonzero');
    if(o.angka!=null){X.fillStyle=o.warnaAngka||campur(c,'#ffffff',.62);X.font=`${__TB[F]||700} ${s*.56}px "${F}"`;X.textAlign='center';X.textBaseline='middle';X.fillText(String(o.angka),0,s*.04)}},
    x,y,{z:z/sq,gx:sq*sq,r:rot,tetap:'mainan'+[b,Math.round(s),c,o.angka??'',o.warnaAngka||'']})};
const mainan=(t,x,y,z=1,o={})=>{const K=jp(o.k??1),e=__e3(K),sq=K>=1?1:1+.22*Math.sin(K*14)*(1-K);if(z<=0||e<=.01)return;__mainan(x,y,o.ukuran??220,o.bentuk||'bola',o.warna||P[3],o,sq,z*e,o.sudut||0)};
const tumpuk=(t,x,y,D,o={})=>{if(!D||!D.length)return [];const m0=o.mulai??0,jd=o.jeda??.6,ar=(o.arah??1)<0?-1:1,rb=o.roboh,hs=D.map(d=>(d.ukuran??200)*(d.bentuk=='silinder'?1.1:1)),bw=Math.max(...D.map(d=>d.ukuran??200)),
    th=rb!=null?jp((t-rb)/1.1)**2*Math.PI/2*ar*.98:0,pvx=x+ar*bw/2,cs=Math.cos(th),sn=Math.sin(th),out=[];let acc=0;
  D.forEach((d,i)=>{const h=hs[i],cy=acc+h/2;acc+=h;const u=t-m0-i*jd;if(u<=0)return;const fl=.45,dy=u<fl?-(1-(u/fl)**2)*560:-Math.abs(Math.sin((u-fl)*9))*50*Math.exp(-(u-fl)*6),sq=u<fl?1:1+.14*Math.exp(-(u-fl)*7)*Math.cos((u-fl)*18);
    const dx0=x-pvx,dy0=-cy+dy,px=pvx+dx0*cs-dy0*sn,py=y+dx0*sn+dy0*cs;__mainan(px,py,d.ukuran??200,d.bentuk||'kubus',d.warna||[P[3],P[4],P[5]][i%3],d,sq,1,th*180/Math.PI+(d.sudut||0));out.push([px,py])});return out};
const gelinding=(t,x0,x1,y,o={})=>{const s=o.ukuran??180,u=jp((t-(o.mulai??0))/(o.lama??3)),e=1-(1-u)**2,x=mix(x0,x1,e),hp=(o.lompat??0)*Math.abs(Math.sin(u*Math.PI*3))*(1-u),py=y-(__MAINAN[o.bentuk||'bola']||__MAINAN.bola)(s)[1]-hp;
  __mainan(x,py,s,o.bentuk||'bola',o.warna||P[4],o,1,1,(x-x0)/(s/2)*180/Math.PI+(o.sudut||0));return [x,py]};
// ---------- Kaca Buram ----------
const kaca=(t,x,y,w,h,o={})=>{const j=jp(o.j??1),e=1-(1-j)**3,c=o.warna||'#ffffff',r=o.r??Math.min(w,h)*.12,dr=o.dari||[0,140],sp=o.sapuan;if(j<=.005)return [x,y];const px=x+dr[0]*(1-e),py=y+dr[1]*(1-e);
  benda(w+40,h+40,()=>{X.save();X.beginPath();X.roundRect(-w/2,-h/2,w,h,r);X.globalAlpha=o.bening??.42;X.fillStyle=c;X.fill();X.clip();
    if(sp!=null){const sx=mix(-w/2-h*.6-160,w/2+160,jp(sp));X.globalAlpha=.30;X.fillStyle='#ffffff';X.beginPath();X.moveTo(sx,-h/2-4);X.lineTo(sx+110,-h/2-4);X.lineTo(sx+110+h*.6,h/2+4);X.lineTo(sx+h*.6,h/2+4);X.closePath();X.fill()}X.restore();
    const g=X.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.5,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,.85)');X.strokeStyle=g;X.lineWidth=o.tepi??3;X.beginPath();X.roundRect(-w/2,-h/2,w,h,r);X.stroke()},px,py,{r:o.miring||0,z:mix(.96,1,e),a:Math.min(1,j*1.6),tetap:j>=1&&sp==null?'kaca'+[w,h,r,c,o.bening??'',o.tepi??'']:0});return [px,py]};
const __IKON={lonceng:()=>{X.beginPath();X.moveTo(-46,34);X.quadraticCurveTo(-40,-50,0,-52);X.quadraticCurveTo(40,-50,46,34);X.closePath();X.stroke();X.beginPath();X.moveTo(-58,34);X.lineTo(58,34);X.stroke();X.beginPath();X.arc(0,52,10,0,7);X.fill()},
  pesan:()=>{X.beginPath();X.roundRect(-62,-46,124,78,22);X.stroke();X.beginPath();X.moveTo(-26,32);X.lineTo(-40,58);X.lineTo(4,32);X.stroke()},grafik:()=>{[[-46,20],[-8,-14],[30,-48]].forEach(([bx,by])=>{X.beginPath();X.roundRect(bx-12,by,30,58-by,6);X.fill()});X.beginPath();X.moveTo(-64,60);X.lineTo(64,60);X.stroke()},
  centang:()=>{X.beginPath();X.moveTo(-50,2);X.lineTo(-14,38);X.lineTo(54,-34);X.stroke()},plus:()=>{X.beginPath();X.moveTo(-50,0);X.lineTo(50,0);X.moveTo(0,-50);X.lineTo(0,50);X.stroke()},
  hati:()=>{X.beginPath();X.moveTo(0,48);X.bezierCurveTo(-74,0,-56,-60,0,-26);X.bezierCurveTo(56,-60,74,0,0,48);X.stroke()},bintang:()=>{const q=new Path2D();__bulatSudut(q,__bintangV(5,62,28),4);X.stroke(q)},
  gembok:()=>{X.beginPath();X.roundRect(-50,-8,100,70,14);X.fill();X.beginPath();X.arc(0,-14,30,Math.PI,0);X.lineTo(30,-6);X.moveTo(-30,-6);X.lineTo(-30,-14);X.stroke()},
  rumah:()=>{X.beginPath();X.moveTo(-58,-2);X.lineTo(0,-54);X.lineTo(58,-2);X.moveTo(-42,-14);X.lineTo(-42,52);X.lineTo(42,52);X.lineTo(42,-14);X.stroke()},
  kamera:()=>{X.beginPath();X.roundRect(-64,-36,128,88,16);X.stroke();X.beginPath();X.arc(0,8,24,0,7);X.stroke();X.beginPath();X.moveTo(-24,-36);X.lineTo(-14,-52);X.lineTo(14,-52);X.lineTo(24,-36);X.stroke()},
  cari:()=>{X.beginPath();X.arc(-10,-10,38,0,7);X.stroke();X.beginPath();X.moveTo(18,18);X.lineTo(54,54);X.stroke()}};
const ikon=(t,x,y,z=1,o={})=>{const b=__IKON[o.bentuk]?o.bentuk:'centang',c=o.warna||P[2],e=__e3(jp(o.k??1));if(z<=0||e<=.01)return;
  benda(200,200,()=>{X.strokeStyle=X.fillStyle=c;X.lineWidth=o.tebal??14;X.lineCap=X.lineJoin='round';__IKON[b]()},x,y,{z:z*e,r:o.sudut||0,tetap:'ikon'+[b,c,o.tebal??14]})};
const saklar=(t,x,y,z=1,o={})=>{const n=jp(o.nyala??0),e=n*n*(3-2*n),c=o.warna||P[5],K=Math.round(e*24)/24;if(z<=0)return;
  benda(260,150,()=>{X.beginPath();X.roundRect(-100,-52,200,104,52);X.globalAlpha=mix(.42,1,K);X.fillStyle=campur('#ffffff',c,K);X.fill();X.globalAlpha=1;X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=3;X.stroke();
    X.fillStyle='#ffffff';X.beginPath();X.arc(mix(-48,48,K),0,40,0,7);X.fill()},x,y,{z,tetap:'saklar'+[c,K]})};
// ---------- Krom Cair ----------
const __medan=(V,c)=>{X.globalCompositeOperation='lighter';V.forEach(([x,y,r])=>{if(!(r>1))return;const g=X.createRadialGradient(x,y,0,x,y,r*1.4);g.addColorStop(0,__rgba(c,1));g.addColorStop(.45,__rgba(c,.86));g.addColorStop(.714,__rgba(c,.5));g.addColorStop(1,__rgba(c,0));
  X.fillStyle=g;X.beginPath();X.arc(x,y,r*1.4,0,7);X.fill()});X.globalCompositeOperation='source-over'};
const raksa=(t,V,o={})=>{V=(V||[]).filter(q=>q&&q[2]>1);if(!V.length)return;const c=o.warna||P[3];bendaJalur(V.flatMap(([x,y,r])=>[[x-r*1.4,y-r*1.4],[x+r*1.4,y+r*1.4]]),10,()=>__medan(V,c),{})};
// Bentuk krom: titik tepi rapat dan titik isi berkisi di dalam poligon, agar permukaannya mulus tanpa lubang
const __cairPoli=(V,rb,ri)=>{const L=V.length,o=[],pr=[];let tot=0;for(let i=0;i<L;i++){const a=V[i],b=V[(i+1)%L],d=Math.hypot(b[0]-a[0],b[1]-a[1]);pr.push(d);tot+=d}
  const n=Math.ceil(tot/(rb*.55));let ac=0,i=0;for(let k=0;k<n;k++){const sd=k*tot/n;while(ac+pr[i]<sd){ac+=pr[i];i++}const u=(sd-ac)/pr[i],a=V[i],b=V[(i+1)%L];o.push([mix(a[0],b[0],u),mix(a[1],b[1],u),rb])}
  const nb=o.length,ins=(x,y)=>{let c=0;for(let j=0,k=L-1;j<L;k=j++){const [xi,yi]=V[j],[xk,yk]=V[k];if((yi>y)!=(yk>y)&&x<(xk-xi)*(y-yi)/(yk-yi)+xi)c^=1}return c};
  for(let y=-1;y<=1;y+=ri*.85)for(let x=-1;x<=1;x+=ri*.85)if(ins(x,y)&&o.slice(0,nb).every(q=>Math.hypot(q[0]-x,q[1]-y)>ri*.8))o.push([x,y,ri]);return o};
const __CAIR={bola:()=>[[0,0,.95]],cincin:()=>Array.from({length:26},(_,i)=>{const a=i/26*6.2832;return [Math.cos(a)*.72,Math.sin(a)*.72,.2]}),
  bintang:()=>__cairPoli(__bintangV(5,.95,.42),.12,.2),
  hati:()=>__cairPoli(Array.from({length:48},(_,i)=>{const a=i/48*6.2832;return [16*Math.sin(a)**3/17*.95,-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/17*.95-.05]}),.12,.2),
  tetes:()=>__cairPoli([[0,-.98],...Array.from({length:22},(_,k)=>{const a=(-40+k*260/21)*Math.PI/180;return [Math.cos(a)*.6,.32+Math.sin(a)*.6]})],.12,.2)};
const __cairT={};
const bentukCair=(t,x,y,z=1,o={})=>{const b=__CAIR[o.bentuk]?o.bentuk:'bola',s=o.ukuran??220,K=jp(o.k??1),gy=o.goyang??1,T=__cairT[b]||(__cairT[b]=__CAIR[b]()),sd=(o.sudut||0)*Math.PI/180,cs=Math.cos(sd),sn=Math.sin(sd);if(z<=0)return;
  const V=T.map(([tx,ty,tr],i)=>{const e=__e3(jp(K*1.3-rand(i*3.7)*.3),8,5),sx=(rand(i*1.3+.5)-.5)*.5,sy=(rand(i*2.9+.1)-.5)*.5,wx=mix(sx,tx,e)+.025*gy*Math.sin(t*3+i*1.7),wy=mix(sy,ty,e)+.025*gy*Math.cos(t*2.6+i*2.3),r=mix(.32,tr,e)*(1+.05*gy*Math.sin(t*4+i));return [(wx*cs-wy*sn)*s,(wx*sn+wy*cs)*s,r*s]});
  benda(s*3,s*3,()=>__medan(V,o.warna||P[3]),x,y,{z})};
const riak=(t,x,y,o={})=>{const m0=o.mulai??0,ul=o.ulang??2.4,n=o.n??3,Wd=o.lebar??700,c=o.warna||P[3],tb=o.tebal??16;if(t<m0)return;
  benda(Wd+80,Wd*.32+80,()=>{X.strokeStyle=c;for(let i=0;i<n;i++){const v=(t-m0)/ul-i/n;if(v<0)continue;const u=v%1,rx=u*Wd/2,lw=tb*(1-u)**1.2;if(rx<4||lw<1.5)continue;X.lineWidth=lw;X.beginPath();X.ellipse(0,0,rx,rx*.28,0,0,7);X.stroke()}},x,y,{})};
// ---------- Balon Tiup ----------
const __BALON={bulat:s=>{const q=new Path2D();q.ellipse(0,0,s*.46,s*.52,0,0,7);return q},hati:__MAINAN.hati,bintang:s=>{const q=new Path2D();__bulatSudut(q,__bintangV(5,s*.58,s*.30),s*.10);return q},
  bulan:s=>{const q=new Path2D();q.arc(0,0,s*.5,-1.2,1.2+Math.PI,false);q.arc(s*.22,-s*.08,s*.38,1.2+Math.PI*.9,-1.25,true);q.closePath();return q}};
const balon=(t,x,y,z=1,o={})=>{const b=__BALON[o.bentuk]?o.bentuk:'bulat',s=o.ukuran??300,c=o.warna||P[3],K=jp(o.k??1),e=__e3(K,8,5),tl=o.tali??0,KK=Math.round(K*20)/20;if(z<=0||e<=.01)return;
  benda(s*1.4,s*1.3+tl*2,()=>{const q=o.angka!=null?null:b=='hati'?__BALON.hati(s)[0]:__BALON[b](s),dk=campur(c,'#000000',.25);
    if(tl>0){X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=3;X.beginPath();X.moveTo(0,s*.5);for(let i=1;i<=12;i++){const u=i/12;X.lineTo(18*Math.sin(u*9),s*.5+u*tl)}X.stroke();X.fillStyle=dk;X.beginPath();X.moveTo(-12,s*.56);X.lineTo(12,s*.56);X.lineTo(0,s*.48);X.closePath();X.fill()}
    X.fillStyle=c;if(q)X.fill(q);else{X.font=`${__TB[F]||700} ${s*1.05}px "${F}"`;X.textAlign='center';X.textBaseline='middle';X.fillText(String(o.angka),0,s*.04)}
    X.globalCompositeOperation='source-atop';X.strokeStyle=dk;X.lineWidth=s*.05;if(q)X.stroke(q);else X.strokeText(String(o.angka),0,s*.04);
    if(KK<1){X.globalAlpha=(1-KK)*.6;X.lineWidth=s*.012;for(let i=0;i<9;i++){const a=rand(i*3.1)*6.28,r0=(rand(i*1.7)-.5)*s*.6;X.beginPath();X.moveTo(Math.cos(a)*r0,Math.sin(a)*r0);X.lineTo(Math.cos(a)*r0+Math.cos(a+1.4)*s*.3,Math.sin(a)*r0+Math.sin(a+1.4)*s*.3);X.stroke()}}X.globalCompositeOperation='source-over';X.globalAlpha=1},
    x,y,{z:z*mix(.35,1,e),r:(o.sudut||0)+(o.goyang??4)*Math.sin(t*1.6+x*.01),tetap:'balon'+[b,Math.round(s),c,o.angka??'',tl,KK]})};
const hurufBalon=(t,s,x,y,uk=160,o={})=>{s=String(s);const m0=o.mulai??0,jd=o.jeda??.12,cs=[].concat(o.warna||[P[3],P[4],P[5]]),fn=`${__TB[F]||700} ${uk}px "${F}"`;ukurX.font=fn;const ch=[...s],ws=ch.map(q=>ukurX.measureText(q).width*.96),tot=ws.reduce((a,b)=>a+b,0);let cx=x-tot/2;
  ch.forEach((q,i)=>{const w=ws[i],mx=cx+w/2;cx+=w;if(!q.trim())return;const K=jp((t-m0-i*jd)/.7);if(K<=0)return;const e=__e3(K,8,5),c=cs[i%cs.length],gy=o.goyang??6,dn=K>=1?1:0;
    benda(w+uk*.5,uk*1.6,()=>{X.font=fn;X.textAlign='center';X.textBaseline='middle';X.fillStyle=c;X.fillText(q,0,0);X.globalCompositeOperation='source-atop';X.strokeStyle=campur(c,'#000000',.25);X.lineWidth=uk*.05;X.strokeText(q,0,0);X.globalCompositeOperation='source-over'},
      mx,y+gy*Math.sin(t*2.2+i*.9)*dn,{z:mix(.3,1,e),r:gy*.5*Math.sin(t*1.7+i*1.3)*dn,tetap:'hb'+[q,uk,c,F]})});return [x-tot/2,x+tot/2]};
const konfeti=(t,x,y,w,h,o={})=>{const n=o.n??40,cs=[].concat(o.warna||[P[3],P[4],P[5],'#ffffff']),ls=o.laju??120;
  benda(w+60,h+60,()=>{for(let i=0;i<n;i++){const r=rand(i*7.1+3),px=(rand(i*3.3)-.5)*w+Math.sin(t*1.5+i)*24,py=((rand(i*5.7)*h+t*ls*(.6+.8*r))%h)-h/2,fl=Math.cos(t*(4+4*r)+i);X.save();X.translate(px,py);X.rotate(t*(2+3*r)+i);X.scale(Math.abs(fl)<.08?.08:fl,1);X.fillStyle=cs[i%cs.length];
    if(i%3)X.fillRect(-10,-5,20,10);else{X.beginPath();X.arc(0,0,7,0,7);X.fill()}X.restore()}},x,y,{})};
// ---------- Mesin Roda Gigi ----------
const __gigiJalur=(r,n,jr)=>{const q=new Path2D(),md=2*r/n,rt=r+md*.9,rf=r-md*1.1,pc=Math.PI*2/n;
  for(let i=0;i<n;i++){const a=i*pc;[[-.30,rf],[-.16,rt],[.16,rt],[.30,rf],[.5,rf]].forEach(([f,rr],k)=>{const b=a+f*pc,px=Math.cos(b)*rr,py=Math.sin(b)*rr;i||k?q.lineTo(px,py):q.moveTo(px,py)})}q.closePath();
  q.moveTo(r*.12,0);q.arc(0,0,r*.12,0,7);
  if(jr>0){const r0=r*.36,r1=rf-md*1.1,sw=Math.min(.5,r*.10/r1);if(r1>r0+8)for(let i=0;i<jr;i++){const a0=i/jr*Math.PI*2+sw,a1=(i+1)/jr*Math.PI*2-sw,b0=i/jr*Math.PI*2+sw*r1/r0,b1=(i+1)/jr*Math.PI*2-sw*r1/r0;q.moveTo(Math.cos(a0)*r1,Math.sin(a0)*r1);q.arc(0,0,r1,a0,a1);q.lineTo(Math.cos(b1)*r0,Math.sin(b1)*r0);q.arc(0,0,r0,b1,b0,true);q.closePath()}}
  else for(let i=0;i<4;i++){const a=i*Math.PI/2+.785,cx=Math.cos(a)*r*.55,cy=Math.sin(a)*r*.55;q.moveTo(cx+r*.11,cy);q.arc(cx,cy,r*.11,0,7)}return q};
const gir=(t,x,y,r,o={})=>{if(!(r>6))return;const n=o.gigi??Math.max(8,Math.round(2*r/(o.modul??22))),c=o.warna||P[5],jr=o.jari??(r>110?5:0),a=(o.sudut??0)+t*(o.putar??0),z=o.k==null?1:__e3(jp(o.k));if(z<=.01)return;
  benda(r*2.5+30,r*2.5+30,()=>{X.fillStyle=c;X.fill(__gigiJalur(r,n,jr),'evenodd');X.strokeStyle=campur(c,'#2d241b',.35);X.lineWidth=Math.max(2,r*.025);X.beginPath();X.arc(0,0,r*.24,0,7);X.stroke();X.beginPath();X.arc(0,0,r*.12,0,7);X.stroke()},
    x,y,{z,r:a,tetap:'gir'+[n,c,Math.round(r),jr]})};
const rantaiGigi=(t,x,y,G,o={})=>{if(!G||!G.length)return [];const md=o.modul??22,cw=[P[5],P[3],P[4]],out=[];let px=x,py=y,pr=0,pn=0,pa=(o.sudut??(o.laju??30)*t)*Math.PI/180;
  G.forEach((g,i)=>{const n=Math.max(6,Math.round(2*(g.r??120)/md)),rr=n*md/2;let A=pa;
    if(i){const ph=(g.arah??0)*Math.PI/180,d=pr+rr,s0=(((ph-pa)*pn/(2*Math.PI))%1+1)%1;px+=Math.cos(ph)*d;py+=Math.sin(ph)*d;A=ph+Math.PI-2*Math.PI/n*(.5-s0)}
    gir(t,px,py,rr,{gigi:n,warna:g.warna||cw[i%3],sudut:A*180/Math.PI,jari:g.jari,k:g.k});out.push({x:px,y:py,r:rr,sudut:A*180/Math.PI});pr=rr;pn=n;pa=A});return out};
const engkol=(t,x,y,r,o={})=>{const A=(o.sudut??60*t)*Math.PI/180,L=o.panjang??r*2.6,ar=(o.arah??0)*Math.PI/180,ux=Math.cos(ar),uy=Math.sin(ar),c=o.warna||P[5],c2=o.warna2||P[4],pr=r*.72,rel=A-ar,
    s=pr*Math.cos(rel)+Math.sqrt(Math.max(0,L*L-(pr*Math.sin(rel))**2)),cx=x+Math.cos(A)*pr,cy=y+Math.sin(A)*pr,qx=x+ux*s,qy=y+uy*s,s0=L-pr,s1=L+pr,gm=(s0+s1)/2;
  benda(s1-s0+260,150,()=>{X.fillStyle=campur(c2,'#2d241b',.2);X.beginPath();X.roundRect(-(s1-s0)/2-110,-62,s1-s0+220,124,16);X.fill()},x+ux*gm,y+uy*gm,{r:o.arah||0,tetap:'engkolG'+[Math.round(s1-s0),c2]});
  benda(r*2.3,r*2.3,()=>{const q=new Path2D();q.arc(0,0,r,0,7);for(let i=0;i<3;i++){const a=i*2.094+1.047;q.moveTo(Math.cos(a)*r*.55+r*.2,Math.sin(a)*r*.55);q.arc(Math.cos(a)*r*.55,Math.sin(a)*r*.55,r*.2,0,7)}X.fillStyle=c2;X.fill(q,'evenodd')},x,y,{r:A*180/Math.PI,tetap:'engkolR'+[Math.round(r),c2]});
  benda(120,100,()=>{X.fillStyle=c;X.beginPath();X.roundRect(-50,-40,100,80,12);X.fill()},qx,qy,{r:o.arah||0,tetap:'engkolP'+c});
  bendaJalur([[cx,cy],[qx,qy]],r*.2,()=>{X.strokeStyle=campur(c,'#ffffff',.12);X.lineCap='round';X.lineWidth=r*.18;X.beginPath();X.moveTo(cx,cy);X.lineTo(qx,qy);X.stroke();X.fillStyle=campur(c,'#2d241b',.4);for(const [a,b] of [[cx,cy],[qx,qy]]){X.beginPath();X.arc(a,b,r*.07,0,7);X.fill()}},{});
  return [qx,qy,s]};
const bandul=(t,x,y,L,o={})=>{const a=(o.sudut??(o.ayun??20)*Math.sin(t*2*Math.PI/(o.periode??2)))*Math.PI/180,c=o.warna||P[5],br=o.bob??Math.max(40,L*.13),bx=x+Math.sin(a)*L,by=y+Math.cos(a)*L;
  bendaJalur([[x,y],[bx,by]],16,()=>{X.strokeStyle=campur(c,'#2d241b',.3);X.lineCap='round';X.lineWidth=Math.max(8,L*.025);X.beginPath();X.moveTo(x,y);X.lineTo(bx,by);X.stroke()},{});
  benda(br*2.4,br*2.4,()=>{X.fillStyle=c;X.beginPath();X.arc(0,0,br,0,7);X.fill();X.strokeStyle=campur(c,'#2d241b',.3);X.lineWidth=3;X.beginPath();X.arc(0,0,br*.7,0,7);X.stroke()},bx,by,{tetap:'bandul'+[c,Math.round(br)]});
  benda(70,70,()=>{X.fillStyle=campur(c,'#2d241b',.45);X.beginPath();X.arc(0,0,20,0,7);X.fill()},x,y,{tetap:'pasak'+c});return [bx,by]};
const tuas=(t,x,y,L,o={})=>{const a=(o.sudut||0)*Math.PI/180,c=o.warna||P[3],tb=o.tebal??Math.max(28,L*.07),ex=Math.cos(a)*L/2,ey=Math.sin(a)*L/2;
  if(o.tumpu!==0)benda(200,170,()=>{X.fillStyle=o.warnaTumpu||P[4];X.beginPath();X.moveTo(0,-70);X.lineTo(70,60);X.lineTo(-70,60);X.closePath();X.fill()},x,y+70,{tetap:'tumpu'+(o.warnaTumpu||P[4])});
  benda(L+60,tb*2+40,()=>{const q=new Path2D();q.roundRect(-L/2,-tb/2,L,tb,tb/2);const nh=Math.max(2,Math.floor(L/90));for(let i=0;i<nh;i++){const hx=-L/2+tb*.8+(L-tb*1.6)*i/(nh-1);q.moveTo(hx+tb*.2,0);q.arc(hx,0,tb*.2,0,7)}X.fillStyle=c;X.fill(q,'evenodd')},x,y,{r:o.sudut||0,tetap:'tuas'+[Math.round(L),c,Math.round(tb)]});
  return [[x-ex,y-ey],[x+ex,y+ey]]};
Object.assign(RUPA,{
'Lembah Low-Poly':{...BENTUK,mentari:mentariPoli,tinta:'#2a2a4a',teduh:'#3a3560',ori:'#5b6fb5',jm:29,jh:35,ganti:gantiAlas('gSegi',()=>({w:warnaGanti(3,4,5,2)})),perlu:[...PERLU_B,'gSegi'],langit:{atas:'#f2a48d',tengah:'#f8caa9',bawah:'#fde6cc'},surya:['#ffd9a0','#fff4e0'],buih:['#fff4e0','#fbe3c8','#f7b89a'],bola:['#ffd9a0','#e2725b','#5b6fb5']},
'Mainan Pastel':{...BENTUK,tinta:'#4a3f5c',teduh:'#b48fb0',ori:'#ff9ebb',jm:30,jh:30,tinggi:14,pekat:.22,ganti:gantiAlas('gMainan',()=>({w:warnaGanti(3,4,5,'#b9a7ff')})),perlu:[...PERLU_B,'gMainan'],langit:{atas:'#fff1f6',tengah:'#fde2ec',bawah:'#f6cfe0'},surya:['#ffd88a','#fff6dd'],buih:['#ffffff','#fde2ec','#dff3f5']},
'Kaca Buram':{...BENTUK,tinta:'#1b1f3b',teduh:'#4a4f8a',ori:'#6a7bff',jm:31,jh:31,tinggi:18,pekat:.16,ganti:gantiAlas('gBuram',()=>({w:warnaGanti(1,3,4,5)})),perlu:[...PERLU_B,'gBuram'],langit:{atas:'#dfe7ff',tengah:'#eae0f8',bawah:'#f6d9ec'},surya:['#ffffff','#dfe7ff'],buih:['#ffffff','#dfe7ff','#f6d9ec']},
'Krom Cair':{...BENTUK,cetak:'pendar',tinta:'#f5f5f7',teduh:'#000000',ori:'#c9ced6',jm:32,jh:35,tinggi:4,ganti:gantiAlas('gRaksa',()=>({w:warnaGanti(3,4,5,2)})),perlu:[...PERLU_B,'gRaksa'],langit:{atas:'#0d0d10',tengah:'#121217',bawah:'#1c1c24'},surya:['#c9ced6','#f5f5f7'],buih:['#24242c','#121217','#0d0d10'],bola:['#ff4d6d','#7f8ea3','#c9ced6']},
'Balon Tiup':{...BENTUK,tinta:'#3b1430',teduh:'#a0456f',ori:'#ff3d8b',jm:33,jh:33,tinggi:16,pekat:.2,tinggiTeks:8,ganti:gantiAlas('gBalon',()=>({w:warnaGanti(3,4,5,'#9b5cff')})),perlu:[...PERLU_B,'gBalon'],langit:{atas:'#ffe0ee',tengah:'#ffd6e8',bawah:'#ffc2d9'},surya:['#ffcf33','#fff3c4'],buih:['#ffffff','#ffd6e8','#ffc2d9']},
'Mesin Roda Gigi':{...BENTUK,kertas:'#f1e4cf',tinta:'#2d241b',teduh:'#4a3a28',ori:'#b5651d',jm:34,jh:34,tinggi:7,pekat:.28,ganti:gantiAlas('gGigi',()=>({w:warnaGanti(5,3,4,2)})),perlu:[...PERLU_B,'gGigi'],langit:{atas:'#f6ecdb',tengah:'#f1e4cf',bawah:'#e6d4b6'},surya:['#d9a441','#f6ecdb'],buih:['#f6ecdb','#e6d4b6','#dcc7a3']}});
