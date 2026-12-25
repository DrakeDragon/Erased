// The story: a prologue, a guide, a skippable tutorial, chapter scenes and boss taunts.
const PROLOGUE=[
['Once there was an Author who drew in the margins of everything.','draw'],
['We were born there. Twelve fighters, scratched in ink between homework and grocery lists.','twelve'],
['The Author promised us a story. A real one, with an ending.','promise'],
['Then one night the Author read it back, and hated every line.','night'],
['Now a Hand moves across the pages with an eraser. It does not stop. It does not sleep.','hand'],
['It is coming for this page next. Only one of you can get away in time.','run']];
const TIER_STORY=[
['The Notebook','Nib: "Name\'s Nib. I\'m what is left of the pencil that drew you. Keep moving toward the back cover. The Hand erases in order, so stay ahead of it."'],
['The Workshop','Nib: "These are the Author\'s plans. Look at them. Somebody loved this world enough to draw blueprints for it."'],
['The Deep Margin','Nib: "Down here are the ideas that got crossed out. They are bitter about it. Try not to take it personally."'],
['The Burning Book','Nib: "The Author tried to burn a whole draft once. It never quite went out. Neither did we."'],
['The Last Binding','Nib: "Beyond this spine is the desk itself. The Hand is waiting there. I used to fit in it, you know."'],
['The Second Printing','Nib: "You broke the Hand, and the Author picked up a pen instead. A second printing. Everything you beat is back, and revised."'],
['The Forgotten Library','Nib: "Every story the Author abandoned is shelved here. Some of them would like to be finished. Some would like to eat you."'],
['The Dream Draft','Nib: "The Author is asleep and drawing anyway. Nothing here has to make sense. Hit it until it does."'],
['The War of Editors','Nib: "Now everyone has an opinion about how our story should go. You have a weapon. I like your odds."'],
['The Final Word','Nib: "No more running from the ending. Time to earn a good one. Let\'s go write it."']];
const ENDING='The last full stop cracks. Behind it there is no eraser, only a blank page and a tired Author holding a pen. "I thought it was not good enough," the Author says. Nib hops into their hand. "So make the next line better." The Author begins to draw. This time, you get a say.';
const TAUNTS=['See me after class.','You are not to scale.','One more round. You insist.','You are already overdue.','KA-POW goes your hope!','You are not in the plans.','Detention. Permanent.','Handle me with care? No.','You cannot afford this.','X marks your grave.',
'Tomorrow you are old news.','Everything rots. Even ink.','Kneel before the gold leaf.','I can see right through you.','Let your colors run.','You will make fine kindling.','Breathe deep, little doodle.','Watch your step. It burns.','Feed yourself in. Slowly.','Strike once. Burn forever.',
'You were never written.','PLEASE LOAD MORE HEROES.','You are very, very lost.','I will stitch you in forever.','I am sorry. It has to be perfect.','I fold the pages I never finish.','See footnote: your defeat.','Seven letters. Meaning: doomed.','Return to sender.','You would look good under glass.',
'Quiet. You are being shelved.','I remember every draft of you.','That part has been removed.','Stay a while. Soak.','Filed under: finished.','Shhh. Sleep now.','You are running out of time.','I know your every move.','Chew on this.','There is always one more step.',
'Drop and give me a rewrite!','Good. Now do it again, worse.','Appendix first. Then you.','LOUDER MEANS TRUER.','I have notes. All of them red.','There was never anything here.','And another thing, and another,','Z is for your ending.','Pretty things last. You will not.','Full. Stop.'];
function bossTaunt(ch,name){toast(name+': "'+TAUNTS[ch%TAUNTS.length]+'"')}

