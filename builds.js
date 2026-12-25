// Builds: pacts between two classes, torn pages that bend the rules, and hidden combos.

// ---- composed moves: the MAIN class decides how it travels, the partner decides what flies ----
const SUB={ // shape, what it does on a hit
reaper:{sh:'skull',word:'Souls',fx:()=>{hero.hp=Math.min(maxHp(),hero.hp+maxHp()*.012)},does:'drains life'},
blood:{sh:'heart',word:'Blood',fx:()=>{hero.hp=Math.min(maxHp(),hero.hp+maxHp()*.02)},does:'heals you'},
bone:{sh:'bone',word:'Marrow',fx:e=>{if(e.dead&&Math.random()<.4&&minions.length<14)minions.push({x:e.x,y:floors[e.f],f:e.f,face:1,kind:'skeleton',c:CLS[P.cls].color,life:7,cd:.3,walk:0,jump:null,dmg:dmg()*.7,size:1})},does:'raises the fallen'},
samurai:{sh:'blade',word:'Steel',fx:e=>{if(!e.dead&&Math.random()<.3)hurt(e,dmg()*3,1)},does:'can cut twice'},
chrono:{sh:'clock',word:'Hours',fx:e=>{if(!e.boss)e.stun=Math.max(e.stun||0,1.2)},does:'stops enemies'},
hex:{sh:'arrow',word:'Plague',fx:e=>{for(const o of living())if(o!==e&&o.f===e.f&&Math.abs(o.x-e.x)<45)hurt(o,dmg(),1)},does:'bursts onto neighbors'},
butcher:{sh:'cleaver',word:'Meat',fx:e=>{if(!e.dead&&!e.boss&&e.hp<e.max*.35)hurt(e,e.hp*3,1)},does:'finishes the wounded'},
puppet:{sh:'doll',word:'Strings',fx:e=>{if(!e.dead)e.tied=3},does:'ties enemies'},
storm:{sh:'spear',word:'Thunder',fx:e=>{const o=nearest(e.x,e.f).find(q=>q!==e);if(o){fx.push({type:'shot',t:0,life:.2,c:'#4fd8ff',x:e.x,y:e.y-24,x2:o.x,y2:o.y-24});hurt(o,dmg()*2,1)}},does:'arcs onward'},
mirror:{sh:'shard',word:'Glass',fx:(e,o)=>{if(o.split<8){o.split++;const [x,y]=spot(pick(living()));hurt(e,dmg(),1);fx.push({type:'shot',t:0,life:.2,c:'#fff',x:e.x,y:e.y-24,x2:x,y2:y-24})}},does:'splinters'},
ink:{sh:null,word:'Ink',fx:e=>{if(!e.dead){e.age=4}},does:'stains and keeps burning'},
grave:{sh:'tomb',word:'Graves',fx:e=>{if(!e.boss){e.stun=Math.max(e.stun||0,.8);e.x=clamp(e.x+rnd(-20,20),8,392)}},does:'knocks down'}};
const WAY={reaper:'Spiral',blood:'Tide',bone:'Hail',samurai:'Edge',chrono:'Toll',hex:'Volley',butcher:'Toss',puppet:'Dance',storm:'Pillar',mirror:'Twin',ink:'Serpent',grave:'Uprising'};
function composed(way,sub,pow,name){
  const s=SUB[sub],c=CLS[sub].color,cm=CLS[way].color;
  CUR={k:pow*(1+bonus('mdmg')),mute:false,col:c};
  const draw=(x,y,a,z=1)=>{oval(x,y,15*z,15*z,3,cm);s.sh?shape(s.sh,x,y,a,z,c):(blob(x,y,10*z,'#161230'),dot(x-3,y-3,3,c))};
  // one flying thing following a path(q) from 0..1
  const orb=(path_,dur,delay=0,z=1,m=2.2)=>{const p=prop(dur,o=>{const [x,y]=path_(o.t/dur);o.a=o.x==null?0:Math.atan2(y-o.y,x-o.x);o.x=x;o.y=y;for(const e of living()){const b=e.boss?36:0;if(Math.abs(e.x-x)<20*z+b&&Math.abs(e.y-18-y)<24*z+b&&once(o,e,0)){wound(o,e,m);s.fx(e,o)}}},o=>{if(o.x!=null)draw(o.x,o.y,o.a,z)},delay);p.split=0};
  const x=hero.x,y=hero.y-28,d=hero.face||1;
  if(way==='reaper')for(let i=0;i<8;i++)orb(q=>[x+Math.cos(i*TAU/8+q*9)*q*260,y+Math.sin(i*TAU/8+q*9)*q*220],1.5);
  else if(way==='blood')for(const k of [-1,1])for(let j=0;j<4;j++)orb(q=>[x+k*q*420,floors[j]-24-Math.abs(Math.sin(q*9+j))*30],1.1,j*.06,1.1);
  else if(way==='bone')for(let i=0;i<14;i++){const [tx,ty]=spot(some(14)[i]);orb(q=>[tx,ty-24-(1-q*q)*260],.45,i*.08,1.2)}
  else if(way==='samurai')for(let j=0;j<4;j++)orb(q=>[j%2?430-q*460:-30+q*460,floors[j]-24],.7,j*.16,1.7,3.4);
  else if(way==='chrono')for(let i=0;i<9;i++){const [tx,ty]=spot(some(9)[i]);for(let k=0;k<4;k++)orb(q=>[tx+Math.cos(k*1.57)*q*46,ty-24+Math.sin(k*1.57)*q*46],.3,.5+i*.07,.75,1)}
  else if(way==='hex')for(let i=-5;i<=5;i++){const e=pick(living()),aim=e?Math.atan2(e.y-28-y,e.x-x||1):(d>0?0:Math.PI),a=aim+i*.19;orb(q=>[x+Math.cos(a)*q*430,y+Math.sin(a)*q*430],.9,Math.abs(i)*.03)}
  else if(way==='butcher')for(let i=0;i<7;i++){const vx=(i-3)*85+d*60;orb(q=>[x+vx*q*1.5,y-Math.abs(Math.sin(q*Math.PI*(2+i%2)))*(150+i*12)*(1-q*.4)],1.5,i*.06,1.3,2.8)}
  else if(way==='puppet'){const l=some(8).map(spot);for(let k=0;k<2;k++)orb(q=>{const n=Math.min(7,q*8|0),f=q*8-n,a=n?l[n-1]:[x,y+28],b=l[n];return[a[0]+(b[0]-a[0])*f,a[1]-24+(b[1]-a[1])*f-Math.sin(f*Math.PI)*(k?90:-40)]},1.7,k*.2,1.4,3.2)}
  else if(way==='storm')for(let i=0;i<6;i++)for(let k=0;k<3;k++)orb(q=>[35+i*66+Math.sin(q*20+k)*8,q*(floors[3]+20)-20],.55,i*.12+k*.05,.9,1.6);
  else if(way==='mirror')for(let j=0;j<4;j++)for(const k of [-1,1])orb(q=>[200+k*(230-q*260),floors[j]-24+Math.sin(q*6+j)*40*k],1,j*.09,1.1);
  else if(way==='ink')for(let i=0;i<10;i++)orb(q=>[d>0?-20+q*450:420-q*450,floors[1]+40+Math.sin(q*11)*160],1.6,i*.07,1.1,1.6);
  else for(let j=0;j<4;j++)for(let i=0;i<5;i++)orb(q=>[35+i*82+(j%2)*30,floors[j]+10-Math.sin(q*Math.PI)*90],.75,(3-j)*.14+i*.02,1,2);
  CUR=null;sfx('move');flash=.2;shake=10;
  texts=texts.filter(t=>t.size!==18);text(name.toUpperCase(),hero.x,hero.y-78,'',18);
}
const duoName=(a,b)=>SUB[b].word+' '+WAY[a];

