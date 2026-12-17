const petani=t=>{const a=14*Math.sin(t*1.6); // sosok petani: caping, bahu, lengan, padi
  bidang([[-250,520,1],[-236,210],[-170,60],[-60,10],[70,12],[180,66],[240,220],[256,520,1]],'#3d3833',{tinta:12,serat:26});kuas([[-60,30],[-30,200],[-50,420]],10,'#f4efe2');kuas([[60,30],[110,210],[96,430]],8,'#f4efe2');
  bidang([[-76,40],[-92,-70],[-50,-136],[40,-138],[86,-70],[70,40],[0,78]],'#d9d3c4',{tinta:10});for(const s of [-1,1]){kuas([[s*22,-58],[s*44,-68],[s*64,-54]],9);bulat(s*42,-38,6,'#120e0a')}kuas([[2,-44],[14,0],[-6,6]],7);kuas([[-28,32],[0,24],[34,34]],8);
  bidang([[-300,-76,1],[-150,-170],[0,-290,1],[150,-170],[300,-76,1],[150,-100],[0,-112],[-150,-100]],'#cfc8b8',{tinta:13,serat:10});for(let i=0;i<11;i++)kuas([[0,-282],[(i-5)*26,-190],[(i-5)*56,-98]],6);
  taruh(170,120,a*.4,1,()=>{bidang([[-40,0],[10,-30],[120,-120],[176,-250],[232,-234],[200,-90],[70,60]],'#55504a',{tinta:11,serat:10});bidang([[164,-240],[170,-300],[214,-316],[246,-270],[236,-226]],'#8f887c',{tinta:9});
    for(let i=0;i<9;i++){const b=(i-4)*.2,l=q=>[206+Math.sin(b*(.4+q))*430*q,-250-430*q*Math.cos(b*(.4+q))+150*q*q*Math.abs(b)];kuas([l(0),l(.35),l(.7),l(1)],8);for(let j=0;j<9;j++){const [x,y]=l(.52+j*.06),s=j%2?1:-1;bidang([[x,y+8],[x+s*10,y-14],[x+s*26,y-22],[x+s*20,y+2]],'#f4efe2',{tinta:4.5,bayang:0})}}})};
const kepal=i=>{ // kepalan: lengan, empat jari, ibu jari
  bidang([[-50,440,1],[-56,60],[-72,-50],[68,-50],[58,60],[54,440,1]],i%2?'#3d3833':'#a79f90',{tinta:11,serat:18});bidang([[-92,-40],[-98,-150],[-70,-196],[70,-198],[100,-150],[92,-40],[0,-12]],'#d9d3c4',{tinta:11});
  for(let j=0;j<4;j++)bidang([[-92+j*47,-104],[-94+j*47,-186],[-70+j*47,-222],[-48+j*47,-186],[-48+j*47,-104],[-70+j*47,-88]],j%2?'#cfc8b8':'#efeadd',{tinta:9});bidang([[104,-128],[60,-138],[-20,-116],[-52,-84],[-20,-60],[66,-72],[104,-92]],'#efeadd',{tinta:10})};
const sawah=(t,y)=>{for(let j=0;j<4;j++){const yy=y+j*118,n=14-j*2;gunung(t,540,yy+26,1500,46,{bibit:j+3,tajam:0,padat:1,warna:j%2?'#8d877b':'#26221d',kaki:140,guratan:1});
  benda(1180,220,()=>{for(let i=0;i<n;i++){const x=-560+1120*(i+.5)/n,s=.8+j*.25;for(let k=0;k<7;k++){const b=(k-3)*.2+.1*Math.sin(t*1.5+i*.7+k);kuas([[x,90],[x+Math.sin(b)*50*s,90-50*s],[x+Math.sin(b*1.5)*96*s,90-100*s*Math.cos(b)]],9,k%2?'#120e0a':'#f4efe2')}}},540,yy-10)}};
function draw(t){
  if(t<10.15){const y=mix(1150,970,p(t,-.4,6,out));langit({t});sinar(t,540,y,{warna:'#b23a1f',a:1,n:26,r0:270,r1:440});surya(540,y,220,{t,g:0});gunung(t,220,1290,1100,430,{bibit:4,padat:1});gunung(t,900,1320,1000,320,{bibit:7,padat:1});
    benda(1700,1300,()=>petani(t),540,1330,{z:.74});sawah(t,1500)}
  else if(t<20.15){langit({t,atas:'#fffdf8',tengah:'#f6f1e4',bawah:'#e9e2d2'});sinar(t,540,1700,{warna:'#b23a1f',a:1,n:22,r0:120,r1:1120});for(let i=0;i<5;i++){const x=140+i*200,k=p(t,10.4+i*.3,11.8+i*.3,out);
      benda(260,940,()=>kepal(i),x,mix(2300,1330+60*(i%2)+12*Math.sin(t*2+i),k),{z:.98})}}
  else{langit({t});sinar(t,540,1000,{warna:'#b23a1f',a:1,n:30,r0:340,r1:540});surya(540,1000,290,{t,g:0});benda(1700,1300,()=>petani(t),540,1310,{z:.98});sawah(t,1640)}
  teks('Sebelum nasi di piringmu',540,370,124,t,-.4,4.8);teks('ada punggung yang membungkuk',540,370,118,t,5.4,10.1);teks('Satu tangan menanam',540,370,128,t,10.5,15.2);teks('seribu tangan menjaga',540,370,124,t,15.8,20.1);teks('Hormati petani',540,390,160,t,20.6,0);
  sapu(t,9);sapu(t,19)}
