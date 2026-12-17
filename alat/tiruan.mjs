// Penyedia tiruan untuk uji: bentuk jawabannya sama dengan SakelarAI dan Gemini, tanpa biaya.
// Kata di topik memicu keadaan khusus: POTONG, RUSAK, SALDO, PENUH, TOLAK, LAMBAT
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
export const catatan=[];
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),C=path.join(import.meta.dirname,'../sumber/mesin/contoh');
// Adegan umum untuk gaya tanpa contoh kode
const umum=m=>`const pusat=t=>{const r=Math.min(W,H)*.24;pendar(W/2,H*.62,r*2.1,P[3],.5);taruh(W/2,H*.62+14*Math.sin(t*2),t*${m=='gpt'?14:-10},1+.05*Math.sin(t*3),()=>{for(let i=0;i<12;i++)taruh(0,0,i*30,1,()=>kotak(-18,-r*1.3,36,r*.5,18,i%2?P[4]:P[5]));bulat(0,0,r,P[3]);bulat(0,0,r*.6,P[1]);bulat(-r*.2,-r*.2,r*.18,P[4])})};
function draw(t){
  X.fillStyle=gradasi(0,0,W,H,[P[0],P[1]]);X.fillRect(0,0,W,H);
  for(let i=0;i<24;i++)bulat(rand(i)*W,(rand(i+40)*H+t*(20+rand(i+9)*50))%H,4+rand(i+3)*10,P[4+i%2],{a:.5});
  pusat(t);const a=D/3;
  teks('Pembuka ${m}',W/2,H*.2,120,t,0,a-.3,{latar:{c:P[0]}});teks('Isi gagasan',W/2,H*.2,120,t,a,2*a-.3,{latar:{c:P[0]}});teks('Penutup rapi',W/2,H*.2,120,t,2*a,0,{latar:{c:P[0]}});
}`;
const jawab=(m,P)=>{
  const akhir=P.at(-1),awal=P[0].teks,gaya=awal.match(/# Gaya: (.+)/)?.[1];
  if(/^Tulis naskah/.test(awal))return 'Kenapa kopi terasa pahit?\nAirnya mungkin terlalu panas.\nTurunkan suhunya sedikit saja.\nGiling bijinya lebih kasar.\nCoba seduh lagi pagi ini.';
  if(/^Jawabanmu terpotong/.test(akhir.teks)){const utuh=kode(m,gaya),i=utuh.indexOf(P.at(-2).teks.slice(-60));return utuh.slice(i+60)}
  if(/Kode gagal dijalankan/.test(akhir.teks))return '<<<<<<< CARI\nrusakSekali();\n=======\n\n>>>>>>> GANTI';
  if(/^Kode berjalan/.test(akhir.teks))return 'OK';
  return kode(m,gaya,/RUSAK/.test(awal))};
const kode=(m,gaya,rusak)=>{const f=path.join(C,slug(gaya)+'.js'),k=fs.existsSync(f)?fs.readFileSync(f,'utf8').trim():umum(m);return '```js\n'+(rusak?k.replace(/function draw\(t\)\{/,'function draw(t){\nrusakSekali();\n'):k)+'\n```'};
const wav=d=>{const n=d*24000|0,b=Buffer.alloc(44+n*2);b.write('RIFF');b.writeUInt32LE(36+n*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(24000,24);b.writeUInt32LE(48000,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);
  for(let i=4800;i<n-4800;i++)b.writeInt16LE(9000*Math.sin(i*(.05+.01*Math.sin(i/2600)))*(.6+.4*Math.sin(i/1400)),44+i*2);return b};
export const nyala=()=>new Promise(ok=>{const s=http.createServer(async(q,r)=>{
  let t='';for await(const c of q)t+=c;const b=JSON.parse(t||'{}'),J=(s,o)=>{r.writeHead(s,{'content-type':'application/json'});r.end(JSON.stringify(o))};
  const claude=q.url=='/v1/messages',gpt=q.url=='/v1/chat/completions';catatan.push({url:q.url,kunci:q.headers['x-api-key']||q.headers.authorization||q.headers['x-goog-api-key'],isi:b});
  if(q.url.startsWith('/v1beta/interactions')){const k=b.input[0].content[0].text;if(/SALDO/.test(k))return J(429,{error:{message:'quota'}});return J(200,{id:'x',object:'interaction',status:'completed',model:b.model,steps:[{type:'model_output',content:[{type:'audio',mime_type:'audio/wav',data:wav(.4+k.split(/\s+/).length*.4).toString('base64')}]}]})}
  if(!claude&&!gpt)return J(404,{error:{message:'tidak ada '+q.url}});
  const P=b.messages.map(m=>({peran:m.role,teks:typeof m.content=='string'?m.content:m.content.find(c=>c.type=='text').text})),semua=P[0].teks;
  if(/SALDO/.test(semua))return J(claude?400:402,{error:{type:'invalid_request_error',message:'Saldo tidak cukup'}});
  if(/PENUH/.test(semua))return J(429,{error:{message:'rate limited'}});
  const m=gpt?'gpt':'claude',potong=/POTONG/.test(semua)&&P.length==1,tolak=/TOLAK/.test(semua);let isi=tolak?'':jawab(m,P);if(potong)isi=isi.slice(0,isi.length*.6|0);
  r.writeHead(200,{'content-type':'text/event-stream'});const e=(n,o)=>r.write((claude?`event: ${n}\n`:'')+`data: ${JSON.stringify(o)}\n\n`),tidur=d=>new Promise(k=>setTimeout(k,d));
  const keping=isi.match(/[\s\S]{1,90}/g)||[],jeda=/LAMBAT/.test(semua)?400:12,masuk=t.length/4|0,keluar=isi.length/4|0;
  if(claude){e('message_start',{type:'message_start',message:{id:'m',type:'message',role:'assistant',model:b.model,content:[],stop_reason:null,stop_sequence:null,usage:{input_tokens:masuk,output_tokens:1}}});e('content_block_start',{type:'content_block_start',index:0,content_block:{type:'text',text:''}})}
  await tidur(300);
  for(const k of keping){if(r.destroyed)return;claude?e('content_block_delta',{type:'content_block_delta',index:0,delta:{type:'text_delta',text:k}}):e('',{id:'c',object:'chat.completion.chunk',choices:[{index:0,delta:{content:k},finish_reason:null}]});await tidur(jeda)}
  if(claude){e('content_block_stop',{type:'content_block_stop',index:0});e('message_delta',{type:'message_delta',delta:{stop_reason:tolak?'refusal':potong?'max_tokens':'end_turn',stop_sequence:null},usage:{output_tokens:keluar}});e('message_stop',{type:'message_stop'})}
  else{e('',{id:'c',object:'chat.completion.chunk',choices:[{index:0,delta:{},finish_reason:tolak?'content_filter':potong?'length':'stop'}]});e('',{id:'c',object:'chat.completion.chunk',choices:[],usage:{prompt_tokens:masuk,completion_tokens:keluar,total_tokens:masuk+keluar}});r.write('data: [DONE]\n\n')}
  r.end()});s.listen(0,'127.0.0.1',()=>ok(`http://127.0.0.1:${s.address().port}`))});