// ---- torn pages: equip three, each bends a rule. One more is found every four pages reached ----
const near_=(e,r)=>living().filter(o=>o!==e&&o.f===e.f&&Math.abs(o.x-e.x)<r);
const spawnAlly=(kind,x,f,str,life=7)=>{if(minions.length<16)minions.push({x:clamp(x,10,390),y:floors[f],f,face:1,kind,c:CLS[P.cls].color,life,cd:.3,walk:0,jump:null,dmg:dmg()*str*(1+bonus('summon')),size:1})};
let pDepth=0;
const PAGES=[
['Page of Embers','Kills explode and burn neighbors',{},{kill(e){burst(e.x,e.y-20,'#ff7a1a',14,220);for(const o of near_(e,55))hurt(o,dmg()*1.5,1)}},'blast'],
['Page of Glass','+90% damage, but 45% less health',{dmg:90,hp:-45},{},'risk'],
['Page of Leeches','Every hit returns a little health',{},{hit(){hero.hp=Math.min(maxHp(),hero.hp+maxHp()*.0025)}},'blood'],
['Page of Haste','Button moves recharge 45% faster',{mcd:45},{},'speed'],
['Page of Crowds','Much bigger waves and +30% experience',{swarm:60,xp:30},{},'crowd'],
['Page of the Loyal','One kill in eight raises a fighter',{summon:30},{kill(e){if(Math.random()<.12)spawnAlly('skeleton',e.x,e.f,.7)}},'army'],
['Page of Lightning','Hits sometimes call a bolt from above',{},{hit(e){if(Math.random()<.07){fx.push({type:'shot',t:0,life:.2,c:'#ffe25a',x:e.x,y:0,x2:e.x,y2:e.y-20});hurt(e,dmg()*2.5,1)}}},'storm'],
['Page of Precision','+25% crit chance',{crit:25},{},'crit'],
['Page of Cruelty','Crit hits land three times harder, but normal damage is lower',{critd:200,dmg:-20},{},'crit'],
['Page of Stone','Block 35% of damage, attack 15% slower',{guard:35,spd:-15},{},'wall'],
['Page of Fury','The lower your health, the harder you hit',{},{dmg:()=>1+(1-hero.hp/maxHp())*1.6},'risk'],
['Page of Calm','At nearly full health you hit 60% harder',{},{dmg:()=>hero.hp>maxHp()*.9?1.6:1},'wall'],
['Page of Frost','Hits can freeze an enemy solid',{},{hit(e){if(!e.boss&&Math.random()<.08)e.stun=1.5}},'time'],
['Page of Echoes','Button moves sometimes cast twice',{},{cast(i){if(Math.random()<.35)fx.push({type:'later',t:0,life:.6,run:()=>moveFx(CLS[P.cls],i,hero,.7,true)})}},'echo'],
['Page of Gold','Kills can burst into a lot of ink',{ink:40},{kill(e){if(Math.random()<.05){const n=15+P.page*3;P.ink+=n;text('+'+n+' ink',e.x,e.y-50,'#d99a00',13)}}},'gold'],
['Page of Fortune','+60% rare finds',{luck:60},{},'gold'],
['Page of the Giant Killer','+70% boss damage',{boss:70},{},'boss'],
['Page of Momentum','Every kill fills your ultimate faster',{},{kill(){charge=Math.min(NEED,charge+1)}},'echo'],
['Page of Daggers','60% faster attacks, each a quarter weaker',{spd:60,dmg:-25},{},'speed'],
['Page of Thorns','When hurt, everything close is hurt back',{},{hurt(n){for(const o of living())if(o.f===hero.f&&Math.abs(o.x-hero.x)<70)hurt(o,dmg()*2,1);return n}},'wall'],
['Page of Art','+55% art damage and arts come sooner',{art:55,artcd:40},{},'art'],
['Page of the Domino','Overkill jumps to the next enemy',{},{kill(e){const o=near_(e,110)[0];if(o){fx.push({type:'shot',t:0,life:.18,c:'#fff',x:e.x,y:e.y-24,x2:o.x,y2:o.y-24});hurt(o,dmg()*2,1)}}},'blast'],
['Page of Second Wind','Once a minute, survive a killing blow',{},{hurt(n){if(n>=hero.hp&&!(this.cd>T)){this.cd=T+60;hero.hp=maxHp()*.6;text('SECOND WIND',hero.x,hero.y-80,'',15);return 0}return n}},'wall'],
['Page of the Meteor','Every 9 seconds a meteor strikes the thickest crowd',{},{tick(){if(!(this.at>T)){this.at=T+9;const e=pick(living());if(!e)return;const x=e.x,f=e.f;burst(x,floors[f]-10,'#ff7a1a',50,340);shake=12;fx.push({type:'shot',t:0,life:.25,c:'#ff7a1a',x:x-90,y:0,x2:x,y2:floors[f]-10});for(const o of living())if(o.f===f&&Math.abs(o.x-x)<80)hurt(o,dmg()*6,1)}}},'blast'],
['Page of the Pack','Your summons hit twice as hard',{summon:100},{},'army'],
['Page of the Scholar','+80% experience, 15% less damage',{xp:80,dmg:-15},{},'gold'],
['Page of the Executioner','Enemies below 20% health die at once',{},{hit(e){if(!e.boss&&!e.dead&&e.hp<e.max*.2)hurt(e,e.hp*4,1)}},'crit'],
['Page of the Storm Eye','Button moves also shock every enemy',{},{cast(){for(const o of living())hurt(o,dmg()*1.2,1)}},'storm'],
['Page of Time','Enemies now and then stop for a moment',{},{tick(){if(!(this.at>T)){this.at=T+11;stopT=Math.max(stopT,1.6);flash=.2}}},'time'],
['Page of Endlessness','+25% damage, health, speed and experience',{dmg:25,hp:25,spd:25,xp:25},{},'risk']];
const pageOpen=i=>P.best>=i*4;
const worn=()=>(P.pages||[]).filter(i=>PAGES[i]);
function pageHook(name,...a){let v=a[0];if(pDepth>1)return v;pDepth++;for(const i of worn()){const h=PAGES[i][3];if(h[name]){const r=h[name](...a);if(r!==undefined){v=r;a[0]=r}}}pDepth--;return v}
const pageDmg=()=>worn().reduce((m,i)=>m*(PAGES[i][3].dmg?PAGES[i][3].dmg():1),1);

