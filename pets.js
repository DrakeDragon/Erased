// Stick-figure pets: a choosing ceremony, a companion that fights, four attacks each, levels and its own tree.
const PET_CAP=250, PET_LEVEL=10, PET_STAGES=[[1,'Young'],[10,'Grown'],[25,'Fierce'],[50,'Ancient'],[100,'Mythic']], PET_ADOPT=3;
// attack: [name, unlock pet level, damage, what it does, cast]
const PA=(n,l,say,cast)=>({n,l,say,cast});
const petAhead=(o,d)=>o.x+o.d*d;
const burstAt=(x,y,c,n=14)=>burst(x,y,c,n,220);
const PETS=[
{id:'hound',name:'Scrap Hound',color:'#ff9d3a',kind:'beast',blurb:'Loyal, loud and always first into the pile.',perk:['ink',20,'ink found'],attacks:[
 PA('Pounce',1,'Slams down on the closest enemy.',o=>{for(const [x,y] of targets(1))ring(x,y-18,55,2.2,o,e=>stun(e,.7))}),
 PA('Howl',5,'A ring of sound that stuns a crowd.',o=>ring(o.x,o.y-24,130,1.4,o,e=>stun(e,1.3))),
 PA('Bone Fetch',12,'Hurls a bone that flies out and returns.',o=>flock('bone',1,1,0,2.4,2,q=>[petAhead(o,SN(q*PIE)*300),o.y-26],{spin:18,again:2})),
 PA('Pack Run',20,'Ghost hounds charge every line.',o=>flock('skull',4,.9,.1,2.4,1.3,(q,i)=>[i%2?440-q*480:-40+q*480,FL(i)-20],{rx:34}))]},
{id:'cat',name:'Alley Cat',color:'#ff5fa8',kind:'cat',blurb:'Ignores you. Never misses.',perk:['crit',6,'crit chance'],attacks:[
 PA('Claw Rake',1,'Three quick scratches.',o=>flock('blade',3,.3,.06,1.2,.9,(q,i)=>[petAhead(o,20+q*90),o.y-44+q*40+i*9],{rx:28})),
 PA('Yarn Roll',5,'A great ball of yarn bowls through.',o=>flock(null,1,1.1,0,2.6,2.6,q=>[petAhead(o,q*420),o.y-20-Math.abs(SN(q*PIE*3))*24],{rx:34})),
 PA('Nine Lives',12,'Nine pounces on nine enemies.',o=>targets(9).forEach(([x,y],i)=>flock('pin',1,.25+i*.05,0,1.4,1,q=>[x,y-22-(1-q)*60]))),
 PA('Midnight Hiss',20,'Shards burst out in every direction.',o=>flock('shard',12,.7,0,1.8,1.3,(q,i)=>[o.x+C_(i*PIE/6)*q*240,o.y-24+SN(i*PIE/6)*q*180],{spin:12}))]},
{id:'drake',name:'Paper Drake',color:'#ff4438',kind:'drake',blurb:'Small dragon. Large opinions about fire.',perk:['dmg',15,'damage'],attacks:[
 PA('Ember Breath',1,'A short cone of flame.',o=>flock(null,9,.5,.025,.55,.8,(q,i)=>[petAhead(o,20+q*140),o.y-26+(i%3-1)*q*40])),
 PA('Fireball',5,'A fireball that bursts on impact.',o=>flock(null,1,.55,0,1,2.4,q=>[petAhead(o,q*220),o.y-28],{done:(x,y)=>{ring(x,y,85,2.6,o);burstAt(x,y,'#ff7a1a',30)}})),
 PA('Wing Gale',12,'Wind that throws enemies back.',o=>ring(o.x,o.y-24,150,1.8,o,e=>{if(!e.boss)e.x=clamp(e.x+Math.sign(e.x-o.x)*70,8,W-8)})),
 PA('Sky Fire',20,'Flame rains across the page.',o=>flock(null,14,.6,.06,1.6,1.3,(q,i)=>[(i*97)%390+5,-20+q*q*(FL(i%4)+8)],{done:(x,y)=>ring(x,y,45,.7,o)}))]},
{id:'owl',name:'Margin Owl',color:'#8b7bff',kind:'bird',blurb:'Has read ahead. Will not say how it ends.',perk:['xp',20,'experience'],attacks:[
 PA('Talon Dive',1,'Drops from above onto two enemies.',o=>targets(2).forEach(([x,y])=>flock('pin',1,.4,0,2.2,1.4,q=>[x+(1-q)*40,y-22-(1-q)*170]))),
 PA('Feather Fan',5,'Sharp feathers spread forward.',o=>flock('shard',7,.7,0,1.5,1.1,(q,i)=>[petAhead(o,q*330),o.y-30+q*(i-3)*50])),
 PA('Wise Hoot',12,'Freezes everything nearby in thought.',o=>ring(o.x,o.y-24,190,1,o,e=>stun(e,2))),
 PA('Page Storm',20,'Paper birds sweep all four lines.',o=>flock('crane',8,1.1,.07,2,1.3,(q,i)=>[i%2?430-q*460:-30+q*460,FL(i%4)-28+SN(q*11)*16]))]},
{id:'spider',name:'Thread Spider',color:'#2fd6b0',kind:'spider',blurb:'Eight legs, one grudge.',perk:['luck',25,'rare finds'],attacks:[
 PA('Fang',1,'A venom bite on the nearest.',o=>{for(const [x,y] of targets(1))flock('pin',2,.3,.06,1.8,1,(q,i)=>[x+(i?-1:1)*(1-q)*30,y-22])}),
 PA('Web Snare',5,'Webs that hold enemies still.',o=>targets(5).forEach(([x,y])=>ring(x,y-20,42,.7,o,e=>stun(e,2.2)))),
 PA('Silk Lash',12,'A whipping thread along the line.',o=>{for(const s of [-1,1])flock(null,8,.55,.025,1.3,.8,(q,i)=>[o.x+s*q*260,o.y-24+SN(q*14+i)*14])}),
 PA('Brood',20,'Little ones drop on everything.',o=>targets(10).forEach(([x,y],i)=>flock('skull',1,.5+i*.05,0,2,.8,q=>[x,y-18-(1-q*q)*260])))]},
{id:'tortoise',name:'Ink Tortoise',color:'#57c84d',kind:'tortoise',blurb:'Slow to anger. Slow to everything.',perk:['guard',12,'damage blocked'],attacks:[
 PA('Shell Bash',1,'A heavy shove that knocks back.',o=>{ring(petAhead(o,40),o.y-20,60,2,o,e=>{if(!e.boss)e.x=clamp(e.x+o.d*50,8,W-8)})}),
 PA('Shell Spin',5,'Becomes a spinning disc.',o=>flock('saw',1,1.6,0,2,1.6,q=>[o.x+o.d*SN(q*PIE*2)*190,o.y-18],{spin:24,again:6,rx:34})),
 PA('Old Calm',12,'Heals your fighter and pushes the crowd away.',o=>{heal(.12);ring(hero.x,hero.y-24,120,1,o,e=>stun(e,1))}),
 PA('Quake',20,'The whole page jumps.',o=>{shake=14;for(let f=0;f<4;f++)for(let i=0;i<5;i++)flock(null,1,.25+f*.08,0,1.6,1.6,()=>[40+i*80,FL(f)-12],{rx:42})})]},
{id:'toad',name:'Blot Toad',color:'#c6e033',kind:'toad',blurb:'Eats what it likes. It likes everything.',perk:['offline',25,'progress while away'],attacks:[
 PA('Tongue',1,'Yanks an enemy close.',o=>{for(const [x,y] of targets(2))flock(null,6,.35,.02,.5,.6,(q,i)=>[o.x+(x-o.x)*SN(q*PIE)*(1-i*.14),o.y-22+(y-o.y)*SN(q*PIE)])}),
 PA('Belly Flop',5,'Leaps and lands with a shock.',o=>flock(null,1,.55,0,0,.4,q=>[o.x,o.y-24-SN(q*PIE)*90],{done:()=>{ring(o.x,o.y-12,115,2.4,o,e=>stun(e,.8));shake=10}})),
 PA('Sour Bubbles',12,'Drifting bubbles that pop.',o=>flock(null,8,1.4,.08,1.1,1.2,(q,i)=>[petAhead(o,q*(90+i*34)),o.y-20-q*60+SN(q*12+i)*14],{done:(x,y)=>ring(x,y,38,.9,o)})),
 PA('Swallow The Sky',20,'Frogs fall like rain.',o=>flock('skull',10,.65,.08,2.2,1.2,(q,i)=>[(i*113)%390+5,-20+q*q*(FL(i%4)+6)],{done:(x,y)=>ring(x,y,40,.6,o)}))]},
{id:'phoenix',name:'Scrawl Phoenix',color:'#ffc928',kind:'bird',blurb:'Burns out. Draws itself again.',perk:['regen',40,'faster healing'],attacks:[
 PA('Flame Peck',1,'A streak of fire in a straight line.',o=>flock(null,6,.45,.03,.8,.9,(q,i)=>[petAhead(o,q*240),o.y-28])),
 PA('Halo of Ash',5,'Embers circle and burn.',o=>flock(null,8,1.6,0,.9,.9,(q,i)=>[hero.x+C_(i*PIE/4+q*9)*80,hero.y-28+SN(i*PIE/4+q*9)*46],{again:4})),
 PA('Kind Flame',12,'Burns enemies and mends you.',o=>{heal(.1);ring(o.x,o.y-24,140,2.4,o);burstAt(o.x,o.y-30,'#ffc928',30)}),
 PA('Rebirth Dive',20,'A giant wing of fire crosses every line.',o=>flock('scythe',4,.9,.1,3.4,2.4,(q,i)=>[i%2?440-q*480:-40+q*480,FL(i)-30],{spin:18,rx:46}))]}];
