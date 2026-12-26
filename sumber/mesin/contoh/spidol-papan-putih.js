// Spidol Papan Putih: tokoh lidi, kotak berlabel, panah sebab-akibat yang tergores berurutan
function draw(t){
  if(t<10.15){langit({t});tokohLidi(t,250,1620,.95,{aksi:'tunjuk',u:p(t,.6,1.2)});kotakGores(t,720,860,420,200,{j:p(t,.2,1.4),warna:'#1d2530'});teks('Gaji',720,895,88,t,1.1,0,{label:1});
    panah(t,[[720,990],[760,1150],[720,1300]],{j:p(t,2.4,3.4),warna:'#e2473b'});kotakGores(t,720,1430,440,200,{j:p(t,3.4,4.6),warna:'#2d9d5c'});teks('Tabungan',720,1462,80,t,4.4,0,{label:1,c:'#2d9d5c'})}
  else if(t<20.15){langit({t});tokohLidi(t,230,1640,.9,{aksi:'senang',u:p(t,16,16.8)});panah(t,[[380,1460],[560,1300],[720,1020],[900,760]],{j:p(t,10.6,12.4),warna:'#2d9d5c',tebal:12});
    [[530,1550,'1'],[710,1330,'2'],[890,1080,'3']].forEach(([x,y,s],i)=>{kotakGores(t,x,y,110,110,{j:p(t,12.4+i*.6,13+i*.6),warna:'#1f6fd6'});teks(s,x,y+24,64,t,12.9+i*.6,0,{label:1,c:'#1f6fd6'})});lingkari(t,890,1080,110,110,{j:p(t,15,16),warna:'#e2473b'})}
  else{langit({t});tokohLidi(t,540,1640,1.15,{aksi:'lambai',u:p(t,20.4,21)});teks('Mulai hari ini',540,760,96,t,21,0,{c:'#1d2530'});garisBawah(t,540,790,560,{j:p(t,22,23),warna:'#e2473b',dobel:1})}
  teks('Uang masuk',540,300,116,t,-.4,4.8);teks('sisihkan dulu',540,300,116,t,5.2,10.1);teks('Sedikit demi sedikit',540,300,104,t,10.6,15);teks('lama-lama bukit',540,300,108,t,15.4,20.1);teks('Ayo menabung!',540,300,116,t,20.6);
  sapu(t,9);sapu(t,19)}
