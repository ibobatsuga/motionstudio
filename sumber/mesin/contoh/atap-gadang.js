// Atap Gadang: kayu berukir, gonjong melengkung naik, pita ukiran mekar
const tanah=t=>bukit(t,1440,{tinggi:10,pj:900,warna:'#8a9a4a'});
function draw(t){
  if(t<10.15){langit({t});surya(880,520,90,{t});rumahGadang(t,540,1450,.86,{k:p(t,1.2,3.6,'out')});tanah(t);ukiran(t,540,1640,960,{motif:'paku',k:p(t,2,4.5,'lurus')})}
  else if(t<20.15){langit({t});marawa(t,70,1460,.75,{k:p(t,10.6,12)});rangkiang(t,440,1450,.6,{k:p(t,10.8,12.8,'out')});rangkiang(t,810,1450,.6,{k:p(t,11.6,13.6,'out')});tanah(t);ukiran(t,540,1640,960,{motif:'itiak',k:p(t,12,15,'lurus')})}
  else{langit({t});surya(540,660,100,{t});rumahGadang(t,450,1450,.74);rangkiang(t,925,1450,.44);tanah(t);ukiran(t,540,1620,960,{motif:'rabuang',k:p(t,20.6,23,'lurus')});ukiran(t,540,1760,960,{motif:'galamai',tinggi:100,k:p(t,21.4,23.8,'lurus')})}
  teks('Rumah gadang kami',540,300,104,t,-.4,4.8);teks('atapnya menjulang',540,300,104,t,5.2,10.1);teks('Lumbung padi',540,300,110,t,10.6,15);teks('penuh untuk semua',540,300,104,t,15.4,20.1);teks('Warisan yang terjaga',540,300,104,t,20.6);
  sapu(t,9);sapu(t,19)}
