// Piksel 8-Bit: tokoh berhelm berlari di dunia yang bergulir, memukul balok, koin melompat, melompati lendir, dan bilah hemat terisi
function draw(t){langit({t,geser:Math.min(t,20.15)*160});
  if(t<10.15){const j1=p(t,4,4.7,'lurus'),j2=p(t,7.6,8.4,'lurus'),dy=Math.sin(j1*Math.PI)*140+Math.sin(j2*Math.PI)*200,lo=j1%1>0||j2%1>0;
    for(let i=0;i<4;i++)blokPiksel(t,968+i*96-t*160,1150,{k:p(t,.2,.6),jenis:i==1?'permata':'bata',pukul:i==1?p(t,4.3,4.6,'lurus'):0});
    koin(t,1064-4.35*160,1150,{pop:1,k:p(t,4.35,5.15,'lurus'),nilai:100});
    lendir(t,360+(8-t)*260,1560,1.6,{k:p(t,5,5.4)});
    pahlawan(t,360,1560-dy,2,{k:p(t,0,.4),pose:lo?'lompat':'lari'});
    for(let i=0;i<3;i++)koin(t,450+i*90,760,{k:1,z:1.2})}
  else if(t<20.15){barPiksel(t,540,740,640,{k:p(t,10.4,10.9),nilai:p(t,11,19),label:'HEMAT'});
    for(let i=0;i<7;i++){const xi=760+i*150-(t-10.15)*160,tc=10.15+(xi-360+(t-10.15)*160)/160;if(t<tc)koin(t,xi,1400,{z:1.3});else koin(t,360,1400,{pop:1,k:p(t,tc,tc+.8,'lurus'),nilai:10,z:1.3})}
    pahlawan(t,360,1560,2,{pose:'lari'})}
  else{blokPiksel(t,660,1483,{z:1.6,k:p(t,20.4,20.9),jenis:'peti',pukul:p(t,21.3,21.6,'lurus')});
    for(let i=0;i<5;i++)koin(t,660+(i-2)*70,1380,{pop:1,k:p(t,21.5+i*.5,22.3+i*.5,'lurus'),nilai:100});
    pahlawan(t,400,1560,2.2,{k:p(t,20.3,20.8),pose:'diam'});barPiksel(t,540,760,640,{k:p(t,20.5,21),nilai:1,label:'LEVEL 2'})}
  teks('Level up',540,300,96,t,-.4,4.8);teks('keuanganmu',540,300,84,t,5.2,10.1);teks('Kumpulkan',540,300,90,t,10.6,15);teks('koin kecil',540,300,90,t,15.4,20.1);teks('Mulai\nmisi hemat',540,300,88,t,20.6);
  sapu(t,9);sapu(t,19)}
