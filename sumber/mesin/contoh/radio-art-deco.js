// Radio Art Deco: radio menyala memancarkan undangan, kota bertingkat dengan kipas emas, lalu sulang di dalam bingkai
function draw(t){langit({t,nyala:p(t,0,1.6)});
  if(t<10.15){gelombangRadio(t,540,1200,560,{k:p(t,1.6,2.6)});radioDeco(t,540,1730,1.16,{k:p(t,.1,1),nyala:p(t,1,1.8),frek:.5+.38*Math.sin(t*.7)})}
  else if(t<20.15){kipasDeco(t,540,1130,420,{k:p(t,11.4,13),bilah:11});gedungDeco(t,230,1760,.62,{k:p(t,10.9,12.2)});gedungDeco(t,850,1760,.62,{k:p(t,10.9,12.2)});gedungDeco(t,540,1790,.98,{k:p(t,10.3,11.8),lampu:p(t,12,14)})}
  else{const b=bingkaiDeco(t,540,1180,860,1080,{k:p(t,20.3,22)});kipasDeco(t,540,b[1]+330,270,{k:p(t,21.6,22.8),bilah:9});gelasDeco(t,540,1400,1.12,{k:p(t,21.2,22.2),sulang:p(t,23.4,24.3,'lurus')})}
  teks('Gala malam',540,300,120,t,-.4,4.8);teks('di hotel baru',540,300,116,t,5.2,10.1);teks('Lantai puncak',540,300,116,t,10.6,15);teks('musik langsung',540,300,112,t,15.4,20.1);teks('Datanglah\nberdansa',540,300,116,t,20.6);
  sapu(t,9);sapu(t,19)}
