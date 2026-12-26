// Kaca Buram: panel kaca buram meluncur di atas bola warna kabur, kilau menyapu, ikon dan saklar hidup
function draw(t){langit({t});const ap=a=>6*Math.sin(t*1.4+a);
  if(t<10.15){const [x,y]=kaca(t,540,1180+ap(0),820,560,{j:p(t,.6,1.8),sapuan:p(t,2,3.6),dari:[0,160]});
    ikon(t,x-250,y-130,1,{bentuk:'lonceng',warna:'#6a7bff',k:p(t,1.6,2.4,'lurus'),sudut:12*Math.sin(t*5)*p(t,2.4,3)});teks('3 notifikasi baru',x+60,y-130,52,t,2,0,{label:1,r:'tengah'});
    [0,1,2].forEach(i=>{const yy=y+10+i*80;kaca(t,x,yy,700,62,{r:31,warna:'#ffffff',bening:.5,j:p(t,2.6+i*.4,3.4+i*.4),dari:[120,0]})})}
  else if(t<20.15){const [x,y]=kaca(t,520,1240+ap(1),760,680,{j:p(t,10.5,11.7),sapuan:p(t,12,13.4),miring:-3});
    ikon(t,x-230,y-200,1.1,{bentuk:'grafik',warna:'#58d5c9',k:p(t,11.4,12.2,'lurus')});teks('Laporan mingguan',x+70,y-200,50,t,11.8,0,{label:1});
    [['Mode fokus',13],['Sinkron otomatis',14.2]].forEach(([s,a],i)=>{teks(s,x-90,y-20+i*150,48,t,a-.4,0,{label:1});saklar(t,x+230,y-36+i*150,.9,{nyala:p(t,a,a+.5),warna:i?'#ff7eb6':'#6a7bff'})})}
  else{[['centang','#58d5c9',-300],['hati','#ff7eb6',0],['gembok','#6a7bff',300]].forEach(([b,c,dx],i)=>{const [x,y]=kaca(t,540+dx,1250+ap(i*2),260,300,{j:p(t,20.5+i*.4,21.5+i*.4),sapuan:p(t,22+i*.5,23.2+i*.5),dari:[0,200]});ikon(t,x,y,1.2,{bentuk:b,warna:c,k:p(t,21.3+i*.4,22.1+i*.4,'lurus')})})}
  teks('Fitur baru',540,300,116,t,-.4,4.8);teks('sudah tiba',540,300,116,t,5.2,10.1);teks('Semua jelas',540,300,116,t,10.6,15);teks('dalam satu layar',540,300,104,t,15.4,20.1);teks('Perbarui\nsekarang',540,300,112,t,20.6);
  sapu(t,9);sapu(t,19)}
