// Techniques (extra move slots), combo finishers, the split-up army and things to do while you play.

// throw n copies of a shape along a path(q,i): q runs 0..1
function flock(shp,n,dur,gap,m,size,path_,{spin=null,rx=22,again=0,done}={}){
  for(let i=0;i<n;i++){const p=prop(dur,o=>{const q=clamp(o.t/dur,0,1),[x,y]=path_(q,i);
      o.a=spin!=null?o.t*spin+i:o.x==null?0:Math.atan2(y-o.y,x-o.x);o.x=x;o.y=y;
      for(const e of living()){const b=e.boss?30:0;if(Math.abs(e.x-x)<rx+b&&Math.abs(e.y-22-y)<rx+10+b&&once(o,e,again?(q*again|0):0))wound(o,e,e.boss?m*.45:m)}
      if(done&&!o.done&&q>.93){o.done=true;done(x,y,o,i)}},
    o=>{if(o.x!=null){shp?shape(shp,o.x,o.y,o.a,size,o.c.col):(blob(o.x,o.y,9*size,INK),dot(o.x,o.y,5*size,o.c.col))}},i*gap);}
}
const ring=(x,y,r,m,o,extra)=>{prop(.45,p=>{const k=ease(Math.min(1,p.t/.3))*r;for(const e of living())if(Math.hypot(e.x-x,(e.y-22-y)*1.3)<k&&once(p,e,0)){wound(p,e,e.boss?m*.45:m);extra&&extra(e)}},p=>{g.globalAlpha=Math.max(0,1-p.t/.45);oval(x,y,ease(Math.min(1,p.t/.3))*r,ease(Math.min(1,p.t/.3))*r*.55,7,p.c.col);g.globalAlpha=1})};
const bolt=(x,y,m,delay=0)=>prop(.28,p=>{if(!p.done){p.done=true;shake=Math.max(shake,4);hit(p,x,y-22,30,40,m)}},p=>{const pts=[x+14,0];for(let k=1;k<6;k++)pts.push(x+(k%2?-13:13)*(1-k/6),y*k/6);pts.push(x,y);ink(pts,5,p.c.col)},delay);
const stun=(e,t)=>held(e,t), heal=f=>{hero.hp=Math.min(maxHp(),hero.hp+maxHp()*f)};
const FL=y=>floors[y], SN=Math.sin, C_=Math.cos, PIE=Math.PI;
const targets=n=>some(n).map(spot);

