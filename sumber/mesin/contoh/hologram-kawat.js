// Hologram Kawat: model rangka kawat terpindai lalu berputar, label data mengunci ke titik, cincin antarmuka
function draw(t){langit({t});
  if(t<10.15){const K=kawat(t,540,1130,1.25,{bentuk:'drone',k:p(t,.5,2.1),putar:t*22,miring:-24});cincinHud(t,540,1130,430,{k:p(t,1.8,3)});
    [[0,'ROTOR 9.800 RPM',[1000,780],3],[4,'KAMERA 8K',[80,1600],4.2]].forEach(([i,s,ke,a])=>{kunci(t,K[i][0],K[i][1],{k:p(t,a,a+1),ke});teks(s,ke[0],ke[1]-26,44,t,a+.8,0,{label:1,r:ke[0]>540?'kanan':'kiri'})})}
  else if(t<20.15){const K=kawat(t,540,1150,1.3,{bentuk:'bola',k:p(t,10.5,12.1),putar:t*18,miring:-16,pindai:1});cincinHud(t,540,1150,400,{k:p(t,11.6,12.8),putar:-t*25});
    [[1,'SINYAL 98%',[1000,860],13],[2,'LATENSI 4 ms',[80,1520],14.2]].forEach(([i,s,ke,a])=>{kunci(t,K[i][0],K[i][1],{k:p(t,a,a+1),ke,warna:'#8b6bff'});teks(s,ke[0],ke[1]-26,44,t,a+.8,0,{label:1,r:ke[0]>540?'kanan':'kiri'})})}
  else{[['kristal',250,'ENERGI'],['heliks',540,'DATA'],['torus',830,'GERAK']].forEach(([b,x,s],i)=>{const a=20.5+i*.5;kawat(t,x,1160,.62,{bentuk:b,k:p(t,a,a+1.4),putar:t*(30+i*8),miring:-20,warna:['#27d3ff','#27ffb0','#8b6bff'][i]});teks(s,x,1470,48,t,a+1.2,0,{label:1})});
    cincinHud(t,540,1160,500,{k:p(t,22,23.4)})}
  teks('Drone masa depan',540,300,104,t,-.4,4.8);teks('dipindai dari dekat',540,300,92,t,5.2,10.1);teks('Terhubung',540,300,116,t,10.6,15);teks('ke seluruh dunia',540,300,100,t,15.4,20.1);teks('Masa depan\nsudah tiba',540,300,104,t,20.6);
  sapu(t,9);sapu(t,19)}
