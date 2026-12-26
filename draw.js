// All drawing. The page behind the fight is painted once per page and reused.
const cv=document.getElementById('c'),main=cv.getContext('2d');
let g=main,S=1;
const layer=()=>{const c=document.createElement('canvas');return[c,c.getContext('2d')]};
const [bg,bgx]=layer(),[stain,sg]=layer(),[snap,ng]=layer();
let bgKey='';
function resize(){
  const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width||!r.height)return;
  cv.width=bg.width=stain.width=snap.width=Math.round(r.width*d);cv.height=bg.height=stain.height=snap.height=Math.round(r.height*d);
  S=cv.width/W;H=cv.height/S;floors=[0,1,2,3].map(i=>H*(.27+i*.225));
  endArt();marks=[];trail=[];shots=[];
  for(const a of [hero,...foes,...minions,...allies]){a.jump=null;a.y=floors[a.f]}
  bgKey='';
}
function path(p){g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1])}
function line(...p){path(p);g.stroke()}
const lum=hex=>{let h=hex.slice(1);if(h.length<6)h=[...h].map(c=>c+c).join('');return parseInt(h.slice(0,2),16)*.3+parseInt(h.slice(2,4),16)*.59+parseInt(h.slice(4,6),16)*.11};
const rimFor=c=>lum(c)>115?'#0d0b10':'#fffaf0';
const RIM=2.2;
// a stroked limb with its rim underneath
function limb(...p){const c=g.strokeStyle,w=g.lineWidth;path(p);g.strokeStyle=rimFor(c);g.lineWidth=w+RIM*2;g.stroke();g.strokeStyle=c;g.lineWidth=w;g.stroke()}
// a filled shape with its rim around it (call after building the path)
function solid(c,w=2){g.strokeStyle=rimFor(c);g.lineWidth=w*2;g.lineJoin='round';g.stroke();g.fillStyle=c;g.fill()}
function dot(x,y,r,c){g.beginPath();g.arc(x,y,r,0,TAU);solid(c,1.8)}
const circle=(x,y,r,fill=true)=>{g.beginPath();g.arc(x,y,r,0,TAU);fill?g.fill():g.stroke()};
const glow=(c,b)=>{if(P.fx){g.shadowColor=c;g.shadowBlur=b*S}},noGlow=()=>g.shadowBlur=0;
// small battle lettering grows with the text setting; big titles are already big
function words(s,x,y,size,fill,stroke,max=384){size=size<22?Math.min(28,size*SET.text):size;g.font='900 '+size+'px Georgia,serif';g.textAlign='center';g.lineWidth=size/5;g.strokeStyle=stroke;g.lineJoin='round';g.strokeText(s,x,y,max);g.fillStyle=fill;g.fillText(s,x,y,max)}

