// Rute dan kerangka halaman
import {panggil} from './inti.js';
import {ikon} from './kartu.js';
import {dengar,sibuk} from './pabrik.js';
import beranda from './hal-beranda.js';
import gaya from './hal-gaya.js';
import buat from './hal-buat.js';
import riwayat from './hal-riwayat.js';
import masuk from './hal-masuk.js';

export const sesi={masuk:false,tahu:false};
export const segarSesi=async()=>{try{Object.assign(sesi,await (await panggil('masuk')).json(),{tahu:true})}catch{sesi.tahu=false}return sesi};
const logo='<a class="logo" href="/"><img src="/ikon.svg" alt="" width="42" height="45"><span>5150<small>Motion Studio</small></span></a>';
const aktif=(ke,jalur)=>(ke=='/'?jalur=='/':jalur.startsWith(ke))?' aria-current="page"':'';
const situs=j=>`<header class="kepala"><div class="wadah">${logo}<nav aria-label="Utama">${[['/','Beranda'],['/gaya','Gaya'],['/buat','Buat video'],['/riwayat','Riwayat']].map(([k,l])=>`<a href="${k}"${aktif(k,j)}>${l}</a>`).join('')}</nav><a class="t" href="${sesi.masuk?'/buat':'/masuk'}">${sesi.masuk?'Buka studio':'Masuk'} ${ikon(sesi.masuk?'film':'masuk')}</a><button class="menu" type="button" aria-label="Menu" aria-expanded="false">${ikon('menu')}</button></div></header>
<main id="isi" tabindex="-1"></main>
<footer><div class="wadah"><div class="kol"><div>${logo}</div><div><h3>Studio</h3><ul><li><a href="/buat">Buat video</a><li><a href="/gaya">115 gaya</a><li><a href="/riwayat">Riwayat</a></ul></div><div><h3>Gaya</h3><ul><li><a href="/gaya?mesin=organik">Mesin organik</a><li><a href="/gaya?kategori=artistik-nusantara">Nusantara</a><li><a href="/gaya?kategori=data-infografis">Data</a><li><a href="/gaya?kategori=tech-produk">Teknologi</a></ul></div><div><h3>Model</h3><ul><li>GPT Astra 6.3<li>Claude Opus 5.5<li>Gemini TTS</ul></div></div><div class="akhir">© 2026 5150 Motion Studio</div></div></footer>`;
const studio=j=>`<div class="studio"><aside class="sisi">${logo}<button class="menu" type="button" aria-label="Menu" aria-expanded="false">${ikon('menu')}</button><div class="utama"><a class="t pucat" href="/buat">Buat video ${ikon('film')}</a></div><nav aria-label="Studio"><h2>Studio</h2><ul><li><a href="/buat"${aktif('/buat',j)}>${ikon('film')}Buat video</a><li><a href="/gaya">${ikon('kisi')}Gaya</a><li><a href="/riwayat"${aktif('/riwayat',j)}>${ikon('jam')}Riwayat</a></ul><h2>Akun</h2><ul><li>${sesi.masuk?`<button type="button" id="keluar">${ikon('keluar')}Keluar</button>`:`<a href="/masuk?ke=${encodeURIComponent(j)}">${ikon('masuk')}Masuk</a>`}</ul></nav><small>© 2026 5150 Motion Studio</small></aside><main id="isi" class="ruang" tabindex="-1"></main></div>`;

const RUTE=[[/^\/$/,beranda,situs,'5150 Motion Studio'],[/^\/gaya\/?$/,gaya,situs,'115 gaya'],[/^\/buat(?:\/([\w-]+))?\/?$/,buat,studio,'Buat video'],[/^\/riwayat\/?$/,riwayat,studio,'Riwayat'],[/^\/masuk\/?$/,masuk,situs,'Masuk']];
const app=document.getElementById('app');let bersih;
const gambar=(kePuncak=true)=>{
  const j=location.pathname,r=RUTE.find(([p])=>p.test(j));bersih?.();bersih=null;
  const [,hal,rangka,judul]=r||[0,el=>{el.innerHTML='<div class="wadah"><div class="kop"><h1>Halaman tidak ada</h1><p>Alamatnya salah atau sudah dipindah.</p></div><div class="aksi"><a class="t" href="/">Ke beranda</a></div></div>'},situs,'Halaman tidak ada'];
  document.title=judul=='5150 Motion Studio'?judul:judul+' | 5150 Motion Studio';
  app.innerHTML=rangka(j);bersih=hal(document.getElementById('isi'),r?.[0].exec(j)[1]);
  if(kePuncak)scrollTo({top:0,behavior:'instant'})};
export const ke=(u,ganti)=>{history[ganti?'replaceState':'pushState'](null,'',u);gambar()};
addEventListener('popstate',()=>gambar(false));
app.addEventListener('click',async e=>{
  const m=e.target.closest('.menu');if(m){const n=m.parentElement.querySelector('nav'),b=n.classList.toggle('buka');m.setAttribute('aria-expanded',b);return}
  if(e.target.closest('#keluar')){await fetch('/api/masuk',{method:'DELETE'}).catch(()=>0);await segarSesi();return ke('/')}
  const a=e.target.closest('a[href^="/"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
  e.preventDefault();if(a.getAttribute('href')!=location.pathname+location.search)ke(a.getAttribute('href'));else scrollTo(0,0)});
// Judul tab ikut memberi tahu saat video masih dikerjakan
let dulu=false;dengar(()=>{const s=sibuk();if(s!=dulu){dulu=s;document.title=document.title.replace(/^▶ /,'');if(s)document.title='▶ '+document.title}});
await segarSesi();gambar();
