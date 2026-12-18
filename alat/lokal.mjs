// Server lokal: berkas publik/ dan fungsi api/, dengan rute dan kepala yang sama seperti di Vercel.
// node alat/lokal.mjs          memakai kunci dari .env.local
// node alat/lokal.mjs --tiruan memakai penyedia tiruan, tanpa kunci dan tanpa biaya
// node alat/lokal.mjs --claude-code model dijalankan Claude Code di komputer ini, tanpa SakelarAI dan kode akses
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {Readable} from 'node:stream';
import {execFileSync} from 'node:child_process';
const akar=path.join(import.meta.dirname,'..'),port=+process.env.PORT||5150;
if(process.argv.includes('--tiruan')){const {nyala}=await import('./tiruan.mjs'),u=await nyala();Object.assign(process.env,{SAKELAR_BASE_URL:u,GEMINI_BASE_URL:u,SAKELAR_API_KEY:'tiruan',GEMINI_API_KEY:'tiruan',KODE_AKSES:process.env.KODE_AKSES||'kode-uji-lokal'})}
else if(fs.existsSync(akar+'/.env.local'))process.loadEnvFile(akar+'/.env.local');
// Tanpa batas waktu Vercel, jadi Claude boleh berpikir lebih lama sebelum halaman meminta lanjutan
if(process.argv.includes('--claude-code'))Object.assign(process.env,{MESIN:'claude-code',BATAS_DETIK:process.env.BATAS_DETIK||'1200'});
execFileSync(process.execPath,[akar+'/alat/bangun.mjs'],{stdio:'inherit'});
const {headers,rewrites}=JSON.parse(fs.readFileSync(akar+'/vercel.json','utf8')),kepala=Object.fromEntries(headers[0].headers.map(h=>[h.key,h.value])),tulisUlang=new RegExp('^'+rewrites[0].source+'$');
const JENIS={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',svg:'image/svg+xml',jpg:'image/jpeg'};
http.createServer(async(q,r)=>{
  const u=new URL(q.url,`http://${q.headers.host}`);
  const api=u.pathname.match(/^\/api\/(masuk|tulis|suara)$/);
  if(api){const putus=new AbortController();r.on('close',()=>putus.abort());
    const {default:f}=await import(`../api/${api[1]}.js`),j=await f.fetch(new Request(u,{method:q.method,headers:q.headers,signal:putus.signal,...(['POST','PUT'].includes(q.method)&&{body:Readable.toWeb(q),duplex:'half'})}));
    r.writeHead(j.status,{...kepala,...Object.fromEntries(j.headers)});return j.body?Readable.fromWeb(j.body).on('error',()=>r.destroy()).pipe(r):r.end()}
  let f=path.join(akar,'publik',path.normalize(decodeURIComponent(u.pathname)));
  if(!fs.statSync(f,{throwIfNoEntry:false})?.isFile())f=tulisUlang.test(u.pathname)?path.join(akar,'publik/index.html'):null;
  if(!f){r.writeHead(404);return r.end('Tidak ada')}
  r.writeHead(200,{...kepala,'content-type':JENIS[path.extname(f).slice(1)]||'application/octet-stream','cache-control':'no-cache'});fs.createReadStream(f).pipe(r);
}).listen(port,'127.0.0.1',()=>console.log(`http://localhost:${port}${process.env.MESIN?'  (mesin: Claude Code di komputer ini)':''}`));
