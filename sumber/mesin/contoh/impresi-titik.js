// Impresi Titik: Minggu di taman. Pagi terbentuk dari titik, siang di danau, sore pulang
function draw(t){const j=(a,b)=>p(t,a,b);
  if(t<10.15){langit({t,jam:mix(9,12,p(t,0,9,'lurus')),kumpul:.42+.58*p(t,-.4,2.2)});awanTitik(t,760,640,.6);pohonTitik(t,170,1330,.78);pohonTitik(t,960,1240,.5,{jenis:'cemara',bibit:2});
    if(t<5.4){orangTitik(t,mix(560,640,p(t,-.4,5,'lurus')),1560,.88,{jalan:1});hewanTitik(t,mix(800,890,p(t,0,5,'lurus')),1580,.72,{jalan:1})}
    else{piknikTitik(t,600,1560,.92,{k:p(t,5.4,7,'lurus')});orangTitik(t,880,1420,.7,{k:p(t,5.8,6.6),jenis:'duduk',arah:-1});hewanTitik(t,mix(200,520,p(t,6,9.6,'lurus')),900,.4,{k:p(t,6,6.6),jenis:'kupu'})}
    rumputTitik(t,1770)}
  else if(t<20.15){langit({t,tanah:'air',jam:mix(13,17.8,p(t,10.5,19,'lurus'))});const y=mix(760,985,p(t,10.5,19,'lurus'));mentariTitik(t,560,y,86,{pantul:1090,k:p(t,10.2,12)});airTitik(t,1110,780);if(t>14.8)jembatanTitik(t,820,1170,620,{k:p(t,15,16)});perahuTitik(t,mix(250,470,p(t,10.2,20,'lurus')),1400,.86,{k:p(t,10.2,11)});perahuTitik(t,mix(980,760,p(t,12,20,'lurus')),1660,.86,{k:p(t,12,12.8),jenis:'dayung'});hewanTitik(t,mix(180,820,p(t,11,20,'lurus')),660,.7,{jenis:'burung',k:p(t,11,11.8)})}
  else{const m=t<25.4;langit({t,jam:m?mix(15,17,p(t,20,25.4,'lurus')):mix(17,18.2,p(t,25.4,30,'lurus'))});gunungTitik(t,1080,{h:230});
    pohonTitik(t,930,1330,.74,{jenis:'gugur'});if(m){const q=1-p(t,24.7,25.4);orangTitik(t,330,1590,1.02,{jenis:'layang',lx:mix(430,560,p(t,20.4,24)),ly:740,k:q*p(t,20.3,21.8)});bangkuTitik(t,780,1500,.78,{k:q});orangTitik(t,790,1480,.62,{jenis:'duduk',k:q*p(t,20.8,21.6),warna:'#8fb0cf'})}
    else{mentariTitik(t,250,985,92,{k:p(t,25.4,26.6)});orangTitik(t,mix(470,520,p(t,25.4,30,'lurus')),1540,.86,{jenis:'payung',k:p(t,25.4,26.2),payung:'#e58f65'});orangTitik(t,mix(690,740,p(t,25.4,30,'lurus')),1550,.84,{jenis:'pria',jalan:1,k:p(t,25.4,26.2)})}
    rumputTitik(t,1770,{bibit:3})}
  teks('Minggu di taman',540,330,116,t,-.4,5);teks('Bekal dibuka',540,330,120,t,5.5,10.1);teks('Angin pelan',540,330,124,t,10.6,15);teks('Sore turun',540,330,128,t,15.4,20.1);teks('Main sebentar',540,330,120,t,20.6,25.1);teks('Lalu pulang',540,330,128,t,25.6);
  sapu(t,9);sapu(t,19)}
