// Papirus Mesir: rahasia piramida. Batu diangkut, lorong dijelajahi, kisah ditulis di papirus
function draw(t){langit({t});
  if(t<10.15){jalurMesir(t,1790,96,{k:p(t,-.6,.8),jenis:'tangga'});if(t<5){const q=1-p(t,4.3,5);suryaMesir(t,820,700,96,{k:q*p(t,-.6,.5)});arakMesir(t,1680,['pembawa','petani','bangsawan','penari'],{k:q*p(t,-1.2,.6),z:.80,laju:110})}
    else{piramidaSusun(t,540,1660,.90,{k:p(t,5,8.6,'lurus')});}}
  else if(t<20.15){if(t<15.8){const q=1-p(t,15.1,15.8);lorongPiramida(t,540,1080,.84,{k:q*p(t,10.2,11.2),jelajah:p(t,11.2,14.9,'lurus')});arakMesir(t,1800,['pemusik','penari'],{k:q*p(t,10.6,12),z:.34,laju:60})}
    else{topengEmas(t,540,1160,1,{k:p(t,15.8,16.8)});kolomHiero(t,120,1180,130,1180,{k:p(t,16.2,17.4)});kolomHiero(t,960,1180,130,1180,{k:p(t,16.4,17.6),laju:-38})}}
  else{if(t<25){const q=1-p(t,24.3,25);suryaMesir(t,250,740,90,{k:q*p(t,20.2,21)});perahuNil(t,560,1500,.86,{k:q*p(t,20.3,21.6)});rumpunPapirus(t,130,1800,.5,{k:q*p(t,20.8,22)});rumpunPapirus(t,960,1800,.46,{k:q*p(t,21,22.2)})}
    else{sosokMesir(t,300,1700,.92,{jenis:'jurutulis',k:p(t,25,25.9)});hewanMesir(t,800,1700,.66,{k:p(t,25.4,26.3)});gulungMesir(t,540,820,860,360,{isi:['Dikerjakan bersama,','diingat selamanya'],k:p(t,25.4,25.9),buka:p(t,25.8,27)});jalurMesir(t,1790,96,{k:p(t,25,26),jenis:'teratai'})}}
  teks('Siapa membangunnya',540,330,112,t,-.4,4.9);teks('Batu demi batu',540,330,128,t,5.4,10.1);teks('Lorong rahasia',540,330,128,t,10.5,15.6);teks('Harta penguasa',540,330,124,t,16,20.1);teks('Sungai pengangkut',540,330,116,t,20.5,24.9);teks('Kisah tercatat',540,330,128,t,25.4);
  sapu(t,9);sapu(t,19)}
