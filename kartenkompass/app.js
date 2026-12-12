(() => {
'use strict';
const D=window.KOMPASS, $=s=>document.querySelector(s), main=$('#main');
const KEY='kartenkompass:2026:v1', DAY=86400000;
const questions=D.missions.flatMap(m=>m.questions.map(q=>({...q,mission:m.id,region:m.region}))), byId=new Map(questions.map(q=>[q.id,q]));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state={version:1,records:{},visits:[],exams:[]}, active=null, exam=null;
function valid(raw){
 if(!raw||raw.version!==1||!raw.records||typeof raw.records!=='object'||Array.isArray(raw.records)||!Array.isArray(raw.visits)||!Array.isArray(raw.exams))throw Error('Unbekanntes Sicherungsformat.');
 const clean={version:1,records:{},visits:raw.visits.filter(x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)).slice(-366),exams:raw.exams.filter(x=>x&&Number.isInteger(x.score)&&x.score>=0&&x.score<=20&&Number.isFinite(x.at)).slice(-10)};
 for(const [id,r] of Object.entries(raw.records)){
  if(!byId.has(id)||!r||!['known','again'].includes(r.status)||!Number.isFinite(r.due)||r.due<0||!Number.isInteger(r.level)||r.level<0||r.level>3)throw Error('Ungültiger Lernstand.');
  clean.records[id]={status:r.status,due:r.due,level:r.level};
 }
 return clean;
}
try{const raw=localStorage.getItem(KEY);if(raw)state=valid(JSON.parse(raw));}catch{storageWarning('Gespeicherter Lernstand konnte nicht geladen werden. Du kannst weiterlernen und eine Backup-Datei importieren.');}
function storageWarning(msg){$('#storage-warning').hidden=false;$('#storage-warning').textContent=msg;}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch{storageWarning('Dein Browser kann den Lernstand gerade nicht speichern. Sichere ihn vor dem Schliessen über «Lernstand sichern».');}updateHeader();}
function today(){return new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Zurich'}).format(new Date());}
function mark(q,known){
 const prev=state.records[q.id],early=known&&prev?.status==='known'&&prev.due>Date.now();
 const level=known?(early?prev.level:Math.min((prev?.level||0)+1,3)):0;
 state.records[q.id]={status:known?'known':'again',level,due:early?prev.due:known?Date.now()+[0,1,3,7][level]*DAY:Date.now()};
 if(!state.visits.includes(today()))state.visits.push(today());save();
}
const due=()=>questions.filter(q=>state.records[q.id]&&(state.records[q.id].status==='again'||state.records[q.id].due<=Date.now()));
const done=m=>m.questions.every(q=>state.records[q.id]);
const known=m=>m.questions.every(q=>state.records[q.id]?.status==='known');
function updateHeader(){const xp=Object.keys(state.records).length*5+D.missions.filter(done).length*15;$('#xp').textContent=`${xp} XP`;$('#due-count').textContent=due().length||'';}
function toast(msg){$('#toast').textContent=msg;clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('#toast').textContent='',3500);}
function go(hash){if(location.hash===hash)route();else location.hash=hash;}
function frame(html){main.innerHTML=html;main.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});updateHeader();}
const btn=(text,action,cls='primary')=>`<button class="${cls}" data-action="${action}">${text}</button>`;
const link=(text,href,cls='button primary')=>`<a class="${cls}" href="${href}">${text}</a>`;
function heroArt(){return `<div class="hero-art" aria-hidden="true"><svg viewBox="0 0 340 300"><g fill="none" stroke="#cce299" stroke-opacity=".35" stroke-width="1.5">${Array.from({length:9},(_,i)=>`<ellipse cx="170" cy="150" rx="${35+i*15}" ry="${25+i*12}" transform="rotate(-24 170 150)"/>`).join('')}</g><path d="M85 235 Q95 160 151 172 T243 72" fill="none" stroke="#edf4cf" stroke-width="2.5" stroke-dasharray="5 7"/><circle cx="85" cy="235" r="7" fill="#d9ec9c"/><circle cx="151" cy="172" r="7" fill="#d9ec9c"/><circle cx="243" cy="72" r="22" fill="#d9ec9c"/><path d="m233 72 7 7 13-15" fill="none" stroke="#184c42" stroke-width="3"/><text x="34" y="41" fill="#d9ec9c" font-size="11" font-family="monospace">N ↑</text></svg><span class="map-note">EIN SCHRITT NACH DEM ANDEREN</span></div>`;}
function home(){
 const finished=D.missions.filter(done).length,safe=D.missions.filter(known).length;
 const next=D.missions.find(m=>!done(m))||D.missions.find(m=>m.questions.some(q=>due().some(d=>d.id===q.id)))||D.missions[0];
 const subtitle=finished===28?'Dein Lernpfad ist bearbeitet. Halte dein Wissen mit kleinen Wiederholungen wach.':'Du musst nicht alles auf einmal können. Heute reicht eine kleine Mission. Den nächsten Schritt findest du hier.';
 frame(`<section class="hero"><div><span class="eyebrow">KARTENKUNDE & WELTKOORDINATEN · DEZEMBER 2026</span><h1>Deine Prüfung.<br>Dein Weg. Schritt<br>für Schritt.</h1><p>${subtitle}</p>${link(finished?'Nächsten Schritt starten ↗':'Meine erste Mission starten ↗',`#mission/${next.id}`)}<p class="caption">3–5 Minuten · 1 Lernschritt · 3 kleine Aufgaben</p></div>${heroArt()}</section>
 <section class="stats" aria-label="Dein Lernstand"><div class="stat"><strong>${finished} / 28</strong><span>Missionen bearbeitet</span><progress class="meter" max="28" value="${finished}" aria-label="Bearbeitete Missionen"></progress></div><div class="stat"><strong>${safe}</strong><span>Missionen zuletzt sicher</span></div><div class="stat"><strong>${due().length}</strong><span>Aufgaben zum Wiederholen</span></div></section>
 <div class="section-heading"><div><span class="eyebrow">DEIN PERSÖNLICHER LERNPFAD</span><h2>Ein Thema. Ein kleiner Erfolg.</h2></div><span class="pill">Alles frei wählbar · kein Zeitdruck</span></div>
 ${D.regions.map((r,i)=>`<details class="path-section" ${i===next.region?'open':''}><summary class="region-heading"><span class="symbol" aria-hidden="true">${r.icon}</span><span><strong>${i+1}. ${r.name}</strong><span class="region-subtitle">${r.subtitle}</span></span><span class="region-count">${D.missions.filter(m=>m.region===i&&done(m)).length} / ${D.missions.filter(m=>m.region===i).length} bearbeitet <span aria-hidden="true">⌄</span></span></summary><div class="cards">${D.missions.filter(m=>m.region===i).map(card).join('')}</div></details>`).join('')}
 <section class="lesson-card"><h2>Deine kleinen Meilensteine</h2><p class="muted">Fortschritt zählt. Auch ein zweiter Versuch bringt dich weiter.</p><div class="badge-row">${[[finished>=1,'↗ Erster Schritt'],[finished>=5,'✦ Fünf geschafft'],[D.missions.filter(m=>m.region===1&&!m.bonus).every(known),'↔ Massstab im Griff'],[D.missions.filter(m=>m.region===2).every(known),'△ Gelände-Blick'],[D.missions.filter(m=>!m.bonus).every(known),'◎ Kernstoff zuletzt sicher']].map(([b,t])=>`<span class="badge ${b?'earned':''}">${b?'✓ ':''}${t}</span>`).join('')}</div></section>`);
}
function card(m){const s=known(m)?['known','✓ Zuletzt sicher']:done(m)?['again','↻ Noch festigen']:m.questions.some(q=>state.records[q.id])?['','Angefangen']:['','Bereit für dich'];return `<a class="mission-card" href="#mission/${m.id}"><span class="number">MISSION ${m.id.slice(1)} ${m.bonus?'· BONUS':''}</span><h3>${m.title}</h3><p>${m.goal}</p><span class="card-bottom"><span>3–5 Min.</span><span class="status ${s[0]}">${s[1]}</span></span></a>`;}
function openMission(id){
 const m=D.missions.find(m=>m.id===id);if(!m){go('#start');return;}
 active={kind:'mission',mission:m,items:m.questions.map(q=>byId.get(q.id)),index:0,results:[],stage:'learn',checked:false,selected:null,hinted:false};
 frame(`<div class="learning-layout"><div class="intro-row"><a class="button quiet small" href="#start">← Lernpfad</a><span class="trail">${D.regions[m.region].name} · Mission ${m.id.slice(1)}</span></div><span class="eyebrow">NUR EIN KLEINER SCHRITT</span><h1>${m.title}</h1><section class="lesson-card"><span class="pill green">Verstehen · etwa 1 Minute</span><p class="goal">${m.goal}</p><ol class="learn-points">${m.learn.map(x=>`<li>${x}</li>`).join('')}</ol><div class="example"><span class="eyebrow">SO SIEHT DAS AUS</span><p>${m.example}</p></div><div class="actions">${btn('Jetzt ausprobieren →','begin')}</div><p class="source-note">Grundlage: ${m.source}. Alle Übungsaufgaben und Skizzen sind neu formuliert.</p></section></div>`);
}
function diagram(type){
 const wrap=(svg,caption)=>`<figure class="diagram"><svg viewBox="0 0 440 260" role="img" aria-label="${esc(caption)}">${svg}</svg><figcaption>${caption}</figcaption></figure>`;
 if(type==='hill')return wrap(`<g class="contour">${[0,1,2].map(i=>`<ellipse cx="220" cy="132" rx="${140-i*38}" ry="${95-i*26}"/>`).join('')}</g><text x="345" y="110">250 m</text><text x="230" y="94">300 m</text><circle cx="220" cy="132" r="3" fill="#183e36"/><text x="229" y="137">317 m</text><text x="24" y="30">N ↑</text>`,`Schematisches Höhenlinienbild; Äquidistanz 25 m. Höhen nach innen lesen.`);
 if(type==='profile')return wrap(`<path d="M40 35V220H405" fill="none" stroke="#98aa8b"/><path d="M40 220 130 130 220 40 310 130 400 220" fill="#d9ec9c" stroke="#184c42" stroke-width="3"/><text x="14" y="248">A · 500</text><text x="190" y="25">540 m</text><text x="355" y="248">B · 500</text>`,`Schematisches Profil durch eine Kuppe; keine massstäbliche Geländeaufnahme.`);
 if(type==='valley')return wrap(`<path d="M60 90 220 35 380 90 M60 150 220 95 380 150 M60 210 220 155 380 210" class="contour"/><path d="M220 30V232" stroke="#3982a0" stroke-dasharray="4 5"/><text x="45" y="75">600 m</text><text x="45" y="135">500 m</text><text x="45" y="195">400 m</text><text x="354" y="30">N ↑</text>`,`Schematisches Tal mit blau gestrichelter Talachse. Lies die Höhenwerte und die V-Spitzen.`);
 if(type==='grid')return wrap(gridBase()+`<circle cx="220" cy="75" r="6" fill="#a34424"/><text x="231" y="69">P</text>`,`Kilometerquadrat: links E 2 713 000, rechts E 2 714 000; unten N 1 186 000, oben N 1 187 000. Hilfslinien alle 250 m.`);
 if(type==='worldgrid')return wrap(`${[-40,-20,0,20,40].map(v=>{let y=130-v*2;return `<path d="M65 ${y}H395" stroke="${v===0?'#184c42':'#c2cdb6'}"/><text x="12" y="${y+5}">${Math.abs(v)}° ${v>0?'N':v<0?'S':''}</text>`}).join('')}${[-60,-30,0,30,60].map(v=>{let x=230+v*2.5;return `<path d="M${x} 40V220" stroke="${v===0?'#184c42':'#c2cdb6'}"/><text x="${x-19}" y="244">${Math.abs(v)}° ${v>0?'E':v<0?'W':''}</text>`}).join('')}<circle cx="305" cy="90" r="6" fill="#a34424"/><text x="317" y="84">P</text>`,`Schematisches Gradnetz: Norden oben, Osten rechts. Die Markierung P liegt auf einem Breitenkreis und einem Meridian.`);
 return '';
}
function gridBase(){return `<rect x="120" y="30" width="200" height="200" fill="#fffef9" stroke="#6c8864"/>${[1,2,3].map(i=>`<path d="M${120+i*50} 30V230 M120 ${30+i*50}H320" stroke="#d8dfcc"/>`).join('')}<text x="72" y="252">2 713 000</text><text x="283" y="252">2 714 000 E</text><text x="15" y="235">1 186 000</text><text x="15" y="35">1 187 000</text><text x="345" y="45">N ↑</text>`;}
function locateUI(q){const opts=Array.from({length:21},(_,i)=>`<option value="${i*50}">${i*50} m</option>`).join('');return `<figure class="diagram"><svg id="map-input" viewBox="0 0 440 260" role="img" aria-label="Kilometerquadrat. Nutze die Auswahllisten darunter oder klicke in das Quadrat.">${gridBase()}<g id="map-marker" hidden><circle id="marker-dot" r="7" fill="#a34424"/><path id="marker-cross" stroke="#a34424"/></g></svg><figcaption>Ins Quadrat klicken oder barrierefrei die beiden Abstände wählen. Raster: 50 m.</figcaption><div class="coordinates"><label>Abstand nach rechts<select id="map-x"><option value="">Bitte wählen</option>${opts}</select></label><label>Abstand nach oben<select id="map-y"><option value="">Bitte wählen</option>${opts}</select></label></div></figure>`;}
function questionHTML(q,answer,isExam){
 const val=answer??'';
 let html=q.diagram?diagram(q.diagram):'';
 if(q.type==='choice')html+=`<div class="options">${q.options.map((o,i)=>`<button class="option ${val!==''&&Number(val)===i?'selected':''}" data-choice="${i}" aria-pressed="${val!==''&&Number(val)===i}"><span class="letter">${'ABC'[i]}</span><span>${o}</span></button>`).join('')}</div>`;
 if(q.type==='number')html+=`<label for="numeric" class="muted">Dein Ergebnis ${q.unit?'in '+esc(q.unit):'(nur die Massstabszahl n)'}</label><div class="numeric"><input id="numeric" inputmode="decimal" autocomplete="off" placeholder="Zahl eingeben" value="${esc(val)}"><span>${esc(q.unit)}</span></div><p class="caption">Komma oder Punkt möglich. Leerzeichen und Tausenderapostrophe sind erlaubt.</p>`;
 if(q.type==='locate')html+=locateUI(q);
 if(q.type==='self')html+=`<label for="self-text">Erst selbst lösen. Deine Notiz bleibt nur für diese Aufgabe im geöffneten Fenster.</label><textarea id="self-text" class="self-answer" placeholder="Meine Erklärung / Notizen …"></textarea>${q.link?`<p><a href="${q.link}" target="_blank" rel="noopener">Kartenviewer öffnen ↗</a></p>`:''}`;
 return html+`<p id="input-error" class="field-error" role="status"></p>`;
}
function renderQuestion(){
 const a=active,q=a.items[a.index]; a.checked=false;a.selected=null;a.hinted=false;
 frame(`<div class="learning-layout"><div class="intro-row"><a class="button quiet small" href="${a.kind==='mission'?'#start':'#review'}">← ${a.kind==='mission'?'Lernpfad':'Wiederholen'}</a><span class="trail">${a.kind==='mission'?a.mission.title:'Deine Wiederholungsrunde'}</span></div><span class="eyebrow">${a.kind==='mission'?'AUSPROBIEREN':'WISSEN FESTIGEN'} · AUFGABE ${a.index+1} VON ${a.items.length}</span><progress class="meter" max="${a.items.length}" value="${a.index}" aria-label="Aufgabenfortschritt"></progress><section class="lesson-card"><h1 class="question-title">${q.prompt}</h1>${questionHTML(q,null,false)}<div id="feedback" aria-live="polite"></div><div id="question-actions" class="actions">${btn(q.type==='self'?'Mit Lösung vergleichen':'Antwort prüfen','check')}${q.type==='self'?'':btn('Kleiner Hinweis','hint','quiet')}</div><div id="hint-box" class="hint" hidden></div><p class="source-note">${D.missions.find(m=>m.id===q.mission).source}</p></section></div>`);
 bindInputs(q,false);
}
function bindInputs(q,isExam){
 if(q.type==='number')$('#numeric').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(isExam)examNext();else if(!active.checked)check();}});
 if(q.type==='locate'){
  const x=$('#map-x'),y=$('#map-y');
  if(isExam&&exam.answers[q.id]){x.value=exam.answers[q.id].x;y.value=exam.answers[q.id].y;}
  const show=()=>{if(x.value===''||y.value==='')return;const cx=120+Number(x.value)/5,cy=230-Number(y.value)/5;$('#map-marker').removeAttribute('hidden');$('#marker-dot').setAttribute('cx',cx);$('#marker-dot').setAttribute('cy',cy);$('#marker-cross').setAttribute('d',`M${cx-11} ${cy}h22 M${cx} ${cy-11}v22`);};
  x.addEventListener('change',show);y.addEventListener('change',show);show();
  $('#map-input').addEventListener('click',e=>{if(!isExam&&active.checked)return;const svg=$('#map-input'),p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const c=p.matrixTransform(svg.getScreenCTM().inverse());if(c.x<120||c.x>320||c.y<30||c.y>230)return;x.value=Math.round((c.x-120)*5/50)*50;y.value=Math.round((230-c.y)*5/50)*50;show();});
 }
}
function parseNumber(value){const s=String(value).trim().replace(/[\s'’]/g,'').replace(',','.');if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s))return null;const n=Number(s);return Number.isFinite(n)?n:null;}
function readAnswer(q,isExam=false){
 if(q.type==='choice')return isExam?exam.selected:active.selected;
 if(q.type==='number')return $('#numeric').value;
 if(q.type==='locate')return $('#map-x').value!==''&&$('#map-y').value!==''?{x:Number($('#map-x').value),y:Number($('#map-y').value)}:null;
 return true;
}
function hasAnswer(q,a){return q.type==='number'?parseNumber(a)!==null:a!==null&&a!==undefined;}
function isCorrect(q,a){if(q.type==='choice')return a===q.correct;if(q.type==='number'){const n=parseNumber(a);return n!==null&&Math.abs(n-q.answer)<=q.tolerance+1e-9;}if(q.type==='locate')return a&&Math.abs(a.x-q.x)<=50&&Math.abs(a.y-q.y)<=50;return false;}
function check(){
 if(!active||active.checked)return;
 const q=active.items[active.index],answer=readAnswer(q);
 if(!hasAnswer(q,answer)){$('#input-error').textContent=q.type==='number'?'Bitte eine gültige Zahl ohne Einheit eingeben.':'Wähle zuerst deine Antwort bzw. beide Abstände.';return;}
 active.checked=true;
 if(q.type==='self'){
  $('#feedback').innerHTML=`<div class="feedback"><h2>Dein Selbstcheck</h2><p>${q.solution}</p><ul class="criteria">${q.criteria.map((c,i)=>`<li><label><input type="checkbox" data-criterion="${i}">${c}</label></li>`).join('')}</ul><p class="caption">Hake nur ab, was in deiner eigenen Lösung schon enthalten war. Hier bewertet keine KI deinen Text.</p></div>`;
  $('#question-actions').innerHTML=btn('Alle drei erfüllt · sitzt','self-known')+btn('Noch nicht ganz · weiter üben','self-again','quiet');
 }else{
  const correct=isCorrect(q,answer),secure=correct&&!active.hinted;
  finishAnswer(q,secure,correct);
  document.querySelectorAll('.option').forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add('correct');else if(i===answer)b.classList.add('wrong');});
  $('#numeric')?.setAttribute('readonly','');document.querySelectorAll('.coordinates select').forEach(s=>s.disabled=true);
  $('#feedback').innerHTML=`<div class="feedback ${secure?'':'again'}"><h2>${secure?'✓ Das sitzt!':correct?'✓ Richtig – mit einem kleinen Schubs':'Ein guter Moment zum Lernen.'}</h2><p>${q.solution}</p>${secure?'':`<p class="caption">${correct?'Wir legen die Aufgabe noch einmal vor, damit du es auch ohne Hinweis kannst.':'Die Aufgabe kommt in deine Wiederholung. Beim nächsten Mal kennst du den Weg.'}</p>`}</div>`;
  $('#question-actions').innerHTML=btn(active.index+1===active.items.length?'Etappe abschliessen →':'Nächste kleine Aufgabe →','next');
 }
 $('#feedback').scrollIntoView({block:'nearest',behavior:'instant'});
}
function finishAnswer(q,secure,correct){mark(q,secure);active.results.push({id:q.id,secure,correct});}
function selfRate(secure){const q=active.items[active.index];if(secure&&document.querySelectorAll('[data-criterion]:checked').length!==3){toast('Prüfe erst alle drei Kriterien – oder wähle «Noch nicht ganz».');return;}finishAnswer(q,secure,secure);nextQuestion();}
function nextQuestion(){if(!active.checked)return;active.index++;if(active.index>=active.items.length)roundResult();else renderQuestion();}
function roundResult(){
 const a=active,n=a.results.filter(r=>r.secure).length,missed=a.results.filter(r=>!r.secure).map(r=>r.id),next=a.kind==='mission'?D.missions.find(m=>!done(m)):null;
 frame(`<div class="learning-layout"><section class="lesson-card result-hero"><div class="celebration" aria-hidden="true">${n===a.items.length?'✦':'↗'}</div><span class="eyebrow">ETAPPE GESCHAFFT</span><h1>${n===a.items.length?'Das kannst du jetzt.':'Ein Stück weiter.'}</h1><p>${a.kind==='mission'?`Du hast «${a.mission.title}» bearbeitet.`:'Deine kleine Wiederholungsrunde ist geschafft.'}<br>${n===a.items.length?'Nimm dieses gute Gefühl mit.':`Du hast bei ${n} von ${a.items.length} Aufgaben ohne Hilfe sicher geantwortet. Der Rest darf noch wachsen.`}</p><div class="compact-summary"><span class="pill green">${n} zuletzt sicher</span><span class="pill">${missed.length} zum Festigen</span></div><div class="example"><span class="eyebrow">PAUSE IST TEIL DES LERNENS</span><p>Schultern locker. Ein Schluck Wasser. Du darfst für heute hier aufhören – dein Lernstand bleibt gespeichert.</p></div><div class="actions">${missed.length?btn('Diese Aufgaben noch einmal','retry'):next?link('Lust auf einen weiteren Schritt?',`#mission/${next.id}`):link('Zum Lernpfad','#start')}${link('Für jetzt fertig · zum Lernpfad','#start','button quiet')}</div></section></div>`);
 active.retry=missed;
}
function startReview(ids){const items=(ids||due().map(q=>q.id)).slice(0,3).map(id=>byId.get(id)).filter(Boolean);if(!items.length){go('#review');return;}active={kind:'review',items,index:0,results:[],checked:false};renderQuestion();}
function review(){
 const items=due(),newCount=questions.filter(q=>!state.records[q.id]).length;
 frame(`<div class="learning-layout"><span class="eyebrow">KURZ ZURÜCKBLICKEN, SICHER WEITERGEHEN</span><h1>Dein Wissen<br>wächst beim Wiederholen.</h1><section class="lesson-card"><h2>${items.length?`${items.length} Aufgaben warten auf einen neuen Versuch.`:'Gerade ist nichts fällig.'}</h2><p>${items.length?'Wir nehmen nur drei auf einmal. Aufgaben mit Stolperstellen und fällige Wiederholungen sind zuerst dran.':'Sehr gut. Sicher beantwortete Aufgaben erscheinen nach 1, 3 und 7 Tagen wieder. Nach weiteren sicheren Antworten bleibt der Abstand bei 7 Tagen.'}</p><div class="actions">${items.length?btn('Drei kleine Wiederholungen starten →','review-start'):link(newCount?'Eine neue Mission entdecken':'Frei eine Mission wiederholen','#start')}</div><p class="source-note">Unsichere Aufgaben und Antworten mit Hinweis sind sofort fällig. «Zuletzt sicher» beschreibt deinen letzten Versuch, nicht eine garantierte Prüfungsleistung.</p></section>${items.length?`<div class="section-heading"><h2>Hier lohnt sich ein kurzer Blick</h2></div><div class="cards">${D.missions.filter(m=>m.questions.some(q=>items.some(x=>x.id===q.id))).map(card).join('')}</div>`:''}</div>`);
}
function examLanding(){frame(`<div class="learning-layout"><span class="eyebrow">DEIN PROBELAUF</span><h1>Zeig dir,<br>was schon sitzt.</h1><section class="lesson-card"><h2>20 Aufgaben · etwa 20–30 Minuten</h2><p>Alle fünf Themenbereiche kommen vor. Du kannst zwischen Aufgaben wechseln und Antworten ändern. Lösungen siehst du erst nach der Abgabe.</p><ul class="checklist"><li>Lege Taschenrechner, Lineal / Geodreieck, Papier und Schweizer Weltatlas bereit.</li><li>Kein Countdown. Arbeite ruhig und prüfe Einheiten und Himmelsrichtungen.</li><li>Diese Probeprüfung prüft den Kernstoff. Zeichnen, echte Atlasarbeit und freies Erklären ergänzt du mit den Praxis-Missionen 14, 15, 24, 25 und 27.</li></ul><div class="actions">${btn(exam&&!exam.finished?'Laufende Probeprüfung fortsetzen':'Probeprüfung starten →','exam-start')}${exam&&!exam.finished?btn('Neu beginnen','exam-reset','quiet'):''}</div><p class="source-note">Übungsprüfung, keine Vorhersage der echten Prüfung und keine Schulnote. Die Antworten einer laufenden Prüfung bleiben nur bis zum Neuladen geöffnet; fertige Ergebnisse werden lokal gespeichert.</p>${state.exams.length?`<p class="muted">Letzter Probelauf: ${state.exams.at(-1).score} / 20 Punkte.</p>`:''}</section></div>`);}
function examStart(reset=false){if(!exam||exam.finished||reset)exam={items:D.exam.map(id=>byId.get(id)),answers:{},index:0,selected:null,started:Date.now(),finished:false};renderExam();}
function stashExam(){const q=exam.items[exam.index],a=readAnswer(q,true);if(hasAnswer(q,a))exam.answers[q.id]=a;else delete exam.answers[q.id];}
function renderExam(){const q=exam.items[exam.index],answer=exam.answers[q.id];exam.selected=q.type==='choice'?(answer??null):null;
 frame(`<div class="learning-layout"><div class="intro-row"><span class="pill green">PROBEPRÜFUNG</span><span class="trail">${Object.keys(exam.answers).length} / 20 beantwortet</span></div><nav class="exam-index" aria-label="Prüfungsaufgaben">${exam.items.map((x,i)=>`<button data-exam-index="${i}" class="${exam.answers[x.id]!==undefined?'answered':''} ${i===exam.index?'current':''}" ${i===exam.index?'aria-current="step"':''} aria-label="Aufgabe ${i+1}${exam.answers[x.id]!==undefined?', beantwortet':''}">${i+1}</button>`).join('')}</nav><section class="lesson-card"><span class="eyebrow">AUFGABE ${exam.index+1} VON 20 · ${D.regions[q.region].name}</span><h1 class="question-title">${q.prompt}</h1>${questionHTML(q,answer,true)}<div class="actions">${exam.index?btn('← Zurück','exam-back','quiet'):''}${btn(exam.index===19?'Zur Abgabe →':'Antwort merken & weiter →','exam-next')}</div></section><div class="actions">${btn('Abgabe ansehen','exam-submit-view','quiet')}${link('Unterbrechen','#exam','button quiet')}</div></div>`);bindInputs(q,true);
}
function examNext(){stashExam();if(exam.index<19){exam.index++;renderExam();}else examConfirm();}
function examConfirm(){stashExam();const missing=20-Object.keys(exam.answers).length;frame(`<div class="learning-layout"><section class="lesson-card"><h1 class="question-title">Bereit für die Auswertung?</h1><p>${missing?`Du hast noch ${missing} unbeantwortete Aufgaben. Diese zählen bei der Auswertung als offen.`:'Alle 20 Aufgaben sind beantwortet.'}</p><div class="actions">${btn('Jetzt abgeben & auswerten','exam-finish')}${btn('Noch einmal nachschauen','exam-return','quiet')}</div></section></div>`);}
function examFinish(){
 if(!exam||exam.finished)return;
 exam.finished=true;exam.results=exam.items.map(q=>({q,correct:isCorrect(q,exam.answers[q.id])}));
 const score=exam.results.filter(r=>r.correct).length;state.exams.push({score,at:Date.now()});state.exams=state.exams.slice(-10);
 // Exam mistakes join retrieval practice. Correct exam answers do not automatically override prior practice records.
 exam.results.filter(r=>!r.correct).forEach(r=>mark(r.q,false));save();examResult();
}
function answerText(q,a){if(a===undefined)return 'Offen';if(q.type==='choice')return q.options[a];if(q.type==='locate')return `${a.x} m rechts / ${a.y} m oben`;return `${a} ${q.unit}`;}
function examResult(){const results=exam.results,score=results.filter(r=>r.correct).length;frame(`<section class="lesson-card result-hero"><span class="eyebrow">DEIN STANDORT, KEIN URTEIL</span><h1>${score>=17?'Ein starker Probelauf.':score>=10?'Du hast schon eine gute Basis.':'Jetzt weisst du, wo du ansetzen kannst.'}</h1><p><strong>${score} von 20 Punkten</strong> · Jede Aufgabe zählt einen Punkt.<br>Stolperstellen sind jetzt in deiner Wiederholung. Kleine nächste Schritte reichen.</p><div class="compact-summary">${D.regions.map((r,i)=>{const group=results.filter(x=>x.q.region===i);return `<span class="pill">${r.name}: ${group.filter(x=>x.correct).length}/${group.length}</span>`;}).join('')}</div><div class="actions">${link('Gezielt weiterüben','#review')}${btn('Neuen Probelauf starten','exam-reset','quiet')}${btn('Auswertung drucken','print','quiet')}</div></section><div class="section-heading"><h2>Deine Antworten mit Lösungswegen</h2></div><div class="result-grid">${results.map((r,i)=>`<article class="result-item"><span class="pill ${r.correct?'green':''}">${r.correct?'✓ Richtig':'↻ Noch üben'} · Aufgabe ${i+1}</span><h3>${r.q.prompt}</h3><p>Deine Antwort: ${esc(answerText(r.q,exam.answers[r.q.id]))}</p><details ${r.correct?'':'open'}><summary>Lösungsweg ansehen</summary><p>${r.q.solution}</p>${link('Passende Mini-Mission',`#mission/${r.q.mission}`,'button small')}</details></article>`).join('')}</div>`);}
function toolbox(){frame(`<span class="eyebrow">FÜR DEN MOMENT, IN DEM ES HAKT</span><h1>Deine Werkzeugkiste.</h1><div class="tool-grid"><section class="lesson-card"><h2>Massstab ohne Knoten im Kopf</h2><div class="formula">N = K × n</div><div class="formula">K = N ÷ n</div><div class="formula">n = N ÷ K</div><p>K: Kartenstrecke · N: Naturstrecke · n: Massstabszahl. <strong>K und N zuerst in dieselbe Einheit bringen.</strong></p><p>1 cm bei 1 : 25 000 = 250 m<br>1 cm bei 1 : 50 000 = 500 m<br>1 cm bei 1 : 100 000 = 1 km</p><p class="muted">Kleine Massstabszahl → grosser Massstab → viele Details.</p></section><section class="lesson-card"><h2>Linien werden Landschaft</h2><p><strong>Eng = steil.</strong> Weit auseinander = flach.<br>Innen höher = Kuppe. Innen tiefer = Senke.</p><p>Tal-V zeigt zur Quelle. Wasser fliesst bergab, örtlich senkrecht zu Höhenlinien.</p><p><strong>Äquidistanz</strong> = Höhenunterschied ÷ Anzahl Höhenintervalle.<br><strong>Schräge Länge</strong> = √(Grundlinie² + Höhendifferenz²).</p></section><section class="lesson-card"><h2>Koordinaten-Check</h2><p><strong>Schweiz (Meter):</strong> E zuerst, N danach. Rechts ist Osten, oben ist Norden.</p><p>Bern LV95: 2 600 000 / 1 200 000 m.</p><p><strong>Welt (Grad):</strong> Breite N/S zuerst, Länge E/W danach. Äquator = 0° Breite, Greenwich = 0° Länge.</p><div class="formula">Dezimalgrad = ° + ′/60 + ″/3 600</div></section><section class="lesson-card"><h2>Dein Prüfungsritual</h2><ol class="checklist"><li>Was ist gegeben? Was ist gesucht?</li><li>Einheiten / Bezugssystem prüfen.</li><li>Rechnen, ablesen oder einzeichnen.</li><li>Ergebnis mit Einheit und Richtung notieren.</li><li>Plausibel? Kannst du den Weg erklären?</li></ol><p class="muted">Laut Lernzielblatt erlaubt: persönlicher Taschenrechner (kein Smartphone), Lineal / Geodreieck und Schweizer Weltatlas der Schule.</p></section></div><div class="section-heading"><h2>Begriffe schnell nachschlagen</h2></div><label for="glossary-search">Welchen Begriff suchst du?</label><input class="search" id="glossary-search" type="search" placeholder="Zum Beispiel: Äquidistanz …"><dl class="glossary" id="glossary"></dl>`);renderGlossary('');$('#glossary-search').addEventListener('input',e=>renderGlossary(e.target.value));}
function renderGlossary(s){const norm=s=>s.toLocaleLowerCase('de-CH').normalize('NFD').replace(/[\u0300-\u036f]/g,'');const entries=Object.entries(D.glossary).filter(([k,v])=>norm(k+' '+v).includes(norm(s)));$('#glossary').innerHTML=entries.length?entries.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join(''):'<p>Kein Treffer. Versuche einen kürzeren Begriff.</p>';}
function sources(){frame(`<div class="learning-layout"><span class="eyebrow">DARAUF BAUT DEIN LERNPFAD</span><h1>Passend zu deinen Lernzielen.</h1><section class="lesson-card"><p>Grundlage sind das Lernzielblatt <strong>«Kartenkunde und Weltkoordinaten»</strong> (Stand 07.12.2026; Prüfung Woche 51) und die fotografierten Dossierseiten 2–18. Die winzige Sammelansicht in Geografie1.pdf / Geografie1.jpeg wurde nicht als verlässliche Textquelle genutzt.</p><p>Die Originalfotos werden hier nicht veröffentlicht. Lerntexte, Fragen, Erklärungen und Skizzen sind neu erstellt. Aufgaben aus dem Dossier werden mit neu formulierten Fragen und nachvollziehbaren Lösungswegen geübt.</p><h2>Deine Abdeckung</h2><ul class="checklist"><li>Kartendefinition, Projektionen und Karteninterpretation: Missionen 01–04, 25.</li><li>Massstab, Strecken und horizontale / schräge Distanz: 03–09; Bonus 26 für Wanderzeit und Flächen.</li><li>Höhenlinien, Geländeformen und Profile: 10–15, mit Übungen auf Papier.</li><li>Schweizer Raster, Einmessen und Lokalisieren: 16–19, 27.</li><li>Globales Gradnetz, besondere Breiten und Atlasarbeit: 20–24.</li><li>Transfer und Selbstcheck: 28, Wiederholungen und Probeprüfung.</li></ul><h2>Ergänzende Fachquellen</h2><ul class="source-list"><li><a href="https://www.swisstopo.admin.ch/de/schweizer-koordinatensystem" target="_blank" rel="noopener">swisstopo: Schweizer Koordinatensystem LV95</a> – Bezug zu Bern und Landesvermessung.</li><li><a href="https://www.swisstopo.admin.ch/de/hoehenlinien" target="_blank" rel="noopener">swisstopo: Höhenlinien und Geländeformen</a>.</li><li><a href="https://map.geo.admin.ch/" target="_blank" rel="noopener">Kartenviewer des Bundes</a> – für eigene praktische Kartenarbeit.</li></ul><h2>Was du zusätzlich praktisch übst</h2><p>Die angeführten Buchseiten 62/63 und 469–474 liegen nicht als eigene Scans vor. Das globale Gradnetz ist deshalb fachlich ergänzter Lernstoff. Die Originalaufgaben mit Reliefzuordnung, Bächen und Profilkonstruktion werden durch eigene Skizzen und Papierübungen vorbereitet; sie sind keine digital nachgezeichneten Originalkarten. Nutze für echte Messungen das Dossier, den Atlas und die Legende deiner Karte.</p><p>Bei Fotos kann der Zahlenmassstab durch Grössenänderungen falsch werden. Für digitale Bilder die mitabgebildete Massstabsleiste nutzen. Die 1 000-m-Grundlinie in Mission 09 ist ein vorgegebener Übungswert, kein behauptetes Messergebnis zur Moutier-Karte.</p><p class="source-note">Diese Lernumgebung hilft beim Üben. Die Lernzielvorgaben und Prüfungsregeln deiner Lehrperson bleiben massgebend. Zuletzt redaktionell geprüft: 12.12.2026.</p></section></div>`);}
function backup(){frame(`<div class="learning-layout"><span class="eyebrow">DEIN FORTSCHRITT GEHÖRT DIR</span><h1>Lernstand mitnehmen.</h1><section class="lesson-card"><h2>Automatisch auf diesem Browser gespeichert</h2><p>Deine bearbeiteten Aufgaben, Wiederholungstermine und letzten Probeprüfungsergebnisse bleiben lokal. Es gibt kein Konto, kein Tracking und keine automatische Synchronisierung. Beim Löschen der Browserdaten kann dieser Stand verloren gehen.</p><div class="actions">${btn('Backup herunterladen','export')}</div><h2 style="margin-top:32px">Auf diesem Gerät wiederherstellen</h2><p>Wähle eine Kartenkompass-Backup-Datei. Vor dem Ersetzen kannst du den Import prüfen und deinen bisherigen Stand sichern.</p><label for="import-file">Backup-Datei auswählen</label><input id="import-file" class="backup-input" type="file" accept=".json,application/json"><div id="import-preview" aria-live="polite"></div><p class="source-note">Notizen zu Selbstcheck-Aufgaben und Antworten einer laufenden Probeprüfung werden nicht gespeichert. Die Speicherung ist getrennt von den anderen Geografie-Lernkarten.</p></section></div>`);$('#import-file').addEventListener('change',importPreview);}
let imported=null;
async function importPreview(e){const file=e.target.files[0];if(!file)return;try{if(file.size>250000)throw Error('Diese Datei ist zu gross.');const raw=JSON.parse(await file.text());if(raw.format!=='kartenkompass-backup')throw Error('Das ist keine Kartenkompass-Sicherung.');imported=valid(raw.state);$('#import-preview').innerHTML=`<div class="feedback"><h3>Sicherung lesbar</h3><p>${Object.keys(imported.records).length} bearbeitete Aufgaben; aktuell sind es ${Object.keys(state.records).length}. Der Import ersetzt deinen aktuellen Stand.</p><div class="actions">${btn('Diesen Stand übernehmen','import-confirm')}${btn('Aktuellen Stand zuerst sichern','export','quiet')}${btn('Abbrechen','import-cancel','quiet')}</div></div>`;}catch(error){imported=null;$('#import-preview').textContent='Import nicht möglich: '+(error instanceof SyntaxError?'Ungültige JSON-Datei.':error.message);}}
function exportBackup(){const b=new Blob([JSON.stringify({format:'kartenkompass-backup',savedAt:new Date().toISOString(),state},null,2)],{type:'application/json'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=`kartenkompass-${today()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);toast('Backup-Download gestartet. Bewahre die Datei gut auf.');}
function route(){
 const hash=location.hash||'#start';
 // Save the current exam answer before navigating away, while its controls are still present.
 if(exam&&!exam.finished&&$('#question-actions')===null&&($('.exam-index'))){stashExam();}
 document.querySelectorAll('.navigation a').forEach(a=>{const page=hash.startsWith('#mission/')?'#start':hash;a.removeAttribute('aria-current');if(a.getAttribute('href')===page)a.setAttribute('aria-current','page');});
 if(hash.startsWith('#mission/'))openMission(hash.split('/')[1]);
 else if(hash==='#review')review();else if(hash==='#exam')examLanding();else if(hash==='#toolbox')toolbox();else if(hash==='#sources')sources();else if(hash==='#backup')backup();else home();
}
main.addEventListener('click',e=>{
 const choice=e.target.closest('[data-choice]');
 if(choice){const n=Number(choice.dataset.choice),isExam=!!$('.exam-index');if(!isExam&&(!active||active.checked))return;if(isExam)exam.selected=n;else active.selected=n;document.querySelectorAll('[data-choice]').forEach(b=>{const s=b===choice;b.classList.toggle('selected',s);b.setAttribute('aria-pressed',s);});return;}
 const idx=e.target.closest('[data-exam-index]');if(idx){stashExam();exam.index=Number(idx.dataset.examIndex);renderExam();return;}
 const b=e.target.closest('[data-action]');if(!b)return;
 switch(b.dataset.action){
 case 'begin':renderQuestion();break;
 case 'check':check();break;
 case 'hint':active.hinted=true;$('#hint-box').hidden=false;$('#hint-box').textContent=active.items[active.index].hint;break;
 case 'next':nextQuestion();break;
 case 'self-known':selfRate(true);break;
 case 'self-again':selfRate(false);break;
 case 'retry':startReview(active.retry);break;
 case 'review-start':startReview();break;
 case 'exam-start':examStart();break;
 case 'exam-reset':examStart(true);break;
 case 'exam-next':examNext();break;
 case 'exam-back':stashExam();exam.index--;renderExam();break;
 case 'exam-submit-view':examConfirm();break;
 case 'exam-return':renderExam();break;
 case 'exam-finish':examFinish();break;
 case 'export':exportBackup();break;
 case 'import-confirm':if(imported){state=imported;imported=null;save();go('#start');toast('Dein Lernstand wurde übernommen.');}break;
 case 'import-cancel':imported=null;$('#import-preview').innerHTML='';$('#import-file').value='';break;
 case 'print':window.print();break;
 }
});
window.addEventListener('hashchange',route);
window.addEventListener('beforeunload',e=>{if(exam&&!exam.finished){e.preventDefault();e.returnValue='';}});
// Pure helpers exposed for meaningful arithmetic and persistence validation tests.
window.KompassCore={parseNumber,isCorrect,valid};
updateHeader();route();
})();
