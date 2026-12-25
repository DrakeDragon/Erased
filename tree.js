// The big skill tree: three branches per class, eight rows of three nodes (five ranks each), and a capstone.
const EFFECT={dmg:['Edge',3,'damage'],hp:['Hide',4,'health'],crit:['Eye',1,'crit chance'],critd:['Fang',8,'crit damage'],spd:['Rhythm',2,'attack speed'],
art:['Grace',6,'art damage'],artcd:['Tempo',3,'faster arts'],mdmg:['Wrath',6,'move damage'],mcd:['Focus',3,'faster moves'],boss:['Grudge',6,'boss damage'],
steal:['Thirst',1,'healing per kill'],guard:['Ward',2,'damage blocked'],regen:['Mend',5,'faster healing'],charge:['Surge',6,'ultimate charge'],summon:['Kin',10,'summon damage'],
xp:['Lore',4,'experience'],ink:['Purse',8,'ink found'],luck:['Omen',3,'rare finds'],swarm:['Lure',4,'bigger waves'],offline:['Dream',6,'progress while away']};
const PROC={boom:'Kills explode and damage neighbors',raise:'Kills can raise a fighter at your side',arc:'Hits can arc to a second enemy',echo:'Arts can strike every target twice',
heal:'Kills restore a burst of health',battery:'Kills charge the ultimate twice as fast',gold:'Kills can burst into extra ink',frenzy:'Kill streaks speed up your attacks'};
// branch: name | style | eight node words | capstone | proc
const BRANCH_DEF={
reaper:['Harvest|a|Sickle,Sheaf,Furrow,Reaping,Scarecrow,Blight,Famine,Last Field|The Long Harvest|boom','Legion|s|Whisper,Lantern,Choir,Procession,Ferry,Catacomb,Host,Underworld|Every Name Returns|raise','Ledger|m|Quill,Debt,Hourglass,Contract,Toll,Verdict,Eclipse,Final Line|Death Collects Twice|echo'],
blood:['Leech|d|Drop,Vein,Pulse,Chalice,Marrow,Transfusion,Sanguine,Red Moon|The Endless Vein|heal','Crimson Wall|g|Buckler,Rampart,Portcullis,Bastion,Citadel,Aegis,Fortress,Red Keep|The Wall Bleeds Back|boom','Martyr|a|Thorn,Vow,Scourge,Pyre,Crusade,Sacrifice,Ascension,Red Sun|Die Standing|frenzy'],
bone:['Army|s|Knuckle,Rib,Squad,Regiment,Crypt,Ossuary,Warhost,Bone Sea|The March Never Ends|raise','Armor|g|Shard,Plate,Carapace,Greave,Sternum,Sarcophagus,Mountain,Old King|Crown Of Ribs|heal','Colossus|m|Toe,Fist,Spine,Jaw,Titan,Goliath,Leviathan,World Skull|Wake The Giant|boom'],
samurai:['Single Stroke|b|Breath,Sheath,Stillness,Draw,Horizon,Guillotine,Zen,Nothing|One Is Enough|echo','Thousand Cuts|a|Petal,Sparrow,Rain,Swarm,Gale,Typhoon,Blizzard,Infinity|No Gap Between|frenzy','Rift|m|Crack,Seam,Tear,Chasm,Abyss,Singularity,Null,Outside|The Page Opens|arc'],
chrono:['Freeze|m|Second,Minute,Frost,Stillframe,Pause,Glacier,Epoch,Forever|Nobody Moves|battery','Echo|a|Tick,Tock,Repeat,Loop,Paradox,Double,Legion Of Me,Always|Meet Yourself|echo','Rot|d|Rust,Wrinkle,Decay,Wither,Erosion,Ruin,Entropy,Heat Death|Old Age Is Contagious|boom'],
hex:['Plague|b|Sore,Fever,Spore,Miasma,Pox,Pandemic,Blight Moon,Black Year|It Spreads|arc','Storm|a|Fletch,Quiver,Flock,Volley,Barrage,Cloudburst,Monsoon,Sky Of Pins|Arrows Forever|frenzy','Voodoo|m|Pin,Doll,Lock Of Hair,Effigy,Idol,Possession,Old Gods,Puppet Heart|Hurt One Hurt All|arc'],
butcher:['Cleaver|a|Knife,Block,Hatchet,Chopper,Gorecleave,Slaughter,Abattoir,Big Red|Tenderize|boom','Hooks|b|Barb,Chain,Winch,Gaff,Meathook,Anchor,Leash,Cold Room|Come Here|arc','Gluttony|g|Nibble,Snack,Supper,Banquet,Feast,Maw,Hunger,Bottomless|Seconds Please|heal'],
puppet:['Snare|b|Thread,Knot,Loop,Web,Net,Cocoon,Loom,Fate|Tangled Together|arc','Marionette|s|Button,Peg,Jig,Troupe,Theatre,Carnival,Grand Stage,Full House|They Dance For Me|raise','Cut Strings|d|Snip,Fray,Shears,Snap,Severance,Collapse,Curtain,Final Bow|Drop Them All|boom'],
storm:['Chain|b|Spark,Arc,Coil,Circuit,Conductor,Grid,Dynamo,Living Wire|Everything Connects|arc','Overload|d|Static,Charge,Fuse,Surge Core,Meltdown,Capacitor,Supernova,White Noise|Blow The Fuse|boom','Skyfall|m|Cloud,Drizzle,Thunderhead,Squall,Cyclone,Hurricane,Tempest,Heaven|Heaven Has No Floor|battery'],
mirror:['Reflection|s|Glint,Pane,Twin,Gallery,Corridor,Kaleidoscope,Infinity Hall,Other Side|I Brought Friends|raise','Theft|d|Glimpse,Copy,Forgery,Mimic,Usurper,Doppelganger,Identity,Everything|Mine Now|gold','Shatter|a|Chip,Splinter,Fracture,Break,Hailglass,Ruin Glass,Cataclysm,Seven Years|Bad Luck For Them|boom'],
ink:['Beasts|s|Sketch,Cub,Hound,Stallion,Serpent,Griffin,Dragon,Menagerie|The Drawings Bite|raise','Flood|m|Drop Of Ink,Puddle,Stream,River,Delta,Deluge,Ocean,Black Sea|High Water|battery','Erasure|d|Smudge,Blot,Strikeout,Redaction,Censor,Void Brush,Blank,Unwritten|Never Existed|echo'],
grave:['Burial|b|Spade,Plot,Mound,Trench,Barrow,Mausoleum,Necropolis,Earthmouth|Down You Go|boom','Exhume|s|Root,Finger,Arm,Corpse,Restless,Uprising,Night Shift,Graveyard March|Nobody Rests|raise','Curse Ground|d|Pebble,Epitaph,Wreath,Omen Stone,Black Soil,Hex Yard,Forsaken,Hallowed None|Cursed Earth|gold']};
const STYLE={a:['dmg','spd','art','crit','artcd','critd','dmg','art'],b:['crit','art','critd','dmg','artcd','boss','spd','critd'],m:['mdmg','mcd','charge','boss','mdmg','xp','mcd','charge'],
s:['summon','dmg','summon','ink','swarm','hp','summon','offline'],g:['hp','guard','regen','hp','guard','steal','dmg','hp'],d:['dmg','steal','critd','luck','boss','ink','crit','dmg']};
const SECOND=['hp','xp','luck','ink','regen','swarm','offline','guard'],THIRD=['spd','boss','mdmg','art','charge','critd','artcd','mcd'];
const BRANCHES={};
for(const id in BRANCH_DEF)BRANCHES[id]=BRANCH_DEF[id].map((s,b)=>{const [name,style,words,cap,proc]=s.split('|');
  return{name,cap,proc,capStat:STYLE[style][0],rows:words.split(',').map((w,r)=>{const fx=[STYLE[style][r],SECOND[(r+b*3)%8],THIRD[(r+b*5+2)%8]];for(let c=1;c<3;c++)for(const alt of ['critd','xp','dmg','luck']){if(fx.indexOf(fx[c])===c)break;fx[c]=alt}return fx.map((f,c)=>{return{id:id+b+r+c,stat:f,name:w+' '+EFFECT[f][0],val:EFFECT[f][1]*(1+(r>>2))}})})}});
