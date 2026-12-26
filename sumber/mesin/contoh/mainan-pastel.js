// Mainan Pastel: mainan plastik mengilap muncul kenyal, menumpuk, roboh, dan menggelinding
const MW=['#ff9ebb','#8fd3d1','#ffd88a','#b9a7ff','#ff9ebb'];
function draw(t){langit({t});
  if(t<10.15){[['bola',300,1.1],['kubus',540,1.7],['segitiga',780,2.3]].forEach(([b,x,a],i)=>mainan(t,x,1590-Math.abs(Math.sin(t*2.4+i))*26*p(t,a+.8,a+1.2),1,{bentuk:b,warna:MW[i],ukuran:230,k:p(t,a,a+.8,'lurus'),angka:i+1,sudut:6*Math.sin(t*1.6+i)}));
    mainan(t,540,1150,.8,{bentuk:'bintang',warna:MW[3],ukuran:200,k:p(t,4,4.8,'lurus'),sudut:t*30})}
  else if(t<20.15){tumpuk(t,540,1700,[{bentuk:'kubus',angka:1},{bentuk:'kubus',angka:2,warna:MW[1]},{bentuk:'kubus',angka:3,warna:MW[2]},{bentuk:'kubus',angka:4,warna:MW[3]}].map(d=>({ukuran:190,...d})),{mulai:10.5,jeda:.9,roboh:17.2});
    mainan(t,220,1590,.7,{bentuk:'cincin',warna:MW[2],k:p(t,11,11.8,'lurus'),sudut:t*40});mainan(t,880,1560,.7,{bentuk:'hati',warna:MW[0],k:p(t,11.4,12.2,'lurus'),sudut:8*Math.sin(t*2)})}
  else{for(let i=0;i<5;i++)gelinding(t,1240,180+i*180,1700,{bentuk:'bola',warna:MW[i],ukuran:160,mulai:20.4+i*.55,lama:2.2,lompat:60,angka:i+1});
    mainan(t,540,1150,.9,{bentuk:'bintang',warna:MW[2],ukuran:220,k:p(t,24.4,25.2,'lurus'),sudut:t*24})}
  teks('Ayo berhitung',540,300,116,t,-.4,4.8);teks('satu, dua, tiga!',540,300,108,t,5.2,10.1);teks('Susun baloknya',540,300,108,t,10.6,15);teks('lalu… roboh!',540,300,112,t,15.4,20.1);teks('Lima bola\nberbaris',540,300,108,t,20.6);
  sapu(t,9);sapu(t,19)}
