// Enam gaya layar: hologram kawat, detektif malam, kartun sefia, anime senja, panel komik, panggung teater. Dokumen alat dan rancangannya
Object.assign(DOK_RUPA,{
kawat:`- kawat(t,x,y,z,{bentuk,putar,miring,k,pindai,warna}) model rangka kawat 3D bercahaya, garis belakang lebih redup. bentuk: 'bola','kubus','torus','kristal','heliks','drone'. Jari-jari 260 px kali z. putar = sudut putar dalam derajat, baku t*30. miring -30..30. k 0..1 = model terpindai dari bawah ke atas, pakai p(t,a,a+1.6). pindai:1 = cincin pindai terus naik turun. Mengembalikan titik-titik penting [[x,y],...] untuk kunci; drone: empat rotor lalu kamera.`,
cincinHud:`- cincinHud(t,x,y,r,{k,warna,warna2,putar}) cincin antarmuka: lingkar bergaris skala, busur berputar, garis putus-putus. k 0..1 menggambar lingkarnya. Taruh di sekeliling model atau sebagai radar.`,
kunci:`- kunci(t,x,y,{k,ke,warna}) penanda mengunci ke titik (x,y): kurung sudut menyusut, lalu garis penunjuk ke ke = [x2,y2]. k 0..1, pakai p(t,a,a+1). Mengembalikan ke; tulis teks(...,{label:1}) 40–48 px di situ sesudah k hampir penuh.`,
detektif:`- detektif(t,x,y,z,{pose,arah,k,warna}) siluet detektif bertopi fedora dan mantel panjang, kaki di (x,y), tinggi 850 px kali z. pose: 'berdiri','jalan' (kaki dan mantel bergerak). arah 1 menghadap kanan, -1 kiri. k 0..1 = muncul pelan. Mengembalikan puncak topi.`,
bukti:`- bukti(t,x,y,z,{bentuk,k,warna,sudut}) benda petunjuk. bentuk: 'kunci','sidik','surat','foto','mawar','lup','jam'. Baku putih pucat; satu petunjuk utama memakai merah '#c81d25'. k 0..1 = muncul memantul, pakai p(t,a,a+.8,'lurus').`,
hujan:`- hujan(t,{a,lebat,miring}) garis hujan tiga lapis di seluruh layar; makin terang di cahaya kerai. Panggil sesudah benda, sebelum teks.`,
asap:`- asap(t,x,y,{a,lebar,tinggi}) asap atau kabut yang naik dan bergelung dari (x,y). Kabut lantai: asap(t,540,1950,{lebar:1600,tinggi:900,a:.6}).`,
kartun:`- kartun(t,x,y,z,{jenis,aksi,k,arah,ketuk,warna}) tokoh karet tahun 1930-an: mata pai, sarung tangan putih, lengan dan kaki selang. Kaki di (x,y), tinggi sekitar 420 px kali z. jenis: 'koki','roti','jam','cangkir','kucing','awan'. aksi: 'joget','jalan','lambai','kaget','diam'. ketuk = ketukan per detik, baku 2; semua tokoh memantul pada ketukan yang sama. k 0..1 muncul memantul.`,
dekor:`- dekor(t,x,y,z,{jenis,k,ketuk}) benda latar kartun yang ikut memantul pada ketukan: 'rumah','pohon','bunga' (bunga berwajah),'oven','toko','awan'. Kaki di (x,y), tinggi 240–420 px kali z. Mengembalikan puncaknya.`,
iris:`- iris(t,{x,y,buka}) lingkar hitam film lama. buka 1 terbuka penuh, 0 tertutup; pakai 1-p(t,a,a+1.2) untuk menutup ke (x,y) di akhir adegan.`,
siluet:`- siluet(t,x,y,z,{pose,rambut,angin,arah,syal,k,warna}) tokoh anime tampak belakang, rambut dan rok tertiup angin, tepinya menyala oleh matahari. Kaki di (x,y), tinggi 790 px kali z. pose: 'berdiri','lambai','raih'. rambut: 'panjang','pendek'. angin 0..1. syal:false tanpa syal. Mengembalikan kepala.`,
kereta:`- kereta(t,x,y,z,{gerbong,lampu,warna,rel}) kereta siluet dengan jendela menyala, roda di y. x = tengah kereta; geser x dengan mix(-1200,2300,p(t,a,b,'lurus')). gerbong 1–8. rel:false tanpa rel. Mengembalikan ujung depan.`,
tiangListrik:`- tiangListrik(t,{y,jarak,geser,tinggi,warna}) deret tiang listrik dan kabel melengkung selebar layar, kaki di y. geser px = kamera bergerak; naikkan terus dengan t*60.`,
sakura:`- sakura(t,{n,warna,angin,a,atas}) kelopak bunga melayang dan berputar di bawah y atas (baku 460) agar judul bersih.`,
panelKomik:`- panelKomik(t,x,y,w,h,{miring,k,warna,latar,tebal}) panel komik bergaris tinta tebal dan tepi putih. latar: 'titik' (raster),'laju' (garis laju bergerak),'ledak' (sinar),'polos'. miring -12..12 derajat. k 0..1 = panel menghantam dari besar dan bergetar, pakai p(t,a,a+.5,'lurus'). Mengembalikan tengah panel; gambar isi panel sesudahnya.`,
ledakan:`- ledakan(t,x,y,teks,{k,warna,warna2,warnaTeks,ukuran,duri,sudut}) ledakan kata bergerigi berisi kata bunyi, misalnya 'BOOM!' atau 'WUSH!'. ukuran huruf 120–200. k 0..1 menghantam memantul, pakai p(t,a,a+.6,'lurus').`,
garisLaju:`- garisLaju(t,x,y,{arah,k,n,panjang,lebar,jari,warna}) garis laju. Tanpa arah: garis fokus memusat ke (x,y), tidak menyentuh area judul. Dengan arah (derajat): garis sejajar yang melesat di belakang benda yang bergerak ke arah itu.`,
balonKata:`- balonKata(t,x,y,teks,{k,ukuran,lebar,ekor}) balon kata putih bergaris tinta, huruf muncul satu per satu. ekor = [dx,dy] ujung ekor dari tengah balon, arahkan ke mulut tokoh. ukuran 44–60. k 0..1, pakai p(t,a,a+1.6,'lurus').`,
jagoan:`- jagoan(t,x,y,z,{pose,warna,jubah,aksen,lambang,arah,k}) jagoan komik berjubah dan bertopeng. pose: 'berdiri' (tangan di pinggang),'tinju','terbang' (mendatar, x,y = tengah badan). Kaki di (x,y) kecuali terbang. Tinggi 700 px kali z. lambang = satu huruf di dada.`,
tiraiPanggung:`- tiraiPanggung(t,{buka,warna,emas}) tirai beludru merah dengan lipatan, tepi atas berumbai emas, diikat ke samping. Kepala panggung gelap menutup y 0–470: judul ada di sana, set yang turun dari atas muncul dari baliknya. buka 0 tertutup, 1 terbuka; pakai p(t,a,a+1.6). Panggil sesudah set dan aktor, sebelum teks.`,
setPanggung:`- setPanggung(t,x,y,z,{jenis,k,dari}) papan set yang dicat. jenis: 'pohon','rumah','bulan','awan','istana','ombak','bintang'. dari: 'atas' (turun bertali dari langit-langit),'kiri','kanan' (meluncur di rel). k 0..1, pakai p(t,a,a+1.4,'lurus'). x,y = tengah papan.`,
sorotPanggung:`- sorotPanggung(t,x,y,{r,a,warna,dari,miring}) lampu sorot dari atas ke lantai (x,y), dengan debu melayang dan lingkar terang di lantai. Gerakkan x untuk mengikuti aktor.`,
aktor:`- aktor(t,x,y,z,{pose,warna,jubah,aksen,arah,k}) pemain berkostum dan berjubah, kaki di (x,y), tinggi 800 px kali z. pose: 'berdiri','rentang','tunjuk','bungkuk'; bungkuk memakai tunduk 0..1 = p(t,a,a+.8) agar membungkuk pelan. Mengembalikan kepala.`});
Object.assign(PANDU,{
'Hologram Kawat':{peran:'perancang antarmuka hologram',bahan:'rangka kawat cyan bercahaya yang berputar di ruang gelap, garis belakang memudar, garis pindai, lantai kisi, dan label data yang mengunci ke titik',alat:ALAT_DASAR+',kawat,cincinHud,kunci',motif:'',langit:' Ruang biru gelap dengan lantai kisi yang mengalir dan cakrawala bercahaya.',tirai:'sinar pindai turun meninggalkan layar kisi, lalu pindai berikutnya membukanya',tinta:0,
  awan:'',bidang:BIDANG_N('cahaya hologram: tepi menyala, isi tembus pandang.','garis cahaya.'),
  rancang:`- Tenang dan presisi. Satu model kawat besar per adegan di y 950–1250, z 1–1,4, selalu berputar.
- Model terpindai masuk dengan k = p(t,a,a+1.6). Sesudahnya 2–3 kunci mengunci ke titik yang dikembalikan kawat, masing-masing dengan teks label angka.
- cincinHud di sekeliling model atau di pojok bawah untuk radar.
- Warna: cyan '#27d3ff', ungu '#8b6bff', hijau '#27ffb0'. Teks '#d8f8ff'.
- Judul di atas. Lantai kisi mulai y 1300; model jangan di belakang judul.`},
'Detektif Malam':{peran:'sutradara film noir',bahan:'hitam putih kontras, bayang kerai jendela di dinding, hujan, asap, siluet bertopi fedora, dan satu petunjuk merah',alat:ALAT_DASAR+',detektif,bukti,hujan,asap',motif:'',langit:' Dinding gelap dengan cahaya kerai miring dari jendela dan hujan samar.',tirai:'kerai menutup bilah demi bilah, lalu membuka lagi',tinta:0,
  awan:'',bidang:BIDANG_N('hitam putih; cahaya kerai jatuh di atasnya; hanya merah yang tetap berwarna.','garis putih pucat.'),
  rancang:`- Lambat dan tegang. Satu sosok atau satu petunjuk per adegan.
- Adegan dengan sosok: detektif di x 300–760, kaki y 1650–1750, z .9–1,1. Jalan pelan dengan pose 'jalan' dan x = mix(a,b,p(t,..,'lurus')), atau berdiri diam di cahaya kerai.
- Adegan petunjuk: bukti besar z 1,6–2,2 di y 1000–1300, mendorong pelan dengan z naik sedikit tiap detik.
- Hujan di semua adegan; asap tipis dari bawah.
- Warna: semua hitam putih; satu bukti saja merah '#c81d25'. Teks '#f1f0ec'.
- Judul di atas, di dinding gelap.`},
'Kartun Sefia':{peran:'animator kartun tahun 1930-an',bahan:'tokoh karet bermata pai dan bersarung tangan putih, garis tinta tebal, warna sefia, bintik film, goyang bingkai, dan iris hitam',alat:ALAT_DASAR+',kartun,dekor,iris',motif:'',langit:' Langit krem sefia dengan lantai di y 1540.',tirai:'iris hitam menutup ke titik, lalu membuka',tinta:0,
  awan:'',bidang:BIDANG_N('isian rata dengan garis tinta tebal.','garis tinta tebal.'),
  rancang:`- Riang dan berirama. Semua tokoh dan dekor memantul pada ketukan yang sama, ketuk 2.
- Kaki tokoh dan dekor di lantai y 1540. Tokoh utama z 1,1–1,5 di tengah; dekor di kiri dan kanan.
- Tiap adegan satu aksi jelas: 'jalan' sambil x bergeser, 'joget', 'lambai', atau 'kaget'.
- Matahari kartun surya(x,y,90–130) di langit atas kanan, tidak di belakang judul.
- Akhir video: iris menutup ke toko atau tokoh utama dengan buka = 1-.7*p(t,27.4,28.8); judul terakhir selesai di 27,6, lalu teks penutup berwarna krem '#f1e4c6' di detik 28 di atas hitam.
- Warna isian putih krem '#f6efdf', cokelat '#a56a35', tinta '#2b1d10'. Teks '#2b1d10'.`},
'Anime Senja':{warnaTeks:'#fff3e6',peran:'sutradara anime senja',bahan:'langit sore dicat dengan awan bertepi keras, matahari rendah, siluet bersinar tepi jingga, kereta, tiang listrik, dan kelopak beterbangan',alat:ALAT_DASAR+',bukit,siluet,kereta,tiangListrik,sakura',motif:'',langit:' Langit ungu ke jingga dengan awan cel bertepi emas; matahari di langit({x,y}).',tirai:'kelopak bunga tertiup angin menutup layar, lalu terbang pergi',tinta:0,
  awan:'',bidang:BIDANG_N('cel dua nada dengan tepi menyala ke arah matahari.','garis yang ikut bersinar tepi.'),
  rancang:`- Melankolis dan pelan. Kamera terus bergeser: tiangListrik dengan geser = t*60.
- Matahari: langit({t,x,y}) dan surya(x,y,70–100) di titik yang sama, y 1250–1400. Bukit siluet di depannya: bukit(t,1560–1600,{tinggi:30–40,pj:700–900,warna:'#3a2a62'}).
- Adegan dengan tokoh: siluet di x 300–760, kaki y 1750, z 1, angin .6–.9, pose 'berdiri' lalu 'raih' atau 'lambai'.
- Adegan kereta: kereta 3 gerbong di y 1500–1600 melintas pelan.
- sakura di semua adegan.
- Warna siluet '#2b2250'. Teks '#fff3e6'. Judul di langit ungu atas.`},
'Panel Komik':{peran:'penata halaman komik',bahan:'panel miring bergaris tinta tebal, raster titik, ledakan kata, garis laju, balon kata, dan jagoan berjubah',alat:ALAT_DASAR+',panelKomik,ledakan,garisLaju,balonKata,jagoan',motif:'',langit:' Kertas kuning dengan raster titik yang menebal ke bawah.',tirai:'tiga panel miring menghantam dari kiri dan kanan, lalu terlempar keluar',tinta:0,
  awan:'',bidang:BIDANG_N('isian rata, bayangan raster titik, garis tinta tebal.','garis tinta tebal.'),
  rancang:`- Cepat dan keras. Tiap adegan 1–3 panel yang menghantam bergantian, k = p(t,a,a+.5,'lurus'), jeda .4–.8 detik.
- Panel di y 800–1750, lebar 820–960, miring -8..8. Isi panel sesudah panel itu: jagoan, ledakan, balonKata.
- Satu ledakan kata per adegan, ukuran 150–190, dengan garisLaju di belakangnya.
- Balon kata pendek, ekor ke kepala jagoan.
- Warna: merah '#e6322e', biru '#1c7ed6', kuning '#ffe14d', putih. Teks '#141414'.
- Judul di atas, di luar panel.`},
'Panggung Teater':{peran:'penata panggung teater',bahan:'tirai beludru merah, papan set yang dicat, lampu kaki, lampu sorot yang mengikuti pemain, dan tali set yang kelihatan',alat:ALAT_DASAR+',tiraiPanggung,setPanggung,sorotPanggung,aktor',motif:'',langit:' Dinding panggung merah gelap, lantai papan kayu mulai y 1520, deret lampu kaki di bawah.',tirai:'tirai beludru menutup dari dua sisi, lalu membuka',tinta:0,
  awan:'',bidang:BIDANG_N('papan dicat bertekstur kanvas dengan tepi gelap.','garis cat.'),
  rancang:`- Megah dan teatrikal. Urutan gambar: langit, set, aktor, sorotPanggung, tiraiPanggung, teks.
- Adegan 1 dibuka dengan tirai: buka = p(t,0,1.6). Judul mulai di detik -.4 seperti biasa, di kepala panggung.
- Set turun dari atas atau meluncur dari samping, k = p(t,a,a+1.4,'lurus'), di y 620–1400.
- Aktor kaki y 1700, z .9–1. Sorot mengikuti x aktor.
- Warna: merah '#c9303e', emas '#f2b84b', anggur '#7b1e2b'. Teks '#fff0d9'.
- Judul pendek di tengah atas, di antara tirai samping.`}});
