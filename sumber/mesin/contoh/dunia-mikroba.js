// Dunia Mikroba: sel bening yang berdenyut, membelah, dan kawan kecil yang melayang
const hanyut=t=>[18*Math.sin(t*.3),-12*t%60];
function draw(t){
  const [dx]=hanyut(t);
  if(t<10.15){langit({t});bakteri(t,mix(-120,300,p(t,0,10,'lurus')),1560,.55,{r:-8});virus(t,880+dx,760,46,{warna:'#ff7ac6'});sel(t,540+dx,1150,270,{warna:'#2ff3c5',inti:'#7a8cff'});sel(t,860-dx,1520,70,{warna:'#7a8cff',inti:'#ff7ac6'})}
  else if(t<20.15){langit({t});sel(t,540,1150,240,{warna:'#2ff3c5',inti:'#7a8cff',bagi:p(t,11,16)});virus(t,180,720,40,{warna:'#ff7ac6'});bakteri(t,mix(1200,760,p(t,10,20,'lurus')),1640,.5,{r:188})}
  else{langit({t});[[290,960,.3],[790,960,.8],[290,1430,1.3],[790,1430,1.8]].forEach(([x,y,d])=>sel(t,x+dx,y+12*Math.sin(t+d*3),160*p(t,20.2+d*.4,21.2+d*.4,'back'),{warna:'#2ff3c5',inti:'#7a8cff'}));bakteri(t,mix(-140,1200,p(t,20,30,'lurus')),1720,.45)}
  teks('Satu sel hidup',540,300,110,t,-.4,4.8);teks('tumbuh pelan-pelan',540,300,104,t,5.2,10.1);teks('Lalu membelah',540,300,110,t,10.6,15);teks('satu jadi dua',540,300,110,t,15.4,20.1);teks('Begitu kehidupan menyebar',540,300,96,t,20.6);
  sapu(t,9);sapu(t,19)}
