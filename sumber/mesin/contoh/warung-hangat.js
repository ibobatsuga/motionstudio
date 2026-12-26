// Warung Hangat: tenda digelar, bumbu, wajan diayun, lalu sepiring nasi goreng mengepul
function draw(t){langit({t});
  if(t<10.15){warungTenda(t,540,1200,.98,{k:p(t,-.2,.7),buka:p(t,.5,1.9,'lurus'),nyala:p(t,1.8,2.6),nama:'WARUNG BU TINI',orang:'ibu'});uapHangat(t,300,1290,120,330,{k:p(t,2,3)})}
  else if(t<20.15){if(t<15.3)rakBumbu(t,540,1160,{k:p(t,10.2,11.6)-p(t,14.5,15.2),tabur:p(t,11.6,14.4,'lurus'),w:940});else{wajanOseng(t,560,1200,.98,{k:p(t,15.2,16),lempar:p(t,15.8,16.6)});uapHangat(t,470,1180,300,520,{k:p(t,16,17),a:.5})}}
  else{papanLukis(t,540,840,'NASI GORENG',{k:p(t,20.3,21.4),sub:'resep sejak dulu',ukuran:98,rantai:230,tulis:p(t,21,22.4,'lurus')});piringSaji(t,540,1420,1.12,{k:p(t,21.6,22.5),jenis:'nasigoreng'});uapHangat(t,540,1330,330,420,{k:p(t,22.4,23.4)})}
  teks('Buka tiap malam',540,300,116,t,-.4,4.8);teks('selalu ramai',540,300,124,t,5.2,10.1);teks('Bumbunya berani',540,300,116,t,10.6,15);teks('apinya besar',540,300,124,t,15.4,20.1);teks('Mari mampir!',540,300,132,t,20.6);
  sapu(t,9);sapu(t,19)}
