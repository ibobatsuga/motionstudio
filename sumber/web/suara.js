// Voice-over: naskah per kalimat, suara Gemini, lalu disusun jadi satu jalur sepanjang video
import {adeganUntuk,brief,panggil} from './inti.js';

export const PENGISI=[['Kore','tegas'],['Puck','ceria'],['Charon','informatif'],['Aoede','ringan'],['Sulafat','hangat'],['Achird','ramah'],['Leda','muda'],['Fenrir','bersemangat'],['Gacrux','dewasa'],['Achernar','lembut'],['Algieba','halus'],['Sadaltager','berpengetahuan']];
const HZ=48000,KATA=2.1;
export const baris=s=>s.split('\n').map(x=>x.trim()).filter(Boolean);
export const petunjukNaskah=d=>`Tulis naskah voice-over untuk video motion graphic ${d.durasi} detik.

${brief(d)}

# Aturan
- ${adeganUntuk(d.durasi)} kalimat, satu kalimat per baris. Seluruhnya paling banyak ${Math.floor((d.durasi-2)*KATA)} kata.
- Kalimat pertama berupa pertanyaan atau kejutan, maksimal 7 kata.
- Kalimat terakhir menutup${d.cta?.trim()?' dengan ajakan di atas':' gagasan utama'}.
- Bahasa lisan yang wajar diucapkan. Tulis angka, satuan, dan singkatan dengan huruf sesuai cara membacanya.
- Jangan mengarang angka, kutipan, atau fakta yang tidak ada di brief.

Balas hanya kalimat-kalimat itu. Tanpa nomor, tanda kutip, judul, atau petunjuk adegan.`;
export const rapikan=s=>baris(s.replace(/```\w*/g,'')).map(x=>x.replace(/^(?:[-*•]|\d+[.)])\s*/,'').replace(/^["“](.*)["”]$/,'$1').trim()).filter(Boolean).join('\n');

const ucap=async(teks,d,signal)=>{
  const r=await panggil('suara',{teks,pengisi:d.pengisi,logat:(d.logat||'').trim()||'nada '+d.nada.toLowerCase()},{signal});
  const pcm=(await new OfflineAudioContext(1,HZ,HZ).decodeAudioData(await r.arrayBuffer())).getChannelData(0);
  // Buang hening di awal dan akhir supaya waktunya tepat
  let a=0,b=pcm.length;while(a<b&&Math.abs(pcm[a])<.008)a++;while(b>a&&Math.abs(pcm[b-1])<.008)b--;
  if(b-a<HZ*.1)throw {kode:'suara',pesan:'Suara yang diterima kosong. Ubah kalimatnya.'};
  return pcm.subarray(Math.max(0,a-HZ*.03|0),Math.min(pcm.length,b+HZ*.08|0))};
export const contoh=async(d,signal)=>{const pcm=await ucap(baris(d.naskah)[0]||'Halo, ini contoh suaraku untuk videomu.',d,signal),c=new AudioContext(),b=c.createBuffer(1,pcm.length,HZ),s=c.createBufferSource();b.copyToChannel(pcm,0);s.buffer=b;s.connect(c.destination);s.start();s.onended=()=>c.close()};

// Letakkan potongan suara berurutan. Video memanjang bila suaranya tidak cukup
export const tata=(potong,durasi)=>{
  const L=potong.map(p=>p.length/HZ),T=L.reduce((a,b)=>a+b,0),n=L.length,awal=.35,ekor=1.5;
  const jeda=n>1?Math.min(1.6,Math.max(.25,(durasi-awal-ekor-T)/(n-1))):0,D=Math.max(durasi,Math.ceil(awal+T+jeda*(n-1)+1));
  let t=awal;return {durasi:D,waktu:L.map(l=>{const w={mulai:t,selesai:t+l};t+=l+jeda;return w})}};
export const susun=async(d,signal,lapor)=>{
  const K=baris(d.naskah),P=[];let i=0,jadi=0;
  // Tiga kalimat sekaligus, urutan tetap terjaga
  await Promise.all([0,1,2].map(async()=>{while(i<K.length){const j=i++;P[j]=await ucap(K[j],d,signal);lapor(++jadi,K.length)}}));
  const {durasi,waktu}=tata(P,d.durasi),pcm=new Float32Array(durasi*HZ);
  P.forEach((p,j)=>pcm.set(p.subarray(0,pcm.length-Math.round(waktu[j].mulai*HZ)),Math.round(waktu[j].mulai*HZ)));
  let puncak=0;for(const v of pcm)puncak=Math.max(puncak,Math.abs(v));
  const k=Math.min(4,.84/puncak);for(let j=0;j<pcm.length;j++)pcm[j]*=k;
  return {durasi,pcm,kalimat:K.map((teks,j)=>({teks,...waktu[j]}))}};
