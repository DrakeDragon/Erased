// Simulation: hero, foes, moves, loot, progress and saving.
const W=400,TAU=Math.PI*2,SAVE='erased.v1';
let H=600,floors=[150,285,420,555];
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>1-Math.pow(1-t,3),pick=a=>a[Math.random()*a.length|0];

const fresh=()=>({cls:null,style:{line:0,head:0,extra:0},own:{line:[0,1],head:[0,1,2],extra:[0,1]},lvl:1,xp:0,page:0,best:0,kills:0,total:0,ready:false,
  tree:{},keys:1,frags:0,sealed:0,ink:0,gear:[],eq:[null,null,null],powers:[],eqp:[],relics:[],band:[],freed:[],bounty:{n:0,at:0},cleared:[],auto:true,fx:!matchMedia('(prefers-reduced-motion:reduce)').matches,t:Date.now()});
let P=fresh();
function load(raw){try{const d=JSON.parse(raw);if(d&&typeof d==='object'&&CLS[d.cls]){P=Object.assign(fresh(),d);return true}}catch(e){}return false}
function save(){P.t=Date.now();P.clock=Math.max(P.clock||0,P.t);try{localStorage.setItem(SAVE,JSON.stringify(P))}catch(e){}}

const hero={x:200,y:555,f:3,face:1,swing:0,cd:0,jump:null,walk:0,hp:100,dead:0};
let foes=[],bits=[],souls=[],fx=[],minions=[],texts=[],boss=null,ult=null,plane=null;
let cds=[0,0],charge=0,shake=0,freeze=0,flash=0,T=0,spawnT=0,planeT=45,stopT=0,dirty=true;
const NEED=80;
const toasts=[];
const toast=s=>toasts.push(s);

// ---- stats ----
function bonus(k){
  let v=0;
  for(const id of P.eq){const g=P.gear.find(g=>g.id===id);if(g&&g.stat===k)v+=g.val}
  for(const i of P.eqp)if(CH[i].stat===k)v+=CH[i].amt;
  for(const i of P.relics)if(RELICS[i][1]===k)v+=RELICS[i][2];
  return v/100+extraBonus(k);
}
const nodes=i=>P.tree['p'+i]||0, key=i=>!!P.tree['k'+i], fused=i=>!!P.tree['f'+i];
const spent=()=>[0,1,2].reduce((a,i)=>a+nodes(i)+(key(i)?3:0)+(fused(i)?2:0),0)+[3,4,5].reduce((a,i)=>a+(key(i)?3:0),0)+treeSpent();
const points=()=>P.lvl-spent();
const dmg=()=>(3+P.lvl*.9)*Math.pow(1.03,P.lvl)*(1+bonus('dmg'))*(key(0)?1.7:1)*(key(2)?.8:1)*(P.band.length?1.05:1)*(P.cls?mDmg()*pageDmg()*(BAL[P.cls]||1):1);
const maxHp=()=>(120+P.lvl*14)*Math.pow(1.025,P.lvl)*(1+bonus('hp'))*(key(0)?.6:1);
const xpNeed=()=>Math.floor(25*Math.pow(P.lvl,1.75)*(1+clamp((P.lvl-4)/12,0,1)*2)*(1+Math.max(0,P.lvl-40)*.02));
const atkGap=()=>.36/(1+bonus('spd'))/(key(1)?1.6:1)/(P.cls?mSpd():1);
const moveCd=i=>CLS[P.cls].moves[i].cd*power(i).cd/(1+bonus('mcd'));
const chapterOf=p=>p/4|0;
const theme=()=>CH[chapterOf(P.page)%CH.length];
const foeHp=(p=fightPage())=>7*Math.pow(1.115,Math.min(100,p))*Math.pow(1.016,clamp(p-30,0,70))*Math.pow(1.05,clamp(p-100,0,100))*Math.pow(1.022,Math.max(0,p-200))*(1+chapterOf(p)/5|0)*(run?run.hp:1);
const foeAtk=(p=fightPage())=>3.4*Math.pow(1.092,Math.min(100,p))*Math.pow(1.028,clamp(p-100,0,100))*Math.pow(1.012,Math.max(0,p-200))*(run?run.atk:1);
function power(i){const n=nodes(i);return{dmg:(n>=1?1.4:1)*(n>=5?2:1)*(n>=6?1.5:1)*(n>=8?1.6:1)*(key(1)?.75:1),cd:(n>=2?.8:1)*(n>=7?.8:1),size:n>=3?1.45:1,echo:n>=4,gold:n>=5,n}}

