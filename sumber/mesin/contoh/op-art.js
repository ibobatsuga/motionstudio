// Op Art: uji fokus. Bola menggembung, terowongan, garis yang ternyata sama, lalu mata
function draw(t){langit({t});
  if(t<10.15){if(t<5){const q=1-p(t,4.3,5);bidangOp(t,540,1150,900,1000,{jenis:'bola',k:q*p(t,-.9,.5),kuat:.25+.95*p(t,.4,3.2)});titikFokus(t,540,1150,46,{k:q*p(t,.6,1.3)});pengunjungOp(t,250,1840,.36,{k:q*p(t,.8,1.6)});pengunjungOp(t,810,1840,.36,{jenis:'anak',tunjuk:1,arah:-1,k:q*p(t,1.1,1.9)})}
    else{bidangOp(t,540,1180,940,1040,{jenis:'terowongan',k:p(t,5,6.1),laju:.9});titikFokus(t,540,1180,40,{k:p(t,6,6.7)});pengunjungOp(t,540,1850,.42,{jenis:'wanita',k:p(t,5.8,6.6)})}}
  else if(t<20.15){if(t<15.4){const q=1-p(t,14.7,15.4);samaOp(t,540,1080,860,{jenis:'panah',k:q*p(t,10.2,11.4),bukti:p(t,12.6,13.8)});labelOp(t,540,1660,620,130,'Sama panjang',{k:q*p(t,13.6,14.1)})}
    else{samaOp(t,540,1060,900,{jenis:'bulat',k:p(t,15.4,16.6),bukti:p(t,17.2,18.4)});labelOp(t,540,1660,560,130,'Sama besar',{k:p(t,18,18.5)})}}
  else{if(t<25){const q=1-p(t,24.3,25);mataOp(t,540,1140,960,{k:q*p(t,20.2,21.2),lirik:Math.sin(t*1.3)});cincinOp(t,250,1690,130,{k:q*p(t,20.8,21.8),n:4,aksen:2});cincinOp(t,830,1690,130,{k:q*p(t,21,22),n:4,aksen:1})}
    else{titikOp(t,540,1090,860,860,{dari:'mata',ke:'centang',k:p(t,25,26.4,'lurus'),ubah:p(t,26.6,27.6),aksen:1,rapat:34});bolaOp(t,540,1710,110,{k:p(t,25.8,26.6),pantul:1.2})}}
  teks('Tatap titik',540,330,92,t,-.4,4.9);teks('jangan kedip',540,330,88,t,5.3,10.1);teks('Lebih panjang',540,330,80,t,10.5,15.2);teks('Lebih besar?',540,330,86,t,15.5,20.1);teks('Matamu ditipu',540,330,80,t,20.5,24.9);teks('Fokus lulus',540,330,90,t,25.3);
  sapu(t,9);sapu(t,19)}
