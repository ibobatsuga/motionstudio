// GET: status sesi. POST {kode}: masuk. DELETE: keluar
import {cocok,galat,kodeSiap,kukis,lokal,masuk} from './_inti.js';

export default {async fetch(req){
  if(req.method=='GET'){
    if(lokal())return Response.json({masuk:true,kodeSiap:true,mesin:'claude-code',gemini:!!process.env.GEMINI_API_KEY},{headers:{'cache-control':'no-store'}});
    const m=masuk(req);
    return Response.json({masuk:m,kodeSiap:kodeSiap(),...(m&&{sakelar:!!process.env.SAKELAR_API_KEY,gemini:!!process.env.GEMINI_API_KEY})},{headers:{'cache-control':'no-store'}})}
  if(req.method=='DELETE')return new Response(null,{status:204,headers:{'set-cookie':kukis(req,0)}});
  if(req.method!='POST')return galat(405,'metode','Metode tidak didukung.');
  if(!kodeSiap())return galat(503,'belum-siap','KODE_AKSES belum diisi di server, minimal 12 karakter.');
  const {kode}=await req.json().catch(()=>({}));
  if(!cocok(kode??'')){await new Promise(r=>setTimeout(r,800));return galat(401,'kode','Kode akses salah.')}
  return Response.json({masuk:true},{headers:{'set-cookie':kukis(req)}});
}};
