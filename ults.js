// Twelve ultimates, one per class. Each is its own scene.
let ULT_NOW=null;
function ultProp(life,upd,drw){const o=prop(life,upd,drw);o.top=true;return o}
const hurtAll=(o,m)=>{for(const e of living())wound(o,e,m)};
const beats=(o,first,gap,n,fn)=>{const k=Math.min(n,Math.floor((o.t-first)/gap)+1);while((o.n||0)<k){o.n=(o.n||0)+1;fn(o.n-1)}};
const ULT={
reaper(){ // a giant scythe mows the page floor by floor
  ultProp(3,o=>beats(o,.7,.45,4,i=>{hurtAll(o,4.5);shake=16;flash=.5}),o=>{
    at_(330,120,Math.sin(o.t*.9)*.15,1,()=>{blob(0,0,62,'#0b1410');poly([-78,30,-60,-80,0,-104,60,-80,78,30,40,0,-40,0],'#0b1410');for(const s of [-1,1])dot(s*22,-4,9,o.c.col)});
    const i=Math.floor((o.t-.7)/.45),q=((o.t-.7)%.45)/.45;if(i>=0&&i<4){const s=i%2?-1:1,y=floors[i]-24;at_(200+s*(q*520-260),y,s*(q*4-2),6,()=>ART.scythe(o.c.col));ink([0,y,400,y],4,o.c.col)}})},
blood(){ // a cathedral of swords falls point first
  const xs=[40,200,360,120,280];ultProp(3,o=>beats(o,.5,.32,5,i=>{shake=15;hit(o,xs[i],H/2,75,H,9,i);if(i===4){hurtAll(o,9);flash=1}hero.hp=maxHp()}),o=>{
    xs.forEach((x,i)=>{const t=o.t-(.5+i*.32)+.28;if(t<0)return;const k=Math.min(1,t/.28),y=-260+(floors[3]+200)*k*k;g.globalAlpha=Math.min(1,(3-o.t)*2);poly([x-20,y-190,x+20,y-190,x+17,y+20,x,y+62,x-17,y+20],o.c.col);ink([x,y-180,x,y+30],5,'#ffd0d4');ink([x-48,y-192,x+48,y-192],13,'#c9a24a');ink([x,y-196,x,y-245],9,'#4a1018');blob(x,y-252,11,'#c9a24a');g.globalAlpha=1;if(k>=1)oval(x,floors[3],(t-.28)*190,(t-.28)*36,6,o.c.col)})})},
bone(){ // a colossal skull rises and bites the page
  ultProp(3.1,(o,dt)=>{if(o.t<1.6)for(const e of living()){drag(e,200,floors[2],dt*.9);held(e,.2)}beats(o,1.7,.4,3,()=>{hurtAll(o,6);shake=20;flash=.45})},o=>{
    const rise=ease(Math.min(1,o.t/1.1)),chomp=o.t>1.6?Math.abs(Math.sin((o.t-1.7)*7.8))*70:20+rise*60,y=H+200-rise*(H*.55+200);g.globalAlpha=Math.min(1,(3.1-o.t)*2.5);
    blob(200,y,150,o.c.col);for(const s of [-1,1]){blob(200+s*56,y+6,40,'#100c08');dot(200+s*56,y+10,12,'#ff5a2a')}poly([188,y+56,200,y+34,212,y+56],'#100c08');
    for(let i=0;i<8;i++){const x=95+i*30;poly([x,y+100,x+24,y+100,x+12,y+132],'#fffbe8');poly([x,y+150+chomp,x+24,y+150+chomp,x+12,y+118+chomp],'#fffbe8')}poly([90,y+150+chomp,310,y+150+chomp,270,y+205+chomp,130,y+205+chomp],o.c.col);
    for(const s of [-1,1])for(let j=0;j<5;j++)ink([200+s*(150+j*4),y+40+j*26,200+s*(230+Math.sin(o.t*6+j)*14),y+10+j*40],12,o.c.col);g.globalAlpha=1})},
samurai(){ // the world goes white, a single ensō is drawn, everything falls in half
  ultProp(3,o=>{if(o.t<2)for(const e of living())held(e,.2);beats(o,2.05,1,1,()=>{hurtAll(o,19);shake=24;flash=1})},o=>{
    const fade=Math.min(1,o.t*4,(3-o.t)*3);g.globalAlpha=fade*.94;g.fillStyle='#f6f3ea';g.fillRect(0,0,400,H);g.globalAlpha=fade;
    for(const e of living())figure(e.x,e.y,e.face,0,false,'#222',1);arc(200,H*.42,135,-1.9,-1.9+ease(Math.min(1,o.t/1.5))*5.9,26,'#14101c');arc(200,H*.42,112,-1.6,-1.6+ease(Math.min(1,o.t/1.6))*4,5,o.c.col);
    figure(200,H*.42+40,1,0,false,'#14101c',2.6,'lunge');if(o.t>2.05){const d=(o.t-2.05)*60;g.lineWidth=1;ink([-20,H*.42+60+d,420,H*.42-70+d],7,o.c.col);ink([-20,H*.42+60-d,420,H*.42-70-d],3,'#c0102f')}g.globalAlpha=1})},
chrono(){ // time shatters into hourglasses that all run out together
  ultProp(3.1,o=>{stopT=Math.max(stopT,.2);beats(o,.3,.13,14,i=>{const [x,y]=spot(some(14)[i]);(o.p=o.p||[]).push([x,y])});beats2(o)},o=>{
    g.globalAlpha=.35;for(let i=0;i<9;i++)arc(200,H/2,30+i*42,o.t*(i%2?-2:2)+i,o.t*(i%2?-2:2)+i+4.2,4,o.c.col);g.globalAlpha=1;
    (o.p||[]).forEach(([x,y],i)=>{if(o.t>2.4){oval(x,y-24,(o.t-2.4)*190,(o.t-2.4)*150,5,o.c.col);return}at_(x,y-30,o.t>2?Math.sin(o.t*50)*.2:0,1,()=>{poly([-16,-24,16,-24,3,0,16,24,-16,24,-3,0],'#fdf6e3');const q=clamp((o.t-.4)/1.9,0,1);poly([-12*(1-q),-18*(1-q)-2,12*(1-q),-18*(1-q)-2,0,-2],o.c.col);poly([-13*q,22,13*q,22,0,22-18*q],o.c.col);ink([-19,-25,19,-25],4,o.c.col);ink([-19,25,19,25],4,o.c.col)})})});
  function beats2(o){if(o.t>2.4&&!o.boom){o.boom=true;hurtAll(o,18);shake=22;flash=1}}},
hex(){ // a witch moon opens its eye and curses rain
  ultProp(3,o=>beats(o,.9,.28,7,i=>{hurtAll(o,2.6);shake=9;for(const e of living())if(!e.boss)held(e,.25)}),o=>{
    const k=Math.min(1,o.t*2),open_=clamp((o.t-.5)*3,0,1)*Math.min(1,(3-o.t)*3);blob(200,H*.2,92*k,'#1c2b0e');arc(200,H*.2,100*k,0,TAU,5,o.c.col);
    at_(200,H*.2,0,1,()=>{g.scale(1,open_*.6+.02);blob(0,0,70,'#efffd0');blob(Math.sin(o.t*5)*22,0,38,o.c.col);g.fillStyle=INK;g.beginPath();g.ellipse(Math.sin(o.t*5)*22,0,8,34,0,0,TAU);g.fill()});
    if(o.t>.9)for(const e of living()){ink([200,H*.2,e.x,e.y-24],1.5,o.c.col);const s=14+Math.sin(o.t*20)*3;at_(e.x,e.y-28,o.t*4,1,()=>{const p=[];for(let i=0;i<6;i++){const a=i*TAU*2/5;p.push(Math.cos(a)*s*1.5,Math.sin(a)*s*1.5)}ink(p,2.5,o.c.col)})}})},
butcher(){ // grows huge and chops the page into pieces
  const cuts=[[0,.55,400,.72],[400,.3,0,.6],[60,0,330,1],[0,.9,400,.4],[350,0,40,1]];
  ultProp(3,o=>beats(o,.55,.36,5,i=>{const [x1,y1,x2,y2]=cuts[i];hitSeg(o,x1,y1*H,x2,y2*H,85,7,i);hurtAll(o,2.5);shake=22;flash=.55}),o=>{
    cuts.forEach(([x1,y1,x2,y2],i)=>{const t=o.t-(.55+i*.36);if(t<0)return;const w=Math.max(2,30-t*40);ink([x1,y1*H,x2,y2*H],w,o.c.col);ink([x1,y1*H,x2,y2*H],w*.35,'#fff')});
    const i=Math.floor((o.t-.35)/.36),q=((o.t-.35)%.36)/.36;at_(200,H*.62,0,1,()=>figure(0,0,i%2?1:-1,0,false,'#3a0f08',6,'lunge'));at_(200+(i%2?-70:70),H*.3+q*q*H*.3,(i%2?-1:1)*(q*3-1.2),6,()=>ART.cleaver(o.c.col))})},
puppet(){ // the stage: every enemy hauled up, spun into a ball and dropped
  ultProp(3.1,(o,dt)=>{const l=living();l.forEach((e,i)=>{if(e.boss)return;held(e,.2);if(o.t<2.2){const a=i*TAU/l.length+o.t*4,r=Math.max(20,160*(1-o.t/2.2));drag(e,200+Math.cos(a)*r,H*.45+Math.sin(a)*r*.6,dt*7)}else{e.y+=(floors[e.f]-e.y)*Math.min(1,dt*16)}});beats(o,.6,.4,4,()=>hurtAll(o,1.5));if(o.t>2.4&&!o.boom){o.boom=true;for(const e of living()){if(!e.boss)e.y=floors[e.f];wound(o,e,13)}shake=24;flash=.8}},o=>{
    const k=Math.min(1,o.t*2,(3.1-o.t)*3);for(const s of [-1,1]){const x=200+s*110+Math.sin(o.t*5)*20*s,y=-60+k*140;shape('hand',x,y,Math.PI+s*.2,4,o.c.col);for(const e of living())if(Math.sign(e.x-200||1)===s)ink([x,y+50,e.x,e.y-30],1,'#fff')}
    if(o.t<2.3){arc(200,H*.45,Math.max(24,170*(1-o.t/2.2)),o.t*9,o.t*9+5,3,o.c.col)}else oval(200,H*.45,(o.t-2.3)*520,(o.t-2.3)*320,9,o.c.col)})},
storm(){ // a thunder god's fist and a full sky of bolts
  ultProp(3,o=>{beats(o,.5,.14,12,i=>{const x=25+(i*167)%350;hit(o,x,H/2,60,H,4,i);(o.b=o.b||[]).push([x,o.t]);shake=12;flash=.28});if(o.t>2.3&&!o.boom){o.boom=true;hurtAll(o,11);shake=26;flash=1}},o=>{
    for(let i=0;i<10;i++)blob(i*45,30+Math.sin(i*3+o.t*4)*12,44,'#1d2740');for(const [x,t] of o.b||[]){const a=o.t-t;if(a>.25)continue;const p=[x,40];for(let k=1;k<9;k++)p.push(x+rnd(-24,24),40+k*(floors[3]-40)/8);ink(p,11*(1-a*4)+2,o.c.col);ink(p,3,'#fff')}
    if(o.t>2){const k=Math.min(1,(o.t-2)/.3),y=-200+(floors[2]+200)*k*k;g.globalAlpha=Math.min(1,(3-o.t)*3);ink([200,-300,200,y-60],70,o.c.col);for(let j=-2;j<=2;j++)blob(200+j*36,y-20,23,o.c.col);ink([140,y-70,260,y-70],48,o.c.col);g.globalAlpha=1;if(k>=1)oval(200,floors[3],(o.t-2.3)*600,(o.t-2.3)*90,8,'#fff')}})},
mirror(){ // the screen becomes six mirrors, each with a knight that strikes
  ultProp(3,o=>beats(o,.6,.3,6,i=>{hit(o,i%3*133+67,(i<3?.3:.72)*H,90,H*.25,8,i);hurtAll(o,2);shake=14;flash=.4}),o=>{
    const fade=Math.min(1,o.t*3,(3-o.t)*3);for(let i=0;i<6;i++){const x=(i%3)*133,y=i<3?H*.1:H*.52,t=o.t-(.6+i*.3);g.globalAlpha=fade*.82;g.fillStyle=i%2?'#d7faff':'#bfeaf5';g.fillRect(x+5,y,123,H*.38);g.globalAlpha=fade;ink([x+5,y,x+128,y,x+128,y+H*.38,x+5,y+H*.38,x+5,y],4,o.c.col);
      figure(x+66,y+H*.3,i%2?-1:1,0,false,'#123a44',2.6,t>0?'lunge':null);if(t>0&&t<.5){ink([x+15,y+H*.34,x+120,y+20],9*(1-t*2)+1,'#fff')}if(t>.5){ink([x+30,y+10,x+70,y+H*.19,x+52,y+H*.37],2,'#123a44');ink([x+70,y+H*.19,x+122,y+H*.24],2,'#123a44')}}g.globalAlpha=1})},
ink(){ // the inkwell tips and the whole page drowns, then a leviathan surfaces
  ultProp(3.1,o=>{const lv=H-(H*.88)*Math.sin(clamp(o.t/3,0,1)*Math.PI);for(const e of living())if(e.y>lv)held(e,.2);beats(o,.7,.35,6,()=>{hurtAll(o,3);shake=10});if(o.t>2.1&&!o.boom){o.boom=true;hurtAll(o,7);flash=.6;shake=22}},o=>{
    const lv=H-(H*.88)*Math.sin(clamp(o.t/3,0,1)*Math.PI);g.fillStyle='rgba(10,8,34,.9)';g.beginPath();g.moveTo(0,H);for(let x=0;x<=400;x+=16)g.lineTo(x,lv+Math.sin(x*.045+o.t*7)*14);g.lineTo(400,H);g.fill();
    for(let i=0;i<14;i++)dot((i*97)%400,lv+30+((i*131-o.t*90)%300+300)%300,3+i%4,o.c.col);
    const q=clamp((o.t-1.3)/1.3,0,1);if(q>0&&q<1){const y=lv+120-Math.sin(q*Math.PI)*330,x=60+q*280;for(let i=14;i>=0;i--){const p=q-i*.025;blob(60+p*280,lv+120-Math.sin(clamp(p,0,1)*Math.PI)*330,46-i*2.4,'#181334')}blob(x+14,y-12,8,o.c.col);ink([x+20,y+12,x+60,y-2,x+30,y+30],6,o.c.col)}})},
grave(){ // night falls, a graveyard rises, the dead drag everyone under
  ultProp(3.1,(o,dt)=>{for(const e of living()){if(o.t>.8&&o.t<2.3){held(e,.2);if(!e.boss)e.y+=dt*22}}beats(o,.9,.3,5,()=>{hurtAll(o,2.6);shake=11});if(o.t>2.4&&!o.boom){o.boom=true;for(const e of living()){if(!e.boss)e.y=floors[e.f];wound(o,e,6)}shake=22;flash=.55}},o=>{
    const fade=Math.min(1,o.t*3,(3.1-o.t)*3);g.globalAlpha=fade*.55;g.fillStyle='#0a1428';g.fillRect(0,0,400,H);g.globalAlpha=fade;blob(320,90,44,'#fdf2c0');blob(302,78,38,'#1a2438');
    const k=ease(clamp((o.t-.2)/.7,0,1));for(let f=0;f<4;f++){for(let x=30+(f%2)*35;x<400;x+=94)shape('tomb',x,floors[f]-22*k+26*(1-k),Math.sin(x)*.12,1.1,o.c.col);if(o.t>.8)for(let x=60;x<400;x+=70)shape('hand',x+(f*23)%40,floors[f]-14-Math.abs(Math.sin(o.t*8+x+f))*22,Math.sin(o.t*6+x)*.4,1.2,'#8fd0a0')}g.globalAlpha=1})}};
function startUlt(cls,scale){
  if(ult)return;count('ults');sfx('ult');const pw=power(2),c=pw.gold?'#ffcc33':cls.color;
  ult={cls,t:0,c,echo:pw.echo&&scale===1};
  CUR={k:scale*pw.dmg*(1+bonus('mdmg')),mute:false,col:c};ULT[cls.id]();CUR=null;
}
function updateUlt(dt){const u=ult;u.t+=dt;if(u.t>3.1){ult=null;if(u.echo)startUlt(u.cls,.4)}}
function drawUlt(){
  const u=ult,dim=clamp(u.t/.3,0,1)*clamp((3.1-u.t)/.5,0,1);g.fillStyle='rgba(10,6,16,'+dim*.6+')';g.fillRect(-20,-20,W+40,H+40);
  for(const o of shots)if(o.top&&o.t>=0){g.save();g.lineCap='round';o.drw(o);g.restore()}
  if(u.t>.15&&u.t<1.7){const a=clamp((u.t-.15)/.2,0,1);g.globalAlpha=a*clamp((1.7-u.t)/.3,0,1);words(u.cls.moves[2].name.toUpperCase(),W/2,H*.9,30+(1-a)*40,'#fff','#17141b');g.globalAlpha=1}
}
