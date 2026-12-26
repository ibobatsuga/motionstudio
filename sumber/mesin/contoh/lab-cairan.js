// Lab Cairan: kaca bening, cairan pekat yang dituang, bergolak, lalu berganti warna
const PH=['#ff3b4f','#ff8a3d','#ffc145','#21b6a8','#3d7bff'];
function draw(t){langit({t});
  if(t<10.15){const u=p(t,1.2,9.4,'lurus');
    const [sx,sy]=[260+(150*.5+103*.866)*.85,900-215*.85+(150*.866-103*.5)*.85];tuang(t,sx,sy,560,1400-u*90,{j:p(t,1,2.2)+p(t,8.6,9.6),warna:'#ff5d8f',tebal:16});
    labu(t,560,1580,1.25,{warna:campur('#21b6a8','#7b4dff',u*.85),isi:mix(.28,.6,u),gelembung:9,kocok:.8});labu(t,900,1560,1.3,{bentuk:'tabung',warna:'#ffc145',isi:.62,gelembung:5});
    labu(t,260,900,.85,{bentuk:'gelas',warna:'#ff5d8f',isi:mix(.55,.2,u),sudut:mix(0,60,p(t,.2,1.1))-mix(0,60,p(t,9,9.9))});gelembung(t,560,1180,980,560,{n:10,warna:'#bcd2ee',laju:.18})}
  else if(t<20.15){const u=p(t,13,18.5);tetes(t,540,880,1290,{mulai:10.6,ulang:1.1,warna:'#ff5d8f',pipet:1,karet:'#16243a'});
    labu(t,540,1640,1.6,{warna:campur('#cfe6f5','#ff5d8f',u),isi:.48,gelembung:12,kocok:1.2});gelembung(t,540,1220,1000,640,{n:12,warna:'#bcd2ee',laju:.2})}
  else{PH.forEach((c,i)=>{labu(t,140+i*200,1560,1.25,{bentuk:'tabung',warna:c,isi:.68*p(t,20.6+i*.45,22.2+i*.45),gelembung:4})});
    teks('Asam',240,1680,56,t,23.2,0,{label:1});teks('Basa',840,1680,56,t,23.6,0,{label:1});gelembung(t,540,1150,1000,620,{n:12,warna:'#bcd2ee',laju:.2})}
  teks('Asam dan basa',540,300,116,t,-.4,4.8);teks('bisa kita uji',540,300,110,t,5.2,10.1);teks('Tetes indikator',540,300,106,t,10.6,15);teks('warnanya berubah',540,300,104,t,15.4,20.1);teks('Merah asam,\nbiru basa',540,300,104,t,20.6);
  sapu(t,9);sapu(t,19)}
