// Kain Afrika: koleksi musim panas. Gendang memanggil, kain dicap, lalu dipakai menari
function draw(t){langit({t});const K=.5;
  if(t<10.15){if(t<5){const q=1-p(t,4.3,5);[['cakram',1],['burung',3],['kipas',2],['bunga',5]].forEach((a,i)=>motifLilin(t,300+(i%2)*480,860+Math.floor(i/2)*500,215,{jenis:a[0],warna:a[1],ketuk:K,k:q*p(t,-.7+i*.35,.5+i*.35)}));pitaLilin(t,1740,120,{k:q*p(t,.8,2),motif:'petir',warna:2})}
    else{penabuhLilin(t,540,1800,1,{k:p(t,5,6),ketuk:K,warna:4,kain:'mata'});motifLilin(t,170,820,120,{jenis:'daun',warna:0,ketuk:K,k:p(t,5.8,6.6)});motifLilin(t,910,820,120,{jenis:'kerang',warna:1,ketuk:K,k:p(t,6.1,6.9)})}}
  else if(t<20.15){if(t<15.6){const q=1-p(t,14.9,15.6);capLilin(t,540,1170,900,640,{k:q*p(t,10.2,11.2),cap:p(t,11,14.8,'lurus'),motif:'bunga',warna:0,kolom:2,baris:2});pitaLilin(t,1660,120,{k:q*p(t,10.8,12),motif:'mata',warna:3,arah:-1})}
    else{jemurLilin(t,600,[['burung',4],['cakram',1],['petir',5]],{k:p(t,15.6,17.6),h:760});lipatLilin(t,540,1840,.62,{k:p(t,16.6,18.6,'lurus'),isi:[['kipas',2],['daun',0],['mata',3]]})}}
  else{if(t<25.2){const q=1-p(t,24.5,25.2);penariLilin(t,310,1800,.98,{k:q*p(t,20.2,21.1),ketuk:K,kain:'cakram',warna:1,ikat:5});penariLilin(t+K,790,1800,.90,{k:q*p(t,20.7,21.6),ketuk:K,kain:'bunga',warna:3,ikat:4,kulit:1,arah:-1})}
    else{bajuLilin(t,300,1000,.78,{jenis:'gaun',motif:'cakram',warna:1,k:p(t,25.2,26.1)});bajuLilin(t,800,960,.72,{jenis:'kemeja',motif:'burung',warna:2,k:p(t,25.5,26.4)});bajuLilin(t,310,1660,.52,{jenis:'tas',motif:'mata',warna:3,k:p(t,25.9,26.8)});bajuLilin(t,780,1640,.54,{jenis:'kipas',motif:'daun',warna:4,k:p(t,26.2,27.4)})}}
  teks('Motif berani',540,330,104,t,-.4,4.9);teks('ikut irama',540,330,112,t,5.4,10.1);teks('Dicap tangan',540,330,104,t,10.5,15.4);teks('dijemur angin',540,330,98,t,15.8,20.1);teks('Siap menari',540,330,108,t,20.5,25);teks('Musim panas',540,330,108,t,25.5);
  sapu(t,9);sapu(t,19)}
