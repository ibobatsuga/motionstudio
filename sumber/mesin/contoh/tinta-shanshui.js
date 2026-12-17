const pinus=t=>{ // dahan pinus: kuas kering dan jarum tipis
  sapuan(t,[[1180,900],[960,960],[820,930],[660,1010],[520,990]],u=>64*(1-u*.8),'#23272a',{j:p(t,1,3.4),kering:.7});
  sapuan(t,[[900,950],[840,1060],[740,1110],[690,1180]],u=>26*(1-u*.8),'#23272a',{j:p(t,2,4),kering:.6});
  benda(820,520,()=>{for(const [x,y,s,i] of [[260,-60,1.1,1],[60,-70,1,2],[-110,10,.9,3],[-270,-10,.8,4],[-60,170,.8,5]]){const g=p(t,2+i*.3,3.4+i*.3,out);for(let j=0;j<34;j++){const a=-2.9+2.6*j/33+.05*der(t*.6+j,i),l=120*s*g*(.75+.4*rand(j+i*9));kuas([[x,y],[x+Math.cos(a)*l*.5,y+Math.sin(a)*l*.5-6],[x+Math.cos(a)*l,y+Math.sin(a)*l]],5,j%3?'#1c1c1c':'#5d625f')}}},760,950)};
const sampan=()=>{bidang([[-300,-10,1],[-180,34],[0,48],[190,30],[310,-34,1],[250,60],[90,92],[-110,94],[-250,60]],'#4a4f4d',{tinta:7,serat:14});
  bidang([[-110,26],[-120,-40],[-40,-92],[50,-84],[104,-30],[100,30]],'#9aa19c',{serat:18});for(let i=0;i<5;i++)kuas([[-96+i*40,24],[-84+i*38,-40],[-60+i*30,-84]],4);
  bidang([[178,24],[172,-60],[196,-112],[226,-60],[232,18]],'#2b2f2e');bidang([[146,-104,1],[200,-160],[256,-104,1],[200,-92]],'#9aa19c');kuas([[120,-190],[190,-40],[270,150]],7)};
const lembah=(t,z)=>{langit({t});surya(770,620,92,{t,g:.25});
  gunung(t,820,1130,900,560*z,{bibit:4,warna:'#9aa19c',garis:.4,pudar:260,buka:p(t,0,3,lurus)});gunung(t,250,1240,860,760*z,{bibit:9,warna:'#4a4f4d',pudar:300,buka:p(t,.5,3.6,lurus)});gunung(t,960,1330,760,430*z,{bibit:2,buka:p(t,1,4,lurus)})};
function draw(t){
  if(t<10.15){lembah(t,1);const h=laut(t,1400,9,{dalam:.2});benda(660,420,sampan,mix(820,470,p(t,0,10.5,lurus)),h(600)-26,{z:.62,r:2*Math.sin(t),tetap:'sampan'});burung(t,mix(560,700,p(t,2,10,lurus)),560,.3);laut(t,1640,14,{dalam:.8})}
  else if(t<20.15){langit({t});noda(t,560,1010,430,'#b9bcb6',{mulai:10,pekat:.35,lama:5,liar:1.3});surya(540,1000,170*pegas(t,10.6,1.2,3),{t,g:.2});gunung(t,470,1650,1500,320,{bibit:12,warna:'#4a4f4d',pudar:200,buka:p(t,10.5,13,lurus)});
    taruhPinus(t)}
  else{langit({t});sapuan(t,[[700,820],[480,760],[280,920],[270,1180],[450,1380],[700,1360],[850,1170],[840,960],[760,850]],u=>104*(1-.45*u),'#1c1c1c',{j:p(t,21,23.4),kering:1,pekat:1.1});
    const h=laut(t,1560,8,{dalam:.3});benda(660,420,sampan,560,1150+8*Math.sin(t),{z:.72*pegas(t,22),r:2*Math.sin(t),tetap:'sampan'});cap(t,24,800,1500,.5,'静')}
  teks('Saat pikiran keruh',540,360,124,t,-.4,4.8);teks('duduklah sebentar',540,360,124,t,5.4,10.1);teks('Biarkan ia mengendap',540,360,120,t,10.5,15.4);teks('seperti tinta di air',540,360,120,t,16,20.1);teks('Tenang',540,380,190,t,20.6,0);teks('Semua akan jernih kembali',540,500,58,t,21.8,0,{f:B});
  sapu(t,9);sapu(t,19)}
const taruhPinus=t=>pinus(t-10);
