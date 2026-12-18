// Uji server tanpa biaya: sesi, isian, dua model, suara, galat, pembatalan
import assert from 'node:assert/strict';
import test from 'node:test';
import {catatan,nyala} from './tiruan.mjs';
const u=await nyala();Object.assign(process.env,{SAKELAR_BASE_URL:u,GEMINI_BASE_URL:u,SAKELAR_API_KEY:'kunci-sakelar',GEMINI_API_KEY:'kunci-gemini',KODE_AKSES:'kode-uji-panjang'});
const [masuk,tulis,suara]=(await Promise.all(['masuk','tulis','suara'].map(f=>import(`../api/${f}.js`)))).map(m=>m.default.fetch);
let sesi='';
const minta=(f,isi,o={})=>f(new Request('https://studio.test/api/x',{method:isi===undefined?'GET':'POST',headers:{'content-type':'application/json',cookie:sesi,...o.headers},...(isi!==undefined&&{body:JSON.stringify(isi)}),signal:o.signal,...(o.method&&{method:o.method})}));
const baris=async r=>(await r.text()).trim().split('\n').map(l=>JSON.parse(l)).filter(l=>!l.n);
const kode=async r=>(await r.json()).galat.kode,pesan=(isi,model='claude')=>({model,pesan:[{peran:'orang',isi}]});

test('tanpa sesi ditolak sebelum penyedia dipanggil',async()=>{
  assert.equal((await minta(tulis,pesan('Halo'))).status,401);assert.equal((await minta(suara,{teks:'Halo',pengisi:'Kore',logat:''})).status,401);
  sesi='sesi=9999999999999.palsu';assert.equal((await minta(tulis,pesan('Halo'))).status,401);sesi='';assert.equal(catatan.length,0)});
test('kode pendek atau kosong menutup studio',async()=>{
  const k=process.env.KODE_AKSES;for(const v of ['','pendek']){process.env.KODE_AKSES=v;assert.equal((await minta(masuk,{kode:v})).status,503);assert.equal((await minta(tulis,pesan('Halo'))).status,503)}process.env.KODE_AKSES=k});
test('masuk, status, dan keluar',async()=>{
  assert.equal(await kode(await minta(masuk,{kode:'salah-sekali-ini'})),'kode');
  const r=await minta(masuk,{kode:'kode-uji-panjang'}),c=r.headers.get('set-cookie');assert.match(c,/HttpOnly; SameSite=Strict; Max-Age=\d+; Secure/);sesi=c.split(';')[0];
  assert.deepEqual(await (await minta(masuk)).json(),{masuk:true,kodeSiap:true,sakelar:true,gemini:true});
  const lama=sesi;process.env.KODE_AKSES='kode-baru-panjang';assert.equal((await (await minta(masuk)).json()).masuk,false);process.env.KODE_AKSES='kode-uji-panjang';sesi=lama;
  assert.match((await minta(masuk,undefined,{method:'DELETE'})).headers.get('set-cookie'),/Max-Age=0/)});
test('dua model menjawab dengan bentuk sama',async()=>{
  for(const m of ['gpt','claude']){
    const b=await baris(await minta(tulis,{model:m,pesan:[{peran:'orang',isi:'# Gaya: Pinisi Laut',gambar:'QUJD'}]})),s=b.at(-1).selesai;
    assert.match(b.map(x=>x.t||'').join(''),/function draw/);assert.equal(s.alasan,'selesai');assert.ok(s.biaya>0&&s.token.keluar>0);
    const c=catatan.at(-1);assert.ok(c.kunci.endsWith('kunci-sakelar'));assert.ok(JSON.stringify(c.isi).includes('QUJD'));
    assert.deepEqual(Object.keys(c.isi).sort(),m=='gpt'?['max_completion_tokens','messages','model','stream','stream_options']:['max_tokens','messages','model','stream']);
    assert.equal(c.isi.model,m=='gpt'?'openai/gpt-6.3-astra':'anthropic/claude-opus-5.5')}});
test('terpotong, ditolak, dan galat penyedia',async()=>{
  for(const m of ['gpt','claude']){
    const akhir=async t=>(await baris(await minta(tulis,pesan(t+'\n# Gaya: Pinisi Laut',m)))).at(-1);
    assert.equal((await akhir('POTONG')).selesai.alasan,'terpotong');assert.equal((await akhir('TOLAK')).selesai.alasan,'ditolak');
    assert.equal((await akhir('SALDO')).galat.kode,'saldo');assert.equal((await akhir('PENUH')).galat.kode,'penuh')}});
