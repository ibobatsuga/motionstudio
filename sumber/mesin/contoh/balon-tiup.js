// Balon Tiup: huruf balon menggembung satu per satu, balon angka, konfeti jatuh
const BW=['#ff3d8b','#ffcf33','#49c5ff','#9b5cff'];
function draw(t){langit({t});konfeti(t,540,1200,1000,1400,{n:34});
  if(t<10.15){hurufBalon(t,'PESTA',540,1240,200,{warna:BW,mulai:.8,jeda:.25});
    [[230,1680,0],[850,1640,1]].forEach(([x,y,i])=>balon(t,x,y-Math.sin(t*1.2+i)*16,.8,{bentuk:i?'bintang':'hati',warna:BW[i?3:0],k:p(t,2.6+i*.4,3.6+i*.4,'lurus'),tali:240}))}
  else if(t<20.15){balon(t,400,1250-Math.sin(t*1.3)*14,1,{angka:5,ukuran:420,warna:BW[1],k:p(t,10.6,11.6,'lurus')});balon(t,680,1260-Math.sin(t*1.3+1)*14,1,{angka:0,ukuran:420,warna:BW[1],k:p(t,11.1,12.1,'lurus')});
    balon(t,900,1100-Math.sin(t*1.5)*14,.7,{angka:'%',ukuran:340,warna:BW[0],k:p(t,11.8,12.8,'lurus')})}
  else{BW.forEach((c,i)=>balon(t,210+i*220,mix(1900,1250+(i%2)*120,p(t,20.4+i*.3,23+i*.3)),.8,{warna:c,k:p(t,20.4+i*.3,21.4+i*.3,'lurus'),tali:300}));hurufBalon(t,'YAY',540,980,160,{warna:BW[0],mulai:23.6,jeda:.25})}
  teks('Ulang tahun toko!',540,300,108,t,-.4,4.8);teks('Ayo rayakan',540,300,112,t,5.2,10.1);teks('Diskon besar',540,300,112,t,10.6,15);teks('semua barang',540,300,108,t,15.4,20.1);teks('Sampai\nhari Minggu',540,300,108,t,20.6);
  sapu(t,9);sapu(t,19)}
