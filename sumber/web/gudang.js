// Video jadi disimpan di peramban ini (IndexedDB), tidak diunggah ke server
const buka=()=>new Promise((ok,no)=>{const r=indexedDB.open('studio5150',1);r.onupgradeneeded=()=>r.result.createObjectStore('video',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const lakukan=async(mode,f)=>{const db=await buka();try{return await new Promise((ok,no)=>{const t=db.transaction('video',mode),r=f(t.objectStore('video'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})}finally{db.close()}};
export const taruh=v=>lakukan('readwrite',s=>s.put(v));
export const hapus=id=>lakukan('readwrite',s=>s.delete(id));
export const semua=async()=>(await lakukan('readonly',s=>s.getAll())).sort((a,b)=>b.waktu-a.waktu);
// Tandai pemenang dari satu pasang video. Kembarannya otomatis bukan pemenang
export const menangkan=async id=>{const L=await semua(),v=L.find(x=>x.id==id);for(const x of L)if(x.pasangan==v.pasangan)await taruh({...x,menang:x.id==id})};
export const unduh=(blob,nama)=>{const a=document.createElement('a'),u=URL.createObjectURL(blob);a.href=u;a.download=nama;a.click();setTimeout(()=>URL.revokeObjectURL(u),60000)};
