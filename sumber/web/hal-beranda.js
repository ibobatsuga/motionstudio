import {CATS,STYLES,adegan} from './data.js';
import {GAYA,CAT,esc,slug} from './inti.js';
import {fontGaya,hidupkan,ikon,kartu,pil} from './kartu.js';

const G=n=>n.map(x=>GAYA.get(x));
const PENTAS=G(['mega-mendung','krom-cair','cat-air-dongeng','ombak-ukiyo','senja-synthwave','topeng-bali','bento-produk','kaca-patri','neon-papan']);
const UTAMA=G(['wayang-kulit','tanah-liat','kota-isometrik','pinisi-laut','jaringan-saraf','pola-memphis','rajut-hangat','dasbor-malam']);
const MIRING=G(['buku-pop-up','obral-kilat','mosaik-maroko','kinetik-tebal','flanel-jahit','peta-titik']);
// Lorong perspektif di belakang judul
const kisi=()=>{const [l,a,r,b]=[640,300,1280,640];let d='';for(let i=0;i<=16;i++){const k=i/16,x=l+(r-l)*k,y=a+(b-a)*k;d+=`M${x} ${a}V${b}M${l} ${y}H${r}M${x} ${a}L${-900+3720*k} -420M${x} ${b}L${-900+3720*k} 1360M${l} ${y}L-900 ${-420+1780*k}M${r} ${y}L2820 ${-420+1780*k}`}
  for(const k of [.06,.14,.25,.4,.6])d+=`M${l-1540*k} ${a-720*k}H${r+1540*k}V${b+720*k}H${l-1540*k}Z`;return `<svg class="kisi" viewBox="0 0 1920 940" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="${d}"/></svg>`};
const bintang=(x,y,z)=>`<svg class="bintang" style="left:${x}%;top:${y}%" width="${z}" height="${z}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12C8 11 11 8 12 0Z"/></svg>`;

export default el=>{
  const dua=STYLES.filter((s,i)=>i%2),satu=STYLES.filter((s,i)=>!(i%2)),putar=L=>(L=L.slice(0,26).map(pil).join(''),L+L);
  el.innerHTML=`<section class="hero">${kisi()}${bintang(18,24,24)}${bintang(82,36,34)}${bintang(87,20,18)}
  <h1>Satu brief, dua model,<br>satu video terbaik</h1><p>Pilih satu dari 115 gaya motion graphic. GPT Astra 6.3 dan Claude Opus 5.5 menulis animasinya. Kamu yang memilih pemenangnya.</p>
  <div class="aksi"><a class="t" href="/buat">Buat video ${ikon('panah')}</a><a class="t pucat" href="/gaya">Lihat 115 gaya ${ikon('panah')}</a></div>
  <div class="pentas">${PENTAS.map((s,i)=>`<a href="/buat/${slug(s.name)}" data-i="${i}">${adegan(s)}<b>${esc(s.name)}</b><small>${esc(CAT[s.cat])}</small></a>`).join('')}</div>
  <div class="geser"><button class="bulat" type="button" data-g="-1" aria-label="Gaya sebelumnya">${ikon('kiri')}</button><output aria-live="off"></output><button class="bulat" type="button" data-g="1" aria-label="Gaya berikutnya">${ikon('kanan')}</button></div></section>
  <section class="blok wadah"><div class="judul"><h2>Gaya pilihan</h2><a class="lebih" href="/gaya">Semua gaya ${ikon('kanan')}</a></div><div class="petak">${UTAMA.map(kartu).join('')}</div></section>
  <section class="blok wadah"><div class="judul"><h2>Mulai dari kategori</h2></div><div class="kategori">${CATS.map(([k,l])=>{const L=STYLES.filter(s=>s.cat==k);return `<a href="/gaya?kategori=${k}">${adegan(L.find(s=>s.air&&!PENTAS.includes(s))||L[1])}<b>${esc(l)}</b><small>${L.length} gaya</small></a>`}).join('')}</div></section>
  <section class="pita" aria-label="Nama-nama gaya"><strong aria-hidden="true">115 Gaya</strong><h2>Setiap gaya punya rupa sendiri</h2><div class="jalan" aria-hidden="true">${putar(satu)}</div><div class="jalan balik" aria-hidden="true">${putar(dua)}</div></section>
  <section class="blok wadah"><h2 class="tengah">Dari ide ke MP4 dalam empat langkah</h2><ol class="langkah">${[['kisi','Pilih gaya','Cari menurut kategori, tujuan, atau topik.','#e08bb0'],['tulis','Isi brief','Topik, durasi, ukuran, dan warna brand.','#7fb2ff'],['mik','Tambah suara','Naskah ditulis AI, lalu dibacakan Gemini.','#5fe0c0'],['adu','Pilih pemenang','Bandingkan dua hasil, simpan MP4-nya.','#e7b95c']].map(([i,j,k,w],n)=>`<li><span style="border-color:${w}">${ikon(i)}</span><small>LANGKAH ${n+1}</small><h3>${j}</h3><p>${k}</p></li>`).join('')}</ol></section>
  <section class="wadah"><div class="ajak"><div><h2>Punya ide? Jadikan video sekarang</h2><div class="aksi"><a class="t gelap" href="/buat">Buat video ${ikon('panah')}</a><a class="t gelap" href="/gaya">Pilih gaya ${ikon('panah')}</a></div></div><div class="miring" aria-hidden="true">${MIRING.map(s=>adegan(s)).join('')}</div></div></section>`;
  fontGaya([...PENTAS,...UTAMA]);el.querySelectorAll('.petak').forEach(hidupkan);
  // Komidi kartu: yang di tengah bergerak, lainnya menunggu
  const K=[...el.querySelectorAll('.pentas a')],N=K.length,out=el.querySelector('output'),pentas=el.querySelector('.pentas');let c=3,henti=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const atur=()=>{K.forEach((k,i)=>{let o=(i-c+N)%N;if(o>N/2)o-=N;k.dataset.o=o;k.style.cssText=`--o:${o};--a:${Math.abs(o)};--t:${Math.abs(o)>3?0:1}`;k.classList.toggle('play',!o);k.tabIndex=o?-1:0});out.textContent=`${c+1} / ${N}`};
  atur();el.querySelector('.geser').onclick=e=>{const b=e.target.closest('[data-g]');if(b){c=(c+ +b.dataset.g+N)%N;henti=true;atur()}};
  pentas.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.dataset.o!='0'){e.preventDefault();e.stopPropagation();c=+a.dataset.i;henti=true;atur()}});
  pentas.onpointerenter=()=>henti||=2;pentas.onpointerleave=()=>{if(henti==2)henti=false};
  const T=setInterval(()=>{if(!henti&&!document.hidden){c=(c+1)%N;atur()}},4200);return ()=>clearInterval(T)};
