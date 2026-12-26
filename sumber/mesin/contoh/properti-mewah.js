// Properti Mewah: rumah tergambar naik lalu lampunya menyala, denah diperbesar, lokasi, lalu kunci
function draw(t){langit({t});
  if(t<10.15){palemSenja(t,110,1180,.86,{k:p(t,.6,2)});palemSenja(t,985,1230,.7,{k:p(t,.9,2.3)});rumahMewah(t,540,1290,1,{k:p(t,-.2,2.8),nyala:p(t,2.6,5)});rincianProperti(t,540,800,[['4','kamar'],['240 m\u00B2','luas'],['2','garasi']],{k:p(t,5.6,7.2)})}
  else if(t<20.15){if(t<15.2)denahRumah(t,540,1180,900,{k:p(t,10.2,12.4)-p(t,14.4,15.2),sorot:2,perbesar:p(t,12.8,14.2)});else lokasiSekitar(t,540,1150,440,{k:p(t,15.2,17.4)})}
  else{rumahMewah(t,540,1290,1,{jenis:'villa',k:p(t,20.2,22.4)-p(t,24.4,25.6),nyala:p(t,22,23.6)});bingkaiEmas(t,540,1170,960,1290,{k:p(t,21,22.8)});kunciEmas(t,540,1190,1.1,{k:p(t,25.2,26.2)})}
  teks('Pulang ke sini',540,300,112,t,-.4,4.8);teks('saat senja tiba',540,300,112,t,5.2,10.1);teks('Ruang yang lega',540,300,108,t,10.6,15);teks('dekat stasiun',540,300,112,t,15.4,20.1);teks('Kunci menanti',540,300,112,t,20.6);
  sapu(t,9);sapu(t,19)}
