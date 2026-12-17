// Enam gaya kertas & kerajinan: dokumen alat dan rancangannya
Object.assign(DOK_RUPA,{
bukit:`- bukit(t,y,{susun,jarak,tinggi,pj,tajam,bibit,geser,warna,warna2}) tanah, bukit, atau ombak selebar layar yang mengisi dari garis y sampai bawah, terbuat dari bahan gaya ini. susun 1–6 lapis, jarak px antar lapis, warna ke warna2 dari belakang ke depan. tinggi = naik turunnya px, pj = panjang lengkung px, tajam 0 ombak sampai 1 gunung lancip. geser = px menggeser mendatar: t*12 untuk lapis jauh, t*60 untuk dekat. bibit mengganti bentuk. Panggil beberapa kali dengan benda di antaranya supaya benda tertanam.`,
lapis:`- lapis(t,{warna:[...],buka,lebar,x,y,liar}) bingkai potongan kertas bersusun dengan lubang di tengah, seperti mengintip ke dalam kotak. 2–7 warna dari luar ke dalam. buka 0 tertutup sampai 1 terbuka, gerakkan dengan p(). lebar = tebal seluruh bingkai px (110–180). Panggil setelah isi adegan, sebelum teks. Teks harus muat di dalam lubang.`,
serpih:`- serpih(t,jumlah,[warna,...]) potongan kecil bahan ini berjatuhan dari bawah judul sampai ke bawah layar. 12–28, hanya untuk saat gembira.`,
carik:`- carik(t,x,y,lebar,tinggi,{warna,corak,r,k,bibit}) selembar kertas sobek sebagai alas. k 0..1 jatuh dan menempel, pakai p(t,a,a+1,back). corak 'koran'|'kotak'|'titik'|'garis'|'bunga' atau kosong.`,
selotip:`- selotip(x,y,panjang,r,warna) selotip kertas di sudut carik atau foto, panjang 140–180.`,
buku:`- buku(t,{buka,atas,bawah,sampul}) buku pop-up raksasa: halaman belakang berdiri jadi latar, halaman depan jadi lantai. Panggil tepat setelah langit. buka 0 tertutup sampai 1 terbuka, pakai p(t,-.9,.8) di awal video supaya tepi halaman tidak melewati judul. atas = warna halaman belakang, bawah = warna lantai, sampul = warna sampul. Lipatannya di y = H*.64 layar tegak atau H*.60 layar lain. Halaman belakang mulai y = H*.09. Ganti ketiga warnanya di tiap adegan.`,
tegak:`- tegak(lebar,tinggi,()=>{...},x,y,{k,z,tetap}) potongan karton berengsel yang berdiri dari lantai buku. Gambar isinya seperti di dalam benda, tetapi (0,0) ada di tengah bawah dan y negatif ke atas. (x,y) = kakinya di lantai, y di bawah lipatan buku. Makin dekat: y makin besar, z makin besar, dipanggil makin akhir. k 0 rebah sampai 1 tegak, pakai pegas(t,a,1.5,4.2)*(t>=a). tetap seperti pada benda.`,
origami:`- origami(t,x,y,z,{jenis,k,warna,warna2,corak,balik,r}) figur kertas lipat jadi, (x,y) = tengahnya. jenis 'bangau' 620×470 mengepak, menghadap kiri | 'kupu' 520×400 mengepak | 'ikan' 520×360 menghadap kiri | 'rubah' 480×500 duduk | 'perahu' 540×320 bertiang | 'sampan' 540×170 tanpa tiang | 'bunga' 260×430. Ukuran itu dikali z. k 0..1 terlipat bidang demi bidang, pakai p(t,a,a+2,'lurus'). balik:1 menghadap sebaliknya. corak 'sisik'|'asanoha'|'bunga'|'titik'.`,
boneka:`- boneka(t,x,y,z,{jenis,aksi,u,warna,balik,r}) boneka flanel dengan lengan bersendi dan mata kancing yang berkedip sendiri. y = telapak kaki, tinggi 800×z, lebar 450×z, 560×z saat lengan naik. jenis 'beruang'|'kelinci' (telinga, tinggi 900×z)|'kucing'. aksi 'diam'|'lambai'|'lompat'|'peluk'|'tidur'. u 0..1 perpindahan dari diam ke aksi itu, gerakkan dengan p(). Ganti aksi hanya saat u = 0.`,
kancing:`- kancing(x,y,r,warna,{kedip}) hanya di dalam benda: kancing jahit berlubang empat. Untuk mata, roda, hiasan. kedip 0..1 menutup mata.`,
jahit:`- jahit(t,[[x,y],...],{j,warna,lebar,jenis,jarum}) garis jahitan di layar lewat titik-titik itu. j 0..1 bagian yang sudah dijahit, pakai p(t,a,b,'lurus'); selama j < 1 ada jarum di ujungnya. lebar 8–12. jenis 'batang' = garis rapat tanpa jeda. jarum:0 tanpa jarum.`,
pemidang:`- pemidang(t,x,y,r,{k}) ring kayu pembidang sulaman berjari-jari r, isinya kain terang. k 0..1 muncul, pakai pegas(). Gambar isinya sesudahnya, muat di r×.85.`,
ranting:`- ranting(t,x,y,z,{jenis,k,warna,daun,r}) setangkai bunga sulam yang tumbuh. (x,y) = pangkal batang, tinggi 790×z, lebar 340×z. jenis 'mawar'|'aster'|'lavender'. k 0..1 terjahit bertahap: batang, daun, kelopak; pakai p(t,a,a+3,'lurus'). warna bunga, daun warna daun, r derajat condong.`});
const BIDANG_KERTAS=(b,o)=>`- bidang([[x,y],...],warnaHex,{${o}}) bentuk tertutup luwes lewat titik-titik, otomatis jadi ${b} Titik [x,y,1] menjadi sudut tajam. Kurvanya menyusut sedikit ke dalam dari titik, jadi beri 6–14 titik.
- bulat(x,y,r,warnaHex) lingkaran dari bahan yang sama.`;
const ALAT_KERTAS=ALAT_DASAR+',awan,bulat,bukit,serpih';
const PEGAS_KERTAS='Benda masuk dengan pegas(t,a,1.5,4) sebagai z, satu per satu, berjarak .2–.4 detik.';
Object.assign(PANDU,{
'Diorama Kertas':{peran:'perancang diorama potongan kertas',bahan:'karton berserat, tepi potongan, dan bayangan antar lapis',alat:ALAT_KERTAS+',lapis',motif:'',langit:'',tirai:'bingkai kertas warna-warni bersusun menutup ke tengah, lalu membuka',tinta:0,
  awan:' {tali:1} menggantungnya dengan benang dari atas layar.',bidang:BIDANG_KERTAS('karton dengan tepi terang dan bayangan jatuh.','corak,bayang')+`
- kuas([[x,y],...],tebal,warna) potongan karton panjang, untuk tiang, garis hias, alis.`,
  rancang:`- Semuanya karton yang ditumpuk. Kedalaman datang dari lapis: minimal lima lapis per adegan, warna makin pekat ke depan, tiap lapis digeser dengan kecepatan berbeda.
- Warna hangat matang: krem '#f3d9b1', persik '#e9b98a', bata '#d95d39', hijau laut '#3a7d7c', kuning '#f2b134', cokelat '#3b2a24'. Satu adegan boleh gelap pekat satu keluarga warna.
- Satu adegan memakai lapis() sebagai jendela: isinya hidup di dalam lubang. Adegan lain terbuka lebar dengan bukit bersusun.
- Benda utama tersusun dari potongan bertumpuk: badan, perut, sirip, mata. Bagian yang bergerak diberi taruh dengan rotasi sendiri.
- Tali awan jangan melewati judul: letakkan awan bertali di x < 120 atau x > W-110.`},
'Buku Pop-up':{peran:'insinyur kertas buku pop-up',bahan:'buku karton terbuka, engsel lipatan, dan bayangan berdiri',alat:ALAT_KERTAS+',buku,tegak',motif:'',langit:' Di gaya ini langit hanya meja tempat buku terletak.',tirai:'halaman raksasa dibalik melintasi layar',tinta:0,
  awan:' Tempelkan di halaman belakang.',bidang:BIDANG_KERTAS('karton dengan tepi terang dan bayangan jatuh.','corak,bayang')+`
- kuas([[x,y],...],tebal,warna) potongan karton panjang, untuk tiang, alis, mulut.`,
  rancang:`- Setiap adegan adalah satu bentangan buku: langit, buku dengan warna baru, lalu potongan tegak dari belakang ke depan, minimal empat.
- Potongan tegak bangun satu per satu dengan jarak .2–.4 detik, yang belakang dulu. Di adegan pertama buku membuka dulu, baru isinya bangun mulai detik .8.
- Tokoh buatanmu digambar dalam satu fungsi dengan (0,0) di telapak kaki: badan, lengan yang diputar dengan taruh, kepala, wajah. Beri parameter perasaan supaya wajahnya berubah mengikuti cerita.
- Matahari, awan, bendera, dan judul menempel di halaman belakang. Judul di antara y = H*.14 dan H*.28, muat di lebar halaman W*.80.
- Warna cerah jelas: '#e4572e', '#29bf9d', '#f3a712', '#f9e7d0', '#2e2a3b'.`},
'Kertas Sobek':{peran:'seniman kolase kertas sobek',bahan:'kertas kusut, tepi sobek putih, cetakan koran, dan selotip',alat:ALAT_KERTAS+',carik,selotip',motif:'',langit:'',tirai:'lembar bertitik naik menutup layar, lalu tersobek dua dari atas',tinta:0,
  awan:" {corak:'titik'} memberi corak.",bidang:BIDANG_KERTAS('kertas sobek bertepi putih. Corak: koran, kotak, titik, garis, bunga.',"corak:'koran'")+`
- kuas([[x,y],...],tebal,warna) lajur kertas sobek, untuk rangka, tiang, garis. Minimal 10 px supaya terbaca.`,
  rancang:`- Kolase yang berani: bentuk besar sederhana dengan tepi sobek, tiap bentuk punya warna atau corak sendiri. Rincian di bawah 14 px hilang di tepi sobek.
- Susun alas dulu: satu atau dua carik bercorak miring 3–8 derajat dengan selotip di sudutnya, lalu benda topik di atasnya.
- Warna: krem '#e9dcc9', pasir '#d4bfa2', merah '#e0533d', teal '#2f6f73', kuning '#efb83f', hitam '#26211c'. Satu adegan memakai latar berwarna penuh.
- Gerak khas kolase: potongan jatuh dan menempel dengan p(t,a,a+1,back), latar kota atau pohon bergulir, benda utama bergetar kecil.
- Jarak benda ke tepi lubang atau isi di dalamnya minimal 25 px, karena tepi putih memakan tempat.`},
'Origami Cerah':{peran:'pelipat origami',bahan:'kertas lipat bercorak, garis lipatan, dan bayangan lembut',alat:ALAT_KERTAS+',origami',motif:'',langit:'',tirai:'empat sisi amplop bercorak melipat menutup layar, lalu terbuka',tinta:0,
  awan:'',bidang:BIDANG_KERTAS("kertas dengan satu garis lipatan dan dua sisi terang-gelap. Corak: sisik, asanoha, bunga, titik. belah:0 tanpa garis lipatan.",'corak,belah')+`
- kuas([[x,y],...],tebal,warna) lajur kertas lipat.`,
  rancang:`- Semua bentuk bersudut dan tersusun dari bidang datar terang-gelap. Pakai titik bersudut [x,y,1]. Tanpa lengkung bebas.
- Figur jadi sudah ada lewat origami. Benda topik yang tidak ada di sana kamu susun dari 6–14 bidang segitiga dan segiempat; tiap sisi diberi warna sedikit beda dengan campur(warna,'#33272a',.2) atau campur(warna,'#ffffff',.2).
- Tunjukkan proses melipat minimal sekali: figur utama terbentuk lewat k selama 2–3 detik di dekat awal.
- Warna ceria: koral '#ff6f61', toska '#2ab7ca', kuning '#fed766', putih hangat '#fef6f0'. Dua atau tiga figur bercorak per adegan, sisanya polos.
- Figur terbang atau berlayar mengikuti lengkung halus. Kawanan: satu besar di depan, beberapa kecil menyebar, jangan saling menutupi.`},
'Flanel Jahit':{peran:'pembuat boneka flanel',bahan:'kain flanel berbulu, jahitan feston, dan kancing',alat:ALAT_KERTAS+',boneka,kancing,jahit',motif:'',langit:'',tirai:'dua kain flanel ditutup ritsleting, lalu dibuka lagi',tinta:0,
  awan:'',bidang:BIDANG_KERTAS("potongan flanel tebal berbulu dengan jahitan feston di tepinya. jahit:'jelujur' untuk jahitan putus-putus, jahit:0 tanpa jahitan untuk bagian kecil.","jahit,benang")+`
- kuas([[x,y],...],tebal,warna) benang tebal atau lajur flanel, untuk mulut, alis, ekor, garis hias.`,
  rancang:`- Semua bentuk gemuk, membulat, dan empuk. Hindari ujung lancip dan rincian di bawah 16 px.
- Pelaku cerita memakai boneka, z .85–1.05 di layar tegak dan .6–.75 di layar lebar atau kotak. Dua atau tiga boneka berjarak minimal 430×z, berdiri di atas bukit.
- Benda topik dibuat dari potongan flanel bertumpuk dan diberi wajah kancing kalau cocok: dua kancing, pipi, mulut kuas.
- ${PEGAS_KERTAS} Boneka melompat kecil saat gembira.
- Warna lembut: '#bfe3d9', '#e9f4ea', '#f28482', '#f6bd60', '#84a59d', '#3a3140'. Untuk malam: '#2f3a5c', '#42507a', '#6b7aa6' dan teks '#fff3df'.
- Tutup dengan jahit: benda utama dijahit ke tempatnya.`},
'Sulam Benang':{peran:'penyulam benang',bahan:'kain linen, tusuk satin berkilau, dan pembidang kayu',alat:ALAT_KERTAS.replace(',serpih','')+',pemidang,ranting,jahit',motif:'',langit:'',tirai:'deret benang satin menutup layar dari dua sisi, lalu ditarik lepas',tinta:0,
  awan:'',bidang:BIDANG_KERTAS('isian tusuk satin. j 0..1 terjahit dari satu sisi ke sisi lain, gerakkan dengan p(). arah = derajat benang, beda tiap bagian supaya kilaunya beda.','j,arah')+`
- kuas([[x,y],...],tebal,warna,{j}) tusuk batang seperti tali, untuk tangkai, tepi, urat. j sama.`,
  rancang:`- Latar selalu linen terang. Kain yang tampak itu bagian gambar, jadi sisakan ruang kosong luas.
- Cerita bergerak lewat menjahit: setiap bentuk terbentuk dengan j atau k, berurutan, lalu diam tenang. Selalu ada sesuatu yang sedang dijahit.
- Benda topik tersusun dari 8 bidang atau lebih dengan arah benang berbeda. Sisi tiap bidang minimal 24 px.
- Satu adegan di dalam pemidang, satu adegan pemandangan luas dengan bukit bertusuk jelujur, penutup kembali ke pemidang.
- Judul memakai huruf sambung F ukuran 170–200 px, satu sampai tiga kata. Kalimat lebih panjang memakai f:B ukuran 84–96.
- Warna: '#c2455e', '#3f7d6e', '#e0a458', '#7a6aa8', '#35262a', krem '#ecd2ac'. Tanpa putih polos besar.`}});
