// Menyusun petunjuk lengkap untuk model: brief, gaya, alat gambar, dan contoh
import {TEBAL,adegan} from './data.js';
import {SIZE,compose,ink,okHex} from './inti.js';

let cur,D,narasi;
const hexOk=()=>okHex(D.warna),isiBrief=tk=>compose(cur,D,{narasi,tk});
// Mesin organik memakai WebGL2. Perangkat tanpa WebGL2 tetap memakai mesin biasa
const bisaAir=(()=>{try{return !!new OffscreenCanvas(1,1).getContext('webgl2',{failIfMajorPerformanceCaveat:true}).getExtension('EXT_color_buffer_float')}catch{return false}})(),pakaiAir=()=>bisaAir&&!!cur.air;
const petunjuk=gambar=>{
  if(pakaiAir())return petunjukAir(gambar);
  const s=cur,[W,H]=SIZE[D.rasio],pal=[...s.pal],tegak=H>W*1.5;pal[2]=ink(s.pal);if(hexOk())pal[3]=D.warna;
  const aman=tegak?[70,190,W-70,H-290]:[60,60,W-60,H-60],rupa0=adegan(s,'',hexOk()?D.warna:0).match(/<svg[\s\S]*<\/svg>/)[0].replace(/ class="[^"]*"| stroke-line(cap|join)="round"/g,'').replace(/(\.\d)\d+/g,'$1');
  // Jalur panjang dititipkan ke mesin sebagai K[i], jadi model bisa memakai bentuk kartu tanpa menyalinnya
  const K=[],alas=document.createElement('div');alas.style.cssText='position:fixed;visibility:hidden';alas.innerHTML=rupa0;document.body.append(alas);
  for(const q of alas.querySelectorAll('path')){const d=q.getAttribute('d')||'';if(d.length<50)continue;const b=q.getBBox(),i=K.indexOf(d);q.setAttribute('jalur',`K[${i<0?K.push(d)-1:i}]`);q.setAttribute('kotak',[b.x,b.y,b.width,b.height].map(Math.round).join(' '));q.removeAttribute('d')}
  const rupa=alas.innerHTML;alas.remove();
  return {W,H,K,D:+D.durasi,P:pal,F:s.head,B:s.body,AMAN:aman,TB:TEBAL,teks:`Kamu sutradara motion graphic kelas studio dan programmer Canvas 2D. Tulis satu video utuh sebagai fungsi JavaScript draw(t). Kodemu langsung dijalankan dan direkam jadi MP4. Tidak ada orang yang menyuntingnya.

${isiBrief()}

# Kanvas
Layar ${W}×${H}, t dari 0 sampai ${D.durasi} detik. draw(t) melukis satu frame penuh dan harus selalu memberi gambar sama untuk t yang sama. Frame dilukis berurutan maupun acak, jadi jangan menyimpan status antar frame. Hanya gambar diam di waktu t: tanpa Math.random, Date, requestAnimationFrame, DOM, gambar luar, atau jaringan.

Sudah tersedia, jangan ditulis ulang:
- W, H, D (durasi), X (konteks Canvas 2D, boleh dipakai langsung), P = ${JSON.stringify(pal)} (latar, latar kedua, teks, aksen utama, aksen 2, aksen 3), F = "${s.head}" (judul), B = "${s.body}" (teks lain).
- p(t,a,b,ease) progres 0..1 dari detik a ke b. ease: io (bawaan), out, back (memantul), atau lurus, ditulis tanpa kutip. Juga mix(a,b,k), lim(x), rand(i) 0..1 tetap, angka(n,desimal) format Indonesia, campur(hexA,hexB,k).
- taruh(x,y,rotasiDerajat,skala,()=>{...},tembus) menggambar sekelompok benda dengan pusat (0,0) di (x,y). Skala angka atau [zx,zy].
- bentuk(dataPathSVG,{f,s,w,a,x,y,r,z,bayang}) isi, garis, tebal garis, tembus, posisi, putar, skala. kotak(x,y,w,h,radius,isi,o), bulat(x,y,r,isi,o), lonjong(x,y,rx,ry,isi,o). bayang:[geserY,blur,warna].
- garis([[x,y],...],j,{s,w,halus:1}) garis yang tergambar sampai bagian j 0..1. Mengembalikan ujungnya {x,y,r}.
- gradasi(x0,y0,x1,y1,[warna,...]) untuk isi. pendar(x,y,r,warnaHex,tembus) cahaya lembut. butir(k) tekstur kertas seluruh layar, panggil paling akhir, k sekitar 0.1.
- teks(isi,x,y,ukuran,t,mulai,selesai,o) teks dengan animasi masuk dan keluar, otomatis membungkus baris dan mengecil supaya muat. y = garis dasar baris pertama, baris berikutnya ke bawah. selesai 0 = tetap sampai akhir. o: f font, w tebal, c warna hex, r 'tengah'|'kiri'|'kanan', l lebar maksimum, baris jumlah baris maksimum (3), lh, masuk 'naik'|'pop'|'geser'|'ketik'|'langsung', latar {c,pad,r} kotak di belakang teks, garis {c,w} garis luar huruf, bayang, miring, label:1 untuk angka dan label kecil di dalam gambar. Mengembalikan kotaknya {x0,y0,x1,y1,z} atau null saat tidak tampil.
Semua tulisan wajib lewat teks().

# Rancangan
- Pilih satu benda utama dari topik. Benda itu besar (minimal sepertiga layar), ikut sepanjang video, dan berubah peran di tiap adegan.
- Gambar menjelaskan, teks menegaskan. Jangan membuat salindia berisi teks.
- Frame pertama sudah berisi benda dan teks pembuka mulai di detik 0–0,2.
- Pindah adegan lewat bentuk yang berubah: membesar jadi latar, terbelah, terlipat, kamera bergeser. Jangan sekadar memudar. Latar ikut berubah di tiap adegan.
- Beri tiap benda bayangan, sisi terang, dan detail khas. Kotak dan lingkaran polos belum selesai. Isi latar dengan unsur gaya, jangan kosong.
- Gerak punya ancang-ancang dan pantulan, masuk berurutan, dan selalu ada gerak kecil (sin) supaya gambar tidak pernah diam.
- Teks inti di x ${aman[0]}–${aman[2]}, y ${aman[1]}–${aman[3]}. Judul ${tegak?'100–160':'80–130'} px, teks lain minimal 46 px, label minimal 32 px.
- Sediakan daerah khusus untuk teks di tiap adegan. Benda tidak boleh menutupi teks, dan dua teks tidak boleh bertumpuk. Teks lama selesai minimal 0,3 detik sebelum teks baru mulai di tempat yang sama.
- Teks di dalam benda diberi l sekitar 75% lebar benda itu, supaya tidak menyentuh tepinya.
- Teks tampil minimal 0,4 detik per kata. Tidak boleh ada jeda tanpa teks 1 detik atau lebih.
- Warna teks harus kontras dengan latar tepat di belakangnya. Kalau ramai, pakai latar.

# Contoh rupa gaya ini
${gambar?'Gambar terlampir dan SVG 400×500 di bawah adalah':'SVG 400×500 di bawah adalah'} kartu contoh gaya "${s.name}". Videomu harus tampak sekelas dan segaya dengan kartu itu: siluet utuh, garis tepi, lapisan warna, dan isi latar yang penuh. Ambil bahasa bentuk, tebal garis, lapisan, dan detailnya. ${K.length?`Bentuk panjang disimpan di larik K dan sudah tersedia: jalur="K[3]" kotak="x y lebar tinggi" berarti bentuk(K[3],{f:'#...',s:'#...',w:4}). Kartu itu selebar 400, jadi bungkus dengan taruh(x,y,0,skala,()=>{...}) dan geser titik tengahnya. Untuk memotong: X.clip(new Path2D(K[0])). Pakai bentuk K yang cocok dengan topik supaya gambarnya setara kartu, beri gerak dan peran sendiri, lalu tambah benda lain yang topik butuhkan.`:'Data path-nya boleh dipakai ulang lewat bentuk() dengan skala, kalau cocok dengan topik.'} Jangan menyalin teks atau angkanya.
${rupa.length>16000?rupa.slice(0,16000)+'… (dipotong)':rupa}

# Jawaban
Balas hanya satu blok kode \`\`\`js berisi fungsi bantu per adegan dan function draw(t). Sekitar 150–280 baris padat. Tanpa penjelasan di luar kode.`}};
/*AIR*/
// Kartu gaya sebagai gambar, supaya model melihat rupa yang dituju
const potret=async()=>{const s=adegan(cur,'',hexOk()?D.warna:0).match(/<svg[\s\S]*<\/svg>/)[0].replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" '),i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);await i.decode();const c=document.createElement('canvas');c.width=800;c.height=1000;const x=c.getContext('2d');x.fillStyle=cur.pal[0];x.fillRect(0,0,800,1000);x.drawImage(i,0,0);return new Promise(r=>c.toBlob(r,'image/jpeg',.88))};

// Petunjuk untuk satu video, sama persis untuk semua model
export const siapkan=async(gaya,isian,n)=>{
  cur=gaya;D=isian;narasi=n;
  const gambar=await (pakaiAir()?fetch('/mesin/acuan/'+gaya.air+'.jpg').then(r=>r.ok?r.blob():null):potret()).catch(()=>null);
  cur=gaya;D=isian;narasi=n;
  return {o:petunjuk(gambar),gambar,alatAir:ALAT_AIR}};
