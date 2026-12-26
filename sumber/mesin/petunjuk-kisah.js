// Enam gaya kisah: peta perjalanan, gotik bulan, arsip dokumenter, mimpi surealis, koboi berdebu, senja synthwave. Dokumen alat dan rancangannya
Object.assign(DOK_RUPA,{
rute:`- rute(t,titik,{k,warna,ikon,bulat,tebal,akhir}) rute putus-putus merah yang tergambar di peta. titik = [[x,y],...] dalam koordinat peta (sama dengan pusat kamera langit). k 0..1 = panjang yang sudah tergambar, pakai p(t,a,b,'lurus'). ikon: 'kapal','pesawat','mobil' di ujung rute selama masih jalan. bulat:1 = rute titik-titik bulat. Saat k penuh, ujungnya diberi tanda X. Mengembalikan posisi layar ujung rute.`,
pin:`- pin(t,x,y,{k,warna}) paku penanda peta jatuh memantul ke (x,y) koordinat peta dengan riak. Mengembalikan posisi layar di atas kepala pin untuk teks label.`,
prangko:`- prangko(t,x,y,z,{k,gambar,warna,nilai,cap,sudut}) prangko bergerigi di posisi layar. gambar: 'gunung','kapal','candi','kelapa','burung'. nilai = angka kecil di pojok. cap:1 = cap pos bulat dan garis gelombang tercetak di akhir k.`,
fotoTempel:`- fotoTempel(t,x,y,z,{k,isi,keterangan,sudut}) foto berbingkai putih yang ditempel selotip, posisi layar. isi: 'pantai','gunung','kota'. keterangan = tulisan tangan pendek di bawah foto.`,
kompas:`- kompas(t,x,y,r,{k,arah,warna}) mawar angin kompas yang berputar lalu berhenti di arah (derajat). Posisi layar, r 110–170.`,
kastel:`- kastel(t,x,y,z,{k,menara,lampu,warna}) siluet kastel gotik bermenara runcing dengan jendela lengkung menyala, kaki di (x,y), tinggi sekitar 1060 px kali z. menara 1–5. lampu 0..1. Mengembalikan puncak menara.`,
gagak:`- gagak(t,x,y,z,{k,pose,arah,warna}) gagak hitam. pose 'terbang' (sayap mengepak) atau 'hinggap'. Geser x dengan mix(..,..,p(t,a,b,'lurus')) supaya terbang melintas. arah 1 ke kanan.`,
pohonMati:`- pohonMati(t,x,y,z,{k,bibit,angin,warna}) pohon gundul bercabang bengkok, kaki di (x,y), tinggi sekitar 1000 px kali z. bibit mengubah bentuk cabang.`,
halimun:`- halimun(t,{a,y,tebal}) kabut dingin bergulung di depan benda, dari y ke bawah. a 0..1. Panggil sesudah benda, sebelum teks.`,
dokumen:`- dokumen(t,x,y,z,{k,judul,baris,sensor,coret,klip,jenis,sudut}) lembar arsip berketik, posisi layar, 600×780 kali z. judul = kepala surat pendek. baris = jumlah baris ketik. sensor = jumlah bilah hitam sensor; coret 0..1 menebalkannya satu per satu, pakai p(t,a,a+1.6). klip:1 = penjepit kertas. jenis: 'ketik' atau 'surat' (berkop).`,
fotoArsip:`- fotoArsip(t,x,y,z,{k,isi,keterangan,sudut}) foto hitam putih lama dengan sudut foto hitam, posisi layar. isi: 'tokoh','gedung','kerumunan','jalan'. keterangan = teks kecil di bawah.`,
stempel:`- stempel(t,x,y,teks,{k,warna,ukuran,sudut}) cap karet merah menghantam kertas lalu bergetar, tinta sedikit pudar. teks 1–2 kata, misalnya 'RAHASIA' atau 'ASLI'. k = p(t,a,a+.6).`,
tandai:`- tandai(t,x,y,w,{k,jenis,warna,tebal}) coretan spidol merah yang tergambar. jenis: 'garis' (garis bawah) atau 'lingkar' (lingkaran tangan) selebar w. k = p(t,a,a+.8).`,
pintu:`- pintu(t,x,y,z,{k,buka,isi,warna,bayang}) pintu berdiri sendiri di tengah padang, kaki di (x,y), tinggi 560 px kali z, dengan bayangan panjang. buka 0..1 membuka daun pintu dan memperlihatkan isi: 'malam','laut','awan','terang'. Mengembalikan puncak pintu.`,
tangga:`- tangga(t,x,y,z,{k,anak,arah,naik,warna}) tangga melayang yang anak tangganya naik tanpa henti, kaki tengah di (x,y). anak 8–16. arah 1 naik ke kanan.`,
melayang:`- melayang(t,x,y,z,{k,jenis,ayun,lantai}) benda melayang dan mengambang pelan dengan bayang di lantai. jenis: 'apel','jam' (jam meleleh),'batu' (batu berpohon),'ikan','payung','topi'. lantai = y lantai untuk bayangan, baku 1650; lantai:false tanpa bayangan.`,
arkade:`- arkade(t,x,y,z,{k,n,warna,bayang}) dinding berlengkung gaya alun-alun sunyi dengan bayangan panjang, kaki di (x,y). n = jumlah lengkung 1–7.`,
koboi:`- koboi(t,x,y,z,{k,pose,arah,tarik,warna,syal}) siluet koboi bertopi lebar, kaki di (x,y), tinggi sekitar 880 px kali z. pose: 'berdiri','jalan','tarik'. tarik 0..1 = tangan mencabut pistol, pakai p(t,a,a+.35,'lurus') untuk tarikan kilat. arah 1 menghadap kanan. Mengembalikan puncak topi.`,
kaktus:`- kaktus(t,x,y,z,{k,lengan,warna}) kaktus saguaro, kaki di (x,y), tinggi sekitar 620 px kali z. lengan 0–3.`,
poster:`- poster(t,x,y,z,{k,judul,isi,nama,hadiah,sudut}) poster DICARI berkertas tua dengan huruf kayu, posisi layar, 520×740 kali z. judul baku 'DICARI'. isi: 'koboi','kuda','kantong'. nama dan hadiah = teks pendek.`,
rumputGuling:`- rumputGuling(t,x,y,z,{k,warna}) gulungan rumput kering yang berguling dan memantul. Geser x dengan mix(-200,1300,p(t,a,b,'lurus')); putarannya mengikuti x. y = tanah.`,
debu:`- debu(t,{a,y}) debu gurun tertiup angin di depan benda, dari y ke bawah. Panggil sesudah benda, sebelum teks.`,
mobilRetro:`- mobilRetro(t,x,y,z,{k,warna,lampu,plat}) mobil sport tahun 80-an tampak belakang dengan lampu belakang menyala dan garis neon, roda di y.`,
palem:`- palem(t,x,y,z,{k,arah,angin,warna,neon}) siluet pohon palem bergaris neon, kaki di (x,y), tinggi sekitar 1100 px kali z.`,
bentukNeon:`- bentukNeon(t,x,y,z,{k,jenis,warna,putar}) bentuk neon berpendar yang berkedip saat menyala. jenis: 'segitiga','lingkar','kotak','berlian','petir'. putar = sudut derajat, baku t*15.`});
Object.assign(PANDU,{
'Peta Perjalanan':{peran:'kartografer jurnal perjalanan',bahan:'peta kertas tua bernoda dengan garis pantai bertinta, laut hijau kebiruan, rute putus-putus merah, paku penanda, prangko, cap pos, dan foto yang ditempel selotip',alat:ALAT_DASAR+',rute,pin,prangko,fotoTempel,kompas',motif:'',langit:' Peta kertas tua selebar dunia: daratan krem, laut hijau kebiruan, garis pantai bertinta, kisi lintang samar, lipatan kertas. Kamera menyorot bagian peta lewat langit({t,pusat:[x,y],zoom}).',tirai:'peta terlipat empat masuk bilah demi bilah, lalu terbuka lagi',tinta:0,
  awan:'',bidang:BIDANG_N('tinta cetak di atas kertas peta, tepi agak meresap.','garis tinta coklat tua.'),
  rancang:`- Kamera mengikuti pengelana. Tiap draw: const c=[x,y] titik peta, lalu langit({t,pusat:c,zoom}). zoom .8–1,3; geser pusat pelan dengan mix(...,p(t,a,b)).
- Titik peta bebas, misalnya x -800..1900, y 0..2400. rute dan pin memakai koordinat peta; prangko, fotoTempel, kompas memakai posisi layar.
- Tiap adegan satu rute baru: rute(t,[[x,y],...],{k:p(t,a,a+5,'lurus'),ikon:'kapal'}); pusat kamera mengejar ujung rute. pin di tiap kota sesudah rute sampai.
- Sesudah rute: 1 prangko atau 1 fotoTempel di bawah (y 1350–1700), miring sedikit, dengan cap pos.
- Warna: merah '#b23a2e', hijau laut '#3f6b6b', coklat '#8a6b3d'. Teks '#3a2b1a'.
- Judul di atas. Rute dan pin jangan lewat y 190–470.`},
'Gotik Bulan':{peran:'sutradara film gotik',bahan:'bulan purnama raksasa berkawah, langit biru dingin berbintang, kabut berlapis, siluet kastel runcing, pohon gundul, dan gagak',alat:ALAT_DASAR+',kastel,gagak,pohonMati,halimun',motif:'',langit:' Langit biru malam dingin dengan bintang, bulan purnama raksasa berhalo di tengah dan pita kabut yang merayap pelan di bawahnya.',tirai:'kabut bergulung menelan layar, lalu menipis',tinta:0,
  awan:'',bidang:BIDANG_N('siluet hitam kebiruan, tepi disinari cahaya bulan; jendela kuning hangat.','tepi cahaya bulan.'),
  rancang:`- Sunyi lalu mengejutkan. Gerak lambat, lalu diam mendadak.
- Urutan gambar: langit, kastel atau pohonMati, gagak, halimun, teks.
- Bulan selalu di tengah (cy .43). Siluet berdiri di depan bulan: kastel kaki y 1700–1800 z .9–1,1, atau pohonMati di sisi x 200 atau 880.
- Jendela kastel menyala lewat lampu = p(t,a,a+2). Gagak terbang melintas sekali per adegan, atau hinggap di cabang.
- halimun di tiap adegan, a .6–.9, y 1400–1600.
- Warna: biru es '#aebbe0', ungu '#7a5c99', kuning pucat '#e3e7c9'. Teks '#e7ebf5'.
- Judul di atas bulan; puncak kastel di bawah y 520.`},
'Arsip Dokumenter':{peran:'penyunting film dokumenter sejarah',bahan:'kertas arsip pudar berserat, lembar berketik, bilah sensor hitam, foto hitam putih bersudut, cap merah, coretan spidol, dan cap tanggal',alat:ALAT_DASAR+',dokumen,fotoArsip,stempel,tandai',motif:'',langit:' Meja arsip berkertas abu kecoklatan dengan serat, bekas cangkir, dan butir film; hanya merah yang tetap jenuh.',tirai:'map arsip bertab meluncur menutup dari kanan, lalu terus ke kiri',tinta:0,
  awan:'',bidang:BIDANG_N('kertas pudar dan tinta ketik; warna lain dipudarkan, merah tetap.','garis tinta tua.'),
  rancang:`- Tenang dan serius, seperti kamera menyusuri arsip.
- Tiap adegan satu dokumen atau satu fotoArsip besar di y 1050–1250, z 1–1,2, masuk pelan dengan k = p(t,a,a+1,2).
- Sensor menebal satu per satu dengan coret = p(t,a,a+1.6). Sesudahnya satu stempel menghantam, lalu tandai lingkar atau garis di bagian penting.
- Tahun atau tanggal ditulis dengan teks(...,{label:1}) 56–72 px di samping dokumen.
- Warna: merah tua '#7c2d26', hijau arsip '#4d5b4f', emas '#a08553'. Teks '#23211d'.
- Judul di atas. Puncak dokumen di bawah y 520.`},
'Mimpi Surealis':{peran:'pelukis surealis',bahan:'langit dicat dari peach ke biru, padang luas dengan papan catur memudar, bayangan panjang, pintu berdiri sendiri, tangga tanpa ujung, dan benda melayang',alat:ALAT_DASAR+',pintu,tangga,melayang,arkade',motif:'',langit:' Langit cat minyak dari biru ke peach dengan awan bergaris kuas, dan padang krem berpapan catur samar mulai y 1270.',tirai:'bingkai di dalam bingkai tumbuh dari tengah, lalu terbuka dari tengah',tinta:0,
  awan:'',bidang:BIDANG_N('cat minyak halus bergaris kuas, sisi gelap kebiruan.','garis cat gelap.'),
  rancang:`- Pelan dan ganjil. Skala berubah, benda berubah wujud.
- Lantai padang mulai y 1270. Benda berdiri di lantai dengan kaki y 1400–1750; bayangannya jatuh panjang ke kanan atas.
- Tiap adegan satu benda utama: pintu yang perlahan terbuka (buka = p(t,a,a+3)), atau tangga yang naik terus, atau arkade di kejauhan.
- 1–3 benda melayang di y 650–1100, z .5–1, dengan bayangan di lantai. Ganti jenis benda antaradegan.
- Ukuran berubah: z = mix(.6,1.1,p(t,a,b)).
- Warna: coral '#d66b6b', biru '#3f4e7a', krem '#f6e7cb'. Teks '#2a2444'.
- Judul di langit atas.`},
'Koboi Berdebu':{peran:'sutradara film koboi',bahan:'langit jingga terik, matahari pucat raksasa, mesa bertop datar, gurun berdebu, siluet koboi, kaktus, poster DICARI, dan rumput guling',alat:ALAT_DASAR+',koboi,kaktus,poster,rumputGuling,debu',motif:'',langit:' Langit jingga yang memudar ke kuning, matahari pucat raksasa di cakrawala, deret mesa bertop datar, gurun berdebu mulai y 1340, dan fatamorgana.',tirai:'badai debu menyapu dari kiri, lalu pergi ke kanan',tinta:0,
  awan:'',bidang:BIDANG_N('cat pudar terbakar matahari, bergaris kayu, tepi tinta coklat tua.','garis tinta coklat tua.'),
  rancang:`- Tegang lalu kilat. Zoom pelan, lalu tarikan pistol cepat.
- Tanah mulai y 1340. Koboi kaki y 1600–1750, z .9–1,1, siluet di depan matahari. Duel: dua koboi saling berhadapan di x 260 dan 820.
- Tarikan kilat: tarik = p(t,a,a+.35,'lurus') sesudah 3–4 detik diam.
- Satu rumputGuling melintas tiap adegan. kaktus di sisi layar. poster di adegan tengah, y 1050, z 1.
- debu di semua adegan, a .5–.8.
- Warna: merah karat '#a23b1e', coklat '#5c3321', krem '#f7e3b5'. Teks '#2d1a12'.
- Judul di langit atas; topi koboi di bawah y 520.`},
'Senja Synthwave':{peran:'sutradara video musik tahun 80-an',bahan:'matahari bergaris jingga ke magenta, kisi neon perspektif yang mengalir, gunung bergaris cyan, palem siluet bergaris neon, mobil sport, dan huruf neon yang berkedip',alat:ALAT_DASAR+',mobilRetro,palem,bentukNeon',motif:'',langit:' Langit ungu tua berbintang, matahari bergaris raksasa di cakrawala, gunung bergaris cyan, dan lantai kisi magenta yang terus mengalir ke depan mulai y 1190.',tirai:'pita neon mendatar meluncur bergantian dari kiri dan kanan',tinta:0,
  awan:'',bidang:BIDANG_N('neon berpendar: tepi terang, isi gelap.','garis neon.'),
  rancang:`- Meluncur tanpa henti. Kisi lantai sudah bergerak sendiri.
- Cakrawala di y 1190; matahari di tengah (cy .55). Benda berdiri di lantai kisi dengan kaki y 1500–1800.
- Adegan dengan mobil: mobilRetro di x 540, y 1720, z 1, melaju di tengah kisi.
- palem di sisi x 120 dan 960, z .9–1,1, arah saling berhadapan.
- 1–2 bentukNeon di langit, y 640–900, z .5–.9, menyala dengan k = p(t,a,a+.8).
- Teks juga neon dan berkedip saat muncul.
- Warna: magenta '#ff3cac', cyan '#2bd2ff', jingga '#ffb347'. Teks '#ffe9ff'.
- Judul di langit atas.`}});
