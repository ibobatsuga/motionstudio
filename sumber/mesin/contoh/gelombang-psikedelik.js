// Gelombang Psikedelik: cincin warna panas yang meliuk, bunga poster dua lapis, cincin mengembang, dan merpati putih melintas
function draw(t){langit({t});
  if(t<10.15){bungaPsiko(t,540,1220,300,{k:p(t,.4,1.4)});merpati(t,mix(-220,1300,p(t,2,9.5,'lurus')),780,1,{k:p(t,2,2.4)})}
  else if(t<20.15){cincinPsiko(t,150,1050,260,{k:p(t,10.4,11.2)});cincinPsiko(t,930,1520,250,{k:p(t,10.8,11.6)});bungaPsiko(t,540,1300,250,{k:p(t,11.6,12.6),kelopak:12,warna:'#00b4a0',warna2:'#ffb400'})}
  else{bungaPsiko(t,540,1250,320,{k:p(t,20.4,21.4),kelopak:8,warna:'#7b2cbf',warna2:'#ff5d3a'});merpati(t,mix(1300,-220,p(t,21,28,'lurus')),760,1,{k:p(t,21,21.4),arah:-1});merpati(t,mix(-220,1300,p(t,22.5,29.5,'lurus')),880,.8,{k:p(t,22.5,22.9)})}
  teks('Festival',540,300,132,t,-.4,4.8);teks('musik bebas',540,300,120,t,5.2,10.1);teks('Tiga hari',540,300,124,t,10.6,15);teks('penuh warna',540,300,120,t,15.4,20.1);teks('Datang dan\nbernyanyi',540,300,116,t,20.6);
  sapu(t,9);sapu(t,19)}
