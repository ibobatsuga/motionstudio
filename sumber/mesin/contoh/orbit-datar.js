// Orbit Datar: vektor datar bersabit, orbit putus-putus, skala yang terus membesar
const bulanDi=(t,q,u,r,o)=>{const [x,y]=q(u);planet(t,x,y,r,o);return y};
function draw(t){
  if(t<10.15){langit({t});const q=orbit(t,540,1250,450,150,{miring:-12,j:p(t,.2,2.2)}),u=t*.05+.62,blk=Math.sin(u*Math.PI*2)<0;
    if(blk)bulanDi(t,q,u,70,{warna:'#fff6e0',kawah:3,putar:20});planet(t,540,1250,300,{warna:'#47d7c0',warna2:'#2a9d8f',kawah:6,putar:8});if(!blk)bulanDi(t,q,u,70,{warna:'#fff6e0',kawah:3,putar:20});
    roket(t,mix(700,890,p(t,5,9.6,'io')),mix(1000,690,p(t,5,9.6,'io')),.42,{r:28,api:p(t,4.6,5.2)})}
  else if(t<20.15){langit({t});surya(-160,1180,330,{t});[[520,'#47d7c0',46,.02,-.05],[720,'#ff6f7d',40,.015,-.1],[960,'#ffb347',112,.01,.02]].forEach(([R,w,r,v,a],i)=>{const q=orbit(t,-160,1180,R,R*.42,{j:p(t,10.4+i*.4,12.2+i*.4)});const [x,y]=q(a+(t-10)*v);planet(t,x,y,r*p(t,11+i*.5,12+i*.5,'back'),{warna:w,pita:i==2?4:0,warna2:'#c9603a',kawah:i==2?0:2,putar:15})})}
  else{langit({t});const q=orbit(t,540,1200,500,170,{miring:-14,j:p(t,20.4,22.4)}),u=t*.04+.55,blk=Math.sin(u*Math.PI*2)<0;if(blk)bulanDi(t,q,u,54,{warna:'#47d7c0',kawah:2});
    planet(t,540,1200,270*mix(.85,1,p(t,20.2,26)),{warna:'#ffb347',warna2:'#ff6f7d',gelang:'#fff6e0',pita:5,miring:-14,putar:6});if(!blk)bulanDi(t,q,u,54,{warna:'#47d7c0',kawah:2});
    roket(t,mix(140,330,p(t,20.6,28)),mix(1700,1560,p(t,20.6,28)),.34,{r:62})}
  teks('Dari Bumi',540,300,120,t,-.4,4.8);teks('kita berangkat',540,300,116,t,5.2,10.1);teks('Melewati Mars',540,300,116,t,10.6,15);teks('dan Jupiter',540,300,116,t,15.4,20.1);teks('Halo, Saturnus!',540,300,116,t,20.6);
  sapu(t,9);sapu(t,19)}
