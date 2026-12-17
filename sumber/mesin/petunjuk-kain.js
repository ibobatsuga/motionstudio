// Enam gaya kain & Nusantara: dokumen alat dan rancangannya
Object.assign(DOK_RUPA,{
kain:`- kain(t,{motif,x,y,w,h,kotak,kosong,sudut,s,geser,lipat,buka,kelim,rumbai,a}) selembar kain bermotif dengan lipatan yang bergerak. Tanpa ukuran = memenuhi layar, boleh menggantikan langit. Ukuran lewat x,y (tengah), w,h atau kotak:[x0,y0,x1,y1]. kosong:[x0,y0,x1,y1] = panel polos bertepi garis di dalam kain untuk judul, sudut = jari sudutnya. s skala motif. geser:[dx,dy] menggeser motif. lipat 0..1 dalamnya lipatan, 0 rata. buka 0..1 kain terbentuk, gerakkan dengan p(). kelim 20–28 = tepi bergaris. rumbai 60–100 = rumbai di bawah.`,
tatah:`- tatah([[x,y],...],jari) hanya di dalam benda: deret lubang tatahan sepanjang garis, cahaya tembus. Garis lubang: kuas([[x,y],...],7,'lubang'). Tepi bidang besar sudah berlubang otomatis.`,
wayang:`- wayang(t,x,y,z,{tokoh,aksi,u,balik,r,a}) tokoh wayang kulit utuh dengan lengan bersendi dan tangkai. y = telapak kaki, tinggi 1030×z, lebar sekitar 560×z. tokoh 'arjuna' halus | 'gatotkaca' gagah bersayap | 'semar' punakawan bulat | 'putri'. aksi 'diam'|'bicara'|'tunjuk'|'hormat'|'terbang'|'menari'|'siap'. u 0..1 perpindahan dari diam ke aksi itu, gerakkan dengan p(). Menghadap kanan, balik:1 menghadap kiri. r putar derajat.`,
gunungan:`- gunungan(t,x,y,z,{r,a}) gunungan atau kayon berukir pohon hayat. y = kaki, tinggi 1060×z, lebar 640×z. Untuk membuka, membelah, atau menutup cerita.`,
blencong:`- blencong(t,x,y,z) lampu minyak bergantung. (x,y) = nyala apinya, talinya naik ke atas. Pakai kecil di puncak layar, di atas judul.`,
topeng:`- topeng(t,x,y,z,{jenis,lirik,mulut,r,a}) topeng ukir besar. (x,y) = tengah wajah, lebar 780×z, tinggi 1000×z termasuk mahkota setinggi 430×z. jenis 'barong' mata bulat, taring, rahang bergerak | 'tua' kakek beruban | 'dalem' raja berwajah putih. lirik:[-1..1,-1..1] arah mata. mulut 0..1 hanya barong.`,
patra:`- patra(t,{buka,a}) bingkai ukiran emas di tepi layar. Panggil setelah gambar, sebelum teks. buka 0..1.`,
tokoh:`- tokoh(t,x,y,z,{jenis,aksi,u,balik,r,kain,a}) tokoh lukisan Kamasan dengan lengan bersendi. y = telapak kaki, tinggi 1030×z, lebar sekitar 560×z. jenis 'satria' | 'putri' | 'kera' putih berekor. aksi 'diam'|'bicara'|'tunjuk'|'hormat'|'terbang'|'menari'|'siap'. u 0..1 perpindahan ke aksi itu. Menghadap kanan, balik:1 menghadap kiri. kain = warna hex kainnya.`,
pohon:`- pohon(t,x,y,z,{k,jenis}) pohon berdaun rumpun khas Kamasan. y = pangkal, tinggi 820×z. k 0..1 tumbuh. jenis 0|1.`});
Object.assign(PANDU,{
'Batik Kawung':{peran:'pembatik tulis Yogyakarta',bahan:'mori, garis malam, warna sogan, dan retak lilin',alat:ALAT_DASAR+',sinar,kain,arus,kelopak',motif:` motif 'kawung' | 'parang' lereng | 'truntum' bunga kecil. buka = kain merekah dari tengah.`,
  langit:' Cokelat sogan tua sampai sogan sedang.',tirai:'kain parang jatuh dari atas lalu lepas ke bawah',tinta:6,
  rancang:`- Empat warna saja: hitam sogan '#2b1a10', sogan '#8c5523', emas '#c98a3a', gading '#f3e2bf'. Tanpa biru, hijau, atau putih bersih.
- Setiap bidang otomatis mendapat garis malam di luar dan titik isen di dalam. Susun benda topik dari bidang bertumpuk: gading, sogan, emas, seperti isen-isen batik.
- Kain adalah panggung: pita truntum di kaki layar, kain parang tergantung di bilah kayu, kawung penuh dengan kosong untuk judul penutup. Tiap adegan memakai motif lain.
- Bentuk boleh berulang simetris seperti kawung, tetapi tumbuh satu per satu mengikuti cerita.
- Judul gading di atas sogan polos atau di panel kosong. Jangan menaruh teks langsung di atas motif.`},
'Tenun Ikat':{peran:'penenun ikat Sumba',bahan:'benang lusi, pakan, dan warna ikat yang merembes di tiap helai',alat:ALAT_DASAR+',sinar,kain,arus',motif:` motif 'sumba' pita kuda, ayam, dan ketupat | 'ketupat' ketupat penuh. buka = ditenun baris demi baris dari atas.`,
  langit:' Merah mengkudu sampai jingga. Boleh diisi biru nila untuk malam.',tirai:'kain sumba ditenun menutup layar, lalu terurai',tinta:7,
  rancang:`- Tepi tiap bidang otomatis bertangga seperti benang. Jadi pakai bentuk besar dan jelas, bukan rincian di bawah 12 px. Siluet hewan, rumah, dan orang harus terbaca dari tepinya.
- Warna: mengkudu '#7d2a22', '#5a1a1a', jingga '#d98e32', gading '#f4e3c8', nila '#1f2f45'. Dua atau tiga warna per benda.
- Hiasan di badan benda berupa ketupat, tanda silang, dan garis putus.
- Tunjukkan proses: lusi tegak (arus tipis dengan tinta:0), teropong melintas, lalu kain terbentuk dengan buka. Kain tergantung memakai rumbai.
- Pemandangan disusun dari pita mendatar: langit, matahari bersinar, bukit bergelombang, tanah.`},
'Songket Emas':{peran:'perancang songket Minang dan Melayu',bahan:'sutra merah tua dan benang emas yang berkilau saat cahaya lewat',alat:ALAT_DASAR+',sinar,kain,kelopak',motif:` motif 'lepus' emas penuh | 'tabur' bunga jarang | 'pucuk' pucuk rebung untuk kaki kain. buka = ditenun dari atas.`,
  langit:' Merah marun gelap.',tirai:'songket lepus menutup dari tepi ke tengah, lalu membuka dari tengah',tinta:7,
  rancang:`- Hanya warna emas yang berkilau: '#e2b23c', '#f0cb62', '#ffe9b8', '#b5802a'. Dasarnya marun '#33060f', '#5c0f25', '#7a1430'. Jangan memakai warna lain.
- Bidang emas besar diberi serat 12–22 supaya tampak seperti anyaman. Di dalamnya beri kuas marun, permata, dan deret ketupat.
- Megah dan simetris: benda topik di tengah bawah, pita pucuk di kaki layar, ruang marun polos di atas untuk judul.
- Adegan penutup seperti undangan: kain lepus dengan kosong lebar, lambang emas di tengah, dua baris teks.
- Gerak pelan dan anggun. Kilau sudah bergerak sendiri, jadi tidak perlu benda berputar cepat.`},
'Wayang Kulit':{peran:'dalang dan penatah wayang',bahan:'kelir yang disinari lampu minyak, kulit bertatah, dan bayangan yang lembut',alat:ALAT_DASAR+',wayang,gunungan,blencong,kain,tatah',motif:` Di gaya ini hanya motif 'tatahan', untuk pita hiasan tipis.`,
  langit:' Di gaya ini langit adalah kelir: langit({t,x,y,terang}) dengan (x,y) pusat cahaya lampu, terang .7–1.2.',tirai:'gunungan raksasa naik menutup kelir, lalu lewat ke atas',tinta:7,
  rancang:`- Semua benda adalah bayangan bertatah: warna utama '#2c1509', '#3d160b', merah '#6b1c10', emas tua '#a35f1c'. Jangan memakai putih, kuning terang, atau biru. Terang hanya datang dari lubang.
- Tokoh sudah jadi. Pakai wayang untuk pelaku cerita, z .85–1 di layar tegak dan .6–.75 di layar lebar atau kotak. Dua tokoh berhadapan: yang kanan balik:1, jarak kaki minimal 560×z.
- Benda topik kamu buat sendiri dengan gaya sama: siluet jelas, tepi berlubang, lalu 6–12 garis 'lubang' dan tatah untuk rinciannya. Awan, perahu, rumah, alat, semuanya bertatah.
- Cerita berjalan seperti lakon: gunungan membuka, tokoh masuk dari tepi, bercakap dengan aksi dan u, lalu penutup.
- Mahkota tokoh berhenti minimal 80 px di bawah judul. Judul berwarna gelap bawaan di bagian kelir yang kosong.`},
'Topeng Bali':{peran:'undagi topeng dan perancang poster Bali',bahan:'kayu berlapis cat, ukiran prada emas, dan kain panggung',alat:ALAT_DASAR+',sinar,topeng,patra,kain,kelopak',motif:` motif 'prada' bunga emas di kain merah | 'poleng' kotak hitam putih. buka = merekah dari tengah.`,
  langit:' Merah bata menyala. Isi hijau untuk adegan tenang.',tirai:'dua tirai prada menutup dari kiri dan kanan seperti langse, lalu membuka',tinta:8,
  rancang:`- Topeng tampil sangat besar dan simetris, 60–90% lebar layar. Hidupkan dengan lirik, mulut, dan denyut skala mengikuti ketukan gamelan.
- Warna: merah '#a3161a', '#d6402b', emas '#f2b632', hijau '#1f6b4f', gading '#fff0d0', kontur '#160606'.
- Benda topik digambar seperti ukiran: kontur tebal 7–9, isi dua lapis, bulir emas, dan sulur menggulung. Contoh: gong, payung, sesaji, gapura.
- Satu adegan berlatar lain, misalnya hijau, supaya tidak merah terus. Pita poleng cocok di kaki layar.
- Puncak mahkota ada di y-430×z untuk barong dan dalem. Hitung supaya berhenti di bawah judul. Kalau memakai patra, jauhkan judul 330 px dari tiap sudut layar dan 180 px dari sisi kiri dan kanan.`},
'Lukisan Kamasan':{peran:'pelukis Kamasan dari Klungkung',bahan:'kain berlapis bubur beras, garis mangsi, warna atal dan pere, dan noda usia',alat:ALAT_DASAR+',tokoh,pohon,kain,laut,sinar,burung',motif:` motif 'aun' awan kecil untuk langit | 'wilis' bukit batu untuk tanah. Pakai lipat:0 supaya rata seperti lukisan.`,
  langit:' Untuk latar utama lebih baik kain motif aun.',tirai:'gulungan lukisan digulung lewat dari kiri ke kanan',tinta:6,
  rancang:`- Latar tiap adegan: kain(t,{motif:'aun',lipat:0,kosong:[80,200,W-80,610]}) dengan judul di panel kosong. Tanah: kain(t,{motif:'wilis',lipat:0,kotak:[-60,1650,W+60,H+80]}). Sesuaikan angkanya dengan layarmu.
- Warna: merah '#b4442c', biru '#3f6079', cokelat '#6b4a24', emas '#e6bd62', krem '#ecd3a0', kontur hampir hitam. Rata, tanpa kilau dan tanpa neon.
- Tokoh sudah jadi. Pakai z .8–.95 di layar tegak dan .5–.6 di layar lebar atau kotak, berdiri di tanah, saling berhadapan. Beri jarak kaki minimal 480×z.
- Benda topik datar dan berhias: kontur 5–8, garis sejajar, titik, dan api atau sulur di tepinya. Di samping tokoh, bukan di depannya.
- Gerak seperti komik gulung: latar bergeser pelan dengan geser, tokoh berjalan atau melompat lewat p().`}});
