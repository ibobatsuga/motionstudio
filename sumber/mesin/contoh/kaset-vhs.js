// Kaset VHS: rekaman ulang tahun buram dengan tampilan REC, kaset berlabel, televisi tabung, lalu gulung balik ke rekaman pantai
function draw(t){langit({t});
  if(t<10.15){kenangan(t,540,1140,1.15,{k:p(t,.1,.9),isi:'ulangtahun'});if(t>6&&t<6.8)gangguan(t,{a:.7,y:mix(400,1700,p(t,6,6.8))});hudRekam(t,{mode:'REC',tanggal:'JUL 17 1996',jam:'19:42:07'})}
  else if(t<20.15){kaset(t,540,mix(1500,1150,p(t,10.3,11.3)),1.2,{k:p(t,10.3,11)*(1-p(t,14,14.6)),label:'SMA 1996',sudut:-4});
    tv(t,540,1250,1,{k:p(t,14.4,15),isi:'teman'});if(t>14.2&&t<15)gangguan(t,{a:.8,y:mix(800,1600,p(t,14.2,15))});hudRekam(t,{mode:'PLAY',tanggal:'MAR 03 1996',jam:'16:05:31'})}
  else{const rw=t<22.4;kenangan(t,540,1140,1.15,{k:p(t,20.3,21),isi:'pantai'});if(rw)putarBalik(t,{a:.8*(1-p(t,22,22.4))});hudRekam(t,{mode:rw?'REW':'PLAY',tanggal:'AUG 09 1995',jam:'17:20:44'})}
  teks('Memori SMA',540,300,124,t,-.4,4.8);teks('yang terekam',540,300,120,t,5.2,10.1);teks('Diputar lagi',540,300,120,t,10.6,15);teks('di televisi',540,300,120,t,15.4,20.1);teks('Pesan dari\n1995',540,300,120,t,20.6);
  sapu(t,9);sapu(t,19)}