test('isian aneh ditolak',async()=>{
  for(const b of [null,{},{model:'lain',pesan:[{peran:'orang',isi:'a'}]},{model:'gpt',pesan:[]},{model:'gpt',pesan:[{peran:'system',isi:'a'}]},{model:'gpt',pesan:[{peran:'orang',isi:'a',gambar:'http://x'}]},{model:'gpt',pesan:[{peran:'orang',isi:'a'},{peran:'model',isi:'b'}]}])assert.equal((await minta(tulis,b)).status,400);
  for(const b of [{},{teks:'',pengisi:'Kore',logat:''},{teks:'a',pengisi:'Siapa',logat:''},{teks:'a'.repeat(601),pengisi:'Kore',logat:''}])assert.equal((await minta(suara,b)).status,400)});
test('suara menjadi WAV',async()=>{
  const r=await minta(suara,{teks:'Halo semua',pengisi:'Puck',logat:'ceria'}),b=Buffer.from(await r.arrayBuffer());assert.equal(r.headers.get('content-type'),'audio/wav');assert.equal(b.toString('latin1',0,4),'RIFF');
  const c=catatan.at(-1);assert.equal(c.kunci,'kunci-gemini');assert.equal(c.isi.model,'gemini-3.8-flash-tts');assert.deepEqual(c.isi.generation_config.speech_config,[{voice:'Puck'}]);assert.equal(c.isi.input[0].content[0].annotations[0].style,'ceria');
  assert.equal(await kode(await minta(suara,{teks:'SALDO',pengisi:'Puck',logat:''})),'penuh')});
test('halaman ditutup, permintaan berhenti',async()=>{
  const h=new AbortController(),r=await minta(tulis,pesan('LAMBAT\n# Gaya: Pinisi Laut'),{signal:h.signal}),b=r.body.getReader();await b.read();h.abort();
  const t=Date.now();for(;;){const {done}=await b.read().catch(()=>({done:true}));if(done)break}assert.ok(Date.now()-t<1500)});
test('mode lokal: Claude Code tanpa kode akses dan tanpa SakelarAI',async()=>{
  const fs=await import('node:fs'),catat=process.env.TMPDIR+'/catatan-claude.json',akhir=async(isi,o)=>(await baris(await minta(tulis,isi,o))).at(-1);
  Object.assign(process.env,{MESIN:'claude-code',CLAUDE_BIN:import.meta.dirname+'/claude-tiruan.mjs',CATATAN_CLAUDE:catat});delete process.env.SAKELAR_API_KEY;sesi='';
  try{
    assert.deepEqual(await (await minta(masuk)).json(),{masuk:true,kodeSiap:true,mesin:'claude-code',gemini:true});
    const n=catatan.length,b=await baris(await minta(tulis,{model:'claude',pesan:[{peran:'orang',isi:'# Gaya: Pinisi Laut'},{peran:'model',isi:'kode lama'},{peran:'orang',isi:'Perbaiki',gambar:'QUJD'}]})),s=b.at(-1).selesai;
    assert.match(b.map(x=>x.t||'').join(''),/function draw\(t\)/);assert.deepEqual(s,{alasan:'selesai',token:{masuk:1203,cache:500,keluar:40},kira:false,biaya:0});assert.equal(catatan.length,n);
    const {args,pesan:diterima}=JSON.parse(fs.readFileSync(catat,'utf8')),ada=(k,v)=>args[args.indexOf(k)+1]===v;
    assert.ok(ada('--tools','')&&ada('--setting-sources','')&&ada('--model','claude-opus-5-5')&&args.includes('--strict-mcp-config')&&args.includes('--no-session-persistence'));
    const [teks,gambar]=diterima.message.content;assert.match(teks.text,/<jawabanmu_sebelumnya>\nkode lama\n<\/jawabanmu_sebelumnya>[\s\S]*Perbaiki/);assert.equal(gambar.source.data,'QUJD');
    assert.equal((await akhir(pesan('POTONG'))).selesai.alasan,'terpotong');assert.equal((await akhir(pesan('LOGIN'))).galat.kode,'kunci');
    assert.equal((await minta(tulis,pesan('Halo','gpt'))).status,400);
    assert.equal((await minta(tulis,pesan('Halo'),{headers:{'sec-fetch-site':'cross-site'}})).status,403);
    const h=new AbortController(),r=await minta(tulis,pesan('LAMBAT'),{signal:h.signal}),rd=r.body.getReader();await rd.read();h.abort();
    const t=Date.now();for(;;){const {done}=await rd.read().catch(()=>({done:true}));if(done)break}assert.ok(Date.now()-t<1500)}
  finally{delete process.env.MESIN;process.env.SAKELAR_API_KEY='kunci-sakelar'}});
test('selesai',()=>setTimeout(()=>process.exit(process.exitCode||0),50));
