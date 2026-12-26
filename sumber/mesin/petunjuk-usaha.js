// Enam gaya usaha: kemasan segar, undangan acara, keuangan bersih, warung hangat, balapan batang, garis waktu. Dokumen alat dan rancangannya
Object.assign(DOK_RUPA,{
buahSegar:`- buahSegar(t,x,y,r,{k,jenis,belah,sudut,putar,jatuh}) buah mengilap. jenis: 'jeruk','lemon','nipis','semangka','stroberi','nanas','kiwi','mangga','cabai','tomat','bawang','mint'. belah 1 = irisan. jatuh 1 = jatuh dari atas lalu memantul. putar = kecepatan berputar. r 130–270.`,
cipratJus:`- cipratJus(t,x,y,r,{k,warna,atas,benih,a}) cipratan jus kental yang meledak keluar. Gambar sebelum buahnya. r sekitar 1,7 kali r buah. atas 1 = cipratan hanya ke atas, untuk di belakang gelas. benih mengganti bentuk.`,
gelombangJus:`- gelombangJus(t,y,{k,warna,riak,a}) permukaan jus selebar layar yang naik sampai y. Gambar sebelum kemasan. y 1450–1650.`,
kemasanProduk:`- kemasanProduk(t,x,y,z,{k,jenis,warna,label,isi,nama,sub,buah,tutup,dingin,sudut}) kemasan berlabel. jenis: 'botol','toples','kaleng','kotak'. isi 0..1 mengisi botol atau toples. label 0..1 melilitkan label. dingin 0..1 memunculkan embun. buah = gambar di label. nama paling panjang 12 huruf.`,
labelSegar:`- labelSegar(t,x,y,teks,{k,sub,ukuran,warna,warnaTeks,sudut}) stiker label bergerigi, misalnya '0 GULA'. ukuran 80–120.`,
gelasJus:`- gelasJus(t,x,y,z,{k,isi,warna,buah}) gelas tinggi dengan es, sedotan, dan irisan buah. isi 0..1.`,
cobekSambal:`- cobekSambal(t,x,y,z,{k,ulek}) cobek batu dengan ulekan yang bergerak. ulek 0 = cabai utuh, 1 = sambal halus. Pakai untuk topik sambal dan bumbu.`,
tiketAcara:`- tiketAcara(t,x,y,z,{k,judul,tanggal,bulan,jam,tempat,harga,sobek,sudut,warna,warna2}) tiket besar 640×1040 dengan potongan berlubang di bawah. judul boleh dua baris dengan \\n. sobek 0..1 merobek potongannya.`,
cetakTiket:`- cetakTiket(t,x,y,z,{k,maju,judul,tanggal,bulan,jam,tempat,harga}) mesin cetak di atas; tiket keluar ke bawah mengikuti maju 0..1. y = letak mesin, 620–660.`,
kalenderAcara:`- kalenderAcara(t,x,y,z,{k,dari,ke,maju,bulan,hari,lingkar,warna,sudut}) kalender sobek yang lembarnya terbalik dari tanggal dari ke tanggal ke. lingkar 0..1 melingkari tanggal akhir.`,
petaTempat:`- petaTempat(t,x,y,w,h,{k,jatuh,jalan,nama,alamat}) peta kecil; pin jatuh lalu rute putus-putus menuju pin. jatuh 0..1. nama dan alamat di kartu bawah.`,
amplopUndangan:`- amplopUndangan(t,x,y,z,{k,buka,judul,sub,sapa,cap,warna}) amplop bersegel yang terbuka lalu mengeluarkan kartu undangan. buka 0..1, sekitar 2 detik.`,
rincianAcara:`- rincianAcara(t,x,y,[[ikon,teks,keterangan],...],{k,w,h}) baris informasi yang masuk berurutan. ikon: 'kalender','jam','tempat','tiket','orang','daring','harga'. 2–4 baris, h 200–230, terpusat di y.`,
kursiPenuh:`- kursiPenuh(t,x,y,z,{k,terisi,baris,kolom,teks}) denah kursi yang terisi. terisi 0..1. teks bawaan 'Sisa N kursi'.`,
kartuPeserta:`- kartuPeserta(t,x,y,z,{k,nama,peran,orang,acara,warna}) kartu nama bergantung tali yang berayun, untuk pembicara. orang: 'ibu','bapak','gadis','pemuda','nenek','koki','teknisi'.`,
stoplesKoin:`- stoplesKoin(t,x,y,z,{k,isi,label,nilai,warna}) stoples kaca yang terisi koin jatuh. isi 0..1. label dan nilai di kertas depan.`,
tumpukKoin:`- tumpukKoin(t,x,y,[[label,jumlah,teks],...],{k,w,koin,sorot}) tumpukan koin yang tumbuh sebagai diagram batang; tingginya sebanding dengan jumlah. koin = banyak koin tumpukan tertinggi, 10–18. sorot = nomor tumpukan yang ditonjolkan. 3–5 tumpukan.`,
garisNaik:`- garisNaik(t,x,y,w,h,{k,data,label,akhir,warna}) grafik garis di kartu putih yang tergambar dari kiri. label = 2–5 tulisan sumbu. akhir = tulisan di ujung garis. Mengembalikan [x,y] ujung garis.`,
celengan:`- celengan(t,x,y,z,{k,masuk,n,warna}) celengan babi; n koin jatuh masuk satu per satu mengikuti masuk 0..1.`,
strukBiaya:`- strukBiaya(t,x,y,[[nama,harga],...],{k,maju,judul,total,sorot,kuat,w,sudut}) struk yang tercetak baris demi baris mengikuti maju. sorot = nomor baris atau daftar nomor yang distabilo, kuat 0..1. 3–6 baris.`,
lingkarBagi:`- lingkarBagi(t,x,y,r,[[nama,persen],...],{k,tengah,sorot,kuat,warna}) diagram cincin dengan keterangan di bawahnya. 2–4 bagian, jumlahnya 100. r 300–340.`,
dompetUang:`- dompetUang(t,x,y,z,{k,isi,warna}) dompet dengan lembar uang yang menyembul. isi 0..1 mengatur berapa lembar keluar.`,
tunasKoin:`- tunasKoin(t,x,y,z,{k,tumbuh}) tanaman yang tumbuh dari tumpukan koin lalu berbunga. tumbuh 0..1.`,
warungTenda:`- warungTenda(t,x,y,z,{k,nama,buka,orang,menu,nyala}) warung lengkap dengan tenda belang, penjual, toples, dan papan menu. buka 0..1 menggelar tenda. nyala 0..1 menyalakan lampu. Lebar sekitar 1080, x 540, y 1200, z .98.`,
wajanOseng:`- wajanOseng(t,x,y,z,{k,lempar}) wajan di atas api; isinya terlempar dan jatuh lagi berulang. lempar 0..1 mengatur tinggi lemparan.`,
papanLukis:`- papanLukis(t,x,y,teks,{k,sub,ukuran,warna,w,rantai,tulis}) papan nama lukisan tangan yang berayun di rantai. tulis 0..1 menulis hurufnya. rantai = panjang rantai 150–260.`,
piringSaji:`- piringSaji(t,x,y,z,{k,jenis}) hidangan. jenis: 'nasigoreng','sate','bakso','gorengan','esteh'.`,
uapHangat:`- uapHangat(t,x,y,w,h,{k,a,warna}) uap yang meliuk naik. y = pangkal uap, tepat di atas makanan. w 120–340, h 330–520. Gambar sesudah makanannya, jangan sampai menyentuh judul.`,
rakBumbu:`- rakBumbu(t,x,y,{k,bumbu,tabur,w}) dua rak mangkuk bumbu bernama. bumbu = [['Kunyit','#e8a31c'],...], 3–6 bumbu. tabur 0..1 menaburkan butirannya.`,
gerobakWarung:`- gerobakWarung(t,x,y,z,{k,jalan,nama,warna}) gerobak beroda dengan kaca dan nama. k mendorongnya masuk dari kiri sambil rodanya berputar, 1,5–2 detik. jalan = geseran tambahan dalam px, misalnya untuk pergi ke kanan.`,
balapBatang:`- balapBatang(t,x,y,D,{k,maju,w,h,tampil,satuan,desimal,sorot}) balapan batang yang saling menyalip sendiri. D = [{nama,nilai:[...],warna,tanda},...], 4–8 peserta, tiap nilai sama panjang (satu angka per tahun). maju 0..1 menjalankan seluruh tahun. sorot = nomor peserta yang dibingkai. Warna mengikuti peserta sepanjang video. Mengembalikan [x,y,nama] ujung batang teratas.`,
tahunBesar:`- tahunBesar(t,x,y,{k,maju,tahun,ukuran}) angka tahun raksasa yang bergulir. tahun = [awal,akhir]. Pakai maju yang sama dengan balapBatang.`,
mahkotaJuara:`- mahkotaJuara(t,x,y,z,{k,sudut}) mahkota emas yang jatuh dan memantul.`,
podiumJuara:`- podiumJuara(t,x,y,[[nama,nilai,warna],...],{k,w}) podium tiga besar yang naik berurutan 3, 2, 1. Isi urut juara 1, 2, 3.`,
garisSelip:`- garisSelip(t,x,y,D,{k,maju,tahun,sorot,w,h}) jejak peringkat dari waktu ke waktu dengan data yang sama seperti balapBatang. tahun = daftar tulisan sumbu. sorot = nomor peserta; yang lain meredup.`,
kartuPeringkat:`- kartuPeringkat(t,x,y,{k,nomor,nama,nilai,naik,warna,w}) kartu peringkat 880×300. naik 1 panah naik, -1 panah turun, 0 tanpa panah.`,
garisWaktu:`- garisWaktu(t,y,[[tahun,judul,ikon,keterangan],...],{k,maju,jarak,z}) satu garis panjang; kamera menyusurinya. maju dalam satuan kejadian: 0 = kejadian pertama di tengah, 1 = kedua, dan seterusnya. Contoh maju:p(t,3.4,5)+p(t,8,10). ikon sama dengan jenis ikonZaman. y 1400–1440. 3–7 kejadian, keterangan paling banyak 4 kata.`,
ikonZaman:`- ikonZaman(t,x,y,z,{k,jenis,alas,sudut}) ikon bergerak di medali kertas. jenis: 'komputer','telepon','ponsel','satelit','jaringan','toko','gerobak','pabrik','kapal','pesawat','roket','buku','lampu','surat','piala','roda','orang','bibit'. alas 0 = tanpa medali. z 1 = garis tengah 550 px.`,
tandaTahun:`- tandaTahun(t,x,y,tahun,{k,maju,dari,sub,r,warna}) medali tahun besar; angkanya berjalan dari dari ke tahun. sub = keterangan pendek. r 300–360.`,
rentangMasa:`- rentangMasa(t,x,y,w,{k,dari,ke,nama,warna}) bilah masa yang memanjang dari tahun dari ke tahun ke.`,
jamPasir:`- jamPasir(t,x,y,z,{k,jalan}) jam pasir; jalan 0..1 memindahkan pasir ke bawah.`,
kartuKisah:`- kartuKisah(t,x,y,w,{k,maju,tahun,judul,isi,ikon,sudut,warna}) kartu kertas dengan tahun, judul, dan isi yang tertulis baris demi baris mengikuti maju. isi paling banyak 16 kata.`,
pitaTahun:`- pitaTahun(t,y,{k,tahun,tinggi,jarak}) penggaris tahun selebar layar yang bergeser; jarum menunjuk tahun. tahun boleh pecahan supaya gesernya halus.`});
Object.assign(PANDU,{
'Kemasan Segar':{peran:'perancang video kemasan minuman dan makanan',bahan:'latar hijau pucat dengan irisan jeruk raksasa yang berputar pelan, buah mengilap, cipratan jus kental, botol dan kaleng berlabel, dan stiker bergerigi',alat:ALAT_DASAR+',buahSegar,cipratJus,gelombangJus,kemasanProduk,gelasJus,labelSegar,cobekSambal',motif:'',langit:' Latar hijau pucat dengan irisan jeruk besar yang berputar pelan mulai di bawah judul.',tirai:'empat lapis jus bergelombang naik memenuhi layar lalu terus naik dan pergi',tinta:0,
  awan:'',bidang:BIDANG_N('mengilap dan basah dengan kilap putih.','tanpa garis tepi; hanya stiker yang bertepi putih.'),
  rancang:`- Urutan: buah jatuh dan menciprat, kemasan terisi lalu berlabel, lalu disajikan.
- cipratJus r 470 di x 540, y 1180, lalu buahSegar r 270 di titik yang sama. Buah lain r 130–215 di pinggir.
- kemasanProduk di x 540, y 1190, z 1: isi 2,5 detik dulu, baru label 1,5 detik, lalu dingin.
- gelombangJus y 1560 di belakang kemasan. Buah di kiri dan kanan kaki kemasan.
- gelasJus di x 540, y 1230, z 1, dengan cipratJus atas 1 di belakangnya.
- Untuk sambal: cobekSambal di y 1150, lalu kemasanProduk 'toples'.
- Warna jus mengikuti buahnya. Warna label: jingga '#ff7a30', hijau '#3fa34d', kuning '#ffd23f'. Teks hijau tua '#16361f'.
- Pakai nama merek karangan. Jangan menjanjikan khasiat kesehatan.
- Judul di ruang hijau atas.`},
'Undangan Acara':{peran:'perancang undangan acara',bahan:'latar ungu muda dengan roset bergelombang dan konfeti, tiket berlubang, amplop bersegel, kalender sobek, peta dengan pin, dan baris informasi yang rapi',alat:ALAT_DASAR+',amplopUndangan,kalenderAcara,petaTempat,rincianAcara,cetakTiket,tiketAcara,kursiPenuh,kartuPeserta',motif:'',langit:' Latar ungu muda dengan roset yang berputar pelan dan konfeti melayang.',tirai:'baris tiket berlubang meluncur dari dua sisi menutup lalu pergi mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('kertas rata bersudut bulat dengan bayangan lembut.','lubang sobekan dan garis putus-putus.'),
  rancang:`- Penonton harus tahu empat hal: acara apa, kapan, di mana, cara ikut. Satu hal per adegan.
- amplopUndangan di x 540, y 1230, z 1,04. kalenderAcara di y 1160, z 1,06.
- petaTempat di x 540, y 1080, w 940, h 900. rincianAcara di y 1180, h 220.
- cetakTiket di x 540, y 640, z .98, lalu tiketAcara di y 1210 dengan sobek di akhir.
- kursiPenuh di y 1160, kartuPeserta di y 1300.
- Untuk acara daring ganti petaTempat dengan rincianAcara berikon 'daring'.
- Tanggal, jam, tempat, dan harga dari topik. Jika tidak ada, pakai contoh yang jelas bisa diganti.
- Warna: ungu '#6d3bf5', jingga '#ff7a59', putih. Teks '#22124a'.
- Judul di ruang ungu muda atas.`},
'Keuangan Bersih':{peran:'perancang video literasi keuangan',bahan:'latar mint dengan bukit lembut dan matahari kuning, koin emas berukir Rp, stoples kaca, celengan hijau, grafik yang naik, dan struk',alat:ALAT_DASAR+',celengan,stoplesKoin,tumpukKoin,garisNaik,lingkarBagi,strukBiaya,dompetUang,tunasKoin',motif:'',langit:' Langit mint dengan matahari kuning dan bukit hijau yang bergerak pelan di bawah.',tirai:'koin-koin besar tumbuh sampai rapat lalu mengecil mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('bersih dan ramah dengan kilap lembut.','tanpa garis tepi.'),
  rancang:`- Satu gagasan per adegan, ditunjukkan dengan benda, bukan paragraf.
- celengan di x 540, y 1180, z 1. stoplesKoin di y 1130, z 1; samakan isi dengan nilai yang tertulis.
- tumpukKoin di y 1250, w 960, 3–5 tumpukan. Banyak koin sebanding dengan nilainya.
- garisNaik di y 1000, w 920, h 700, lalu tunasKoin z .42 di x 820, y 1590.
- lingkarBagi di y 1160, r 330. strukBiaya di y 1180 untuk biaya tersembunyi.
- Hitungan harus benar: total sama dengan jumlah barisnya, persen berjumlah 100.
- Hanya pendidikan umum. Jangan menyebut produk investasi tertentu atau menjanjikan untung.
- Warna: hijau '#0fa36b', emas '#f2b705', biru '#2a6f97'. Teks '#0f2e26'.
- Judul di langit mint atas.`},
'Warung Hangat':{peran:'perancang video warung dan kuliner kaki lima',bahan:'dinding kuning hangat dengan lampu temaram, lantai tegel bermotif, tenda belang merah putih, papan lukis tangan, wajan berapi, dan uap',alat:ALAT_DASAR+',warungTenda,gerobakWarung,rakBumbu,wajanOseng,piringSaji,uapHangat,papanLukis',motif:'',langit:' Dinding kuning hangat dengan lantai tegel mulai y 1660.',tirai:'tenda belang turun bergulung menutup layar lalu tergulung ke atas',tinta:0,
  awan:'',bidang:BIDANG_N('hangat dengan serat kayu dan kilap minyak.','garis tepi kuning tipis di papan.'),
  rancang:`- Urutan: warung buka, bumbu, wajan, lalu hidangan mengepul.
- warungTenda di x 540, y 1200, z .98: buka 1,4 detik, lalu nyala.
- rakBumbu di y 1160, w 940. wajanOseng di x 560, y 1200, z .98, dengan uapHangat a .5.
- papanLukis di y 840, rantai 230, lalu piringSaji di y 1420, z 1,1, lalu uapHangat di y 1330.
- gerobakWarung di x 500, y 1300, z .95 untuk cerita keliling.
- Setiap makanan panas diberi uapHangat; 'esteh' tidak.
- Nama warung dan orang karangan sendiri, kecuali topik menyebutnya.
- Warna: merah '#d1372a', hijau '#2f7d5b', gading '#fff6e3'. Teks '#3a1f14'.
- Judul di dinding atas.`},
'Balapan Batang':{peran:'perancang video data balapan peringkat',bahan:'latar malam dengan lintasan dan garis laju, batang mengilap berwarna tetap, angka tahun raksasa yang bergulir, mahkota, dan podium',alat:ALAT_DASAR+',balapBatang,tahunBesar,garisSelip,kartuPeringkat,mahkotaJuara,podiumJuara',motif:'',langit:' Latar malam dengan lintasan mendatar dan garis laju tipis di bawah judul.',tirai:'batang-batang tebal melaju menutup layar lalu melesat pergi',tinta:0,
  awan:'',bidang:BIDANG_N('batang mengilap dengan ujung bulat.','tanpa garis tepi; hanya batang yang disorot bertepi putih.'),
  rancang:`- Tulis satu const D di dalam draw dan pakai untuk semua adegan supaya angkanya sama.
- balapBatang di x 540, y 1050, h 860. tahunBesar di x 770, y 1680, ukuran 230, dengan maju yang sama.
- Lanjutkan maju melewati pergantian adegan; jangan mengulang dari nol.
- Susun data supaya ada 2–4 salipan dan satu pemimpin baru di sepertiga akhir.
- mahkotaJuara di x 175, y 1650, z .95 setelah pemimpin akhir pasti.
- garisSelip di y 1100, h 760. podiumJuara di y 1190; urutan dan nilainya sama dengan data tahun terakhir.
- Pakai angka asli hanya jika topik memberikannya. Selain itu, pakai nama rekaan atau tulis 'ilustrasi' di adegan pertama.
- Warna peserta tidak boleh berubah: '#ff6b6b','#4dabf7','#ffd43b','#69db7c','#b197fc','#ffa94d'. Teks putih.
- Judul di ruang gelap atas.`},
'Garis Waktu':{peran:'perancang video sejarah dan perjalanan',bahan:'kertas tua dengan bukit berlapis yang bergeser, satu garis jingga panjang, medali kertas berikon, dan angka tahun tebal',alat:ALAT_DASAR+',garisWaktu,ikonZaman,tandaTahun,rentangMasa,kartuKisah,pitaTahun,jamPasir',motif:'',langit:' Kertas tua dengan bukit berlapis di bawah. langit({t,geser:maju*860}) membuat bukit ikut bergeser bersama kamera.',tirai:'jarum masa menyapu dari atas ke dua sisi menutup lalu membuka mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('kertas hangat berserat halus.','garis cokelat tua dan jahitan putus-putus.'),
  rancang:`- Satu garis untuk seluruh video. Simpan const A dan hitung satu maju untuk langit dan garisWaktu.
- garisWaktu di y 1430. Tiap kejadian diam 2,5–4 detik, pindah 1,5 detik.
- Mulai pindah sebelum pergantian adegan, dan selesai sesudahnya, supaya kamera terasa menerus.
- Selingi dengan tandaTahun di y 1000 dan rentangMasa di y 1500, atau kartuKisah di y 980 dan pitaTahun di y 1620.
- jamPasir di y 1150 untuk masa menunggu.
- Tahun dan fakta sejarah harus benar. Jika ragu, pakai 'awal 1990-an' atau kisah usaha rekaan.
- Warna: jingga '#e4632d', hijau laut '#2d6a6a', kuning '#f2b134'. Teks '#2b2320'.
- Judul di kertas atas.`}});
