// Mesin air: badan air, buih, tinta, dan cetak kayu di WebGL2. Aktif untuk gaya yang ditandai di klip.js.
// Berbagi W,H,D,P,F,B,X dan alat 2D dengan mesin.js. Koordinat px, y ke bawah. SK = skala kanvas (kecil saat memeriksa).
const __teks2d=teks;
const AIR=(()=>{
const der=(x,s=0)=>{const i=Math.floor(x),f=x-i,u=f*f*f*(f*(f*6-15)+10);return mix(rand(i+s*57.3),rand(i+1+s*57.3),u)*2-1};
const hex=h=>__hex(h).map(v=>v/255),sin2=x=>.5-.5*Math.cos(Math.PI*x),masuk=x=>x**3,jp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
let RP={},TK=0;const __tik=(t=TK)=>Math.floor(t*12+.001);const ORI='#1b6699',warna=h=>{const b=__hex(P[3]),o=__hex(RP.ori||ORI),v=__hex(h);return '#'+v.map((q,i)=>Math.round(jp(q+(b[i]-o[i])*(RP.geser??.9),0,255)).toString(16).padStart(2,'0')).join('')};
let TINTA='#0f2f5f';
const GLSL=`#version 300 es
precision highp float;uniform vec2 R;uniform sampler2D N;
vec4 nz(vec2 q){return texture(N,q);}
vec2 A(vec2 q){return vec2(q.x/R.x,1.-q.y/R.y);}
vec2 hl(vec2 q){return vec2(texture(N,q).r,texture(N,q.yx+vec2(.37,.71)).r)-.5;}
`;
const VPENUH=GLSL+`out vec2 P;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1);P=q*R;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0,1);}`;
let gl,C,SK=1,__f32,__P={},__buf={},__fb={},__n;
const program=(v,f)=>{const g=gl.createProgram();for(const [j,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(j);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h)+'\n'+s.split('\n').map((x,i)=>i+1+' '+x).join('\n').slice(0,3000));gl.attachShader(g,h)}
  gl.linkProgram(g);if(!gl.getProgramParameter(g,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(g));const u={};for(let i=0;i<gl.getProgramParameter(g,gl.ACTIVE_UNIFORMS);i++){const a=gl.getActiveUniform(g,i);u[a.name.replace('[0]','')]={l:gl.getUniformLocation(g,a.name),t:a.type,n:a.size}}return {g,u}};
const pakai=(P,o)=>{gl.useProgram(P.g);let k=0;o={R:[W,H],N:__n,...o};for(const n in P.u){const {l,t,n:z}=P.u[n],v=o[n];if(v==null)continue;
  if(t==gl.SAMPLER_2D){gl.activeTexture(gl.TEXTURE0+k);gl.bindTexture(gl.TEXTURE_2D,v);gl.uniform1i(l,k++)}
  else if(t==gl.FLOAT)z>1?gl.uniform1fv(l,v):gl.uniform1f(l,v);else if(t==gl.FLOAT_VEC2)gl.uniform2fv(l,v);else if(t==gl.FLOAT_VEC3)gl.uniform3fv(l,v);else gl.uniform4fv(l,v)}};
const penuh=()=>{gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
const kanvas=(nama,n=1)=>{if(__fb[nama])return __fb[nama];const f=gl.createFramebuffer(),x=[];gl.bindFramebuffer(gl.FRAMEBUFFER,f);for(let i=0;i<n;i++){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,nama=='medan'&&__f32?gl.RGBA32F:gl.RGBA16F,C.width,C.height);for(const q of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,q,gl.LINEAR);for(const q of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,q,gl.CLAMP_TO_EDGE);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,t,0);x.push(t)}
  gl.drawBuffers(x.map((_,i)=>gl.COLOR_ATTACHMENT0+i));return __fb[nama]={f,x}};
const ke=(nama,n)=>{const k=nama?kanvas(nama,n):{f:null};gl.bindFramebuffer(gl.FRAMEBUFFER,k.f);gl.viewport(0,0,C.width,C.height);return k};
const campurMode=m=>{if(!m)return gl.disable(gl.BLEND);gl.enable(gl.BLEND);if(m=='kali')return gl.blendFunc(gl.DST_COLOR,gl.ZERO);m=='tambah'?gl.blendFunc(gl.ONE,gl.ONE):gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)};

// Derau ubin 512: R lembut, G sedang, B serat kayu, A bintik kertas
const derau=()=>{const n=512,d=new Float32Array(n*n*4),ok=(fx,fy,s)=>{const g=new Float32Array(fx*fy).map((_,i)=>rand(i*1.37+s*911.7));return (x,y)=>{x*=fx/n;y*=fy/n;const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,q=u*u*u*(u*(u*6-15)+10),w=v*v*v*(v*(v*6-15)+10),G=(i,j)=>g[(j%fy)*fx+i%fx];return mix(mix(G(a,b),G(a+1,b),q),mix(G(a,b+1),G(a+1,b+1),q),w)}};
  const f=(l)=>(x,y)=>l.reduce((s,[k,a])=>s+k(x,y)*a,0)/l.reduce((s,[,a])=>s+a,0);
  const r=f([[ok(4,4,1),1],[ok(8,8,2),.5],[ok(16,16,3),.22]]),g=f([[ok(8,8,4),1],[ok(17,17,5),.6],[ok(37,37,6),.4],[ok(80,80,7),.2]]),b=f([[ok(3,64,8),1],[ok(5,150,9),.9],[ok(11,256,10),.6]]),a=f([[ok(128,128,11),.6],[ok(256,256,12),.8],[ok(512,512,13),1],[ok(40,220,14),.5]]);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)d.set([r(x,y),g(x,y),b(x,y),a(x,y)],(y*n+x)*4);
  __n=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,__n);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,n,n,0,gl.RGBA,gl.FLOAT,d);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)};

