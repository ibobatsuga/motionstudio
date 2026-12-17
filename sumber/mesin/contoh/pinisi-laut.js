const kompas=t=>{ // mawar angin: lapis cincin, jarum bermata dua
  bulat(0,0,330,'#f2c57c',{s:'#0a2c42',w:12});bulat(0,0,284,'#f7f3e6',{s:'#0a2c42',w:7});for(let i=0;i<32;i++)taruh(0,0,i*11.25,1,()=>kuas([[0,-276],[0,i%4?-254:-232]],i%4?5:10));
  for(const [r,l,c] of [[45,150,'#4fa5b5'],[0,236,'#d1495b']])for(let i=0;i<4;i++)taruh(0,0,r+i*90,1,()=>{bidang([[0,-l,1],[38,-40,1],[0,0,1]],c,{tinta:5});bidang([[0,-l,1],[-38,-40,1],[0,0,1]],'#f7f3e6',{tinta:5})});
  taruh(0,0,24*Math.sin(t*1.2)*Math.exp(-((t*.35)%3))+12*der(t*.7,2),1,()=>{bidang([[0,-268,1],[26,0],[0,30],[-26,0]],'#0f4c6e',{tinta:5});bidang([[0,268,1],[26,0],[0,-30],[-26,0]],'#f2c57c',{tinta:5})});bulat(0,0,22,'#f2c57c',{s:'#0a2c42',w:6})};
function draw(t){
  if(t<10.15){const y=mix(1180,960,p(t,-.4,6,out));langit({t});sinar(t,300,y,{warna:'#f8d58f',a:.30,n:30,r0:190});surya(300,y,140,{t});awan(t,860,760,420);burung(t,mix(760,620,p(t,0,10,lurus)),800,.38);
    laut(t,1290,12,{dalam:.1});const h=laut(t,1400,26,{dalam:.4}),x=mix(900,600,p(t,-.5,9.5,lurus));pinisi(t,x,h(x)+26,.84,Math.atan2(h(x+150)-h(x-150),300)*57,{layar:p(t,.2,3)});laut(t,1540,44,{dalam:.75,miring:.04});laut(t,1740,56,{dalam:1,miring:-.05})}
  else if(t<20.15){langit({t,atas:'#0a3d5c',tengah:'#12597c',bawah:'#3b97ae',kabut:.5});const h=laut(t,1430,40,{dalam:.3});pinisi(t,330,h(330)+20,.52,9*Math.sin(t*1.1));ombak(t,{c:p(t,10.2,13.5),y:40,z:.94});laut(t,1730,70,{dalam:1,miring:.06});
    benda(760,760,()=>kompas(t),250,850,{z:.5*pegas(t,15.4,1.3,4)*(1-p(t,18.4,19.2))})}
  else{langit({t});sinar(t,540,1120,{warna:'#f8d58f',a:.34,n:34,r0:330});surya(540,1120,270,{t});laut(t,1330,14,{dalam:.15});const h=laut(t,1430,26,{dalam:.45});pinisi(t,560,h(560)+24,.9,3*Math.sin(t));laut(t,1580,44,{dalam:.8});laut(t,1760,50,{dalam:1})}
  teks('Angin timur sudah datang',540,370,130,t,-.4,4.8);teks('Tujuh layar dibuka',540,370,130,t,5.4,10.1);teks('Ombak bukan musuh',540,370,130,t,10.5,15);teks('Ia penunjuk arah',540,370,130,t,15.6,20.1);teks('Teruslah berlayar',540,400,150,t,20.6,0);
  sapu(t,9);sapu(t,19)}
