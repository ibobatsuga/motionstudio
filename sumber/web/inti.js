// Alat bersama: data isian, warna, dan teks brief untuk model
import {STYLES,CATS} from './data.js';

export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
export const angka=(n,d=0)=>Number(n).toLocaleString('id-ID',{maximumFractionDigits:d});
export const rupiah=n=>'Rp'+angka(Math.round(n));
export const lama=d=>d>=90?`${Math.floor(d/60)} mnt ${Math.round(d%60)} dtk`:`${Math.round(d)} dtk`;
export const CAT=Object.fromEntries(CATS);
export const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const GAYA=new Map(STYLES.map(s=>[slug(s.name),s]));

export const GOAL={edukasi:'Edukasi',promosi:'Promosi',branding:'Branding',cerita:'Cerita',tutorial:'Tutorial',pengumuman:'Pengumuman',testimoni:'Testimoni',data:'Data'};
// Isian tambahan per tujuan: [label, contoh, banyak baris]
export const X={
edukasi:[['Poin penting','Satu poin per baris',1],['Perumpamaan','Seperti ember yang bocor']],
promosi:[['Nama produk','Sambal Bu Tini 200 g'],['Harga normal','Rp45.000'],['Harga promo','Rp32.000'],['Keunggulan','Satu keunggulan per baris',1],['Berlaku sampai','31 Desember']],
branding:[['Nilai utama','Jujur, rapi, dekat dengan pelanggan'],['Kesan yang ditinggalkan','Tenang dan percaya']],
cerita:[['Tokoh','Raka, kurir paket'],['Masalahnya','Paket terakhir salah alamat'],['Pesan akhir','Hal kecil bisa berarti besar']],
tutorial:[['Langkah','Satu langkah per baris',1],['Kesalahan umum','Air terlalu panas']],
pengumuman:[['Nama acara','Kelas Foto Produk'],['Waktu','Sabtu, 10.00 WIB'],['Tempat','Aula lantai 2'],['Cara ikut','Daftar lewat tautan di bio']],
testimoni:[['Kutipan asli pelanggan','Tulis persis seperti ucapannya',1],['Nama pelanggan','Bu Sari, Bandung'],['Hasil yang terukur','Pesanan naik dari 10 ke 25 per hari']],
data:[['Angka','Satu per baris, misalnya Jakarta: 10,6 juta',1],['Sumber','Nama lembaga dan tahun']]};
export const DURASI=[15,30,45,60],SIZE={'9:16':[1080,1920],'1:1':[1080,1080],'16:9':[1920,1080]};
export const adeganUntuk=d=>Math.round(2+d/7.5),kataLayar=d=>Math.round(d*7/3);

// Isian tersimpan di peramban ini
export const simpan=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch{return null}};
export const D=Object.assign({topik:'',tujuan:'',cta:'',durasi:30,rasio:'9:16',bahasa:'Indonesia',nada:'Santai',audiens:'',akhir:'tahan',brand:'',warna:'',model:'dua',suara:false,pengisi:'Kore',logat:'',naskah:'',extra:{}},simpan('studio5150')||{});
export const simpanD=()=>simpan('studio5150',D);

export const okHex=w=>/^#[0-9a-f]{6}$/i.test(w||'');
const lum=h=>[1,3,5].reduce((t,i,j)=>{const v=parseInt(h.substr(i,2),16)/255;return t+[.2126,.7152,.0722][j]*(v<=.03928?v/12.92:((v+.055)/1.055)**2.4)},0);
export const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
export const ink=([g,,k])=>ratio(g,k)>=4.5?k:ratio(g,'#111111')>ratio(g,'#ffffff')?'#111111':'#ffffff';

// Brief saja, dipakai untuk video dan untuk naskah suara
export const brief=d=>{
  const o=['# Brief','Topik: '+(d.topik||'(belum diisi)').trim(),'Tujuan: '+GOAL[d.tujuan]],ex=d.extra[d.tujuan]||{};
  for(const [l,,ml] of X[d.tujuan]){const v=(ex[l]||'').trim();if(v)o.push(ml?l+':\n'+v.split('\n').map(x=>x.trim()).filter(Boolean).map(x=>'- '+x).join('\n'):l+': '+v)}
  if(d.audiens?.trim())o.push('Penonton: '+d.audiens.trim());
  o.push('Nada: '+d.nada,'Bahasa di layar: '+(d.bahasa.trim()||'Indonesia'));
  if(d.brand?.trim())o.push('Brand: '+d.brand.trim());
  if(d.cta?.trim())o.push('Ajakan di akhir: '+d.cta.trim());
  return o.join('\n')};

