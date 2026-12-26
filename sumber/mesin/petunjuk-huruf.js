// Enam gaya huruf: papan skor, kinetik tebal, grid swiss, huruf elastis, neon papan, mesin ketik. Dokumen alat dan rancangannya
Object.assign(DOK_RUPA,{
papanSkor:`- papanSkor(t,x,y,w,h,{k,kiri:{nama,warna},kanan:{nama,warna},nilai:[a,b],babak,jam,menang,kilat}) papan skor dua warna dengan kartu angka. nilai boleh pecahan: kartu berbalik saat nilai naik, jadi tulis nilai:[p(t,2,2.6)+p(t,6,6.6),p(t,4,4.6)]. menang 0 = kiri, 1 = kanan, dengan kilat:1 separuhnya berkedip lembut. nama paling banyak 10 huruf. 920×620.`,
kartuBalik:`- kartuBalik(t,x,y,z,nilai,{k,digit,warna,latar}) kartu angka balik berdiri sendiri. nilai pecahan = sedang berbalik. digit = banyak angka. Satu digit selebar 210 px kali z.`,
barisLaga:`- barisLaga(t,x,y,w,{k,maju,label,kiri,kanan,maks,satuan,desimal,warna:[kiri,kanan],menang,arah}) satu babak perbandingan: dua batang tumbuh dari tengah dengan angkanya. menang 0 atau 1 bila nilai kecil yang lebih baik, misalnya harga. Jarak antarbaris 215–235.`,
tabelLiga:`- tabelLiga(t,x,y,w,{k,judul,kolom:['M','K','P'],baris:[[nama,1,2,3],...],sorot,kilat,tinggi}) klasemen yang barisnya berbalik muncul satu per satu. 3–6 baris. sorot = nomor baris emas. Angka harus konsisten.`,
lambangTim:`- lambangTim(t,x,y,z,{k,nama,warna,arah}) perisai tim dengan inisial 1–3 huruf. Tinggi 480 px kali z.`,
lampuStadion:`- lampuStadion(t,x,y,z,{k,nyala}) menara lampu; nyala 0..1 menghidupkan lampunya satu per satu. Pasang di x 130 dan 950, z 0.62, y 760 bila judul satu baris atau y 850 bila dua baris.`,
pialaLiga:`- pialaLiga(t,x,y,z,{k,warna,tulisan}) piala emas dengan kilau menyapu. Tinggi 760 px kali z.`,
bolaLaga:`- bolaLaga(t,x,y,z,{k,jenis,putar}) bola 'sepak','basket','voli'. putar dalam derajat.`,
penonton:`- penonton(t,y,{k,sorak,baris,warna}) kerumunan bersorak di tepi bawah; y = kepala baris belakang, sekitar 1540–1680. sorak 0..1.`,
pitaJuara:`- pitaJuara(t,x,y,w,teks,{k,warna,tinta,tinggi}) pita emas terbentang dengan teks pendek. Gambar sesudah penonton.`,
tumpukKata:`- tumpukKata(t,[kata,...],{x,y,w,h,mulai:[detik,...],ketuk,warna:[...],latar:[...],hentak,keluar}) kata raksasa menumpuk memenuhi kotak w×h. Tiap kata masuk di detiknya dan mendorong yang lain mengecil; pada tiap ketukan satu kata membesar bergiliran. 2–4 kata, masing-masing paling banyak 9 huruf. keluar 0..1 melempar semuanya ke samping. Penuh layar: y 960, h 1420.`,
dorongKata:`- dorongKata(t,[kata,...],{y,h,mulai:[...],warna,latar,arah}) satu pita selebar layar; kata baru mendorong kata lama sampai gepeng lalu hilang. arah 'tegak' mendorong dari bawah. Susun 2–3 pita bertumpuk dengan mulai berbeda.`,
tembusKata:`- tembusKata(t,kata,{k,x,y,w,h,warna}) kamera menembus badan huruf: k 0 = kata biasa, k 1 = seluruh layar penuh warna huruf. Pakai p(t,a,a+1.2,'lurus') untuk ganti warna latar, lalu lanjutkan adegan di atas warna itu. Kata berikutnya mulai saat k sekitar .6, supaya layar tidak kosong.`,
gemaKata:`- gemaKata(t,kata,x,y,w,h,{k,n,jarak,ketuk,arah,warna,isi}) kata tebal dengan gema bergaris luar yang mengembang pada ketukan.`,
pitaKata:`- pitaKata(t,teks,y,h,{k,laju,sudut,warna,latar}) pita teks berjalan selebar layar. sudut -8..8. laju minus = ke kanan.`,
angkaHantam:`- angkaHantam(t,x,y,w,h,teks,{k,warna,gema,ketuk}) angka atau kata sangat pendek menghantam lalu memantul. gema = warna bayangan tebal di belakangnya.`,
balokWarna:`- balokWarna(t,x,y,w,h,{k,keluar,arah,warna,garis,sudut}) balok warna yang melesat masuk. arah = arah geraknya: 'kanan','kiri','atas','bawah'. Selayar penuh (540,960,1080,1920) untuk mengganti latar. garis = warna loreng miring.`,
simbolTebal:`- simbolTebal(t,x,y,z,{k,jenis,warna,putar,ketuk}) tanda tebal yang berdetak: 'panah','silang','centang','petir','bintang','seru','hati','lingkar','kilat','jam'. Lebar 210 px kali z.`,
ketukHuruf:`- ketukHuruf(t,kata,x,y,w,h,{k,ketuk,gelombang,warna}) huruf berdiri di garis y dan tingginya bergelombang mengikuti ketukan.`,
dentum:`- dentum(t,{ketuk,mulai}) angka 0..1 yang memuncak di tiap ketukan, untuk membesarkan benda buatan sendiri seirama.`,
petakSwiss:`- petakSwiss(kolom,baris,lebar,tinggi) memberi {x,y,w,h,cx,cy} satu bidang kisi di dalam batas aman. Kisi tegak 6 kolom × 10 baris, mulai dari 0. Pakai untuk semua letak dan ukuran.`,
kisiSwiss:`- kisiSwiss(t,{k,a,dari,silang,warna}) garis kisi tipis yang tergambar. dari = baris pertama, minimal 3 supaya judul bersih. silang:1 menambah tanda silang.`,
barisSwiss:`- barisSwiss(t,x,y,teks,{k,keluar,ukuran,w,warna,tipis}) judul rata kiri; tiap baris naik dari balik garisnya. x = petakSwiss(0,0).x, y 250 = tepi atas, ukuran 130–160. Pecah baris dengan \\n, paling banyak 2 baris. Pengganti teks() untuk judul.`,
bidangSwiss:`- bidangSwiss(t,x,y,w,h,{k,keluar,arah,warna}) bidang warna tegas; x,y = kiri atas. arah 'kanan','kiri','atas','bawah'.`,
busurSwiss:`- busurSwiss(t,x,y,r,{k,cincin,warna:[...],sapuan,tebal,putar}) busur-busur sepusat yang berputar berlawanan arah. sapuan dalam derajat.`,
bentukSwiss:`- bentukSwiss(t,x,y,ukuran,{k,jenis,warna,latar,putar,arah}) satu bentuk dalam petak persegi: 'seperempat','lingkaran','setengah','garis','tangga','segitiga','cincin','kotak','silang','titik','panah'.`,
polaSwiss:`- polaSwiss(t,x,y,w,h,{k,kolom,jenis:[...],warna:[...],latar:[...],ketuk,bibit}) papan petak berisi bentuk yang berputar seperempat bergiliran. x,y = kiri atas; h kelipatan w/kolom.`,
jadwalSwiss:`- jadwalSwiss(t,x,y,w,[[kiri,isi],...],{k,aktif,sorot,ukuran,tinggi}) tabel bergaris tipis. aktif boleh pecahan supaya bidang sorotnya berpindah. 3–6 baris.`,
angkaSwiss:`- angkaSwiss(t,x,y,h,teks,{k,warna,w}) angka raksasa setinggi h; x,y = kiri atas.`,
gambarSwiss:`- gambarSwiss(t,x,y,w,h,{k,isi,latar,warna,titik}) foto bertitik cetak hitam. isi: 'kota','pasar','sawah','pelabuhan','beras'.`,
kataKenyal:`- kataKenyal(t,kata,x,y,w,h,{k,keluar,goyang,tarik,huruf,warna:[...]}) kata dari huruf permen yang jatuh, gepeng, lalu lebar hurufnya terus berayun. y = garis dasar. tarik 0..1 memanjangkan huruf nomor huruf. Paling banyak 8 huruf, h 190–240, w 860.`,
hujanHuruf:`- hujanHuruf(t,kata,x,y,w,z,{mulai,jeda,dari,warna}) huruf jatuh dan memantul menumpuk di lantai y, satu kata per baris. dari = ketinggian awal, jangan di atas 600.`,
permenKenyal:`- permenKenyal(t,x,y,z,{k,jenis,warna,lompat,fase,tinggi,sudut}) permen kenyal berwajah: 'beruang','hati','bintang','donat','cacing','bulat','kotak'. lompat = lompatan per detik. Tinggi 260 px kali z.`,
tiupPermen:`- tiupPermen(t,x,y,z,{k,tiup,letus,warna,kulit}) orang meniup permen karet; tiup 0..1 membesarkan balon, letus 0..1 meletuskannya. Pasang di y 1060, z 1.1 supaya badannya sampai tepi bawah.`,
batangKenyal:`- batangKenyal(t,x,y,w,h,[{nama,nilai,warna},...],{k,maks}) grafik batang jeli yang memantul. y = garis dasar. 2–5 batang.`,
karetTarik:`- karetTarik(t,[x1,y1],[x2,y2],{k,tarik,getar,jauh,warna}) karet terentang; tarik -1..1 melengkungkan, getar 0..1 menggetarkan sesudah dilepas.`,
wajahKenyal:`- wajahKenyal(t,x,y,z,{k,ekspresi,tarik,warna}) gumpalan jeli berwajah: 'senang','tertawa','kaget','sedih'. tarik 0..1 melebarkannya.`,
neonKata:`- neonKata(t,kata,x,y,ukuran,{k,warna,rusak,l,f}) kata dari tabung neon yang menyala huruf demi huruf; sebelum menyala terlihat kelabu. rusak = nomor huruf yang berkedip. ukuran 120–220.`,
neonIkon:`- neonIkon(t,x,y,z,{k,jenis,warna:[...],sudut}) gambar tabung neon yang menyala goresan demi goresan: 'kopi','mangkuk','gelas','hati','bintang','bulan','petir','mik','gitar','nada','panah','mata'. Lebar 260 px kali z.`,
papanNeon:`- papanNeon(t,x,y,w,h,{jatuh,nyala,judul,bawah,warna,warna2,warnaJudul,ukuran}) papan nama gelap berbingkai neon dan bergantung rantai. nyala 0..1 menghidupkan bingkai lalu judul lalu tulisan bawah. judul paling banyak 10 huruf. 860×520 di y 930.`,
lampuKejar:`- lampuKejar(t,x,y,w,h,{k,bentuk,laju,warna,sudut}) bingkai bohlam yang nyalanya berkejaran. bentuk 'kotak','lingkar','panah'.`,
kabelNeon:`- kabelNeon(t,[[x,y],...],{k,warna,trafo}) kabel hitam dari kotak listrik dengan aliran cahaya.`,
tokoMalam:`- tokoMalam(t,x,y,z,{k,nyala,isi}) muka toko malam bertenda dengan orang di balik jendela; nyala 0..1 lampu dalam. isi 'kopi' atau 'musik'. Pasang di y 1400, z 1.`,
jamNeon:`- jamNeon(t,x,y,z,{k,jam}) jam dinding neon. jam 0..24 boleh pecahan dan bergerak. Garis tengah 500 px kali z.`,
panggungMik:`- panggungMik(t,x,y,z,{k,nyala,orang,warna}) panggung kecil dengan mikrofon, bangku, pengeras suara, dan lampu sorot. orang 0..1 memasukkan siluet penampil. Pasang di x 540, y 1130, z 1.`,
mesinKetik:`- mesinKetik(t,x,y,z,[baris,...],{k,ketik,huruf,warna,merah,merek}) mesin ketik lengkap: tuts turun, batang huruf memukul, kereta bergeser, dan kertas naik tiap ganti baris. ketik 0..1 dengan p(t,a,b,'lurus'), sekitar 9 huruf per detik. 3–6 baris, masing-masing paling banyak 20 huruf. Pasang di y 1170, z 0.98.`,
ketikSurat:`- ketikSurat(t,x,y,w,h,[baris,...],{k,ketik,huruf,kop,merah,sudut,kertas,arah}) lembar surat yang terketik huruf demi huruf. kop = tanggal di kanan atas. merah = nomor baris bertinta merah. huruf 52–60, baris paling banyak 24 huruf.`,
tombolHuruf:`- tombolHuruf(t,kata,x,y,z,{k,tekan}) tuts bulat yang mengeja satu kata, paling banyak 8 huruf. tekan bergerak dari 0 ke banyak huruf untuk menekannya bergiliran.`,
suratAmplop:`- suratAmplop(t,x,y,z,{k,buka,surat,isi:[baris,...],alamat:[...],warna,sudut}) amplop bersegel. buka 0..1 membuka tutupnya, surat 0..1 mengangkat suratnya. Untuk menutup, jalankan mundur: surat dulu, lalu buka.`,
capPos:`- capPos(t,x,y,z,{k,kota,tanggal,warna,sudut}) cap pos bundar dengan garis gelombang. kota paling banyak 10 huruf.`,
koreksiKetik:`- koreksiKetik(t,x,y,ukuran,salah,benar,{k,warna}) kata terketik, dicoret dengan x, lalu diketik ulang di bawahnya. k memakai 'lurus', sekitar 3,5 detik.`,
fotoKlip:`- fotoKlip(t,x,y,z,{k,isi,keterangan,sudut,arah}) foto lama berjepit kertas. isi: 'keluarga','warung','gunung','kue','kucing','sepeda'.`,
penaTanda:`- penaTanda(t,x,y,z,{k,warna}) pena menulis tanda tangan lalu pergi. k memakai 'lurus', 2–3 detik.`});
Object.assign(PANDU,{
'Papan Skor':{peran:'sutradara siaran olahraga',bahan:'stadion malam hijau dengan sorot lampu, papan skor dua warna berkartu balik, statistik batang, piala emas, dan penonton bersorak',alat:ALAT_DASAR+',papanSkor,kartuBalik,barisLaga,tabelLiga,lambangTim,lampuStadion,pialaLiga,bolaLaga,penonton,pitaJuara,konfeti',motif:'',langit:' Stadion malam: sorot lampu di langit hijau tua dan lapangan mulai y 1600.',tirai:'kartu-kartu angka berbalik memenuhi layar lalu berbalik pergi mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('rata dengan gradasi ringan dari atas.','garis hijau tua tipis.'),
  rancang:`- Setiap topik adalah pertandingan dua kubu. Beri tiap kubu satu warna tetap: merah '#e8483f' dan biru '#2f7de0'.
- Urutan: skor awal 0-0, babak demi babak, lalu pemenang. Setiap skor naik karena satu fakta yang terlihat.
- Skor di semua adegan harus cocok, dan cocok dengan barisLaga yang dimenangkan.
- papanSkor di y 960, 920×620. penonton di y 1540, sorak naik saat skor berubah.
- barisLaga: 3 baris mulai y 900, jarak 230. Di atasnya lambangTim di x 250 dan 830, y 560, z .62.
- Penutup: pialaLiga di y 1010, penonton, pitaJuara di y 1460, lalu konfeti(t,540,1250,1080,1340) supaya tidak lewat di belakang judul.
- Jangan pakai nama klub, liga, atau merek asli kecuali diminta. Data rekaan diberi tulisan 'data ilustrasi'.
- Warna: emas '#ffe45e', putih '#f5fff9', hijau '#14614a'. Judul 124–140 px di langit gelap.`},
'Kinetik Tebal':{peran:'perancang tipografi kinetik',bahan:'latar kuning rata dengan garis miring dan titik cetak, kata hitam raksasa dari tepi ke tepi yang saling dorong, balok hitam dan merah',alat:ALAT_DASAR+',tumpukKata,dorongKata,tembusKata,gemaKata,pitaKata,angkaHantam,balokWarna,simbolTebal,ketukHuruf,dentum',motif:'',langit:' Kuning rata dengan garis miring yang bergeser pelan.',tirai:'balok-balok tebal menghantam dari kiri dan kanan lalu melesat pergi mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('rata tanpa gradasi dan tanpa bayangan.','garis hitam tebal.'),
  rancang:`- Kata adalah gambarnya. tumpukKata, dorongKata, gemaKata, angkaHantam, ketukHuruf, dan tembusKata sudah dihitung sebagai teks, jadi teks() boleh tidak dipakai. Tanpa ilustrasi benda.
- Tulis satu kalimat pendek yang dipecah menjadi 12–20 kata sepanjang video. Setiap kata bisa dibaca minimal 0,6 detik.
- Tentukan satu ketuk, misalnya .8 detik, dan pakai kelipatannya untuk semua mulai.
- Tiap adegan beda cara: menumpuk, saling dorong, menembus, bergema. Kata di layar yang sama tidak boleh bertumpuk.
- Pembuka: tumpukKata dengan mulai pertama -.6.
- Ganti latar hanya lewat balokWarna selayar, tembusKata, atau sapu. Kata pertama di latar baru mulai .2 detik sesudah baloknya mulai bergerak, dan kata lama berhenti digambar begitu tertutup.
- Kata penuh layar: x 540, w 990, y 960, h 1420. Pita dorongKata disusun rapat tanpa celah.
- Empat warna saja: kuning '#f5f02a', hitam '#0a0a0a', merah '#ff3b1d', putih '#ffffff'. Merah untuk satu kata terpenting.`},
'Grid Swiss':{peran:'perancang poster gaya tipografi internasional',bahan:'bidang merah rata, kisi modular, huruf tanpa kait rata kiri, bentuk geometris hitam putih, dan foto bertitik cetak',alat:ALAT_DASAR+',petakSwiss,kisiSwiss,barisSwiss,bidangSwiss,busurSwiss,bentukSwiss,polaSwiss,jadwalSwiss,angkaSwiss,gambarSwiss',motif:'',langit:' Merah rata dengan busur besar samar di kanan bawah.',tirai:'modul-modul kisi terisi bentuk berurutan lalu dikosongkan mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('rata tanpa gradasi dan tanpa bayangan.','tanpa garis tepi.'),
  rancang:`- Semua letak dari petakSwiss. Tidak ada benda miring atau melayang di luar kisi.
- Judul selalu barisSwiss di x petakSwiss(0,0).x, y 250, ukuran 150, rata kiri, 1–2 baris. Bukan teks().
- Gambar menempati baris kisi 3–9.
- Tiap adegan satu poster dengan susunan berbeda: busur besar, papan pola dan jadwal, foto dan angka.
- Gerak lurus dan tegas: bidang bergeser, bentuk berputar seperempat. Tanpa pantulan.
- Beri ruang kosong yang luas. Satu unsur besar, satu unsur sedang, sisanya kecil.
- Merah '#e30613', hitam '#111111', putih '#ffffff'. Merah muda cetak '#ff4b3e' hanya untuk pola.`},
'Huruf Elastis':{peran:'animator huruf kenyal',bahan:'latar hijau mint dengan gumpalan jeli bening, huruf permen gemuk mengilap yang meregang dan memantul, permen berwajah, dan balon karet',alat:ALAT_DASAR+',kataKenyal,hujanHuruf,permenKenyal,tiupPermen,batangKenyal,karetTarik,wajahKenyal',motif:'',langit:' Hijau mint dengan gumpalan jeli yang mengalir pelan.',tirai:'karet lengket memanjang dari atas dan bawah sampai menyatu lalu tertarik ke atas',tinta:0,
  awan:'',bidang:BIDANG_N('jeli mengilap dengan bibir gelap di bawah.','tanpa garis tepi.'),
  rancang:`- Setiap gerak punya tiga tahap: ancang-ancang gepeng, meregang, lalu bergoyang sampai tenang.
- Adegan pembuka memakai kataKenyal di x 540, y 470, w 860, h 230 sebagai judul. Dua adegan berikutnya boleh memakai teks() di y 330.
- Jangan pasang kataKenyal dan teks() di tempat yang sama pada waktu yang sama.
- Huruf dan benda menggambarkan artinya: 'melar' ditarik, 'padat' ditekan, 'ringan' melompat.
- Permen berbaris di y 1600, jarak 247, z .86, fase berbeda.
- tiupPermen: tiup 3–4 detik, lalu letus 1 detik. Itu puncak adegannya.
- Warna: merah muda '#ff5c8a', ungu '#5b4bff', kuning '#ffb52e', hijau '#1fb58a'. Teks '#132a22'.`},
'Neon Papan':{peran:'pembuat papan neon',bahan:'dinding bata malam yang diterangi pendar merah muda dan biru, tabung neon yang menyala goresan demi goresan, papan bergantung rantai, dan lantai basah',alat:ALAT_DASAR+',neonKata,neonIkon,papanNeon,lampuKejar,kabelNeon,tokoMalam,jamNeon,panggungMik',motif:'',langit:' Dinding bata, gelap di atas untuk judul, lantai basah mulai y 1740. langit({t,nyala}) dengan nyala 0..1 menyalakan pendar di dinding.',tirai:'pintu gulung toko turun menutup layar lalu tergulung naik mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('gelap tanpa pendar; cahaya hanya dari tabung.','garis logam ungu.'),
  rancang:`- Mulai dari tabung mati berwarna kelabu, lalu menyala bergiliran. Jarak antar nyala 0,6–1,2 detik.
- Pembuka: langit({t,nyala:.35+.65*p(t,-.4,1.4)}) bersama papanNeon.
- Kedip hanya lembut dan hanya saat menyala. Jangan menyalakan dan mematikan seluruh layar.
- Isi dan ikon sesuai topik. Nama tempat karangan sendiri, bukan merek asli.
- papanNeon di y 930, neonIkon berbaris di y 1480, jarak 300.
- Tabung biru '#43e8ff' atau kuning '#ffd85a' paling terbaca di dinding merah muda. Merah muda '#ff4fa3' untuk papan gelap.
- Judul teks() di bata gelap atas, y 340, 110–124 px, satu baris.`},
'Mesin Ketik':{peran:'penulis surat dan pembuat film pendek',bahan:'kertas krem dengan bayangan jendela dan daun yang bergerak, mesin ketik merah marun, huruf ketik bertinta tak rata, foto berjepit, amplop, dan cap pos',alat:ALAT_DASAR+',mesinKetik,ketikSurat,tombolHuruf,suratAmplop,capPos,koreksiKetik,fotoKlip,penaTanda,cangkirKopi',motif:'',langit:' Meja kertas krem dengan bayangan jendela.',tirai:'lembar-lembar surat berdatangan menutup meja lalu terangkat mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('kertas atau logam tua yang hangat.','garis cokelat tipis.'),
  rancang:`- Suara pribadi: kalimat pendek, jujur, dan menyebut benda nyata. Satu kalimat terpenting bertinta merah.
- Urutan: mengetik, membaca ulang, lalu mengirim atau menyimpan.
- mesinKetik di y 1170. ketik selesai minimal 0,5 detik sebelum sapu.
- ketikSurat di y 1130, 860×1180, huruf 58. Benda tambahan diletakkan di pojok yang tidak bertulisan.
- Jeda itu penting: biarkan kalimat terakhir diam 1–2 detik sementara bayangan jendela bergerak.
- Judul teks() pendek, 96–116 px, tanpa huruf besar semua.
- Warna: tinta '#2c2620', merah marun '#7a2e2e', hijau kelabu '#5b6b63'.`}});
