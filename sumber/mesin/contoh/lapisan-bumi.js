// Lapisan Bumi: penampang tanah tebal, kamera turun lapis demi lapis, penggaris kedalaman berjalan
const LAPIS=[{tebal:80,warna:'#5fa845',corak:'rumput'},{tebal:420,warna:'#7a4a2b',corak:'tanah'},{tebal:340,warna:'#d99a55',corak:'pasir'},{tebal:320,warna:'#9a7b62',corak:'kerikil'},{tebal:420,warna:'#3f8fb5',corak:'air'},{tebal:700,warna:'#6b5a52',corak:'batu'}],Y0=1150;
const GELAP={atas:'#1e140d',tengah:'#2c1d14',bawah:'#3a281b'};
const resap=(t,a,y0,y1)=>{for(let i=0;i<7;i++)tetes(t,120+i*130+(i%2)*40,y0+(i*53)%120,y1-(i*71)%140,{mulai:a+i*.31,ulang:1.5+(i%3)*.2,warna:'#7fd0f0'})};
function draw(t){
  if(t<10.15){langit({t});const gs=mix(0,240,p(t,1.2,10.15,'lurus'));strata(t,Y0,LAPIS,{geser:gs,pohon:[190,860]});
    for(let i=0;i<9;i++)tetes(t,80+i*115+(i%2)*30,520+(i*41)%150,Y0-gs+8,{mulai:i*.21,ulang:1.05+(i%3)*.15,warna:'#3f8fb5'});penggaris(t,880,Y0-gs+60,1880,{geser:gs,nol:Y0,skala:.025,penanda:1700})}
  else if(t<20.15){langit({t,...GELAP});const gs=mix(820,1260,p(t,10.15,20.15,'lurus'));strata(t,Y0,LAPIS,{geser:gs,pudar:560});resap(t,10.4,700,1500);penggaris(t,880,620,1880,{geser:gs,nol:Y0,skala:.025,penanda:1700,warna:'#fff4c9'})}
  else{langit({t,...GELAP});const gs=mix(1380,1620,p(t,20.15,30,'lurus'));strata(t,Y0,LAPIS,{geser:gs,pudar:560});resap(t,20.5,660,Y0+1160-gs);rekahan(t,180,1600,420,1860,{j:p(t,22,25),lebar:9});penggaris(t,880,620,1880,{geser:gs,nol:Y0,skala:.025,penanda:1700,warna:'#fff4c9'})}
  const c=t<10.15?0:'#fff4c9';teks('Hujan turun',540,300,120,t,-.4,4.8);teks('meresap ke tanah',540,300,110,t,5.2,10.1);teks('Menembus pasir',540,300,110,t,10.6,15,{c});teks('dan kerikil',540,300,110,t,15.4,20.1,{c});teks('Tersimpan jadi air tanah',540,300,104,t,20.6,0,{c});
  sapu(t,9);sapu(t,19)}
