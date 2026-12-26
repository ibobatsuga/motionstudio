// Huruf Elastis: peluncuran permen karet. Huruf memantul, balon karet meletus, lalu rasa dibandingkan
function draw(t){const j=(a,b)=>p(t,a,b,'lurus');langit({t});
  if(t<10.15){wajahKenyal(t,540,860,1.25,{k:j(-.8,.3),warna:'#5b4bff',tarik:p(t,5.4,6.2)*(1-p(t,8,8.6)),ekspresi:t>5.4&&t<8.6?'kaget':'tertawa'});karetTarik(t,[150,1190],[930,1190],{k:j(.2,1),tarik:p(t,5.4,6.6)*(1-p(t,7.8,8)),getar:t>8?Math.exp(-(t-8)*2.4):0,jauh:120});
    ['beruang','hati','donat','bintang'].forEach((q,i)=>permenKenyal(t,170+i*247,1600,.86,{k:j(.4+i*.2,1.4+i*.2),jenis:q,lompat:.75,fase:i*.23,warna:['#ff5c8a','#ffb52e','#5b4bff','#1fb58a'][i]}))}
  else if(t<20.15){tiupPermen(t,540,1060,1.12,{k:j(10.3,11.2),tiup:p(t,11.4,15.6),letus:t>15.6?j(15.6,16.6):0});hujanHuruf(t,'plop',540,1730,900,1.05,{mulai:16.4,dari:1350})}
  else{batangKenyal(t,540,1560,900,760,[{nama:'Leci',nilai:62},{nama:'Mangga',nilai:88},{nama:'Kelapa',nilai:47}],{k:j(20.4,22.6)});permenKenyal(t,540,640,.62,{k:j(23,24),jenis:'bintang',warna:'#ffb52e',lompat:.7})}
  if(t<10.15)kataKenyal(t,t<5?'Kenyal':'Melar!',540,470,860,230,{k:t<5?j(-1.2,.6):j(4.95,6),keluar:t<5?j(4.5,4.95):0,tarik:t<5?0:p(t,5.8,6.8)*(1-p(t,7.8,8.4))*.9});
  teks('Tiup pelan-pelan',540,330,120,t,10.6,15.3);teks('Meletus juga seru',540,330,120,t,15.9,20.1);teks('Mangga paling laku',540,330,116,t,20.6);
  sapu(t,9);sapu(t,19)}
