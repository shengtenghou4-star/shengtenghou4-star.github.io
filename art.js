// Original low-resolution landscape, drawn entirely in the browser.
function painter(c,seed){
 const g=c.getContext('2d'),W=c.width,H=c.height;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const r=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const dot=(x,y,k)=>r(x,y,1,1,k);
 const disc=(x,y,a,k)=>{for(let b=-a;b<=a;b++){let t=Math.round(Math.sqrt(a*a-b*b));r(x-t,y+b,2*t+1,1,k)}};
 const grad=(a,b,...colors)=>{let f=g.createLinearGradient(0,a,0,b);colors.forEach((k,i)=>f.addColorStop(i/(colors.length-1),k));r(0,a,W,b-a,f)};
 function star(x,y,k){r(x,y-2,1,5,k);r(x-1,y,3,1,k)}
 function stars(n){for(let i=0;i<n;i++){let x=rnd()*W,y=rnd()*H*.68,k=['#fff8cd','#fcac99','#99b4ff','#ffffff75'][i%4];if(i%14===0)star(x,y,k);else dot(x,y,k)}}
 return {g,W,H,rnd,r,dot,disc,grad,star,stars}
}
function coast(c,live){
 const {g,W,H,rnd,r,dot,disc,grad,star,stars}=painter(c,42);
 grad(0,132,'#10152d','#252754','#6b5390','#e9838c','#ffbb83');stars(120);
 const light='#ffe9ad',ink='#121934',deep='#0c1327';
 const sky=g.createRadialGradient(377,98,4,377,98,74);sky.addColorStop(0,'#ff9043c0');sky.addColorStop(1,'#fe885000');r(290,16,155,116,sky);
 disc(377,98,19,'#ffe4a9');
 for(let j=0;j<29;j++){
 let x=rnd()*W,y=42+rnd()*72,w=12+rnd()*42;
 for(let i=0;i<8;i++) r(x+rnd()*w,y-rnd()*4,w*rnd(),1+rnd()*1.3,y<75?'#eca1ca44':'#ffbd9c88')
 }
 for(let i=0;i<4;i++)for(let x=0;x<W;x++){
 let y=88+i*10+Math.sin(x/22+i*3)*8+Math.sin(x/8+i*2)*3+Math.sin(x/49)*6+rnd()*2;
 r(x,y,1,135-y,['#95618a','#6e5382','#4d4777','#383667'][i])}
 for(let i=0;i<116;i++){
 let x=180+rnd()*W,h=6+Math.pow(rnd(),3)*21,w=3+rnd()*6;
 let k=rnd()>.5?'#38335f':'#524070';r(x,132-h,w,h,k);if(i%6===0)r(x+2,126-h,1,7,k);
 for(let l=0;l<10;l++)if(rnd()<.62)r(x+rnd()*(w-2),133-h+rnd()*(h-1),1+rnd(),1,rnd()>.5?'#ffa876':'#ffdb91')
 }
 grad(132,H,'#ba6489','#544780','#282e57','#10172f');
 for(let i=0;i<1100;i++){
 let x=rnd()*W,y=132+rnd()*54;
 r(x,y,1+rnd()*9,1,Math.abs(x-377)<rnd()*38?'#ffce8aaa':rnd()<.47?'#ffb69e42':'#181a504f')}
 function pine(x,y,h,k){r(x,y-h,1,h,k);for(let t=1;t<h*.88;t++){let a=Math.floor((t%5+t*.75)*.24);r(x-a,y-h+t,1+a*2,1,k)}}
 function island(a,b,mid){
 for(let x=a;x<b;x++){let d=(x-a)/(b-a),y=mid+Math.pow(Math.abs(2*d-1),3)*38+Math.sin(x/4)*1.4+rnd()*2;r(x,y,1,H-y,ink);r(x,y,1,3,'#352c51');if(rnd()<.31)pine(x,y+2,4+rnd()*14,ink)}
 }
 island(176,306,119);island(406,590,106);
 // Viaduct across the inlet
 for(let x=264;x<472;x+=27){
 r(x,142,4,35,ink);for(let i=0;i<7;i++)r(x-7+i,143+i,18-i*2,1,ink)}
 r(244,141,220,4,ink);r(244,140,220,1,'#f1a082')
 // Hilltop observatory
 r(433,81,58,27,ink);r(432,82,22,23,'#705573');r(434,83,5,22,'#da897f');
 for(let x=438;x<490;x+=6)r(x,90,3,5, x%4?light:'#ffad73');
 disc(459,76,23,'#31355f');disc(455,74,20,'#716593');disc(451,75,16,'#cf88a3');disc(448,77,13,'#ffc393');
 for(let i=0;i<9;i++)r(464+i,54+i*2,8,4,ink);
 for(let i=0;i<18;i++)r(468+i,58-i*.72,5,7,ink);
 for(let i=0;i<4;i++)r(482+i,45+i*2,5,3,'#d29bb7');
 r(433,76,53,7,ink);r(433,76,48,2,'#b87791');r(430,81,60,2,'#202248');
 r(495,57,1,48,ink);r(492,66,7,1,ink);dot(495,56,'#ff9276');
 for(let i=0;i<13;i++){let x=405+i*3;r(x,111-i*.6,5,2,ink);dot(x,109-i*.6,light)}
 for(let j=0;j<3;j++){let x=331+j*10,y=72+Math.sin(j*4)*5;dot(x,y,ink);r(x+1,y+1,2,1,ink);dot(x+3,y,ink)}
 function front(){
 for(let x=0;x<W;x++){let y=Math.min(183,134+x*.13+Math.sin(x/32)*7,170-(x-465)*.45+Math.cos(x/18)*5);r(x,y,1,H-y,deep);if(rnd()<.2)pine(x,y+4,6+rnd()*25,deep)}
 for(let i=0;i<6;i++)pine(528+i*7,154-i*3,32+rnd()*27,deep);
 }
 const base=document.createElement('canvas');base.width=W;base.height=H;base.getContext('2d').drawImage(c,0,0);
 function draw(t){g.drawImage(base,0,0);let pos=live?Math.round(414-((t/112+86)%240)):327;
 g.save();g.beginPath();g.rect(277,130,146,11);g.clip();
 for(let i=0;i<3;i++){let x=pos+i*20;r(x,134,19,5,'#512948');r(x+1,133,17,1,'#ffb68a');r(x,138,19,1,'#eb7569');for(let w=2;w<19;w+=4)r(x+w,135,2,2,light);if(!i)r(x-2,137,3,1,'#fffbc4')}
 g.restore();for(let i=0;i<7;i++){let y=143+i*4;r(368+Math.sin(t/550+i*12)*15,y,4+Math.sin(t/590+i)*3,1,'#ffcb9777')}
 if(Math.sin(t/600)>0)star(495,55,'#ffae97');
 }
 // Paint foreground on a transparent layer once.
 g.clearRect(0,0,W,H);front();const fg=document.createElement('canvas');fg.width=W;fg.height=H;fg.getContext('2d').drawImage(c,0,0);
 function frame(t){draw(t);g.drawImage(fg,0,0)}
 frame(0);if(live&&!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(!document.hidden&&c.getBoundingClientRect().bottom>0)frame(performance.now())},85)
}
coast(document.querySelector('#sky'),!location.search.includes('still=1'));
