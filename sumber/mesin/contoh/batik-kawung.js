const canting=()=>{ // ujung cucuk di (0,0), gagang ke kanan atas
  bidang([[96,-104],[150,-132],[300,-262],[440,-398],[474,-404],[480,-372],[350,-236],[190,-94],[126,-66]],'#c98a3a',{tinta:6});for(let i=0;i<4;i++)kuas([[210+i*64,-196-i*58],[232+i*64,-164-i*58]],6,'#4a2d18');
  bidang([[30,-96],[60,-132],[112,-134],[140,-100],[128,-52],[84,-30],[42,-46]],'#8c5523',{tinta:6});bidang([[46,-112],[80,-126],[118,-118],[84,-100]],'#f3e2bf',{tinta:3,bayang:0});bidang([[44,-62],[20,-50],[4,-14],[0,4],[14,0],[30,-30],[58,-40]],'#8c5523',{tinta:5,bayang:0})};
const daunKawung=(k,i)=>{ // satu daun kawung: lilin, sogan, emas, isen
  if(k<.03)return;const u=1-Math.exp(-4*k),v=(a,b)=>[[40,0],[96,-92*a],[230,-146*a],[364,-96*a],[420,0],[364,96*a],[230,146*a],[96,92*a]].map(([x,y])=>[230+(x-230)*b,y*b]);bidang(v(u,1),'#f3e2bf',{tinta:7,lilin:'#c98a3a'});if(k<.4)return;
  bidang(v(1,.70*Math.min(1,(k-.4)*3)),'#8c5523',{tinta:5});if(k<.75)return;bidang(v(1,.42),'#c98a3a',{tinta:4,bayang:0});kuas([[130,0],[230,4],[330,0]],9,'#f3e2bf');for(let j=0;j<5;j++)for(const s of [-1,1])bulat(170+j*30,s*(26-5*Math.abs(j-2)),5,'#2b1a10')};
const kawungBesar=(t,m)=>{for(let i=0;i<4;i++)taruh(0,0,-135+i*90,1,()=>daunKawung(p(t,m+i*1.1,m+1.8+i*1.1,out),i));for(let i=0;i<8;i++)taruh(0,0,i*45,1,()=>{bidang([[26,0],[60,-16],[96,0],[60,16]],i%2?'#f3e2bf':'#c98a3a',{tinta:4,bayang:0})});bulat(0,0,20,'#f3e2bf',{s:'#2b1a10',w:6})};
function draw(t){
  if(t<10.15){langit({t});sinar(t,540,1130,{warna:'#8c5523',a:.22,n:32,r0:120});benda(1000,1000,()=>kawungBesar(t,-1.2),540,1130,{z:mix(.92,1.08,p(t,0,9)),r:4*der(t*.2,3)});
    const a=t*1.1,q=mix(1,0,p(t,5.6,7));benda(1000,900,canting,540+250*Math.cos(a)*(.6+.4*Math.sin(t*.7)),1130+230*Math.sin(a),{z:.95,r:5*Math.sin(t*2),a:q});kain(t,{motif:'truntum',lipat:.3,kotak:[-60,1690,1140,2020],kelim:22})}
  else if(t<20.15){langit({t});kain(t,{motif:'parang',x:540,y:1290,w:900,h:1240,lipat:.85,kelim:26,buka:p(t,10,13.4)});benda(1100,120,()=>{bidang([[-520,-16],[0,-22],[520,-16],[524,18],[0,24],[-524,18]],'#8c5523',{tinta:7,serat:0});for(const x of [-430,-150,150,430])bidang([[x-16,-34],[x+16,-34],[x+18,52],[x-18,52]],'#c98a3a',{tinta:5,bayang:0})},540,672)}
  else{kain(t,{motif:'kawung',lipat:.45,kosong:[110,230,970,1690],sudut:130,geser:[0,-t*9]});benda(1000,1000,()=>kawungBesar(t,20),540,1180,{z:.86*pegas(t,20.4,1.2,4),r:t*1.5})}
  teks('Setitik malam jatuh',540,380,124,t,-.4,4.6);teks('tumbuh jadi kawung',540,380,124,t,5.2,10.1);teks('Lerengnya bernama parang',540,370,116,t,10.5,15.2);teks('pantang surut seperti ombak',540,370,112,t,15.8,20.1);teks('Kendalikan diri',540,440,124,t,20.6,0,{l:760});teks('itu pesan kawung',540,690,64,t,22,0,{f:B,l:760});
  sapu(t,9);sapu(t,19)}
