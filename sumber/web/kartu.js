// Kartu gaya, ikon, dan pemuat font Google
import {TEBAL,adegan} from './data.js';
import {CAT,GOAL,esc,slug} from './inti.js';

const I={panah:'M7 17 17 7M8 7h9v9',kanan:'M5 12h14M13 6l6 6-6 6',kiri:'M19 12H5M11 6l-6 6 6 6',cari:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4',kisi:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',jam:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 8v5l3 2',masuk:'M14 4h5v16h-5M4 12h10M10 8l4 4-4 4',keluar:'M10 4H5v16h5M9 12h11M16 8l4 4-4 4',film:'M4 5h16v14H4zM10 9l5 3-5 3z',menu:'M4 7h16M8 12h12M4 17h16',arah:'M12 3v3M12 18v3M3 12h3M18 12h3M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z',mesin:'M12 3 4 8v8l8 5 8-5V8zM4 8l8 5 8-5M12 13v8',tulis:'M5 4h14v16H5zM9 9h6M9 13h6',mik:'M12 4a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V7a3 3 0 0 0-3-3ZM6 11v1a6 6 0 0 0 12 0v-1M12 18v3',adu:'M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 5 3 5M17 6h3c0 3-1 5-3 5M12 14v4M8 20h8',tutup:'M6 6l12 12M18 6 6 18'};
export const ikon=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;

// Font dimuat sekali. Janjinya selesai setelah lembar gayanya terbaca
const font=new Map();
export const muatFont=async n=>{
  const baru=[...new Set(n)].filter(x=>!font.has(x));
  if(baru.length){const l=document.createElement('link');l.rel='stylesheet';l.crossOrigin='anonymous';l.href='https://fonts.googleapis.com/css2?'+baru.map(x=>'family='+x.replace(/ /g,'+')+(TEBAL[x]>400?':wght@400;'+TEBAL[x]:'')).join('&')+'&display=swap';
    const p=new Promise(ok=>{l.onload=l.onerror=ok});baru.forEach(x=>font.set(x,p));document.head.append(l)}
  await Promise.all(n.map(x=>font.get(x)))};
export const fontGaya=L=>muatFont(L.flatMap(s=>[s.head,s.body]));

const bola=s=>`<i class="warna" style="background:conic-gradient(${[0,3,4,5].map((c,i)=>`${s.pal[c]} ${i*90}deg ${i*90+90}deg`).join(',')})"></i>`;
export const kartu=s=>`<a class="kartu" href="/buat/${slug(s.name)}">${adegan(s)}<b>${esc(s.name)}</b><div class="oleh">${bola(s)}<div><span class="redup">Kategori</span><br>${esc(CAT[s.cat])}</div>${s.air?'<span class="lencana">Organik</span>':''}</div><div class="bawah"><span class="redup">Cocok untuk</span><b>${GOAL[s.goals[0]]}</b></div></a>`;
export const pil=s=>`<a href="/buat/${slug(s.name)}" tabindex="-1">${bola(s)}${esc(s.name)}</a>`;

// Gambar bergerak saat disorot. Di layar sentuh, saat kartu terlihat
const sentuh=matchMedia('(hover:none)').matches;
const pandang=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('play',e.intersectionRatio>=.6)),{threshold:[0,.6]});
export const hidupkan=el=>{
  if(sentuh)el.querySelectorAll('.kartu').forEach(c=>pandang.observe(c));
  else if(!el.dataset.hidup){el.dataset.hidup=1;for(const [ev,on] of [['mouseover',1],['mouseout',0],['focusin',1],['focusout',0]])el.addEventListener(ev,e=>e.target.closest('.kartu')?.classList.toggle('play',!!on))}};
