/* Quiz Studio 6: backwards-compatible importing and library experience.
 * The original v5 storage schema and quiz engine are retained.
 * No network calls and no private question data in this file.
 */
(() => {
'use strict';
const el = id => document.getElementById(id);
const normText = value => String(value ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,' ').trim();
const pathParts = value => String(value||'').split(/\s*(?:::|\/|>)\s*/g).map(v=>v.trim().replace(/_/g,' ')).filter(v=>v&&!/^(all quizzes|root)$/i.test(v));
const folderPathArray = folderId => {
  const trail=[],ids=new Set(); let current=folderId;
  while(current&&current!=='root'&&!ids.has(current)){
    ids.add(current);const f=folders.find(x=>x.id===current);if(!f)break;
    trail.unshift(f.name);current=f.parent;
  }
  return trail;
};
const samePath=(a,b)=>a.length===b.length&&a.every((v,i)=>normText(v)===normText(b[i]));
const identity=card=>normText(card.q)+'\u241f'+normText(card.a);
const questionIdentity=card=>normText(card.q);
const availableQuizzes=()=>custom.filter(q=>!q.temporary&&!String(q.id).startsWith('mixed-'));
const displayNameFromFile=(name,sourcePath)=>{
  let stem=name.replace(/\.(?:tsv|csv|txt)$/i,'').replace(/(?:_Anki|_Quiz_Studio)$/i,'').replace(/_Recognition/i,'');
  const bits=stem.split('_').filter(Boolean);const part=bits.join(' ');
  const lev=part.match(/\bLevel\s*(\d+(?:[. ]5)?)\b/i);
  const cleaned=part.replace(/\bLevel\s*\d+(?:[. ]5)?\b/i,'').replace(/\s+/g,' ').trim();
  const display=cleaned.replace(/\b\w/g,c=>c.toUpperCase());
  const branch=sourcePath.length>1?sourcePath[sourcePath.length-2]:sourcePath[0];
  if(lev)return `${branch||display} · Level ${lev[1].replace(' ','')}`;
  return display||'Imported quiz';
};
const suggestMatch=item=>{
  const possibilities=availableQuizzes().filter(q=>samePath(folderPathArray(folderAssignments[q.id]||'root'),item.path));
  const exact=possibilities.filter(q=>normText(q.name)===normText(item.label));
  if(exact.length===1)return{quiz:exact[0],reason:'Same name and folder'};
  // A unique quiz in the requested leaf folder is a safe, visible suggestion.
  if(possibilities.length===1)return{quiz:possibilities[0],reason:'Only quiz in this destination folder'};
  return null;
};
const readCSV = async file => {
  if(file.size>20_000_000)throw Error('File exceeds the 20 MB import limit. Split it into smaller files.');
  const raw=(await file.text()).replace(/^\uFEFF/,'');
  const lines=raw.split(/\r?\n/);
  const meta=lines.filter(line=>/^#(?:separator|columns|html|tags column|deck column):/i.test(line));
  const withoutMeta=lines.filter(line=>!/^#(?:separator|columns|html|tags column|deck column):/i.test(line)).join('\n');
  const metaField=name=>{const line=meta.find(x=>x.toLowerCase().startsWith('#'+name+':'));return line?.slice(name.length+2).trim()||''};
  const sep=metaField('separator').toLowerCase()==='tab'?'\t':metaField('separator').toLowerCase()==='comma'?',':file.name.toLowerCase().endsWith('.tsv')?'\t':(withoutMeta.split('\n',1)[0]||'').includes('\t')?'\t':',';
  const parsed=parseDelimited(withoutMeta,sep);
  if(!parsed.length)throw Error('File is empty');
  const declared=metaField('columns');
  const headerMeta=meta.find(x=>/^#columns:/i.test(x));
  const first=parsed[0].map(v=>String(v).trim().toLowerCase());
  const hasHeader=first.some(v=>['front','hint','question','prompt'].includes(v))&&first.some(v=>['back','answer'].includes(v));
  const heads=headerMeta?headerMeta.replace(/^#columns:/i,'').split(/\t/).map(v=>v.trim().toLowerCase()):hasHeader?first:['front','back','extra','tags','deck'];
  const get=(...names)=>heads.findIndex(h=>names.includes(h));
  const qi=get('front','hint','question','prompt'),ai=get('back','answer'),ei=get('extra','explanation'),ti=get('tags','tag'),di=get('difficulty','rating'),deckIndex=get('deck','deck name','collection');
  if(qi<0||ai<0)throw Error('Could not detect question and answer columns');
  const data=hasHeader?parsed.slice(1):parsed;
  const groupByPath=new Map();let skipped=0;
  const defaultPath=inferImportDestination(file.name,data,deckIndex);
  for(const row of data){
    if(row.length<=Math.max(qi,ai))continue;
    const q=cleanAnki(row[qi]||'');const ans=splitAnswerHTML(row[ai]||'');
    if(!q||!ans.answer){skipped++;continue;}
    let tag=ti<0?'':cleanAnki(row[ti]||'');
    const diffRaw=di>=0?String(row[di]||''):(tag.match(/Difficulty::(green|orange|red|purple)/i)||[])[1]||'';
    const difficulty=['green','orange','red','purple'].includes(diffRaw.trim().toLowerCase())?diffRaw.trim().toLowerCase():'unrated';
    const deckValue=deckIndex>=0?String(row[deckIndex]||'').trim():'';
    const path=deckValue?pathParts(deckValue):defaultPath;
    if(!path.length)path.push('Imports');
    const key=path.map(normText).join('\u241e');
    if(!groupByPath.has(key))groupByPath.set(key,{path,name:file.name,label:displayNameFromFile(file.name,path),cards:[],skipped:0});
    groupByPath.get(key).cards.push({q,a:ans.answer,extra:cleanAnki(ei>=0?row[ei]||'':'')||ans.extra,tag,difficulty});
  }
  const results=[...groupByPath.values()];
  if(!results.length)throw Error('No usable question–answer rows found');
  for(const group of results){
    group.skipped=skipped;group.name=results.length===1?file.name:file.name+' · '+group.path.join(' / ');
    if(results.length>1){const parts=group.path;group.label=(parts[parts.length-2]||parts[0]||'Collection')+' · '+(parts[parts.length-1]||'Quiz');}
  }
  return results;
};

// Keep previous question indexes and review answers stable when an import grows a quiz.
function reconcileSession(session,cardsLength){
  if(!session)return;
  if(!session.responses||typeof session.responses!=='object')session.responses={};
  const seen=new Set(),fresh=[];
  for(const old of Array.isArray(session.order)?session.order:[]){
    if(Number.isInteger(old)&&old>=0&&old<cardsLength&&!seen.has(old)){seen.add(old);fresh.push(old)}
  }
  for(let i=0;i<cardsLength;i++)if(!seen.has(i))fresh.push(i);
  session.order=fresh;
  session.cursor=Math.min(Math.max(0,Number(session.cursor)||0),Math.max(0,fresh.length-1));
}
// Patch only the old v5 length-reset behaviour; other study interactions stay unchanged.
choose=function(id){
  chosen=all().find(q=>q.id===id);if(!chosen)return;
  if(!chosen.cards.length){openQuizEditor(id);return}
  const session=getSession();reconcileSession(session,chosen.cards.length);
  order=session.order;idx=session.cursor;
  el('library').classList.add('hide');el('study').classList.remove('hide');
  el('quizTitle').textContent=chosen.name;setMode(mode);
};

function snapshotState(){return JSON.parse(JSON.stringify(savedData()));}
function stageImport(plans){
  const state=snapshotState(),report={created:0,added:0,duplicates:0,conflicts:0,unchanged:0,folders:0,errors:[]};
  const folderFor=(parts)=>{
    let parent='root';for(const name of parts){
      let f=state.folders.find(f=>f.parent===parent&&normText(f.name)===normText(name));
      if(!f){f={id:'f6-'+Date.now()+'-'+Math.random().toString(36).slice(2),name,parent};state.folders.push(f);report.folders++;}
      parent=f.id;
    }return parent;
  };
  const append=(dest,cards)=>{
    const keys=new Set(dest.cards.map(identity)),byQuestion=new Map(dest.cards.map(c=>[questionIdentity(c),normText(c.a)]));
    let newCount=0;
    for(const card of cards){const c={...card};const key=identity(c),qkey=questionIdentity(c);
      if(keys.has(key)){report.duplicates++;continue}
      if(byQuestion.has(qkey)){report.conflicts++;continue}
      dest.cards.push(c);keys.add(key);byQuestion.set(qkey,normText(c.a));newCount++;report.added++;
    }
    if(newCount&&state.sessions[dest.id]){
      reconcileSession(state.sessions[dest.id],dest.cards.length);
      state.sessions[dest.id].recordedComplete=false;
    }
    if(!newCount)report.unchanged++;
  };
  for(const p of plans){
    if(p.mode==='skip')continue;
    if(p.mode==='append'){
      const target=state.custom.find(q=>q.id===p.targetId);
      if(!target)throw Error('A selected destination quiz no longer exists: '+p.targetId);
      append(target,p.item.cards);
    }else{
      const path=p.path.map(s=>String(s).trim());if(!path.length||path.length>8||path.some(v=>!v||v.length>90))throw Error('Invalid folder path');
      if(!p.label||p.label.length>160)throw Error('A quiz needs a name (maximum 160 characters)');
      const targetFolder=folderFor(path);
      const target=state.custom.find(q=>state.folderAssignments[q.id]===targetFolder&&normText(q.name)===normText(p.label));
      if(target){append(target,p.item.cards);continue} // concurrent files in one import combine
      const q={id:'quiz6-'+Date.now()+'-'+Math.random().toString(36).slice(2),name:p.label,subject:path[0],cards:[]};
      state.custom.push(q);state.folderAssignments[q.id]=targetFolder;report.created++;append(q,p.item.cards);
    }
  }
  return{state,report};
}
function commitStaged(stage){
  const raw=JSON.stringify(stage.state);
  try{
    localStorage.setItem(KEY,raw);
    const check=localStorage.getItem(KEY);
    if(check!==raw)throw Error('The browser did not save the entire library');
  }catch(e){
    // Existing in-memory library has not been mutated.
    throw Error('Could not save safely ('+(e?.message||e)+'). No import has been applied. Export a backup or free browser storage.');
  }
  custom=stage.state.custom;folders=stage.state.folders;sessions=stage.state.sessions;folderAssignments=stage.state.folderAssignments;
  difficultyRatings=stage.state.difficultyRatings||{};hiddenBundled=stage.state.hiddenBundled||[];quizHistory=stage.state.quizHistory||{};
  for(const f of folders)if(expandedFolders[f.id]===undefined)expandedFolders[f.id]=false;
  updateStorageStatus();
  renderLibrary();
}
const mk=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const selectWith=(options)=>{const sel=mk('select');for(const [value,label] of options){const o=mk('option','',label);o.value=value;sel.append(o)}return sel};
const labelled=(label,control)=>{const wrap=mk('label','v6-field');wrap.append(mk('span','',label),control);return wrap};
function totalStats(plans){try{return stageImport(plans).report}catch{return null}}
function previewFiles(items,errors){
  editorMarkup('Import to your library','<div id="v6ImportApp"></div>');
  const view=el('v6ImportApp');
  const intro=mk('div','v6-import-intro');intro.append(mk('p','v6-kicker','BULK IMPORT · REVIEW BEFORE SAVING'),mk('h3','','Choose where each file belongs'),mk('p','','Quiz Studio proposes existing quizzes when it finds a safe match. You can change any destination before importing. Nothing is saved until you confirm.'));view.append(intro);
  if(errors.length){const alert=mk('div','v6-import-errors');alert.append(mk('strong','',errors.length+' file(s) could not be read'),mk('p','',errors.join(' · ')));view.append(alert)}
  const overview=mk('div','v6-import-overview',items.length+' quiz group(s) · '+items.reduce((n,v)=>n+v.cards.length,0)+' incoming questions');view.append(overview);
  const list=mk('div','v6-import-list');view.append(list);
  const entries=[];
  for(const item of items){
    const match=suggestMatch(item),card=mk('section','v6-import-card');
    const head=mk('div','v6-import-cardhead');head.append(mk('strong','',item.label),mk('small','',item.name+' · '+item.cards.length+' question'+(item.cards.length===1?'':'s')));card.append(head);
    const fields=mk('div','v6-import-fields');
    const action=selectWith([['append','Append new questions to existing quiz'],['new','Create a new quiz'],['skip','Skip this file']]);
    action.value=match?'append':'new';
    const eligible=availableQuizzes().sort((a,b)=>a.name.localeCompare(b.name));
    const target=selectWith(eligible.map(q=>[q.id,(folderPathArray(folderAssignments[q.id]||'root').join(' / ')||'Library')+' / '+q.name+' ('+q.cards.length+')']));
    if(match)target.value=match.quiz.id;
    const path=mk('input');path.value=item.path.join(' / ');path.setAttribute('aria-label','New quiz folder for '+item.name);
    const label=mk('input');label.value=item.label;label.setAttribute('aria-label','New quiz title for '+item.name);
    const actionField=labelled('Import action',action),targetField=labelled('Existing quiz',target),pathField=labelled('Folder path (created automatically)',path),labelField=labelled('Quiz title',label);
    fields.append(actionField,targetField,pathField,labelField);card.append(fields);
    const reason=mk('div','v6-import-hint');card.append(reason);
    const draw=()=>{
      targetField.classList.toggle('hide',action.value!=='append');
      pathField.classList.toggle('hide',action.value!=='new');labelField.classList.toggle('hide',action.value!=='new');
      if(action.value==='append'&&target.value){const dest=custom.find(q=>q.id===target.value);
        if(dest){const exists=new Set(dest.cards.map(identity));const qs=new Map(dest.cards.map(c=>[questionIdentity(c),normText(c.a)]));let fresh=0,dupes=0,conflicts=0;const seen=new Set();
          for(const c of item.cards){const key=identity(c),q=questionIdentity(c);if(exists.has(key)||seen.has(key)){dupes++;continue}if(qs.has(q)&&qs.get(q)!==normText(c.a)){conflicts++;continue}fresh++;seen.add(key)}
          reason.textContent=`Preview: ${fresh} new · ${dupes} duplicates · ${conflicts} conflicting answers${match&&match.quiz.id===target.value?' · '+match.reason:''}`;
          return;
        }
      }
      reason.textContent=action.value==='skip'?'This file will not be imported.':action.value==='new'?'New quiz; existing files are never replaced.':'Choose a destination quiz.';
    };
    action.onchange=draw;target.onchange=draw;draw();
    list.append(card);entries.push({item,action,target,path,label});
  }
  const bar=mk('div','v6-import-footer'),summary=mk('div','v6-import-footer-summary','Nothing has been saved yet.');
  const btns=mk('div','v6-import-footer-actions'),cancel=mk('button','secondary','Cancel'),saveBtn=mk('button','primary','Import selected questions');
  cancel.onclick=closeQuizEditor;
  const plansFromUI=()=>entries.map(({item,action,target,path,label})=>({item,mode:action.value,targetId:target.value,path:pathParts(path.value),label:label.value.trim()}));
  saveBtn.onclick=()=>{
    try{
      const plans=plansFromUI();if(!plans.some(p=>p.mode!=='skip'))throw Error('Every file is marked Skip');
      if(plans.some(p=>p.mode==='append'&&!p.targetId))throw Error('Choose an existing quiz to append to');
      const stage=stageImport(plans),r=stage.report;
      if(!r.created&&!r.added){summary.textContent=`Nothing to import: ${r.duplicates} duplicates, ${r.conflicts} answer conflicts. Library unchanged.`;summary.classList.add('v6-has-warning');return}
      if(r.conflicts && !confirm(`There are ${r.conflicts} questions with an existing question text but a different answer. Those questions will be skipped. Continue with ${r.added} new questions?`))return;
      commitStaged(stage);closeQuizEditor();
      el('bulkNotice').classList.remove('hide');el('bulkNotice').textContent=`Import complete · ${r.created} new quizzes · ${r.added} questions added · ${r.duplicates} duplicates skipped · ${r.conflicts} answer conflicts skipped. Existing quiz progress preserved. Export a backup now.`;
      // Navigate to new folder if all imports share a subject.
      const relevant=plans.filter(p=>p.mode==='new');if(relevant.length&&relevant.every(p=>normText(p.path[0])===normText(relevant[0].path[0]))){
        const subject=folders.find(f=>f.parent==='root'&&normText(f.name)===normText(relevant[0].path[0]));if(subject)goFolder(subject.id);
      }
    }catch(e){summary.textContent='Import not completed: '+(e.message||e);summary.classList.add('v6-has-warning')}
  };
  const backupBtn=mk('button','secondary','Export safety backup');backupBtn.onclick=downloadBackup;
  btns.append(backupBtn,cancel,saveBtn);bar.append(summary,btns);view.append(bar);
  const updateSummary=()=>{const r=totalStats(plansFromUI());summary.classList.remove('v6-has-warning');summary.textContent=r?`Proposed: ${r.created} new quizzes · ${r.added} additions · ${r.duplicates} duplicates · ${r.conflicts} conflicts`:'Check destinations before import.'};
  for(const {action,target,path,label} of entries)for(const field of [action,target,path,label])field.addEventListener('change',updateSummary);
  updateSummary();
}
function openImport(){el('universalUpload').value='';el('universalUpload').click();}
const uploader=el('universalUpload');
uploader.onchange=async event=>{
  const files=[...event.target.files];uploader.value='';if(!files.length)return;
  const items=[],errors=[];
  for(const file of files){try{items.push(...await readCSV(file))}catch(e){errors.push(file.name+': '+(e.message||e))}}
  if(!items.length){alert('No readable quizzes found. '+errors.join(' | '));return}
  previewFiles(items,errors);
};
if(el('universalImportBtn')){el('universalImportBtn').onclick=()=>{el('libraryMore').classList.add('hide');openImport()}}

// Turn importing into a first-class, one-click task rather than hiding it inside More.
const headerButtons=el('newQuizBtn')?.parentElement;
if(headerButtons){
  const prominent=mk('button','primary v6-import-primary','＋ Import questions');prominent.id='v6ImportLaunch';prominent.onclick=openImport;
  headerButtons.insertBefore(prominent,el('newQuizBtn'));
  el('newQuizBtn').classList.remove('primary');el('newQuizBtn').classList.add('secondary');el('newQuizBtn').textContent='New quiz';
}

// A focused, informative home header and folder cards; no statistics wall.
const originalRenderDashboard=renderDashboard;
renderDashboard=function(){
  originalRenderDashboard();
  const root=currentFolder==='root'&&!searchText;
  let hero=el('v6Hero');
  if(!hero){hero=mk('div','v6-hero');hero.id='v6Hero';const grid=el('folderGrid');grid.closest('.folder-section')?.before(hero)}
  hero.classList.toggle('hide',!root);
  if(root){
    const qs=all().filter(q=>!q.temporary);const subjects=folderChildren('root');
    const count=qs.reduce((n,q)=>n+q.cards.length,0),inProgress=qs.filter(q=>{const s=scoreFor(q);return s.done&&!s.finished}).length;
    hero.replaceChildren();
    const copy=mk('div','v6-hero-copy');copy.append(mk('span','v6-overline','YOUR KNOWLEDGE BASE'),mk('h2','','Choose a subject to study.'),mk('p','','Your subjects, levels, quizzes and progress — all in one place.'));
    const metrics=mk('div','v6-hero-metrics');
    for(const [n,label] of [[subjects.length,'subjects'],[qs.length,'quizzes'],[count.toLocaleString(),'questions'],[inProgress,'in progress']]){const m=mk('div','v6-metric');m.append(mk('strong','',String(n)),mk('span','',label));metrics.append(m)}
    hero.append(copy,metrics);
  }
};
// Calm sidebar defaults: show top-level subjects, expand only on demand.
// The old app expanded every nested branch on startup, making large libraries unusable.
for(const f of folders)if(expandedFolders[f.id]===undefined)expandedFolders[f.id]=false;
const oldGoFolder=goFolder;
goFolder=function(folderId){
  const ancestors=visibleParents(folderId);
  for(const f of ancestors)expandedFolders[f.id]=true;
  oldGoFolder(folderId);
};
const oldRenderLibrary=renderLibrary;
renderLibrary=function(){
  for(const f of folders)if(expandedFolders[f.id]===undefined)expandedFolders[f.id]=false;
  oldRenderLibrary();
  // The v5 function renders its cards first; update their appearance and semantics safely.
  for(const card of el('folderGrid').querySelectorAll('.foldertile')){
    const name=card.querySelector('strong')?.textContent||'Subject';
    const icon=card.querySelector('.folderemoji');if(icon){icon.textContent=folderIcon(name);icon.setAttribute('aria-hidden','true')}
    card.setAttribute('aria-label','Open '+name);
  }
  el('cards')?.querySelectorAll('.library-card').forEach(c=>c.classList.add('v6-quiz-row'));
};
function folderIcon(name){const n=normText(name);if(/chem/.test(n))return 'CH';if(/music/.test(n))return 'MU';if(/literature|books/.test(n))return 'LI';if(/history|revolution/.test(n))return 'HI';if(/geograph|cities|world/.test(n))return 'GE';if(/myth|religion/.test(n))return 'MY';if(/math/.test(n))return 'MA';if(/science/.test(n))return 'SC';if(/art|architecture/.test(n))return 'AR';return '●'}
// Preserve all original stats but let the subject cards lead the page.
renderLibrary();
window.__QuizStudio6={readCSV,stageImport,suggestMatch,identity,reconcileSession}; // harmless local debugging / test hooks
})();
