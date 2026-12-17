// Enam gaya kaca, benang & tanah liat: dokumen alat dan rancangannya
Object.assign(DOK_RUPA,{
mawar:`- mawar(t,x,y,r,{k,n,putar,warna:[lima warna]}) jendela mawar kaca patri bundar. k 0..1 panelnya menyala dari tengah ke luar, pakai p(t,a,a+4,'lurus'). n = jumlah kelopak 8–16. putar derajat, t*2.`,
sorot:`- sorot(t,x,y,{r,lebar,panjang,a,warna:[...]}) berkas cahaya berwarna dari (x,y). r = arah derajat, 90 ke bawah. lebar ujungnya px, panjang px, a 0..1. Satu per adegan, di bawah judul.`,
gapura:`- gapura(t,{x,y,lebar,k,lapis}) bingkai lengkung yang menutup seluruh layar kecuali lubangnya; panggil setelah isi adegan, sebelum teks. x,y = pusat lengkung, lebar = lebar lubang, k 0 di luar layar sampai 1 terpasang. Isi adegan harus muat di lubang. Judul: seluruhnya di atas puncak lubang pada dinding polos, atau seluruhnya di dalam lubang; jangan memotong bingkainya.`,
zellige:`- zellige(t,x,y,w,h,{k,ubin,warna:[empat warna]}) dinding ubin bintang Maroko berpusat (x,y), ukuran w×h. k 0..1 ubin datang dari tengah ke tepi, pakai p(t,a,a+5,'lurus'). ubin 140–220 px.`,
bintang:`- bintang(t,x,y,r,{k,n,putar,warna:[empat warna]}) roset besar dari potongan ubin yang datang dan mengunci. k seperti zellige, n 12–20 lidah. putar t*3.`,
lentera:`- lentera(t,x,y,z,{nyala,warna}) lentera kuningan kaca warna, tergantung rantai dari atas layar dan berayun sendiri. (x,y) = tengahnya, tinggi 680×z, lebar 370×z. nyala 0..1.`,
bejana:`- bejana(t,x,y,z,{jenis,k,glasir,warna,warna2,putar,isi,retak,emas,balik}) bejana keramik tiga dimensi, (x,y) = kakinya. jenis 'vas' 400×590 | 'botol' 380×630 | 'guci' 500×550 | 'mangkuk' 550×280 | 'cangkir' 410×280 | 'teko' 610×450 | 'roda' meja putar 680×150. Ukuran itu dikali z. k 0 gumpalan tanah sampai 1 jadi bentuknya. glasir 0 tanah polos sampai 1 berglasir, mengalir dari atas. putar derajat: t*300 di atas roda, t*3 saat dipajang. isi = warna minuman. retak 0..1 lalu emas 0..1 = retaknya disambung emas.`,
piring:`- piring(t,x,y,r,{glasir,warna,warna2,kelopak,hias,gepeng,putar,retak,emas}) piring keramik. gepeng:.34 = tergeletak di meja, tanpa itu tampak penuh dari atas. kelopak = jumlah daun hiasan di bibirnya, hias warnanya.`,
pola:`- pola(t,y,{jenis,j,warna,latar,geser}) pita motif selebar layar, y = tengahnya. Tinggi di rajut 210–315 px, di manik 250–380 px; 'hati' dan 'zigzag' terendah, 'bintang' dan 'rusa' tertinggi. jenis 'salju'|'rusa'|'pohon'|'hati'|'bintang'|'zigzag'|'wajik'|'bunga'|'burung'|'kait'. j 0..1 terisi dari kiri, pakai p(t,a,a+3). geser px, t*16. Sisakan ruang selebar pita itu; pita lain atau judul jangan menindihnya.`,
benang:`- benang(t,[[x,y],...],{j,warna,lebar}) seutas benang wol di layar. j 0..1 terurai. lebar 20–28.`,
gulungan:`- gulungan(t,x,y,r,{warna,putar}) gulungan wol. putar derajat. Saat benangnya dipakai, r mengecil.`,
rajutan:`- rajutan(t,x,y,z,{jenis,j,warna,warna2,motif,pola}) pakaian rajut, (x,y) = tengahnya. jenis 'sweter' 760×580 | 'topi' 520×550 | 'syal' 500×530 | 'sarung' 390×490 | 'kaus' kaki 430×550, dikali z. j 0..1 dirajut baris demi baris dari bawah dengan sepasang jarum, pakai p(t,a,a+6,'lurus'). pola = jenis motif di dadanya, motif = warnanya.`,
untai:`- untai(t,[[x,y],...],{j,r,jenis,warna}) manik besar meluncur di tali lewat titik-titik itu. j 0..1 manik datang satu per satu, pakai p(t,a,a+3). r 18–46. jenis 'polos'|'loreng'|'mata'|'bintik' atau array bergantian, warna array bergantian.`,
lempung:`- lempung(t,x,y,z,{aksi,u,warna,hiasan,lihat,bicara,balik}) tokoh tanah liat yang berkedip dan bernapas sendiri, y = telapak kaki. Tinggi 620×z, lebar 510×z, 600×z saat tangan naik. aksi 'diam'|'lambai'|'lompat'|'jalan'|'kaget'|'senang'|'sedih'|'angkat'. u 0..1 perpindahan ke aksi itu. hiasan 'daun'|'tanduk'|'telinga'|'jambul'. lihat:[dx,dy] arah mata -1..1. bicara:1 mulut bergerak.`,
gulung:`- gulung(t,[[x,y],...],tebal,{j,warna}) gulungan panjang tanah liat di layar. j 0..1 memanjang. tebal 40–70.`});
const BIDANG_KRIYA=(b,k,w)=>`- bidang([[x,y],...],warnaHex,{bayang}) bentuk tertutup luwes lewat titik-titik, otomatis jadi ${b} Titik [x,y,1] menjadi sudut tajam. Beri 6–14 titik.
- bulat(x,y,r,warnaHex) lingkaran dari bahan yang sama.
- kuas([[x,y],...],tebal,warna) ${k}${w||''}`;
const ALAT_KRIYA=ALAT_DASAR+',awan,bulat,bukit';
Object.assign(PANDU,{
'Kaca Patri':{peran:'perajin kaca patri',bahan:'kaca berwarna menyala, urat dan gelembung kaca, timah hitam',alat:ALAT_KRIYA+',mawar,sorot,gapura',motif:'',langit:' Tambahkan x,y = pusat pancaran potongan kaca, dan nyala 0..1 = panel menyala satu per satu dari pusat itu.',tirai:'panel kaca warna-warni menyala menutup layar, lalu padam satu per satu',tinta:0,
  awan:'',bidang:BIDANG_KRIYA('kaca menyala berbingkai timah. belah 2–6 = jumlah potongan di dalamnya, 0 tanpa belahan.','batang timah hitam, untuk urat daun dan garis pemisah. Tebal 5–8.').replace('{bayang}','{belah}'),
  rancang:`- Semua bentuk adalah potongan kaca yang dipisah timah. Benda topik tersusun dari 12 potong atau lebih dengan warna berdekatan, seperti bulu demi bulu atau kelopak demi kelopak.
- Cahaya adalah ceritanya: adegan pertama mulai redup lalu menyala dari pusat, berkas sorot jatuh setelah itu.
- Warna kaca jenuh: merah '#e63946', biru '#2a9df4', kuning '#ffbe0b', hijau '#2fb58a', ungu '#4b3fa0', krem '#fff6dc'. Latar selalu lebih gelap daripada benda utama. Kaca di belakang judul biru tua atau ungu tua, pusat langit di bawah H*.45.
- Benda utama besar, lebar 700–950 px di layar tegak, terletak di y = H*.52 sampai H*.66.
- Penutup memakai gapura batu dengan matahari di belakang benda utama. Judul di atas puncak gapura: beri gapura y = H*.55 dan lebar 800 di layar tegak.`},
'Keramik Glasir':{peran:'perajin keramik',bahan:'tanah liat bakar, glasir mengilap yang menggenang, dan cahaya jendela',alat:ALAT_KRIYA+',bejana,piring',motif:'',langit:' Di gaya ini langit adalah dinding plester dengan cahaya jendela.',tirai:'glasir kental menetes menutup layar, lalu turun habis',tinta:0,
  awan:'',bidang:BIDANG_KRIYA('lempeng keramik berglasir dengan tepi membulat dan bayangan lembut.','lajur keramik membulat, untuk ranting, gagang, kuas.'),
  rancang:`- Tenang dan lapang. Satu bejana besar per adegan, atau susunan tiga sampai empat bejana berbeda tinggi. Tidak ada awan, tidak ada potongan berjatuhan.
- Meja: bukit(t,y,{tinggi:5,pj:900,warna}) dengan y = H*.76 sampai H*.82. Kaki bejana 40–120 px di bawah garis meja itu.
- Cerita terjadi pada benda: gumpalan naik jadi bentuk lewat k, glasir mengalir lewat glasir, retak lalu disambung emas.
- Benda topik yang bukan bejana dibuat dari bidang keramik: daun, tangan, kuas, bunga.
- Warna tanah dan abu: '#e9e4da', '#c9c2b2', '#3d6f7c', '#b8643f', '#86a397', meja '#a98f70'. Satu adegan boleh berlatar gelap '#39484b', '#2d3a3d', '#1f2a2c' dengan teks '#f1e7d4'.`},
'Rajut Hangat':{peran:'perajut wol',bahan:'setik rajut tebal, benang wol, dan pita motif',alat:ALAT_KRIYA+',pola,benang,gulungan,rajutan',motif:'',langit:'',tirai:'baris rajutan bermotif naik menutup layar, lalu terurai dari atas',tinta:0,
  awan:'',bidang:BIDANG_KRIYA('rajutan bersetik V dengan tepi tebal. Isi benda(...,{halus:1}) jadi wol halus tanpa setik.','lajur rajut, minimal 20 px. Di dalam benda halus boleh 8–12 px.'),
  rancang:`- Satu setik 18×15 px, jadi bentuk rajut harus besar dan gemuk. Rincian di bawah 40 px hilang.
- Mata, hidung, mulut, pipi digambar di benda terpisah dengan {halus:1,tinggi:4} tepat di atas kepalanya, pada posisi dan skala yang sama.
- Hewan dan orang: badan satu bentuk, perut warna lebih muda, kaki dan lengan terpisah, tinggi 600–900 px.
- Tiap adegan memakai paling banyak dua pita pola, di antara judul dan benda utama atau di dasar layar.
- Satu adegan memperlihatkan sesuatu dirajut: rajutan dengan j, gulungan mengecil, benang menghubungkan keduanya.
- Warna musim dingin: '#a4343a', '#2f4b4f', krem '#f3d9b1', '#fff3e4', '#c8555a'. Ganti merah dan hijau tua antar adegan.`},
'Manik Warna':{peran:'perangkai manik',bahan:'manik kaca bulat berkilau dalam baris rapat dan tali manik',alat:ALAT_KRIYA+',pola,untai',motif:'',langit:'',tirai:'baris manik meluncur di tali menutup layar, lalu meluncur pergi',tinta:0,
  awan:'',bidang:BIDANG_KRIYA('susunan manik bulat. Satu manik 18 px, jadi tepi bentuk selalu berundak.','satu baris manik atau lebih, minimal 20 px.'),
  rancang:`- Gambar bekerja seperti piksel besar: bentuk sederhana, siluet jelas, warna kontras. Rincian di bawah 36 px hilang. Benda utama lebar 700–1000 px.
- Benda gelap harus di atas latar terang. Langit cerah: atas '#1f4f9a', tengah '#3f86c8', bawah '#a9d8e6'. Langit merah: '#7a2440', '#a8384c', '#d9605a'.
- Pita pola menutup bagian bawah layar; penutup memakai dua atau tiga pita bertumpuk, jarak antar tengahnya 280–300 px, terisi bergantian.
- Satu adegan merangkai untai: tiga sampai empat tali melengkung bersusun, manik datang satu per satu.
- Warna: '#ff595e', '#ffca3a', '#1982c4', '#8ac926', putih gading '#fff8ea', hitam '#1d1b1f'.`},
'Mosaik Maroko':{peran:'perajin mosaik Maroko',bahan:'kepingan ubin berkilau, nat, zellige bintang, dan kuningan',alat:ALAT_KRIYA+',gapura,zellige,bintang,lentera',motif:'',langit:'',tirai:'ubin bintang datang menutup layar, lalu pergi satu per satu',tinta:0,
  awan:'',bidang:BIDANG_KRIYA('kepingan ubin kecil dengan nat terang.','lajur kepingan, minimal 15 px.'),
  rancang:`- Satu keping sekitar 23 px, jadi bentuk harus besar dan siluetnya jelas. Rincian di bawah 34 px hilang.
- Adegan pemandangan dilihat dari dalam gapura: gurun, pohon kurma, unta, kota, atau benda topik. Judul di dalam lubang gapura di y = H*.24, ukuran 78–92, maksimal 22 huruf sebaris.
- Satu adegan khusus merakit pola: zellige di bawah, bintang besar di tengah, judul di atas pada langit polos.
- Penutup malam: langit '#14233f', '#1f3f63', '#b9634a', dua lentera menyala di kiri dan kanan di bawah judul, benda topik di tengah.
- Warna: '#1a7284', '#e9b44c', '#c8553d', gading '#fbf2dc', cokelat '#8f5a34'.`},
'Tanah Liat':{peran:'animator tanah liat',bahan:'tanah liat empuk dengan sidik jari, bergerak 12 gambar per detik',alat:ALAT_KRIYA+',serpih,lempung,gulung',motif:'',langit:'',tirai:'gulungan tanah liat warna-warni meluncur menutup layar, lalu meluncur pergi',tinta:0,
  awan:" {warna:'#a9bfd0'} untuk awan hujan.",bidang:BIDANG_KRIYA('tanah liat menggembung dengan bekas jari.','gulungan kecil tanah liat, untuk mulut, alis, batang, garis hias.'),
  rancang:`- Semua bentuk gemuk, membulat, menggembung. Hindari garis tipis di bawah 9 px dan ujung lancip.
- Pelaku cerita memakai lempung: tokoh utama z .9–1.15 di layar tegak, .6–.8 di layar lebar atau kotak, temannya .5–.7. Aksinya berubah mengikuti kalimat, matanya melihat benda yang dibicarakan.
- Benda topik dibuat dari bidang tanah liat dan diberi wajah kalau cocok: dua mata, pipi, mulut kuas.
- Gerak lucu dan kenyal: benda masuk dengan p(t,a,a+1.2,back), melenting, bergoyang. Geraknya otomatis patah-patah seperti stop motion.
- Panggung: langit, bukit rumput '#8fc56a' ke '#4f9a5a', tokoh, lalu bukit tanah '#9a6242' di depan kaki.
- Warna ceria: '#e8604c', '#5aa9a3', '#f7d060', '#f08a3c', langit siang '#9fd8e6' ke '#f6e3c0'. Teks cokelat tua '#43281f' di atas langit terang.`}});
