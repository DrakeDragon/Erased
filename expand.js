// The expansion: five more tiers, four more pets, longer pet attack lists, and more of everything else.
TIERS.push('The Pop-Up Kingdom','The Comic Stacks','The Sketch Abyss','The Blueprint Heavens','The Unfinished Saga');
`Folding Castle|#f6e3c5|#d9b98a|#3a2410|#9b1d1d|lines|castle|The Paper King|Pop Up Guard|hp|30
Pull-Tab Gardens|#dff0d0|#a9cc8e|#17300f|#6b2d8f|dots|tree|Tabitha Tugg|Spring Loaded|spd|10
Accordion Bridge|#e8dcf0|#bda9d0|#261536|#b8431c|strips|tower|The Folder Twins|Double Fold|crit|8
Glue Stick Mire|#f4efd9|#cfc59a|#2f2a0c|#2c6e49|blots|grave|Gluemaw|Stick Fast|dmg|22
Cutout Court|#fce4e4|#e3adad|#3b0d0d|#1d3b8f|grid|hand|Queen Scissors|Clean Cut|dmg|26
Panel Gutter|#fff7df|#e8c95a|#101010|#c1121f|halftone|burst|Captain Inkwell|Splash Page|dmg|24
Speech Bubble Bay|#cdeefb|#8ecae6|#0b2b3c|#8f2d56|waves|burst|Big Mouth|Loud Words|xp|30
Villain Alley|#2b2540|#48406b|#f3efff|#ffbe0b|halftone|tower|Doctor Scribble|Monologue|crit|9
Sound Effect Flats|#ffe0b5|#f4a259|#2d1500|#4a0e78|dashes|spike|The Big Bang|Onomatopoeia|spd|10
Final Issue Vault|#1d1d2b|#35354f|#fdfdfd|#ff006e|columns|castle|The Collector's Edition|Mint Grade|luck|30
Charcoal Shallows|#cfcac2|#a39d93|#141210|#5c0f0f|smudge|peak|The Smudged One|Charcoal Skin|hp|35
Eraser Crumb Dunes|#f2c9d4|#dc9cae|#3a1020|#1b4332|dots|peak|Crumb Titan|Rubbed Raw|dmg|24
Scribble Vortex|#191724|#2f2b45|#e8e4ff|#00f5d4|waves|burst|The Tangle|Knotwork|crit|9
Forgotten Faces|#d9cbb8|#b39f85|#2b1d0e|#7b2cbf|blots|grave|No Face|Blank Stare|luck|28
The Bottom Line|#050505|#1c1c1c|#f5f5f5|#ff4d00|lines|hand|The Deep Doodle|Undertow|dmg|30
Cyan Foundations|#0b3d66|#1b5e93|#e6f6ff|#ffb703|grid|castle|The Surveyor|Measured|crit|9
Compass Sky|#123c5a|#2a6f97|#eaf6ff|#ff7096|dots|gear|Grand Compass|Full Circle|spd|10
Scaffold Clouds|#d7ecff|#a9cbeb|#10273f|#a4161a|lines|tower|The Foreman|Load Bearing|hp|35
Drafting Throne|#142a46|#24476e|#fff3c4|#ef476f|grid|hand|The Architect|Grand Design|dmg|28
North Arrow|#001d3d|#003566|#ffd60a|#ff595e|dashes|peak|True Heading|Bearings|luck|30
Cliffhanger Peaks|#e3d5ca|#b8a394|#2a1a12|#9d0208|strips|peak|To Be Continued|Cliffhanger|dmg|28
Plot Hole Sea|#04101c|#0d2137|#c9e4ff|#ff9e00|waves|burst|The Plot Hole|Retcon|crit|10
Sequel Station|#d4f4dd|#9ad1a9|#0c2a18|#6a040f|halftone|gear|Part Two|Bigger Budget|xp|35
Lost Chapter|#efe2c0|#cbb581|#33260a|#3c096c|lines|tree|The Missing Page|Lost Lore|luck|32
Your Ending|#fffdf7|#e9dfc4|#14110a|#c9184a|dashes|hand|The Last Critic|Happy Ending|dmg|45`.split('\n').forEach(l=>{const [name,paper,rule,ink,foe,pat,doodle,boss,power,stat,amt]=l.split('|');CH.push({name,paper,rule,ink,foe,pat,doodle,boss,power,stat,amt:+amt})});
TAUNTS.push('Kneel. Then fold.','Pull my tab. I dare you.','Two of us, one of you.','Now you are stuck with me.','Off with your outline.',
'This panel is mine!','BLAH BLAH BLAH BEATEN.','Let me explain my whole plan.','KABOOM. That is it. That is me.','Never read. Never beaten.',
'You will smear so easily.','I am what is left of the others.','Round and round you go.','Do you remember me? Nobody does.','Go lower. There is more.',
'You measured wrong.','All roads curve back to me.','Nobody here wears a harness.','I designed your defeat.','You are facing the wrong way.',
'Find out next time.','That never made sense.','Same as before, but louder.','I was the best part. They cut me.','I have seen better endings.');
TIER_STORY.push(
['The Pop-Up Kingdom','Nib: "You wrote your own page, and it stood up off the paper. A whole kingdom of folds. Do not get creased."'],
['The Comic Stacks','Nib: "The Author used to draw heroes with capes. These are their villains. Nobody ever finished beating them."'],
['The Sketch Abyss','Nib: "Under every finished drawing there is a rough one. This is where the rough ones sink."'],
['The Blueprint Heavens','Nib: "Look up. Somebody is still planning this world. We are walking across the plans."'],
['The Unfinished Saga','Nib: "Every story wants one more chapter. Ours too. Let\'s find out how it really ends."']);

