// Kartun Sefia: tokoh karet memantul pada ketukan, dekor ikut berjoget, matahari berwajah, iris menutup di akhir
function draw(t){langit({t});
  if(t<10.15){surya(830,600,100,{t});dekor(t,230,1540,.9,{jenis:'rumah',k:p(t,.3,1)});dekor(t,880,1540,.85,{jenis:'pohon',k:p(t,.5,1.2)});kartun(t,560,1540,1.35,{jenis:'koki',aksi:'joget',k:p(t,.8,1.6)})}
  else if(t<20.15){surya(250,600,90,{t});dekor(t,280,1540,.95,{jenis:'oven',k:p(t,10.4,11.1)});dekor(t,900,1540,.8,{jenis:'bunga',k:p(t,10.8,11.5)});
    const x=mix(1180,640,p(t,10.6,13.4,'lurus'));kartun(t,x,1540,1.2,{jenis:'roti',aksi:t<13.4?'jalan':t<15?'kaget':'lambai',arah:-1})}
  else{surya(840,580,95,{t});dekor(t,540,1540,1.05,{jenis:'toko',k:p(t,20.4,21.2)});kartun(t,200,1540,1,{jenis:'koki',aksi:'lambai',k:p(t,21,21.8)});kartun(t,880,1540,.9,{jenis:'cangkir',aksi:'joget',k:p(t,21.5,22.3)});
    iris(t,{x:540,y:1290,buka:1-.7*p(t,27.4,28.8)})}
  teks('Si tukang roti',540,300,108,t,-.4,4.8);teks('bangun paling pagi',540,300,96,t,5.2,10.1);teks('Roti hangat',540,300,112,t,10.6,15);teks('keluar dari oven',540,300,100,t,15.4,20.1);teks('Mampir ke\ntoko kami!',540,300,104,t,20.6,27.6);teks('Sampai jumpa!',540,300,112,t,28,0,{c:'#f1e4c6'});
  sapu(t,9);sapu(t,19)}
