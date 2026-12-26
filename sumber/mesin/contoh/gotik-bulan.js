// Gotik Bulan: kastel runcing di depan bulan raksasa, kabut merayap, gagak melintas, lalu diam mendadak
function draw(t){langit({t});
  if(t<10.15){kastel(t,540,1800,.95,{k:p(t,.2,1.8),lampu:p(t,2.2,4.2)});gagak(t,mix(-160,1260,p(t,3,8.5,'lurus')),760,.6,{});halimun(t,{a:.85,y:1450})}
  else if(t<20.15){pohonMati(t,230,1840,.95,{k:p(t,10.4,11.8),bibit:3});pohonMati(t,910,1860,.7,{k:p(t,10.8,12.2),bibit:7});kastel(t,610,1760,.5,{k:p(t,11,12.6),menara:3,lampu:p(t,13,14)});
    gagak(t,mix(1260,-160,p(t,12,17.5,'lurus')),700,.7,{arah:-1});halimun(t,{a:.8,y:1500})}
  else{const z=mix(.9,1.05,p(t,20.4,26));kastel(t,540,1820,z,{k:p(t,20.4,21.8),lampu:t<25.2?1:.25});gagak(t,mix(-160,1260,p(t,21,24.6,'lurus')),720,.55,{});halimun(t,{a:.9,y:1420})}
  teks('Rumah tua',540,300,116,t,-.4,4.8);teks('di ujung jalan',540,300,104,t,5.2,10.1);teks('Lampunya menyala',540,300,96,t,10.6,15);teks('setiap malam',540,300,104,t,15.4,20.1);teks('Beranikah\nkamu masuk?',540,300,100,t,20.6);
  sapu(t,9);sapu(t,19)}
