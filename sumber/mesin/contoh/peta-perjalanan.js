// Peta Perjalanan: kamera mengikuti rute rempah di peta tua, paku penanda, prangko bercap, dan foto tempel
function draw(t){
  if(t<10.15){const u=p(t,.6,6.8);langit({t,pusat:[mix(280,860,u),mix(980,1120,u)],zoom:1.15});
    pin(t,160,900,{k:p(t,.1,.9)});rute(t,[[160,900],[420,1080],[700,990],[1000,1180]],{k:p(t,.7,6.6,'lurus'),ikon:'kapal'});pin(t,1000,1180,{k:p(t,6.6,7.4)});
    prangko(t,780,1520,.95,{k:p(t,7,7.8),gambar:'kapal',nilai:'25',cap:1,sudut:7})}
  else if(t<20.15){const u=p(t,10.4,17);langit({t,pusat:[mix(1100,1500,u),mix(1180,1320,u)],zoom:mix(1.1,.95,u)});
    rute(t,[[160,900],[420,1080],[700,990],[1000,1180]],{});rute(t,[[1000,1180],[1250,1400],[1550,1260],[1800,1420]],{k:p(t,10.6,16.8,'lurus'),ikon:'kapal'});pin(t,1800,1420,{k:p(t,16.8,17.6)});
    fotoTempel(t,300,1520,.95,{k:p(t,17,17.8),isi:'pantai',keterangan:'Pulau pala',sudut:-6});kompas(t,850,1580,130,{k:p(t,10.6,12),arah:20})}
  else{const u=p(t,20.4,26);langit({t,pusat:[mix(1450,1080,u),mix(1380,1480,u)],zoom:mix(.9,.52,u)});
    rute(t,[[160,900],[420,1080],[700,990],[1000,1180]],{});rute(t,[[1000,1180],[1250,1400],[1550,1260],[1800,1420]],{});
    rute(t,[[1800,1420],[2000,1700],[1700,1900],[1300,2000]],{k:p(t,20.6,25.4,'lurus'),ikon:'kapal'});pin(t,160,900,{});pin(t,1800,1420,{});pin(t,1300,2000,{k:p(t,25.4,26.2)});
    prangko(t,280,1560,.8,{k:p(t,26,26.8),gambar:'kelapa',nilai:'50',sudut:-8});prangko(t,800,1600,.8,{k:p(t,26.4,27.2),gambar:'candi',nilai:'75',cap:1,sudut:6})}
  teks('Jalur rempah',540,300,116,t,-.4,4.8);teks('dari timur',540,300,116,t,5.2,10.1);teks('Pala dan cengkih',540,300,104,t,10.6,15);teks('melintasi laut',540,300,108,t,15.4,20.1);teks('Mengubah\ndunia',540,300,116,t,20.6);
  sapu(t,9);sapu(t,19)}
