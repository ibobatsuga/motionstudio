// Iklan Lima Puluhan: tokoh iklan ceria memegang sabun, ledakan bintang BARU!, atom, dan deretan kemasan produk
function draw(t){langit({t});
  if(t<10.15){const [hx,hy]=tokohIklan(t,380,1900,1,{k:p(t,.3,1),pose:'pegang'});produk(t,hx+40,hy-110,1,{k:p(t,1.2,1.8),jenis:'sabun',label:'Kilau',sudut:-8});
    ledakBintang(t,810,880,170,{k:p(t,2.2,2.8),teks:'BARU!'});atom(t,180,720,120,{k:p(t,3,3.6)})}
  else if(t<20.15){produk(t,250,1320,.9,{k:p(t,10.5,11.1),jenis:'kaleng',label:'Kilau'});produk(t,540,1300,.9,{k:p(t,11,11.6),jenis:'botol',label:'Kilau',warna:'#2a9d8f'});produk(t,830,1320,.9,{k:p(t,11.5,12.1),jenis:'kotak',label:'Kilau',warna:'#bfe0d8'});
    ledakBintang(t,800,780,160,{k:p(t,12.6,13.2),teks:'HEMAT\n50%',warna:'#2a9d8f'});atom(t,220,760,110,{k:p(t,13.2,13.8),warna2:'#f2b632'})}
  else{const [hx,hy]=tokohIklan(t,420,1900,1,{k:p(t,20.3,21),pose:'lambai',warna:'#2a9d8f',rambut:'#c0392b'});produk(t,830,1380,1,{k:p(t,21.2,21.8),jenis:'sabun',label:'Kilau',sudut:10});
    ledakBintang(t,800,860,150,{k:p(t,22,22.6),teks:'COBA!'})}
  teks('Sabun ajaib',540,300,124,t,-.4,4.8);teks('kulit berkilau',540,300,112,t,5.2,10.1);teks('Tiga pilihan',540,300,116,t,10.6,15);teks('harga hemat',540,300,116,t,15.4,20.1);teks('Coba\nhari ini!',540,300,116,t,20.6);
  sapu(t,9);sapu(t,19)}
