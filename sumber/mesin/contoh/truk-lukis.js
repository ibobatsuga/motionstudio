// Truk Lukis: truk melintas, bak berlukis yang berganti, slebor berayun
const jalan=t=>bukit(t,1500,{tinggi:6,pj:900,warna:'#5a5a66'});
function draw(t){
  if(t<10.15){langit({t});surya(860,860,100,{t});jalan(t);truk(t,mix(-600,540,p(t,.5,4,'out')),1520,.95,{teks:'Pulang Malu',slebor:'Sabar'})}
  else if(t<20.15){langit({t,atas:'#e8352e',tengah:'#ff8a4c',bawah:'#ffd9a0'});surya(mix(960,880,p(t,10,20,'lurus')),mix(640,540,p(t,10,20,'lurus')),80,{t});bukit(t,1640,{tinggi:6,pj:900,warna:'#5a5a66'});const u=p(t,15,15.5),s=u<.5?'gunung':'laut';bakTruk(t,540,1080+10*Math.sin(t*9),.95*(1-.08*Math.sin(u*3.1416)),{teks:'Doa Ibu Menyertai',lukis:s});slebor(t,250,1460,.8,{teks:'Sabar'});slebor(t,830,1460,.8,{teks:'Santai'})}
  else{langit({t});surya(190,860,90,{t});jalan(t);truk(t,mix(540,1700,p(t,24.5,28.5,'io')),1520,.95,{teks:'Rindu Rumah',slebor:'Rindu'})}
  teks('Truk kami siap jalan',540,330,100,t,-.4,4.8);teks('membawa kabar gembira',540,330,96,t,5.2,10.1);teks('Doa ibu',540,330,120,t,10.6,15);teks('di setiap tikungan',540,330,100,t,15.4,20.1);teks('Pulang malu, tak pulang rindu',540,330,92,t,20.6);
  sapu(t,9);sapu(t,19)}
