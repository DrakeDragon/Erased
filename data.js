// All game content lives here, so classes, moves and pages can be added without touching the engine.
const M=(name,fx,cd,style)=>({name,fx,cd,style});
const C=(id,name,color,weapon,blurb,paths,moves,apparition,finish)=>({id,name,color,weapon,blurb,paths,moves,apparition,finish});
const CLASSES=[
C('reaper','Grim Reaper','#35e07a','scythe','Harvests souls and tears the page.',['Harvest','Legion','Ending'],[M('Crescent','slash',4.5),M('Soul Carousel','orbit',11,'ghost'),M('Last Page','ult')],'hood','cuts'),
C('blood','Blood Knight','#ff3b52','sword','Sword, shield and a red sun.',['Leech','Crimson Wall','Martyr'],[M('Red Cleave','slash',4),M('Crimson Wall','nova',9),M('Martyr Sun','ult')],'sun','burst'),
C('bone','Bone King','#e8dfb8','staff','Every corpse is building material.',['Army','Armor','Colossus'],[M('Grave Legion','summon',12,'skeleton'),M('Bone Spears','spikes',6,'bone'),M('Colossus','ult')],'skull','rain'),
C('samurai','Void Samurai','#b58cff','katana','Waits, then deletes a floor.',['Single Stroke','Thousand Cuts','Rift'],[M('Quickdraw','lines',4),M('Thousand Folds','storm',10,'blade'),M('Silence','ult')],'mask','silence'),
C('chrono','Chrono Thief','#ffd23f','daggers','Steals time from the living.',['Freeze','Echo','Rot'],[M('Stopwatch','freeze',11),M('Echo Selves','summon',12,'clone'),M('Rot Hour','ult')],'clock','burst'),
C('hex','Hex Archer','#a6ff3d','bow','Every arrow carries a curse.',['Plague','Storm','Voodoo'],[M('Plague Volley','storm',6,'arrow'),M('Curse Bloom','nova',9),M('Black Sky','ult')],'eye','rain'),
C('butcher','Demon Butcher','#ff7a1a','axe','Eats what it kills.',['Cleaver','Hooks','Gluttony'],[M('Meat Cleave','slash',4.5),M('Rusted Hooks','pull',9,'hook'),M('Feast','ult')],'demon','burst'),
C('puppet','Puppet Master','#ff4fd8','strings','Makes enemies dance.',['Snare','Marionette','Cut Strings'],[M('Snare','pull',8,'string'),M('Danse','summon',12,'puppet'),M('Grand Finale','ult')],'hands','ball'),
C('storm','Storm Heretic','#4fd8ff','spear','Lightning that bites back.',['Chain','Overload','Skyfall'],[M('Chain Bolt','chain',4),M('Skyfall','storm',8,'bolt'),M('Heaven Scream','ult')],'eye','storm'),
C('mirror','Mirror Knight','#9ff4ff','glass','Copies what it fights.',['Reflection','Theft','Shatter'],[M('Reflections','summon',12,'clone'),M('Shard Halo','orbit',10,'shard'),M('Break World','ult')],'mask','shatter'),
C('ink','Ink Witch','#5b6cff','brush','Paints monsters to life.',['Beasts','Flood','Erasure'],[M('Ink Beasts','summon',11,'beast'),M('Black Flood','wave',8),M('Blot Out','ult')],'hood','flood'),
C('grave','Gravedigger','#c9a06b','shovel','Every floor is a grave.',['Burial','Exhume','Curse Ground'],[M('Hands Below','spikes',5,'hand'),M('Tombstone Rain','storm',9,'tomb'),M('Mass Grave','ult')],'skull','storm')];
const CLS=Object.fromEntries(CLASSES.map(c=>[c.id,c]));

const NODES=[['Sharpen','+40% damage'],['Quicken','20% faster recharge'],['Grandeur','Bigger, with more of it'],['Echo','Strikes a second time'],['Ascend','Gilded form, double damage']];
const FUSIONS=[[0,1],[1,2],[2,0]];
const KEYSTONES=[['Glass Ink','+70% damage, 40% less health'],['Frenzy','60% faster attacks, moves hit 25% softer'],['Scholar','+50% experience, 20% less damage']];

