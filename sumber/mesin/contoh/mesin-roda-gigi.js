// Mesin Roda Gigi: roda kuningan saling mengunci, bandul berayun, engkol mendorong piston, tuas ikut bergerak
function draw(t){langit({t});
  if(t<10.15){const G=rantaiGigi(t,360,880,[{r:190,k:p(t,.5,1.3,'back')},{r:110,arah:25,k:p(t,1.1,1.9,'back')},{r:140,arah:105,k:p(t,1.7,2.5,'back')}],{laju:24});
    const b=bandul(t,G[2].x,G[2].y,400,{ayun:16,periode:2});penunjuk(t,G[2].x+150,G[2].y+520,G[2].x+60,b[1]-10,{j:p(t,4,5)});teks('bandul',G[2].x+190,G[2].y+590,52,t,4.6,0,{label:1})}
  else if(t<20.15){const G=rantaiGigi(t,330,1150,[{r:170,k:p(t,10.5,11.3,'back')},{r:120,arah:-30,k:p(t,11.1,11.9,'back')}],{laju:40});
    engkol(t,G[1].x,G[1].y,110,{sudut:G[1].sudut,panjang:330,arah:90});penunjuk(t,G[0].x-40,G[0].y+120,G[0].x-60,G[0].y+330,{j:p(t,13,14)});teks('roda penggerak',G[0].x-40,G[0].y+390,50,t,13.6,0,{label:1})}
  else{const G=rantaiGigi(t,190,1180,[{r:150,k:p(t,20.5,21.3,'back')},{r:100,arah:-25,k:p(t,21,21.8,'back')},{r:130,arah:25,k:p(t,21.5,22.3,'back')},{r:90,arah:-30,k:p(t,22,22.8,'back')}],{laju:-36});
    tuas(t,560,1660,680,{sudut:12*Math.sin(G[3].sudut*Math.PI/180)*p(t,22.5,23.5)})}
  teks('Cara kerja jam',540,300,116,t,-.4,4.8);teks('bandul mengatur detik',540,300,96,t,5.2,10.1);teks('Gigi besar',540,300,116,t,10.6,15);teks('memutar gigi kecil',540,300,98,t,15.4,20.1);teks('Satu gerak\nmenggerakkan semua',540,300,96,t,20.6);
  sapu(t,9);sapu(t,19)}
