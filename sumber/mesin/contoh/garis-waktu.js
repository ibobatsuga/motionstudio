// Garis Waktu: kamera menyusuri satu garis dari gerobak pertama sampai sekarang
function draw(t){const A=[[1998,'Gerobak pertama','gerobak','dua menu saja'],[2005,'Toko kecil','toko','tiga orang tetangga'],[2013,'Pesanan telepon','telepon','berdering tiap pagi'],[2020,'Pindah ke layar','ponsel','pelanggan dari jauh'],[2026,'Hari ini','piala','masih resep yang sama']];
  const j=(a,b)=>p(t,a,b),m=t<20.15?j(3.4,5)+j(8,10.6)*1+j(14,15.6):3+j(21.6,23.4);langit({t,geser:m*860});
  if(t<20.15)garisWaktu(t,1430,A,{k:p(t,-.3,1.1),maju:m});
  else{garisWaktu(t,1430,A,{k:p(t,20.2,21.2),maju:m})}
  teks('Berawal di sini',540,300,120,t,-.4,4.8);teks('lalu tumbuh',540,300,128,t,5.2,10.1);teks('Kabar menyebar',540,300,120,t,10.6,15);teks('jalan berubah',540,300,124,t,15.4,20.1);teks('Sampai sekarang',540,300,120,t,20.6);
  sapu(t,9);sapu(t,19)}
