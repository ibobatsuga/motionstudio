// Panggung Teater: tirai beludru terbuka, papan set turun bertali dan meluncur, lampu sorot mengikuti pemain
function draw(t){langit({t});
  if(t<10.15){setPanggung(t,770,640,.9,{jenis:'bulan',k:p(t,1.2,2.6,'lurus')});setPanggung(t,260,1190,1,{jenis:'pohon',k:p(t,1.8,3.2,'lurus')});
    const x=mix(560,660,p(t,4,8,'lurus'));aktor(t,x,1700,.95,{pose:t<5?'berdiri':'rentang',k:p(t,.6,1.6)});sorotPanggung(t,x,1700,{r:260,miring:-200})}
  else if(t<20.15){setPanggung(t,330,580,.8,{jenis:'awan',k:p(t,10.4,11.8,'lurus')});setPanggung(t,330,1260,1,{jenis:'rumah',dari:'kiri',k:p(t,10.8,12.2,'lurus')});
    const x=mix(880,690,p(t,11,14,'lurus'));aktor(t,x,1700,.95,{pose:t<14?'berdiri':'bungkuk',tunduk:p(t,14,14.8),arah:-1,warna:'#3d6b8a',k:p(t,10.6,11.4)});sorotPanggung(t,x,1700,{r:250,miring:180})}
  else{setPanggung(t,540,640,.9,{jenis:'bintang',k:p(t,20.4,21.8,'lurus')});setPanggung(t,540,1470,1,{jenis:'ombak',dari:'kanan',k:p(t,20.6,22,'lurus')});
    aktor(t,540,1700,1,{pose:t<22.6?'berdiri':'tunjuk',k:p(t,20.6,21.4)});sorotPanggung(t,540,1700,{r:280,miring:-220});sorotPanggung(t,540,1700,{r:280,miring:220,a:.7,warna:'#f2b84b'})}
  tiraiPanggung(t,{buka:p(t,0,1.6)});
  teks('Babak baru',540,300,116,t,-.4,4.8);teks('segera dimulai',540,300,108,t,5.2,10.1);teks('Panggung',540,300,116,t,10.6,15);teks('menunggumu',540,300,112,t,15.4,20.1);teks('Jadilah\nbintangnya',540,300,112,t,20.6);
  sapu(t,9);sapu(t,19)}
