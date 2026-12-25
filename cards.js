function tile(c,key,id){
 const {g,W,H,rnd,r,dot,disc,grad,star,stars}=painter(c,id*37+21);
 const night='#11172e',ice='#c0fcff',white='#fff2d0',peach='#ff946a',gold='#ffce69',mint='#67ebc3',rose='#ff7193',blue='#74bfff',violet='#b6a7fc';
 const tint=[mint,blue,peach,violet,gold,rose,blue,peach,mint,blue,rose,gold][id%12];
 grad(0,H,night,tint+'88');stars(83)
if(key==='cape-flight'){
 grad(0,H,'#3b609f','#9bdeed');disc(154,19,10,gold)
 for(let i=0;i<W;i++){const a=32+Math.floor(Math.sin(i*.1)*5+Math.cos(i*.05)*4);r(i,a,1,H-a,'#286878');r(i,46,1,H-46,'#2096ab');if(i%9===0)r(i,48+rnd()*30,7,1,ice)}
 for(let k=0;k<80;k++)r(132+15*Math.cos(k/40*Math.PI),38+15*Math.sin(k/40*Math.PI),2,2,gold)
 r(43,53,82,4,peach);r(42,51,82,3,gold);r(78,43,13,20,gold);r(81,40,8,9,night);r(73,62,23,3,peach);r(83,53,3,12,white);return
}
if(key==='cloudtop'){
 grad(0,H,'#392867','#ff9667');stars(40)
 for(let i=0;i<200;i+=10){let h=30+rnd()*39;r(i,h,9,80-h,night);for(let y=h+2;y<80;y+=4)for(let j=1;j<9;j+=3)if(rnd()<.55)r(i+j,y,1,2,gold)}
 r(91,18,19,62,night);r(95,10,11,9,night);r(100,3,1,11,peach)
 for(let y=20;y<79;y+=4)r(93,y,15,1,y%8?gold:rose);return
}
if(key==='tour-1000'){
 const points=Array.from({length:56},(_,i)=>[11+13*(Math.floor(i/14)%2?13-i%14:i%14)+rnd()*8,9+17*Math.floor(i/14)+rnd()*10])
 g.strokeStyle=mint;g.beginPath();for(const [x,y] of points)g.lineTo(x,y);g.closePath();g.stroke()
 for(let i=0;i<points.length;i++)disc(...points[i],i?1:3,i?ice:gold);return
}
if(key==='pillar-calendar'){
 disc(155,28,19,gold);disc(147,22,17,night)
 for(let j=0;j<4;j++){let x=33+j*29;r(x,16,23,50,peach);r(x,14,23,50,white);g.font='bold 15px serif';g.fillStyle=night;g.fillText('甲乙丙丁'[j],x+4,34);g.fillStyle='#b73e35';g.fillText('子丑寅卯'[j],x+4,55)}return
}
if(key==='openre-lab'){
 for(let i=0;i<11;i++){
 const h=8+Math.round(rnd()*44),x=20+i*15
 r(x,69-h,10,h,mint);if(h>21)r(x,69-h,10,h-21,peach);if(h>40)r(x,69-h,10,h-40,rose)
 }
 for(let x=13;x<189;x+=6){r(x,48,4,1,white);r(x,29,4,1,gold)}return
}
if(key==='orbit-atlas'){
   for(let i=1;i<=4;i++){
    g.beginPath();g.ellipse(100,40,17*i,6*i,-.27,0,7);g.strokeStyle='#c3e2ff99';g.stroke()
    disc(100+Math.cos(i*2.2)*16*i,40+Math.sin(i*2.2)*6*i-Math.cos(i*2.2)*4*i,2+i*.7,[white,blue,mint,peach,violet][i])
   }
   disc(100,40,9,gold);disc(98,38,6,white);return
 }
 if(key==='lock-cube'){
   for(let row=0;row<4;row++)for(let col=0;col<4;col++)for(let side of [-1,1]){
   g.save();g.transform(side,-.48,0,1,100,42);g.fillStyle=[rose,mint,blue,gold][(Math.floor(col/2)+Math.floor(row/2)+(side+1))%4];g.fillRect(col*9,row*8,8.7,7.8);g.restore()
  }
  for(let j=0;j<4;j++)for(let k=0;k<4;k++){g.save();g.transform(1,.48,-1,.48,100,7);g.fillStyle=j<2?peach:white;g.fillRect(9*j,9*k,8.8,8.8);g.restore()}
  return
 }
 if(key==='bounty-radar'){
  for(let rr=32;rr>0;rr-=10){disc(100,40,rr,mint);disc(100,40,rr-1,night)}
  r(100,6,1,68,mint);r(66,40,68,1,mint)
  for(let i=0;i<23;i++)r(100+i,39-i,2,2,mint)
  for(let [x,y]of [[80,48],[115,26],[112,49]])disc(x,y,3,gold);return
 }
 if(key==='sprint-100'){
  for(let j=0;j<5;j++)r(0,16+12*j,200,11,j%2?rose:peach)
  for(let i=0;i<12;i++)for(let j=0;j<2;j++)r(158+4*j,16+4*i,4,4,(i+j)%2?white:night)
  for(let j=0;j<4;j++)r(20+j*13,23+10*j,33,2,white)
  g.font='bold italic 28px sans-serif';g.fillStyle=night;g.fillText('100',85,50);return
 }
 if(key==='thump-lab'){
  disc(63,40,25,mint);disc(63,40,21,white);disc(63,40,18,rose);r(37,13,52,25,night)
  for(let i=0;i<5;i++)disc(50+6*i,43+i%2*6,1.4,night)
  for(let j=0;j<22;j++){let h=(2+Math.abs(Math.sin(j*.8))*29)*Math.exp(-.105*j);r(93+3*j,40-h,2,h*2,mint)}return
 }
 if(key==='econ-sim'){
  for(let j=0;j<10;j++){let h=10+j*4+Math.sin(j*2)*7;r(29+j*15,66-h,11,h,blue)}
  for(let j=0;j<138;j++)r(33+j,43-j*.21+Math.sin(j/13)*6,2,3,gold);return
 }
const join=(x,y,a,b,w,k)=>{
  const steps=Math.ceil(Math.hypot(a-x,b-y))||1
  for(let i=0;i<=steps;i++)r(x+(a-x)*i/steps,y+(b-y)*i/steps,w,w,k)
 }
 const check=(x,y,size,k)=>{join(x,y,x+size*.37,y+size*.34,3,k);join(x+size*.37,y+size*.34,x+size,y-size*.4,3,k)}
 const label=(s,x,y,k=white,size=15)=>{g.fillStyle=k;g.font='bold '+size+'px monospace';g.textAlign='center';g.fillText(s,x,y)}
 const paper=(x,y,k)=>{box(x,y,43,54,k);r(x+5,y+7,20,4,night);for(let j=0;j<6;j++)r(x+5,y+16+j*5,j===5?19:32,2,'#495782')}
 if(key==='claims'){
  grad(0,H,'#152854','#225764');stars(46)
  for(let x=12;x<190;x+=14)r(x,8,1,62,'#6fcbbc1a')
  box(47,21,87,46,'#995367');box(51,15,29,10,peach)
  paper(63,10,ice);paper(85,14,white)
  box(48,39,88,29,'#e98967');r(50,39,84,4,'#ffd098');r(58,50,14,4,white)
  join(132,48,151,66,7,night);join(134,49,151,66,4,mint)
  for(const [rad,k]of [[23,night],[20,mint],[16,'#235069']])disc(120,36,rad,k)
  check(110,35,18,white);star(153,21,gold);return
 }
 if(key==='proof'){
  grad(0,H,'#171e49','#493770');stars(55)
  windowPane(46,13,98,55,violet)
  for(let j=0;j<3;j++){
   let y=28+j*13;check(55,y,8,mint);r(71,y,18+j*5,3,ice);r(94+j*5,y,9,3,blue)
  }
  for(let j=0;j<40;j++){const w=j<23?21:Math.ceil(21*(40-j)/17);r(132-w,29+j,w*2,1,mint);if(w>5&&j>3)r(136-w,29+j,w*2-8,1,'#165666')}
  check(122,46,18,white);star(159,20,gold);return
 }
 if(key==='moti'){
  windowPane(36,9,128,62,blue)
  for(let j=0;j<13;j++){
   const y=46-1.7*j+Math.sin(j*1.6)*8,k=j%3===1?rose:mint
   r(48+j*9,y-6,1,23,k);r(46+j*9,y,5,10,k)
  }
  box(111,49,53,20,night);label('>>>',137,64,gold,17);return
 }
 if(key==='cup'){
  grad(0,H,'#285268','#0c704f')
  for(let i=0;i<10;i++)r(i*20,0,10,80,'#65d7ab1c')
  g.strokeStyle='#bce2cd';g.strokeRect(18,9,164,62);r(99,9,1,62,ice)
  for(let x of [18,162])g.strokeRect(x,25,20,30)
  disc(100,40,23,night);disc(100,40,21,white)
  for(let j=0;j<5;j++)disc(100+16*Math.cos(j*1.256),40+16*Math.sin(j*1.256),5,night)
  disc(100,40,7,night);return
 }
 if(key==='practice-odds-table'){
  for(let j=0;j<2;j++){let x=54+j*42,y=10+j*14;box(x,y,45,44,j?white:rose)
   for(let a of [11,32])for(let b of [11,32])disc(x+a,y+b,4,night)
   if(!j)disc(x+22,y+22,4,night)
  }return
 }
 if(key==='practice-loop-climb'){
  for(let i=0;i<6;i++)box(38+i*20,64-i*9,19,6,i===5?gold:mint)
  r(147,5,2,15,ice);r(149,5,13,7,peach);label('{ }',71,32,ice,20);return
 }
 if(key==='practice-query-counter'){
  windowPane(54,11,98,57,blue)
  for(let j=0;j<4;j++)for(let i=0;i<3;i++)r(59+i*30,22+j*10,28,8,j===2?mint:i===0?blue:'#47547f')
  label('SQL',151,65,white);return
 }
 if(key==='practice-matrix-replay'){
  ;[mint,rose,peach,blue].forEach((k,j)=>{let x=64+(j%2)*37,y=10+Math.floor(j/2)*31;box(x,y,34,28,k);label(['TP','FP','FN','TN'][j],x+17,y+19,night)})
  return
 }
 if(key==='practice-star-rehearsal'){
  box(93,5,14,7,peach);disc(100,42,31,peach);disc(100,42,27,night)
  for(let j=0;j<12;j++)r(99+22*Math.cos(j*Math.PI/6),41+22*Math.sin(j*Math.PI/6),2,2,ice)
  join(99,41,99,22,3,mint);join(99,41,114,47,3,gold);star(56,32,white);return
 }
 if(key==='practice-offer-line'){
  box(59,17,82,49,ice);join(59,17,99,43,3,blue);join(99,43,138,17,3,blue);disc(137,54,15,night);disc(137,54,13,mint);check(129,53,13,night);return
 }
 if(key==='practice-role-circuit'){
  paper(55,12,ice);box(109,28,30,18,peach);r(113,32,22,10,night);box(96,38,56,30,gold);r(97,50,54,2,night);r(121,47,6,8,white);return
 }
 if(key==='practice-reply-gym'){
  box(45,11,74,30,violet);box(81,40,73,27,mint)
  for(let j=0;j<9;j++){r(56,41+j,10-j,1,violet);r(133+j,67+j,10-j,1,mint)}
  for(let j=0;j<3;j++){disc(69+13*j,26,3,night);disc(105+13*j,54,3,night)}return
 }
 if(key==='practice-margin-desk'){
  disc(85,40,31,mint);r(85,8,32,32,night)
  for(let i=0;i<29;i++)r(89,36-i,Math.floor(Math.sqrt(29*29-i*i)),1,gold)
  label('%',138,51,white,32);return
 }
 if(key==='practice-pitch-hold'){
  r(28,39,145,1,blue)
  for(let i=0;i<36;i++){let h=3+Math.abs(Math.sin(i*.47))*Math.exp(-Math.pow((i-18)/12,2))*28;r(29+i*4,40-h,2,h*2,i%5?mint:gold)}return
 }
 function box(x,y,w,h,k){r(x-1,y+2,w+2,h-4,k);r(x+1,y,w-2,h,k)}
 function windowPane(x,y,w,h,k){
 box(x+3,y+3,w,h,'#0c1237a6');box(x,y,w,h,k);r(x+1,y+6,w-2,h-8,night);
 for(let a=0;a<3;a++)r(x+3+a*4,y+2,2,2,night)}
 const code=(x,y,n)=>{for(let i=0;i<n;i++){let w=5+Math.floor(rnd()*13);r(x,y+i*4,w,2,[blue,tint,peach][i%3]);r(x+w+2,y+i*4,4+rnd()*12,2,'#5b6596')}};
 if(key=='loop'){
 windowPane(59,14,80,50,mint);code(68,36,5);for(let i=0;i<3;i++)r(68+i,25+i,2,2,white),r(68+i,31-i,2,2,white);
 r(77,31,9,2,white);disc(128,50,19,night);disc(128,50,17,mint);disc(128,50,12,night);disc(128,50,9,mint);disc(128,50,6,night);r(115,50,10,8,night);for(let i=0;i<5;i++)r(115+i,49+i,10-i*2,1,mint)
 }else if(key=='math'){
 for(let j=0;j<13;j++)for(let i=0;i<18;i++){let on=window.matrix[j][i]=='1';r(55+i*5,7+j*5,4,4,on?(i+j>16?mint:ice):'#233454')}
 for(let i=0;i<13;i++)r(147,7+i*5,4,4,'#ffba7b');r(55,74,96,2,peach);
 }else if(key=='world'){
 grad(0,H,'#1a3871','#67cdea','#ffda91');disc(150,26,12,white);
 for(let j=0;j<5;j++){let x=rnd()*184,y=6+rnd()*21;for(let i=0;i<6;i++)r(x+rnd()*15,y+rnd()*4,8,2,'#ffffff81')}
 for(let i=0;i<W;i++){
 let m=36+Math.sin(i/9)*7+Math.sin(i/18)*11;r(i,m,1,80,'#47879a');let y=39+Math.sin(i/12)*5+Math.sin(i/35)*4+(i>68&&i<133?20:0);r(i,y,1,80,'#744147');r(i,y,1,6,'#aa6450');r(i,y,1,3,'#649641');r(i,y,1,1,'#cced69');
 if(i>68&&i<133){r(i,46,1,y-46,'#206eb3');dot(i,46,ice);dot(i,46+rnd()*(y-46),blue)}
 if(i%16==0&&(i<68||i>133)){r(i-1,y-13,3,13,'#49293d');disc(i,y-14,8,'#245451');disc(i-1,y-17,7,'#488049');disc(i-2,y-20,5,'#87be45')}
 for(let j=0;j<4;j++)r(i,y+6+rnd()*26,2,2,rnd()>.15?'#4b3240':'#ef8a47')
 }
 for(let j=0;j<25;j++)r(73+rnd()*4,41+rnd()*6,1,2,ice);
 }else if(key=='diff'){
 windowPane(45,11,62,46,'#b8a3ff');windowPane(97,23,62,46,ice);code(51,21,7);code(103,33,7);r(51,30,40,4,rose);r(103,50,49,4,mint)
 }else if(key=='people'){
 disc(137,28,17,gold);
 for(let j=0;j<3;j++){let x=36+j*45,y=j===1?34:43;r(x,y,36,26,night);for(let i=0;i<18;i++)r(x-3+i,y-i,42-2*i,2,i<3?peach:night);
 for(let m=0;m<3;m++){r(x+5+m*10,y+6,6,9,gold);r(x+7+m*10,y+6,1,9,night);r(x+5+m*10,y+10,6,1,night)}
 }r(0,68,W,16,night)
 }else if(key=='sky'){
 disc(100,40,34,'#ffb8af');disc(100,40,33,'#3c2854');disc(100,40,28,'#996387');disc(100,40,27,'#3c2854');disc(98,39,17,white);disc(105,34,16,'#3c2854');
 for(let j=0;j<12;j++)star(100+31*Math.cos(j*Math.PI/6),40+31*Math.sin(j*Math.PI/6),gold)
 }else if(key=='metro'){
 for(let j=0;j<50;j++){let h=rnd()*38;r(rnd()*200,69-h,8,h,night)}
 r(0,61,200,6,night);for(let j=0;j<4;j++){let x=30+36*j;box(x,37,34,22,ice);r(x,52,34,4,peach);for(let i=0;i<4;i++)r(x+2+i*8,41,6,8,'#32466c')}
 }else if(key=='pantry'){
 disc(100,40,36,'#7a4341');disc(100,39,35,white);disc(100,39,29,'#e3ab66');disc(100,39,27,'#563636');
 for(let j=0;j<16;j++)disc(100+20*Math.cos(j*.4),39+19*Math.sin(j*.4),5,[mint,peach,rose][j%3]);
 disc(100,39,15,white);disc(103,38,13,white);disc(101,39,8,gold);r(98,35,4,2,white)
 }else if(key=='sport'){
 r(37,12,126,56,mint);r(39,14,122,52,'#1f5758');disc(100,40,13,mint);disc(100,40,11,'#1f5758');r(99,13,2,55,mint);for(let x of [37,145]){r(x,25,18,31,mint);r(x+2,27,14,27,'#1f5758')}
 for(let i=0;i<15;i++)disc(50+rnd()*98,17+rnd()*45,2,i%2?gold:ice)
 }
}
