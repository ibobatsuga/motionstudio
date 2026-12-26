// Cip Silikon: prosesor tertutup lalu terbuka berlapis, blok di dalamnya menyala berurutan, lalu wafer dan kecepatan
function draw(t){langit({t,nyala:p(t,.4,2)});
  if(t<10.15){const k=p(t,1,2.4);jalurEmas(t,[[-40,1500],[160,1500],[330,1330]],{k});jalurEmas(t,[[1120,1500],[920,1500],[750,1330]],{k});jalurEmas(t,[[-40,900],[180,900],[330,1040]],{k});jalurEmas(t,[[1120,900],[900,900],[750,1040]],{k});cipInti(t,540,1130,1.08,{k:p(t,.1,1.2),tutup:1,buka:p(t,4.6,6.2),nyala:p(t,5.6,8.4),label:'N7'})}
  else if(t<20.15)blokInti(t,540,1190,860,900,{k:p(t,10.3,11.3),nyala:p(t,11.6,16.5,'lurus')});
  else{waferCip(t,540,1170,430,{k:p(t,20.3,21.5)});if(t>23.6){const k=p(t,23.6,25);benda(720,720,()=>{X.beginPath();X.arc(0,0,340,0,7);X.fillStyle='rgba(10,13,20,.88)';X.fill()},540,1170,{a:k,halus:1});meterCip(t,540,1170,290,{k,nilai:.86,angka:'5,2 GHz',label:'kecepatan inti'})}}
  teks('Kenapa cepat?',540,300,116,t,-.4,4.8);teks('buka lapisannya',540,300,108,t,5.2,10.1);teks('Banyak blok',540,300,120,t,10.6,15);teks('kerja bersamaan',540,300,108,t,15.4,20.1);teks('Sepuluh inti,\nsatu irama',540,300,108,t,20.6);
  sapu(t,9);sapu(t,19)}