const nyala=()=>{
  C=new OffscreenCanvas(W,H);gl=C.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true});if(!gl)throw Error('WebGL2 tidak ada');
  if(!gl.getExtension('EXT_color_buffer_float'))throw Error('kanvas float tidak ada');__f32=gl.getExtension('OES_texture_float_linear')&&gl.getExtension('EXT_float_blend');derau();gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);

  // Langit bokashi, kabut, dan garis arus samar di kertas
  __P.langit=program(VPENUH,GLSL+`in vec2 P;out vec4 o;uniform vec3 a,b,c;uniform float t,m,kabut,arus;uniform vec2 G;
  void main(){vec2 q=P+G;float y=q.y/R.y+(nz(q/vec2(2600.,1500.)).r-.5)*.16;
    vec3 k=mix(a,b,smoothstep(-.02,m,y));k=mix(k,c,smoothstep(m-.08,m+.34,y));
    float n=nz(q/vec2(1900.,560.)+vec2(-t*.006,0)).r*.62+nz(q/vec2(1100.,300.)+vec2(-t*.011,.3)).r*.38;
    float d=smoothstep(.5,.66,n+.10*sin(q.y*.006+1.)*kabut);k=mix(k,vec3(1.,.985,.94),d*.55*kabut);
    float l=nz(q/2300.+hl(q/1900.+.4)*.42+vec2(t*.004,-t*.003)).r*20.;float w=fwidth(l);l=abs(fract(l)-.5);k=mix(k,vec3(.35,.62,.70),smoothstep(w*1.6,w*.2,l)*.20*arus);
    o=vec4(k,1);}`);
  // Matahari cetak: tepi tak sempurna, pigmen tidak rata, pendar
  __P.surya=program(VPENUH,GLSL+`in vec2 P;out vec4 o;uniform vec2 C;uniform float r,g,t,al,serat;uniform vec3 w0,w1;
  void main(){vec2 d=P-C;float L=length(d),b=atan(d.y,d.x);float e=r*(1.+.012*(nz(vec2(b*.5+.3,.2)).g-.5)*2.);
    float s=smoothstep(e+1.,e-1.,L);vec3 k=mix(w0,w1,smoothstep(-.9,1.,d.y/max(r,1.)+(nz(P/700.).r-.5)*.5));
    k*=mix(1.,.94+.14*nz(P/vec2(900.,260.)).b,serat);float h=exp(-max(L-r,0.)/(r*.62+1.))*g*(.9+.1*sin(t*1.3));
    vec3 hc=mix(w1,vec3(1.,.86,.62),.55);float ha=h*.62;float A=max(s,ha);o=vec4(mix(hc,k,s)*A,A)*al;}`);
  // Pita air: d=(s,k,panjang px,tebal px)
  __P.pita=program(GLSL+`layout(location=0)in vec2 p;layout(location=1)in vec4 e;out vec4 d;out vec2 P;void main(){d=e;P=p;gl_Position=vec4(p.x/R.x*2.-1.,1.-p.y/R.y*2.,0,1);}`,
  GLSL+`in vec4 d;in vec2 P;out vec4 o;uniform float t,laju,M,bibit,al,w0,w1,lintang,renda;uniform vec3 c0,c1,c2,c3,ink;
  void main(){float T=max(d.w,1.),k=d.y,u=d.z/1000.-t*laju;
    float wr=(nz(vec2(u*.42+bibit,k*.45+bibit*.37)).r-.5)*.34+(nz(vec2(u*1.3+bibit,k*1.3)).r-.5)*.07;
    float a=(k+wr*lintang)*M,fw=max(fwidth(a),1e-4),i=floor(a),f=a-i;
    vec3 K=mix(c0,c1,smoothstep(.0,.95,k+wr*.6));K=mix(K,c1,.35*smoothstep(.35,.75,nz(vec2(u*.5,k*.8+bibit)).r));
    float n1=mix(nz(vec2(u*1.15+i*.317,i*.173+bibit)).r+.05,nz(vec2(u*.62+i*.31,i*.17)).g,.22),n2=mix(nz(vec2(u*1.5+i*.53+.4,i*.291+bibit)).r+.05,nz(vec2(u*.8+i*.5,i*.29)).g,.22),n3=nz(vec2(u*2.1+i*.71,i*.417+bibit)).r+.05;
    float s1=(n1-.33)*2.3,s2=(n2-.43)*1.9,s3=(n3-.53)*1.3;
    float g1=smoothstep(s1+fw*1.4,s1-fw*1.4,abs(f-.42)*2.)*smoothstep(0.,fw*2.,s1);
    float g2=smoothstep(s2+fw*1.4,s2-fw*1.4,abs(f-.86)*2.*1.6)*smoothstep(0.,fw*2.,s2);
    float g3=smoothstep(s3+fw*1.4,s3-fw*1.4,abs(f-.12)*2.*2.4)*smoothstep(0.,fw*2.,s3);
    float pd=smoothstep(.9,.3,fw);K=mix(K,c2,g1*.92*pd+(1.-pd)*.45);K=mix(K,c3,g2*.85*pd);K=mix(K,vec3(.97,.985,.95),g3*.8*pd);
    if(renda>0.){vec2 q=vec2(u*3.2,k*T/330.);vec2 wq=(nz(q*.35).rg-.5)*.9;float v=abs(nz(q*.42+wq*.35).r-.5)*2.+abs(nz(q*.9+wq*.2+.5).g-.5)*.7;float z=smoothstep(.0,.6,renda*smoothstep(.45,.95,d.x)*smoothstep(.1,.8,k));K=mix(K,vec3(.96,.985,.95),smoothstep(.17*z+.02,.17*z-.02,v)*step(.01,z)*.92);}
    K*=.955+.09*nz(vec2(u*.9,k*T/240.)).b;
    float q0=k*T,q1=(1.-k)*T,e0=w0*(.45+1.1*nz(vec2(u*1.1,.31+bibit)).g),e1=w1*(.45+1.1*nz(vec2(u*1.3,.77+bibit)).g);
    float b0=smoothstep(-.8,.8,q0),b1=smoothstep(-.8,.8,q1),t0=w0>0.?smoothstep(e0+.9,e0-.9,q0):0.,t1=w1>0.?smoothstep(e1+.9,e1-.9,q1):0.;
    K=mix(K,ink,max(t0,t1));float O=min(w0>0.?b0:1.,w1>0.?b1:1.)*al;o=vec4(K*O,O);}`);
  // Bola medan: jumlah eksponensial menghasilkan jarak halus
  __P.bola=program(GLSL+`layout(location=0)in vec4 b;layout(location=1)in vec4 c;out vec2 P;flat out vec4 B,C;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;B=b;C=c;P=b.xy+q*(b.z+4.6*b.w);gl_Position=vec4(P.x/R.x*2.-1.,1.-P.y/R.y*2.,0,1);}`,
  GLSL+`in vec2 P;flat in vec4 B,C;layout(location=0)out vec4 o0;layout(location=1)out vec4 o1;void main(){vec2 v=P-B.xy;float g=min(exp((B.z-length(v))/B.w),3000.)-.01;if(g<=0.)discard;o0=vec4(g,g*v/B.z,g*C.w);o1=vec4(g*C.rgb,g*B.w);}`);
  // Busa/kolam dari medan bola
  __P.busa=program(VPENUH,GLSL+`in vec2 P;out vec4 o;uniform sampler2D F0,F1;uniform float SK,t,lw,goyah,al,kolam,riak;uniform vec3 putih,teduh,tua,ink;uniform vec2 L,geser;uniform vec4 pusar;
  void main(){vec2 q=P-geser;if(pusar.w!=0.){vec2 v=q-pusar.xy;float r=length(v),b=pusar.w*exp(-r*r/(pusar.z*pusar.z));float s=sin(b),c=cos(b);q=pusar.xy+mat2(c,-s,s,c)*v;}
    q+=hl(P/900.+vec2(t*.013,t*.009))*goyah*2.6+hl(P/430.-vec2(t*.02,0))*goyah*.9;
    vec4 a=texture(F0,A(q)),b=texture(F1,A(q));if(a.x<.0017)discard;float K=b.a/a.x,sd=-K*log(a.x);
    float gr=clamp(length(vec2(dFdx(sd),dFdy(sd)))*SK,.45,2.5);float px=sd/gr;if(px>3.)discard;
    float w=lw*(.35+1.25*nz(P/560.+vec2(-t*.02,.2)).r)*smoothstep(1.,13.,K)+.8*step(.01,lw);
    vec2 n=a.yz/max(a.x,1e-5);float s=dot(n,L)+(nz(P/360.).r-.5)*.42;
    vec3 k;float isi=smoothstep(1.,-1.,px);
    if(kolam>.5){vec3 c=b.rgb/max(a.x,1e-5);float m=nz(q/760.+.1).r;k=c*(.93+.16*m);k=mix(k,c*.74,exp(min(px,0.)/17.)*.75);k=mix(k,vec3(1.,.99,.95),smoothstep(.1,.95,s)*.28);
      float z=-sd,rr=z/riak-.1+(nz(q/900.+.3).r-.5)*.5,i=floor(rr),ln=abs(fract(rr)-.5)*riak;float ph=nz(q/620.+vec2(t*.035+i*.21,i*.37)).r;float tb=(.7+3.2*ph)*smoothstep(.30,.50,ph);k=mix(k,mix(c*.55,ink,.35),smoothstep(tb+.8,tb-.8,ln)*step(.4,ph+.12)*smoothstep(riak*2.5,riak*1.9,z)*(.72-.2*i));
    }else{float fs=fwidth(s)+.012;float s1=smoothstep(-.08+fs,-.08-fs,s),s2=smoothstep(-.52+fs,-.52-fs,s);k=mix(putih,teduh,s1*smoothstep(0.,9.,-px-w));k=mix(k,tua,s2*smoothstep(0.,7.,-px-w)*.9);
      float u=smoothstep(2.1,.9,abs(s+.08)/max(fwidth(s),.002))*smoothstep(.46,.6,nz(P/520.+.6).r);k=mix(k,mix(tua,ink,.55),u*.8*smoothstep(8.,20.,-px)*smoothstep(.075,.035,fwidth(s)));}
    k=mix(k,ink,smoothstep(w+.9,w-.9,-px)*step(.01,lw));o=vec4(k*isi,isi)*al;}`);
  // Gambar 2D; buka 0..1 = tinta meresap, tutup 0..1 = larut
  __P.tempel=program(GLSL+`uniform vec4 m;uniform vec2 q0,z;out vec2 U,P;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1);U=q;vec2 v=(q-.5)*z;P=q0+vec2(m.x*v.x+m.z*v.y,m.y*v.x+m.w*v.y);gl_Position=vec4(P.x/R.x*2.-1.,1.-P.y/R.y*2.,0,1);}`,
  GLSL+`in vec2 U,P;out vec4 o;uniform sampler2D G;uniform float al,buka,tutup,cap;uniform vec2 z;
  void main(){vec2 u=vec2(U.x,1.-U.y);vec2 px=U*z;float n=nz(px/210.).g*.65+nz(px/70.).g*.35,ur=U.y*.5+U.x*.5;
    float b=buka*1.75-ur*1.05-n*.5+.02;float tb=smoothstep(0.,.16,b);vec2 s=(nz(px/90.).gr-.5)*(1.-smoothstep(0.,.42,b))*26./z;
    if(tutup>0.)s+=vec2((nz(px/160.+3.).g-.5)*60.,tutup*70.)*tutup/z;
    vec4 c=textureLod(G,u+s,(1.-smoothstep(0.,.3,b))*3.2+tutup*3.);c*=tb;c*=smoothstep(1.,.55,tutup*1.5-n*.5+.05);
    if(cap>0.){float w=nz(px/55.+.3).g*.6+nz(px/18.).g*.4;c*=smoothstep(.27,.37,w+.10*(1.-cap)); }
    o=c*al;}`);
  // Cetak akhir: goyangan pahat, pigmen, serat kayu, kertas
  __P.cetak=program(VPENUH,GLSL+`in vec2 P;out vec4 o;uniform sampler2D S;uniform float t;
  void main(){vec2 g=hl(P/420.)*4.2+hl(P/150.)*1.2;vec3 c=texture(S,A(P+g)).rgb;c.r=mix(c.r,texture(S,A(P+g+vec2(1.5,-.9))).r,.6);
    float l=dot(c,vec3(.3,.59,.11));float y=nz(P/vec2(1500.,620.)+vec2(0,(nz(P/900.).r-.5)*.16)).b,f=nz(P/410.).a,m=nz(P/640.+.2).g;
    c*=1.+(y-.5)*.17*smoothstep(1.02,.55,l)+(y-.5)*.055;c+=(m-.5)*.05;c*=1.+(f-.5)*.13;
    float sp=smoothstep(.80,.9,nz(P/300.+.7).a);c=mix(c,vec3(.96,.93,.85),sp*.35*smoothstep(.75,.3,l));
    vec2 v=P/R-.5;c*=1.-.30*pow(dot(v,v)*1.55,1.6);c=mix(c,c*vec3(1.02,.995,.95),.6);
    o=vec4(clamp(c,0.,1.)+(nz(P/97.+fract(t*7.13)).a-.5)*.008,1);}`);
  // Kamera dan titik terang: adegan diperbesar dari titik m.xy, sekeliling f.xy meredup. Teks belum ikut
  __P.bidik=program(VPENUH,GLSL+`in vec2 P;out vec4 o;uniform sampler2D S;uniform vec3 m;uniform vec4 f;uniform float g;
vec3 tajam(vec2 q){vec2 s=vec2(textureSize(S,0)),u=A(q)*s-.5,i=floor(u),v=u-i,a=v*(-.5+v*(1.-.5*v)),b=1.+v*v*(-2.5+1.5*v),c=v*(.5+v*(2.-1.5*v)),d=v*v*(-.5+.5*v),bc=b+c;vec2 x0=(i-.5)/s,x1=(i+.5+c/bc)/s,x3=(i+2.5)/s;
  vec4 r=vec4(texture(S,x1).rgb,1)*bc.x*bc.y+vec4(texture(S,vec2(x1.x,x0.y)).rgb,1)*bc.x*a.y+vec4(texture(S,vec2(x1.x,x3.y)).rgb,1)*bc.x*d.y+vec4(texture(S,vec2(x0.x,x1.y)).rgb,1)*a.x*bc.y+vec4(texture(S,vec2(x3.x,x1.y)).rgb,1)*d.x*bc.y;return max(r.rgb/r.a,0.);}
void main(){vec2 q=m.xy+(P-m.xy)/m.z;vec3 c=m.z>1.001?tajam(q):texture(S,A(P)).rgb;float d=length((q-f.xy)*vec2(1.,.86))/max(f.z,1.);c*=1.-f.w*smoothstep(.85,2.7,d)+g*f.w*(1.-smoothstep(0.,1.1,d));o=vec4(c,1);}`);
  __P.salin=program(VPENUH,GLSL+`in vec2 P;out vec4 o;uniform sampler2D S;uniform float w;void main(){o=texture(S,A(P))*w;}`);
};
// Lengkung halus (B-spline) lalu dibagi rata menurut panjang
const lengkung=(v,n)=>{const q=[v[0],v[0],...v,v[v.length-1],v[v.length-1]],a=[];for(let i=0;i+3<q.length;i++)for(let j=0;j<16;j++){const t=j/16,u=t*t,w=u*t,c=[(1-3*t+3*u-w)/6,(4-6*u+3*w)/6,(1+3*t+3*u-3*w)/6,w/6];a.push([0,1].map(m=>c.reduce((s,k,z)=>s+k*q[i+z][m],0)))}a.push(v[v.length-1]);
  const l=[0];for(let i=1;i<a.length;i++)l.push(l[i-1]+Math.hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1]));const T=l[l.length-1],r=[];let j=0;for(let i=0;i<n;i++){const s=T*i/(n-1);while(j<a.length-2&&l[j+1]<s)j++;const k=jp((s-l[j])/((l[j+1]-l[j])||1));r.push([mix(a[j][0],a[j+1][0],k),mix(a[j][1],a[j+1][1],k)])}r.T=T;return r};