const PET=Object.fromEntries(PETS.map(p=>[p.id,p]));

// ---- the pet's tree: upgrades bought with one point per pet level ----
const PT=(id,name,icon,max,say,row,col,from)=>({id,name,icon,max,say,row,col,from});
const PET_TREE=[
PT('bite','Sharp Teeth','fang',10,'+8% pet damage',0,1,[]),
PT('a0','First Trick','star',5,'+20% damage to its first attack',1,0,['bite']),
PT('quick','Restless','bolt',5,'Attacks 6% more often',1,1,['bite']),
PT('a1','Second Trick','star',5,'+20% damage to its second attack',1,2,['bite']),
PT('bond','Best Friend','heart',8,'Your pet\'s perk grows 25%',2,0,['a0','quick']),
PT('big','Big Paws','ring',5,'Basic bites hit a wider area',2,2,['a1','quick']),
PT('a2','Third Trick','star',5,'+20% damage to its third attack',3,0,['bond']),
PT('frenzy','Zoomies','bolt',5,'Basic bites 10% faster',3,1,['bond','big']),
PT('a3','Last Trick','star',5,'+20% damage to its fourth attack',3,2,['big']),
PT('twin','Echo','twin',3,'15% chance to use an attack twice',4,0,['a2','frenzy']),
PT('might','Alpha','crown',10,'+15% pet damage',4,2,['a3','frenzy']),
PT('soul','Kindred Soul','heart',3,'+6% of all your damage',5,1,['twin','might']),
PT('a4','Fifth Trick','star',5,'+20% damage to its fifth attack',6,0,['soul']),
PT('claws','Razor Claws','fang',10,'+8% pet damage',6,1,['soul']),
PT('a5','Sixth Trick','star',5,'+20% damage to its sixth attack',6,2,['soul']),
PT('hunter','Born Hunter','bolt',10,'Basic bites 5% faster',7,0,['a4','claws']),
PT('loyal','Loyal Heart','heart',10,'Your pet\'s perk grows 20%',7,2,['a5','claws']),
PT('focus','Trick Focus','burst',10,'+10% damage to every attack',8,0,['hunter']),
PT('savage','Savage','fang',10,'+12% pet damage',8,1,['hunter','loyal']),
PT('haste','Never Tired','clock',10,'Attacks 4% more often',8,2,['loyal']),
PT('wide','Giant','ring',5,'Basic bites hit a wider area',9,0,['focus','savage']),
PT('echo2','Double Take','twin',3,'+10% chance to use an attack twice',9,2,['haste','savage']),
PT('spirit','Old Spirit','leaf',5,'+5% of all your health and +5% of all your damage',10,1,['wide','echo2']),
PT('titan','Titan','crown',10,'+15% pet damage',11,0,['spirit']),
PT('star','Falling Star','star',10,'+12% damage to every attack',11,2,['spirit']),
PT('legend','Legend','crown',10,'+25% pet damage',12,1,['titan','star'])];
const petSave=()=>P.pet&&P.pet.own[P.pet.id];
const petDef=()=>P.pet&&PET[P.pet.id];
const pr=id=>petSave()?.up[id]||0;
const petPoints=()=>{const s=petSave();return s?s.lvl-Object.values(s.up).reduce((a,b)=>a+b,0):0};
const petNeed=l=>Math.floor(28*Math.pow(l,1.35));
const petStage=l=>PET_STAGES.reduce((a,[n],i)=>l>=n?i:a,0);
const petCan=n=>pr(n.id)<n.max&&petPoints()>0&&(!n.from.length||n.from.some(f=>pr(f)));
function petBuy(n){if(!petCan(n))return;petSave().up[n.id]=pr(n.id)+1;dirtyStats();save()}
function petStats(t){const d=petDef();if(!d)return;const [k,v]=d.perk;t[k]=(t[k]||0)+v*(1+petSave().lvl/50)*(1+pr('bond')*.25+pr('loyal')*.2);t.dmg=(t.dmg||0)+pr('soul')*6+pr('spirit')*5;t.hp=(t.hp||0)+pr('spirit')*5}
const basePetBoon=boonStats;boonStats=function(t){basePetBoon(t);petStats(t)};
const petPower=()=>(.5+petSave().lvl*.012+petStage(petSave().lvl)*.12)*(1+pr('bite')*.08+pr('might')*.15+pr('claws')*.08+pr('savage')*.12+pr('titan')*.15+pr('legend')*.25);
function petXp(n){
  const s=petSave();if(!s||s.lvl>=PET_CAP)return;s.xp+=n;
  while(s.xp>=petNeed(s.lvl)&&s.lvl<PET_CAP){s.xp-=petNeed(s.lvl);s.lvl++;const d=petDef();dirtyStats();
    const a=d.attacks.find(a=>a.l===s.lvl),g_=PET_STAGES.find(x=>x[0]===s.lvl);
    toast(a?d.name+' learned '+a.n+'!':g_?d.name+' is now '+g_[1]+'!':d.name+' reached level '+s.lvl);if(a||g_){sfx('level');flash=.3}}
}
const basePetKill=onKill;onKill=function(e){basePetKill(e);petXp(e.boss?25:1)};
function adoptPet(id){
  P.pet=P.pet||{id,own:{}};P.pet.id=id;P.pet.own[id]=P.pet.own[id]||{lvl:1,xp:0,up:{}};petBody=null;dirtyStats();save();
}

