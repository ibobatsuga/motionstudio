// Meja Redaksi: halaman depan jatuh, grafik garis dengan catatan pena, lalu batang dan kutipan. Angka hanya ilustrasi
function draw(t){langit({t});const j=(a,b)=>p(t,a,b),B1=['Jan','','Mar','','Mei','','Jul','','Sep','','','Des'];
  if(t<10.15){const a=j(4.6,5.8);halamanDepan(t,mix(540,300,a),mix(1160,1290,a),mix(800,560,a),{k:j(-.3,.8),nama:'Kabar Pagi',judul:'Harga beras naik pelan',gambar:'beras',tanggal:'Edisi Desember',sudut:-3});
    fotoKoran(t,730,980,560,420,{k:j(5.2,6.4),kertas:true,gambar:'pasar',keterangan:'Pasar pagi, hari Senin',sudut:2});catatanPena(t,650,1440,'naik tipis tiap bulan',{k:j(6.4,8),lebar:380,besar:64})}
  else if(t<20.15){const f=grafikKoran(t,540,1130,880,760,{k:j(10,10.8),maju:p(t,10.4,13.4,'lurus'),satuan:'ribu rupiah',min:12,max:16,desimal:0,label:B1,seri:[{nama:'Beras medium',data:[12.8,13,13.4,13.3,13.6,14,14.1,14.6,15,14.8,14.4,14.2]},{nama:'Tahun lalu',data:[12.2,12.3,12.3,12.5,12.6,12.6,12.8,12.9,13,13.1,13,13.1]}]});
    catatanPena(t,170,800,'puncak saat kemarau',{ke:f(8),lingkar:44,k:j(14,15.8),lebar:330,besar:62});sumberKoran(t,540,1720,'data ilustrasi untuk contoh',{k:j(12,13),w:880})}
  else{batangKoran(t,540,990,880,560,[['Beras',14.2],['Gula',17.5],['Minyak',18.9],['Telur',28.4]],{k:p(t,20.2,22.4,'lurus'),sorot:3,desimal:1});kutipanKoran(t,540,1640,860,{k:j(23.2,24),maju:p(t,23.4,26,'lurus'),isi:'Telur yang paling terasa di dapur kami.',dari:'Ibu Rini, pedagang nasi',besar:62})}
  teks('Beras naik lagi',540,300,124,t,-.4,4.8);teks('pelan tapi pasti',540,300,120,t,5.2,10.1);teks('Setahun terakhir',540,300,120,t,10.6,15);teks('puncaknya September',540,300,104,t,15.4,20.1);teks('Bukan cuma beras',540,300,112,t,20.6);
  sapu(t,9);sapu(t,19)}
