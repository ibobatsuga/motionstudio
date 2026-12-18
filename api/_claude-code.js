// Mode lokal: satu permintaan ke Claude Code di komputer ini (claude -p), memakai login Claude pemiliknya.
// Tanpa alat, MCP, hook, pengaturan, atau CLAUDE.md, jadi Claude hanya menulis teks
import {spawn} from 'node:child_process';
import os from 'node:os';

const SISTEM='Kamu menulis kode animasi dan naskah suara untuk 5150 Motion Studio. Ikuti petunjuk di pesan pengguna dengan persis. Jawab dengan teks saja.';
const ALASAN={end_turn:'selesai',stop_sequence:'selesai',max_tokens:'terpotong',refusal:'ditolak'};

// Claude Code hanya menerima pesan pengguna, jadi riwayat percakapan dijadikan satu pesan
const satukan=pesan=>pesan.length==1?pesan[0].isi:pesan.map(p=>p.peran=='model'?`<jawabanmu_sebelumnya>\n${p.isi}\n</jawabanmu_sebelumnya>`:`<pesan_pengguna>\n${p.isi}\n</pesan_pengguna>`).join('\n\n');

const arti=(akhir,salah)=>{
  const p=String(akhir?.result||akhir?.errors?.join(' ')||salah||'').trim();
  if(/\/login|not logged in|invalid api key|authenticat|oauth/i.test(p))return {kode:'kunci',pesan:'Claude Code belum masuk. Buka Terminal, jalankan claude, lalu ketik /login.'};
  if(/usage limit|rate limit|429|overloaded|529/i.test(p))return {kode:'penuh',pesan:'Batas pemakaian Claude tercapai. Tunggu sampai pulih, lalu coba lagi.'};
  return {kode:'claude',pesan:'Claude Code gagal: '+(p.slice(0,200)||'tanpa keterangan.')}};

export const claudeCode=(_,pesan,signal,kirim)=>new Promise((ok,no)=>{
  const c=spawn(process.env.CLAUDE_BIN||'claude',['-p','--input-format','stream-json','--output-format','stream-json','--verbose','--include-partial-messages',
    '--tools','','--strict-mcp-config','--mcp-config','{"mcpServers":{}}','--setting-sources','','--disable-slash-commands','--no-session-persistence',
    '--model',process.env.CLAUDE_MODEL||'claude-opus-5-5','--effort',process.env.CLAUDE_EFFORT||'high','--system-prompt',SISTEM],
    {cwd:os.tmpdir(),env:{...process.env,CLAUDE_CODE_MAX_OUTPUT_TOKENS:'40000'}});
  let sisa='',akhir=null,salah='';
  c.stdout.setEncoding('utf8').on('data',d=>{sisa+=d;const b=sisa.split('\n');sisa=b.pop();
    for(const l of b){let o;try{o=JSON.parse(l)}catch{continue}
      if(o.type=='stream_event'&&o.event?.type=='content_block_delta'&&o.event.delta?.type=='text_delta')kirim({t:o.event.delta.text});
      else if(o.type=='result')akhir=o}});
  c.stderr.setEncoding('utf8').on('data',d=>{salah=(salah+d).slice(-2000)});
  const henti=()=>c.kill('SIGTERM');signal.addEventListener('abort',henti,{once:true});
  c.on('error',e=>{signal.removeEventListener('abort',henti);no(e.code=='ENOENT'?{galat:{kode:'claude',pesan:'Claude Code tidak ditemukan. Pasang dulu, lalu jalankan claude sekali untuk masuk.'}}:e)});
  c.on('close',()=>{signal.removeEventListener('abort',henti);
    if(signal.aborted)return no(new Error('dihentikan'));
    if(!akhir||akhir.is_error)return no({galat:arti(akhir,salah)});
    const u=akhir.usage||{};
    ok({alasan:ALASAN[akhir.stop_reason]||'putus',token:{masuk:(u.input_tokens||0)+(u.cache_creation_input_tokens||0),cache:u.cache_read_input_tokens||0,keluar:u.output_tokens||0}})});
  c.stdin.on('error',()=>{});
  c.stdin.end(JSON.stringify({type:'user',message:{role:'user',content:[{type:'text',text:satukan(pesan)},
    ...pesan.filter(p=>p.gambar).map(p=>({type:'image',source:{type:'base64',media_type:'image/jpeg',data:p.gambar}}))]}})+'\n');
});
