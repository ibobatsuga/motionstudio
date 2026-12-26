// Balapan Batang: aplikasi rekaan saling menyalip, jejak peringkat, lalu podium. Angka hanya ilustrasi
function draw(t){langit({t});
  const D=[{nama:'Kabar',nilai:[42,55,61,64,62,58,55]},{nama:'Cerita',nilai:[8,18,39,66,88,104,112]},{nama:'Pasar',nilai:[20,31,45,58,79,98,131]},{nama:'Nada',nilai:[30,34,40,52,60,71,83]},{nama:'Peta',nilai:[36,40,44,47,55,66,74]},{nama:'Main',nilai:[12,22,34,41,50,64,69]}],T=[2012,2014,2016,2018,2020,2022,2024];
  if(t<10.15){const m=p(t,1,10.4,'lurus')*.62;balapBatang(t,540,1050,D,{k:p(t,-.2,.9),maju:m,h:860,satuan:' jt',desimal:0});tahunBesar(t,770,1680,{k:p(t,.2,1),tahun:[T[0],T[6]],maju:m,ukuran:230})}
  else if(t<20.15){const m=.62+p(t,10,17.6,'lurus')*.38;balapBatang(t,540,1050,D,{k:p(t,10,10.8),maju:m,h:860,satuan:' jt',desimal:0,sorot:t>17.8?2:null});tahunBesar(t,770,1680,{k:p(t,10,10.6),tahun:[T[0],T[6]],maju:m,ukuran:230});mahkotaJuara(t,175,1650,.95,{k:p(t,17.8,18.8)})}
  else podiumJuara(t,540,1190,[['Pasar','131 juta','#ffd43b'],['Cerita','112 juta','#4dabf7'],['Nada','83 juta','#ff6b6b']],{k:p(t,20.3,23,'lurus')});
  teks('Siapa teratas?',540,300,140,t,-.4,4.8);teks('mulai disusul',540,300,140,t,5.2,10.1);teks('Makin ketat',540,300,150,t,10.6,15);teks('pemimpin baru!',540,300,140,t,15.4,20.1);teks('Tiga besar',540,300,150,t,20.6);
  sapu(t,9);sapu(t,19)}
