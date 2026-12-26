// Screens, buttons, the opening scene and the main loop.
const $=id=>document.getElementById(id);
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const btn=(text,fn,cls)=>{const b=el('button',cls,text);b.onclick=fn;return b};
const card=(...kids)=>{const d=el('div','card');d.append(...kids);return d};

// ---- the opening: a hand erases every fighter but yours ----
const ic=$('ic0'),ix=ic.getContext('2d');
let intro=null;
function startIntro(){
  intro={sel:null,t:0,go:false,style:{line:0,head:0,extra:0}};$('intro').hidden=false;
  $('itext').textContent='Someone is erasing this page. Only one of you gets away. Who will it be?';
  const picks=$('picks');picks.replaceChildren(...CLASSES.map((c,i)=>btn(c.name,()=>choose(i))));
  styleButtons();$('go').disabled=true;$('go').textContent='Tap a fighter to choose';
}
function styleButtons(){
  $('styles').replaceChildren(...['line','head','extra'].map(k=>btn(COSMETICS[k][intro.style[k]],()=>{const own=P.own[k];intro.style[k]=own[(own.indexOf(intro.style[k])+1)%own.length];styleButtons()})));
}
function choose(i){
  if(intro.go)return;intro.sel=i;const c=CLASSES[i];
  [...$('picks').children].forEach((b,k)=>b.classList.toggle('on',k===i));
  $('itext').textContent=c.name+': '+c.blurb+' Moves: '+c.moves.map(m=>m.name).join(', ')+'.';
  $('go').disabled=false;$('go').textContent='Run, '+c.name+'!';
}
$('go').onclick=()=>{if(intro.sel==null)return;intro.go=true;intro.t=0;$('go').disabled=true;$('itext').textContent='It is coming for you. RUN.'};
function drawIntro(dt){
  const r=ic.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width)return;
  if(ic.width!==Math.round(r.width*d)){ic.width=Math.round(r.width*d);ic.height=Math.round(r.height*d)}
  const s=ic.width/W,h=ic.height/s;intro.t+=dt;T+=dt;
  const save_g=g,save_S=S;g=ix;S=s;g.setTransform(s,0,0,s,0,0);
  g.fillStyle='#efe7d4';g.fillRect(0,0,W,h);g.strokeStyle='#9fb4cc88';g.lineWidth=1;for(let y=20;y<h;y+=22)line(0,y,W,y);
  const spot=i=>[58+(i%4)*94,h*(.34+(i/4|0)*.27)];
  const others=CLASSES.map((c,i)=>i).filter(i=>i!==intro.sel),erasedN=intro.go?Math.min(others.length,Math.floor(intro.t/.22)):0;
  const k=intro.go?clamp((intro.t-2.7)/1.3,0,1):0;
  CLASSES.forEach((c,i)=>{
    const [x,y]=spot(i);const gone=others.indexOf(i)>=0&&others.indexOf(i)<erasedN;
    g.strokeStyle='#17141b';g.lineWidth=2;line(x-30,y+1,x+30,y+1);
    if(gone){g.fillStyle='#d98c9a';for(let n=0;n<14;n++)circle(x+((n*37)%44)-22,y-((n*23)%40),1.6+(n%3));return}
    let px=x,py=y,sc=.95,jump=null;
    if(i===intro.sel&&intro.go&&k>0){px=x+(470-x)*k*k;py=y-Math.sin(Math.min(1,k*1.15)*Math.PI)*h*.3-k*60;sc=.95+k*.9;jump=true}
    const a={x:px,y:py,face:1,walk:intro.go?T*9:Math.sin(T*2+i),swing:jump&&k<.3?.2:0,jump};
    if(i===intro.sel){g.fillStyle=c.color+'55';circle(px,py-22*sc,34*sc+Math.sin(T*6)*3);fighter(a,c,intro.style,sc*1.1,true)}
    else fighter(a,c,{line:0,head:0,extra:0},sc,false);
  });
  // the hand and its eraser
  let hx=200+Math.sin(T*.8)*120,hy=h*.1;
  if(intro.go){const n=Math.min(others.length-1,erasedN),[x,y]=spot(others[n]);
    if(erasedN<others.length){hx=x+Math.sin(T*40)*16;hy=y-28}else{const [sx,sy]=spot(intro.sel),q=clamp((intro.t-2.6)/.8,0,1);hx=x+(sx-x)*q+Math.sin(T*30)*10;hy=y-28+(sy-y)*q}}
  g.save();g.translate(hx,hy);g.rotate(.35);
  g.fillStyle='#e8859a';g.strokeStyle='#17141b';g.lineWidth=3;g.beginPath();g.rect(-26,-18,52,34);g.fill();g.stroke();g.fillStyle='#4a6fb5';g.fillRect(-26,-18,52,12);
  g.fillStyle='#e9c3a0';g.lineCap='round';g.beginPath();g.moveTo(8,-18);g.lineTo(30,-52);g.lineTo(150,-210);g.lineTo(230,-170);g.lineTo(80,-30);g.lineTo(34,-4);g.closePath();g.fill();g.stroke();
  for(let i=0;i<3;i++){g.lineWidth=17;g.strokeStyle='#17141b';line(52+i*17,-48+i*13,14+i*9,-12+i*9);g.lineWidth=12;g.strokeStyle='#e9c3a0';line(52+i*17,-48+i*13,14+i*9,-12+i*9)}
  g.restore();
  if(intro.go&&intro.t>2.9)words('ESCAPE!',W/2,h*.18,44,'#fff','#17141b');
  g=save_g;S=save_S;
  if(intro.go&&intro.t>4.3){
    P.cls=CLASSES[intro.sel].id;P.style={...P.style,...intro.style};migrate();intro=null;$('intro').hidden=true;hero.hp=maxHp();charge=NEED*.6|0;planeT=30;
    save();makeMoves();requestAnimationFrame(resize);toast('Clear '+KILLS_PER_PAGE+' enemies to wake the first boss');
    requestAnimationFrame(startTutorial);
  }
}

