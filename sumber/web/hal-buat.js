import {STYLES,adegan} from './data.js';
import {CAT,D,DURASI,GAYA,GOAL,SIZE,X,angka,compose,esc,ink,lama,okHex,rupiah,simpanD,slug} from './inti.js';
import {fontGaya,hidupkan,ikon,kartu} from './kartu.js';
import {MODEL,bersihkan,bisa,buat,dengar,proyek,sibuk,tulisNaskah} from './pabrik.js';
import {PENGISI,baris,contoh} from './suara.js';
import {menangkan,unduh} from './gudang.js';
import {ke,sesi} from './app.js';

const tahap=n=>`<ol class="tahap">${['Pilih gaya','Isi brief','Suara & model','Hasil'].map((t,i)=>`<li class="${i<=n?'ya':''}"${i==n?' aria-current="step"':''}><i>${i+1}</i>${t}</li>`).join('')}</ol>`;
const radio=(n,L,v)=>`<div class="pilih" role="radiogroup">${L.map(([k,l])=>`<label><input type="radio" name="${n}" value="${k}"${k==v?' checked':''}><span>${l}</span></label>`).join('')}</div>`;
const pilihan=(L,v)=>L.map(x=>{const [k,l]=[].concat(x);return `<option value="${esc(k)}"${k==v?' selected':''}>${esc(l??k)}</option>`}).join('');

// ---------- Langkah 1: belum ada gaya ----------
const pilihGaya=el=>{
  const L=['ombak-ukiyo','diorama-kertas','kota-isometrik','batik-kawung','obral-kilat','dasbor-malam','kinetik-tebal','tanah-liat'].map(x=>GAYA.get(x));
  el.innerHTML=`<h1>Buat video</h1>${tahap(0)}${kabarJalan()}<div class="judul"><h2>Pilih gaya dulu</h2><a class="lebih" href="/gaya">Semua 115 gaya ${ikon('kanan')}</a></div><div class="petak">${L.map(kartu).join('')}</div>`;
  fontGaya(L);hidupkan(el.querySelector('.petak'))};
const kabarJalan=()=>proyek.kini?`<div class="kabar"><span>${sibuk()?'Sedang membuat':'Baru selesai'}: ${esc(proyek.kini.gaya.name)}, ${esc(proyek.kini.isian.topik)}</span><a class="t kecil" href="/buat/${slug(proyek.kini.gaya.name)}">Lihat</a></div>`:'';

