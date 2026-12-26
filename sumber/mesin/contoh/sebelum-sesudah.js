// Sebelum Sesudah: sofa kusam jadi cerah lewat garis geser, dapur lewat lensa, lalu daftar beres dan angka
function draw(t){langit({t});
  if(t<10.15){const b=t<4.6?.5+.36*Math.sin((t-1)*1.5)*p(t,.8,1.4):mix(.5+.36*Math.sin(5.4),.0,p(t,4.6,7));geserBanding(t,540,1110,900,1040,{k:p(t,-.2,.7),batas:b,isi:'sofa'});if(t>6.4)kilauBersih(t,540,1110,800,900,{k:p(t,6.4,7.2)});alatBersih(t,830,1560,.62,{k:p(t,1.2,2),jenis:t<5?'semprot':'vakum'})}
  else if(t<20.15){if(t<15.2)lensaBanding(t,540,1130,900,1060,{k:p(t,10.2,11),isi:'dapur',lensa:p(t,10.9,11.7)-p(t,14.5,15.1)});else geserBanding(t,540,1130,900,1060,{k:1,batas:1-p(t,15.6,17.4),isi:'dapur'})}
  else{angkaBanding(t,540,850,[6,'6 jam'],[2,'2 jam'],{k:p(t,20.2,22)});daftarBeres(t,540,1410,['Noda hilang','Bau segar','Kering cepat','Garansi 7 hari'],{k:p(t,21.6,23),beres:p(t,23,25.6,'lurus')})}
  teks('Sofa lama?',540,300,124,t,-.4,4.8);teks('jadi baru lagi',540,300,116,t,5.2,10.1);teks('Dapur kusam?',540,300,120,t,10.6,15);teks('lihat bedanya',540,300,116,t,15.4,20.1);teks('Lebih cepat',540,300,124,t,20.6);
  sapu(t,9);sapu(t,19)}
