// Detektif Malam: siluet bertopi di bawah bayang kerai, hujan dan asap, satu petunjuk merah
function draw(t){langit({t});hujan(t,{lebat:1});
  if(t<10.15){const x=mix(200,560,p(t,.3,6.5,'lurus'));detektif(t,x,1740,1,{pose:t<6.5?'jalan':'berdiri',k:p(t,0,.8)});asap(t,540,1980,{lebar:1500,tinggi:360,a:.55})}
  else if(t<20.15){const z=mix(1.6,1.8,p(t,10.4,19.8,'lurus'));bukti(t,380,1150,z,{bentuk:'surat',k:p(t,10.6,11.4,'lurus'),sudut:-8});bukti(t,740,1360,z*.75,{bentuk:'lup',k:p(t,12,12.8,'lurus'),sudut:18});
    teks('tanpa nama',380,1430,48,t,13,0,{label:1});asap(t,540,1980,{lebar:1500,tinggi:360,a:.45})}
  else{bukti(t,540,1180,mix(2,2.25,p(t,20.4,29.8,'lurus')),{bentuk:'mawar',k:p(t,20.6,21.4,'lurus'),sudut:-12});detektif(t,880,1780,.55,{k:p(t,22,23.5),arah:-1});asap(t,700,1980,{lebar:900,tinggi:420,a:.5})}
  teks('Misteri kota tua',540,300,104,t,-.4,4.8);teks('dimulai malam ini',540,300,96,t,5.2,10.1);teks('Sepucuk surat',540,300,108,t,10.6,15);teks('tiba tengah malam',540,300,96,t,15.4,20.1);teks('Satu petunjuk\ntersisa',540,300,104,t,20.6);
  sapu(t,9);sapu(t,19)}
