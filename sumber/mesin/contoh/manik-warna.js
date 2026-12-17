const enggang=(t,x,y,z,o={})=>{const k=Math.sin(t*(o.cepat||3.4));benda(1080,900,()=>{if(o.balik)X.scale(-1,1);
  const sayap=(s,c)=>taruh(40,-30,s*(14+34*k),1,()=>{bidang([[-120,20],[-70,-190],[60,-370],[230,-420],[200,-260],[150,-110],[110,30]],c);bidang([[60,-372],[230,-424],[214,-320],[80,-280]],'#fff8ea')});
  sayap(-.6,'#5a5468');bidang([[130,10],[300,40],[480,60],[490,120],[300,130],[120,90]],'#fff8ea');bidang([[350,44],[410,50],[410,128],[350,130]],'#1d1b1f');
  bidang([[-190,-40],[-60,-70],[90,-40],[180,30],[150,110],[0,140],[-130,90]],'#3a3444');bidang([[-120,70],[0,90],[120,84],[60,140],[-60,136]],'#fff8ea');
  bidang([[-330,-190],[-270,-230],[-200,-190],[-120,-60],[-150,30],[-220,-30],[-280,-110]],'#ffca3a');bidang([[-390,-250],[-330,-290],[-260,-270],[-240,-200],[-300,-160],[-370,-180]],'#ff595e');
  bidang([[-370,-240],[-470,-236],[-540,-170],[-520,-150],[-440,-180],[-360,-186]],'#ffca3a');bidang([[-350,-270],[-400,-320],[-480,-330],[-500,-290],[-430,-262]],'#ff8f3a');bulat(-322,-232,20,'#fff8ea');bulat(-326,-232,10,'#1d1b1f');
  sayap(1,'#2a2632')},x,y+k*-14,{z,r:o.r||0,tinggi:26})};
const kembangM=(t,x,y,r,c,k)=>benda(r*2.6,r*2.6,()=>{for(let i=0;i<8;i++)taruh(0,0,i*45,k,()=>bidang([[0,-r*.2],[-r*.3,-r*.62],[0,-r],[r*.3,-r*.62]],i%2?c:'#fff8ea'));bulat(0,0,r*.28*k,'#ffca3a')},x,y,{r:t*6,tinggi:20});
const lingkar=(t,x,y,r,j,n,u)=>untai(t,Array.from({length:25},(_,i)=>[x+Math.sin(i*.2618)*r,y-Math.cos(i*.2618)*r]),{j,r:n,...u});
const W4=['#ff595e','#ffca3a','#1982c4','#fff8ea'];
function draw(t){
  if(t<10.15){langit({t,atas:'#1f4f9a',tengah:'#3f86c8',bawah:'#a9d8e6'});surya(860,790,120*p(t,-.4,1.4,back),{t});bukit(t,1500,{warna:'#8ac926',warna2:'#2c6e49',susun:2,jarak:130,tinggi:60,geser:t*14});
    const a=p(t,-1.6,2.8,out);enggang(t,mix(1500,600,a)+24*Math.sin(t*.9),mix(900,1150,a)+20*Math.sin(t*1.3),1.04,{r:mix(-12,-2,a)});pola(t,1745,{jenis:'kait',latar:'#1d1b1f',warna:'#ffca3a',j:p(t,1.2,4)});
    if(t>5)untai(t,[[150,1290],[330,1420],[540,1460],[760,1420],[940,1290]],{j:p(t,5,8.4),r:30,warna:W4})}
  else if(t<20.15){langit({t,atas:'#7a2440',tengah:'#a8384c',bawah:'#d9605a'});
    [[330,700,20],[390,880,24],[450,1070,28]].forEach(([w,d,r],i)=>untai(t,[[540-w,600],[540-w*.86,600+d*.52],[540-w*.46,600+d*.86],[540,600+d],[540+w*.46,600+d*.86],[540+w*.86,600+d*.52],[540+w,600]],{j:p(t,10.2+i*1.5,13.6+i*1.7),r,jenis:['polos','loreng','mata','bintik'],warna:[W4,['#ffca3a','#ff595e','#fff8ea'],['#1982c4','#fff8ea','#ffca3a','#8ac926']][i]}));
    const k=p(t,16.4,17.8,back);if(k>0)kembangM(t,540,960,190,'#ff595e',k)}
  else{langit({t,atas:'#1f4f9a',tengah:'#3f86c8',bawah:'#a9d8e6'});[['wajik','#1982c4','#fff8ea'],['burung','#1d1b1f','#fff8ea'],['zigzag','#ff595e','#fff8ea']].forEach(([jenis,latar,warna],i)=>pola(t,[1370,1649,1919][i],{jenis,latar,warna,j:p(t,20.4+i*.8,23+i*.8),geser:(i%2?-1:1)*t*18}));
    lingkar(t,540,850,310,p(t,20.2,23.6),30,{jenis:['polos','mata','loreng'],warna:W4});lingkar(t,540,850,230,p(t,21.2,24.4),20,{warna:['#8ac926','#fff8ea','#ffca3a']});enggang(t,540,895,.41*p(t,21.6,22.8,back),{cepat:2.6})}
  teks('Enggang terbang pulang',540,330,108,t,-.4,4.8);teks('membawa warna',540,340,116,t,5.4,10.1);teks('Butir demi butir',540,330,116,t,10.5,15);teks('cerita dirangkai',540,330,116,t,15.6,20.1);teks('Warisan di leher kita',540,310,108,t,20.6);
  sapu(t,9);sapu(t,19)}