function doodle(kind,x,y,s){
  g.save();g.translate(x,y);g.scale(s,s);g.beginPath();
  const poly=a=>{g.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1])};
  if(kind==='tree'){poly([0,0,0,-30]);g.moveTo(16,-42);g.arc(0,-42,16,0,TAU)}
  if(kind==='spike'){poly([-20,0,-10,-44,0,0,8,-28,18,0])}
  if(kind==='mug'){poly([-14,-30,-14,0,14,0,14,-30,-14,-30]);g.moveTo(14,-24);g.arc(14,-16,8,-1.5,1.5)}
  if(kind==='tower'){poly([-13,0,-13,-58,13,-58,13,0]);for(let i=-48;i<-6;i+=14)poly([-6,i,6,i])}
  if(kind==='burst'){for(let i=0;i<=16;i++){const a=i/16*TAU,r=i%2?12:28;i?g.lineTo(Math.cos(a)*r,-28+Math.sin(a)*r):g.moveTo(r,-28)}}
  if(kind==='gear'){g.arc(0,-24,16,0,TAU);for(let i=0;i<8;i++){const a=i/8*TAU;poly([Math.cos(a)*16,-24+Math.sin(a)*16,Math.cos(a)*24,-24+Math.sin(a)*24])}}
  if(kind==='grave'){poly([-14,0,-14,-26]);g.arc(0,-26,14,Math.PI,0);g.lineTo(14,0);poly([0,-32,0,-16]);poly([-6,-26,6,-26])}
  if(kind==='castle'){poly([-28,0,-28,-42,-20,-42,-20,-34,-10,-34,-10,-54,10,-54,10,-34,20,-34,20,-42,28,-42,28,0])}
  if(kind==='cactus'){poly([0,0,0,-46]);poly([-16,-34,-16,-22,0,-22]);poly([15,-42,15,-28,0,-28])}
  if(kind==='peak'){poly([-40,0,-8,-50,4,-30,16,-44,40,0])}
  if(kind==='flame'){g.moveTo(0,0);g.bezierCurveTo(-24,-6,-8,-30,-2,-48);g.bezierCurveTo(4,-30,28,-12,0,0)}
  if(kind==='hand'){poly([-20,0,-20,-30,-14,-30,-14,-48,-7,-48,-7,-32,-4,-54,3,-54,4,-32,8,-50,15,-50,13,-28,22,-36,28,-32,14,0])}
  if(colorAmount()>0&&g===bgx)g.fill();g.stroke();g.restore();
}
// Late in the book the pages get colored in: nothing until page 61, fully colored by page 241.
const colorAmount=()=>clamp((P.page-60)/180,0,1);
function colorIn(t,c){
  if(c<=0)return;
  let seed=P.page*311+7;const r=(a,b)=>{seed=(seed*16807)%2147483647;return a+seed/2147483647*(b-a)};
  const dark=lum(t.paper)<110,hue=(chapterOf(P.page)*47+200)%360,col=(h,a,l=0)=>`hsla(${(hue+h)%360},${dark?60:80}%,${(dark?34:64)+l}%,${a})`;
  const k=.35+.65*c;
  const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,col(0,.5*k));sky.addColorStop(.55,col(50,.3*k));sky.addColorStop(1,col(110,.42*k));
  g.fillStyle=sky;g.fillRect(0,0,W,H+2);
  // crayon strokes: more of them the further you get
  g.lineCap='round';
  for(let i=0,n=Math.round(8+52*c);i<n;i++){const x=r(-20,W),y=r(0,H),len=r(30,80);g.strokeStyle=col(r(-30,150),.2+.12*c);g.lineWidth=r(4,9);
    g.beginPath();g.moveTo(x,y);for(let j=1;j<7;j++)g.lineTo(x+j*len/7,y+(j%2?-r(8,18):r(0,6)));g.stroke()}
  floors.forEach((f,i)=>{
    g.fillStyle=col(90+i*35,.5*k,dark?4:-8);g.beginPath();g.moveTo(0,f+2);let x=0;for(;x<=W;x+=20)g.lineTo(x,f-14-Math.abs(Math.sin(x/57+i*2+P.page))*24*c);g.lineTo(x,f+2);g.fill();
    g.fillStyle=col(140+i*20,.75*k,dark?0:-12);g.fillRect(0,f+3,W,9+11*c)});
}
function paintPage(){
  const t=theme(),p=P.page%4,key=P.page+':'+cv.width+'x'+cv.height;if(key===bgKey)return;bgKey=key;
  g=bgx;g.setTransform(S,0,0,S,0,0);
  g.fillStyle=t.paper;g.fillRect(0,0,W,H+2);
  let seed=P.page*977+13;const r=(a,b)=>{seed=(seed*16807)%2147483647;return a+seed/2147483647*(b-a)};
  g.strokeStyle=g.fillStyle=t.rule;g.lineWidth=1;g.globalAlpha=.55;
  if(t.pat==='lines')for(let y=24;y<H;y+=24)line(0,y,W,y);
  if(t.pat==='grid'){for(let y=0;y<H;y+=20)line(0,y,W,y);for(let x=0;x<W;x+=20)line(x,0,x,H)}
  if(t.pat==='dots')for(let y=12;y<H;y+=22)for(let x=12;x<W;x+=22)circle(x,y,1.3);
  if(t.pat==='halftone')for(let y=8;y<H;y+=13)for(let x=8;x<W;x+=13)circle(x+(y%26?6:0),y,Math.max(.4,3.4*Math.sin(x/90+y/120+p)));
  if(t.pat==='smudge')for(let i=0;i<50;i++){g.globalAlpha=.13;circle(r(0,W),r(0,H),r(14,60))}
  if(t.pat==='flute')for(let x=0;x<W;x+=11)line(x,0,x,H);
  if(t.pat==='dashes')for(let y=20;y<H;y+=26)for(let x=r(0,20);x<W;x+=34)line(x,y,x+r(8,24),y);
  if(t.pat==='waves')for(let y=20;y<H;y+=34){g.beginPath();for(let x=0;x<=W;x+=8)g.lineTo(x,y+Math.sin(x/22+y)*6);g.stroke()}
  if(t.pat==='columns')for(let x=8;x<W;x+=80)for(let y=10;y<H;y+=9)line(x,y,x+r(30,70),y);
  if(t.pat==='blots')for(let i=0;i<26;i++){const x=r(0,W),y=r(0,H);for(let k=0;k<7;k++){g.globalAlpha=.16;circle(x+r(-30,30),y+r(-30,30),r(6,36))}}
  if(t.pat==='strips')for(let x=0;x<W;x+=r(10,30)){g.globalAlpha=r(.05,.3);g.fillRect(x,0,r(3,12),H)}
  // each page of a chapter has its own time of day and its own skyline
  g.globalAlpha=1;
  const tint=['rgba(255,190,120,.10)','rgba(255,255,255,0)','rgba(190,60,120,.20)','rgba(10,10,60,.34)'][p];
  g.fillStyle=tint;g.fillRect(0,0,W,H+2);
  const c=colorAmount();colorIn(t,c);
  g.globalAlpha=.6;g.fillStyle=t.ink;g.strokeStyle=t.ink;g.lineWidth=2;
  if(p===0||p===2){const sx=r(60,340),sy=p?H*.16:H*.09,sr=p?26:18;if(c>0){const keep=g.fillStyle;g.fillStyle=`rgba(255,200,50,${.35+.55*c})`;circle(sx,sy,sr);g.fillStyle=keep}circle(sx,sy,sr,false)}
  if(p===3){g.beginPath();g.arc(r(60,340),H*.09,20,.6,4.4);g.stroke();for(let i=0;i<40;i++)circle(r(0,W),r(0,H*.5),r(.6,1.8))}
  g.globalAlpha=.28+.3*c;
  if(c>0)g.fillStyle=`hsla(${(chapterOf(P.page)*47+330)%360},75%,${lum(t.paper)<110?40:55}%,${c})`;
  for(const f of floors)for(let x=r(10,60);x<W;x+=r(60,130))doodle(t.doodle,x,f,r(.7,1.4));
  g.globalAlpha=1;g.lineWidth=3;g.lineCap='round';
  floors.forEach((y,i)=>{g.beginPath();g.moveTo(0,y+2);for(let x=20;x<=W;x+=20)g.lineTo(x,y+2+Math.sin(x*.7+i*3+P.page)*1.4);g.stroke();
    g.lineWidth=1;g.globalAlpha=.35;for(let x=8;x<W;x+=14)line(x,y+5,x-6,y+12);g.globalAlpha=1;g.lineWidth=3});
  g=main;sg.clearRect(0,0,stain.width,stain.height);
}
onStain=(x,y,dir,c)=>{if(!cv.width)return;sg.setTransform(S,0,0,S,0,0);sg.fillStyle=c;sg.globalAlpha=.3;
  for(let i=0;i<7;i++){sg.beginPath();sg.ellipse(x+rnd(-4,30)*dir,y+rnd(0,4),rnd(2,8),rnd(1,3),0,0,TAU);sg.fill()}};

