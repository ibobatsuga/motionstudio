// Panduan model untuk gaya bermesin air
const ALAT_AIR='langit,surya,fuji,perahu,burung,kelopak,cap,laut,ombak,sapu,buih,uap,awan,kolam,arus,benda,bidang,kuas,teks,butir,pegas,der';
// Gaya cetak datar: terang merata adalah cirinya, jadi titik terang dibuat lewat warna, bukan cahaya
const DATAR=['Cetak Biru','Spidol Papan Putih','Catatan Kuliah','Tabel Unsur','Poster Merdeka','Pola Memphis','Piksel 8-Bit','Jendela 1999','Majalah Grunge','Terminal Hijau','Bento Produk','Antarmuka Bening','Garis Tunggal','Meja Redaksi','Orang Piktogram','Sungai Sankey','Balapan Batang','Kinetik Tebal','Grid Swiss','Huruf Elastis','Teks Marquee','Brutalis Mentah','Bauhaus Dasar','Op Art','Kain Afrika','Keuangan Bersih','Angka Raksasa','Stempel Karet','Potongan Koran','Pop Art Cetak','Konstruktivis','De Stijl','Kode Langsung','Kartu Testimoni','Grafik Tangan','Gelombang Psikedelik','Stiker Y2K','Donat Proporsi','Pitch Investor','Skala Perbandingan','Panel Komik','Iklan Lima Puluhan','Batik Kawung','Garis Waktu'];
// Kalimat panduan yang dipakai semua gaya bermesin air
const dokAir=({W,H,pal,tegak})=>({
kanvas:`# Kanvas
Layar ${W}×${H}, t dari 0 sampai ${D.durasi} detik. draw(t) melukis satu frame penuh dan selalu memberi gambar sama untuk t yang sama. Jangan menyimpan status antar frame. Tanpa Math.random, Date, DOM, gambar luar, atau jaringan.`,
angka:`Angka dan waktu: W, H, D. P = ${JSON.stringify(pal)}. p(t,a,b,ease) progres 0..1 dari detik a ke b; ease io (bawaan), out, back, lurus. pegas(t,a) 0→1 memantul mulai detik a. mix(a,b,k), lim(x), rand(i) 0..1 tetap, der(x,bibit) derau halus -1..1 untuk gerak mengambang, angka(n,desimal), campur(hexA,hexB,k).`,
sutradara:`# Arahan sutradara
Animasi tampak murah kalau semua bergerak dengan laju yang sama, terangnya merata, dan kameranya diam. Jadi putuskan dulu, baru menulis kode. Awali kode dengan lembar arahan berupa komentar, paling banyak 12 baris, lalu tepati:
// TOKOH: satu hal yang ditonton. BERUBAH: apa yang beda padanya di akhir.
// PUNCAK: sekitar detik ${Math.round(D.durasi*.66)}, apa yang terjadi.
// detik | gerak utama | titik terang | kamera (satu baris per adegan)

Alat sutradara, berlaku untuk semua gambar:
- kamera(t,[[detik,x,y,zoom],...]) panggil di baris pertama draw. Satu daftar untuk seluruh video, geraknya menyambung sendiri. zoom 1–1,3. (x,y) = titik yang tetap di tempatnya saat gambar membesar; teks() tidak ikut membesar. Pakai y sekitar ${tegak?560:Math.round(H*.36)} supaya benda membesar ke bawah, tidak naik ke belakang judul. Contoh: kamera(t,[[0,${W/2},${tegak?560:Math.round(H*.36)},1],[5,${W/2},${tegak?560:Math.round(H*.36)},1.14],[10,${W/2},${tegak?560:Math.round(H*.36)},1.02],...]). Zoom membuang tepi: pada zoom 1,2 yang tampak hanya x ${Math.round(W/12)}–${Math.round(W*11/12)} dan sampai y ${Math.round((tegak?560:H*.36)+(H-(tegak?560:H*.36))/1.2)}, jadi kaki tokoh, label, dan benda penting harus di dalamnya. Adegan dengan daftar, grafik, atau label di tepi: zoom paling besar 1,06.
${DATAR.includes(cur.name)?`- Gaya ini datar dan terang merata, itu cirinya. Titik terangnya dibuat dengan warna: aksen paling kuat hanya pada tokoh, sisanya warna tenang.`:`- fokus(x,y,r,k) titik terang: di dalam jari-jari r tetap terang, sekelilingnya meredup. k 0..1. Panggil sekali di draw, ikuti letak tokoh. Saat cerita pindah ke benda lain, terangnya pindah 0,3 detik lebih dulu: x dan y lewat mix(...,p(t,...)).`}
- ancang(t,a,b) seperti p(t,a,b), tetapi mundur dulu 12%, melesat, lalu meluncur berhenti. Untuk letak, putar, atau skala pada gerak terbesar tiap adegan, 0,9–1,6 detik. Nilainya sempat negatif, jadi jangan untuk k, tembus, atau jumlah.
- susul(t,a,b,{ayun,redam}) ayunan bagian yang lepas saat badannya bergerak dengan ancang(t,a,b): 0 saat diam, tertinggal, lewat sedikit, lalu tenang. Kalikan dengan derajat atau px, contohnya r:14*susul(t,2,3.2). ayun 0.8 berat, 2.5 ringan. Untuk kain, ekor, daun, tali, label, cairan.

Aturan sutradara:
- Satu tokoh, satu perubahan, satu puncak. Tiap adegan mengantar ke puncak. Puncak adalah gerak, zoom, dan terang terbesar di video, dan tepat sebelumnya gerak besar berhenti sekitar 0,4 detik.
- Kamera bergerak karena alasan: mendekat untuk rasa, menjauh untuk skala. Ia tiba sesaat sesudah gerak tokoh, bukan sebelumnya. Beda zoom terlebar dan terdekat harus terasa.
- Benda berat mulai pelan dan mendarat keras, benda ringan melayang. Unsur sejenis mulai berselang 0,05–0,15 detik, tidak serentak. Tidak ada yang muncul begitu saja.
- Beri kedalaman: unsur pendukung yang kecil dan tenang di belakang tokoh, dan satu unsur dekat lensa di tepi bawah atau samping.
- Bingkai pertama sudah memperlihatkan tokoh. Bingkai terakhir adalah gambar yang ingin disimpan orang, tetap hidup pelan.`,
laut:`- const h=laut(t,y,tinggi,{dalam,buih,miring,laju,pj}) satu lapis laut sampai ke bawah layar. dalam 0 (jauh, pucat) sampai 1 (dekat, gelap). tinggi gelombang 8–80 px. Mengembalikan h(x) = y permukaan. Susun 2–4 lapis dari jauh ke dekat, dan taruh benda di antaranya supaya terendam wajar.`,
ombak:`- ombak(t,{c,x,y,z}) ombak besar melengkung dari kanan, lengkap dengan buih. c 0..1 tegaknya, gerakkan dari .1 ke 1. Letak bawaannya pas untuk layar ini: puncak di y ${tegak?700:W>H?300:360}, garis air di y ${tegak?1650:Math.round(H*.86)}. x dan y geseran px dari letak bawaan itu (0 = bawaan, y positif turun), z skala. Skala di atas 1 menaikkan puncak, jadi turunkan y supaya tidak mengenai teks. Mengembalikan {bibir:[x,y],puncak:[x,y]}.`,
burung:`burung(t,x,y,skala) kawanan lima burung, lebar 620×skala dan tinggi 300×skala, pusatnya (x,y). Taruh jauh di bawah teks.`,
awan:`awan(t,x,y,lebar) awan bergulung.`,
uap:`uap(t,x,y,tinggi,{z,untai,k}) uap atau asap mengepul dari titik itu.`,
kelopak:`kelopak(t,jumlah,warna) kelopak bunga beterbangan di seluruh layar.`,
arus:`- arus(t,[[x,y],...],lebar,{warna:[terang,utama,gelap,kilau],garis,j,laju}) pita mengalir sepanjang lengkung: sungai, kain, selendang, mi, jalan. lebar angka atau u=>px. j 0..1 bagian yang sudah tumbuh.`,
cap:`- cap(t,mulai,x,y,skala,huruf) stempel merah yang menghentak. skala .5 = 120 px. huruf kanji 1–4 aksara yang kamu yakin benar, atau kata Latin pendek. Panggil hanya di adegannya, sebab cap tidak hilang sendiri.`,
teks:`- teks(isi,x,y,ukuran,t,mulai,selesai,o) tulisan yang meresap seperti tinta, selalu di lapisan paling atas. Otomatis membungkus baris dan mengecil. y = garis dasar baris pertama, baris berikutnya ke bawah. selesai 0 = tetap sampai akhir. o: f font (F judul, B teks lain), c warna hex, r 'tengah'|'kiri'|'kanan', l lebar maksimum, baris jumlah baris maksimum, latar {c,pad,r}, garis {c,w}, label:1 untuk label kecil. Boleh memakai \\n untuk memecah baris.`,
benda:`- benda(lebar,tinggi,()=>{...},x,y,{z,r,a,tetap}) membuka kanvas dengan pusat (0,0), lalu menempelkannya di (x,y). z skala, r putar derajat, a tembus. tetap:'nama' untuk gambar yang tidak berubah (jauh lebih cepat). Gambar yang bagiannya bergerak tidak memakai tetap.
Hanya di dalam benda:
- bidang([[x,y],...],warnaHex,{tinta,gelap,terang,serat}) bentuk tertutup luwes lewat titik-titik, otomatis dengan gradasi, sisi gelap, sisi terang, dan kontur tinta tebal-tipis. Titik [x,y,1] menjadi sudut tajam. tinta = tebal kontur (6), 0 tanpa kontur. serat = jumlah guratan tekstur, 10–30. Kurvanya menyusut sedikit ke dalam dari titik, jadi beri 8–14 titik.
- kuas([[x,y],...],tebal,warna) goresan kuas tebal-tipis untuk lipatan, garis hias, rambut, urat.
- X (Canvas 2D), bentuk(dataPathSVG,{f,s,w}), kotak, bulat, lonjong, garis, gradasi, taruh(x,y,rotasi,skala,()=>{...}) untuk detail.`});
/*PANDU*/
const petunjukAir=gambar=>{
  const s=cur,[W,H]=SIZE[D.rasio],pal=[...s.pal],tegak=H>W*1.5;pal[2]=PANDU[s.name]?.warnaTeks||ink(s.pal);if(hexOk())pal[3]=D.warna;
  const aman=tegak?[70,190,W-70,H-290]:[60,60,W-60,H-60],[a0,b0,a1,b1]=aman,tx=W>H?Math.round(W*.3):W/2,ty=tegak?360:W>H?250:190,G=PANDU[s.name],d=dokAir({W,H,pal,tegak});
  return {air:1,W,H,K:[],D:+D.durasi,P:pal,F:s.head,B:s.body,AMAN:aman,TB:TEBAL,...(G&&{rupa:s.name,alat:G.alat}),teks:G?petunjukRupa(gambar,G,{W,H,pal,tegak,aman,tx,ty,d}):`Kamu sutradara motion graphic kelas studio dan ilustrator cetak kayu Jepang. Tulis satu video utuh sebagai fungsi JavaScript draw(t). Kodemu langsung dijalankan dan direkam jadi MP4 60 fps. Tidak ada orang yang menyuntingnya.

${isiBrief()}

${d.kanvas}

Mesin ini sudah menggambar air, buih, tinta, serat kertas, dan kabur gerak dengan mutu tinggi. Tugasmu: menyutradarai. Susun adegan, gerak kamera, waktu, dan benda khas topik. Jangan menggambar ulang yang sudah ada.

${d.angka}

Urutan panggilan = urutan lapisan, dari belakang ke depan. Semua fungsi di bawah dipanggil langsung di draw:
- langit({t,atas,tengah,bawah,batas,kabut,arus}) latar penuh, panggil pertama. Warna hex. batas 0..1 letak warna tengah. kabut 0..1 pita awan. arus 0..1 garis kontur halus di kertas, cocok untuk adegan penjelasan berlatar krem (atas '#bfe2e2', tengah '#f3ebd6', bawah '#f5e3c6', arus 1, kabut .4).
- surya(x,y,r,{t,g}) matahari merah berpendar. g kuat pendar. {w0,w1} warna.
- fuji(x,y,skala,tembus) gunung. y = kaki gunung. Lebar 1500×skala, tinggi 520×skala. Biasanya skala .5–.8.
${d.ombak}
${d.laut}
- perahu(t,x,y,skala,putar) perahu dengan empat pendayung yang mengayuh. y = garis air, jadi pakai h(x). Lebar 940×skala. putar = kemiringan: Math.atan2(h(x+120)-h(x-120),240)*57.
- ${d.burung} ${d.awan} ${d.uap} ${d.kelopak}
- buih([[x,y,r],...],{putih,teduh,tua,tinta}) gumpalan cairan bebas. Bola yang berdekatan menyatu dengan kontur tinta halus. Pakai untuk cipratan, awan khusus, salju, atau cairan berwarna (ganti putih, teduh, tua).
- const c=kolam(t,[{x,y,r,c,dari:[x,y],lewat:[x,y],mulai,surut}],{pusar}) kolam cairan berwarna. Aliran masuk dari titik dari (di luar layar) melewati lewat, tiba sekitar 1 detik setelah mulai. Tanpa dari, kolam tumbuh di tempat. surut = detik aliran tertarik masuk. Ubah x,y menurut t untuk menggerakkannya; kolam yang bersentuhan bercampur. pusar:[x,y,jari,sudut] memuntir semuanya jadi pusaran, sudut 0 sampai -4.6. Isi surut sekitar 1 detik sebelum memuntir, supaya alirannya tidak menyapu teks. Mengembalikan [{x,y,ada}] untuk menaruh teks tepat di tengahnya. Lebar kolam yang tampak sekitar 1,7×r, jadi beri teks di dalamnya l:1.25*r. Bagus untuk menampilkan 2–4 gagasan.
${d.arus}
${d.cap}
- sapu(t,a) buih raksasa menyapu layar untuk ganti adegan. Mulai di detik a, layar tertutup penuh di a+1.15, selesai di a+2.3. Ganti adegan tepat di t = a+1.15. Panggil paling akhir di draw. Pakai paling banyak dua kali.
${d.teks}

Benda khas topik kamu gambar sendiri:
${d.benda}

${d.sutradara}

# Rancangan
- Satu benda atau tokoh utama ikut sepanjang video dan berubah peran: ombak, matahari, perahu, atau benda topik. Besar, minimal sepertiga layar.
- Benda topik wajib ada dan langsung dikenali. Benda yang kamu gambar sendiri harus jadi yang paling rapi di layar: 15–30 bentuk, dengan tebal, tepi, sambungan, bahan kedua, dan bayangan. Hindari siluet dari lingkaran dan kotak polos.
- Sambungkan topik dengan air: benda muncul dari laut, mengapung di h(x), uapnya jadi awan, kuahnya jadi ombak, matahari jadi pusat.
- Pindah adegan lewat gerak bersambung: matahari pindah tempat, laut naik dari bawah (y besar ke kecil), kamera mendekat, kolam berpusar, atau sapu. Latar, jarak, dan susunan harus terasa beda di tiap adegan.
- Setiap nilai yang berganti antar adegan memakai p(t,...) supaya tidak meloncat. Hanya sapu yang boleh menutupi pergantian mendadak.
- Frame pertama sudah berisi benda. Teks pembuka mulai di detik -0.4 supaya sudah terbaca di frame awal.
- Selalu ada gerak kecil di tiap lapis. Gerak besar memakai ancang, io, atau out, 0,8–2 detik.
- Teks inti di x ${a0}–${a1}, y ${b0}–${b1}, biasanya di langit yang tenang, contohnya teks(...,${tx},${ty},...). Judul ${tegak?'100–130':'84–120'} px, teks lain minimal 48 px, label minimal 40 px. Satu judul maksimal 3 baris.
- Puncak ombak, matahari, gunung, dan benda jangan berada di belakang teks. Teks di atas air gelap memakai c:'#fbf8ee'.
- Teks di tempat yang sama: yang lama selesai minimal 0,5 detik sebelum yang baru mulai. Tampil minimal 0,4 detik per kata. Tidak boleh 1 detik tanpa teks.
- Saat sapu(t,a): buih ikut menutup teks, jadi teks lama cukup selesai di a+1.1 dan teks baru mulai di a+1.2.

# Contoh cara menyusun (jangan disalin sebagai isi)
\`\`\`js
const pembuka=t=>{ // ombak bangkit di depan matahari
  langit({t});surya(${W>H?1180:240},mix(${tegak?'1180,950':'760,470'},p(t,-.4,3.4,out)),${tegak?128:100},{t});
  fuji(${W>H?520:260},${tegak?1500:Math.round(H*.80)},.5);
  const h=laut(t,${tegak?1500:Math.round(H*.80)},9,{dalam:.15});perahu(t,${W>H?700:390},h(${W>H?700:390})+${tegak?60:34},.33,4*Math.sin(t));
  ombak(t,{c:p(t,-.5,3.1)});
  laut(t,${tegak?1740:Math.round(H*.93)},${tegak?58:34},{dalam:.85,miring:.1});
};
const mangkuk=t=>{ // benda topik: bidang berlapis, bukan kotak
  benda(900,620,()=>{
    bidang([[-380,-120,1],[380,-120,1],[350,40],[230,190],[130,230],[-130,230],[-230,190],[-350,40]],'#1f4e86',{tinta:9,serat:24});
    bidang([[-380,-120],[-260,-185],[0,-205],[260,-185],[380,-120],[260,-62],[0,-45],[-260,-62]],'#c8833f',{tinta:8});
    for(let i=0;i<5;i++)kuas([[-250+i*70,-120],[-200+i*70,-150],[-140+i*70,-105],[-90+i*70,-135]],15,'#f3d9a0');
    kuas([[-330,-30],[-120,60],[120,60],[330,-30]],9,'#e9d7a8');
  },W/2,H*.62+8*Math.sin(t*1.4),{z:pegas(t,.2),tetap:'mangkuk'});
  uap(t,W/2,H*.5,420);
};
function draw(t){
  if(t<9.75)pembuka(t);else{langit({t,atas:'#bfe2e2',tengah:'#f3ebd6',bawah:'#f5e3c6',arus:1,kabut:.4});mangkuk(t-9.75)}
  teks('Satu pertanyaan?',${tx},${ty},120,t,-.4,5,{baris:3});teks('Satu langkah kecil',${tx},${ty},110,t,5.7,9.7);teks('Semangkuk hangat',${tx},${ty},110,t,9.8,0);
  sapu(t,8.6);
}
\`\`\`
${gambar?'\n# Gambar terlampir\nEnam frame dari video lain yang dibuat dengan alat yang sama: ombak, sapu, kolam dengan aliran, kolam berpusar dengan matahari, perahu di empat lapis laut, dan penutup. Capai mutu ini, tetapi susun adegan, benda, dan ceritanya dari topik di atas.\n':''}
# Jawaban
Balas hanya satu blok kode \`\`\`js berisi fungsi bantu per adegan dan function draw(t). Sekitar 110–220 baris padat. Tanpa penjelasan di luar kode.`}};