const mesh=(nama,att)=>{let b=__buf[nama];if(!b){b=__buf[nama]={v:gl.createVertexArray(),b:gl.createBuffer()};gl.bindVertexArray(b.v);gl.bindBuffer(gl.ARRAY_BUFFER,b.b);att()}return b};
// a,b: dua tepi dengan jumlah titik sama
const pita=(a,b,o)=>{const n=a.length,m=14,d=[];let L=0;const V=(i,k)=>{const x=mix(a[i][0],b[i][0],k),y=mix(a[i][1],b[i][1],k);return [x,y,i/(n-1),k,a[i].L,a[i].T]};
  for(let i=0;i<n;i++){if(i)L+=Math.hypot((a[i][0]+b[i][0]-a[i-1][0]-b[i-1][0])/2,(a[i][1]+b[i][1]-a[i-1][1]-b[i-1][1])/2);a[i].L=L+(o.geser||0);a[i].T=Math.hypot(a[i][0]-b[i][0],a[i][1]-b[i][1])}
  for(let i=0;i<n-1;i++)for(let j=0;j<m;j++){const k=j/m,l=(j+1)/m,[A,B,C,D]=[V(i,k),V(i,l),V(i+1,k),V(i+1,l)];d.push(...A,...B,...C,...B,...D,...C)}
  const q=mesh('pita',()=>{gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,24,8)});
  campurMode(o.mode||'lapis');pakai(o.prog||__P.pita,{laju:.12,M:9,bibit:0,al:1,w0:5,w1:5,lintang:1,renda:0,c0:hex('#5fb3cf'),c1:hex('#1d6599'),c2:hex('#123f78'),c3:hex('#a8dde8'),ink:hex(RP.tinta||'#0d2c5c'),...o});
  gl.bindVertexArray(q.v);gl.bindBuffer(gl.ARRAY_BUFFER,q.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,d.length/6)};
// v: daftar [x,y,r,warna?,K?]
// Gunting: hanya daerah yang terisi buih yang dihitung kartu grafis
const gunting=(a,b,c,d)=>{const z=C.width/W,x=Math.max(0,Math.floor(a*z)),y=Math.max(0,Math.floor((H-d)*z));gl.scissor(x,y,Math.max(0,Math.min(C.width,Math.ceil(c*z))-x),Math.max(0,Math.min(C.height,Math.ceil((H-b)*z))-y))};
const busa=(v,tujuan,o={})=>{const d=[],q4=[1e9,1e9,-1e9,-1e9];for(const [x,y,r,c,K] of v)if(r>.6&&x>-r*2-90&&x<W+r*2+90&&y>-r*2-90&&y<H+r*2+90){const k=K||jp(r*.165,1.4,34),j=r+4.6*k;d.push(x,y,r,k,...(c||[1,1,1]),(x*.7+y)%97);q4[0]=Math.min(q4[0],x-j);q4[1]=Math.min(q4[1],y-j);q4[2]=Math.max(q4[2],x+j);q4[3]=Math.max(q4[3],y+j)}if(!d.length)return;
  const m=(o.goyah??13)*2+6,luas=n=>o.pusar?.[3]?gunting(0,0,W,H):gunting(q4[0]-n,q4[1]-n,q4[2]+n,q4[3]+n);
  const f=kanvas('medan',2),susun=g=>{ke(tujuan);gl.enable(gl.SCISSOR_TEST);luas(m+(g?60:0));campurMode('lapis');pakai(__P.busa,{SK,F0:f.x[0],F1:f.x[1],lw:5,goyah:13,al:1,kolam:0,geser:g||[0,0],riak:30,L:[-.55,-.83],pusar:[0,0,1,0],putih:hex(RP.buih?.[0]||'#fcfbf3'),teduh:hex(RP.buih?.[1]||'#c3e7ea'),tua:hex(RP.buih?.[2]||'#7fc1d6'),ink:hex(RP.tinta||'#12386c'),...o});penuh();gl.disable(gl.SCISSOR_TEST)};
  ke('medan',2);gl.enable(gl.SCISSOR_TEST);luas(m*2+(o.tunda?120:0));gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);campurMode('tambah');pakai(__P.bola,{});
  const q=mesh('bola',()=>{for(const i of [0,1]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,32,i*16);gl.vertexAttribDivisor(i,1)}});
  gl.bindVertexArray(q.v);gl.bindBuffer(gl.ARRAY_BUFFER,q.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.DYNAMIC_DRAW);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,d.length/8);
  gl.disable(gl.SCISSOR_TEST);if(o.tunda)return susun;susun()};
// Gambar 2D sebagai tekstur. nama tetap = dipakai ulang
const __tx={};
const gambar=(nama,w,h,fn,baru)=>{let g=__tx[nama];if(g&&!baru)return g;if(!g){const c=new OffscreenCanvas(w,h);g=__tx[nama]={c,x:c.getContext('2d'),t:gl.createTexture(),w,h}}
  g.x.reset();fn(g.x,w,h);gl.bindTexture(gl.TEXTURE_2D,g.t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,g.c);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const q of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,q,gl.CLAMP_TO_EDGE);return g};