const POSES={
  tuck:(x,hip,f,k,y)=>[[x,hip,x+10*f*k,hip-3*k,x+4*f*k,hip+9*k],[x,hip,x+12*f*k,hip+3*k,x+3*f*k,hip+12*k]],
  star:(x,hip,f,k,y)=>[[x,hip,x-15*k,y-1],[x,hip,x+15*k,y-1]],
  lunge:(x,hip,f,k,y)=>[[x,hip+2,x+14*f*k,y-10*k,x+15*f*k,y],[x,hip+2,x-10*f*k,y-6*k,x-20*f*k,y]],
  kick:(x,hip,f,k,y)=>[[x,hip,x+18*f*k,hip-2*k],[x,hip,x-6*f*k,y-7*k,x-12*f*k,y]],
  dive:(x,hip,f,k,y)=>[[x,hip,x-3*k,y],[x,hip,x+3*k,y]]};
function figure(x,y,face,walk,air,col,k,pose){
  g.lineCap='round';g.lineJoin='round';
  const sw=air?0:Math.sin(walk)*8*k,hip=y-17*k,neck=y-33*k,hx=x+face*3*k,hy=neck-7*k;
  const legs=pose?POSES[pose](x,hip,face,k,y):air?[[x,hip,x-9*face*k,y-9*k,x-12*face*k,y-1],[x,hip,x+8*face*k,y-11*k,x+4*face*k,y-3]]:[[x,hip,x-5*k+sw,y],[x,hip,x+5*k-sw,y]];
  const parts=[...legs,[x,hip,x+face*2*k,neck]],rim=rimFor(col),w=3.6*k;
  g.strokeStyle=g.fillStyle=rim;g.lineWidth=w+RIM*2;for(const p of parts)line(...p);circle(hx,hy,6.8*k+RIM);
  g.strokeStyle=g.fillStyle=col;g.lineWidth=w;for(const p of parts)line(...p);circle(hx,hy,6.8*k);
  return neck;
}
function weapon(type,px,py,p,face,c,s=1){
  const a=p===null?-.9:-2.4+ease(p)*3.2;
  g.save();g.translate(px,py);g.scale(face*s,s);g.lineCap='round';g.lineJoin='round';glow(c,12);
  const blade=(len,w,col)=>{g.strokeStyle='#17141b';g.lineWidth=w+2;line(4,0,len,0);g.strokeStyle=col;g.lineWidth=w;line(8,0,len,0);g.strokeStyle='#17141b';g.lineWidth=2.5;line(8,-6,8,6)};
  const staff=()=>{g.strokeStyle='#5a3a22';g.lineWidth=3;line(-12,0,30,0)};
  if(type==='scythe'){g.rotate(a-.2);staff();g.fillStyle='#e9fff1';g.strokeStyle='#17141b';g.lineWidth=1.2;g.beginPath();g.moveTo(30,0);g.quadraticCurveTo(34,18,11,26);g.quadraticCurveTo(26,13,25,0);g.closePath();g.fill();g.stroke()}
  else if(type==='sword'){g.rotate(a);blade(34,5,'#eef');g.rotate(-a);g.fillStyle=c;g.strokeStyle='#17141b';g.lineWidth=2;g.beginPath();g.moveTo(4,-10);g.lineTo(17,-7);g.lineTo(15,8);g.lineTo(10,14);g.lineTo(5,8);g.closePath();g.fill();g.stroke()}
  else if(type==='katana'){g.rotate(a);blade(40,3,'#fff')}
  else if(type==='glass'){g.rotate(a);blade(36,6,c)}
  else if(type==='daggers'){g.rotate(a);blade(20,3,'#eef');g.rotate(-a*2+1);blade(18,3,c)}
  else if(type==='axe'){g.rotate(a);staff();g.fillStyle=c;g.strokeStyle='#17141b';g.lineWidth=2;g.beginPath();g.moveTo(22,0);g.quadraticCurveTo(14,20,34,19);g.quadraticCurveTo(44,0,34,-13);g.lineTo(26,0);g.fill();g.stroke()}
  else if(type==='shovel'){g.rotate(a);staff();g.fillStyle='#99a';g.beginPath();g.ellipse(36,0,10,7,0,0,TAU);g.fill()}
  else if(type==='spear'){g.rotate(p===null?-.5:0);g.strokeStyle='#5a3a22';g.lineWidth=2.6;line(-18,0,36,0);g.fillStyle=c;g.beginPath();g.moveTo(48,0);g.lineTo(34,-6);g.lineTo(34,6);g.fill()}
  else if(type==='staff'){g.rotate(p===null?-1.4:-.5);staff();g.fillStyle=c;circle(34,0,6)}
  else if(type==='bow'){g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.arc(-4,0,18,-1.2,1.2);g.stroke();g.strokeStyle='#17141b';g.lineWidth=1;line(2,-17,p===null?2:-8,0,2,17)}
  else if(type==='brush'){g.rotate(a);staff();g.fillStyle=c;g.beginPath();g.moveTo(28,-6);g.quadraticCurveTo(52,-4,48,6);g.quadraticCurveTo(38,8,28,5);g.fill()}
  else if(type==='strings'){g.strokeStyle='#17141b';g.lineWidth=2.5;line(-6,-14,14,-18);g.strokeStyle=c;g.lineWidth=1;for(let i=-4;i<=12;i+=5)line(i,-15,i+Math.sin(T*6+i)*5,14)}
  noGlow();g.restore();
}
const LINES=['#17141b','#f6f6ee','#19f0ff','#e8dfb8','#ff6a1a'];
function fighter(a,cls,style,k,isHero){
  g.save();if(a.rot){g.translate(a.x,a.y-24*k);g.rotate(a.rot);g.translate(-a.x,24*k-a.y)}
  drawFighter(a,cls,style,k,isHero);g.restore();
}
function drawFighter(a,cls,style,k,isHero){
  let col=lineColor(style.line);if(style.line===0&&!intro&&lum(theme().paper)<100)col='#f4efe2';
  const {x,y,face}=a,neck0=y-33*k,hx=x+face*3*k,hy=neck0-7*k,extra=style.extra;
  if(extra===4&&!a.jump){g.globalAlpha=.25;figure(x-face*12,y,face,a.walk-1,false,cls.color,k);g.globalAlpha=1}
  if(extra===1){g.fillStyle=cls.color;g.globalAlpha=.85;g.beginPath();g.moveTo(x,neck0);g.quadraticCurveTo(x-face*20,neck0+3,x-face*(27+Math.sin(T*9)*5),y-2);g.lineTo(x-face*9,y-11);g.lineTo(x,y-18);g.closePath();solid(cls.color);g.globalAlpha=1}
  if(extra>4&&extra!==14){drawBack(extra,x,y,face,k,cls.color)}
  if(style.line===2||style.line===4)glow(col,9);
  const neck=figure(x,y,face,a.walk,!!a.jump,col,k,a.pose);noGlow();
  if(extra===2){g.strokeStyle=cls.color;g.lineWidth=4.5;limb(x+face*2,neck,x-face*10,neck+2+Math.sin(T*8)*3,x-face*20,neck-1+Math.sin(T*8+1)*5)}
  const head=style.head;g.fillStyle=col;g.strokeStyle=col;
  if(head===1){g.fillStyle=cls.color;g.beginPath();g.moveTo(hx-face*15*k,hy+10);g.quadraticCurveTo(hx-face*10*k,hy-22*k,hx+face*11*k,hy-3);g.lineTo(hx+face*2,hy-5*k);g.lineTo(hx-face*5*k,hy+5);g.closePath();solid(cls.color)}
  if(head===2){g.strokeStyle=col;g.lineWidth=3;limb(hx-5,hy-5,hx-11,hy-15);g.strokeStyle=col;limb(hx+5,hy-5,hx+11,hy-15)}
  if(head===3){g.fillStyle='#ffcc33';g.beginPath();g.moveTo(hx-7,hy-5);g.lineTo(hx-8,hy-15);g.lineTo(hx-3,hy-10);g.lineTo(hx,hy-17);g.lineTo(hx+3,hy-10);g.lineTo(hx+8,hy-15);g.lineTo(hx+7,hy-5);g.closePath();solid('#ffcc33')}
  if(head===4){dot(hx,hy,6.8*k,'#f4efe2');g.fillStyle='#17141b';circle(hx+face*3-2,hy-1,1.7);circle(hx+face*3+2,hy-1,1.7)}
  if(extra===3){glow(cls.color,10);dot(hx+face*4,hy,2.6,cls.color);noGlow()}
  if(head>4)drawHead(head,hx,hy,face,k,col,cls.color);
  if(extra>4)drawAura(extra,x,y,face,k,cls.color);
  const total=a.swing>.24?.4:.24,p=a.swing>0?1-a.swing/total:null;
  g.strokeStyle=col;g.lineWidth=3.6*k;const gx=x+face*11*k,gy=neck+8;limb(x+face*2,neck+4,gx,gy);
  if(p!==null&&!a.art&&isHero&&!['bow','staff','strings'].includes(cls.weapon)){g.save();g.translate(gx,gy);g.scale(face,1);glow(cls.color,14);
    for(let i=0;i<3;i++){g.strokeStyle=i?cls.color:'#fff';g.globalAlpha=1-i*.3;g.lineWidth=9-i*2;g.beginPath();g.arc(0,0,(34-i*7)*k,-2.2+p,-1.6+p*2.6);g.stroke()}
    g.globalAlpha=1;noGlow();g.restore()}
  const wc=isHero?bladeColor(cls):cls.color;
  if(a.wa!=null){g.save();g.translate(gx,gy);g.rotate(a.wa*face);g.translate(-gx,-gy);weapon(cls.weapon,gx,gy,.5,face,wc,k*1.3);g.restore()}
  else weapon(cls.weapon,gx,gy,p,face,wc,k);
}
function foeFigure(e){
  const t=theme(),k=e.type==='brute'?1.4:e.type==='runner'?.88:1,col=e.hit?(lum(t.paper)>130?'#17141b':'#ffffff'):t.foe;
  const neck=figure(e.x,e.y,e.face,e.walk,!!e.jump,col,k);
  g.strokeStyle=col;g.lineWidth=3.6*k;const j=e.jab>0?Math.sin(e.jab/.25*Math.PI)*15:0;limb(e.x,neck+4,e.x+e.face*(9*k+j*.6),neck+11*k-j*.4,e.x+e.face*(14*k+j),neck+5*k);
  g.strokeStyle=t.ink;g.lineWidth=2;const h=e.x+e.face*(13*k+j);
  if(e.type==='brute'){g.lineWidth=6;line(h,neck+9,h+e.face*11,neck-9)}
  else if(e.type==='thrower'){g.fillStyle=t.ink;circle(h+e.face*3,neck+2,3.5)}
  else line(h,neck+9,h+e.face*9,neck-7);
  if(currentEvent().id==='winter')drawHead(9,e.x+e.face*3*k,neck-7*k,e.face,k*.8,col,t.foe);
  // later chapters wear more
  const ch=chapterOf(P.page),hy=neck-7*k,hx=e.x+e.face*3*k;g.strokeStyle=col;g.lineWidth=2;
  if(ch%3===1)line(hx-6,hy-3,hx-9,hy-13);if(ch%3===2)line(hx-9,hy-6,hx,hy-15,hx+9,hy-6);
  if(e.hp<e.max){g.fillStyle='#0006';g.fillRect(e.x-10,neck-21*k,20,2.5);g.fillStyle=col;g.fillRect(e.x-10,neck-21*k,20*Math.max(0,e.hp/e.max),2.5)}
}
function bossFigure(b){
  const t=theme(),k=b.big?3.1:2.3,col=b.hit?(lum(t.paper)>130?'#17141b':'#ffffff'):t.foe,ch=b.ch;
  glow(t.foe,20);const neck=figure(b.x,b.y,b.face,b.walk,!!b.jump,col,k);noGlow();
  const hx=b.x+b.face*3*k,hy=neck-7*k,r=6.5*k;g.strokeStyle=t.ink;g.fillStyle=t.ink;g.lineWidth=4;
  const n=3+ch%5;for(let i=0;i<n;i++){const a=Math.PI+(i+.5)/n*Math.PI;line(hx+Math.cos(a)*r,hy+Math.sin(a)*r,hx+Math.cos(a)*(r+8+(ch%4)*3),hy+Math.sin(a)*(r+8+(ch%4)*3))}
  g.fillStyle='#fff';circle(hx+b.face*r*.45-4,hy-2,3);circle(hx+b.face*r*.45+5,hy-2,3);
  const raise=b.tele>0?-1.3:.5;g.strokeStyle=col;g.lineWidth=3*k;const ax=b.x+b.face*16*k,ay=neck+10+raise*16;line(b.x,neck+6,ax,ay);
  weapon(CLASSES[(ch+5)%12].weapon,ax,ay,b.tele>0?0:null,b.face,t.foe,k*.75);
}
function minionFigure(m){
  g.globalAlpha=clamp(m.life,0,.95);glow(m.c,12);
  const s=m.size;
  if(m.kind==='beast'){g.strokeStyle=g.fillStyle=m.c;g.shadowColor=rimFor(m.c);g.lineWidth=5*s;g.lineCap='round';const x=m.x,y=m.y,f=m.face,w=Math.sin(m.walk)*6;
    line(x-f*12*s,y-14*s,x+f*10*s,y-16*s);line(x-f*12*s,y-14*s,x-f*14*s+w,y);line(x+f*10*s,y-16*s,x+f*12*s-w,y);circle(x+f*16*s,y-21*s,7*s);line(x-f*12*s,y-14*s,x-f*22*s,y-26*s)}
  else{const neck=figure(m.x,m.y,m.face,m.walk,!!m.jump,m.kind==='skeleton'?'#f4efe2':m.c,.95*s);
    g.strokeStyle=m.kind==='skeleton'?'#f4efe2':m.c;g.lineWidth=3.4;limb(m.x,neck+4,m.x+m.face*9,neck+10,m.x+m.face*14,neck+7);if(m.job)jobGear(m,neck);else{g.strokeStyle='#eef';line(m.x+m.face*14,neck+7,m.x+m.face*23,neck-8)}
    if(m.kind==='skeleton'){g.strokeStyle=m.c;g.lineWidth=1.5;for(let i=6;i<15;i+=4)line(m.x-5,neck+i,m.x+6,neck+i)}
    if(m.kind==='puppet'){g.strokeStyle=m.c;g.lineWidth=1;line(m.x,neck-12,m.x+Math.sin(T*5+m.walk)*8,neck-70)}}
  noGlow();g.globalAlpha=1;
}
function skull(x,y,s){g.fillStyle='#f4efe2';circle(x,y,s);g.fillRect(x-s*.55,y+s*.5,s*1.1,s*.8);g.fillStyle='#17141b';circle(x-s*.38,y,s*.27);circle(x+s*.38,y,s*.27)}