// ---- five more techniques for every class: [name, recharge, what it says, cast] ----
const TECH={
reaper:[
['Harvest Wheel',5,'A great scythe rolls the length of your line.',o=>{for(const s of [-1,1])flock('scythe',1,1,0,3,2.2,q=>[o.x+s*q*420,o.y-34],{spin:s*16,rx:40})}],
['Tolling Bell',8,'Three skulls drop and ring out.',o=>{for(const [i,[x,y]] of targets(3).entries())flock('skull',1,.5,0,2,2,q=>[x,y-28-(1-q*q)*260],{done:(a,b)=>ring(x,y-20,90,2.4,null,e=>stun(e,.8))})}],
['Black Sickles',7,'Sickles fall slanting across the whole page.',o=>{flock('scythe',12,.8,.07,2,.9,(q,i)=>[(i*67)%440-60+q*130,-30+q*(FL(3)+20)],{spin:12})}],
['Soul Leash',9,'Skulls circle out, then snap back and heal you.',o=>{flock('skull',8,1.5,0,1.8,1,(q,i)=>[o.x+C_(i*PIE/4+q*5)*SN(q*PIE)*190,o.y-26+SN(i*PIE/4+q*5)*SN(q*PIE)*130],{again:2,done:()=>heal(.008)})}],
['Final Harvest',12,'Four scythes reap all four lines at once.',o=>{flock('scythe',4,.9,.12,4,2.6,(q,i)=>[i%2?440-q*480:-40+q*480,FL(i)-30],{spin:20,rx:46})}]],
blood:[
['Shield Comet',5,'Your shield skips across the floor.',o=>{flock('shield',1,1.1,0,2.8,1.8,q=>[o.x+o.d*q*430,o.y-20-Math.abs(SN(q*PIE*4))*90],{spin:10,rx:34,again:4})}],
['Red Rain',7,'Drops of blood hammer down and feed you.',o=>{flock('heart',14,.55,.06,1.7,.9,(q,i)=>[(i*89)%390+5,q*q*FL(i%4)-12],{done:()=>heal(.004)})}],
['Lance Charge',8,'A row of lances charges from behind you.',o=>{flock('spear',4,.75,.05,3,1.4,(q,i)=>[o.d>0?-40+q*480:440-q*480,o.y-10-i*16])}],
['Heart Burst',10,'A blood ring bursts out and mends wounds.',o=>{ring(o.x,o.y-24,200,4,o);heal(.08);flock('heart',10,.7,0,1,1.1,(q,i)=>[o.x+C_(i*PIE/5)*q*200,o.y-24+SN(i*PIE/5)*q*130])}],
['Crimson Cross',11,'Two huge blades cross the page.',o=>{flock('blade',5,.7,.03,2.6,1.6,(q,i)=>[q*440-20,q*FL(3)-i*14]);flock('blade',5,.7,.03,2.6,1.6,(q,i)=>[420-q*440,q*FL(3)-i*14])}]],
bone:[
['Skull Bowling',5,'A giant skull bowls through the ranks.',o=>{flock('skull',1,1.1,0,3.5,2.8,q=>[o.d>0?-30+q*470:430-q*470,o.y-26],{spin:o.d*14,rx:40})}],
['Rib Cage',9,'Bones slam shut around enemies and hold them.',o=>{for(const [x,y] of targets(4))flock('bone',6,.55,0,1.8,1.2,(q,i)=>[x+C_(i*PIE/3)*70*(1-q),y-24+SN(i*PIE/3)*55*(1-q)],{done:()=>ring(x,y-22,45,1.2,o,e=>stun(e,1.4))})}],
['Femur Storm',7,'Spinning bones whirl up and outward.',o=>{flock('bone',14,1.1,.04,1.6,1.1,(q,i)=>[o.x+C_(i*.9+q*7)*q*230,o.y-20-q*(FL(3)-FL(0))+SN(i*.9+q*7)*40],{spin:14})}],
['Call the Ranks',13,'Five fresh soldiers claw out, each with a job.',o=>{for(let i=0;i<5;i++){const f=i%4;spawnAlly('skeleton',60+i*70,f,.9,11);burst(60+i*70,FL(f),o.c,14,220)}}],
['Bone Avalanche',12,'The whole margin caves in with bones.',o=>{flock('bone',18,.6,.05,2.2,1.6,(q,i)=>[(i*131)%390+5,-30+q*q*(FL(i%4)+10)],{spin:9});flock('skull',6,.7,.14,2.6,1.6,(q,i)=>[35+i*65,-40+q*q*(FL(3-i%4)+20)],{spin:6})}]],
samurai:[
['Crescent Step',5,'Three blade waves, high, middle and low.',o=>{flock('blade',3,.55,.08,2.6,1.7,(q,i)=>[o.x+o.d*q*380,o.y-24+(i-1)*q*120])}],
['Falling Petals',7,'Steel petals drift down, cutting twice.',o=>{flock('shard',16,1.4,.05,1.2,1.1,(q,i)=>[(i*73)%380+10+SN(q*9+i)*28,q*FL(3)],{spin:7,again:3})}],
['Moon Draw',8,'One full circle of the sword.',o=>{ring(o.x,o.y-24,170,4.5,o);flock('blade',2,.6,0,2,2,(q,i)=>[o.x+C_(q*TAU+i*PIE)*150,o.y-24+SN(q*TAU+i*PIE)*90])}],
['Seven Cuts',10,'Seven slashes appear where enemies stand.',o=>{targets(7).forEach(([x,y],i)=>flock('blade',1,.3,0,2.4,2,q=>{const a=i*.9;return[x+C_(a)*(q-.5)*110,y-24+SN(a)*(q-.5)*110]},{rx:30}))}],
['Sky Splitter',12,'Great swords fall in a line.',o=>{flock('blade',7,.45,.09,3.5,2.2,(q,i)=>[25+i*58,-60+q*q*(FL(3)+40)],{rx:30,done:(x,y)=>ring(x,y,55,1,o)})}]],
chrono:[
['Second Hand',6,'A clock hand sweeps a full turn.',o=>{flock('blade',6,1,0,2,1.2,(q,i)=>[o.x+C_(q*TAU-PIE/2)*(35+i*34),o.y-26+SN(q*TAU-PIE/2)*(35+i*34)],{again:2})}],
['Rewind Daggers',5,'Daggers fly out and come back.',o=>{flock('blade',5,1,.05,2,.9,(q,i)=>[o.x+o.d*SN(q*PIE)*300,o.y-24+(i-2)*SN(q*PIE*2)*30],{again:2})}],
['Time Bomb',9,'Clocks plant themselves, then burst.',o=>{for(const [x,y] of targets(4))flock('clock',1,.9,0,.5,1.5,q=>[x,y-26-SN(q*PIE*5)*4],{done:()=>ring(x,y-24,80,3.4,o,e=>stun(e,1))})}],
['Hourglass Fall',10,'Sand pours and slows a whole crowd.',o=>{const x=(targets(1)[0]||[200])[0];flock(null,26,.6,.04,.8,.7,(q,i)=>[x+SN(i*7)*q*60,q*FL(3)],{done:(a,b)=>ring(a,b,40,.3,o,e=>stun(e,1.2))})}],
['Tomorrow\'s Army',13,'Your later selves arrive to help.',o=>{for(let i=0;i<4;i++){spawnAlly('clone',i%2?350-i*20:50+i*20,3-i,1,9);burst(200,FL(3-i),o.c,12,240)}}]],
hex:[
['Ricochet Arrow',5,'One arrow bounces line to line.',o=>{flock('arrow',1,1.3,0,3,1.7,q=>[200+SN(q*PIE*5)*180*o.d,o.y-24-q*(FL(3)-FL(0))],{rx:30,again:6})}],
['Thorn Fan',6,'A wide fan of cursed arrows.',o=>{flock('arrow',9,.7,0,2,1,(q,i)=>[o.x+o.d*q*360,o.y-24-q*(i-4)*55-q*q*40])}],
['Rain of Pins',8,'Pins drop and nail enemies down.',o=>{targets(8).forEach(([x,y],i)=>flock('pin',1,.45,0,2,1,q=>[x,y-20-(1-q*q)*230-i*3],{done:()=>ring(x,y-10,32,.6,o,e=>stun(e,1.2))}))}],
['Witch Lantern',10,'A lantern drifts over, cursing all beneath.',o=>{flock('lantern',1,2.4,0,0,1.8,q=>[o.d>0?-20+q*440:420-q*440,o.y-120+SN(q*9)*30]);for(let i=0;i<9;i++){const x=o.d>0?20+i*45:380-i*45;bolt(x,o.y,1.8,.2+i*.22)}}],
['Comet Volley',12,'Glowing shots arc high and crash down.',o=>{targets(8).forEach(([x,y],i)=>flock(null,1,.8,0,3,1.3,q=>[o.x+(x-o.x)*q,o.y-30+(y-22-o.y+30)*q-SN(q*PIE)*(180+i*14)],{done:()=>ring(x,y-22,60,1.6,o)}))}]],
butcher:[
['Chopping Block',5,'A giant cleaver slams down in front.',o=>{const x=o.x+o.d*75;flock('cleaver',1,.4,0,4,3.6,q=>[x,o.y-30-(1-q*q)*220],{rx:50,done:()=>{ring(x,o.y-12,110,2,o);shake=14}})}],
['Sausage Chain',7,'Hooks whip around you in a long chain.',o=>{flock('hook',9,1.2,0,1.6,1,(q,i)=>[o.x+C_(q*9+i*.22)*(24+i*19),o.y-26+SN(q*9+i*.22)*(16+i*9)],{again:3})}],
['Meat Hooks Up',8,'Hooks burst from below and drag enemies in.',o=>{for(const [x,y] of targets(6))flock('hook',1,.6,0,2.4,1.5,q=>[x+(o.x-x)*Math.max(0,q-.5),y+30-SN(Math.min(1,q*2)*PIE/2)*56],{done:()=>{for(const e of living())if(Math.abs(e.x-x)<30&&Math.abs(e.y-y)<8&&!e.boss)e.x+=(o.x+(e.x<o.x?-50:50)-e.x)*.7}})}],
['Saw Blade',9,'A saw rides the floor, turns and returns.',o=>{flock('saw',1,2,0,1.8,1.5,q=>[o.x+o.d*SN(q*PIE*2)*200,o.y-20],{spin:25,rx:34,again:8})}],
['Banquet',11,'Cleavers fly in a ring and you feast.',o=>{flock('cleaver',10,.8,0,2.4,1.3,(q,i)=>[o.x+C_(i*PIE/5)*q*260,o.y-24+SN(i*PIE/5)*q*200],{spin:18});heal(.1)}]],
puppet:[
['Scissor Kiss',5,'Giant scissors snip across the line.',o=>{for(const s of [-1,1])flock('scissors',1,.6,0,3,2.2,q=>[o.x+s*(230-q*230),o.y-30],{rx:40})}],
['Doll Toss',6,'Dolls tumble out and burst.',o=>{targets(5).forEach(([x,y],i)=>flock('doll',1,.75,0,1.5,1.3,q=>[o.x+(x-o.x)*q,o.y-30+(y-24-o.y+30)*q-SN(q*PIE)*120],{spin:12,done:()=>ring(x,y-22,55,2,o)}))}],
['String Cradle',9,'Strings yank enemies up and drop them.',o=>{for(const e of living().slice(0,10)){const x=e.x,y=FL(e.f);flock('pin',1,.7,0,0,.5,q=>[x,y-90-SN(q*PIE)*40],{done:()=>ring(x,y-18,34,2.6,o,q=>stun(q,1.5))})}}],
['Needle Waltz',8,'Needles dance in a figure eight.',o=>{flock('pin',6,1.8,.1,1.4,.9,(q,i)=>[200+SN(q*TAU)*180,o.y-60+SN(q*TAU*2)*80],{again:4,spin:9})}],
['Toy Parade',13,'A troupe marches in from both sides.',o=>{for(let i=0;i<5;i++){spawnAlly('puppet',i%2?384:16,i%4,.9,10);burst(i%2?384:16,FL(i%4),o.c,10,200)}}]],
storm:[
['Spear Toss',4,'Your spear flies and leaves lightning.',o=>{flock('spear',1,.6,0,3,1.8,q=>[o.x+o.d*q*400,o.y-30],{done:(x,y)=>bolt(x,o.y,3)});for(let i=1;i<5;i++)bolt(o.x+o.d*i*70,o.y,1.2,i*.08)}],
['Ball Lightning',8,'Crackling orbs wander the page.',o=>{flock(null,4,2.2,.15,1.1,1.5,(q,i)=>[200+SN(q*5+i*1.7)*180,FL(i)-28+SN(q*13+i)*30],{again:6})}],
['Thunder Stair',7,'Bolts walk down all four lines.',o=>{for(let i=0;i<12;i++)bolt(o.d>0?20+i*33:380-i*33,FL(i%4),2.6,i*.06)}],
['Static Field',9,'A charged ring stuns everyone close.',o=>{for(let k=0;k<3;k++)flock(null,1,.25+k*.2,0,0,.6,()=>[o.x,o.y-24],{done:()=>ring(o.x,o.y-24,110+k*55,1.8,o,e=>stun(e,.8))})}],
['Tempest',13,'The sky empties.',o=>{targets(14).forEach(([x,y],i)=>bolt(x,y,3,i*.09))}]],
mirror:[
['Shard Lance',5,'A spear of glass in both directions.',o=>{for(const s of [-1,1])flock('shard',6,.6,.04,1.6,1.8,(q,i)=>[o.x+s*q*360,o.y-26+SN(i*2)*8],{spin:0})}],
['Hall of Mirrors',9,'Light bounces between two walls.',o=>{flock('shard',4,1.6,.12,1.6,1.5,(q,i)=>[Math.abs(((q*5+i*.5)%2)-1)*380+10,FL(i)-26],{again:5,spin:10})}],
['Glass Garden',8,'Crystals sprout up under enemies.',o=>{for(const [x,y] of targets(7))flock('shard',1,.55,0,2.8,2.6,q=>[x,y+20-SN(q*PIE*.5)*52],{rx:28,done:()=>ring(x,y-20,36,.8,o)})}],
['Returned Gaze',7,'A beam of glass sweeps up like a fan.',o=>{flock('shard',7,.9,0,1.5,1.3,(q,i)=>{const a=o.d>0?.3-q*1.8:PIE-.3+q*1.8;return[o.x+C_(a)*(40+i*42),o.y-26+SN(a)*(40+i*42)]})}],
['Twin Court',13,'Reflections step out on every line.',o=>{for(let i=0;i<4;i++){const x=clamp(W-o.x+(i-1.5)*40,20,380);spawnAlly('clone',x,i,1,9);burst(x,FL(i)-25,'#fff',14,220)}}]],
ink:[
['Ink Comet',5,'A fat drop splashes into a pool.',o=>{for(const [x,y] of targets(3))flock(null,1,.6,0,2,2.4,q=>[x-(1-q)*90,y-18-(1-q)*230],{done:()=>ring(x,y-12,85,2.4,o,e=>stun(e,.5))})}],
['Scribble',6,'A wild line scrawls through the crowd.',o=>{flock(null,14,1.3,.035,1.2,1,(q,i)=>[(o.d>0?q:1-q)*400+SN(q*40)*34,o.y-60+SN(q*23)*70],{again:2})}],
['Paper Flock',8,'Cranes sweep every line.',o=>{flock('crane',8,1.1,.08,2,1.2,(q,i)=>[i%2?430-q*460:-30+q*460,FL(i%4)-28+SN(q*12)*16])}],
['Living Sketch',13,'Beasts leap off the page to hunt.',o=>{for(let i=0;i<4;i++){const x=50+i*100;spawnAlly('beast',x,i,1,9);burst(x,FL(i),INK,16,240)}}],
['Spill',11,'A bottle tips and drowns the floor.',o=>{for(let i=0;i<9;i++)flock(null,2,.5,.3,2,2,(q,k)=>[20+i*45,FL((i+k*2)%4)-10-(1-q*q)*140],{done:(x,y)=>ring(x,y,42,.8,o)})}]],
grave:[
['Shovel Uppercut',4,'A rising arc of dirt and iron.',o=>{flock(null,9,.55,.015,1.9,1.1,(q,i)=>[o.x+o.d*(20+q*(60+i*22)),o.y-10-SN(q*PIE)*(40+i*18)])}],
['Coffin Ram',7,'A coffin slides through everything.',o=>{flock('coffin',1,1,0,4,1.8,q=>[o.d>0?-50+q*500:450-q*500,o.y-18],{rx:46})}],
['Grasping Row',8,'Hands erupt one after another.',o=>{for(let i=0;i<10;i++){const x=o.x+o.d*(40+i*34);flock('hand',1,.4+i*.07,0,2,1.3,q=>[x,o.y+24-SN(q*PIE*.5)*42],{done:()=>ring(x,o.y-14,34,.7,o,e=>stun(e,.9))})}}],
['Wake the Dead',13,'The buried get up and go to work.',o=>{for(let i=0;i<5;i++){const x=40+i*80;spawnAlly('skeleton',x,(i+1)%4,.9,10);burst(x,FL((i+1)%4),'#8a5a30',16,260)}}],
['Headstone Wall',11,'Tombstones march out both ways.',o=>{for(const s of [-1,1])for(let i=0;i<5;i++){const x=o.x+s*(45+i*48);flock('tomb',1,.35+i*.11,0,3,1.3,q=>[x,o.y-22-(1-q*q)*200],{done:()=>ring(x,o.y-12,40,.7,o)})}}]]};

