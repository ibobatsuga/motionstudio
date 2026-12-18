// Enam gaya Nusantara kedua: dokumen alat dan rancangannya
Object.assign(DOK_RUPA,{
panel:`- panel(t,x,y,w,h,{k,tebal,warna}) bingkai relief berhias roset, berpusat (x,y), ukuran w×h. k 0..1 terpahat dari kiri, pakai p(t,a,a+2). Letakkan isi adegan di dalamnya.`,
stupa:`- stupa(t,x,y,z,{k,warna}) stupa berlubang belah ketupat, y = alasnya. Tinggi 740×z, lebar 560×z. k 0..1 muncul dari batu.`,
candi:`- candi(t,x,y,z,{k,warna}) candi bertingkat dengan tangga, pintu, dan kala, y = alasnya. Tinggi 960×z, lebar 720×z. k seperti stupa.`,
angklung:`- angklung(t,x,y,z,{getar,warna}) angklung dua tabung, y = kakinya. Tinggi 610×z, lebar 410×z. getar 0..1 = kuat bunyinya, tabung dan rangkanya bergetar. Naik-turunkan dengan halus, misalnya Math.sin, jangan langsung 0 ke 1.`,
bambu:`- bambu(t,x,y,z,{tinggi,miring,warna}) sebatang bambu beruas dengan ranting dan daun, y = pangkal. tinggi 900–1500 px, miring derajat. Bergoyang sendiri.`,
serumpun:`- serumpun(t,x,y,z,{tinggi,warna,warna2}) lima batang bambu dari satu rumpun, y = pangkal, lebar 420×z.`,
gema:`- gema(t,x,y,{k,n,r,warna}) lingkaran bunyi yang melebar dari (x,y). Panggil sebelum angklungnya supaya lingkaran tampak di belakang. k 0..1 kuatnya, r jangkauan 300–450 px, n 2–4 lingkaran.`,
daunJatuh:`- daunJatuh(t,{n,atas,warna:[...]}) daun bambu melayang jatuh. n 6–12. atas = batas atas tempat daun mulai tampak; isi di bawah judul, misalnya 620.`,
bianglala:`- bianglala(t,x,y,r,{putar,kejar,warna}) kincir ria, (x,y) = porosnya, r = jari-jari 300–450. Kakinya sampai y+1.35r. putar derajat per detik 10–20, kejar = laju lampu berkejaran.`,
untaian:`- untaian(t,x0,y0,x1,y1,{lengkung,jarak,kejar,warna:[...]}) seutas lampu bohlam warna-warni yang menjuntai dari (x0,y0) ke (x1,y1), lampunya berkejaran. lengkung 60–160 px.`,
lapak:`- lapak(t,x,y,z,{teks,nyala,warna}) lapak jajanan berkanopi belang dengan papan nama, y = tanahnya. Tinggi 680×z, lebar 540×z. teks maksimal 8 huruf. nyala 0..1 lampunya.`,
kembangApi:`- kembangApi(t,x,y,{mulai,ulang,z,warna:[...]}) roket naik lalu meledak di (x,y), berulang tiap ulang detik (2.5–4). Jari ledakan 380×z.`,
truk:`- truk(t,x,y,z,{teks,slebor,warna,warna2,balik}) truk berlukis tampak samping menghadap kanan, y = jalan. Panjang 1000×z, tinggi 450×z. Rodanya berputar mengikuti x, jadi geser x supaya berjalan. teks di bak maksimal 12 huruf, slebor = kata di karet slebornya. balik:1 menghadap kiri.`,
bakTruk:`- bakTruk(t,x,y,z,{teks,lukis,warna}) pintu bak truk tampak belakang, berpusat (x,y). Lebar 900×z, tinggi 760×z. teks = kata jenaka di papan atas, maksimal 22 huruf. lukis 'gunung'|'laut'|'bunga' = lukisan di lengkungnya.`,
slebor:`- slebor(t,x,y,z,{teks,ayun}) karet slebor berayun, (x,y) = engselnya, tinggi 300×z. teks maksimal 7 huruf.`,
rumahGadang:`- rumahGadang(t,x,y,z,{k,warna}) rumah gadang bergonjong empat, y = tanahnya. Lebar 1080×z, tinggi 970×z saat k = 1. k 0..1 gonjongnya melengkung naik, pakai p(t,a,a+2,'out').`,
rangkiang:`- rangkiang(t,x,y,z,{k,warna}) lumbung padi bergonjong dua di atas tiang, y = tanahnya. Tinggi 920×z, lebar 520×z. k seperti rumahGadang.`,
ukiran:`- ukiran(t,x,y,w,{motif,k,tinggi,warna,latar}) pita ukiran Minang selebar w berpusat (x,y). motif 'paku' (pakis bergulung)|'itiak' (itik pulang petang)|'rabuang' (pucuk rebung)|'galamai'. k 0..1 mekar dari tengah. tinggi 90–140.`,
marawa:`- marawa(t,x,y,z,{k}) umbul-umbul hitam-merah-kuning di tiang bambu, y = kaki tiang. Tinggi 1040×z. k 0..1 terbentang.`,
bendera:`- bendera(t,x,y,z,{k,tiang}) Merah Putih berkibar, (x,y) = kaki tiang. Tiang 1110×z, bendera 520×340 di puncaknya ke kanan. k 0..1 terbentang.`,
tinju:`- tinju(t,x,y,z,{k,r,warna}) kepalan tangan terangkat, y = ujung bawah lengan. Tinggi 690×z, lebar 260×z. k 0..1 naik dari bawah, pakai p(t,a,a+1,'back').`,
bambuRuncing:`- bambuRuncing(t,x,y,z,{k,r,pita}) bambu runcing, y = pangkal. Panjang 970×z. r derajat miring. pita:1 = pita merah putih di ujungnya. k 0..1 naik dari bawah.`,
massa:`- massa(t,y,{k,n,lapis,warna,warna2}) barisan rakyat selebar layar dengan tinju, bendera, dan bambu runcing terangkat. y = tepi bawah barisan, tinggi 760. lapis 1|2, lapis belakang berwarna warna2. k 0..1 naik dari bawah.`});
const BIDANG_N=(b,k)=>BIDANG_KRIYA(b,k).replace('{bayang}','{tepi,tebal}');
Object.assign(PANDU,{
'Relief Candi':{peran:'pemahat relief candi',bahan:'batu andesit, pahatan timbul, cahaya miring yang bergeser, lumut di celah',alat:ALAT_KRIYA+',panel,stupa,candi,tokoh,wayang,pohon',motif:'',langit:' Di gaya ini langit adalah dinding balok batu. cahaya = arah datang cahaya dalam derajat, -150 kiri atas sampai -30 kanan atas. Tanpa cahaya, arahnya bergeser pelan sendiri.',tirai:'balok batu menggeser masuk menutup layar, lalu ditarik keluar baris demi baris',tinta:0,
  awan:'',bidang:BIDANG_N('pahatan timbul pada batu. Warna terang lebih menonjol, warna gelap lebih dalam.','alur pahatan, tebal 8–20.'),
  rancang:`- Semua benda adalah batu yang sama dengan dinding. Bedakan bagian lewat terang-gelap, bukan warna: bagian menonjol '#ece6d8' atau '#d8d0bf', bagian dalam '#8e887c' atau '#6e6a62'.
- Tiap adegan berisi satu panel relief besar, lebar 860–960 di layar tegak, dengan tokoh, wayang, pohon, candi, atau stupa di dalamnya, seperti satu bidang cerita di dinding candi.
- Tokoh, wayang, dan pohon ikut terpahat. Cerita bergerak lewat panel yang terpahat (k), benda yang muncul dari batu (k), dan cahaya yang menyapu (cahaya).
- Judul terpahat di dinding di atas panel, warna '#f3eee2', ukuran 90–120. Jangan menaruh teks di dalam panel.
- Alas: bukit(t,y,{tinggi:8,pj:900,warna:'#958f82'}) tepat di bawah panel.`},
'Angklung Bambu':{peran:'pelukis guas dan pemain angklung',bahan:'cat guas di atas kertas, batang bambu beruas, bayang daun yang bergoyang',alat:ALAT_KRIYA+',angklung,bambu,serumpun,gema,daunJatuh',motif:'',langit:'',tirai:'batang-batang bambu turun menutup layar, lalu turun pergi',tinta:0,
  awan:'',bidang:BIDANG_N('bidang cat guas yang rata, tepinya sedikit lebih gelap.','sapuan guas.'),
  rancang:`- Hangat dan lapang. Rumpun bambu di tepi kiri atau kanan, satu angklung besar sebagai bintang di tengah.
- Langit atas milik judul: tinggi bambu paling banyak 900 dari pangkal di y = H*.80, supaya daunnya tetap di bawah judul.
- Bunyi terlihat: saat angklung bergetar, gema melebar dari tabungnya, dan daun bambu jatuh pelan.
- Tiap adegan punya angklung yang dibunyikan: getar berganti 1 dan 0 tiap 0,5–1 detik. Beberapa angklung berbeda ukuran boleh berbunyi bergantian seperti nada.
- Tanah rumput: bukit(t,y,{susun:2,jarak:90,tinggi:30,warna:'#a9c46a'}) dengan y = H*.76–.80.
- Warna: hijau '#6a8d35', '#4f7a2a', krem '#eef3d2', jingga bambu '#c98b3a', gelap '#27331a'. Teks '#27331a'.`},
'Pasar Malam':{peran:'ilustrator pasar malam',bahan:'malam ungu tua, lampu bohlam yang berpendar, warna jenuh dengan cahaya hangat di tepi',alat:ALAT_KRIYA+',bianglala,untaian,lapak,kembangApi,sorot',motif:'',langit:' Langit malam berbintang dengan kabut hangat di bawah. Atas gelap, bawah ungu.',tirai:'kain tenda belang berhias lampu turun menutup layar, lalu naik',tinta:0,
  awan:'',bidang:BIDANG_N('bidang warna jenuh dengan cahaya hangat di tepinya. Warna yang sangat terang ikut berpendar.','garis warna.'),
  rancang:`- Ramai tapi terbaca: satu bianglala besar, satu atau dua lapak, untaian lampu di atas, kembang api di langit yang kosong.
- Lampu adalah ceritanya: lapak menyala satu per satu (nyala), lampu berkejaran, kembang api meledak setelah judul muncul.
- Kembang api di bawah judul, z .5–.7, jangan sampai ledakannya menyentuh huruf.
- Benda terang memakai '#fff3d6', '#ffe74c', '#ff5964', '#35c9c0'. Latar selalu gelap: atas '#100d34', tengah '#241b5e', bawah '#4a2c7a'.
- Tanah: bukit(t,y,{tinggi:14,pj:900,warna:'#2a1f5e'}) dengan y = H*.78.
- Teks '#fff3d6'. Judul di langit atas, jauh dari kembang api.`},
'Truk Lukis':{peran:'pelukis bak truk',bahan:'cat enamel mengilap, gradasi semprot kuas angin, garis pinstrip krem, huruf berbayang',alat:ALAT_KRIYA+',truk,bakTruk,slebor',motif:'',langit:' Langit gradasi semprot. Untuk senja: atas biru, bawah jingga.',tirai:'papan bak truk berlukis menggeser lewat layar',tinta:0,
  awan:'',bidang:BIDANG_N('cat enamel mengilap dengan gradasi semprot dan garis pinstrip krem di sekelilingnya.','garis cat tebal.'),
  rancang:`- Jenaka dan meriah. Kata jenaka khas bak truk adalah bagian cerita: tulis di bakTruk, di samping truk, dan di slebor.
- Truk melintas dari kiri ke kanan: geser x dengan p(t,a,b,'out'), rodanya berputar sendiri. Pada adegan lain, bakTruk tampil besar di tengah dengan lukisan yang berganti.
- Jalan: bukit(t,y,{tinggi:6,pj:900,warna:'#5a5a66'}) dengan y = H*.78.
- Warna: biru '#1787a6', '#35b3c9', kuning '#ffd21f', merah '#e8352e', krem '#fff7dd'. Judul berwarna terang di langit biru.`},
'Atap Gadang':{peran:'pengukir rumah gadang Minangkabau',bahan:'kayu berukir yang dicat merah, emas, dan hitam, dengan serat kayu dan sisi pahatan yang terkena cahaya',alat:ALAT_KRIYA+',rumahGadang,rangkiang,ukiran,marawa',motif:'',langit:'',tirai:'dua daun pintu kayu berukir menutup, lalu membuka',tinta:0,
  awan:'',bidang:BIDANG_N('kayu berukir bercat, sisinya terpahat dan berserat.','garis ukiran.'),
  rancang:`- Agung dan berirama. Satu rumah gadang besar di adegan pembuka atau penutup; gonjongnya melengkung naik (k) setelah judul.
- Pita ukiran membingkai bagian bawah layar dan mekar dari tengah (k). Ganti motif tiap adegan.
- Marawa berdiri di tepi kiri atau kanan, jangan menutupi rumah.
- Tanah: bukit(t,y,{tinggi:10,pj:900,warna:'#8a9a4a'}) dengan y = H*.74–.78.
- Warna: merah '#a4161a', emas '#e0a526', hitam '#2b1512', krem '#f6ead2'. Teks '#2b1512' di langit krem.`},
'Poster Merdeka':{peran:'perancang poster perjuangan',bahan:'cetak dua tinta merah dan hitam di kertas tua, raster titik, geser cetak, guntingan bertepi kasar',alat:ALAT_KRIYA+',sinar,bendera,tinju,bambuRuncing,massa',motif:'',langit:'',tirai:'sinar merah-hitam melebar dari tengah menutup layar, lalu menyempit',tinta:0,
  awan:'',bidang:BIDANG_N('guntingan rata bertepi kasar. Semua warna dicetak ulang jadi merah, hitam, atau kertas; warna tengah menjadi titik raster.','garis tinta tebal.'),
  rancang:`- Lantang dan sederhana: siluet besar, dua tinta, banyak ruang kertas. Satu gagasan per adegan.
- Sinar berputar di belakang benda utama: sinar(t,x,y,{n:20,warna:'#c5161d',putar:.1}). Gerak tegas: tinju naik, bendera terbentang, massa naik dari bawah.
- Pakai hanya '#c5161d' (merah), '#2a100d' (hitam), '#f4e4c4' (kertas), dan '#ffffff' untuk putih bendera. Warna lain berubah jadi raster.
- Judul huruf besar hitam atau merah, 110–140 px, di atas pita kertas polos selebar layar: benda(W+20,330,()=>bidang([[-W/2,-151,1],[W/2,-151,1],[W/2,139,1],[W*.2,151],[-W*.1,137],[-W/2,151,1]],'#f4e4c4'),W/2,301,{tinggi:3}) digambar sesudah benda lain dan sebelum teks, supaya sinar tidak di belakang huruf. Penutup: massa di bawah, bendera di tengah, sinar di belakang.`}});
