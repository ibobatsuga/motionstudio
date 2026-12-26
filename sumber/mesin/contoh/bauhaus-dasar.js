// Bauhaus Dasar: bentuk mengikuti fungsi. Potongan yang sama menjadi kursi, rumah, kapal, lalu wajah
function draw(t){const j=(a,b)=>p(t,a,b);langit({t});
  if(t<10.15){if(t<4.9){rumusBentuk(t,540,700,960,[['lingkaran',1],'+',['kotak',2],'+',['segitiga',3]],{k:p(t,-.5,.9,'lurus')-p(t,4.2,4.9),ukuran:210});ayunDasar(t,540,1290,860,640,{k:p(t,.4,2.2)-p(t,4.2,4.9)})}
    else susunDasar(t,540,1160,1,{k:t<7.6?p(t,4.7,6.3,'lurus'):p(t,7.6,8.9,'lurus'),dari:t<7.6?null:'kursi',ke:t<7.6?'kursi':'rumah'})}
  else if(t<20.15){if(t<15.2){tanggaDasar(t,540,1290,880,620,{k:p(t,10.2,11.5,'lurus')-p(t,14.5,15.2,'lurus'),bola:p(t,11.6,14.4,'lurus')});tulisanMiring(t,['Naik','pelan'],330,770,130,{k:p(t,10.8,11.8,'lurus'),keluar:p(t,14.7,15.2,'lurus'),w:560})}
    else{timbangDasar(t,540,960,.94,{k:p(t,15.2,16.4),miring:mix(-.8,.05,p(t,17,18.2)),kiri:[['lingkaran',220,1]],kanan:t<16.8?[['kotak',150,3]]:[['kotak',150,3],['segitiga',130,0]]});garisSejajar(t,540,1570,860,220,{k:p(t,16,17.4,'lurus'),n:5,meruncing:1,warna:[P[2],P[3],P[4]]})}}
  else{if(t<25){const q=1-p(t,24.4,25);penariDasar(t,360,1150,.92,{k:q*p(t,20.3,21.3),ketuk:1.1});cakramPutar(t,800,760,190,{k:q*p(t,20.8,21.8)});penariDasar(t+.55,800,1420,.6,{k:q*p(t,21.3,22.3),ketuk:1.1,warna:P[4]});bentukDasar(t,540,1775,2.9,{k:q*p(t,20.5,21.4),jenis:'garis',warna:P[2],dari:180})}
    else{susunDasar(t,540,1060,.90,{k:t<26.6?p(t,25,26.3,'lurus'):p(t,26.6,27.8,'lurus'),dari:t<26.6?null:'burung',ke:t<26.6?'burung':'wajah'});tulisanMiring(t,['Bentuk','berguna'],540,1700,120,{k:p(t,27.6,28.5,'lurus'),sudut:-8,undak:40,w:700})}}
  teks('Tiga bentuk saja',540,330,108,t,-.4,4.7);teks('jadi apa pun',540,330,124,t,5,10.1);teks('Setiap langkah',540,330,112,t,10.5,15);teks('butuh imbang',540,330,120,t,15.4,20.1);teks('Lalu bergerak',540,330,120,t,20.5,25);teks('dan hidup',540,330,132,t,25.4);
  sapu(t,9);sapu(t,19)}
