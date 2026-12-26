// Enam gaya budaya: op art, futuris laju, kain afrika, rangoli india, matryoshka, papirus mesir. Dokumen alat dan rancangannya
Object.assign(DOK_RUPA,{
bidangOp:`- bidangOp(t,x,y,w,h,{k,jenis,bentuk,laju,kuat,aksen,rapat}) bidang pola hitam putih yang seolah bergerak. jenis: 'bola' (papan catur menggembung), 'ombak', 'terowongan', 'spiral', 'silang', 'lipat', 'denyut', 'lorong', 'bulatan'. bentuk:'bulat' = lingkaran. aksen:1 = satu bagian merah muda. kuat 0..1.5 = tingkat gembung, bagus dianimasikan. x,y = tengah.`,
bolaOp:`- bolaOp(t,x,y,r,{k,jenis,pantul,kuat,laju}) bola berlapis garis yang berputar dengan bayangan; jenis:'catur' = kotak-kotak. pantul = lama satu pantulan dalam detik. r 110–260.`,
hurufOp:`- hurufOp(t,kata,x,y,w,h,{k,jarak}) kata yang muncul dari garis-garis yang membelok. Paling banyak 7 huruf. Hiasan: pesan yang sama tetap ditulis dengan teks(). 900×260.`,
kubusOp:`- kubusOp(t,x,y,w,h,{k,ukuran,laju,aksen}) susunan kubus yang bisa dilihat menonjol atau cekung; sisi terang gelapnya bertukar. ukuran 80–140.`,
mataOp:`- mataOp(t,x,y,w,{k,lirik,kedip}) mata besar dari garis sejajar, iris bercincin. lirik -1..1 = arah pandang, bawaan bergerak sendiri. Tinggi 0,86 kali w.`,
titikOp:`- titikOp(t,x,y,w,h,{k,dari,ke,ubah,rapat,aksen}) gambar dari titik besar kecil yang berubah bentuk. dari dan ke: 'hati','panah','bulat','bintang','mata','wajah','centang', atau satu dua angka/huruf seperti '3'. ubah 0..1 = perpindahan. aksen:1 = titik gambar merah muda.`,
cincinOp:`- cincinOp(t,x,y,r,{k,n,aksen}) cincin-cincin berpetak yang berputar berlawanan arah. aksen = nomor cincin merah muda. r 180–420.`,
pengunjungOp:`- pengunjungOp(t,x,y,z,{k,jenis,arah,tunjuk}) siluet pengunjung pameran dari belakang: 'pria','wanita','anak'. tunjuk:1 = menunjuk. y = telapak kaki. Tinggi 1000 px kali z, anak 680.`,
titikFokus:`- titikFokus(t,x,y,r,{k,warna}) titik merah muda berdenyut, tempat mata berhenti. r 24–60.`,
labelOp:`- labelOp(t,x,y,w,h,teks,{k,latar,tinta}) kotak tulisan hitam atau putih polos. teks boleh \\n. Sudah dihitung sebagai teks.`,
samaOp:`- samaOp(t,x,y,w,{k,jenis,bukti}) tipuan ukuran yang ternyata sama: 'panah' (dua garis), 'bulat' (dua lingkaran), 'sejajar' (garis mendatar). bukti 0..1 menggambar garis pembuktian merah muda.`,
gemaLaju:`- gemaLaju(t,x,y,z,{k,jenis,n,gema,jarak,laju,arah}) sosok melaju dengan jejak tubuhnya: 'pelari','sepeda','motor','mobil','kereta','burung'. y = tanah. Tinggi 760 px kali z, mobil dan kereta 420; jejaknya memanjang 400 px ke belakang. gema 0..2 = panjang jejak. k = datang meluncur. arah:-1 = ke kiri.`,
garisGaya:`- garisGaya(t,x,y,r,{k,n,sudut,rentang,dalam}) garis-garis tenaga runcing memancar dari satu titik. rentang dalam derajat, kosong = sekeliling. Gambar di belakang benda.`,
bajiLaju:`- bajiLaju(t,x,y,w,h,{k,keluar,isi,ukuran,warna,arah,sudut}) baji runcing berlapis gema yang menghunjam masuk; isi = tulisan pendek di dalamnya. 800×170.`,
rodaLaju:`- rodaLaju(t,x,y,r,{k,laju,warna}) roda berputar dengan bayangan gerak.`,
kotaLaju:`- kotaLaju(t,y,h,{k,laju}) deret gedung miring yang melesat lewat. y = dasar gedung, h = tinggi, 380–620. Kendaraan digambar sesudahnya.`,
jamLaju:`- jamLaju(t,x,y,r,{k,menit,mulai,jam}) jam dengan jarum menit berjejak. menit dianimasikan, misalnya menit:60*p(t,11,14,'lurus').`,
kataLaju:`- kataLaju(t,kata,x,y,w,h,{k,keluar,warna,gema,arah}) satu kata besar miring yang melesat masuk dengan jejak. Paling banyak 9 huruf. Sudah dihitung sebagai teks.`,
jalanLaju:`- jalanLaju(t,y,{k,h,laju}) aspal bermarka yang berlari. y = tepi atas. h 200–420, bawaan sampai tepi bawah.`,
spidoLaju:`- spidoLaju(t,x,y,r,{k,nilai,maks,satuan}) penunjuk kecepatan; nilai dianimasikan. r 180–280.`,
paketLaju:`- paketLaju(t,x,y,z,{k,jenis,n,arah}) paket terbang dengan jejak: 'kotak','surat','makan'. Lebar 460 px kali z.`,
ruteLaju:`- ruteLaju(t,[[x,y],...],{k,titik:[nama,...]}) jalur di peta dengan pin di tiap titik; nama '' = pin tanpa tulisan. k = garis memanjang. 3–5 titik.`,
kainLilin:`- kainLilin(t,x,y,w,h,{k,motif,warna,ukuran,riak,ketuk,kayu}) kain cetak lilin yang turun lalu berkibar. motif: 'cakram','mata','kipas','burung','daun','petir','kerang','bunga'. warna 0..5 = pasangan warna kain. ukuran = besar motif 150–300. kayu:1 = tergantung di tongkat. x,y = tengah.`,
motifLilin:`- motifLilin(t,x,y,r,{k,jenis,warna,ketuk,alas}) satu motif besar yang berdenyut mengikuti ketukan (ketuk = detik per pukulan, .5 atau 1). jenis sama dengan motif kain. r 110–320.`,
jembeLilin:`- jembeLilin(t,x,y,z,{k,ketuk,warna,sudut}) gendang jembe yang kulitnya bergetar tiap pukulan. y = alas. Tinggi 520 px kali z.`,
penabuhLilin:`- penabuhLilin(t,x,y,z,{k,ketuk,warna,kain,kulit,jembe}) penabuh jembe, tangan bergantian memukul tepat pada ketukan. y = tanah. Tinggi 1050 px kali z, lebar 520. ketuk .5.`,
penariLilin:`- penariLilin(t,x,y,z,{k,ketuk,kain,warna,ikat,kulit,arah}) penari bergaun kain cetak dan berikat kepala, melangkah pada ketukan. kain = motif gaun, warna dan ikat = pasangan warna. y = tanah. Tinggi 1180 px kali z, lebar 620.`,
jemurLilin:`- jemurLilin(t,y,[[motif,warna],...],{k,h,ukuran}) tali jemuran selebar layar dengan 2–4 kain berkibar. y = tali, h = panjang kain.`,
lipatLilin:`- lipatLilin(t,x,y,z,{k,isi:[[motif,warna],...],tali}) tumpukan kain terlipat yang jatuh satu per satu lalu diikat. y = alas. Tinggi 118 px per kain kali z, lebar 600.`,
manikLilin:`- manikLilin(t,x,y,r,{k,n}) kalung manik berlapis yang terangkai butir demi butir. r 160–300.`,
pitaLilin:`- pitaLilin(t,y,h,{k,motif,warna,laju,arah}) pita kain bermotif selebar layar yang berjalan. y = tengah, h 80–150.`,
balafonLilin:`- balafonLilin(t,x,y,w,{k,ketuk,nada:[nomor bilah,...]}) alat musik bilah kayu; dua pemukul berpindah nada dan bilahnya menyala. w 700–940, tinggi 0,6 kali w.`,
capLilin:`- capLilin(t,x,y,w,h,{k,cap,motif,warna,kolom,baris}) kain polos yang dicap motif satu per satu oleh tangan. cap 0..1 = kemajuan, gerakkan dengan 'lurus'. 860×560.`,
bajuLilin:`- bajuLilin(t,x,y,z,{k,jenis,motif,warna}) barang dari kain: 'gaun','kemeja' (bergantung), 'tas','kipas'. 700×900 kali z.`,
mandalaBubuk:`- mandalaBubuk(t,x,y,r,{k,n,warna:[5 warna],putar}) rangoli bubuk warna yang mekar cincin demi cincin dari tengah. k lambat, 3–5 detik. n = banyak kelopak, 8–16. r 200–440.`,
tuangBubuk:`- tuangBubuk(t,[[x,y],...],{k,warna,tebal,tangan}) tangan menaburkan bubuk sehingga garis warna memanjang. Lengan datang dari kanan bawah. tangan:0 = garis saja. 3–6 titik.`,
diyaMinyak:`- diyaMinyak(t,x,y,z,{k,nyala,warna,arah}) lampu minyak tanah liat; nyala 0..1 = api menyala. 340×270 kali z.`,
barisDiya:`- barisDiya(t,x,y,w,{k,n,nyala,lengkung}) deret lampu minyak yang menyala bergiliran. nyala 0..1 = berapa yang sudah menyala. n 5–9.`,
mangkukBubuk:`- mangkukBubuk(t,x,y,z,{k,warna,isi}) mangkuk kuningan berisi gundukan bubuk warna. 480×440 kali z.`,
semburBubuk:`- semburBubuk(t,x,y,r,{k,warna:[...],sisa}) kepulan bubuk warna yang meledak lalu hilang saat k = 1; sisa:1 = tetap ada. r 260–520.`,
untaiMarigold:`- untaiMarigold(t,y,{k,n,dalam,warna:[a,b],juntai}) untaian bunga marigold selebar layar dengan juntaian. y = atas, 430 ke bawah. Tinggi sekitar 330 px.`,
terataiBubuk:`- terataiBubuk(t,x,y,r,{k,buka,warna}) teratai yang membuka kelopaknya. buka 0..1. r 180–360.`,
merakBubuk:`- merakBubuk(t,x,y,z,{k,ekor,arah}) merak; ekor 0..1 = kipas ekornya mengembang. y = perut, kaki sampai y+190*z, ekor setinggi 800 px kali z dan selebar 1240.`,
talamRempah:`- talamRempah(t,x,y,r,{k,isi:[7 warna],putar}) kotak rempah kuningan dari atas, tujuh mangkuk terisi bergiliran. r 220–400.`,
kuahKari:`- kuahKari(t,x,y,z,{k,aduk,warna,api}) panci kuningan berisi kari yang diaduk, beruap, di atas api. y = tengah panci. 800×800 kali z.`,
kembangBubuk:`- kembangBubuk(t,x,y,r,{k,warna:[...]}) kembang api: naik, mekar, lalu padam saat k = 1. r 180–340.`,
bonekaKayu:`- bonekaKayu(t,x,y,z,{k,warna,buka,dalam,polos,tidur,loncat,goyang}) boneka kayu berlak. warna 0..6 = warna lukisan. buka 0..1 = badan terbuka dan tutupnya terangkat; dalam = nomor warna boneka di dalamnya. y = alas. Tinggi 1000 px kali z, lebar 560; saat terbuka tutupnya sampai 1450 px kali z di atas alas.`,
susunBoneka:`- susunBoneka(t,x,y,w,{k,n,buka}) boneka terbuka satu per satu dan yang lebih kecil melompat keluar ke sebelahnya. buka 0..n-1, gerakkan sekitar 1,2 detik per boneka dengan 'lurus'. w = lebar deretan, 900–980. Boneka terbesar setinggi 0,6 kali w pada n 5 dan sama dengan w pada n 3.`,
barisBoneka:`- barisBoneka(t,x,y,w,{k,n,warna,loncat,rata}) deretan boneka dari besar ke kecil; loncat = lama satu lompatan bergiliran. n 3–6. y = alas.`,
lukisBoneka:`- lukisBoneka(t,x,y,z,{k,lukis,warna}) boneka kayu polos yang dilukis kuas dari bawah ke atas. lukis 0..1. y = alas.`,
lapisBoneka:`- lapisBoneka(t,x,y,z,[nama,...],{k,tampil,sorot,kiri,ukuran}) boneka terpotong yang memperlihatkan lapisan di dalamnya, tiap lapisan diberi nama dari luar ke dalam. tampil 0..1 = nama muncul bergiliran. x sekitar 330 supaya nama muat di kanan. 3–4 lapis, nama paling banyak 9 huruf. z .8–1. Sudah dihitung sebagai teks.`,
bungaRakyat:`- bungaRakyat(t,x,y,z,{k,jenis,balik,balikY}) hiasan bunga lukis: 'karangan' (lingkaran), 'ranting' (mendatar), 'sudut' (pojok kiri bawah). 900×900 kali z, ranting 900×240.`,
burungRakyat:`- burungRakyat(t,x,y,z,{k,arah,patuk}) mainan burung kayu berekor warna-warni; patuk:1 = mematuk. y = alas. 480×600 kali z.`,
kotakPernis:`- kotakPernis(t,x,y,w,h,{k,buka,isi:[nomor warna,...]}) kotak berlak merah; buka 0..1 tutupnya terangkat dan boneka-boneka kecil muncul. y = alas. 520×260; isinya menjulang 500 px di atas alas.`,
samovarKayu:`- samovarKayu(t,x,y,z,{k,tuang}) samovar tembaga beruap menuang teh ke cangkir. y = alas. 800×900 kali z.`,
rumahUkir:`- rumahUkir(t,x,y,z,{k,nyala,asap}) rumah kayu berukir yang tersusun balok demi balok; nyala = lampu jendela. y = tanah. 760×860 kali z.`,
mejaRenda:`- mejaRenda(t,y,{k,h,warna}) meja bertaplak renda selebar layar. y = permukaan meja, 1350–1600. Benda diletakkan dengan y+20.`,
papanUkir:`- papanUkir(t,x,y,w,h,teks,{k,latar,sudut}) papan tulisan berlak dengan bunga. teks boleh \\n. 700×170. Sudah dihitung sebagai teks.`,
sosokMesir:`- sosokMesir(t,x,y,z,{k,jenis,jalan,arah}) sosok gaya relief: 'pembawa' (keranjang di kepala), 'petani','jurutulis' (duduk menulis),'pemusik','penari','bangsawan'. jalan:1 = melangkah. y = tanah. Tinggi 920 px kali z, pembawa 1060.`,
arakMesir:`- arakMesir(t,y,[jenis,...],{k,z,laju,jarak,arah}) iring-iringan sosok berjalan selebar layar di atas garis tanah. y = tanah. z .5–.8.`,
kolomHiero:`- kolomHiero(t,x,y,w,h,{k,laju,latar,bibit}) kolom lambang gambar yang bergulir. Hiasan saja, bukan tulisan yang bisa dibaca. w 90–150.`,
gulungMesir:`- gulungMesir(t,x,y,w,h,{k,buka,isi:[baris,...],ukuran}) gulungan papirus yang terbuka dan memperlihatkan 1–3 baris tulisan. buka 0..1. 820×360. Sudah dihitung sebagai teks.`,
piramidaSusun:`- piramidaSusun(t,x,y,z,{k,puncak}) piramida yang tersusun balok demi balok lalu puncak emasnya menyala. y = tanah. 1140×800 kali z. k 3–5 detik dengan 'lurus'.`,
lorongPiramida:`- lorongPiramida(t,x,y,z,{k,jelajah}) potongan piramida: sosok membawa obor menyusuri lorong ke ruang harta. jelajah 0..1 dengan 'lurus', 4–6 detik. x,y = tengah. 1240×760 kali z.`,
perahuNil:`- perahuNil(t,x,y,z,{k,arah,layar,air}) perahu sungai berlayar dengan pendayung di atas garis ombak. y = garis air. 1100×760 kali z.`,
kumbangEmas:`- kumbangEmas(t,x,y,z,{k,sayap}) kumbang emas; sayap 0..1 membentang. 1160×560 kali z.`,
suryaMesir:`- suryaMesir(t,x,y,r,{k}) matahari merah bersinar runcing. r 80–180; sinarnya sampai 2 kali r.`,
kartusNama:`- kartusNama(t,x,y,w,h,teks,{k,ukuran}) bingkai lonjong emas berisi satu nama atau kata. 700×170. Sudah dihitung sebagai teks.`,
rumpunPapirus:`- rumpunPapirus(t,x,y,z,{k,n}) rumpun papirus dan teratai yang tumbuh. y = tanah. 700×1000 kali z.`,
hewanMesir:`- hewanMesir(t,x,y,z,{k,jenis,arah,jalan}) 'kucing' (patung duduk), 'ibis','sapi'. y = tanah. Tinggi 700 px kali z.`,
buatPapirus:`- buatPapirus(t,x,y,w,h,{k}) lembar papirus dibuat: serat tegak disusun, serat mendatar ditindih, lalu diratakan. k 4–6 detik dengan 'lurus'. 620×560.`,
jalurMesir:`- jalurMesir(t,y,h,{k,jenis,laju}) pita hias selebar layar: 'teratai','tangga','aksara'. y = tengah, h 70–120.`,
topengEmas:`- topengEmas(t,x,y,z,{k}) topeng emas bergaris biru dengan kilau menyapu. Rancangan sendiri. 640×1000 kali z.`});
Object.assign(PANDU,{
'Op Art':{peran:'perancang tipuan mata hitam putih',bahan:'putih bersih dengan ombak kelabu samar, pola hitam putih yang menggembung, berputar, dan bergeser fase sehingga terlihat bergerak, satu titik merah muda',alat:ALAT_DASAR+',bidangOp,bolaOp,hurufOp,kubusOp,mataOp,titikOp,cincinOp,pengunjungOp,titikFokus,labelOp,samaOp',motif:'',langit:' Putih dengan ombak kelabu samar di bagian bawah.',tirai:'papan catur membalik petak demi petak menutup penuh lalu membuka mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('hitam atau putih pekat, tanpa gradasi.','tanpa garis tepi.'),
  rancang:`- Satu tipuan mata per babak, besar dan di tengah. Jangan menaruh dua pola ramai berdempetan; beri ruang putih.
- Gerakkan kuat pada bidangOp, ubah pada titikOp, dan bukti pada samaOp: tipuannya terjadi di depan mata, lalu dijelaskan.
- Pola bergerak pelan. laju .5–1.2. Jangan pernah berkedip atau bertukar hitam putih seluruh layar.
- Merah muda '#ff2e63' hanya untuk satu hal per adegan: titikFokus, satu cincin, atau garis bukti.
- Pola selalu mulai dari y 560 ke bawah. Judul teks() di y 330, 84–100 px, paling banyak 12 huruf per baris karena hurufnya sangat lebar; dua baris di y 280 dan 390.
- Kalimat kecil memakai teks() dengan {f:B}, 52–60 px, atau labelOp.
- pengunjungOp memberi ukuran: orang kecil di depan bidang raksasa. Kepala jangan menutupi titik terpenting.`},
'Futuris Laju':{peran:'pelukis kecepatan',bahan:'langit kuning emas dan jingga bergores miring, baji merah dan biru tua, sosok yang meninggalkan irisan tubuhnya sendiri di belakang, garis tenaga runcing',alat:ALAT_DASAR+',gemaLaju,garisGaya,bajiLaju,rodaLaju,kotaLaju,jamLaju,kataLaju,jalanLaju,spidoLaju,paketLaju,ruteLaju',motif:'',langit:' Bidang cahaya miring kuning sampai cokelat. langit({t,iris}) iris 0..1 mengatur irisan gerak seluruh adegan, bawaan .45; naikkan ke .9 saat puncak laju, turunkan ke 0 saat berhenti.',tirai:'irisan miring empat warna menebas menutup lalu melesat pergi mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('datar bersudut, terang di sisi depan dan gelap di belakang.','tanpa garis tepi.'),
  rancang:`- Semua condong ke kanan. Benda datang dari kiri dengan k cepat (.5–.8 detik), melaju di tempat sementara latar yang berlari.
- Satu sosok utama per babak: gemaLaju z .9–1.25, y 1450–1650, x sekitar 600 supaya jejaknya terlihat di kiri.
- Susunan jalan: kotaLaju y 1500, lalu jalanLaju y 1500, lalu gemaLaju y 1600.
- gemaLaju memakai laju tetap. Mengubah laju di tengah adegan membuat langkahnya meloncat; ubah gema saja.
- Kontras tempo: lesat, lalu tahan 1 detik saat angka atau janji dibaca (iris:0), lalu lesat lagi.
- Angka waktu dan jarak hanya dari permintaan. jamLaju dan spidoLaju bergerak sampai angka itu lalu berhenti.
- Judul teks() di y 330, 112–132 px, satu baris. kataLaju untuk satu kata puncak di y 1500 ke bawah.
- Warna: merah '#b42b2b', biru '#23395b', jingga '#e5733e', krem '#fff1d0'. Tulisan tetap '#1b1b2f'.`},
'Kain Afrika':{peran:'perancang kain cetak lilin',bahan:'kain jingga kunyit berserat dengan retak lilin halus, motif cakram, burung, daun, dan bunga yang besar dan tegas, kain berkibar, gendang jembe, penari bergaun kain cetak',alat:ALAT_DASAR+',kainLilin,motifLilin,jembeLilin,penabuhLilin,penariLilin,jemurLilin,lipatLilin,manikLilin,pitaLilin,balafonLilin,capLilin,bajuLilin',motif:'',langit:' Kain jingga kunyit dengan cakram samar dan retak lilin.',tirai:'kain bermotif besar dikibaskan menutup layar lalu ditarik turun',tinta:0,
  awan:'',bidang:BIDANG_N('rata seperti cat cetak, motif besar.','garis tegas satu warna 8–12 px.'),
  rancang:`- Semua gerak mengikuti satu ketukan. Tetapkan ketuk .5 atau 1 dan pakai angka yang sama di semua alat dalam satu adegan.
- Kain adalah tokohnya: tiap babak menampilkan motif berbeda dan pasangan warna berbeda. Jangan memakai motif yang sama dua kali berturut-turut.
- Motif besar. ukuran 200–300 pada kain lebar, motifLilin r 200 ke atas bila sendirian.
- Penari dan penabuh digambar terhormat: berdiri tegak, wajah tenang. Jangan menambah atribut suku atau topeng.
- Jangan menyebut negara, suku, atau arti motif kecuali ada di permintaan.
- Judul teks() di y 330, 92–108 px, satu baris, paling banyak 13 huruf; selalu tampil huruf besar.
- Harga, tanggal, dan nama merek hanya dari permintaan.
- Warna: kunyit '#f5a300', bata '#e0561b', hijau biru '#0f7173', merah '#b3001b', krem '#fff2cf', cokelat '#1b1410'.`},
'Rangoli India':{peran:'seniman rangoli bubuk warna',bahan:'lantai ungu tua dengan garis lengkung samar, pola bubuk warna berbutir yang mekar setangkup, lampu minyak yang menyala, untaian marigold',alat:ALAT_DASAR+',mandalaBubuk,tuangBubuk,diyaMinyak,barisDiya,mangkukBubuk,semburBubuk,untaiMarigold,terataiBubuk,merakBubuk,talamRempah,kuahKari,kembangBubuk',motif:'',langit:' Lantai ungu tua dengan garis lengkung samar.',tirai:'bubuk empat warna ditaburkan dari tengah sampai penuh lalu tersapu mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('bubuk berbutir; mesin menambah butirannya.','garis putih bubuk 5–10 px.'),
  rancang:`- Pola lahir dari tengah ke luar. mandalaBubuk mekar 3–5 detik dan menjadi puncak adegan.
- Semua setangkup: benda utama di x 540, pasangan di kiri dan kanan berjarak sama.
- Urutan cahaya: gelap dulu, lalu lampu menyala satu per satu dengan nyala, baru warna meledak.
- Rincian kecil di bawah 16 px hilang menjadi butiran; pakai bentuk besar.
- Untuk resep: talamRempah, lalu kuahKari, lalu hidangan; bubuk memakai warna bumbunya.
- Hormat: tanpa sosok dewa, tanpa lambang suci, tanpa tulisan aksara India karangan. Hari raya hanya disebut bila ada di permintaan.
- Judul teks() di y 330, 116–136 px, satu baris, huruf besar di awal saja. Area di atas y 420 dibiarkan kosong.
- Warna: jingga '#ff9933', merah muda '#ff4f7b', hijau biru '#2ec4b6', kuning '#ffd23f', krem '#fff0d5'.`},
'Matryoshka':{peran:'pelukis boneka kayu bersusun',bahan:'dinding krem dan merah jambu dengan bunga rakyat samar, boneka kayu berlak mengilap yang terbuka memperlihatkan boneka di dalamnya, taplak renda, rumah kayu berukir',alat:ALAT_DASAR+',bonekaKayu,susunBoneka,barisBoneka,lukisBoneka,lapisBoneka,bungaRakyat,burungRakyat,kotakPernis,samovarKayu,rumahUkir,mejaRenda,papanUkir',motif:'',langit:' Dinding krem ke merah jambu dengan bunga lukis samar di tepi.',tirai:'dua belahan boneka raksasa menutup dari atas dan bawah, bertemu di garis emas, lalu terbuka',tinta:0,
  awan:'',bidang:BIDANG_N('mengilap seperti kayu berlak, kilau putih di kiri atas.','tanpa garis tepi, hiasan bunga lukis.'),
  rancang:`- Isi dibuka satu per satu. Tiap boneka yang keluar membawa satu gagasan yang lebih kecil atau lebih inti.
- Boneka terbuka adalah puncak: tahan dulu .6 detik tertutup sambil bergoyang, lalu buka, lalu yang di dalam terlihat.
- Untuk lapisan masalah: lapisBoneka dengan nama lapis dari luar ke dalam, sorot berpindah ke lapis yang sedang dibahas.
- Boneka berdiri di mejaRenda, bukan melayang. Alas boneka sama dengan y meja + 20.
- Boneka paling depan paling besar. Beda warna untuk tiap boneka: warna 0 sampai 6.
- Saat bonekaKayu dibuka, sisakan ruang: tutupnya naik sampai 1,45 kali tinggi boneka. Pastikan tidak menyentuh judul.
- Judul teks() di y 330, 104–124 px, satu baris, paling banyak 14 huruf.
- Warna: merah '#d7263d', emas '#f2a541', hijau biru '#1f7a8c', krem '#fff1dc', ungu tua '#3b1c32'.`},
'Papirus Mesir':{peran:'juru gambar papirus',bahan:'lembar papirus berserat dengan tepi menghitam, sosok relief yang berjalan beriringan di atas garis tanah, kolom lambang, emas dan hijau biru',alat:ALAT_DASAR+',sosokMesir,arakMesir,kolomHiero,gulungMesir,piramidaSusun,lorongPiramida,perahuNil,kumbangEmas,suryaMesir,kartusNama,rumpunPapirus,hewanMesir,buatPapirus,jalurMesir,topengEmas',motif:'',langit:' Papirus berserat dengan tepi menghitam.',tirai:'balok batu berukir disusun dari bawah sampai penuh lalu ditarik satu per satu mulai dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('rata seperti cat mineral yang sedikit pudar.','garis cokelat tua 6–10 px.'),
  rancang:`- Cerita tersusun dalam jalur mendatar: garis tanah jelas, sosok berjalan ke kanan, pita hias jalurMesir membatasi jalur.
- Sosok selalu tampak samping. Jangan membuat sosok sendiri dari depan.
- kolomHiero adalah hiasan. Jangan menyebutnya tulisan asli dan jangan memberi terjemahan.
- Fakta sejarah harus umum dan benar. Bila ragu, pakai kalimat tanpa angka.
- Tanpa sosok dewa dan tanpa mumi menakutkan.
- Proses diperlihatkan: piramidaSusun tersusun, buatPapirus ditenun dan ditekan, lorongPiramida dijelajahi. Beri waktu 4–6 detik.
- Judul teks() di y 330, 112–132 px, satu baris, huruf besar di awal saja. Isi mulai dari y 520.
- Warna: hijau biru '#1f6f78', merah bata '#c1440e', emas '#e0a52e', kulit '#a4522a', tinta '#2a1c10'.`}});
