// Enam gaya bentuk: lembah low-poly, mainan pastel, kaca buram, krom cair, balon tiup, mesin roda gigi. Dokumen alat dan rancangannya
Object.assign(DOK_RUPA,{
lembah:`- lembah(t,{lapis:[{y,tinggi,warna,bibit},...],geser,cahaya,j,kabut}) bukit segitiga berlapis selebar layar, dari belakang ke depan. y = garis punggung lapis, tinggi 150–300. geser = kamera terbang ke kanan dalam px: naikkan terus dengan mix(a,b,p(t,..,'lurus')), lapis depan bergeser lebih cepat. cahaya = arah sinar dalam derajat; sisi yang menghadap sinar lebih terang. j 0..1 = segitiga mendarat satu per satu. kabut 0..1 memudarkan lapis belakang.`,
gunungPoli:`- gunungPoli(t,x,y,w,h,{j,baris,bibit,warna,salju,kabut,cahaya,puncak}) gunung segitiga dengan kaki di y. j 0..1, pakai p(t,a,a+2): segi-seginya jatuh dan mengendap. salju 0..1 = bagian puncak yang putih. puncak -.3..+.3 menggeser puncak. Mengembalikan [x,y] puncak.`,
pohonPoli:`- pohonPoli(t,x,y,z,{warna,k,kabut,cahaya,goyang}) pohon cemara tiga tingkat segitiga, kaki di (x,y). k 0..1 tumbuh memantul.`,
awanPoli:`- awanPoli(t,x,y,z,{warna,bibit,cahaya}) awan bersegi. Geser x dengan t agar melayang.`,
mainan:`- mainan(t,x,y,z,{bentuk,warna,ukuran,k,angka,warnaAngka,sudut}) mainan plastik mengilap. bentuk: 'bola','kubus','silinder','segitiga','cincin','bintang','hati'. ukuran 160–280 px. k 0..1 = muncul memantul dan kenyal, pakai p(t,a,a+.8,'lurus'). angka = huruf atau angka timbul di permukaan.`,
tumpuk:`- tumpuk(t,x,y,[{bentuk,warna,ukuran,angka},...],{mulai,jeda,roboh,arah}) mainan jatuh satu per satu dan menumpuk dari lantai y ke atas, kenyal saat mendarat. roboh = detik tumpukan roboh; arah 1 ke kanan, -1 ke kiri. Mengembalikan letak tiap mainan.`,
gelinding:`- gelinding(t,x0,x1,y,{bentuk,warna,ukuran,mulai,lama,lompat,angka}) mainan menggelinding di lantai y dari x0 ke x1 sambil berputar. lompat = tinggi pantulan. Mengembalikan [x,y].`,
kaca:`- kaca(t,x,y,w,h,{r,warna,bening,j,dari,sapuan,miring}) panel kaca buram bertepi terang; warna di belakangnya tampak kabur. j 0..1 meluncur masuk dari arah dari = [dx,dy], baku [0,140]. sapuan 0..1 = kilau cahaya menyapu panel, pakai p(t,a,a+1.4). Mengembalikan [x,y] tengah panel; taruh teks dan ikon sesudahnya di atas panel.`,
ikon:`- ikon(t,x,y,z,{bentuk,warna,k,tebal,sudut}) ikon garis antarmuka. bentuk: 'lonceng','pesan','grafik','centang','plus','hati','bintang','gembok','rumah','kamera','cari'. k 0..1 muncul memantul. z .6–1,4.`,
saklar:`- saklar(t,x,y,z,{nyala,warna}) tombol geser. nyala 0..1, pakai p(t,a,a+.5).`,
raksa:`- raksa(t,[[x,y,r],...],{warna}) tetes krom cair. Bola yang berdekatan menyatu seperti air raksa. Gerakkan x, y, r dengan t agar menyatu dan memisah.`,
bentukCair:`- bentukCair(t,x,y,z,{bentuk,ukuran,k,goyang,sudut,warna}) gumpalan krom yang menyusun diri menjadi bentuk. bentuk: 'bola','cincin','bintang','hati','tetes'. ukuran 200–380. k 0..1 dari gumpal ke bentuk, pakai p(t,a,a+2). goyang 0..2 = permukaan bergetar.`,
riak:`- riak(t,x,y,{mulai,ulang,n,lebar,warna,tebal}) riak cincin lonjong menyebar di permukaan krom, berulang tiap ulang detik.`,
balon:`- balon(t,x,y,z,{bentuk,ukuran,warna,k,tali,goyang,angka,sudut}) balon foil tiup dengan kerut dan kilau. bentuk: 'bulat','hati','bintang','bulan'; angka = balon angka. ukuran 220–420. k 0..1 menggembung memantul, pakai p(t,a,a+1,'lurus'). tali = panjang tali dalam px. Naikkan y pelan agar melayang.`,
hurufBalon:`- hurufBalon(t,s,x,y,ukuran,{warna,mulai,jeda,goyang}) kata dari huruf balon foil yang menggembung satu per satu lalu bergoyang. ukuran 140–220. warna = satu warna atau daftar warna bergantian. Paling banyak 8 huruf per baris. Mengembalikan [x kiri, x kanan].`,
konfeti:`- konfeti(t,x,y,w,h,{n,warna,laju}) kertas konfeti berputar jatuh di kotak w×h bertitik tengah (x,y). n 20–60.`,
gir:`- gir(t,x,y,r,{gigi,modul,warna,putar,sudut,jari,k}) roda gigi logam berjari. putar = derajat per detik; sudut = sudut awal. jari 0 = lubang bulat kecil; baku 5 jari bila r > 110.`,
rantaiGigi:`- rantaiGigi(t,x,y,[{r,arah,warna,jari,k},...],{laju,sudut,modul}) deret roda gigi yang saling mengunci dan berputar berlawanan arah. Roda pertama di (x,y); roda berikutnya menempel di arah (derajat) dari roda sebelumnya. laju = derajat per detik roda pertama; yang lain ikut otomatis. Mengembalikan [{x,y,r,sudut},...].`,
engkol:`- engkol(t,x,y,r,{sudut,panjang,arah,warna,warna2}) cakram engkol dengan batang penghubung dan piston di rel. sudut = sudut engkol; isi dari putaran roda gigi agar sebab dan akibat terlihat. arah = arah rel dalam derajat. Mengembalikan [x,y] piston.`,
bandul:`- bandul(t,x,y,L,{ayun,periode,sudut,warna,bob}) bandul berayun dari pasak (x,y), panjang L. ayun = simpangan derajat, periode detik. Mengembalikan [x,y] beban.`,
tuas:`- tuas(t,x,y,L,{sudut,warna,tebal,tumpu}) tuas berlubang di atas tumpuan segitiga. sudut miring dalam derajat. tumpu:0 = tanpa tumpuan. Mengembalikan [[x,y] ujung kiri,[x,y] ujung kanan].`});
Object.assign(PANDU,{
'Lembah Low-Poly':{peran:'ilustrator lanskap low-poly yang hangat',bahan:'segitiga rata bercahaya tepi hangat, bukit berlapis yang memudar ke kabut, matahari bersegi, dan sudut sinar yang berubah',alat:ALAT_DASAR+',lembah,gunungPoli,pohonPoli,awanPoli',motif:'',langit:" Langit senja jingga ke krem dengan kisi segitiga samar dan pita kabut. Ubah arah sinar per adegan: langit({t,cahaya:-150}) lalu -125 lalu -60; pakai cahaya yang sama di alat.",tirai:'segitiga low-poly membalik bergelombang menutup layar, lalu membalik pergi',tinta:0,
  awan:'',bidang:BIDANG_N('bidang rata tanpa gradasi; tepi yang menghadap sinar menyala hangat.','garis datar.'),
  rancang:`- Tenang dan luas, seperti terbang pelan di atas lembah. Satu lembah 3 lapis di semua adegan, kamera terus bergeser: geser = mix(0,900,p(t,0,30,'lurus')).
- Lapis belakang y 1080–1180, tengah 1300–1400, depan 1520–1620. Segi-segi mendarat dengan j = p(t,a,a+2,'lurus') di awal.
- Adegan berbeda lewat sudut sinar dan matahari: surya(x,y,r) naik atau turun, gunungPoli tumbuh, pohonPoli muncul di lapis depan.
- Gerak terus: awanPoli melayang, kamera menggeser, matahari bergerak.
- Warna: biru '#5b6fb5', bata '#e2725b', krem '#fbe3c8', ungu tua '#3d4a8a', hijau '#3f7d5c'. Teks '#2a2a4a'.
- Judul di atas. Lembah di bawah y 1000, matahari di y 600–900.`},
'Mainan Pastel':{peran:'pengarah set foto mainan pastel',bahan:'mainan plastik pastel mengilap bertepi bundar, studio lengkung mulus, bayang lembut, dan pantulan kenyal',alat:ALAT_DASAR+',mainan,tumpuk,gelinding',motif:'',langit:' Studio merah muda lembut dengan lantai melengkung di y 1340 dan sorot di tengah.',tirai:'tiang mainan pastel jatuh memantul menutup layar, lalu jatuh ke bawah',tinta:0,
  awan:'',bidang:BIDANG_N('plastik pastel mengilap dengan tepi bundar.','garis bundar tebal.'),
  rancang:`- Ceria dan kenyal. 1–5 mainan per adegan di lantai y 1500–1650.
- Muncul dengan mainan k = p(t,a,a+.8,'lurus'), tumpuk jatuh satu per satu, gelinding masuk dari samping. Satu tumpukan boleh roboh di akhir adegan.
- Gerak terus: mainan bergoyang, berputar pelan, atau melompat kecil. Jangan diam lebih dari 1 detik.
- Angka di permukaan untuk berhitung: mainan(...,{angka:3}).
- Warna: merah muda '#ff9ebb', toska '#8fd3d1', kuning '#ffd88a', lila '#b9a7ff', krem '#fff1f6'. Teks '#4a3f5c'.
- Judul di atas, mainan di bawah y 900.`},
'Kaca Buram':{peran:'perancang antarmuka kaca buram',bahan:'panel kaca buram bertepi terang di atas bola warna kabur yang mengalir, garis tepi tipis, dan kilau cahaya menyapu',alat:ALAT_DASAR+',kaca,ikon,saklar',motif:'',langit:' Bola warna ungu, merah muda, dan toska yang kabur dan mengalir pelan.',tirai:'panel kaca buram meluncur miring menutup layar, lalu terus keluar',tinta:0,
  awan:'',bidang:BIDANG_N('kaca buram bila X.globalAlpha 0,3–0,6; isian penuh tetap tajam.','garis putih tipis 2–4.'),
  rancang:`- Bersih dan modern. 1–3 panel kaca per adegan, lebar 600–900, bertumpuk sedikit miring.
- Panel meluncur masuk dengan j = p(t,a,a+1), lalu kilau menyapu dengan sapuan = p(t,a+1.2,a+2.6). Ikon dan teks kecil di atas panel, memakai titik yang dikembalikan kaca.
- Gerak terus: panel mengambang naik-turun 6–10 px dengan Math.sin(t), ikon memantul, saklar menyala.
- Teks di panel memakai teks(...,{label:1}) 48–64 px.
- Warna: ungu '#6a7bff', merah muda '#ff7eb6', toska '#58d5c9', putih '#ffffff'. Teks '#1b1f3b'.
- Judul di atas. Panel di y 800–1650.`},
'Krom Cair':{peran:'perancang gerak krom cair',bahan:'permukaan krom cair yang memantulkan langit terang dan lantai gelap, satu lampu aksen merah, ruang hitam, dan tetes yang menyatu',alat:ALAT_DASAR+',raksa,bentukCair,riak',motif:'',langit:' Ruang hitam dengan garis cakrawala samar dan pendar aksen merah di sorot.',tirai:'tetes krom membesar dan menyatu menutup layar, lalu menyusut',tinta:0,
  awan:'',bidang:BIDANG_N('krom cair yang memantulkan lingkungan.','garis tebal yang jadi krom.'),
  rancang:`- Mewah dan pelan. Satu bentuk krom besar per adegan di tengah bawah.
- Adegan 1: raksa, 3–5 tetes yang mendekat dan menyatu. Adegan 2: bentukCair menyusun diri, k = p(t,a,a+2). Adegan 3: bentuk lain dan riak di bawahnya.
- Gerak terus: tetes berayun pelan dengan Math.sin(t), bentuk berputar pelan, goyang 1.
- Krom memantulkan lampu aksen; jangan beri warna lain pada krom.
- Benda krom buatan sendiri: semua yang digambar dalam satu benda() melebur jadi satu permukaan. Bagian yang harus terbaca, misalnya tali, badan, lingkar muka, dan jarum jam, masing-masing benda() sendiri di letak dan putaran yang sama, ditumpuk dari belakang ke depan. Lingkaran memakai 16 titik supaya tepinya halus. Garis krom di bawah 30 px nyaris tak terlihat.
- Warna: krom '#c9ced6', aksen '#ff4d6d', abu '#7f8ea3'. Teks '#f5f5f7'.
- Judul di atas. Krom di y 800–1650.`},
'Balon Tiup':{peran:'penata dekorasi balon pesta',bahan:'balon foil mengilap dengan kerut dan jahitan, huruf balon, warna permen, konfeti, dan pantulan kenyal',alat:ALAT_DASAR+',balon,hurufBalon,konfeti',motif:'',langit:' Latar merah muda lembut dengan konfeti samar yang turun.',tirai:'balon foil menggembung memantul sampai penuh, lalu meletus',tinta:0,
  awan:'',bidang:BIDANG_N('foil menggembung dengan kilau putih dan kerut halus.','garis tebal yang menggembung.'),
  rancang:`- Riang dan kenyal. Balon menggembung dengan k = p(t,a,a+1,'lurus') lalu melayang dan bergoyang.
- Adegan dengan kata pendek memakai hurufBalon di y 1100–1300; adegan lain 2–5 balon bertali di y 900–1500.
- Balon angka untuk ulang tahun atau diskon: balon(...,{angka:50}).
- Gerak terus: balon naik pelan, bergoyang, konfeti jatuh.
- Warna: merah muda '#ff3d8b', kuning '#ffcf33', biru '#49c5ff', ungu '#9b5cff'. Teks '#3b1430'.
- Judul di atas. Balon di bawah y 800.`},
'Mesin Roda Gigi':{peran:'pembuat diagram mesin kuningan',bahan:'roda gigi kuningan dan baja berkilau melingkar, mekanisme terbuka, kertas krem hangat bergaris kisi, dan rantai sebab akibat',alat:ALAT_DASAR+',gir,rantaiGigi,engkol,bandul,tuas,penunjuk',motif:'',langit:' Kertas krem hangat dengan kisi cokelat samar.',tirai:'roda gigi raksasa berputar membesar menutup layar, lalu lubang bergerigi membuka',tinta:0,
  awan:'',bidang:BIDANG_N('logam bergurat melingkar dengan kilau dan tepi berukir.','garis logam tebal.'),
  rancang:`- Teliti dan berirama. Satu mekanisme per adegan yang menunjukkan sebab dan akibat.
- Pakai rantaiGigi untuk roda yang saling mengunci; ambil sudut roda terakhir untuk menggerakkan engkol, tuas, atau jarum.
- Roda muncul satu per satu dengan k = p(t,a,a+.8,'back'). Mesin selalu berputar; laju 20–60 derajat per detik.
- Label bagian memakai penunjuk dan teks(...,{label:1}) 48–56 px.
- Warna: kuningan '#d9a441', tembaga '#b5651d', baja '#3d6b7d', cokelat '#2d241b'. Teks '#2d241b'.
- Judul di atas. Mesin di y 750–1700.`}});
