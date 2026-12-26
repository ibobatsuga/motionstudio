// Pola Memphis: tokoh berjoget di antara bentuk jatuh, papan ubin yang berganti pola, lalu dua tokoh melambai
function draw(t){langit({t});
  if(t<10.15){liuk(t,540,690,620,{k:p(t,1.2,2.2),warna:'#00b8a9'});bentukMemphis(t,200,960,120,{k:p(t,.9,1.6),jenis:'segitiga',pola:'garis',warna:'#ffd23f'});bentukMemphis(t,890,980,125,{k:p(t,1.2,1.9),jenis:'cincin',warna:'#00b8a9'});bentukMemphis(t,190,1420,105,{k:p(t,1.6,2.3),jenis:'kotak',pola:'titik',warna:'#ff4f81',warna2:'#ffffff'});bentukMemphis(t,900,1430,110,{k:p(t,2,2.7),jenis:'silang',warna:'#ffd23f'});tokohMemphis(t,540,1800,1.12,{k:p(t,.2,1)});
    bentukMemphis(t,880,1720,90,{k:p(t,5.4,6.1),jenis:'setengah',pola:'zigzag',warna:'#ff4f81',warna2:'#ffffff'});bentukMemphis(t,200,1720,90,{k:p(t,5.7,6.4),jenis:'tangga',warna:'#00b8a9'})}
  else if(t<20.15){ubinAcak(t,540,1190,4,5,196,{k:p(t,10.3,12)})}
  else{panelMemphis(t,528,1180,820,780,{k:p(t,20.3,21),pola:'titik',warna2:'#ffd23f'});bentukMemphis(t,540,980,130,{k:p(t,21.6,22.3),jenis:'lingkar',pola:'papan',warna:'#ffffff'});tokohMemphis(t,300,1790,.96,{k:p(t,20.7,21.5),pose:'goyang',warna:'#00b8a9',warna2:'#ff4f81',pola:'titik'});tokohMemphis(t,790,1790,.96,{k:p(t,21,21.8),pose:'lambai',ketuk:2});liuk(t,540,690,560,{k:p(t,22.6,23.4),n:5,jenis:'tajam'})}
  teks('Kelas seru anak',540,300,116,t,-.4,4.8);teks('tiap hari Minggu',540,300,112,t,5.2,10.1);teks('Bikin pola',540,300,124,t,10.6,15);teks('sesuka hati',540,300,124,t,15.4,20.1);teks('Ajak teman,\nayo daftar',540,300,112,t,20.6);
  sapu(t,9);sapu(t,19)}
