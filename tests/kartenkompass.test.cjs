const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const D=require('../kartenkompass/content.json');
const window={};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../kartenkompass/content.js'),'utf8'),{window});
test('Kartenkompass: Lernpfad, Quiztypen und redaktionelle Browserfassung vollständig',()=>{
 assert.equal(JSON.stringify(window.KOMPASS),JSON.stringify(D));
 assert.equal(D.missions.length,28);assert.equal(D.missions.filter(m=>!m.bonus).length,27);
 const all=D.missions.flatMap(m=>m.questions),ids=new Set(all.map(q=>q.id));assert.equal(all.length,84);assert.equal(ids.size,84);
 for(const m of D.missions){assert.equal(m.questions.length,3);assert.ok(m.source&&m.goal&&m.learn.length===3);for(const q of m.questions){assert.ok(q.prompt&&q.hint&&q.solution);if(q.type==='choice'){assert.equal(q.options.length,3);assert.ok(q.correct>=0&&q.correct<3);}else if(q.type==='number'){assert.ok(Number.isFinite(q.answer));assert.ok(q.tolerance>=0);}else if(q.type==='self')assert.equal(q.criteria.length,3);else assert.equal(q.type,'locate');}}
 assert.equal(D.exam.length,20);assert.equal(new Set(D.exam).size,20);assert.ok(D.exam.every(id=>ids.has(id)));
 assert.deepEqual([...new Set(D.missions.filter(m=>m.questions.some(q=>D.exam.includes(q.id))).map(m=>m.region))].sort(),[0,1,2,3,4]);
 assert.ok(D.exam.every(id=>all.find(q=>q.id===id).type!=='self'));
});
test('Kartenkompass: unabhängige Rechnungen und Dossierwerte stimmen',()=>{
 const q=id=>D.missions.flatMap(m=>m.questions).find(q=>q.id===id).answer;
 assert.equal(q('m05q1'),5.5*200000/100000);
 assert.equal(q('m05q2'),6.25*500/1000);
 assert.equal(q('m06q3'),2.65*100000/25000);
 assert.equal(q('m07q1'),250*1000/10);
 assert.equal(q('m07q2'),4.5*100000/1.5);
 assert.equal(q('m09q1'),1093-667);
 assert.equal(q('m09q3'),Math.round(Math.hypot(1000,426)));
 assert.equal(q('m18q1'),2713000+500);
 assert.equal(q('m18q2'),1186000+750);
 assert.ok(Math.abs(q('m23q3')-(8+32/60+8/3600))<=0.00005);
 assert.equal(q('m26q1'),4/4*60+200/100*15);
 assert.equal(q('m26q3'),68*105);
});
