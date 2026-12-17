const bulu=(x,y,r,p,l,c,n)=>taruh(x,y,r,1,()=>bidang([[0,-l*.55],[p*.45,-l*.75],[p*.86,-l*.42],[p,0,1],[p*.80,l*.34],[p*.4,l*.62],[0,l*.5]],c,{belah:n||0}));
const sayap=(k,c)=>{const a=-62+78*k;for(let i=5;i>=0;i--)bulu(0,0,a+i*(9+9*(1-Math.abs(k))),330-i*30,64-i*3,c[i%3]);bulu(-10,6,a+30,190,74,c[1],2)};
const kolibri=(t,x,y,z,o={})=>{const k=.5+.5*Math.sin(t*15);benda(1150,1000,()=>{if(o.balik)X.scale(-1,1);taruh(70,-40,0,[1,1],()=>sayap(k*.8+.1,['#2a9df4','#4f6fe0','#7fd6ff']));
  for(let i=0;i<4;i++)bulu(190,96+i*6,18+i*9,300-i*26,40,['#e63946','#ff7b29','#ffbe0b','#e63946'][i]);
  bidang([[-160,-92],[-70,-96],[40,-50],[150,30],[236,112],[226,142],[120,134],[-10,100],[-110,40],[-166,-24]],'#2fb58a',{belah:5});bidang([[-176,-40],[-120,-30],[-40,40],[60,104],[40,124],[-60,106],[-140,50]],'#bff0d0',{belah:4});
  bidang([[-232,-126],[-196,-176],[-130,-184],[-84,-140],[-84,-84],[-130,-44],[-196,-58]],'#1f9c78',{belah:3});bidang([[-214,-62],[-150,-64],[-96,-40],[-106,16],[-160,22],[-204,-16]],'#e63946',{belah:4});
  bidang([[-222,-118],[-330,-100],[-470,-70,1],[-336,-82],[-224,-84]],'#3a3550',{tinta:5});bulat(-178,-124,21,'#fff6dc');bulat(-182,-124,10,'#121019');
  taruh(10,-34,0,1,()=>sayap(-k,['#ffbe0b','#2a9df4','#7fd6ff']))},x,y,{z,r:o.r||0})};
const kembang=(t,x,y,z,c,k)=>benda(760,760,()=>{for(let i=0;i<6;i++)taruh(0,0,i*60+3*Math.sin(t+i),k,()=>bidang([[0,-20],[-90,-130],[-96,-250],[-30,-330],[30,-330],[96,-250],[90,-130]],i%2?c:campur(c,'#ffbe0b',.35),{belah:3}));bidang(Array.from({length:9},(_,i)=>[Math.cos(i*.698)*74*k,Math.sin(i*.698)*74*k]),'#ffbe0b',{belah:5})},x,y,{z,r:4*Math.sin(t*.7)});
const daun=(x,y,z,r,c)=>benda(260,560,()=>{bidang([[0,-260,1],[90,-120],[96,40],[20,250],[-20,250],[-96,40],[-90,-120]],c,{belah:0});kuas([[0,-240],[6,0],[0,240]],8);for(const i of [-120,-20,80])for(const s of [-1,1])kuas([[0,i+50],[s*86,i]],6)},x,y,{z,r});
function draw(t){
  if(t<10.15){langit({t,x:540,y:1090,nyala:p(t,-1.8,1.8,'lurus')});mawar(t,540,1090,430,{k:p(t,.2,4.6,'lurus'),putar:t*2});sorot(t,540,1180,{r:90,lebar:640,panjang:900,a:p(t,3.6,5)*.9});
    const a=p(t,4.6,6.6,out);kolibri(t,mix(1500,600,a)+26*Math.sin(t*1.3),mix(700,1120,a)+22*Math.sin(t*2.1),1.02,{r:mix(-16,-4,a)})}
  else if(t<20.15){langit({t,x:800,y:1150,batas:.66,atas:'#152a63',tengah:'#2577a2',bawah:'#3fb58a'});surya(800,740,120,{t});sorot(t,780,740,{r:118,lebar:260,panjang:1300,a:.7,warna:['#ffbe0b','#ffd86b']});bukit(t,1330,{susun:2,jarak:150,warna:'#2fb58a',warna2:'#14605a',tinggi:60,geser:t*6});
    const k=p(t,9.6,11.6,back);daun(150,1600,1.1,-24,'#1f9c78');daun(470,1660,1,20,'#2fb58a');benda(120,900,()=>kuas([[0,440],[26,120],[-10,-440]],34,'#14605a'),310,1660,{});kembang(t,290,1230,.95,'#e63946',k);kembang(t,880,1650,.62,'#b04fd0',p(t,10.4,12,back));
    const a=p(t,11,13.2),b=p(t,15.2,16.6);kolibri(t,mix(1500,790,a)+14*Math.sin(t*1.7)-34*b,mix(820,1120,a)+16*Math.sin(t*2.3)+10*b,.98,{r:mix(-14,4,a)})}
  else{langit({t,x:540,y:1120,nyala:p(t,20,22,'lurus')});surya(540,1110,190*p(t,20.3,22,back),{t});bukit(t,1560,{warna:'#4b3fa0',warna2:'#2c2752',susun:2,jarak:120});const a=p(t,20.8,23,out);kolibri(t,mix(-300,560,a)+20*Math.sin(t*1.2),mix(1500,1130,a)+24*Math.sin(t*2),.80,{balik:1,r:mix(-24,-6,a)});gapura(t,{y:1060,lebar:800,k:p(t,19.6,22,out)});sorot(t,540,1500,{r:90,lebar:700,panjang:560,a:p(t,23,24.5)*.8})}
  teks('Saat fajar menyala',540,340,112,t,-.4,4.8);teks('datanglah kolibri',540,340,116,t,5.4,10.1);teks('50 kepak tiap detik',540,330,112,t,10.5,14.8);teks('demi setetes nektar',540,330,112,t,15.4,20.1);teks('Kecil, tapi menyala',540,290,108,t,20.6);
  sapu(t,9);sapu(t,19)}