// ---- combo finishers: every fifth basic strike adds one of these ----
const FIN={
reaper:['Reaper\'s Due',o=>flock('skull',3,.6,.05,1.4,.8,(q,i)=>[o.x+o.d*q*200,o.y-26+SN(q*PIE*2+i*2)*40])],
blood:['Red Edge',o=>ring(o.x+o.d*55,o.y-24,75,1.8,o)],
bone:['Knuckle Toss',o=>flock('bone',3,.55,.05,1.4,.9,(q,i)=>[o.x+o.d*q*(130+i*60),o.y-26-SN(q*PIE)*(50+i*20)],{spin:16})],
samurai:['Afterimage',o=>flock('blade',1,.3,0,2.2,1.8,q=>[o.x+o.d*(20+q*230),o.y-24])],
chrono:['Skipped Beat',o=>ring(o.x+o.d*60,o.y-24,65,.9,o,e=>stun(e,1))],
hex:['Split Shot',o=>flock('arrow',3,.5,0,1.3,.9,(q,i)=>[o.x+o.d*q*330,o.y-28+(i-1)*q*60])],
butcher:['Gristle Spin',o=>flock('cleaver',2,.5,0,1.6,.9,(q,i)=>[o.x+C_(q*TAU+i*PIE)*65,o.y-24+SN(q*TAU+i*PIE)*40],{spin:20})],
puppet:['Tug',o=>flock('doll',2,.5,0,1.3,.9,(q,i)=>[o.x+(i?-1:1)*SN(q*PIE)*130,o.y-30],{spin:10})],
storm:['Jolt',o=>{const t=nearest(o.x,o.f).slice(0,3);t.forEach((e,i)=>bolt(e.x,FL(e.f),1.5,i*.07))}],
mirror:['Echo Cut',o=>flock('shard',2,.45,0,1.6,1.3,(q,i)=>[o.x+(i?-1:1)*q*190,o.y-26],{spin:14})],
ink:['Flick',o=>flock(null,5,.5,.03,.9,.7,(q,i)=>[o.x+o.d*q*(100+i*40),o.y-28-SN(q*PIE)*(20+i*14)])],
grave:['Dirt Nap',o=>flock('tomb',1,.35,0,2,1,q=>[o.x+o.d*75,o.y-22-(1-q*q)*130])]};

