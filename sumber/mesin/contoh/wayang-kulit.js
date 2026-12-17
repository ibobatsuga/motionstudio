const awanKulit=(t,x,y,z,b)=>benda(760,320,()=>{ // awan bertatah
  bidang([[-340,60],[-290,-10],[-210,-20],[-170,-90],[-70,-110],[0,-70],[70,-130],[180,-100],[210,-30],[300,-20],[340,50],[230,90],[60,80],[-120,96],[-260,90]],b?'#3d160b':'#2c1509',{tinta:7,lubang:4.5});
  for(const [x,y,s] of [[-190,10,1],[-20,0,-1],[150,-10,1]])kuas([[x-40*s,20+y],[x-20*s,-30+y],[x+26*s,-34+y],[x+34*s,4+y],[x+4*s,12+y]],8,'lubang')},x+26*Math.sin(t*.5+b),y,{z});
const pagar=(t,y)=>benda(1240,220,()=>{bidang([[-600,-40,1],[600,-40,1],[600,110,1],[-600,110,1]],'#2c1509',{tinta:6});for(let i=0;i<17;i++){kuas([[-560+i*70,-10],[-530+i*70,34],[-560+i*70,78]],7,'lubang');kuas([[-530+i*70,-10],[-560+i*70,34],[-530+i*70,78]],7,'lubang')}},540,y,{tetap:'pagar'});
function draw(t){
  if(t<10.15){const g=p(t,1.2,4.2);langit({t,y:980});wayang(t,540,1640,.98,{tokoh:'arjuna',aksi:t>5?'bicara':'diam',u:p(t,5,6),a:p(t,1.6,2.6)});
    gunungan(t,mix(540,1010,g),1690,mix(.94,.8,g),{r:mix(0,9,g)});gunungan(t,mix(540,70,g),1690,mix(.94,.8,g),{r:mix(0,-9,g),a:p(t,1.1,1.5)})}
  else if(t<20.15){langit({t,x:540,y:820});blencong(t,540,165,.5);const b=t>15.4;wayang(t,mix(-200,265,p(t,10,11.6,out)),1640,.92,{tokoh:'semar',aksi:b?'tunjuk':'bicara'});wayang(t,mix(1280,850,p(t,10.4,12,out)),1640,.9,{tokoh:'arjuna',aksi:'hormat',u:p(t,15.6,16.6),balik:1});pagar(t,1770)}
  else{langit({t,y:860});const y=mix(2000,1730,p(t,20,22.4,out))+16*Math.sin(t*1.6);awanKulit(t,200,1120,.8,1);awanKulit(t,930,1300,.8,0);wayang(t,480,y,.98,{tokoh:'gatotkaca',aksi:'terbang',r:20});awanKulit(t,300,1700,1.25,0);awanKulit(t,860,1790,1.2,1)}
  teks('Ksatria itu gelisah',540,350,118,t,-.4,4.6);teks('kalah oleh amarahnya',540,350,118,t,5.2,10.1);teks('Semar hanya tertawa',540,435,118,t,10.5,15);teks('Kuat itu sabar, Ngger',540,435,118,t,15.6,20.1);teks('Terbanglah tinggi',540,350,126,t,20.6,0);teks('hati tetap di bumi',540,600,72,t,22,0,{f:B});
  sapu(t,9);sapu(t,19)}
