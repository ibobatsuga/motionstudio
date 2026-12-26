// Enam gaya seni: teks marquee, kaligrafi modern, brutalis mentah, bauhaus dasar, kubis pecah, impresi titik. Dokumen alat dan rancangannya
Object.assign(DOK_RUPA,{
tumpukPita:`- tumpukPita(t,[kalimat,...],{k,keluar,y,h,warna:[...],fokus:[nomor,mulai,selesai],laju,garis,sela}) baris-baris pita kalimat selebar layar yang berjalan berlawanan arah. fokus membuat satu baris berhenti di tengah dan membesar, lalu berjalan lagi. y = tepi atas, h = tinggi semuanya. 3–6 baris, masing-masing paling banyak 16 huruf. sela: 'bintang','bulat','panah','hati'. Bawaan: y 576 sampai tepi bawah.`,
pitaSilang:`- pitaSilang(t,[kalimat,...],{k,keluar,h,warna:[...],sudut:[...],y:[...],laju}) 2–3 pita miring yang saling menyilang. y = tengah tiap pita, bawaan [998,1267,1536].`,
pitaOmbak:`- pitaOmbak(t,teks,y,{k,keluar,h,amp,panjang,latar,warna,laju,arah}) satu pita kain bergelombang dengan huruf yang mengikuti lekuknya. h 130–200, amp 40–90.`,
cincinTeks:`- cincinTeks(t,x,y,r,teks,{k,latar,warna,isi,ikon,laju}) lencana bulat: teks berputar melingkar, isi (boleh \\n, paling banyak 6 huruf per baris) atau ikon di tengah. r 190–300.`,
drumTeks:`- drumTeks(t,x,y,w,h,[kata,...],{k,putar,latar,warna,sorot}) tabung berputar seperti mesin undian. putar = nomor kata yang tampil, boleh pecahan: putar:p(t,2,3)+p(t,4,5). Kata paling banyak 12 huruf. 820×420.`,
papanLampu:`- papanLampu(t,x,y,w,h,teks,{k,warna,laju,diam}) papan lampu titik dengan teks berjalan; diam:1 menahan teks pendek di tengah. 940×220.`,
bintangPromo:`- bintangPromo(t,x,y,r,[baris,...],{k,besar,warna,tinta,sudut,ketuk}) cap bintang bergerigi yang berputar. besar = nomor baris yang besar. 1–3 baris pendek. r 150–260.`,
karcisPanjang:`- karcisPanjang(t,y,{k,judul,isi,nomor,h,w,laju,warna:[...],sobek}) gulungan karcis berjalan selebar layar; sobek 0..1 melepas satu karcis ke atas. h 220–300.`,
panahLari:`- panahLari(t,y,h,{k,laju,latar,warna,sudut}) jalur panah berlari selebar layar, cocok jadi jalan atau pembatas. h 90–140.`,
kataGulir:`- kataGulir(t,kata,x,y,w,h,{k,keluar,warna,latar}) satu kata yang tiap hurufnya bergulir lalu berhenti bergiliran, seperti papan keberangkatan. Paling banyak 9 huruf.`,
paketJalan:`- paketJalan(t,x,y,z,{k,warna,pita,teks,lompat,tinggi,sudut}) kardus dengan pita berisi teks berjalan. lompat = lama satu lompatan dalam detik. y = tengah; tinggi 480 px kali z.`,
motorKurir:`- motorKurir(t,x,y,z,{k,warna,baju,teks,arah}) kurir berhelm naik motor membawa boks berteks berjalan. Roda menyentuh y+328*z. Pasang di z .9–1.1, dengan panahLari di bawah roda.`,
tulisPena:`- tulisPena(t,'kata\\nkata',x,y,w,{k,pena,emas,warna,ukuran,jarak}) tulisan tangan yang benar-benar ditulis goresan demi goresan. k 0..1 dengan p(t,a,b,'lurus'), sekitar 5 huruf per detik. pena:1 memunculkan pena di ujung goresan. emas:1 = tinta emas. x,y = tengah tulisan, w = lebar terbesar. Sudah dihitung sebagai teks. 1–3 baris, masing-masing paling banyak 14 huruf.`,
lengkungHias:`- lengkungHias(t,x,y,z,{k,jenis,warna,emas,balik,balikY,sudut,tebal}) hiasan goresan pena yang memanjang: 'ekor','gelung','mahkota','sudut','garis'. Lebar 900 px kali z, tinggi 100–200; 'sudut' 600×600 untuk pojok kiri atas, balik dan balikY untuk pojok lain.`,
penaCelup:`- penaCelup(t,x,y,z,{k,warna,sudut}) pena celup; x,y = ujung matanya. Panjang 350 px kali z.`,
botolTinta:`- botolTinta(t,x,y,z,{k,warna,isi,label}) botol kaca berisi tinta yang bergoyang. isi 0..1. Tinggi 400 px kali z.`,
tetesTinta:`- tetesTinta(t,x,y,r,{k,warna,bibit}) tetes tinta yang mengembang di kertas dengan percikan kecil. r 60–200.`,
kartuDeckle:`- kartuDeckle(t,x,y,w,h,{k,warna,bingkai,sudut}) kartu kertas tepi sobek halus dengan bingkai emas. bingkai:0 tanpa bingkai. Tulis di atasnya dengan tulisPena dan teks().`,
segelLilin:`- segelLilin(t,x,y,z,{k,warna,huruf,sudut}) lilin menetes, mengembang, lalu dicap huruf inisial. Garis tengah 300 px kali z.`,
pitaSatin:`- pitaSatin(t,x,y,w,{k,warna,h}) pita satin terbentang lalu diikat simpul.`,
rangkaiBunga:`- rangkaiBunga(t,x,y,z,{k,jenis,warna,warna2,daun,balik,balikY}) bunga cat air yang tumbuh dan mekar: 'sudut' (pojok kiri bawah, balik untuk kanan, balikY untuk atas), 'karangan' (lingkaran terbuka 700×680), 'ranting' (mendatar 800×140).`,
cincinKawin:`- cincinKawin(t,x,y,z,{k}) dua cincin emas mendekat lalu bertaut, satu berpermata. Lebar 520 px kali z.`,
serpihEmas:`- serpihEmas(t,{k,n,atas}) serpihan emas tipis berjatuhan di seluruh layar.`,
burungGores:`- burungGores(t,x,y,z,{k,warna,emas,balik,sudut}) burung dari goresan pena yang tergambar satu per satu. 720×560 kali z.`,
hurufRaksasa:`- hurufRaksasa(t,kata,x,y,w,h,{k,keluar,warna,latar,potong,geser,garis}) kata raksasa yang terpotong mendatar; potongannya bergeser mendadak dua kali per detik. geser 0..1, 0 = utuh. latar = kata di dalam balok. Paling banyak 10 huruf. Sudah dihitung sebagai teks.`,
kotakMentah:`- kotakMentah(t,x,y,w,h,{k,judul,isi:[baris,...],latar,warna,kepala,bayang,ukuran}) kotak berbingkai tebal dan berbayang keras; isi terketik baris demi baris.`,
tabelMentah:`- tabelMentah(t,x,y,w,[[kolom,...],...],{k,aktif,sorot,kepala,lebar:[...],tinggi}) tabel telanjang, baris muncul satu per satu. Baris pertama = kepala. aktif = nomor baris yang disorot. 2–3 kolom, 3–6 baris.`,
tombolMentah:`- tombolMentah(t,x,y,w,teks,{k,tekan,h,warna}) tombol kelabu bawaan komputer; tekan 1 = tertekan.`,
kursorMentah:`- kursorMentah(t,[[detik,x,y],...],{klik:[detik,...],z}) kursor piksel yang melompat patah ke tiap titik, tiba tepat di detiknya. Samakan klik dengan tekan pada tombolMentah. Gambar paling akhir.`,
gambarMentah:`- gambarMentah(t,x,y,w,h,{k,isi,kasar,ambang,latar,warna}) foto satu bit bertitik kasar. isi: 'patung','mata','gedung','tangan','toa','kursi'. kasar = banyak titik mendatar, 60–140.`,
coretMentah:`- coretMentah(t,x,y,w,h,{k,jenis,warna,tebal}) coretan spidol patah: 'silang','garis','kotak','lingkar'.`,
daftarMentah:`- daftarMentah(t,x,y,w,[baris,...],{k,centang,tinggi}) daftar dengan kotak silang. centang = banyak baris yang sudah disilang.`,
pitaBatas:`- pitaBatas(t,y,{k,teks,h,sudut,latar,warna,laju}) pita peringatan selebar layar; tanpa teks = loreng miring.`,
kodeBatang:`- kodeBatang(t,x,y,w,h,{k,nomor,latar,warna}) kode batang dengan nomor. Nomor karangan sendiri.`,
bidangAksara:`- bidangAksara(t,x,y,w,h,{k,pola,huruf,ukuran,latar,warna}) bidang penuh tanda baca yang berubah patah. pola: 'gelombang','lingkar','hujan','naik'.`,
panahMentah:`- panahMentah(t,x,y,w,{k,arah,warna,h,kedip}) panah balok berbingkai hitam. arah dalam derajat, 0 = kanan, 90 = bawah.`,
susunDasar:`- susunDasar(t,x,y,z,{k,dari,ke}) empat belas potong bentuk dasar yang sama beterbangan lalu tersusun menjadi gambar: 'wajah','kapal','kota','burung','kucing','kursi','ikan','rumah'. Tanpa dari = berkumpul dari luar. Ganti gambar dengan dari dan ke, k = p(t,a,a+1.6,'lurus'). 850×1000 kali z.`,
bentukDasar:`- bentukDasar(t,x,y,z,{k,keluar,jenis,warna,putar,dari}) satu bentuk: 'lingkaran','kotak','segitiga','setengah','seperempat','cincin','busur','palang','garis'. dari = sudut datangnya. 300 px kali z.`,
timbangDasar:`- timbangDasar(t,x,y,z,{k,miring,kiri:[[bentuk,ukuran,warna],...],kanan:[...]}) papan jungkat-jungkit di atas segitiga. miring -1..1, minus = kiri turun. warna 0 hitam, 1 merah, 2 biru, 3 kuning. 900×700 kali z.`,
penariDasar:`- penariDasar(t,x,y,z,{k,ketuk,warna}) penari dari bentuk dasar yang melangkah dan memutar bola serta kubus. Tinggi 1000 px kali z, y = pinggang.`,
cakramPutar:`- cakramPutar(t,x,y,r,{k,cincin,laju,warna:[...]}) cakram warna sepusat yang cincinnya berputar berlawanan.`,
tulisanMiring:`- tulisanMiring(t,[kata,...],x,y,ukuran,{k,keluar,sudut,balok:[...],undak,w}) kata di balok-balok miring yang melesat dari dua sisi. 2–3 baris, ukuran 110–170, sudut -22..-10. Sudah dihitung sebagai teks.`,
tanggaDasar:`- tanggaDasar(t,x,y,w,h,{k,n,bola}) tangga balok warna; bola 0..1 menaikkan bola sampai puncak. y = tengah tangga.`,
garisSejajar:`- garisSejajar(t,x,y,w,h,{k,n,warna:[...],arah,meruncing,sudut,tebal}) garis-garis sejajar yang memanjang bergiliran.`,
grafikDasar:`- grafikDasar(t,x,y,w,h,[{nama,nilai,warna},...],{k,maks,satuan}) grafik tiang berkepala bentuk dasar, lengkap dengan angka dan nama. 3–5 tiang.`,
rumusBentuk:`- rumusBentuk(t,x,y,w,[[bentuk,warna],'+',[bentuk,warna],'=',[bentuk,warna]],{k,ukuran}) rumus dari bentuk; tanda: '+','=','>'. warna 0–3 seperti timbangDasar.`,
ayunDasar:`- ayunDasar(t,x,y,w,h,{k,n,warna:[...]}) deretan bandul bentuk dasar yang ayunannya bergelombang.`,
potretKubis:`- potretKubis(t,x,y,z,{k,jenis,sisi,topi,rambut,kulit,baju:[kiri,kanan],fase}) potret dari bidang pecah: satu mata melihat ke depan, sisi lain menoleh. sisi 0..1 menggeser dari depan ke samping. jenis: 'wanita','pria','tua'. 840×1000 kali z. Berkumpul dari pecahan saat k naik.`,
bendaKubis:`- bendaKubis(t,x,y,z,{k,keluar,jenis,pecah,ubah,latar}) benda yang tiap bidangnya terlihat dari sisi berbeda: 'gitar','kendi','gelas','buah','botol','buku','cangkir','jam','kamera','lampu'. pecah 0..1 merenggangkan bidang, ubah 0..1 menambah sisi lain. latar:1 memberi bidang warna di belakang. Lebar 340 px, tinggi 400 (gitar 600) kali z.`,
kepingKubis:`- kepingKubis(t,x,y,w,h,(nomor,bidang)=>{...},{k,keluar,pecah,n,bibit}) memecah gambar buatan sendiri dengan kotak, bulat, garis, bentuk (0,0 = tengah). Ubah gambarnya menurut nomor supaya tiap bidang melihat dari sisi lain.`,
mejaKubis:`- mejaKubis(t,x,y,w,{k}) meja miring bertaplak. Permukaannya di y-190 sampai y+150; gambar sebelum benda di atasnya.`,
kotaKubis:`- kotaKubis(t,x,y,w,h,{k,nyala,n}) rumah-rumah bertumpuk dari banyak sudut. nyala 0..1 menghidupkan jendela.`,
mataKubis:`- mataKubis(t,x,y,w,{k,keluar,lirik,pecah}) satu mata besar yang pecah dan berkedip. lirik -1..1.`,
kubusSisi:`- kubusSisi(t,x,y,ukuran,[isi,...],{k,putar,warna:[...],z}) kubus bertulisan yang berputar dari satu sisi ke sisi lain. putar boleh pecahan: putar:p(t,3,4.2). Tiap isi 1–2 baris dengan \\n, paling banyak 10 huruf per baris. ukuran 440–620. Selalu tampil paling depan.`,
bidangKubis:`- bidangKubis(t,x,y,w,h,[baris,...],{k,latar,warna,ukuran,sudut}) papan tulisan dari bidang yang merapat. Selalu tampil paling depan.`,
koranKubis:`- koranKubis(t,x,y,w,judul,{k,keluar,sudut,h}) potongan koran retak. judul paling banyak 14 huruf. Selalu tampil paling depan.`,
burungKubis:`- burungKubis(t,x,y,z,{k,arah,warna,fase}) burung lipatan bidang yang mengepak. 700×460 kali z.`,
tanganKubis:`- tanganKubis(t,x,y,z,{k,jenis}) tangan terbuka, atau jenis:'jabat' untuk dua tangan berjabat. 1000×300 kali z.`,
pohonTitik:`- pohonTitik(t,x,y,z,{k,jenis,warna,bibit}) pohon: 'rindang','cemara','bunga','gugur'. y = pangkal batang. Tinggi 960 px kali z.`,
orangTitik:`- orangTitik(t,x,y,z,{k,jenis,warna,payung,arah,jalan,lx,ly}) orang di taman: 'payung','pria','duduk','anak','layang' (lx,ly = letak layang-layang). y = telapak kaki. Tinggi 800 px kali z; anak 290; payung menambah 220 di atas kepala.`,
hewanTitik:`- hewanTitik(t,x,y,z,{k,jenis,warna,arah,jalan}) 'anjing' (y = kaki), 'bebek', 'burung' (kawanan), 'kupu'. Lebar 380 px kali z.`,
rumputTitik:`- rumputTitik(t,y,{k,h,bunga:[...],n}) rumput dan bunga liar di depan. y 1720–1800.`,
mentariTitik:`- mentariTitik(t,x,y,r,{k,warna,pijar,pantul}) matahari; pantul = y garis air untuk kilaunya di air. r 70–120.`,
awanTitik:`- awanTitik(t,x,y,z,{k,warna}) awan tebal. Lebar 700 px kali z. Jangan di atas y 560.`,
gunungTitik:`- gunungTitik(t,y,{k,h,warna,bibit}) gunung di cakrawala; y = garis cakrawala (1075). Gambar tepat sesudah langit.`,
airTitik:`- airTitik(t,y,h,{k,warna,warna2,n}) kilau cahaya di permukaan air, dari y setinggi h.`,
perahuTitik:`- perahuTitik(t,x,y,z,{k,jenis,warna,lambung,dari,orang}) perahu 'layar' atau 'dayung' dengan pantulannya. orang 1–2 = jumlah penumpang, yang kedua lebih kecil. y = garis air. Layar setinggi 600 px kali z. dari -1 = datang dari kiri.`,
jembatanTitik:`- jembatanTitik(t,x,y,w,{k,warna}) jembatan lengkung dengan pantulannya. w 600–900.`,
piknikTitik:`- piknikTitik(t,x,y,z,{k,warna}) tikar kotak-kotak; keranjang, buah, botol, dan roti berdatangan. 900×420 kali z.`,
vasTitik:`- vasTitik(t,x,y,z,{k,vas,warna:[...],n}) vas dengan bunga yang mekar bergiliran. y = alas. Tinggi 1000 px kali z.`,
bangkuTitik:`- bangkuTitik(t,x,y,z,{k,warna}) bangku taman. y = kaki. 640×330 kali z.`});
Object.assign(PANDU,{
'Teks Marquee':{peran:'perancang iklan teks berjalan',bahan:'latar biru elektrik berjalur tanda samar, pita kalimat tebal hijau limau, merah muda, dan putih yang berjalan berlawanan arah, papan lampu, dan karcis',alat:ALAT_DASAR+',tumpukPita,pitaSilang,pitaOmbak,cincinTeks,drumTeks,papanLampu,bintangPromo,karcisPanjang,panahLari,kataGulir,paketJalan,motorKurir',motif:'',langit:' Biru elektrik dengan jalur tanda samar yang ikut berjalan.',tirai:'pita-pita miring berisi tanda berlari menutup dari dua arah lalu lepas mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('rata dan terang, tanpa gradasi.','tanpa garis tepi.'),
  rancang:`- Kalimat yang berjalan adalah gambarnya. Tiap adegan memakai bentuk pita berbeda: bertumpuk, menyilang, berombak, melingkar.
- Pita berdekatan selalu berlawanan arah dan berbeda warna.
- Kalimat pita 6–16 huruf dan bisa dibaca utuh. Pesan terpenting diberi fokus di tumpukPita atau dijadikan judul.
- Judul teks() di y 330, 100–124 px, satu baris, di area biru kosong. Semua pita mulai dari y 560 ke bawah.
- Satu benda nyata per adegan: paketJalan, motorKurir, karcisPanjang, atau drumTeks. Jangan menutupi baris fokus.
- Kecepatan berubah: pelan saat dibaca, cepat menjelang sapu. laju 180–320.
- Angka promo, tanggal, dan syarat hanya dari permintaan. Jangan mengarang harga.
- Warna pita: '#c6ff00', '#ff5cf4', '#ffffff', '#0a1a4a'. Merah muda dan limau untuk pesan utama.`},
'Kaligrafi Modern':{peran:'penulis kaligrafi dan perancang undangan',bahan:'kertas krem dengan bercak cat air merah muda dan cahaya jendela, tulisan tangan tersambung yang digoreskan pena, lilin segel, pita satin, bunga cat air, dan serpihan emas',alat:ALAT_DASAR+',tulisPena,lengkungHias,penaCelup,botolTinta,tetesTinta,kartuDeckle,segelLilin,pitaSatin,rangkaiBunga,cincinKawin,serpihEmas,burungGores',motif:'',langit:' Kertas krem, bercak cat air di tepi, cahaya jendela miring.',tirai:'sapuan kuas lebar bergantian arah menutup kertas lalu tersapu pergi mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('kertas halus atau cat air bening.','garis pena setebal 3–14 px.'),
  rancang:`- Tulisan yang sedang ditulis adalah tontonannya. Kalimat terpenting tiap adegan memakai tulisPena dengan pena:1.
- Pembuka: tulisPena mulai k .35 di detik 0, supaya langsung ada yang terbaca, dan selesai sebelum detik 2,5.
- Tulisan tangan memakai huruf besar hanya di awal kata. Jangan pernah huruf besar semua.
- Judul teks() di y 330, 140–150 px, satu baris. Ukuran tulisPena 200–340. Rincian seperti tanggal, tempat, dan jam memakai teks() dengan {f:B}, 52–66 px.
- Pena tidak menutupi tulisan lain: baris di kanan atas pena dibiarkan kosong saat menulis.
- Sesudah kata selesai, lengkungHias memanjang di bawahnya, lalu benda datang: segel, pita, cincin, bunga.
- Gerak lambat dan mengalir. Satu puncak per adegan. Ruang kosong itu mewah.
- Nama pasangan, tanggal, dan tempat hanya dari permintaan; bila tidak ada, pakai nama rekaan yang wajar.
- Warna: tinta '#3a1f2b', marun '#a23e48', merah muda '#d9a08b', emas '#d9a650'.`},
'Brutalis Mentah':{peran:'perancang poster brutalis',bahan:'bidang hijau limau mentah, bingkai hitam tebal, huruf mesin raksasa yang terpotong, foto satu bit bertitik kasar, tombol dan tabel telanjang, coretan merah',alat:ALAT_DASAR+',hurufRaksasa,kotakMentah,tabelMentah,tombolMentah,kursorMentah,gambarMentah,coretMentah,daftarMentah,pitaBatas,kodeBatang,bidangAksara,panahMentah',motif:'',langit:' Hijau limau rata dengan satu lempeng lebih gelap yang bergeser patah dan titik kasar di bawah.',tirai:'balok-balok polos muncul patah-patah sampai penuh lalu hilang patah-patah mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('rata tanpa gradasi dan tanpa bayangan lembut.','garis hitam 8–12 px bersudut tajam.'),
  rancang:`- Tidak ada yang bergerak halus. Benda muncul patah dalam 3–5 langkah; seluruh gambar berjalan 12 gambar per detik. Pakai p(t,a,b,'lurus').
- Satu pernyataan per adegan, kalimat pendek dan datar. Tanpa kata manis dan tanpa tanda seru.
- hurufRaksasa memakai satu kata, 940×300 sampai 940×420, geser .15–.4, di y 560 ke bawah atau sebagai judul di y 330 dengan geser 0.
- Tumpuk tidak simetris: satu benda besar, satu kotak menindih pojoknya, satu coretan merah.
- Tulisan jangan tertutup coretan, kursor, atau kotak lain.
- kursorMentah selalu menuju sesuatu yang lalu berubah: tombol tertekan, kotak tersilang, baris tersorot.
- Selipkan perubahan kecil setiap 0,5–1 detik supaya gambar tidak diam.
- Judul teks() 96–120 px, paling banyak 2 baris.
- Warna: '#c8ff00', '#000000', '#ffffff', merah '#ff2a00' hanya untuk satu hal terpenting.`},
'Bauhaus Dasar':{peran:'perancang grafis geometri dasar',bahan:'kertas krem dengan busur besar samar, bentuk lingkaran, kotak, dan segitiga berwarna merah, biru, kuning, hitam yang tersusun menjadi benda, balok tulisan miring',alat:ALAT_DASAR+',susunDasar,bentukDasar,timbangDasar,penariDasar,cakramPutar,tulisanMiring,tanggaDasar,garisSejajar,grafikDasar,rumusBentuk,ayunDasar',motif:'',langit:' Kertas krem dengan busur samar di kanan bawah yang berputar pelan.',tirai:'cincin-cincin sepusat menyapu penuh berlawanan arah lalu terbuka mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('satu warna rata dari cat poster.','tanpa garis tepi.'),
  rancang:`- Semua benda dibangun dari lingkaran, kotak, dan segitiga. susunDasar adalah tokoh utama: potongan yang sama berubah dari satu gambar ke gambar lain, 1–2 perubahan per adegan.
- Jeda minimal 1,2 detik sesudah susunan selesai supaya gambarnya sempat dikenali.
- Susunan condong: pakai garis miring, berat di satu sisi diimbangi bentuk kecil di sisi lain.
- Bentuk berputar 90 atau 180 derajat lalu berhenti pas. Tanpa getaran.
- Tiap warna punya tugas: merah menarik mata, biru menopang, kuning menyala, hitam mengikat.
- susunDasar di y 1180, z .9–1. Tulisan tambahan memakai tulisanMiring di y 1500 ke bawah atau rumusBentuk.
- Judul teks() di y 330, 104–128 px, rata tengah, 1–2 baris.
- Warna: '#d62828', '#1d4e9e', '#f2b705', '#1a1a1a', krem '#fbf6ea'.`},
'Kubis Pecah':{peran:'pelukis kubis',bahan:'kanvas oker berserat dengan bidang-bidang pecah yang bergeser pelan, potret dan benda yang terlihat dari depan dan samping sekaligus, warna tanah dan biru kelabu',alat:ALAT_DASAR+',potretKubis,bendaKubis,kepingKubis,mejaKubis,kotaKubis,mataKubis,kubusSisi,bidangKubis,koranKubis,burungKubis,tanganKubis',motif:'',langit:' Kanvas oker. langit({t,pecah}) pecah 0..1 mengatur kuat retakan seluruh adegan; bawaan .36, naikkan sampai .8 sebentar saat pandangan berubah.',tirai:'keping bersudut merekat menjadi satu bidang lalu rontok mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('bernada: terang di satu sisi, gelap di sisi lain, berserat kuas.','garis cokelat tua 3 px.'),
  rancang:`- Tiap adegan menunjukkan satu hal dari dua sudut: sisi di potretKubis bergerak 0 ke 1, putar di kubusSisi berpindah, ubah di bendaKubis naik.
- Benda berkumpul dari pecahan, diam 1 detik supaya dikenali, lalu bidangnya bergeser ke sudut lain.
- Potret besar: y 1150, z 1.1–1.25, satu orang per adegan. Dua orang: z .62, x 290 dan 790.
- Benda di meja: mejaKubis y 1500, lalu bendaKubis z .7–1 di atasnya, gitar di belakang.
- Kalimat dua sisi memakai kubusSisi atau bidangKubis. Keduanya selalu di depan, jadi jangan taruh di atas wajah.
- Tokoh rekaan. Jangan meniru lukisan atau orang terkenal.
- Judul teks() di y 330, 110–130 px, 1–2 baris. Area y 560 ke atas dibiarkan tenang.
- Warna: oker '#d1a75c', bata '#a8623c', biru kelabu '#4f6367', cokelat '#6c5b41', kertas '#efe0bd'.`},
'Impresi Titik':{peran:'pelukis titik cahaya',bahan:'taman dan air yang seluruhnya tersusun dari totol cat warna-warni, cahaya berubah menurut jam, sosok bertopi lebar tanpa wajah',alat:ALAT_DASAR+',pohonTitik,orangTitik,hewanTitik,rumputTitik,mentariTitik,awanTitik,gunungTitik,airTitik,perahuTitik,jembatanTitik,piknikTitik,vasTitik,bangkuTitik',motif:'',langit:" Langit dan taman dari totol cat. langit({t,jam,tanah:'air',kumpul}): jam 5–18.5 mengubah cahaya dan boleh berjalan, misalnya jam:mix(10,13,p(t,0,9,'lurus')); tanah:'air' mengganti rumput dengan danau; kumpul .3..1 = totol berkumpul dari kanvas kosong. Cakrawala di y 1075.",tirai:'totol cat bertambah rapat sampai penuh lalu menipis mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('lembut dan sederhana; mesin mengubah semuanya menjadi totol cat.','tanpa garis tepi.'),
  rancang:`- Seluruh gambar otomatis menjadi totol cat, jadi pakai bentuk besar dan warna jelas. Rincian di bawah 25 px hilang.
- Pembuka: langit({t,jam:10,kumpul:.42+.58*p(t,-.4,2.2)}) supaya taman terbentuk dari titik sementara judul sudah terbaca.
- Kedalaman: benda jauh kecil dan dekat y 1150, benda dekat besar dan di y 1450–1700. rumputTitik paling depan.
- Tiap adegan beda jam: pagi 6.5, siang 11, sore 17.6. Dalam satu adegan jam boleh maju 2–3.
- Gerak pelan: angin di pohon, orang berjalan 60–120 px, perahu lewat, kilau air.
- Adegan air memakai tanah:'air' dengan mentariTitik dan perahuTitik. Jangan menaruh pohon atau orang di atas air.
- Tanpa kotak tulisan. Kalimat hanya teks() di langit, y 330, 104–124 px, 1–2 baris, dan paling banyak satu kalimat kecil di y 520 dengan {f:B}.
- Adegan sendiri. Jangan meniru lukisan terkenal.`}});
