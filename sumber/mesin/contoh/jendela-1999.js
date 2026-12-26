// Jendela 1999: ikon desktop, kursor membuka folder, teks terketik di jendela, kotak pesan, bilah kemajuan, dan jendela bertumpuk
function draw(t){langit({t,jam:'10:30'});ikonDesktop(t,130,620,{k:p(t,.1,.4),jenis:'komputer',label:'Komputer'});ikonDesktop(t,130,820,{k:p(t,.3,.6),jenis:'folder',label:'Latihan',pilih:t>2.5&&t<10.15});ikonDesktop(t,130,1020,{k:p(t,.5,.8),jenis:'internet',label:'Internet'});ikonDesktop(t,130,1220,{k:p(t,.7,1),jenis:'sampah',label:'Sampah'});
  const gx=70*Math.sin(t*1.7),gy=50*Math.sin(t*2.3);
  if(t<10.15){jendela(t,640,1100,770,600,{k:p(t,3,3.6),judul:'Catatan - Tips',dari:[130,800],isi:'Jari di baris tengah:\nA S D F   J K L ;\n\nLihat layar,\nbukan tangan.',ketik:p(t,3.8,9.4,'lurus')});
    const m=p(t,.6,2.4),n=p(t,3.6,5);kursor(t,mix(mix(760,150,m),880,n)+gx*n,mix(mix(1560,830,m),1480,n)+gy*n,{klik:Math.max(p(t,2.5,2.8),p(t,2.85,3.15))})}
  else if(t<20.15){const [bx,by]=dialog(t,620,1100,{lebar:720,k:p(t,10.5,11.1)*(1-p(t,15.5,16.1)),judul:'Tips cepat',pesan:'Ketik tanpa melihat\npapan ketik.',ikon:'info',tekan:p(t,15.2,15.5)});
    jendela(t,620,1150,760,420,{k:p(t,16.2,16.8),judul:'Latihan'});progres(t,620,1220,600,{k:p(t,16.9,17.2),nilai:p(t,17.2,19.6),label:'Kecepatan'});
    const m=p(t,10.3,14.8),w=1-p(t,14.2,14.8),n=p(t,16,17);kursor(t,mix(mix(880,bx,m)+gx*w,900,n)+gx*n,mix(mix(1560,by,m)+gy*w,1500,n)+gy*n,{klik:p(t,15.1,15.5)})}
  else{for(let i=0;i<3;i++)jendela(t,470+i*90,920+i*170,700,440,{k:p(t,20.4+i*.7,21+i*.7),judul:['Warnet','Obrolan','Musik'][i],aktif:i==2});
    progres(t,650,1340,560,{k:p(t,22.6,22.9),nilai:p(t,23,28),label:'Mengunduh lagu...'});kursor(t,840+gx*1.4,1520+gy*1.4,{jenis:'tunggu',z:1.6})}
  teks('Tips cepat',540,300,112,t,-.4,4.8);teks('mengetik',540,300,112,t,5.2,10.1);teks('Tanpa melihat',540,300,104,t,10.6,15);teks('papan ketik',540,300,104,t,15.4,20.1);teks('Latihan\n10 menit sehari',540,300,96,t,20.6);
  sapu(t,9);sapu(t,19)}
