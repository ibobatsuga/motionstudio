// Peta Langit: garis rasi emas tersambung satu per satu, cakram skala berputar pelan
const ORION=[[540,820,1],[400,930,2.2],[690,955,1.6],[488,1160,1.5],[540,1142,1.6],[592,1124,1.4],[430,1430,1.5],[700,1405,2.2]],JALUR=[[0,1],[0,2],[1,3],[2,5],[3,4],[4,5],[3,6],[5,7]];
const geser=(v,s,cx,cy,x,y)=>v.map(([a,b,m])=>[x+(a-cx)*s,y+(b-cy)*s,m]);
function draw(t){langit({t});
  if(t<10.15){cakram(t,540,1130,450,{j:p(t,.1,1.4),putar:3});rasi(t,ORION,{garis:JALUR,j:p(t,.8,7.5)});meteor(t,1000,620,{mulai:2.2,ulang:3.1,panjang:520})}
  else if(t<20.15){const s=mix(2.4,2.9,p(t,10.15,20.15,'lurus')),B=geser(ORION.slice(3,6),s,540,1142,540,1150).map(q=>[q[0],q[1],q[2]*1.6]);cakram(t,540,1150,500,{j:p(t,10.2,11.6),putar:-4,sudut:20});
    rasi(t,B,{garis:[[0,1],[1,2]],j:p(t,10.6,13.4),tebal:5});[[0,-150,170,'Alnitak'],[1,0,190,'Alnilam'],[2,130,-200,'Mintaka']].forEach(([i,dx,dy,n],k)=>{const [x,y]=B[i],j=p(t,12.4+k*.6,13.4+k*.6);penunjuk(t,x,y,x+dx,y+dy,{j});teks(n,x+dx,y+dy+(dy>0?52:-18),52,t,13+k*.6,20.1,{label:1})});
    meteor(t,80,700,{mulai:11.5,ulang:2.8,sudut:30,panjang:460})}
  else{const O=geser(ORION,.7,545,1125,620,1000),[a,b]=[O[3],O[5]],v=[a[0]-b[0],a[1]-b[1]],Sr=[a[0]+v[0]*4.5,a[1]+v[1]*4.5],Al=[b[0]-v[0]*4,b[1]-v[1]*4];
    cakram(t,540,1130,480,{j:p(t,20.2,21.4),putar:3,sudut:40});rasi(t,O,{garis:JALUR,j:p(t,20.3,22.5),tebal:2.5});
    penunjuk(t,a[0],a[1],Sr[0],Sr[1],{j:p(t,22.4,24.2)});penunjuk(t,b[0],b[1],Al[0],Al[1],{j:p(t,22.6,24.4)});
    rasi(t,[[...Sr,3],[Sr[0]-52,Sr[1]-60,1.3],[Sr[0]+48,Sr[1]+160,1.5],[Sr[0]+78,Sr[1]+262,1.5],[Sr[0]-22,Sr[1]+240,1.1]],{garis:[[0,1],[0,2],[2,3],[2,4]],j:p(t,24,26.4)});rasi(t,[[...Al,2.4]],{j:p(t,24.2,24.6)});
    teks('Sirius',Sr[0],Sr[1]-118,54,t,24.6,0,{label:1});teks('Aldebaran',Al[0]-40,Al[1]-80,52,t,24.9,0,{label:1});meteor(t,1000,640,{mulai:21,ulang:3,panjang:480})}
  teks('Rasi Orion',540,300,120,t,-.4,4.8);teks('Sang pemburu',540,300,110,t,5.2,10.1);teks('Sabuk Orion',540,300,110,t,10.6,15);teks('Tiga bintang',540,300,110,t,15.4,20.1);teks('Menunjuk Sirius',540,300,104,t,20.6);
  sapu(t,9);sapu(t,19)}