// ---- in the fight ----
let petBody=null;
// How far from its target a pet stands for each attack, so it never breathes fire nose to nose.
const PET_REACH={'Claw Rake':55,'Tail Whip':55,'Swipe':55,'Shell Bash':45,'Belly Flop':70,'Howl':80,'Kind Flame':85,'Wing Gale':95,'Roar':95,'Honey Break':70,
  'Strike':90,'Shell Spin':110,'Big Gulp':110,'Midnight Hiss':120,'Ember Breath':120,'Inferno Ring':125,'Fireball':185,'Bone Fetch':170,'Yarn Roll':170,'Boulder Toss':180};
const PET_RANGED=['drake','owl','phoenix','spider','toad','moth'];
const petKnown=()=>{const s=petSave();return petDef().attacks.map((a,i)=>i).filter(i=>s.lvl>=petDef().attacks[i].l)};
// pick the side of the target with the most room
function petSpot(m,e,want){
  const foesHere=living().filter(q=>q.f===e.f);let best=m.x,top=-1e9;
  for(const x of [e.x-want,e.x+want].map(v=>clamp(v,14,W-14))){
    let room=want;for(const q of foesHere)room=Math.min(room,Math.abs(q.x-x));
    const score=room-Math.abs(x-m.x)*.12-(Math.abs(x-hero.x)<38?40:0);
    if(score>top){top=score;best=x}}
  return best;
}
let petShots=[];
function petTick(dt){
  if(!P.pet){petBody=null;petShots=[];return}
  if(!petBody){petBody={x:clamp(hero.x-50,20,W-20),y:hero.y,f:hero.f,face:1,walk:0,jump:null,cd:1,acd:3,next:0,act:0};petShots=[]}
  const m=petBody,s=petSave(),d=petDef();
  m.cd-=dt;m.acd-=dt;m.act=Math.max(0,m.act-dt);
  const bite=(q,face)=>{const c=d.color,k=petPower(),r=24+pr('big')*9+pr('wide')*12;
    for(const o of [q,...near_(q,r)])hurt(o,dmg()*k*(o===q?1:.6),face,c)};
  for(const p of petShots){p.t+=dt;if(p.t>=p.dur&&!p.e.dead&&living().includes(p.e))bite(p.e,p.face)}
  petShots=petShots.filter(p=>p.t<p.dur);
  if(hero.dead)return;
  if(m.jump)return doJump(m,dt);
  const all=living();
  // it hunts near you, but picks its own enemy
  const e=all.length?nearest(m.x,m.f)[0]:null,ranged=PET_RANGED.includes(d.kind)||PET_RANGED.includes(d.id);
  const known=petKnown(),nextA=known[m.next%known.length],reach=PET_REACH[d.attacks[nextA].n]||150;
  const base=ranged?120:44,want=ranged?Math.max(base,reach):m.acd<.8?reach:base;
  const goalF=e?e.f:hero.f,goalX=e?petSpot(m,e,want):hero.x-hero.face*48;
  if(goalF!==m.f)return jumpTo(m,m.f+Math.sign(goalF-m.f),m.x+clamp(goalX-m.x,-70,70));
  const dx=goalX-m.x,set=Math.abs(dx)<=14;
  if(Math.abs(dx)>6){const v=Math.min(Math.abs(dx),260*dt);m.x+=Math.sign(dx)*v;m.walk+=v*.14}
  if(e)m.face=Math.sign(e.x-m.x)||m.face;else if(Math.abs(dx)>6)m.face=Math.sign(dx);
  if(e&&m.cd<=0&&(set||(!ranged&&Math.abs(e.x-m.x)<=base+10))){m.cd=.7/(1+pr('frenzy')*.1+pr('hunter')*.05);m.act=.22;
    if(ranged)petShots.push({x:m.x,y:floors[m.f]-24,e,t:0,dur:.22,face:m.face});
    else if(Math.abs(e.x-m.x)<=base+18)bite(e,m.face)}
  if(m.acd<=0&&all.length&&!ult&&(set||m.acd<-.9)){
    m.next++;m.acd=4.2/(1+pr('quick')*.06+pr('haste')*.04)/(frenzy>0?2:1);petAttack(nextA);
    if(Math.random()<pr('twin')*.15+pr('echo2')*.1)petAttack(nextA)}
}
function petAttack(i){
  const m=petBody,d=petDef(),a=d.attacks[i];m.act=.35;
  CUR={k:petPower()*(1+pr('a'+i)*.2+pr('focus')*.1+pr('star')*.12)*(1+bonus('mdmg')*.5),mute:false,col:d.color};
  a.cast({x:m.x,y:floors[m.f],f:m.f,d:m.face||1,c:d.color});CUR=null;
  texts=texts.filter(t=>t.size!==12);text(a.n,m.x,m.y-44,'',12);
}
const basePetArsenal=arsenalTick;arsenalTick=function(dt){basePetArsenal(dt);petTick(dt)};

