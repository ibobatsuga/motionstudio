// Enam gaya organik. Tiap gaya: peran, bahan, alat yang tersedia, kalimat khusus, dan rancangannya
const ALAT_DASAR='langit,surya,sapu,benda,bidang,kuas,teks,butir,pegas,der';
const DOK_RUPA={
noda:`- noda(t,x,y,r,warnaHex,{mulai,lama,pekat,tepi,liar,tinggi}) setetes cat yang merembes di kertas basah dari titik itu sampai jari r. mulai = detik menetes, lama 1.6 detik. pekat 0..1. tepi 0..2 kuat garis tepi kering. liar 0..1.5 keriting tepinya. Warna menumpuk seperti pigmen, jadi pakai beberapa noda untuk semak, pantulan, atau gumpalan di belakang benda.`,
sapuan:`- sapuan(t,[[x,y],...],lebar,warnaHex,{j,kering,pekat,tepi}) satu sapuan kuas basah sepanjang lengkung. lebar angka atau u=>px. j 0..1 bagian yang sudah tersapu, gerakkan dengan p(). kering 0..1 membuat bulu kuas pecah di ujung. Bagus untuk dahan, batang, lingkaran enso, rumput.`,
gunung:`- gunung(t,x,y,lebar,tinggi,{bibit,warna,pudar,garis,guratan,tajam,buka,padat,kaki}) satu gugus gunung atau bukit. x tengah, y kaki, puncaknya di y-tinggi. bibit mengganti bentuk. Kakinya larut jadi kabut; pudar = panjang larutnya px. tajam 0 bukit landai sampai 1 tebing. guratan 0..1 tekstur batu. buka 0..1 tergambar dari kiri. padat:1 membuat tanah penuh sampai ke bawah, kaki = sisa isi px di bawah y.`,
sinar:`- sinar(t,x,y,{warna,n,a,putar,r0,r1}) berkas sinar lebar dari satu titik, berputar pelan. n jumlah, a tembus, r0 jari mulai, r1 jari habis. Taruh tepat setelah langit dan sebelum surya.`,
mega:`- mega(t,x,y,lebar,{k,bibit,lapis,gepeng}) awan mega mendung berlapis gradasi biru, tinggi sekitar .5×lebar. k 0..1.1 ukuran, gerakkan dengan pegas. bibit mengganti bentuk. Susun 4–7 mega bertumpuk dari belakang ke depan untuk lautan awan.`,
sulur:`- sulur(t,[[x,y],...],tebal,{j,daun,warna,bunga,bungaWarna,runcing}) sulur tumbuh sepanjang lengkung, lengkap dengan daun. j 0..1 pertumbuhan. tebal 18–36. bunga = jari bunga px di ujungnya, mekar di akhir.`,
bunga:`- bunga(t,x,y,r,{k,warna,runcing,r}) bunga berkelopak dua lapis dengan benang sari. k 0..1 mekar.`,
halo:`- halo(t,x,y,r,{k,putar}) cincin hias bermotif di belakang tokoh, berputar pelan.`,
bingkai:`- bingkai(t,{a,buka}) bingkai lengkung klasik di tepi layar. Panggil di semua adegan, setelah gambar dan sebelum teks.`,
pinisi:`- pinisi(t,x,y,z,putar,{layar}) kapal pinisi utuh: dua tiang, tujuh layar, awak, bendera. y = garis air, pakai h(x)+24. Lebar 1100×z, tinggi 1000×z, buritan di kiri. layar 0..1 layar terbuka. putar = kemiringan: Math.atan2(h(x+150)-h(x-150),300)*57.`};
const PANDU={
'Cat Air Dongeng':{peran:'ilustrator buku cerita cat air',bahan:'kertas kapas, pigmen yang merembes, tepi sapuan yang mengering, dan garis pensil',alat:ALAT_DASAR+',gunung,laut,awan,noda,sapuan,burung,kelopak',
  langit:' buka 0..1 = cat merembes keluar dari kertas kosong, cocok untuk pembuka.',tirai:'genangan cat biru pucat melebar dari tengah',tinta:2.6,
  rancang:`- Warna encer dan hangat: biru telur, hijau daun pucat, merah muda, kuning madu, jingga lembut. Tanpa hitam pekat, tanpa neon. Pinggir kertas kosong sudah otomatis ada.
- Tokoh seperti buku anak: bentuk membulat yang tidak simetris, 8–14 titik per bidang, garis pensil tipis bawaan, lalu detail dengan kuas 3–5 px. Beri mata, sisik, jendela, atau urat daun.
- Bagian yang menyambung, seperti sirip, ekor, kaki, dan gagang, masuk ke badan minimal 40 px. Gambar bagian belakang lebih dulu.
- Dunia berlapis: langit, dua gunung pucat, bukit padat (gunung dengan padat:1, kaki:60), air, tokoh. Kaki benda ditutup bukit atau air supaya tidak melayang.
- Pindah adegan lewat cat: noda merembes jadi semak atau dasar danau, kamera masuk ke air, atau sapu.`},
'Tinta Shanshui':{peran:'pelukis tinta shanshui',bahan:'kertas xuan, tinta yang merembes, bulu kuas kering, dan kabut',alat:ALAT_DASAR+',gunung,laut,burung,noda,sapuan,cap,kelopak',
  langit:'',tirai:'tumpahan tinta encer melebar dari tengah',cetak:"'#b8322a'",tinta:6,
  rancang:`- Ruang kosong adalah bagian gambar: 40–60% layar dibiarkan kertas. Satu pokok besar per adegan, bukan banyak benda kecil.
- Hanya tinta: '#1c1c1c', '#4a4f4d', '#9aa19c', '#dcd8ca'. Satu merah saja, '#b8322a', untuk matahari atau cap.
- Kedalaman lewat kepekatan: gunung jauh '#9aa19c' dan pudar panjang, gunung dekat gelap. Laut di sini hanya beberapa garis tinta.
- Benda topik digambar hemat: 3–6 bidang abu, lalu sapuan dan kuas untuk garis yang hidup. Dahan, batang, dan lingkaran besar memakai sapuan dengan kering .6–1.
- Gerak tenang dan panjang, 2–4 detik: sampan bergeser, tinta merembes, sapuan tergambar. Tanpa pantulan keras.`},
'Mega Mendung':{peran:'perancang batik Cirebon',bahan:'kain katun, gradasi biru berlapis, retak malam, dan garis canting',alat:ALAT_DASAR+',sinar,mega,arus,kelopak',
  langit:' Semua langit di gaya ini biru tua sampai biru sedang.',tirai:'dua gulungan mega menutup dari kiri dan kanan',tinta:7,
  rancang:`- Mega adalah pemeran: bertumpuk di bawah, membuka celah, menyangga benda topik, atau naik menutup layar. Tiap adegan punya susunan mega yang lain.
- Palet biru bertingkat dengan satu warna panas, '#e4572e', khusus untuk benda topik dan matahari. Putih '#eef6ff' untuk garis terang.
- Benda topik diisi motif batik: ulang lengkung kuas kecil, titik, atau garis sejajar di dalam tiap bidang.
- Judul memakai warna terang bawaan di langit gelap. Jangan menaruh teks di atas mega yang terang.
- Hujan, angin, dan asap memakai arus tipis dengan tinta:0.`},
'Pinisi Laut':{peran:'perancang poster pelayaran Nusantara',bahan:'cetak poster, laut bergaris, buih, butir kertas, dan kabur gerak',alat:ALAT_DASAR+',sinar,laut,ombak,pinisi,awan,burung,uap,arus,kelopak,buih',
  langit:' Bagian atas biru laut, bagian bawah kuning hangat.',tirai:'buih raksasa menyapu dari kanan',tinta:6,
  rancang:`- Pinisi hadir di minimal dua adegan dan selalu berlayar di antara lapis laut: laut jauh, pinisi, lalu satu atau dua laut dekat di depannya.
- Benda topik tampil besar sejajar dengan kapal: di geladak, di ombak, di langit sebagai matahari, atau sebagai kompas.
- Matahari besar dengan sinar di belakang layar kapal untuk adegan pembuka atau penutup. Adegan tengah lebih gelap dan berombak.
- Judul berwarna terang, jadi letakkan di langit biru bagian atas. Di langit kuning pakai c:'#0a2c42'.
- Kapal naik turun mengikuti h(x) dan miring sesuai lereng ombak.`},
'Art Nouveau':{peran:'perancang poster Art Nouveau',bahan:'cetak litografi, garis cambuk, dan butir kertas hangat',alat:ALAT_DASAR+',sinar,halo,sulur,bunga,bingkai,uap,arus,kelopak',
  langit:' Hijau zaitun pucat sampai krem.',tirai:'tirai hijau berlengkung dengan garis emas bergeser dari kiri',tinta:8,
  rancang:`- Susunan simetris seperti poster: bingkai di tepi, halo di belakang benda topik, sulur tumbuh dari kedua sisi bawah.
- Garis melengkung panjang seperti cambuk. Hindari garis lurus, kecuali alas benda.
- Palet: hijau '#6f8f4e', terakota '#c97b4a', emas '#d9b45b', krem '#f3e6c4', kontur '#2e3a24'.
- Benda topik besar di tengah dengan kontur tebal 8–10 dan hiasan bunga kecil di badannya.
- Sulur dan bunga tidak menutupi benda atau teks. Bunga di ujung sulur berhenti minimal 120 px di bawah judul. Beri judul l:W-260 supaya tidak menyentuh bingkai.`},
'Cukil Kayu':{peran:'seniman cukil kayu poster rakyat',bahan:'papan cukil, guratan pahat, tinta tebal, dan serat kayu',alat:ALAT_DASAR+',sinar,gunung,laut,burung,cap,arus,kelopak',
  langit:' Biarkan bawaannya supaya kertas tetap bersih.',tirai:'papan bertinta hitam dengan tepi koyak bergeser dari kiri',cetak:"'#b23a1f'",tinta:11,
  rancang:`- Hanya tiga warna tercetak: kertas, hitam, dan merah '#b23a1f'. Warna abu berubah sendiri jadi guratan cukil: '#3d3833' hampir hitam, '#8f887c' guratan rapat, '#d9d3c4' hampir polos. Wajah dan tangan memakai '#d9d3c4' atau lebih terang.
- Bidang besar dan tegas, kontur 9–13. Garis terang di atas hitam memakai kuas '#f4efe2'.
- Merah dihemat untuk matahari, sinar, atau satu benda penting.
- Judul hitam harus di atas kertas kosong. Atur r1 sinar dan puncak gambar supaya berhenti di bawah judul. Di atas gambar pakai latar:{c:P[0],pad:24}.
- Susunan seperti poster: sosok dari dekat, deretan benda berulang, sinar dari satu titik.`}};
const petunjukRupa=(gambar,G,{W,H,pal,tegak,aman,tx,ty,d})=>{
  const [a0,b0,a1,b1]=aman,ada=n=>G.alat.split(',').includes(n),alat=[
    `- langit({t,atas,tengah,bawah,batas,kabut${G.langit.includes('buka')?',buka':''}}) latar penuh, panggil pertama. Tanpa warna = latar khas gaya ini. Isi warna hex hanya kalau adegan perlu suasana lain. batas 0..1 letak warna tengah.${G.langit}`,
    `- surya(x,y,r,{t,g}) matahari. g kuat pendar.`,
    ...['sinar','gunung','mega','halo','sulur','bunga','bingkai','pinisi','noda','sapuan','kain','tatah','wayang','gunungan','blencong','topeng','patra','tokoh','pohon','bukit','lapis','buku','tegak','carik','selotip','origami','boneka','pemidang','ranting','jahit','kancing','mawar','sorot','gapura','zellige','bintang','lentera','bejana','piring','pola','benang','gulungan','rajutan','untai','lempung','gulung','serpih','panel','stupa','candi','angklung','bambu','serumpun','gema','daunJatuh','bianglala','untaian','lapak','kembangApi','truk','bakTruk','slebor','rumahGadang','rangkiang','ukiran','marawa','bendera','tinju','bambuRuncing','massa','planet','orbit','roket','fase','grafik','rumus','vektor','batang','plot','dimensi','potongan','rodaGigi','panah','kotakGores','lingkari','garisBawah','tokohLidi','sel','bakteri','virus','antibodi','rasi','cakram','meteor','strata','penggaris','rekahan','labu','tuang','gelembung','tetes','tangkai','kuntum','helai','penunjuk','iso','balok','ruas','mobil','warga','pohonIso','voxel','bukitVoxel','lembah','gunungPoli','pohonPoli','awanPoli','mainan','tumpuk','gelinding','kaca','ikon','saklar','raksa','bentukCair','riak','balon','hurufBalon','konfeti','gir','rantaiGigi','engkol','bandul','tuas','kawat','cincinHud','kunci','detektif','bukti','hujan','asap','kartun','dekor','iris','siluet','kereta','tiangListrik','sakura','panelKomik','ledakan','garisLaju','balonKata','jagoan','tiraiPanggung','setPanggung','sorotPanggung','aktor','rute','pin','prangko','fotoTempel','kompas','kastel','gagak','pohonMati','halimun','dokumen','fotoArsip','stempel','tandai','pintu','tangga','melayang','arkade','koboi','kaktus','poster','rumputGuling','debu','mobilRetro','palem','bentukNeon','pahlawan','koin','blokPiksel','lendir','barPiksel','kenangan','tv','kaset','hudRekam','gangguan','putarBalik','bolaDisko','sinarLampu','pelangi','penari','ledakBintang','atom','tokohIklan','produk','jendela','dialog','kursor','progres','ikonDesktop','bungaPsiko','cincinPsiko','merpati','stiker','stikerKata','kilauPecah','bentukMemphis','liuk','panelMemphis','tokohMemphis','ubinAcak','polaroid','kameraInstan','cangkirKopi','catatanTempel','bungaKering','radioDeco','gelombangRadio','kipasDeco','bingkaiDeco','gedungDeco','gelasDeco','fotokopi','hurufAcak','coretan','lakban','cipratan','terminal','simpulAscii','panahAscii','barAscii','alirKode','bolaAscii','jaringSaraf','neuronHidup','gugusKata','tokenKata','perhatianKata','barPeluang','ponselApung','gelembungObrolan','kartuNotif','ikonApung','tombolApung','jariTekan','petakBento','kotakBento','produkBento','tiraiAurora','orbAurora','gelombangCahaya','cincinCahaya','debuCahaya','cipInti','blokInti','jalurEmas','waferCip','meterCip','garisUtama','titikMerah','uraiProduk','rakitPC','garisTunjuk','ukurGaris','bautPutar','angkaDiskon','ledakanBintang','hargaCoret','hitungMundur','tasBelanja','pitaObral','kuponSobek','pengerasSuara','tasKulit','botolParfum','kainSutra','alasPamer','labelKatalog','sepatuHak','rantingVas','potretOrang','barisBintang','kartuUlasan','tumpukKartu','nilaiUlasan','deretPotret','bendaJasa','rumahMewah','palemSenja','denahRumah','lokasiSekitar','kunciEmas','bingkaiEmas','rincianProperti','geserBanding','lensaBanding','kilauBersih','alatBersih','angkaBanding','daftarBeres','buahSegar','cipratJus','gelombangJus','kemasanProduk','labelSegar','gelasJus','cobekSambal','tiketAcara','cetakTiket','kalenderAcara','petaTempat','amplopUndangan','rincianAcara','kursiPenuh','kartuPeserta','stoplesKoin','tumpukKoin','garisNaik','celengan','strukBiaya','lingkarBagi','dompetUang','tunasKoin','warungTenda','wajanOseng','papanLukis','piringSaji','uapHangat','rakBumbu','gerobakWarung','balapBatang','tahunBesar','mahkotaJuara','podiumJuara','garisSelip','kartuPeringkat','ikonZaman','garisWaktu','tandaTahun','rentangMasa','jamPasir','kartuKisah','pitaTahun','petaTitik','denyutKota','busurKirim','bolaTitik','kartuWilayah','batangTitik','skalaTitik','grafikKoran','catatanPena','batangKoran','fotoKoran','halamanDepan','stempelTinta','kutipanKoran','sumberKoran','panelAngka','panelArea','panelKolom','panelCincin','panelPanas','panelUmpan','pilihRentang','sorotPanel','orangPikto','kerumun','bandingOrang','angkaOrang','balonOrang','rumahKeluarga','kurungKelompok','sungaiSankey','aliranLepas','keranAir','kolamNilai','tetesIkon','perahuKertas','labelArus','bendaUkur','deretSkala','garisUkur','kacaSkala','setaraBenda','timbanganDua','kartuBalik','papanSkor','barisLaga','tabelLiga','lambangTim','lampuStadion','pialaLiga','bolaLaga','penonton','pitaJuara','dentum','tumpukKata','dorongKata','tembusKata','gemaKata','pitaKata','angkaHantam','balokWarna','simbolTebal','ketukHuruf','petakSwiss','kisiSwiss','barisSwiss','bidangSwiss','busurSwiss','bentukSwiss','polaSwiss','jadwalSwiss','angkaSwiss','gambarSwiss','kataKenyal','hujanHuruf','permenKenyal','tiupPermen','batangKenyal','karetTarik','wajahKenyal','neonIkon','neonKata','papanNeon','lampuKejar','kabelNeon','tokoMalam','jamNeon','panggungMik','ketikSurat','mesinKetik','tombolHuruf','suratAmplop','capPos','koreksiKetik','fotoKlip','penaTanda','tumpukPita','pitaSilang','pitaOmbak','cincinTeks','drumTeks','papanLampu','bintangPromo','karcisPanjang','panahLari','kataGulir','paketJalan','motorKurir','penaCelup','tulisPena','lengkungHias','burungGores','tetesTinta','botolTinta','kartuDeckle','segelLilin','pitaSatin','rangkaiBunga','cincinKawin','serpihEmas','kotakMentah','hurufRaksasa','tabelMentah','tombolMentah','kursorMentah','gambarMentah','coretMentah','daftarMentah','pitaBatas','kodeBatang','bidangAksara','panahMentah','bentukDasar','susunDasar','timbangDasar','penariDasar','cakramPutar','tulisanMiring','tanggaDasar','garisSejajar','grafikDasar','rumusBentuk','ayunDasar','kepingKubis','bendaKubis','mejaKubis','potretKubis','mataKubis','kotaKubis','kubusSisi','bidangKubis','koranKubis','burungKubis','tanganKubis','pohonTitik','rumputTitik','mentariTitik','awanTitik','gunungTitik','airTitik','perahuTitik','jembatanTitik','orangTitik','hewanTitik','piknikTitik','vasTitik','bangkuTitik','bidangOp','bolaOp','hurufOp','kubusOp','mataOp','titikOp','cincinOp','pengunjungOp','titikFokus','labelOp','samaOp','gemaLaju','garisGaya','bajiLaju','rodaLaju','kotaLaju','jamLaju','kataLaju','jalanLaju','spidoLaju','paketLaju','ruteLaju','kainLilin','motifLilin','penariLilin','penabuhLilin','jembeLilin','jemurLilin','lipatLilin','manikLilin','pitaLilin','balafonLilin','capLilin','bajuLilin','mandalaBubuk','tuangBubuk','diyaMinyak','barisDiya','mangkukBubuk','semburBubuk','untaiMarigold','terataiBubuk','merakBubuk','talamRempah','kuahKari','kembangBubuk','bonekaKayu','susunBoneka','barisBoneka','lukisBoneka','lapisBoneka','bungaRakyat','burungRakyat','kotakPernis','samovarKayu','rumahUkir','mejaRenda','papanUkir','sosokMesir','arakMesir','kolomHiero','gulungMesir','piramidaSusun','lorongPiramida','perahuNil','kumbangEmas','suryaMesir','kartusNama','rumpunPapirus','hewanMesir','buatPapirus','jalurMesir','topengEmas'].filter(ada).map(n=>DOK_RUPA[n]+(n=='kain'?G.motif:'')),
    ...['laut','ombak'].filter(ada).map(n=>d[n]),
    ...['burung','awan','uap','kelopak'].filter(ada).map(n=>'- '+d[n]+(n=='awan'&&G.awan||'')),
    ...(ada('buih')?['- buih([[x,y,r],...],{putih,teduh,tua,tinta}) gumpalan cairan bebas. Bola yang berdekatan menyatu. Pakai untuk cipratan.']:[]),
    ...['arus','cap'].filter(ada).map(n=>d[n]),
    `- sapu(t,a) pergantian adegan khas gaya ini: ${G.tirai}. Mulai di detik a, layar tertutup penuh di a+1.15, selesai di a+2.3. Ganti adegan tepat di t = a+1.15. Panggil paling akhir di draw. Pakai paling banyak dua kali.`,
    d.teks];
  return `Kamu sutradara motion graphic kelas studio dan ${G.peran}. Tulis satu video utuh sebagai fungsi JavaScript draw(t). Kodemu langsung dijalankan dan direkam jadi MP4 60 fps. Tidak ada orang yang menyuntingnya.

${isiBrief(pal[2])}

${d.kanvas}

Mesin ini sudah menggambar ${G.bahan} dengan mutu tinggi. Tugasmu: menyutradarai. Susun adegan, gerak kamera, waktu, dan benda khas topik. Jangan menggambar ulang yang sudah ada, dan jangan menamai fungsimu sama dengan nama alat.

${d.angka}

Urutan panggilan = urutan lapisan, dari belakang ke depan. Semua fungsi di bawah dipanggil langsung di draw. Hanya alat di daftar ini yang ada:
${alat.join('\n')}

Benda khas topik kamu gambar sendiri:
${G.bidang?d.benda.replace(/- bidang[\s\S]*?(?=\n- X )/,()=>G.bidang).replace('bentuk(dataPathSVG,{f,s,w}), kotak, bulat, lonjong, garis, gradasi, ','')+' Bentuk yang digambar langsung dengan X tampak datar, jadi utamakan bidang, bulat, dan kuas.':d.benda.replace('tinta = tebal kontur (6)',`tinta = tebal kontur (bawaan ${G.tinta==2.6?2.6:6}${G.tinta==2.6?'':', gaya ini pantas '+G.tinta})`)}

# Rancangan gaya ini
${G.rancang}${G.cetak&&hexOk()?`
- Tinta merah otomatis tercetak memakai warna brand ${D.warna}. Gambar saja dengan ${G.cetak} seperti biasa.`:''}

${d.sutradara}

# Rancangan umum
- Satu benda atau tokoh utama dari topik ikut sepanjang video dan berubah peran. Besar, minimal sepertiga layar.
- Benda topik langsung dikenali. Benda yang kamu gambar sendiri harus jadi yang paling rapi di layar: 15–30 bentuk, dengan tebal, tepi, sambungan, bahan kedua, label, bekas pakai, dan bayangan. Hindari siluet dari lingkaran dan kotak polos.
- Latar, jarak, dan susunan harus terasa beda di tiap adegan. Pindah adegan lewat gerak bersambung atau sapu.
- Setiap nilai yang berganti antar adegan memakai p(t,...) supaya tidak meloncat. Hanya sapu yang boleh menutupi pergantian mendadak.
- Frame pertama sudah berisi benda. Teks pembuka mulai di detik -0.4 supaya sudah terbaca di frame awal.
- Selalu ada gerak kecil di tiap lapis. Gerak besar memakai ancang, io, atau out, 0,8–2 detik.
- Teks inti di x ${a0}–${a1}, y ${b0}–${b1}, di bagian latar yang tenang, contohnya teks(...,${tx},${ty},...). Judul ${tegak?'100–130':'84–120'} px, teks lain minimal 48 px, label minimal 40 px. Satu judul maksimal 3 baris.
- Benda, matahari, dan puncak gambar jangan berada di belakang teks.
- Teks di tempat yang sama: yang lama selesai minimal 0,5 detik sebelum yang baru mulai. Tampil minimal 0,4 detik per kata. Tidak boleh 1 detik tanpa teks.
- Saat sapu(t,a): teks ikut tertutup, jadi teks lama cukup selesai di a+1.1 dan teks baru mulai di a+1.2.

# Contoh mutu yang dituju
Video 30 detik di layar 1080×1920 dengan topik lain. Tiru cara menyusun lapisan, kerapatan titik, dan waktunya. Jangan menyalin benda, cerita, atau teksnya.${tegak?'':` Layarmu ${W}×${H}, jadi hitung ulang semua letak dan ukuran.`}
\`\`\`js
${G.contoh}
\`\`\`
${gambar?'\n# Gambar terlampir\nEnam frame dari contoh di atas. Capai mutu ini dengan adegan, benda, dan cerita dari topikmu sendiri.\n':''}
# Jawaban
Balas hanya satu blok kode \`\`\`js berisi fungsi bantu per adegan dan function draw(t). Sekitar 110–220 baris padat. Tanpa penjelasan di luar kode.`};