// ---------- Hasil: satu lajur per model ----------
const TAHAP={antre:'Menunggu',tulis:'Menulis',cek:'Memeriksa',rekam:'Merekam',selesai:'Selesai',gagal:'Gagal'};
const lajur=(p,j)=>{
  const el=document.createElement('article');el.className='lajur';
  el.innerHTML=`<header><h2>${MODEL[j.model]}</h2><span></span></header><div class="layar"><div class="tunggu"><b></b><p></p></div></div><progress max="1" aria-label="Kemajuan ${MODEL[j.model]}"></progress><dl class="data"><div><dt>Waktu kerja</dt><dd data-d="waktu"></dd></div><div><dt>Token</dt><dd data-d="token"></dd></div><div><dt>Biaya teks</dt><dd data-d="biaya"></dd></div><div><dt>Temuan pemeriksaan</dt><dd data-d="temuan"></dd></div></dl><div class="tombol" hidden></div><details hidden><summary></summary><ul></ul></details>`;
  const $=s=>el.querySelector(s),isi=(s,t)=>{const e=$(s);if(e&&e.textContent!==t)e.textContent=t};let jadi=false;
  const segar=()=>{
    const kerja=!['selesai','gagal'].includes(j.tahap),d=j.detik||(j.mulai?(Date.now()-j.mulai)/1000:0);
    if(j.tahap=='tulis')j.maju=Math.max(j.maju,.5*(1-Math.exp(-d/140)));
    isi('header span',p.juara==j.model?'Pilihanmu':j.kode=='batal'?'Dihentikan':TAHAP[j.tahap]);el.classList.toggle('juara',p.juara==j.model);
    isi('.tunggu b',j.tahap=='gagal'?j.kode=='batal'?'Berhenti':'Gagal':Math.round(j.maju*100)+'%');isi('.tunggu p',j.kata);$('.tunggu p')?.classList.toggle('galat',j.tahap=='gagal');
    $('progress').value=j.maju;$('progress').hidden=!kerja;
    isi('[data-d=waktu]',j.mulai&&(kerja||j.detik)?lama(d):'–');isi('[data-d=token]',j.token?angka(j.token):'–');isi('[data-d=biaya]',j.biaya?(j.kira?'± ':'')+rupiah(j.biaya):'–');isi('[data-d=temuan]',j.temuan?(j.temuan.length?String(j.temuan.length):'Bersih'):'–');
    if(j.tahap=='rekam'&&j.layar&&!j.layar.isConnected){$('.layar').append(j.layar);$('.tunggu').hidden=true;$('.layar').style.height='auto';$('.layar').style.aspectRatio=SIZE[p.isian.rasio].join('/')}
    if(j.tahap=='selesai'&&!jadi){jadi=true;
      const v=Object.assign(document.createElement('video'),{src:j.url,controls:true,loop:true,playsInline:true,muted:!p.isian.suara});$('.layar').replaceChildren(v);$('.layar').style.height='auto';$('.layar').style.aspectRatio=SIZE[p.isian.rasio].join('/');
      if(!p.isian.suara)v.play().catch(()=>0);
      $('.tombol').hidden=false;$('.tombol').innerHTML=`<button class="t" type="button" data-a="simpan">Simpan MP4</button>${p.jalur.length>1?'<button class="t pucat" type="button" data-a="menang">Ini lebih baik</button>':''}`;
      if(j.temuan.length){$('details').hidden=false;isi('summary','Lihat temuan');$('details ul').innerHTML=j.temuan.map(t=>`<li>${esc(t)}</li>`).join('')}}
    const m=$('[data-a=menang]');if(m)m.hidden=p.juara==j.model||p.jalur.some(x=>x.tahap!='selesai')};
  el.onclick=async e=>{const a=e.target.dataset?.a;if(a=='simpan')unduh(j.blob,j.berkas);if(a=='menang'){p.juara=j.model;p.ulang();await menangkan(j.id).catch(()=>0)}};
  return {el,segar}};
const hasil=(el,p,ulang)=>{
  const n=p.jalur.length>1;el.innerHTML=`<h1>${esc(p.isian.topik)}</h1>${tahap(3)}<div class="hasil"><div class="kabar"><span role="status"></span><div class="aksi"></div></div><div class="adu${n?'':' satu'}"></div><div class="suara-h"></div></div>`;
  const L=p.jalur.map(j=>lajur(p,j));el.querySelector('.adu').append(...L.map(l=>l.el));
  const s=el.querySelector('[role=status]'),a=el.querySelector('.aksi'),k=el.querySelector('.kabar');
  p.ulang=()=>{
    L.forEach(l=>l.segar());
    const beres=p.jalur.filter(j=>j.tahap=='selesai').length,kata=p.gagal||(!p.usai?p.siap||'Biarkan halaman ini terbuka sampai selesai.':p.juara?`${MODEL[p.juara]} menang. Pilihanmu masuk papan skor di Riwayat.`:n&&beres==2?'Dua video selesai. Pilih yang lebih baik.':beres?'Video selesai dan tersimpan di Riwayat.':'Tidak ada video yang jadi. Ubah brief atau coba lagi.');
    if(s.textContent!=kata)s.textContent=kata;k.classList.toggle('buruk',!!p.gagal||p.usai&&!beres);
    const mau=p.usai?(p.kode=='masuk'||p.jalur.some(j=>j.kode=='masuk')?'masuk':'usai'):'kerja';
    if(a.dataset.m!=mau){a.dataset.m=mau;a.innerHTML=mau=='kerja'?'<button class="t tepi kecil" type="button" data-b="henti">Hentikan</button>':`${mau=='masuk'?`<a class="t kecil" href="/masuk?ke=${location.pathname}">Masuk</a>`:''}<button class="t pucat kecil" type="button" data-b="brief">Ubah brief</button>`}
    const h=el.querySelector('.suara-h');if(p.kalimat&&!h.firstChild)h.innerHTML=`<details><summary>Naskah suara dan waktunya</summary><ul>${p.kalimat.map(x=>`<li>${angka(x.mulai,1)}–${angka(x.selesai,1)} dtk: ${esc(x.teks)}</li>`).join('')}</ul></details>`};
  a.onclick=e=>{const b=e.target.dataset.b;if(b=='henti')p.ctl.abort();if(b=='brief'){if(p.naskahBaru&&!D.naskah){D.naskah=p.naskahBaru;simpanD()}bersihkan();ulang()}};
  p.ulang();const T=setInterval(p.ulang,1000),lepas=dengar(()=>proyek.kini==p&&p.ulang());return ()=>{clearInterval(T);lepas()}};