// ---- HUD ----
function makeMoves(){
  const c=CLS[P.cls];
  $('moves').replaceChildren(...c.moves.map((m,i)=>{const b=el('button','move');b.style.setProperty('--c',c.color);b.append(el('i'),el('span',null,m.name));b.onpointerdown=()=>cast(i);b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();cast(i)}};return b}),...(pact()?[duoButton()]:[]));
}
function duoButton(){const b=el('button','move');b.id='duo';b.style.setProperty('--c',CLS[pact()].color);b.append(el('i'),el('span',null,duoName(P.cls,pact())));b.onpointerdown=()=>castDuo();b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();castDuo()}};return b}
const set=(id,v)=>{const e=$(id);if(e.textContent!==v)e.textContent=v};
function hud(){
  if(!P.cls)return;
  set('place',(P.page<lastPage()?'Tier '+((P.page/20|0)+1):'Endless')+' · '+theme().name+' · '+PAGE_NAMES[P.page%4]);
  set('lvl','Lv '+P.lvl+' '+CLS[P.cls].name);
  $('hpb').firstChild.style.width=clamp(hero.hp/maxHp(),0,1)*100+'%';
  $('xpb').firstChild.style.width=P.xp/xpNeed()*100+'%';
  $('kb').firstChild.style.width=P.kills/KILLS_PER_PAGE*100+'%';
  set('prog','Page '+(P.page+1)+(P.page<lastPage()?'/'+lastPage():'')+' · '+P.kills+'/'+KILLS_PER_PAGE+' erased');
  set('purse','🔑'+P.keys+' ('+P.frags+'/5)  ✉'+P.sealed+'  ink '+P.ink);
  [...$('moves').children].forEach((b,i)=>{const v=i<2?1-cds[i]/moveCd(i):i===2?charge/NEED:1-duoCd/DUO_CD;b.firstChild.style.width=(v>=1?0:v*100)+'%';b.classList.toggle('ready',v>=1)});
  $('boss').hidden=!P.ready||!!boss;
  daily();
  const tab=k=>$('tabs').querySelector('[data-g='+k+']'),pts=points();
  tab('hero').textContent=pts>0?'Hero ('+pts+')':'Hero';tab('hero').classList.toggle('on',pts>0);
  tab('loot').classList.toggle('on',P.keys>0&&P.sealed>0);
  tab('play').classList.toggle('on',!P.daily.login||P.daily.q.some(q=>!q.done&&stat(q.k)-q.base>=q.n)||(P.trips||[]).some(t=>now_()>=t.end));
  if(run)$('boss').hidden=true;
  while(toasts.length){const d=el('div',null,toasts.shift());$('toast').append(d);setTimeout(()=>d.remove(),2600);while($('toast').children.length>3)$('toast').firstChild.remove()}
}
$('boss').onclick=()=>startBoss();
cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect();tap((e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H)});

