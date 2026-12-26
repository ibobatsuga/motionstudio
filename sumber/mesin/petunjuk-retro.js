// Enam gaya retro: piksel 8-bit, kaset VHS, lantai disko, iklan lima puluhan, jendela 1999, gelombang psikedelik. Dokumen alat dan rancangannya
Object.assign(DOK_RUPA,{
pahlawan:`- pahlawan(t,x,y,z,{k,pose,arah}) tokoh piksel orisinal berhelm merah berbulu kuning dan baju hijau, kaki di (x,y), tinggi sekitar 112 px kali z (z 1,6–2,4). pose: 'diam', 'lari' (kaki berganti), 'lompat'. arah 1 menghadap kanan, -1 kiri. Untuk lompat, naikkan y dengan Math.sin(p(t,a,b,'lurus')*Math.PI)*tinggi. Mengembalikan posisi di atas kepala.`,
koin:`- koin(t,x,y,{z,k,pop,nilai}) koin emas piksel yang berputar. Tanpa pop: melayang naik turun di tempat. pop:1 dengan k = p(t,a,a+.8,'lurus'): koin melompat keluar lalu hilang, nilai = angka '+N' yang ikut naik. z 1–1,6.`,
blokPiksel:`- blokPiksel(t,x,y,{z,k,jenis,pukul}) balok piksel 96 px kali z, pusat di (x,y). jenis: 'bata', 'batu', 'peti', 'permata'. pukul = p(t,a,a+.3,'lurus') membuat balok terangkat sebentar saat dipukul dari bawah. Susun berjajar dengan jarak 96 kali z.`,
lendir:`- lendir(t,x,y,z,{k,arah,warna}) musuh lendir piksel yang memantul, kaki di (x,y). Geser x dengan mix supaya merayap. z 1,4–2.`,
barPiksel:`- barPiksel(t,x,y,w,{k,nilai,warna,label}) bilah nyawa atau XP berkotak-kotak, pusat (x,y), lebar w. nilai 0..1 naik dengan p(t,a,b). label = tulisan kecil di atas bilah, misalnya 'HEMAT'.`,
kenangan:`- kenangan(t,x,y,z,{k,isi}) rekaman rumahan buram berukuran 900×676 kali z. isi: 'ulangtahun' (kue, lilin, balon), 'pantai' (senja, orang melambai), 'sekolah' (gedung, bendera, murid), 'teman' (tiga sahabat melambai). Pakai z 1,1–1,2 di tengah supaya memenuhi layar.`,
tv:`- tv(t,x,y,z,{k,isi}) televisi tabung berkotak kayu dengan antena, sekitar 840×700 kali z. isi: 'bar' (pola warna), 'salju', atau salah satu isi kenangan.`,
kaset:`- kaset(t,x,y,z,{k,label,putar,sudut}) kaset video hitam dengan label tulisan tangan dan dua gulungan pita yang berputar. putar = sudut gulungan, bawaan t*3.`,
hudRekam:`- hudRekam(t,{mode,tanggal,jam}) tampilan perekam di pojok layar: titik merah REC berkedip (mode 'REC'), atau 'PLAY ▶', '◀◀ REW', '▶▶ FF'. tanggal seperti 'JUL 17 1996' di kiri bawah, jam berjalan di kanan bawah. Panggil sekali per frame di akhir draw.`,
gangguan:`- gangguan(t,{a,y}) pita lacak yang bergeser dan berderau di garis y (bawaan menyapu dari atas ke bawah). a 0..1. Pakai sebentar, misalnya saat pergantian isi.`,
putarBalik:`- putarBalik(t,{a}) garis-garis gulung balik pita yang bergeser menyamping di seluruh layar. a 0..1. Pasangkan dengan hudRekam mode 'REW'.`,
bolaDisko:`- bolaDisko(t,x,y,r,{k,putar,tali}) bola cermin berfaset yang berputar dengan kilau bintang, tergantung tali dari atas. r 120–220.`,
sinarLampu:`- sinarLampu(t,x,y,{a,n,putar,lebar,warna}) berkas cahaya berputar yang memancar dari (x,y), biasanya dari bola disko. n berkas 6–10, putar = sudut berjalan (bawaan t*.5). Berkas memudar sebelum masuk wilayah judul.`,
pelangi:`- pelangi(t,x,y,r,{k,tebal,warna}) busur pelangi tahun 70-an yang tergambar dari kiri ke kanan, kaki busur di garis y. r 300–520. warna = daftar warna dari luar ke dalam.`,
penari:`- penari(t,x,y,z,{k,pose,ketuk,warna,arah}) siluet penari berambut afro, kaki di (x,y), tinggi sekitar 900 px kali z. pose: 'goyang' (lengan berayun mengikuti ketuk), 'tunjuk' (lengan menunjuk ke atas), 'putar'. ketuk = ketukan per detik.`,
ledakBintang:`- ledakBintang(t,x,y,r,{k,teks,warna,warnaTeks,duri,sudut}) lencana ledakan bintang bergerigi yang muncul memantul dengan tulisan, misalnya 'BARU!' atau 'HEMAT\\n50%'. r 120–220.`,
atom:`- atom(t,x,y,r,{k,warna,warna2}) lambang atom tiga orbit dengan elektron berputar, hiasan khas iklan 50-an. r 100–220.`,
tokohIklan:`- tokohIklan(t,x,y,z,{k,pose,warna,rambut}) tokoh iklan ceria bermata sabit dan senyum lebar, terlihat dari dada ke atas, dasar badan di (x,y), tinggi sekitar 740 px kali z. pose: 'pegang' (tangan siap memegang produk), 'tunjuk', 'lambai'. Mengembalikan posisi tangan, letakkan produk di situ.`,
produk:`- produk(t,x,y,z,{k,jenis,label,warna,sudut}) kemasan produk berlabel yang muncul memantul. jenis: 'sabun', 'kaleng', 'botol', 'kotak'. label = nama merek pendek.`,
jendela:`- jendela(t,x,y,w,h,{k,judul,aktif,latar,dari,isi,ketik}) jendela komputer abu-abu berbevel dengan bilah judul biru dan tombol tutup. k = p(t,a,a+.6): kerangka putus-putus membesar dulu, lalu jendela muncul. dari = [x,y] titik asal kerangka. latar 'abu' tanpa kotak putih di dalam. isi = teks yang diketik di dalam jendela (baris dipisah \\n), ketik 0..1 = bagian yang sudah terketik, dengan kursor teks berkedip. Mengembalikan [kiri,atas,kanan,bawah] isi jendela untuk menaruh teks label atau progres.`,
dialog:`- dialog(t,x,y,{k,judul,pesan,ikon,tombol,tekan,lebar}) kotak pesan dengan ikon ('info','peringatan','tanya','galat'), pesan satu atau dua baris, dan tombol OK. tekan = p(t,a,a+.3) membuat tombol tertekan. Mengembalikan posisi tombol untuk kursor.`,
kursor:`- kursor(t,x,y,{klik,jenis,z}) kursor panah piksel dengan ujung di (x,y). Geser x,y dengan mix. klik = p(t,a,a+.4) memunculkan riak klik. jenis 'tunggu' = jam pasir.`,
progres:`- progres(t,x,y,w,{k,nilai,label}) bilah kemajuan dengan kotak biru yang bertambah satu per satu, pusat (x,y). label di atasnya, misalnya 'Menyalin berkas...'.`,
ikonDesktop:`- ikonDesktop(t,x,y,{k,jenis,label,pilih}) ikon piksel desktop dengan label putih. jenis: 'komputer','folder','dokumen','sampah','internet','surat'. pilih:1 = label disorot biru.`,
bungaPsiko:`- bungaPsiko(t,x,y,r,{k,kelopak,warna,warna2,putar}) bunga poster 60-an dua lapis kelopak dengan pusat cincin yang warnanya berputar. r 160–320.`,
cincinPsiko:`- cincinPsiko(t,x,y,r,{k,n}) lingkaran cincin bergelombang yang terus mengembang dengan warna berganti. r 200–420.`,
merpati:`- merpati(t,x,y,z,{k,arah}) merpati putih bergaris tebal membawa ranting, sayap mengepak. Geser x dengan mix supaya terbang melintas.`});
Object.assign(PANDU,{
'Piksel 8-Bit':{peran:'perancang gim konsol 8-bit',bahan:'piksel kotak tajam dengan 16 warna, langit biru bergradasi titik, awan dan bukit piksel, tanah bata yang bergeser, tokoh orisinal berhelm, koin berputar, balok, lendir, dan bilah nyawa',alat:ALAT_DASAR+',pahlawan,koin,blokPiksel,lendir,barPiksel',motif:'',langit:' Langit biru piksel dengan gradasi titik, awan dan bukit piksel, dan tanah bata mulai y 1560. Geser dunia ke samping dengan langit({t,geser:t*160}).',tirai:'kotak-kotak piksel berwarna menutup acak lalu terbuka acak',tinta:0,
  awan:'',bidang:BIDANG_N('piksel tajam berwarna rata tanpa bayangan.','garis piksel hitam.'),
  rancang:`- Gerak bertangga seperti gim lama. Dunia bergulir ke samping: langit({t,geser:t*160}).
- Tanah di y 1560: kaki pahlawan dan lendir di y 1560.
- pahlawan di x 300–420, z 2, pose 'lari' selama dunia bergulir; 'lompat' saat memukul balok.
- Deretan blokPiksel melayang di y 1180–1260, z 1, jarak 96. Koin pop keluar dari balok saat dipukul.
- koin melayang dan barPiksel di y 600–900, di bawah judul.
- Warna: merah '#e03c28', kuning '#f8d820', hijau '#00a844', hitam '#101010'. Teks hitam.
- Judul di langit atas.`},
'Kaset VHS':{peran:'pembuat video kenangan rumahan tahun 90-an',bahan:'pita VHS dengan warna bergeser, derau, garis lacak, gulung balik, tampilan perekam REC dan tanggal, rekaman rumahan buram, televisi tabung, dan kaset berlabel tulisan tangan',alat:ALAT_DASAR+',kenangan,tv,kaset,hudRekam,gangguan,putarBalik',motif:'',langit:' Ruang gelap biru kehitaman dengan derau pita. Seluruh layar ikut terkena warna bergeser, garis pindai, dan derau ujung bawah.',tirai:'salju pita kosong menutup baris demi baris lalu hilang',tinta:0,
  awan:'',bidang:BIDANG_N('rekaman pita lembut dan sedikit buram.','tepi lembut.'),
  rancang:`- Terasa seperti memutar rekaman lama. hudRekam(t,{...}) dipanggil di akhir setiap frame.
- Adegan rekaman: kenangan di x 540, y 1140, z 1,15, mengisi tengah layar.
- Adegan benda: tv di x 540, y 1250, z 1 dengan isi kenangan, atau kaset di x 540, y 1150, z 1,2.
- Pergantian isi diberi gangguan sebentar; adegan gulung balik memakai putarBalik dan mode 'REW'.
- Judul di atas rekaman, jangan tertutup hudRekam.
- Warna: merah muda '#ff4f79', cyan '#38e8ff', kuning '#f6f930'. Teks putih.`},
'Lantai Disko':{peran:'penata panggung disko tahun 70-an',bahan:'bola cermin berputar dengan sinar warna, sinar matahari terbit di belakang, busur pelangi 70-an, lantai menyala berganti warna, dan siluet penari berambut afro',alat:ALAT_DASAR+',bolaDisko,sinarLampu,pelangi,penari',motif:'',langit:' Ruang ungu tua dengan sinar berputar dari bola disko di y 690 dan lantai kotak menyala berganti warna mulai y 1536.',tirai:'busur pelangi melebar dari pojok kiri bawah lalu terbuka lagi',tinta:0,
  awan:'',bidang:BIDANG_N('kilap disko hangat.','tepi rata.'),
  rancang:`- Bergoyang mengikuti ketukan sekitar 2 per detik.
- bolaDisko di x 540, y 690, r 150–180, sinarLampu dari titik yang sama dipanggil sebelum bolaDisko.
- pelangi di tengah, kaki di y 1400–1500, r 380–460.
- penari berdiri di lantai, kaki y 1780–1840, z .8–1, x 220 dan 860 saling berhadapan.
- Warna: jingga '#f28f3b', kuning '#f2c14e', bata '#c8553d', krem '#fff0d6'. Teks krem.
- Judul di ruang ungu atas.`},
'Iklan Lima Puluhan':{peran:'penata iklan majalah tahun 50-an',bahan:'kertas krem bertitik raster, bentuk bumerang hijau mint, bintang kerlip, ledakan bintang bertulisan, atom, tokoh iklan ceria, dan kemasan produk dengan cetakan warna yang sedikit meleset',alat:ALAT_DASAR+',ledakBintang,atom,tokohIklan,produk',motif:'',langit:' Kertas krem majalah tua dengan bumerang mint bertitik raster dan bintang kerlip kuning di bagian tengah dan bawah.',tirai:'ledakan bintang bergaris tumbuh dari tengah lalu menyusut',tinta:0,
  awan:'',bidang:BIDANG_N('cetak majalah: garis tinta tetap di tempat, warna sedikit meleset.','garis tinta biru tua.'),
  rancang:`- Ceria dan memantul seperti iklan lama.
- tokohIklan di x 360–420, y 1900, z 1, pose 'pegang'; produk di tangan yang dikembalikannya.
- ledakBintang di sisi lain, x 780–820, y 780–900, r 170, dengan tulisan pendek seperti 'BARU!'.
- atom kecil di pojok, r 110–150.
- Warna: merah '#e24e3b', hijau laut '#2a9d8f', kuning '#f2b632', biru tua '#24323d'. Teks biru tua.
- Judul di kertas atas.`},
'Jendela 1999':{warnaTeks:'#000000',peran:'perancang antarmuka komputer tahun 1999',bahan:'desktop hijau toska, bilah tugas abu-abu dengan tombol Mulai dan jam, jendela abu-abu berbevel dengan bilah judul biru, kotak dialog, bilah kemajuan berkotak, ikon piksel, dan kursor panah',alat:ALAT_DASAR+',jendela,dialog,kursor,progres,ikonDesktop',motif:'',langit:' Desktop hijau toska rata dan bilah tugas abu-abu di bawah (y 1824) yang sudah ada tombol Mulai dan jamnya. Atur jam dengan langit({t,jam:\'10:30\'}).',tirai:'jendela-jendela abu-abu bertumpuk menurun, jendela terakhir memenuhi layar',tinta:0,
  awan:'',bidang:BIDANG_N('layar komputer tajam berpiksel.','garis piksel hitam.'),
  rancang:`- Jendela membuka dan bertumpuk. Kursor selalu bergerak: berpindah ke sasaran, lalu bergoyang pelan saat menunggu.
- Ada yang terus berubah tiap saat: teks terketik di jendela, bilah kemajuan, atau kursor.
- Ikon desktop di kiri, x 130, y 620, 820, 1020.
- Jendela utama di x 600, y 1050, lebar 820, tinggi 600; teks dan progres di dalamnya pakai kotak yang dikembalikan.
- dialog di x 540, y 1150; kursor bergerak ke tombolnya lalu klik.
- Warna: biru '#000080', abu '#c0c0c0', kuning '#ffff66'. Teks hitam.
- Judul di desktop atas.`},
'Gelombang Psikedelik':{peran:'pembuat poster konser tahun 60-an',bahan:'cincin warna panas yang meliuk dan mengalir, warna yang terus berganti, langit kuning yang meleleh dengan tetesan, bunga poster dua lapis, cincin mengembang, dan merpati putih',alat:ALAT_DASAR+',bungaPsiko,cincinPsiko,merpati',motif:'',langit:' Cincin warna panas yang meliuk terus mengalir keluar dari bawah tengah. Bagian atas sampai y 550 kuning rata dengan tepi meleleh dan tetesan.',tirai:'cairan warna-warni naik dengan tetesan lalu terus naik keluar',tinta:0,
  awan:'',bidang:BIDANG_N('cat poster rata bergaris ungu tua.','garis ungu tua tebal.'),
  rancang:`- Mengalir tanpa henti; latar sudah bergerak sendiri.
- bungaPsiko di tengah x 540, y 1150–1250, r 260–320.
- cincinPsiko di sisi, r 200–260, sebagian keluar tepi layar.
- merpati terbang melintas di y 700–850, z .9–1,1.
- Warna: jingga '#ff5d3a', kuning '#ffb400', merah '#d7263d', ungu '#7b2cbf', hijau toska '#00b4a0'. Teks ungu tua.
- Judul di kuning atas.`}});