// ---- spawning and damage ----
function spawn(minion){
  const side=Math.random()<.5?-1:1,r=Math.random(),f=Math.random()*4|0;
  const type=r<.08?'brute':r<.2?'runner':r<.3?'thrower':'walker';
  const k={brute:[5,.9,2],runner:[.6,1.8,.7],thrower:[.8,.8,1],walker:[1,1,1]}[type];
  foes.push({x:side<0?-18:W+18,y:floors[f],f,face:-side,type,hp:foeHp()*k[0],max:foeHp()*k[0],sp:rnd(34,54)*k[1],atk:foeAtk()*k[2],walk:rnd(0,6),hit:0,jump:null,hop:rnd(2,6),cool:rnd(.5,1.5),minion});
}
function jumpTo(a,f,x){a.jump={x0:a.x,y0:a.y,x1:clamp(x,16,W-16),f,t:0,d:a===hero?.32:.55}}
// how far apart two fighters stand so the weapon, not the body, does the touching
function standoff(e){
  const w=P.cls&&CLS[P.cls].weapon,base=e.boss?(e.big?66:58):e.type==='brute'?48:42;
  return base+(w==='daggers'?-9:w==='spear'?7:0);
}
// nobody is left standing inside the hero: foes are nudged out to arm's length, the hero steps back from a boss
function spacing(dt){
  if(hero.art||hero.jump||hero.dead||ult)return;
  for(const e of living()){
    if(e.jump||e.f!==hero.f)continue;
    const d=e.x-hero.x,gap=standoff(e);if(Math.abs(d)>=gap-1)continue;
    if(e.rank>0){const want=gap+Math.min(e.rank,5)*11;if(Math.abs(d)<want-1)e.x=clamp(e.x+(Math.sign(d)||1)*Math.min(want-Math.abs(d),120*dt),8,W-8);continue}
    const side=Math.sign(d)||hero.face,step=Math.min(gap-Math.abs(d),260*dt),heroRoom=hero.x-side*step>16&&hero.x-side*step<W-16,foeRoom=e.x+side*step>8&&e.x+side*step<W-8;
    if(e.boss?heroRoom:!foeRoom&&heroRoom)hero.x-=side*step;else if(foeRoom)e.x+=side*step;
  }
}
function doJump(a,dt){
  const j=a.jump;j.t+=dt/j.d;const t=Math.min(j.t,1);
  a.x=j.x0+(j.x1-j.x0)*t;a.y=j.y0+(floors[j.f]-j.y0)*t-Math.sin(t*Math.PI)*(j.f<a.f?48:26);
  if(t>=1){a.f=j.f;a.y=floors[j.f];a.jump=null}
}
function burst(x,y,c,n,sp=180){
  if(!P.fx)n=Math.ceil(n/3);
  for(let i=0;i<n;i++){const a=rnd(0,TAU),v=rnd(30,sp);bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,life:rnd(.3,.8),max:.8,r:rnd(1.5,4),c})}
}
let onStain=()=>{};
function hurt(e,d,dir,col){
  if(e.dead||(e.boss&&e!==boss))return;
  const crit=Math.random()<.05+bonus('crit');if(crit)d*=2.5+bonus('critd');
  if(e.boss)d*=(1+bonus('boss'))*grudgeMul()*(BOSSBAL[P.cls]||1);sfx('hit');
  e.hp-=d;e.hit=.12;mHit(e,d);if(e.dead)return;
  if(P.tree.p0>=1&&P.cls==='blood')hero.hp=Math.min(maxHp(),hero.hp+d*.02);
  if(e.boss){if(e.hp<=0)bossWin();else if(crit)burst(e.x,e.y-70,'#fff',6);return}
  if(e.hp>0){e.x=clamp(e.x+dir*8,8,W-8);return}
  e.dead=true;
  const c=theme().foe;
  burst(e.x,e.y-24,c,14);burst(e.x,e.y-24,col||CLS[P.cls].color,5);
  for(let i=0;i<(P.fx?4:1);i++)bits.push({x:e.x,y:e.y-rnd(8,34),vx:rnd(-40,170)*dir,vy:rnd(-220,-40),life:.8,max:.8,len:rnd(9,17),a:rnd(0,TAU),va:rnd(-14,14),c});
  bits.push({x:e.x,y:e.y-38,vx:rnd(40,140)*dir,vy:-190,life:.9,max:.9,r:6,c});
  onStain(e.x,e.y,dir,c);
  if(souls.length<30)souls.push({x:e.x,y:e.y-24,vx:rnd(-90,90),vy:rnd(-160,-60),t:0});
  sfx('kill');splash(e.x,e.y-26);reward(e);onKill(e);mKill(e);
}
function gainXp(n){
  P.xp+=n;
  while(P.xp>=xpNeed()){P.xp-=xpNeed();P.lvl++;sfx('level');const n=ART_LEVELS.indexOf(P.lvl);if(n>0){toast('New art: '+ARTS[P.cls][n].name+'!');hero.artI=n-1}hero.hp=maxHp();toast('Level '+P.lvl+'! Skill point earned');burst(hero.x,hero.y-30,'#6bd6ff',30);flash=.25}
}
function reward(e){
  P.total++;charge=Math.min(NEED,charge+1);
  gainXp(Math.ceil((2+P.page*.6)*(e.type==='brute'?3:1)*(1+bonus('xp'))*(key(2)?1.5:1)));
  P.bestiary=P.bestiary||{};P.bestiary[e.type]=(P.bestiary[e.type]||0)+1;
  if(run)run.got=(run.got||0)+1;
  if(!e.minion&&!boss&&!run&&P.kills<KILLS_PER_PAGE){P.kills++;if(P.kills>=KILLS_PER_PAGE){P.ready=true;toast('The page is cleared. The boss is waiting!')}}
  const luck=1+bonus('luck');
  if(Math.random()<.16){const n=Math.ceil((1+P.page*.2)*(1+bonus('ink')));P.ink+=n;text('+'+n+' ink',e.x,e.y-44,'#3a7bd5',11)}
  if(Math.random()<.012*luck)addGear(rollGear(0));
  if(Math.random()<.0007*luck){P.sealed++;toast('Rare find: a Sealed Envelope ✉');text('✉ SEALED',e.x,e.y-52,'#b8860b',16)}
  if(Math.random()<.0007*luck){addFrag('A torn key piece fell out!')}
  if(P.total-P.bounty.at>=bountyGoal()){P.bounty.at=P.total;P.bounty.n++;addFrag('Bounty done!');P.ink+=50+P.page*5}
  dirty=true;
}
const bountyGoal=()=>400+P.bounty.n*100;
function addFrag(why){P.frags++;if(P.frags>=5){P.frags-=5;P.keys++;toast('🔑 A whole KEY is forged!')}else toast(why+' Key piece '+P.frags+'/5')}
let gid=Date.now();
function rollGear(min){
  const r=Math.random()*(1-bonus('luck')*.1),t=Math.max(min,r<.004?4:r<.025?3:r<.09?2:r<.3?1:0);
  const stat=pick(['dmg','dmg','hp','crit','xp','spd','ink','luck']),base={dmg:4,hp:6,crit:1,xp:4,spd:2,ink:8,luck:3}[stat];
  return{id:++gid,slot:Math.random()*3|0,tier:t,stat,base:Math.round(base*RARITY[t][2]*(1+chapterOf(P.page)*.12)),up:0,val:0};
}
function addGear(g){
  g.val=g.base;const cur=P.gear.find(x=>x.id===P.eq[g.slot]);
  P.gear.push(g);if(!cur){P.eq[g.slot]=g.id}
  if(g.tier>=2)toast(RARITY[g.tier][0]+' '+SLOTS[g.slot]+' found');
  if(P.gear.length>40){const spare=P.gear.filter(x=>!P.eq.includes(x.id)).sort((a,b)=>a.tier-b.tier||a.val-b.val)[0];salvage(spare.id)}
}
function salvage(id){const g=P.gear.find(x=>x.id===id);if(!g||P.eq.includes(id))return;P.ink+=Math.round(5*RARITY[g.tier][2]);P.gear=P.gear.filter(x=>x!==g)}
const upCost=g=>Math.round(30*RARITY[g.tier][2]*Math.pow(1.4,g.up));
function upgrade(g){const c=upCost(g);if(P.ink<c||g.up>=30)return;P.ink-=c;g.up++;g.val=Math.round(g.base*(1+g.up*.15))}
function openSealed(){
  if(P.keys<1||P.sealed<1)return null;P.keys--;P.sealed--;count('envelopes');sfx('loot');
  const r=Math.random();
  if(r<.22){const opts=[];for(const k in COSMETICS)COSMETICS[k].forEach((n,i)=>{if(!P.own[k].includes(i))opts.push([k,i,n])});
    if(opts.length){const [k,i,n]=pick(opts);P.own[k].push(i);save();return{title:n+' style',sub:'A new look for your figure',color:'#ff4fd8'}}}
  if(r<.34){const i=Math.random()*RELICS.length|0;P.relics.push(i);save();const R=RELICS[i];return{title:R[0],sub:'Relic: +'+R[2]+'% '+STATNAME[R[1]]+', forever',color:'#ffd23f'}}
  const g=rollGear(1);addGear(g);save();return{title:RARITY[g.tier][0]+' '+SLOTS[g.slot],sub:'+'+g.val+'% '+STATNAME[g.stat],color:RARITY[g.tier][1]};
}

