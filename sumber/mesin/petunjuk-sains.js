// Enam gaya edukasi sains: dokumen alat dan rancangannya
Object.assign(DOK_RUPA,{
planet:`- planet(t,x,y,r,{warna,warna2,gelang,miring,pita,kawah,putar}) planet datar berpusat (x,y), jari-jari r. Sabit bayangnya otomatis. gelang = warna cincin, lebar cincin 3,6r. miring derajat. pita = jumlah sabuk berwarna warna2. kawah = jumlah bercak yang ikut berputar. putar derajat per detik.`,
orbit:`- orbit(t,x,y,rx,ry,{j,miring,warna,tebal}) lintasan elips putus-putus berpusat (x,y). j 0..1 tergambar, pakai p(t,a,a+2). Mengembalikan fungsi letak: const q=orbit(...); const [bx,by]=q(t*.05) memberi titik di lintasan, 1 = satu putaran.`,
roket:`- roket(t,x,y,z,{r,api,warna}) roket datar dengan api berkedip, (x,y) = tengah badan. Badan 580×z tinggi, api sampai 280×z di bawahnya. r derajat, 0 = menghadap atas. api 0..1.`,
fase:`- fase(t,x,y,r,{k,warna,gelap}) bulan berfase. k 0 bulan baru, .25 kuartal awal, .5 purnama, .75 kuartal akhir. Naikkan k dengan halus untuk menunjukkan perubahan fase.`,
grafik:`- grafik(t,x,y,w,h,{f,xmin,xmax,ymin,ymax,j,warna,sumbu,isi,tebal,titik}) sumbu dan kurva fungsi f(x) dalam kotak w×h berpusat (x,y). j 0..1 kurva tergambar dari kiri dengan titik terang di ujungnya, pakai p(t,a,a+3,'lurus'). isi:1 = daerah di bawah kurva diwarnai tipis. Mengembalikan fungsi: const q=grafik(...); q(x,y) → [px,py] di layar, untuk menaruh label.`,
rumus:`- rumus(t,x,y,s,{k,keluar,ukuran,warna,c}) rumus satu baris berhuruf serif, berpusat (x,y). Huruf otomatis jadi variabel miring. ^ untuk pangkat: 'A = P(1 + r)^n', 'x^{2t}'. warna:{r:'#58b4e8',n:'#f4c95d'} = satu warna per variabel, c = warna angka dan tanda. k 0..1 tertulis dari kiri, keluar 0..1 terhapus dari kiri. ukuran 60–110. Untuk melangkah ke rumus berikutnya: rumus lama keluar dan rumus baru masuk di tempat yang sama, bertumpuk 0,3 detik.`,
vektor:`- vektor(t,x0,y0,x1,y1,{j,warna,tebal}) panah lurus berujung segitiga. j 0..1 memanjang dari (x0,y0).`,
batang:`- batang(t,x,y,w,h,{nilai:[...],maks,j,warna:[...],lebar}) diagram batang berpusat (x,y), alasnya di y+h/2. j 0..1 batang tumbuh satu per satu. Mengembalikan fungsi q(i) → [x,y] puncak batang ke-i, untuk label.`,
plot:`- plot(t,[[x,y],...],{j,tutup,warna,tebal}) garis lurus yang digambar pena plotter, dengan kepala pena di ujungnya. Titik di koordinat layar. [x,y,r] tanpa array di dalamnya = lingkaran. tutup:1 kembali ke titik awal. j 0..1, pakai p(t,a,a+2,'lurus').`,
dimensi:`- dimensi(t,x0,y0,x1,y1,{j,nilai,satuan,desimal,jarak,ukuran,warna,angka}) garis ukur berpanah di kedua ujung, dengan angka yang menghitung naik dari 0 ke nilai. jarak px = garis ukur digeser tegak lurus dari benda, lengkap dengan garis bantu; angkanya di sisi luar. j 0..1. nilai bawaan = panjang dalam px.`,
potongan:`- potongan(t,x,y,{k,label,no,r,ukuran,warna}) tanda potongan: lingkaran berhuruf dengan panah segitiga. r derajat arah panah. ukuran = jari-jari, bawaan 56. k 0..1 muncul.`,
rodaGigi:`- rodaGigi(t,x,y,r,{gigi,putar,sudut,warna,lubang}) roda gigi berpusat (x,y) yang berputar sendiri, putar derajat per detik. Dua roda bersinggungan: jarak pusat = r1+r2, putar2 = -putar1×r1/r2, sudut2 = 180/gigi2.`,
panah:`- panah(t,[[x,y],...],{j,warna,tebal,kepala}) panah goresan tangan lewat titik-titik layar. j 0..1 tergores dari awal, mata panah muncul di akhir. kepala:0 tanpa mata panah. tebal 8–14.`,
kotakGores:`- kotakGores(t,x,y,w,h,{j,warna,tebal}) kotak goresan tangan berpusat (x,y), sudutnya sedikit kelewatan. j 0..1 keempat sisi tergores berurutan. Untuk membingkai teks: w = lebar teks + 80.`,
lingkari:`- lingkari(t,x,y,rx,ry,{j,warna,tebal}) lingkaran coretan tangan yang melingkari sesuatu di (x,y). j 0..1.`,
garisBawah:`- garisBawah(t,x,y,w,{j,warna,tebal,dobel}) garis bawah goresan tangan berpusat (x,y), lebar w. Untuk teks ukuran u dengan garis dasar y0: y = y0 + u*.25. dobel:1 dua garis.`,
tokohLidi:`- tokohLidi(t,x,y,z,{aksi,u,warna,tebal}) orang lidi, y = telapak kaki. Tinggi 600×z. aksi 'diam'|'tunjuk' (tangan kanan menunjuk ke kanan)|'lambai'|'senang' (kedua tangan naik)|'bingung'. u 0..1 perpindahan dari diam ke aksi itu.`,
sel:`- sel(t,x,y,r,{warna,inti,bagi,denyut,r}) sel bening bermembran yang berdenyut, berinti, dan berorganel. bagi 0..1 membelah jadi dua ke kiri dan kanan, pakai p(t,a,a+3). Saat bagi = 1 kedua anak berpusat di x±r dengan jari-jari .71r.`,
bakteri:`- bakteri(t,x,y,z,{r,flagel,warna}) bakteri batang 320×124 ×z dengan flagel yang mengayun di belakangnya (kiri, sampai 170×z). r derajat arah. Geser x,y supaya berenang.`,
virus:`- virus(t,x,y,r,{duri,putar,warna}) virus bulat berduri yang berputar pelan. Lebar total 2,9r.`,
antibodi:`- antibodi(t,x,y,z,{r,warna,warna2}) antibodi berbentuk Y, (x,y) = tengahnya, tinggi 330×z. Ujung kedua lengannya tempat menempel ke virus. r derajat.`});
const ALAT_SAINS=ALAT_DASAR+',bulat,bukit';
Object.assign(PANDU,{
'Orbit Datar':{peran:'ilustrator luar angkasa bergaya vektor datar',bahan:'bentuk vektor datar yang tebal, gradasi dua warna yang lembut, sabit bayang otomatis di sisi kanan bawah, dan bintang yang berkedip',alat:ALAT_SAINS+',planet,orbit,roket,fase',motif:'',langit:' Langit luar angkasa berbintang, atas ungu tua dan bawah ungu.',tirai:'planet raksasa bergelang membesar menutup layar, lalu lubangnya membuka',tinta:0,
  awan:'',bidang:BIDANG_N('bentuk vektor datar. Bentuk yang tebal otomatis diberi sabit bayang di kanan bawah.','garis datar.'),
  rancang:`- Tenang dan jelas seperti buku sains anak. Satu benda langit besar per adegan, r minimal 260, dengan ruang gelap yang lapang.
- Tiap adegan naik satu skala: misalnya bumi dan bulan, lalu tata surya, lalu jarak ke planet tujuan. Gerak lambat: benda di orbit 0,03–0,08 putaran per detik, dan kamera mendekat lewat r atau z yang tumbuh pelan.
- Pakai fungsi yang dikembalikan orbit untuk menaruh bulan atau planet kecil di lintasannya.
- Warna: oranye '#ffb347', merah muda '#ff6f7d', toska '#47d7c0', krem '#fff6e0', ungu '#3a2470'. Teks '#fff6e0'.
- Judul di langit atas. Benda langit di tengah dan bawah, jangan di belakang judul.`},
'Papan Rumus':{peran:'guru matematika yang menulis di layar gelap',bahan:'garis vektor tipis dan tajam di latar hampir hitam yang sedikit berpendar, rumus serif miring, satu warna per variabel',alat:ALAT_DASAR+',grafik,rumus,vektor,batang',motif:'',langit:' Latar hampir hitam berkisi tipis.',tirai:'petak kertas grafik gelap muncul berurutan dari kiri atas menutup layar, lalu menyusut',tinta:0,
  awan:'',bidang:BIDANG_N('bidang bening tipis bergaris tepi terang. Bentuk tebal otomatis jadi tembus dengan garis tepi.','garis vektor tajam, tebal 4–8.'),
  rancang:`- Presisi dan tenang. Tiap adegan satu gagasan: satu rumus besar, lalu grafik atau batang yang menjelaskannya.
- Rumus ditulis langkah demi langkah: rumus lama keluar dan rumus baru masuk di tempat yang sama. Tiap variabel memakai satu warna yang sama di seluruh video.
- Garis selalu tergambar dengan j = p(t,a,a+3,'lurus'), jangan muncul mendadak.
- Layar tidak boleh diam lebih dari 1 detik: selalu ada benda yang bergerak terus, misalnya bola jatuh berulang, titik yang menelusuri kurva, atau rumus berikutnya.
- Warna: biru '#58b4e8', kuning '#f4c95d', hijau '#7bd389', putih '#f2f2ee'. Latar selalu gelap. Teks '#f2f2ee'.
- Rumus 70–100 px di tengah layar, grafik lebar 800–900 di bawahnya. Rumus dan grafik jangan di belakang judul.`},
'Cetak Biru':{peran:'juru gambar teknik',bahan:'garis putih di kertas cetak biru berkisi halus. Warna terang jadi garis tinta putih; warna gelap jadi bidang biru bergaris tepi putih dan berarsir potongan',alat:ALAT_SAINS+',plot,dimensi,potongan,rodaGigi',motif:'',langit:'',tirai:'lembar cetak biru baru turun dari atas dengan gulungan di tepinya',tinta:0,
  awan:'',bidang:BIDANG_N('gambar teknik: warna gelap jadi bidang bergaris tepi putih dan berarsir, warna terang jadi garis putih pekat.','garis tinta putih, tebal 4–6.'),
  rancang:`- Teliti dan teknis. Satu mesin atau bangunan besar per adegan: garis luarnya diplot garis demi garis, lalu diberi dimensi dan tanda potongan.
- Isi bidang dengan biru gelap '#0b2f61' atau '#1d5aa6' supaya bertepi putih dan berarsir. Garis dan detail '#ffffff', angka dan sorotan kuning '#ffd24a'.
- Dimensi menghitung naik setelah garisnya selesai. Roda gigi berputar pelan.
- Alas: bukit(t,y,{tinggi:0,pj:900,warna:'#9cc8ff'}) = garis tanah berarsir, dengan y = H*.80.
- Teks '#ffffff'. Judul di atas, gambar jangan di belakangnya.`},
'Spidol Papan Putih':{peran:'dosen seru yang menjelaskan sambil menggambar di papan putih',bahan:'goresan spidol di papan putih: garis tangan yang sedikit goyang, bidang lebar jadi arsiran spidol, tinta menebal di tepi',alat:ALAT_SAINS+',panah,kotakGores,lingkari,garisBawah,tokohLidi',motif:'',langit:'',tirai:'penghapus menyapu papan baris demi baris, lalu papan bersih terbuka',tinta:0,
  awan:'',bidang:BIDANG_N('coretan spidol bertepi goyang. Bidang lebar otomatis jadi arsiran spidol.','goresan spidol, tebal 8–12.'),
  rancang:`- Cepat dan seru, banyak ruang putih. Satu ide per adegan: tokoh lidi, kotak berlabel, panah sebab-akibat.
- Semua tergores berurutan: kotak dulu, lalu label, lalu panah ke kotak berikutnya. Tiap gores 0,5–1,2 detik lewat j.
- Layar tidak boleh diam lebih dari 1 detik: tokoh lidi berganti aksi, goresan baru muncul, atau ada benda kecil yang bergerak terus.
- Gambar benda dengan garis, bukan bidang penuh. Bidang penuh hanya untuk sorotan kecil.
- Warna spidol: hitam '#1d2530', biru '#1f6fd6', merah '#e2473b', hijau '#2d9d5c'. Teks '#1d2530'; kata kunci merah dengan garisBawah.
- Goresan jangan menutupi teks: label di dalam kotak, panah di antara kotak.`},
'Kapur Kelas':{peran:'guru yang menulis dengan kapur di papan tulis hijau',bahan:'kapur di papan hijau tua: garis berpori bertepi kasar, arsiran kapur di bidang lebar, debu halus di sekitarnya, dan bekas hapusan samar',alat:ALAT_SAINS+',panah,kotakGores,lingkari,garisBawah,tokohLidi',motif:'',langit:'',tirai:'penghapus menyapu papan dari kiri ke kanan, meninggalkan papan bersih berbekas',tinta:0,
  awan:'',bidang:BIDANG_N('coretan kapur berpori. Bidang lebar otomatis jadi arsiran kapur.','goresan kapur, tebal 8–14.'),
  rancang:`- Hangat seperti di kelas. Satu konsep per adegan: gambar sederhana, rumus, dan kata kunci yang digarisbawahi.
- Kapur menggores dulu, baru teks muncul di sampingnya. Tiap gores 0,6–1,5 detik lewat j.
- Papan tidak boleh diam lebih dari 1 detik: titik kapur yang menelusuri lingkaran, tokoh lidi yang bergerak, atau goresan berikutnya.
- Warna kapur: putih '#f4f1e6', kuning '#f7d774', merah muda '#f4a3a3', biru '#a8d8ea'. Teks '#f4f1e6'; kata kunci kuning dengan garisBawah.
- Gambar dengan garis dan arsiran, bukan blok warna.
- Alas boleh: bukit(t,y,{tinggi:10,pj:700,warna:'#f4f1e6'}) = garis tanah kapur.`},
'Dunia Mikroba':{peran:'ilustrator mikrobiologi bergaya laut dalam',bahan:'makhluk bening yang menyala lembut: tepi bercahaya, isi tembus pandang berbutir, pendar di sekitarnya, kabut kedalaman, dan partikel yang melayang',alat:ALAT_SAINS+',sel,bakteri,virus,antibodi',motif:'',langit:' Air gelap kehijauan dengan kabut, sinar dari atas, dan sel jauh yang buram.',tirai:'membran sel bergelombang membesar menutup layar, lalu lubangnya membuka',tinta:0,
  awan:'',bidang:BIDANG_N('bentuk bening bertepi cahaya. Warna terang ikut berpendar.','garis cahaya.'),
  rancang:`- Tenang dan ajaib. Satu makhluk besar per adegan, r 220–320, ditemani beberapa yang kecil (r 40–90) di sekitarnya.
- Semua bergerak pelan: melayang dengan Math.sin, berdenyut, membelah lewat bagi, atau saling mendekat.
- Kamera hanyut: geser semua posisi 10–30 px per detik.
- Warna menyala: toska '#2ff3c5', ungu '#7a8cff', merah muda '#ff7ac6', putih '#e6fffa'. Latar selalu gelap. Teks '#e6fffa'.
- Makhluk jangan di belakang judul.`}});
