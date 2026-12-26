// Krom Cair: tetes krom mendekat dan menyatu, menyusun bentuk, lalu riak di permukaan
function draw(t){langit({t});
  if(t<10.15){const u=p(t,.5,7,'lurus'),V=[0,1,2,3,4].map(i=>{const a=i*1.2566+t*.35,d=mix(330,70,u)+20*Math.sin(t*1.7+i);return [540+Math.cos(a)*d,1250+Math.sin(a)*d*.8,mix(70,120,u)+10*Math.sin(t*2+i)]});
    raksa(t,[...V,[540,1250,mix(40,150,p(t,3,8))]])}
  else if(t<20.15){bentukCair(t,540,1250,1,{bentuk:'hati',ukuran:360,k:p(t,10.6,13),goyang:1,sudut:6*Math.sin(t*.9)})}
  else{bentukCair(t,540,1180,1,{bentuk:'bintang',ukuran:340,k:p(t,20.6,23),goyang:1,sudut:t*8});riak(t,540,1560,{mulai:21.5,ulang:2.4,n:3,lebar:760,warna:'#c9ced6',tebal:18})}
  teks('KOLEKSI BARU',540,300,96,t,-.4,4.8);teks('LEBUR',540,300,120,t,5.2,10.1);teks('MENJADI BENTUK',540,300,84,t,10.6,15);teks('YANG BERKILAU',540,300,88,t,15.4,20.1);teks('MULAI\n12 DESEMBER',540,300,88,t,20.6);
  sapu(t,9);sapu(t,19)}