// ---- bosses ----
function startBoss(daily){
  if((!daily&&!P.ready)||boss||run||hero.dead)return;
  const ch=chapterOf(P.page)%CH.length,big=daily===true||P.page%4===3,hp=foeHp()*(daily===true?200:big?420:170);sfx('boss');
  foes=[];minions=[];endArt();
  boss={boss:true,big,x:330,y:floors[3],f:3,face:-1,hp,max:hp,atk:foeAtk()*(big?9:6),walk:0,hit:0,jump:null,name:daily===true?'Nemesis of the Day':big?theme().boss:theme().boss+"'s Herald",daily:daily===true,time:big?90:60,tele:0,next:3,blocked:false,hop:3,ch};
  foes.push(boss);hero.hp=maxHp();shake=14;flash=.5;bossTaunt(ch,boss.name);
}
function bossEnd(){endArt();shots=[];boss=null;foes=[];hero.hp=maxHp();hero.dead=0}
function bossFail(why){if(run)return endRun(false);if(!boss.daily){P.grudge=P.grudge||{};const id='p'+P.page;P.grudge[id]=(P.grudge[id]||0)+1;if(P.grudge[id]<=30)why+=' Grudge +'+P.grudge[id]*10+'% against this boss.'}bossEnd();toast(why+' Grow stronger and challenge again.')}
function bossWin(){
  const b=boss;b.dead=true;burst(b.x,b.y-60,theme().foe,70,330);burst(b.x,b.y-60,'#fff',40,380);shake=18;flash=1;count('bosses');sfx('level');
  if(run){run.at++;if(run.at>=run.list.length)endRun(true);else{hero.hp=Math.min(maxHp(),hero.hp+maxHp()*.35);endArt();shots=[];boss=null;rushBoss()}return}
  if(!b.daily&&P.grudge)delete P.grudge['p'+P.page];
  if(b.daily){P.daily.nemesis=true;grant('keys',1);grant('stamps',60);bossEnd();save();return}
  const id='p'+P.page,first=!P.cleared.includes(id);
  if(first){
    P.cleared.push(id);
    if(b.big){P.keys++;P.sealed++;toast('Chapter boss down! +1 key, +1 envelope');
      if(!P.powers.includes(b.ch)){P.powers.push(b.ch);if(P.eqp.length<3)P.eqp.push(b.ch);toast('Stolen power: '+CH[b.ch].power)}
      const next=CLASSES.find(c=>c.id!==P.cls&&!P.freed.includes(c.id));
      if(next){P.freed.push(next.id);if(P.band.length<2)P.band.push(next.id);toast(next.name+' was redrawn and joins you!')}
    }else addFrag('The herald dropped something.')
  }else P.ink+=100+P.page*10;
  gainXp(Math.ceil((60+P.page*30)*(b.big?3:1)));
  bossEnd();
  if(P.page===lastPage()-1&&first)toast('The last page is yours. The Endless Margins open.');
  P.page++;P.best=Math.max(P.best,P.page);P.kills=0;P.ready=false;
  save();dirty=true;
}
function travel(p){if(boss||run||p>P.best)return;endArt();mReset();shots=[];P.page=p;P.kills=P.cleared.includes('p'+p)?KILLS_PER_PAGE:0;P.ready=P.kills>=KILLS_PER_PAGE;foes=[];minions=[];fx=[];dirty=true}
function block(){if(boss&&boss.tele>0&&!boss.blocked){boss.blocked=true;sfx('block');flash=.3;text('BLOCKED!',hero.x,hero.y-60,'#2a9d8f',18)}}

