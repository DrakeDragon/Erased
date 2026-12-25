// The title screen, settings and save files.
let title=null;
const BACKUP=SAVE+'.backup';
const hasSave=()=>{try{return !!localStorage.getItem(SAVE)}catch(e){return !!P.cls}};
songNow=()=>title||intro||scene?'title':boss?'boss':P.cls?'t'+((fightPage()/20|0)%10):'title';
function openTitle(){
  title={t:0,view:'main'};$('title').hidden=false;shut();titleMenu();
}
function closeTitle(){title=null;$('title').hidden=true;requestAnimationFrame(resize)}
function titleMenu(view='main'){
  title.view=view;const m=$('tmenu');m.replaceChildren();
  const add=(t,fn,c)=>m.append(btn(t,fn,c));
  if(view==='main'){
    if(P.cls)add('Continue  ·  '+CLS[P.cls].name+', page '+(P.page+1),()=>{closeTitle();welcome()},'primary');
    add('New story',()=>P.cls?titleMenu('confirm'):newStory(),P.cls?'':'primary');
    add('Text size: '+textName()+'  (tap to change)',()=>{cycleText();titleMenu()});
    add('Settings and saves',()=>titleMenu('settings'));add('About',()=>titleMenu('about'));
  }else if(view==='confirm'){
    m.append(el('p',null,'This erases your current fighter. A backup is kept, and you can restore it in Settings.'));
    add('Erase and start over',()=>newStory(),'danger');add('Back',()=>titleMenu());
  }else if(view==='settings'){settingsInto(m,()=>titleMenu('settings'));add('Back',()=>titleMenu())}
  else{m.append(el('p',null,'Erased: The Idle War. A stick figure idle RPG about a story that refuses to be thrown away. All art, music and sound are drawn and played by the game itself.'));add('Back',()=>titleMenu())}
}
function newStory(){
  try{const old=localStorage.getItem(SAVE);if(old)localStorage.setItem(BACKUP,old);localStorage.removeItem(SAVE)}catch(e){}
  wipeState();closeTitle();prologue(()=>startIntro());
}
function wipeState(){P=fresh();run=null;tut=null;$('tut').hidden=true;endArt();hero.jump=null;hero.rot=0;hero.pose=hero.wa=null;hero.artI=0;foes=[];minions=[];fx=[];allies.length=0;marks=[];trail=[];shots=[];boss=ult=plane=null}
function adopt(raw){
  const keep=P;if(!load(raw))return false;
  const p=P;wipeState();P=p;migrate();dirtyStats();save();makeMoves();hero.hp=maxHp();closeTitle();requestAnimationFrame(resize);toast('Save loaded');return true;
}
async function exportSave(){
  save();const data=JSON.stringify(P),name='erased-save.json';
  try{const dl=window.claude&&await window.claude.use('downloads');if(dl){await dl.save({filename:name,data});return toast('Save file saved')}}catch(e){return toast('Not saved. Use the save code instead.')}
  const a=el('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download=name;a.click();
}
function settingsInto(box,again){
  const slider=(label,k)=>{const l=el('label','slider'),i=el('input');i.type='range';i.min=0;i.max=100;i.value=Math.round(SET[k]*100);i.oninput=()=>{SET[k]=i.value/100;saveSettings()};l.append(el('span',null,label),i);box.append(l)};
  box.append(btn('Text size: '+textName(),()=>{cycleText();again()}),btn('High contrast: '+(SET.contrast?'on':'off'),()=>{SET.contrast=!SET.contrast;saveSettings();applyLook();again()},SET.contrast?'on':''));
  slider('Music','music');slider('Sound effects','sfx');
  if(P.cls)for(const [k,n] of [['auto','Auto cast'],['fx','Full effects'],['sound','Game sounds']])box.append(btn(n+': '+(P[k]?'on':'off'),()=>{P[k]=!P[k];save();again()},P[k]?'on':''));
  box.append(el('b',null,'Your save'),el('p',null,'Progress lives in this browser. Save a file now and then, and you can move it to any device.'));
  if(P.cls)box.append(btn('Save to a file',exportSave));
  const f=el('input');f.type='file';f.accept='.json,application/json';f.setAttribute('aria-label','Load a save file');f.className='field';f.onchange=()=>{const file=f.files[0];if(!file)return;file.text().then(t=>{if(!adopt(t))toast('That file is not an Erased save')})};box.append(el('span',null,'Load a save file'),f);
  if(P.cls){const ta=el('textarea');ta.setAttribute('aria-label','Save code');box.append(ta,btn('Show my save code',()=>{save();ta.value=btoa(unescape(encodeURIComponent(JSON.stringify(P))));copy(ta.value)}),btn('Load a pasted code',()=>{try{if(adopt(decodeURIComponent(escape(atob(ta.value.trim())))))return}catch(e){}toast('That code did not work')}))}
  let b=null;try{b=localStorage.getItem(BACKUP)}catch(e){}
  if(b){let sure=false;const r=btn('Restore the backup fighter',()=>{if(!sure){sure=true;r.textContent='Tap again to replace the current fighter';return}adopt(b)});box.append(r)}
}
function drawTitle(dt){
  const c=$('tcv'),r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width)return;
  if(c.width!==Math.round(r.width*d)||c.height!==Math.round(r.height*d)){c.width=Math.round(r.width*d);c.height=Math.round(r.height*d)}
  title.t+=dt;T+=dt;const t=title.t,x=c.getContext('2d'),keep=g,ks=S;g=x;const s=c.width/400,h=c.height/s;S=s;g.setTransform(s,0,0,s,0,0);g.lineCap='round';
  g.fillStyle='#efe7d4';g.fillRect(0,0,400,h);g.strokeStyle='#9fb4cc77';g.lineWidth=1;for(let y=18;y<h;y+=22)line(0,y,400,y);g.strokeStyle='#e0808a99';line(34,0,34,h);
  // the war: fighters stream past, chased
  const floor=h-28;g.strokeStyle='#17141b';g.lineWidth=3;line(0,floor,400,floor);
  CLASSES.forEach((cl,i)=>{const px=((t*55+i*52)%660)-120,hop=Math.max(0,Math.sin(t*2.3+i*2))*26*(i%3===0);fighter({x:px,y:floor-hop,face:1,walk:t*9+i,swing:i%4===1&&Math.sin(t*4+i)>.6?.2:0,jump:hop>3},cl,{line:0,head:0,extra:0},1.05,false)});
  // the logo, rubbed out and redrawn
  const ly=Math.max(64,h*.2),q=Math.min(1,t/1.4),wipe=(t%9)/9;
  g.save();g.beginPath();g.rect(0,0,400*q,h);g.clip();g.font='900 76px Georgia,serif';g.textAlign='center';g.textBaseline='alphabetic';g.lineJoin='round';
  g.strokeStyle='#17141b';g.lineWidth=14;g.strokeText('ERASED',200,ly);const gr=g.createLinearGradient(40,ly-60,360,ly);gr.addColorStop(0,'#00c2e0');gr.addColorStop(.5,'#e01fb8');gr.addColorStop(1,'#ff8a1f');g.fillStyle=gr;g.fillText('ERASED',200,ly);
  words('THE  IDLE  WAR',200,ly+34,22,'#17141b','#efe7d4');g.restore();
  if(wipe>.7){const k=(wipe-.7)/.3,ex=-60+k*520,ey=ly-24+Math.sin(k*40)*14;g.globalAlpha=.8;g.fillStyle='#efe7d4';for(let i=1;i<9;i++)circle(ex-i*11,ey+Math.sin(i*3+t*20)*9,11-i);g.globalAlpha=1;
    g.save();g.translate(ex,ey);g.rotate(.35);g.fillStyle='#e8859a';g.strokeStyle='#17141b';g.lineWidth=3;g.fillRect(-20,-16,40,32);g.strokeRect(-20,-16,40,32);g.fillStyle='#4a6fb5';g.fillRect(-20,-16,40,11);g.restore()}
  g=keep;S=ks;
}
document.getElementById('menubtn').onclick=()=>{if(P.cls)save();openTitle()};
