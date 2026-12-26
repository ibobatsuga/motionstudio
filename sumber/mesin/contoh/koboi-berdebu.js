// Koboi Berdebu: siluet koboi di depan matahari pucat, poster DICARI, rumput guling, lalu duel dengan tarikan kilat
function draw(t){langit({t});
  if(t<10.15){kaktus(t,140,1660,.85,{k:p(t,.2,1.2),lengan:2});kaktus(t,950,1620,.6,{k:p(t,.5,1.5),lengan:1});
    koboi(t,mix(300,540,p(t,.6,5,'lurus')),1730,1,{k:p(t,.2,1.2),pose:t<5?'jalan':'berdiri'});rumputGuling(t,mix(-200,1300,p(t,3,9.5,'lurus')),1780,.8,{});debu(t,{a:.6})}
  else if(t<20.15){kaktus(t,900,1640,.8,{k:p(t,10.4,11.4),lengan:3});poster(t,540,1090,mix(.95,1.05,p(t,10.4,20)),{k:p(t,10.6,11.6),isi:'koboi',nama:'MEREK SEBELAH',hadiah:'DISKON 50%'});
    rumputGuling(t,mix(1300,-200,p(t,13,19,'lurus')),1790,.7,{});debu(t,{a:.65})}
  else{const z=mix(.88,1.02,p(t,20.4,25));koboi(t,200,1740,z,{k:p(t,20.4,21.2),pose:'tarik',tarik:p(t,25.2,25.55,'lurus')});
    koboi(t,880,1740,z,{k:p(t,20.6,21.4),arah:-1,pose:'tarik',tarik:p(t,25.35,25.7,'lurus'),warna:'#4a2a1c',syal:'#f7e3b5'});rumputGuling(t,mix(-200,1300,p(t,21,24.8,'lurus')),1790,.6,{});debu(t,{a:.7})}
  teks('Kota kecil',540,300,116,t,-.4,4.8);teks('dua merek',540,300,116,t,5.2,10.1);teks('Harga dibanting',540,300,100,t,10.6,15);teks('siapa bertahan?',540,300,100,t,15.4,20.1);teks('Pilih\njagoanmu',540,300,116,t,20.6);
  sapu(t,9);sapu(t,19)}