const tempel=(g,x,y,o={})=>{const r=(o.r||0)*Math.PI/180,z=o.z??1,c=Math.cos(r)*z,s=Math.sin(r)*z;campurMode('lapis');pakai(__P.tempel,{al:1,buka:2,tutup:0,cap:0,...o,G:g.t,q0:[x,y],z:[g.w,g.h],m:[c,s,-s,c]});gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
// Garis kuas: tebal-tipis seperti pahatan, di kanvas 2D
const kuasX=(x,v,w,c,o={})=>{const a=lengkung(v,o.n||48),n=a.length,L=[],R=[],b=o.bibit||v[0][0]*.013+v[0][1]*.007;for(let i=0;i<n;i++){const u=i/(n-1),q=a[Math.max(0,i-1)],e=a[Math.min(n-1,i+1)],h=Math.hypot(e[0]-q[0],e[1]-q[1])||1,nx=-(e[1]-q[1])/h,ny=(e[0]-q[0])/h,T=w*.5*(o.tebal?o.tebal(u):(.22+.78*Math.sin(Math.PI*Math.min(1,u*1.02+.02))**.55))*(1+.28*der(u*7+b,b));L.push([a[i][0]+nx*T,a[i][1]+ny*T]);R.unshift([a[i][0]-nx*T,a[i][1]-ny*T])}
  x.fillStyle=c;x.beginPath();[...L,...R].forEach(([u,v],i)=>i?x.lineTo(u,v):x.moveTo(u,v));x.closePath();x.fill()};
const bidangX=(x,v,c,tutup=true)=>{const a=lengkung(tutup?[...v,v[0]]:v,160);x.beginPath();a.forEach(([u,w],i)=>i?x.lineTo(u,w):x.moveTo(u,w));x.closePath();if(c){x.fillStyle=c;x.fill()}return a};

// ---------- Alat untuk model ----------
let T='adegan',antre=[],jarak=0,wadah=0,urut=0;const tempat=new Map();
const layar=()=>W>H?'lebar':W==H?'kotak':'tegak';
const K3=(o,n)=>{const r={...o};for(const k of n)if(typeof r[k]=='string')r[k]=hex(r[k]);return r};
const langit=(o={})=>{campurMode();o={...RP.langit,...o};if(RP.latar)return RP.latar(o);if(RP.cetak=='kelir')return kelir(o);const t=o.t||0;if(__P.basah&&RP.cetak=='catair'){pakai(__P.basah,{t,m:o.batas??.46,buka:o.buka??1,tepi:-60,k:o.pekat??.9,kertas:hex(RP.kertas),a:hex(o.atas||warna('#a9d3d6')),b:hex(o.tengah||'#e6ecdc'),c:hex(o.bawah||'#f6d9bd')});return penuh()}pakai(__P.langit,{G:[0,0],t,kabut:o.kabut??.9,arus:o.arus??0,m:o.batas??.46,a:hex(o.atas||warna('#8ccbd6')),b:hex(o.tengah||'#e8ecd8'),c:hex(o.bawah||'#f6d3ae')});penuh()};
const surya=(x,y,r,o={})=>{if(RP.mentari)return RP.mentari(x,y,r,o);if(!(r>.5))return;campurMode('lapis');pakai(__P.surya,K3({C:[x,y],r,g:1,t:0,al:1,serat:RP.cetak?0:1,w0:RP.surya?.[0]||'#cf3f33',w1:RP.surya?.[1]||'#ee7a4c',...o},['w0','w1']));penuh()};
// Titik dengan unsur ketiga 1 menjadi sudut tajam
const titik=v=>v.flatMap(([x,y,s])=>s?[[x,y],[x,y],[x,y]]:[[x,y]]);
const keliling=(v,n=180)=>{const q=titik(v),m=q.length,a=[];for(let i=0;i<m;i++)for(let j=0;j<10;j++){const t=j/10,u=t*t,w=u*t,c=[(1-3*t+3*u-w)/6,(4-6*u+3*w)/6,(1+3*t+3*u-3*w)/6,w/6];a.push([0,1].map(k=>c.reduce((s,f,z)=>s+f*q[(i+z)%m][k],0)))}return a};
const jalur=(a,dx=0,dy=0)=>{const q=new Path2D();a.forEach(([x,y],i)=>i?q.lineTo(x+dx,y+dy):q.moveTo(x+dx,y+dy));q.closePath();return q};
// Bentuk tertutup luwes: gradasi, sisi gelap, sisi terang, kontur tinta tebal-tipis
const bidang=(v,c,o={})=>{if(RP.bidang)return BIDANG[RP.bidang](v,c,o);const a=keliling(v),q=jalur(a),xs=a.map(u=>u[0]),ys=a.map(u=>u[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),u=Math.min(x1-x0,y1-y0);
  X.save();if(c){const hx=/^#/.test(c),g=X.createLinearGradient(0,y0,0,y1);if(hx){g.addColorStop(0,campur(c,'#ffffff',.16));g.addColorStop(.5,c);g.addColorStop(1,campur(c,RP.teduh||'#1c2c55',.20));X.fillStyle=g}else X.fillStyle=c;X.fill(q);
    if(o.bayang!==0&&u>14){X.clip(q);const k=jp(u*.11,3,38),luar=new Path2D();luar.rect(x0-60,y0-60,x1-x0+120,y1-y0+120);
      const gl2=new Path2D(luar);gl2.addPath(jalur(a,-k*.75,-k));X.fillStyle=o.gelap||(hx?campur(c,RP.teduh||'#12264f',.42):'rgba(18,38,79,.35)');X.globalAlpha*=.62;X.fill(gl2,'evenodd');
      const tr=new Path2D(luar);tr.addPath(jalur(a,k*.42,k*.5));X.fillStyle=o.terang||(hx?campur(c,'#fffaf0',.62):'rgba(255,250,240,.6)');X.globalAlpha=1;X.globalAlpha*=.75;X.fill(tr,'evenodd');
      if(o.serat)for(let i=0;i<o.serat;i++){const px=x0+rand(i+x0)*(x1-x0),py=y0+rand(i+31)*(y1-y0),l=u*(.2+.5*rand(i+7));kuasX(X,[[px,py],[px+l*.5,py+l*.05],[px+l,py-l*.02]],2+u*.012,i%3?'rgba(16,36,76,.26)':'rgba(255,250,236,.42)')}}}
  X.restore();const w=o.tinta??6;if(w>0){const b=[...a,a[0]].filter((_,i)=>i%2==0||a.length<60);kuasX(X,b,w,o.garis||TINTA,{n:Math.min(320,80+b.length),tebal:u=>.72+.42*Math.sin(u*12.566+x0)})}return q};
const kuas=(v,w=6,c=TINTA,o={})=>c=='lubang'?kuasLubang(v,w,o):RP.kuas?RP.kuas(v,w,c,o):kuasX(X,titik(v),w,c,{n:Math.min(160,24+v.length*14),...o});
// Gambar 2D buatan model di kanvas kecil w×h, pusatnya (0,0). Semua alat Canvas 2D dipakai di dalam fn
const alat2d=(g,q,fn)=>{const lama=X;X=g.x;wadah++;try{X.save();X.translate(g.w/2,g.h/2);X.scale(q,q);X.lineCap=X.lineJoin='round';fn();X.restore()}finally{X=lama;wadah--}};
const buang=k=>{const g=tempat.get(k);gl.deleteTexture(g.t);tempat.delete(k)};
const wadahBaru=(k,w,h)=>{let g=tempat.get(k);if(g&&(g.w!=w||g.h!=h)){buang(k);g=0}if(!g){const c=new OffscreenCanvas(w,h);g={c,x:c.getContext('2d'),t:gl.createTexture(),w,h};tempat.set(k,g)}else{tempat.delete(k);tempat.set(k,g)}if(tempat.size>90)for(const x of tempat.keys()){if(tempat.size<=70)break;if(x!=k)buang(x)}return g};
const naikkan=g=>{gl.bindTexture(gl.TEXTURE_2D,g.t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,g.c);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const q of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,q,gl.CLAMP_TO_EDGE);return g};
const benda=(w,h,fn,x,y,o={})=>{if(wadah)return fn();const z=o.z??1,al=o.a??1;if(al<=0||z<=0)return;const q=jp(z,.5,2)*(SK<1?.6:1),cw=Math.ceil(Math.min(w,2400)*q),ch=Math.ceil(Math.min(h,2400)*q),k=o.tetap?'t'+o.tetap:'u'+urut++;
  let g=tempat.get(k);if(!(o.tetap&&g&&g.w==cw&&g.h==ch)){g=wadahBaru(k,cw,ch);g.x.reset();alat2d(g,q,fn);naikkan(g)}else{tempat.delete(k);tempat.set(k,g)}
  (RP.tempel||tempel)(g,x,y,{z:z/q,r:o.r||0,al,...(RP.tempel&&{tinggi:o.tinggi,gx:o.gx,gelap:o.gelap,halus:o.halus}),...(o.buka!=null&&{buka:o.buka*2}),...(o.tutup!=null&&{tutup:o.tutup}),...(o.cap&&{cap:o.cap})})};
const tiru=(nama,buatan)=>{const g=__tx[nama]||buatan();return g};
// ---------- Benda jadi ----------
const gFuji=()=>gambar('fuji',1500,640,(x,w,h)=>{
  const L=[[20,600],[230,540],[430,430],[560,310],[640,190],[690,110],[712,84]],R=[[800,88],[826,122],[880,205],[960,322],[1080,430],[1270,535],[1480,600]];
  const pc=[[712,84],[730,94],[745,82],[762,93],[780,80],[800,88]];
  const tepi=[...lengkung(L,90),...lengkung(pc,30),...lengkung(R,90)];
  x.beginPath();tepi.forEach(([a,b],i)=>i?x.lineTo(a,b+der(i*.35,3)*1.5):x.moveTo(a,b));x.lineTo(1480,640);x.lineTo(20,640);x.closePath();
  const g=x.createLinearGradient(0,80,0,620);g.addColorStop(0,'#2b6c9f');g.addColorStop(.45,'#4c93ba');g.addColorStop(1,'#9fd0d6');x.fillStyle=g;x.fill();
  x.save();x.clip();
  // guratan lereng
  for(let i=0;i<46;i++){const u=rand(i+40)*2-1,y=200+rand(i+90)*330,c=755+u*(y-70)*1.15,l=50+rand(i+7)*120;kuasX(x,[[c,y],[c+u*l*.35,y+l*.4],[c+u*l*.95,y+l]],3+rand(i)*6,rand(i+3)>.45?'rgba(24,78,128,.55)':'rgba(190,228,232,.6)')}
  // salju menetes
  const s=[[640,60],[860,60]],n=15,b=[];for(let i=0;i<=n;i++){const u=i/n,c=mix(560,975,u),top=196+Math.abs(u-.5)*130;b.push([c,top+(i%2?-34-rand(i)*26:40+rand(i+8)*95)])}
  x.beginPath();const sn=lengkung([[500,40],[540,300],...b,[1000,300],[1010,40]],260);sn.forEach(([a,c],i)=>i?x.lineTo(a,c):x.moveTo(a,c));x.closePath();x.fillStyle='#fbfaf2';x.fill();
  x.save();x.clip();for(let i=0;i<26;i++){const u=rand(i+140)*1.5+.1,y=110+rand(i+190)*150,c=760+u*(y-60)*.62;kuasX(x,[[c,y],[c+u*14,y+28],[c+u*40,y+62]],4+rand(i)*9,'rgba(150,206,222,.75)')}x.restore();
  kuasX(x,sn.slice(30,232).filter((_,i)=>i%6==0),4.5,'rgba(18,60,110,.75)',{n:260,tebal:()=>.8});
  x.restore();
  kuasX(x,L,8,TINTA,{n:150,tebal:u=>.35+.7*u});kuasX(x,pc,7,TINTA,{n:50,tebal:()=>.9});kuasX(x,R,8,TINTA,{n:150,tebal:u=>1.05-.75*u});
  x.globalCompositeOperation='destination-out';const m=x.createLinearGradient(0,430,0,628);m.addColorStop(0,'rgba(0,0,0,0)');m.addColorStop(1,'#000');x.fillStyle=m;x.fillRect(0,430,w,220);
});
const gPerahu=(t,dayung=1)=>gambar('perahu',1080,640,x=>{
  x.translate(540,400);const f=t*2*Math.PI/1.9;
  const orang=(a,i)=>{const q=f-i*.16,c=.30+.30*Math.sin(q)*dayung,bx=a+Math.sin(c)*98,by=-34-Math.cos(c)*98,hx=bx+64+10*Math.sin(q),hy=by+46-8*Math.cos(q),w=[['#1f4e86','#3f7fb2'],['#c95a40','#e58a6a'],['#2f6f9f','#63a6c6'],['#23477c','#4a83b4']][i];
    // punggung melengkung dan lipatan kain
    const b=[[a-40,-18],[a-40,-18],[a-44,-58],[bx-44,by+30],[bx-26,by-10],[bx+6,by-16],[bx+30,by+6],[bx+26,by+40],[a+34,-52],[a+42,-18],[a+42,-18]];
    bidangX(x,b,w[0]);x.save();x.clip();kuasX(x,[[bx-6,by],[bx+2,by+36],[a+6,-20]],15,w[1]);kuasX(x,[[bx-28,by+18],[a-24,-50],[a-20,-10]],7,w[1]);x.restore();
    kuasX(x,[[a-40,-18],[a-46,-58],[bx-46,by+30],[bx-27,by-11],[bx+6,by-17],[bx+30,by+5]],5.5,TINTA,{tebal:()=>.85});kuasX(x,[[bx+30,by+8],[bx+27,by+40],[a+35,-50],[a+42,-18]],4,TINTA);
    // dayung: gagang, pasak, bilah
    const px=a+86,py=-34,dx=px-hx,dy=py-hy,l=Math.hypot(dx,dy),an=Math.cos(q)*20*dayung,ux=px+dx/l*205,uy=py+dy/l*205+an;
    kuasX(x,[[hx-dx/l*16,hy-dy/l*16],[px,py],[mix(px,ux,.7),mix(py,uy,.7)]],10,TINTA,{tebal:()=>1});kuasX(x,[[hx-dx/l*14,hy-dy/l*14],[px,py],[mix(px,ux,.7),mix(py,uy,.7)]],5,'#e6b673',{tebal:()=>1});
    const n=[-dy/l,dx/l],B=[[mix(px,ux,.6),mix(py,uy,.6)],[mix(px,ux,.8)+n[0]*12,mix(py,uy,.8)+n[1]*12],[ux+n[0]*11,uy+n[1]*11],[ux-n[0]*9,uy-n[1]*9],[mix(px,ux,.8)-n[0]*10,mix(py,uy,.8)-n[1]*10]];bidangX(x,B,'#d99a55');kuasX(x,[...B,B[0]],4,TINTA,{tebal:()=>.9});
    // lengan
    kuasX(x,[[bx+4,by+6],[bx+26,by+38],[hx,hy]],27,TINTA,{tebal:u=>1.05-.45*u});kuasX(x,[[bx+4,by+6],[bx+26,by+38],[hx-3,hy-1]],20,w[1],{tebal:u=>1.05-.5*u});bidangX(x,[[hx-9,hy-7],[hx+8,hy-9],[hx+10,hy+7],[hx-7,hy+8]],'#f0cfa6');
    // kepala dan caping
    const kx=bx+16,ky=by-30,r=c*.5;x.save();x.translate(kx,ky);x.rotate(r);bidangX(x,[[-13,-8],[12,-10],[17,6],[6,21],[-11,16]],'#f0cfa6');kuasX(x,[[14,-6],[18,6],[6,22],[-11,17]],3.5,TINTA);
    const cp=[[-47,0],[-47,0],[-24,-20],[-2,-44],[-2,-44],[4,-44],[26,-21],[50,-2],[50,-2],[24,6],[-20,7]];bidangX(x,cp,'#ecd296');x.save();x.clip();for(let j=-4;j<6;j++)kuasX(x,[[1,-44],[j*6,-18],[j*13,8]],2.4,'rgba(140,92,44,.6)');kuasX(x,[[20,-30],[34,-10],[46,4]],13,'rgba(196,142,78,.55)');x.restore();
    kuasX(x,[[-48,1],[-26,-20],[-3,-45],[4,-45],[27,-21],[51,-2]],5,TINTA,{tebal:()=>.9});kuasX(x,[[-48,1],[-18,8],[24,7],[51,-2]],4,TINTA);x.restore()};
  // bagian dalam
  bidangX(x,[[-400,-78],[-400,-78],[-230,-56],[0,-46],[230,-60],[420,-118],[420,-118],[300,-30],[0,0],[-280,-20]],'#7d4a2a');kuasX(x,[[-420,-88],[-230,-58],[0,-47],[230,-61],[430,-125]],4.5,TINTA);
  [-250,-105,40,185].forEach(orang);
  // lambung
  const l=[[-452,-112],[-452,-112],[-452,-112],[-370,-66],[-200,-28],[0,-16],[210,-30],[370,-84],[478,-178],[478,-178],[478,-178],[430,-70],[330,18],[150,58],[-110,60],[-310,22],[-410,-50]];
  const g=x.createLinearGradient(0,-80,0,66);g.addColorStop(0,'#e3a762');g.addColorStop(.55,'#c98344');g.addColorStop(1,'#8d5229');bidangX(x,l,g);x.save();x.clip();
  for(const [k,c,w] of [[14,'rgba(255,224,165,.75)',9],[33,'rgba(96,52,26,.6)',4],[52,'rgba(96,52,26,.5)',4]])kuasX(x,[[-440,-100+k],[-200,-28+k],[0,-16+k],[210,-30+k],[380,-90+k],[470,-160+k]],w,c,{n:90});
  for(let i=0;i<34;i++){const a=-380+rand(i)*760,b=-14+rand(i+50)*60;kuasX(x,[[a,b],[a+30,b+2],[a+70+rand(i+9)*60,b-a*.00012*b]],2.2,'rgba(90,48,22,.35)')}x.restore();
  kuasX(x,[[-456,-114],[-370,-66],[-200,-28],[0,-16],[210,-30],[370,-84],[482,-182]],7,TINTA,{n:90,tebal:()=>.9});kuasX(x,[[482,-182],[432,-70],[330,18],[150,58],[-110,60],[-310,22],[-412,-50],[-456,-114]],8.5,TINTA,{n:110,tebal:u=>.75+.4*Math.sin(u*3)});
},1);
const gBurung=t=>gambar('burung',620,300,x=>{for(const [a,b,z,s] of [[310,90,1,0],[205,140,.84,1],[420,150,.8,2],[110,200,.7,3],[515,215,.66,4]]){x.save();x.translate(a,b+7*Math.sin(t*1.3+s));x.scale(z,z);const k=Math.sin(t*4.6+s*.9),u=k*30,v=Math.sin(t*4.6+s*.9-.75)*46;
  for(const m of [-1,1]){kuasX(x,[[0,2],[m*24,-10-u*.6],[m*52,-6-u*.8-v*.2],[m*82,10-v*.72]],12,TINTA,{tebal:q=>1.1-.95*q});kuasX(x,[[m*2,1],[m*24,-8-u*.6],[m*48,-4-u*.8-v*.2]],6,'#fbfaf2',{tebal:q=>1-.8*q})}
  kuasX(x,[[-20,9],[0,3],[22,0],[38,-5]],9,TINTA,{tebal:q=>.4+Math.sin(q*3.1)*.7});x.restore()}},1);
const fuji=(x,y,z=1,al=1)=>{const g=gFuji();tempel(g,x,y-285*z,{z,al})};
const perahu=(t,x,y,z=1,r=0)=>{const g=gPerahu(t);tempel(g,x,y-18*z,{z,r})};
const burung=(t,x,y,z=.6,al=1)=>{if(al>0){const g=gBurung(t);tempel(g,x,y,{z,al})}};
const kelopak=(t,n=18,c='#f2b8b0')=>{const g=gambar('kelopak'+c,90,90,x=>{x.translate(45,45);const v=[[0,36],[-20,20],[-26,-6],[-12,-30],[-12,-30],[0,-20],[0,-20],[12,-30],[12,-30],[26,-6],[20,20]],a=keliling(v),q=jalur(a),g=x.createLinearGradient(0,-30,0,36);g.addColorStop(0,campur(c,'#ffffff',.55));g.addColorStop(1,c);x.fillStyle=g;x.fill(q);kuasX(x,[...a,a[0]],4,TINTA,{n:120,tebal:()=>.8})});
  for(let i=0;i<n;i++){const l=9+rand(i+3)*6,u=(t/l+rand(i+60))%1,x=W*(1.15-1.35*u)*1+W*.5*(rand(i+90)-.5)+50*Math.sin(t*1.1+i*2),y=-80+(H+160)*((rand(i+20)+u)%1),z=(.35+.6*rand(i+40))*jp(Math.min(u,1-u)*12);campurMode('lapis');const r=t*(1+rand(i))+i*2,c=Math.cos(r)*z,s=Math.sin(r)*z,f=.35+.65*Math.abs(Math.sin(t*1.7+i*1.3));pakai(__P.tempel,{al:1,buka:2,tutup:0,cap:0,G:g.t,q0:[x,y],z:[90,90],m:[c*f,s*f,-s,c]});gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}};
// Cap merah pahatan. huruf: 1-4 aksara atau kata pendek
const cap=(t,a,x,y,z=.5,huruf='生き甲斐')=>{const al=jp((t-a)/.15);if(al<=0)return;antre.push(()=>{const g=gambar('cap'+huruf,300,300,c=>{c.translate(150,150);c.fillStyle=RP.surya?.[0]||'#cb3d2f';c.fill(jalur(keliling([[-118,-112,1],[0,-120],[118,-114,1],[121,0],[114,118,1],[0,114],[-116,119,1],[-120,0]])));c.strokeStyle='#fbf3e2';c.lineWidth=5;c.strokeRect(-95,-95,190,190);c.fillStyle='#fbf3e2';c.textAlign='center';c.textBaseline='middle';const h=[...huruf],lat=/[A-Za-z0-9]/.test(huruf);
    if(lat||h.length>4){let u=110;do{c.font=`800 ${u}px "${F}"`;u-=4}while(c.measureText(huruf).width>170&&u>20);c.fillText(huruf,0,4)}else if(h.length<2){c.font=`800 150px "${F}"`;c.fillText(huruf,0,4)}else if(h.length==2){c.font=`800 92px "${F}"`;h.forEach((v,i)=>c.fillText(v,0,-46+i*92))}else{c.font=`800 88px "${F}"`;h.forEach((v,i)=>c.fillText(v,i<2?45:-45,i%2?46:-44))}});
  const k=p(t,a,a+.27,masuk),e=t-a-.27;tempel(g,x,mix(y-36,y,k),{z:mix(z*2,z,k)*(1+(e>0?.06*Math.exp(-e*9)*Math.sin(e*40):0)),r:mix(-12,-5,k),al,cap:jp((t-a-.15)/.25)||.001})})};
// ---------- Air ----------
const air=(d)=>{if(RP.air){const [u,v]=RP.air,k=i=>hex(campur(warna(u[i]),warna(v[i]),jp(d)));return {c0:k(0),c1:k(1),c2:k(2),c3:k(3)}}const a=(x,y)=>campur(warna(x),warna(y),jp(d));return {c0:hex(a('#a9d9dc','#2f7cab')),c1:hex(a('#5fa9c6','#0f3a70')),c2:hex(a('#2f7cab','#0b2a59')),c3:hex(a('#e6efd6','#a8dde8'))}};
// Laut berlapis. dalam 0 (jauh, pucat) .. 1 (dekat, gelap). Mengembalikan fungsi tinggi permukaan
const laut=(t,y0,am=40,o={})=>{const d=o.dalam??.6,b=o.bibit??(d*7+1.3),sp=o.sp||1,pj=(o.pj||1)*(W>H?1.25:1),mr=o.miring||0,cx=W/2,h=x=>{const u=x/pj;return y0+mr*(x-cx)-am*(.62*Math.sin(u/250+t*.95*sp+b)+.30*Math.sin(u/118-t*.7*sp+b*2.3)+.35*der(u/190+t*.5*sp,b+3))};
  if(y0-am*1.6>H)return h;if(RP.laut)return RP.laut(t,y0,am,o,d,b,h);const n=Math.round(110*Math.max(1,W/1300)),A=[],B=[],tb=o.tebal||Math.max(300,Math.min(520,H-y0+160));for(let i=0;i<n;i++){const x=-110+(W+220)*i/(n-1);A.push([x,h(x)]);B.push([x,Math.max(h(x)+40,y0+tb)+mr*(x-cx)*.4])}
  pita(A,B,{...air(d),t,M:10,laju:-(o.laju??(.03+.11*d)),bibit:b*1.7,w0:3.5+4.5*d,w1:0});
  if(o.buih??(d>.45)){const z=(o.z||1)*(.55+.75*d),v=[],a2=am||1,v0=(o.laju??1)*(60+70*d),lb=W+320;for(let i=0;i<Math.round(150*lb/1400);i++){const x=((rand(i+b)*lb-t*v0*(.8+.4*rand(i+3)))%lb+lb)%lb-160,y=h(x),s=h(x+14)-h(x-14),e=jp((y0+mr*(x-cx)-y)/a2*1.25-.30)*Math.min(1,am/26);v.push([x-s*.5,y+6+rand(i+77)**2*52*e*z,(9+30*rand(i+5))*e**.7*z*(1+.12*Math.sin(t*2+i))]);if(i%3==0){const f=(t*.7+rand(i+8))%1;v.push([x-60*f,y-(130*f-165*f*f)*e*z,(2+6*rand(i+15))*e*Math.sin(Math.PI*f)*z])}}busa(v,T,{t,lw:4+2.5*d,goyah:13})}
  return h};
const OA0=[[-90,1650],[180,1668],[430,1655],[640,1590],[800,1480],[880,1370],[930,1290],[960,1220],[968,1170]],OB0=[[-90,2080],[400,2110],[900,2090],[1300,1990],[1470,1740],[1440,1480],[1310,1290],[1190,1190],[1090,1140],[1020,1132],[978,1156]];
const OA1=[[-90,1640],[190,1664],[450,1610],[650,1470],[742,1280],[704,1105],[590,1000],[452,975],[340,1048]],OB1=[[-90,2080],[400,2110],[900,2090],[1320,1930],[1450,1520],[1320,1090],[1060,812],[740,700],[450,756],[286,910],[288,1078]];
const bangunOmbak=(t,c,F)=>{const n=150,bn=(i,a)=>a*der(t*.45+i*.8,i),q=(A,B,s)=>A.map((v,i)=>{const e=i/(A.length-1);return F([mix(v[0],B[i][0],c)+bn(i+s,20)*e,mix(v[1],B[i][1],c)+bn(i+s+40,18)*e])});
  const a=lengkung(q(OA0,OA1,0),n),b=lengkung(q(OB0,OB1,20),n);
  for(let i=0;i<n;i++){const s=i/(n-1),r=Math.sin(s*15-t*2.1)*9*Math.sin(Math.PI*s);const dx=b[i][0]-a[i][0],dy=b[i][1]-a[i][1],l=Math.hypot(dx,dy)||1;a[i][0]+=dx/l*r*.5;a[i][1]+=dy/l*r*.5;b[i][0]+=dx/l*r;b[i][1]+=dy/l*r}
  const P=(s,k)=>{const u=jp(s)*(n-1),i=Math.min(n-2,u|0),f=u-i;return [0,1].map(m=>mix(mix(a[i][m],a[i+1][m],f),mix(b[i][m],b[i+1][m],f),k))};
  return {a,b,P,T:s=>{const A=P(s-.01,.6),B=P(s+.01,.6),l=Math.hypot(B[0]-A[0],B[1]-A[1])||1;return [(B[0]-A[0])/l,(B[1]-A[1])/l]},dalam:s=>{const A=P(s,1),B=P(s,0),l=Math.hypot(B[0]-A[0],B[1]-A[1])||1;return [(B[0]-A[0])/l,(B[1]-A[1])/l]}}};
const buihOmbak=(o,t,c,z=1)=>{const v=[],s0=mix(.80,.60,c),kb=s=>.50+.13*der(s*9-t*.5,4)-.10*jp((s-.8)*5);
  for(let i=0;i<190;i++){const u=(rand(i)+t*.05)%1,s=s0+(1-s0)*u,k=mix(kb(s),1.02,rand(i+300)**.8),q=o.P(s,k),e=Math.min(1,u*5)*Math.min(1,(1-u)*9);const r=(24+46*rand(i+600))*(.55+.5*u)*Math.sqrt(e)*(.35+.65*c)*(1+.10*Math.sin(t*1.7+i));v.push([q[0],q[1],r*z])}
  for(let i=0;i<150;i++){const u=(i/150+t*.05)%1,s=s0+(1-s0)*u,k=i%3?kb(s)-.02*rand(i):1.02,q=o.P(s,k),e=Math.min(1,u*5)*Math.min(1,(1-u)*12);v.push([q[0]+10*der(t+i,1),q[1]+10*der(t+i,2),(13+17*rand(i+50))*(.6+.5*u)*Math.sqrt(e)*(.3+.7*c)*z])}
  // jari-jari buih di bibir ombak
  for(let j=0;j<27;j++){const h=rand(j+70),s=mix(.70,.999,j/26),k=kb(s)-.02,q=o.P(s,k),T=o.T(s),I=o.dalam(s),g=.72+.35*Math.sin(t*1.15+j*2.1),l=(62+92*h)*g*c*z;let x=q[0],y=q[1],a=Math.atan2(T[1]*.55+I[1]*.7+.30,T[0]*.55+I[0]*.7);const hk=(.10+.10*h)*(j%2?1:-.7);for(let i=0;i<11;i++){const e=i/10;v.push([x,y,(23-20*e**.7)*(.75+.5*h)*c*z,0,jp(8-6*e,1.6,8)]);a+=hk*(.5+1.6*e)+.05*Math.sin(t*1.6+j+e*2);x+=Math.cos(a)*l/10;y+=Math.sin(a)*l/10}
    const f=(t*.62+h)%1;v.push([x+Math.cos(a)*f*26*z,y+f*f*190*z,(9+5*h)*Math.sin(Math.PI*Math.min(1,f*1.1))**.6*c*z])}
  // cakar kecil di sisi depan
  for(let j=0;j<16;j++){const h=rand(j+170),s=mix(.80,.995,j/15),q=o.P(s,1),T=o.T(s),I=o.dalam(s),l=(34+54*h)*(.75+.3*Math.sin(t*1.3+j*1.9))*c*z;let x=q[0],y=q[1],a=Math.atan2(T[1]*.8-I[1]*.6,T[0]*.8-I[0]*.6);for(let i=0;i<8;i++){const e=i/7;v.push([x,y,(19-16*e**.7)*(.7+.5*h)*c*z,0,jp(7-5*e,1.6,7)]);a-=(.12+.12*h)*(.5+e);x+=Math.cos(a)*l/7;y+=Math.sin(a)*l/7}}
  // percikan
  for(let i=0;i<120;i++){const l=1.5+rand(i+2)*.7,f=(t/l+rand(i+9))%1,q=o.P(.74+.26*rand(i+20),.95),d=f*l,vx=-70-300*rand(i+31),vy=-60-330*rand(i+41);v.push([q[0]+vx*d*z,q[1]+(vy*d+330*d*d)*z,(2.6+9.5*rand(i+51)**2.4)*Math.sin(Math.PI*f)**.5*jp(c*1.6-.5)*z])}
  return v};
// Ombak besar melengkung. c 0..1 tegaknya, x dan y geseran dari letak bawaan (y besar dibaca sebagai garis air)
const ombak=(t,o={})=>{const b=layar(),z=o.z??(b=='tegak'?1:b=='kotak'?.62:.66),y=Math.abs(o.y||0)>H*.45?o.y:(b=='tegak'?1650:H*.86)+(o.y||0),dx=o.x||0,c=mix(.12,1,o.c??1)+.05*Math.sin(t*.7)*jp(o.c??1),G=q=>[W+dx+(q[0]-1080)*z,y+(q[1]-1650)*z];
  const m=bangunOmbak(t,c,G),w={...air(.62),...(!RP.air&&{c0:hex(warna('#5fb3cf')),c1:hex(warna('#1b5f95')),c2:hex(warna('#103a72')),c3:hex(warna('#b4e4ea'))})},u={...w,t,laju:.15,M:11,bibit:.4,w0:8*z**.5,w1:8*z**.5};
  const kiri=m.a[0][0];if(kiri>-60){const n=40,A=[],B=[],L=kiri+120;for(let i=0;i<n;i++){const k=i/(n-1),x=-120+L*k,g=7*Math.sin(x/170+t*1.2)*(1-k);A.push([x,m.a[0][1]+g]);B.push([x,Math.max(m.b[0][1],H+60)*(1-k)+m.b[0][1]*k])}pita(A,B,{...u,geser:-L})}
  pita(m.a,m.b,{...u,renda:.8*jp(c)});busa(buihOmbak(m,t,jp(c,0,1.1),z),T,{t,lw:6*z**.5,goyah:15*z});return {bibir:m.P(.99,.5),puncak:m.P(.8,1)}};
// Sapuan buih: mulai di detik a, layar tertutup penuh di a+1.15, selesai di a+2.3
const lajuSapu=(t,a)=>{const k=jp((t-a)/2.3);return k<.5?2*k*k:1-(-2*k+2)**2/2},ujung=k=>mix(W+880,-(W+1920),k);
const buihSapu=(t,a,o,tunda)=>{const k=lajuSapu(t,a),pj=W+1170,X0=ujung(k),m=o.kanan?x=>W-x:x=>x,v=[],dp=y=>190*Math.sin(y/520+1.1)+110*der(y/240,6)+60*der(y/110,8),nb=Math.ceil(H/150)+2,nk=Math.ceil(pj/150);
  for(let j=0;j<nb;j++)for(let i=0;i<nk;i++){const y=j*150-30+110*(rand(i*14+j)-.5),q=i*150+110*rand(i+j*13);v.push([m(X0+dp(y)*(1-i/nk)+q),y+14*der(t*2+i,j),104+70*rand(i*7+j*3)])}
  for(let i=0;i<nb*nk*1.8;i++){const y=rand(i+500)*(H+80)-40,q=rand(i+900)**1.3*pj*.98;v.push([m(X0+dp(y)*(1-q/pj)+q),y+26*der(t*1.6+i,3),24+50*rand(i+1300)])}
  for(let j=0;j<Math.ceil(H/57);j++){const y=j*59-20,h=rand(j+33),l=(90+190*h);let x=X0+dp(y)-60,u=y,a=Math.PI+.35*der(j*1.7,2);for(let i=0;i<10;i++){const e=i/9;v.push([m(x),u,(52-40*e**.8)*(.7+.6*h)]);a+=(.08+.1*h)*(j%2?1:-1);x+=Math.cos(a)*l/9;u+=Math.sin(a)*l/9}
    for(let i=0;i<3;i++)v.push([m(x-30-150*rand(j*3+i)),u+120*(rand(j+i*5)-.5),4+15*rand(j*5+i)**2]);const bx=X0+pj+dp(y+700)*.8,L=60+170*rand(j+80);for(let i=0;i<7;i++)v.push([m(bx-120+L*i/6),y+16*Math.sin(i+j),(58-44*i/6)*(.7+.5*rand(j+90))])}
  return busa(v,T,{t,lw:7,goyah:20,tunda})};
const salinKe=(a,b)=>{gl.bindFramebuffer(gl.READ_FRAMEBUFFER,kanvas(a).f);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,kanvas(b).f);gl.readBuffer(gl.COLOR_ATTACHMENT0);gl.blitFramebuffer(0,0,C.width,C.height,0,0,C.width,C.height,gl.COLOR_BUFFER_BIT,gl.NEAREST)};
// Saat merekam, buih dirata-rata dari 5 geseran: kabur gerak alami
const sapu=(t,a,o={})=>{if(RP.tabir||RP.ganti||RP.cetak=='kain')return tabir(t,a);siram();if(t<=a||t>=a+2.3)return;if(!jarak)return buihSapu(t,a,o);
  kanvas('dasar');kanvas('rata');salinKe(T,'dasar');ke('rata');gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);const susun=buihSapu(t,a,o,1);
  for(let i=0;i<5;i++){const g=ujung(lajuSapu(t+(i/4-.5)*.6*jarak,a))-ujung(lajuSapu(t,a));if(i)salinKe('dasar',T);susun?.([o.kanan?-g:g,0]);ke('rata');campurMode('tambah');pakai(__P.salin,{S:kanvas(T).x[0],w:1/5});penuh()}salinKe('rata',T);ke(T)};
