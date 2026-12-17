const teko=t=>{ // teko porselen: badan, leher, cerat, gagang melengkung, hiasan
  kuas([[210,-40],[330,-130],[390,-20],[300,130],[170,150]],38,'#2e3a24');kuas([[212,-40],[328,-122],[378,-20],[294,122],[172,142]],22,'#d9b45b');
  bidang([[-190,40],[-290,10],[-340,-90],[-400,-170,1],[-350,-186,1],[-280,-120],[-210,-70]],'#f3e6c4',{tinta:8});
  bidang([[-130,-170],[-220,-60],[-236,70],[-150,190],[0,214],[150,190],[236,70],[220,-60],[130,-170]],'#f3e6c4',{tinta:10,serat:16,gelap:'#b9a86c'});
  bidang([[-110,206,1],[110,206,1],[140,250,1],[-140,250,1]],'#d9b45b',{tinta:8});bidang([[-140,-176],[-100,-236],[0,-262],[100,-236],[140,-176],[0,-152]],'#d9b45b',{tinta:8});bulat(0,-282,24,'#c97b4a',{s:'#2e3a24',w:8});
  kuas([[-200,110],[-90,60],[0,130],[100,60],[204,108]],12,'#6f8f4e');for(const [x,y,r] of [[0,10,64],[-110,-30,38],[112,-34,38]])for(let i=0;i<6;i++)taruh(x,y,i*60+x,1,()=>bidang([[0,0,1],[-r*.36,-r*.6],[0,-r,1],[r*.36,-r*.6]],'#c97b4a',{tinta:4}))};
const sisi=(t,a)=>{for(const s of [-1,1]){const x=q=>540+s*q;sulur(t,[[x(470),1960],[x(440),1640],[x(500),1380],[x(400),1180],[x(470),960],[x(452),760]],34,{j:p(t,a,a+3.4),bunga:104,bungaWarna:s>0?'#c97b4a':'#e6b96a',runcing:s>0});
  sulur(t,[[x(440),1640],[x(300),1560],[x(180),1640],[x(210),1740],[x(290),1720]],22,{j:p(t,a+1.2,a+3.6),bunga:74,bungaWarna:'#e9b39a'})}};
function draw(t){
  if(t<10.15){langit({t});halo(t,540,1080,400,{k:pegas(t,-.3,1.2,4)});benda(900,700,()=>teko(t),540,1110+6*Math.sin(t*1.2),{z:.92,tetap:'teko'});uap(t,180,880,260,{z:.8,warna:['#fffaf0','#f3e6c4','#b8bf90','#ffffff']});sisi(t,.2)}
  else if(t<20.15){langit({t,atas:'#e6d9a6',tengah:'#efe6c6',bawah:'#c9cfa6'});sinar(t,540,1130,{warna:'#d9b45b',a:.28,n:24,r0:300});bunga(t,540,1130,mix(120,430,p(t,10.4,13.6,out)),{warna:'#c97b4a',r:t*4});
    for(let i=0;i<5;i++){const a=i/5*6.283+t*.08;bunga(t,540+430*Math.cos(a),1130+470*Math.sin(a),110,{k:pegas(t,12+i*.3),warna:i%2?'#e6b96a':'#e9b39a',runcing:i%2})}}
  else{langit({t});halo(t,540,1060,430,{});benda(900,700,()=>teko(t),540,1090,{z:.8,tetap:'teko'});arus(t,[[216,955],[190,1060],[205,1200],[200,1330]],u=>26-8*u,{j:p(t,22,23.4),warna:['#e6b96a','#c97b4a','#8a4f2c','#fff0cf'],garis:3});benda(520,300,()=>{bidang([[-190,-70,1],[190,-70,1],[150,70],[60,120],[-60,120],[-150,70]],'#f3e6c4',{tinta:9,serat:9});bidang([[-190,-70],[0,-112],[190,-70],[0,-32]],'#c97b4a',{tinta:7})},230,1400,{z:.8,tetap:'cangkir'});sisi(t,20.2)}
  bingkai(t);
  teks('Sekuntum bunga',540,400,118,t,-.4,4.8);teks('tidur di dalam teko',540,400,112,t,5.4,10.1);teks('Air hangat datang',540,400,112,t,10.5,15.2);teks('dan ia mekar lagi',540,400,112,t,15.8,20.1);teks('Teh Bunga',540,420,150,t,20.6,0);teks('Mekar di setiap seduhan',540,510,60,t,21.8,0,{f:B});
  sapu(t,9);sapu(t,19)}
