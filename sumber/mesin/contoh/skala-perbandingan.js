// Skala Perbandingan: kamera mundur dari apel sampai menara, lalu benda ditumpuk supaya setara
function draw(t){const j=(a,b)=>p(t,a,b),D=[{jenis:'semut',nama:'Semut'},{jenis:'apel',nama:'Apel'},{jenis:'kucing',nama:'Kucing'},{jenis:'manusia',nama:'Manusia'},{jenis:'gajah',nama:'Gajah'},{jenis:'paus',nama:'Paus biru'},{jenis:'monas',nama:'Monas'},{jenis:'menara',nama:'Menara tertinggi'}];
  const f=t<10.15?j(1.6,2.6)+j(3.6,4.6)+j(6,7):t<20.15?3+j(11.6,12.8)+j(13.6,14.9)+j(15.8,17)+j(17.6,18.8):8;langit({t,geser:f});
  if(t<20.15)deretSkala(t,1560,D,f,{k:t<10.15?j(-.4,.5):1});
  else{setaraBenda(t,430,1620,800,{besar:'jerapah',kecil:'manusia',n:3,k:j(20.2,21),maju:p(t,21,24,'lurus'),w:760});garisUkur(t,940,820,1620,'5,5 m',{k:j(23.8,24.8)})}
  teks('Mulai dari semut',540,300,118,t,-.4,4.8);teks('lalu mundur',540,300,136,t,5.2,10.1);teks('Kita jadi kecil',540,300,124,t,10.6,15);teks('makin kecil',540,300,140,t,15.4,20.1);teks('Setinggi tiga orang',540,300,104,t,20.6);
  sapu(t,9);sapu(t,19)}
