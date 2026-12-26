// Komponen Terurai: earphone terpisah jadi delapan bagian lalu diberi nama, PC dirakit, lalu semua menyatu lagi
function draw(t){langit({t});
  if(t<10.15){const u=p(t,1.6,3.6),A=uraiProduk(t,470,1180,1,{jenis:'earphone',k:p(t,-.4,.7),urai:u,sorot:t>5.4&&t<9.4?(t<7.4?5:3):null,kuat:t<7.4?p(t,5.5,6)-p(t,6.9,7.4):p(t,7.4,7.9)-p(t,8.9,9.4)});garisTunjuk(t,A[7],[760,650],'Bantalan',{k:p(t,3.4,4.2),sub:'busa lembut'});garisTunjuk(t,A[5],[760,900],'Membran',{k:p(t,3.8,4.6),sub:'suara jernih'});garisTunjuk(t,A[3],[760,1160],'Magnet',{k:p(t,4.2,5),sub:'bas dalam'});garisTunjuk(t,A[1],[760,1430],'Sirkuit',{k:p(t,4.6,5.4),sub:'redam bising'})}
  else if(t<20.15){const A=rakitPC(t,500,1240,1.02,{k:p(t,10.2,11),pasang:p(t,11,16.4,'lurus')});if(t>16.4){garisTunjuk(t,A[3],[700,800],'Pendingin',{k:p(t,16.6,17.4)});garisTunjuk(t,A[4],[760,1560],'Grafis',{k:p(t,17.1,17.9)});garisTunjuk(t,A[2],[840,1000],'Memori',{k:p(t,17.6,18.4)})}}
  else{const u=1-p(t,22.4,24);uraiProduk(t,500,1190,1.08,{jenis:'jam',k:p(t,20.2,21),urai:u});bautPutar(t,850,1500,.9,{k:p(t,24.2,25.6)});ukurGaris(t,[260,1660],[740,1660],'42 mm',{k:p(t,24.6,25.6)})}
  teks('Bongkar isinya',540,300,112,t,-.4,4.8);teks('delapan bagian',540,300,108,t,5.2,10.1);teks('Lalu rakit',540,300,120,t,10.6,15);teks('satu per satu',540,300,112,t,15.4,20.1);teks('Kembali utuh',540,300,116,t,20.6);
  sapu(t,9);sapu(t,19)}
