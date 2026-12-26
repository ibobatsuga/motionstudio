// Pabrik video: model menulis draw(t), mesin memeriksa, model membetulkan, mesin merekam MP4.
// Dua model bisa bekerja bersamaan dari petunjuk yang sama persis
import {angka,panggil,slug} from './inti.js';
import {petunjukNaskah,rapikan,susun} from './suara.js';
import {taruh} from './gudang.js';
import {muatFont} from './kartu.js';

export const MODEL={gpt:'GPT Astra 6.3',claude:'Claude Opus 5.5'};
export const bisa=!!(self.VideoEncoder&&self.OffscreenCanvas&&self.Worker);
// Satu proyek berjalan pada satu waktu. Halaman mendengarkan perubahannya
export const proyek={kini:null};
const telinga=new Set(),kabar=()=>telinga.forEach(f=>f());
export const dengar=f=>{telinga.add(f);return ()=>telinga.delete(f)};
export const sibuk=()=>!!proyek.kini&&!proyek.kini.usai;

// Satu permintaan ke server. Jawaban berupa baris JSON
const tulis=async(model,pesan,signal,lapor)=>{
  const r=await panggil('tulis',{model,pesan},{signal}),baca=r.body.pipeThrough(new TextDecoderStream()).getReader();
  let teks='',sisa='',akhir;
  try{for(;;){const {done,value}=await baca.read();if(done)break;sisa+=value;const b=sisa.split('\n');sisa=b.pop();
    for(const l of b){const o=JSON.parse(l);if(o.t){teks+=o.t;lapor(teks.length)}else if(o.galat)throw o.galat;else if(o.selesai)akhir=o.selesai}}}
  catch(e){if(signal.aborted)throw {kode:'batal',pesan:'Dihentikan.'};if(e.kode&&teks.length<400)throw e;if(!e.kode&&teks.length<400)throw {kode:'sambungan',pesan:'Sambungan ke server terputus. Coba lagi.'}}
  if(akhir?.alasan=='ditolak')throw {kode:'ditolak',pesan:`${MODEL[model]} menolak topik ini. Ubah topiknya.`};
  return {teks,tuntas:akhir?.alasan=='selesai',...akhir}};
