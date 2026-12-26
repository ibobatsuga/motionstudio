// Kapur Kelas: lingkaran kapur, jari-jari, rumus, dan kata kunci bergaris bawah
const bunder=(x,y,r)=>Array.from({length:25},(_,i)=>[x+r*Math.cos(i/24*6.2832-1.57),y+r*Math.sin(i/24*6.2832-1.57)]);
const jejak=(t,x,y,r,a,c)=>{if(t<a)return;const an=(t-a)/3*6.2832-1.5708;benda(60,60,()=>bulat(0,0,20,c),x+r*Math.cos(an),y+r*Math.sin(an),{tetap:'jejak'+c})};
function draw(t){
  if(t<10.15){langit({t});panah(t,bunder(540,1180,300),{kepala:0,j:p(t,.2,2.4),warna:'#f4f1e6',tebal:12});panah(t,[[540,1180],[840,1180]],{kepala:0,j:p(t,2.8,3.6),warna:'#f7d774',tebal:10});
    teks('r',690,1150,76,t,3.6,0,{label:1,c:'#f7d774'});jejak(t,540,1180,300,3.8,'#f4a3a3');lingkari(t,540,1180,30,30,{j:p(t,2.4,2.8),warna:'#f4a3a3'})}
  else if(t<20.15){langit({t});panah(t,bunder(300,1300,170),{kepala:0,j:p(t,10.4,11.8),warna:'#f4f1e6',tebal:11});jejak(t,300,1300,170,11.9,'#f7d774');panah(t,[[500,1300],[620,1300]],{j:p(t,12,12.8),warna:'#a8d8ea'});teks('K = 2 × π × r',540,820,104,t,10.8,0,{c:'#f4f1e6'});
    garisBawah(t,550,852,660,{j:p(t,13.5,14.5),warna:'#f7d774'});teks('π ≈ 3,14',810,1330,80,t,13,0,{c:'#f7d774'})}
  else{langit({t});tokohLidi(t,190,1650,.9,{aksi:'senang',u:p(t,22,22.8),warna:'#f4f1e6'});kotakGores(t,680,1100,600,240,{j:p(t,20.4,21.8),warna:'#a8d8ea'});teks('K = 2πr',680,1140,110,t,21.2,0,{c:'#f4f1e6'});garisBawah(t,680,1200,360,{j:p(t,22.6,23.6),warna:'#f7d774'})}
  teks('Mengukur keliling',540,300,108,t,-.4,4.8);teks('mulai dari jari-jari',540,300,104,t,5.2,10.1);teks('Kalikan dua',540,300,116,t,10.6,15);teks('lalu kalikan pi',540,300,110,t,15.4,20.1);teks('Gampang, kan?',540,300,116,t,20.6);
  sapu(t,9);sapu(t,19)}
