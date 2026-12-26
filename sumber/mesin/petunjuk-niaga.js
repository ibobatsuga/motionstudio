// Enam gaya jualan: komponen terurai, obral kilat, katalog elegan, kartu testimoni, properti mewah, sebelum sesudah. Dokumen alat dan rancangannya
Object.assign(DOK_RUPA,{
uraiProduk:`- uraiProduk(t,x,y,z,{k,jenis,urai,sorot,kuat,sudut,panjang}) produk logam yang terpisah menjadi bagian di sepanjang satu sumbu. jenis: 'earphone' (8 bagian), 'jam' (6), 'lensa' (6), 'kipas' (6). urai 0 = produk utuh, 1 = terurai penuh. sorot = nomor bagian dari bawah yang tetap terang, kuat 0..1 menguatkan sorotannya. Mengembalikan daftar [x,y,nama] tiap bagian untuk garisTunjuk.`,
rakitPC:`- rakitPC(t,x,y,z,{k,pasang}) komputer dirakit di atas alas: papan induk, prosesor, memori, pendingin, lalu kartu grafis turun satu per satu. pasang = p(t,a,a+5,'lurus'). Mengembalikan daftar [x,y,nama] dengan urutan yang sama.`,
garisTunjuk:`- garisTunjuk(t,[x,y],[x2,y2],teks,{k,sub,warna,ukuran}) titik berdenyut di bagian, garis bersiku, lalu nama dan keterangan pendek. Ambil titik awal dari hasil uraiProduk atau rakitPC, misalnya A[3].`,
ukurGaris:`- ukurGaris(t,[x,y],[x2,y2],teks,{k,warna}) garis ukuran dengan panah di dua ujung, misalnya '42 mm'.`,
bautPutar:`- bautPutar(t,x,y,z,{k,warna}) baut yang turun sambil berputar masuk.`,
angkaDiskon:`- angkaDiskon(t,x,y,teks,{k,ukuran,warna,sudut,lebar}) angka tebal timbul yang menghantam layar, misalnya '70%'. ukuran 200–430. k singkat: p(t,a,a+.6).`,
ledakanBintang:`- ledakanBintang(t,x,y,r,{k,teks,warna,warna2,n,sudut}) lencana bergerigi yang berputar pelan. teks boleh dua baris dengan \\n, atau ' ' untuk alas kosong di belakang angkaDiskon. r 170–400.`,
hargaCoret:`- hargaCoret(t,x,y,lama,baru,{k,coret,maju,ukuran,ukuranBaru}) harga lama dicoret spidol, lalu harga baru menghantam di bawahnya. coret 0..1, maju 0..1.`,
hitungMundur:`- hitungMundur(t,x,y,{k,sisa,z}) jam papan balik JAM, MENIT, DETIK yang berjalan sendiri. sisa = detik di awal video, misalnya 7532.`,
tasBelanja:`- tasBelanja(t,x,y,z,{k,isi,warna,teks}) tas belanja besar. isi 0..1 menyemburkan lima barang ke atas. teks di lingkaran, bawaan '%'.`,
pitaObral:`- pitaObral(t,y,teks,{k,sudut,warna,tinggi,arah}) pita miring selebar layar dengan teks yang berjalan. sudut -8..8.`,
kuponSobek:`- kuponSobek(t,x,y,{k,teks,sub,kode,sobek,warna,z}) kupon dengan potongan berkode. sobek 0..1 merobek dan menjatuhkan potongannya.`,
pengerasSuara:`- pengerasSuara(t,x,y,z,{k,bunyi,sudut,warna}) pengeras suara yang bergetar dengan gelombang bunyi.`,
tasKulit:`- tasKulit(t,x,y,z,{k,jenis,warna,nama}) tas kulit dengan jahitan dan logam emas. jenis: 'tote','bahu','kotak'. Dasarnya sekitar 395 px kali z di bawah y.`,
botolParfum:`- botolParfum(t,x,y,z,{k,jenis,warna,nama,sub,semprot}) botol kaca dengan cairan bergerak. jenis: 'kotak','bulat'. semprot 0..1 mengeluarkan kabut ke kiri.`,
kainSutra:`- kainSutra(t,x,y,w,h,{k,warna}) kain sutra mengilap yang mengalir dan terbentang dari kiri. w 1300–1400, h 300–420. Gambar sebelum produknya.`,
alasPamer:`- alasPamer(t,x,y,w,h,{k,jenis,warna}) alas pajang batu. jenis: 'silinder','undak' (dua tingkat), 'lengkung' (ceruk di belakang produk, h 900–980). Untuk sepatu pakai w 800 ke atas.`,
labelKatalog:`- labelKatalog(t,x,y,nama,keterangan,{k,r,ukuran}) nama produk, garis tipis, dan keterangan. r: 'tengah','kiri','kanan'.`,
sepatuHak:`- sepatuHak(t,x,y,z,{k,warna}) sepatu hak kulit dari samping, lebar sekitar 640 px kali z.`,
rantingVas:`- rantingVas(t,x,y,z,{k,warna}) vas dengan ranting kering yang tumbuh dan bergoyang.`,
potretOrang:`- potretOrang(t,x,y,r,{k,jenis}) potret bulat yang berkedip dan tersenyum. jenis: 'ibu','bapak','gadis','pemuda','nenek','koki','teknisi'. r 90–200.`,
barisBintang:`- barisBintang(t,x,y,nilai,{k,besar}) lima bintang yang terisi berurutan. nilai 0..5, boleh pecahan.`,
kartuUlasan:`- kartuUlasan(t,x,y,w,kutipan,{k,maju,nama,peran,orang,bintang,warna,ukuran,sudut}) kartu kutipan besar; kata muncul satu per satu mengikuti maju. orang sama dengan jenis potretOrang. warna '#ffffff' atau '#1c7c63'. Tinggi menyesuaikan sendiri. Kutipan paling banyak 14 kata.`,
tumpukKartu:`- tumpukKartu(t,x,y,[[kutipan,nama,orang,peran],...],{k,maju,ukuran}) tumpukan kartu yang dikocok. maju dihitung per kartu: 1 = kartu pertama sudah pindah ke belakang, 2 = kartu kedua. Contoh maju:p(t,12.6,13.6)+p(t,15.8,16.8).`,
nilaiUlasan:`- nilaiUlasan(t,x,y,{k,nilai,ulasan,sebaran}) papan nilai: angka besar, bintang, dan bilah tiap bintang. Kartu 900×500.`,
deretPotret:`- deretPotret(t,x,y,{k,orang,tambah,r}) deretan potret bertumpuk, ditutup lingkaran seperti '+2rb'.`,
bendaJasa:`- bendaJasa(t,x,y,z,{k,jenis}) gambar jasa atau barang yang diulas. jenis: 'katering','ac','paket','kopi'.`,
rumahMewah:`- rumahMewah(t,x,y,z,{k,jenis,nyala,kolam}) bangunan dengan pantulan di kolam. jenis: 'modern','villa','menara'. k 0..1 menggambar garis emas naik lalu mengisi bangunan (turunkan ke 0 untuk menghapusnya). nyala 0..1 menyalakan jendela satu per satu. menara pakai z .8–.92.`,
palemSenja:`- palemSenja(t,x,y,z,{k}) siluet palem yang tumbuh dan bergoyang.`,
denahRumah:`- denahRumah(t,x,y,w,{k,ruang,sorot,perbesar}) denah yang tergambar garis demi garis. sorot = nomor ruang, perbesar 0..1 mendekat ke ruang itu. Ruang bawaan: 0 ruang tamu, 1 dapur, 2 kamar utama, 3 mandi, 4 kamar anak, 5 teras. ruang sendiri: [[nama,x,y,lebar,tinggi],...] dengan nilai 0..1.`,
lokasiSekitar:`- lokasiSekitar(t,x,y,r,{k,tempat}) rumah di tengah dengan garis ke tempat sekitar. tempat = [['Stasiun','5 menit'],...], 3–5 tempat. r 400–440.`,
kunciEmas:`- kunciEmas(t,x,y,z,{k,putar}) kunci emas dengan gantungan kulit, tinggi sekitar 800 px kali z.`,
bingkaiEmas:`- bingkaiEmas(t,x,y,w,h,{k}) bingkai garis emas tipis yang tergambar dari tengah bawah dan atas.`,
rincianProperti:`- rincianProperti(t,x,y,[['4','kamar'],['240 m²','luas']],{k}) deretan angka besar dengan satuan, 2–4 kolom.`,
geserBanding:`- geserBanding(t,x,y,w,h,{k,batas,isi,kiri,kanan}) satu gambar dalam dua keadaan: kusam di kiri garis, cerah di kanan. batas 1 = semua sebelum, 0 = semua sesudah. isi: 'sofa','dapur','taman','sepatu','meja'. kiri dan kanan mengganti tulisan label.`,
lensaBanding:`- lensaBanding(t,x,y,w,h,{k,isi,lensa,lx,ly,lr}) gambar kusam dengan kaca pembesar yang memperlihatkan hasil cerah. Kaca bergerak sendiri; lx, ly menetapkan posisinya dari tengah gambar.`,
kilauBersih:`- kilauBersih(t,x,y,w,h,{k,n}) kilau bintang di atas hasil yang sudah bersih.`,
alatBersih:`- alatBersih(t,x,y,z,{k,jenis,aktif,sudut}) alat kerja yang bergerak. jenis: 'semprot','vakum','kuas','sikat'. z .5–.8.`,
angkaBanding:`- angkaBanding(t,x,y,[6,'6 jam'],[2,'2 jam'],{k,kiri,kanan,w}) dua bilah sebelum dan sesudah dengan nilai dan tulisannya. Kartu 880×430.`,
daftarBeres:`- daftarBeres(t,x,y,['Noda hilang','Kering cepat'],{k,beres,w}) daftar masalah; tanda silang berbalik menjadi centang mengikuti beres 0..1. 2–5 baris, tiap baris 144 px, terpusat di y.`});
Object.assign(PANDU,{
'Komponen Terurai':{peran:'perancang animasi teknis produk',bahan:'studio kelabu gelap dengan cincin ukur, bagian logam bubutan yang berkilau, sumbu jingga putus-putus, dan garis penunjuk yang rapi',alat:ALAT_DASAR+',uraiProduk,rakitPC,garisTunjuk,ukurGaris,bautPutar',motif:'',langit:' Studio kelabu gelap dengan cincin ukur yang berputar pelan di bawah judul.',tirai:'delapan bilah baja menutup seperti diafragma lalu membuka dari tengah',tinta:0,
  awan:'',bidang:BIDANG_N('logam bubutan mengilap dengan kilau yang ikut berputar.','garis tipis putih dan jingga.'),
  rancang:`- Ceritanya selalu: produk utuh, terurai di satu sumbu, tiap bagian diberi nama, lalu menyatu lagi.
- uraiProduk di x 470–540, y 1160–1190, z 1. Simpan hasilnya: const A=uraiProduk(...), lalu garisTunjuk(t,A[5],[760,900],...).
- Nama bagian di sisi kanan x 760, y 650–1430, berjarak minimal 200 px. Paling banyak 4 nama per adegan.
- rakitPC di x 500, y 1240, z 1.
- Urutan bagian earphone: 0 rumah, 1 sirkuit, 2 baterai, 3 magnet, 4 kumparan, 5 membran, 6 jaring, 7 bantalan. Jam: 0 tutup, 1 baterai, 2 roda gigi, 3 muka, 4 kaca, 5 bingkai.
- Warna: jingga '#ff6a3d', biru baja '#9fb4c7', kuning '#f2c14e'. Teks putih.
- Judul di ruang gelap atas.`},
'Obral Kilat':{peran:'perancang video promo toko',bahan:'latar kuning menyala dengan sinar berputar dan titik cetak, angka timbul raksasa, lencana bergerigi, pita miring berjalan, dan pinggiran belang',alat:ALAT_DASAR+',angkaDiskon,ledakanBintang,hargaCoret,hitungMundur,tasBelanja,pitaObral,kuponSobek,pengerasSuara',motif:'',langit:' Latar kuning dengan sinar yang berputar pelan mulai di bawah judul.',tirai:'pita diagonal tebal menyapu berselang arah lalu pergi dari bawah ke atas',tinta:0,
  awan:'',bidang:BIDANG_N('rata dan panas dengan bayangan tebal.','garis tepi putih dan hitam tebal.'),
  rancang:`- Satu angka raksasa per adegan. Semua masuk cepat, .5–.8 detik, dengan hantaman.
- ledakanBintang teks ' ' r 400 di belakang angkaDiskon di x 540, y 1130.
- hargaCoret di y 800; sisakan y 1300 ke bawah untuk pengerasSuara dan lencana kecil.
- hitungMundur di x 540, y 1110. tasBelanja di x 540, y 1330, z 1,1.
- pitaObral di y 760 atau y 1770, jangan menyentuh judul.
- Pakai harga dan persen dari topik. Jika topik tidak menyebut angka, tulis ajakan tanpa angka.
- Warna: merah '#e4002b', hitam '#1a1200', putih. Teks hitam.
- Judul pendek di ruang kuning atas.`},
'Katalog Elegan':{peran:'pengarah seni katalog mode',bahan:'dinding krem dengan cahaya jendela dan bayangan daun, satu produk per layar di atas alas batu, kain sutra, logam emas kecil, dan garis setipis rambut',alat:ALAT_DASAR+',tasKulit,botolParfum,sepatuHak,alasPamer,kainSutra,rantingVas,labelKatalog',motif:'',langit:' Dinding krem dengan cahaya jendela miring dan bayangan daun yang bergoyang di bawah judul.',tirai:'lembar katalog tinggi meluncur berselang lalu terangkat ke atas',tinta:0,
  awan:'',bidang:BIDANG_N('halus dengan bayangan lembut.','garis tipis cokelat.'),
  rancang:`- Satu produk per layar, banyak ruang kosong. Gerak lambat, 1–1,8 detik, tanpa pantulan.
- alasPamer silinder di x 540, y 1480, w 660, h 240, lalu tasKulit di y 1026, z .98.
- Parfum: alasPamer 'lengkung' di y 1050, w 580, h 960, lalu kainSutra di y 1440, lalu botolParfum di y 1050, z .92.
- Sepatu: alasPamer 'undak' di y 1450, w 840, h 300, lalu sepatuHak di x 520, y 1112.
- labelKatalog di x 540, y 1760.
- Pakai nama merek karangan sendiri; jangan tiru merek yang ada.
- Warna: cokelat '#8c6a4f', pasir '#b59a7c', hitam cokelat '#241c17', marun '#5e2f2a'. Teks '#241c17'.
- Judul di dinding atas.`},
'Kartu Testimoni':{peran:'perancang video ulasan pelanggan',bahan:'latar mint tenang dengan bentuk lembut yang mengambang, kartu kutipan besar, potret pelanggan yang tersenyum, dan bintang kuning',alat:ALAT_DASAR+',kartuUlasan,tumpukKartu,potretOrang,barisBintang,nilaiUlasan,deretPotret,bendaJasa',motif:'',langit:' Latar mint dengan bentuk lembut yang bergerak pelan.',tirai:'empat kartu besar bertanda kutip terbang menutup lalu pergi satu per satu',tinta:0,
  awan:'',bidang:BIDANG_N('kartu rata bersudut bulat dengan bayangan lembut.','tanpa garis tepi.'),
  rancang:`- Satu kutipan per kartu, bahasa sehari-hari, 4–14 kata. Beri waktu baca minimal 2,5 detik.
- bendaJasa di y 790, z .72, lalu kartuUlasan di x 540, y 1340, w 900.
- Atau potretOrang di y 800, r 190; barisBintang di y 1090; kartuUlasan di y 1440 tanpa nama.
- tumpukKartu di x 540, y 1200, 2–4 kartu; tiap kocokan 1 detik.
- nilaiUlasan di y 900, deretPotret di y 1350.
- Nama, kutipan, dan angka hanya contoh ilustrasi, kecuali topik memberi yang asli.
- Warna: hijau '#1c7c63', kuning '#ffb627', putih. Teks hijau tua '#12312a'.
- Judul di ruang mint atas.`},
'Properti Mewah':{peran:'pengarah video properti',bahan:'langit senja dengan bukit berlampu, bangunan bergaris emas yang jendelanya menyala, pantulan di air, denah gelap, dan bingkai emas tipis',alat:ALAT_DASAR+',rumahMewah,palemSenja,denahRumah,lokasiSekitar,rincianProperti,kunciEmas,bingkaiEmas',motif:'',langit:' Langit senja dengan bukit, lampu kota, dan air mulai y 1560.',tirai:'menara berjendela tumbuh sampai rapat lalu terangkat ke atas',tinta:0,
  awan:'',bidang:BIDANG_N('malam yang hangat dengan cahaya emas.','garis emas tipis.'),
  rancang:`- Urutan: bangunan tergambar naik, lampu menyala, denah, lokasi, lalu kunci.
- rumahMewah di x 540, y 1290, z 1: k 2–3 detik, nyala menyusul 2 detik. palemSenja di x 110 dan 985, y 1180–1230, digambar sebelum rumah.
- rincianProperti di y 800 di atas rumah, paling banyak 3 kolom.
- denahRumah di x 540, y 1180, w 900. lokasiSekitar di x 540, y 1150, r 440.
- kunciEmas di x 540, y 1190, z 1,1, sendirian di dalam bingkaiEmas 960×1290.
- Pakai luas, harga, dan jarak dari topik; jangan mengarang janji.
- Warna: emas '#d8b079', biru kabut '#89a3b8'. Teks gading '#f7f1e6'.
- Judul di langit atas.`},
'Sebelum Sesudah':{peran:'perancang video perubahan hasil kerja',bahan:'layar terbagi dua, sisi kiri kelabu kusam dan sisi kanan cerah, garis putih dengan gagang geser, kaca pembesar, alat kerja, dan centang hijau',alat:ALAT_DASAR+',geserBanding,lensaBanding,kilauBersih,alatBersih,angkaBanding,daftarBeres',motif:'',langit:' Latar terbagi dua, kelabu di kiri dan terang di kanan, mulai di bawah judul.',tirai:'garis pembanding bergagang menyapu menutup lalu menyapu lagi membuka',tinta:0,
  awan:'',bidang:BIDANG_N('bersih dengan bayangan lembut.','garis putih tebal.'),
  rancang:`- Sisi sebelum selalu di kiri dan kusam, sisi sesudah selalu di kanan dan cerah.
- geserBanding di x 540, y 1110, w 900, h 1040. Goyangkan batas beberapa kali, misalnya .5+.36*Math.sin(t*1.5), lalu sapu ke 0 dan tambah kilauBersih di area yang sama.
- lensaBanding ukuran sama untuk adegan lain.
- alatBersih di x 830, y 1560, z .62, menimpa sudut kanan bawah gambar.
- angkaBanding di y 850, daftarBeres di y 1410 dengan 4 baris.
- Angka hanya dari topik; jika tidak ada, pakai daftarBeres saja.
- Warna: hijau '#2bb673', jingga '#ff7043', kelabu '#9aa5aa'. Teks '#1c2326'.
- Judul di ruang terang atas.`}});
