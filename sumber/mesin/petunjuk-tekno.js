// Enam gaya tekno: jaringan saraf, ponsel melayang, bento produk, gradien aurora, cip silikon, garis tunggal. Dokumen alat dan rancangannya
Object.assign(DOK_RUPA,{
jaringSaraf:`- jaringSaraf(t,x,y,w,h,{k,lapis,laju}) jaringan berlapis dengan kedalaman; sinyal menjalar sendiri dari lapis ke lapis dan simpul menyala saat dilewati. lapis = jumlah simpul tiap lapis, misalnya [3,5,5,2]. Jika h lebih besar dari w, lapis disusun dari atas ke bawah. k = p(t,a,a+2) menumbuhkannya lapis demi lapis.`,
neuronHidup:`- neuronHidup(t,x,y,r,{k,tembak,sudut}) satu sel saraf bercabang yang tumbuh. Pulsa berjalan sendiri dari ujung cabang ke inti lalu ke ekor; atur dengan tembak 0..1. r 340–460.`,
gugusKata:`- gugusKata(t,x,y,r,{k,kumpul,label,n}) awan titik 3D yang berputar. kumpul 0..1 mengubah titik acak menjadi gugus berlabel, misalnya label:['hewan','makanan','kota'] (2–4 kata). r 340–420.`,
tokenKata:`- tokenKata(t,x,y,potongan,{k,pecah,ukuran}) kalimat yang terpecah menjadi kepingan bernomor. potongan = daftar kata atau suku kata, misalnya ['Kucing','ku','tidur']. pecah 0..1 merenggangkan kepingan. Lebar menyesuaikan sendiri.`,
perhatianKata:`- perhatianKata(t,x,y,kata,{k,fokus,bobot,ukuran}) deretan kata dengan busur dari kata fokus ke kata lain; busur tebal = hubungan kuat. fokus = nomor kata, bobot = daftar 0..1. Maksimum 5 kata pendek.`,
barPeluang:`- barPeluang(t,x,y,w,[['tidur',.72],['makan',.18]],{k}) bilah peluang tiap jawaban, yang tertinggi berwarna lain. w 760–900, 2–5 baris.`,
ponselApung:`- ponselApung(t,x,y,z,{k,layar,layar2,ganti,maju,maju2,putarY,putarX,warna}) ponsel tebal yang melayang dan berputar pelan, pusat di (x,y), tinggi 880 px kali z. layar: 'obrolan','beranda','grafik','peta','musik','belanja'. maju 0..1 menjalankan isi layar. ganti 0..1 menggeser ke layar2, maju2 menjalankannya. putarY derajat (bawaan berayun -26..26; lewat 90 terlihat punggung berwarna).`,
gelembungObrolan:`- gelembungObrolan(t,x,y,teks,{k,sisi,warna,ukuran}) gelembung pesan yang memantul keluar dari ponsel. sisi 'kiri' (putih) atau 'kanan' (jingga). Teks pendek, boleh dua baris dengan \\n.`,
kartuNotif:`- kartuNotif(t,x,y,judul,isi,{k,ikon,warna,z}) kartu pemberitahuan 740×160 yang turun dari atas. ikon sama dengan ikonApung.`,
ikonApung:`- ikonApung(t,x,y,z,{k,jenis,warna}) ikon aplikasi tebal yang berputar pelan. jenis: 'hati','lonceng','obrolan','bintang','kunci','petir','kamera','keranjang','kirim','centang'. z .8–1,3.`,
tombolApung:`- tombolApung(t,x,y,teks,{k,tekan,warna,ukuran}) tombol lonjong tebal. tekan = p(t,a,a+.6,'lurus') menekannya dengan riak.`,
jariTekan:`- jariTekan(t,x,y,z,{k,tekan,sudut}) tangan dengan telunjuk, ujung jari di (x,y). Samakan tekan dengan tombolApung.`,
petakBento:`- petakBento(pola,x,y,w,h,sela) menghitung susunan kotak tidak simetris dan mengembalikan daftar [x,y,w,h]. pola: 'enam','lima','empat','tiga'. Tanpa ukuran, susunan mengisi area di bawah judul. Hitung sekali: const K=petakBento('enam').`,
kotakBento:`- kotakBento(t,...K[i],{k,judul,isi,angka,warna,aksen,buka,maju}) satu kotak fitur. isi = gambar kecil bergerak: 'baterai','grafik','jam','daun','kunci','musik','cincin','saklar','bintang','kirim','air'. angka = teks besar yang menghitung naik, misalnya '48 jam', '4,9', '-30%'. buka 0..1 membesarkan kotak sampai memenuhi area; gambar kotak yang dibuka paling akhir. Mengembalikan [kiri,atas,kanan,bawah].`,
produkBento:`- produkBento(t,x,y,z,{k,jenis,warna,sudut}) produk mengilap untuk ditaruh di atas kotak besar. jenis: 'headphone','botol','jamtangan'. Tinggi sekitar 600 px kali z.`,
tiraiAurora:`- tiraiAurora(t,x,y,w,h,{k,warna,warna2,benih,a}) tirai cahaya aurora; tepi bawah meliuk di sekitar y, berkas naik setinggi h. Tumpuk 2–3 dengan benih dan warna berbeda. w 1000–1500, h 500–800.`,
orbAurora:`- orbAurora(t,x,y,r,{k,warna,warna2,warna3}) bola cahaya dengan warna mengalir di dalamnya. r 160–320.`,
gelombangCahaya:`- gelombangCahaya(t,x,y,w,h,{k,n,warna,warna2}) belasan garis cahaya halus yang bergelombang bersama. h 240–420.`,
cincinCahaya:`- cincinCahaya(t,x,y,r,{k,maju}) cincin gradien berpendar yang berputar. maju 0..1 = panjang lingkaran.`,
debuCahaya:`- debuCahaya(t,{a,n}) debu cahaya yang naik pelan di seluruh layar.`,
cipInti:`- cipInti(t,x,y,z,{k,nyala,buka,tutup,label,sub,putar}) prosesor tebal dilihat miring, pusat di (x,y), lebar sekitar 820 px kali z. nyala 0..1 menghidupkan inti satu per satu. tutup:1 memasang pelat logam berlabel. buka 0..1 mengangkat pelat dan inti sehingga lapisannya terlihat.`,
blokInti:`- blokInti(t,x,y,w,h,{k,nyala,blok}) denah cip dari atas dengan lima blok bernama yang menyala berurutan. blok bawaan ['CPU','GPU','MEMORI','NPU','I/O'].`,
jalurEmas:`- jalurEmas(t,[[x,y],...],{k,tebal,arus}) jalur emas bersiku dengan bantalan di ujung dan elektron yang mengalir. Pakai belokan 45 derajat.`,
waferCip:`- waferCip(t,x,y,r,{k,putar}) piringan silikon berkilau pelangi berisi ratusan cip. r 300–420.`,
meterCip:`- meterCip(t,x,y,r,{k,nilai,angka,label}) alat ukur melingkar. nilai 0..1, angka seperti '5,2 GHz'. r 220–300.`,
garisUtama:`- garisUtama(t,x,y,z,{k,dari,ke,ubah,titik,tebal}) SATU garis tak terputus dari tepi kiri ke tepi kanan yang membentuk gambar di (x,y). Bentuk: 'lurus','kusut','rumah','gunung','cangkir','wajah','bohlam','daun','hati','pohon','perahu','kota','buku','tunas','sepeda','terbit'. ubah 0..1 mengubah bentuk dari menjadi ke, mengalir dari kiri ke kanan. k 0..1 menggambar garis dari kiri. titik 0..1 menaruh titik merah di posisi itu sepanjang garis. Tinggi gambar sekitar 560 px kali z. Mengembalikan posisi titik.`,
titikMerah:`- titikMerah(t,x,y,r,{k,riak}) titik aksen merah yang memantul masuk; riak:1 menambah lingkaran memancar.`});
Object.assign(PANDU,{
'Jaringan Saraf':{peran:'perancang visual penjelas kecerdasan buatan',bahan:'ruang biru malam dengan titik dan garis halus berlapis kedalaman, simpul bercahaya, sinyal yang menjalar, sel saraf bercabang, dan kepingan kata',alat:ALAT_DASAR+',jaringSaraf,neuronHidup,gugusKata,tokenKata,perhatianKata,barPeluang',motif:'',langit:' Ruang biru malam dengan jejaring titik samar yang bergerak pelan, dimulai di bawah judul.',tirai:'sel segi enam menyala dari tengah sampai menutup lalu padam ke tengah',tinta:0,
  awan:'',bidang:BIDANG_N('cahaya berpendar di ruang gelap.','garis cahaya tipis.'),
  rancang:`- Tunjukkan proses: sinyal masuk, diolah, lalu keluar. Satu gagasan per adegan.
- jaringSaraf di x 540, y 1180, w 760, h 980 (lapis tersusun ke bawah).
- tokenKata di y 780–800, perhatianKata di y 1140–1160, barPeluang di y 1580–1600. Boleh ditumpuk dalam satu adegan.
- gugusKata di x 540, y 1180, r 380; neuronHidup di x 540, y 1150, r 430.
- Warna: biru ungu '#7c8cff', merah muda '#ff8fab', toska '#54e0c7'. Teks putih kebiruan.
- Judul di ruang gelap atas.`},
'Ponsel Melayang':{peran:'perancang video peluncuran aplikasi',bahan:'panggung persik satu warna dengan lingkaran besar, ponsel tebal yang berputar melayang, bayangan lembut di lantai, isi layar yang berganti, gelembung pesan, dan ikon tebal',alat:ALAT_DASAR+',ponselApung,gelembungObrolan,kartuNotif,ikonApung,tombolApung,jariTekan',motif:'',langit:' Panggung persik dengan lingkaran terang di tengah dan lantai mulai y 1700.',tirai:'empat layar sudut bulat meluncur naik bergantian lalu terus naik keluar',tinta:0,
  awan:'',bidang:BIDANG_N('licin dan bersih dengan bayangan lembut.','tanpa garis tepi.'),
  rancang:`- ponselApung selalu jadi pusat: x 540, y 1150, z 1–1,12. Bagian antarmuka keluar dari ponsel satu per satu.
- Setiap adegan memakai isi layar berbeda; ganti layar dengan ganti dan maju2.
- gelembungObrolan di x 230 dan 850, y 750–1500, sebagian menimpa ponsel. kartuNotif di y 720.
- tombolApung dan jariTekan di y 1560–1640.
- Pakai layar generik; jangan tiru merek atau aplikasi yang ada.
- Warna: jingga '#ff5a36', biru '#2746c7', putih, cokelat tua '#24160f'. Teks cokelat tua.
- Judul di panggung atas.`},
'Bento Produk':{peran:'perancang halaman peluncuran produk',bahan:'kotak-kotak bersudut bulat yang tidak simetris, satu manfaat per kotak, gambar kecil yang bergerak, angka besar, dan produk mengilap',alat:ALAT_DASAR+',petakBento,kotakBento,produkBento',motif:'',langit:' Kertas abu hangat dengan titik-titik kecil yang bergeser pelan di bawah judul.',tirai:'kotak-kotak bento tumbuh sampai rapat lalu mengecil lagi',tinta:0,
  awan:'',bidang:BIDANG_N('kartu rata bersudut bulat dengan bayangan tipis.','tanpa garis tepi.'),
  rancang:`- Satu gagasan per kotak: judul 1–3 kata dan satu gambar atau satu angka.
- Awali dengan const K=petakBento('enam'); lalu kotakBento(t,...K[0],{...}) selang .2 detik per kotak.
- Untuk menyorot satu manfaat, naikkan buka kotak itu ke 1, tahan, lalu kembalikan ke 0. Gambar kotak itu terakhir.
- Campur warna kotak: kebanyakan putih, satu jingga, satu biru, satu hitam, satu kuning.
- produkBento di atas kotak terbesar, z .5–.7.
- Warna: jingga '#f04e23', biru '#3454d1', kuning '#e3b505', hitam '#17171a', putih. Teks hitam.
- Judul di atas susunan.`},
'Gradien Aurora':{peran:'sutradara video manifesto merek',bahan:'medan warna kabur yang mengalir, tirai aurora, bola cahaya, garis cahaya bergelombang, butiran halus, dan huruf bersih di ruang luas',alat:ALAT_DASAR+',tiraiAurora,orbAurora,gelombangCahaya,cincinCahaya,debuCahaya',motif:'',langit:' Medan warna biru, toska, ungu, dan merah muda yang mengalir pelan di seluruh layar.',tirai:'cahaya aurora naik lembut memenuhi layar lalu memudar dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('cahaya lembut tanpa tepi tegas.','tanpa garis.'),
  rancang:`- Tenang dan luas. Satu kalimat kuat, satu bentuk cahaya per adegan. Tidak ada ikon atau tokoh.
- Teks satu atau dua baris pendek, muncul dan hilang memudar.
- Adegan 1: tiraiAurora 2–3 lapis, tepi bawah y 1300–1600. Adegan 2: orbAurora di x 540, y 1180, r 280–320 dengan gelombangCahaya melintas. Adegan 3: cincinCahaya di y 1180, r 300.
- debuCahaya di semua adegan, a .6.
- Jangan taruh bentuk terang di belakang judul.
- Warna: toska '#58e0c0', ungu '#a98bff', merah muda '#ff9ec4'. Teks putih.
- Judul di atas.`},
'Cip Silikon':{peran:'perancang visual peluncuran prosesor',bahan:'permukaan cip dari dekat dengan jalur emas menyala, blok terukir yang hidup berurutan, prosesor berlapis, wafer berkilau, dan alat ukur',alat:ALAT_DASAR+',cipInti,blokInti,jalurEmas,waferCip,meterCip',motif:'',langit:' Kamera menyusuri permukaan cip menuju cakrawala di y 550; di atasnya gelap untuk judul. Blok menyala bergelombang. Atur dengan nyala 0..1.',tirai:'petak-petak cip menyala berurutan dari pojok atas lalu padam dari pojok bawah',tinta:0,
  awan:'',bidang:BIDANG_N('logam dan emas berkilau di ruang gelap.','garis emas tipis.'),
  rancang:`- Dari besar ke kecil: cip utuh, lapisannya, lalu blok di dalamnya.
- cipInti di x 540, y 1130, z 1–1,1. Mulai tertutup (tutup:1), lalu buka naik ke 1 sambil nyala naik.
- jalurEmas menghubungkan cip ke tepi layar, digambar sebelum cipInti.
- blokInti di x 540, y 1190, 840×840. waferCip di x 540, y 1150, r 380. meterCip di y 1150, r 280.
- Angka harus masuk akal; jangan menyebut merek nyata.
- Warna: emas '#e0a94b', biru '#5f8dff', perak '#8e98ad'. Teks krem.
- Judul di ruang gelap atas.`},
'Garis Tunggal':{peran:'ilustrator garis tunggal',bahan:'kertas putih luas, satu garis hitam yang tidak pernah terputus dan berubah dari benda ke benda, dan satu titik merah',alat:ALAT_DASAR+',garisUtama,titikMerah',motif:'',langit:' Kertas putih bersih dengan bayangan abu yang sangat tipis.',tirai:'satu garis hitam tebal berkelok memenuhi layar lalu terurai kembali dari bawah',tinta:0,
  awan:'',bidang:BIDANG_N('tinta rata di kertas putih.','satu garis hitam.'),
  rancang:`- Hanya boleh ada satu garisUtama per frame, dan garis itu harus selalu ada. Jangan pernah mengangkat garisnya.
- Dalam satu adegan, ubah bentuk 1–2 kali: ubah = p(t,a,a+1,6). Untuk bentuk ketiga, panggil dengan dari = bentuk kedua setelah perubahan pertama selesai.
- Adegan berikutnya melanjutkan dari bentuk terakhir adegan sebelumnya.
- titik bergerak sepanjang garis sebagai tokoh cerita: titik = p(t,a,b).
- Letak: x 540, y 1130, z 1,2–1,4. Tebal 14–18.
- Selain garis dan satu titik merah, biarkan kosong. Jangan tambah ikon, warna, atau bentuk isi.
- Warna: hitam '#101010', merah '#ff4b2b', putih. Teks hitam.
- Judul di atas.`}});
