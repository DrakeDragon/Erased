// Daily tasks, the year of events, achievements, the Redraw prestige, procs and sound.
const EVENTS=[
{id:'newyear',name:'New Page Party',from:[12,31],to:[1,7],token:'sparks',fall:'confetti',stat:'xp',amt:50},
{id:'frost',name:'Frost Fair',from:[1,8],to:[2,6],token:'frost',fall:'snow',stat:'ink',amt:40},
{id:'heart',name:'Torn Hearts',from:[2,7],to:[2,20],token:'hearts',fall:'hearts',stat:'steal',amt:3},
{id:'clover',name:'Lucky Margins',from:[2,21],to:[3,20],token:'clovers',fall:'leaves',stat:'luck',amt:40},
{id:'bloom',name:'Egg Hunt Spring',from:[3,21],to:[4,30],token:'eggs',fall:'petals',stat:'xp',amt:35},
{id:'rain',name:'Ink Rain',from:[5,1],to:[6,14],token:'drops',fall:'rain',stat:'art',amt:30},
{id:'blaze',name:'Summer Blaze',from:[6,15],to:[8,9],token:'embers',fall:'embers',stat:'dmg',amt:25},
{id:'school',name:'Back To Class',from:[8,10],to:[8,31],token:'stars',fall:'stars',stat:'xp',amt:50},
{id:'harvest',name:'Paper Harvest',from:[9,1],to:[9,30],token:'acorns',fall:'leaves',stat:'ink',amt:50},
{id:'haunt',name:'Hallow Scrawl',from:[10,1],to:[11,3],token:'candy',fall:'bats',stat:'crit',amt:8},
{id:'feast',name:'Great Feast',from:[11,4],to:[11,30],token:'pies',fall:'leaves',stat:'hp',amt:40},
{id:'winter',name:'Winterfest',from:[12,1],to:[12,30],token:'snowflakes',fall:'snow',stat:'luck',amt:30}];
const md=(m,d)=>m*100+d;
function currentEvent(now=new Date()){const t=md(now.getMonth()+1,now.getDate());return EVENTS.find(e=>{const a=md(...e.from),b=md(...e.to);return a<=b?t>=a&&t<=b:t>=a||t<=b})||EVENTS[0]}
const WEEKDAY=[['Sunday Scrawl','xp',50],['Study Monday','xp',30],['Ink Tuesday','ink',50],['Sharp Wednesday','crit',5],['Showtime Thursday','art',30],['Lucky Friday','luck',40],['Saturday Spree','ink',50]];
const today=()=>{const d=new Date(now_());return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const weekNo=()=>Math.floor((Date.now()/864e5+3)/7);
const QUESTS=[['total','Erase {n} enemies',1500],['arts','Perform {n} arts',60],['moves','Unleash {n} moves',40],['planes','Catch {n} golden planes',2],['envelopes','Open {n} sealed envelope',1],['elites','Erase {n} brutes',80],['ults','Fire {n} ultimates',6]];
const stat=k=>k==='total'?P.total:P.stats[k]||0;
const count=(k,n=1)=>{P.stats[k]=(P.stats[k]||0)+n};
function migrate(){
  P.stats=P.stats||{};P.margin=P.margin||{};P.roster=P.roster||{};P.stamps=P.stamps||0;P.tokens=P.tokens||{};P.ach=P.ach||{};P.redraws=P.redraws||0;P.pages=P.pages||[];P.found=P.found||[];P.duos=P.duos||[];P.pact=P.pact||null;P.mastery=P.mastery||{};P.shop=P.shop||{};P.bestiary=P.bestiary||{};P.trips=P.trips||[];P.grudge=P.grudge||{};P.tower=P.tower||1;P.seen=P.seen||[];P.graphite=P.graphite||0;P.sound=P.sound??true;
  for(const k in COSMETICS){P.own[k]=P.own[k]||[0];P.style[k]=P.style[k]||0}
  daily();
}
function daily(){
  if(!P.daily||P.daily.day!==today()){
    let seed=[...today()].reduce((a,c)=>(a*31+c.charCodeAt(0))%100003,7);const pool=[...QUESTS],q=[];
    for(let i=0;i<3;i++){seed=(seed*4271+1)%100003;const [k,text_,n]=pool.splice(seed%pool.length,1)[0];q.push({k,text:text_.replace('{n}',n),n,base:stat(k),done:false})}
    P.daily={day:today(),q,login:false,nemesis:false,gift:false};
  }
  if(!P.week||P.week.no!==weekNo())P.week={no:weekNo(),base:P.total,done:false};
}
const LOGIN=Array.from({length:28},(_,i)=>i%7===6?['keys',1+(i>13)]:[['stamps',10+i],['ink',200+i*40],['sealed',1],['stamps',15+i],['frags',2],['sealed',2]][i%7]);
function grant(kind,n){
  if(kind==='stamps')P.stamps+=n;else if(kind==='ink')P.ink+=n;else if(kind==='keys')P.keys+=n;else if(kind==='sealed')P.sealed+=n;else for(let i=0;i<n;i++)addFrag('Reward:');
  toast('+'+n+' '+({frags:'key pieces',sealed:'envelopes'}[kind]||kind));sfx('loot');
}
function claimLogin(){if(P.daily.login)return;const i=(P.stats.days||0)%28;P.daily.login=true;count('days');grant(...LOGIN[i])}
function claimQuest(i){const q=P.daily.q[i];if(q.done||stat(q.k)-q.base<q.n)return;q.done=true;grant('stamps',25);grant('frags',1);count('quests')}
function claimWeek(){if(P.week.done||P.total-P.week.base<15000)return;P.week.done=true;grant('keys',3);grant('stamps',150)}
const isChristmas=()=>{const d=new Date();return d.getMonth()===11&&d.getDate()>=24&&d.getDate()<=26};
function claimGift(){if(!isChristmas()||P.stats.gift===new Date().getFullYear())return;P.stats.gift=new Date().getFullYear();
  unlock('head',9);unlock('line',18);unlock('pet',4);grant('keys',3);grant('sealed',3);grant('stamps',100);toast('Merry Christmas! Santa Hat, Peppermint and a Snowling are yours')}
function unlock(k,i){if(!P.own[k].includes(i)){P.own[k].push(i);return true}return false}
const ACH=[['total','Eraser','enemies erased',[100,500,2000,5000,15000,40000,100000,250000,600000,1500000]],['arts','Acrobat','arts performed',[10,50,200,600,1500,4000,10000,25000,60000,150000]],
['moves','Showstopper','moves unleashed',[10,50,200,600,1500,4000,10000,25000,60000,150000]],['ults','Finisher','ultimates fired',[1,10,30,100,300,800,2000,5000,12000,30000]],
['bosses','Giant Slayer','bosses beaten',[1,4,12,25,50,75,100,150,250,500]],['planes','Plane Spotter','golden planes caught',[1,5,15,40,100,200,400,700,1200,2000]],
['envelopes','Seal Breaker','envelopes opened',[1,5,15,30,60,100,180,300,500,800]],['quests','Reliable','daily tasks done',[1,5,15,30,60,100,200,400,700,1000]],
['days','Regular','daily rewards claimed',[2,5,10,20,30,60,100,180,270,365]],['elites','Big Game','brutes erased',[10,100,500,1500,4000,10000,25000,60000,120000,250000]]];
function claimAch(i){const [k,,,steps]=ACH[i],t=P.ach[k]||0;if(t>=steps.length||stat(k)<steps[t])return;P.ach[k]=t+1;grant('stamps',10*(t+1));if(t===4||t===9){const s=randomLocked();if(s){unlock(s[0],s[1]);toast('New style: '+COSMETICS[s[0]][s[1]])}}}
function randomLocked(){const o=[];for(const k in COSMETICS)COSMETICS[k].forEach((n,i)=>{if(!P.own[k].includes(i))o.push([k,i])});return o.length?pick(o):null}

// ---- Redraw: start the book again, keep your things, grow forever ----
const MARGIN=[['dmg','Heavier Lead',8],['hp','Thicker Paper',8],['xp','Quick Study',10],['ink','Deep Inkwell',12],['luck','Fortune Fold',6],['art','Practiced Flourish',8],['boss','Old Grudges',10],['offline','Night Scribe',10]];
const marginCost=k=>2+(P.margin[k]||0)*2;
const redrawGain=()=>Math.floor(Math.pow(P.best+1,1.5)/8);
function buyMargin(k){const c=marginCost(k);if(P.graphite<c)return;P.graphite-=c;P.margin[k]=(P.margin[k]||0)+1}
function redraw(){if(P.best<39||boss||run)return;P.graphite+=redrawGain();P.redraws++;P.page=P.best=P.kills=0;P.grudge={};P.ready=false;P.cleared=[];P.lvl=1;P.xp=0;P.tree={};mReset();
  for(const k in P.roster)P.roster[k]={lvl:1,xp:0,tree:{}};foes=[];minions=[];fx=[];endArt();hero.hp=maxHp();toast('The book is redrawn. You are stronger.')}
function switchClass(id){if(boss||run||id===P.cls)return;P.roster[P.cls]={lvl:P.lvl,xp:P.xp,tree:P.tree};const r=P.roster[id]||{lvl:Math.max(1,P.lvl>>1),xp:0,tree:{}};
  endArt();ult=null;fx=[];minions=[];shots=[];if(P.pact===id)P.pact=null;P.band=P.band.map(x=>x===id?P.cls:x);if(!P.freed.includes(P.cls))P.freed.push(P.cls);P.cls=id;P.lvl=r.lvl;P.xp=r.xp;P.tree=r.tree;hero.artI=0;dirtyStats();mReset();hero.hp=maxHp();makeMoves()}

// ---- totals, procs and what happens on every kill ----
let totals=null,totalsAge=0,procDepth=0,streak=0,streakT=0;
function dirtyStats(){totals=null}
function calcTotals(){
  const t={};addTree(t);
  if(P.cls){t.dmg=(t.dmg||0)+mastery()*2;t.hp=(t.hp||0)+mastery()}
  if(P.cls){buildStats(t);modeStats(t);boonStats(t)}
  for(const [k,,v] of MARGIN)t[k]=(t[k]||0)+v*(P.margin[k]||0);
  if(P.cls){const e=currentEvent(),w=WEEKDAY[new Date().getDay()];t[e.stat]=(t[e.stat]||0)+e.amt;t[w[1]]=(t[w[1]]||0)+w[2]}
  return t;
}
const extraBonus=k=>((totals||(totals=calcTotals()))[k]||0)/100;
function onKill(e){
  if(e.type==='brute')count('elites');streak++;streakT=2;
  const ev=currentEvent();if(Math.random()<.06)P.tokens[ev.id]=(P.tokens[ev.id]||0)+1;
  if(extraBonus('steal'))hero.hp=Math.min(maxHp(),hero.hp+maxHp()*extraBonus('steal')*.1);
  if(extraBonus('charge')&&Math.random()<extraBonus('charge'))charge=Math.min(NEED,charge+1);
}

// ---- sound, synthesized so there is nothing to download ----
let AC=null,last_={};
addEventListener('pointerdown',()=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}});
function tone(f0,f1,dur,type='square',vol=.05,delay=0){const t=AC.currentTime+delay,o=AC.createOscillator(),v=AC.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+dur);v.gain.setValueAtTime(vol*SET.sfx*1.25,t);v.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(v).connect(AC.destination);o.start(t);o.stop(t+dur)}
const SFX={hit:()=>tone(220,90,.06,'square',.02),kill:()=>tone(440,110,.1,'triangle',.04),art:()=>{tone(200,900,.22,'sawtooth',.03);tone(900,300,.18,'triangle',.03,.15)},move:()=>{tone(120,700,.3,'sawtooth',.05);tone(60,40,.3,'sine',.12)},
ult:()=>{tone(80,35,1.6,'sine',.2);tone(150,1200,1,'sawtooth',.04);tone(1200,60,.9,'square',.05,1.1)},level:()=>[523,659,784,1047].forEach((f,i)=>tone(f,f,.14,'triangle',.07,i*.08)),loot:()=>{tone(988,988,.08,'triangle',.06);tone(1319,1319,.16,'triangle',.06,.08)},
boss:()=>{tone(70,45,.8,'sawtooth',.14);tone(73,47,.8,'sawtooth',.1,.1)},block:()=>{tone(1500,900,.12,'square',.06);tone(90,60,.15,'sine',.15)},boom:()=>tone(140,35,.25,'sawtooth',.06)};
function sfx(n){if(!AC||!P.sound||!SET.sfx||document.hidden)return;const now=performance.now();if(now-(last_[n]||0)<(n==='hit'||n==='kill'?90:120))return;last_[n]=now;try{SFX[n]()}catch(e){}}
