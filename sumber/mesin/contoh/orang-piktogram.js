// Orang Piktogram: kerumunan masuk, seperempatnya berganti warna, berkumpul ulang, lalu perbandingan. Angka hanya ilustrasi
function draw(t){langit({t});const j=(a,b)=>p(t,a,b,'lurus');
  if(t<10.15){kerumun(t,540,1610,40,{k:j(-.8,1.8),dari:'kotak',kolom:8,jarak:112,bagian:[10,30],warna:[P[4],P[3]],ubah:j(4.6,6.6),sorot:t>6.4?0:null,pose:'angkat'})}
  else if(t<20.15){angkaOrang(t,540,760,{k:p(t,10.1,11.3),a:1,dari:4,besar:330});const g=kerumun(t,540,1580,40,{k:j(9.8,11.2),dari:'kotak',ke:'kelompok',kolom:10,kolomKe:6,sela:1.6,jarak:70,h:108,bagian:[10,30],warna:[P[4],P[3]],maju:j(12.4,15.6)});
    kurungKelompok(t,...g[0],1640,['10 orang','rutin menabung'],{k:p(t,15.6,16.6),warna:P[4]});kurungKelompok(t,...g[1],1640,['30 orang','belum rutin'],{k:p(t,16.2,17.2)})}
  else{bandingOrang(t,540,1150,[['Punya celengan',72],['Punya rekening',58],['Menabung rutin',25]],{k:j(20.2,24.6),baris:330});balonOrang(t,330,1690,{k:p(t,25,26),isi:'Mulai dari kecil saja',lebar:320,sisi:'kanan'});orangPikto(t,660,1860,270,{k:p(t,24.4,25.4),pose:'lambai',warna:P[4],jenis:'wanita'})}
  teks('Dari 40 orang',540,300,132,t,-.4,4.8);teks('berapa menabung?',540,300,116,t,5.2,10.1);teks('Hanya segini',540,300,136,t,10.6,15);teks('sisanya nanti dulu',540,300,112,t,15.4,20.1);teks('Niat ada, rutin belum',540,300,98,t,20.6);
  sapu(t,9);sapu(t,19)}
