import {angka,esc,lama,rupiah,slug} from './inti.js';
import {ikon} from './kartu.js';
import {MODEL} from './pabrik.js';
import {hapus,menangkan,semua,unduh} from './gudang.js';

const tgl=t=>new Date(t).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const rata=(L,k)=>L.length?L.reduce((a,v)=>a+v[k],0)/L.length:0;
export default el=>{
  let url=[],mati=false;const buang=()=>{url.forEach(URL.revokeObjectURL);url=[]},u=b=>{const x=URL.createObjectURL(b);url.push(x);return x};
  const muat=async()=>{
    const L=await semua().catch(()=>null);if(mati)return;buang();
    if(!L){el.innerHTML='<h1>Riwayat</h1><div class="kosong"><h2>Riwayat tidak bisa dibuka</h2><p>Peramban menutup penyimpanan, biasanya karena mode penyamaran.</p></div>';return}
    const P=[...Map.groupBy(L,v=>v.pasangan).values()].map(p=>p.sort((a,b)=>b.model.localeCompare(a.model))),adu=L.filter(v=>v.menang).length;
    el.innerHTML=`<div class="baris-judul"><h1>Riwayat</h1><span class="redup">${P.length?`${P.length} proyek, tersimpan di peramban ini`:''}</span></div>
    ${L.length?`<div class="skor">${Object.entries(MODEL).map(([k,n])=>{const m=L.filter(v=>v.model==k),w=m.filter(v=>v.menang).length;return `<div><h2>${n}</h2><strong>${w}<small>menang dari ${adu} duel</small></strong><dl class="data"><div><dt>Rata-rata biaya</dt><dd>${m.length?rupiah(rata(m,'biaya')):'–'}</dd></div><div><dt>Rata-rata waktu</dt><dd>${m.length?lama(rata(m,'detik')):'–'}</dd></div><div><dt>Rata-rata temuan</dt><dd>${m.length?angka(rata(m,'temuan'),1):'–'}</dd></div></dl></div>`}).join('')}</div>
    <div class="petak riwayat">${P.map((p,i)=>{const w=p.find(v=>v.menang);return `<button class="kartu" type="button" data-i="${i}"><span class="poster">${p.map(v=>v.poster?`<img src="${u(v.poster)}" alt="">`:'<i></i>').join('')}</span><b>${esc(p[0].topik)}</b><div class="oleh"><div><span class="redup">${esc(p[0].gaya)}</span><br>${tgl(p[0].waktu)}</div></div><div class="bawah"><span class="redup">${p.length>1?w?'Pemenang':'Belum dipilih':'Model'}</span><b>${w||p.length<2?MODEL[(w||p[0]).model]:'2 video'}</b></div></button>`}).join('')}</div>`
    :`<div class="kosong"><h2>Belum ada video</h2><p>Video yang selesai muncul di sini, lengkap dengan skor tiap model.</p><a class="t" href="/buat">Buat video ${ikon('panah')}</a></div>`}<dialog aria-labelledby="judulD"></dialog>`;
    const d=el.querySelector('dialog');d.onclose=()=>{d.innerHTML=''};
    el.querySelector('.riwayat')?.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)buka(d,P[b.dataset.i])})};
  const buka=(d,p)=>{
    d.innerHTML=`<div class="kop-d"><div><h2 id="judulD">${esc(p[0].topik)}</h2><p class="redup">${esc(p[0].gaya)}, ${p[0].durasi} detik, ${tgl(p[0].waktu)}</p></div><button class="bulat" type="button" data-a="tutup" aria-label="Tutup">${ikon('tutup')}</button></div><div class="adu${p.length>1?'':' satu'}">${p.map((v,i)=>`<article class="lajur${v.menang?' juara':''}"><header><h2>${MODEL[v.model]}</h2>${v.menang?'<span>Pilihanmu</span>':''}</header><div class="layar" style="height:min(52vh,460px)"><video src="${u(v.blob)}" controls loop playsinline preload="metadata"></video></div><dl class="data"><div><dt>Waktu kerja</dt><dd>${lama(v.detik)}</dd></div><div><dt>Biaya teks</dt><dd>${v.kira?'± ':''}${rupiah(v.biaya)}</dd></div><div><dt>Temuan</dt><dd>${v.temuan||'Bersih'}</dd></div></dl><div class="tombol"><button class="t kecil" type="button" data-a="simpan" data-v="${i}">Simpan MP4</button>${p.length>1&&!v.menang?`<button class="t pucat kecil" type="button" data-a="menang" data-v="${i}">Ini lebih baik</button>`:''}</div></article>`).join('')}</div><div class="tombol" style="margin-top:18px"><a class="t tepi kecil" href="/buat/${slug(p[0].gaya)}">Pakai gaya ini lagi</a><button class="t tepi kecil" type="button" data-a="hapus">Hapus proyek</button></div>`;
    if(!d.open)d.showModal();let yakin=false;
    d.onclick=async e=>{
      if(e.target==d)return d.close();const b=e.target.closest('[data-a]'),a=b?.dataset.a,v=p[b?.dataset.v];
      if(a=='tutup')d.close();if(a=='simpan')unduh(v.blob,v.berkas);
      if(a=='menang'){await menangkan(v.id);d.close();muat()}
      if(a=='hapus'){if(!yakin){yakin=true;b.textContent='Klik lagi untuk menghapus selamanya';return}for(const x of p)await hapus(x.id);d.close();muat()}}};
  muat();return ()=>{mati=true;buang()}};
