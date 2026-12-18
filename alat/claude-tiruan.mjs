#!/usr/bin/env node
// Claude Code tiruan untuk uji: membaca satu pesan stream-json, menjawab dengan bentuk keluaran claude -p.
// Argumen dan pesan yang diterima dicatat ke berkas CATATAN_CLAUDE
import fs from 'node:fs';
let masuk='';for await(const d of process.stdin)masuk+=d;
const pesan=JSON.parse(masuk.trim()),teks=pesan.message.content.find(c=>c.type=='text').text;
fs.writeFileSync(process.env.CATATAN_CLAUDE,JSON.stringify({args:process.argv.slice(2),pesan}));
const tulis=o=>process.stdout.write(JSON.stringify(o)+'\n'),tunggu=ms=>new Promise(r=>setTimeout(r,ms));
tulis({type:'system',subtype:'init',model:'claude-opus-5-5',tools:[]});
if(teks.includes('LOGIN')){tulis({type:'result',subtype:'success',is_error:true,result:'Not logged in · Please run /login'});process.exit(1)}
if(teks.includes('LAMBAT'))await tunggu(5000);
for(const t of ['```js\nfunction draw','(t){}\n```'])tulis({type:'stream_event',event:{type:'content_block_delta',index:0,delta:{type:'text_delta',text:t}}});
tulis({type:'result',subtype:'success',is_error:false,stop_reason:teks.includes('POTONG')?'max_tokens':'end_turn',usage:{input_tokens:3,cache_creation_input_tokens:1200,cache_read_input_tokens:500,output_tokens:40}});