// ---- hidden combos: two kinds of page together wake something extra, with a move of its own ----
// name | tag | tag | travels like | made of | bonus stat | amount
const COMBOS=`Wildfire|blast|blast|bone|butcher|dmg|30
Blood Oath|blood|risk|blood|blood|steal|4
Lightning Reflexes|speed|storm|samurai|storm|spd|20
Kill Shot|crit|crit|hex|samurai|critd|80
The Legion|army|army|puppet|bone|summon|80
Fortress|wall|wall|grave|grave|guard|15
Endless Refrain|echo|echo|reaper|mirror|mcd|25
Midas|gold|gold|butcher|blood|luck|40
Stopped Heart|time|blood|chrono|reaper|hp|30
Glass Cannon|risk|crit|mirror|mirror|dmg|40
Thunder Chain|storm|blast|storm|storm|art|30
Gravity Well|time|blast|reaper|chrono|boss|40
War Drums|army|speed|blood|bone|spd|18
Giant Slayer|boss|crit|samurai|butcher|boss|60
Perfect Form|art|echo|ink|samurai|art|50
Monsoon|storm|art|ink|storm|artcd|30
Undying|wall|blood|grave|blood|regen|60
Reckless|risk|speed|butcher|hex|dmg|35
Treasure Hunter|gold|boss|bone|storm|ink|60
Plague Year|army|blood|ink|hex|dmg|28
Frozen Moment|time|crit|chrono|mirror|critd|60
Whirlwind|speed|art|reaper|samurai|artcd|35
Inferno Crown|blast|boss|grave|butcher|boss|45
The Horde|crowd|army|puppet|reaper|xp|40
Feeding Frenzy|crowd|blast|hex|butcher|xp|35
Stillwater|wall|time|mirror|ink|guard|12`.split('\n').map(l=>{const [name,a,b,way,sub,stat,amt]=l.split('|');return{name,a,b,way,sub,stat,amt:+amt}});
function activeCombos(){
  const tags=worn().map(i=>PAGES[i][4]);
  return COMBOS.filter(c=>{const t=[...tags];const i=t.indexOf(c.a);if(i<0)return false;t.splice(i,1);return t.includes(c.b)});
}
function buildStats(t){for(const i of worn())for(const [k,v] of Object.entries(PAGES[i][2]))t[k]=(t[k]||0)+v;for(const c of activeCombos())t[c.stat]=(t[c.stat]||0)+c.amt}
function togglePage(i){
  P.pages=worn();if(P.pages.includes(i))P.pages=P.pages.filter(x=>x!==i);else{if(P.pages.length>=3)P.pages.shift();P.pages.push(i)}
  P.found=P.found||[];for(const c of activeCombos())if(!P.found.includes(c.name)){P.found.push(c.name);toast('COMBO DISCOVERED: '+c.name+'!');sfx('level')}
  dirtyStats();
}
const canPact=()=>P.freed.some(id=>id!==P.cls);
function setPact(id){P.pact=P.pact===id?null:id;P.duos=P.duos||[];if(P.pact){const k=P.cls+'+'+id;if(!P.duos.includes(k))P.duos.push(k)}mReset();dirtyStats()}
const pact=()=>P.pact&&P.pact!==P.cls&&CLS[P.pact]?P.pact:null;
let duoCd=0,comboCd=12,comboI=0;
const DUO_CD=14;
function castDuo(){if(!pact()||duoCd>0||ult||hero.dead||hero.jump)return;duoCd=DUO_CD/(1+bonus('mcd'));count('moves');hero.swing=.4;composed(P.cls,pact(),2.2,duoName(P.cls,pact()));pageHook('cast',0)}
function buildTick(dt){
  duoCd=Math.max(0,duoCd-dt);comboCd-=dt;pageHook('tick',dt);
  if(P.auto&&duoCd<=0&&pact()&&(living().length>=5||boss))castDuo();
  const c=activeCombos();if(c.length&&comboCd<=0&&living().length>=3&&!ult&&!hero.dead){const k=c[comboI++%c.length];composed(k.way,k.sub,1.6,k.name);comboCd=18/c.length+4}
  for(const e of living())if(e.age>0&&pact()){e.age-=dt;e.ageT=(e.ageT||0)-dt;if(e.ageT<=0){e.ageT=.6;hurt(e,dmg()*.5,1)}}
}
