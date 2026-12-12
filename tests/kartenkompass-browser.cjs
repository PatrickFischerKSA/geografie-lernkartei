const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const D=require('../kartenkompass/content.json'),root=path.join(__dirname,'..');
const server=http.createServer((req,res)=>{let p=path.join(root,decodeURIComponent(req.url.split('?')[0]));if(p.endsWith(path.sep))p+='index.html';fs.readFile(p,(e,b)=>{if(e){res.writeHead(404).end();return;}res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json'})[path.extname(p)]||'text/plain');res.end(b);});});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try{
 const ctx=await browser.newContext({viewport:{width:1440,height:1050},reducedMotion:'reduce'}),p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const url=process.env.TEST_URL||`http://127.0.0.1:${server.address().port}/kartenkompass/`;
 await p.goto(url);assert.equal(await p.locator('.mission-card').count(),28);
 fs.mkdirSync(path.join(root,'test-results/kartenkompass'),{recursive:true});
 await p.screenshot({path:path.join(root,'test-results/kartenkompass/desktop.png'),fullPage:true});
 async function mission(id){await p.goto(url+'#start');await p.goto(url+'#mission/'+id);await p.locator('[data-action="begin"]').click();}
 async function choose(i){await p.locator(`[data-choice="${i}"]`).click();await p.locator('[data-action="check"]').click();}
 async function next(){await p.locator('[data-action="next"]').click();}
 await mission('m01');await choose(0);assert.match(await p.locator('#feedback').innerText(),/Das sitzt/);await next();
 await choose(0);assert.match(await p.locator('#feedback').innerText(),/guter Moment/);await next();
 await p.locator('#self-text').fill('Testnotiz');await p.locator('[data-action="check"]').click();await p.locator('[data-action="self-known"]').click();assert.equal(await p.locator('[data-criterion]').count(),3);
 await p.locator('[data-criterion]').evaluateAll(xs=>xs.forEach(x=>x.click()));await p.locator('[data-action="self-known"]').click();assert.match(await p.locator('main').innerText(),/Etappe geschafft/i);
 await p.reload();assert.match(await p.locator('#xp').innerText(),/30 XP/);await p.goto(url+'#review');assert.match(await p.locator('main').innerText(),/1 Aufgaben/);
 await mission('m05');await p.locator('#numeric').fill('11km');await p.locator('[data-action="check"]').click();assert.match(await p.locator('#input-error').innerText(),/gültige Zahl/);
 await p.locator('#numeric').fill('11');await p.locator('[data-action="hint"]').click();await p.locator('[data-action="check"]').click();assert.match(await p.locator('#feedback').innerText(),/Schubs/);await next();
 await p.locator('#numeric').fill('3,125');await p.locator('[data-action="check"]').click();assert.match(await p.locator('#feedback').innerText(),/Das sitzt/);await next();await p.locator('#numeric').fill('750');await p.locator('[data-action="check"]').click();await next();
 await mission('m19');await p.locator('#map-x').selectOption('250');await p.locator('#map-y').selectOption('500');await p.locator('[data-action="check"]').click();assert.match(await p.locator('#feedback').innerText(),/Das sitzt/);
 // Direct SVG pointer input selects the same coordinate as keyboard-accessible controls.
 await mission('m19');await p.locator('#map-input').evaluate(svg=>{const pt=svg.createSVGPoint();pt.x=170;pt.y=130;const c=pt.matrixTransform(svg.getScreenCTM());svg.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:c.x,clientY:c.y}));});assert.equal(await p.locator('#map-x').inputValue(),'250');assert.equal(await p.locator('#map-y').inputValue(),'500');
 await p.goto(url+'#exam');await p.locator('[data-action="exam-start"]').click();assert.equal(await p.locator('#feedback').count(),0);
 for(let i=0;i<20;i++){
  const id=D.exam[i],q=D.missions.flatMap(m=>m.questions).find(q=>q.id===id);
  if(q.type==='choice')await p.locator(`[data-choice="${i===0?(q.correct+1)%3:q.correct}"]`).click();
  if(q.type==='number')await p.locator('#numeric').fill(String(q.answer));
  if(q.type==='locate'){await p.locator('#map-x').selectOption(String(q.x));await p.locator('#map-y').selectOption(String(q.y));}
  if(i===0){await p.locator('[data-action="exam-next"]').click();await p.locator('[data-action="exam-back"]').click();assert.equal(await p.locator('.option.selected').count(),1);}
  await p.locator('[data-action="exam-next"]').click();
 }
 await p.locator('[data-action="exam-finish"]').click();assert.match(await p.locator('main').innerText(),/19 von 20 Punkten/);assert.equal(await p.locator('.result-item').count(),20);
 await p.screenshot({path:path.join(root,'test-results/kartenkompass/exam.png'),fullPage:true});
 // Backup round trip to a fresh profile; invalid data never replaces the current record.
 await p.goto(url+'#backup');const [download]=await Promise.all([p.waitForEvent('download'),p.locator('[data-action="export"]').click()]);const backupPath=await download.path();const raw=JSON.parse(fs.readFileSync(backupPath));assert.ok(raw.state.records.m01q1);
 const ctx2=await browser.newContext(),p2=await ctx2.newPage();await p2.goto(url+'#backup');
 await p2.locator('#import-file').setInputFiles({name:'wrong.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({format:'other',state:raw.state}))});await p2.waitForFunction(()=>document.querySelector('#import-preview').textContent.includes('nicht möglich'));
 await p2.locator('#import-file').setInputFiles(backupPath);await p2.locator('[data-action="import-confirm"]').click();assert.equal(await p2.locator('#xp').innerText(),await p.locator('#xp').innerText());await p2.reload();assert.equal(await p2.locator('#xp').innerText(),await p.locator('#xp').innerText());
 const core=await p.evaluate(()=>({comma:KompassCore.parseNumber('3,125'),thousands:KompassCore.parseNumber("2’713 500"),invalid:KompassCore.parseNumber('11 km'),zero:KompassCore.parseNumber('0')}));assert.deepEqual(core,{comma:3.125,thousands:2713500,invalid:null,zero:0});
 await p.goto(url+'#toolbox');await p.locator('#glossary-search').fill('aquidistanz');assert.match(await p.locator('#glossary').innerText(),/Äquidistanz/);
 // All mission views, every question and feedback: no runtime failures; no horizontal scroll at 375px.
 await p.setViewportSize({width:375,height:812});await p.goto(url+'#start');await p.screenshot({path:path.join(root,'test-results/kartenkompass/mobile.png'),fullPage:true});
 for(const m of D.missions){await mission(m.id);for(const q of m.questions){assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));if(q.type==='choice')await choose(q.correct);else if(q.type==='number'){await p.locator('#numeric').fill(String(q.answer));await p.locator('[data-action="check"]').click();}else if(q.type==='locate'){await p.locator('#map-x').selectOption(String(q.x));await p.locator('#map-y').selectOption(String(q.y));await p.locator('[data-action="check"]').click();}else{await p.locator('[data-action="check"]').click();await p.locator('[data-criterion]').evaluateAll(xs=>xs.forEach(x=>x.click()));await p.locator('[data-action="self-known"]').click();continue;}assert.match(await p.locator('#feedback').innerText(),/Das sitzt/);await next();}}
 await p.goto(url+'#start');assert.match(await p.locator('.stats').innerText(),/28 \/ 28/);
 const noStore=await browser.newContext();await noStore.addInitScript(()=>{Storage.prototype.setItem=()=>{throw Error('blocked')};});const p3=await noStore.newPage();await p3.goto(url+'#mission/m03');await p3.locator('[data-action="begin"]').click();await p3.locator('#numeric').fill('250');await p3.locator('[data-action="check"]').click();assert.match(await p3.locator('#storage-warning').innerText(),/nicht speichern/);
 assert.deepEqual(errors,[]);console.log('Kartenkompass browser checks passed: 84 questions, 28 mission completions, SVG and keyboard input, 19/20 exam, hint/review, validation, backup import/export, blocked storage, 375px layout.');
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
