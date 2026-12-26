// Senja Synthwave: matahari bergaris, kisi neon mengalir, palem bergaris neon, mobil sport, dan bentuk neon berkedip
function draw(t){langit({t});
  if(t<10.15){palem(t,110,1840,1,{k:p(t,.2,1.2)});palem(t,970,1840,1,{k:p(t,.4,1.4),arah:-1});bentukNeon(t,190,690,.45,{k:p(t,2,2.8),jenis:'segitiga'});bentukNeon(t,890,800,.4,{k:p(t,2.6,3.4),jenis:'lingkar',warna:'#2bd2ff'});
    mobilRetro(t,540,1770,1,{k:p(t,.6,1.8)})}
  else if(t<20.15){palem(t,180,1800,.85,{k:p(t,10.4,11.4)});palem(t,930,1880,1.1,{k:p(t,10.6,11.6),arah:-1});bentukNeon(t,540,840,.85,{k:p(t,11.4,12.2),jenis:'petir',warna:'#2bd2ff',putar:0});
    bentukNeon(t,210,700,.4,{k:p(t,12.4,13.2),jenis:'kotak'});bentukNeon(t,880,690,.4,{k:p(t,13,13.8),jenis:'berlian',warna:'#ffb347'})}
  else{palem(t,110,1840,1,{k:p(t,20.4,21.4)});palem(t,970,1840,1,{k:p(t,20.6,21.6),arah:-1});bentukNeon(t,540,760,.6,{k:p(t,22,22.8),jenis:'berlian'});mobilRetro(t,540,1780,1.05,{k:p(t,20.6,21.8),plat:'1986'})}
  teks('Pesta',540,300,132,t,-.4,4.8);teks('tahun 80-an',540,300,112,t,5.2,10.1);teks('Kaset dan neon',540,300,100,t,10.6,15);teks('sampai pagi',540,300,108,t,15.4,20.1);teks('Sabtu ini\njam 8 malam',540,300,100,t,20.6);
  sapu(t,9);sapu(t,19)}
