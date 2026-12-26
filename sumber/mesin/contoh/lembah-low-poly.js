// Lembah Low-Poly: terbang pelan di atas lembah segitiga, sudut sinar berganti tiap adegan
const LP=[{y:1120,tinggi:230,warna:'#a38cc4',bibit:2},{y:1370,tinggi:220,warna:'#6670b8',bibit:5},{y:1620,tinggi:200,warna:'#3d4a8a',bibit:9}];
function draw(t){const cy=t<10.15?-150:t<20.15?-115:-60;langit({t,cahaya:cy});
  awanPoli(t,mix(120,520,p(t,0,30,'lurus')),640,.5,{cahaya:cy,bibit:2});awanPoli(t,mix(760,1040,p(t,0,30,'lurus')),760,.36,{cahaya:cy,bibit:5});
  if(t<10.15){surya(780,mix(980,820,p(t,0,10)),100);gunungPoli(t,330,1140,620,560,{j:p(t,.4,2.8,'lurus'),salju:.32,bibit:3,warna:'#9a8fc4',cahaya:cy,kabut:.2})}
  else if(t<20.15){surya(540,mix(800,720,p(t,10,20)),120);gunungPoli(t,760,1140,700,620,{j:p(t,10.4,12.8,'lurus'),salju:.3,bibit:7,warna:'#9a8fc4',cahaya:cy,kabut:.2});gunungPoli(t,250,1150,460,400,{j:p(t,11,13,'lurus'),bibit:4,warna:'#a99bc9',cahaya:cy,kabut:.3})}
  else{surya(300,mix(760,900,p(t,20,30)),110);gunungPoli(t,560,1140,900,700,{j:p(t,20.4,23,'lurus'),salju:.36,bibit:11,warna:'#9a8fc4',cahaya:cy,kabut:.2})}
  lembah(t,{lapis:LP,geser:mix(0,900,p(t,0,30,'lurus')),cahaya:cy,j:p(t,0,2.2,'lurus'),kabut:.35});
  [[150,1.1],[300,1.2],[820,1.4],[960,1.6]].forEach(([x,a],i)=>pohonPoli(t,x,1700+i%2*40,.5+i%2*.12,{k:p(t,a+10*Math.floor(Math.min(t,29.9)/10),a+.9+10*Math.floor(Math.min(t,29.9)/10),'lurus'),cahaya:cy,warna:i%2?'#3f7d5c':'#4f8f6a'}));
  teks('Lembah Senja',540,300,116,t,-.4,4.8);teks('menunggu dijelajah',540,300,100,t,5.2,10.1);teks('Ikuti jalur',540,300,112,t,10.6,15);teks('di antara bukit',540,300,108,t,15.4,20.1);teks('Pesan tur\nakhir pekan',540,300,104,t,20.6);
  sapu(t,9);sapu(t,19)}
