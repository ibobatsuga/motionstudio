// Balok Voxel: kubus jatuh tersusun bergelombang, kamera berputar bertahap
const CANDI=[];[[7,1],[5,2],[5,3],[3,4],[3,5],[1,6],[1,7]].forEach(([n,z])=>{for(let x=0;x<n;x++)for(let y=0;y<n;y++){const g=(n>1&&(x==0||y==0||x==n-1||y==n-1));CANDI.push([x-n/2,y-n/2,z,z==7?'#ff5757':g?'#7a6f68':'#9a8f86'])}});
const ALAS=[];for(let x=0;x<9;x++)for(let y=0;y<9;y++)ALAS.push([x-4.5,y-4.5,0,(x+y)%2?'#4caf50':'#5cbf5f']);
const putar=(t,a)=>{const k=Math.floor((t-a)/2),f=(t-a)/2-k;return 45+28*(k+p(f,0,.45))};
function draw(t){langit({t});
  if(t<10.15){const q=iso(540,1320,76,{sudut:putar(t,1.5)});bukitVoxel(t,q,{n:9,m:9,tinggi:3.4,bibit:3,warna:['#4caf50','#a9744f'],mulai:.2,gelombang:.07})}
  else if(t<20.15){const q=iso(540,1360,70,{sudut:putar(t,10.15)});voxel(t,q,[...ALAS,...CANDI],{mulai:10.4,gelombang:.06})}
  else{const q=iso(540,1360,70,{sudut:putar(t,20.15)});voxel(t,q,ALAS,{mulai:18});voxel(t,q,CANDI,t<24.6?{mulai:18.5,gelombang:.04,lepas:22.4}:{mulai:24.8,gelombang:.05})}
  teks('Batu demi batu',540,300,116,t,-.4,4.8);teks('disusun rapi',540,300,116,t,5.2,10.1);teks('Candi dibangun',540,300,110,t,10.6,15);teks('bertingkat',540,300,116,t,15.4,20.1);teks('Runtuh, lalu dipugar',540,300,104,t,20.6);
  sapu(t,9);sapu(t,19)}
