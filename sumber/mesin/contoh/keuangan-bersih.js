// Keuangan Bersih: celengan, stoples dana darurat, tumpukan koin, lalu pembagian gaji
function draw(t){langit({t});
  if(t<10.15){if(t<5.3)celengan(t,540,1180,1,{k:p(t,-.2,.7)-p(t,4.5,5.2),masuk:p(t,.9,4.4,'lurus'),n:4});else stoplesKoin(t,540,1130,1,{k:p(t,5.2,6),isi:p(t,6,9.6,'lurus')*.9,label:'Dana darurat',nilai:'Rp '+Math.round(p(t,6,9.6,'lurus')*6)+' juta'})}
  else if(t<20.15){if(t<15.3)tumpukKoin(t,540,1250,[['Bulan 1',2,'500 rb'],['Bulan 3',5,'1,5 jt'],['Bulan 6',9,'3 jt'],['Bulan 12',14,'6 jt']],{k:p(t,10.3,13.4,'lurus')*(1-p(t,14.5,15.2)),w:960,koin:17});else{garisNaik(t,540,1000,920,700,{k:p(t,15.2,18.4,'lurus'),data:[1,1.6,1.4,2.4,3.1,2.9,4.2,6],label:['Jan','Apr','Agu','Des'],akhir:'Rp 6 juta'});tunasKoin(t,820,1590,.42,{k:p(t,16,16.8),tumbuh:p(t,16.6,19)})}}
  else lingkarBagi(t,540,1160,330,[['Kebutuhan',50],['Keinginan',30],['Tabungan',20]],{k:p(t,20.3,22.6,'lurus'),tengah:'Gaji',sorot:2,kuat:p(t,23.6,24.4)});
  teks('Mulai dari kecil',540,300,112,t,-.4,4.8);teks('isi pelan-pelan',540,300,112,t,5.2,10.1);teks('Setahun kemudian',540,300,108,t,10.6,15);teks('terasa bedanya',540,300,112,t,15.4,20.1);teks('Sisihkan dulu',540,300,120,t,20.6);
  sapu(t,9);sapu(t,19)}
