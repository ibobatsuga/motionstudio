// Gradien Aurora: tirai cahaya, bola cahaya dengan gelombang, lalu cincin yang menutup perlahan
function draw(t){langit({t});
  if(t<10.15){tiraiAurora(t,430,1420,1300,760,{k:p(t,.1,2.4),benih:1});tiraiAurora(t,700,1600,1300,700,{k:p(t,1.4,4),warna:'#a98bff',warna2:'#ff9ec4',benih:4});tiraiAurora(t,520,1780,1500,620,{k:p(t,4.6,7),warna:'#58e0c0',warna2:'#a98bff',benih:7})}
  else if(t<20.15){gelombangCahaya(t,540,1180,1180,420,{k:p(t,12.4,15)});orbAurora(t,540,1180,300,{k:p(t,10.3,12.2)});gelombangCahaya(t,540,1240,1180,300,{k:p(t,15.4,17.6),warna:'#ff9ec4',warna2:'#ffffff',n:9})}
  else{cincinCahaya(t,540,1180,320,{k:p(t,20.4,21.4),maju:p(t,20.6,25.5)});orbAurora(t,540,1180,150,{k:p(t,24.4,26.4),warna:'#ff9ec4',warna2:'#a98bff',warna3:'#58e0c0'})}
  debuCahaya(t,{a:.7});
  teks('Bergerak',540,300,132,t,-.4,4.8);teks('dengan tenang',540,300,120,t,5.2,10.1);teks('Bernapas',540,300,132,t,10.6,15);teks('lalu mulai',540,300,128,t,15.4,20.1);teks('Segera\nhadir',540,300,132,t,20.6);
  sapu(t,9);sapu(t,19)}