// ---------- Langkah 2 dan 3: formulir ----------
const formulir=(el,s,mulai)=>{
  if(sesi.mesin)D.model='claude';
  if(!D.topik||STYLES.some(x=>x.topics.includes(D.topik)))D.topik=s.topics[0];
  if(!D.tujuan||!D.sentuh)D.tujuan=s.goals[0];
  const teks=(id,l,ph,maks,h='')=>`<label><span>${l}</span><input id="${id}" maxlength="${maks}" placeholder="${esc(ph)}" value="${esc(D[id])}">${h}</label>`;
  el.innerHTML=`<h1>Buat video</h1>${tahap(1)}${kabarJalan()}${!bisa?'<div class="kabar buruk">Peramban ini belum bisa merekam MP4. Pakai Chrome, Edge, atau Safari terbaru.</div>':''}${sesi.masuk&&!sesi.sakelar&&!sesi.mesin?'<div class="kabar buruk">SAKELAR_API_KEY belum diisi di Vercel. Video belum bisa dibuat.</div>':''}
  <div class="dua-kolom"><form class="isian" novalidate>
  <fieldset><legend>Isi video</legend>
    <div><label><span>Topik</span><input id="topik" maxlength="120" autocomplete="off" aria-describedby="topikSalah" value="${esc(D.topik)}"></label><p class="ket galat" id="topikSalah" hidden>Isi topik dulu, minimal 3 huruf.</p><div class="keping">${s.topics.map(t=>`<button type="button" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div></div>
    <label><span>Tujuan</span><select id="tujuan">${pilihan(Object.entries(GOAL),D.tujuan)}</select></label><div id="tambahan" style="display:grid;gap:22px"></div>
    ${teks('cta','Ajakan di akhir','Pesan lewat WhatsApp',40)}</fieldset>
  <fieldset><legend>Format</legend><div class="sebar"><div><span class="lab">Durasi</span>${radio('durasi',DURASI.map(d=>[d,d+' dtk']),D.durasi)}</div><div><span class="lab">Ukuran</span>${radio('rasio',Object.keys(SIZE).map(r=>[r,r]),D.rasio)}</div></div>
    <div class="sebar">${teks('bahasa','Bahasa','Indonesia',30)}<label><span>Nada</span><select id="nada">${pilihan(['Santai','Profesional','Lucu','Dramatis','Menginspirasi'],D.nada)}</select></label><label><span>Bagian akhir</span><select id="akhir">${pilihan([['tahan','Berhenti di penutup'],['ulang','Menyambung ke awal']],D.akhir)}</select></label></div>
    ${teks('audiens','Penonton','Pemilik warung, usia 25–45',80)}</fieldset>
  <fieldset><legend>Brand</legend><div class="sebar">${teks('brand','Nama brand','Boleh kosong',40)}<div><label class="lab" for="warna">Warna brand</label><div class="warna-b"><input type="color" id="pilihWarna" aria-label="Pilih warna" value="${okHex(D.warna)?D.warna:'#ddf247'}"><input id="warna" maxlength="7" placeholder="#DDF247" value="${esc(D.warna)}"></div><p class="ket galat" id="warnaSalah" hidden>Tulis kode seperti #DDF247.</p></div></div></fieldset>
  <fieldset><legend>Suara</legend><label class="saklar"><input type="checkbox" id="suara"${D.suara?' checked':''}><i></i><span>Pakai voice-over</span></label>
    <div id="bagianSuara" style="display:grid;gap:22px"><div class="sebar"><label><span>Pengisi suara</span><select id="pengisi">${pilihan(PENGISI.map(([n,w])=>[n,`${n}, ${w}`]),D.pengisi)}</select></label>${teks('logat','Cara bicara','Hangat, pelan, tersenyum',120)}</div>
    <div><label><span>Naskah</span><textarea id="naskah" rows="6" maxlength="3000" placeholder="Satu kalimat per baris. Kosongkan supaya ditulis AI.">${esc(D.naskah)}</textarea></label><p class="ket" id="ketNaskah" aria-live="polite"></p><div class="aksi" style="justify-content:start;margin-top:14px;gap:10px"><button class="t pucat kecil" type="button" id="tulisNaskah">Tulis dengan AI</button><button class="t tepi kecil" type="button" id="dengar">Dengarkan contoh</button></div></div></div></fieldset>
  <fieldset><legend>Model</legend><div class="model" role="radiogroup" aria-label="Model">${(sesi.mesin?[['claude',MODEL.claude+' lewat Claude Code','Jalan di komputer ini dengan login Claude-mu. Tanpa biaya API.']]:[['dua','Bandingkan keduanya','Brief, gambar acuan, dan suara yang sama persis. Biaya keduanya dijumlah.'],['gpt',MODEL.gpt,'Rp96.000 masuk, Rp480.000 keluar per 1 juta token.'],['claude',MODEL.claude,'Rp36.000 masuk, Rp144.000 keluar per 1 juta token.']]).map(([k,j,t])=>`<label><input type="radio" name="model" value="${k}"${k==D.model?' checked':''}><span><b>${j}</b><small>${t}</small></span></label>`).join('')}</div></fieldset>
  <details><summary>Prompt lengkap</summary><textarea id="prompt" readonly spellcheck="false" aria-label="Prompt"></textarea><button class="t tepi kecil" type="button" id="salin" style="margin-top:10px">Salin prompt</button></details>
  </form>
  <aside class="lihat"><div id="panggung"><div id="bidik"></div></div><div class="papan"><h2>${esc(s.name)}</h2><p>${esc(s.desc)}</p><p>${esc(CAT[s.cat])}. ${s.air?'Mesin organik.':'Mesin vektor.'}</p><a class="lebih" href="/gaya">Ganti gaya ${ikon('kanan')}</a></div><div class="kirim"><button class="t" type="button" id="mulai"${bisa?'':' disabled'}>Buat video ${ikon('panah')}</button><p id="kata" role="status"></p></div></aside></div>`;
  const $=i=>el.querySelector('#'+i),kata=(i,t,buruk)=>{$(i).textContent=t;$(i).classList.toggle('galat',!!buruk)};
  const tambahan=()=>{$('tambahan').innerHTML=X[D.tujuan].map(([l,ph,ml])=>{const v=esc((D.extra[D.tujuan]||{})[l]);return `<label><span>${l}</span>${ml?`<textarea rows="3" data-x="${l}" placeholder="${ph}">${v}</textarea>`:`<input data-x="${l}" maxlength="120" placeholder="${ph}" value="${v}">`}</label>`}).join('')};
  // Topik dikecilkan sampai muat di tempat teks contoh. Di bawah 9 px dipangkas
  const muat=()=>{const [l,d]=$('bidik').querySelectorAll('.hk');if(!d)return;
    const h=l.offsetHeight/l.parentElement.clientWidth*d.parentElement.clientWidth*1.06,luber=()=>d.scrollWidth>d.clientWidth+1;
    let z=parseFloat(l.style.fontSize);d.style.overflowWrap='normal';d.style.fontSize=z+'cqw';
    const min=Math.min(z,900/d.parentElement.clientWidth),i=d.firstChild;i.style.cssText='';
    while((luber()||d.offsetHeight>h)&&z>min)d.style.fontSize=(z*=.95)+'cqw';
    if(luber())d.style.overflowWrap='anywhere';
    if(d.offsetHeight>h){let n=Math.floor(h/parseFloat(getComputedStyle(d).lineHeight))||1;i.style.cssText='display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden';do i.style.webkitLineClamp=n;while(d.offsetHeight>h&&--n)}};
  const lukis=()=>{
    const [W,H]=SIZE[D.rasio],g=$('panggung'),k=Math.min((g.clientHeight-36)/H,(g.clientWidth-36)/W),a=okHex(D.warna)?D.warna:0,m=D.brand.trim(),b=$('bidik');
    b.style.cssText=`width:${W*k}px;height:${H*k}px;background:${s.pal[0]}`;
    b.innerHTML=adegan(s,'',a).replace('"ad"','"ad latar"')+adegan(s,D.topik.trim()||s.name,a).replace('"ad"','"ad play"').replace('style="',`style="width:${Math.min(W*k,(H*k-(m?42:0))*.8)}px;`)+(m?`<em style="font-family:'${s.body}',sans-serif;background:${s.pal[0]};color:${ink(s.pal)}">${esc(m)}</em>`:'');muat();
    $('prompt').value=compose(s,D,{mandiri:1});
    $('bagianSuara').hidden=!D.suara;
    const n=D.naskah.split(/\s+/).filter(Boolean).length,maks=Math.floor((D.durasi-2)*2.1);
    kata('ketNaskah',n?`${n} kata, ${baris(D.naskah).length} kalimat. Pas untuk ${D.durasi} detik: sampai ${maks} kata.${n>maks?' Video akan dipanjangkan mengikuti suara.':''}`:`Kosong berarti ditulis ${MODEL[D.model=='gpt'?'gpt':'claude']}.`)};
  const f=el.querySelector('form');f.onsubmit=e=>e.preventDefault();
  f.oninput=e=>{const t=e.target;if(t.id=='prompt')return;
    if(t.id=='pilihWarna')$('warna').value=t.value;
    if(t.dataset.x)(D.extra[D.tujuan]??={})[t.dataset.x]=t.value;
    else if(t.type=='checkbox')D[t.id]=t.checked;else if(t.name)D[t.name]=t.name=='durasi'?+t.value:t.value;
    else if(t.id in D)D[t.id]=t.value;D.warna=$('warna').value;
    if(t.id=='tujuan'){D.sentuh=1;tambahan()}if(okHex(D.warna))$('pilihWarna').value=D.warna;
    $('warnaSalah').hidden=!D.warna||okHex(D.warna);if(D.topik.trim().length>=3)$('topikSalah').hidden=true;
    simpanD();lukis()};
  const topikOk=()=>{if(D.topik.trim().length>=3)return true;$('topikSalah').hidden=false;$('topik').focus();return false};
  const perluMasuk=()=>{if(sesi.masuk)return false;ke('/masuk?ke='+location.pathname);return true};
  f.onclick=async e=>{
    const t=e.target.closest('button');if(!t)return;
    if(t.dataset.t){$('topik').value=t.dataset.t;$('topik').dispatchEvent(new Event('input',{bubbles:true}))}
    if(t.id=='salin'){try{await navigator.clipboard.writeText($('prompt').value);t.textContent='Tersalin'}catch{$('prompt').select()}}
    if(t.id=='tulisNaskah'||t.id=='dengar'){if(!topikOk()||perluMasuk())return;
      const asal=t.textContent;t.disabled=true;t.textContent=t.id=='dengar'?'Merekam…':'Menulis…';
      try{if(t.id=='dengar')await contoh(D);else{D.naskah=await tulisNaskah(D,D.model=='gpt'?'gpt':'claude',henti.signal);simpanD();if($('naskah')){$('naskah').value=D.naskah;lukis()}}}
      catch(x){if($('ketNaskah')&&x.kode!='batal')kata('ketNaskah',x.pesan||'Gagal. Coba lagi.',1);if(!x.pesan)console.error(x)}
      t.disabled=false;t.textContent=asal}};
  $('mulai').onclick=()=>{if(!topikOk()||perluMasuk())return;
    if(sibuk())return kata('kata',`Masih membuat ${proyek.kini.gaya.name}. Tunggu atau hentikan dulu.`,1);
    if(D.suara&&!sesi.gemini)return kata('kata',`GEMINI_API_KEY belum diisi di ${sesi.mesin?'.env.local':'Vercel'}. Matikan voice-over atau isi dulu.`,1);
    buat(s,D);mulai()};
  const henti=new AbortController();tambahan();fontGaya([s]);lukis();
  const pas=new ResizeObserver(lukis);pas.observe($('panggung'));document.fonts.addEventListener('loadingdone',muat,{signal:henti.signal});
  return ()=>{henti.abort();pas.disconnect()}};

export default (el,nama)=>{
  const s=GAYA.get(nama);if(!s){pilihGaya(el);return}
  let bersih;const tampil=()=>{bersih?.();bersih=proyek.kini?.gaya==s?hasil(el,proyek.kini,tampil):formulir(el,s,()=>{tampil();scrollTo(0,0)})};
  tampil();return ()=>bersih?.()};
