// Things to do beyond the pages: the Ink Tower, Boss Rush, the Daily Trial, expeditions, the forge and the workshop.
let run=null;
const fightPage=()=>run?run.page:P.page;
const now_=()=>Math.max(Date.now(),P.clock||0);
const TRIALS=[['Paper Storm','Twice as many enemies',{swarm:1}],['Heavy Ink','Enemies take longer to erase',{hp:2.2}],['Sharp Pencils','Enemies hit three times harder',{atk:3}],['Rush Hour','Only 45 seconds',{time:45}],['Iron Margins','Tough and vicious',{hp:1.6,atk:1.8}]];
const trialToday=()=>TRIALS[[...today()].reduce((a,c)=>a+c.charCodeAt(0),0)%TRIALS.length];
const towerFloor=()=>P.tower||1;
function beginRun(type){
  if(run||boss||hero.dead||ult)return toast('Finish what you are doing first');
  endArt();foes=[];minions=[];fx=[];shots=[];hero.hp=maxHp();spawnT=.2;
  if(type==='tower'){const n=towerFloor();run={type,page:Math.min(360,n*3),need:25+Math.min(75,n),got:0,time:60,hp:1,atk:1,name:'Ink Tower · floor '+n}}
  if(type==='trial'){if(P.trialDay===today())return toast('Come back tomorrow');const [name,,m]=trialToday();run={type,page:Math.max(0,P.best-4),need:80,got:0,time:m.time||75,hp:m.hp||1,atk:m.atk||1,swarm:m.swarm,name:'Trial · '+name}}
  if(type==='rush'){const list=[...new Set(P.cleared.map(id=>chapterOf(+id.slice(1))))].sort((a,b)=>a-b).slice(-8);if(!list.length)return toast('Beat a chapter boss first');run={type,list,at:0,page:0,hp:1,atk:1,name:'Boss Rush'};rushBoss()}
  toast(run.name+' begins!');sfx('boss');
}
function rushBoss(){
  const ch=run.list[run.at];run.page=ch*4+3;foes=[];minions=[];
  const hp=foeHp()*150;boss={boss:true,big:true,x:330,y:floors[3],f:3,face:-1,hp,max:hp,atk:foeAtk()*6,walk:0,hit:0,jump:null,name:CH[ch%CH.length].boss+' ('+(run.at+1)+'/'+run.list.length+')',time:60,tele:0,next:3,blocked:false,hop:3,ch};foes.push(boss);shake=12;flash=.5;
}
function endRun(won){
  const r=run;if(!r)return;run=null;endArt();boss=null;foes=[];shots=[];minions=[];hero.hp=maxHp();hero.dead=0;
  if(r.type==='tower'){
    if(won){const n=towerFloor();P.tower=n+1;const ink=40+n*25;P.ink+=ink;count('floors');if(n%5===0){P.keys++;P.sealed++;toast('Floor '+n+' prize: a key and an envelope')}else P.stamps+=10;toast('Floor '+n+' cleared! +'+ink+' ink')}
    else toast('The tower pushed you back. Try again any time.')}
  if(r.type==='trial'){if(won){P.trialDay=today();P.stamps+=80;P.keys++;count('trials');toast('Trial beaten! +80 stamps and a key')}else toast('Trial failed. You can retry today.')}
  if(r.type==='rush'){const n=r.at;if(n){P.stamps+=n*20;P.ink+=n*n*40;if(n===r.list.length){P.sealed+=2;P.keys++}P.rushBest=Math.max(P.rushBest||0,n)}toast('Boss Rush: '+n+' of '+r.list.length+' erased')}
  if(won)sfx('level');dirtyStats();save();
}
function runTick(dt){
  if(!run||run.type==='rush')return;run.time-=dt;
  if(run.got>=run.need)endRun(true);else if(run.time<=0)endRun(false);
}
function drawRun(){
  if(!run||run.type==='rush'||!P.cls)return;g.fillStyle='#17141bdd';g.fillRect(20,H-34,360,26);words(run.name+' · '+run.got+'/'+run.need+' · '+Math.ceil(run.time)+'s',W/2,H-16,13,'#fff','#17141b');
}
// ---- expeditions: fighters you are not using go out and bring things back ----
const TRIPS=[['Quick sketch run',1,{ink:1,stamps:15}],['Deep margin dig',4,{ink:3,stamps:45,frags:2}],['Raid on the binding',8,{ink:6,stamps:90,sealed:2,keys:1}]];
const idle_=()=>CLASSES.filter(c=>c.id!==P.cls&&P.freed.includes(c.id)&&!P.band.includes(c.id)&&!(P.trips||[]).some(t=>t.id===c.id));
function sendTrip(k){const c=idle_()[0];if(!c||(P.trips||[]).length>=3)return;P.trips=[...(P.trips||[]),{id:c.id,k,end:now_()+TRIPS[k][1]*36e5}]}
function claimTrip(i){
  const t=(P.trips||[])[i];if(!t||now_()<t.end)return;const r=TRIPS[t.k][2];P.trips.splice(i,1);count('trips');
  if(r.ink)P.ink+=Math.round(r.ink*(100+P.best*25));if(r.stamps)P.stamps+=r.stamps;if(r.sealed)P.sealed+=r.sealed;if(r.keys)P.keys+=r.keys;for(let j=0;j<(r.frags||0);j++)addFrag('Brought home:');toast(CLS[t.id].name+' is back with loot!');sfx('loot');
}
// ---- forge and workshop ----
const spares=t=>P.gear.filter(x=>x.tier===t&&!P.eq.includes(x.id));
const forgeCost=t=>Math.round(120*Math.pow(3,t));
function forge(t){
  const s=spares(t).sort((a,b)=>a.val-b.val).slice(0,3);if(t>=RARITY.length-1||s.length<3||P.ink<forgeCost(t))return;
  P.ink-=forgeCost(t);P.gear=P.gear.filter(x=>!s.includes(x));const gr=rollGear(t+1);gr.tier=t+1;addGear(gr);count('forged');sfx('loot');toast('Forged: '+RARITY[gr.tier][0]+' '+SLOTS[gr.slot]);
}
const rerollCost=g_=>Math.round(80*RARITY[g_.tier][2]*(1+(g_.rolls||0)));
function reroll(it){const c=rerollCost(it);if(P.ink<c)return;P.ink-=c;const n=rollGear(it.tier);it.stat=n.stat;it.base=Math.max(1,Math.round(n.base*(n.tier>it.tier?RARITY[it.tier][2]/RARITY[n.tier][2]:1)));it.rolls=(it.rolls||0)+1;it.val=Math.round(it.base*(1+it.up*.15));sfx('loot')}
const SHOP=[['dmg','Sharpener','damage',3],['hp','Card Backing','health',3],['ink','Refill Pump','ink found',5],['xp','Flash Cards','experience',4],['boss','Red Ink Ledger','boss damage',5],['luck','Four Leaf Bookmark','rare finds',2],['offline','Night Light','offline time',5],['crit','Fine Nib','crit chance',.5]];
const shopCost=k=>Math.round(100*Math.pow(1.3,(P.shop||{})[k]||0));
function buyShop(k){const c=shopCost(k);if(P.ink<c||(k==='crit'&&P.shop.crit>=60))return;P.ink-=c;P.shop[k]=(P.shop[k]||0)+1;sfx('loot')}
// ---- bestiary: permanent bonuses for what you have erased ----
const FOES={walker:'Scribble',runner:'Dasher',thrower:'Flinger',brute:'Blot Brute'};
const BEAST_STEPS=[100,500,2000,8000,25000,80000];
const beastRank=k=>BEAST_STEPS.filter(s=>((P.bestiary||{})[k]||0)>=s).length;
const bossesBeaten=()=>new Set(P.cleared.filter(id=>(+id.slice(1))%4===3).map(id=>chapterOf(+id.slice(1)))).size;
function modeStats(t){
  for(const [k,,,v] of SHOP)t[k]=(t[k]||0)+v*((P.shop||{})[k]||0);
  const b=Object.keys(FOES).reduce((a,k)=>a+beastRank(k),0);t.dmg=(t.dmg||0)+b*2+bossesBeaten();t.hp=(t.hp||0)+b*2;
}
// every failed try at a boss makes you angrier; this is what keeps walls from lasting forever
const grudge=()=>Math.min(30,(P.grudge||{})['p'+P.page]||0);
const grudgeMul=()=>run?1:1+grudge()*.1;
