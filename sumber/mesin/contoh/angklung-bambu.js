// Angklung Bambu: guas, rumpun bambu, angklung yang berbunyi dan gemanya
const rumput=t=>bukit(t,1530,{susun:2,jarak:90,tinggi:30,warna:'#a9c46a'});
const ketuk=(t,a,d=.5)=>t<a?0:Math.sin(((t-a)%d)/d*Math.PI);
function draw(t){
  if(t<10.15){langit({t});serumpun(t,150,1560,1,{tinggi:850});bambu(t,960,1560,.9,{tinggi:800,miring:-5});rumput(t);const g=ketuk(t,3);gema(t,560,1090,{k:g});angklung(t,560,1500,1.25,{getar:g});daunJatuh(t,{n:6,atas:620})}
  else if(t<20.15){langit({t,atas:'#f3f0d6',tengah:'#e8e7c2',bawah:'#d6dca0'});serumpun(t,960,1560,.9,{tinggi:850});rumput(t);[[190,.6],[510,.72],[860,.86]].forEach(([x,z],i)=>{const u=Math.max(0,(t-11)/.6),on=t>11&&Math.floor(u)%3==i?Math.sin((u%1)*Math.PI):0;gema(t,x,1500-330*z,{k:on,r:300});angklung(t,x,1500,z,{getar:on})});daunJatuh(t,{n:8,atas:620})}
  else{langit({t});serumpun(t,120,1560,1,{tinggi:850});serumpun(t,980,1560,.95,{tinggi:850});rumput(t);const g=p(t,21.3,22);gema(t,540,1075,{k:g,n:4,r:450});angklung(t,540,1520,1.35,{getar:g});daunJatuh(t,{n:10,atas:620})}
  teks('Dari sebatang bambu',540,330,104,t,-.4,4.8);teks('lahir satu nada',540,330,108,t,5.2,10.1);teks('Nada bertemu nada',540,330,104,t,10.6,15);teks('jadi lagu bersama',540,330,104,t,15.4,20.1);teks('Angklung, suara kita',540,330,104,t,20.6);
  sapu(t,9);sapu(t,19)}
