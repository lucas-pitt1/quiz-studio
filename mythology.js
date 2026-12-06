(()=>{
'use strict';
const $=id=>document.getElementById(id);
const DATA={
 divine:{title:'Primordials, Titans & Olympians',description:'From the first primordial powers through the Titans to the Olympians. Selected traditions; variant genealogies exist.',people:[
 ['Chaos',0,[], 'Primordial opening or chasm from which early beings arise in Hesiod.'],
 ['Gaia',1,['Chaos'],'Earth personified; mother of Uranus and many primordial beings.'],
 ['Tartarus',1,['Chaos'],'The deep abyss and divine prison, personified as a primordial being.'],
 ['Eros',1,['Chaos'],'An early personification of desire and cosmic attraction.'],
 ['Nyx',1,['Chaos'],'Night personified; mother of Sleep and Death in Hesiod.'],
 ['Erebus',1,['Chaos'],'Darkness of the underworld; a primordial being.'],
 ['Uranus',2,['Gaia'],'The starry sky; consort and offspring of Earth.'],
 ['Pontus',2,['Gaia'],'The sea, born of Earth without a partner in Hesiod.'],
 ['Hemera',2,['Nyx','Erebus'],'Day personified.'],
 ['Aether',2,['Nyx','Erebus'],'Brightness of the upper sky.'],
 ['Cronus',3,['Gaia','Uranus'],'Titan who overthrows his father with a sickle and later swallows his children.'],
 ['Rhea',3,['Gaia','Uranus'],'Titaness who hides her youngest child from her husband and saves him.'],
 ['Oceanus',3,['Gaia','Uranus'],'Titan embodying the encircling world river.'],
 ['Tethys',3,['Gaia','Uranus'],'Titaness associated with rivers and the Oceanids.'],
 ['Hyperion',3,['Gaia','Uranus'],'Titan father of the sun, moon, and dawn in common genealogies.'],
 ['Theia',3,['Gaia','Uranus'],'Titaness, mother of Helios, Selene and Eos.'],
 ['Iapetus',3,['Gaia','Uranus'],'Titan father of Prometheus, Epimetheus and Atlas.'],
 ['Mnemosyne',3,['Gaia','Uranus'],'Personification of memory and mother of the Muses.'],
 ['Themis',3,['Gaia','Uranus'],'Titaness of divine order and right custom.'],
 ['Helios',4,['Hyperion','Theia'],'Solar deity who drives a chariot across the heavens.'],
 ['Selene',4,['Hyperion','Theia'],'Lunar goddess, sister of the sun and dawn deities.'],
 ['Eos',4,['Hyperion','Theia'],'Goddess of the dawn; mother of the winds in some traditions.'],
 ['Atlas',4,['Iapetus'],'Titan condemned to bear the heavens on his shoulders.'],
 ['Prometheus',4,['Iapetus'],'Trickster benefactor of humanity who steals fire from the gods.'],
 ['Epimetheus',4,['Iapetus'],'Titan whose name means afterthought; husband of Pandora.'],
 ['Zeus',4,['Cronus','Rhea'],'Sky god who defeats the Titans and becomes king of Olympus.'],
 ['Hera',4,['Cronus','Rhea'],'Queen of the Olympians, associated with marriage.'],
 ['Poseidon',4,['Cronus','Rhea'],'God of seas, earthquakes and horses; wields a trident.'],
 ['Hades',4,['Cronus','Rhea'],'Ruler of the underworld; husband of Persephone.'],
 ['Demeter',4,['Cronus','Rhea'],'Goddess of grain and mother of the abducted Persephone.'],
 ['Hestia',4,['Cronus','Rhea'],'Goddess of the hearth, one of the original six siblings.'],
 ['Athena',5,['Zeus'],'Goddess of wisdom and warfare, born from her father’s head.'],
 ['Apollo',5,['Zeus'],'God of music, prophecy and healing; twin of Artemis.'],
 ['Artemis',5,['Zeus'],'Goddess of hunting and the wilderness; twin of Apollo.'],
 ['Hermes',5,['Zeus'],'Messenger god and psychopomp, known for winged sandals.'],
 ['Ares',5,['Zeus','Hera'],'God of battle and violent warfare.'],
 ['Hephaestus',5,['Hera'],'Divine smith, son of Hera alone in Hesiod; other traditions also name Zeus.'],
 ['Dionysus',5,['Zeus'],'God of wine and theatre, traditionally born of Semele.'],
 ['Persephone',5,['Zeus','Demeter'],'Queen of the underworld whose seasonal return is tied to vegetation.'],
 ['Nine Muses',5,['Zeus','Mnemosyne'],'Collective goddesses of poetic and artistic inspiration.']
 ]},
 theban:{title:'Theban royal house',description:'Cadmus and Harmonia, the doomed house of Laius, Oedipus and the Seven Against Thebes.',people:[
 ['Agenor',0,[],'Phoenician king, father of Europa and Cadmus in common accounts.'],
 ['Telephassa',0,[],'Mother of Europa and Cadmus in common genealogies.'],
 ['Europa',1,['Agenor','Telephassa'],'Phoenician princess carried away by Zeus in the form of a bull.'],
 ['Cadmus',1,['Agenor','Telephassa'],'Founder of Thebes who sowed dragon teeth to create the Spartoi.'],
 ['Harmonia',1,[],'Wife of the Theban founder; given the famous cursed necklace.'],
 ['Semele',2,['Cadmus','Harmonia'],'Mortal mother of Dionysus, destroyed after seeing Zeus in his glory.'],
 ['Agave',2,['Cadmus','Harmonia'],'Mother of Pentheus; participates in his death in Euripides’ Bacchae.'],
 ['Ino',2,['Cadmus','Harmonia'],'Princess linked with the sea deity Leucothea.'],
 ['Autonoe',2,['Cadmus','Harmonia'],'Mother of Actaeon, the hunter transformed into a stag.'],
 ['Polydorus',2,['Cadmus','Harmonia'],'Son of Cadmus, successor in the early Theban royal line.'],
 ['Pentheus',3,['Agave'],'King who rejects Dionysus and is torn apart by the Bacchants.'],
 ['Actaeon',3,['Autonoe'],'Hunter destroyed by his hounds after seeing Artemis bathing.'],
 ['Labdacus',3,['Polydorus'],'Ancestor whose name identifies the Labdacid dynasty.'],
 ['Laius',4,['Labdacus'],'King of Thebes killed unknowingly by his own son at a crossroads.'],
 ['Jocasta',4,[],'Queen who marries her son without knowing his identity.'],
 ['Oedipus',5,['Laius','Jocasta'],'Solver of the Sphinx’s riddle who becomes tragic king of Thebes.'],
 ['Eteocles',6,['Oedipus','Jocasta'],'Brother who fights and kills his rival brother at Thebes.'],
 ['Polynices',6,['Oedipus','Jocasta'],'Exiled brother who leads the Seven Against Thebes.'],
 ['Antigone',6,['Oedipus','Jocasta'],'Defies a royal decree to bury her brother.'],
 ['Ismene',6,['Oedipus','Jocasta'],'Sister of Antigone who initially refuses to defy the king.'],
 ['Creon',5,[],'Theban ruler and brother of Jocasta; forbids the burial of Polynices.'],
 ['Haemon',6,['Creon'],'Son of Creon and betrothed to Antigone.'],
 ['Thersander',7,['Polynices'],'Son of Polynices and member of the succeeding generation of Epigoni.']
 ]},
 trojan:{title:'The house of Troy',description:'Troy’s royal line from Dardanus to Priam, Hector, Paris and Aeneas; selected genealogical links.',people:[
 ['Zeus',0,[],'King of the gods and ancestor of the Trojan royal line in a well-known tradition.'],
 ['Electra',0,[],'Pleiad mother of Dardanus in some genealogies.'],
 ['Dardanus',1,['Zeus','Electra'],'Mythical founder from whom the Dardanian people take their name.'],
 ['Erichthonius',2,['Dardanus'],'Trojan ancestor famous for exceptional wealth and horses.'],
 ['Tros',3,['Erichthonius'],'Namesake of Troy and ancestor of Ilus and Ganymede.'],
 ['Ilus',4,['Tros'],'Founder of the city called Ilium in mythical genealogy.'],
 ['Ganymede',4,['Tros'],'Beautiful Trojan youth carried off to serve as cupbearer to the gods.'],
 ['Assaracus',4,['Tros'],'Ancestor of Anchises and Aeneas.'],
 ['Laomedon',5,['Ilus'],'Trojan king accused of cheating Apollo and Poseidon over payment for city walls.'],
 ['Capys',5,['Assaracus'],'Father of Anchises in a familiar Trojan genealogy.'],
 ['Anchises',6,['Capys'],'Mortal father of Aeneas; carried out of burning Troy by his son.'],
 ['Aphrodite',6,[],'Goddess of love, mother of Aeneas.'],
 ['Priam',6,['Laomedon'],'King of Troy during the Trojan War, slain in the city’s fall.'],
 ['Hecuba',6,[],'Queen of Troy and mother of many of Priam’s children.'],
 ['Hector',7,['Priam','Hecuba'],'Troy’s principal warrior, killed by Achilles.'],
 ['Paris',7,['Priam','Hecuba'],'Trojan prince whose judgement and elopement precipitate the war.'],
 ['Cassandra',7,['Priam','Hecuba'],'Prophetess whose truthful warnings are never believed.'],
 ['Helenus',7,['Priam','Hecuba'],'Trojan seer, twin of Cassandra in some accounts.'],
 ['Deiphobus',7,['Priam','Hecuba'],'Trojan prince who marries Helen after the death of Paris.'],
 ['Polyxena',7,['Priam','Hecuba'],'Trojan princess sacrificed in some post-Homeric accounts.'],
 ['Aeneas',7,['Anchises','Aphrodite'],'Trojan survivor who becomes ancestor of the Romans in Virgil.'],
 ['Andromache',7,[],'Wife of Hector and mother of Astyanax.'],
 ['Astyanax',8,['Hector','Andromache'],'Young son of Hector, killed after Troy’s capture in many accounts.'],
 ['Ascanius',8,['Aeneas'],'Son of Aeneas, also called Iulus in Roman tradition.']
 ]}
};
let mode='explore',tree='divine',hidden=new Set(),solved=new Set(),active=null,clueTarget=null,clueSequence=[],clueCursor=0,wrong=0,attempts=0,correct=0;
const STORE='quiz-studio-mythology-v1';let old={};try{old=JSON.parse(localStorage.getItem(STORE)||'{}')}catch{}
attempts=old.attempts||0;correct=old.correct||0;
const persist=()=>{try{localStorage.setItem(STORE,JSON.stringify({attempts,correct}))}catch{}};
const norm=v=>String(v||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
function show(){ $('library').classList.add('hide');$('study').classList.add('hide');$('periodicStudy').classList.add('hide');$('mythologyStudy').classList.remove('hide');$('periodicNav').classList.remove('selected');$('navAll').classList.remove('selected');$('mythNav').classList.add('selected');draw();window.scrollTo(0,0)}
function hide(){ $('mythologyStudy').classList.add('hide');$('mythNav').classList.remove('selected') }
$('mythNav').addEventListener('click',show);
$('mythBack').addEventListener('click',()=>{hide();home()});
// Keep every existing route intact; only hide the mythology workspace when switching to other sections.
const oldHome=home;home=()=>{hide();oldHome()};
const oldFolder=goFolder;goFolder=(id)=>{hide();oldFolder(id)};
const oldChoose=choose;choose=(id)=>{hide();oldChoose(id)};
$('periodicNav').addEventListener('click',hide);
$('mythTree').onchange=e=>{tree=e.target.value;fresh();draw()};
document.querySelectorAll('[data-mythmode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mythmode;fresh();draw()});
$('mythShuffle').onclick=()=>{fresh();draw()};
$('mythPrev').onclick=()=>{if(mode==='clue'){clueCursor=(clueCursor-1+clueSequence.length)%clueSequence.length;clueTarget=clueSequence[clueCursor];wrong=0;}else if(mode==='blank')stepBlank(-1);draw()};
$('mythNext').onclick=()=>{if(mode==='clue'){clueCursor=(clueCursor+1)%clueSequence.length;clueTarget=clueSequence[clueCursor];wrong=0;}else if(mode==='blank')stepBlank(1);draw()};
$('mythCheck').onclick=check;
$('mythAnswer').onkeydown=e=>{if(e.key==='Enter')check()};
function roster(){return DATA[tree].people.map(([name,gen,parents,clue])=>({name,gen,parents,clue}))}
function fresh(){active=null;hidden=new Set();solved=new Set();wrong=0;const names=roster().map(p=>p.name);if(mode==='blank'){const shuffled=names.sort(()=>Math.random()-.5);hidden=new Set(shuffled.slice(0,Math.min(8,Math.max(4,Math.round(shuffled.length*.23)))));active=[...hidden][0]||null;}if(mode==='clue'){clueSequence=roster().filter(x=>x.clue).map(x=>x.name).sort(()=>Math.random()-.5);clueCursor=0;clueTarget=clueSequence[0]||null}}
function stepBlank(dir){const arr=[...hidden].filter(n=>!solved.has(n));if(!arr.length){active=null;return}const idx=Math.max(0,arr.indexOf(active));active=arr[(idx+dir+arr.length)%arr.length]}
function infoText(name){return roster().find(x=>x.name===name)?.clue||''}
function clickNode(name){
 if(mode==='explore'){active=name;draw();return}
 if(mode==='blank'){if(hidden.has(name)&&!solved.has(name)){active=name;draw();$('mythAnswer').focus({preventScroll:true})}return}
 if(!clueTarget)return;
 attempts++;
 if(name===clueTarget){correct++;$('mythFeedback').textContent='Correct — '+name+'. Select Next for a new figure.';$('mythFeedback').className='myth-feedback success';clueTarget=null;}else{wrong++;$('mythFeedback').textContent='Not quite. Try another figure.';$('mythFeedback').className='myth-feedback error';}
 persist();draw(false);
}
function check(){if(!active)return;const typed=$('mythAnswer').value;if(!typed.trim())return;attempts++;if(norm(typed)===norm(active)){correct++;solved.add(active);const rest=[...hidden].filter(n=>!solved.has(n));active=rest[0]||null;$('mythFeedback').textContent='Correct. '+(rest.length?rest.length+' blanks remain.':'All names restored!');$('mythFeedback').className='myth-feedback success';}else{$('mythFeedback').textContent='Not yet — try that name again.';$('mythFeedback').className='myth-feedback error'}persist();draw(false)}
function draw(clearFeedback=true){
 if($('mythologyStudy').classList.contains('hide'))return;
 $('mythTree').value=tree;$('mythTreeDescription').textContent=DATA[tree].description;
 document.querySelectorAll('[data-mythmode]').forEach(b=>b.classList.toggle('is-active',b.dataset.mythmode===mode));
 $('mythShuffle').textContent=mode==='blank'?'Randomise blanks ↻':mode==='clue'?'Shuffle characters ↻':'Reset selection ↻';
 $('mythModeLabel').textContent=mode==='explore'?'EXPLORE THE FAMILY':mode==='blank'?'FILL MISSING NAMES':'CLICK THE RIGHT FIGURE';
 $('mythInputWrap').classList.toggle('hide',mode!=='blank');
 $('mythPrev').classList.toggle('hide',mode==='explore');$('mythNext').classList.toggle('hide',mode==='explore');
 if(clearFeedback){$('mythFeedback').textContent='';$('mythFeedback').className='myth-feedback'}
 $('mythStats').textContent=mode==='blank'?solved.size+' / '+hidden.size+' blanks filled':(attempts?Math.round(correct/attempts*100)+'% accuracy':'');
 const people=roster();const levels=[...new Set(people.map(p=>p.gen))].sort((a,b)=>a-b);
 const area=$('mythNodes');area.replaceChildren();const nameEls=new Map();
 for(const g of levels){const row=document.createElement('div');row.className='myth-generation';const label=document.createElement('small');label.textContent='GENERATION '+(g+1);row.append(label);const list=document.createElement('div');list.className='myth-generation-list';
  for(const p of people.filter(x=>x.gen===g)){const btn=document.createElement('button');btn.type='button';btn.className='myth-person';const isHidden=mode==='blank'&&hidden.has(p.name)&&!solved.has(p.name);btn.textContent=isHidden?'?':p.name;if(isHidden)btn.classList.add('concealed');if(p.name===active||p.name===clueTarget&&mode==='explore')btn.classList.add('active');if(p.name===clueTarget&&mode==='clue'&&false)btn.classList.add('active');btn.title=isHidden?'Missing figure':p.name;btn.onclick=()=>clickNode(p.name);nameEls.set(p.name,btn);list.append(btn)}row.append(list);area.append(row)}
 const lineSvg=$('mythEdges');lineSvg.replaceChildren();const board=$('mythBoard');requestAnimationFrame(()=>{
  const bounds=board.getBoundingClientRect();const w=Math.max(board.scrollWidth,board.clientWidth),h=area.offsetHeight;lineSvg.setAttribute('viewBox',`0 0 ${w} ${h}`);lineSvg.setAttribute('width',w);lineSvg.setAttribute('height',h);
  for(const p of people){const child=nameEls.get(p.name);if(!child)continue;const c=child.getBoundingClientRect();for(const parentName of p.parents){const parent=nameEls.get(parentName);if(!parent)continue;const a=parent.getBoundingClientRect();const path=document.createElementNS('http://www.w3.org/2000/svg','path');const sx=a.left+a.width/2-bounds.left+board.scrollLeft,sy=a.bottom-bounds.top,tx=c.left+c.width/2-bounds.left+board.scrollLeft,ty=c.top-bounds.top;const mid=(sy+ty)/2;path.setAttribute('d',`M${sx} ${sy} V${mid} H${tx} V${ty}`);path.setAttribute('stroke','#c7d4d2');path.setAttribute('fill','none');path.setAttribute('stroke-width','1.2');lineSvg.append(path)}}
 });
 if(mode==='explore'){const p=people.find(x=>x.name===active);$('mythPrompt').textContent=p?p.name:'Select a figure';$('mythDescription').textContent=p?p.clue:'Click any figure in the genealogy to read their quiz-worthy context.'}
 if(mode==='blank'){$('mythPrompt').textContent=active?'Who belongs in the highlighted slot?':'All blanks complete';$('mythDescription').textContent=active?'Choose a missing position, then type the name. The surrounding relationships are your clue.':'Randomise for a new set of missing names.';$('mythAnswer').value='';}
 if(mode==='clue'){$('mythPrompt').textContent=clueTarget?'Identify this person':'Correct — round complete';$('mythDescription').textContent=clueTarget?infoText(clueTarget):'Use Next to continue or Randomise for a fresh order.'}
}
fresh();
})();
