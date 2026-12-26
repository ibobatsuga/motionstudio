// Undangan Acara: amplop terbuka, tanggal dibalik, pin jatuh, lalu tiket dicetak dan disobek
function draw(t){langit({t});
  if(t<10.15){if(t<5.3)amplopUndangan(t,540,1230,1.04,{k:p(t,-.2,.8)-p(t,4.5,5.2),buka:p(t,1,3,'lurus'),judul:'Workshop\nMelukis',sub:'Sabtu, 16 Januari'});else kalenderAcara(t,540,1160,1.06,{k:p(t,5.2,6),dari:3,ke:16,bulan:'JANUARI',hari:'Sabtu',maju:p(t,5.8,8,'lurus'),lingkar:p(t,8.2,9)})}
  else if(t<20.15){if(t<15.3){petaTempat(t,540,1080,940,900,{k:p(t,10.2,11)-p(t,14.5,15.2),jatuh:p(t,11.2,12.8,'lurus'),nama:'Sanggar Rupa',alamat:'Jalan Kenanga 12, lantai 2'})}else rincianAcara(t,540,1180,[['kalender','Sabtu','16 Januari'],['jam','09.00','sampai pukul 12.00'],['tempat','Sanggar Rupa','lantai 2'],['harga','Gratis','alat sudah tersedia']],{k:p(t,15.2,17.4,'lurus'),h:220})}
  else{const T={judul:'Workshop\nMelukis',tanggal:16,bulan:'Januari',jam:'09.00',tempat:'Sanggar Rupa'};if(t<25.7)cetakTiket(t,540,640,.98,{...T,k:p(t,20.3,21)-p(t,24.9,25.6),maju:p(t,21,24.2,'lurus')});else tiketAcara(t,540,1200,1.04,{...T,k:p(t,25.7,26.5),sudut:-4,sobek:p(t,27.2,28.4,'lurus')})}
  teks('Kamu diundang',540,300,104,t,-.4,4.8);teks('catat harinya',540,300,104,t,5.2,10.1);teks('Ini tempatnya',540,300,104,t,10.6,15);teks('semua jelas',540,300,112,t,15.4,20.1);teks('Ambil tiketmu',540,300,104,t,20.6);
  sapu(t,9);sapu(t,19)}