// rows 2, 4, 6 and 8 carry a talent that changes how the class itself plays
function weaveTalents(){for(const id in BRANCHES)BRANCHES[id].forEach((br,b)=>{const t=MECH[id].talents[b].split(';');br.cap=br.cap;br.rule=MECH[id].caps[b];
  t.forEach((s,i)=>{const [name,param,val]=s.split(','),r=i*2+1,n=br.rows[r][1],v=+val;n.param=param;n.val=v;n.stat=null;n.name=name;n.text=(v>0?'+':'')+v+' '+MECH[id].labels[param]})})}
// rows 9 to 12 and an apex in every branch
const ELDER=['Elder','Mythic','Primal','Final','Ancient','Eternal','Boundless','Forsaken','Sovereign','Absolute'].slice(0,8),LEAN=['dmg','spd','art','crit','mdmg','hp','boss','summon','critd','artcd','guard','charge'];
function deepenTree(){CLASSES.forEach((cls,ci)=>BRANCHES[cls.id].forEach((br,b)=>{
  // each class swaps some of the ordinary stats for its own favorites
  br.rows.forEach((row,r)=>row.forEach((n,c)=>{if(c===2&&n.stat&&r%2===0){const f=LEAN[(ci+b*4+r/2)%12];if(!row.some(o=>o!==n&&o.stat===f)){n.stat=f;n.val=EFFECT[f][1]*(1+(r>>2));n.name=n.name.split(' ')[0]+' '+EFFECT[f][0]}}}));
  ELDER.forEach((w,k)=>{br.rows.push(br.rows[(k*2)%8+(k>=4?1:0)].map((n,c)=>{const m={...n,id:cls.id+b+(8+k)+c,name:w+' '+n.name};if(n.stat)m.val=n.val*(3+(k>1)+(k>3)+(k>5));return m}));
    if(k%2===0){const src=br.rows[[1,3,5,7][(k/2)%4]][1],m=br.rows[8+k][1];Object.assign(m,{stat:null,param:src.param,val:src.val,name:w+' '+src.name,text:src.text})}})}))}
