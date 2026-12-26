// Mesin Ketik: surat untuk ibu. Diketik huruf demi huruf, dibaca ulang dengan foto, lalu dimasukkan amplop
function draw(t){const j=(a,b)=>p(t,a,b,'lurus');langit({t});
  if(t<10.15){mesinKetik(t,540,1170,.98,['Ibu,','aku sudah makan.','Nasi di sini enak,','tapi tidak seperti','masakan Ibu.'],{k:p(t,-.9,.2),ketik:j(.2,8.8)})}
  else if(t<20.15){ketikSurat(t,540,1130,860,1180,['Ibu,','hujan turun sejak pagi.','Aku ingat payung biru','yang selalu Ibu bawa','ke gerbang sekolah.','','Aku rindu.'],{k:p(t,10.2,11),kop:'12 Mei',huruf:58,ketik:j(10.8,18.6),merah:6,sudut:-1.5});fotoKlip(t,790,1500,.72,{k:p(t,14.6,15.6),isi:'sepeda',keterangan:'aku, 7 th',sudut:7})}
  else{suratAmplop(t,540,1130,1.12,{k:p(t,20.3,21.1),buka:1-p(t,23.4,24.2),surat:1-p(t,21.8,23.2),sudut:-2});capPos(t,740,1345,.80,{k:j(24.8,25.8),kota:'BANDUNG',tanggal:'12 MEI'});tombolHuruf(t,'rindu',540,740,.72,{k:j(23,24),tekan:j(24.4,27.6)*5})}
  teks('Surat untuk Ibu',540,330,108,t,-.4,4.6);teks('diketik pelan',540,330,112,t,5.2,10.1);teks('Dibaca lagi',540,330,116,t,10.6,15);teks('satu kata tersisa',540,330,100,t,15.5,20.1);teks('Kirim sebelum sore',540,330,96,t,20.6);
  sapu(t,9);sapu(t,19)}
