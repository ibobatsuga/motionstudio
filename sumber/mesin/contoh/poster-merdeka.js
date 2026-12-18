// Poster Merdeka: dua tinta, sinar berputar, siluet yang tegas
const pita=()=>benda(1100,330,()=>bidang([[-550,-151,1],[550,-151,1],[550,139,1],[360,151],[160,137],[-60,153],[-280,139],[-550,151,1]],'#f4e4c4'),540,301,{tinggi:3});
function draw(t){
  if(t<10.15){langit({t});sinar(t,540,1150,{n:20,warna:'#c5161d',putar:.1});bendera(t,300,1700,1.1,{k:p(t,1,3)});massa(t,1950,{k:p(t,4,5.5,'out'),lapis:1});pita()}
  else if(t<20.15){langit({t});sinar(t,540,1100,{n:16,warna:'#c5161d',putar:-.08});bambuRuncing(t,430,1900,1,{k:p(t,10.6,11.6,'out'),r:-22,pita:1});bambuRuncing(t,650,1900,1,{k:p(t,10.8,11.8,'out'),r:22,pita:1});tinju(t,540,1900,1.25,{k:p(t,11.6,12.6,'back')});pita()}
  else{langit({t});sinar(t,540,1050,{n:24,warna:'#c5161d',putar:.12});bendera(t,330,1520,.95);massa(t,1950,{k:p(t,20.6,22,'out')});pita()}
  teks('MERDEKA!',540,300,140,t,-.4,4.8);teks('SATU NUSA SATU BANGSA',540,300,110,t,5.2,10.1);teks('BERSATU',540,300,140,t,10.6,15);teks('KITA TEGUH',540,300,140,t,15.4,20.1);teks('INDONESIA MERDEKA',540,300,130,t,20.6);
  sapu(t,9);sapu(t,19)}
