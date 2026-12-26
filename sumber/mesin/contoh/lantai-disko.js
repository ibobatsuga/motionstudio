// Lantai Disko: bola cermin berputar dengan sinar warna, pelangi 70-an tergambar, lantai menyala, dan penari berambut afro bergoyang
function draw(t){langit({t});
  if(t<10.15){sinarLampu(t,540,690,{a:p(t,1,2)});pelangi(t,540,1480,440,{k:p(t,2,3.5)});bolaDisko(t,540,690,160,{k:p(t,.2,1),tali:120});
    penari(t,220,1830,.85,{k:p(t,3,3.6),ketuk:2});penari(t,860,1830,.85,{k:p(t,3.3,3.9),ketuk:2,arah:-1})}
  else if(t<20.15){sinarLampu(t,540,690,{a:p(t,10.4,11.2),n:10,warna:'#f28f3b'});pelangi(t,540,1560,520,{k:p(t,10.6,12.4)});bolaDisko(t,540,690,130,{k:p(t,10.3,10.9),tali:120});
    penari(t,540,1850,1,{k:p(t,12.6,13.2),pose:'tunjuk'})}
  else{sinarLampu(t,540,690,{a:p(t,20.4,21.2),warna:t%2<1?'#f2c14e':'#c8553d'});pelangi(t,540,1480,440,{k:p(t,20.6,22)});bolaDisko(t,540,690,170,{k:p(t,20.3,20.9),tali:120});
    penari(t,230,1830,.85,{k:p(t,21.6,22.2),pose:'putar',ketuk:2});penari(t,850,1830,.85,{k:p(t,21.9,22.5),ketuk:2,arah:-1})}
  teks('Reuni',540,300,132,t,-.4,4.8);teks('angkatan 1979',540,300,104,t,5.2,10.1);teks('Pakai baju',540,300,112,t,10.6,15);teks('terbaikmu',540,300,112,t,15.4,20.1);teks('Sabtu, 8 malam\nAula Kampus',540,300,92,t,20.6);
  sapu(t,9);sapu(t,19)}