// Buih/cairan bebas: daftar [x,y,r] yang menyatu
const buih=(v,o={})=>busa(v.filter(Boolean),T,{...K3(o,['putih','teduh','tua','ink']),lw:o.tinta??5.5});
// Uap mengepul dari (x,y): untai tipis meruncing. Awan: pita kabut berujung bulat
const uap=(t,x,y,tinggi=320,o={})=>{const n=o.untai||3,z=(o.z||1)*tinggi/320,k=o.k??1;if(k<=.02)return;for(let j=0;j<n;j++){const g=j-(n-1)/2,h=tinggi*(j%2?.82:1)*(.94+.06*Math.sin(t*1.1+j*2)),v=[];for(let i=0;i<9;i++){const u=i/8;v.push([x+(g*74+(16+52*u)*Math.sin(u*7.5-t*1.5+j*1.9)+30*u*der(t*.4+j,5))*z,y-u*h])}
  arus(t,v,u=>(u<.02||u>.98?0:34*z*k*Math.sin(Math.PI*u**.75)**.8),{warna:o.warna||['#fffdf5','#f6f5ea','#cddde0','#ffffff'],garis:2,laju:.3,tinta:3.2*Math.min(1,z),bibit:j+.7})}};
const awan=(t,x,y,l=420,o={})=>{if(RP.awanX)return RP.awanX(t,x,y,l,o);const v=[],r=l*.072,geser=l*.03;for(const [k,w,g] of [[-1,.52,.06],[0,1,0],[1,.58,-.12]]){const n=Math.ceil(l*w/(r*.5)),cx=x+g*l+geser*Math.sin(t*.5+k*1.7);for(let i=0;i<=n;i++)v.push([cx+(i/n-.5)*(l*w-2*r),y+k*r*1.34,r*(1+.05*Math.sin(i*.9+t*.8+k)),,9*Math.min(1,l/500)])}buih(v,{t,tinta:RP.awan?.[0]??4.5,goyah:RP.awan?.[1]??5,...(RP.awan&&{ink:RP.awan[2]}),putih:RP.buih?.[0]||'#fdfaf0',teduh:RP.buih?.[1]||'#f1efe0',tua:RP.buih?.[2]||'#c9dfe2',...o})};
// Kolam cairan berwarna dengan aliran masuk. Mengembalikan pusat tiap kolam
const kolam=(t,d,o={})=>{const v=[],hs=d.map((q,i)=>{const a=q.mulai??0,w=hex(q.c),u=t-a,k=q.dari?jp(1-Math.exp(-3.1*Math.max(0,u))*(1+2.2*Math.max(0,u))):1,s=q.lewat||(q.dari&&[(q.dari[0]+q.x)/2,(q.dari[1]+q.y)/2]),J=k=>q.dari?[0,1].map(m=>(1-k)**2*q.dari[m]+2*k*(1-k)*s[m]+k*k*[q.x,q.y][m]):[q.x,q.y];if(u<=0)return {x:q.x,y:q.y,ada:0};
    const c=J(k);c[0]+=11*der(t*.35,i)*k;c[1]+=11*der(t*.35,i+9)*k;const x=Math.max(0,u-(q.dari?.28:0)),R=q.r*(q.dari?mix(.5,1,1-Math.exp(-4.2*x)*Math.cos(7.2*x)):Math.max(0,1-Math.exp(-5*x)*Math.cos(7*x)));
    v.push([c[0],c[1],R*.70,w,15*jp(q.r/200,.35,1)]);for(let j=0;j<11;j++){const b=j/11*6.283+t*.16*(i%2?1:-1)+i,e=1+.11*Math.sin(t*1.25+j*2.4+i)+.05*Math.sin(t*2.1+j*1.3);v.push([c[0]+Math.cos(b)*R*.62*e,c[1]+Math.sin(b)*R*.56*e,R*(.36+.06*Math.sin(j*3.1+i)),w,14*jp(q.r/200,.35,1)])}
    if(q.dari){const ek=q.surut!=null?p(t,q.surut,q.surut+1.6,masuk):0;if(ek<1)for(let j=0;j<40;j++){const f=mix(ek,k,j/40);if(f>=k)continue;const m=[0,1].map(m=>(1-f)**2*q.dari[m]+2*f*(1-f)*s[m]+f*f*c[m]),e=Math.min(1,(f-ek)*5+(ek>0?0:1));v.push([m[0]+9*der(t*.8+j*.4,i),m[1]+9*der(t*.8+j*.4,i+5),q.r*mix(.15,.30,f)*(1+.24*Math.sin(j*.62-t*4.2))*e*jp((q.r-30)/50),w,12*jp(q.r/200,.35,1)])}}
    for(let j=0;j<6;j++){const b=t*(.34+.1*rand(j+i*9))*(j%2?1:-1)+rand(j+i*7)*6.28,l=R*(1.10+.20*rand(j+i*5)+.07*Math.sin(t*1.4+j*2));v.push([c[0]+Math.cos(b)*l,c[1]+Math.sin(b)*l*.95,q.r*(.025+.07*rand(j+i*3))*jp((u-.8)*1.6),w,5])}return {x:c[0],y:c[1],ada:jp((u-(q.dari?.75:.25))*3)}});
  if(v.length)busa(v,T,{t,kolam:1,lw:6.5,goyah:13,riak:o.riak||27,ink:hex(RP.tinta||'#14406f'),...(o.pusar&&{pusar:o.pusar})});return hs};