// ---- move slots: opened by putting points into the skill tree ----
const SLOT_NEED=[6,25,60],TECH_LVL=[1,5,12,22,34];
const slotsOpen=()=>SLOT_NEED.filter(n=>spent()>=n).length;
const techOpen=i=>P.lvl>=TECH_LVL[i];
function loadout(){
  P.loadout=P.loadout||{};const l=(P.loadout[P.cls]||[]).filter(i=>techOpen(i));
  for(let i=0;l.length<slotsOpen()&&i<TECH[P.cls].length;i++)if(techOpen(i)&&!l.includes(i))l.push(i);
  P.loadout[P.cls]=l;return l.slice(0,slotsOpen());
}
const techCds={};let frenzy=0,comboHits=0,tapCombo=0,tapT=0,slotsSeen=null;
const techCd=i=>TECH[P.cls][i][1]/(1+bonus('mcd'))/(frenzy>0?2:1);
function castTech(i){
  if(!P.cls||ult||hero.dead||hero.jump||(techCds[P.cls+i]||0)>0)return;
  techCds[P.cls+i]=techCd(i);count('moves');hero.swing=.4;
  const col=CLS[P.cls].color;CUR={k:(1+bonus('mdmg'))*.8,mute:false,col};
  TECH[P.cls][i][3]({x:hero.x,y:floors[hero.f],f:hero.f,d:hero.face||1,c:col});CUR=null;sfx('move');shake=Math.max(shake,4);
  texts=texts.filter(t=>t.size!==15);text(TECH[P.cls][i][0].toUpperCase(),hero.x,hero.y-92,'',15);
}
function finisher(){
  const col=CLS[P.cls].color;CUR={k:1+bonus('art'),mute:false,col};
  FIN[P.cls][1]({x:hero.x,y:floors[hero.f],f:hero.f,d:hero.face||1,c:col});CUR=null;
}

