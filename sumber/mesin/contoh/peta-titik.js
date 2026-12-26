// Peta Titik: pesanan kopi menyala per kota, peringkat titik, lalu kiriman ke luar negeri. Angka hanya ilustrasi
function draw(t){langit({t});const j=(a,b)=>p(t,a,b);
  if(t<10.15){const z=1+j(3.2,5.2)*1.05,pu=[mix(118,111.5,j(3.2,5.2)),mix(-2.3,-5.4,j(3.2,5.2))],f=petaTitik(t,540,1010,1040,{k:j(-.4,1.6),dekat:z,pusat:pu,h:900,sumber:[{di:'Jakarta',kuat:1,warna:P[4]},{di:'Surabaya',kuat:.7},{di:'Makassar',kuat:.6},{di:'Medan',kuat:.55},{di:'Balikpapan',kuat:.4}]});
    denyutKota(t,...f('Jakarta'),52,{k:j(1.2,2),nama:'Jakarta',warna:P[4],sisi:'atas'});denyutKota(t,...f('Surabaya'),40,{k:j(3.8,4.6),nama:'Surabaya',sisi:'bawah'});
    kartuWilayah(t,540,1600,900,{k:j(.6,1.5)*(1-j(4.5,5)),nama:'Lima kota',nilai:13210,satuan:'cangkir',isi:1,maju:j(1,3.2)});kartuWilayah(t,540,1600,900,{k:j(5.1,6),nama:'Jakarta',nilai:4210,satuan:'cangkir',isi:.92,maju:j(5.3,7.2),warna:P[4]})}
  else if(t<20.15)batangTitik(t,540,1140,[['Jakarta',4210],['Surabaya',2980],['Makassar',2360],['Medan',2140],['Balikpapan',1520]],{k:p(t,10,13.4,'lurus'),baris:200});
  else{const f=bolaTitik(t,540,1130,470,{k:j(20.1,21.4),bujur:mix(118,96,j(21,29.5)),lintang:14,sumber:[{di:'Surabaya',kuat:1,warna:P[4]},{di:'Tokyo',kuat:.6},{di:'Dubai',kuat:.6},{di:'Sydney',kuat:.5}],busur:[['Surabaya','Tokyo'],['Surabaya','Dubai'],['Surabaya','Sydney']],kirim:j(21.6,24.4)});skalaTitik(t,540,1740,560,{k:j(24.4,25.4),kecil:'sedikit pesanan',besar:'banyak'})}
  teks('Kopi ini laris',540,300,132,t,-.4,4.8);teks('di kota mana?',540,300,132,t,5.2,10.1);teks('Lima teratas',540,300,136,t,10.6,15);teks('Jakarta memimpin',540,300,112,t,15.4,20.1);teks('Kini lintas laut',540,300,120,t,20.6);
  sapu(t,9);sapu(t,19)}
