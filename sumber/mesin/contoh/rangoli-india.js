// Rangoli India: malam cahaya. Bubuk ditabur, mandala mekar, lampu menyala, langit berpesta
function draw(t){langit({t});
  if(t<10.15){if(t<5){const q=1-p(t,4.4,5);tuangBubuk(t,[[180,1180],[330,900],[540,1080],[720,860],[790,1120]],{k:p(t,-.6,4,'lurus'),warna:campur('#3b0f4f','#ff9933',q)});mangkukBubuk(t,250,1580,.62,{warna:'#ff4f7b',k:q*p(t,0,.9)});mangkukBubuk(t,560,1640,.62,{warna:'#2ec4b6',k:q*p(t,.3,1.2)})}
    else{mandalaBubuk(t,540,1120,430,{k:p(t,5,8.8,'lurus')});barisDiya(t,540,1730,900,{n:5,k:p(t,6.4,7.6),nyala:p(t,7,9,'lurus')})}}
  else if(t<20.15){if(t<15.4){const q=1-p(t,14.7,15.4);untaiMarigold(t,470,{k:q*p(t,10.2,11.6)});diyaMinyak(t,520,1240,1.7,{k:q*p(t,10.3,11.2),nyala:p(t,11.4,12.2)});barisDiya(t,540,1650,940,{n:6,k:q*p(t,11.6,12.8),nyala:p(t,12.2,14.4,'lurus'),lengkung:-90})}
    else merakBubuk(t,540,1500,.80,{k:p(t,15.4,16.2),ekor:p(t,16.2,18.4)})}
  else{if(t<25.2){const q=1-p(t,24.6,25.2);for(const [x,y,r,a,c] of [[300,760,270,20.2,['#ff9933','#ffd23f','#fff0d5']],[800,900,250,21.2,['#2ec4b6','#fff0d5','#ff4f7b']],[480,720,290,22.4,['#ff4f7b','#ff9933','#ffd23f']],[820,740,230,23,['#ffd23f','#ff9933','#fff0d5']]])kembangBubuk(t,x,y,r,{k:p(t,a,a+2.2,'lurus'),warna:c});barisDiya(t,540,1680,940,{n:7,k:q*p(t,20.2,21.2),nyala:1,lengkung:-60});terataiBubuk(t,540,1420,210,{k:q*p(t,20.6,21.6),buka:p(t,21.2,23.4)})}
    else{semburBubuk(t,540,1140,540,{k:p(t,25.2,27.6,'lurus')});mandalaBubuk(t,540,1140,430,{k:p(t,25.3,28,'lurus'),n:16,putar:.05,warna:['#2ec4b6','#ff9933','#ffd23f','#fff0d5','#ff4f7b']})}}
  teks('Tabur warna',540,330,128,t,-.4,4.9);teks('Mekar dari tengah',540,330,112,t,5.4,10.1);teks('Nyalakan lampu',540,330,120,t,10.5,15.2);teks('Sambut tamu',540,330,128,t,15.7,20.1);teks('Langit berpesta',540,330,118,t,20.5,25);teks('Terang bersama',540,330,120,t,25.5);
  sapu(t,9);sapu(t,19)}
