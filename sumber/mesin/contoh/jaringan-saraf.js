// Jaringan Saraf: sinyal menjalar di jaringan berlapis, kalimat dipecah lalu ditebak kelanjutannya, dan kata mengelompok menurut makna
function draw(t){langit({t});
  if(t<10.15)jaringSaraf(t,540,1190,760,1000,{k:p(t,.1,2.4),lapis:[3,5,5,2]});
  else if(t<20.15){tokenKata(t,540,790,['Kucing','ku','suka'],{k:p(t,10.3,11.2),pecah:p(t,11.6,12.4),ukuran:100});perhatianKata(t,540,1150,['Kucing','ku','suka','...'],{k:p(t,13,14.4),fokus:3,bobot:[1,.35,.8,0],ukuran:72});barPeluang(t,540,1590,860,[['tidur',.72],['makan',.18],['terbang',.02]],{k:p(t,15.4,16.8)})}
  else gugusKata(t,540,1190,390,{k:p(t,20.3,21.3),kumpul:p(t,21.8,24),label:['hewan','makanan','kota']});
  teks('Cara AI belajar',540,300,112,t,-.4,4.8);teks('dari contoh',540,300,116,t,5.2,10.1);teks('Kata dipecah',540,300,112,t,10.6,15);teks('lalu ditebak',540,300,112,t,15.4,20.1);teks('Makna mirip,\nletak dekat',540,300,108,t,20.6);
  sapu(t,9);sapu(t,19)}
