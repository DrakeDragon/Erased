// Every class plays by its own rule. A talent raises one number of that rule; a capstone bends it.
const BAL={butcher:1.5,grave:1.3,hex:1.18,blood:1.16,samurai:1.24,mirror:1.07,storm:1.1};
const BOSSBAL={reaper:1.2,blood:2,bone:.87,chrono:1.3,hex:.81,butcher:1.7,puppet:.72,storm:.72,ink:.93,grave:1.35};
let CTX=null,STATES={},MS={},mfx=0;
const flag=b=>!!P.tree['c'+CTX+b];
const mastery=(cls=P.cls)=>Math.min(150,Math.floor(Math.sqrt(((P.mastery||{})[cls]||0)/300)));
const mReset=()=>{STATES={}};
const col=()=>CLS[CTX].color;
// run a piece of one class's rule with that class's own numbers and memory
function as(id,fn){const c=CTX,m=MS;CTX=id;MS=STATES[id]||(STATES[id]={});const r=fn(MECH[id]);CTX=c;MS=m;return r}
const mechIds=()=>{const p=P.pact;return p&&p!==P.cls&&MECH[p]?[P.cls,p]:[P.cls]};
const around=(x,f,r)=>living().filter(e=>e.f===f&&Math.abs(e.x-x)<r);
const zapFx=(x,y,x2,y2,c)=>fx.push({type:'shot',t:0,life:.2,c:c||col(),x,y,x2,y2});
const mdm=(e,m)=>{if(e&&!e.dead){mfx++;hurt(e,dmg()*m,Math.sign(e.x-hero.x)||1,col());mfx--}};
const ally=(kind,x,f,life,str,size=1)=>{if(minions.length<16)minions.push({x:clamp(x,10,W-10),y:floors[f],f,face:hero.face,kind,c:col(),life,cd:.3,walk:rnd(0,6),jump:null,dmg:dmg()*str*(1+bonus('summon')),size})};
const boomAt=(x,f,r,m)=>{burst(x,floors[f]-20,col(),22,260);for(const e of around(x,f,r))mdm(e,m)};
function V(k){
  const d=MECH[CTX];let v=d.base[k];
  for(const br of BRANCHES[CTX])for(const n of br.rows.flat())if(n.param===k)v+=n.val*rank(n.id);
  return v;
}
// power grows again at mastery 25, 50, 75 and 100
const mpow=()=>(1+.25*Math.floor(mastery(CTX)/25))*(CTX===P.cls?1+.25*[0,1,2].reduce((a,b)=>a+(P.tree['a'+CTX+b]?1:0)+(P.tree['z'+CTX+b]?1:0),0):.7);

