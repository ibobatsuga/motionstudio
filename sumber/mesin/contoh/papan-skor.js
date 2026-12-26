// Papan Skor: dua ponsel rekaan bertanding tiga babak, statistik saling tarik, lalu piala untuk pemenang
function draw(t){langit({t});const j=(a,b)=>p(t,a,b),A={nama:'Nila',warna:'#e8483f'},B={nama:'Raka',warna:'#2f7de0'};
  if(t<10.15){lampuStadion(t,130,760,.62,{nyala:p(t,-.6,1.2,'lurus')});lampuStadion(t,950,760,.62,{nyala:p(t,-.2,1.6,'lurus')});
    papanSkor(t,540,960,920,620,{k:p(t,-.9,.3,'lurus'),kiri:A,kanan:B,nilai:[j(2.2,2.8)+j(7.2,7.8),j(4.6,5.2)],babak:'BABAK '+(t<4?1:t<6.6?2:3)});
    const bx=mix(-120,1200,p(t,.6,3.4,'lurus'));bolaLaga(t,bx,568,.44,{putar:bx*.93});penonton(t,1540,{k:p(t,-.8,.4),sorak:.35+.65*Math.max(j(2.2,2.8)*(1-j(3.6,4.4)),j(7.2,7.8))})}
  else if(t<20.15){lambangTim(t,250,560,.62,{k:p(t,10.3,11.1,'lurus'),nama:'NIL',warna:A.warna});lambangTim(t,830,560,.62,{k:p(t,10.5,11.3,'lurus'),nama:'RAK',warna:B.warna,arah:-1});kartuBalik(t,455,560,.56,j(12.6,13.1)+j(17,17.5),{k:p(t,10.7,11.5,'lurus'),digit:1});kartuBalik(t,625,560,.56,j(14.8,15.3),{k:p(t,10.9,11.7,'lurus'),digit:1});
    [['BATERAI',19,16,24,' jam',0],['KAMERA',8.6,9.1,10,'',1],['LAYAR',120,90,144,' Hz',0]].forEach(([l,a,b,m,s,d],i)=>barisLaga(t,540,900+i*230,920,{k:p(t,11+i*2.2,11.8+i*2.2,'lurus'),maju:p(t,11.4+i*2.2,12.7+i*2.2,'lurus'),label:l,kiri:a,kanan:b,maks:m,satuan:s,desimal:d,warna:[A.warna,B.warna],arah:i%2?1:-1}))}
  else{lampuStadion(t,130,850,.62);lampuStadion(t,950,850,.62);pialaLiga(t,540,1010,1.02,{k:p(t,20.3,21.4,'lurus'),tulisan:'JUARA'});penonton(t,1680,{sorak:1});pitaJuara(t,540,1460,760,'NILA MENANG 2-1',{k:p(t,21.4,22.4,'lurus')});konfeti(t,540,1250,1080,1340,{n:46,warna:['#ffe45e','#ff5d5d','#3d8bff','#ffffff']})}
  teks('Nila lawan Raka',540,330,132,t,-.4,4.4);teks('Siapa lebih unggul?',540,330,124,t,5,10.1);teks('Tiga adu cepat',540,330,132,t,10.6,15);teks('Layar jadi penentu',540,330,124,t,15.5,20.1);teks('Pemenangnya Nila',540,330,132,t,20.6);
  sapu(t,9);sapu(t,19)}
