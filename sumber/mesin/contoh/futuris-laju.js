// Futuris Laju: paket sampai dalam satu jam. Kurir melesat, jam berlari, pintu tercapai
function draw(t){
  if(t<10.15){langit({t,iris:mix(.35,.7,p(t,2,4))*(1-p(t,4.4,5.4))+.3*p(t,5.4,7)});
    if(t<5.2){const q=1-p(t,4.5,5.2);paketLaju(t,600,1130,1.25,{k:q*p(t,-.8,.4)});garisGaya(t,600,1130,560,{k:q*p(t,.2,1.2),dalam:.62});bajiLaju(t,540,1600,860,170,{isi:'Berangkat',k:p(t,1.4,2.1),keluar:p(t,4.5,5.2)})}
    else{kotaLaju(t,1500,560,{k:p(t,5.2,6.2)});jalanLaju(t,1500,{k:p(t,5.1,5.9)});gemaLaju(t,610,1690,1.05,{jenis:'motor',k:p(t,5.7,6.5),gema:.7+.7*p(t,7,8.5)})}}
  else if(t<20.15){langit({t,iris:.3});
    if(t<15.4){const q=1-p(t,14.7,15.4);garisGaya(t,540,1120,520,{k:q*p(t,10.4,11.6),dalam:.72});jamLaju(t,540,1120,330,{k:q*p(t,10.2,11),menit:mix(0,60,p(t,10.8,12.9))});bajiLaju(t,540,1640,760,160,{isi:'Satu jam',k:p(t,12.6,13.2),keluar:p(t,14.7,15.4),arah:-1})}
    else{ruteLaju(t,[[170,1560],[380,1180],[690,1380],[880,860]],{k:p(t,15.4,18.4,'lurus'),titik:['Toko','','','Rumah']});paketLaju(t,mix(300,640,p(t,15.8,20,'lurus')),1760,.62,{k:p(t,15.8,16.5)})}}
  else{langit({t,iris:.7*(1-p(t,24,25))});
    if(t<25.2){const q=1-p(t,24.5,25.2);jalanLaju(t,1540,{k:q});kotaLaju(t,1540,480,{k:q*p(t,20.2,21)});gemaLaju(t,620,1660,.98,{jenis:'pelari',k:q*p(t,20.4,21.2),gema:1.3})}
    else{garisGaya(t,540,1040,640,{k:p(t,25.2,26.2),dalam:.5});paketLaju(t,540,1040,1.2,{k:p(t,25.2,26),n:3});kataLaju(t,'SAMPAI',540,1620,860,240,{k:p(t,26.4,27.1)})}}
  teks('Paket berangkat',540,330,116,t,-.4,5);teks('Tembus kota',540,330,124,t,5.6,10.1);teks('Jam berlari',540,330,124,t,10.5,15.2);teks('Rute terpendek',540,330,118,t,15.6,20.1);teks('Langkah akhir',540,330,120,t,20.5,25);teks('Tepat waktu',540,330,128,t,25.5);
  sapu(t,9);sapu(t,19)}