function text(s,x,y,c,size=17){texts.push({s,x,y,c,size,t:0});if(texts.length>14)texts.shift()}

// ---- moves ----
const living=()=>foes.filter(e=>!e.dead);
const nearest=(x,f)=>living().sort((a,b)=>(Math.abs(a.x-x)+Math.abs(a.f-f)*130)-(Math.abs(b.x-x)+Math.abs(b.f-f)*130));
function cast(i){
  if(!P.cls||ult||hero.dead||hero.jump)return;
  const cls=CLS[P.cls];
  if(i===2){if(charge<NEED)return;charge=0;count('moves');startUlt(cls,1);return}
  if(cds[i]>0)return;
  count('moves');cds[i]=moveCd(i);hero.swing=.4;flash=.18;moveFx(cls,i,hero,1);pageHook('cast',i);
}

function updateFx(o,dt){o.t+=dt;if(o.type==='later'&&o.t>=o.life)o.run()}
function update(dt){
  T+=dt;
  if(!P.cls)return;
  shake=Math.max(0,shake-dt*24);flash=Math.max(0,flash-dt*1.8);
  updateBits(dt);updateArtFx(dt);mTick(dt);
  totalsAge+=dt;if(totalsAge>.5){totalsAge=0;totals=null}
  streakT-=dt;if(streakT<=0)streak=0;
  if(ult){endArt();updateUlt(dt);foes=foes.filter(e=>!e.dead);return}
  cds=cds.map(v=>Math.max(0,v-dt));stopT=Math.max(0,stopT-dt);
  const max=maxHp();
  if(hero.dead){hero.dead-=dt;if(hero.dead<=0){hero.dead=0;hero.hp=max;foes=[]}return}
  hero.hp=Math.min(max,hero.hp+max*.025*dt*(1+bonus('regen')));
  hero.artCd=(hero.artCd||0)-dt;

  runTick(dt);
  if(!boss){spawnT-=dt;const cap=crowdCap(),have=living().length;if((spawnT<=0||have<cap*.3&&spawnT<1)&&have<cap){const n=Math.min(cap-have,2+(Math.random()*4|0)+(cap/8|0)+(Math.random()<bonus('swarm')?2:0)+(run&&run.swarm?3:0));for(let i=0;i<n;i++){spawn();if(Math.random()<.25){const e=foes[foes.length-1];e.f=hero.f;e.y=floors[e.f]}}spawnT=run?rnd(1,1.5):rnd(1.8,2.8)}}

  arsenalTick(dt);rankFoes();

  // hero hunts the nearest foe
  hero.cd-=dt;hero.swing=Math.max(0,hero.swing-dt);
  const tgt=living().filter(e=>e.x>4&&e.x<W-4).sort((a,b)=>(Math.abs(a.x-hero.x)+Math.abs(a.f-hero.f)*130)-(Math.abs(b.x-hero.x)+Math.abs(b.f-hero.f)*130))[0];
  const ranged=['bow','staff','strings','brush'].includes(CLS[P.cls].weapon),reach=ranged?120:tgt?standoff(tgt)+6:48;
  if(hero.art)updateArt(dt);
  else if(hero.jump)doJump(hero,dt);
  else if(tgt&&hero.artCd<=0&&unlocked()>1&&tgt.f===hero.f&&Math.abs(tgt.x-hero.x)<170){
    hero.artI=(hero.artI||0)%(unlocked()-1)+1;
    if(startArt(hero.artI))hero.artCd=hero.art.dur+1.5/(1+bonus('spd')+bonus('artcd'))/(key(1)?1.6:1);
  }
  else if(tgt){
    const dx=tgt.x-hero.x;if(Math.abs(dx)>3)hero.face=Math.sign(dx);
    if(tgt.f!==hero.f){if(hero.swing<=0)jumpTo(hero,hero.f+Math.sign(tgt.f-hero.f),hero.x+clamp(dx-hero.face*standoff(tgt),-90,90))}
    else if(Math.abs(dx)>reach){hero.x+=hero.face*165*dt;hero.walk+=dt*16}
    else if(hero.cd<=0){
      hero.cd=atkGap()/(frenzy>0?2:1);hero.swing=.24;
      if(ranged){fx.push({type:'shot',t:0,life:.14,c:CLS[P.cls].color,x:hero.x,y:hero.y-28,x2:tgt.x,y2:tgt.y-24});hurt(tgt,dmg(),hero.face);
        for(const e of living().filter(e=>e!==tgt&&e.f===tgt.f&&(e.x-hero.x)*hero.face>0).slice(0,Math.min(4,P.lvl/15|0)))hurt(e,dmg()*.7,hero.face)}
      else for(const e of living())if(e.f===hero.f&&(e.x-hero.x)*hero.face>-14&&Math.abs(e.x-hero.x)<reach+14+Math.min(70,P.lvl))hurt(e,dmg(),hero.face);
      if(++comboHits>=5){comboHits=0;finisher()}
      mBasic(tgt);shake=Math.max(shake,1.5);
    }
  }
  if(P.auto){
    const n=living().length,big=boss?1:0;
    if(cds[0]<=0&&(n>=3||big))cast(0);
    if(cds[1]<=0&&(n>=6||big))cast(1);
    if(charge>=NEED&&(n>=9||big))cast(2);
  }

  // allies from the war band
  P.band.forEach((id,i)=>{
    let a=allies[i];if(!a||a.id!==id)a=allies[i]={id,x:60+i*280,y:floors[i],f:i,face:1,walk:0,swing:0,cd:1,skill:4+i*3,jump:null};
    a.cd-=dt;a.skill-=dt;a.swing=Math.max(0,a.swing-dt);
    if(a.jump)return doJump(a,dt);
    const e=nearest(a.x,a.f)[0];if(!e)return;
    a.face=Math.sign(e.x-a.x)||1;
    if(e.f!==a.f)jumpTo(a,a.f+Math.sign(e.f-a.f),a.x+a.face*40);
    else if(Math.abs(e.x-a.x)>44){a.x+=a.face*120*dt;a.walk+=dt*13}
    else if(a.cd<=0){a.cd=.7;a.swing=.24;hurt(e,dmg()*.35,a.face,CLS[id].color)}
    if(a.skill<=0&&!a.jump){a.skill=12;moveFx(CLS[id],0,a,.3,true)}
  });
  allies.length=P.band.length;

  if(stopT<=0)for(const e of living()){
    e.hit=Math.max(0,e.hit-dt);e.jab=Math.max(0,(e.jab||0)-dt);
    if(e.boss){updateBoss(e,dt);if(!boss)break;continue}
    if(e.stun>0){e.stun-=dt;continue}
    if(e.jump){doJump(e,dt);continue}
    const dx=hero.x-e.x;e.face=Math.sign(dx)||1;e.hop-=dt;e.cool-=dt;
    if(e.f!==hero.f){if(e.hop<=0&&e.x>20&&e.x<W-20){e.hop=rnd(3,7);jumpTo(e,e.f+Math.sign(hero.f-e.f),e.x+rnd(-50,50));continue}}
    const range=e.type==='thrower'?110:standoff(e)+2+Math.min(e.rank||0,5)*11;
    if(Math.abs(dx)>range||e.f!==hero.f){e.x+=e.face*e.sp*dt;e.walk+=dt*e.sp*.17}
    else if(e.cool<=0&&(e.rank||0)<3){e.cool=1.3;e.jab=.25;hero.hp-=mHurt(e.atk*(1-Math.min(.6,bonus('guard'))));if(e.type==='thrower')fx.push({type:'shot',t:0,life:.18,c:theme().foe,x:e.x,y:e.y-28,x2:hero.x,y2:hero.y-24})}
  }

  spacing(dt);

  armyUpdate(dt);
  for(const o of [...fx])updateFx(o,dt);
  fx=fx.filter(o=>o.t<o.life);
  foes=foes.filter(e=>!e.dead);

  if(hero.hp<=0){
    if(boss)bossFail('You were erased.');else if(run)endRun(false);else{endArt();hero.dead=2.5;burst(hero.x,hero.y-25,'#17141b',50);toast('Erased! Redrawing you…')}
  }
  // active moment: a golden paper plane carries a key piece
  planeT-=dt;
  if(!plane&&planeT<=0){plane={x:-30,y:rnd(60,H-90),t:0};toast('A golden paper plane! Tap it!')}
  if(plane){plane.t+=dt;plane.x=-30+plane.t*66;if(plane.x>W+30){plane=null;planeT=rnd(70,140)}}
}
const allies=[];
function updateBoss(b,dt){
  b.time-=dt;if(b.time<=0)return bossFail('Out of time.');
  if(b.jump)return doJump(b,dt);
  const dx=hero.x-b.x;b.face=Math.sign(dx)||1;
  if(b.tele>0){
    b.tele-=dt;
    if(b.tele<=0){shake=15;burst(b.tx,floors[b.tf]-5,theme().foe,30,260);
      if(hero.f===b.tf&&Math.abs(hero.x-b.tx)<85)hero.hp-=mHurt(b.atk*(b.blocked?.2:1)*(1-Math.min(.6,bonus('guard'))));
      b.next=rnd(2.5,4);if(b.big&&Math.random()<.6)for(let i=0;i<5;i++)spawn(true)}
    return;
  }
  b.next-=dt;
  if(b.f!==hero.f&&b.next<1.5){jumpTo(b,hero.f,hero.x-b.face*standoff(b));return}
  if(Math.abs(dx)>standoff(b)+2){b.x+=b.face*48*dt;b.walk+=dt*7}
  if(b.next<=0){b.tele=1.1;b.tx=hero.x;b.tf=hero.f;b.blocked=false}
}
function updateBits(dt){
  for(const p of bits){p.life-=dt;p.vy+=500*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.len)p.a+=p.va*dt}
  bits=bits.filter(p=>p.life>0);if(bits.length>420)bits.splice(0,bits.length-420);
  for(const s of souls){s.t+=dt;const dx=hero.x-s.x,dy=hero.y-28-s.y,d=Math.hypot(dx,dy)||1,pull=s.t<.3?0:900+s.t*900;
    s.vx=(s.vx+dx/d*pull*dt)*.94;s.vy=(s.vy+dy/d*pull*dt)*.94;s.x+=s.vx*dt;s.y+=s.vy*dt;if((s.t>.35&&d<18)||s.t>2.5)s.gone=true}
  souls=souls.filter(s=>!s.gone);
  for(const t of texts)t.t+=dt;texts=texts.filter(t=>t.t<1);
}
function tap(x,y){
  count('taps');
  if(plane&&Math.hypot(x-plane.x,y-plane.y)<38){count('planes');sfx('loot');burst(plane.x,plane.y,'#ffcc33',40,260);plane=null;planeT=rnd(70,140);P.ink+=30+P.page*4;addFrag('Caught it!');return}
  if(boss&&boss.tele>0)return block();
  tapFoe(x,y);
}
// Progress while the game was closed: kills and loot, never past a boss.
function offline(){
  const s=Math.min((Date.now()-P.t)/1000,8*3600*(1+bonus('offline')));if(s<60||!P.cls||run)return null;
  const n=Math.floor(s*.5),xp=Math.ceil(n*(2+P.page*.6)*(1+bonus('xp'))*.6),ink=Math.round(n*.1*(1+P.page*.2)),env=Math.min(3,Math.floor(n*.0003)),before=P.lvl;
  P.total+=n;P.ink+=ink;P.sealed+=env;charge=NEED;
  if(P.kills<KILLS_PER_PAGE){P.kills=Math.min(KILLS_PER_PAGE,P.kills+n);P.ready=P.kills>=KILLS_PER_PAGE}
  gainXp(xp);toasts.length=0;save();
  return{min:Math.round(s/60),n,ink,env,lv:P.lvl-before};
}
