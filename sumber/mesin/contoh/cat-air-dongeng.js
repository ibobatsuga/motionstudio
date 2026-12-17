const rumah=()=>{ // benda topik: banyak bidang basah kecil
  bidang([[-132,-20,1],[132,-20,1],[126,170,1],[-126,170,1]],'#f6dfb8');
  bidang([[-196,6,1],[-110,-120],[0,-206,1],[110,-120],[196,6,1],[90,-16],[-90,-16]],'#e58f7e');
  for(let i=0;i<4;i++)kuas([[-142+i*30,-22-i*40],[0,-36-i*42],[142-i*30,-22-i*40]],3,'#b4685e');
  bidang([[-34,170,1],[-36,84],[0,48],[36,84],[34,170,1]],'#9b7b68');bulat(20,116,5,'#f2cf7b');
  for(const s of [-1,1]){bidang([[s*84-26,30,1],[s*84+26,30,1],[s*84+26,86,1],[s*84-26,86,1]],'#ffe9a8');kuas([[s*84,30],[s*84,86]],3)}
  bidang([[66,-150,1],[102,-150,1],[102,-78,1],[66,-104,1]],'#c9a79a')};
const pohon=w=>{kuas([[0,200],[-8,90],[6,-10]],30,'#8d7464');kuas([[-4,70],[-46,20]],12,'#8d7464');
  for(const [x,y,r] of [[-62,-20,74],[58,-34,80],[0,-104,92],[-20,-40,70]])bidang(Array.from({length:13},(_,i)=>{const a=i/13*6.28,q=r*(i%2?1.12:.84)*(.92+.2*rand(i+x));return [x+Math.cos(a)*q,y+Math.sin(a)*q]}),w)};
const ikan=t=>{const s=Math.sin(t*4);
  bidang([[150,0],[240,-40+10*s],[330,-150+26*s],[392,-138+34*s],[350,-50+26*s],[318,6+20*s],[362,70+30*s],[384,140+36*s],[318,136+26*s],[236,44+10*s]],'#f2cf7b');for(const k of [-90,-40,50,100])kuas([[220,k*.1],[290,k*.6+16*s],[350,k+30*s]],4,'#d9a94e');bidang([[-110,-70],[-70,-176],[10,-196],[60,-140],[150,-128],[130,-40]],'#f2a7a0');for(const k of [0,1,2])kuas([[-60+k*54,-90],[-40+k*58,-164+k*18]],4,'#d98178');
  bidang([[-306,16],[-262,-54],[-160,-106],[-20,-118],[110,-76],[200,-26],[232,0],[196,28],[100,82],[-40,122],[-180,108],[-270,64]],'#f4b168');
  for(let i=0;i<5;i++)for(let j=0;j<3;j++)kuas([[-90+i*54,-62+j*50],[-64+i*54,-38+j*50],[-92+i*54,-14+j*50]],4,'#c9784e');
  bidang([[-96,34],[-30,40],[40,96+10*s],[70,160+22*s],[10,164+18*s],[-60,112]],'#f2a7a0');for(const k of [0,1])kuas([[-60+k*22,56],[-10+k*34,130-k*14+14*s]],4,'#d98178');bulat(-214,-14,19,'#fffdf7',{s:'#5b5a63',w:3});bulat(-218,-12,9,'#37474f');kuas([[-290,34],[-262,50],[-232,44]],5)};
const lembah=(t,k)=>{langit({t,buka:p(t,-1.2,2.6,out)});surya(800,mix(900,700,k),86,{t,g:.8});
  gunung(t,300,1260,1150,430,{bibit:3,warna:'#9fc3c9',buka:p(t,.2,2)});gunung(t,860,1300,1200,340,{bibit:8,warna:'#a9c79a',buka:p(t,.6,2.4)});awan(t,240,800,300);awan(t+3,900,960,230);
  const h=laut(t,1330,10,{dalam:.2});return h};
function draw(t){
  if(t<9.15){const h=lembah(t,p(t,0,8));
    benda(460,460,()=>pohon('#9cc08d'),150,1160,{z:.9*pegas(t,1),tetap:'pohon'});benda(460,460,rumah,400,1130,{z:1.15*pegas(t,.6),tetap:'rumah'});
    gunung(t,380,1420,1500,120,{bibit:5,warna:'#8fb87a',padat:1,kaki:60});const g=laut(t,1460,26,{dalam:.75});
    benda(760,460,()=>ikan(t),mix(1300,560,p(t,3.2,6)),g(540)-150*Math.sin(Math.PI*p(t,4.2,7.6))+120,{z:.62,r:mix(-26,24,p(t,4.2,7.6))});laut(t,1640,34,{dalam:1})}
  else if(t<20.15){langit({t,atas:'#8cc3c9',tengah:'#b9dedb',bawah:'#6aa5b0',batas:.6});
    for(let i=0;i<6;i++)noda(t,140+i*170,1500-120*rand(i),150+70*rand(i+4),i%2?'#7fb7be':'#9cc08d',{mulai:9.4+i*.2,pekat:.34,tepi:.25});
    benda(760,460,()=>ikan(t),540+60*der(t*.4,1),1060+40*Math.sin(t),{z:1.25,r:5*Math.sin(t*.8)});
    for(let i=0;i<9;i++){const u=(t*.13+rand(i))%1;noda(t,280-60*u+30*Math.sin(t+i*2),1000-620*u,16+22*rand(i+3),'#fff8e8',{pekat:.3,tepi:2,liar:.2})}
    for(const s of [0,1,2])sapuan(t,[[80+s*110,1960],[60+s*110+50*Math.sin(t+s),1700],[130+s*110+70*Math.sin(t*1.1+s),1460-s*60]],u=>70*(1-u*.8),'#7fae86',{j:p(t,9.6+s*.2,11.6+s*.2),kering:0})}
  else{lembah(t-21,1);benda(460,460,rumah,540,1070,{z:1.5*pegas(t,21.2),tetap:'rumah'});gunung(t,520,1440,1600,150,{bibit:5,warna:'#8fb87a',padat:1,kaki:60});laut(t,1500,28,{dalam:.8})}
  teks('Dahulu, di tepi danau yang tenang',540,370,120,t,-.4,4.6);teks('seekor ikan emas melompat',540,370,120,t,5.2,9.1);
  teks('Ia menyimpan satu janji',540,370,124,t,9.5,14.6);teks('yang tidak boleh dilanggar',540,370,124,t,15.2,20.1);teks('Jaga janjimu',540,380,170,t,20.5,0);teks('sekecil apa pun itu',540,500,76,t,21.6,0);
  sapu(t,8);sapu(t,19)}
