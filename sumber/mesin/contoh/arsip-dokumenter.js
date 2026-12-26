// Arsip Dokumenter: kamera menyusuri naskah berketik, foto lama bersudut, cap merah, dan coretan spidol
function draw(t){langit({t});
  if(t<10.15){const u=p(t,.2,10);dokumen(t,540,mix(1200,1150,u),mix(1.2,1.3,u),{k:p(t,.2,1.4),judul:'NASKAH',baris:12,sensor:0,klip:1,sudut:0});
    tandai(t,mix(354,338,u),mix(874,796,u),250,{k:p(t,3,3.8)});stempel(t,760,1540,'ASLI',{k:p(t,5.6,6.2),sudut:-10,ukuran:84});teks('1945',540,1800,64,t,6.4,0,{label:1})}
  else if(t<20.15){const u=p(t,10.4,20);fotoArsip(t,540,mix(1150,1110,u),mix(1.4,1.5,u),{k:p(t,10.4,11.6),isi:'kerumunan',keterangan:'Jakarta, pagi hari',sudut:3});
    tandai(t,560,mix(1050,1010,u),460,{k:p(t,13.2,14),jenis:'lingkar'})}
  else{const u=p(t,20.4,30);dokumen(t,540,mix(1180,1130,u),mix(1.2,1.3,u),{k:p(t,20.4,21.6),judul:'MAKLUMAT',jenis:'surat',baris:9,sensor:3,coret:p(t,22,23.6),sudut:1});
    stempel(t,770,1560,'SAH',{k:p(t,24.4,25),sudut:-12,ukuran:96})}
  teks('Agustus 1945',540,300,108,t,-.4,4.8);teks('sebuah naskah',540,300,108,t,5.2,10.1);teks('Pagi itu',540,300,116,t,10.6,15);teks('rakyat berkumpul',540,300,100,t,15.4,20.1);teks('Lahirnya\nsebuah bangsa',540,300,104,t,20.6);
  sapu(t,9);sapu(t,19)}
