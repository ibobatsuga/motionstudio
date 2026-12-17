const gonjong=(x,y,l,h)=>{ // atap gonjong bersusun
  bidang([[x-l,y-h,1],[x-l*.80,y-h*.66],[x-l*.44,y-h*.42],[x,y-h*.35],[x+l*.44,y-h*.42],[x+l*.80,y-h*.66],[x+l,y-h,1],[x+l*.95,y-h*.45],[x+l*.90,y+14,1],[x,y+20],[x-l*.90,y+14,1],[x-l*.95,y-h*.45]],'#e2b23c',{tinta:7,serat:22});for(const s of [-1,1]){bidang([[x+s*l-7,y-h+8],[x+s*l,y-h-70,1],[x+s*l+7,y-h+8]],'#ffe9b8',{tinta:4,bayang:0})}};
const gadang=()=>{ // rumah gadang: atap, dinding ukir, jendela, tiang, tangga
  for(const x of [-330,-198,-66,66,198,330])bidang([[x-13,150,1],[x+13,150,1],[x+15,300,1],[x-15,300,1]],'#b5802a',{tinta:5,bayang:0});bidang([[-400,-60,1],[400,-60,1],[366,164,1],[-366,164,1]],'#5c0f25',{tinta:8,bayang:0});
  for(let j=0;j<2;j++)for(let i=0;i<13;i++)bidang([[-348+i*58,-40+j*170],[-326+i*58,-26+j*170],[-348+i*58,-8+j*170],[-370+i*58,-26+j*170]],i%2?'#e2b23c':'#f0cb62',{tinta:0,bayang:0});
  for(let i=0;i<6;i++){const x=-300+i*120;bidang([[x-32,12],[x,-6],[x+32,12],[x+32,104,1],[x-32,104,1]],'#e2b23c',{tinta:5});bidang([[x-18,24],[x,14],[x+18,24],[x+18,92,1],[x-18,92,1]],'#33060f',{tinta:3,bayang:0});kuas([[x,18],[x,92]],5,'#f0cb62')}
  gonjong(0,-230,170,250);gonjong(0,-150,310,260);gonjong(0,-62,470,250);bidang([[-70,150,1],[70,150,1],[104,306,1],[-104,306,1]],'#e2b23c',{tinta:6,bayang:0});for(let i=0;i<5;i++)kuas([[-76-i*6,176+i*28],[76+i*6,176+i*28]],7,'#33060f')};
const carano=t=>{ // carano: cawan berkaki, sirih, pinang
  for(let i=0;i<9;i++)taruh(-170+i*42,-110,-40+i*10+3*Math.sin(t*1.3+i),1,()=>{bidang([[0,30],[-44,-30],[-52,-96],[0,-178,1],[52,-96],[44,-30]],i%2?'#b5802a':'#f0cb62',{tinta:6});kuas([[0,16],[2,-70],[0,-150]],5,'#33060f')});
  bidang([[-310,-110],[0,-86],[310,-110],[286,0],[180,84],[70,112],[-70,112],[-180,84],[-286,0]],'#e2b23c',{tinta:9,serat:18});bidang([[-326,-128],[0,-146],[326,-128],[330,-100],[0,-72],[-330,-100]],'#ffe9b8',{tinta:7,bayang:0});
  for(let i=0;i<7;i++)bidang([[-198+i*66,-30],[-180+i*66,0],[-198+i*66,34],[-216+i*66,0]],'#7a1430',{tinta:4,bayang:0});bidang([[-60,106],[60,106],[44,170],[90,236],[170,280,1],[-170,280,1],[-90,236],[-44,170]],'#e2b23c',{tinta:8});kuas([[-110,252],[0,262],[110,252]],8,'#7a1430')};
const suntiang=t=>{ // mahkota pengantin: lima lapis bunga emas
  for(let l=4;l>=0;l--){const n=9+l*2,r=170+l*70;for(let i=0;i<n;i++){const a=Math.PI*(1.04+.92*i/(n-1)),g=3*Math.sin(t*2.2+i+l);taruh(Math.cos(a)*r,80+Math.sin(a)*r,a*57.3+90+g,1,()=>{bidang([[0,60],[-9,20],[9,20]],'#b5802a',{tinta:3,bayang:0});for(let k=0;k<5;k++)taruh(0,0,k*72,1,()=>bidang([[0,0],[-24,-24],[0,-54],[24,-24]],(l+i)%2?'#f0cb62':'#ffe9b8',{tinta:4,bayang:0}));bulat(0,0,9,'#7a1430',{s:'#33060f',w:3})})}}
  bidang([[-190,90],[-120,20],[0,-6],[120,20],[190,90],[110,74],[0,60],[-110,74]],'#e2b23c',{tinta:8});for(let i=0;i<7;i++)bulat(-132+i*44,52-16*Math.sin(i/6*3.14),10,'#7a1430',{s:'#33060f',w:3});for(const s of [-1,1])for(let k=0;k<3;k++)kuas([[s*(206+k*26),96],[s*(212+k*26)+6*Math.sin(t*2+k),190],[s*(206+k*26),270-k*20]],12,'#f0cb62')};
function draw(t){
  if(t<10.15){langit({t});sinar(t,540,1180,{warna:'#7a1430',a:.6,n:30,r0:60});benda(1120,900,gadang,540,mix(1560,1270,p(t,-1,2.6,out)),{z:1.02,tetap:'gadang'});kain(t,{motif:'pucuk',lipat:.25,kotak:[-60,1560,1140,2000],s:.95})}
  else if(t<20.15){kain(t,{motif:'tabur',lipat:.5,kosong:[-40,-60,1120,620],sudut:10});benda(900,800,()=>carano(t),540,1210+10*Math.sin(t),{z:1.18*pegas(t,10.4,1.4,4)});kain(t,{motif:'pucuk',lipat:.3,kotak:[-60,1590,1140,2000],s:.95})}
  else{kain(t,{motif:'lepus',lipat:.45,kosong:[100,220,980,1700],sudut:130});benda(1100,900,()=>suntiang(t),540,1270,{z:.86*pegas(t,20.5,1.3,4)})}
  teks('Pintu rumah terbuka',540,360,108,t,-.4,4.6);teks('untuk kabar bahagia',540,360,108,t,5.2,10.1);teks('Sirih sudah tersusun',540,360,108,t,10.5,15.2);teks('tanda kami menanti',540,360,108,t,15.8,20.1);teks('Datanglah',540,440,130,t,20.6,0,{l:800});teks('ke hari kami berdua',540,560,72,t,21.8,0,{f:B,l:800});
  sapu(t,9);sapu(t,19)}