// Pita mengalir sepanjang titik: sungai, kain, mi, asap. lebar angka atau u=>px, j bagian yang sudah tampak
const arus=(t,v,lebar,o={})=>{const j=o.j??1;if(j<=.01)return;const n=120,a0=lengkung(titik(v),n),m=Math.max(6,Math.round(n*jp(j))),a=a0.slice(0,m),A=[],B=[];a.forEach((q,i)=>{const e=a0[Math.max(0,i-1)],f=a0[Math.min(n-1,i+1)],h=Math.hypot(f[0]-e[0],f[1]-e[1])||1,u=i/(n-1),l=(typeof lebar=='function'?lebar(u):lebar)*.5*(1+.07*Math.sin(u*14-t*3))*(j<1?jp((m-1-i)/9+.06):1),nx=-(f[1]-e[1])/h,ny=(f[0]-e[0])/h;A.push([q[0]+nx*l,q[1]+ny*l]);B.push([q[0]-nx*l,q[1]-ny*l])});
  const c=o.warna||(RP.air?RP.air[1]:['#5fb3cf','#1b5f95','#103a72','#b4e4ea']).map(warna);pita(A,B,{t,laju:o.laju??.16,M:o.garis||5,bibit:o.bibit??1.1,w0:o.tinta??5.5,w1:o.tinta??5.5,c0:hex(c[0]),c1:hex(c[1]||c[0]),c2:hex(c[2]||campur(c[0],'#12264f',.35)),c3:hex(c[3]||campur(c[0],'#ffffff',.55))})};