const hasApex=b=>!!P.tree['a'+P.cls+b];
const APEX_NEED=110,APEX_COST=10,LEGEND_NEED=200,LEGEND_COST=15;
const hasLegend=b=>!!P.tree['z'+P.cls+b];
const rank=id=>P.tree['n'+id]||0;
const branchSpent=(cls,b)=>BRANCHES[cls][b].rows.flat().reduce((a,n)=>a+rank(n.id),0);
const hasCap=b=>!!P.tree['c'+P.cls+b];
const treeSpent=()=>!P.cls?0:BRANCHES[P.cls].reduce((a,br,b)=>a+branchSpent(P.cls,b)+(hasCap(b)?5:0)+(hasApex(b)?APEX_COST:0)+(hasLegend(b)?LEGEND_COST:0),0);
const rowNeed=r=>r*4, CAP_NEED=40;
function addTree(t){if(!P.cls)return;BRANCHES[P.cls].forEach((br,b)=>{for(const n of br.rows.flat()){const r=rank(n.id);if(r&&n.stat)t[n.stat]=(t[n.stat]||0)+n.val*r}if(hasCap(b))t[br.capStat]=(t[br.capStat]||0)+40;if(hasApex(b))t[br.capStat]=(t[br.capStat]||0)+120;if(hasLegend(b))t[br.capStat]=(t[br.capStat]||0)+300})}
function buyNode(b,r,n,times){while(times-->0&&points()>0&&rank(n.id)<5&&branchSpent(P.cls,b)>=rowNeed(r))P.tree['n'+n.id]=rank(n.id)+1}
