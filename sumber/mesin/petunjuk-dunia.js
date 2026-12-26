// Enam gaya dunia: peta langit, lapisan bumi, lab cairan, botani, kota isometrik, voxel. Dokumen alat dan rancangannya
Object.assign(DOK_RUPA,{
rasi:`- rasi(t,[[x,y,m],...],{garis:[[i,j],...],j,warna,bintang,tebal}) rasi bintang: garis emas tersambung satu per satu, bintang bersudut empat yang berkedip. m = terang bintang 1–3. garis = pasangan nomor bintang yang disambung; tanpa garis = urut. j 0..1, pakai p(t,a,a+6).`,
cakram:`- cakram(t,x,y,r,{j,putar,sudut,warna}) cakram skala peta bintang berukir: cincin ganda, garis derajat, angka tiap 30°. r 380–520. putar derajat per detik, 2–4 = pelan. Rasi digambar di dalamnya.`,
meteor:`- meteor(t,x,y,{mulai,ulang,lama,sudut,panjang,warna}) bintang jatuh dari (x,y), berulang tiap ulang detik. sudut arah dalam derajat, 150 = ke kiri bawah, 30 = ke kanan bawah.`,
strata:`- strata(t,y,[{tebal,warna,corak},...],{geser,pohon,daun,pudar}) penampang lapisan tanah selebar layar, permukaannya di y. corak: 'rumput','tanah','pasir','kerikil','batu','air','magma','inti'. geser = kamera turun dalam px: naikkan terus dengan mix(a,b,p(t,..,'lurus')) agar lapisan bergerak naik. pohon:[x,...] pohon kecil di permukaan. pudar = y layar tempat lapisan memudar ke latar; pakai 560 saat kamera sudah di bawah tanah agar judul tetap di latar polos.`,
penggaris:`- penggaris(t,x,y0,y1,{geser,nol,skala,jarak,satuan,penanda,warna,ukuran}) penggaris kedalaman tegak dari y0 ke y1, angkanya ikut geser. nol = y permukaan, sama dengan y strata. skala = meter per px, misalnya .025. penanda = y layar sebuah panah yang angkanya berjalan. Taruh di x 860–900.`,
rekahan:`- rekahan(t,x0,y0,x1,y1,{j,lebar,warna}) retakan bergerigi yang menjalar dari (x0,y0). j 0..1.`,
labu:`- labu(t,x,y,z,{bentuk,warna,isi,gelembung,kocok,sudut,tutup}) wadah kaca berisi cairan, (x,y) = dasar wadah. bentuk: 'erlenmeyer' (410×z tinggi, 340×z lebar), 'bulat', 'gelas', 'tabung' (360×z tinggi, 72×z lebar), 'botol'. isi 0..1. gelembung = jumlah gelembung naik. kocok 0..1 permukaan bergoyang. sudut derajat memiringkan wadah dan cairannya tetap datar; positif = menuang ke kanan. Mengembalikan [x,y] bibir wadah untuk awal tuang.`,
tuang:`- tuang(t,x0,y0,x1,y1,{j,warna,tebal}) aliran cairan melengkung dari (x0,y0) ke titik jatuh (x1,y1). j 0..1 aliran memanjang, 1..2 ekornya habis: j = p(t,a,a+1)+p(t,b,b+1).`,
gelembung:`- gelembung(t,x,y,w,h,{n,warna,laju}) gelembung yang naik terus di kotak w×h berpusat (x,y). Bagus sebagai latar yang selalu bergerak.`,
tetes:`- tetes(t,x,y0,y1,{mulai,ulang,warna,pipet,karet}) tetesan jatuh dari y0 ke y1 lalu memercik, berulang tiap ulang detik. pipet:1 menggambar pipet di atas y0.`,
tangkai:`- tangkai(t,[[x,y],...],{j,tebal,warna,daun:[{u,sisi,sudut,panjang,bentuk,warna}],bunga:{r,kelopak,warna,warna2,k},pad}) batang yang tumbuh dari titik pertama. j 0..1, pakai p(t,a,a+6). Daun muncul saat batang melewati u 0..1; sisi 1 atau -1; bentuk 'lonjong','jantung','menjari','pakis','jarum'. bunga mekar di ujung. Agar bergoyang, geser titik atas sedikit dengan Math.sin(t).`,
helai:`- helai(t,x,y,z,{panjang,bentuk,warna,sudut}) satu daun lepas berurat. sudut derajat; ubah terus untuk daun gugur.`,
kuntum:`- kuntum(t,x,y,z,{r,kelopak,warna,warna2,k,sudut}) bunga tampak depan. k 0..1 mekar. sudut derajat, t*5 untuk berputar pelan.`,
penunjuk:`- penunjuk(t,x0,y0,x1,y1,{j,warna}) garis label bertitik dari bagian benda (x0,y0) ke tempat label (x1,y1). Tulis labelnya dengan teks(...,{label:1,miring:1}) 52–60 px di ujungnya.`,
iso:`- iso(cx,cy,s,{sudut}) proyeksi isometrik. Mengembalikan q: q(gx,gy,gz) → [x,y] di layar. s = px per petak, 60–160. sudut 45 = baku; ubah bertahap agar kamera berputar. q.d(gx,gy) = kedalaman, untuk mengurutkan gambar dari belakang ke depan.`,
balok:`- balok(t,q,gx,gy,{w,d,h,z,warna,naik,jendela,kaca,atap,atapT}) gedung balok tiga nada di petak (gx,gy), seluas w×d dan setinggi h petak. naik 0..1 tumbuh dari tanah, pakai p(t,a,a+1.4). jendela:1 = deret jendela. atap = warna atap limas.`,
ruas:`- ruas(t,q,[[gx,gy],...],{lebar,warna,garis}) jalan datar bergaris putus-putus; gambar paling awal. Mengembalikan fungsi letak: const jl=ruas(...); const [x,y,arah]=jl(t*.08) untuk mobil; 1 = sekali jalan.`,
mobil:`- mobil(t,q,gx,gy,{arah,warna}) mobil kecil. arah 0..3, ambil dari fungsi letak ruas.`,
warga:`- warga(t,q,gx,gy,{warna,jalan}) orang kecil. jalan:1 = melangkah.`,
pohonIso:`- pohonIso(t,q,gx,gy,{z,warna}) pohon bulat kecil. z 0..1 tumbuh, pakai p(t,a,a+1,'back').`,
voxel:`- voxel(t,q,[[gx,gy,gz,warna],...],{mulai,gelombang,lama,jatuh,lepas}) kubus satu petak yang jatuh dan tersusun bergelombang, dari belakang ke depan dan dari bawah ke atas. Urutan gambar otomatis. lepas = detik saat kubus runtuh. Susun daftar kubus dengan perulangan, misalnya tingkat demi tingkat.`,
bukitVoxel:`- bukitVoxel(t,q,{n,m,tinggi,bibit,warna:[atas,bawah],mulai,gelombang}) daratan kubus n×m berbukit yang tersusun bergelombang.`});
Object.assign(PANDU,{
'Peta Langit':{peran:'pengukir peta bintang kuno',bahan:'garis rambut emas di langit tinta biru tua berbintang, bidang emas tebal yang jadi arsir ukiran, dan cakram skala berukir',alat:ALAT_DASAR+',rasi,cakram,meteor,penunjuk',motif:'',langit:' Langit tinta biru tua dengan kisi peta melingkar dan bintang kecil berkedip.',tirai:'cakram peta bintang berputar membesar menutup layar, lalu lubangnya membuka',tinta:0,
  awan:'',bidang:BIDANG_N('ukiran emas: bidang emas tebal otomatis jadi arsir halus.','garis rambut emas, tebal 2–4.'),
  rancang:`- Anggun dan tenang seperti atlas langit lama. Satu cakram besar r 420–500 di tengah bawah, rasi di dalamnya.
- Rasi tersambung satu per satu dengan j = p(t,a,a+6). Bintang terang m 2–3, bintang kecil m 1.
- Gerak terus: cakram berputar 2–4 derajat per detik, meteor lewat tiap 3 detik, dan kamera mendekat lewat skala titik rasi yang tumbuh pelan.
- Nama bintang memakai penunjuk dan teks(...,{label:1}) 52 px.
- Warna: emas '#d9b061', krem '#f3e6c4', biru '#7ea6d8'. Teks '#f3e6c4'.
- Judul di atas. Cakram dan rasi di y 700–1600, jangan di belakang judul.`},
'Lapisan Bumi':{peran:'ilustrator penampang bumi untuk buku pelajaran',bahan:'lapisan tanah tebal bertekstur butir dan kerikil, batas lapisan bergaris tegas, detail kecil di permukaan, dan penggaris kedalaman di samping',alat:ALAT_DASAR+',strata,penggaris,rekahan,tetes',motif:'',langit:" Langit biru muda berawan tipis. Saat kamera di bawah tanah, pakai latar gelap: langit({t,atas:'#1e140d',tengah:'#2c1d14',bawah:'#3a281b'}).",tirai:'lapisan tanah naik dari bawah menutup layar, lalu terus naik keluar',tinta:0,
  awan:'',bidang:BIDANG_N('bidang tanah bertekstur butir dengan garis tepi gelap yang tegas.','garis gelap yang tegas.'),
  rancang:`- Jelas dan berlapis. Satu penampang strata selebar layar di semua adegan, dengan daftar lapisan yang sama, dan kamera turun lapis demi lapis.
- geser selalu naik dengan p(t,a,b,'lurus'): adegan 1 permukaan (geser 0–250), adegan 2 lapisan tengah, adegan 3 lapisan dalam. Penggaris dan penanda kedalaman ikut geser.
- Adegan 1: permukaan di y 1100–1200 di bawah langit. Adegan berikutnya: latar gelap dan pudar:560 agar judul tetap di latar polos; teks terang dengan c:'#fff4c9'.
- Tambah gerak kecil yang terus jalan: tetes hujan atau air meresap, dan rekahan yang menjalar.
- Warna lapisan: rumput '#5fa845', tanah '#7a4a2b', pasir '#d99a55', kerikil '#9a7b62', air '#3f8fb5', batu '#6b5a52', magma '#d97b3c', inti '#f0c04c'. Teks '#2c1d14' di langit.
- Judul di atas, lapisan di bawah y 560.`},
'Lab Cairan':{peran:'ilustrator laboratorium bergaya studio yang bersih',bahan:'siluet kaca bening bergaris tepi, cairan jenuh bergradasi dengan garis permukaan terang, gelembung, dan studio putih yang lembut',alat:ALAT_DASAR+',labu,tuang,gelembung,tetes',motif:'',langit:' Studio putih dengan lantai melengkung di y 1340 dan sorot lembut.',tirai:'cairan berwarna naik dari bawah dengan gelembung menutup layar, lalu surut',tinta:0,
  awan:'',bidang:BIDANG_N('bidang datar bersih dengan bayang lembut.','garis bersih.'),
  rancang:`- Bersih dan segar. 1–5 wadah kaca berdiri di lantai y 1500–1640, tanpa meja.
- Cairan selalu bergerak: gelembung naik, kocok, tetesan pipet, atau tuang dari wadah miring ke wadah lain. Pakai titik yang dikembalikan labu sebagai awal tuang.
- Perubahan warna: campur(warnaA,warnaB,p(t,a,b)) sebagai warna cairan.
- Tambah gelembung(...) samar '#bcd2ee' di latar agar layar tidak diam.
- Warna cairan: merah muda '#ff5d8f', toska '#21b6a8', kuning '#ffc145', ungu '#7b4dff', biru '#3d7bff'. Teks '#16243a'.
- Judul di atas, wadah di bawah y 700.`},
'Ensiklopedia Botani':{peran:'ilustrator lembar botani klasik',bahan:'cat air tipis di kertas krem tua, arsir halus di sisi bayang, garis tinta di tepi, label miring dengan garis penunjuk, dan bingkai lempeng ganda',alat:ALAT_SAINS+',tangkai,helai,kuntum,penunjuk',motif:'',langit:' Kertas krem tua berbintik dengan bingkai garis ganda.',tirai:'lempeng botani baru bergeser masuk dari kanan',tinta:0,
  awan:'',bidang:BIDANG_N('cat air tipis dengan arsir di sisi bayang dan garis tinta di tepi.','garis tinta tipis.'),
  rancang:`- Teliti dan tenang seperti ensiklopedia lama. Satu spesimen besar per adegan di tengah: tanaman utuh, lalu bunga, lalu akar atau buah.
- Tanaman tumbuh di sepanjang batang dengan j = p(t,a,a+7). Sesudah tumbuh, bagian-bagiannya diberi label satu per satu dengan penunjuk dan teks miring.
- Gerak terus: batang bergoyang pelan, bunga berputar pelan, dan satu dua helai daun gugur melayang.
- Bentuk lain (akar, irisan buah) digambar di dalam benda dengan bulat atau bidang.
- Warna: daun '#4b7a3d', bunga '#d98c7a', karat '#b5533c', oker '#d6a73d', tinta '#26351f'. Teks '#26351f'.
- Judul di atas. Spesimen di y 700–1800, di dalam bingkai.`},
'Kota Isometrik':{peran:'ilustrator kota mini isometrik',bahan:'balok isometrik tiga nada, jendela berderet, jalan bersih bergaris putus, serta mobil dan orang kecil',alat:ALAT_DASAR+',iso,balok,ruas,mobil,warga,pohonIso',motif:'',langit:' Latar terang bergradasi dengan kisi isometrik samar.',tirai:'ubin belah ketupat isometrik muncul bergelombang dari atas menutup layar, lalu menyusut',tinta:0,
  awan:'',bidang:BIDANG_N('bidang datar yang rapi.','garis datar.'),
  rancang:`- Sibuk tapi rapi. Satu potongan kota per adegan dengan q = iso(540,1250,110–160).
- Gambar dari belakang ke depan: ruas paling awal, lalu kumpulkan gedung, mobil, warga, dan pohon dalam daftar [gx,gy,fungsi], urutkan dengan q.d(gx,gy), lalu panggil berurutan.
- Gedung naik dari tanah satu per satu dengan naik = p(t,a,a+1.4). Mobil selalu berjalan di jalurnya lewat fungsi letak ruas, warga melangkah.
- Petak gx dan gy antara -3,5 dan 3,5 agar tetap di layar.
- Warna: biru '#4a6cf7', oranye '#ff9b54', toska '#2fc4b2', putih '#e9f0ff'. Teks '#1b2547'.
- Judul di atas, kota di y 850–1600.`},
'Balok Voxel':{peran:'pembuat dunia kubus kecil',bahan:'kubus voxel bercahaya datar tiga nada, daratan kubus berbukit, palet terbatas, dan awan kotak',alat:ALAT_DASAR+',iso,voxel,bukitVoxel',motif:'',langit:' Langit biru muda dengan awan kotak-kotak yang bergeser.',tirai:'balok berjatuhan dari atas menumpuk sampai penuh, lalu runtuh ke bawah',tinta:0,
  awan:'',bidang:BIDANG_N('bidang datar dengan tepi sedikit gelap.','garis datar.'),
  rancang:`- Ritmis dan rapi. Satu susunan kubus per adegan di tengah bawah, q = iso(540,1330,60–80,{sudut}).
- Kubus jatuh dan tersusun bergelombang dengan voxel atau bukitVoxel. Bangunan disusun dengan perulangan tingkat.
- Kamera berputar bertahap: sudut = 45 + 28*(k + p(f,0,.45)), dengan k = Math.floor((t-a)/2) dan f = (t-a)/2-k. Jangan diam lebih dari 1 detik.
- Runtuhkan dengan lepas, lalu bangun lagi dengan voxel baru yang mulai sesudahnya.
- Paling besar 9×9 petak dan 8 kubus tingginya.
- Warna: rumput '#4caf50', tanah '#a9744f', batu '#9a8f86', merah '#ff5757'. Teks '#1f2a44'.
- Judul di atas, susunan kubus di y 700–1650.`}});
