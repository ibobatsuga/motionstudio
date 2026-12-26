// Papan Rumus: rumus serif melangkah, kurva yang tergambar, satu warna per variabel
const V={v:'#58b4e8',g:'#f4c95d',t:'#7bd389'};
const bola=t=>{const u=(t%1.2)/1.2;benda(90,90,()=>bulat(0,0,34,'#f4c95d'),960,1010+560*u*u,{tetap:'bola'})};
function draw(t){
  if(t<10.15){langit({t});rumus(t,540,720,'v = g · t',{k:p(t,.3,1.8),keluar:p(t,5,5.6),ukuran:116,warna:V});rumus(t,540,720,'v = 9,8 · t',{k:p(t,5.3,6.6),ukuran:116,warna:V});
    const q=grafik(t,470,1290,700,560,{f:x=>9.8*x,xmin:0,xmax:3,ymin:0,j:p(t,1.6,5,'lurus'),warna:'#58b4e8'});vektor(t,...q(1.5,0),...q(1.5,14.7),{j:p(t,6.5,7.5),warna:'#f4c95d'})}
  else if(t<20.15){langit({t});rumus(t,540,720,'h = ½ g t^2',{k:p(t,10.4,11.8),keluar:p(t,15,15.6),ukuran:116,warna:{...V,h:'#f2f2ee'}});rumus(t,540,720,'h = 4,9 t^2',{k:p(t,15.3,16.6),ukuran:116,warna:{...V,h:'#f2f2ee'}});
    grafik(t,470,1290,700,560,{f:x=>4.9*x*x,xmin:0,xmax:3,ymin:0,j:p(t,11.4,15,'lurus'),warna:'#7bd389',isi:1})}
  else{langit({t});rumus(t,540,720,'h = 4,9 t^2',{ukuran:104,warna:{...V,h:'#f2f2ee'},k:p(t,20.2,21)});batang(t,470,1300,700,560,{nilai:[4.9,19.6,44.1,78.4],j:p(t,21,25),warna:['#58b4e8','#f4c95d','#7bd389','#f2f2ee']})}
  bola(t);
  teks('Benda jatuh',540,300,116,t,-.4,4.8);teks('makin lama makin cepat',540,300,100,t,5.2,10.1);teks('Jaraknya tumbuh',540,300,110,t,10.6,15);teks('sebagai kuadrat waktu',540,300,100,t,15.4,20.1);teks('Gravitasi tak pernah lelah',540,300,100,t,20.6);
  sapu(t,9);sapu(t,19)}
