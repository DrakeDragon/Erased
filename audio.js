// Music made on the spot, and the player's sound settings.
const SET_KEY='erased.settings';
const SET={music:.7,sfx:.8,text:1,contrast:false};
try{Object.assign(SET,JSON.parse(localStorage.getItem(SET_KEY))||{})}catch(e){}
const TEXT_SIZES=[[1,'Normal'],[1.2,'Large'],[1.4,'Extra large'],[1.65,'Huge']];
const textName=()=>(TEXT_SIZES.find(s=>s[0]===SET.text)||TEXT_SIZES[0])[1];
function applyLook(){const r=document.documentElement;r.style.setProperty('--ts',SET.text);r.classList.toggle('bigtext',SET.text>1.3);r.classList.toggle('contrast',!!SET.contrast)}
const cycleText=()=>{const i=TEXT_SIZES.findIndex(s=>s[0]===SET.text);SET.text=TEXT_SIZES[(i+1)%TEXT_SIZES.length][0];saveSettings();applyLook();requestAnimationFrame(resize)};
const saveSettings=()=>{try{localStorage.setItem(SET_KEY,JSON.stringify(SET))}catch(e){}};
const MUS={g:null,next:0,step:0,key:'',timer:0};
const hz=n=>220*Math.pow(2,n/12);
// root, chords (semitones above root), tempo, lead voice
const SONGS={
title:{bpm:76,root:-7,prog:[[0,3,7],[-4,0,3],[3,7,10],[-2,2,5]],lead:'triangle',drum:0,mel:[12,null,15,null,19,17,15,null,12,null,10,null,7,null,null,null]},
boss:{bpm:148,root:-9,prog:[[0,3,7],[0,3,7],[1,5,8],[-2,1,5]],lead:'sawtooth',drum:2,mel:[12,12,null,12,13,null,12,null,15,null,13,null,12,10,null,null]},
t0:{bpm:104,root:-2,prog:[[0,4,7],[-3,0,4],[5,9,12],[7,11,14]],lead:'triangle',drum:1,mel:[12,null,16,19,null,16,null,14,12,null,9,null,7,null,null,null]},
t1:{bpm:112,root:-4,prog:[[0,3,7],[5,8,12],[-2,2,5],[0,3,7]],lead:'square',drum:1,mel:[12,null,12,15,null,17,null,15,12,null,10,null,12,null,null,null]},
t2:{bpm:92,root:-9,prog:[[0,3,7],[-4,0,3],[-5,-2,2],[0,3,7]],lead:'sine',drum:1,mel:[19,null,null,15,null,null,14,null,12,null,null,null,10,null,null,null]},
t3:{bpm:124,root:-7,prog:[[0,3,7],[1,5,8],[-2,2,5],[1,5,8]],lead:'sawtooth',drum:1,mel:[12,13,null,16,null,13,12,null,19,null,16,null,13,null,null,null]},
t4:{bpm:100,root:-5,prog:[[0,3,7],[3,7,10],[-2,2,5],[-4,0,3]],lead:'triangle',drum:1,mel:[15,null,14,null,12,null,19,null,17,null,15,14,12,null,null,null]}};
for(let i=5;i<10;i++){const b=SONGS['t'+(i-5)];SONGS['t'+i]={...b,root:b.root+2,bpm:b.bpm+10,mel:b.mel.map((v,j)=>b.mel[(j+4)%16])}}
function note(f,at,dur,type,vol){const o=AC.createOscillator(),v=AC.createGain();o.type=type;o.frequency.value=f;v.gain.setValueAtTime(.0001,at);v.gain.linearRampToValueAtTime(vol,at+.02);v.gain.exponentialRampToValueAtTime(.001,at+dur);o.connect(v).connect(MUS.g);o.start(at);o.stop(at+dur+.02)}
function thump(at,f,dur,vol){const o=AC.createOscillator(),v=AC.createGain();o.frequency.setValueAtTime(f,at);o.frequency.exponentialRampToValueAtTime(35,at+dur);v.gain.setValueAtTime(vol,at);v.gain.exponentialRampToValueAtTime(.001,at+dur);o.connect(v).connect(MUS.g);o.start(at);o.stop(at+dur)}
let songNow=()=>'title';
function musicTick(){
  if(!AC||AC.state!=='running')return;
  if(!MUS.g){MUS.g=AC.createGain();MUS.g.connect(AC.destination)}
  MUS.g.gain.value=document.hidden?0:SET.music*.5;if(!SET.music||document.hidden)return;
  const key=songNow(),s=SONGS[key]||SONGS.title,beat=60/s.bpm/2;
  if(key!==MUS.key){MUS.key=key;MUS.step=0;MUS.next=AC.currentTime+.08}
  if(MUS.next<AC.currentTime)MUS.next=AC.currentTime+.05;
  while(MUS.next<AC.currentTime+.3){
    const i=MUS.step,t=MUS.next,bar=(i/8|0)%4,ch=s.prog[bar],e=i%8;
    if(e===0)for(const n of ch)note(hz(s.root+n),t,beat*7.6,'sine',.05);
    if(e%(s.drum===2?1:4)===0)note(hz(s.root+ch[0]-12),t,beat*(s.drum===2?.9:3),'triangle',.13);
    note(hz(s.root+ch[[0,1,2,1][i%4]]+12),t,beat*.8,'triangle',.022);
    const m=s.mel[i%16];if(m!=null&&(i/32|0)%2===1||m!=null&&key!=='title'&&(i/16|0)%4>1)note(hz(s.root+m),t,beat*1.7,s.lead,s.lead==='sawtooth'||s.lead==='square'?.028:.07);
    if(s.drum){if(e===0||e===4||(s.drum===2&&e%2===0))thump(t,130,.16,.22);if(e===2||e===6)note(1800+Math.random()*900,t,.05,'square',.012);if(s.drum===2&&i%2)note(5200,t,.03,'square',.006)}
    MUS.step++;MUS.next+=beat;
  }
}
MUS.timer=setInterval(musicTick,90);
applyLook();
