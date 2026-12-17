// Satu kalimat menjadi suara WAV lewat Gemini TTS
import {GoogleGenAI} from '@google/genai';
import {galat,jaga,terjemah} from './_inti.js';

const PENGISI=new Set('Zephyr Puck Charon Kore Fenrir Leda Orus Aoede Callirrhoe Autonoe Enceladus Iapetus Umbriel Algieba Despina Erinome Algenib Rasalgethi Laomedeia Achernar Alnilam Schedar Gacrux Pulcherrima Achird Zubenelgenubi Vindemiatrix Sadachbia Sadaltager Sulafat'.split(' '));

export default {async fetch(req){
  const tolak=jaga(req,'GEMINI_API_KEY');if(tolak)return tolak;
  const {teks,pengisi,logat}=await req.json().catch(()=>({}));
  if(typeof teks!='string'||!teks.trim()||teks.length>600||!PENGISI.has(pengisi)||typeof logat!='string'||logat.length>200)return galat(400,'isian','Kalimat maksimal 600 huruf.');
  try{
    const ai=new GoogleGenAI({apiKey:process.env.GEMINI_API_KEY,httpOptions:{apiVersion:'v1beta',...(process.env.GEMINI_BASE_URL&&{baseUrl:process.env.GEMINI_BASE_URL})}});
    const r=await ai.interactions.create({
      model:'gemini-3.8-flash-tts',
      input:[{type:'user_input',content:[{type:'text',text:teks.trim(),...(logat.trim()&&{annotations:[{type:'speech_metadata',style:logat.trim()}]})}]}],
      response_format:{type:'audio'},
      generation_config:{speech_config:[{voice:pengisi}]}});
    const d=r.output_audio?.data;if(!d)return galat(502,'suara','Gemini tidak mengirim suara. Ubah kalimatnya, lalu coba lagi.');
    return new Response(Buffer.from(d,'base64'),{headers:{'content-type':'audio/wav','cache-control':'no-store'}})}
  catch(e){console.error('suara',e?.status||'',e?.message);const g=terjemah(e,'Gemini');return galat(502,g.kode,g.pesan)}
}};
