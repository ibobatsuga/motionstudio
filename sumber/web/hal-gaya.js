import {CATS,STYLES} from './data.js';
import {CAT,GOAL,esc} from './inti.js';
import {fontGaya,hidupkan,ikon,kartu} from './kartu.js';

const PER=20;
export const cariGaya=({q='',kategori='',tujuan='',mesin=''})=>{const w=q.toLowerCase().split(/\s+/).filter(Boolean);return STYLES.filter(s=>(!kategori||s.cat==kategori)&&(!tujuan||s.goals.includes(tujuan))&&(!mesin||(mesin=='organik')==!!s.air)&&w.every(x=>[s.name,s.desc,CAT[s.cat],...s.topics,...s.goals].join(' ').toLowerCase().includes(x)))};
export default el=>{
  const u=new URLSearchParams(location.search),f=Object.fromEntries(['q','kategori','tujuan','mesin'].map(k=>[k,u.get(k)||'']));let n=+u.get('n')||PER;
  const op=(v,l,p)=>`<option value="${v}"${v==p?' selected':''}>${esc(l)}</option>`;
  el.innerHTML=`<div class="wadah"><div class="kop"><h1>Jelajahi gaya</h1><p>115 gaya. Tidak ada yang kembar.</p></div>
  <div class="saring"><label class="kotak-i">${ikon('cari')}<input type="search" id="q" aria-label="Cari gaya" placeholder="Cari: batik, piksel, diskon" value="${esc(f.q)}"></label>
  <label class="kotak-i">${ikon('kisi')}<select id="kategori" aria-label="Kategori">${op('','Semua kategori',f.kategori)}${CATS.map(([k,l])=>op(k,l,f.kategori)).join('')}</select></label>
  <label class="kotak-i">${ikon('arah')}<select id="tujuan" aria-label="Tujuan">${op('','Semua tujuan',f.tujuan)}${Object.entries(GOAL).map(([k,l])=>op(k,l,f.tujuan)).join('')}</select></label>
  <label class="kotak-i">${ikon('mesin')}<select id="mesin" aria-label="Mesin gambar">${op('','Semua mesin',f.mesin)}${op('organik','Organik',f.mesin)}${op('vektor','Vektor',f.mesin)}</select></label></div>
  <p class="jumlah" aria-live="polite"></p><div class="petak"></div><div class="kosong" hidden><h2>Tidak ada gaya yang cocok</h2><p>Coba kata lain atau hapus saringannya.</p><button class="t" id="hapus" type="button">Hapus saringan</button></div><div class="muat"><button class="t pucat" type="button">Muat lagi</button></div></div>`;
  const $=s=>el.querySelector(s),petak=$('.petak');let r;
  const alamat=()=>{const p=new URLSearchParams(Object.entries(f).filter(([,v])=>v));if(n>PER)p.set('n',n);history.replaceState(null,'','/gaya'+(p.size?'?'+p:''))};
  const isi=(dari=0)=>{const v=r.slice(dari,n);fontGaya(v);if(!dari)petak.innerHTML='';petak.insertAdjacentHTML('beforeend',v.map(kartu).join(''));hidupkan(petak);
    $('.jumlah').textContent=r.length==STYLES.length?`${r.length} gaya`:`${r.length} dari ${STYLES.length} gaya`;$('.kosong').hidden=!!r.length;$('.muat').hidden=r.length<=n};
  const saring=()=>{r=cariGaya(f);isi()};
  el.querySelectorAll('.saring input,.saring select').forEach(i=>i.oninput=()=>{f[i.id]=i.value;n=PER;alamat();saring()});
  $('#hapus').onclick=()=>{for(const i of el.querySelectorAll('.saring input,.saring select'))i.value=f[i.id]='';alamat();saring();$('#q').focus()};
  $('.muat button').onclick=()=>{const d=n;n+=PER;alamat();isi(d);petak.children[d]?.focus({preventScroll:true})};
  saring()};