// mandiri: prompt untuk disalin ke alat lain. narasi: kalimat suara beserta waktunya
export const compose=(s,d,{mandiri,narasi,tk}={})=>{
  const [W,H]=SIZE[d.rasio],[p0,p1,p2,p3,p4,p5]=s.pal,o=[];
  if(mandiri)o.push('Buat satu video motion graphic sampai jadi file MP4.','');
  o.push(brief(d),'',`# Gaya: ${s.name}`,'Rupa: '+s.look,'Gerak: '+s.motion,`Warna: latar ${p0} dan ${p1}, teks ${tk||ink(s.pal)}, aksen ${p3}, ${p4}, ${p5}`);
  if(okHex(d.warna))o.push(`Warna brand ${d.warna.toUpperCase()} menggantikan aksen utama ${p3}. Jaga teks tetap terbaca.`);
  o.push(`Font: ${s.head} untuk judul, ${s.body} untuk teks lain (Google Fonts)`,'',
  '# Alur',`${d.durasi} detik, sekitar ${adeganUntuk(d.durasi)} adegan, paling banyak ${kataLayar(d.durasi)} kata di layar.`,
  'Detik 0–2: satu pertanyaan atau kejutan, maksimal 7 kata, sudah bergerak sejak frame pertama.',
  'Tengah: satu gagasan per adegan. Gambar menjelaskan, teks hanya menegaskan. Setiap adegan lahir dari bentuk adegan sebelumnya.',
  d.akhir=='ulang'?'Akhir: frame terakhir menyambung mulus ke frame pertama.':'Akhir: kartu penutup diam minimal 2 detik'+(d.cta?.trim()?' dengan ajakan di atas.':'.'),
  'Jangan mengarang angka, kutipan, atau fakta. Kalau ada yang kurang, tulis tanpa angka.');
  if(narasi)o.push('','# Suara','Voice-over sudah direkam dan ditempelkan otomatis. Jangan menulis kode suara. Kalimat dan waktunya dalam detik:',
  ...narasi.map(n=>`- ${n.mulai.toFixed(1)} sampai ${n.selesai.toFixed(1)}: "${n.teks}"`),
  'Ganti adegan saat kalimat baru mulai. Benda yang disebut muncul tepat ketika diucapkan. Teks di layar cukup kata kunci 2–6 kata dari kalimat itu, bukan salinan utuh.');
  if(mandiri)o.push('','# Teknis',`Satu file HTML ${W}×${H}. Semua gerak dihitung dari waktu: window.duration (detik) dan window.seek(t) yang selalu memberi gambar sama untuk t yang sama. Tanpa Math.random, jam, atau animasi CSS.`,
  'Ambil frame 30 fps lewat browser headless, gabungkan dengan ffmpeg ke H.264 yuv420p.',
  'Sebelum render penuh, lihat contoh frame dari tiap adegan. Perbaiki teks terpotong, tumpang tindih, dan layar kosong.');
  return o.join('\n')};

// Panggilan ke server sendiri. Galat selalu berbentuk {kode,pesan}
export const panggil=async(jalur,isi,o={})=>{
  let r;try{r=await fetch('/api/'+jalur,{method:isi?'POST':'GET',...(isi&&{headers:{'content-type':'application/json'},body:JSON.stringify(isi)}),...o})}
  catch(e){throw o.signal?.aborted?{kode:'batal',pesan:'Dihentikan.'}:{kode:'sambungan',pesan:'Sambungan ke server terputus. Coba lagi.'}}
  if(!r.ok){const g=await r.json().catch(()=>null);throw g?.galat||{kode:'server',pesan:`Server menjawab ${r.status}. Coba lagi.`}}
  return r};
