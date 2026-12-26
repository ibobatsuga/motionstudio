// Cetak Biru: garis plotter, bidang berarsir bertepi putih, ukuran yang menghitung naik
const tanah=t=>bukit(t,1580,{tinggi:0,pj:900,warna:'#9cc8ff'});
const menara=(t,a)=>benda(420,820,()=>{bidang([[-170,380,1],[170,380,1],[90,-380,1],[-90,-380,1]],'#0b2f61');for(let i=1;i<5;i++)kuas([[-170+i*16,380-i*152],[170-i*16,380-i*152]],5,'#ffffff');kotak(-44,250,88,130,40,'#1d5aa6');bulat(0,-170,34,'#1d5aa6')},540,1170,{a,tetap:'menara'});
const baling=(t,x,y,r,v)=>benda(r*2+60,r*2+60,()=>{for(let i=0;i<4;i++){X.save();X.rotate(i*Math.PI/2);bidang([[-14,0,1],[14,0,1],[16,-r,1],[-16,-r,1]],'#1d5aa6');bidang([[16,-r*.28,1],[80,-r*.32,1],[72,-r,1],[16,-r,1]],'#0b2f61');X.restore()}bulat(0,0,30,'#ffffff')},x,y,{r:t*v,tetap:'baling'+r});
function draw(t){
  if(t<10.15){langit({t});tanah(t);plot(t,[[370,1580],[710,1580],[630,800],[450,800]],{tutup:1,j:p(t,.2,3,'lurus')});menara(t,p(t,2.8,3.6));if(t>3.4)baling(t,540,800,300,p(t,3.4,6)*40);
    dimensi(t,180,1580,180,800,{j:p(t,4,6),nilai:24,satuan:' m'})}
  else if(t<20.15){langit({t});rodaGigi(t,420,1080,250,{gigi:20,putar:24});rodaGigi(t,420+250+130,1080,130,{gigi:10,putar:-46,sudut:18});plot(t,[[110,770],[990,770],[990,1390],[110,1390]],{tutup:1,j:p(t,10.4,12.4,'lurus')});
    dimensi(t,420,1390,800,1390,{j:p(t,12.6,14.6),nilai:2.4,desimal:1,satuan:' m',jarak:90});potongan(t,920,820,{k:p(t,14,14.6),label:'A',no:'2',r:180})}
  else{langit({t});tanah(t);menara(t,1);baling(t,540,800,300,60);plot(t,[[40,600],[210,600]],{j:p(t,20.6,21.6,'lurus')});plot(t,[[60,680],[220,680]],{j:p(t,21,22,'lurus')});plot(t,[[30,760],[200,760]],{j:p(t,21.4,22.4,'lurus')});
    dimensi(t,940,1580,940,800,{j:p(t,22,24),nilai:24,satuan:' m'})}
  teks('Kincir angin',540,300,116,t,-.4,4.8);teks('tingginya 24 meter',540,300,104,t,5.2,10.1);teks('Di dalamnya',540,300,110,t,10.6,15);teks('roda gigi berputar',540,300,104,t,15.4,20.1);teks('Angin jadi tenaga',540,300,108,t,20.6);
  sapu(t,9);sapu(t,19)}