// ---- menus ----
let open=null,reveal=null;
let branch=0,slot='line';
const row_=(...k)=>{const r=el('div','row');r.append(...k);return r};
function bigTree(box){
  box.append(card(el('b',null,MECH[P.cls].name+' · mastery '+mastery()),el('br'),el('small',null,MECH[P.cls].text+' ◆ talents and ★ capstones change this rule. Mastery rises as you fight: +2% damage and +1% health each, and the rule grows at 25, 50, 75 and 100.')));
  const br=BRANCHES[P.cls][branch],spentHere=branchSpent(P.cls,branch),tabs=el('div','grid');
  BRANCHES[P.cls].forEach((b,i)=>tabs.append(btn(b.name+' · '+branchSpent(P.cls,i),()=>{branch=i;render()},i===branch?'on':'')));
  box.append(tabs,el('small',null,'Tap a node to add a rank. Each row opens after 4 more points in this branch.'));
  br.rows.forEach((row,r)=>{const open_=spentHere>=rowNeed(r),gr=el('div','grid');
    row.forEach(n=>{const b=btn((n.stat?n.name:'◆ '+n.name)+' '+rank(n.id)+'/5 · '+(n.stat?'+'+n.val+'% '+EFFECT[n.stat][2]:n.text),()=>{buyNode(branch,r,n,1);act()},rank(n.id)?'on':'');if(!n.stat)b.style.borderColor=CLS[P.cls].color;b.disabled=!open_||points()<1||rank(n.id)>=5;gr.append(b)});
    if(!open_)box.append(el('small',null,'Row '+(r+1)+' opens at '+rowNeed(r)+' points here'));box.append(gr)});
  const k='c'+P.cls+branch,c=btn('★ '+br.cap+': '+br.rule+', +40% '+EFFECT[br.capStat][2]+' (costs 5, needs '+CAP_NEED+' here)',()=>{P.tree[k]=1;act()},hasCap(branch)?'on':'');
  c.disabled=!hasCap(branch)&&(spentHere<CAP_NEED||points()<5);box.append(c);
  const ak='a'+P.cls+branch,a=btn('✦ Apex of '+br.name+': +120% '+EFFECT[br.capStat][2]+' and the class rule grows 25% (costs '+APEX_COST+', needs '+APEX_NEED+' here)',()=>{P.tree[ak]=1;act()},hasApex(branch)?'on':'');a.disabled=!hasApex(branch)&&(spentHere<APEX_NEED||points()<APEX_COST);box.append(a);
}
const SHEETS={
today(box){
  daily();const i=(P.stats.days||0)%28,w=WEEKDAY[new Date().getDay()];
  box.append(card(el('b',null,w[0]+': +'+w[2]+'% '+EFFECT[w[1]][2]),el('br'),el('small',null,'Stamps: '+P.stamps)));
  if(isChristmas()&&P.stats.gift!==new Date().getFullYear()){const b=btn('🎁 Open your Christmas gift',()=>{claimGift();act()},'on');box.append(b)}
  const [kind,n]=LOGIN[i],l=btn(P.daily.login?'Daily reward claimed':'Claim day '+(i+1)+' of 28: '+n+' '+kind,()=>{claimLogin();act()},P.daily.login?'':'on');l.disabled=P.daily.login;box.append(l);
  box.append(el('b',null,'Today\'s tasks'));
  P.daily.q.forEach((q,k)=>{const have=Math.min(q.n,stat(q.k)-q.base),b=btn(q.text+' · '+(q.done?'done':have+'/'+q.n),()=>{claimQuest(k);act()},!q.done&&have>=q.n?'on':'');b.disabled=q.done||have<q.n;box.append(b)});
  const nb=btn(P.daily.nemesis?'Nemesis beaten today':'Fight the Nemesis of the Day (win 1 key, 60 stamps)',()=>{shut();startBoss(true)});nb.disabled=P.daily.nemesis||!!boss;box.append(nb);
  const wh=Math.min(15000,P.total-P.week.base),wb=btn('Weekly: erase '+wh+'/15000 · 3 keys'+(P.week.done?' · done':''),()=>{claimWeek();act()});wb.disabled=P.week.done||wh<15000;box.append(wb);
  box.append(el('b',null,'Achievements'));
  ACH.forEach(([k,name,what,steps],a)=>{const t=P.ach[k]||0,goal=steps[Math.min(t,steps.length-1)],ready=t<steps.length&&stat(k)>=goal;const b=btn(name+' '+t+'/10 · '+Math.min(stat(k),goal)+'/'+goal+' '+what,()=>{claimAch(a);act()},ready?'on':'');b.disabled=!ready;box.append(b)});
},
events(box){
  const e=currentEvent(),have=P.tokens[e.id]||0;
  const c=card(el('b',null,'Live now: '+e.name),el('br'),el('small',null,'+'+e.amt+'% '+EFFECT[e.stat][2]+'. Enemies sometimes drop '+e.token+'. You have '+have+'.'));c.style.borderColor='#ff2bd6';box.append(c);
  const buy=(label,cost,fn)=>{const b=btn(label+' · '+cost+' '+e.token,()=>{if((P.tokens[e.id]||0)<cost)return;P.tokens[e.id]-=cost;fn();act()});b.disabled=have<cost;box.append(b)};
  buy('Sealed envelope',100,()=>{P.sealed++});buy('Key',150,()=>{P.keys++});buy('Surprise new style',100,()=>{const s=randomLocked();if(s){unlock(...s);toast('New style: '+COSMETICS[s[0]][s[1]])}});
  box.append(el('b',null,'The whole year'));const M_=['','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  EVENTS.forEach(v=>box.append(card(row_(el('b',null,v.name),el('small',null,M_[v.from[0]]+' '+v.from[1]+' to '+M_[v.to[0]]+' '+v.to[1])),el('small',null,'+'+v.amt+'% '+EFFECT[v.stat][2]))));
  box.append(el('b',null,'Every week'));WEEKDAY.forEach(w=>box.append(el('small',null,w[0]+': +'+w[2]+'% '+EFFECT[w[1]][2])));
},
style(box){
  const names={line:'Line',head:'Head',extra:'Back & aura',pet:'Charm',blade:'Weapon',splash:'Kill splash'},tabs=el('div','grid');
  for(const k in names)tabs.append(btn(names[k]+' '+P.own[k].length+'/'+COSMETICS[k].length,()=>{slot=k;render()},k===slot?'on':''));
  const view=el('canvas');view.style.cssText='height:150px;flex:none;border-radius:10px';view.id='view';
  box.append(view,tabs,el('small',null,'Stamps: '+P.stamps+'. Tap a locked style to buy it for 120 stamps. Envelopes, events and achievements give them too.'));
  const gr=el('div','grid');COSMETICS[slot].forEach((n,i)=>{const own=P.own[slot].includes(i),b=btn(own?n:'🔒 '+n,()=>{if(own)P.style[slot]=i;else if(P.stamps>=120){P.stamps-=120;unlock(slot,i);P.style[slot]=i}else toast('Needs 120 stamps');act()},P.style[slot]===i?'on':'');gr.append(b)});box.append(gr);
},
skills(box){
  const c=CLS[P.cls];box.append(el('b',null,points()+' skill points to spend'));
  bigTree(box);
  box.append(el('b',null,'Move mastery'));
  const cols=el('div','grid');
  c.paths.forEach((name,i)=>{const col=el('div');col.style.cssText='display:flex;flex-direction:column;gap:6px';col.append(el('b',null,name),el('small',null,'Powers '+c.moves[i].name));
    NODES.forEach(([n,d],k)=>{const b=btn(n+' · '+d,()=>{if(points()>0&&nodes(i)===k){P.tree['p'+i]=k+1;act()}},nodes(i)>k?'on':'');b.disabled=nodes(i)<k||(nodes(i)===k&&points()<1);col.append(b)});cols.append(col)});
  box.append(cols,el('b',null,'Fusions · cost 2, need 3 nodes in both paths'));
  FUSIONS.forEach(([a,b],i)=>{const x=btn(c.paths[a]+' + '+c.paths[b]+': '+c.moves[a].name+' can also unleash '+c.moves[b].name,()=>{P.tree['f'+i]=1;act()},fused(i)?'on':'');x.disabled=!fused(i)&&(points()<2||nodes(a)<3||nodes(b)<3);box.append(x)});
  box.append(el('b',null,'Keystones · cost 3, each with a price'));
  KEYSTONES.forEach(([n,d],i)=>{const x=btn(n+': '+d,()=>{P.tree['k'+i]=key(i)?0:1;act()},key(i)?'on':'');x.disabled=!key(i)&&points()<3;box.append(x)});
  box.append(btn('Reset all skills (free)',()=>{P.tree={};act()}));
},
arts(box){
  box.append(el('small',null,'Your fighter uses every unlocked art in turn. Tap Watch to see any of them now. Locked ones are a preview and do no damage.'));
  ARTS[P.cls].forEach((a,i)=>{const open_=P.lvl>=ART_LEVELS[i],row=el('div','row'),name=el('b',null,a.name);const info=el('div');info.append(name,el('br'),el('small',null,open_?'Unlocked':'Unlocks at level '+ART_LEVELS[i]));
    row.append(info);if(i){const b=btn('Watch',()=>{shut();endArt();hero.jump=null;hero.y=floors[hero.f];if(!startArt(i,true))toast('Wait a moment and try again')});row.append(b)}else row.append(el('small',null,'Basic attack'));
    const c=card(row);if(open_)c.style.borderColor=CLS[P.cls].color;box.append(c)});
},
vault(box){
  box.append(card(el('b',null,'✉ '+P.sealed+' sealed envelopes   🔑 '+P.keys+' keys   key pieces '+P.frags+'/5'),el('br'),el('small',null,'Each key opens one envelope. Nobody knows what is inside. Keys come from chapter bosses, golden paper planes, bounties and very lucky kills.')));
  const o=btn(P.sealed<1?'No envelope to open':P.keys<1?'You need a key':'Break a seal',()=>{reveal=openSealed();act()});o.disabled=P.keys<1||P.sealed<1;box.append(o);
  if(reveal){const c=card(el('b',null,'✨ '+reveal.title),el('br'),el('span',null,reveal.sub));c.style.borderColor=reveal.color;c.style.boxShadow='0 0 20px '+reveal.color;box.append(c)}
  const goal=bountyGoal();box.append(card(el('b',null,'Bounty '+(P.bounty.n+1)),el('br'),el('small',null,'Erase '+Math.min(goal,P.total-P.bounty.at)+'/'+goal+' for a key piece and ink')));
},
gear(box){
  box.append(el('small',null,'Ink '+P.ink+'. Upgrades cost ink. Spare gear can be salvaged for more.'));
  [...P.gear].sort((a,b)=>P.eq.includes(b.id)-P.eq.includes(a.id)||b.tier-a.tier||b.val-a.val).forEach(it=>{
    const worn=P.eq.includes(it.id),r=el('div','row'),t=el('b',null,RARITY[it.tier][0]+' '+SLOTS[it.slot]+(it.up?' +'+it.up:''));t.style.color=RARITY[it.tier][1];
    const u=btn('Upgrade '+upCost(it),()=>{upgrade(it);act()});u.disabled=P.ink<upCost(it)||it.up>=20;
    r.append(u,btn(worn?'Wearing':'Wear',()=>{P.eq[it.slot]=it.id;act()},worn?'on':''));if(!worn)r.append(btn('Salvage',()=>{salvage(it.id);act()}));
    const c=card(t,el('div',null,'+'+it.val+'% '+STATNAME[it.stat]),r);box.append(c)});
  if(!P.gear.length)box.append(el('small',null,'Nothing yet. Enemies drop gear now and then.'));
},
band(box){
  box.append(el('b',null,'Play as'),el('small',null,'Freed fighters can take the lead. Each keeps their own level and skill tree.'));
  const who=el('div','grid');CLASSES.filter(c=>c.id===P.cls||P.freed.includes(c.id)).forEach(c=>who.append(btn(c.name+' · Lv '+(c.id===P.cls?P.lvl:P.roster[c.id]?.lvl||Math.max(1,P.lvl>>1)),()=>{switchClass(c.id);act()},c.id===P.cls?'on':'')));box.append(who);
  box.append(el('b',null,'War band ('+P.band.length+'/2 fighting)'),el('small',null,'Each chapter boss you beat redraws one erased fighter.'));
  CLASSES.filter(c=>c.id!==P.cls).forEach(c=>{const free=P.freed.includes(c.id),on=P.band.includes(c.id);const b=btn(c.name+(free?on?' · fighting':' · resting':' · still erased'),()=>{if(on)P.band=P.band.filter(x=>x!==c.id);else{if(P.band.length>=2)P.band.shift();P.band.push(c.id)}act()},on?'on':'');b.disabled=!free;box.append(b)});
  box.append(el('b',null,'Stolen boss powers ('+P.eqp.length+'/3)'));
  P.powers.forEach(i=>{const on=P.eqp.includes(i);box.append(btn(CH[i].power+': +'+CH[i].amt+'% '+STATNAME[CH[i].stat],()=>{if(on)P.eqp=P.eqp.filter(x=>x!==i);else{if(P.eqp.length>=3)P.eqp.shift();P.eqp.push(i)}act()},on?'on':''))});
  if(!P.powers.length)box.append(el('small',null,'Beat a chapter boss to steal its power.'));
},
map(box){
  box.append(card(el('b',null,'Redraw the book'),el('br'),el('small',null,'Start over from page 1 at level 1. Keep gear, styles, keys and allies. Earn graphite for permanent power. Graphite: '+P.graphite+' · Redraws: '+P.redraws)));
  let sure=false;const rd=btn(P.best<39?'Opens at page 40':'Redraw for '+redrawGain()+' graphite',()=>{if(!sure){sure=true;rd.textContent='Tap again to redraw';return}redraw();act()});rd.disabled=P.best<39||!!boss;box.append(rd);
  if(P.redraws||P.graphite){const gr=el('div','grid');MARGIN.forEach(([k,n,v])=>{const b=btn(n+' '+(P.margin[k]||0)+' · +'+v+'% · costs '+marginCost(k),()=>{buyMargin(k);act()});b.disabled=P.graphite<marginCost(k);gr.append(b)});box.append(gr)}
  if(P.best>=lastPage()){const b=btn('Endless Margins: page '+(P.best+1),()=>{travel(P.best);shut()});b.disabled=!!boss;box.append(b)}
  if(boss)box.append(el('small',null,'Finish the boss fight before you travel.'));
  TIERS.forEach((name,t)=>{box.append(el('b',null,'Tier '+(t+1)+': '+name));
    for(let n=0;n<5;n++){const ch=t*5+n,open=P.best>=ch*4;const row=el('div','row');const label=el('small',null,open?CH[ch].name:'???');label.style.flex='1';row.append(label);
      for(let p=0;p<4;p++){const id=ch*4+p,b=btn(String(p+1),()=>{travel(id);shut()},id===P.page?'on':'');b.disabled=id>P.best||!!boss;row.append(b)}box.append(row)}});
},
more(box){settingsInto(box,render)},
play(box){
  box.append(card(el('b',null,'Ink Tower · floor '+towerFloor()),el('br'),el('small',null,'Erase the floor in 60 seconds. Every 5th floor gives a key and an envelope. The tower never ends.')),btn('Climb floor '+towerFloor(),()=>{shut();beginRun('tower')},'on'));
  const t=trialToday(),done=P.trialDay===today(),tb=btn(done?'Trial beaten today':'Daily Trial: '+t[0]+' · '+t[1],()=>{shut();beginRun('trial')},done?'':'on');tb.disabled=done;box.append(tb);
  box.append(btn('Boss Rush: your last 8 chapter bosses, back to back · best '+(P.rushBest||0),()=>{shut();beginRun('rush')}));
  box.append(el('b',null,'Expeditions ('+(P.trips||[]).length+'/3)'),el('small',null,'Send freed fighters who are not in your band. '+idle_().length+' ready.'));
  (P.trips||[]).forEach((q,i)=>{const left=q.end-now_(),b=btn(CLS[q.id].name+' · '+TRIPS[q.k][0]+' · '+(left>0?Math.floor(left/36e5)+'h '+Math.ceil(left%36e5/6e4)+'m':'back! tap to collect'),()=>{claimTrip(i);act()},left>0?'':'on');b.disabled=left>0;box.append(b)});
  TRIPS.forEach(([n,h,r],k)=>{const b=btn(n+' · '+h+'h · '+Object.keys(r).join(', '),()=>{sendTrip(k);act()});b.disabled=!idle_().length||(P.trips||[]).length>=3;box.append(b)});
},
forge(box){
  box.append(el('small',null,'Ink '+P.ink+'. Melt three spare pieces of one rarity into one of the next.'));
  for(let t=0;t<4;t++){const n=spares(t).length,b=btn(RARITY[t][0]+' × 3 → '+RARITY[t+1][0]+' · '+forgeCost(t)+' ink · you have '+n,()=>{forge(t);act()});b.disabled=n<3||P.ink<forgeCost(t);box.append(b)}
  box.append(el('b',null,'Reforge what you wear'));
  P.eq.map(id=>P.gear.find(x=>x.id===id)).filter(Boolean).forEach(it=>{const b=btn(RARITY[it.tier][0]+' '+SLOTS[it.slot]+': +'+it.val+'% '+STATNAME[it.stat]+' · reroll '+rerollCost(it),()=>{reroll(it);act()});b.disabled=P.ink<rerollCost(it);box.append(b)});
},
shop(box){
  box.append(el('small',null,'Ink '+P.ink+'. Permanent upgrades with no limit.'));
  SHOP.forEach(([k,n,what,v])=>{const l=(P.shop||{})[k]||0,b=btn(n+' '+l+' · +'+v+'% '+what+' · '+shopCost(k)+' ink',()=>{buyShop(k);act()});b.disabled=P.ink<shopCost(k)||(k==='crit'&&l>=60);box.append(b)});
},
journal(box){
  box.append(el('b',null,'The story so far'));
  box.append(btn('Watch the prologue again',()=>{shut();prologue(()=>{})}));
  TIER_STORY.forEach(([n,line_],i)=>{const seen=(P.seen||[]).includes('t'+i);box.append(card(el('b',null,seen?'Tier '+(i+1)+': '+n:'Tier '+(i+1)+': ???'),el('br'),el('small',null,seen?line_:'Not reached yet.')))});
  if((P.seen||[]).includes('end2'))box.append(card(el('b',null,'The ending'),el('br'),el('small',null,ENDING)));
  box.append(btn('Replay the tutorial',()=>{shut();startTutorial()}));
},
bestiary(box){
  box.append(el('small',null,'Each rank gives +2% damage and health. Each chapter boss beaten gives +1% damage. Bosses: '+bossesBeaten()+'/'+CH.length+'.'));
  Object.entries(FOES).forEach(([k,n])=>{const have=(P.bestiary||{})[k]||0,r=beastRank(k);box.append(card(el('b',null,n+' · rank '+r+'/6'),el('br'),el('small',null,have+(r<6?' / '+BEAST_STEPS[r]:'')+' erased')))});
  const gr=el('div','grid');CH.forEach((c,i)=>{const won=P.cleared.includes('p'+(i*4+3));const k=card(el('small',null,won?c.boss:'???'));if(won)k.style.borderColor=c.foe==='#1a1a1a'?'#8dffb0':c.foe;gr.append(k)});box.append(gr);
}};
const GROUPS={hero:[['skills','Skills'],['build','Build'],['arts','Arts'],['band','Band'],['style','Style']],
play:[['today','Today'],['play','Arena'],['events','Events'],['map','Map']],
loot:[['gear','Gear'],['vault','Vault'],['forge','Forge'],['shop','Workshop']],
book:[['journal','Story'],['bestiary','Bestiary']],share:[['share','Share']]};
const GNAMES={hero:'Hero',play:'Play',loot:'Loot',book:'Book',share:'Share'};
const openGroup=()=>Object.keys(GROUPS).find(k=>GROUPS[k].some(([s])=>s===open));
const lastSub={};
function show(id){
  open=id;const gk=openGroup();if(gk)lastSub[gk]=id;$('stitle').textContent=gk?GNAMES[gk]:'Menu';$('sheet').hidden=false;$('sbody').scrollTop=0;
  const s=$('subs');s.replaceChildren(...(gk&&GROUPS[gk].length>1?GROUPS[gk].map(([k,n])=>{const b=btn(n,()=>show(k),k===id?'on':'');b.dataset.t=k;return b}):[]));render();
}
function render(){const b=$('sbody'),y=b.scrollTop;b.replaceChildren();SHEETS[open](b);b.scrollTop=y}
function act(){dirtyStats();hero.hp=Math.min(hero.hp,maxHp());save();render()}
function shut(){open=null;reveal=null;$('sheet').hidden=true}
for(const b of $('tabs').children)b.onclick=()=>show(lastSub[b.dataset.g]||GROUPS[b.dataset.g][0][0]);
$('close').onclick=shut;

function preview(){
  const v=$('view');if(!v||open!=='style')return;const r=v.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width)return;
  if(v.width!==Math.round(r.width*d)){v.width=Math.round(r.width*d);v.height=Math.round(r.height*d)}
  const keep=g,x=v.getContext('2d');g=x;const s=v.height/100,w=v.width/s;g.setTransform(s,0,0,s,0,0);g.fillStyle=theme().paper;g.fillRect(0,0,w,100);g.strokeStyle=theme().ink;g.lineWidth=2;line(0,87,w,87);
  drawPet(P.style.pet,w/2,86,1);fighter({x:w/2,y:86,face:1,walk:0,swing:0},CLS[P.cls],P.style,1.5,true);g=keep;
}
let last=0,saveT=0;
function loop(now){
  const raw=Math.min((now-last)/1000||0,.05);last=now;
  if(title)drawTitle(raw);
  else if(scene)drawScene(raw);
  else if(intro)drawIntro(raw);
  else if(P.cls){
    let dt=raw;if(freeze>0){freeze-=raw;dt=0}
    update(dt);draw();hud();preview();tutTick();storyCheck();
    saveT+=raw;if(saveT>5){saveT=0;save()}
  }
  requestAnimationFrame(loop);
}
document.addEventListener('visibilitychange',()=>{if(!P.cls||intro||title)return;if(document.hidden)save();else welcome()});
function welcome(){const o=offline();if(o)toast('Away '+o.min+' min: '+o.n+' erased, +'+o.lv+' levels, +'+o.ink+' ink, +'+o.env+' envelopes')}
function boot(){
  let raw=null;try{raw=localStorage.getItem(SAVE)}catch(e){}
  const hot=window.claude?.hot?.data?.save;
  new ResizeObserver(resize).observe(cv);
  if(load(hot||raw)){migrate();makeMoves();resize();hero.hp=maxHp();if(raw&&!hot)try{localStorage.setItem(BACKUP,raw)}catch(e){}}
  if(hot&&P.cls)welcome();else openTitle();
  requestAnimationFrame(loop);
}
window.claude?.hot?.snapshot(()=>({save:P.cls?JSON.stringify(P):null}));
// start only once every script, the arsenal included, has loaded
const begin=()=>window.claude?.hot?.ready?window.claude.hot.ready(boot):boot();
document.readyState==='loading'?addEventListener('DOMContentLoaded',begin):begin();
