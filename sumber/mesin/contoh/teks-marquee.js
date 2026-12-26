// Teks Marquee: gratis ongkir. Pita bertumpuk, kurir berangkat, kota diundi, lalu semua pita berhenti di pesan utama
function draw(t){const j=(a,b)=>p(t,a,b);langit({t});
  if(t<10.15){if(t<5.4)tumpukPita(t+1,['Gratis ongkir','Belanja dari rumah','Kurir jemput','Sampai hari ini','Tanpa ribet'],{k:p(t,-1.2,.6,'lurus'),keluar:p(t,4.6,5.3,'lurus'),fokus:[0,2.1,4.4],garis:1});
    else{pitaSilang(t,['Kemas rapi','Siap jalan','Gratis ongkir'],{k:p(t,5.2,6.6,'lurus'),y:[1080,1480,1690],sudut:[-7,6,-4]});paketJalan(t,540,1240,1.25,{k:p(t,5.7,6.6),teks:'Gratis',lompat:1.1,tinggi:80})}}
  else if(t<20.15){if(t<15.2){papanLampu(t,540,720,940,220,'Pesan sekarang, kurir langsung jalan',{k:p(t,10.3,11)-p(t,14.6,15.2),laju:34});motorKurir(t,540+p(t,14.2,15.2)*1200,1235,1.02,{k:p(t,10.6,11.8),teks:'Gratis'})}
    else{drumTeks(t,540,850,840,430,['Bandung','Surabaya','Medan','Makassar'],{k:p(t,15.2,16),putar:p(t,16.4,17.2)+p(t,17.5,18.3)+p(t,18.5,19.2)});karcisPanjang(t,1250,{k:p(t,15.6,16.6),judul:'Ongkir',isi:'Nol rupiah',h:250})}
    panahLari(t,1625,120,{k:p(t,10.4,11.4),laju:t<15.2?-420:320})}
  else{if(t<25.6){const x=p(t,24.9,25.6);if(x<1){pitaOmbak(t,'Gratis ongkir',760,{k:p(t,20.4,21.6),keluar:x});cincinTeks(t,330,1240,250,'Semua kota ikut',{k:p(t,20.8,21.8)-x,isi:'NOL\nRUPIAH'});bintangPromo(t,790,1400,225,['Ongkir','0','rupiah'],{k:p(t,21.4,22.3)-x,besar:1,ketuk:1.2,warna:'#ff5cf4'});panahLari(t,1745,110,{k:p(t,21,22)-x,laju:-300})}}
    else tumpukPita(t,['Pilih barang','Klik bayar','Tunggu di rumah'],{k:p(t,25.4,26.8,'lurus'),y:600,h:1320,fokus:[2,27,60],garis:0})}
  teks('Ongkirnya nol',540,330,116,t,-.4,4.9);teks('Paketmu siap',540,330,120,t,5.3,10.1);teks('Kurir berangkat',540,330,108,t,10.5,14.9);teks('Ke semua kota',540,330,112,t,15.3,20.1);teks('Semua ikut',540,330,120,t,20.5,25.3);teks('Tinggal duduk',540,330,116,t,25.7);
  sapu(t,9);sapu(t,19)}
