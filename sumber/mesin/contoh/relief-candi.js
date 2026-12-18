// Relief Candi: panel terpahat, tokoh muncul dari batu, cahaya menyapu
const alas=t=>bukit(t,1500,{tinggi:8,pj:900,warna:'#958f82'});
function draw(t){
  if(t<10.15){langit({t});panel(t,540,1080,940,800,{k:p(t,.2,2.4,'lurus')});pohon(t,320,1440,.62,{k:p(t,1.4,3.6)});wayang(t,700,1450,.62,{tokoh:'arjuna',aksi:t<5.4?'diam':'tunjuk',u:p(t,5.4,6.2),a:p(t,2.6,4)});alas(t)}
  else if(t<20.15){langit({t,cahaya:mix(-165,-25,p(t,10.5,19,'lurus'))});panel(t,540,1080,940,800);candi(t,540,1440,.62,{k:p(t,10.6,13)});stupa(t,250,1440,.42,{k:p(t,12,14)});stupa(t,830,1440,.42,{k:p(t,12.6,14.6)});alas(t)}
  else{langit({t});panel(t,540,1080,940,800);pohon(t,540,1440,.6,{jenis:1});tokoh(t,320,1450,.58,{jenis:'satria',aksi:'bicara',u:p(t,21.6,22.4),a:p(t,20.4,21.6)});tokoh(t,760,1450,.58,{jenis:'putri',balik:1,aksi:'hormat',u:p(t,22.4,23.2),a:p(t,20.8,22)});alas(t)}
  teks('Dahulu kala',540,330,110,t,-.4,4.8);teks('seorang ksatria berjalan',540,330,96,t,5.2,10.1);teks('Ia membangun candi',540,330,104,t,10.6,15);teks('batu demi batu',540,330,110,t,15.4,20.1);teks('Kisahnya terpahat abadi',540,330,96,t,20.6);
  sapu(t,9);sapu(t,19)}