const minta=async(j,pesan,gambar,lapor=()=>0)=>{
  let isi='';
  for(let i=0;i<4;i++){
    const p=isi?[...pesan,{peran:'model',isi},{peran:'orang',isi:'Jawabanmu terpotong. Lanjutkan persis dari huruf terakhir. Jangan mengulang, jangan membuka blok kode baru.'}]:gambar?[...pesan.slice(0,-1),{...pesan.at(-1),gambar}]:pesan;
    const r=await tulis(j.model,p,j.ctl.signal,n=>lapor(isi.length+n));
    j.biaya+=r.biaya||0;j.token+=(r.token?.masuk||0)+(r.token?.cache||0)+(r.token?.keluar||0);if(r.kira||!('biaya' in r))j.kira=true;
    if(!r.teks&&!r.tuntas)throw {kode:'lama',pesan:`${MODEL[j.model]} berpikir terlalu lama tanpa menjawab. Coba lagi, atau pilih durasi lebih pendek.`};
    isi+=isi?r.teks.replace(/^```\w*\s*\n/,''):r.teks;if(r.tuntas)break}
  return isi};

const ambil=s=>{const a=s.search(/```(?:js|javascript)?\s*\n/);if(a<0)return s;const b=s.slice(a).replace(/^```\w*\s*\n/,''),e=b.lastIndexOf('```');return e<0?b:b.slice(0,e)};
// Perbaikan datang sebagai potongan cari dan ganti, supaya cepat
export const tambal=(kode,s)=>{let n=0;for(const [,a,b] of s.matchAll(/<{5,}\s*CARI[^\n]*\n([\s\S]*?)\n={5,}[^\n]*\n([\s\S]*?)\n?>{5,}\s*GANTI/g))if(kode.split(a).length==2){kode=kode.replace(a,()=>b);n++}return n?kode:null};
const perbaiki=async(j,o,kode,masalah,gambar)=>tambal(kode,await minta(j,[{peran:'orang',isi:o.teks},{peran:'model',isi:'```js\n'+kode+'\n```'},{peran:'orang',isi:masalah+`

Jawab hanya dengan potongan perbaikan, tanpa menulis ulang seluruh kode. Tiap potongan:
<<<<<<< CARI
baris kode lama, disalin persis dan hanya muncul satu kali
=======
baris penggantinya
>>>>>>> GANTI`}],gambar));
// Bila perbaikan gagal dan sudah ada versi yang jalan, versi itu tetap direkam
const lewati=ada=>e=>{if(!ada||e.kode=='batal')throw e;return null};
const b64=async b=>{const u=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(b)});return u.slice(u.indexOf(',')+1)};

// Font dibawa ke Worker: hanya potongan Latin, dan aksara CJK yang benar-benar dipakai
const kena=(u,s)=>{const R=u.split(',').map(x=>x.trim().slice(2).split('-')).map(([a,b])=>a.includes('?')?[parseInt(a.replace(/\?/g,'0'),16),parseInt(a.replace(/\?/g,'F'),16)]:[parseInt(a,16),parseInt(b||a,16)]);return s.some(c=>R.some(([a,b])=>c>=a&&c<=b))};
const huruf=(n,kode='')=>{const r=[],cjk=[...new Set(kode.match(/[　-ヿ一-鿿]/g)||[])].map(c=>c.codePointAt(0));for(const s of document.styleSheets){let v;try{v=s.cssRules}catch{continue}for(const x of v)if(x instanceof CSSFontFaceRule){const g=k=>x.style.getPropertyValue(k),q=g('font-family').replace(/["']/g,''),u=g('unicode-range');if(n.includes(q)&&(!u||/U\+0+-0*FF\b|U\+0*100-/i.test(u)||cjk.length&&kena(u,cjk)))r.push({n:q,s:g('src'),w:g('font-weight')||'400',g:g('font-style')||'normal',u})}}return r};
let sumber;const ambilMesin=()=>sumber??=Promise.all(['mesin','air'].map(f=>fetch(`/mesin/${f}.js`).then(r=>{if(!r.ok)throw {kode:'server',pesan:'Mesin video gagal dimuat. Muat ulang halaman.'};return r.text()}))).catch(e=>{sumber=null;throw e});
// Kode model jalan di Worker terpisah, tanpa jalan ke jaringan, halaman, atau penyimpanan
const KUNCI=`for(const k of ['fetch','XMLHttpRequest','WebSocket','WebTransport','EventSource','importScripts','indexedDB','caches','BroadcastChannel','Worker'])Object.defineProperty(self,k,{value:undefined});\n`;
// Memeriksa dan merekam memakai GPU, jadi bergiliran walau dua model bekerja bersamaan
let antre=Promise.resolve();const giliran=f=>{const p=antre.then(f);antre=p.catch(()=>0);return p};
const mesin=(j,cmd,kode,o,maju)=>giliran(async()=>{
  const [inti,air]=await ambilMesin();
  return new Promise((ok,no)=>{
    if(j.ctl.signal.aborted)return no({kode:'batal',pesan:'Dihentikan.'});
    const isi=KUNCI+inti+(o.air?air:'')+'\nconst __buat=(postMessage,close)=>{"use strict";'+(o.air?'const {'+(o.alat||o.alatAir)+'}=AIR.alat;':'')+'\n',awal=isi.split('\n').length-1;
    const url=URL.createObjectURL(new Blob([`const __AWAL=${awal+1};\n`+isi+kode+'\n;return {draw}};'],{type:'text/javascript'})),w=new Worker(url);let T;
    const tutup=f=>v=>{clearTimeout(T);w.terminate();URL.revokeObjectURL(url);f(v)},
      // Di latar belakang, peramban bisa membekukan halaman lebih dari semenit. Itu bukan kode yang macet
      jaga=(sabar=0)=>{clearTimeout(T);const t0=Date.now();T=setTimeout(()=>sabar<8&&(document.hidden||Date.now()-t0>27000)?jaga(sabar+1):tutup(ok)({galat:{jenis:'kode',pesan:'draw(t) macet atau terlalu lambat'}}),25000)};
    j.ctl.signal.addEventListener('abort',()=>tutup(no)({kode:'batal',pesan:'Dihentikan.'}),{once:true});
    w.onerror=e=>{e.preventDefault();tutup(ok)({galat:{jenis:'kode',pesan:e.message||'kode tidak bisa dibaca',baris:e.lineno-awal-1}})};
    w.onmessage=({data:d})=>{if(d.maju!=null){jaga();maju?.(d)}else tutup(ok)(d)};
    jaga();w.postMessage({cmd,...o,huruf:huruf([o.F,o.B],o.air?kode+'生き甲斐':''),teks:null,pcm:cmd=='rekam'?o.pcm:null})})});

const lapor=(j,tahap,maju,kata)=>{Object.assign(j,{tahap,maju:Math.max(j.maju,maju),kata});kabar()};
const satu=async(p,j,o,kartu)=>{
  const nama=MODEL[j.model];j.mulai=Date.now();
  try{
    lapor(j,'tulis',.02,`Merancang video. Biasanya ${o.air?'5–8':'4–6'} menit.`);
    let kode=ambil(await minta(j,[{peran:'orang',isi:o.teks}],kartu,n=>lapor(j,'tulis',.05+.5*(1-Math.exp(-n/14000)),`Menulis adegan. ${angka(n)} huruf.`))),baik=null,rusak=0,tinjau=0;
    j.detikTulis=(Date.now()-j.mulai)/1000;
    for(;;){
      lapor(j,'cek',.58+tinjau*.04,'Memeriksa setiap adegan.');
      const r=await mesin(j,'cek',kode,o);
      if(r.galat){
        if(r.galat.jenis!='kode')throw r.galat;j.rusak=++rusak;
        if(rusak>2){if(baik)break;throw {pesan:`Kode dari ${nama} rusak setelah tiga kali dicoba.`}}
        lapor(j,'cek',.6,'Membetulkan kesalahan kode.');
        const b=r.galat.baris,n=kode.split('\n'),k=await perbaiki(j,o,kode,`Kode gagal dijalankan: ${r.galat.pesan}${b>0&&b<=n.length?`\nDi baris ${b}: ${n[b-1].trim().slice(0,200)}`:''}`).catch(lewati(baik));
        if(k)kode=k;continue}
      const {temuan,lembar}=r.cek;if(!baik||temuan.length<=baik.temuan.length)baik={kode,temuan};
      if(tinjau>1||(!temuan.length&&tinjau&&!o.air))break;tinjau++;
      lapor(j,'cek',.6+tinjau*.04,temuan.length?`Membetulkan ${temuan.length} temuan.`:'Meninjau hasil gambarnya.');
      const k=await perbaiki(j,o,kode,`Kode berjalan. Gambar terlampir adalah 12 frame berurutan dari video, dengan waktunya. Lihat tiap frame seperti sutradara yang ketat: benda menutupi teks, bagian melayang atau terputus, bentuk yang tidak dikenali, layar lengang, benda utama terlalu kecil, adegan yang tampak sama, gaya yang belum terasa. Tutup teksnya: apakah orang asing tahu ini apa dan apa yang terjadi? Apakah awal, puncak, dan akhirnya jelas berbeda, dan mata langsung jatuh ke tokoh? Tentukan tiga hal yang tampak paling murah, lalu betulkan.${temuan.length?'\nPemeriksaan otomatis menemukan:\n- '+temuan.slice(0,14).join('\n- '):''}\nBetulkan semua masalah nyata, dahulukan yang paling terlihat.${o.air&&tinjau>1?' Ini hasil setelah perbaikanmu. Pastikan perbaikan tadi tidak merusak gambar atau alur. Ubah hanya yang benar-benar salah. Kalau semua sudah baik, balas OK saja.':''}`,await b64(lembar)).catch(lewati(1));
      if(!k)break;kode=k}
    lapor(j,'rekam',.72,'Menunggu giliran merekam.');
    const r=await mesin(j,'rekam',baik.kode,o,({maju,b})=>{
      if(b){j.layar??=Object.assign(document.createElement('canvas'),{width:b.width,height:b.height});j.layar.getContext('2d').drawImage(b,0,0);b.close();
        if(!j.poster&&maju>.4){j.poster=1;j.layar.toBlob(x=>j.poster=x,'image/jpeg',.82)}}
      lapor(j,'rekam',.72+.28*maju,`Merekam video. ${Math.round(maju*100)}%`)});
    if(r.galat)throw r.galat;
    j.blob=new Blob([r.jadi],{type:'video/mp4'});j.url=URL.createObjectURL(j.blob);j.detik=(Date.now()-j.mulai)/1000;j.temuan=baik.temuan;
    j.berkas=slug(`${p.gaya.name} ${p.isian.topik}`).slice(0,60)+`-${j.model}.mp4`;j.id=`${p.id}-${j.model}`;
    const simpan={id:j.id,pasangan:p.id,duel:p.jalur.length>1,waktu:Date.now(),gaya:p.gaya.name,topik:p.isian.topik,model:j.model,rasio:p.isian.rasio,durasi:p.isian.durasi,detik:j.detik,token:j.token,biaya:j.biaya,kira:j.kira,temuan:j.temuan.length,berkas:j.berkas,blob:j.blob,poster:j.poster instanceof Blob?j.poster:null};
    j.tersimpan=await taruh(simpan).then(()=>true,()=>false);
    lapor(j,'selesai',1,`Selesai dalam ${Math.round(j.detik/60)||1} menit.${r.bisu?' Peramban ini tidak bisa menempelkan suara, jadi videonya tanpa suara.':''}${j.tersimpan?'':' Gagal masuk Riwayat, simpan MP4 sekarang.'}`)}
  catch(e){if(!e?.pesan)console.error(e);j.kode=e?.kode;lapor(j,'gagal',0,e?.pesan||'Video gagal dibuat. Coba lagi.')}};

const jalur=(model,ctl)=>({model,ctl,tahap:'antre',maju:0,kata:'Menunggu.',biaya:0,token:0,kira:false,rusak:0});
export const tulisNaskah=async(isian,model,signal)=>{const j={...jalur(model),ctl:{signal}};return rapikan(await minta(j,[{peran:'orang',isi:petunjukNaskah(isian)}]))};
export const buat=async(gaya,asal)=>{
  if(sibuk())return;bersihkan();
  const isian=structuredClone(asal),ctl=new AbortController(),p=proyek.kini={id:Date.now().toString(36),gaya,isian,ctl,usai:false,siap:'Menyiapkan.',jalur:(isian.model=='dua'?['gpt','claude']:[isian.model]).map(m=>jalur(m,ctl))};
  kabar();
  try{
    await muatFont([gaya.head,gaya.body]);
    let suara;
    if(isian.suara){
      if(!isian.naskah.trim()){const m=isian.model=='gpt'?'gpt':'claude';p.siap=`${MODEL[m]} menulis naskah suara.`;kabar();isian.naskah=p.naskahBaru=await tulisNaskah(isian,m,ctl.signal)}
      p.siap='Merekam voice-over.';kabar();
      suara=await susun(isian,ctl.signal,(a,b)=>{p.siap=`Merekam voice-over ${a} dari ${b}.`;kabar()});isian.durasi=suara.durasi;p.kalimat=suara.kalimat}
    p.siap='Menyiapkan petunjuk gaya.';kabar();
    const {siapkan}=await import('./petunjuk.js'),{o,gambar,alatAir}=await siapkan(gaya,isian,suara?.kalimat);
    Object.assign(o,{alatAir,pcm:suara?.pcm});const kartu=gambar&&await b64(gambar);
    p.siap='';kabar();
    await Promise.all(p.jalur.map(j=>satu(p,j,o,kartu)))}
  catch(e){if(!e?.pesan)console.error(e);p.gagal=e?.pesan||'Gagal menyiapkan video. Coba lagi.';p.kode=e?.kode}
  p.usai=true;kabar()};
export const bersihkan=()=>{for(const j of proyek.kini?.jalur||[])if(j.url)URL.revokeObjectURL(j.url);proyek.kini=null;kabar()};
addEventListener('beforeunload',e=>{if(sibuk())e.preventDefault()});
