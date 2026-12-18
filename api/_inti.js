// Dipakai semua fungsi server: sesi masuk, jawaban galat, daftar model
import {createHmac,timingSafeEqual,createHash} from 'node:crypto';

// Harga dalam rupiah per 1 juta token, dari katalog sakelar.ai (Desember 2026)
export const MODEL={
  gpt:{id:'openai/gpt-6.3-astra',masuk:96000,keluar:480000,cache:5400},
  claude:{id:'anthropic/claude-opus-5.5',masuk:36000,keluar:144000,cache:9000}};
export const SAKELAR=process.env.SAKELAR_BASE_URL||'https://api.sakelar.ai';
// Mode lokal (npm start): model dijalankan Claude Code di komputer ini, server hanya untuk 127.0.0.1
export const lokal=()=>process.env.MESIN=='claude-code';

export const galat=(status,kode,pesan)=>Response.json({galat:{kode,pesan}},{status});
const LAMA=30*864e5,kode=()=>process.env.KODE_AKSES||'';
const sidik=s=>createHash('sha256').update(s).digest();
const tanda=b=>createHmac('sha256',sidik('5150|'+kode())).update(b).digest('base64url');
const sama=(a,b)=>timingSafeEqual(sidik(a),sidik(b));
// Kode pendek mudah ditebak, dan tebakan yang benar memakai saldo pemilik
export const kodeSiap=()=>kode().length>=12;
export const cocok=s=>kodeSiap()&&sama(String(s),kode());
export const kukis=(req,habis=Date.now()+LAMA)=>`sesi=${habis}.${tanda(String(habis))}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${Math.max(0,(habis-Date.now())/1000|0)}${new URL(req.url).protocol=='https:'?'; Secure':''}`;
export const masuk=req=>{
  const m=(req.headers.get('cookie')||'').match(/(?:^|;\s*)sesi=(\d+)\.([\w-]+)/);
  return !!m&&kodeSiap()&&+m[1]>Date.now()&&sama(m[2],tanda(m[1]))};
// Syarat tiap permintaan berbayar. Mengembalikan jawaban galat atau null
export const jaga=(req,kunci)=>{
  if(req.method!='POST')return galat(405,'metode','Pakai POST.');
  // Tanpa kode akses di mode lokal. Permintaan dari situs lain di peramban yang sama tetap ditolak
  if(lokal()){if(!['same-origin','none',null].includes(req.headers.get('sec-fetch-site')))return galat(403,'asal','Hanya dari halaman studio ini.')}
  else{if(!kodeSiap())return galat(503,'belum-siap','KODE_AKSES belum diisi di server, minimal 12 karakter.');
    if(!masuk(req))return galat(401,'masuk','Masuk dulu untuk memakai studio.')}
  if(kunci&&!process.env[kunci])return galat(503,'belum-siap',`${kunci} belum diisi di server.`);
  return null};
// Galat dari SDK penyedia menjadi pesan yang bisa ditindaklanjuti
export const terjemah=(e,penyedia)=>{
  const s=e?.status,p=String(e?.error?.error?.message||e?.error?.message||e?.message||'');
  if(s==402||/saldo|credit balance|insufficient[_ ](balance|credit|fund|quota)/i.test(p))return {kode:'saldo',pesan:`Saldo ${penyedia} habis atau tidak cukup. Isi ulang, lalu coba lagi.`};
  if(s==401||s==403||/api key not valid|API_KEY_INVALID/i.test(p))return {kode:'kunci',pesan:`API key ${penyedia} ditolak. Periksa isinya di Vercel.`};
  if(s==429)return {kode:'penuh',pesan:`Batas pemakaian ${penyedia} tercapai. Tunggu sebentar, lalu coba lagi.`};
  if(s==404)return {kode:'model',pesan:`Model tidak ditemukan di ${penyedia}.`};
  if(s>=400&&s<500)return {kode:'tolak',pesan:`${penyedia} menolak permintaan: ${p.slice(0,200)}`};
  return {kode:'sambungan',pesan:`Sambungan ke ${penyedia} terputus. Coba lagi.`}};
