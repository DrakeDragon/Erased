// The interface: icons, heads-up display, the drawn skill tree and the menu screens.
const ICONS={
sword:'M14.5 17.5 4 7V4h3l10.5 10.5M13 19l6-6M16 16l4 4M19 21l2-2',heart:'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.800 4.500 4.500 0 0 1 8 2.800c0 6-8 11-8 11z',
eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',fang:'M5 4h14l-2 6-3 10-2-8-2 8-3-10z',bolt:'M13 2 4 14h7l-1 8 9-12h-7z',
star:'M12 3l2.700 5.800 6.300.700-4.700 4.300 1.300 6.200L12 16.800 6.400 20l1.300-6.200L3 9.500l6.300-.700z',clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l4 2',
burst:'M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.500 3.500M15.500 15.500 19 19M19 5l-3.500 3.500M8.500 15.500 5 19',skull:'M5 11a7 7 0 1 1 14 0c0 3-2 4-2 4v4H7v-4s-2-1-2-4zM9 11h.1M15 11h.1M10 19v-2M14 19v-2',
drop:'M12 3s7 8 7 12a7 7 0 0 1-14 0c0-4 7-12 7-12z',shield:'M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6z',leaf:'M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l8-8',
twin:'M9 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM3 20c0-4 3-6 6-6s6 2 6 6M16 6a3 3 0 0 1 0 5M17 14c2.500.500 4 2.500 4 6',book:'M4 5c3-2 6-2 8 0 2-2 5-2 8 0v14c-3-2-6-2-8 0-2-2-5-2-8 0zM12 5v14',
coin:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8v8M9.500 10h4a1.500 1.500 0 0 1 0 3h-3',key:'M8 9a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM11 11l9-7M17 6l3 3M14 8l2 2',
mail:'M3 6h18v12H3zM3 7l9 7 9-7',crown:'M3 8l4.500 4L12 5l4.500 7L21 8l-2 11H5z',ring:'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
moon:'M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z',lock:'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3',person:'M12 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 9v7M7 12l5-1 5 1M12 16l-4 5M12 16l4 5',
bag:'M6 9h12l1 11H5zM9 9a3 3 0 0 1 6 0',play:'M7 4l13 8-13 8z',share:'M18 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM8.600 10.500l6.800-3.300M8.600 13.500l6.800 3.300',
paw:'M12 12c-3 0-6 3-6 6 0 2 2 2.500 3 2 1.500-.700 4.500-.700 6 0 1 .500 3 0 3-2 0-3-3-6-6-6zM5 9v1M9 5v1.500M15 5v1.500M19 9v1',wave:'M2 9c4-5 6 5 10 0s6 5 10 0M2 16c4-5 6 5 10 0s6 5 10 0',
menu:'M5 7h14M5 12h14M5 17h14',x:'M6 6l12 12M18 6 6 18',check:'M4 13l5 5L20 6',anvil:'M3 7h13c0 3 2 4 5 4-2 2-5 2-7 2l1 3h2v3H7v-3h2l1-3C6 13 4 11 3 7z',flag:'M5 21V4M5 4h12l-2 4 2 4H5'};
const svg=(name,cls='ic')=>{const e=document.createElementNS('http://www.w3.org/2000/svg','svg');e.setAttribute('viewBox','0 0 24 24');e.setAttribute('class',cls);e.setAttribute('aria-hidden','true');
  const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',ICONS[name]||ICONS.star);e.append(p);return e};
const short=n=>n<1e4?''+n:n<1e6?(n/1e3).toFixed(n<1e5?1:0)+'k':(n/1e6).toFixed(1)+'M';
const chip=(cls,icon,text_)=>{const c=el('span','chip '+cls);c.append(svg(icon),el('span',null,text_));return c};

// ---- heads-up display ----
(()=>{
  const h=document.querySelector('header'),crest=el('button');crest.id='crest';crest.setAttribute('aria-label','Your hero');
  crest.append(el('canvas'),el('b'));crest.onclick=()=>show('skills');
  const mid=el('div','hud'),meter=(icon,bar,extra)=>{const m=el('div','meter');m.append(svg(icon),$(bar));if(extra)m.append(extra);return m};
  mid.append($('place'),meter('heart','hpb'),meter('star','xpb'),meter('skull','kb',$('prog')));
  const chips=el('div');chips.id='chips';chips.append(chip('k','key','0'),chip('e','mail','0'),chip('i','coin','0'));
  const hidden=el('div');hidden.hidden=true;hidden.append($('lvl'),$('purse'));
  h.replaceChildren(crest,mid,chips,hidden);
  $('menubtn').replaceChildren(svg('menu'));$('close').replaceChildren(svg('x'));$('close').setAttribute('aria-label','Close');
  const names={hero:['person','Hero'],play:['flag','Play'],loot:['bag','Loot'],book:['book','Book'],share:['share','Share']};
  for(const b of $('tabs').children){const [i,n]=names[b.dataset.g];b.replaceChildren(svg(i),el('span',null,n),el('span','dot'));b.lastChild.hidden=true}
  const wallet=el('div');wallet.id='wallet';$('close').before(wallet);
  const det=el('div');det.id='detail';det.hidden=true;$('sheet').append(det);
  const cta=el('button',null,'Choose your pet');cta.id='petcta';cta.hidden=true;cta.onclick=openPetPick;$('extras').append(cta);
})();
function paintCrest(){
  const c=document.querySelector('#crest canvas'),d=Math.min(devicePixelRatio||1,2);c.width=c.height=56*d;
  const keep=g,ks=S;g=c.getContext('2d');S=d;g.setTransform(d,0,0,d,0,0);fighter({x:26,y:72,face:1,walk:0,swing:0},CLS[P.cls],P.style,1.25,true);g=keep;S=ks;
}
let crestSig='';
const baseHud2=hud;
hud=function(){
  if(!P.cls)return;
  const tabsBefore=$('tabs').children;
  // the old hud writes plain text on the tabs, so keep their icons aside while it runs
  const keep=[...tabsBefore].map(b=>[...b.childNodes]);
  const col=CLS[P.cls].color;document.documentElement.style.setProperty('--ac',col);
  baseHud2();
  const pts=points()+(P.pet?petPoints():0);
  [...tabsBefore].forEach((b,i)=>{b.replaceChildren(...keep[i])});
  const badge=(g_,v)=>{const b=$('tabs').querySelector('[data-g='+g_+']'),d=b.querySelector('.dot');d.hidden=!v;d.textContent=v===true?'!':v>99?'99+':v||''};
  badge('hero',pts>0?pts:0);badge('loot',P.keys>0&&P.sealed>0?true:0);badge('play',$('tabs').querySelector('[data-g=play]').classList.contains('on')?true:0);
  set('place',theme().name);
  set('prog',P.ready?'Boss!':P.kills+'/'+KILLS_PER_PAGE);
  const ch=$('chips').children,vals=[P.keys,P.sealed,P.ink];for(let i=0;i<3;i++){const t=short(vals[i]);if(ch[i].lastChild.textContent!==t)ch[i].lastChild.textContent=t}
  const sig=P.cls+JSON.stringify(P.style);if(sig!==crestSig){crestSig=sig;paintCrest()}
  const lv=document.querySelector('#crest b');if(lv.textContent!==''+P.lvl)lv.textContent=P.lvl;
  for(const b of $('moves').children)b.style.setProperty('--p',parseFloat(b.querySelector('i')?.style.width)||(b.classList.contains('ready')?100:0));
  $('petcta').hidden=!petDue()||!!boss||!!run||!!tut;
};
const moveIcon=(name,fx_)=>({slash:'sword',nova:'ring',summon:'twin',spikes:'fang',storm:'bolt',orbit:'wave',ult:'crown',lines:'sword',freeze:'clock',chain:'bolt',pull:'anvil',wave:'wave'}[fx_])||
  [[/skull|bone|dead|rank|grave|coffin|head/i,'skull'],[/rain|storm|thunder|bolt|static|tempest/i,'bolt'],[/heart|banquet|leash/i,'heart'],[/shield|wall|cradle/i,'shield'],[/clock|hand|time|rewind|hour/i,'clock'],
   [/blade|cut|sickle|cross|sword|cleaver|saw|scissor|lance|spear|harvest|step|draw|splitter/i,'sword'],[/army|parade|court|sketch|doll/i,'twin'],[/ring|circle|bell|lantern|moon/i,'ring'],[/ink|spill|red|comet|drop/i,'drop'],[/arrow|shot|volley|fan|feather|flock/i,'fang']].find(([re])=>re.test(name))?.[1]||'burst';
const baseMoves2=makeMoves;
makeMoves=function(){
  baseMoves2();const c=CLS[P.cls];
  [...$('moves').children].forEach((b,i)=>{const nm=b.querySelector('span').textContent,o=el('b','orb');o.append(svg(moveIcon(nm,b.dataset.i==null&&i<c.moves.length?c.moves[i].fx:null)));b.querySelector('span').before(o)});
};

// ---- building blocks for the screens ----
function item({icon='star',title:t,sub,tint,action,prog,hot,dim}){
  const r=el('div','item'+(hot?' hot':'')+(dim?' dim':''));if(tint)r.style.setProperty('--tint',tint);
  const b=el('div','badge');b.append(svg(icon));const x=el('div','txt');x.append(el('b',null,t));if(sub)x.append(el('small',null,sub));
  if(prog!=null){const tr=el('div','track'),i=el('i');i.style.width=clamp(prog,0,1)*100+'%';tr.append(i);x.append(tr)}
  r.append(b,x);if(action){const [label,fn,off,cls]=action,a=btn(label,fn,cls);a.disabled=!!off;r.append(a)}return r;
}
function heroCard(title_,sub,prog){
  const h=el('div','hero'),cv_=el('canvas'),x=el('div','txt');x.append(el('b','marker',title_),el('small',null,sub));
  if(prog!=null){const tr=el('div','track'),i=el('i');i.style.cssText='width:'+clamp(prog,0,1)*100+'%;background:#17141b';tr.append(i);x.append(tr)}
  h.append(cv_,x);const d=2;cv_.width=92*d;cv_.height=96*d;const keep=g,ks=S;g=cv_.getContext('2d');S=d;g.setTransform(d,0,0,d,0,0);
  fighter({x:38,y:90,face:1,walk:0,swing:0},CLS[P.cls],P.style,1.45,true);g=keep;S=ks;return h;
}
const seg=(list,cur,pick)=>{const s=el('div','seg');for(const [k,label,sub] of list){const b=btn('',()=>pick(k),k===cur?'on':'');b.append(el('span',null,label));if(sub!=null)b.append(el('small',null,sub));b.dataset.k=k;s.append(b)}return s};

// ---- the tree: nodes joined by ink lines, lit as you learn them ----
function parentsOf(b,r,c){if(!r)return[];const p=(r+b)%3;return p===0?[c]:p===1?(c===1?[1]:[c,1]):(c===1?[0,1,2]:[c])}
const opened=(b,r,c)=>!r||parentsOf(b,r,c).some(pc=>rank(BRANCHES[P.cls][b].rows[r-1][pc].id));
const baseBuy=buyNode;
buyNode=function(b,r,n,times){const c=BRANCHES[P.cls][b].rows[r].indexOf(n);if(c>=0&&!opened(b,r,c))return;baseBuy(b,r,n,times)};
const COLX=[17,50,83],ROWH=122,TOP=46;
function drawTree(nodes_,links,gates,height){
  const t=el('div','tree');t.style.height=height+'px';
  const ns='http://www.w3.org/2000/svg',w=document.createElementNS(ns,'svg');w.setAttribute('class','wires');w.setAttribute('viewBox','0 0 100 '+height);w.setAttribute('preserveAspectRatio','none');
  for(const [a,b,lit] of links){const p=document.createElementNS(ns,'path'),my=(a[1]+b[1])/2;p.setAttribute('d',`M${a[0]} ${a[1]}C${a[0]} ${my} ${b[0]} ${my} ${b[0]} ${b[1]}`);if(lit)p.setAttribute('class','lit');w.append(p)}
  t.append(w);
  for(const [y,text_] of gates){const gt=el('div','gate'),s=el('span');s.append(svg('lock'),el('b',null,text_));gt.style.top=y+'px';gt.append(s);t.append(gt)}
  for(const n of nodes_){const b=el('button','node '+n.cls);b.style.left=n.x+'%';b.style.top=n.y+'px';b.dataset.id=n.id;
    const disc=el('span','disc');disc.append(svg(n.icon));b.append(disc,el('span','pip',n.pip),el('span','nm',n.name));b.setAttribute('aria-label',n.name+', '+n.pip);
    b.onclick=()=>{picked=n.id;render()};t.append(b)}
  return t;
}
let picked=null,skillView='tree';
function detail(title_,right,lines_,actions){
  const d=$('detail');d.hidden=false;const top=el('div','top');top.append(el('b',null,title_),el('small',null,right));
  const a=el('div','acts');for(const [label,fn,off,cls] of actions){const b=btn(label,fn,cls);b.disabled=!!off;a.append(b)}
  d.replaceChildren(top,...lines_.map(s=>el('p',null,s)),a);
}
const nodeState=(have,max,can)=>(have>=max?'has max':have?'has':can?'can':'shut')+(have&&have<max&&can?' can':'');
const STAT_ICON={dmg:'sword',hp:'heart',crit:'eye',critd:'fang',spd:'bolt',art:'star',artcd:'clock',mdmg:'burst',mcd:'clock',boss:'skull',steal:'drop',guard:'shield',regen:'leaf',charge:'bolt',summon:'twin',xp:'book',ink:'coin',luck:'star',swarm:'ring',offline:'moon'};
function classTree(box){
  const br=BRANCHES[P.cls][branch],here=branchSpent(P.cls,branch),free=points();
  box.append(seg(BRANCHES[P.cls].map((b,i)=>[i,b.name,branchSpent(P.cls,i)+' points']),branch,i=>{branch=i;picked=null;$('sbody').scrollTop=0;render()}));
  const nodes_=[],links=[],gates=[],info={};
  br.rows.forEach((row,r)=>{const y=TOP+r*ROWH,gateOk=here>=rowNeed(r);
    if(r&&!gateOk&&here>=rowNeed(r-1))gates.push([y-54,rowNeed(r)-here+' more points here']);
    row.forEach((n,c)=>{const have=rank(n.id),can=gateOk&&opened(branch,r,c)&&free>0&&have<5;
      nodes_.push({id:n.id,x:COLX[c],y,icon:n.stat?STAT_ICON[n.stat]:'crown',name:n.name,pip:have+'/5',cls:nodeState(have,5,can)+(n.stat?'':' talent')+(picked===n.id?' sel':'')});
      info[n.id]={n,r,c,have,can,gateOk};
      for(const pc of parentsOf(branch,r,c))links.push([[COLX[pc],y-ROWH],[COLX[c],y],have>0&&rank(br.rows[r-1][pc].id)>0])})});
  const last=TOP+(br.rows.length-1)*ROWH,capY=last+ROWH+22,apexY=capY+ROWH+28,cap=hasCap(branch),apex=hasApex(branch);
  br.rows.at(-1).forEach((n,c)=>links.push([[COLX[c],last],[50,capY],cap&&rank(n.id)>0]));links.push([[50,capY],[50,apexY],apex]);
  nodes_.push({id:'cap',x:50,y:capY,icon:'star',name:br.cap,pip:cap?'Learned':'5 points',cls:'big talent '+(cap?'has max':here>=CAP_NEED&&free>=5?'can':'shut')+(picked==='cap'?' sel':'')});
  const zY=apexY+ROWH+28,leg=hasLegend(branch);links.push([[50,apexY],[50,zY],leg]);
  nodes_.push({id:'legend',x:50,y:zY,icon:'crown',name:'Legend: '+br.name,pip:leg?'Learned':LEGEND_COST+' points',cls:'big '+(leg?'has max':here>=LEGEND_NEED&&free>=LEGEND_COST?'can':'shut')+(picked==='legend'?' sel':'')});
  nodes_.push({id:'apex',x:50,y:apexY,icon:'crown',name:'Apex: '+br.name,pip:apex?'Learned':APEX_COST+' points',cls:'big '+(apex?'has max':here>=APEX_NEED&&free>=APEX_COST?'can':'shut')+(picked==='apex'?' sel':'')});
  box.append(el('small',null,'Tap a circle to see it. Lines show what opens next. Diamonds change how your class plays.'),drawTree(nodes_,links,gates,zY+80));
  if(picked==='cap'||picked==='apex'){const top=picked==='cap',have=top?cap:apex,need=top?CAP_NEED:APEX_NEED,cost=top?5:APEX_COST,id=(top?'c':'a')+P.cls+branch;
    detail(top?br.cap:'Apex of '+br.name,have?'Learned':'Costs '+cost,[top?br.rule+', and +40% '+EFFECT[br.capStat][2]+'.':'+120% '+EFFECT[br.capStat][2]+', and your class rule grows 25%.',
      have?'':here<need?'Needs '+(need-here)+' more points in this branch.':free<cost?'Needs '+(cost-free)+' more skill points.':''].filter(Boolean),[[have?'Learned':'Learn',()=>{P.tree[id]=1;act()},have||here<need||free<cost,'primary']])}
  else if(picked==='legend'){detail('Legend of '+br.name,leg?'Learned':'Costs '+LEGEND_COST,['+300% '+EFFECT[br.capStat][2]+', and your class rule grows another 25%.',leg?'':here<LEGEND_NEED?'Needs '+(LEGEND_NEED-here)+' more points in this branch.':free<LEGEND_COST?'Needs '+(LEGEND_COST-free)+' more skill points.':''].filter(Boolean),[[leg?'Learned':'Learn',()=>{P.tree['z'+P.cls+branch]=1;act()},leg||here<LEGEND_NEED||free<LEGEND_COST,'primary']])}
  else if(info[picked]){const {n,r,c,have,can,gateOk}=info[picked],per=n.stat?'+'+n.val+'% '+EFFECT[n.stat][2]:n.text;
    detail(n.name,'Rank '+have+' of 5',[n.stat?per+' per rank.'+(have?' Now +'+n.val*have+'%.':''):'Talent: '+per+' per rank.',
      have>=5?'':!gateOk?'Needs '+(rowNeed(r)-here)+' more points in this branch.':!opened(branch,r,c)?'Learn a skill joined to it from the row above first.':free<1?'No skill points. Level up to earn one.':''].filter(Boolean),
      [['Learn 1 rank',()=>{buyNode(branch,r,n,1);act()},!can,'primary'],['Fill to 5',()=>{buyNode(branch,r,n,5);act()},!can]])}
  
}
function masteryTree(box){
  const c=CLS[P.cls],free=points();
  box.append(el('small',null,'Each column makes one of your main moves stronger, top to bottom.'));
  const head=el('div','seg');c.paths.forEach((n,i)=>{const d=el('div');d.style.cssText='flex:1;text-align:center;min-width:0';d.append(el('b',null,n),el('small',null,c.moves[i].name));d.querySelector('small').style.display='block';head.append(d)});box.append(head);
  const nodes_=[],links=[],info={},icons=['sword','clock','ring','twin','crown','burst','bolt','star'];
  c.paths.forEach((path_,i)=>NODES.forEach(([n,say],k)=>{const id='p'+i+k,have=nodes(i)>k,can=nodes(i)===k&&free>0;
    nodes_.push({id,x:COLX[i],y:TOP+k*ROWH,icon:icons[k],name:n,pip:have?'✓':'1',cls:(have?'has max':can?'can':'shut')+(picked===id?' sel':'')});info[id]={i,k,n,say,have,can};
    if(k)links.push([[COLX[i],TOP+(k-1)*ROWH],[COLX[i],TOP+k*ROWH],have])}));
  box.append(drawTree(nodes_,links,[],TOP+NODES.length*ROWH));
  const s=info[picked];
  if(s)detail(s.n+': '+c.moves[s.i].name,s.have?'Learned':'Costs 1',[s.say+'.'],[[s.have?'Learned':'Learn',()=>{P.tree['p'+s.i]=s.k+1;act()},!s.can,'primary']]);
}
function keystones(box){
  const c=CLS[P.cls],free=points();
  box.append(el('b',null,'Fusions'),el('small',null,'Join two move paths. Needs 3 ranks in both and costs 2 points.'));
  FUSIONS.forEach(([a,b],i)=>box.append(item({icon:'twin',tint:c.color,title:c.paths[a]+' + '+c.paths[b],sub:c.moves[a].name+' can also unleash '+c.moves[b].name,hot:fused(i),action:[fused(i)?'Joined':'Join',()=>{P.tree['f'+i]=1;act()},fused(i)||free<2||nodes(a)<3||nodes(b)<3]})));
  box.append(el('b',null,'Keystones'),el('small',null,'Big power with a price. Costs 3 points, and you can switch one off again.'));
  KEYSTONES.forEach(([n,d],i)=>box.append(item({icon:'crown',tint:'#ffc53d',title:n,sub:d,hot:key(i),action:[key(i)?'Turn off':'Turn on',()=>{P.tree['k'+i]=key(i)?0:1;act()},!key(i)&&free<3]})));
  box.append(el('b',null,'Start again'));
  box.append(item({icon:'x',title:'Reset all skills',sub:'Free. Every point comes back.',action:['Reset',e=>{const b=e.target;if(b.dataset.sure){P.tree={};act()}else{b.dataset.sure=1;b.textContent='Tap again'}}]}));
}
SHEETS.skills=function(box){
  box.append(heroCard(points()+' skill points',CLS[P.cls].name+', level '+P.lvl+'. '+MECH[P.cls].name+' mastery '+mastery()+'.',P.xp/xpNeed()));
  box.append(seg([['tree','Skill tree'],['moves','Move mastery'],['keys','Keystones']],skillView,k=>{skillView=k;picked=null;render()}));
  if(skillView==='tree'){box.append(el('small',null,MECH[P.cls].text));classTree(box)}else if(skillView==='moves')masteryTree(box);else keystones(box);
};

// ---- the pet screen ----
SHEETS.pet=function(box){
  if(!P.pet){box.append(item({icon:'paw',title:'No pet yet',sub:P.lvl<PET_LEVEL?'Reach level '+PET_LEVEL+' and you can save one. You are level '+P.lvl+'.':'The animals are waiting.',prog:P.lvl/PET_LEVEL,hot:P.lvl>=PET_LEVEL,action:P.lvl>=PET_LEVEL?['Choose',openPetPick,!!boss||!!run,'primary']:null}));
    const gr=el('div','petgrid');box.append(gr);for(const p of PETS){const cv_=el('canvas');gr.append(card(cv_,el('b',null,p.name),el('small',null,p.blurb)));requestAnimationFrame(()=>paintPet(cv_,p.id))}return}
  const s=petSave(),d=petDef(),st=petStage(s.lvl),free=petPoints();
  const h=el('div','hero'),cv_=el('canvas'),x=el('div','txt'),tr=el('div','track'),bar=el('i');bar.style.cssText='width:'+s.xp/petNeed(s.lvl)*100+'%;background:#17141b';tr.append(bar);
  x.append(el('b','marker',d.name),el('small',null,PET_STAGES[st][1]+', level '+s.lvl+(PET_STAGES[st+1]?'. Changes at '+PET_STAGES[st+1][0]:'')),el('small',null,'Gives you +'+Math.round(d.perk[1]*(1+s.lvl/50)*(1+pr('bond')*.25+pr('loyal')*.2))+'% '+d.perk[2]),tr);h.append(cv_,x);box.append(h);requestAnimationFrame(()=>paintPet(cv_,d.id,st,1.5));
  box.append(el('b',null,'Attacks'),el('small',null,'Your pet cycles through every attack it knows.'));
  d.attacks.forEach((a,i)=>{const known=s.lvl>=a.l;box.append(item({icon:known?moveIcon(a.n):'lock',tint:known?d.color:null,title:a.n,sub:known?a.say+(pr('a'+i)?' +'+pr('a'+i)*20+'% damage.':''):'Learned at level '+a.l+'. '+a.say,dim:!known}))});
  box.append(el('b',null,'Pet tree: '+free+' points'));
  const nodes_=[],links=[],at=id=>PET_TREE.find(n=>n.id===id),info={};
  for(const n of PET_TREE){const y=TOP+n.row*ROWH,have=pr(n.id),can=petCan(n),a=n.id[0]==='a'&&n.id.length===2?d.attacks[+n.id[1]].n:null;
    nodes_.push({id:'pt'+n.id,x:COLX[n.col],y,icon:n.icon,name:a||n.name,pip:have+'/'+n.max,cls:nodeState(have,n.max,can)+(picked==='pt'+n.id?' sel':'')});info['pt'+n.id]={n,have,can,a};
    for(const f of n.from)links.push([[COLX[at(f).col],TOP+at(f).row*ROWH],[COLX[n.col],y],have>0&&pr(f)>0])}
  box.append(drawTree(nodes_,links,[],TOP+(Math.max(...PET_TREE.map(n=>n.row))+1)*ROWH));
  const sel=info[picked];
  if(sel){const {n,have,can,a}=sel;detail(a||n.name,'Rank '+have+' of '+n.max,[n.say+' per rank.',have>=n.max?'':!free?'No pet points. Your pet earns one each level.':n.from.length&&!n.from.some(f=>pr(f))?'Learn a skill joined to it from above first.':''].filter(Boolean),[['Learn 1 rank',()=>{petBuy(n);act()},!can,'primary'],['Fill',()=>{while(petCan(n))petBuy(n);act()},!can]])}
  box.append(el('b',null,'Other animals'));
  for(const p of PETS){if(p.id===d.id)continue;const own=P.pet.own[p.id];
    box.append(item({icon:'paw',tint:p.color,title:p.name,sub:own?'Level '+own.lvl+', waiting for you':p.blurb+' Gives more '+p.perk[2]+'.',action:[own?'Switch':'Adopt, '+PET_ADOPT+' keys',()=>{if(!own){if(P.keys<PET_ADOPT)return toast('You need '+PET_ADOPT+' keys');P.keys-=PET_ADOPT}picked=null;adoptPet(p.id);act()},!!boss||!!run||(!own&&P.keys<PET_ADOPT)]}))}
};
GROUPS.hero.splice(1,0,['pet','Pet']);

// ---- moves, arts and band ----
SHEETS.loadout=function(box){
  const l=loadout(),n=slotsOpen(),next=SLOT_NEED[n],c=CLS[P.cls];
  box.append(heroCard(n+' of 3 extra slots',next?'Put '+(next-spent())+' more skill points in to open the next.':'Every slot is open.',next?spent()/next:1));
  box.append(el('b',null,'Your moves'));
  TECH[P.cls].forEach(([name,cd,say],i)=>{const on=l.includes(i),ok=techOpen(i);
    box.append(item({icon:ok?moveIcon(name):'lock',tint:on?c.color:null,title:name,sub:ok?say+' Ready every '+cd+' seconds.':'Opens at level '+TECH_LVL[i]+'.',dim:!ok,hot:on,
      action:ok?[on?'Remove':'Use',()=>{let a=loadout();if(on)a=a.filter(x=>x!==i).concat([0,1,2,3,4].filter(x=>x!==i&&!a.includes(x)&&techOpen(x)).slice(0,1));else{if(!n)return toast('Spend '+(SLOT_NEED[0]-spent())+' more skill points to open a slot');a=[...a.slice(0,n-1),i]}P.loadout[P.cls]=a;makeMoves();act()}]:null}))});
  box.append(item({icon:'sword',tint:c.color,title:FIN[P.cls][0],sub:'Finisher. Lands on every fifth basic strike.'}));
};
SHEETS.arts=function(box){
  box.append(el('small',null,'Your fighter uses every unlocked art in turn.'));
  ARTS[P.cls].forEach((a,i)=>{const ok=P.lvl>=ART_LEVELS[i];box.append(item({icon:ok?moveIcon(a.name):'lock',tint:ok?CLS[P.cls].color:null,title:a.name,sub:ok?(i?'Unlocked':'Your basic attack'):'Opens at level '+ART_LEVELS[i],dim:!ok,
    action:i?['Watch',()=>{shut();endArt();hero.jump=null;hero.y=floors[hero.f];if(!startArt(i,true))toast('Wait a moment and try again')}]:null}))});
};

// ---- loot ----
const SLOT_ICON=['sword','shield','ring','star','crown','leaf'];
SHEETS.gear=function(box){
  box.append(el('small',null,'Upgrades cost ink. Gear you are not wearing can be salvaged for more.'));
  [...P.gear].sort((a,b)=>P.eq.includes(b.id)-P.eq.includes(a.id)||b.tier-a.tier||b.val-a.val).forEach(it=>{
    const worn=P.eq.includes(it.id),r=item({icon:SLOT_ICON[it.slot%SLOT_ICON.length],tint:RARITY[it.tier][1],title:RARITY[it.tier][0]+' '+SLOTS[it.slot]+(it.up?' +'+it.up:''),sub:'+'+it.val+'% '+STATNAME[it.stat],hot:worn});
    const a=el('div','acts'),u=btn('Upgrade, '+short(upCost(it))+' ink',()=>{upgrade(it);act()});u.disabled=P.ink<upCost(it)||it.up>=30;
    a.append(u,btn(worn?'Wearing':'Wear',()=>{P.eq[it.slot]=it.id;act()},worn?'on':''));if(!worn)a.append(btn('Salvage',()=>{salvage(it.id);act()}));r.querySelector('.txt').append(a);box.append(r)});
  if(!P.gear.length)box.append(item({icon:'bag',title:'Nothing yet',sub:'Enemies drop gear now and then. Keep erasing.'}));
};
SHEETS.shop=function(box){
  box.append(el('small',null,'Permanent upgrades with no limit.'));
  const icons={dmg:'sword',hp:'heart',ink:'drop',xp:'book',crit:'eye',offline:'moon'};
  SHOP.forEach(([k,n,what,v])=>{const l=(P.shop||{})[k]||0;box.append(item({icon:icons[k]||'anvil',tint:'#9be3ff',title:n+', level '+l,sub:'+'+v+'% '+what+' each. Total +'+v*l+'%.',action:[short(shopCost(k))+' ink',()=>{buyShop(k);act()},P.ink<shopCost(k)||(k==='crit'&&l>=60)]}))});
};
SHEETS.forge=function(box){
  box.append(el('small',null,'Melt three spare pieces of one rarity into one of the next.'));
  for(let t=0;t<RARITY.length-1;t++){const n=spares(t).length;box.append(item({icon:'anvil',tint:RARITY[t+1][1],title:'3 '+RARITY[t][0]+' to 1 '+RARITY[t+1][0],sub:'You have '+n+'. Costs '+short(forgeCost(t))+' ink.',prog:n/3,action:['Forge',()=>{forge(t);act()},n<3||P.ink<forgeCost(t)]}))}
  box.append(el('b',null,'Reforge what you wear'));
  P.eq.map(id=>P.gear.find(x=>x.id===id)).filter(Boolean).forEach(it=>box.append(item({icon:SLOT_ICON[it.slot%SLOT_ICON.length],tint:RARITY[it.tier][1],title:RARITY[it.tier][0]+' '+SLOTS[it.slot],sub:'+'+it.val+'% '+STATNAME[it.stat],action:['Reroll, '+short(rerollCost(it)),()=>{reroll(it);act()},P.ink<rerollCost(it)]})));
};
SHEETS.vault=function(box){
  box.append(heroCard(P.sealed+' sealed envelopes',P.keys+' keys. '+P.frags+' of 5 pieces toward the next one.',P.frags/5));
  box.append(item({icon:'mail',tint:'#ffc53d',title:'Break a seal',sub:'One key opens one envelope. Nobody knows what is inside.',hot:P.keys>0&&P.sealed>0,action:['Open',()=>{reveal=openSealed();act()},P.keys<1||P.sealed<1,'primary']}));
  if(reveal)box.append(item({icon:'star',tint:reveal.color,title:reveal.title,sub:reveal.sub,hot:true}));
  const goal=bountyGoal(),have=Math.min(goal,P.total-P.bounty.at);box.append(item({icon:'skull',title:'Bounty '+(P.bounty.n+1),sub:'Erase '+have+' of '+goal+' for a key piece and ink.',prog:have/goal}));
};

// ---- play ----
SHEETS.play=function(box){
  const t=trialToday(),done=P.trialDay===today();
  box.append(item({icon:'flag',tint:'#7ee787',title:'Ink Tower, floor '+towerFloor(),sub:'Clear it in 60 seconds. Every 5th floor gives a key and an envelope.',action:['Climb',()=>{shut();beginRun('tower')},false,'primary']}));
  box.append(item({icon:'clock',tint:'#ffc53d',title:'Daily Trial: '+t[0],sub:done?'Beaten today. Come back tomorrow.':t[1],action:[done?'Done':'Enter',()=>{shut();beginRun('trial')},done]}));
  box.append(item({icon:'skull',tint:'#ff5560',title:'Boss Rush',sub:'Your last 8 chapter bosses, back to back. Best: '+(P.rushBest||0)+'.',action:['Fight',()=>{shut();beginRun('rush')}]}));
  box.append(el('b',null,'Expeditions, '+(P.trips||[]).length+' of 3'),el('small',null,'Send freed fighters who are not in your band. '+idle_().length+' ready.'));
  (P.trips||[]).forEach((q,i)=>{const left=q.end-now_();box.append(item({icon:'person',tint:CLS[q.id].color,title:CLS[q.id].name,sub:TRIPS[q.k][0]+', '+(left>0?Math.floor(left/36e5)+'h '+Math.ceil(left%36e5/6e4)+'m left':'back and waiting'),prog:1-left/(TRIPS[q.k][1]*36e5),hot:left<=0,action:['Collect',()=>{claimTrip(i);act()},left>0]}))});
  TRIPS.forEach(([n,h,r],k)=>box.append(item({icon:'moon',title:n,sub:h+' hours. Brings back '+Object.keys(r).join(', ')+'.',action:['Send',()=>{sendTrip(k);act()},!idle_().length||(P.trips||[]).length>=3]})));
};
SHEETS.today=function(box){
  daily();const i=(P.stats.days||0)%28,w=WEEKDAY[new Date().getDay()],[kind,n]=LOGIN[i];
  box.append(heroCard(w[0],'+'+w[2]+'% '+EFFECT[w[1]][2]+' today. Stamps: '+P.stamps+'.',(i+(P.daily.login?1:0))/28));
  if(isChristmas()&&P.stats.gift!==new Date().getFullYear())box.append(item({icon:'star',tint:'#ff5560',title:'Your Christmas gift',sub:'Merry Christmas from the margins.',hot:true,action:['Open',()=>{claimGift();act()},false,'primary']}));
  box.append(item({icon:'check',tint:'#7ee787',title:'Day '+(i+1)+' of 28',sub:n+' '+kind,hot:!P.daily.login,action:[P.daily.login?'Claimed':'Claim',()=>{claimLogin();act()},P.daily.login,P.daily.login?'':'primary']}));
  box.append(el('b',null,'Today\'s tasks'));
  P.daily.q.forEach((q,k)=>{const have=Math.min(q.n,stat(q.k)-q.base),ready=!q.done&&have>=q.n;box.append(item({icon:'flag',title:q.text,sub:q.done?'Done':have+' of '+q.n,prog:q.done?1:have/q.n,hot:ready,action:[q.done?'Done':'Claim',()=>{claimQuest(k);act()},!ready]}))});
  box.append(item({icon:'skull',tint:'#ff5560',title:'Nemesis of the Day',sub:'Beat it for 1 key and 60 stamps.',action:[P.daily.nemesis?'Beaten':'Fight',()=>{shut();startBoss(true)},P.daily.nemesis||!!boss]}));
  const wh=Math.min(15000,P.total-P.week.base);box.append(item({icon:'crown',tint:'#ffc53d',title:'Weekly: 3 keys',sub:'Erase '+wh+' of 15000.',prog:wh/15000,action:[P.week.done?'Done':'Claim',()=>{claimWeek();act()},P.week.done||wh<15000]}));
  box.append(el('b',null,'Achievements'));
  ACH.forEach(([k,name,what,steps],a)=>{const t=P.ach[k]||0,goal=steps[Math.min(t,steps.length-1)],ready=t<steps.length&&stat(k)>=goal;box.append(item({icon:'star',tint:ready?'#ffc53d':null,title:name+' '+t+'/10',sub:Math.min(stat(k),goal)+' of '+goal+' '+what,prog:stat(k)/goal,hot:ready,action:ready?['Claim',()=>{claimAch(a);act()},false,'primary']:null}))});
};

// ---- the frame every screen sits in ----
const baseShow=show;
show=function(id){if(id!==open){picked=null}baseShow(id);$('subs').querySelector('.on')?.scrollIntoView({inline:'center',block:'nearest'})};
const TITLES={style:'Style',band:'War band',arts:'Arts',build:'Build',events:'Events',map:'Map',journal:'Story',bestiary:'Bestiary',share:'Share',skills:'Skills',pet:'Your pet',loadout:'Moves',gear:'Gear',vault:'Vault',forge:'Forge',shop:'Workshop',play:'Arena',today:'Today'};
const baseRender=render;
render=function(){
  $('detail').hidden=true;
  baseRender();
  $('stitle').textContent=TITLES[open]||$('stitle').textContent;
  $('wallet').replaceChildren(chip('k','key',short(P.keys)),chip('i','coin',short(P.ink)));
};
const baseShut=shut;
shut=function(){baseShut();picked=null;$('detail').hidden=true};
$('close').onclick=shut;