const MECH={
reaper:{name:'Souls',text:'Kills bank souls. A full bank looses spirit skulls that hunt.',base:{cap:12,skulls:4,power:4,gain:1},
 labels:{cap:'soul needed (lower is better)',skulls:'skull per volley',power:'skull damage',gain:'soul per kill'},
 talents:['Deep Pockets,cap,-.3;Fat Lantern,power,.3;Twin Jaws,skulls,.4;Greedy Hand,gain,.08','Choir Voices,skulls,.4;Short Roll Call,cap,-.3;Loud Names,power,.3;Crowded Ferry,skulls,.4','Fine Print,power,.5;Interest,gain,.08;Early Closing,cap,-.3;Compound Debt,power,.5'],
 caps:['Skull hits heal you','Each volley also raises ghosts','A third of volleys fire twice'],
 kill(){MS.v=(MS.v||0)+V('gain');if(MS.v>=Math.max(4,V('cap'))){MS.v=0;const go=()=>{const n=Math.round(V('skulls'));for(let i=0;i<n;i++)(MS.sk=MS.sk||[]).push({x:hero.x,y:hero.y-30,a:-1.57+(i-n/2)*.5,t:-i*.06})};go();if(flag(2)&&Math.random()<.35)go();if(flag(1))for(let i=0;i<3;i++)ally('ghost',hero.x+rnd(-60,60),hero.f,6,.6);sfx('art')}},
 tick(dt){for(const s of MS.sk||[]){s.t+=dt;if(s.t<0)continue;const e=nearest(s.x,hero.f)[0];const tx=e?e.x:hero.x,ty=e?e.y-24:40,want=Math.atan2(ty-s.y,tx-s.x);s.a+=Math.atan2(Math.sin(want-s.a),Math.cos(want-s.a))*Math.min(1,dt*9);s.x+=Math.cos(s.a)*330*dt;s.y+=Math.sin(s.a)*330*dt;
   if(e&&Math.hypot(e.x-s.x,e.y-24-s.y)<(e.boss?50:20)){mdm(e,V('power')*mpow());if(flag(0))hero.hp=Math.min(maxHp(),hero.hp+maxHp()*.015);s.dead=true;burst(s.x,s.y,col(),8)}if(s.t>2.5)s.dead=true}MS.sk=(MS.sk||[]).filter(s=>!s.dead)},
 draw(){for(const s of MS.sk||[])if(s.t>=0){dot(s.x,s.y,7,col());dot(s.x-2.5,s.y-1,1.8,'#111');dot(s.x+2.5,s.y-1,1.8,'#111')}},
 gauge:()=>(MS.v||0)/Math.max(4,V('cap'))},
blood:{name:'Rage',text:'Fighting and bleeding fill Rage. Full Rage is a frenzy that drinks health back.',base:{gain:2,dur:6,power:50,leech:1},
 labels:{gain:'rage per hit',dur:'second of frenzy',power:'% frenzy damage',leech:'% healing per frenzy hit'},
 talents:['Open Vein,leech,.15;Quick Temper,gain,.25;Long Draught,dur,.3;Red Appetite,leech,.15','Spiked Boss,power,4;Slow Pulse,dur,.3;Iron Temper,gain,.25;Heavy Rim,power,4','Scourge Marks,power,6;Short Fuse,gain,.3;Pyre Heart,dur,.3;Last Vow,power,6'],
 caps:['Kills during frenzy extend it','Damage you take lashes everything near you','Once a minute a killing blow leaves you standing'],
 hit(){if(MS.on>0)hero.hp=Math.min(maxHp(),hero.hp+maxHp()*V('leech')/100*.3);else{MS.v=(MS.v||0)+V('gain');if(MS.v>=100){MS.v=0;MS.on=V('dur');flash=.3;text('FRENZY',hero.x,hero.y-80,'',16)}}},
 kill(){if(MS.on>0&&flag(0))MS.on=Math.min(V('dur')*2,MS.on+.25)},
 hurt(n){if(!(MS.on>0))MS.v=Math.min(99,(MS.v||0)+n/maxHp()*120);if(flag(1))for(const e of around(hero.x,hero.f,90))mdm(e,2*mpow());
   if(flag(2)&&n>=hero.hp&&!(MS.cd>0)){MS.cd=60;MS.on=V('dur');text('STILL STANDING',hero.x,hero.y-80,'',15);return 0}return n},
 dmg:()=>MS.on>0?1+V('power')/100*mpow():1,
 tick(dt){MS.on=Math.max(0,(MS.on||0)-dt);MS.cd=Math.max(0,(MS.cd||0)-dt)},
 draw(){if(MS.on>0){g.globalAlpha=.6;g.strokeStyle=col();g.lineWidth=3;for(let i=0;i<5;i++){const a=T*6+i*1.256;line(hero.x+Math.cos(a)*26,hero.y-26+Math.sin(a)*30,hero.x+Math.cos(a)*36,hero.y-26+Math.sin(a)*42)}g.globalAlpha=1}},
 gauge:()=>MS.on>0?MS.on/V('dur'):(MS.v||0)/100},
bone:{name:'Corpses',text:'The fallen pile up. You keep raising them as skeletons.',base:{cap:6,every:4,str:60,life:8},
 labels:{cap:'corpse held',every:'second between raisings (lower is better)',str:'% skeleton damage',life:'second of skeleton life'},
 talents:['Mass Muster,cap,.5;Drill Sergeant,every,-.12;Hard Marrow,str,5;Long March,life,.5','Thick Skull,life,.6;Plate Makers,str,4;Bone Yard,cap,.6;Fused Joints,life,.6','Heavy Femur,str,7;Fast Knit,every,-.12;Deep Ossuary,cap,.4;Titan Marrow,str,7'],
 caps:['Fallen skeletons become corpses again','Each skeleton blocks damage and mends you','Full corpse piles fuse into a giant'],
 kill(){MS.v=Math.min(Math.round(V('cap')),(MS.v||0)+1);if(flag(2)&&MS.v>=Math.round(V('cap'))&&!minions.some(m=>m.big)){MS.v=0;ally('skeleton',hero.x,hero.f,12,V('str')/100*5*mpow(),2.4);const m=minions.at(-1);if(m)m.big=true;shake=14}},
 tick(dt){MS.t=(MS.t||0)+dt;if(MS.t>=Math.max(.8,V('every'))&&MS.v>0){MS.t=0;MS.v--;const x=hero.x+rnd(-90,90);ally('skeleton',x,hero.f,V('life'),V('str')/100*mpow());burst(x,hero.y-10,col(),12)}
   const n=minions.filter(m=>m.kind==='skeleton').length;if(flag(1)&&n)hero.hp=Math.min(maxHp(),hero.hp+maxHp()*.004*n*dt);if(flag(0)&&n<(MS.n||0))MS.v=Math.min(Math.round(V('cap')),(MS.v||0)+MS.n-n);MS.n=n},
 hurt:n=>flag(1)?n*(1-Math.min(.5,minions.filter(m=>m.kind==='skeleton').length*.06)):n,
 draw(){for(let i=0;i<(MS.v||0);i++){const x=12+i*11,y=H-10;dot(x,y,4.5,col());dot(x-1.5,y,1,'#111');dot(x+1.5,y,1,'#111')}},
 gauge:()=>(MS.v||0)/Math.round(V('cap'))},
samurai:{name:'Stillness',text:'Focus gathers while you wait. Your next cut spends all of it.',base:{rate:1,max:4,power:80,wide:40},
 labels:{rate:'focus per second',max:'most focus',power:'% damage per focus',wide:'reach of the cut'},
 talents:['Still Water,rate,.08;Long Breath,max,.25;Clean Edge,power,8;Wide Horizon,wide,8','Sparrow Feet,rate,.14;Light Sheath,rate,.14;Petal Edge,wide,8;Swift Mind,power,5','Deep Seam,wide,12;Empty Hand,max,.3;Hollow Edge,power,9;Far Side,wide,12'],
 caps:['A full-focus cut slices the whole floor','Full focus grants a burst of blinding speed','A full-focus cut leaves a rift that keeps cutting'],
 tick(dt){MS.v=Math.min(V('max'),(MS.v||0)+V('rate')*dt);MS.fast=Math.max(0,(MS.fast||0)-dt);
   const r=MS.rift;if(r){r.t-=dt;r.k=(r.k||0)-dt;if(r.k<=0){r.k=.4;for(const e of around(r.x,r.f,80)){if(!e.boss)e.x+=(r.x-e.x)*.3;mdm(e,1.5*mpow())}}if(r.t<=0)MS.rift=null}},
 basic(e){const v=MS.v||0;if(v<1)return;const full=v>=V('max')-.01,w=flag(0)&&full?500:V('wide');MS.v=0;for(const o of around(e.x,e.f,w))mdm(o,v*V('power')/100*mpow());
   fx.push({type:'shot',t:0,life:.25,c:col(),x:e.x-w,y:e.y-24,x2:e.x+w,y2:e.y-24});if(full){shake=8;flash=.2;if(flag(1))MS.fast=2.5;if(flag(2))MS.rift={x:e.x,f:e.f,t:3}}},
 spd:()=>MS.fast>0?2.4:1,
 draw(){const r=MS.rift;if(r){g.strokeStyle=col();g.lineWidth=5;path([r.x-6,floors[r.f]-55,r.x+7,floors[r.f]-35,r.x-8,floors[r.f]-18,r.x+4,floors[r.f]]);g.stroke()}
   for(let i=0;i<Math.floor(MS.v||0);i++){g.fillStyle=col();path([hero.x-20+i*10,hero.y-68,hero.x-16+i*10,hero.y-62,hero.x-20+i*10,hero.y-56,hero.x-24+i*10,hero.y-62]);g.fill()}},
 gauge:()=>(MS.v||0)/V('max')},
chrono:{name:'Borrowed Time',text:'Each kill steals a second. A full watch stops the world while you keep moving.',base:{need:35,dur:2.5,haste:60,steal:1},
 labels:{need:'second needed (lower is better)',dur:'second of stopped time',haste:'% speed while stopped',steal:'second per kill'},
 talents:['Cold Gears,dur,.15;Short Hand,need,-.7;Frost Spring,dur,.15;Still Feet,haste,8','Fast Forward,haste,9;Loop Count,steal,.07;Second Self,need,-.7;Quick Wind,haste,9','Pickpocket,steal,.09;Rust Spring,need,-.8;Slow Decay,dur,.18;Grave Clock,steal,.09'],
 caps:['Stopped enemies take a second wound','Two echoes fight beside you while time is stopped','Everything you hit keeps aging'],
 kill(){if(!(MS.on>0)){MS.v=(MS.v||0)+V('steal');if(MS.v>=Math.max(8,V('need'))){MS.v=0;MS.on=V('dur');stopT=Math.max(stopT,MS.on);flash=.4;text('TIME STOPS',hero.x,hero.y-80,'',16);if(flag(1))for(const s of [-1,1])ally('clone',hero.x+s*50,hero.f,MS.on+2,.9*mpow())}}},
 hit(e,d){if(MS.on>0&&flag(0)&&!e.dead){mfx++;hurt(e,d*.8,1,col());mfx--}if(flag(2))e.age=3},
 spd:()=>MS.on>0?1+V('haste')/100*mpow():1,
 tick(dt){MS.on=Math.max(0,(MS.on||0)-dt);if(flag(2)){MS.k=(MS.k||0)-dt;if(MS.k<=0){MS.k=.5;for(const e of living())if(e.age>0){e.age-=.5;mdm(e,.5*mpow())}}}},
 draw(){if(MS.on>0){g.globalAlpha=.25;g.strokeStyle=col();g.lineWidth=3;g.beginPath();g.arc(200,H/2,170,0,TAU);g.stroke();line(200,H/2,200,H/2-150);line(200,H/2,290,H/2);g.globalAlpha=1}},
 gauge:()=>MS.on>0?MS.on/V('dur'):(MS.v||0)/Math.max(8,V('need'))},
hex:{name:'Curses',text:'Hits stack curses. Enough of them burst and spread.',base:{stacks:4,blast:3,radius:55,extra:5},
 labels:{stacks:'curse to burst (lower is better)',blast:'burst damage',radius:'burst reach',extra:'% chance to curse twice'},
 talents:['Festering,blast,.3;Wide Miasma,radius,6;Weak Flesh,stacks,-.1;Spore Cloud,radius,6','Barbed Tips,extra,4;Heavy Heads,blast,.3;Quick Fletch,extra,4;Thin Skin,stacks,-.1','Long Pins,blast,.4;Old Words,extra,4;Sharp Effigy,stacks,-.1;Deep Doll,blast,.4'],
 caps:['A burst curses everything it touches','Every burst looses a free arrow','Cursed enemies share the wounds of others'],
 hit(e,d){if(e.dead)return;if(flag(2)&&e.hex){let n=0;for(const o of living())if(o!==e&&o.hex&&n++<4){mfx++;hurt(o,d*.25,1,col());mfx--}}
   e.hex=(e.hex||0)+1+(Math.random()<V('extra')/100?1:0);if(e.hex>=Math.max(2,Math.round(V('stacks')))){e.hex=0;const r=V('radius');burst(e.x,e.y-24,col(),20,240);
     for(const o of around(e.x,e.f,r)){mdm(o,V('blast')*mpow());if(flag(0)&&o!==e)o.hex=(o.hex||0)+2}
     if(flag(1)){const t=pick(living());if(t){zapFx(e.x,e.y-30,t.x,t.y-24);mdm(t,2*mpow())}}}},
 draw(){for(const e of living())if(e.hex)for(let i=0;i<Math.min(6,e.hex);i++)dot(e.x-12+i*6,e.y-(e.boss?150:54),2.8,col())},
 gauge:()=>living().filter(e=>e.hex).length/8},
butcher:{name:'Meat',text:'Eat what you drop. You swell and hit harder, until you get hungry again.',base:{chance:25,cap:15,per:3,hold:3},
 labels:{chance:'% meat drop',cap:'most meat',per:'% damage per meat',hold:'second before hunger takes one'},
 talents:['Sharp Block,per,.2;Big Board,cap,.6;Clean Cuts,chance,2;Salted,hold,.2','Long Chain,chance,2.5;Cold Store,hold,.3;Fat Hooks,cap,.6;Winch Arm,per,.2','Wide Maw,cap,1;Rich Sauce,per,.25;Always Hungry,chance,2.5;Slow Gut,hold,.3'],
 caps:['A full belly makes every swing quake the floor','Your swings hook far enemies to you','Meat heals you and hunger never starves you below ten'],
 kill(e){if(Math.random()<V('chance')/100)(MS.m=MS.m||[]).push({x:e.x,y:e.y-20,t:0})},
 basic(e){if(flag(0)&&(MS.v||0)>=Math.round(V('cap'))){shake=6;for(const o of around(hero.x,hero.f,150))mdm(o,.8*mpow());burst(hero.x,hero.y-4,col(),10)}
   if(flag(1)){const far=around(hero.x,hero.f,400).filter(o=>!o.boss).sort((a,b)=>Math.abs(b.x-hero.x)-Math.abs(a.x-hero.x))[0];if(far&&far!==e){zapFx(hero.x,hero.y-24,far.x,far.y-24,'#b0a090');far.x=hero.x+hero.face*30;mdm(far,1)}}},
 dmg:()=>1+(MS.v||0)*V('per')/100*mpow(),
 tick(dt){for(const m of MS.m||[]){m.t+=dt;if(m.t>.4){m.x+=(hero.x-m.x)*dt*9;m.y+=(hero.y-24-m.y)*dt*9;if(Math.hypot(hero.x-m.x,hero.y-24-m.y)<18){m.dead=true;MS.v=Math.min(Math.round(V('cap')),(MS.v||0)+1);if(flag(2))hero.hp=Math.min(maxHp(),hero.hp+maxHp()*.03)}}}
   MS.m=(MS.m||[]).filter(m=>!m.dead&&m.t<4);MS.h=(MS.h||0)+dt;if(MS.h>V('hold')){MS.h=0;if((MS.v||0)>(flag(2)?10:0))MS.v--}},
 draw(){for(const m of MS.m||[]){dot(m.x,m.y,7,'#c4453c');dot(m.x+6,m.y-5,2.6,'#f4ead8')}},
 gauge:()=>(MS.v||0)/Math.round(V('cap'))},
puppet:{name:'Strings',text:'You tie enemies together. What hurts one hurts them all.',base:{count:3,share:30,every:6,dur:4},
 labels:{count:'enemy tied',share:'% shared damage',every:'second between tyings (lower is better)',dur:'second tied'},
 talents:['Extra Thread,count,.3;Tight Knot,share,3;Long Loop,dur,.25;Quick Fingers,every,-.18','Jointed Limbs,count,.3;Lead Weights,share,3;Full House,count,.3;Encore,dur,.25','Sharp Wire,share,4;Fast Hands,every,-.18;Old Loom,dur,.3;Fate Line,share,4'],
 caps:['Tied enemies cannot act','Tied enemies that die dance for you','When the strings end, they slice'],
 hit(e,d){if(e.tied>0)for(const o of living())if(o!==e&&o.tied>0){mfx++;hurt(o,d*V('share')/100*mpow(),1,col());mfx--}},
 kill(e){if(e.tied>0&&flag(1))ally('puppet',e.x,e.f,6,.6*mpow())},
 tick(dt){MS.t=(MS.t??V('every')-1)+dt;for(const e of living())if(e.tied>0){e.tied-=dt;if(e.tied<=0&&flag(2))mdm(e,6*mpow())}
   if(MS.t>=Math.max(1.5,V('every'))&&living().length>1){MS.t=0;for(const e of nearest(hero.x,hero.f).slice(0,Math.round(V('count')))){e.tied=V('dur');if(flag(0)&&!e.boss)e.stun=V('dur')}sfx('art')}},
 draw(){const t=living().filter(e=>e.tied>0);if(!t.length)return;g.strokeStyle=col();g.lineWidth=2;for(let i=0;i<t.length;i++){line(t[i].x,t[i].y-30,t[i].x,0);if(i)line(t[i-1].x,t[i-1].y-30,t[i].x,t[i].y-30)}},
 gauge:()=>(MS.t||0)/Math.max(1.5,V('every'))},
storm:{name:'Static',text:'Every hit charges you. A full charge leaps from body to body.',base:{need:14,jumps:4,power:3,spark:2},
 labels:{need:'hit to charge (lower is better)',jumps:'leap',power:'bolt damage',spark:'% chance of a stray spark'},
 talents:['Long Arc,jumps,.3;Fast Coil,need,-.3;Hot Wire,power,.25;Forked End,jumps,.3','Capacitor,power,.4;Loose Current,spark,1.5;Short Circuit,need,-.3;Overvolt,power,.4','Cloud Seed,spark,1.5;Tall Rod,jumps,.3;Thunderhead,power,.4;Open Sky,spark,1.5'],
 caps:['Bolt kills refill part of the charge','Every bolt strikes twice','A full charge also drops lightning on every floor'],
 hit(e){if(Math.random()<V('spark')/100){mfx++;const o=pick(living());if(o){zapFx(o.x,0,o.x,o.y-20);mdm(o,1.2*mpow())}mfx--}
   MS.v=(MS.v||0)+1;if(MS.v>=Math.max(5,V('need'))){MS.v=0;sfx('boom');flash=.25;const go=()=>{let px=hero.x,py=hero.y-30;for(const o of nearest(e.x,e.f).slice(0,Math.round(V('jumps')))){zapFx(px,py,o.x,o.y-24);zapFx(px,py+3,o.x,o.y-21,'#fff');px=o.x;py=o.y-24;mdm(o,V('power')*mpow());if(o.dead&&flag(0))MS.v+=2}};go();if(flag(1))go();
     if(flag(2))for(let f=0;f<4;f++){const o=pick(living().filter(q=>q.f===f));if(o){zapFx(o.x,0,o.x,floors[f],'#fff');boomAt(o.x,f,60,2*mpow())}}}},
 draw(){if((MS.v||0)>V('need')*.6){g.strokeStyle=col();g.lineWidth=2;for(let i=0;i<3;i++){const a=rnd(0,TAU);path([hero.x,hero.y-26,hero.x+Math.cos(a)*18+rnd(-6,6),hero.y-26+Math.sin(a)*22,hero.x+Math.cos(a)*32,hero.y-26+Math.sin(a)*36]);g.stroke()}}},
 gauge:()=>(MS.v||0)/Math.max(5,V('need'))},
mirror:{name:'Reflections',text:'Every few kills, a reflection steps out of the glass to fight for you.',base:{every:9,life:8,str:80,cap:2},
 labels:{every:'kill per reflection (lower is better)',life:'second a reflection lasts',str:'% reflection damage',cap:'reflection at once'},
 talents:['Clear Glass,every,-.2;Silvered,life,.5;Twin Pane,cap,.2;True Image,str,6','Light Fingers,every,-.2;Borrowed Blade,str,8;Kept Face,life,.5;Stolen Name,str,8','Crack Lines,str,7;Seven Years,life,.6;Many Pieces,cap,.25;Splinter,every,-.2'],
 caps:['Reflections burst when they fade','Each reflection adds to your own damage','Your hits sometimes shatter into flying glass'],
 kill(){MS.v=(MS.v||0)+1;if(MS.v>=Math.max(3,V('every'))&&minions.filter(m=>m.ref).length<Math.round(V('cap'))){MS.v=0;ally('clone',W-hero.x,hero.f,V('life'),V('str')/100*mpow(),1.15);const m=minions.at(-1);if(m)m.ref=true;burst(W-hero.x,hero.y-24,col(),18)}},
 hit(e,d){if(flag(2)&&Math.random()<.12){const near=around(e.x,e.f,110).filter(o=>o!==e).slice(0,3);for(const o of near){zapFx(e.x,e.y-24,o.x,o.y-24,'#fff');mfx++;hurt(o,d*.6,1,col());mfx--}}},
 dmg:()=>flag(1)?1+minions.filter(m=>m.ref).length*.12:1,
 tick(){if(!flag(0))return;const now=minions.filter(m=>m.ref);for(const m of MS.r||[])if(m.life<=0)boomAt(m.x,m.f,80,4*mpow());MS.r=now},
 draw(){for(const m of minions)if(m.ref){g.strokeStyle='#fff';g.globalAlpha=.6;g.lineWidth=2;g.strokeRect(m.x-18,m.y-56,36,56);g.globalAlpha=1}},
 gauge:()=>(MS.v||0)/Math.max(3,V('every'))},
ink:{name:'Puddles',text:'Kills spill ink that stays on the floor and eats whatever walks in it.',base:{dur:5,radius:28,dps:60,cap:6},
 labels:{dur:'second a puddle lasts',radius:'puddle size',dps:'% puddle damage',cap:'puddle at once'},
 talents:['Thick Ink,dur,.3;Fat Drops,radius,2.5;Fang Ink,dps,5;Full Well,cap,.4','Spread,radius,4;Slow Dry,dur,.4;Deep Water,dps,5;High Tide,cap,.4','Solvent,dps,8;Blank Spot,radius,3;Long Erase,dur,.3;Acid Wash,dps,8'],
 caps:['Every tenth puddle stands up as a beast','Puddles run twice as wide','Weak enemies standing in ink are erased'],
 kill(e){const l=MS.p=MS.p||[];l.push({x:e.x,f:e.f,t:V('dur')});while(l.length>Math.round(V('cap')))l.shift();if(flag(0)&&(MS.n=(MS.n||0)+1)%10===0)ally('beast',e.x,e.f,9,1.6*mpow(),1.5)},
 tick(dt){MS.k=(MS.k||0)-dt;const r=V('radius')*(flag(1)?2:1);if(MS.k<=0){MS.k=.45;for(const p of MS.p||[])for(const e of around(p.x,p.f,r)){if(flag(2)&&!e.boss&&e.hp<e.max*.3)mdm(e,e.hp/dmg()+1);else mdm(e,V('dps')/100*mpow())}}for(const p of MS.p||[])p.t-=dt;MS.p=(MS.p||[]).filter(p=>p.t>0)},
 draw(){const r=V('radius')*(flag(1)?2:1);for(const p of MS.p||[]){g.globalAlpha=Math.min(.75,p.t/2);g.fillStyle=col();g.beginPath();g.ellipse(p.x,floors[p.f]-1,r,6+Math.sin(T*4+p.x),0,0,TAU);g.fill();g.globalAlpha=1}},
 gauge:()=>(MS.p||[]).length/Math.round(V('cap'))},
grave:{name:'Grave Dirt',text:'Each floor remembers its dead. Fill one and hands burst from all of it.',base:{need:12,power:3,stun:1,spread:0},
 labels:{need:'kill to fill a floor (lower is better)',power:'eruption damage',stun:'second held',spread:'% of dirt shared to other floors'},
 talents:['Shallow Graves,need,-.25;Cold Hands,stun,.1;Packed Earth,power,.3;Deep Six,power,.3','Old Bones,power,.4;Night Shift,need,-.25;Wide Plot,spread,3;Tight Grip,stun,.1','Sour Soil,power,.4;Long Curse,stun,.1;Creeping Rot,spread,3;Black Earth,need,-.25'],
 caps:['Eruptions drag the weak straight under','Eruptions dig up three diggers','Erupted floors stay cursed and keep biting'],
 kill(e){const d=MS.d=MS.d||[0,0,0,0];d[e.f]++;for(let f=0;f<4;f++)if(f!==e.f)d[f]+=V('spread')/100;const need=Math.max(4,V('need'));
   for(let f=0;f<4;f++)if(d[f]>=need){d[f]=0;(MS.h=MS.h||[]).push({f,t:0});shake=12;sfx('boom');for(const o of living())if(o.f===f){if(flag(0)&&!o.boss&&o.hp<o.max*.5)mdm(o,o.hp/dmg()+1);else{mdm(o,V('power')*mpow());if(!o.boss)o.stun=V('stun')}}
     if(flag(1))for(let i=0;i<3;i++)ally('skeleton',60+i*140,f,7,.8*mpow());if(flag(2))(MS.c=MS.c||[0,0,0,0])[f]=6}},
 tick(dt){for(const h of MS.h||[])h.t+=dt;MS.h=(MS.h||[]).filter(h=>h.t<.8);MS.k=(MS.k||0)-dt;const c=MS.c||[];for(let f=0;f<4;f++)if(c[f]>0){c[f]-=dt;if(MS.k<=0)for(const o of living())if(o.f===f)mdm(o,.5*mpow())}if(MS.k<=0)MS.k=.5},
 draw(){const y=f=>floors[f];for(const h of MS.h||[]){const k=Math.sin(h.t/.8*Math.PI);g.strokeStyle=col();g.lineWidth=4;for(let x=18;x<400;x+=42){line(x,y(h.f),x,y(h.f)-34*k);for(const s of [-7,0,7])line(x,y(h.f)-34*k,x+s,y(h.f)-46*k)}}
   (MS.c||[]).forEach((t,f)=>{if(t>0){g.globalAlpha=.35;g.fillStyle=col();g.fillRect(0,y(f)-5,400,6);g.globalAlpha=1}});(MS.d||[]).forEach((v,f)=>{g.fillStyle=col();g.fillRect(0,y(f)+3,400*Math.min(1,v/Math.max(4,V('need'))),3)})},
 gauge:()=>Math.max(...(MS.d||[0]))/Math.max(4,V('need'))}};

