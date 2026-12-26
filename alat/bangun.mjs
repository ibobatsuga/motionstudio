// Menyusun situs dari sumber/ ke publik/. Tanpa bundler: modul ES dipakai langsung oleh peramban
import fs from 'node:fs';
import path from 'node:path';
const akar=path.join(import.meta.dirname,'..'),S=path.join(akar,'sumber'),O=path.join(akar,'publik');
const baca=f=>fs.readFileSync(path.join(S,f),'utf8'),tulis=(f,s)=>{const p=path.join(O,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s)};
const J=x=>JSON.stringify(x).replace(/</g,'\\u003c');

const CL={'edukasi-sains':'Edukasi & sains','3d-isometric':'3D & isometrik','storytelling-sinematik':'Cerita & sinematik','retro-nostalgia':'Retro','tech-produk':'Teknologi','bisnis-marketing':'Bisnis','data-infografis':'Data','tipografi':'Tipografi','artistik-nusantara':'Nusantara','gerakan-seni':'Gerakan seni','kerajinan-tekstur':'Kerajinan','kultural-dunia':'Budaya dunia'};
const GO={e:'edukasi',p:'promosi',b:'branding',s:'cerita',t:'tutorial',a:'pengumuman',m:'testimoni',d:'data'};
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
// Gaya bermesin organik punya contoh kode dan lembar acuan sendiri di mesin/contoh
const organik=new Set(fs.readdirSync(path.join(S,'mesin/contoh')).filter(f=>f.endsWith('.js')).map(f=>f.slice(0,-3)));

const cats=[],styles=[],salah=[];let cat;
for(const l of baca('gaya.txt').split('\n').filter(Boolean)){
  if(l[0]=='#'){cat=l.slice(2);cats.push([cat,CL[cat]]);continue}
  const [name,g,,desc,topics,pal,fonts,look,motion]=l.split('|'),p=pal.split(' '),[head,body]=fonts.split('/'),sl=slug(name),air=name=='Ombak Ukiyo'?'air':organik.has(sl)?sl:undefined;
  if(p.length!=6||p.some(c=>!/^#[0-9a-f]{6}$/i.test(c)))salah.push(name+': palet '+pal);
  styles.push({id:styles.length+1,name,cat,goals:g.split(',').map(x=>GO[x]),desc,topics:topics.split(';'),pal:p,head,body,look,motion,...(air&&{air})});
}
const gambar=fs.readdirSync(path.join(S,'adegan')).filter(f=>/^\d.*\.js$/.test(f)).sort().map(f=>baca('adegan/'+f)).join('\n'),tebal=JSON.parse(baca('tebal.json'));
const {A,adegan}=new Function(gambar+';return {A,adegan}')();
for(const s of styles){
  if(!A[s.name])salah.push(s.name+': belum ada gambar kartu');else if(/undefined|NaN/.test(adegan(s)+adegan(s,'Uji topik','#FF5A36')))salah.push(s.name+': gambar kartu rusak');
  for(const f of [s.head,s.body])if(!tebal[f])salah.push(s.name+': tebal '+f)}
for(const n of Object.keys(A))if(!styles.some(s=>s.name==n))salah.push(n+': gambar tanpa gaya');
if(styles.length!=115)salah.push('jumlah gaya '+styles.length+', harus 115');
if(new Set(styles.map(s=>slug(s.name))).size!=styles.length)salah.push('nama gaya ganda');
if(styles.filter(s=>s.air).length!=organik.size+1)salah.push('ada contoh organik tanpa gaya');
if(salah.length){console.error(salah.join('\n'));process.exit(1)}

fs.rmSync(O,{recursive:true,force:true});
for(const f of fs.readdirSync(path.join(S,'web')))tulis(f.endsWith('.js')?'js/'+f:f,f=='index.html'?baca('web/'+f).replace('<!--SARING-->',()=>baca('adegan/saring.svg')):f=='gaya.css'?baca('web/'+f)+baca('adegan/gaya.css'):fs.readFileSync(path.join(S,'web',f)));
tulis('js/data.js',`export const CATS=${J(cats)};\nexport const STYLES=[\n${styles.map(J).join(',\n')}\n];\nexport const TEBAL=${J(tebal)};\nexport const adegan=(()=>{\n${gambar}\nreturn adegan})();\n`);
const pandu=baca('mesin/petunjuk-air.js').replace('/*PANDU*/',()=>['rupa','kain','kertas','kriya','nusa','sains','dunia','bentuk','layar','kisah','retro','era','tekno','niaga','usaha','data','huruf','seni','budaya'].map(f=>baca(`mesin/petunjuk-${f}.js`)).join('\n')+styles.filter(s=>s.air&&s.air!='air').map(s=>`PANDU[${J(s.name)}].contoh=${J(baca(`mesin/contoh/${s.air}.js`).trim())};`).join('\n'));
tulis('js/petunjuk.js',baca('mesin/petunjuk.js').replace('/*AIR*/',()=>pandu));
tulis('mesin/mesin.js',baca('mesin/mp4-muxer.min.js')+'\n'+baca('mesin/mesin.js'));
tulis('mesin/air.js','\n'+baca('mesin/air.js').replace('/*RUPA*/',()=>['rupa','rupa-kain','rupa-tokoh','rupa-kertas','rupa-kerajinan','rupa-bahan','rupa-kriya','rupa-nusa','rupa-sains','rupa-dunia','rupa-bentuk','rupa-layar','rupa-kisah','rupa-retro','rupa-era','rupa-tekno','rupa-niaga','rupa-usaha','rupa-data','rupa-huruf','rupa-seni','rupa-budaya'].map(f=>baca(`mesin/${f}.js`)).join('\n')));
tulis('mesin/acuan/air.jpg',fs.readFileSync(path.join(S,'mesin/air.jpg')));
for(const f of organik)tulis(`mesin/acuan/${f}.jpg`,fs.readFileSync(path.join(S,`mesin/contoh/${f}.jpg`)));
console.log(`${styles.length} gaya, ${cats.length} kategori, ${styles.filter(s=>s.air).length} organik`);