// ---- drawing: every pet is a stick animal ----
function stickPet(id,x,y,face,walk,k,stage=0,act=0){
  const d=PET[id],c=d.color,w=Math.sin(walk)*4,a=act>0?Math.sin(Math.min(1,act/.3)*PIE):0;
  g.save();g.translate(x,y);g.scale(face*k,k);g.lineCap='round';g.lineJoin='round';
  const L=(wd,...p)=>{g.strokeStyle=c;g.lineWidth=wd;limb(...p)},D=(px,py,r,col=c)=>dot(px,py,r,col);
  const eyes=(px,py)=>{D(px,py,1.3,'#0d0b10');D(px+4,py,1.3,'#0d0b10')};
  const ell=(pts)=>{path(pts);g.closePath();solid(c,1.6)};
  if(stage>=2)glow(c,stage>2?18:10);
  g.translate(a*7,-a*3);
  if(d.kind==='serpent'){const pts=[];for(let i=0;i<=8;i++)pts.push(-24+i*4.4,-5+Math.sin(walk+i*1.1)*4);L(6,...pts,13,-16,14,-27);D(17,-30,7);ell([22,-33,31,-30,22,-27]);eyes(14,-32);L(1.3,30,-30,35,-32);L(1.3,30,-30,35,-27)}
  else if(d.kind==='fox'){L(3,-12,-13,-14+w,0);L(3,-7,-13,-6-w,0);L(3,8,-14,7-w,0);L(3,12,-14,14+w,0);ell([-10,-15,-22,-30,-34,-31,-31,-19,-20,-12]);D(-32,-29,3,'#fffbe8');L(3.6,-12,-14,11,-15,15,-23);D(18,-26,7);ell([12,-30,10,-43,19,-33]);ell([20,-33,26,-43,25,-29]);ell([22,-28,34,-23,22,-21]);D(33,-23,1.6,'#0d0b10');eyes(16,-28)}
  else if(d.kind==='moth'){const f=Math.sin(T*14)*7;g.translate(0,-14+Math.sin(T*5)*3);ell([-3,-22,-26,-38-f,-28,-20,-4,-17]);ell([3,-22,26,-38-f,28,-20,4,-17]);ell([-3,-16,-20,-8+f*.5,-7,-3]);ell([3,-16,20,-8+f*.5,7,-3]);L(6,0,-22,0,-8);D(0,-28,6);eyes(-2,-29);L(1.5,-2,-33,-8,-43);L(1.5,2,-33,8,-43);D(-8,-43,2);D(8,-43,2)}
  else if(d.kind==='bear'){L(6,-11,-12,-13+w*.6,0);L(6,9,-12,11-w*.6,0);g.beginPath();g.rect(-19,-30,32,20);solid(c,2);D(17,-32,10);D(11,-41,4);D(23,-41,4);ell([22,-32,31,-30,31,-25,22,-26]);D(31,-29,2,'#0d0b10');eyes(14,-35)}
  else if(d.kind==='beast'||d.kind==='cat'){const cat=d.kind==='cat';
    L(3.6,-13,-14,11,-15);L(3,-12,-14,-15+w,0);L(3,-8,-14,-7-w,0);L(3,8,-15,7-w,0);L(3,12,-15,14+w,0);
    if(cat)L(3,-13,-14,-23,-22,-19+w,-34);else L(3,-13,-14,-22,-25+w);
    L(3.6,11,-15,15,-23);D(18,-26,cat?7.5:8);
    if(cat){ell([12,-30,13,-40,18,-33]);ell([20,-33,25,-40,24,-29]);L(1.2,22,-24,31,-26);L(1.2,22,-22,31,-21)}
    else{ell([22,-27,31,-23,22,-20]);L(3.4,13,-31,8,-21)}
    eyes(17,-28)}
  else if(d.kind==='drake'){const f=Math.sin(T*9)*7;ell([-4,-20,-26,-34-f,-17,-19,-22,-16]);L(3.8,-10,-13,8,-18);L(3,-10,-13,-24,-9,-30,-17+w);ell([-30,-17+w,-37,-20+w,-31,-11+w]);
    L(3,-7,-13,-9+w,0);L(3,7,-16,9-w,0);L(3.6,8,-18,14,-29);D(18,-31,7);ell([16,-37,11,-46,19,-38]);ell([22,-36,22,-46,25,-34]);ell([22,-31,31,-29,22,-25]);eyes(17,-33);ell([1,-19,-9,-42+f,10,-24])}
  else if(d.kind==='bird'){const f=Math.sin(T*10)*9,lift=-12+Math.sin(T*4)*3;g.translate(0,lift);
    L(2.4,-3,-9,-4,0);L(2.4,4,-9,5,0);D(0,-17,9);ell([-4,-19,-28,-22-f,-18,-12,-9,-11]);ell([4,-19,24,-28-f,18,-13,9,-11]);D(3,-30,7.5);
    ell([9,-30,17,-27,8,-25]);D(1,-31,2.6,'#fff');D(7,-31,2.6,'#fff');D(1.4,-31,1.1,'#0d0b10');D(7.4,-31,1.1,'#0d0b10');ell([-4,-35,-6,-44,1,-37]);ell([7,-36,11,-44,10,-33]);
    if(d.id==='phoenix'){L(3,-7,-14,-19,-3,-28,-6+w);L(3,-7,-12,-15,4,-22,6-w);ell([-1,-37,2,-49,6,-37])}}
  else if(d.kind==='spider'){for(let i=0;i<4;i++){const u=Math.sin(walk+i*1.7)*3,sx=-4+i*3;L(2.2,sx,-13,-18+i*3+u,-24+i,-24+i*5+u,0);L(2.2,sx+3,-13,10+i*3-u,-24+i,13+i*5-u,0)}
    D(-4,-15,9);D(9,-14,6.5);D(7,-17,1.8,'#fff');D(12,-17,1.8,'#fff');D(7,-13,1,'#fff');D(13,-13,1,'#fff');L(1.8,11,-9,13,-4);L(1.8,14,-10,18,-6)}
  else if(d.kind==='tortoise'){L(4.2,-12,-8,-14+w*.6,0);L(4.2,10,-8,12-w*.6,0);L(3,-16,-10,-23,-7);L(4,13,-12,20,-18);D(22,-21,6.5);eyes(20,-23);
    g.beginPath();g.ellipse(-2,-11,17,15,0,PIE,TAU);g.closePath();solid(c,2);g.strokeStyle='#0d0b1088';g.lineWidth=1.6;line(-10,-12,-6,-22,4,-22,8,-12);line(-6,-22,-11,-25);line(4,-22,9,-24)}
  else{const h=a*6;L(3.6,-8,-9,-19,-12-h,-13+w,0);L(3.6,8,-9,18,-12-h,14-w,0);g.beginPath();g.ellipse(0,-11-h,13,11,0,0,TAU);solid(c,2);D(-6,-22-h,5);D(7,-22-h,5);D(-5,-23-h,2,'#0d0b10');D(8,-23-h,2,'#0d0b10');L(1.8,-7,-8-h,0,-5-h,8,-8-h)}
  noGlow();
  if(stage>=3){g.fillStyle='#ffd23f';path([4,-46,3,-54,8,-50,11,-57,14,-50,19,-54,18,-46]);g.closePath();solid('#ffd23f',1.4)}
  g.restore();
}
const basePetDraw=draw;
draw=function(){
  basePetDraw();if(!P.pet||!petBody||hero.dead||!P.cls)return;
  const m=petBody,s=petSave(),st=petStage(s.lvl);
  g.save();g.setTransform(S,0,0,S,0,0);
  for(const p of petShots){const q=p.t/p.dur,x=p.x+(p.e.x-p.x)*q,y=p.y+(p.e.y-22-p.y)*q;blob(x,y,6,INK);dot(x,y,3.5,petDef().color)}
  stickPet(P.pet.id,m.x,m.y,m.face,m.walk,.95+st*.12,st,m.act);g.restore();
};
// draws a pet into any canvas, for menus
function paintPet(cv_,id,stage=0,size=1.6){
  const d=Math.min(devicePixelRatio||1,2),r=cv_.getBoundingClientRect(),w=r.width||cv_.clientWidth||90,h=r.height||90;
  cv_.width=w*d;cv_.height=h*d;const keep=g,ks=S;g=cv_.getContext('2d');S=d;g.setTransform(d,0,0,d,0,0);
  const k=size*(h/90)/(1+stage*.06);stickPet(id,w/2-2*k,h-8,1,0,k,stage);g=keep;S=ks;
}

