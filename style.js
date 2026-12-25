// The wardrobe. New entries are added at the end so saved choices keep their meaning.
COSMETICS.line.push('Cyan','Magenta','Gold','Emerald','Crimson','Violet','Azure','Rose','Lime','Sunset','Frost','Shadow','Rainbow','Peppermint','Candy Corn');
COSMETICS.head.push('Top Hat','Witch Hat','Halo','Antlers','Santa Hat','Viking','Bandana','Mohawk','Wizard','Cat Ears','Jester','Knight Helm','Flower Crown','Pumpkin','Bunny Ears','Party Hat','Kabuto','Headphones','Pirate','Plague Mask');
COSMETICS.extra.push('Angel Wings','Bat Wings','Tail','Backpack','War Banner','Tattered Cloak','Orbit Stars','Snow Aura','Flame Aura','Chains','Balloon','Ink Aura','Butterfly Wings','Jetpack');
COSMETICS.pet=['None','Ink Cat','Paper Bird','Tiny Ghost','Snowling','Pumpkin Pal','Dragonling','Skull Wisp','Frog','Star Sprite','Bat','Bunny','Fire Imp','Cloud','Eye Friend'];
COSMETICS.splash=['Ink','Confetti','Snow','Hearts','Stars','Embers','Bubbles','Leaves','Coins','Skulls','Notes','Lightning'];
COSMETICS.blade=['Class','Gold','Obsidian','Frost','Toxic','Royal','Cyan','Magenta','Candy','Rainbow'];
LINES.push('#00e5ff','#ff2bd6','#ffc21a','#12b76a','#e11d48','#8b5cf6','#2563eb','#fb7185','#84cc16','#ff7a3d','#bfe9ff','#4b4457','rainbow','candy','corn');
const hue=()=>{const h=(T*90)%360,f=n=>{const k=(n+h/30)%12;return Math.round(255*(.55-.4*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return'#'+f(0)+f(8)+f(4)};
function lineColor(i){const c=LINES[i]||LINES[0];return c==='rainbow'?hue():c==='candy'?((T*4|0)%2?'#e11d48':'#f4f4ee'):c==='corn'?['#ffd23f','#ff7a1a','#f4f4ee'][T*3%3|0]:c}
const BLADES=[null,'#ffc21a','#2a2438','#9fe8ff','#8dff3a','#a855f7','#00e5ff','#ff2bd6','candy','rainbow'];
function bladeColor(cls){const c=BLADES[P.style.blade||0];return !c?cls.color:c==='rainbow'?hue():c==='candy'?((T*5|0)%2?'#e11d48':'#ffffff'):c}
const shape_=(c,...p)=>{path(p);g.closePath();solid(c,1.6)};
function drawHead(i,x,y,f,k,col,accent){
  const s=k;g.save();g.translate(x,y);g.scale(s*f,s);g.lineCap='round';
  const tri=(c,...p)=>shape_(c,...p),bar=(c,w,...p)=>{g.strokeStyle=c;g.lineWidth=w;limb(...p)};
  switch(i){
    case 5:tri('#201c28',-9,-5,9,-5,9,-8,6,-8,6,-19,-6,-19,-6,-8,-9,-8);bar(accent,2,-6,-10,6,-10);break;
    case 6:tri('#3b1d5c',-12,-4,12,-4,4,-8,1,-22,-8,-20,-4,-8);break;
    case 7:g.strokeStyle='#ffd23f';g.lineWidth=3;g.beginPath();g.ellipse(0,-13,9,3,0,0,TAU);g.stroke();break;
    case 8:for(const d of [-1,1]){bar('#8a5a2b',2.2,d*4,-5,d*9,-15,d*15,-17);bar('#8a5a2b',2,d*8,-13,d*7,-20)}break;
    case 9:tri('#d7263d',-8,-4,7,-6,1,-17,-12,-10);bar('#ffffff',3.4,-9,-4,8,-5);dot(-12,-9,3,'#ffffff');break;
    case 10:tri('#8f98a8',-8,-3,-6,-10,0,-12,6,-10,8,-3);bar('#f4efe2',3,-7,-7,-14,-9,-13,-17);bar('#f4efe2',3,7,-7,14,-9,13,-17);break;
    case 11:bar('#d7263d',4,-7,-3,7,-3);bar('#d7263d',2.5,-7,-3,-15,2);break;
    case 12:for(let n=-2;n<=2;n++)bar(accent,3,n*3,-6,n*4-3,-16+Math.abs(n)*2);break;
    case 13:tri('#2f48a0',-13,-3,13,-3,4,-7,-4,-27,-5,-8);dot(0,-12,2,'#ffd23f');break;
    case 14:tri(col,-7,-3,-8,-15,-1,-7);tri(col,7,-3,8,-15,1,-7);break;
    case 15:tri('#7c3aed',-7,-4,-15,-16,-1,-9);tri('#16a34a',7,-4,15,-16,1,-9);dot(-15,-16,2.5,'#ffd23f');dot(15,-16,2.5,'#ffd23f');break;
    case 16:tri('#9aa4b5',-8,4,-8,-6,0,-11,8,-6,8,4,3,4,3,-1,-3,-1,-3,4);bar(accent,3,0,-11,-6,-19);break;
    case 17:['#fb7185','#ffd23f','#a78bfa','#fb7185','#ffd23f'].forEach((c,n)=>dot(-8+n*4,-7-(n===2?2:0),2.8,c));break;
    case 18:tri('#ff7a1a',-10,3,-11,-6,-4,-11,4,-11,11,-6,10,3,0,8);bar('#3f7a2a',3,0,-11,2,-17);tri('#201c28',-6,-4,-2,-4,-4,-7);tri('#201c28',2,-4,6,-4,4,-7);break;
    case 19:for(const d of [-1,1]){bar('#f4efe2',5,d*3,-7,d*6,-21);g.strokeStyle='#fb7185';g.lineWidth=1.5;line(d*3.5,-10,d*5.5,-19)}break;
    case 20:tri('#00b4d8',-7,-5,1,-22,8,-5);dot(1,-22,3,'#ff2bd6');break;
    case 21:tri('#7f1d1d',-12,-1,-9,-9,0,-12,9,-9,12,-1,6,-4,-6,-4);bar('#ffc21a',2.5,-2,-10,-12,-20);bar('#ffc21a',2.5,2,-10,12,-20);break;
    case 22:g.strokeStyle='#201c28';g.lineWidth=2.5;g.beginPath();g.arc(0,0,10,Math.PI,0);g.stroke();dot(-9,1,3.5,accent);dot(9,1,3.5,accent);break;
    case 23:tri('#201c28',-13,-4,-6,-14,0,-10,6,-14,13,-4);dot(0,-8,2.2,'#f4efe2');break;
    case 24:tri('#e8dfb8',0,-4,6,-4,19,6,4,4);dot(2,-2,2.5,'#201c28');break;
  }g.restore();
}
function drawBack(i,x,y,f,k,accent){
  const flap=Math.sin(T*8)*4,ny=y-30*k;
  const wing=(c,pts)=>{for(const d of [-1,1]){const p=[];for(let n=0;n<pts.length;n+=2)p.push(x+d*pts[n]*k,ny+(pts[n+1]+(n?flap:0))*k);shape_(c,...p)}};
  if(i===5)wing('#fdfdfd',[2,2,24,-16,30,-4,22,0,26,8,12,8]);
  if(i===6)wing('#3b1d5c',[2,2,26,-14,30,6,22,2,18,10,12,4]);
  if(i===7){g.strokeStyle=accent;g.lineWidth=3.5*k;limb(x-f*3,y-16*k,x-f*16*k,y-10*k+flap,x-f*24*k,y-22*k+flap)}
  if(i===8)shape_('#8a5a2b',x-f*3,ny,x-f*14*k,ny+1,x-f*15*k,ny+16*k,x-f*3,ny+15*k);
  if(i===9){g.strokeStyle='#5a3a22';g.lineWidth=2.5;limb(x-f*5,y-12,x-f*9,ny-24*k);shape_(accent,x-f*9,ny-24*k,x-f*27*k,ny-21*k+flap,x-f*9,ny-10*k)}
  if(i===10)shape_('#2b2533',x,ny,x-f*16*k,ny+8,x-f*(26*k+flap),y,x-f*18*k,y-8,x-f*16*k,y+2,x-f*9*k,y-9,x-f*4,y-3,x,y-18*k);
  if(i===17)wing('#ff2bd6',[2,4,22,-18,30,-8,14,2,24,10,14,16]);
  if(i===18){shape_('#9aa4b5',x-f*3,ny,x-f*13*k,ny,x-f*13*k,ny+17*k,x-f*3,ny+17*k);shape_('#ff7a1a',x-f*12*k,ny+17*k,x-f*8*k,ny+30*k+flap*2,x-f*4*k,ny+17*k)}
}
function drawAura(i,x,y,f,k,accent){
  if(i===11)for(let n=0;n<4;n++){const a=T*3+n*TAU/4;mini('Stars',x+Math.cos(a)*26*k,y-24*k+Math.sin(a)*11*k,4,'#ffd23f')}
  if(i===12)for(let n=0;n<8;n++)mini('Snow',x+Math.sin(T+n*2)*22*k,y-48*k+((T*24+n*17)%48),3,'#bfe9ff');
  if(i===13)for(let n=0;n<9;n++)mini('Embers',x+Math.sin(T*5+n)*16*k,y-((T*46+n*13)%50),3.5,n%2?'#ff7a1a':'#ffd23f');
  if(i===16)for(let n=0;n<8;n++){const a=T*2+n*TAU/8;mini('Ink',x+Math.cos(a)*24*k,y-22*k+Math.sin(a*2)*16,3.5,'#3b2a8c')}
  if(i===14){g.strokeStyle='#9aa4b5';g.lineWidth=2;for(const d of [-1,1])for(let n=1;n<5;n++){g.beginPath();g.ellipse(x+d*n*6*k,y-22*k+n*4+Math.sin(T*6+n)*2,3.5,2.2,d*.6,0,TAU);g.stroke()}}
  if(i===15){const bx=x-f*18+Math.sin(T*2)*5,by=y-70*k;g.strokeStyle='#777';g.lineWidth=1;line(x-f*4,y-22,bx,by+9);dot(bx,by,8,accent)}
}
// tiny shapes used by auras and kill splashes
function mini(kind,x,y,r,c){
  g.fillStyle=g.strokeStyle=c;g.lineWidth=Math.max(1,r*.45);
  if(kind==='Hearts'){g.beginPath();g.moveTo(x,y+r);g.bezierCurveTo(x-r*2,y-r*.4,x-r*.6,y-r*1.6,x,y-r*.4);g.bezierCurveTo(x+r*.6,y-r*1.6,x+r*2,y-r*.4,x,y+r);g.fill()}
  else if(kind==='Stars'){g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-1.57,q=i%2?r*.5:r*1.3;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill()}
  else if(kind==='Snow'){for(let i=0;i<3;i++){const a=i*1.05;line(x-Math.cos(a)*r,y-Math.sin(a)*r,x+Math.cos(a)*r,y+Math.sin(a)*r)}}
  else if(kind==='Bubbles')circle(x,y,r,false);
  else if(kind==='Leaves'){g.beginPath();g.ellipse(x,y,r*1.4,r*.7,x+T,0,TAU);g.fill()}
  else if(kind==='Coins'){circle(x,y,r);g.strokeStyle='#7a5600';circle(x,y,r*.55,false)}
  else if(kind==='Skulls')skull(x,y,r);
  else if(kind==='Notes'){circle(x,y,r*.7);line(x+r*.6,y,x+r*.6,y-r*2,x+r*1.6,y-r*1.5)}
  else if(kind==='Lightning')line(x-r,y-r,x,y,x-r*.3,y+r*.3,x+r,y+r*1.4);
  else if(kind==='Confetti')g.fillRect(x-r,y-r*.5,r*2,r);
  else circle(x,y,r*.8);
}
const SPLASH_COL={Confetti:null,Snow:'#7cc4ee',Hearts:'#e11d48',Stars:'#e0a800',Embers:'#ff6a1a',Bubbles:'#2b8fd6',Leaves:'#3f9142',Coins:'#e0a800',Skulls:'#f4efe2',Notes:'#8b5cf6',Lightning:'#00a8e8'};
function splash(x,y){const kind=COSMETICS.splash[P.style.splash||0];if(kind==='Ink'||bits.length>360)return;for(let i=0;i<(P.fx?4:2);i++)bits.push({x,y,vx:rnd(-90,90),vy:rnd(-230,-90),life:.8,max:.8,r:rnd(3,5),c:SPLASH_COL[kind]||pick(['#ff2bd6','#00e5ff','#ffd23f','#22c55e']),shape:kind})}
function drawPet(i,x,y,f){
  if(!i)return;const bob=Math.sin(T*5)*3,px=x-f*34,py=y-(i===1||i===8||i===11?0:30+bob);
  g.save();g.translate(px,py);g.scale(f,1);
  const eyes=(ey=-9,c='#0d0b10')=>{g.fillStyle=c;circle(2,ey,1.4);circle(6,ey,1.4)};
  if(i===1){dot(0,-7,7,'#2b2533');dot(5,-13,5,'#2b2533');shape_('#2b2533',1,-16,3,-23,6,-17);shape_('#2b2533',7,-17,11,-22,10,-14);g.strokeStyle='#2b2533';g.lineWidth=2.5;limb(-6,-8,-12,-12+bob,-10,-20+bob);eyes(-13,'#ffd23f')}
  if(i===2){shape_('#fdfdfd',-10,0,12,-4,-2,-4-bob*2.5);shape_('#dbe7ff',-10,0,12,-4,-4,6)}
  if(i===3){g.beginPath();g.arc(0,-6,9,Math.PI,0);g.lineTo(9,6);g.lineTo(4,2);g.lineTo(0,7);g.lineTo(-4,2);g.lineTo(-9,6);g.closePath();solid('#f4f4ff');eyes(-6)}
  if(i===4){dot(0,-6,8,'#ffffff');dot(1,-18,6,'#ffffff');shape_('#ff7a1a',6,-18,13,-16,6,-15);eyes(-20);g.strokeStyle='#d7263d';g.lineWidth=2.5;limb(-5,-12,7,-12)}
  if(i===5){dot(0,-8,10,'#ff7a1a');g.strokeStyle='#3f7a2a';g.lineWidth=3;limb(0,-18,2,-23);eyes(-10)}
  if(i===6){dot(0,-6,7,'#22c55e');dot(8,-13,5,'#22c55e');shape_('#15803d',-3,-10,-16,-18-bob*2,-8,-4);eyes(-14)}
  if(i===7){dot(0,-8,7,'#f4efe2');eyes(-9);mini('Embers',-9,-4,4,'#7df9ff');mini('Embers',-15,-1,2.5,'#7df9ff')}
  if(i===8){dot(0,-6,8,'#4ade80');dot(-3,-13,3,'#4ade80');dot(5,-13,3,'#4ade80');eyes(-13)}
  if(i===9){mini('Stars',0,-8,9,'#ffd23f');eyes(-8)}
  if(i===10){shape_('#2b2533',0,-8,-16,-16-bob*2,-11,-4);shape_('#2b2533',0,-8,16,-16-bob*2,11,-4);dot(0,-8,5,'#2b2533');eyes(-9,'#ff5a5a')}
  if(i===11){dot(0,-7,7,'#f4efe2');dot(5,-14,5,'#f4efe2');g.strokeStyle='#f4efe2';g.lineWidth=3;limb(3,-18,1,-27);limb(7,-18,9,-27);eyes(-15)}
  if(i===12){dot(0,-8,7,'#e11d48');shape_('#e11d48',-6,-13,-5,-20,-1,-14);shape_('#e11d48',6,-13,5,-20,1,-14);eyes(-9,'#ffd23f');mini('Embers',-10,-3,4,'#ff7a1a')}
  if(i===13){dot(-7,-6,6,'#e8f4ff');dot(0,-10,8,'#e8f4ff');dot(8,-6,6,'#e8f4ff');eyes(-8);mini('Snow',-2,5+(T*20%8),2.5,'#4aa8e8')}
  if(i===14){dot(0,-8,9,'#ffffff');dot(3,-8,4.5,'#8b5cf6');dot(4,-8,2,'#0d0b10')}
  g.restore();
}
// weather for the current event, and hats on the enemies in winter
function drawWeather(){
  if(!P.fx)return;const e=currentEvent(),kinds={snow:['Snow','#ffffff'],confetti:['Confetti','#ff2bd6'],hearts:['Hearts','#fb7185'],leaves:['Leaves','#c2702a'],petals:['Leaves','#f9a8d4'],rain:['Ink','#4b5bd6'],embers:['Embers','#ff7a1a'],stars:['Stars','#ffd23f'],bats:['Ink','#2b2533']};
  const [kind,c]=kinds[e.fall];g.globalAlpha=.75;
  for(let i=0;i<22;i++){const sp=e.fall==='rain'?220:26+i%5*9,x=(i*73+Math.sin(T+i)*18+400)%400,y=(e.fall==='embers'?H-((T*sp+i*97)%H):(T*sp+i*97)%H);
    if(kind==='Snow'){g.strokeStyle='#4a78a8';g.globalAlpha=.55;g.lineWidth=2.6;for(let n=0;n<3;n++){const a=n*1.05;line(x-Math.cos(a)*4,y-Math.sin(a)*4,x+Math.cos(a)*4,y+Math.sin(a)*4)}g.globalAlpha=.95}
    mini(kind,x,y,3.5,c)}
  g.globalAlpha=1;
}
