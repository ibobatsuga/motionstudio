// Garis Tunggal: benang kusut menjadi bohlam, tunas tumbuh menjadi pohon, lalu jalan pulang ke rumah dan matahari terbit
function draw(t){langit({t});
  if(t<10.15){const a=t<5.4;garisUtama(t,540,1130,1.36,{k:p(t,-1,1.8),dari:a?'lurus':'kusut',ke:a?'kusut':'bohlam',ubah:a?p(t,1.2,3.4):p(t,5.4,7.4),tebal:17,titik:a?1:mix(1,.5,p(t,5.4,7.6))})}
  else if(t<20.15){const a=t<15.4;garisUtama(t,540,1130,1.36,{dari:a?'bohlam':'tunas',ke:a?'tunas':'pohon',ubah:a?p(t,11,13):p(t,15.4,17.4),tebal:17,titik:a?.5:mix(.5,.56,p(t,15.4,17.4))})}
  else{const a=t<25;garisUtama(t,540,1130,1.36,{dari:a?'pohon':'rumah',ke:a?'rumah':'terbit',ubah:a?p(t,21,23):p(t,25,27),tebal:17,titik:a?mix(.1,.42,p(t,21,25)):mix(.42,.5,p(t,25,27))})}
  teks('Ide itu kusut',540,300,120,t,-.4,4.8);teks('lalu menyala',540,300,120,t,5.2,10.1);teks('Rawat pelan',540,300,124,t,10.6,15);teks('biar tumbuh',540,300,124,t,15.4,20.1);teks('Satu garis,\nsatu tujuan',540,300,116,t,20.6);
  sapu(t,9);sapu(t,19)}
