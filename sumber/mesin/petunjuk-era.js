// Enam gaya era: stiker Y2K, pola Memphis, album polaroid, radio art deco, majalah grunge, terminal hijau. Dokumen alat dan rancangannya
Object.assign(DOK_RUPA,{
stiker:`- stiker(t,x,y,z,{k,jenis,warna,sudut,arah}) stiker mengilap berbingkai putih yang menempel dengan pantulan, lalu melayang pelan. jenis: 'baju','ponsel','bintang','hati','kupu','bunga','petir','cd','kado','senyum'. Ukuran sekitar 280 px kali z: z .8–1,1 untuk hiasan, 2–2,6 untuk benda utama.`,
stikerKata:`- stikerKata(t,x,y,teks,ukuran,{k,warna,sudut}) kata pendek (maksimum 8 huruf) sebagai stiker huruf mengilap berbingkai. ukuran 90–150.`,
kilauPecah:`- kilauPecah(t,x,y,r,{k,n,warna}) letupan bintang kerlip dari (x,y). k = p(t,a,a+.9,'lurus'); hilang sendiri di akhir. Pasangkan dengan stiker yang baru menempel. r 240–460.`,
bentukMemphis:`- bentukMemphis(t,x,y,r,{k,jenis,pola,warna,warna2,putar}) bentuk bergaris tebal dengan bayangan keras yang jatuh berguling dari atas. jenis: 'lingkar','segitiga','kotak','setengah','cincin','silang','tangga'. pola: 'polos','titik','garis','zigzag','papan'. r 70–170.`,
liuk:`- liuk(t,x,y,w,{k,n,tinggi,tebal,warna,jenis,sudut}) garis meliuk yang tergambar dari kiri lalu terus bergelombang. jenis 'tajam' = zigzag. w 300–700.`,
panelMemphis:`- panelMemphis(t,x,y,w,h,{k,pola,warna,warna2,sudut}) kartu putih bergaris tebal dengan kartu berpola di belakangnya. Mengembalikan [kiri,atas,kanan,bawah] untuk menaruh isi.`,
tokohMemphis:`- tokohMemphis(t,x,y,z,{k,pose,ketuk,warna,warna2,pola}) tokoh geometris berkacamata yang berjoget mengikuti ketuk, kaki di (x,y), tinggi sekitar 830 px kali z. pose: 'goyang' atau 'lambai'. Mengembalikan posisi atas kepala.`,
ubinAcak:`- ubinAcak(t,x,y,kolom,baris,ukuran,{k,ketuk}) papan ubin berpola yang terus berbalik dan berganti pola, pusat di (x,y). Contoh 4×5 ubin 190 px.`,
polaroid:`- polaroid(t,x,y,z,{k,isi,keterangan,kembang,sudut,selotip,arah}) foto instan 460×560 kali z yang jatuh ke meja. isi: 'keluarga','warung','gunung','kue','kucing','sepeda'. kembang 0..1 = gambar muncul dari gelap, pakai p(t,a+.4,a+2.4). keterangan = tulisan tangan sampai 14 huruf. selotip:1 menempelkan selotip.`,
kameraInstan:`- kameraInstan(t,x,y,z,{k,keluar,kilat,isi,kembang}) kamera instan krem. kilat = p(t,a,a+.5,'lurus') menyalakan lampu, lalu keluar 0..1 mendorong foto ke bawah, kembang memunculkan gambarnya. z 1–1,3.`,
cangkirKopi:`- cangkirKopi(t,x,y,z,{k}) cangkir kopi dilihat dari atas dengan busa berputar dan uap. z .7–1.`,
catatanTempel:`- catatanTempel(t,x,y,z,{k,teks,warna,sudut}) kertas catatan tempel dengan tulisan tangan satu sampai tiga baris pendek (dipisah \\n).`,
bungaKering:`- bungaKering(t,x,y,z,{k,warna,sudut}) tiga tangkai bunga kering sebagai hiasan meja, tinggi sekitar 560 px kali z.`,
radioDeco:`- radioDeco(t,x,y,z,{k,nyala,frek}) radio kayu berlis emas dengan kisi sinar matahari dan jendela frekuensi menyala, dasar di (x,y), tinggi sekitar 830 px kali z. nyala 0..1, frek 0..1 menggeser jarum. Mengembalikan pusat pengeras suara untuk gelombangRadio.`,
gelombangRadio:`- gelombangRadio(t,x,y,r,{k,n}) busur emas yang memancar ke kiri dan kanan dari (x,y). Panggil sebelum radioDeco. r 400–560.`,
kipasDeco:`- kipasDeco(t,x,y,r,{k,bilah,lebar,warna,sudut}) kipas emas yang mengembang dari tengah, engsel di (x,y). r 200–420. sudut 180 membuatnya menghadap ke bawah.`,
bingkaiDeco:`- bingkaiDeco(t,x,y,w,h,{k}) bingkai emas bertingkat yang tergambar simetris dari tengah atas ke tengah bawah. Mengembalikan [kiri,atas,kanan,bawah] bagian dalam.`,
gedungDeco:`- gedungDeco(t,x,y,z,{k,lampu}) pencakar langit bertingkat yang naik dari tanah, dasar di (x,y), tinggi sekitar 1100 px kali z, jendela berkelip. lampu 0..1.`,
gelasDeco:`- gelasDeco(t,x,y,z,{k,sulang}) dua gelas berisi minuman emas bergelembung. sulang = p(t,a,a+.9,'lurus') membuat keduanya beradu dengan kilau.`,
fotokopi:`- fotokopi(t,x,y,z,{k,isi,sudut}) foto fotokopi kasar bertepi sobek berukuran 570×700 kali z. isi: 'gitaris','mikrofon','mata','amplifier','sepatu'. z .8–1,5.`,
hurufAcak:`- hurufAcak(t,x,y,teks,ukuran,{k,lebar,sudut}) kata dari potongan huruf majalah yang berbeda-beda, muncul satu per satu. Maksimum 10 huruf. ukuran 120–190.`,
coretan:`- coretan(t,x,y,w,{k,jenis,warna,tebal,tinggi,sudut}) coretan spidol yang tergambar cepat. jenis: 'lingkar','silang','garis','panah','mahkota','bintang'.`,
lakban:`- lakban(t,x,y,w,{k,teks,warna,warnaTeks,sudut}) lakban sobek yang tertarik dari kiri, boleh bertulisan pendek.`,
cipratan:`- cipratan(t,x,y,r,{k,warna,benih}) cipratan tinta dengan lelehan. benih mengganti bentuknya. Taruh di belakang foto.`,
terminal:`- terminal(t,x,y,w,h,{k,judul,baris,ketik,huruf}) jendela terminal. baris = daftar teks: yang diawali '$ ' diketik huruf demi huruf dengan irama manusia, yang lain muncul sebagai keluaran ('✓ ' terang, '! ' kuning, '# ' redup). ketik = p(t,a,b,'lurus') memajukan seluruh isi. Teks bergulir jika penuh. huruf 36–47, maksimum sekitar 28 huruf per baris.`,
simpulAscii:`- simpulAscii(t,x,y,teks,{k,aktif,w,huruf}) kotak diagram dari garis teks dengan tulisan di tengah. aktif:1 menyala kuning. Mengembalikan pusatnya.`,
panahAscii:`- panahAscii(t,x1,y1,x2,y2,{k,paket}) garis putus yang mengalir berujung panah. paket = 0..1 posisi kotak data yang lewat, misalnya (t*.6)%1.`,
barAscii:`- barAscii(t,x,y,w,{k,nilai,label,huruf}) bilah kemajuan [####....] dengan persen, pusat di (x,y).`,
alirKode:`- alirKode(t,x,y,w,h,{a,laju,huruf}) daftar angka heksadesimal yang bergulir ke atas, tepinya memudar. a .3–.7.`,
bolaAscii:`- bolaAscii(t,x,y,r,{k,putar,jenis}) bola dunia dari huruf yang berputar dengan cahaya. jenis 'donat' = cincin berputar. r 260–400.`});
Object.assign(PANDU,{
'Stiker Y2K':{peran:'perancang stiker digital awal 2000-an',bahan:'stiker mengilap berbingkai putih dengan kilau pelangi, latar es biru dan merah muda yang mengalir, gelembung bening melayang, dan bintang kerlip',alat:ALAT_DASAR+',stiker,stikerKata,kilauPecah',motif:'',langit:' Latar es biru ke merah muda yang mengalir, dengan gelembung bening naik dan kerlip di bagian tengah dan bawah.',tirai:'gelembung mengilap berbingkai putih membesar sampai menutup lalu mengecil',tinta:0,
  awan:'',bidang:BIDANG_N('mengilap licin dengan pantulan putih.','bingkai putih tebal.'),
  rancang:`- Satu stiker utama besar di tengah: x 540, y 1130, z 2,1–2,5. Hiasan z .8–1,1 di sekelilingnya, menempel bergantian selang .3–.5 detik.
- Setiap stiker utama menempel bersama kilauPecah di titik yang sama.
- stikerKata di y 1560–1640 untuk kata kunci singkat.
- Warna: biru '#5c7cfa', merah muda '#ff6ad5', biru es '#c0f2ff', biru malam '#1d1a4b'. Teks biru malam.
- Judul di latar atas yang polos.`},
'Pola Memphis':{peran:'perancang grafis pola 80-an',bahan:'bentuk geometris bergaris tebal dengan bayangan keras, serpih terazzo yang bergeser, garis liuk dan zigzag, ubin berpola, dan tokoh geometris yang berjoget',alat:ALAT_DASAR+',bentukMemphis,liuk,panelMemphis,tokohMemphis,ubinAcak',motif:'',langit:' Kertas krem dengan serpih terazzo yang bergeser, lingkaran merah muda bertitik, lingkaran bergaris, dan pita zigzag kuning di bawah.',tirai:'enam kolom berpola jatuh bergantian lalu terus turun keluar',tinta:0,
  awan:'',bidang:BIDANG_N('warna rata dengan bayangan hitam keras.','garis hitam 9 px.'),
  rancang:`- Nakal dan berirama. Bentuk jatuh berguling satu per satu, selang .25 detik.
- tokohMemphis di tengah x 540, y 1790, z 1–1,1, atau dua tokoh di x 300 dan 790, z .9.
- ubinAcak 4×5 ukuran 190 di x 540, y 1190.
- Campur pola: titik, garis, zigzag, papan. Jangan dua bentuk bersebelahan dengan pola sama.
- Warna: merah muda '#ff4f81', toska '#00b8a9', kuning '#ffd23f', hitam '#17171c'. Teks hitam.
- Judul di krem atas.`},
'Album Polaroid':{peran:'penata album foto keluarga',bahan:'meja kayu hangat dengan cahaya jendela yang bergeser, foto instan yang jatuh dan perlahan muncul gambarnya, selotip, tulisan tangan, catatan tempel, kopi, dan bunga kering',alat:ALAT_DASAR+',polaroid,kameraInstan,cangkirKopi,catatanTempel,bungaKering',motif:'',langit:' Meja kayu dilihat dari atas. Geser kamera dengan langit({t,geser:t*10}) dan geser semua benda dengan jarak yang sama: x - t*10.',tirai:'foto-foto instan besar jatuh menutup meja lalu terangkat satu per satu',tinta:0,
  awan:'',bidang:BIDANG_N('kertas foto dengan bayangan lembut di meja.','tepi rata.'),
  rancang:`- Hangat dan pelan. Kamera terus bergeser di atas meja: simpan const g=(t-awalAdegan)*10, lalu langit({t,geser:g}) dan x - g untuk semua benda.
- Foto jatuh satu per satu selang 1,5–2 detik, gambarnya muncul selama 2 detik. Sudut miring -10 sampai 10.
- Foto utama z 1,3–1,5; foto lain z .9–1,1 dan boleh bertumpuk sebagian.
- cangkirKopi, catatanTempel, bungaKering di pojok, sebagian boleh keluar layar.
- Warna: bata '#d9694a', hijau laut '#5a8f86', putih, cokelat tua '#2e2219'. Teks cokelat tua.
- Judul di kayu atas; foto mulai y 620 ke bawah.`},
'Radio Art Deco':{peran:'perancang poster gala tahun 1920-an',bahan:'pernis hitam kehijauan, garis emas simetris yang berkilau, sinar matahari emas, sisik kipas, radio kayu berlis emas, gedung bertingkat, dan gelas sulang',alat:ALAT_DASAR+',radioDeco,gelombangRadio,kipasDeco,bingkaiDeco,gedungDeco,gelasDeco',motif:'',langit:' Pernis gelap dengan sinar emas dari bawah tengah, garis tepi bertingkat, dan sisik kipas mulai y 1700. Mekarkan sinar dengan langit({t,nyala:p(t,0,1.5)}).',tirai:'pintu lift berukir emas menutup dari kiri dan kanan lalu membuka',tinta:0,
  awan:'',bidang:BIDANG_N('emas pernis yang berkilau bergeser.','garis emas tipis.'),
  rancang:`- Semua simetris terhadap x 540. Garis dan kipas membuka dari tengah ke dua sisi bersamaan.
- radioDeco di x 540, y 1720, z 1–1,15 dengan gelombangRadio di belakangnya.
- gedungDeco di x 540, y 1760, z .95, gedung kecil z .6 di x 230 dan 850.
- bingkaiDeco di x 540, y 1170, w 860, h 1080; isinya di dalam kotak yang dikembalikan.
- Warna: emas '#d4af5a', emas tua '#b88a3b', hijau '#2f6f6b', krem '#f6e7c1'. Teks krem.
- Judul di pernis atas.`},
'Majalah Grunge':{peran:'penata majalah musik bawah tanah 90-an',bahan:'fotokopi hitam putih kasar, kertas sobek bertepi putih, sapuan cat merah, huruf potongan majalah, coretan spidol, lakban, dan cipratan tinta',alat:ALAT_DASAR+',fotokopi,hurufAcak,coretan,lakban,cipratan',motif:'',langit:' Kertas fotokopi kusam dengan potongan koran, sapuan cat merah miring di tengah, dan kertas hitam sobek di bagian bawah.',tirai:'kertas hitam sobek menyapu dari kiri lalu keluar ke kanan',tinta:0,
  awan:'',bidang:BIDANG_N('fotokopi kontras keras dengan bintik toner.','tepi sobek tidak rata.'),
  rancang:`- Sengaja berantakan: potongan miring, saling menimpa, bergetar tipis dengan sendirinya. Jangan tambah getaran sendiri.
- fotokopi utama di x 540, y 1130, z 1,3–1,5; potongan kedua z .8–1 menimpa sebagian.
- lakban di sudut foto, coretan menandai bagian penting, cipratan di belakang foto.
- hurufAcak di y 1500–1640 untuk satu kata kunci.
- Warna: merah '#cf3a24', hijau tentara '#4c5c3a', hitam '#151515', kertas '#f0eee6'. Teks hitam.
- Judul di kertas atas yang bersih.`},
'Terminal Hijau':{peran:'pembuat demo terminal komputer lama',bahan:'layar tabung fosfor hijau dengan pendaran dan garis pindai, teks yang diketik berirama, diagram dari karakter, bilah kemajuan, dan bola dunia dari huruf',alat:ALAT_DASAR+',terminal,simpulAscii,panahAscii,barAscii,alirKode,bolaAscii',motif:'',langit:' Layar hitam kehijauan dengan titik-titik karakter samar yang bergulir. Seluruh layar ikut berpendar dan bergaris pindai.',tirai:'blok hijau mengisi layar baris demi baris lalu terhapus dari atas',tinta:0,
  awan:'',bidang:BIDANG_N('cahaya fosfor hijau berpendar.','garis hijau tipis.'),
  rancang:`- Selalu ada yang diketik, bergulir, atau mengalir.
- terminal di x 540, y 1130, w 940, h 850, huruf 44–47. ketik memakai p(t,a,b,'lurus') sepanjang adegan.
- Diagram: simpulAscii disusun tegak di x 540 atau berjarak lebar, dihubungkan panahAscii dengan paket yang lewat.
- Perintah harus benar dan bisa dijalankan. Keluaran singkat.
- Warna: hijau '#3dff7a', hijau tua '#1f9d4d', kuning '#f5ff7a', hijau muda '#c8ffd4'. Teks hijau muda.
- Judul di layar atas.`}});
