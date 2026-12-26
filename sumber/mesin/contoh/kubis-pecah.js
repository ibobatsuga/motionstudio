// Kubis Pecah: dua sisi cerita. Satu wajah, satu kejadian di meja, satu kota, lalu berdamai
function draw(t){const j=(a,b)=>p(t,a,b);langit({t,pecah:.36+.4*Math.sin(Math.PI*p(t,2.2,3.6,'lurus'))+.4*Math.sin(Math.PI*p(t,17,18.4,'lurus'))});
  if(t<10.15){if(t<5.3)potretKubis(t,540,1160,1.2,{k:p(t,-1,.5,'lurus')-p(t,4.5,5.2),sisi:p(t,2.2,3.8)});
    else{potretKubis(t,285,1010,.62,{k:p(t,5.2,6.4,'lurus'),jenis:'pria',topi:1,sisi:.9});potretKubis(t,800,1010,.62,{k:p(t,5.6,6.8,'lurus'),jenis:'wanita',sisi:.2,baju:['#a8623c','#6c5b41'],fase:2});bidangKubis(t,300,1510,480,200,['Dia benar'],{k:p(t,6.6,7.6),latar:'#4f6367',ukuran:62});bidangKubis(t,790,1630,480,200,['Aku juga'],{k:p(t,7.4,8.4),ukuran:62})}}
  else if(t<20.15){if(t<15.3){const q=1-p(t,14.6,15.3);mejaKubis(t,540,1500,980,{k:q*p(t,10.2,11.2)});const u=.25+.6*p(t,12.6,13.8);bendaKubis(t,270,1090,1.0,{k:q*p(t,10.6,11.8,'lurus'),jenis:'gitar',ubah:u});bendaKubis(t,560,1180,.92,{k:q*p(t,11,12.2,'lurus'),jenis:'kendi',ubah:u});bendaKubis(t,840,1240,.80,{k:q*p(t,11.4,12.6,'lurus'),jenis:'buah',ubah:u})}
    else{kotaKubis(t,540,1330,1000,1000,{k:p(t,15.1,16.8,'lurus'),nyala:p(t,17,19,'lurus')});burungKubis(t,mix(120,820,p(t,16,19.8,'lurus')),690,.5,{k:p(t,16,16.8)})}}
  else{if(t<25.4){kubusSisi(t,540,1010,600,['Sisi\nmu','Sisi\nku'],{k:p(t,20.3,21.3)-p(t,24.7,25.4),putar:p(t,22,23.2)});mataKubis(t,540,1620,680,{k:p(t,20.8,22,'lurus')-p(t,24.7,25.4),lirik:Math.sin(t*1.2)})}
    else{tanganKubis(t,540,1040,1.02,{k:p(t,25.3,26.6),jenis:'jabat'});bidangKubis(t,540,1480,880,300,['Satu cerita,','dua sudut pandang'],{k:p(t,26.4,27.4),ukuran:72})}}
  teks('Lihat dari depan',540,330,112,t,-.4,2.4);teks('Lalu dari samping',540,330,108,t,2.8,5.1);teks('Dua orang',540,330,132,t,5.5,10.1);teks('Satu kejadian',540,330,124,t,10.6,15);teks('Banyak jendela',540,330,116,t,15.4,20.1);teks('Putar pelan',540,330,128,t,20.6,25.2);teks('Bertemu lagi',540,330,128,t,25.6);
  sapu(t,9);sapu(t,19)}