let scene=null; // a full screen story card; the fight waits while it is up
function showScene(title,text_,art,label,done,skip){
  const box=$('scene');scene={art,t:0};box.hidden=false;$('sctitle').textContent=title;$('sctext').textContent=text_;
  const next=$('scnext');next.textContent=label||'Continue';next.onclick=()=>{box.hidden=true;scene=null;done&&done()};
  const s=$('scskip');s.hidden=!skip;s.onclick=()=>{box.hidden=true;scene=null;skip&&skip()};
}
function prologue(done){
  const step=i=>{if(i>=PROLOGUE.length)return done();const [t,a]=PROLOGUE[i];showScene('Prologue · '+(i+1)+'/'+PROLOGUE.length,t,a,i<PROLOGUE.length-1?'Next':'Choose your fighter',()=>step(i+1),done)};
  step(0);
}
function drawScene(dt){
  if(!scene)return;const c=$('sccv'),r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width)return;
  if(c.width!==Math.round(r.width*d)||c.height!==Math.round(r.height*d)){c.width=Math.round(r.width*d);c.height=Math.round(r.height*d)}
  scene.t+=dt;T+=dt;const t=scene.t,a=scene.art,x=c.getContext('2d'),keep=g,ks=S;g=x;const s=Math.min(c.width/400,c.height/300);S=s;
  g.setTransform(1,0,0,1,0,0);g.fillStyle=a==='night'||a==='hand'||a==='run'?'#2a2536':'#efe7d4';g.fillRect(0,0,c.width,c.height);
  g.setTransform(s,0,0,s,(c.width-400*s)/2,(c.height-300*s)/2);g.lineCap='round';
  g.strokeStyle='#9fb4cc66';g.lineWidth=1;for(let y=20;y<300;y+=24)line(-200,y,600,y);
  const man=(i,px,py,k=1.3,pose)=>{const cl=CLASSES[i];fighter({x:px,y:py,face:1,walk:a==='run'?t*10:Math.sin(t*2+i),swing:0},cl,{line:0,head:0,extra:0},k,false)};
  if(a==='draw'){g.strokeStyle='#17141b';g.lineWidth=4;const q=Math.min(1,t/2.5);g.beginPath();g.arc(200,110,26,0,TAU*q);g.stroke();if(q>.4)line(200,136,200,195);if(q>.55)line(200,150,170,178);if(q>.65)line(200,150,232,172);if(q>.8){line(200,195,178,240);line(200,195,224,240)}
    g.save();g.translate(236+Math.sin(t*9)*5*(1-q),90+q*110);g.rotate(.7);g.fillStyle='#e8b830';g.fillRect(-9,-90,18,80);g.fillStyle='#d9b98c';g.beginPath();g.moveTo(-9,-10);g.lineTo(9,-10);g.lineTo(0,12);g.fill();g.restore()}
  if(a==='twelve'){for(let i=0;i<12;i++)if(t>i*.16)man(i,50+(i%4)*100,95+(i/4|0)*85,1)}
  if(a==='promise'){g.fillStyle='#fffdf5';g.strokeStyle='#17141b';g.lineWidth=3;g.fillRect(90,40,220,190);g.strokeRect(90,40,220,190);line(200,40,200,230);words('Chapter 1',145,80,18,'#17141b','#fffdf5');for(let i=0;i<9;i++)if(t>i*.25){g.strokeStyle='#4a4652';g.lineWidth=2;line(105,105+i*13,180-(i%3)*12,105+i*13);line(218,70+i*17,292-(i%4)*14,70+i*17)}man(3,200,285)}
  if(a==='night'){for(let i=0;i<14;i++){g.strokeStyle='#ff4a5e';g.lineWidth=4;if(t>i*.14)line(60+(i*71)%240,50+(i*47)%180,150+(i*71)%240,70+(i*47)%180)}words('NOT GOOD ENOUGH',200,150,30,'#fff','#8c1c2c')}
  if(a==='hand'||a==='run'){for(let i=0;i<12;i++){const px=40+(i%6)*64,py=200+(i/6|0)*70,gone=a==='hand'&&px<40+((t*90)%460)-60;if(gone){g.fillStyle='#d98c9a';for(let n=0;n<6;n++)circle(px+n*5-14,py-((n*17)%30),2)}else man(i,px,py,.9)}
    const hx=a==='hand'?-10+((t*90)%460):200+Math.sin(t*1.4)*120,hy=a==='hand'?130:90+Math.sin(t*3)*14;g.save();g.translate(hx,hy);g.rotate(.35);g.fillStyle='#e9c3a0';g.strokeStyle='#17141b';g.lineWidth=4;g.beginPath();g.moveTo(8,-18);g.lineTo(150,-240);g.lineTo(250,-190);g.lineTo(34,6);g.closePath();g.fill();g.stroke();g.fillStyle='#e8859a';g.fillRect(-30,-14,64,44);g.strokeRect(-30,-14,64,44);g.restore()}
  if(a==='nib'||a==='end'){const bob=Math.sin(t*3)*8;g.save();g.translate(200,150+bob);g.rotate(Math.sin(t*1.7)*.08);g.fillStyle='#e8b830';g.strokeStyle='#17141b';g.lineWidth=4;g.fillRect(-26,-55,52,90);g.strokeRect(-26,-55,52,90);g.fillStyle='#e8859a';g.fillRect(-26,-80,52,26);g.strokeRect(-26,-80,52,26);g.fillStyle='#d9b98c';g.beginPath();g.moveTo(-26,35);g.lineTo(26,35);g.lineTo(0,80);g.closePath();g.fill();g.stroke();g.fillStyle='#17141b';circle(-10,-22,5);circle(10,-22,5);g.lineWidth=3;g.beginPath();g.arc(0,-6,10,.2,Math.PI-.2);g.stroke();g.restore();
    if(a==='end')for(let i=0;i<12;i++)man(i,40+(i%6)*64,255+(i/6|0)*45,.6)}
  g=keep;S=ks;
}
// called after the fight moves to a new page
function storyCheck(){
  if(scene||intro||boss||run||!P.cls||tut)return;
  P.seen=P.seen||[];
  if(P.page>=lastPage()&&!P.seen.includes('end2'))return showScene('The End, and the beginning',ENDING,'end','Keep drawing',()=>{P.seen.push('end2');save()});
  const t=Math.min(TIERS.length-1,P.page/20|0);
  if(P.page<lastPage()&&!P.seen.includes('t'+t))showScene('Tier '+(t+1)+': '+TIER_STORY[t][0],TIER_STORY[t][1],'nib','Onward',()=>{P.seen.push('t'+t);save()});
}
// ---- the tutorial ----
let tut=null;
const TUT=[
['Your fighter hunts enemies on their own, jumping between the four lines. Watch them erase a few.',()=>P.total-tut.total>=8],
['You can help. Tap any enemy to strike it yourself.',()=>(P.stats.taps||0)>tut.taps],
['These buttons are your moves. When one glows, tap it.',()=>(P.stats.moves||0)>tut.moves,'#moves button',()=>{cds=[0,0]}],
['You earned a skill point. Open Hero, then Skills, and buy any node.',()=>spent()>tut.spent,'[data-g=hero]',()=>{if(points()<1){P.lvl++;hero.hp=maxHp()}}],
['Enemies drop gear. I found you a piece. Open Loot to see it.',()=>open==='gear','[data-g=loot]',()=>{if(!P.gear.length){const x=rollGear(1);addGear(x)}}],
['Play holds daily rewards, the Ink Tower and more. Open it.',()=>openGroup()==='play','[data-g=play]'],
['Last thing. Erase 250 enemies on a page and its boss appears. When the floor flashes red, tap to block. Golden paper planes carry key pieces. That is all. Go!',null]];
function startTutorial(){
  tut={i:-1,total:P.total,auto:P.auto};P.auto=false;$('tut').hidden=false;nextStep();
}
function nextStep(){
  tut.i++;if(tut.i>=TUT.length)return endTutorial();
  const [text_,cond,target,enter]=TUT[tut.i];enter&&enter();Object.assign(tut,{taps:P.stats.taps||0,moves:P.stats.moves||0,spent:spent(),total:tut.i?tut.total:P.total});
  document.querySelectorAll('.point').forEach(e=>e.classList.remove('point'));
  $('tuttext').textContent='Nib: '+text_;$('tutnext').hidden=!!cond;$('tutnext').textContent=tut.i===TUT.length-1?'Start the war':'Next';
}
function endTutorial(){
  document.querySelectorAll('.point').forEach(e=>e.classList.remove('point'));
  P.auto=true;tut=null;$('tut').hidden=true;
  if(!P.tutDone){P.tutDone=true;P.keys++;P.sealed++;toast('Nib\'s gift: a key and a sealed envelope. Look in Loot.')}
  save();
}
function tutTick(){
  if(!tut)return;const [,cond,target]=TUT[tut.i];
  const t=target&&document.querySelector(target);if(t&&!t.classList.contains('point'))t.classList.add('point');
  const box=$('tut'),app=$('app').getBoundingClientRect(),st=$('stage').getBoundingClientRect();
  box.style.bottom=(open?6:Math.max(6,app.bottom-st.bottom+6))+'px';$('app').classList.add('teaching');
  if(cond&&cond())nextStep();
  if(!tut)$('app').classList.remove('teaching');
}
document.getElementById('tutnext').onclick=()=>nextStep();
document.getElementById('tutskip').onclick=()=>{endTutorial();document.getElementById('app').classList.remove('teaching')};
