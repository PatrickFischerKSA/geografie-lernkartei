const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {compare}=require('../answer-check.js');
const context={window:{}};vm.runInNewContext(fs.readFileSync('concepts.js','utf8'),context);
const concepts=context.window.ANSWER_CONCEPTS;
test('Geography concepts cover all cards, with explicit manual calculation cases',()=>{
 assert.deepEqual(Object.keys(concepts).sort(),require('../cards.json').cards.map(c=>c.id).sort());
 assert.equal(Object.values(concepts).filter(c=>c.length).length,109);
 assert.equal(concepts.T01.length,0);
 assert.equal(concepts.R01.length,0);
});
test('Geography synonyms and directions match without grading relationships',()=>{
 assert.ok(compare('Die Lufthülle und Wasserhülle beeinflussen die Biosphäre.',concepts.G07).found.includes('Atmosphäre'));
 assert.ok(compare('Die Kreiselbewegung nennt man Präzession.',concepts.J19).found.includes('Präzession'));
 const result=compare('nördlich und östlich',concepts.H08);assert.equal(result.found.length,2);
 assert.equal(compare('Norden und Westen',concepts.H08).missing.length,1);
 assert.equal(compare('Die Erde ist nicht flach.',concepts.E01).caution,true);
 assert.equal(compare('Pizza',concepts.G07).found.length,0);
});
