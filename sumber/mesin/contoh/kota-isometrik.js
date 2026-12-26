// Kota Isometrik: balok tiga nada naik dari tanah, kendaraan berputar di jalurnya. Gambar dari belakang ke depan
const susun=(q,L)=>L.sort((a,b)=>q.d(a[0],a[1])-q.d(b[0],b[1])).forEach(f=>f[2]());
function draw(t){langit({t});
  if(t<10.15){const q=iso(500,1250,125),jl=ruas(t,q,[[-3,1.6],[3.2,1.6]]),[mx,my,ma]=jl(t*.09+.1);
    susun(q,[[-.5,-1,()=>balok(t,q,-2,-2,{w:3,d:2,h:1.5,warna:'#4a6cf7',naik:p(t,.2,1.6),jendela:1})],[2.3,-1,()=>balok(t,q,2,-1.5,{w:.9,d:.9,h:2.4,warna:'#2fc4b2',naik:p(t,.8,2.2),jendela:1})],
      ...[0,1,2,3].map(i=>[-1.4+i*.5,.6,()=>balok(t,q,-1.6+i*.5,.4,{w:.4,d:.4,h:.4,z:(i%2)*.4,warna:'#ff9b54',naik:p(t,2+i*.4,2.6+i*.4)})]),
      [mx,my,()=>mobil(t,q,mx,my,{arah:ma,warna:'#ff9b54'})],[1.2,.8,()=>warga(t,q,mix(.4,1.8,(Math.sin(t*.8)+1)/2),.8,{jalan:1})],[-3.2,-.6,()=>pohonIso(t,q,-3.2,-.6,{z:p(t,1,2,'back')})],[1.4,-3,()=>pohonIso(t,q,1.4,-3,{z:p(t,1.3,2.3,'back')})]])}
  else if(t<20.15){const q=iso(540,1270,115),jl=ruas(t,q,[[-2.6,-2.6],[2.6,-2.6],[2.6,2.6],[-2.6,2.6],[-2.6,-2.6]]),G=[[-1.6,-1.6,1,1,2.4,'#4a6cf7'],[.4,-1.6,1.2,1,1.4,'#2fc4b2'],[-1.6,.4,1,1.2,1.8,'#ff9b54'],[.5,.5,1,1,3,'#4a6cf7'],[3.4,-1.2,.9,1.2,1.6,'#2fc4b2'],[-1.2,3.4,1.2,.9,1.2,'#4a6cf7']];
    susun(q,[...G.map(([x,y,w,d,h,c],i)=>[x+w/2,y+d/2,()=>balok(t,q,x,y,{w,d,h,warna:c,naik:p(t,10.3+i*.35,11.6+i*.35),jendela:1})]),...[0,.5].map((o,i)=>{const [x,y,a]=jl(t*.06+o);return [x,y,()=>mobil(t,q,x,y,{arah:a,warna:i?'#4a6cf7':'#ff9b54'})]}),
      [-3.4,-3.4,()=>pohonIso(t,q,-3.4,-3.4,{z:p(t,11,12,'back')})],[3.4,3.4,()=>pohonIso(t,q,3.4,3.4,{z:p(t,11.3,12.3,'back')})],[-.4,-.3,()=>pohonIso(t,q,-.4,-.3,{z:p(t,11.6,12.6,'back')})]])}
  else{const q=iso(540,1250,160),jl=ruas(t,q,[[-3,1.3],[3,1.3]]),u=p(t,20.4,23.6,'out'),[mx,my,ma]=jl(mix(0,.42,u)),w=p(t,24,27),ox=jl(t*.08+.6);
    susun(q,[[.3,-.4,()=>balok(t,q,-.4,-1.2,{w:1.4,d:1.2,h:1,warna:'#e9f0ff',atap:'#ff9b54',naik:p(t,20.3,21.4),jendela:1})],[mx,my,()=>mobil(t,q,mx,my,{arah:ma,warna:'#4a6cf7'})],[ox[0],ox[1]-.01,()=>mobil(t,q,ox[0],ox[1],{arah:ox[2],warna:'#2fc4b2'})],
      [mix(.1,.3,w),mix(1,.15,w),()=>{warga(t,q,mix(.1,.3,w),mix(1,.15,w),{jalan:w>0&&w<1?1:0});if(w<1&&w>0)balok(t,q,mix(.1,.3,w)-.08,mix(1,.15,w)-.08,{w:.16,d:.16,h:.14,z:.5,warna:'#ff9b54'})}],[-1.8,-1.6,()=>pohonIso(t,q,-1.8,-1.6,{z:p(t,20.6,21.6,'back')})],[2,-1.4,()=>pohonIso(t,q,2,-1.4,{z:p(t,20.9,21.9,'back')})]])}
  teks('Paket dikemas',540,300,116,t,-.4,4.8);teks('di gudang',540,300,116,t,5.2,10.1);teks('Truk berangkat',540,300,110,t,10.6,15);teks('menembus kota',540,300,110,t,15.4,20.1);teks('Sampai di rumahmu!',540,300,104,t,20.6);
  sapu(t,9);sapu(t,19)}