const mech=()=>MECH[P.cls];
const mDmg=()=>mechIds().reduce((v,id)=>v*as(id,m=>m.dmg?m.dmg():1),1);
const mSpd=()=>mechIds().reduce((v,id)=>v*as(id,m=>m.spd?m.spd():1),1);
const mHurt=n=>pageHook('hurt',mechIds().reduce((v,id)=>as(id,m=>m.hurt?m.hurt(v):v),n));
function mKill(e){P.mastery=P.mastery||{};const before=mastery();P.mastery[P.cls]=(P.mastery[P.cls]||0)+1;const m=mastery();
  if(m>before){dirtyStats();toast(CLS[P.cls].name+' mastery '+m+(m%25?'':': '+mech().name+' grows stronger!'))}
  if(mfx<3)for(const id of mechIds())as(id,m=>m.kill&&m.kill(e));pageHook('kill',e)}
function mHit(e,d){if(mfx<1){mfx++;for(const id of mechIds())as(id,m=>m.hit&&m.hit(e,d));pageHook('hit',e,d);mfx--}}
function mBasic(e){for(const id of mechIds())as(id,m=>m.basic&&m.basic(e))}
function mTick(dt){for(const id of mechIds())as(id,m=>m.tick&&m.tick(dt));buildTick(dt)}
function drawMech(){
  if(!P.cls)return;mechIds().forEach((id,i)=>as(id,d=>{g.save();g.lineCap='round';d.draw&&d.draw();if(boss)g.translate(0,13*SET.text+19);g.translate(8,5);g.scale(SET.text,SET.text);g.translate(-8,-5);
  const v=clamp(d.gauge(),0,1),y=14+i*21;g.fillStyle='rgba(13,11,16,.82)';g.fillRect(8,y-9,170,18);g.fillStyle=col();g.fillRect(104,y-4,70*v,8);g.strokeStyle='#fff';g.lineWidth=1;g.strokeRect(104,y-4,70,8);
  g.fillStyle='#fff';g.font='bold 10px sans-serif';g.textAlign='left';g.textBaseline='middle';g.fillText(d.name,13,y);g.restore()}));
}