// ---------- Teks ----------
const teks=(s,x,y,z,t,a=0,b=0,o={})=>{s=String(s);if(wadah)return __teks2d(s,x,y,z,t,a,b,o);const lama=o.lama||.8,bk=jp((t-a)/lama),tt=b?jp((t-b)/.5):0;if(!s.trim()||t<a||bk<=0||tt>=1)return null;
  const u0=__uji,o2={...o,masuk:'langsung',lama:.01,bayang:o.bayang},k='x'+JSON.stringify([s,x,y,z,o]),X0=X;let g=tempat.get(k);
  if(!g){__uji=null;try{X=ukurX;X.reset();const q=__teks2d(s,x,y,z,1,0,0,o2);if(!q)return null;const pd=Math.ceil(z*(o.latar?1:.55)),w=Math.ceil(q.x1-q.x0+pd*2),h=Math.ceil(q.y1-q.y0+pd*2);g=wadahBaru(k,w,h);g.q=q;X=g.x;X.reset();X.translate(pd-q.x0,pd-q.y0);__teks2d(s,x,y,z,1,0,0,o2);naikkan(g)}finally{X=X0;__uji=u0}}else{tempat.delete(k);tempat.set(k,g)}
  const q=g.q,al=o.a??1;antre.push(()=>{if(__uji&&al>.5&&bk>.8&&!tt)__uji({s,label:!!o.label,c:o.c||P[2],tepi:!!(o.garis||o.latar),px:q.z,k:[q.x0,q.y0,q.x1,q.y1]});(RP.tulis||tempel)(g,(q.x0+q.x1)/2,(q.y0+q.y1)/2,{buka:1-(1-bk)**1.7,tutup:tt**3,al})});return q};
let ukurX;
// Kamera sutradara: daftar [detik,x,y,zoom] jadi satu gerak yang menyambung. (x,y) titik yang tetap di tempatnya saat adegan membesar
let KM,FK;const kamera=(t,K)=>{const n=K.length-1,Z=K.map(q=>[q[1]??W/2,q[2]??H*.3,Math.log(jp(q[3]??1,1,1.5))]);let v=t<=K[0][0]?Z[0]:Z[n];
  if(t>K[0][0]&&t<K[n][0]){let i=1;while(t>=K[i][0])i++;const d=K[i][0]-K[i-1][0],u=(t-K[i-1][0])/d,g=(i,j)=>{if(i<1||i>=n)return 0;const a=(Z[i][j]-Z[i-1][j])/(K[i][0]-K[i-1][0]),b=(Z[i+1][j]-Z[i][j])/(K[i+1][0]-K[i][0]);return a*b<=0?0:2*a*b/(a+b)};v=[0,1,2].map(j=>(2*u**3-3*u*u+1)*Z[i-1][j]+(u**3-2*u*u+u)*d*g(i-1,j)+(3*u*u-2*u**3)*Z[i][j]+(u**3-u*u)*d*g(i,j))}
  KM=[v[0],v[1],Math.exp(v[2])]};
