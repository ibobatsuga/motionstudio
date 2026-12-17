import {panggil} from './inti.js';
import {ikon} from './kartu.js';
import {ke,segarSesi,sesi} from './app.js';

export default el=>{
  // Hanya alamat di situs ini yang boleh jadi tujuan
  const t=new URLSearchParams(location.search).get('ke')||'/buat',tuju=/^\/(?!\/)[\w\-/]*$/.test(t)?t:'/buat';
  if(sesi.masuk){queueMicrotask(()=>ke(tuju,true));return}
  el.innerHTML=`<div class="wadah"><div class="kop"><h1>Masuk</h1><p>Membuat video memakai saldo pemilik studio.</p></div>
  <form class="masuk isian" novalidate><label><span>Kode akses</span><input name="kode" type="password" autocomplete="current-password" required aria-describedby="salah"></label><p class="galat" id="salah" role="alert" hidden></p><button class="t">Masuk ${ikon('panah')}</button></form></div>`;
  const f=el.querySelector('form'),s=el.querySelector('#salah'),b=f.querySelector('button'),kata=x=>{s.textContent=x;s.hidden=!x};
  if(sesi.tahu&&!sesi.kodeSiap)kata('KODE_AKSES belum diisi di server. Isi di Vercel, minimal 12 karakter, lalu deploy ulang.');
  f.kode.focus();
  f.onsubmit=async e=>{e.preventDefault();if(!f.kode.value)return kata('Tulis kode aksesnya dulu.');
    b.disabled=true;kata('');
    try{await panggil('masuk',{kode:f.kode.value});await segarSesi();ke(tuju,true)}catch(x){kata(x.pesan);b.disabled=false;f.kode.select()}}};
