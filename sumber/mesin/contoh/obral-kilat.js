// Obral Kilat: diskon menghantam layar, harga lama dicoret, tas belanja meledak, lalu hitung mundur
function draw(t){langit({t});
  if(t<10.15){if(t<5.2){const a=p(t,4.5,5.1);ledakanBintang(t,540,1130,400,{k:p(t,.1,.9)-a,teks:' ',warna:'#e4002b'});angkaDiskon(t,540,1130,'70%',{k:p(t,.5,1.1)-a,ukuran:430,warna:'#ffd400'});kuponSobek(t,560,1600,{k:p(t,1.8,2.6)-a,sobek:p(t,3.4,4.4),z:.86})}else{hargaCoret(t,540,800,'Rp 899.000','Rp 269.000',{k:p(t,5.2,5.8),coret:p(t,6.2,6.8),maju:p(t,6.9,7.5)});ledakanBintang(t,790,1500,200,{k:p(t,7.6,8.2),teks:'HEMAT\n70%'});pengerasSuara(t,360,1480,.8,{k:p(t,7.2,8)})}pitaObral(t,1770,'DISKON 12.12',{k:p(t,.8,1.6),sudut:-4})}
  else if(t<20.15){tasBelanja(t,540,1330,1.12,{k:p(t,10.2,11),isi:p(t,11.2,13.4)});ledakanBintang(t,850,1560,170,{k:p(t,14.8,15.5),teks:'GRATIS\nONGKIR',warna:'#1a1200',warna2:'#ffffff'})}
  else{pitaObral(t,760,'CUCI GUDANG',{k:p(t,20.2,21),sudut:-6,warna:'#1a1200'});hitungMundur(t,540,1110,{k:p(t,20.5,21.3),sisa:7532});angkaDiskon(t,540,1520,'SEKARANG',{k:p(t,22.6,23.2),ukuran:220,warna:'#e4002b'})}
  teks('Harga jatuh',540,300,140,t,-.4,4.8);teks('coret yang lama',540,300,130,t,5.2,10.1);teks('Borong semua',540,300,140,t,10.6,15);teks('ongkir gratis',540,300,140,t,15.4,20.1);teks('Waktu menipis',540,300,140,t,20.6);
  sapu(t,9);sapu(t,19)}
