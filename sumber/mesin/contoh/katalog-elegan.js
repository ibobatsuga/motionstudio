// Katalog Elegan: tas di atas podium, parfum dengan kain sutra, lalu sepatu di ceruk lengkung
function draw(t){langit({t});
  if(t<10.15){const w=t<5.4,k2=p(t,5.4,6.6);alasPamer(t,540,1480,660,240,{k:p(t,-.2,1)});rantingVas(t,925,1130,.62,{k:p(t,.4,1.8)});tasKulit(t,500,1026,.98,{k:w?p(t,.1,1.3)-p(t,4.6,5.4):k2,jenis:w?'tote':'kotak',warna:w?'#8c6a4f':'#5e2f2a'});labelKatalog(t,540,1760,w?'Nura Tote':'Senja Mini',w?'kulit sapi asli':'gesper emas',{k:w?p(t,1.2,2.2)*(1-p(t,4.9,5.3)):p(t,6.4,7.4)})}
  else if(t<20.15){alasPamer(t,540,1050,580,960,{k:p(t,10.2,11.4),jenis:'lengkung'});kainSutra(t,540,1440,1400,330,{k:p(t,10.4,12.2),warna:'#b59a7c'});botolParfum(t,540,1050,.92,{k:p(t,10.8,12),semprot:p(t,15.6,18.4,'lurus')});labelKatalog(t,540,1760,'Senja','melati dan cendana',{k:p(t,12.2,13.2)})}
  else{alasPamer(t,540,1450,840,300,{k:p(t,20.2,21.4),jenis:'undak'});sepatuHak(t,520,1112,1,{k:p(t,20.6,21.8),warna:'#241c17'});labelKatalog(t,540,1760,'Koleksi Baru','tersedia hari ini',{k:p(t,22,23)})}
  teks('Satu yang tepat',540,300,104,t,-.4,4.8);teks('untuk setiap hari',540,300,104,t,5.2,10.1);teks('Tinggal lama',540,300,112,t,10.6,15);teks('di ingatan',540,300,112,t,15.4,20.1);teks('Temukan milikmu',540,300,104,t,20.6);
  sapu(t,9);sapu(t,19)}