// ---- crowds: the further you are, the more of them there are ----
const crowdCap=()=>Math.min(48,Math.round(14+Math.min(P.page,300)*.3+Math.min(P.lvl,80)*.15+(run&&run.swarm?8:0)));
// foes line up on each side of the hero; only the front ranks can reach you
function rankFoes(){
  const sides={'-1':[],'1':[]};
  for(const e of living()){e.rank=0;if(!e.boss&&!e.jump&&e.f===hero.f)sides[e.x<hero.x?-1:1].push(e)}
  for(const k in sides)sides[k].sort((a,b)=>Math.abs(a.x-hero.x)-Math.abs(b.x-hero.x)).forEach((e,i)=>e.rank=i);
}

// ---- the army: every soldier has a job and picks its own target ----
const JOBS=['blade','archer','spear','bomber','mage','leaper','guard'];let jobNext=0;
function armyUpdate(dt){
  const all=living();
  minions.forEach((m,n)=>{
    m.life-=dt;m.cd-=dt;m.act=Math.max(0,(m.act||0)-dt);
    if(m.kind==='skeleton'&&!m.job)m.job=m.big?'brute':JOBS[jobNext++%JOBS.length];
    if(m.jump)return doJump(m,dt);
    if(!all.length)return;
    const job=m.job,near=nearest(m.x,m.f);
    let e=m.t&&!m.t.dead&&all.includes(m.t)?m.t:null;
    if(!e){const taken=new Set(minions.map(o=>o!==m&&o.t));const free=near.filter(q=>!taken.has(q));const list=free.length?free:near;
      e=m.t=job==='archer'||job==='mage'?list[Math.min(list.length-1,2+n%5)]:job==='leaper'?list.find(q=>q.f!==m.f)||list[list.length-1]:list[0]}
    if(!e||e.dead){m.t=null;return}
    const dx=e.x-m.x,dist=Math.abs(dx);m.face=Math.sign(dx)||1;
    const far=job==='archer'?150:job==='mage'?120:job==='bomber'?95:job==='spear'?58:36;
    if(e.f!==m.f){if(job==='archer'||job==='mage'){if(m.cd<=0)attack()}else jumpTo(m,job==='leaper'?e.f:m.f+Math.sign(e.f-m.f),job==='leaper'?e.x:m.x+m.face*(20+n*7%40));return}
    if(dist>far){const v=job==='leaper'?190:job==='guard'?95:130;m.x+=m.face*v*dt;m.walk+=dt*v*.13}
    else if(m.cd<=0)attack();
    function attack(){
      m.act=.22;const c=m.c;
      const arrow=(life)=>fx.push({type:'shot',t:0,life,c:'#e8dfb8',x:m.x,y:m.y-26,x2:e.x,y2:e.y-22});
      if(job==='archer'){m.cd=.7;arrow(.14);hurt(e,m.dmg*.9,m.face,c)}
      else if(job==='mage'){m.cd=1.6;fx.push({type:'shot',t:0,life:.25,c:'#8dff9a',x:m.x,y:m.y-48,x2:e.x,y2:e.y-22});burst(e.x,e.y-22,'#8dff9a',10,160);for(const q of near_(e,40))hurt(q,m.dmg,m.face,c);if(!e.boss)e.stun=Math.max(e.stun||0,.7);hurt(e,m.dmg*1.4,m.face,c)}
      else if(job==='bomber'){m.cd=1.8;arrow(.3);burst(e.x,e.y-20,'#ff9a3a',22,240);shake=Math.max(shake,3);for(const q of [...near_(e,60),e])hurt(q,m.dmg*1.6,m.face,c)}
      else if(job==='spear'){m.cd=.9;for(const q of all)if(q.f===m.f&&(q.x-m.x)*m.face>0&&Math.abs(q.x-m.x)<105)hurt(q,m.dmg*1.1,m.face,c);arrow(.1)}
      else if(job==='leaper'){m.cd=.8;hurt(e,m.dmg*1.7,m.face,c);burst(e.x,e.y-22,c,8,140);m.t=null}
      else if(job==='guard'){m.cd=.8;hurt(e,m.dmg*.8,m.face,c);if(!e.boss&&!e.dead){e.x=clamp(e.x+m.face*42,8,W-8);e.stun=Math.max(e.stun||0,.4)}}
      else if(job==='brute'){m.cd=1.2;shake=Math.max(shake,8);burst(e.x,e.y-6,c,20,260);for(const q of [...near_(e,75),e]){if(!q.boss)q.stun=.6;hurt(q,m.dmg,m.face,c)}}
      else{m.cd=.45;hurt(e,m.dmg,m.face,c);if(job==='blade')for(const q of near_(e,26))hurt(q,m.dmg*.6,m.face,c)}
    }
  });
  minions=minions.filter(m=>m.life>0);
}
function jobGear(m,neck){
  const x=m.x,f=m.face,a=m.act>0?m.act/.22:0,j=m.job;g.lineCap='round';
  const st=(c,w)=>{g.strokeStyle=c;g.lineWidth=w};
  if(j==='archer'){st('#8a5a30',2.5);g.beginPath();g.arc(x+f*12,neck+6,11,f>0?-1.2:PIE-1.2,f>0?1.2:PIE+1.2);g.stroke()}
  else if(j==='spear'){st('#8a7a66',2.5);line(x-f*6,neck+9,x+f*(30+a*22),neck+8);dot(x+f*(32+a*22),neck+8,3,m.c)}
  else if(j==='bomber'){dot(x+f*14,neck-6-a*12,6,'#17141b');dot(x+f*17,neck-12-a*12,2,'#ff9a3a')}
  else if(j==='mage'){st('#5a3a22',2.5);line(x+f*13,neck+18,x+f*15,neck-16);dot(x+f*15,neck-18,4+a*4,'#8dff9a');st('#5b3a78',3);line(x-5,neck-12,x,neck-24,x+5,neck-12)}
  else if(j==='leaper'){st(m.c,2.5);line(x+f*10,neck+4,x+f*(22+a*8),neck+12);line(x-f*4,neck+4,x-f*14,neck+12)}
  else if(j==='guard'){g.fillStyle=m.c;g.fillRect(x+f*9-4+f*a*8,neck-4,9,24)}
  else if(j==='brute'){st('#8a7a66',5);line(x+f*12,neck+8,x+f*24,neck-14+a*30);dot(x+f*25,neck-17+a*32,8,m.c)}
  else{st('#eef',2.5);line(x+f*13,neck+6,x+f*(24+a*8),neck-10+a*22)}
}

