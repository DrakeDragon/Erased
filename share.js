// Build screen, the share card and friend codes.
const RANKS=[[0,'SCRIBBLE','#cfc8da'],[600,'SKETCH','#8dffb0'],[1500,'INKED','#6bd6ff'],[3000,'BOLD','#c58cff'],[5500,'ILLUSTRATED','#ff4fd8'],[9000,'MASTERPIECE','#ffd23f'],[14000,'LEGEND','#ff6b4a'],[22000,'MYTH','#3ff5d0']];
const achTotal=()=>Object.values(P.ach||{}).reduce((a,b)=>a+b,0);
const masterySum=()=>CLASSES.reduce((a,c)=>a+mastery(c.id),0);
const powerScore=()=>Math.round(P.lvl*8+P.best*30+masterySum()*20+(P.found||[]).length*60+(P.duos||[]).length*15+achTotal()*25+(P.redraws||0)*400);
const rankOf=s=>[...RANKS].reverse().find(r=>s>=r[0]);
function buildTitle(){
  const c=CLS[P.cls],b=[0,1,2].sort((a,b)=>branchSpent(P.cls,b)-branchSpent(P.cls,a))[0],combo=activeCombos()[0];
  if(combo)return combo.name+' '+c.name;if(pact())return c.name+' of '+SUB[pact()].word;return branchSpent(P.cls,b)?BRANCHES[P.cls][b].name+' '+c.name:'The '+c.name;
}
const cardData=()=>({n:(P.name||'A Stick Figure').slice(0,18),c:P.cls,q:pact(),l:P.lvl,b:P.best+1,s:powerScore(),m:mastery(),k:P.total,a:achTotal(),f:(P.found||[]).length,d:(P.duos||[]).length,pg:worn(),t:buildTitle().slice(0,44)});
const sum=s=>[...s].reduce((a,c)=>(a*33+c.charCodeAt(0))%1679616,5381).toString(36);
const friendCode=()=>{const s=btoa(unescape(encodeURIComponent(JSON.stringify(cardData()))));return'ERASED-'+sum(s)+'-'+s};
function readCode(text){
  const m=String(text).replace(/\s+/g,'').match(/ERASED-([0-9a-z]+)-([A-Za-z0-9+\/=]+)/);if(!m||sum(m[2])!==m[1])return null;
  try{const d=JSON.parse(decodeURIComponent(escape(atob(m[2]))));if(!CLS[d.c])return null;
    for(const k of ['l','b','s','m','k','a','f','d'])d[k]=Math.max(0,Math.floor(+d[k]||0));d.n=String(d.n||'Friend').slice(0,18);d.t=String(d.t||'').slice(0,44);d.q=CLS[d.q]?d.q:null;d.pg=(Array.isArray(d.pg)?d.pg:[]).filter(i=>PAGES[i]).slice(0,3);return d}catch(e){return null}
}
const LOOKS={holo:'Holo',night:'Neon',paper:'Notebook'};
let look='holo';
// ---- the picture: 1080 x 1920, sized for stories ----
function drawCard(cv_){
  const x=cv_.getContext('2d'),d=cardData(),cls=CLS[d.c],rank=rankOf(d.s),paper=look==='paper',ink=paper?'#17141b':'#fff',soft=paper?'#5a5262':'#cfc8da';
  cv_.width=1080;cv_.height=1920;
  const keep=g,keepFx=P.fx;g=x;x.lineCap='round';x.lineJoin='round';
  const grad=(x0,y0,x1,y1,cols)=>{const q=x.createLinearGradient(x0,y0,x1,y1);cols.forEach((c,i)=>q.addColorStop(i/(cols.length-1),c));return q};
  const box=(a,b,w,h,r,fill,stroke,lw=4)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(fill){x.fillStyle=fill;x.fill()}if(stroke){x.strokeStyle=stroke;x.lineWidth=lw;x.stroke()}};
  const say=(s,a,b,size,color=ink,align='center',font='900',max=960)=>{x.font=font+' '+size+'px system-ui,sans-serif';x.textAlign=align;x.textBaseline='middle';x.fillStyle=color;x.fillText(s,a,b,max)};
  if(paper){x.fillStyle='#f1ead9';x.fillRect(0,0,1080,1920);x.strokeStyle='#a9bfd8';x.lineWidth=2;for(let y=90;y<1920;y+=62){x.beginPath();x.moveTo(0,y);x.lineTo(1080,y);x.stroke()}x.strokeStyle='#e0808a';x.beginPath();x.moveTo(84,0);x.lineTo(84,1920);x.stroke()}
  else{x.fillStyle=grad(0,0,1080,1920,look==='holo'?['#1b0b3a','#3b0f5c','#06323f','#12081f']:['#05050a','#0b0b16','#05050a']);x.fillRect(0,0,1080,1920);
    for(let i=0;i<22;i++){x.globalAlpha=look==='holo'?.1:.07;x.fillStyle=['#00e5ff','#ff2bd6','#ffe25a'][i%3];x.save();x.translate(540,720);x.rotate(i*TAU/22);x.beginPath();x.moveTo(0,0);x.lineTo(1500,-90);x.lineTo(1500,90);x.fill();x.restore()}x.globalAlpha=1;
    for(let i=0;i<90;i++){x.fillStyle=i%3?'#ffffff55':cls.color;x.beginPath();x.arc((i*397)%1080,(i*733)%1920,1.5+i%4,0,TAU);x.fill()}}
  const frame=grad(0,0,1080,1920,['#00e5ff','#ff2bd6','#ffe25a','#00e5ff']);box(30,30,1020,1860,54,null,frame,14);
  say('ERASED',540,128,92,ink);say('THE IDLE WAR',540,196,32,soft);
  box(290,236,500,82,41,rank[2],'#17141b',6);say(rank[1]+' RANK',540,279,42,'#17141b');
  // the fighter, on a lit stage
  const gl=x.createRadialGradient(540,640,20,540,640,420);gl.addColorStop(0,cls.color+'cc');gl.addColorStop(1,cls.color+'00');x.fillStyle=gl;x.fillRect(80,300,920,700);
  x.fillStyle=paper?'#17141b22':'#00000077';x.beginPath();x.ellipse(540,890,270,40,0,0,TAU);x.fill();
  if(d.q){x.save();x.translate(745,872);x.scale(5,5);x.globalAlpha=.85;figure(0,0,-1,0,false,CLS[d.q].color,1.3,'lunge');x.restore();x.globalAlpha=1}
  x.save();x.translate(d.q?455:540,885);x.scale(6.4,6.4);P.fx=false;drawPet(P.style.pet||0,0,0,1);fighter({x:0,y:0,face:1,walk:0,swing:0},cls,P.style,1.4,true);P.fx=keepFx;x.restore();
  say(d.n.toUpperCase(),540,956,40,soft);say(d.t.toUpperCase(),540,1026,66,ink,'center','900',940);
  say(cls.name+(d.q?' × '+CLS[d.q].name+'  ·  '+duoName(d.c,d.q):''),540,1092,34,paper?'#17141b':cls.color);
  box(90,1138,900,196,34,paper?'#17141b':'#ffffff14',frame,6);say('POWER SCORE',540,1180,30,paper?'#cfc8da':soft);say(d.s.toLocaleString('en-US'),540,1264,118,rank[2]);
  [['PAGE',d.b],['LEVEL',d.l],['MASTERY',d.m],['ERASED',d.k>999999?(d.k/1e6).toFixed(1)+'M':d.k>9999?(d.k/1000|0)+'K':d.k],['COMBOS',d.f+'/'+COMBOS.length],['BADGES',d.a+'/'+ACH.length*10]].forEach(([n,v],i)=>{const a=90+(i%3)*306,b=1360+(i/3|0)*132;box(a,b,288,116,26,paper?'#fffdf5':'#ffffff12',paper?'#17141b':'#ffffff33',3);say(String(v),a+144,b+46,54,ink);say(n,a+144,b+92,24,soft)});
  d.pg.slice(0,3).forEach((p,i)=>{box(90+i*306,1638,288,72,36,paper?'#17141b':cls.color+'33',cls.color,4);say(PAGES[p][0].replace('Page of ','').replace('the ',''),234+i*306,1675,30,paper?'#fff':ink,'center','800',260)});
  if(!d.pg.length)say('no torn pages equipped yet',540,1674,28,soft);
  say('CAN YOU BEAT MY PAGE '+d.b+'?',540,1780,54,ink);say('send me your friend code',540,1842,30,soft);
  g=keep;
}
function saveCard(cv_){
  cv_.toBlob(async blob=>{if(!blob)return;const name='erased-card.png';
    try{const dl=window.claude&&await window.claude.use('downloads');if(dl){await dl.save({filename:name,data:blob});return toast('Saved')}}catch(e){return toast('Not saved. Press and hold the picture instead.')}
    const a=el('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();toast('If nothing saved, press and hold the picture')},'image/png');
}
function shareCard(cv_){
  cv_.toBlob(async blob=>{try{const file=new File([blob],'erased-card.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text:'Can you beat my page '+(P.best+1)+' in Erased? My code: '+friendCode()});return}}catch(e){if(e&&e.name==='AbortError')return}toast('Sharing is blocked here. Save it or press and hold the picture.')},'image/png');
}
const copy=s=>{try{navigator.clipboard.writeText(s).then(()=>toast('Copied'),()=>toast('Press and hold to copy'))}catch(e){toast('Press and hold to copy')}};

SHEETS.share=box=>{
  const name=el('input');name.value=P.name||'';name.maxLength=18;name.placeholder='Your name on the card';name.setAttribute('aria-label','Your name');name.className='field';name.onchange=()=>{P.name=name.value.trim();save();render()};
  const looks=el('div','grid');for(const k in LOOKS)looks.append(btn(LOOKS[k],()=>{look=k;render()},look===k?'on':''));
  const c=document.createElement('canvas');drawCard(c);const img=el('img');img.alt='Your share card';img.src=c.toDataURL('image/png');img.style.cssText='width:100%;border-radius:12px;display:block;flex:none;-webkit-user-select:auto;user-select:auto;-webkit-touch-callout:default';
  const row=el('div','grid');row.append(btn('Share',()=>shareCard(c),'on'),btn('Save picture',()=>saveCard(c)),btn('Copy my code',()=>copy(friendCode())));
  box.append(name,looks,img,row,el('b',null,'Compare with a friend'),el('small',null,'Paste their friend code. Codes come from their own game, so treat them as bragging, not proof.'));
  const ta=el('textarea');ta.setAttribute('aria-label','Friend code');ta.placeholder='ERASED-…';const out=el('div');
  box.append(ta,btn('Compare',()=>{const f=readCode(ta.value);out.replaceChildren();if(!f)return toast('That code did not work');P.friends=[f,...(P.friends||[]).filter(o=>o.n!==f.n)].slice(0,8);save();render()}),out);
  const me=cardData();(P.friends||[]).forEach((f,i)=>{const t=el('div','card');t.append(el('b',null,me.n+' vs '+f.n),el('small',null,' · '+f.t));let w=0,l=0;
    [['Power score','s'],['Page','b'],['Level','l'],['Mastery','m'],['Enemies erased','k'],['Combos found','f'],['Duos tried','d'],['Badges','a']].forEach(([label,k])=>{const r=el('div','row'),a=el('b',null,String(me[k])),b=el('b',null,String(f[k])),m=el('small',null,label);m.style.cssText='flex:1;text-align:center';if(me[k]>f[k]){a.style.color='#8dffb0';w++}else if(f[k]>me[k]){b.style.color='#ff8f8f';l++}r.append(a,m,b);t.append(r)});
    t.append(el('b',null,w>l?'You lead '+w+' to '+l:l>w?f.n+' leads '+l+' to '+w:'Dead even'),btn('Remove',()=>{P.friends.splice(i,1);save();render()}));box.append(t)});
};
SHEETS.build=box=>{
  box.append(card(el('b',null,buildTitle()),el('br'),el('small',null,'Power score '+powerScore().toLocaleString('en-US')+' · '+rankOf(powerScore())[1]+'. Mix a partner class, three torn pages and your skill tree.')));
  box.append(el('b',null,'Pact: fight with a second class'),el('small',null,canPact()?'You gain their rule at 70% strength and a new move made from both. '+(P.duos||[]).length+' of 132 pairings tried.':'Beat your first chapter boss (page 4) to free a partner.'));
  const gr=el('div','grid');CLASSES.filter(c=>c.id!==P.cls).forEach(c=>{const free=P.freed.includes(c.id),b=btn(free?c.name+' · '+duoName(P.cls,c.id):c.name+' · erased',()=>{setPact(c.id);makeMoves();act()},pact()===c.id?'on':'');b.disabled=!free;gr.append(b)});box.append(gr);
  if(pact())box.append(card(el('b',null,duoName(P.cls,pact())),el('br'),el('small',null,'Travels like your '+CLS[P.cls].name+' and '+SUB[pact()].does+'. You also run '+MECH[pact()].name+': '+MECH[pact()].text)));
  box.append(el('b',null,'Torn pages ('+worn().length+'/3)'));
  const act_=activeCombos();act_.forEach(c=>{const k=card(el('b',null,'⚡ Combo live: '+c.name),el('br'),el('small',null,'+'+c.amt+'% '+EFFECT[c.stat][2]+', and a combo move fires on its own.'));k.style.borderColor='#ff2bd6';box.append(k)});
  PAGES.forEach(([n,desc,,,tag],i)=>{const on=worn().includes(i),open_=pageOpen(i),b=btn(open_?n+' ['+tag+'] · '+desc:'Locked · reach page '+(i*4+1),()=>{togglePage(i);act()},on?'on':'');b.disabled=!open_;box.append(b)});
  box.append(el('b',null,'Combo book · '+(P.found||[]).length+'/'+COMBOS.length+' discovered'),el('small',null,'Two pages with the right tags wake a combo. Some are waiting to be found.'));
  const cg=el('div','grid');COMBOS.forEach(c=>{const f=(P.found||[]).includes(c.name);const k=card(el('small',null,f?c.name+' · '+c.a+' + '+c.b:'??? · '+c.a+' + ?'));if(f)k.style.borderColor='#8dffb0';cg.append(k)});box.append(cg);
};