// ---- more loot ----
RARITY.push(['Legendary','#ff6b4a',15],['Eternal','#3ff5d0',24]);
RELICS.push(['Silver Paperclip','dmg',8],['Gilded Nib','crit',3],['Velvet Bookmark','xp',10],['Cork Board','hp',12],['Fountain Ink','ink',15],['Rabbit Tab','luck',8],['Fresh Battery','spd',5]);
COSMETICS.line.push('Silver','Copper','Sky','Plum');
LINES.push('#cbd5e1','#c2703a','#7dd3fc','#9d4edd');

// ---- three more keystones ----
KEYSTONES.push(['Colossus','+60% health, 20% slower attacks'],['Executioner','+80% boss damage, 20% less health'],['Warlord','+150% summon damage, 25% less damage of your own']);
const KEY_STATS={3:{hp:60,spd:-20},4:{boss:80,hp:-20},5:{summon:150,dmg:-25}};
const baseKeyBoon=boonStats;boonStats=function(t){baseKeyBoon(t);for(const i in KEY_STATS)if(key(+i))for(const [k,v] of Object.entries(KEY_STATS[i]))t[k]=(t[k]||0)+v};

// ---- longer move mastery ----
NODES.push(['Overflow','Half again the damage'],['Hair Trigger','Another 20% faster recharge'],['Cataclysm','60% more damage on top']);

// ---- more torn pages and combos ----
const P_=(name,text_,stats,hooks,tag)=>PAGES.push([name,text_,stats,hooks,tag]);
P_('Page of the Titan','+80% health, 10% slower attacks',{hp:80,spd:-10},{},'wall');
P_('Page of Frenzy','Each kill can fill the ultimate and speed you up',{spd:25},{kill(){if(Math.random()<.25)charge=Math.min(NEED,charge+2)}},'speed');
P_('Page of Comets','Button moves drop a comet on the crowd',{},{cast(){const e=pick(living());if(!e)return;const x=e.x,f=e.f;burst(x,floors[f]-12,'#8ecbff',34,300);for(const o of living())if(o.f===f&&Math.abs(o.x-x)<70)hurt(o,dmg()*4,1)}},'blast');
P_('Page of the Menagerie','Kills sometimes raise a beast',{summon:40},{kill(e){if(Math.random()<.05)spawnAlly('beast',e.x,e.f,1.1,9)}},'army');
P_('Page of Riches','+120% ink found',{ink:120},{},'gold');
P_('Page of the Deadeye','+15% crit chance and +80% crit damage',{crit:15,critd:80},{},'crit');
P_('Page of Encore','Button moves recharge faster and hit harder',{mcd:25,mdmg:40},{},'echo');
P_('Page of Embrace','Kills can restore a burst of health',{},{kill(){if(Math.random()<.1)hero.hp=Math.min(maxHp(),hero.hp+maxHp()*.04)}},'blood');
P_('Page of the Downpour','Rain hits three enemies every few seconds',{},{tick(){if(!(this.at>T)){this.at=T+5;for(const e of living().slice(0,3)){fx.push({type:'shot',t:0,life:.2,c:'#4fd8ff',x:e.x,y:0,x2:e.x,y2:e.y-20});hurt(e,dmg()*3,1)}}}},'storm');
P_('Page of the Hourglass','Arts come much sooner',{artcd:70},{},'time');
`Extinction|blast|army|bone|bone|dmg|45
Iron Heart|wall|blood|chrono|blood|hp|80
Jackpot|gold|echo|mirror|butcher|luck|70
Tempest King|storm|speed|storm|storm|spd|30
Assassin|crit|speed|samurai|mirror|critd|100
Zookeeper|army|gold|puppet|hex|summon|120
Meteor Shower|blast|echo|reaper|grave|boss|60
Endless Night|time|risk|chrono|ink|dmg|45
Red Harvest|blood|art|reaper|butcher|art|60
The Unbroken|wall|echo|grave|reaper|guard|18`.split('\n').forEach(l=>{const [name,a,b,way,sub,stat,amt]=l.split('|');COMBOS.push({name,a,b,way,sub,stat,amt:+amt})});

