const payung=(t,k)=>{ // payung: ruas berlipat, rusuk, gagang melengkung
  const u=k*420,v=[-1,-.62,-.22,.22,.62,1];kuas([[0,-190],[4,120],[6,330],[40,392],[92,372],[96,330]],26,'#f2d9a8');kuas([[0,-190],[4,120],[6,330],[40,392],[92,372],[96,330]],12,'#c58b4a');
  for(let i=0;i<5;i++){const a=v[i]*u,b=v[i+1]*u,m=(a+b)/2,y=q=>-40+60*(q/u)**2*k;bidang([[0,-250,1],[a*.62,-206],[a*.94,-110],[a,y(a),1],[m,y(m)-34*k],[b,y(b),1],[b*.94,-110],[b*.62,-206]],i%2?'#f4f9ff':'#e4572e',{tinta:8,serat:6});
    benda(0,0,()=>megaKecil(m*.72,-118,86*k,i),0,0)}
  bulat(0,-262,15,'#f2d9a8',{s:'#0b2347',w:6})};
const megaKecil=(x,y,l,i)=>{for(let j=0;j<3;j++)kuas([[x-l*(.5-.14*j),y+14-j*9],[x-l*.2,y-l*(.30-.08*j)],[x+l*.2,y-l*(.30-.08*j)],[x+l*(.5-.14*j),y+14-j*9]],6-j,i%2?'#1f4f91':'#ffd9c8')};
const hujan=(t,n,a)=>{for(let i=0;i<n;i++){const u=(t*(.5+.2*rand(i))+rand(i+9))%1,x=W*rand(i+3),y=880+(H-700)*u;arus(t,[[x,y-100],[x-6,y-50],[x-10,y]],v=>14*a*v,{warna:['#eef6ff','#a9d0f5','#5f9ddb','#ffffff'],garis:1,tinta:0})}};
const tumpuk=(t,y,k)=>{mega(t,W*.12,y+60,900,{bibit:3,k});mega(t,W*.92,y,880,{bibit:5,k});mega(t,W*.5,y+250,1150,{bibit:8,k});mega(t,W*.05,y+440,900,{bibit:2,k});mega(t,W*.98,y+470,980,{bibit:6,k})};
function draw(t){
  if(t<10.15){langit({t});surya(540,mix(1180,840,p(t,-.4,4,out)),190,{t,g:.6});sinar(t,540,mix(1180,840,p(t,-.4,4,out)),{warna:'#5f9ddb',a:.20,n:26,r0:250});
    mega(t,200,960,560,{bibit:1,k:pegas(t,.4,1.4)});mega(t,900,1080,620,{bibit:4,k:pegas(t,.8,1.4)});tumpuk(t,mix(1500,1260,p(t,0,5,out)),1)}
  else if(t<20.15){langit({t,atas:'#123a70',tengah:'#1f4f91',bawah:'#3f7fc0'});mega(t,230,740,620,{bibit:7});mega(t,900,820,560,{bibit:9});hujan(t,16,1);
    benda(1000,1000,()=>payung(t,Math.max(.12,pegas(t,11,1.3,4))),540,1180+10*Math.sin(t*1.4),{z:1.02,r:4*Math.sin(t)});tumpuk(t,1530,1)}
  else{langit({t});sinar(t,540,1060,{warna:'#5f9ddb',a:.26,n:30,r0:270});surya(540,1060,240*pegas(t,21,1.2,4),{t,g:.6});mega(t,540,1090,820,{bibit:8,k:pegas(t,21.5,1.4)});tumpuk(t,1360,1)}
  teks('Mendung datang lagi?',540,370,130,t,-.4,4.8);teks('Tarik napas. Tunggu sebentar.',540,370,116,t,5.4,10.1);teks('Sabar itu payung',540,370,130,t,10.5,15.2);teks('yang kita buka sendiri',540,370,120,t,15.8,20.1);teks('Langit pasti cerah',540,400,140,t,20.6,0);
  sapu(t,9);sapu(t,19)}
