// Ensiklopedia Botani: tanaman tumbuh di sepanjang batang, label bertinta muncul satu per satu
const ayun=(v,t,a)=>v.map(([x,y],i)=>[x+a*Math.sin(t*1.3+i*.4)*(i/(v.length-1))**2,y]);
const gugur=(t,a)=>[0,1].forEach(i=>{const u=((t-a)*.07+i*.5)%1;helai(t,mix(i?880:180,i?640:420,u)+40*Math.sin(t*1.7+i*2),mix(560,1820,u),.42,{bentuk:'lonjong',warna:i?'#b5533c':'#4b7a3d',sudut:t*(i?50:-40)})});
const jari=[[-280,30,-60,10,58,72],[-60,10,240,-10,72,60],[-150,22,-250,-110,50,34],[40,8,130,130,52,36],[150,0,250,-120,48,32],[240,-10,330,40,44,30]];
const rimpang=(t,x,y,z,j)=>benda(820,460,()=>jari.forEach(([a,b,c,d,r0,r1],i)=>{const k=Math.min(1,Math.max(0,j*6-i)),n=Math.max(1,Math.round(k*12));for(let s=0;s<n;s++){const u=s/12;bulat(mix(a,c,u),mix(b,d,u)+5*Math.sin(s*1.7),mix(r0,r1,u)*(1+.08*Math.sin(s*2.3)),i%2?'#e08a1e':'#d47a14')}}),x,y,{z,tetap:'rimpang'+Math.round(j*72)});
const irisan=(t,x,y,z,r)=>benda(260,260,()=>{bulat(0,0,104,'#b8651a');bulat(0,0,88,'#f0a028');bulat(0,0,46,'#f6b84a')},x,y,{z,r,tetap:'irisan'});
function draw(t){langit({t});
  if(t<10.15){const D=[.2,.36,.5,.64,.78].map((u,i)=>({u,sisi:i%2?1:-1,sudut:46,panjang:380-i*34,bentuk:'lonjong'}));
    tangkai(t,ayun([[540,1780],[552,1440],[528,1100],[546,760]],t,16),{j:p(t,.3,7.2),tebal:16,daun:D,pad:260});
    penunjuk(t,300,1130,170,980,{j:p(t,7.4,8.2)});teks('daun',170,940,58,t,7.8,10.1,{label:1,miring:1});penunjuk(t,556,1560,790,1680,{j:p(t,8,8.8)});teks('batang semu',790,1740,58,t,8.4,10.1,{label:1,miring:1});gugur(t,0)}
  else if(t<20.15){helai(t,300,1500,.9,{bentuk:'lonjong',sudut:-140+6*Math.sin(t)});helai(t,790,1520,.9,{bentuk:'lonjong',sudut:-40-6*Math.sin(t*1.1)});
    kuntum(t,540,1160,1,{r:240,kelopak:6,warna:'#d98c7a',warna2:'#d6a73d',k:p(t,10.5,16),sudut:t*5});
    penunjuk(t,700,1010,860,820,{j:p(t,16.2,17)});teks('kelopak',860,780,58,t,16.6,20.1,{label:1,miring:1});penunjuk(t,540,1160,300,1700,{j:p(t,17,17.8)});teks('putik',300,1760,58,t,17.4,20.1,{label:1,miring:1});gugur(t,10)}
  else{rimpang(t,540,1080,1,p(t,20.4,23.5));[[300,1500],[540,1560],[780,1500]].forEach(([x,y],i)=>{const z=p(t,23.6+i*.5,24.4+i*.5,'back');if(z>0)irisan(t,x,y,z,t*8*(i%2?1:-1))});
    penunjuk(t,300,1500,180,1720,{j:p(t,25.4,26.2)});teks('irisan rimpang',300,1780,58,t,25.8,0,{label:1,miring:1});gugur(t,20)}
  teks('Kunyit',540,300,130,t,-.4,4.8);teks('tanaman rimpang',540,300,110,t,5.2,10.1);teks('Bunga di pucuk',540,300,110,t,10.6,15);teks('mekar perlahan',540,300,110,t,15.4,20.1);teks('Rimpangnya jadi jamu',540,300,104,t,20.6);
  sapu(t,9);sapu(t,19)}