// ---- more badges ----
ACH.push(['floors','Tower Climber','Ink Tower floors cleared',[1,5,10,20,35,50,75,100,150,250]],
['forged','Blacksmith','pieces forged',[1,5,10,25,50,100,200,350,500,800]],
['trips','Trailblazer','expeditions brought home',[1,5,10,25,50,100,200,350,500,800]],
['trials','Trial Taker','daily trials beaten',[1,3,7,14,30,60,100,180,270,365]]);

// ---- every pet learns two more attacks, and four new animals join ----
const sweep=(shp,n,m,dy,spin=0)=>o=>flock(shp,n,1,.08,m,1.5,(q,i)=>[i%2?440-q*480:-40+q*480,FL(i%4)-dy+SN(q*9+i)*18],spin?{spin,rx:34}:{rx:34});
const rain=(shp,n,m,r=44)=>o=>flock(shp,n,.6,.05,m,1.4,(q,i)=>[(i*101)%390+5,-20+q*q*(FL(i%4)+6)],{done:(x,y)=>ring(x,y,r,m*.6,o)});
const nova=(shp,n,m,reach=260)=>o=>flock(shp,n,.8,0,m,1.6,(q,i)=>[o.x+C_(i*PIE*2/n)*q*reach,o.y-24+SN(i*PIE*2/n)*q*reach*.8],{spin:14});
const more=(id,a,b)=>PET[id].attacks.push(PA(a[0],35,a[1],a[2]),PA(b[0],60,b[1],b[2]));
more('hound',['Alpha Howl','A howl the whole page hears.',o=>{shake=10;ring(o.x,o.y-24,320,2.2,o,e=>stun(e,1.5))}],['Junkyard Stampede','Every stray shows up at once.',sweep('skull',12,2.6,20)]);
more('cat',['Zoomies','A blur that crosses every line.',sweep('blade',12,2,26,30)],['Knock It Off','Pushes the whole desk on top of them.',rain('clock',14,2.8,55)]);
more('drake',['Inferno Ring','Fire blooms outward in every direction.',nova(null,18,2.6)],['Elder Flame','The sky burns.',rain(null,22,3,60)]);
more('owl',['Night Court','Paper cranes close in from all sides.',nova('crane',14,2.4)],['Closing The Book','The last page slams shut on everyone.',o=>{shake=16;flash=.4;for(let f=0;f<4;f++)ring(200,FL(f)-20,230,2.4,o,e=>stun(e,1.5))}]);
more('spider',['Great Web','A web across the whole page.',o=>{for(let f=0;f<4;f++)for(const x of [80,200,320])ring(x,FL(f)-20,70,1,o,e=>stun(e,2.5))}],['Mother Of Thread','Her children pour down.',rain('pin',24,2.4,40)]);
more('tortoise',['Fortress','Heals deeply and throws everyone back.',o=>{heal(.25);ring(hero.x,hero.y-24,220,2,o,e=>{if(!e.boss)e.x=clamp(e.x+Math.sign(e.x-hero.x)*90,8,W-8)})}],['World Shell','The page rides on its back and shakes.',o=>{shake=22;flash=.3;flock('saw',4,1.4,.1,3,2.2,(q,i)=>[i%2?440-q*480:-40+q*480,FL(i)-20],{spin:26,rx:44,again:5})}]);
more('toad',['Acid Choir','Bubbles everywhere.',nova(null,20,2.2,300)],['Big Gulp','A mouth as wide as the page.',o=>{shake=18;for(const e of living())if(!e.boss)e.x+=(o.x-e.x)*.6;ring(o.x,o.y-24,160,3.6,o,e=>stun(e,1))}]);
more('phoenix',['Comet Feathers','Burning feathers rain down.',rain('shard',20,2.8,48)],['Supernova','Burns out completely and comes back.',o=>{heal(.2);flash=.8;shake=20;for(let f=0;f<4;f++)ring(o.x,FL(f)-22,420,3,o)}]);
const newPet=(id,name,color,kind,blurb,perk,atk)=>{const d={id,name,color,kind,blurb,perk,attacks:atk.map((a,i)=>PA(a[0],[1,5,12,20,35,60][i],a[1],a[2]))};PETS.push(d);PET[id]=d};
newPet('fox','Fold Fox','#ff7a59','fox','Creased twice. Twice as sly.',['art',25,'art damage'],[
['Tail Whip','A sweep of the tail.',o=>ring(o.x+o.d*30,o.y-22,70,2,o)],['Foxfire','Three drifting flames.',o=>flock(null,3,1.1,.15,1.8,1.7,(q,i)=>[petAhead(o,q*300),o.y-30+SN(q*8+i*2)*40])],
['Decoys','Paper copies fight for a while.',o=>{for(const s of [-1,1])spawnAlly('clone',clamp(o.x+s*60,16,384),hero.f,.8,8)}],['Origami Blades','Folded knives fly out.',nova('shard',14,1.6)],
['Nine Tails','Nine lashes at nine enemies.',o=>targets(9).forEach(([x,y],i)=>flock('blade',1,.3+i*.04,0,2.6,1.4,q=>[x+(1-q)*50,y-22-(1-q)*50]))],['Trickster Moon','The moon drops in.',o=>{flock('clock',1,.8,0,0,4.5,q=>[200,-40+q*(FL(2)+10)],{done:()=>{shake=18;ring(200,FL(2)-20,300,3.4,o,e=>stun(e,1.5))}})}]]);
newPet('viper','Ink Serpent','#35b8ff','serpent','Long, quiet and patient.',['crit',8,'crit chance'],[
['Strike','A lunge at the closest.',o=>{for(const [x,y] of targets(1))flock('pin',3,.3,.05,1,1,q=>[o.x+(x-o.x)*q,o.y-20+(y-o.y)*q])}],['Coil','Squeezes a crowd still.',o=>targets(4).forEach(([x,y])=>ring(x,y-20,46,1,o,e=>stun(e,1.8)))],
['Venom Spit','Poison arcs forward.',o=>flock(null,8,.8,.05,1.2,1,(q,i)=>[petAhead(o,q*(100+i*30)),o.y-26-SN(q*PIE)*60])],['Slither','Weaves across every line.',sweep(null,8,1.8,22)],
['Shed Skin','Heals and lashes out.',o=>{heal(.12);nova('shard',12,2)(o)}],['World Serpent','One body, all four lines.',o=>{shake=14;flock(null,30,1.6,.035,1.3,2.2,q=>[200+SN(q*PIE*5)*190,FL(3)-q*(FL(3)-FL(0))-20],{rx:30})}]]);
newPet('moth','Lamp Moth','#d77bff','moth','Drawn to trouble.',['artcd',25,'faster arts'],[
['Wing Dust','A puff that dazes.',o=>ring(petAhead(o,30),o.y-28,65,1.6,o,e=>stun(e,.8))],['Flicker','Sparks jump between enemies.',o=>{for(const [x,y] of targets(5))bolt(x,y,1.6)}],
['Lullaby','Puts the crowd to sleep.',o=>ring(o.x,o.y-24,170,.8,o,e=>stun(e,2.6))],['Moonlight','Beams fall on six.',o=>targets(6).forEach(([x,y],i)=>bolt(x,y,2.2,i*.08))],
['Swarm Of Wings','Moths fill the page.',sweep('crane',14,2,30)],['Full Moon','Everything turns silver and breaks.',o=>{flash=.8;shake=16;for(const e of living())bolt(e.x,e.y,2.6);heal(.1)}]]);
newPet('bear','Cardboard Bear','#c9833f','bear','Boxy. Huggy. Dangerous.',['hp',35,'health'],[
['Swipe','A wide heavy paw.',o=>ring(petAhead(o,36),o.y-24,75,2.4,o)],['Roar','Knocks everything back.',o=>ring(o.x,o.y-24,150,1.4,o,e=>{if(!e.boss)e.x=clamp(e.x+Math.sign(e.x-o.x)*60,8,W-8);stun(e,.8)})],
['Honey Break','Heals your fighter.',o=>{heal(.2);ring(hero.x,hero.y-24,80,1,o)}],['Boulder Toss','Throws a rock that bursts.',o=>flock('tomb',1,.7,0,2,2.6,q=>[petAhead(o,q*260),o.y-28-SN(q*PIE)*90],{done:(x,y)=>{shake=12;ring(x,y,90,3,o)}})],
['Ground Slam','Shockwaves on every line.',o=>{shake=18;for(let f=0;f<4;f++)ring(o.x,FL(f)-12,190,2,o,e=>stun(e,1))}],['Grizzly Rain','Paws from the sky.',rain('tomb',16,3.2,55)]]);