// 5 tiers x 5 chapters x 4 pages = 100 pages. Each chapter: name, paper, rule, ink, foe, pattern, doodle, boss, stolen power [name, stat, amount]
const TIERS=['The Notebook','The Workshop','The Deep Margin','The Burning Book','The Last Binding','The Second Printing','The Forgotten Library','The Dream Draft','The War of Editors','The Final Word'];
const CH=`Homework Hills|#efe7d4|#9fb4cc|#17141b|#8c1c2c|lines|tree|The Red Pen|Correction|dmg|8
Graph Paper Wastes|#e4f0e6|#9cc4a6|#173021|#1e5c3a|grid|spike|Sir Protractor|Right Angle|crit|4
The Napkin Tavern|#f6f0ea|#e0c8c0|#3a2620|#7a3b22|dots|mug|Coffee Ring King|Last Call|hp|12
Sticky Note City|#ffe877|#d9bd3a|#2b2410|#a3361f|blank|tower|The Deadline|Overtime|spd|6
Comic Book Alley|#fdf6e3|#f0a9a0|#111111|#0b4fa8|halftone|burst|Captain Onomatopoeia|Kapow|crit|5
Blueprint Foundry|#14427a|#4f86c6|#eaf4ff|#ffb347|grid|gear|The Draftsman|Schematics|dmg|10
Chalkboard Crypt|#1f3b31|#3f6b5a|#eef5e8|#ff8f8f|smudge|grave|Headmaster Hollow|Detention|hp|14
Cardboard Keep|#c19a6b|#a27d50|#2e1e10|#6b1010|flute|castle|The Box Tyrant|Fragile|dmg|10
Receipt Desert|#fbfbf7|#cfcfc8|#3a3a3a|#8a5a00|dashes|cactus|The Total Due|Cashback|ink|20
Old Treasure Map|#dcc08a|#b8955a|#3b2408|#6e1b0e|waves|peak|Captain Blot|Plunder|luck|15
Newsprint Slums|#d8d5cc|#b0ada4|#161616|#7b0f0f|columns|tower|The Headline|Front Page|xp|12
Wax Paper Swamp|#c9d3a8|#9fae74|#20300f|#56206b|smudge|tree|Mother Mildew|Rot|dmg|12
Parchment Cathedral|#e8d5a3|#c2a566|#3c230a|#5a1036|lines|castle|The Illuminator|Gold Leaf|luck|15
X-Ray Ward|#0d1b24|#1d4152|#bff4ff|#ff5f7e|grid|grave|Doctor Negative|Exposure|crit|6
Watercolor Abyss|#b9d6ee|#8db4da|#12264a|#3d1f8f|blots|burst|The Bleeding Color|Saturate|dmg|12
Scorched Ledger|#3a241b|#6e3a22|#ffd8a8|#ff5a2a|lines|flame|Cinder Clerk|Kindling|dmg|14
Ash Margins|#57534f|#79736d|#f3efe8|#ff9f43|smudge|spike|The Smother|Smoke Screen|hp|18
Lava Scrawl|#2a0f0c|#7a1f10|#ffc27a|#ffef5a|waves|peak|Molten Doodle|Magma Vein|crit|7
Shredder Gorge|#e9e4da|#b9b2a4|#201a14|#a40000|strips|spike|The Shredder|Ribbons|spd|8
Matchbook Throne|#f0d0a0|#d0803f|#3a0d00|#1a1a1a|dashes|flame|Lord Strike|Ignition|dmg|15
Negative Space|#08070b|#2b2838|#f4f1ff|#ff4fd8|dots|burst|The Unwritten|Void Ink|crit|8
Glitched Printout|#101a12|#1f4d2b|#7dff9a|#ff3b6b|strips|gear|Paper Jam|Overflow|xp|18
Star Chart End|#111435|#2d3577|#ffe9a8|#ff6b4a|dots|peak|The Cartographer|True North|luck|20
The Binding Spine|#4a0f1d|#7d2437|#ffe6c9|#f2c14e|columns|castle|The Binder|Stitched Soul|hp|25
The Author's Desk|#f7f3ea|#d8b4b4|#111111|#d0103a|lines|hand|THE HAND|Eraser Heart|dmg|30
Dog-Ear Forest|#dfe8c8|#a9bb7c|#1d2a12|#7a2d12|lines|tree|The Page Folder|Crease|hp|16
Footnote Caves|#2c2a33|#4d4a5c|#e9e4ff|#ffb36b|dots|spike|Ibid the Endless|Fine Print|xp|20
Crossword Flats|#f4f4ef|#b9b9ae|#111111|#b01030|grid|tower|Seven Down|Wordplay|crit|7
Postcard Coast|#bfe3ea|#83bfcb|#0f3340|#a8441a|waves|peak|The Lost Sender|Return Mail|luck|18
Stamp Collector's Vault|#e9d7c3|#c6a98a|#3b2415|#2f5d3a|dashes|castle|The Collector|Mint Condition|ink|25
Overdue Stacks|#cdb89a|#a78f6d|#2a1c0e|#6d1212|columns|tower|The Librarian|Silence Please|dmg|16
Microfilm Tunnels|#161616|#333333|#e8e8e8|#ff5151|strips|gear|The Archivist|Recall|spd|9
Banned Shelf|#3b1522|#63283a|#ffd9c2|#ffd23f|lines|flame|The Censor|Black Bar|dmg|18
Water Damaged Wing|#a8c4c2|#7ea19f|#123130|#4b1d6b|blots|grave|Old Soak|Mildewed Heart|hp|25
Card Catalog Maze|#ece0b8|#c9b77c|#332805|#88301c|grid|castle|The Indexer|Cross Reference|xp|22
Pillow Margins|#e6def5|#bfb2dd|#2a1f4a|#b03a78|blots|burst|The Snooze|Lucid|luck|20
Melting Clocks|#f2d9a0|#d3ad5f|#3a2500|#8c2f00|waves|gear|Dr. Tick|Soft Time|spd|9
Upside Down Page|#22304f|#3d5380|#dfe9ff|#ff7a9c|lines|peak|Your Own Shadow|Inversion|crit|9
Teeth Meadow|#f3d5d0|#d6a39b|#3a0f0f|#4a0505|dots|spike|The Molar|Gnash|dmg|20
Endless Staircase|#c8c8d4|#9797aa|#16162a|#5b1a8a|strips|tower|The Climber|Momentum|spd|10
Red Ink Front|#f7e2df|#dc9c94|#2b0a08|#c00018|lines|flame|Sergeant Strikeout|Marked Up|dmg|22
Trenches of Revision|#8d8468|#6c6448|#14120a|#ffe2a0|smudge|grave|The Rewriter|Second Draft|hp|30
Fort Appendix|#b9c6a6|#8c9b74|#1c2410|#8a1f1f|grid|castle|General Addendum|Supplement|xp|25
Propaganda Plaza|#e7c46a|#c49a37|#2a1700|#951111|halftone|burst|The Megaphone|Loud Font|crit|9
Editor's Citadel|#1b1b24|#343447|#f2f0ff|#ff3355|columns|castle|The Editor in Chief|Final Cut|dmg|24
Blank Expanse|#fdfdfb|#e6e6e0|#20202a|#6a00ff|dots|hand|The Nothing|White Space|luck|25
Sea of Commas|#10243a|#20446b|#cfeaff|#ffd166|waves|burst|The Long Sentence|Run On|spd|10
Alphabet Graveyard|#565b52|#767c70|#f0f2e8|#c8ff5a|smudge|grave|Zed the Last|Last Letter|hp|35
Gilded Endpapers|#3a2a0c|#6b4f1a|#ffeeb8|#ff5d3a|halftone|castle|The Gilder|Gold Edge|ink|35
The Last Full Stop|#000000|#242424|#ffffff|#ff0040|dots|hand|FULL STOP|The Period|dmg|40`.split('\n').map(l=>{const [name,paper,rule,ink,foe,pat,doodle,boss,power,stat,amt]=l.split('|');return{name,paper,rule,ink,foe,pat,doodle,boss,power,stat,amt:+amt}});
const lastPage=()=>TIERS.length*20;
const PAGE_NAMES=['Morning','Noon','Dusk','Midnight'];
const KILLS_PER_PAGE=250;

const RARITY=[['Scrap','#bdb4c9',1],['Fine','#8dffb0',1.8],['Rare','#6bd6ff',3],['Epic','#c58cff',5],['Mythic','#ffd23f',9]];
const SLOTS=['Weapon','Hat','Charm'];
const STATNAME={dmg:'damage',hp:'health',crit:'crit chance',spd:'attack speed',xp:'experience',ink:'ink found',luck:'rare finds'};
const COSMETICS={line:['Ink','Chalk','Neon','Bone','Flame'],head:['Bare','Hood','Horns','Crown','Skull'],extra:['None','Cape','Scarf','Glow eyes','Trail']};
const RELICS=[['Lucky Staple','luck',5],['Whetted Nib','dmg',5],['Thick Cardstock','hp',8],['Gold Bookmark','xp',6],['Ink Well','ink',10],['Bent Paperclip','crit',2],['Quick Glue','spd',3]];
