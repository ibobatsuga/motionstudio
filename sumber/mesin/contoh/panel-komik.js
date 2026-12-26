// Panel Komik: panel miring menghantam, jagoan berjubah, ledakan kata, garis laju, balon kata
function draw(t){langit({t});
  if(t<10.15){const [x,y]=panelKomik(t,540,1160,900,760,{miring:-4,k:p(t,.5,1,'lurus'),latar:'ledak',warna:'#1c7ed6'});jagoan(t,x-60,y+330,.9,{pose:'tinju',lambang:'U',k:p(t,.9,1.6)});
    ledakan(t,800,880,'BAM!',{k:p(t,1.8,2.4,'lurus'),ukuran:160})}
  else if(t<20.15){const [x1,y1]=panelKomik(t,540,880,900,500,{miring:5,k:p(t,10.5,11,'lurus'),latar:'laju',warna:'#e6322e'});const fx=mix(-200,600,p(t,11,12.6,'back'));
    jagoan(t,fx,y1,.7,{pose:'terbang',lambang:'U'});const [x2,y2]=panelKomik(t,540,1480,900,520,{miring:-5,k:p(t,13,13.5,'lurus'),latar:'titik',warna:'#fff5bf'});
    balonKata(t,x2,y2-20,'Pesanan siap dalam lima menit!',{k:p(t,13.6,15.2,'lurus'),ukuran:54,lebar:600,ekor:[-200,190]})}
  else{const [x,y]=panelKomik(t,540,1220,940,900,{k:p(t,20.4,20.9,'lurus'),latar:'titik',warna:'#ffffff'});garisLaju(t,x,y+40,{k:p(t,21,21.6),jari:330,n:44});jagoan(t,x,y+420,1.05,{lambang:'U',k:p(t,20.9,21.6)});
    ledakan(t,820,820,'WOW!',{k:p(t,22,22.6,'lurus'),ukuran:170,warna:'#ffe14d',warna2:'#e6322e',warnaTeks:'#1c7ed6'})}
  teks('Pahlawan UMKM',540,300,116,t,-.4,4.8);teks('siap beraksi!',540,300,116,t,5.2,10.1);teks('Kirim cepat',540,300,116,t,10.6,15);teks('secepat kilat',540,300,112,t,15.4,20.1);teks('Kamu pahlawan\nberikutnya!',540,300,104,t,20.6);
  sapu(t,9);sapu(t,19)}