// ---- things to do while you are here ----
const BOONS=[['Heavy Ink','+80% damage',{dmg:80}],['Fast Hand','+50% attack speed',{spd:50}],['Flowing Script','Moves recharge 60% faster',{mcd:60}],
['Gold Leaf','+150% ink found',{ink:150}],['Big Crowd','Bigger waves, +80% experience',{swarm:80,xp:80}],['Lucky Page','+120% rare finds',{luck:120}],['Armored Spine','Block 40% of damage',{guard:40}],['Showman','+80% move and art damage',{mdmg:80,art:80}]];
const BOON_EVERY=300e3,BOON_LASTS=180e3,RUSH_EVERY=240e3;
let choosing=false,rush=null;
const boonOn=()=>P.boon&&Date.now()<P.boon.end?BOONS[P.boon.i]:null;
function boonStats(t){const b=boonOn();if(b)for(const [k,v] of Object.entries(b[2]))t[k]=(t[k]||0)+v}
function pickBoon(){
  if(choosing)return;choosing=true;const box=$('boons'),set_=new Set();while(set_.size<3)set_.add(Math.random()*BOONS.length|0);
  box.replaceChildren(el('b',null,'Choose one gift (3 minutes)'),...[...set_].map(i=>btn(BOONS[i][0]+': '+BOONS[i][1],()=>{P.boon={i,end:Date.now()+BOON_LASTS};P.boonAt=Date.now()+BOON_EVERY;choosing=false;box.hidden=true;dirtyStats();count('boons');burst(hero.x,hero.y-30,'#ffcc33',40,260);sfx('level');save()},'card')),btn('Later',()=>{choosing=false;box.hidden=true}));box.hidden=false;
}
function startRush(){
  if(rush||boss||run||hero.dead)return;rush={t:25,got:0,spawn:0,gold:[]};P.rushAt=Date.now()+RUSH_EVERY;toast('INK RUSH! Tap the gold blots!');sfx('boss');flash=.4;save();
}
function rushUpdate(dt){
  if(!rush)return;if(boss||run){rush=null;return}rush.t-=dt;rush.spawn-=dt;
  if(rush.spawn<=0){rush.spawn=.75;const side=Math.random()<.5?-1:1,f=Math.random()*4|0;rush.gold.push({x:side<0?-20:W+20,f,vx:-side*rnd(55,105),t:0});for(let i=0;i<3;i++)spawn()}
  for(const o of rush.gold){o.t+=dt;o.x+=o.vx*dt;o.y=floors[o.f]-55+Math.sin(o.t*5)*18}
  rush.gold=rush.gold.filter(o=>o.x>-30&&o.x<W+30);
  if(rush.t<=0){const n=rush.got,ink=Math.round((40+P.page*6)*(1+n)*(1+bonus('ink')));P.ink+=ink;if(n>=8)addFrag('Rush champion!');if(n>=15)P.sealed++;toast('Ink Rush over: '+n+' gold tapped, +'+ink+' ink'+(n>=15?', +1 envelope':''));rush=null;save()}
}
function comboTap(){tapCombo++;tapT=2.5;if(tapCombo>=15){tapCombo=0;frenzy=10;flash=.6;shake=12;sfx('level');toast('FRENZY! Double speed for 10 seconds')}}
function strikeFx(x,y){burst(x,y,'#fff',10,200);fx.push({type:'shot',t:0,life:.16,c:'#ffcc33',x:x+30,y:y-200,x2:x,y2:y})}
function tapFoe(x,y){
  const o=rush&&rush.gold.find(o=>Math.hypot(x-o.x,y-o.y)<34);
  if(o){rush.got++;rush.gold=rush.gold.filter(q=>q!==o);sfx('loot');burst(o.x,o.y,'#ffcc33',26,240);strikeFx(o.x,o.y);for(const e of living())if(!e.boss&&Math.hypot(e.x-o.x,e.y-22-o.y)<90)hurt(e,dmg()*6,1);comboTap();return true}
  const e=living().filter(e=>!e.boss&&Math.hypot(x-e.x,y-e.y+22)<34).sort((a,b)=>Math.hypot(x-a.x,y-a.y+22)-Math.hypot(x-b.x,y-b.y+22))[0];
  if(!e)return false;
  for(const q of near_(e,40))hurt(q,dmg()*2,1);hurt(e,dmg()*5,1);strikeFx(x,y);comboTap();return true;
}
function arsenalTick(dt){
  frenzy=Math.max(0,frenzy-dt);tapT-=dt;if(tapT<=0)tapCombo=0;
  for(const k in techCds)techCds[k]=Math.max(0,techCds[k]-dt);
  rushUpdate(dt);
  if(P.auto&&!ult&&!hero.jump&&!hero.dead&&living().length>=2){const l=loadout();for(const i of l)if(!(techCds[P.cls+i]>0)){if(arsenalTick.gap>0)break;castTech(i);arsenalTick.gap=.9;break}}
  arsenalTick.gap=(arsenalTick.gap||0)-dt;
}

