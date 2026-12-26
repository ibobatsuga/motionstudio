// Mimpi Surealis: pintu berdiri sendiri di padang, tangga tanpa ujung, benda melayang dengan bayangan panjang
function draw(t){langit({t});
  if(t<10.15){pintu(t,540,1660,mix(1,1.15,p(t,.2,10)),{k:p(t,.2,1.4),buka:p(t,2.4,5.6),isi:'malam'});melayang(t,240,820,.6,{k:p(t,1.4,2.4),jenis:'apel'});melayang(t,850,960,.7,{k:p(t,2,3),jenis:'jam'})}
  else if(t<20.15){arkade(t,700,1400,.5,{k:p(t,10.4,11.4),n:5});tangga(t,480,1640,mix(.85,1,p(t,10.4,20)),{k:p(t,10.6,12),anak:12});
    melayang(t,250,820,.7,{k:p(t,11.6,12.6),jenis:'ikan'});melayang(t,840,760,.6,{k:p(t,12.2,13.2),jenis:'payung'})}
  else{pintu(t,180,1560,.55,{k:p(t,20.4,21.4),buka:1,isi:'terang'});melayang(t,540,1000,mix(.55,1.05,p(t,20.6,27)),{k:p(t,20.6,21.8),jenis:'batu',lantai:1700});melayang(t,860,760,.6,{k:p(t,22,23),jenis:'topi'})}
  teks('Apa arti',540,300,116,t,-.4,4.8);teks('mimpimu?',540,300,116,t,5.2,10.1);teks('Tangga tanpa ujung',540,300,96,t,10.6,15);teks('benda melayang',540,300,104,t,15.4,20.1);teks('Bangun\nperlahan',540,300,116,t,20.6);
  sapu(t,9);sapu(t,19)}
