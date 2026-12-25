function tile(c,key,id){
 const {g,W,H,rnd,r,dot,disc,grad,star,stars}=painter(c,id*37+21);
 const night='#11172e',ice='#c0fcff',white='#fff2d0',peach='#ff946a',gold='#ffce69',mint='#67ebc3',rose='#ff7193',blue='#74bfff',violet='#b6a7fc';
 const tint=[mint,blue,peach,violet,gold,rose,blue,peach,mint,blue,rose,gold][id%12];
 grad(0,H,night,tint+'88');stars(83)
 if(key.startsWith('practice-')||key==='cup'){
 const tags=['90′','P(X)','[i]','SQL','F1','STAR','Aa','CV','…','P/E','Hz']
 for(let j=0;j<4;j++){let x=15+16*j;box(x,54-j*9,10,8+j*9,tint)}
 g.fillStyle=white;g.font='bold 25px monospace';g.textAlign='center';g.fillText(tags[id-12],127,48);return}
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
 }else if(key=='proof'){
 for(let j=0;j<3;j++){let x=50+j*42;disc(x,40,15,tint);disc(x,40,13,night);if(j<2)r(x+14,39,14,2,white);for(let i=0;i<6;i++)r(x-7+i,39+i,3,3,white);for(let i=0;i<11;i++)r(x-2+i,44-i,3,3,white)}
 }else if(key=='sport'){
 r(37,12,126,56,mint);r(39,14,122,52,'#1f5758');disc(100,40,13,mint);disc(100,40,11,'#1f5758');r(99,13,2,55,mint);for(let x of [37,145]){r(x,25,18,31,mint);r(x+2,27,14,27,'#1f5758')}
 for(let i=0;i<15;i++)disc(50+rnd()*98,17+rnd()*45,2,i%2?gold:ice)
 }else{
 windowPane(54,13,92,54,tint);for(let j=0;j<15;j++){let h=9+Math.sin(j*.7)*6+rnd()*14;r(62+j*5,60-h,3,h,j%3?mint:rose)}}
}