// ---- screen: move buttons, gift and rush buttons, the loadout page ----
const baseMakeMoves=makeMoves;
makeMoves=function(){
  baseMakeMoves();const c=CLS[P.cls],l=loadout();
  for(const i of l){const b=el('button','move tech');b.dataset.i=i;b.style.setProperty('--c',c.color);b.append(el('i'),el('span',null,TECH[P.cls][i][0]));b.onpointerdown=()=>castTech(i);b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();castTech(i)}};$('moves').append(b)}
  $('moves').classList.toggle('many',$('moves').children.length>3);
  makeMoves.sig=P.cls+l.join()+(pact()||'');
};
const baseHud=hud;
hud=function(){
  if(!P.cls)return;
  const n=slotsOpen();if(slotsSeen===null||slotsSeen.cls!==P.cls)slotsSeen={cls:P.cls,n};else if(n>slotsSeen.n){toast('New move slot opened!');slotsSeen.n=n}
  if(makeMoves.sig!==P.cls+loadout().join()+(pact()||''))makeMoves();
  baseHud();
  const kids=[...$('moves').children];
  for(const b of kids)if(b.dataset.i!=null){const i=+b.dataset.i,v=1-(techCds[P.cls+i]||0)/techCd(i);b.firstChild.style.width=(v>=1?0:v*100)+'%';b.classList.toggle('ready',v>=1)}
  const now=Date.now(),busy=!!(boss||run),gift=$('giftbtn'),rb=$('rushbtn'),b=boonOn();
  gift.hidden=busy||choosing||now<(P.boonAt||0);
  rb.hidden=busy||(!rush&&now<(P.rushAt||0));set('rushbtn',rush?'Rush '+Math.ceil(rush.t)+'s · '+rush.got+' gold':'Ink Rush!');
  set('buffs',[frenzy>0?'FRENZY '+Math.ceil(frenzy)+'s':tapCombo>2?'Tap combo '+tapCombo+'/15':'',b?b[0]+' '+Math.ceil((P.boon.end-now)/1000)+'s':''].filter(Boolean).join(' · '));
};
$('giftbtn').onclick=pickBoon;$('rushbtn').onclick=startRush;
// coming back to the game always has something waiting
const baseWelcome=welcome;
welcome=function(){const away=Date.now()-P.t>60e3;baseWelcome();if(away){P.boonAt=0;P.rushAt=0}};
SHEETS.loadout=function(box){
  const l=loadout(),n=slotsOpen(),next=SLOT_NEED[n];
  box.append(card(el('b',null,'Move slots: '+n+' of 3 extra open'),el('br'),el('small',null,(next?'Put '+(next-spent())+' more skill points into the tree to open another. ':'Every slot is open. ')+'Tap a move to equip or remove it. Finisher: '+FIN[P.cls][0]+' lands on every fifth basic strike.')));
  TECH[P.cls].forEach(([name,cd,say],i)=>{const on=l.includes(i),open_=techOpen(i);
    const b=btn((on?'✔ ':'')+name+' · '+(open_?say+' ('+cd+'s)':'unlocks at level '+TECH_LVL[i]),()=>{let a=loadout();if(on)a=a.filter(x=>x!==i).concat([0,1,2,3,4].filter(x=>x!==i&&!a.includes(x)&&techOpen(x)).slice(0,1));else{if(!n)return toast('Spend '+(SLOT_NEED[0]-spent())+' more skill points to open a slot');a=[...a.slice(0,n-1),i]}P.loadout[P.cls]=a;makeMoves();act()},on?'on':'card');b.disabled=!open_;box.append(b)});
};
GROUPS.hero.splice(1,0,['loadout','Moves']);
const baseDraw=draw;
draw=function(){
  baseDraw();if(!rush)return;
  for(const o of rush.gold){dot(o.x,o.y,21,'rgba(255,204,51,.4)');blob(o.x,o.y,12,'#ffcc33');dot(o.x-4,o.y-4,3.5,'#fff')}
};
