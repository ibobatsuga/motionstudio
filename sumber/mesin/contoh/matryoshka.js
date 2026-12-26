// Matryoshka: lapisan masalah. Yang tampak di luar dibuka satu per satu sampai inti
function draw(t){langit({t});
  if(t<10.15){mejaRenda(t,1610,{k:p(t,-.9,.2)});if(t<4.9){const q=1-p(t,4.3,4.9);bonekaKayu(t,540,1630,1.02,{k:p(t,-.8,.3)*1,goyang:1.4});bungaRakyat(t,170,760,.30,{k:q*p(t,.6,1.6)});bungaRakyat(t,910,760,.30,{k:q*p(t,.9,1.9)})}
    else{bonekaKayu(t,540,1630,mix(1.02,.74,p(t,4.9,5.7)),{buka:p(t,6,7.2),dalam:1,goyang:1.4});bungaRakyat(t,170,1220,.30,{k:p(t,7.2,8.2)});bungaRakyat(t,910,1220,.30,{k:p(t,7.5,8.5)})}}
  else if(t<20.15){if(t<15.6){const q=1-p(t,14.9,15.6);lapisBoneka(t,350,1740,1.06,['Gejala','Kebiasaan','Akar'],{k:q*p(t,10.2,11.6),tampil:p(t,11.4,13.8,'lurus')*(t<14.9?1:q),sorot:t<11.4?-1:Math.min(2,Math.floor((t-11.4)/.95))})}
    else{mejaRenda(t,1560,{k:p(t,15.6,16.2)});lukisBoneka(t,540,1580,.96,{k:p(t,15.7,16.5),lukis:p(t,16.5,19.3,'lurus'),warna:2})}}
  else{mejaRenda(t,1600,{k:p(t,20,20.6)});if(t<26){susunBoneka(t,540,1620,980,{n:5,k:p(t,20.2,21)-p(t,25.4,26),buka:p(t,21,25.2,'lurus')*4})}
    else barisBoneka(t,540,1620,960,{n:5,k:p(t,25.9,28,'lurus'),loncat:1})}
  teks('Yang tampak besar',540,330,100,t,-.4,4.8);teks('coba dibuka',540,330,124,t,5.2,10.1);teks('Ada tiga lapis',540,330,116,t,10.5,15.3);teks('Rawat intinya',540,330,120,t,15.8,20.1);teks('Satu per satu',540,330,120,t,20.5,25.7);teks('semua beres',540,330,124,t,26.1);
  sapu(t,9);sapu(t,19)}
