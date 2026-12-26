// Anime Senja: langit sore dicat, awan cel bertepi emas, siluet bersinar tepi, tiang listrik bergeser, kereta melintas, kelopak melayang
function draw(t){
  if(t<10.15){langit({t,x:760,y:1330});surya(760,1330,85);bukit(t,1560,{tinggi:40,pj:700,warna:'#3a2a62'});tiangListrik(t,{y:1700,geser:t*60,warna:'#2b2250'});
    siluet(t,360,1780,1,{pose:t<5.5?'berdiri':'raih',angin:.75,k:p(t,0,1)})}
  else if(t<20.15){langit({t,x:320,y:1300});surya(320,1300,80);bukit(t,1590,{tinggi:30,pj:900,warna:'#3a2a62'});kereta(t,mix(-1300,2500,p(t,10.3,19.8,'lurus')),1600,1,{gerbong:3,warna:'#2b2250',lampu:'#ffd166'});
    tiangListrik(t,{y:1760,geser:t*90,warna:'#241c44',tinggi:1150})}
  else{langit({t,x:540,y:1340});surya(540,1340,95);bukit(t,1600,{susun:2,jarak:70,tinggi:36,pj:800,warna:'#3a2a62'});siluet(t,540,1790,1.05,{pose:t<23?'berdiri':'lambai',rambut:'pendek',angin:.9,k:p(t,20.3,21.3)})}
  sakura(t,{n:34,angin:1.1});
  teks('Surat untuk',540,300,116,t,-.4,4.8);teks('diri yang lama',540,300,108,t,5.2,10.1);teks('Kita pernah',540,300,116,t,10.6,15);teks('takut melangkah',540,300,104,t,15.4,20.1);teks('Terima kasih\nsudah bertahan',540,300,100,t,20.6);
  sapu(t,9);sapu(t,19)}
