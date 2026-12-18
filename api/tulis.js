// Satu permintaan teks ke GPT atau Claude lewat SakelarAI, atau ke Claude Code di mode lokal, dijawab sebagai baris JSON:
// {t} potongan teks, {n} tanda masih bekerja, {selesai} atau {galat} sebagai baris terakhir
import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';
import {MODEL,SAKELAR,galat,jaga,lokal,terjemah} from './_inti.js';
import {claudeCode} from './_claude-code.js';

const MAKS=40000,BATAS=(+process.env.BATAS_DETIK||285)*1000;

const gpt=async(m,pesan,signal,kirim)=>{
  const c=new OpenAI({apiKey:process.env.SAKELAR_API_KEY,baseURL:SAKELAR+'/v1'});
  const messages=pesan.map(({peran,isi,gambar})=>peran=='model'?{role:'assistant',content:isi}:{role:'user',content:gambar?[{type:'text',text:isi},{type:'image_url',image_url:{url:'data:image/jpeg;base64,'+gambar}}]:isi});
  const s=await c.chat.completions.create({model:m.id,messages,max_completion_tokens:MAKS,stream:true,stream_options:{include_usage:true}},{signal});
  let alasan='putus',u;
  for await(const e of s){const p=e.choices?.[0];if(p?.delta?.content)kirim({t:p.delta.content});if(p?.finish_reason)alasan=p.finish_reason;if(e.usage)u=e.usage}
  const cache=u?.prompt_tokens_details?.cached_tokens||0;
  return {alasan:{stop:'selesai',length:'terpotong',content_filter:'ditolak'}[alasan]||'putus',token:u&&{masuk:u.prompt_tokens-cache,cache,keluar:u.completion_tokens}}};

const claude=async(m,pesan,signal,kirim)=>{
  const c=new Anthropic({apiKey:process.env.SAKELAR_API_KEY,baseURL:SAKELAR});
  const messages=pesan.map(({peran,isi,gambar})=>peran=='model'?{role:'assistant',content:isi}:{role:'user',content:gambar?[{type:'text',text:isi},{type:'image',source:{type:'base64',media_type:'image/jpeg',data:gambar}}]:isi});
  const s=c.messages.stream({model:m.id,max_tokens:MAKS,messages},{signal});
  for await(const e of s)if(e.type=='content_block_delta'&&e.delta.type=='text_delta')kirim({t:e.delta.text});
  const {stop_reason:r,usage:u}=await s.finalMessage();
  return {alasan:{end_turn:'selesai',stop_sequence:'selesai',max_tokens:'terpotong',refusal:'ditolak'}[r]||'putus',token:{masuk:u.input_tokens+(u.cache_creation_input_tokens||0),cache:u.cache_read_input_tokens||0,keluar:u.output_tokens}}};

const periksa=b=>{
  if(!MODEL[b?.model]||lokal()&&b.model!='claude'||!Array.isArray(b.pesan)||!b.pesan.length||b.pesan.length>9)return false;
  return b.pesan.at(-1).peran=='orang'&&b.pesan.every(p=>['orang','model'].includes(p.peran)&&typeof p.isi=='string'&&p.isi.length&&p.isi.length<=300000&&(p.gambar==null||typeof p.gambar=='string'&&/^[A-Za-z0-9+/=]+$/.test(p.gambar)))};

export default {async fetch(req){
  const tolak=jaga(req,lokal()?null:'SAKELAR_API_KEY');if(tolak)return tolak;
  const b=await req.json().catch(()=>null);
  if(!periksa(b))return galat(400,'isian','Permintaan tidak lengkap.');
  // Claude Code memakai langganan Claude, jadi tanpa biaya per token
  const m=lokal()?{masuk:0,keluar:0,cache:0}:MODEL[b.model],henti=new AbortController(),signal=AbortSignal.any([req.signal,henti.signal]),enc=new TextEncoder();
  let habis=false,keluar=0;
  const badan=new ReadableStream({async start(k){
    const kirim=o=>{keluar+=o.t?.length||0;try{k.enqueue(enc.encode(JSON.stringify(o)+'\n'))}catch{henti.abort()}};
    // Fungsi server punya batas waktu. Berhenti sedikit sebelumnya, lalu halaman meminta lanjutannya
    const waktu=setTimeout(()=>{habis=true;henti.abort()},BATAS),detak=setInterval(()=>kirim({n:1}),8000);
    kirim({n:1});
    try{
      const {alasan,token:t}=await (lokal()?claudeCode:b.model=='gpt'?gpt:claude)(m,b.pesan,signal,kirim);
      kirim({selesai:{alasan,token:t||null,kira:!t,biaya:t?(t.masuk*m.masuk+t.cache*m.cache+t.keluar*m.keluar)/1e6:0}})}
    catch(e){
      // Terputus oleh batas waktu: pemakaian tidak dilaporkan, jadi biaya ditaksir dari jumlah huruf
      if(habis){const masuk=b.pesan.reduce((n,p)=>n+p.isi.length,0)/3.5|0,k=keluar/3.5|0;kirim({selesai:{alasan:'terpotong',kira:true,token:{masuk,cache:0,keluar:k},biaya:(masuk*m.masuk+k*m.keluar)/1e6}})}
      else if(!req.signal.aborted){console.error('tulis',b.model,e?.status||'',e?.message||e?.galat?.pesan);kirim({galat:e?.galat||terjemah(e,'SakelarAI')})}}
    finally{clearTimeout(waktu);clearInterval(detak);try{k.close()}catch{}}
  },cancel(){henti.abort()}});
  return new Response(badan,{headers:{'content-type':'application/x-ndjson; charset=utf-8','cache-control':'no-store','x-accel-buffering':'no'}});
}};