// Titik terang. Gaya berlatar terang hanya diredupkan sedikit supaya kertasnya tidak kotor
const fokus=(x,y,r=360,k=1)=>{FK=[x,y,r,jp(k)]};
const bidik=()=>{if(!KM&&!FK)return;const m=KM||[W/2,H/2,1],f=FK||[W/2,H/2,9e3,0],[a,b,c]=hex(P[0]),gelap=.3*a+.59*b+.11*c<.42;KM=FK=null;kanvas('bidik');salinKe(T,'bidik');ke(T);campurMode();pakai(__P.bidik,{S:kanvas('bidik').x[0],m,f:[f[0],f[1],f[2],f[3]*(gelap?.56:.2)],g:gelap?.18:0});penuh()};
// Teks dan cap selalu di atas. Saat memeriksa, latar disalin dulu untuk mengukur kontras
const siram=()=>{bidik();if(!antre.length)return;const q=antre;antre=[];if(__uji){cetak(kanvas('adegan').x[0],0);salin();ke('adegan')}for(const f of q)f()};
const salin=()=>{const c=__K.getContext('2d');c.drawImage(C,0,0,W,H)};
const cetak=(x,t)=>{ke(null);campurMode();pakai(__P[RP.cetak]||__P.cetak,{S:x,t,...RP.u});penuh()};
const satu=(t,draw)=>{if(RP.langkah)t=Math.floor(t*RP.langkah+.001)/RP.langkah;TK=t;const a=ke('adegan');gl.clearColor(...hex(P[0]),1);gl.clear(gl.COLOR_BUFFER_BIT);antre=[];urut=0;KM=FK=null;draw(t);siram();return a.x[0]};
const lukis=(t,draw,j)=>{jarak=SK==1&&j;cetak(satu(t,draw),t);const g=gl.getError();if(g)throw {jenis:'alat',pesan:'Kartu grafis menolak gambar (kode '+g+').'}};
const skala=k=>{if(k==SK&&C.width==Math.round(W*k))return;SK=k;C.width=Math.round(W*k);C.height=Math.round(H*k);for(const n in __fb){__fb[n].x.forEach(t=>gl.deleteTexture(t));gl.deleteFramebuffer(__fb[n].f);delete __fb[n]}};
/*RUPA*/
const larang=new Proxy({},{get:(_,k)=>{throw Error('X, kotak, bulat, garis, bentuk, kuas, dan bidang hanya boleh dipakai di dalam benda(lebar,tinggi,()=>{...},x,y)')},set:()=>{throw Error('X hanya boleh dipakai di dalam benda(...)')}});
return {nyala:n=>{nyala();rupaSiap(n);ukurX=new OffscreenCanvas(8,8).getContext('2d');X=larang},lukis,salin,skala,kamera,fokus,get c(){return C},get kasar(){return RP.kasar},get langkah(){return RP.langkah},get patah(){return RP.patah},alat:{langit,surya,fuji,perahu,burung,kelopak,cap,laut,ombak,sapu,buih,uap,awan,kolam,arus,benda,bidang,kuas,teks,noda,sapuan,gunung,sinar,mega,sulur,bunga,halo,bingkai,pinisi,kain,tatah,wayang,gunungan,blencong,topeng,patra,tokoh,pohon,bukit,lapis,serpih,buku,tegak,selotip,carik,origami,kancing,boneka,jahit,pemidang,ranting,bejana,piring,gapura,zellige,mawar,sorot,pola,benang,gulungan,rajutan,untai,bintang,lentera,gulung,lempung,panel,stupa,candi,angklung,bambu,serumpun,gema,daunJatuh,bianglala,untaian,lapak,kembangApi,slebor,truk,bakTruk,ukiran,rumahGadang,rangkiang,marawa,bendera,tinju,bambuRuncing,massa,planet,orbit,roket,fase,grafik,rumus,vektor,batang,plot,dimensi,potongan,rodaGigi,panah,kotakGores,lingkari,garisBawah,tokohLidi,sel,bakteri,virus,antibodi,rasi,cakram,meteor,strata,penggaris,rekahan,labu,tuang,gelembung,tetes,tangkai,kuntum,helai,penunjuk,iso,balok,ruas,mobil,warga,pohonIso,voxel,bukitVoxel,lembah,gunungPoli,pohonPoli,awanPoli,mainan,tumpuk,gelinding,kaca,ikon,saklar,raksa,bentukCair,riak,balon,hurufBalon,konfeti,gir,rantaiGigi,engkol,bandul,tuas,kawat,cincinHud,kunci,detektif,bukti,hujan,asap,kartun,dekor,iris,siluet,kereta,tiangListrik,sakura,panelKomik,ledakan,garisLaju,balonKata,jagoan,tiraiPanggung,setPanggung,sorotPanggung,aktor,rute,pin,prangko,fotoTempel,kompas,kastel,gagak,pohonMati,halimun,dokumen,fotoArsip,stempel,tandai,pintu,tangga,melayang,arkade,koboi,kaktus,poster,rumputGuling,debu,mobilRetro,palem,bentukNeon,pahlawan,koin,blokPiksel,lendir,barPiksel,kenangan,tv,kaset,hudRekam,gangguan,putarBalik,bolaDisko,sinarLampu,pelangi,penari,ledakBintang,atom,tokohIklan,produk,jendela,dialog,kursor,progres,ikonDesktop,bungaPsiko,cincinPsiko,merpati,stiker,stikerKata,kilauPecah,bentukMemphis,liuk,panelMemphis,tokohMemphis,ubinAcak,polaroid,kameraInstan,cangkirKopi,catatanTempel,bungaKering,radioDeco,gelombangRadio,kipasDeco,bingkaiDeco,gedungDeco,gelasDeco,fotokopi,hurufAcak,coretan,lakban,cipratan,terminal,simpulAscii,panahAscii,barAscii,alirKode,bolaAscii,jaringSaraf,neuronHidup,gugusKata,tokenKata,perhatianKata,barPeluang,ponselApung,gelembungObrolan,kartuNotif,ikonApung,tombolApung,jariTekan,petakBento,kotakBento,produkBento,tiraiAurora,orbAurora,gelombangCahaya,cincinCahaya,debuCahaya,cipInti,blokInti,jalurEmas,waferCip,meterCip,garisUtama,titikMerah,uraiProduk,rakitPC,garisTunjuk,ukurGaris,bautPutar,angkaDiskon,ledakanBintang,hargaCoret,hitungMundur,tasBelanja,pitaObral,kuponSobek,pengerasSuara,tasKulit,botolParfum,kainSutra,alasPamer,labelKatalog,sepatuHak,rantingVas,potretOrang,barisBintang,kartuUlasan,tumpukKartu,nilaiUlasan,deretPotret,bendaJasa,rumahMewah,palemSenja,denahRumah,lokasiSekitar,kunciEmas,bingkaiEmas,rincianProperti,geserBanding,lensaBanding,kilauBersih,alatBersih,angkaBanding,daftarBeres,buahSegar,cipratJus,gelombangJus,kemasanProduk,labelSegar,gelasJus,cobekSambal,tiketAcara,cetakTiket,kalenderAcara,petaTempat,amplopUndangan,rincianAcara,kursiPenuh,kartuPeserta,stoplesKoin,tumpukKoin,garisNaik,celengan,strukBiaya,lingkarBagi,dompetUang,tunasKoin,warungTenda,wajanOseng,papanLukis,piringSaji,uapHangat,rakBumbu,gerobakWarung,balapBatang,tahunBesar,mahkotaJuara,podiumJuara,garisSelip,kartuPeringkat,ikonZaman,garisWaktu,tandaTahun,rentangMasa,jamPasir,kartuKisah,pitaTahun,petaTitik,denyutKota,busurKirim,bolaTitik,kartuWilayah,batangTitik,skalaTitik,grafikKoran,catatanPena,batangKoran,fotoKoran,halamanDepan,stempelTinta,kutipanKoran,sumberKoran,panelAngka,panelArea,panelKolom,panelCincin,panelPanas,panelUmpan,pilihRentang,sorotPanel,orangPikto,kerumun,bandingOrang,angkaOrang,balonOrang,rumahKeluarga,kurungKelompok,sungaiSankey,aliranLepas,keranAir,kolamNilai,tetesIkon,perahuKertas,labelArus,bendaUkur,deretSkala,garisUkur,kacaSkala,setaraBenda,timbanganDua,kartuBalik,papanSkor,barisLaga,tabelLiga,lambangTim,lampuStadion,pialaLiga,bolaLaga,penonton,pitaJuara,dentum,tumpukKata,dorongKata,tembusKata,gemaKata,pitaKata,angkaHantam,balokWarna,simbolTebal,ketukHuruf,petakSwiss,kisiSwiss,barisSwiss,bidangSwiss,busurSwiss,bentukSwiss,polaSwiss,jadwalSwiss,angkaSwiss,gambarSwiss,kataKenyal,hujanHuruf,permenKenyal,tiupPermen,batangKenyal,karetTarik,wajahKenyal,neonIkon,neonKata,papanNeon,lampuKejar,kabelNeon,tokoMalam,jamNeon,panggungMik,ketikSurat,mesinKetik,tombolHuruf,suratAmplop,capPos,koreksiKetik,fotoKlip,penaTanda,tumpukPita,pitaSilang,pitaOmbak,cincinTeks,drumTeks,papanLampu,bintangPromo,karcisPanjang,panahLari,kataGulir,paketJalan,motorKurir,penaCelup,tulisPena,lengkungHias,burungGores,tetesTinta,botolTinta,kartuDeckle,segelLilin,pitaSatin,rangkaiBunga,cincinKawin,serpihEmas,kotakMentah,hurufRaksasa,tabelMentah,tombolMentah,kursorMentah,gambarMentah,coretMentah,daftarMentah,pitaBatas,kodeBatang,bidangAksara,panahMentah,bentukDasar,susunDasar,timbangDasar,penariDasar,cakramPutar,tulisanMiring,tanggaDasar,garisSejajar,grafikDasar,rumusBentuk,ayunDasar,kepingKubis,bendaKubis,mejaKubis,potretKubis,mataKubis,kotaKubis,kubusSisi,bidangKubis,koranKubis,burungKubis,tanganKubis,pohonTitik,rumputTitik,mentariTitik,awanTitik,gunungTitik,airTitik,perahuTitik,jembatanTitik,orangTitik,hewanTitik,piknikTitik,vasTitik,bangkuTitik,bidangOp,bolaOp,hurufOp,kubusOp,mataOp,titikOp,cincinOp,pengunjungOp,titikFokus,labelOp,samaOp,gemaLaju,garisGaya,bajiLaju,rodaLaju,kotaLaju,jamLaju,kataLaju,jalanLaju,spidoLaju,paketLaju,ruteLaju,kainLilin,motifLilin,penariLilin,penabuhLilin,jembeLilin,jemurLilin,lipatLilin,manikLilin,pitaLilin,balafonLilin,capLilin,bajuLilin,mandalaBubuk,tuangBubuk,diyaMinyak,barisDiya,mangkukBubuk,semburBubuk,untaiMarigold,terataiBubuk,merakBubuk,talamRempah,kuahKari,kembangBubuk,bonekaKayu,susunBoneka,barisBoneka,lukisBoneka,lapisBoneka,bungaRakyat,burungRakyat,kotakPernis,samovarKayu,rumahUkir,mejaRenda,papanUkir,sosokMesir,arakMesir,kolomHiero,gulungMesir,piramidaSusun,lorongPiramida,perahuNil,kumbangEmas,suryaMesir,kartusNama,rumpunPapirus,hewanMesir,buatPapirus,jalurMesir,topengEmas,bulat:bulatBahan,butir:()=>0,pegas:(t,a,f=2.2,d=5)=>{const x=t-a;return x<=0?0:1-Math.exp(-d*x)*Math.cos(Math.PI*f*x)},der}};
})();