// ---- the ceremony: the same eraser, a different line-up ----
let petPick=null;
const petPaused=()=>!!petPick;
const basePetUpdate=update;update=function(dt){if(petPaused())return;basePetUpdate(dt)};
const petDue=()=>P.cls&&!P.pet&&P.lvl>=PET_LEVEL;
function openPetPick(){
  if(petPick||intro||title||scene||boss||run)return;shut();
  petPick={sel:null,t:0,go:false,last:performance.now()};const root=$('petpick');root.hidden=false;
  $('ptext').textContent='The eraser found the animals. You can save one.';
  $('ppicks').replaceChildren(...PETS.map((p,i)=>{const b=btn(p.name,()=>{
    if(petPick.go)return;petPick.sel=i;[...$('ppicks').children].forEach((x,k)=>x.classList.toggle('on',k===i));
    $('ptext').textContent=p.name+'. '+p.blurb+' Attacks: '+p.attacks.map(a=>a.n).join(', ')+'. Gives you more '+p.perk[2]+'.';
    $('pgo').disabled=false;$('pgo').textContent='Save the '+p.name});b.style.setProperty('--c',p.color);return b}));
  $('pgo').disabled=true;$('pgo').textContent='Tap an animal to choose';$('plater').hidden=false;
  requestAnimationFrame(drawPetPick);
}
function closePetPick(){petPick=null;$('petpick').hidden=true}
function drawPetPick(now){
  if(!petPick)return;const c=$('pcv'),r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),dt=Math.min(.05,Math.max(0,(now-petPick.last)/1000));petPick.last=now;
  if(!r.width){requestAnimationFrame(drawPetPick);return}
  if(c.width!==Math.round(r.width*d)||c.height!==Math.round(r.height*d)){c.width=Math.round(r.width*d);c.height=Math.round(r.height*d)}
  petPick.t+=dt;T+=dt;const t=petPick.t,s=c.width/400,h=c.height/s,keep=g,ks=S;g=c.getContext('2d');S=s;g.setTransform(s,0,0,s,0,0);g.lineCap='round';
  g.fillStyle='#efe7d4';g.fillRect(0,0,400,h);g.strokeStyle='#9fb4cc88';g.lineWidth=1;for(let y=20;y<h;y+=22)line(0,y,400,y);
  const spot=i=>[58+(i%4)*94,h*(.3+(i/4|0)*.25)],go=petPick.go,sel=petPick.sel;
  const others=PETS.map((p,i)=>i).filter(i=>i!==sel),gone=go?Math.min(others.length,Math.floor(t/.24)):0,k=go?clamp((t-2)/1.2,0,1):0;
  const hx0=200,floor=h-16;g.strokeStyle='#17141b';g.lineWidth=2.5;line(0,floor,400,floor);
  fighter({x:go&&k>=1?176:200,y:floor,face:1,walk:0,swing:0},CLS[P.cls],P.style,1.15,true);
  PETS.forEach((p,i)=>{const [x,y]=spot(i);
    if(others.indexOf(i)>=0&&others.indexOf(i)<gone){g.fillStyle='#d98c9a';for(let n=0;n<14;n++)circle(x+((n*37)%44)-22,y-((n*23)%40),1.6+(n%3));return}
    let px=x,py=y;if(i===sel&&go&&k>0){px=x+(228-x)*k;py=y+(floor-y)*k-Math.sin(k*PIE)*80}
    g.strokeStyle='#17141b';g.lineWidth=2;line(x-32,y+1,x+32,y+1);
    if(i===sel){g.fillStyle=p.color+'55';circle(px,py-20,32+Math.sin(T*6)*3)}
    stickPet(p.id,px,py,i===sel&&go&&k>=1?-1:1,go&&k>0&&k<1?T*14:0,i===sel?1.15:.95,0);
    // the cage, until the eraser arrives
    if(!(i===sel&&go&&t>1.9)){g.strokeStyle='#17141b';g.lineWidth=2;for(let n=-2;n<=2;n++)line(x+n*14,y-48,x+n*14,y);line(x-30,y-48,x+30,y-48);line(x-30,y-48,x,y-60,x+30,y-48)}});
  let ex=200+Math.sin(T*.9)*120,ey=h*.1;
  if(go){const i=others[Math.min(others.length-1,gone)],[x,y]=spot(i);ex=x+Math.sin(T*40)*16;ey=y-30;if(gone>=others.length){ex=spot(sel)[0]+Math.sin(T*30)*10;ey=spot(sel)[1]-34}}
  g.save();g.translate(ex,ey);g.rotate(.35);g.fillStyle='#e8859a';g.strokeStyle='#17141b';g.lineWidth=3;g.beginPath();g.rect(-24,-17,48,32);g.fill();g.stroke();g.fillStyle='#4a6fb5';g.fillRect(-24,-17,48,11);g.restore();
  if(go&&t>3.1)words('YOURS!',W/2,h*.16,42,'#fff','#17141b');
  g=keep;S=ks;
  if(go&&t>4){const id=PETS[sel].id;closePetPick();adoptPet(id);toast(PET[id].name+' joins you. Find it under Hero, Pet.');return}
  requestAnimationFrame(drawPetPick);
}
$('pgo').onclick=()=>{if(petPick?.sel==null)return;petPick.go=true;petPick.t=0;$('pgo').disabled=true;$('plater').hidden=true;$('ptext').textContent='Hold still. It is coming for the cages.'};
$('plater').onclick=()=>{P.petLater=true;save();closePetPick()};
// offered by itself once, as soon as you are high enough
setInterval(()=>{if(petDue()&&!P.petLater&&!petPick&&!open&&!tut&&!ult&&!hero.dead&&$('boons').hidden&&!rush&&!document.hidden)openPetPick()},1500);
