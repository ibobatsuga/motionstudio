// Pasar Malam: bianglala, untaian lampu, lapak yang menyala, kembang api
const tanah=t=>bukit(t,1500,{tinggi:14,pj:900,warna:'#2a1f5e'});
function draw(t){
  if(t<10.15){langit({t});bianglala(t,650,940,390,{putar:14});untaian(t,-20,560,1100,470,{lengkung:130});tanah(t);lapak(t,280,1620,.85,{teks:'SATE',nyala:p(t,3,3.6)})}
  else if(t<20.15){langit({t});kembangApi(t,780,640,{mulai:13,ulang:3.2});untaian(t,-20,520,1100,560,{lengkung:110});tanah(t);lapak(t,290,1610,.82,{teks:'SATE',nyala:1});lapak(t,800,1640,.82,{teks:'ES TEH',warna:'#35c9c0',nyala:p(t,11.5,12.1)})}
  else{langit({t});kembangApi(t,230,660,{mulai:21.2,ulang:3,z:.55});kembangApi(t,860,700,{mulai:22.4,ulang:3,z:.55,warna:['#35c9c0','#fff3d6','#ffe74c']});bianglala(t,540,1100,420,{putar:16});untaian(t,-20,520,1100,470,{lengkung:120});tanah(t)}
  teks('Malam ini pasar ramai',540,280,96,t,-.4,4.8);teks('lampu-lampu menyala',540,280,96,t,5.2,10.1);teks('Jajanan hangat',540,280,104,t,10.6,15);teks('menunggu dibeli',540,280,104,t,15.4,20.1);teks('Sampai jumpa lagi!',540,280,100,t,20.6);
  sapu(t,9);sapu(t,19)}