function drawFx(o){
  const c=o.c,fade=clamp((o.life-o.t)/.35,0,1);
  g.save();g.lineCap='round';g.lineJoin='round';
  switch(o.type){
    case 'shot':g.strokeStyle=c;glow(c,10);g.lineWidth=4;{const k=o.t/o.life;line(o.x+(o.x2-o.x)*Math.max(0,k-.35),o.y+(o.y2-o.y)*Math.max(0,k-.35),o.x+(o.x2-o.x)*k,o.y+(o.y2-o.y)*k)}break;
    case 'slash':{const reach=o.len*ease(Math.min(o.t/.18,1)),open=(1+Math.min(o.t/.1,1)*11*o.size)*fade,x0=o.x,y=o.y-20,x1=x0+o.d*reach,mx=(x0+x1)/2;
      g.globalAlpha=fade;glow(c,22);g.fillStyle='#17141b';g.strokeStyle='#fffdf5';g.lineWidth=2.5;g.beginPath();g.moveTo(x0,y);
      for(let i=1;i<=14;i++){const u=i/14,w=Math.sin(u*Math.PI);g.lineTo(x0+(x1-x0)*u,y-w*(14+open)+((i%2)*4-2)*w)}
      for(let i=13;i>=0;i--){const u=i/14,w=Math.sin(u*Math.PI);g.lineTo(x0+(x1-x0)*u,y-w*(14-open)+((i%2)*4-2)*w)}
      g.fill();g.stroke();g.strokeStyle=c;g.lineWidth=open*.4;g.beginPath();g.moveTo(x0,y);g.quadraticCurveTo(mx,y-30,x1,y);g.stroke();
      if(o.t<.4){g.strokeStyle='#fff';g.lineWidth=18*o.size*(1-o.t/.4);g.beginPath();g.moveTo(x0,y+24);g.quadraticCurveTo(mx,y-52*o.size,x1,y);g.stroke()}break}
    case 'orbit':{const grow=Math.min(1,o.t/.4,(o.life-o.t)/.4),rx=108*o.size*grow,ry=40*o.size*grow;
      g.strokeStyle=c;g.globalAlpha=.65;g.lineWidth=3;glow(c,14);for(let r=0;r<3;r++){g.beginPath();g.ellipse(o.x,o.y-24,Math.max(0,rx-r*22),Math.max(0,ry-r*8),0,T*(6+r),T*(6+r)+4);g.stroke()}g.globalAlpha=1;
      for(let i=0;i<o.n;i++){const a=T*5+i*TAU/o.n,x=o.x+Math.cos(a)*rx,y=o.y-24+Math.sin(a)*ry;g.fillStyle=c;
        if(o.style==='shard'){g.save();g.translate(x,y);g.rotate(a*3);g.beginPath();g.moveTo(0,-15);g.lineTo(6,0);g.lineTo(0,15);g.lineTo(-6,0);g.fill();g.restore()}
        else{g.beginPath();g.arc(x,y,10,Math.PI,0);g.quadraticCurveTo(x+10,y+10,x+Math.sin(a)*26,y+17+Math.sin(T*14+i)*3);g.quadraticCurveTo(x-10,y+6,x-10,y);solid(c,1.5);g.fillStyle='#17141b';circle(x-3.5,y-1,2);circle(x+3.5,y-1,2)}}break}
    case 'nova':{const r=o.rad*ease(Math.min(o.t/.45,1));g.globalAlpha=fade;glow(c,30);g.strokeStyle=c;g.lineWidth=18*fade+2;circle(o.x,o.y-20,r,false);g.strokeStyle='#fff';g.lineWidth=4;circle(o.x,o.y-20,r*.82,false);
      g.lineWidth=5;g.strokeStyle=c;for(let i=0;i<20;i++){const a=i/20*TAU+o.t*2;line(o.x+Math.cos(a)*r*.9,o.y-20+Math.sin(a)*r*.9,o.x+Math.cos(a)*(r+28*fade),o.y-20+Math.sin(a)*(r+28*fade))}break}
    case 'storm':for(const d of o.drops){const k=clamp(d.t/.25,0,1),y=-30+(d.y+30)*k*k;
        if(d.t<.25){glow(c,14);g.strokeStyle=c;g.fillStyle=c;g.lineWidth=3;
          if(o.style==='bolt'){g.lineWidth=4;line(d.x+8,-10,d.x-7,d.y*.35,d.x+9,d.y*.6,d.x,y);g.strokeStyle='#fff';g.lineWidth=1.5;line(d.x+8,-10,d.x-7,d.y*.35,d.x+9,d.y*.6,d.x,y)}
          else if(o.style==='tomb'){g.lineWidth=2.5;g.strokeStyle='#17141b';g.fillStyle='#8d8a94';g.beginPath();g.moveTo(d.x-11,y);g.lineTo(d.x-11,y-18);g.arc(d.x,y-18,11,Math.PI,0);g.lineTo(d.x+11,y);g.closePath();g.fill();g.stroke();g.strokeStyle=c;line(d.x,y-22,d.x,y-8);line(d.x-5,y-17,d.x+5,y-17)}
          else if(o.style==='blade'){g.lineWidth=5;line(d.x+38,y-70,d.x,y);g.strokeStyle='#fff';g.lineWidth=2;line(d.x+38,y-70,d.x,y)}
          else{line(d.x+10,y-30,d.x,y);line(d.x-5,y-8,d.x,y,d.x+7,y-7)}
        }else if(d.t<.55){g.globalAlpha=1-(d.t-.25)/.3;glow(c,18);g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.ellipse(d.x,d.y,10+(d.t-.25)*90,3+(d.t-.25)*18,0,0,TAU);g.stroke();g.globalAlpha=1}}break;
    case 'lines':g.globalAlpha=fade;o.floors.forEach((f,i)=>{const y=floors[f]-22;glow(c,22);
        if(o.t<.4){g.strokeStyle=c;g.lineWidth=1;g.setLineDash([8,8]);line(0,y,W,y-6);g.setLineDash([])}
        else{const w=fade*14;g.fillStyle='#fff';g.beginPath();g.moveTo(-10,y);g.lineTo(W/2,y-3-w);g.lineTo(W+10,y-6);g.lineTo(W/2,y-3+w);g.fill();g.strokeStyle=c;g.lineWidth=3;for(let k=0;k<7;k++){const x=20+k*60+i*17;line(x,y+24,x+28,y-30)}}});break;
    case 'spikes':for(const a of o.at){if(o.t<.22){g.fillStyle=c;g.globalAlpha=.5;g.beginPath();g.ellipse(a.x,a.y,6+o.t*70,3+o.t*12,0,0,TAU);g.fill()}
        else{const h=60*o.size*ease(clamp((o.t-.22)/.1,0,1))*fade;glow(c,16);g.strokeStyle=c;g.fillStyle=c;g.globalAlpha=1;
          if(o.style==='hand'){g.lineWidth=7;line(a.x,a.y,a.x,a.y-h*.7);g.lineWidth=4;for(let k=-2;k<=2;k++)line(a.x,a.y-h*.7,a.x+k*7,a.y-h*(1-Math.abs(k)*.12))}
          else for(let k=-1;k<=1;k++){g.beginPath();g.moveTo(a.x+k*11-6,a.y);g.lineTo(a.x+k*17,a.y-h*(k?.65:1));g.lineTo(a.x+k*11+6,a.y);g.fill()}}}break;
    case 'freeze':{const a=Math.min(1,o.t*5)*fade;g.globalAlpha=.3*a;g.fillStyle=c;g.fillRect(0,0,W,H);g.globalAlpha=a;g.strokeStyle=c;glow(c,20);g.lineWidth=5;const cx=W/2,cy=H*.45;circle(cx,cy,110,false);circle(cx,cy,125,false);
      for(let i=0;i<12;i++){const q=i/12*TAU;line(cx+Math.cos(q)*92,cy+Math.sin(q)*92,cx+Math.cos(q)*108,cy+Math.sin(q)*108)}
      const spin=o.cut?0:o.t*o.t*7;g.lineWidth=7;line(cx,cy,cx+Math.sin(spin)*80,cy-Math.cos(spin)*80);line(cx,cy,cx+Math.sin(spin/6)*52,cy-Math.cos(spin/6)*52);break}
    case 'pull':for(const a of o.at){if(a.e.dead&&o.t>.7)continue;g.globalAlpha=fade;g.strokeStyle=c;glow(c,10);g.lineWidth=o.style==='hook'?3:1.6;
        const sx=o.style==='hook'?o.x:a.e.x+Math.sin(T*9+a.x)*4,sy=o.style==='hook'?o.y-28:-10;line(sx,sy,a.e.x,a.e.y-26);
        if(o.style==='hook'){g.beginPath();g.arc(a.e.x,a.e.y-20,7,-1.6,2.6);g.stroke()}else circle(a.e.x,a.e.y-26,3)}break;
    case 'chain':g.globalAlpha=fade;glow(c,20);for(const [w,col] of [[7,c],[2.5,'#fff']]){g.strokeStyle=col;g.lineWidth=w;for(let i=1;i<o.path.length;i++){const [x0,y0]=o.path[i-1],[x1,y1]=o.path[i];line(x0,y0,(x0+x1)/2+rnd(-14,14),(y0+y1)/2+rnd(-14,14),x1,y1)}}break;
    case 'wave':{const x=o.d>0?-40+o.t*400:W+40-o.t*400,y=floors[o.f],h=(70*o.size)*fade;g.globalAlpha=.92;glow(c,18);g.fillStyle='#17141b';g.strokeStyle=c;g.lineWidth=5;
      g.beginPath();g.moveTo(x-o.d*170,y+3);g.quadraticCurveTo(x-o.d*50,y-h*.4,x-o.d*5,y-h);g.quadraticCurveTo(x+o.d*35,y-h*1.05,x+o.d*26,y-h*.55);g.quadraticCurveTo(x+o.d*8,y-h*.7,x+o.d*14,y+3);g.closePath();g.fill();g.stroke();g.fillStyle=c;for(let i=0;i<9;i++)circle(x+o.d*rnd(0,45),y-rnd(0,h*1.2),rnd(2,5));break}
  }
  noGlow();g.restore();
}
function draw(){
  if(!cv.width||!P.cls)return;
  paintPage();
  g=main;const k=P.fx?shake:0;
  g.setTransform(1,0,0,1,0,0);g.fillStyle=theme().paper;g.fillRect(0,0,cv.width,cv.height);
  g.setTransform(S,0,0,S,rnd(-k,k)*S,rnd(-k,k)*S);
  g.drawImage(bg,0,0,W,H);g.drawImage(stain,0,0,W,H);
  if(boss&&boss.tele>0){g.fillStyle='rgba(255,30,30,'+(.25+.2*Math.sin(T*25))+')';g.fillRect(boss.tx-85,floors[boss.tf]-70,170,74);}
  for(const o of fx)if(o.type!=='later'&&o.type!=='puff')drawFx(o);
  for(const e of foes)e.boss?bossFigure(e):foeFigure(e);
  for(const m of minions)minionFigure(m);
  allies.forEach(a=>{g.globalAlpha=.9;fighter(a,CLS[a.id],{line:0,head:1,extra:0},.92,false);g.globalAlpha=1});
  drawArtFx();
  if(boss&&boss.tele>0)words('TAP TO BLOCK',clamp(boss.tx,80,320),floors[boss.tf]+20,16,'#fff','#8c1c2c');
  if(!hero.dead&&!hero.art)drawPet(P.style.pet||0,hero.x,hero.y,hero.face);
  if(!hero.dead){const big=1.4;fighter(hero,CLS[P.cls],P.style,big,true)}
  for(const s of souls){g.fillStyle='#fff';glow(CLS[P.cls].color,14);circle(s.x,s.y,3);noGlow()}
  for(const p of bits){g.globalAlpha=clamp(p.life/p.max*1.6,0,1);
    if(p.shape){mini(p.shape,p.x,p.y,p.r,p.c)}else if(p.len){g.strokeStyle=p.c;g.lineWidth=3;const c=Math.cos(p.a)*p.len/2,s=Math.sin(p.a)*p.len/2;line(p.x-c,p.y-s,p.x+c,p.y+s)}else{g.fillStyle=p.c;circle(p.x,p.y,p.r)}}
  g.globalAlpha=1;
  if(ult)drawUlt();
  if(plane){const {x,y}=plane,w=Math.sin(plane.t*5)*10;glow('#ffcc33',22);g.fillStyle='#ffcc33';g.strokeStyle='#6b4e00';g.lineWidth=2;g.beginPath();g.moveTo(x+24,y+w);g.lineTo(x-18,y-13+w);g.lineTo(x-8,y+w);g.lineTo(x-18,y+11+w);g.closePath();g.fill();g.stroke();noGlow();plane.y=clamp(plane.y,30,H-30)}
  for(const t of texts){g.globalAlpha=clamp((1-t.t)*3,0,1);words(t.s,clamp(t.x,90,310),Math.max(20,t.y-t.t*24),t.size,t.c||'#17141b','#fffdf5',200)}
  g.globalAlpha=1;
  drawWeather();drawRun();
  if(boss){g.fillStyle='#17141bdd';const h=13*SET.text;g.fillRect(20,8,360,h+17);g.fillStyle=theme().foe;g.fillRect(24,h+13,352*Math.max(0,boss.hp/boss.max),8);words(boss.name+' · '+Math.ceil(boss.time)+'s',W/2,h+9,13,'#fff','#17141b')}
  if(flash>0&&P.fx){g.fillStyle='rgba(255,255,255,'+flash*.45+')';g.fillRect(0,0,W,H)}
}
