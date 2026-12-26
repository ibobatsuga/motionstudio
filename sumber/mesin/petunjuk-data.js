// Enam gaya data: peta titik, meja redaksi, dasbor malam, orang piktogram, sungai sankey, skala perbandingan. Dokumen alat dan rancangannya
Object.assign(DOK_RUPA,{
petaTitik:`- petaTitik(t,x,y,w,{k,peta,dekat,pusat,h,sumber:[{di,kuat,warna,jari}],mulai}) peta dari ribuan titik. peta: 'nusantara' (bawaan) atau 'dunia'. di = nama kota atau [bujur,lintang]. kuat 0..1 menyalakan titik di sekitarnya dan memancarkan riak. dekat 1–3 memperbesar ke pusat. Mengembalikan f: const f=petaTitik(...); f('Jakarta') memberi [x,y] kota itu, dipakai alat lain. Kota yang dikenal: Jakarta, Bandung, Semarang, Yogyakarta, Surabaya, Denpasar, Mataram, Kupang, Medan, Aceh, Padang, Pekanbaru, Palembang, Pontianak, Banjarmasin, Balikpapan, Samarinda, Nusantara, Makassar, Kendari, Manado, Ternate, Ambon, Sorong, Jayapura, Merauke, Singapura, Tokyo, Seoul, Beijing, Shanghai, Mumbai, Dubai, Jeddah, Istanbul, Kairo, Nairobi, Lagos, Johannesburg, Paris, London, Berlin, Rotterdam, Moskow, New York, Los Angeles, Meksiko, Sao Paulo, Lima, Sydney. Kota lain tulis [bujur,lintang].`,
denyutKota:`- denyutKota(t,x,y,r,{k,nama,nilai,satuan,desimal,sisi,warna}) lingkaran berdenyut di kota, dengan nama dan angka. Panggil dengan ...f('Kota'). sisi: 'kanan','kiri','atas','bawah'. r 30–60.`,
busurKirim:`- busurKirim(t,a,b,{k,ikon,warna,tinggi,jumlah}) busur tipis dari titik a ke b ([x,y]), misalnya busurKirim(t,f('Jakarta'),f('Ambon'),{k}). ikon 'pesawat' = pesawat di ujung selama k naik. Sesudah k 1, cahaya terus mengalir.`,
bolaTitik:`- bolaTitik(t,x,y,r,{k,bujur,lintang,sumber,busur:[['Jakarta','Tokyo']],kirim}) bola dunia dari titik. bujur = garis bujur di tengah; ubah pelan supaya berputar. kirim 0..1 menerbangkan busur. r 400–480.`,
kartuWilayah:`- kartuWilayah(t,x,y,w,{k,maju,nama,nilai,satuan,desimal,isi,warna}) kartu gelap berisi nama, angka yang menghitung, dan deret titik; isi 0..1. w 800–940.`,
batangTitik:`- batangTitik(t,x,y,[[nama,nilai,warna],...],{k,w,baris,satuan,sorot}) peringkat mendatar yang batangnya deretan titik. 3–6 baris, baris 150–200.`,
skalaTitik:`- skalaTitik(t,x,y,w,{k,kecil,besar}) keterangan ukuran titik dari kecil ke besar.`,
grafikKoran:`- grafikKoran(t,x,y,w,h,{k,maju,seri:[{nama,data,warna}],label,satuan,min,max,sorot,pita:[dari,ke,teks]}) grafik garis gaya koran; seri pertama disorot merah berarsir, lainnya kelabu. maju 0..1 menggambar garis. Mengembalikan f(indeks,seri) = [x,y] titik data, untuk catatanPena. label sebanyak data; kosongkan '' yang tidak perlu.`,
catatanPena:`- catatanPena(t,x,y,teks,{k,ke:[x,y],lingkar,lebar,besar,warna}) tulisan miring editor yang tertulis, dengan panah melengkung ke ke dan coretan lingkaran. x,y = kiri atas tulisan. Beri jarak minimal 120 px dari titik yang ditunjuk. Paling banyak 5 kata.`,
batangKoran:`- batangKoran(t,x,y,w,h,[[nama,nilai],...],{k,sorot,satuan,desimal}) kolom berarsir naik dari garis dasar; sorot = nomor batang merah.`,
fotoKoran:`- fotoKoran(t,x,y,w,h,{k,gambar,keterangan,kertas,sudut}) foto bertitik cetak. gambar: 'beras','sawah','pasar','kota','pelabuhan','tps'. kertas:true = berbingkai putih dan berbayang, untuk ditumpuk.`,
halamanDepan:`- halamanDepan(t,x,y,w,{k,nama,judul,gambar,tanggal,sudut}) halaman depan koran yang jatuh ke meja. nama koran karangan sendiri. judul paling banyak 5 kata. w 560–820, tingginya 1,36 kali w.`,
stempelTinta:`- stempelTinta(t,x,y,teks,{k,besar,sudut,warna}) stempel tinta menghantam: 'FAKTA','KELIRU','CEK LAGI'. besar 110–170.`,
kutipanKoran:`- kutipanKoran(t,x,y,w,{k,maju,isi,dari,besar}) kutipan besar yang muncul kata demi kata mengikuti maju. isi paling banyak 14 kata.`,
sumberKoran:`- sumberKoran(t,x,y,teks,{k,w}) garis tipis dan tulisan 'Sumber: ...' di bawah grafik.`,
panelAngka:`- panelAngka(t,x,y,w,h,{k,maju,judul,nilai,awalan,satuan,desimal,ubah,data,warna,sorot}) ubin angka: judul, angka yang menghitung, persen perubahan (minus = merah turun), dan garis kecil dari data. k menyalakan panel, maju menghitung. Setengah layar 456×430, selebar layar 936×420.`,
panelArea:`- panelArea(t,x,y,w,h,{k,maju,judul,seri:[{nama,data,warna}],label,satuan,kursor}) grafik garis bercahaya. kursor 0..1 menggeser garis baca dengan angkanya; null = tanpa kursor. 936×640.`,
panelKolom:`- panelKolom(t,x,y,w,h,{k,maju,judul,isi:[[nama,nilai],...],pilih,satuan}) kolom bersudut bulat; yang tertinggi otomatis hijau. 936×460.`,
panelCincin:`- panelCincin(t,x,y,w,h,{k,maju,judul,isi:[[nama,nilai,warna],...],total,tengah}) cincin bagian. Lebar = keterangan di kanan; persegi = di bawah. Satu bagian dengan total:100 menjadi pengukur target.`,
panelPanas:`- panelPanas(t,x,y,w,h,{k,maju,judul,baris,kolom,nilai:(i,j)=>0..1,label}) kotak-kotak panas, misalnya hari kali jam. 936×560.`,
panelUmpan:`- panelUmpan(t,x,y,w,h,{k,maju,judul,isi:[[ikon,nama,keterangan,warna],...],tampil,geser}) daftar yang masuk satu per satu. keterangan berupa angka pendek ditulis besar di kanan. geser menggulir daftar. ikon: 'uang','orang','hati','keranjang','pesan','mata','listrik','toko','rumah','makan','sekolah','sehat','jalan','air','laut','kompos','sampah','daur'.`,
pilihRentang:`- pilihRentang(t,x,y,w,['Hari','Minggu','Bulan'],i,{k}) tombol pilihan; i boleh pecahan supaya penandanya bergeser.`,
sorotPanel:`- sorotPanel(t,x,y,w,h,{k,warna,kursor}) meredupkan panel lain dan membingkai satu panel. x,y,w,h sama dengan panelnya. Gambar paling akhir sebelum teks.`,
orangPikto:`- orangPikto(t,x,y,h,{k,jenis,pose,warna,jalan,hadap,ikon}) satu orang piktogram; y = telapak kaki. jenis: 0 (bawaan),'wanita','hijab','anak','lansia','kursiroda','bayi'. pose: 'angkat','lambai','pinggang','bawa','duduk'. jalan 1 = melangkah. ikon melayang di atas kepala, sama dengan ikon panelUmpan.`,
kerumun:`- kerumun(t,x,y,n,{k,dari,ke,maju,bagian:[10,30],warna,ubah,sorot,pose,kolom,kolomKe,jarak,sela,masuk}) kerumunan n orang; y = kaki baris terbawah. dari dan ke: 'kotak','baris','lingkar','tangga','kelompok','batang'. k = berjalan masuk, maju 0..1 = pindah susunan, ubah 0..1 = warna netral menjadi warna kelompok, sorot = nomor kelompok yang melompat. Jumlah bagian harus sama dengan n. Mengembalikan g; g[i] = [x kiri,x kanan] kelompok ke-i untuk kurungKelompok.`,
bandingOrang:`- bandingOrang(t,x,y,[[nama,persen,warna],...],{k,jumlah,max,baris,satuan}) baris berisi 10 orang yang terisi warna sesuai persen. 2–4 baris, baris 270–330.`,
angkaOrang:`- angkaOrang(t,x,y,{k,a,dari,kata,besar}) angka raksasa '1 dari 4'. besar 300–380.`,
balonOrang:`- balonOrang(t,x,y,{k,isi,ikon,sisi,lebar}) balon kata. sisi 'kiri' = ekor ke kiri bawah, 'kanan' = ke kanan bawah. isi paling banyak 6 kata.`,
rumahKeluarga:`- rumahKeluarga(t,x,y,w,{k,anggota:[0,'wanita','anak'],ikon,pose}) garis rumah tergambar lalu keluarga muncul di dalamnya; y = lantai. w 700–860.`,
kurungKelompok:`- kurungKelompok(t,x0,x1,y,[teks,keterangan],{k,warna,atas}) kurung penanda di bawah kelompok; atas 1 = di atasnya.`,
sungaiSankey:`- sungaiSankey(t,x,y,w,h,{k,arah,satuan,kolom:[[{nama,nilai,warna}],...],alur:[[tingkat,dari,ke,nilai],...],sorot,kuat}) arus bercabang; lebar arus sebanding nilai. k 0..1 mengalirkan arus dari atas ke bawah. arah 'kanan' = dari kiri ke kanan. alur [0,0,1,45] = dari simpul 0 di tingkat 0 ke simpul 1 di tingkat 1. Jumlah alur keluar dan masuk harus sama dengan nilai simpulnya. sorot = nomor alur yang tetap terang; kuat 0..1. Paling banyak 5 simpul per tingkat.`,
aliranLepas:`- aliranLepas(t,[[x,y],...],{k,lebar:[awal,akhir],warna}) satu arus bebas yang melewati titik-titik itu.`,
keranAir:`- keranAir(t,x,y,z,{k,buka,jatuh,warna}) keran logam; air jatuh sepanjang jatuh px di bawah x+0. buka 0..1.`,
kolamNilai:`- kolamNilai(t,x,y,w,h,{k,maju,isi,nama,nilai,satuan,ikon,warna}) bak kaca yang terisi air berwarna sampai isi, dengan nama dan angka di bawahnya. Lebar 280 untuk tiga bak.`,
tetesIkon:`- tetesIkon(t,x,y,r,{k,ikon,nama,warna}) tetes air berikon; ikon sama dengan panelUmpan. r 90–140.`,
perahuKertas:`- perahuKertas(t,x,y,z,{k,hadap,bendera,sudut}) perahu kertas yang terayun di atas arus.`,
labelArus:`- labelArus(t,x,y,nama,nilai,{k,warna}) label putih dengan nilai di kanan.`,
bendaUkur:`- bendaUkur(t,x,y,h,jenis,{k,hadap}) satu benda setinggi h; y = dasar. jenis: 'virus','bakteri','selDarah','semut','apel','kucing','manusia','gajah','jerapah','bus','rumah','pohon','paus','pesawat','monas','piramida','menara','gunung','bulan','bumi','matahari'.`,
deretSkala:`- deretSkala(t,y,[{jenis,nama,ukuran,teks},...],f,{k,tinggi,lebar}) benda berjejer dengan perbandingan ukuran sebenarnya di atas penggaris; y = tanah. f = nomor benda yang dilihat, naik halus supaya kamera mundur. ukuran dalam meter; kosongkan untuk memakai ukuran bawaan jenisnya. Urutkan dari kecil ke besar, tiap langkah paling jauh 20 kali lipat.`,
garisUkur:`- garisUkur(t,x,y0,y1,teks,{k,warna}) garis ukur tegak berpanah dengan label.`,
kacaSkala:`- kacaSkala(t,x,y,r,jenis,{k,jumlah,dekat}) kaca pembesar berisi benda kecil; jenis sama dengan bendaUkur. r 220–300.`,
setaraBenda:`- setaraBenda(t,x,y,h,{k,maju,besar,kecil,n,kolom,w}) satu benda besar di kiri, n benda kecil ditumpuk di kanan sampai setinggi benda besar. maju menjatuhkan satu per satu. n harus sesuai perbandingan sebenarnya.`,
timbanganDua:`- timbanganDua(t,x,y,z,{k,miring,kiri:{jenis,n,k},kanan:{jenis,n,k}}) timbangan papan. miring -1 = kiri turun, 0 = seimbang, 1 = kanan turun. y = kaki timbangan.`});
Object.assign(PANDU,{
'Peta Titik':{peran:'perancang video peta data',bahan:'latar biru malam bertitik halus, peta Nusantara atau dunia dari ribuan titik yang menyala, riak cahaya dari kota, busur kiriman, dan bola dunia bertitik',alat:ALAT_DASAR+',petaTitik,denyutKota,busurKirim,bolaTitik,kartuWilayah,batangTitik,skalaTitik',motif:'',langit:' Latar biru malam dengan kisi titik; riak cahaya memancar pelan dari tengah.',tirai:'titik-titik besar tumbuh dari tengah sampai rapat lalu mengecil mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('titik bercahaya di atas gelap; kartu gelap bertepi tipis.','garis setipis busur.'),
  rancang:`- Urutan: peta menyala, mendekat ke satu daerah, peringkat, lalu gambaran luas.
- petaTitik nusantara di x 540, y 1010, w 1040, h 900. Mulai dekat 1, lalu 1,8–2,4 ke pusat daerah yang dibahas.
- Simpan hasilnya: const f=petaTitik(...). Letak denyutKota dan busurKirim selalu dari f('Kota').
- Paling banyak 3 nama kota sekaligus. Kota berdekatan: beri sisi berbeda.
- kartuWilayah di y 1600, w 900. batangTitik di y 1140, baris 200.
- Peta dunia di layar tegak: pakai bolaTitik di y 1130, r 470, atau petaTitik dunia dengan dekat minimal 1,6.
- Kota utama jingga '#ff9f1c', lainnya hijau laut '#2ec4b6', peringatan merah '#e71d36'. Teks '#e7eff7'.
- Angka dan kota dari topik. Jika contoh, tulis 'ilustrasi'.
- Judul di ruang gelap atas.`},
'Meja Redaksi':{peran:'perancang grafik berita dan cek fakta',bahan:'kertas koran putih dengan garis kolom halus dan titik cetak, grafik bergaris tipis, foto bertitik, catatan pena merah, stempel, dan baris sumber',alat:ALAT_DASAR+',halamanDepan,fotoKoran,grafikKoran,catatanPena,batangKoran,kutipanKoran,stempelTinta,sumberKoran',motif:'',langit:' Kertas koran putih dengan titik cetak halus di pinggir bawah.',tirai:'lembar koran naik dari mesin cetak menutup layar lalu terus naik',tinta:0,
  awan:'',bidang:BIDANG_N('kertas rata tanpa kilap.','garis tinta tipis; merah hanya untuk hal terpenting.'),
  rancang:`- Urutan: halaman depan, bukti berupa grafik, lalu orang atau perbandingan.
- halamanDepan di x 540, y 1160, w 800. Kecilkan ke w 560 dan geser saat fotoKoran bertumpuk.
- grafikKoran di x 540, y 1130, w 880, h 760: const f=grafikKoran(...), lalu catatanPena dengan ke:f(indeks), lingkar 44, setelah garis selesai.
- Satu grafik satu catatan. Catatan di ruang kosong grafik, bukan di atas garis.
- batangKoran di y 990, h 560, lalu kutipanKoran di y 1640, besar 62.
- Cek fakta: tulis klaim dengan kutipanKoran, lalu stempelTinta di y 1500.
- sumberKoran di y 1720 pada tiap grafik. Sebut sumber hanya jika topik memberikannya; selain itu tulis 'data ilustrasi'.
- Jangan memakai nama koran sungguhan atau kutipan tokoh nyata.
- Warna: tinta '#14110f', merah '#b3261e', biru '#33658a', kelabu '#8d8a80'.
- Judul di kertas atas.`},
'Dasbor Malam':{peran:'perancang video dasbor metrik',bahan:'ruang gelap berpendar, panel bersudut bulat yang menyala satu per satu, angka besar yang menghitung, grafik bercahaya, dan cincin bagian',alat:ALAT_DASAR+',panelAngka,panelArea,panelKolom,panelCincin,panelPanas,panelUmpan,pilihRentang,sorotPanel',motif:'',langit:' Ruang gelap dengan pendar hijau dan biru yang bergerak pelan di bawah judul.',tirai:'ubin panel menyala berselang menutup layar lalu padam mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('panel gelap bertepi tipis; cahaya hanya pada data.','sudut bulat 38 px.'),
  rancang:`- Satu pertanyaan per adegan. Panel menyala berurutan, jeda .6–.8 detik.
- Empat ubin: panelAngka 456×430 di x 300 dan 780, y 880 dan 1340. pilihRentang di y 590, w 740.
- Dua panel: panelArea 936×640 di x 540, y 920; panelKolom atau panelCincin 936×460 di y 1500.
- panelUmpan 936×600 di y 900. panelPanas 936×560 di y 900.
- sorotPanel pada satu panel saat angkanya disebut di judul. Letak dan ukurannya sama dengan panel itu.
- kursor panelArea terus bergerak pelan supaya layar tidak diam.
- Hijau '#3ddc97' = baik, merah muda '#ff7a8a' = turun, biru '#5b8cff' = pembanding. Teks '#eef2f8'.
- Angka yang sama harus sama di semua panel. Persen berjumlah 100.
- Judul di ruang gelap atas.`},
'Orang Piktogram':{peran:'perancang piktogram perbandingan',bahan:'latar lavender lapang, orang-orang piktogram seragam yang berjalan masuk, berganti warna, dan berkumpul ulang menurut kelompok',alat:ALAT_DASAR+',kerumun,orangPikto,angkaOrang,kurungKelompok,bandingOrang,balonOrang,rumahKeluarga',motif:'',langit:' Latar lavender dengan lantai ungu muda mulai y 1700.',tirai:'barisan orang besar naik memenuhi layar lalu tersapu ke atas',tinta:0,
  awan:'',bidang:BIDANG_N('siluet rata satu warna.','tanpa garis tepi.'),
  rancang:`- Satu orang = satu satuan. Sebutkan artinya, misalnya 'dari 40 orang'.
- Urutan: semua netral, lalu sebagian berganti warna, lalu berkumpul per kelompok.
- kerumun 40 orang: kolom 8, jarak 112, y 1610. ubah 2 detik setelah semua masuk.
- Pindah susunan: dari 'kotak' ke 'kelompok', kolomKe 6, jarak 70, y 1580, maju 3 detik. const g=kerumun(...), lalu kurungKelompok(t,...g[0],1640,[...]).
- angkaOrang di y 760, besar 330, di atas kerumunan. bandingOrang di y 1150, baris 330.
- Campur jenis orang supaya beragam. Jangan mengaitkan jenis orang dengan sifat buruk.
- Perbandingan harus tepat: 10 dari 40 = 1 dari 4 = 25%.
- Dua warna saja: jingga '#ff6f59' untuk yang dibahas, ungu '#5f4bff' untuk sisanya. Netral '#c3bdf0'. Teks '#1d1a3a'.
- Judul di ruang lavender atas.`},
'Sungai Sankey':{peran:'perancang diagram aliran',bahan:'air tenang biru pucat, arus lebar tembus pandang yang bercabang dengan garis aliran bergerak, keran logam, bak kaca berisi air berwarna, dan perahu kertas',alat:ALAT_DASAR+',sungaiSankey,aliranLepas,keranAir,kolamNilai,tetesIkon,labelArus,perahuKertas',motif:'',langit:' Latar air biru pucat dengan kilau dan garis arus halus.',tirai:'arus-arus lebar mengalir dari kiri menutup layar lalu pergi ke kanan mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('air tembus pandang dengan kilap putih.','tepi putih hanya pada bak kaca.'),
  rancang:`- Urutan: dari mana asalnya, ke mana bercabang, apa hasilnya.
- keranAir di x 420, y 760, z 1,15, jatuh 680, lalu kolamNilai 620×380 di x 540, y 1530.
- sungaiSankey di x 540, y 1170, w 900, h 900; k 3,5 detik. 2–3 tingkat, paling banyak 5 simpul per tingkat.
- Hitung dulu: jumlah alur masuk = nilai simpul = jumlah alur keluar. Persen berjumlah 100.
- sorot 1–2 alur saat judul menyebutnya.
- Hasil: tiga aliranLepas ke tiga kolamNilai 280×400 di x 210, 540, 870, y 1330.
- arah 'kanan' hanya untuk 16:9, atau w 620 di x 400 pada layar tegak.
- Warna tujuan tetap di semua adegan: biru '#1f8fbf', jingga '#f28c38', hijau '#74c69d', kelabu '#8a97a3'. Teks '#15293a'.
- Judul di ruang terang atas.`},
'Skala Perbandingan':{peran:'perancang video perbandingan ukuran',bahan:'langit krem dengan matahari pucat dan lingkaran jarak, tanah berpenggaris, benda-benda dari virus sampai matahari yang berjejer dengan ukuran sebenarnya',alat:ALAT_DASAR+',deretSkala,bendaUkur,setaraBenda,kacaSkala,garisUkur,timbanganDua',motif:'',langit:' Langit krem dengan matahari pucat dan bukit rendah. langit({t,geser:f}) membuat lingkaran jarak ikut melebar saat kamera mundur; f sama dengan f deretSkala.',tirai:'cakram-cakram berpenggaris membesar menutup layar lalu terbuka mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('rata hangat dengan gradasi ringan.','tanpa garis tepi.'),
  rancang:`- Satu deretan untuk dua adegan pertama: simpan const D dan satu f yang terus naik melewati pergantian adegan.
- deretSkala di y 1560. Tiap benda dilihat 1–1,6 detik, pindah 1–1,2 detik.
- Tiap langkah paling jauh 20 kali lipat. Selipkan benda antara, misalnya semut, apel, kucing, manusia, gajah, paus, monas.
- Benda yang tidak ada gambarnya: pilih jenis yang paling mirip, lalu isi nama dan ukuran sendiri.
- Benda mikro: kacaSkala di y 1150, r 290, lalu lanjut ke deretSkala.
- Penutup: setaraBenda di x 430, y 1620, h 800, w 760, lalu garisUkur di x 940; atau timbanganDua di y 1400.
- Ukuran dan hitungan harus benar: n = ukuran besar dibagi ukuran kecil, dibulatkan.
- Warna: biru '#2f6690', merah '#d1495b', hijau '#66a182', emas '#f2b84b'. Teks '#2a2413'.
- Judul di langit atas.`}});
